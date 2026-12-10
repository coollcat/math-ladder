---
title: 第 56 章 · AI for Math
short: AI for Math
description: 定理证明、形式化、LLM 数学推理与符号-神经搜索的前沿接口。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# AI for Math

AI 可以提出猜想、搜索证明、翻译成形式语言并检查每一步。本章不神化模型能力，而是把“数学发现”拆成可验证的搜索、表示与反馈问题。

这一章按下面的路线图推进：


```lab
{
  "type": "mindmap",
  "title": "AI for Math · 全章导图",
  "root": {
    "text": "AI for Math",
    "children": [
      {
        "text": "猜想、证明与可检验性",
        "children": [
          {
            "text": "命题",
            "children": []
          },
          {
            "text": "反例",
            "children": []
          },
          {
            "text": "热身：先看见“素数零件”",
            "children": []
          }
        ]
      },
      {
        "text": "形式化数学与证明助手",
        "children": [
          {
            "text": "公理",
            "children": []
          },
          {
            "text": "推理规则",
            "children": []
          },
          {
            "text": "定理",
            "children": []
          }
        ]
      },
      {
        "text": "搜索制导的证明：从穷举到神经引导",
        "children": [
          {
            "text": "经验价值",
            "children": []
          },
          {
            "text": "探索奖励",
            "children": []
          },
          {
            "text": "探索系数",
            "children": []
          }
        ]
      },
      {
        "text": "猜想生成机",
        "children": [
          {
            "text": "连分数",
            "children": []
          },
          {
            "text": "渐近分式",
            "children": []
          },
          {
            "text": "反例搜索",
            "children": []
          }
        ]
      },
      {
        "text": "Lean 式证明助手工作流",
        "children": [
          {
            "text": "目标态",
            "children": []
          },
          {
            "text": "证明完成",
            "children": []
          },
          {
            "text": "前向",
            "children": []
          }
        ]
      },
      {
        "text": "符号计算与计算机代数",
        "children": [
          {
            "text": "树表示",
            "children": []
          },
          {
            "text": "规则库",
            "children": []
          },
          {
            "text": "规范型",
            "children": []
          }
        ]
      },
      {
        "text": "LLM 的数学推理与幻觉边界",
        "children": [
          {
            "text": "温度采样",
            "children": []
          },
          {
            "text": "best-of-n 配验证器",
            "children": []
          },
          {
            "text": "自洽性多数投票",
            "children": []
          }
        ]
      },
      {
        "text": "蒙特卡洛树搜索与证明策略",
        "children": [
          {
            "text": "访问数",
            "children": []
          },
          {
            "text": "回报和",
            "children": []
          },
          {
            "text": "平均价值",
            "children": []
          }
        ]
      },
      {
        "text": "Autoformalization 与数学语料",
        "children": [
          {
            "text": "命名空间",
            "children": []
          },
          {
            "text": "依赖闭包",
            "children": []
          },
          {
            "text": "全库重检",
            "children": []
          }
        ]
      },
      {
        "text": "LLM Agent：会调用工具的推理循环",
        "children": [
          {
            "text": "任务",
            "children": []
          },
          {
            "text": "动作",
            "children": []
          },
          {
            "text": "确定性",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 560,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [猜想、证明与可检验性](./10-conjecture-proof-checkable.md)——1742 年，哥德巴赫在给欧拉的信里猜：任何大于 2 的偶数都能写成两个素数之和；
2. [形式化数学与证明助手](./20-formal-proof-assistant.md)——一篇论文的审稿人为什么可能看漏一步？；
3. [搜索制导的证明：从穷举到神经引导](./30-search-guided-proving.md)——上一课的检查器能判断“这一步对不对”，但它不会告诉你该走哪一步；
4. [猜想生成机](./40-conjecture-generation-machine.md)——拉马努金留给后世数千条公式，很多他自己也给不出证明——他说那是女神在梦中写给他的；
5. [Lean 式证明助手工作流](./50-lean-workflow-practice.md)——prove 你可以慢慢来 check 我只看一瞬间；
6. [符号计算与计算机代数](./60-symbolic-computation-cas.md)——树上的表达式不会说谎；
7. [LLM 的数学推理与幻觉边界](./70-llm-math-reasoning-hallucination.md)——它不是在推理，是在最像推理的地方下注；
8. [蒙特卡洛树搜索与证明策略](./80-mcts-proof-strategy.md)——四份账本合起来的指南针；
9. [Autoformalization 与数学语料](./90-autoformalization-corpus.md)——让每个被证过的句子都能再当砖头。
10. [LLM Agent：会调用工具的推理循环](./95-llm-agent-react.md)——想一步、调一次工具、把观察喂回去：用可靠的评估器替换不可靠的想象（2026-08-29 前沿回填）。

## 前置回望

第 18 章的证明语言是形式化的起点；第 27 章的逻辑与集合、第 32 章的可计算性是贯穿全章的两条支线。后续课程还显式回接了第 44 章的浮点精度（符号计算课）、第 49 章的自回归采样（LLM 推理课）与第 50 章的 bandit 语言（MCTS 课）。

## 交互形态

已落地（十门课齐线）：

- 素数筛可视化（第 10 课，sieve 组件 + 浮窗试除实验）；
- "MP 两步接力"证明链回放组件（第 20 课，proof-trail 组件）；
- 探索奖励随访问次数衰减的引导搜索曲线（第 30 课，plot 组件）；
- 奇数数列前 n 项和长成平方的数列动画（第 40 课，seq 组件）；
- "引理当砖"依赖厦回放与伪 Lean 目标态引擎（第 50 课，proof-trail 组件 + 浮窗实验）；
- 同一函数两种写法的浮点轨迹对比与迷你化简流水线（第 60 课，双 plot 组件 + 浮窗实验）；
- 验证器筛 n 个候选的成功率曲线与玩具下一词发生器（第 70 课，plot 组件 + 浮窗实验）；
- 模拟均值收敛曲线与微缩 MCTS 四拍记账循环（第 80 课，plot 组件 + 浮窗实验）；
- 砖块引用扩散回放与引用闭包排名器（第 90 课，proof-trail 组件 + 浮窗实验）；
- ReAct 三拍循环的"观察喂回"演示（第 95 课，浮窗实验，2026-08-29 前沿回填）；
- 十门课均配判题式练习与概念 quiz。

原规划项的去向：自然语言到命题的失真手术已落进第 90 课判题练习；形式化校验流水线的日常体验见第 50 课目标态引擎；反例搜索棋盘在章末实战挑战中保留试除版。

:::note[生产状态]

本章规划的十门正式课已全部上线收官：主线四课（猜想与可检验性 → 证明助手 → 搜索制导 → 猜想生成机）加上工作流五课（Lean 工作流 → 符号计算 → LLM 推理边界 → MCTS 策略 → Autoformalization 与数学语料），以及 2026-08-29 前沿回填的 LLM Agent 工具循环课。实战挑战仍在章末开放，欢迎继续给机器的产出当审查员。

:::

## 实战挑战 · 给猜想机器当审查员

2024 年 1 月，DeepMind 的 AlphaGeometry 登上 Nature：在汇集 2000–2022 年国际数学奥林匹克几何题的基准 IMO-AG-30 上，它在比赛时限内解出 25 题——此前最好的系统只能解出 10 题（Trinh 等，Nature 625, 2024）。2021 年，"拉马努金机"团队也在 Nature 发文：算法批量生成关于 π、e 的连分数猜想，其中一些后来被人类证明，另一些至今悬而未决（Raayoni 等，Nature 590, 2021）。

机器的两份产出都需要审查员。**第一份是猜想**："对所有非负整数 n，n² + n + 41 都是素数。"这是欧拉 1772 年记录的著名多项式——请当反例猎手：写一个试除判合数的函数，从 n = 0 开始逐个检查，找出第一个让多项式变成合数的 n，并打印那个合数。初始代码只扫到 40 个数就收工了。**第二份来自证明机器**，请回答下面的选择题。

```exercise
# @title: 实战挑战：抓住欧拉多项式的第一个反例
# @check: 40
# @check: 1681
# @hint: 反例藏在第 41 个检查点；1681 是哪个数的平方？把扫描上限扩大一格就能抓到。
def is_composite(m):
    d = 2
    while d * d <= m:        # 试除只需做到平方根
        if m % d == 0:
            return True      # 找到因数：是合数
        d += 1
    return False

found_n = None
value = None
for n in range(40):          # ← 问题在这：只扫了 0..39，范围太小
    poly = n * n + n + 41
    if is_composite(poly):
        found_n = n
        value = poly
        break

if found_n is None:
    print("未发现反例，猜想暂且成立")
else:
    print(found_n)
    print(value)
```

```quiz
AlphaGeometry 解几何题时，语言模型负责哪一段？
- 逐步执行严格的符号演绎
- 提议值得尝试的辅助构造点，严格演绎交给符号引擎 [*]
- 替人类裁判给证明打分
? 它是"直觉引擎"：语言模型提议辅助点，符号引擎保证每步合法。论文的消融实验显示抽掉任何一半，成绩都断崖式下跌。
```

<details>
<summary>点开查看逐步解答</summary>

把 `range(40)` 改成 `range(41)`（或更大），程序会立刻抓到 **n = 40**：

$$40^2 + 40 + 41 = 1600 + 81 = 1681 = 41^2$$

它恰好是 41 的平方——欧拉多项式对 n = 0..39 连续给出 40 个素数，然后在自家门口翻车。这个案例浓缩了本章第 10 课的全部要点：40 次成功（再多四十倍也一样）不能确立全称命题，而一个精确反例足以终结猜想。至于拉马努金机的产出，同样要经过这道"可检验性"的门：数值吻合只是立案，证明或反例才是结案。
</details>

深入原理：[猜想、证明与可检验性](./10-conjecture-proof-checkable.md)（为什么抽查不算证明）、[猜想生成机](./40-conjecture-generation-machine.md)（数值猜想的流水线）。

## 实战挑战 · 数值验证猜想：前 n 个奇数之和

猜想的数值验证是"AI for Math"的第一步：先拿计算机验算，再谈证明。猜想"前 $n$ 个奇数之和等于 $n^2$"，验证 $n=5$ 时 $1+3+5+7+9=25=5^2$。下面这题生成奇数时漏了减一，修到输出 `True`：

```exercise
# @title: 实战挑战：数值验证猜想
# @check: True
# @hint: 第 k 个奇数是 2k−1，别漏掉那个 −1。
n = 5
total = 0
for k in range(1, n + 1):
    total = total + 2 * k        # ← 问题在这：第 k 个奇数应为 2k−1
print(total == n * n)
```

<details>
<summary>点开查看逐步解答</summary>

第 $k$ 个奇数是 $2k-1$：

```py
total = total + (2 * k - 1)    # 1、3、5、7、9
print(total == n * n)          # 25 == 25 → True
```

改完：$1+3+5+7+9=25=5^2$，猜想通过验证。初始代码累加偶数 $2+4+6+8+10=30$，与 $25$ 不符。数值验证能快速筛掉错误猜想、给正确猜想壮胆，但它**不是证明**——$n=5$ 成立不代表所有 $n$ 成立，这就是"抽查不算证明"这一课的出发点。

</details>
