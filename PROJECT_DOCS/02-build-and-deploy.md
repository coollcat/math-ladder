# 构建、检查与部署

## 构建链

```bash
npm ci
npm run build
# = npm run validate
#   && npm run gen:knowledge-review
#   && npm run check:sync
#   && node scripts/gen-chapters-data.mjs
#   && docusaurus build
#   && node mechanical-audit.cjs
```

环境变量：

| 变量 | 作用 |
| --- | --- |
| `URL` | 站点绝对地址，CI 传 `https://math.deeplab.icu` |
| `ML_ON_BROKEN_LINKS` | `throw`（默认）或 `warn`；`warn` 仅用于课文补写期 |
| `ML_SYNC_API` | 同步接口地址，默认同源 `/api` |

## 检查脚本

| 命令 | 脚本 | 检查什么 | 在 build 里 |
| --- | --- | --- | --- |
| `npm run validate` | `scripts/validate.mjs` | front matter、篇目、先修顺序、viz/quiz/exercise 结构、工具登记 | 是 |
| `npm run gen:knowledge-review` | `scripts/knowledge-audit/generate.mjs` | 从 `reviews/*.json` 生成 `static/knowledge-review/`（逐课 JSON + 汇总） | 是 |
| `npm run check:knowledge-review` | 同上 `--check` | 生成物是否与核验记录、当前课文 hash 同步 | 否 |
| `npm run check:sync` | `scripts/check-chapter-sync.mjs` | 章名/短名/卷号与各章 `index.md` 一致、无手写章节表 | 是 |
| `npm run audit` | `mechanical-audit.cjs` | 源码 h2 vs 产物 h2、缺页、Python 围栏 compile（用 `PYTHON` 或 `python3`） | 是（最后一步） |
| `npm run audit:guides` | `scripts/audit-unit-guides.mjs` | `UNIT_GUIDES/` 与章节结构对账 | 否 |
| `npm run check:py-run` | `scripts/check-py-run.mjs` | 用 Pyodide 实跑 `@check`（需本地 `_ai-workspace/pyodide-runtime`） | 否 |
| `node scripts/check-lab-syntax.mjs` | 同名 | lab 组件语法快速体检，不用整站构建 | 否 |
| `node scripts/check-answer-leak.mjs` | 同名 | 答案/提示泄漏扫描 | 否 |
| `node scripts/lab-engine-selftest.mjs` | 同名 | 数值引擎自检 | 否 |
| `npm run gen:graph` | `gen-graph.mjs` | 重建图谱、课数与先修索引 | 否 |
| `npm run gen:chapters` | `gen-chapters-data.mjs` | 重建章级 JSON | 是 |
| `npm run gen:references` | `gen-references.mjs` | 重建各章 `999-references.md` | 否 |
| `node scripts/fetch-papers.mjs` | 同名 | 下载论文 PDF 到 `static/papers/` | 否 |

## CI

`.github/workflows/build.yml`：push `main` 或手动 `workflow_dispatch`。Node 22、`npm ci`、`npm run build`，成功后上传 artifact `math-ladder-build`（保留 3 天，zip 约 56 MB / 解压约 400 MB / 约 4900 文件，以最近一次 run 为准）。实测一次约 4–5 分钟。

服务器（3.9 GB 内存）**不做**本地完整构建；需要产物就从 CI 下载。

## 部署

线上：`https://math.deeplab.icu` 由 `subdomains-443.conf` 直服静态目录 `/var/www/math.deeplab.icu`（`deploy:www-data`，目录 2775 / 文件 644），证书 `/etc/letsencrypt/live/etf.deeplab.icu`（SAN 含 etf/math/alist）。旧的 `/opt/math-ladder` 与 `:8802` 站点已于 2026-12-11 删除。

发布步骤：

```bash
# 推 main 即自动构建 + 部署；也可手动触发并跟踪
gh workflow run build.yml -R coollcat/math-ladder
gh run watch -R coollcat/math-ladder
```

部署 job 从 artifact 取产物，用 rsync `--delete --chmod=D755,F644` 同步到服务器，随后做首页 200 冒烟检查。手动发布细节与服务器一次性配置见 `deploy/README-部署.md`。

## 验收

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://math.deeplab.icu/
```

再抽查：首页 title、任一章 `/docs/…/`、`/search-index.json`、知识核验标记（一课 `verified` 与一课 `needs_correction`）、3 个随机 `/assets/*.js` 与磁盘字节数一致；移动端（≤996px）打开汉堡菜单 →「章节目录」应出现章内二级导航。

## 回滚与已知脆弱点

- 回滚：`git revert` 后推 `main`，或在 Actions 中重跑上一次成功的 run。
- 生成物半自动：`gen-graph` 不在 build 里，改了章节元数据但忘了跑生成器，构建仍会绿；`check:sync` 只校章名/短名/卷号/课数。
- 死链闸门只覆盖渲染后链接；源级 Markdown 链接与锚点默认是 `warn`，需要额外把关。
- `mechanical-audit` 必须在 `build/` 存在时运行；单独 `npm run audit` 会报大量「missing build page」。
