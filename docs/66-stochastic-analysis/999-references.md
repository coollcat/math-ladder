---
title: 随机分析 · 参考资料
description: 第 66 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L9
track:
  - probability-statistics
  - scientific-computing
stage: research-elective
difficulty: 5
---

# 随机分析 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "随机分析 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "随机分析",
    "children": [
      {
        "text": "布朗运动",
        "children": [
          {
            "text": "随机游走缩放"
          },
          {
            "text": "布朗运动性质"
          },
          {
            "text": "连续不可微"
          }
        ]
      },
      {
        "text": "二次变差与积分",
        "children": [
          {
            "text": "二次变差"
          },
          {
            "text": "链式法则失效"
          },
          {
            "text": "Itō 积分"
          }
        ]
      },
      {
        "text": "Itō 引理与 SDE",
        "children": [
          {
            "text": "Itō 引理"
          },
          {
            "text": "几何布朗运动"
          },
          {
            "text": "SDE 表述"
          },
          {
            "text": "Euler 格式"
          }
        ]
      },
      {
        "text": "收敛与密度",
        "children": [
          {
            "text": "强收敛"
          },
          {
            "text": "弱收敛"
          },
          {
            "text": "密度演化"
          }
        ]
      },
      {
        "text": "应用专题",
        "children": [
          {
            "text": "OU 过程"
          },
          {
            "text": "均值回归"
          },
          {
            "text": "测度变换"
          },
          {
            "text": "鞅表示"
          },
          {
            "text": "期权定价"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Louis Bachelier 与随机游走
# @authors: Louis Bachelier（巴舍利耶）
# @year: 1900
# @venue: Théorie de la Spéculation
# @tag: 论文
# @desc: 早于爱因斯坦五年写布朗运动：金融数学的开山之作。
# @page: https://en.wikipedia.org/wiki/Louis_Bachelier
```

```paper
# @title: Brownian motion（布朗运动）
# @authors: Robert Brown 观测 → Einstein (1905) 解释
# @year: 1905
# @venue: 物理与随机的经典交汇
# @tag: 论文
# @desc: 花粉的无规则运动被原子论解释：维纳过程的物理出身。
# @page: https://en.wikipedia.org/wiki/Brownian_motion
# @pdf64: aHR0cDovL3d3dy5waHlzaWsudW5pLWF1Z3NidXJnLmRlL2FubmFsZW4vaGlzdG9yeS9laW5zdGVpbi1wYXBlcnMvMTkwNV8xN181NDktNTYwLnBkZg==
```

```paper
# @title: Itô calculus（伊藤积分）
# @authors: Kiyoshi Itô（伊藤清）
# @year: 1944
# @venue: Stochastic Integral
# @tag: 论文
# @desc: 给随机过程定义积分与微分方程：随机分析的地基。
# @page: https://en.wikipedia.org/wiki/It%C3%B4_calculus
```

```paper
# @title: Black–Scholes model（布莱克-斯科尔斯模型）
# @authors: Fischer Black, Myron Scholes
# @year: 1973
# @venue: The Pricing of Options and Corporate Liabilities
# @tag: 论文
# @desc: 偏微分方程为期权定价：衍生品市场的数学引擎。
# @page: https://en.wikipedia.org/wiki/Black%E2%80%93Scholes_model
# @pdf64: aHR0cHM6Ly93d3cuY3MucHJpbmNldG9uLmVkdS9jb3Vyc2VzL2FyY2hpdmUvZmFsbDA5L2NvczMyMy9wYXBlcnMvYmxhY2tfc2Nob2xlczczLnBkZg==
```

```paper
# @title: Euler–Maruyama method（欧拉-丸山方法）
# @authors: Gisiro Maruyama（丸山仪四郎）
# @year: 1955
# @venue: 随机微分方程数值解
# @tag: 论文
# @desc: 给随机微分方程配一个「欧拉法」：随机模拟的第一课。
# @page: https://en.wikipedia.org/wiki/Euler%E2%80%93Maruyama_method
```

```paper
# @title: Stochastic Differential Equations: An Introduction with Applications
# @authors: Bernt Øksendal
# @year: 2003
# @venue: Springer 随机微分方程标准教材
# @tag: 教材
# @desc: 与「Itō 积分直觉」「Itō 引理与几何布朗运动」「SDE 与 Euler-Maruyama 数值格式」相关。
# @page: https://link.springer.com/book/10.1007/978-3-642-14394-6
```
