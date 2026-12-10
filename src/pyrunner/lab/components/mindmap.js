/* =========================================================================
 * lab 组件：mindmap —— 思维导图（任意层级 / 自动布局 / 点击折叠）
 * -------------------------------------------------------------------------
 * 用法（在 .md 里写 ```lab 围栏）：
 *
 *   ```lab
 *   {
 *     "type": "mindmap",
 *     "title": "微积分的主线",
 *     "root": {
 *       "text": "微积分",
 *       "children": [
 *         { "text": "极限", "children": [{ "text": "ε-δ 语言" }, { "text": "连续" }] },
 *         { "text": "导数", "children": [{ "text": "切线斜率" }, { "text": "变化率" }] }
 *       ]
 *     },
 *     "layout": "radial",
 *     "collapsible": true,
 *     "height": 520,
 *     "note": "点节点折叠 / 展开，拖动平移，Ctrl + 滚轮缩放"
 *   }
 *   ```
 *
 * 字段：
 *   root        树根：{ "text": "…", "children": [ … ] }，children 可无限嵌套；
 *               子项也可以直接写字符串（等价于 { "text": "…" }）。
 *   layout      "radial"（默认，根在中心向四周发散）或 "tree"（根在左，逐层向右）。
 *   collapsible 是否允许点击折叠，默认 true。
 *   height      画布高度（像素），默认 520。
 *   note        可选脚注，显示在画布下方。
 *   title       由 lab 外壳统一渲染，组件本身不画标题。
 *
 * 交互：点节点折叠 / 展开（布局立即重排，带 240ms 缓动），空白处拖动平移，
 * Ctrl（或 ⌘）+ 滚轮以指针为中心缩放；工具条有「适应画布 / ＋ / － / 展开全部 /
 * 收起分支」。大图（>60 节点）先缩放到全览，再靠缩放和平移细看。
 *
 * 约定：颜色全部来自 themeColors()，主题切换由 setupCanvas 的重绘回调即时跟随；
 * 折叠动画走 requestAnimationFrame，离屏自动暂停，prefers-reduced-motion 下直接
 * 跳到终态；resize 由 setupCanvas 的 ResizeObserver 驱动重排视野。
 *
 * 布局保证：
 *   - tree：按列分配深度、按子树高度分配纵向区块，兄弟子树区块互不相交，
 *     因此任意两个节点的矩形不会重叠。
 *   - radial：同环相邻节点与相邻环之间都按「包围圆 + 间距」留距（同环满足
 *     弦长约束，环间满足径向间距）；包围圆互不相交 ⇒ 矩形不重叠。
 * ========================================================================= */

import {
  themeColors, setupCanvas, bindPointer, pointerXY, onScreen,
  el, mkBtn, buildToolbar, clamp, clearBg,
} from '../core.js';

const FONT_STACK = 'system-ui, -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif';
const MAX_TEXT_W = 176;   /* 节点文本最多这么宽，超出换行 */
const PAD_X = 9;
const PAD_Y = 6;
const TREE_GAP_Y = 12;    /* tree 兄弟子树之间的纵向间距 */
const TREE_GAP_X = 46;    /* tree 相邻层之间的横向间距 */
const RING_GAP = 26;      /* radial 环间距 / 节点净空 */
const MIN_SCALE = 0.18;

let uid = 0;

/* ---------- 文本与树 ---------- */

/* 按可用宽度折行：CJK 逐字可断，拉丁文优先在空格处断；显式换行保留。
   测量用调用方 ctx 的当前 font，所以调用前必须先把 font 设好。 */
function wrapText(ctx, text, maxW) {
  const out = [];
  String(text).replace(/\t/g, '    ').split(/\r?\n/).forEach((para) => {
    if (!para) { out.push(''); return; }
    let line = '';
    let lastSpace = -1;
    for (let i = 0; i < para.length; i += 1) {
      const ch = para[i];
      const test = line + ch;
      if (line && ctx.measureText(test).width > maxW) {
        if (lastSpace > 0 && /[A-Za-z0-9]/.test(ch)) {
          out.push(line.slice(0, lastSpace));
          line = line.slice(lastSpace + 1) + ch;
        } else {
          out.push(line);
          line = ch;
        }
        lastSpace = -1;
      } else {
        line = test;
        if (ch === ' ') lastSpace = line.length - 1;
      }
    }
    out.push(line);
  });
  return out.length ? out : [''];
}

/* 把课文里的 JSON 规范成内部节点树。空 root 返回 null（调用方显示提示）。
   parent/children 是可见结构；collapsed 之后由交互改。desc 是后代总数（折叠徽标用）。 */
function makeNode(raw, depth, parent, seen) {
  let text = '';
  let childrenRaw = [];
  if (typeof raw === 'string' || typeof raw === 'number') {
    text = String(raw);
  } else if (raw && typeof raw === 'object') {
    text = raw.text === undefined || raw.text === null ? '' : String(raw.text);
    childrenRaw = Array.isArray(raw.children) ? raw.children : [];
  }
  const n = {
    id: 'm' + (uid += 1),
    text: text || (depth === 0 ? '根' : '（空）'),
    depth,
    parent,
    children: [],
    collapsed: false,
    desc: 0,
  };
  if (parent) parent.children.push(n);

  const key = raw && typeof raw === 'object' ? raw : null;
  if (key && seen.has(key)) {
    n.text += ' ↩（循环引用）';
    return n;
  }
  if (key) seen.add(key);
  childrenRaw.forEach((c) => {
    if (c !== null && c !== undefined) makeNode(c, depth + 1, n, seen);
  });
  if (key) seen.delete(key);

  n.desc = n.children.reduce((a, c) => a + c.desc + 1, 0);
  return n;
}

export function normalizeRoot(raw) {
  if (raw === undefined || raw === null) return null;
  if (typeof raw === 'string') return raw.trim() ? makeNode(raw, 0, null, new Set()) : null;
  if (typeof raw !== 'object') return null;
  const text = raw.text === undefined || raw.text === null ? '' : String(raw.text);
  const hasKids = Array.isArray(raw.children) && raw.children.length > 0;
  if (!text && !hasKids) return null;
  return makeNode(raw, 0, null, new Set());
}

function kidsOf(n) {
  return n.collapsed ? [] : n.children;
}

function visibleList(root) {
  const out = [];
  (function walk(n) {
    out.push(n);
    kidsOf(n).forEach(walk);
  })(root);
  return out;
}

/* ---------- 布局（导出以便单测） ---------- */

/* 横向 tidy tree：列 = 深度，行 = 子树高度区块。
   返回时每个节点带上中心坐标 x / y。 */
export function layoutTree(root) {
  const subH = new Map();
  function calc(n) {
    const kids = kidsOf(n);
    if (!kids.length) { subH.set(n, n.h); return n.h; }
    let s = 0;
    kids.forEach((c, i) => { s += calc(c) + (i ? TREE_GAP_Y : 0); });
    const h = Math.max(n.h, s);
    subH.set(n, h);
    return h;
  }
  calc(root);

  const colW = [];
  (function walk(n) {
    colW[n.depth] = Math.max(colW[n.depth] || 0, n.w);
    kidsOf(n).forEach(walk);
  })(root);
  const colX = [];
  let x = 0;
  colW.forEach((w, d) => { colX[d] = x; x += w + TREE_GAP_X; });

  function place(n, top) {
    const blockH = subH.get(n);
    n.x = colX[n.depth] + n.w / 2;
    const kids = kidsOf(n);
    if (!kids.length) { n.y = top + blockH / 2; return; }
    const kidsH = kids.reduce((a, c, i) => a + subH.get(c) + (i ? TREE_GAP_Y : 0), 0);
    let y = top + (blockH - kidsH) / 2;
    let first = null;
    let last = null;
    kids.forEach((c, i) => {
      const ch = subH.get(c);
      place(c, y);
      if (!i) first = c;
      last = c;
      y += ch + TREE_GAP_Y;
    });
    n.y = (first.y + last.y) / 2;
  }
  place(root, 0);
}

/* 径向 balloon：子节点按叶子数瓜分父节点的角度区间，环半径同时满足
   「同环弦长 >= 包围圆直径 + 间距」与「相邻环径向间距 >= 包围圆半径和 + 间距」。 */
export function layoutRadial(root) {
  const nodes = visibleList(root);
  const weight = new Map();
  function w(n) {
    if (weight.has(n)) return weight.get(n);
    const kids = kidsOf(n);
    let v = 1;
    if (kids.length) { v = 0; kids.forEach((c) => { v += w(c); }); }
    weight.set(n, v);
    return v;
  }
  w(root);

  root.angle = -Math.PI / 2;
  root.span = Math.PI * 2;
  (function assign(n) {
    const kids = kidsOf(n);
    if (!kids.length) return;
    const total = kids.reduce((a, c) => a + w(c), 0);
    let a = n.angle - n.span / 2;
    kids.forEach((c) => {
      const sp = n.span * (w(c) / total);
      c.span = sp;
      c.angle = a + sp / 2;
      a += sp;
      assign(c);
    });
  })(root);

  const byDepth = [];
  nodes.forEach((n) => { (byDepth[n.depth] = byDepth[n.depth] || []).push(n); });
  const maxCirc = [];
  byDepth.forEach((list, d) => {
    list.forEach((n) => {
      maxCirc[d] = Math.max(maxCirc[d] || 0, Math.hypot(n.w, n.h) / 2);
    });
  });

  function minGap(list) {
    if (list.length < 2) return Infinity;
    const angs = list.map((n) => n.angle).sort((a, b) => a - b);
    let m = Infinity;
    for (let i = 1; i < angs.length; i += 1) m = Math.min(m, angs[i] - angs[i - 1]);
    return Math.min(m, angs[0] + Math.PI * 2 - angs[angs.length - 1]);
  }

  const radius = [0];
  for (let d = 1; d < byDepth.length; d += 1) {
    /* 相邻环也按包围圆留距：只按高度留距时，斜对角上「一宽一高」的两个盒子
       仍可能相交（|dx| 小于半宽和、|dy| 小于半高和）。包围圆互不相交是充分条件。 */
    let need = radius[d - 1] + maxCirc[d - 1] + maxCirc[d] + RING_GAP;
    const mg = minGap(byDepth[d]);
    if (isFinite(mg) && mg > 1e-4) {
      need = Math.max(need, (maxCirc[d] * 2 + RING_GAP) / (2 * Math.sin(mg / 2)));
    }
    radius[d] = need;
  }

  nodes.forEach((n) => {
    const r = radius[n.depth];
    n.x = Math.cos(n.angle) * r;
    n.y = Math.sin(n.angle) * r;
  });
}

/* ---------- 渲染 ---------- */

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function bboxOf(list) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  list.forEach((n) => {
    x0 = Math.min(x0, n.x - n.w / 2);
    y0 = Math.min(y0, n.y - n.h / 2);
    x1 = Math.max(x1, n.x + n.w / 2);
    y1 = Math.max(y1, n.y + n.h / 2);
  });
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

export default function render(host, spec) {
  uid = 0;
  const s = spec || {};
  const root = normalizeRoot(s.root);
  const collapsible = s.collapsible !== false;
  const layoutMode = s.layout === 'tree' ? 'tree' : 'radial';
  const height = clamp(Number(s.height) || 520, 260, 1200);

  /* 空 root：给一句可照做的提示，不画空画布。 */
  if (!root) {
    host.appendChild(el('div', 'ml-lab__hint',
      '思维导图：spec.root 为空。至少给一个根节点，例如 { "text": "根" }。'));
    return { destroy() {} };
  }

  let destroyed = false;
  let laid = [];
  let bbox = null;
  let hovered = null;
  let press = null;
  let transition = null;
  let raf = null;
  let onScreenVisible = true;
  const view = { x: 0, y: 0, scale: 1 };
  let userAdjusted = false;

  const cv = setupCanvas(host, height);
  const canvas = cv.canvas;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', '思维导图：可点击节点折叠或展开');
  canvas.style.touchAction = 'pan-y';

  const hint = el('div', 'ml-lab__hint',
    collapsible
      ? '点节点折叠 / 展开 · 空白处拖动平移 · Ctrl + 滚轮缩放'
      : '拖动平移 · Ctrl + 滚轮缩放');
  host.appendChild(hint);

  const bFit = mkBtn('适应画布');
  const bIn = mkBtn('＋');
  const bOut = mkBtn('－');
  const bExpand = mkBtn('展开全部');
  const bCollapse = mkBtn('收起分支');
  const buttons = [bFit, bIn, bOut];
  if (collapsible) buttons.push(bExpand, bCollapse);
  host.appendChild(buildToolbar(...buttons));

  if (s.note) host.appendChild(el('div', 'ml-lab__hint', String(s.note)));

  /* ---------- 度量 / 重排 ---------- */

  function measure() {
    const ctx = cv.ctx;
    laid.forEach((n) => {
      const size = n.depth === 0 ? 13.5 : 12.5;
      const weight = n.depth === 0 ? 700 : (n.children.length ? 600 : 400);
      n.font = weight + ' ' + size + 'px ' + FONT_STACK;
      n.lineH = n.depth === 0 ? 18 : 16;
      ctx.font = n.font;
      n.lines = wrapText(ctx, n.text, MAX_TEXT_W - PAD_X * 2);
      let tw = 0;
      n.lines.forEach((line) => { tw = Math.max(tw, ctx.measureText(line).width); });
      n.w = Math.max(30, Math.ceil(tw) + PAD_X * 2);
      n.h = n.lines.length * n.lineH + PAD_Y * 2;
    });
  }

  function fitView() {
    if (!bbox || !isFinite(bbox.w)) return;
    const pad = 20;
    const sc = clamp(Math.min(
      (cv.W - pad * 2) / Math.max(bbox.w, 1),
      (cv.H - pad * 2) / Math.max(bbox.h, 1),
    ), MIN_SCALE, 1.15);
    view.scale = sc;
    view.x = cv.W / 2 - (bbox.x0 + bbox.w / 2) * sc;
    view.y = cv.H / 2 - (bbox.y0 + bbox.h / 2) * sc;
  }

  function relayout() {
    laid = visibleList(root);
    measure();
    if (layoutMode === 'tree') layoutTree(root);
    else layoutRadial(root);
    bbox = bboxOf(laid);
    if (!userAdjusted) fitView();
  }

  /* ---------- 折叠动画 ---------- */

  function posOf(n) {
    if (!transition) return { x: n.x, y: n.y };
    const from = transition.from.get(n.id);
    if (!from) return { x: n.x, y: n.y };
    const k = transition.k;
    return { x: from.x + (n.x - from.x) * k, y: from.y + (n.y - from.y) * k };
  }

  function cancelAnim() {
    if (raf !== null) cancelAnimationFrame(raf);
    raf = null;
    transition = null;
  }

  function tick(now) {
    raf = null;
    if (destroyed || !transition) return;
    const dt = transition.last ? Math.min((now - transition.last) / 1000, 0.05) : 1 / 60;
    transition.last = now;
    transition.t = Math.min(1, transition.t + dt / 0.24);
    transition.k = 1 - (1 - transition.t) ** 3;
    draw();
    if (transition.t < 1 && onScreenVisible && host.isConnected) raf = requestAnimationFrame(tick);
    else if (transition.t >= 1) transition = null;
  }

  function startTransition(fromMap) {
    const reduced = !!(window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduced || !onScreenVisible) { transition = null; draw(); return; }
    transition = { from: fromMap, t: 0, k: 0, last: 0 };
    if (raf === null) raf = requestAnimationFrame(tick);
  }

  function toggle(n) {
    if (destroyed || !collapsible || !n.children.length) return;
    const from = new Map(laid.map((m) => [m.id, posOf(m)]));
    n.collapsed = !n.collapsed;
    relayout();
    startTransition(from);
  }

  function setAllCollapsed(fn) {
    if (destroyed || !collapsible) return;
    const from = new Map(laid.map((m) => [m.id, posOf(m)]));
    (function walk(n) {
      if (n.children.length) n.collapsed = fn(n);
      n.children.forEach(walk);
    })(root);
    relayout();
    startTransition(from);
  }

  /* ---------- 绘制 ---------- */

  function drawNode(ctx, n, C) {
    const p = posOf(n);
    const x = p.x - n.w / 2;
    const y = p.y - n.h / 2;
    const color = n.depth === 0 ? C.accent : C.series((n.depth - 1) % 9);
    ctx.save();
    if (n.depth === 0) {
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.92;
      roundRect(ctx, x, y, n.w, n.h, 9);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      roundRect(ctx, x, y, n.w, n.h, 9);
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.14;
      roundRect(ctx, x, y, n.w, n.h, 7);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
      ctx.lineWidth = hovered === n ? 2.4 : 1.4;
      roundRect(ctx, x, y, n.w, n.h, 7);
      ctx.stroke();
    }
    if (hovered === n) {
      ctx.strokeStyle = C.fg;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      roundRect(ctx, x - 2.5, y - 2.5, n.w + 5, n.h + 5, 10);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    ctx.font = n.font;
    ctx.fillStyle = n.depth === 0 ? C.bg : C.fg;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    n.lines.forEach((line, i) => {
      ctx.fillText(line, x + PAD_X, y + PAD_Y + n.lineH * (i + 0.5));
    });

    if (n.collapsed && n.children.length) {
      const text = '+' + n.desc;
      const bw = Math.max(18, text.length * 6 + 10);
      const bx = x + n.w + 3;
      ctx.fillStyle = C.fg;
      ctx.globalAlpha = 0.85;
      roundRect(ctx, bx, p.y - 8, bw, 16, 8);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = C.bg;
      ctx.font = '600 10px ' + FONT_STACK;
      ctx.textAlign = 'center';
      ctx.fillText(text, bx + bw / 2, p.y + 0.5);
    }
    ctx.restore();
  }

  function draw() {
    if (destroyed) return;
    const C = themeColors();
    const ctx = cv.ctx;
    const W = cv.W;
    const H = cv.H;
    clearBg(ctx, W, H, C);

    ctx.save();
    ctx.translate(view.x, view.y);
    ctx.scale(view.scale, view.scale);

    /* 连线在下，节点在上 */
    ctx.save();
    ctx.strokeStyle = C.axis;
    ctx.globalAlpha = 0.75;
    ctx.lineWidth = 1.4;
    laid.forEach((n) => {
      if (!n.parent) return;
      const p = posOf(n.parent);
      const c = posOf(n);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      if (layoutMode === 'tree') {
        const dx = c.x - p.x;
        ctx.bezierCurveTo(p.x + dx * 0.45, p.y, p.x + dx * 0.55, c.y, c.x, c.y);
      } else {
        ctx.quadraticCurveTo((p.x + c.x) / 2, (p.y + c.y) / 2, c.x, c.y);
      }
      ctx.stroke();
    });
    ctx.restore();

    laid.forEach((n) => drawNode(ctx, n, C));
    ctx.restore();
  }

  /* ---------- 视野 / 命中 ---------- */

  const toWorld = (x, y) => ({
    x: (x - view.x) / view.scale,
    y: (y - view.y) / view.scale,
  });

  function nodeAt(x, y) {
    const p = toWorld(x, y);
    for (let i = laid.length - 1; i >= 0; i -= 1) {
      const n = laid[i];
      if (Math.abs(p.x - n.x) <= n.w / 2 && Math.abs(p.y - n.y) <= n.h / 2) return n;
    }
    return null;
  }

  function zoomAt(px, py, factor) {
    const ns = clamp(view.scale * factor, MIN_SCALE, 3);
    const k = ns / view.scale;
    view.x = px - (px - view.x) * k;
    view.y = py - (py - view.y) * k;
    view.scale = ns;
    userAdjusted = true;
    draw();
  }

  /* ---------- 交互 ---------- */

  bindPointer(canvas, {
    pick(x, y) {
      const n = nodeAt(x, y);
      press = { node: n, x, y, vx: view.x, vy: view.y, moved: false };
      return n ? n.id : 'pan';
    },
    move(id, x, y) {
      if (!press) return;
      const dx = x - press.x;
      const dy = y - press.y;
      if (!press.moved && Math.hypot(dx, dy) > 4) press.moved = true;
      if (press.moved) {
        view.x = press.vx + dx;
        view.y = press.vy + dy;
        userAdjusted = true;
        draw();
      }
    },
    up(id, x, y) {
      if (press && !press.moved && press.node && nodeAt(x, y) === press.node) toggle(press.node);
      press = null;
    },
    hover(x, y) {
      if (press) return;
      const n = nodeAt(x, y);
      if (n === hovered) return;
      hovered = n;
      canvas.style.cursor = n
        ? (collapsible && n.children.length ? 'pointer' : 'default')
        : 'grab';
      draw();
    },
    leave() {
      if (press) return;
      hovered = null;
      canvas.style.cursor = 'default';
      draw();
    },
  });

  canvas.addEventListener('wheel', (ev) => {
    if (!ev.ctrlKey && !ev.metaKey) return; /* 普通滚轮留给页面滚动 */
    ev.preventDefault();
    const p = pointerXY(canvas, ev);
    zoomAt(p.x, p.y, Math.exp(-ev.deltaY * 0.0015));
  }, { passive: false });

  bFit.addEventListener('click', () => {
    userAdjusted = false;
    fitView();
    draw();
  });
  bIn.addEventListener('click', () => zoomAt(cv.W / 2, cv.H / 2, 1.25));
  bOut.addEventListener('click', () => zoomAt(cv.W / 2, cv.H / 2, 0.8));
  bExpand.addEventListener('click', () => setAllCollapsed(() => false));
  bCollapse.addEventListener('click', () => setAllCollapsed((n) => n.depth >= 1));

  onScreen(host, (v) => {
    onScreenVisible = v;
    if (!v) {
      cancelAnim();
    } else {
      draw();
    }
  });

  /* ---------- 启动 ---------- */

  relayout();
  draw();
  /* resize 与主题切换都经这里：用户没手动缩放时，resize 后重新适应画布。 */
  cv.redraw = () => {
    if (!userAdjusted) fitView();
    draw();
  };

  return {
    destroy() {
      destroyed = true;
      cancelAnim();
      cv.redraw = null;
    },
  };
}
