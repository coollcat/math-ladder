# PROJECT_DOCS

按领域拆的三份事实文档。所有内容以仓库代码为准；与代码冲突时改文档，不改事实。

| 文档 | 回答什么问题 | 以什么为准 |
| --- | --- | --- |
| [01-architecture.md](./01-architecture.md) | 页面从哪来、代码怎么分层、数据流怎么走、生成物有哪些 | `src/`、`docusaurus.config.js`、`sidebars.js` |
| [02-build-and-deploy.md](./02-build-and-deploy.md) | 本地怎么跑、检查链有哪些、CI 怎么建、线上怎么换产物 | `package.json`、`.github/workflows/build.yml`、nginx 站点配置 |
| [03-content-system.md](./03-content-system.md) | 课文怎么组织、front matter 怎么写、围栏怎么选、常见坑 | `docs/`、`LESSON_TEMPLATE.md`、`scripts/validate.mjs` |

其他文档：

- [README.md](../README.md)：一页看懂项目与发布流程。
- [AGENTS.md](../AGENTS.md)：红线、影响面、并发与收尾清单。
- [UNIT_GUIDES/](../UNIT_GUIDES/)：各章实现细节与坑档案。
- [LESSON_TEMPLATE.md](../LESSON_TEMPLATE.md)：写课模板。
