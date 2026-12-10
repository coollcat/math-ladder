---
title: 傅里叶级数与傅里叶变换 · 参考资料
description: 第 16 章涉及的核心论文、原著与延伸阅读一览。
volume: 1
---

# 傅里叶级数与傅里叶变换 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "傅里叶级数与傅里叶变换 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "傅里叶级数与傅里叶变换",
    "children": [
      {
        "text": "周期信号与正弦基",
        "children": [
          {
            "text": "基频"
          },
          {
            "text": "谐波"
          },
          {
            "text": "信号即向量"
          },
          {
            "text": "频率即坐标轴"
          }
        ]
      },
      {
        "text": "正交性与系数",
        "children": [
          {
            "text": "离散正交"
          },
          {
            "text": "正负面积抵消"
          },
          {
            "text": "余弦系数"
          },
          {
            "text": "正弦系数"
          },
          {
            "text": "直流分量"
          }
        ]
      },
      {
        "text": "方波与吉布斯",
        "children": [
          {
            "text": "部分和"
          },
          {
            "text": "9% 过冲"
          },
          {
            "text": "跳跃点"
          }
        ]
      },
      {
        "text": "从级数到变换",
        "children": [
          {
            "text": "周期消失"
          },
          {
            "text": "连续谱"
          },
          {
            "text": "e^(iθ) 瘦身"
          },
          {
            "text": "线性"
          },
          {
            "text": "时移"
          },
          {
            "text": "相加"
          }
        ]
      },
      {
        "text": "频谱与采样",
        "children": [
          {
            "text": "时域与频域"
          },
          {
            "text": "频谱成分表"
          },
          {
            "text": "采样率"
          },
          {
            "text": "混叠"
          },
          {
            "text": "奈奎斯特"
          },
          {
            "text": "DFT O(N²)"
          }
        ]
      },
      {
        "text": "球谐函数",
        "children": [
          {
            "text": "球面上的傅里叶"
          },
          {
            "text": "阶 degree"
          },
          {
            "text": "次数 order"
          },
          {
            "text": "勒让德多项式"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Théorie analytique de la chaleur（热的解析理论）
# @authors: Joseph Fourier（傅里叶）
# @year: 1822
# @venue: 傅里叶分析的起点
# @tag: 原著
# @desc: 为解热方程发明级数展开：「任何信号都是正弦波的和」从这里开始。
# @page: https://en.wikipedia.org/wiki/Joseph_Fourier
# @pdf64: aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC9kbGkuZXJuZXQuMTc3NTU1LzE3NzU1NS1UaGUlMjBBbmFseXRpY2FsJTIwVGhlb3J5JTIwT2YlMjBIZWF0LnBkZg==
```

```paper
# @title: Cooley–Tukey FFT algorithm（快速傅里叶变换）
# @authors: James Cooley, John Tukey
# @year: 1965
# @venue: An Algorithm for the Machine Calculation of Complex Fourier Series
# @tag: 论文
# @desc: 把 DFT 计算量从平方降到对数线性：让傅里叶分析真正可计算的里程碑。
# @page: https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm
```

```paper
# @title: Gibbs phenomenon（吉布斯现象）
# @authors: Josiah Gibbs（吉布斯）
# @year: 1899
# @venue: Nature 上的通信
# @tag: 论文
# @desc: 方波边缘那跳不过去的 9% 过冲：傅里叶级数逼近的诚实边界。
# @page: https://en.wikipedia.org/wiki/Gibbs_phenomenon
```

```paper
# @title: Sur la convergence des séries trigonométriques qui servent à représenter une fonction arbitraire entre des limites données
# @authors: Peter Gustav Lejeune Dirichlet
# @year: 1829
# @venue: Crelle 杂志 1829 年原文
# @tag: 论文
# @desc: 首次严格讨论傅里叶级数收敛性，对应「傅里叶系数公式」「方波合成与吉布斯现象」。
# @page: https://www.degruyterbrill.com/document/doi/10.1515/crll.1829.4.157/html
```
