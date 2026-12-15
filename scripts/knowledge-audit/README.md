# 课程知识核验

只记录尚未解决的知识问题。没有问题的课程不建记录，页面也不显示任何标记；记录里不写状态、结论摘要或覆盖率。

## 记录原则

- 一条记录对应一门课，至少包含一个具体问题；问题解决后删除该条记录，而不是改成「已通过」。
- 问题要可复核：精确原文、行号、原因、修正建议，必要时附实际读过的资料。
- 结构检查通过、程序能运行、没有发现问题，都不能单独证明知识正确；证据不足就写清缺什么，不猜。
- 核验范围与知识图谱的正式课程一致：排除章首页、参考资料页、组件规格、第 17 章导读、使用说明和 `draft: true` 课文。

## 数据流

```bash
# 从源记录与当前课文生成单课文件及汇总
npm run gen:knowledge-review

# 只读检查生成物是否与记录、当前课文一致
npm run check:knowledge-review

# 记录协议、精确引文、路径与输出同步的独立测试
node --test scripts/knowledge-audit/generate.test.mjs
```

输入是 `reviews/*.json`，输出是 `static/knowledge-review/`；输出勿手改。正式 `npm run build` 会在课程结构校验后重新生成。全量构建沿用项目规定，在 GitHub Actions 执行。

只有存在记录的课程才会生成单课 JSON；`summary.json` 只汇总课程总数、有问题课程数与问题本身。页面按 `lesson_id` 按需读取单课文件，不下载汇总表。

## 记录协议

每个文件含 `schema_version: 1`、`reviewer`、`scope` 与 `reviews` 数组。每条课程记录包含：

- `file`：相对项目根的原始课文路径，必须指向实际正式课程。
- `lesson_id`：与当前课文 front matter 一致。
- `sha256`：原始 UTF-8 字节的 64 位小写十六进制摘要，保留 BOM 与换行差异。
- `sources`（可选）：`{title, url, supports}` 数组；资料必须实际读取，不得把搜索摘要或猜测网址当作原文依据。
- `issues`：问题数组，至少一项，每项为 `{severity, line, claim, reason, suggestion}`。`severity` 为 `error` 或 `warning`，`line` 从 1 开始，`claim` 必须是该行起的精确原文；多行引文保留真实换行。

不接受的字段（如 `status`、`summary`、`reviewed_at`、`checked_claims`、`checks`）会被生成器直接报错。`sha256` 与当前课文不一致的记录不会输出到页面，必须重审并更新 `sha256` 后才能重新出现。已有记录应在原所属文件更新，跨文件重复登记会被拒绝。

生成器能校验格式、路径、版本连接与引文，不能代替审查员判断来源是否支持结论。

## 代码核验的边界

浏览器使用 Pyodide，本机 Python 的第三方库版本可能不同。环境缺包、显示后端差异和包版本差异必须与课程错误区分。

`audit-py-solutions.py` 自动抽取的是解答区最长的可运行代码块。完整答案包含多个块、代码只作交叉验算或多打印了诊断值时，自动比对可能不符。必须回到题目核实，不能把脚本的每项不符直接标成错误。
