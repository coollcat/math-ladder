---
title: 随机过程 · 参考资料
description: 第 37 章涉及的核心论文、原著与延伸阅读一览。
volume: 4
layer: L5
track:
  - probability-statistics
stage: university-core
difficulty: 4
---

# 随机过程 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "随机过程 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "随机过程",
    "children": [
      {
        "text": "马尔可夫链",
        "children": [
          {
            "text": "状态与转移"
          },
          {
            "text": "转移矩阵"
          },
          {
            "text": "多步转移"
          },
          {
            "text": "C-K 方程"
          },
          {
            "text": "平稳分布"
          },
          {
            "text": "遍历性"
          },
          {
            "text": "吸收态"
          },
          {
            "text": "常返与暂过"
          },
          {
            "text": "PageRank"
          }
        ]
      },
      {
        "text": "连续时间过程",
        "children": [
          {
            "text": "样本路径"
          },
          {
            "text": "有限维分布"
          },
          {
            "text": "布朗运动"
          },
          {
            "text": "更新过程"
          },
          {
            "text": "泊松过程"
          },
          {
            "text": "连续时间马尔可夫链"
          }
        ]
      },
      {
        "text": "隐状态与时间序列",
        "children": [
          {
            "text": "隐马尔可夫模型"
          },
          {
            "text": "Viterbi 解码"
          },
          {
            "text": "时间序列平稳性"
          },
          {
            "text": "AR/MA 模型"
          },
          {
            "text": "GARCH 波动率"
          }
        ]
      },
      {
        "text": "鞅与随机分析",
        "children": [
          {
            "text": "鞅直觉"
          },
          {
            "text": "公平游戏账本"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Andrey Markov 与马尔可夫链
# @authors: Andrey Markov（马尔可夫）
# @year: 1906
# @venue: 随机过程理论的起点
# @tag: 论文
# @desc: 「只看现在不看历史」的随机性：为普希金诗歌的元音计数而生。
# @page: https://en.wikipedia.org/wiki/Andrey_Markov
```

```paper
# @title: PageRank
# @authors: Larry Page, Sergey Brin 等
# @year: 1998
# @venue: Stanford 数字图书馆技术报告
# @tag: 论文
# @desc: 把网页链接当投票、把随机游走当稳态分布：线性代数改变互联网。
# @page: https://en.wikipedia.org/wiki/PageRank
```

```paper
# @title: Perron–Frobenius theorem（佩龙-弗罗贝尼乌斯定理）
# @authors: Oskar Perron, Georg Frobenius
# @year: 1907–1912
# @venue: 非负矩阵谱理论
# @tag: 论文
# @desc: 正矩阵必有正主特征向量：马尔可夫链收敛性的幕后英雄。
# @page: https://en.wikipedia.org/wiki/Perron%E2%80%93Frobenius_theorem
```

```paper
# @title: Differential-Space
# @authors: Norbert Wiener
# @year: 1923
# @venue: 1923 年布朗运动奠基论文
# @tag: 论文
# @desc: 对应《布朗运动入门》一课：维纳过程作为连续弥漫的原型。
# @page: https://onlinelibrary.wiley.com/doi/10.1002/sapm192321131
```
