import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { openInConsole, loadVizModule } from '../pyrunner/enhancer';
import { allChapterGroups, siteStats } from '@site/src/components/ml-home/data';
import { ContinueButton, ProgressStrip } from '@site/src/components/ml-home/LearningEntry';
import { Icon } from '@site/src/components/icons';
import HomeTree from '@site/src/components/ml-home/HomeTree';
import '../css/home.css';

/* viz.js（约 514KB 的前五卷可视化单体）**不能静态 import**：首页 hero 只用到其中
   一个纯绘制函数 drawSinesFrame，静态引会把它整份打进首页 chunk —— 实测产物里
   viz 因此存在两份（首页 chunk 一份、enhancer 动态加载一份）。改成在 effect 里
   动态加载，首页 chunk 即可甩掉这 514KB，纸带首帧延后一拍。

   加载走 enhancer 的 loadVizModule()（全站唯一的 viz 动态 import 调用点，
   自带 memoize）：如果这里另写一句 import('../pyrunner/viz')，bundler 会按
   调用点各生成一份 chunk，实测多出 299KB。 */
function HeroWave() {
  const ref = React.useRef(null);
  const ioRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let raf = null;
    let t = 0;
    let W = 800;
    let disposed = false;
    const H = 170;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      W = Math.max(320, canvas.parentElement.clientWidth || 800);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const terms = [1, 3, 5, 7, 9];

    let drawSinesFrame = null;
    const frame = () => {
      if (!document.body.contains(canvas)) { raf = null; return; }
      drawSinesFrame(ctx, W, H, t, terms);
      t += 0.03;
      raf = requestAnimationFrame(frame);
    };
    /* 模块到手才开画；若 effect 已卸载则丢弃，避免对已卸载画布作画 */
    const begin = (draw) => {
      if (disposed || !draw) return;
      drawSinesFrame = draw;
      if (reduced) {
        drawSinesFrame(ctx, W, H, 0, terms);
      } else {
        /* 只在**看得见**的时候跑：这块示波器纸带在首屏，但用户一往下滚它就
           完全不可见了，而每帧重画 5 条正弦叠加（800×170 的 canvas）是首屏
           最贵的一笔持续开销。滚出视口就停、滚回来接着走。 */
        let visible = true;
        const start = () => {
          if (raf || !visible || !document.body.contains(canvas)) return;
          raf = requestAnimationFrame(frame);
        };
        const stop = () => {
          if (raf) cancelAnimationFrame(raf);
          raf = null;
        };
        if (typeof IntersectionObserver === 'function') {
          const io = new IntersectionObserver(
            (entries) => {
              visible = entries.some((e) => e.isIntersecting);
              if (visible) start();
              else stop();
            },
            { threshold: 0.01 },
          );
          io.observe(canvas);
          ioRef.current = io;
        } else {
          start();
        }
        start();
      }
    };

    loadVizModule()
      .then((m) => begin(m.drawSinesFrame))
      .catch(() => {
        /* viz 拉不到就让 hero 空着——纸带是装饰，不该影响首页可用性 */
      });

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      if (ioRef.current) {
        ioRef.current.disconnect();
        ioRef.current = null;
      }
      window.removeEventListener('resize', resize);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="ml-hero__canvas"
      aria-label="动画：多个正弦波叠加逼近方波"
      role="img"
    />
  );
}

/* ---- 首页试玩：把一段示例代码装进浮窗控制台 ---- */

const TRY_SOURCE = [
  '# 随手改、随手跑——这就是全书的上课方式',
  'phi = (1 + 5 ** 0.5) / 2   # 黄金比',
  'print(phi)',
  '',
  '# 它满足 x^2 = x + 1？验一下：',
  'print(phi ** 2 - phi - 1)',
].join('\n');

function TryButton() {
  return (
    <button
      type="button"
      className="button button--primary button--sm ml-demo__run"
      onClick={() =>
        openInConsole({ key: 'py-home-try', title: '首页试玩', source: TRY_SOURCE })
      }
    >
      ▶ 在浮窗里跑一下
    </button>
  );
}

/* ---- 英雄区导语：桌面全展开，手机收成 2 行 + 「展开」 ----
 * 手机首屏只该承担「标题 + 一句话导语 + 主按钮」这三件事；这段七卷说明
 * 三百多字，一上来就把按钮推到第二屏去（实测 390×844 下按钮在 y≈595）。
 * 折叠状态**只由 CSS 的 clamp 实现、且只写在 ≤996px 的媒体查询里**，
 * 桌面端永远整段显示——所以初始 state 取 false 不会让桌面端少一段话，
 * 也不会造成 SSR/水合失配（服务端与首帧都渲染同一个结构）。 */
function HeroNote() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="ml-hero__notebox">
      <p className={'ml-hero__note' + (open ? ' is-open' : '')}>
        内容按七卷组织：卷一《数学地基》铺底；卷二高等核心、卷三离散计算、卷四概率信息、卷五应用
        AI、卷六《工程与系统》全线成稿；卷七《物理与前沿交叉》把数学搬进物理与神经科学的主战场——狭义相对论、哈密顿力学与脑机接口。每个概念配一个能动手的交互，新工具先讲它的来历，代码块都能当场修改运行。
      </p>
      <button
        type="button"
        className="ml-hero__notebtn"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? '收起' : '七卷都写了什么？展开'}
      </button>
    </div>
  );
}

/* ---- 迷你选择题：现场演示 quiz 组件 ---- */

function MiniQuiz() {
  const [picked, setPicked] = React.useState(null);
  const opts = ['True', 'False'];
  return (
    <fieldset className="ml-demo__quiz">
      <legend className="ml-quiz__q">Python 里 0.1 + 0.2 == 0.3 的结果是？</legend>
      <div className="ml-quiz__opts">
        {opts.map((t) => (
          <label key={t} className="ml-quiz__opt">
            <input
              type="radio"
              name="home-quiz"
              checked={picked === t}
              onChange={() => setPicked(t)}
            />
            <span>{t}</span>
          </label>
        ))}
      </div>
      {picked && (
        <div
          role="status"
          className={'ml-quiz__fb ' + (picked === 'False' ? 'ml-quiz__fb--ok' : 'ml-quiz__fb--no')}
        >
          {picked === 'False'
            ? '答对了！浮点有尾差：实际是 0.30000000000000004。第 2 章小数课专门拆招。'
            : '不对哦——打印 0.1 + 0.2 看看尾巴。第 2 章小数课专门拆招。'}
        </div>
      )}
    </fieldset>
  );
}

/* ---- 章节芯片墙：按卷分组的全站章节速览 ---- */

function ChapterWall() {
  const groups = React.useMemo(allChapterGroups, []);
  return (
    <div className="ml-wall">
      {groups.map((g) => (
        <div key={g.n} className={'ml-wall__group' + (g.status === 'done' ? '' : ' ml-wall__group--plan')}>
          <div className="ml-wall__head">
            <h3 className="ml-wall__vol">{g.n} · {g.title}</h3>
            {/* 2026-09-02：卷首那枚「N 章 · M 课 已开课」徽章去掉了——
                章节数随时在变，写死的统计反而容易误导，芯片墙上数一数就够。 */}
          </div>
          <p className="ml-wall__desc">{g.desc}</p>
          <div className="ml-wall__chips">
            {/* 第 0 章（工具箱）是工具附录，不进知识树，也不在这面墙上重复一次；
                它的入口仍在首屏「从第 0 课开始」。 */}
            {g.chapters.filter((c) => c.n !== 0).map((c) => (
              <Link key={c.n} to={c.to} className="ml-wall__chip" title={`${c.title} · ${c.count} 门课`}>
                <span className="ml-wall__chip-num">{String(c.n).padStart(2, '0')}</span>
                {c.short}
                <span className="ml-wall__chip-count">{c.count}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const s = siteStats();
  return (
    <Layout
      title="数学阶梯 · 从数感到前沿"
      description={`从 1+1 出发的交互式数学路径：七卷 ${s.chapters} 章 ${s.lessons} 门课持续生长，每一步都踩在已学的知识上`}
    >
      <div className="ml-home">
        <header className="ml-hero ml-gridbg">
          <span className="ml-hero__spine" aria-hidden="true">从一加一到人工智能</span>
          <div className="container ml-hero__grid">
            <p className="ml-hero__kicker">交互式数学教程 · 每一步都可运行</p>
            <h1 className="ml-hero__title">
              数学阶梯
              <span className="ml-seal" aria-hidden="true">阶</span>
            </h1>
            <p className="ml-hero__subtitle">从 1+1 出发，每一级台阶都亲手踩上去——一路长到现代数学与 AI 的地基。</p>
            <HeroNote />
            <div className="ml-hero__btns">
              <Link className="button button--primary button--lg" to="/docs/python-tools/conventions">
                从第 0 课开始
              </Link>
              <ContinueButton />
            </div>
            <ProgressStrip />
          </div>
          <div className="container">
            <figure className="ml-hero__scope">
              <HeroWave />
              <figcaption>示波器纸带 · 方波 = 一串正弦波的叠加，卷一路上的风景；这架阶梯的顶端在更远处——现代 AI 的数学。</figcaption>
            </figure>
          </div>
        </header>

        <main>
          <section className="container margin-vert--lg">
            <div className="ml-tree-head">
              <div>
                <h2>一棵会生长的知识树</h2>
              </div>
              <div className="ml-tree-head__links">
                <Link className="button button--primary button--sm" to="/tree">
                  <Icon name="tree" size={15} />
                  打开知识树 →
                </Link>
                <Link className="button button--secondary button--sm button--outline" to="/graph">
                  <Icon name="graph" size={15} />
                  同心环层级图 →
                </Link>
              </div>
            </div>
            <HomeTree />
          </section>

          <section className="container margin-vert--lg">
            <h2>这个站怎么读</h2>
            <p className="ml-section__lead">三种互动方式贯穿全书——现在就能各试一口。</p>
            <div className="row">
              <div className="col col--4 margin-bottom--md">
                <div className="card ml-demo ml-gridbg">
                  <div className="card__body">
                    <h3 className="ml-demo__title">网页组件 · 打开就能玩</h3>
                    <p>
                      数轴、分数盘、单位圆、矩阵变形机……正文里的实验全部即时响应，
                      不装任何东西，拖动滑杆或圆点即可。
                    </p>
                    <Link className="button button--secondary button--sm button--outline" to="/docs/arithmetic/addition">
                      去玩一个 →
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col col--4 margin-bottom--md">
                <div className="card ml-demo ml-gridbg">
                  <div className="card__body">
                    <h3 className="ml-demo__title">浮窗 Python · 免安装真跑</h3>
                    <p>
                      每个代码块都有「▶ 浮窗运行」按钮：代码装进浮窗随便改，
                      变量跨运行保留，matplotlib 出图直接显示。
                    </p>
                    <TryButton />
                  </div>
                </div>
              </div>
              <div className="col col--4 margin-bottom--md">
                <div className="card ml-demo ml-gridbg">
                  <div className="card__body">
                    <h3 className="ml-demo__title">判题与测验 · 即时反馈</h3>
                    <MiniQuiz />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="container margin-vert--lg">
            <h2>七卷路线图</h2>
            <p className="ml-section__lead">从地基到前沿的完整阶梯；点任意一章直接进去。</p>
            <ChapterWall />
          </section>

          <section className="container margin-vert--lg">
            <div className="ml-cta-band ml-gridbg">
              <span className="ml-cta-band__glyph" aria-hidden="true">∫</span>
              <div>
                <h2>不知道从哪开始？</h2>
                <p>跟着知识树的箭头走就不会漏：每一课的先修都排在它前面，学到哪都能随时回溯来路。</p>
              </div>
              <div className="ml-cta-band__btns">
                <Link className="button button--primary button--lg" to="/docs/python-tools/conventions">
                  从第 0 课开始 →
                </Link>
                <Link className="button button--secondary button--lg button--outline" to="/graph">
                  同心环图谱 →
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
