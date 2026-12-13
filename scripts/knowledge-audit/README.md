# 课程知识核验

核验数据与课文分开保存。课程页按 `lesson_id` 读取单课记录，默认折叠展示状态，展开后显示核验范围、原始资料、实际检查结果及问题引文。

## 状态含义

| 数据状态 | 页面标记 | 条件 |
| --- | --- | --- |
| `verified` | 已核验 | 已阅读全文，记录中的核心知识与证据一致，没有未解决问题。不能据此推断全部代码、图形和交互都经过验收。 |
| `needs_correction` | 需修正 | 至少一项已确认错误，记录精确引文、行号、原因和修正建议。 |
| `needs_verification` | 待核实 | 明确记录尚缺的来源、实跑或其他核验，不将证据不足当作正确或错误。 |
| `unreviewed` | 未审查 | 没有审查记录；页面请求失败时也会明确按无可用记录展示。 |
| `stale` | 内容变更，需复核 | 当前课文字节的 SHA256 与原审查版本不同。旧记录仍可展开，但不会沿用“已核验”。 |

核验范围与知识图谱的正式课程一致：排除章首页、参考资料页、组件规格、第17章导读、使用说明和 `draft: true` 课文。结构检查通过、程序能运行、没有发现问题，均不能单独证明知识正确。

## 修改与检查

```bash
# 从源记录与当前课文生成单课文件及汇总
npm run gen:knowledge-review

# 只读检查生成物是否与记录、当前课文一致
npm run check:knowledge-review

# 核验数据协议、精确引文、内容变化与路径检查的独立测试
node --test scripts/knowledge-audit/generate.test.mjs
```

正式 `npm run build` 会在课程结构校验后重新生成核验文件。全量构建沿用项目规定，在 GitHub Actions 执行。

输入是 `reviews/*.json`，输出是 `static/knowledge-review/`；输出勿手改。汇总文件同时列出全部课程、真实覆盖率、问题与来源记录位置。逐课页面不下载整张汇总表。

重审某课时，先读取当前全文，再核对知识与来源。只有完成重审后才能更新该课 `sha256`、`reviewed_at` 和结论；不能仅刷新摘要来消除 `stale`。已有记录应在原所属文件更新，跨文件重复登记会被拒绝。

## 记录协议

每个文件含 `schema_version: 1`、`reviewer`、`scope` 与 `reviews` 数组。每条课程记录包含：

- `file`：相对项目根的原始课文路径，必须指向实际正式课程。
- `lesson_id`：与当前课文 front matter 一致。
- `sha256`：原始 UTF-8 字节的64位小写十六进制摘要，保留 BOM 与换行差异。
- `reviewed_at`：带时区的 ISO8601 时间。
- `status`：审查员只写 `verified`、`needs_correction` 或 `needs_verification`；其他状态由生成器判定。
- `summary`：中文结论与实际核验限制。
- `checked_claims`：实际核对过的知识点，不得用通用模板冒充逐课审查。
- `sources`：至少一项 `{title, url, supports}`；资料必须实际读取，不得将搜索摘要或猜测网址当作原文依据。
- `checks`：至少一项 `{kind, description, result}`；`kind` 为 `source`、`calculation`、`code` 或 `counterexample`，未运行不得写通过。
- `issues`：问题数组，每项为 `{severity, line, claim, reason, suggestion}`。`severity` 为 `error` 或 `warning`，`line` 从1开始，`claim` 必须是该行起的精确原文。多行引文保留真实换行。

`verified` 必须没有未解决问题；有 `error` 必须标为 `needs_correction`。生成器能校验格式、版本连接和引文，不能代替审查员判断来源是否支持结论。

## 代码核验的边界

浏览器使用 Pyodide，本机 Python 的第三方库版本可能不同。环境缺包、显示后端差异和包版本差异必须与课程错误区分。

`audit-py-solutions.py` 自动抽取的是解答区最长的可运行代码块。完整答案包含多个块、代码只作交叉验算或多打印了诊断值时，自动比对可能不符。必须回到题目核实，不能把脚本的每项不符直接标成错误。
