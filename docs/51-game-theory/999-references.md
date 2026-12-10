---
title: 博弈论与机制设计 · 参考资料
description: 第 51 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - optimization-control
stage: research-elective
difficulty: 4
---

# 博弈论与机制设计 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "博弈论与机制设计 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "博弈论与机制设计",
    "children": [
      {
        "text": "策略与均衡",
        "children": [
          {
            "text": "收益矩阵"
          },
          {
            "text": "占优策略"
          },
          {
            "text": "纳什均衡"
          },
          {
            "text": "混合策略"
          },
          {
            "text": "零和鞍点"
          }
        ]
      },
      {
        "text": "重复与合作",
        "children": [
          {
            "text": "重复博弈"
          },
          {
            "text": "合作与惩罚"
          },
          {
            "text": "Shapley 值"
          }
        ]
      },
      {
        "text": "机制设计",
        "children": [
          {
            "text": "拍卖机制"
          },
          {
            "text": "激励兼容"
          },
          {
            "text": "显示原理"
          }
        ]
      },
      {
        "text": "不完全信息",
        "children": [
          {
            "text": "贝叶斯信念"
          },
          {
            "text": "信念更新"
          }
        ]
      },
      {
        "text": "在线学习",
        "children": [
          {
            "text": "无悔算法"
          },
          {
            "text": "遗憾界"
          },
          {
            "text": "专家建议"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Minimax theorem（极小极大定理）
# @authors: John von Neumann（冯·诺依曼）
# @year: 1928
# @venue: Zur Theorie der Gesellschaftsspiele
# @tag: 论文
# @desc: 零和博弈必有均衡值：博弈论诞生的数学宣言。
# @page: https://en.wikipedia.org/wiki/Minimax_theorem
```

```paper
# @title: Nash equilibrium（纳什均衡）
# @authors: John Nash（纳什）
# @year: 1950
# @venue: Equilibrium Points in N-Person Games
# @tag: 论文
# @desc: 一页纸的论文证明不动点存在：谁单方面变招谁吃亏的稳定局面。
# @page: https://en.wikipedia.org/wiki/Nash_equilibrium
```

```paper
# @title: Vickrey auction（维克里拍卖）
# @authors: William Vickrey（维克里）
# @year: 1961
# @venue: Counterspeculation, Auctions, and Competitive Sealed Tenders
# @tag: 论文
# @desc: 第二价格密封拍卖：诚实报价是占优策略的机制设计。
# @page: https://en.wikipedia.org/wiki/Vickrey_auction
```

```paper
# @title: Shapley value（沙普利值）
# @authors: Lloyd Shapley（沙普利）
# @year: 1953
# @venue: A Value for N-Person Games
# @tag: 论文
# @desc: 按平均边际贡献分蛋糕：合作博弈的公平分配唯一解。
# @page: https://en.wikipedia.org/wiki/Shapley_value
# @pdf64: aHR0cHM6Ly93d3cucmFuZC5vcmcvY29udGVudC9kYW0vcmFuZC9wdWJzL3BhcGVycy8yMDIxL1AyOTUucGRm
```

```paper
# @title: Theory of Games and Economic Behavior
# @authors: John von Neumann、Oskar Morgenstern
# @year: 1944
# @venue: Princeton 博弈论奠基专著
# @tag: 专著
# @desc: 对应《收益矩阵与占优策略》《纳什均衡》《零和博弈与 minimax》三课。
# @page: https://press.princeton.edu/books/paperback/9780691130613/theory-of-games-and-economic-behavior
```
