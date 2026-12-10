---
title: 信息论 · 参考资料
description: 第 40 章涉及的核心论文、原著与延伸阅读一览。
volume: 4
layer: L10
track:
  - information-learning
stage: university-core
difficulty: 3
---

# 信息论 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "信息论 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "信息论",
    "children": [
      {
        "text": "度量不确定性",
        "children": [
          {
            "text": "自信息"
          },
          {
            "text": "熵"
          },
          {
            "text": "联合熵"
          },
          {
            "text": "条件熵"
          }
        ]
      },
      {
        "text": "编码与压缩",
        "children": [
          {
            "text": "前缀码"
          },
          {
            "text": "Huffman 编码"
          },
          {
            "text": "压缩下界"
          },
          {
            "text": "典型序列"
          }
        ]
      },
      {
        "text": "分布之间的差异",
        "children": [
          {
            "text": "交叉熵"
          },
          {
            "text": "对数损失"
          },
          {
            "text": "KL 散度"
          },
          {
            "text": "互信息"
          },
          {
            "text": "困惑度"
          }
        ]
      },
      {
        "text": "信道与容量",
        "children": [
          {
            "text": "信道模型"
          },
          {
            "text": "噪声"
          },
          {
            "text": "信道容量"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: A Mathematical Theory of Communication（通信的数学理论）
# @authors: Claude Shannon（香农）
# @year: 1948
# @venue: Bell System Technical Journal
# @tag: 论文
# @desc: 信息论开山：比特、熵、信道容量与压缩极限的全部来源。
# @page: https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication
# @pdf64: aHR0cHM6Ly9wZW9wbGUubWF0aC5oYXJ2YXJkLmVkdS9+Y3RtL2hvbWUvdGV4dC9vdGhlcnMvc2hhbm5vbi9lbnRyb3B5L2VudHJvcHkucGRm
```

```paper
# @title: Huffman coding（哈夫曼编码）
# @authors: David A. Huffman（哈夫曼）
# @year: 1952
# @venue: A Method for the Construction of Minimum-Redundancy Codes
# @tag: 论文
# @desc: 一篇学期作业成为最优前缀码：贪心合并的完美示范。
# @page: https://en.wikipedia.org/wiki/Huffman_coding
# @pdf64: aHR0cDovL2NvbXByZXNzaW9uLnJ1L2Rvd25sb2FkL2FydGljbGVzL2h1ZmYvaHVmZm1hbl8xOTUyX21pbmltdW0tcmVkdW5kYW5jeS1jb2Rlcy5wZGY=
```

```paper
# @title: Kolmogorov complexity（柯尔莫哥洛夫复杂度）
# @authors: Ray Solomonoff, Andrey Kolmogorov
# @year: 1960s
# @venue: 算法信息论
# @tag: 论文
# @desc: 用「最短描述长度」重新定义信息量：随机性与可压缩性的理论极限。
# @page: https://en.wikipedia.org/wiki/Kolmogorov_complexity
```

```paper
# @title: Elements of Information Theory
# @authors: Thomas M. Cover、Joy A. Thomas
# @year: 2006
# @venue: Wiley 信息论标准教材
# @tag: 教材
# @desc: 对应《熵：不确定性的期望》《互信息》《信道与噪声》与《编码与压缩的下界》。
# @page: https://www.wiley.com/en-us/Elements+of+Information+Theory%2C+2nd+Edition-p-9780471748823
```
