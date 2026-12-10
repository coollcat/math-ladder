---
title: 线性代数进阶 · 参考资料
description: 第 21 章涉及的核心论文、原著与延伸阅读一览。
volume: 2
layer: L6
track:
  - geometry-space
  - scientific-computing
stage: university-core
difficulty: 4
---

# 线性代数进阶 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "线性代数进阶 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "线性代数进阶",
    "children": [
      {
        "text": "方程组与消元",
        "children": [
          {
            "text": "高斯消元与解空间"
          },
          {
            "text": "秩与零空间维数"
          },
          {
            "text": "LU 分解"
          }
        ]
      },
      {
        "text": "行列式与二次型",
        "children": [
          {
            "text": "行列式的几何意义"
          },
          {
            "text": "正定二次型"
          }
        ]
      },
      {
        "text": "特征值与谱理论",
        "children": [
          {
            "text": "特征值与不变方向"
          },
          {
            "text": "凯莱-哈密顿定理"
          },
          {
            "text": "对称矩阵与谱定理"
          },
          {
            "text": "相似与对角化"
          },
          {
            "text": "Jordan 标准形"
          }
        ]
      },
      {
        "text": "矩阵分解与压缩",
        "children": [
          {
            "text": "SVD 与低秩近似"
          },
          {
            "text": "格拉姆-施密特与 QR"
          },
          {
            "text": "PCA 与高维压缩"
          },
          {
            "text": "最小二乘与正规方程"
          }
        ]
      },
      {
        "text": "空间与映射",
        "children": [
          {
            "text": "向量空间与线性映射"
          },
          {
            "text": "张量与 einsum"
          }
        ]
      },
      {
        "text": "数值与图传播",
        "children": [
          {
            "text": "条件数与数值稳定性"
          },
          {
            "text": "矩阵幂与图传播"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Jordan normal form（若尔当标准形）
# @authors: Camille Jordan（若尔当）
# @year: 1870
# @venue: 线性代数结构定理
# @tag: 论文
# @desc: 「最接近对角化」的标准形：不可对角化时矩阵的真实长相。
# @page: https://en.wikipedia.org/wiki/Jordan_normal_form
```

```paper
# @title: Moore–Penrose inverse（伪逆）
# @authors: E. H. Moore, R. Penrose
# @year: 1920 / 1955
# @venue: 广义逆理论
# @tag: 论文
# @desc: 给不可逆矩阵一份「最像逆」的答案：最小二乘与病态问题的救生圈。
# @page: https://en.wikipedia.org/wiki/Moore%E2%80%93Penrose_inverse
```

```paper
# @title: Principal component analysis（主成分分析）
# @authors: Pearson (1901), Hotelling (1933)
# @year: 1901 / 1933
# @venue: 统计与线性代数的交叉口
# @tag: 论文
# @desc: 找方差最大的投影方向：协方差矩阵特征值的杀手级应用。
# @page: https://en.wikipedia.org/wiki/Principal_component_analysis
```

```paper
# @title: Matrix Computations
# @authors: Gene H. Golub、Charles F. Van Loan
# @year: 1983
# @venue: 数值线代的权威手册
# @tag: 教材
# @desc: 覆盖「LU 分解」「QR 分解」「SVD 与低秩近似」「条件数与数值稳定性」等课。
# @page: https://www.press.jhu.edu/books/title/10678/matrix-computations
```
