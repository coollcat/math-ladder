---
title: 因果推断 · 参考资料
description: 第 42 章涉及的核心论文、原著与延伸阅读一览。
volume: 4
layer: L10
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# 因果推断 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "因果推断 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "因果推断",
    "children": [
      {
        "text": "相关不是因果",
        "children": [
          {
            "text": "辛普森悖论"
          },
          {
            "text": "第三变量"
          },
          {
            "text": "因果之梯三级"
          }
        ]
      },
      {
        "text": "因果图与结构模型",
        "children": [
          {
            "text": "混杂因子"
          },
          {
            "text": "对撞节点"
          },
          {
            "text": "d-分离"
          },
          {
            "text": "外生与内生变量"
          },
          {
            "text": "结构方程组"
          }
        ]
      },
      {
        "text": "干预与识别",
        "children": [
          {
            "text": "do 算子"
          },
          {
            "text": "干预分布"
          },
          {
            "text": "后门准则"
          },
          {
            "text": "前门准则"
          },
          {
            "text": "工具变量"
          },
          {
            "text": "断点回归"
          }
        ]
      },
      {
        "text": "反事实与效应分解",
        "children": [
          {
            "text": "潜在结果"
          },
          {
            "text": "个体处理效应"
          },
          {
            "text": "基本问题"
          },
          {
            "text": "自然直接效应"
          },
          {
            "text": "自然间接效应"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Simpson's paradox（辛普森悖论）
# @authors: Edward Simpson（辛普森）
# @year: 1951
# @venue: The Interpretation of Interaction in Contingency Tables
# @tag: 论文
# @desc: 分组看反转结论：为什么「相关」必须配上「条件」才敢说话。
# @page: https://en.wikipedia.org/wiki/Simpson%27s_paradox
```

```paper
# @title: Judea Pearl 与因果革命
# @authors: Judea Pearl（珀尔）
# @year: 1995–2009
# @venue: Causality: Models, Reasoning, and Inference
# @tag: 教材
# @desc: do 算子与结构因果模型：把「因果」写成可计算的图语言。
# @page: https://en.wikipedia.org/wiki/Judea_Pearl
```

```paper
# @title: Rubin causal model（潜在结果框架）
# @authors: Donald Rubin（鲁宾）
# @year: 1974
# @venue: Estimating Causal Effects of Treatments
# @tag: 论文
# @desc: 因果效应 = 两种潜在结果的差：随机对照试验的数学骨架。
# @page: https://en.wikipedia.org/wiki/Rubin_causal_model
```

```paper
# @title: Causal Inference: What If
# @authors: Miguel A. Hernán, James M. Robins
# @year: 2020
# @venue: 作者官网免费公开全书
# @tag: 教材
# @desc: 系统覆盖因果图、do 算子、后门调整、反事实与工具变量的教材。
# @page: https://miguelhernan.org/whatifbook
```
