const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => (
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
  ));
}

function fences(text) {
  const lines = text.split(/\r?\n/);
  const result = [];
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(/^```([a-zA-Z0-9_-]+)(?:\s+(.*))?$/);
    if (!match) continue;
    const end = lines.indexOf('```', i + 1);
    if (end < 0) break;
    result.push({ lang: match[1], meta: match[2] || '', code: lines.slice(i + 1, end).join('\n'), line: i + 1 });
    i = end;
  }
  return result;
}

function routeFor(file) {
  const parts = path.relative('docs', file).replace(/\.md$/, '').split(/[\\/]/);
  const stripped = parts.map((part) => (part === 'index' ? '' : part.replace(/^\d+-/, ''))).filter(Boolean);
  return `/docs/${stripped.join('/')}`;
}

const markdown = walk('docs').filter((file) => file.endsWith('.md') && path.basename(file) !== 'COMPONENT_SPEC.md');
const problems = [];
const warnings = []; // 预警级：打印但不作为失败依据
let warnedNoPython = false;

/* ---------- Python compile 体检（批量，2026-10-10 改）----------
 * 原来是**每个块 spawnSync 一次 python**：2686 个块 = 2686 个进程，
 * 在装了 python 的机器上实测约 5 分钟（占整条 build 的大头）。
 * 改成全部收拢后 **一次** python 进程批量 compile：驱动脚本从 stdin 读
 * JSON 数组，逐块 compile，每块输出一行 OK/FAIL。判据完全不变
 * （compile 失败仍是 problems 级），起不了进程仍降级预警。 */
const pyBlocksToCheck = [];

/* 批量 compile 驱动：stdin 收 [{file,line,code}]，逐块 compile 并逐行报告。
   用 -I -X utf8 与原逐块调用保持同样的隔离与编码口径。 */
const PY_BATCH_DRIVER = `
import sys, json
try:
    data = json.load(sys.stdin)
except Exception as exc:
    print('BADINPUT ' + str(exc).replace(chr(10), ' '))
    sys.exit(2)
for i, item in enumerate(data):
    try:
        compile(item['code'], '<lesson>', 'exec')
    except BaseException as exc:
        print('FAIL %d %s: %s' % (i, type(exc).__name__, str(exc).replace(chr(10), ' ')))
print('CHECKED %d' % len(data))
`;

function runPythonCompileBatch(blocks) {
  if (!blocks.length) return;
  /* Windows 上通常只有 python，Linux/macOS 只保证 python3。
     CI 靠软链造 python；本机没这个别名时不要静默跳过体检。 */
  const pyBin = process.env.PYTHON || (process.platform === 'win32' ? 'python' : 'python3');
  const res = spawnSync(pyBin, ['-I', '-X', 'utf8', '-c', PY_BATCH_DRIVER], {
    input: JSON.stringify(blocks),
    encoding: 'utf8',
  });
  /* 起不了进程：ENOENT = 本机没装 python；EPERM/EACCES = 环境禁止 spawn
     （例如 CI 沙箱）。降级为预警，别把「体检跑不了」当成「代码有错」。 */
  const spawnBlocked =
    res.error &&
    (res.error.code === 'ENOENT' ||
      res.error.code === 'EPERM' ||
      res.error.code === 'EACCES');
  if (spawnBlocked) {
    if (!warnedNoPython) {
      warnings.push(`起不了 python 进程（${res.error.code}），跳过全部 Python compile 体检`);
      warnedNoPython = true;
    }
    return;
  }
  if (res.status !== 0) {
    const detail = (res.stderr || res.stdout || res.error?.message || `status=${res.status}`).trim();
    problems.push(`Python compile 批量体检异常：${detail.split('\n')[0]}`);
    return;
  }
  const checked = /CHECKED (\d+)/.exec(res.stdout || '');
  for (const line of (res.stdout || '').split('\n')) {
    const m = /^FAIL (\d+) (.+)$/.exec(line.trim());
    if (!m) continue;
    const block = blocks[Number(m[1])];
    if (block) problems.push(`${block.file}:${block.line}: Python compile failed: ${m[2]}`);
  }
  if (checked && Number(checked[1]) !== blocks.length) {
    warnings.push(`Python compile 批量体检只报告了 ${checked[1]}/${blocks.length} 块`);
  }
}

/* ---------- viz type 白名单（RENDERERS 键集合） ----------
   从 src/pyrunner/viz.js 尾部 type→renderer 映射表用正则抠取全部键，
   同时覆盖带引号（'eigen-direction'）与不带引号（elimination）两种形式；
   不手工抄列表，渲染器增删后闸门自动跟随，杜绝审计误报/漏报组件名。
   提取失败（源码缺失或结构漂移）时降级为跳过 type 白名单校验并打 [warn]。 */
function extractVizTypes(vizPath) {
  let src = '';
  try {
    src = fs.readFileSync(vizPath, 'utf8');
  } catch (error) {
    void error;
    return null;
  }
  const block = src.match(/const RENDERERS = \{([\s\S]*?)\n\}/);
  if (!block) return null;
  return new Set(
    [...block[1].matchAll(/(^|\n)\s*(?:([A-Za-z_]\w*)|['"]([^'"]+)['"])\s*:/g)].map(
      (m) => m[2] || m[3],
    ),
  );
}

const VIZ_TYPES = extractVizTypes(path.join('src', 'pyrunner', 'viz.js'));
if (!VIZ_TYPES || !VIZ_TYPES.size) {
  warnings.push('src/pyrunner/viz.js 的 RENDERERS 键集合提取失败，本轮回避 viz type 白名单校验（检查源文件是否被重构）');
}
let sourceH2 = 0;
let builtH2 = 0;
let pythonBlocks = 0;
let vizBlocks = 0;

for (const file of markdown) {
  const text = fs.readFileSync(file, 'utf8');
  const relative = path.relative('.', file).replace(/\\/g, '/');
  const frontMatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  if (/^draft:\s*true\s*$/m.test(frontMatter)) continue;
  const h2 = (text.match(/^##\s/gm) || []).length;
  sourceH2 += h2;
  const route = routeFor(file);
  const htmlPath = path.join('build', route, 'index.html');
  if (!fs.existsSync(htmlPath)) {
    problems.push(`${relative}: missing build page ${route}`);
  } else {
    const html = fs.readFileSync(htmlPath, 'utf8');
    const rendered = (html.match(/<h2\b/g) || []).length;
    builtH2 += rendered;
    if (rendered !== h2) problems.push(`${relative}: h2 source=${h2} build=${rendered}`);
  }
  if (/\\[{}]/.test(text)) problems.push(`${relative}: literal escaped brace`);
  const multilineMath = text.split(/\r?\n/).filter((line) => {
    const trimmed = line.trim();
    return trimmed.startsWith('$$') && (trimmed.slice(2).match(/\$\$/g) || []).length === 0;
  });
  if (multilineMath.length) problems.push(`${relative}: multiline display math (${multilineMath.length})`);
  // 缩进式 $$ 预警：目前均未触发 MDX 降级，但集中出现在有序列表里，数量会随写作漂移，统一顶格可彻底规避
  // 注意：围栏状态机只识别 ``` 围栏；~~~ / 四反引号围栏内的 $$ 会被误报（当前全库 0 处，引入时需同步扩展此判断）
  const indentedMath = [];
  let inFence = false;
  const srcLines = text.split(/\r?\n/);
  for (let li = 0; li < srcLines.length; li += 1) {
    if (/^```/.test(srcLines[li])) inFence = !inFence;
    else if (!inFence && /^[ \t]+\$\$/.test(srcLines[li])) indentedMath.push(li + 1);
  }
  if (indentedMath.length) warnings.push(`${relative}: indented display math x${indentedMath.length} (lines ${indentedMath.join(',')})`);
  let lastExerciseChecks = null; // 详解-@check 脱节预警：记住最近一个 exercise 的期望输出
  for (const block of fences(text)) {
    const before = text.split(/\r?\n/).slice(0, block.line - 1);
    const detailsOpen = before.filter((line) => line.trim() === '<details>').length;
    const detailsClose = before.filter((line) => line.trim() === '</details>').length;
    const insideDetails = detailsOpen > detailsClose;
    if (block.lang === 'viz') {
      vizBlocks += 1;
      /* 与 validate.mjs 同口径：先剥行注释与尾逗号（历史宽容写法），再逐块 JSON.parse。
         [error] 解析失败 / spec 非对象 / type 不在 RENDERERS 键集合；[warn] 缺失 type。 */
      const stripped = block.code.replace(/^\s*\/\/.*$/gm, '').replace(/,\s*([}\]])/g, '$1');
      let spec = null;
      try {
        spec = JSON.parse(stripped);
      } catch (error) {
        problems.push(`${relative}:${block.line}: invalid viz JSON ${error.message}`);
        continue;
      }
      if (spec === null || typeof spec !== 'object' || Array.isArray(spec)) {
        problems.push(`${relative}:${block.line}: viz spec 必须是 JSON 对象`);
      } else if (typeof spec.type !== 'string' || !spec.type.trim()) {
        warnings.push(`${relative}:${block.line}: viz 块缺少 type 字段`);
      } else if (VIZ_TYPES && VIZ_TYPES.size && !VIZ_TYPES.has(spec.type)) {
        problems.push(
          `${relative}:${block.line}: 未知 viz 类型 "${spec.type}"（可用键见 src/pyrunner/viz.js 的 RENDERERS）`,
        );
      }
    }
    if (block.lang === 'quiz' && block.code.includes('$')) problems.push(`${relative}:${block.line}: KaTeX in quiz`);
    if (block.lang === 'exercise') {
      lastExerciseChecks = (block.code.match(/^#\s*@check:\s*(.*)$/gm) || [])
        .map((s) => s.replace(/^#\s*@check:\s*/, '').trim())
        .filter(Boolean);
    } else if (block.lang === 'python' && insideDetails && lastExerciseChecks && lastExerciseChecks.length) {
      // 预警级（严格口径，防历史「照抄详解过不了判题」P0 复发）：
      // 仅当详解代码块除注释/空行外的每一行都是 print('字面量') 时才比对——
      // 此时输出与 @check 完全静态可判；含 f-string/计算的动态详解跳过不误报。
      const stmts = block.code
        .split(/\r?\n/)
        .map((l) => l.replace(/#.*$/, '').trim())
        .filter(Boolean);
      const isLiteralPrint = (l) => /^print\(\s*(['"])([^'"]*)\1\s*(?:,\s*(['"])([^'"]*)\3\s*)*\)$/.test(l);
      if (stmts.length && stmts.every(isLiteralPrint)) {
        const hay = stmts.join('\n');
        const missing = lastExerciseChecks.filter((c) => !hay.includes(c));
        if (missing.length === lastExerciseChecks.length) {
          warnings.push(`${relative}:${block.line}: details 详解输出疑似与 @check 脱节（期望：${lastExerciseChecks.join(' | ')}）`);
        }
      }
    }
    if ((block.lang === 'python' || block.lang === 'exercise') && !insideDetails) {
      pythonBlocks += 1;
      if (/^\s*input\s*\(/m.test(block.code)) problems.push(`${relative}:${block.line}: input()`);
      if (/^\s*while\s+True\s*:/m.test(block.code)) problems.push(`${relative}:${block.line}: while True`);
      pyBlocksToCheck.push({ file: relative, line: block.line, code: block.code });
    }
  }
}

/* 全部块收拢完，一次 python 进程批量 compile（见 runPythonCompileBatch 注释） */
runPythonCompileBatch(pyBlocksToCheck);

console.log(`markdown=${markdown.length} sourceH2=${sourceH2} builtH2=${builtH2} pythonBlocks=${pythonBlocks} vizBlocks=${vizBlocks} vizTypes=${VIZ_TYPES ? VIZ_TYPES.size : 0} problems=${problems.length} warnings=${warnings.length}`);
for (const problem of problems) console.log(problem);
for (const warning of warnings) console.log(`[warn] ${warning}`);
process.exit(problems.length ? 1 : 0);
