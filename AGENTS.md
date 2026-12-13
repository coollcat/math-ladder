# AGENTS.md · 数学阶梯仓库协作规则

写给未来在这个仓库工作的 AI 与人类。只保留**红线、影响面、流水线**；项目全貌看 [README.md](./README.md)，实现细节看 [UNIT_GUIDES/](./UNIT_GUIDES/) 与 [LESSON_TEMPLATE.md](./LESSON_TEMPLATE.md)。

## 项目是什么

「数学阶梯」：从 1+1 到人工智能与前沿数学的中文交互式教程站。Docusaurus 3.10 纯静态站；`docs/` 下 79 个章目录，**1031 门课**（口径：`scripts/gen-graph.mjs` 统计，排除各章 `index.md`、`999-references.md`、第 17 章导读与 `COMPONENT_SPEC.md`）。

核心是一层客户端 DOM 增强：`src/pyrunner/enhancer.js` 扫描 Markdown 渲染出的代码块，按语言分派成 Python 浮窗、判题、测验卡、文献卡、可视化组件；Python 全部在浏览器里用 Pyodide 执行。

站点终点口径是「从 1+1 到 AI 与前沿数学」，傅里叶只是卷一信号段的枢纽，不是终点。

## 硬红线

1. **合入前必须绿**：`npm run validate`、`npm run check:sync`，以及 CI 上的完整 build。本机（3.9 GB）不做 Docusaurus 全量构建，正式构建只走 GitHub Actions；推 `main` 后必须确认对应 run 成功。
2. **`docs/` 禁用 `.mdx`**，只用纯 Markdown + 自定义围栏。
3. **MDX 双坑**（构建不报错，页面会整段塌成纯文本）：行内公式里不能出现字面 `\{` / `\}`（改 `\lbrace` / `\rbrace`，注意补空格）；显示公式 `$$…$$` 一律单行。
4. **不许删 React 管的 DOM**。quiz/viz/lab/paper 一律「隐藏原容器 + 把卡片插在其后」；python/exercise 只往 buttonGroup 加按钮。所有注入必须有 `dataset.mlBound` 守卫，否则 MutationObserver 死循环。
5. **生成物勿手改**：`src/components/ml-home/full-graph-data.js`、`lesson-count.js`、`static/prereqs/*.json`、`static/graph-chapters/*.json`、`static/knowledge-review/*.json`、`docs/**/999-references.md`、`scripts/papers-local.json`。只改生成器或数据源。
6. **章节元数据只有一个源头**：各章 `index.md` 的 front matter `title / short / volume`。改完跑 `npm run gen:graph`（注意：会丢 `prereqs` 里人工补的 `kind/why/recall`，跑前先 `git diff` 核对）；`check:sync` 会拦「忘了跑生成器」和「`src/` 里又长出 `CH_TITLES` / `CH_SHORT` 手写表」。
7. **`src/pyrunner/viz.js` 冻结只读**（527 KB、约 60 个渲染器）；新交互走 `src/pyrunner/lab/`（lab 围栏），两套系统的归属不能换。
8. **判题 `@check` 必须实跑抄录**，不许心算；正文「初始代码会输出 X」必须与实跑一致（`round` 是银行家舍入，`1` 与 `1.0` 打印不同）。
9. **PDF 链接必须机器验证过**，不编造 ID；拿不到就留 `@page`。
10. **云同步是可选增强**：任何模块不得假设后端存在；后端挂了、断网、本地 `npm start` 都必须静默降级。当前线上没有部署同步服务。

## 写课八条

1. **一课一概念**；难节点可以写长，但不许混入第二个概念。
2. **可视化优先级**：专属交互 → `viz` 组件 → 浮窗 Python → 静态文字，能用上层不用下层。
3. **首现必注释**：Python 里第一次出现的语法/函数/参数必须有中文注释。
4. **front matter 登记新工具**（`introduces_math / introduces_builtin / introduces_import`），`prereqs` 指向更前的课。
5. **标题禁带数字前缀**：读者可见文本写纯标题（`title:`、导览、互链）；`ROADMAP.md` / `UNIT_GUIDES/` 内部清单可带编号。
6. **段号同章一致**（全站不统一是历史现状，写前看同章相邻课）。
7. **`@check` 实跑抄录**；正文里的输出描述必须与实跑一致。
8. **前向指引必须 grep 核实**：写「第 N 章会讲 X」前确认那章真讲了。

## 影响面速查

| 改什么 | 必须一起动 |
| --- | --- |
| 章名 / 短名 / 卷号 | 各章 `index.md` → `npm run gen:graph` → `npm run gen:references`（`999-references` 抄 volume）→ `check:sync`、`validate` |
| 加 / 删一门课 | 该章 `index.md` 课表 → `npm run gen:graph` → `npm run gen:chapters` → `ROADMAP.md` 门数 → `BACKFILL_LOG.md` |
| 加 lab 组件 | `src/pyrunner/lab/components/<kebab>.js` → `src/pyrunner/lab/registries/chNN.js` 字面量 import → `node scripts/check-lab-syntax.mjs` |
| 参考资料 / PDF | `scripts/references-data.json` → `gen-references.mjs`；有 PDF 先 `fetch-papers.mjs`（顺序不能反） |
| 参考资料导图 | `scripts/mindmaps/<章>.json` → `gen-references.mjs` → 重新生成 `999-references` |
| 知识核验记录 / 改课文 | `scripts/knowledge-audit/reviews/*.json` → `npm run gen:knowledge-review` → `npm run check:knowledge-review`（`static/knowledge-review/` 是生成物） |
| 顶栏导航 | `src/theme/Navbar/index.js` 的 `LINKS`（不是 `docusaurus.config.js` 的 `navbar.items`） |
| 七卷配色 | 只改 `src/css/custom.css` 的 `--ml-vol1…7`（亮/暗各一份） |
| 进度 / 练习存储 | `src/learning/progress.js`（唯一存储层），enhancer、右栏挂件、图谱的 `learnState.js` 都从它 import |
| 账号校验口径 | `server/sync-server.mjs`（唯一账号库与哈希实现） |
| `/graph` 或 `/tree` 数据 | `gen:graph` → `gen:chapters`；build 后在完整产物上抽查两页 |

## 工作流

1. 从 `ROADMAP.md` 挑未完成课程 → 按规范写 → `validate` + CI build 全绿。
2. 改交互系统后：CI build 通过 + 手测 python / quiz / exercise 三类块 + 浮窗开关 + 路由切换无重复注入。
3. 改章名或加删课：`gen:graph` + `gen:chapters`，再 `check:sync`。
4. 大改动前可派子代理做对抗审查（判题实测、viz spec 对照、MDX 双坑、prereqs 顺序、h2 计数）。

## 并发规程

- **共享规范先落文件**，成员 prompt 只要求先读该文件，不复制几千字规范。
- 只写分配的文件，不碰 `index.md` 与别人的课文；目录清单、课数、章内链路由主线程统一收尾。
- 并发期不跑 `validate` / `build`（会打架），由主线程统一跑。
- 不写共享 memory 文件；额度中断要主动探进度，卡住就拆主干先交付。

## 收尾自测

- [ ] `npm run validate` 通过（课程闭环、front matter、先修顺序、viz/quiz/exercise 结构）
- [ ] `npm run check:sync` 通过（章名/短名/卷号与 index.md 一致）
- [ ] `npm run check:knowledge-review` 通过（改课文或核验记录后先跑 `gen:knowledge-review`）
- [ ] 推 main 后 CI build 成功（artifact `math-ladder-build` 生成）
- [ ] 改动涉及生成物时，`git diff` 里没有意外丢失的人工字段
- [ ] 线上抽查：首页、一章课文、一个 `viz`/`quiz`/`exercise`、`/graph`、`/tree`
