---
title: 学习理论 · 参考资料
description: 第 41 章涉及的核心论文、原著与延伸阅读一览。
volume: 4
layer: L10
track:
  - information-learning
stage: research-elective
difficulty: 4
---

# 学习理论 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "学习理论 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "学习理论",
    "children": [
      {
        "text": "学习问题的形式化",
        "children": [
          {
            "text": "经验风险最小化"
          },
          {
            "text": "泛化误差与鸿沟"
          },
          {
            "text": "训练误差的虚高"
          }
        ]
      },
      {
        "text": "偏差、方差与评估",
        "children": [
          {
            "text": "偏差平方"
          },
          {
            "text": "方差"
          },
          {
            "text": "不可约噪声"
          },
          {
            "text": "k 折交叉验证"
          }
        ]
      },
      {
        "text": "容量与一致性",
        "children": [
          {
            "text": "假设类容量"
          },
          {
            "text": "一致泛化界"
          },
          {
            "text": "VC 维与打碎"
          },
          {
            "text": "PAC 样本复杂度"
          }
        ]
      },
      {
        "text": "正则化与过参数化",
        "children": [
          {
            "text": "L2 罚与收缩"
          },
          {
            "text": "双下降曲线"
          },
          {
            "text": "过参数化的新大陆"
          }
        ]
      },
      {
        "text": "Scaling Laws",
        "children": [
          {
            "text": "双对数坐标直线"
          },
          {
            "text": "算力与数据配比"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Probably approximately correct learning（PAC 学习）
# @authors: Leslie Valiant（瓦利安特）
# @year: 1984
# @venue: A Theory of the Learnable
# @tag: 论文
# @desc: 「学得多好、要多少数据」第一次有了可证明的框架。
# @page: https://en.wikipedia.org/wiki/Probably_approximately_correct_learning
```

```paper
# @title: Vapnik–Chervonenkis dimension（VC 维）
# @authors: Vladimir Vapnik, Alexey Chervonenkis
# @year: 1971 起发展
# @venue: 统计学习理论
# @tag: 论文
# @desc: 用「能打碎多少点」衡量模型容量：泛化误差的上界由此而来。
# @page: https://en.wikipedia.org/wiki/Vapnik%E2%80%93Chervonenkis_dimension
```

```paper
# @title: Scaling Laws for Neural Language Models
# @authors: Jared Kaplan 等 (OpenAI)
# @year: 2020
# @venue: arXiv:2001.08361
# @tag: 论文
# @desc: 性能随参数、数据、算力的幂律展开：大模型时代的路线图。
# @page: https://arxiv.org/abs/2001.08361
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzIwMDEuMDgzNjE=
```

```paper
# @title: Understanding Machine Learning: From Theory to Algorithms
# @authors: Shai Shalev-Shwartz、Shai Ben-David
# @year: 2014
# @venue: Cambridge 学习理论教材
# @tag: 教材
# @desc: 对应《学习问题的形式化：经验风险最小化》《VC 维与 shattering》《PAC 学习框架》。
# @page: https://www.cambridge.org/core/books/understanding-machine-learning/3059695661405D25673058E43C8BE2A6
```
