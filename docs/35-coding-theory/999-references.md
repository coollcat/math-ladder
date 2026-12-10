---
title: 编码理论 · 参考资料
description: 第 35 章涉及的核心论文、原著与延伸阅读一览。
volume: 3
layer: L4
track:
  - discrete-computing
  - information-learning
stage: university-core
difficulty: 4
---

# 编码理论 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "编码理论 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "编码理论",
    "children": [
      {
        "text": "通信与噪声",
        "children": [
          {
            "text": "通信模型"
          },
          {
            "text": "噪声建模"
          },
          {
            "text": "冗余与检错"
          },
          {
            "text": "纠错能力"
          }
        ]
      },
      {
        "text": "基础码",
        "children": [
          {
            "text": "重复码"
          },
          {
            "text": "多数表决"
          },
          {
            "text": "奇偶校验"
          },
          {
            "text": "Hamming 距离"
          },
          {
            "text": "最近邻译码"
          }
        ]
      },
      {
        "text": "线性码",
        "children": [
          {
            "text": "异或结构"
          },
          {
            "text": "生成矩阵"
          },
          {
            "text": "校验矩阵"
          },
          {
            "text": "Hamming(7,4)"
          },
          {
            "text": "最小距离"
          }
        ]
      },
      {
        "text": "现代码",
        "children": [
          {
            "text": "卷积码"
          },
          {
            "text": "循环码"
          },
          {
            "text": "多项式视角"
          },
          {
            "text": "LDPC 码"
          },
          {
            "text": "Reed-Solomon"
          },
          {
            "text": "Polar 码"
          },
          {
            "text": "Turbo 码"
          }
        ]
      },
      {
        "text": "理论衔接",
        "children": [
          {
            "text": "信源压缩"
          },
          {
            "text": "信道冗余"
          },
          {
            "text": "熵与不确定度"
          }
        ]
      },
      {
        "text": "方法地图",
        "children": [
          {
            "text": "码率取舍"
          },
          {
            "text": "译码复杂度"
          },
          {
            "text": "码长与延迟"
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
# @desc: 信息 = 熵的惊世定义，压缩与纠错的极限由此划定。
# @page: https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication
# @pdf64: aHR0cHM6Ly9wZW9wbGUubWF0aC5oYXJ2YXJkLmVkdS9+Y3RtL2hvbWUvdGV4dC9vdGhlcnMvc2hhbm5vbi9lbnRyb3B5L2VudHJvcHkucGRm
```

```paper
# @title: Hamming code（汉明码）
# @authors: Richard Hamming（汉明）
# @year: 1950
# @venue: Error Detecting and Error Correcting Codes
# @tag: 论文
# @desc: 「机器不懂」逼出来的纠错码：让计算机自己纠正读写错误。
# @page: https://en.wikipedia.org/wiki/Hamming_code
```

```paper
# @title: Reed–Solomon error correction（里德-所罗门码）
# @authors: Irving Reed, Gustave Solomon
# @year: 1960
# @venue: Polynomial Codes over Certain Finite Fields
# @tag: 论文
# @desc: 用多项式插值思想造码：光盘、二维码与深空通信的共同保护伞。
# @page: https://en.wikipedia.org/wiki/Reed%E2%80%93Solomon_error_correction
```

```paper
# @title: The Theory of Error-Correcting Codes
# @authors: F. J. MacWilliams、N. J. A. Sloane
# @year: 1977
# @venue: Elsevier 经典编码教材
# @tag: 教材
# @desc: 对应《线性码》《生成矩阵与校验矩阵》《循环码与多项式视角》三课。
# @page: https://shop.elsevier.com/books/the-theory-of-error-correcting-codes/macwilliams/978-0-444-85193-2
```
