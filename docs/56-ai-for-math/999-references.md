---
title: AI for Math · 参考资料
description: 第 56 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# AI for Math · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "AI for Math · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "AI for Math",
    "children": [
      {
        "text": "猜想与验证",
        "children": [
          {
            "text": "命题与反例"
          },
          {
            "text": "数值验证"
          },
          {
            "text": "猜想生成"
          },
          {
            "text": "可检验性"
          }
        ]
      },
      {
        "text": "形式化证明",
        "children": [
          {
            "text": "公理系统"
          },
          {
            "text": "推理规则"
          },
          {
            "text": "Lean 工作流"
          },
          {
            "text": "自动形式化"
          },
          {
            "text": "数学语料"
          }
        ]
      },
      {
        "text": "证明搜索",
        "children": [
          {
            "text": "神经引导搜索"
          },
          {
            "text": "蒙特卡洛树搜索"
          },
          {
            "text": "证明策略"
          }
        ]
      },
      {
        "text": "符号与语言模型",
        "children": [
          {
            "text": "计算机代数"
          },
          {
            "text": "数学推理"
          },
          {
            "text": "幻觉边界"
          }
        ]
      },
      {
        "text": "工具型智能体",
        "children": [
          {
            "text": "工具调用"
          },
          {
            "text": "推理循环"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Lean（证明助手）
# @authors: Leonardo de Moura 等
# @year: 2013 起
# @venue: Microsoft Research → 开源社区
# @tag: 资源
# @desc: 用可执行代码写数学证明：形式化数学的主流工具。
# @page: https://en.wikipedia.org/wiki/Lean_(proof_assistant)
```

```paper
# @title: AlphaGeometry
# @authors: Trieu Trinh 等（DeepMind）
# @year: 2024
# @venue: Nature
# @tag: 论文
# @desc: 语言模型 + 符号引擎挑战 IMO 几何题：AI 证明能力的新高度。
# @page: https://en.wikipedia.org/wiki/AlphaGeometry
```

```paper
# @title: AlphaProof
# @authors: DeepMind
# @year: 2024
# @venue: IMO 银牌级系统
# @tag: 论文
# @desc: 强化学习 + 形式化验证冲击奥数：自动定理证明的路线图。
# @page: https://en.wikipedia.org/wiki/Google_DeepMind
```

```paper
# @title: Generative Language Modeling for Automated Theorem Proving
# @authors: Stanislas Polu、Ilya Sutskever
# @year: 2020
# @venue: arXiv 神经定理证明论文
# @tag: 论文
# @desc: 与「搜索制导的证明：从穷举到神经引导」「MCTS 与证明策略」相关。
# @page: https://arxiv.org/abs/2009.03393
```
