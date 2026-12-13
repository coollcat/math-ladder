# 内容系统

## 目录与计数

- `docs/` 下 79 个章目录（`00-…` ~ `78-…`），外加 `docs/intro.md`。
- 每章一个 `index.md`（章名、短名、卷号、课表）和若干课文件；文件名前缀数字决定排序。
- 每章还有一份 `999-references.md`（`gen-references.mjs` 产物）。
- 全站 1205 个 Markdown；**1031 门课**是图谱口径（排除章 `index.md`、`999-references.md`、第 17 章导读、`COMPONENT_SPEC.md`）。

## front matter 合同

```yaml
---
title: 导数：瞬时变化率
lesson_id: calculus/derivative
prereqs:
  - calculus/limits
introduces_math: []
introduces_builtin: []
introduces_import: []
---
```

| 字段 | 要求 |
| --- | --- |
| `title` | 必有；读者可见，不带数字前缀 |
| `lesson_id` | 必有且唯一；`章/课` 形式 |
| `prereqs` | 前列课必须先讲；顺序错会被 `validate` 拦 |
| `introduces_*` | 登记本课首次引入的数学工具 / 内建 / import，供后续课引用 |
| `difficulty` | 可选，1–5 整数 |
| `volume` / `layer` / `track` | 第 18 章起的课必填；取值受 `validate.mjs` 词表限制 |

章节元数据（`index.md`）：`title`、`short`、`volume`，是首页/图谱/知识树的唯一来源。

## 围栏语法

| 围栏 | 渲染成 | 解析方 |
| --- | --- | --- |
| ` ```python ` | 浮窗执行按钮（Pyodide） | `enhancer.js` |
| ` ```exercise ` | 判题卡（`@title/@check/@hint`） | `enhancer.js` |
| ` ```quiz ` | 选择题卡（恰好一个 `[*]`） | `enhancer.js` |
| ` ```viz ` | 交互可视化（spec JSON） | `viz.js`（冻结） |
| ` ```lab ` | 实验组件（按章注册） | `lab/index.js` |
| ` ```paper ` | 文献卡 | `enhancer.js` |

## 校验器关心的东西

`scripts/validate.mjs` 会拦：

- 缺 front matter / 缺 `title`；
- 先修课排在本课之后或同位；
- `difficulty` 非法、18 章后缺 `volume/layer/track`；
- `viz` 引用了不存在的渲染器或参数类型不对；
- `quiz` 没有恰好一个正确项、`exercise` 缺 `@title/@check/@hint`；
- 引用了未登记的工具（`introduces_*` 词表）。

`mechanical-audit.cjs` 再比对源码 h2 与产物 h2、缺页，并把 Python 围栏整体 compile 一遍。

`npm run check:knowledge-review` 另行校验知识核验记录与当前课文 hash 是否同步；记录协议与状态含义见 `scripts/knowledge-audit/README.md`。

## 常见坑

- **行内公式里的 `\{` / `\}`** 会让 MDX 整段塌成纯文本；用 `\lbrace` / `\rbrace` 并注意空格。
- **显示公式必须单行** `$$…$$`，跨行同样塌。
- **不许手改生成物**（`999-references.md`、`full-graph-data.js`、`prereqs/*.json` 等）；改数据源再跑生成器。
- **改课文后刷新知识核验**：`npm run gen:knowledge-review`；`static/knowledge-review/` 是生成物，记录源在 `scripts/knowledge-audit/reviews/`。
- **加删课之后**要跑 `gen:graph` 与 `gen:chapters`，并同步 `ROADMAP.md`、`BACKFILL_LOG.md` 的计数。
- **`@check` 必须实跑**，不能心算；`round` 是银行家舍入，`1` 与 `1.0` 打印不同。
- **前向指引要 grep**：写「第 N 章会讲 X」前确认那章真讲了。
