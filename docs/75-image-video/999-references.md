---
title: 图像与视频 · 参考资料
description: 第 75 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L9
track:
  - information-learning
  - scientific-computing
  - analysis-change
stage: university-core
difficulty: 3
---

# 图像与视频 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "图像与视频 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "图像与视频",
    "children": [
      {
        "text": "图像与采样",
        "children": [
          {
            "text": "图像即二元函数"
          },
          {
            "text": "空间采样与分级"
          },
          {
            "text": "YUV 色度子采样"
          }
        ]
      },
      {
        "text": "空域分析",
        "children": [
          {
            "text": "滑动小矩阵滤波"
          },
          {
            "text": "梯度突变成轮廓"
          }
        ]
      },
      {
        "text": "变换与压缩",
        "children": [
          {
            "text": "低通模糊高通边缘"
          },
          {
            "text": "能量挤进左上角"
          },
          {
            "text": "人眼特性量化表"
          },
          {
            "text": "块效应与振铃"
          }
        ]
      },
      {
        "text": "视频与运动",
        "children": [
          {
            "text": "时间轴采样定理"
          },
          {
            "text": "相邻帧相减"
          },
          {
            "text": "搜索窗口与 SAD"
          },
          {
            "text": "预测帧加残差"
          },
          {
            "text": "I/P/B 依赖"
          }
        ]
      },
      {
        "text": "编码与优化",
        "children": [
          {
            "text": "R(D) 曲线取舍"
          },
          {
            "text": "块划分与 CABAC"
          },
          {
            "text": "方法地图"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Digital Image Processing（数字图像处理）
# @authors: Rafael Gonzalez & Richard Woods
# @year: 2018
# @venue: 第 4 版，Pearson
# @tag: 教材
# @desc: 本章 10–60 课的标准教材：像素、卷积、边缘、频域一个不缺——想深造从这本开始。
# @page: https://en.wikipedia.org/wiki/Digital_image_processing
```

```paper
# @title: Discrete Cosine Transform（离散余弦变换）
# @authors: Nasir Ahmed, T. Natarajan & K. R. Rao
# @year: 1974
# @venue: IEEE Trans. Computers
# @tag: 论文
# @desc: 「比傅里叶更懂能量集中」的变换：70 课的 8×8 块与 80 课的 JPEG 都建立在它之上。
# @page: https://en.wikipedia.org/wiki/Discrete_cosine_transform
```

```paper
# @title: A Computational Approach to Edge Detection（边缘检测的计算方法）
# @authors: John Canny（约翰·坎尼）
# @year: 1986
# @venue: IEEE Trans. PAMI
# @tag: 论文
# @desc: 把边缘检测写成三准则优化（好检测、好定位、单响应）：50 课 canny 实验的原始论文。
# @page: https://en.wikipedia.org/wiki/Canny_edge_detector
```

```paper
# @title: The JPEG Still Picture Compression Standard（JPEG 静态图像压缩标准）
# @authors: Gregory Wallace（格雷戈里·华莱士）
# @year: 1991
# @venue: Communications of the ACM
# @tag: 论文
# @desc: JPEG 标准的自述：色度子采样、DCT、量化矩阵与 Z 字扫描的完整流程——80 课把这条流水线拆开给你看。
# @page: https://en.wikipedia.org/wiki/JPEG
```

```paper
# @title: Motion estimation（运动估计）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 块匹配、搜索策略与运动矢量的行业术语——110 课 SAD 搜索的标准背景。
# @page: https://en.wikipedia.org/wiki/Motion_estimation
```

```paper
# @title: Coding Theorems for a Discrete Source With a Fidelity Criterion（保真度准则下的离散信源编码定理）
# @authors: Claude Shannon（克劳德·香农）
# @year: 1959
# @venue: IRE National Convention Record
# @tag: 论文
# @desc: 率失真理论的起点：40 章香农信息论的应用收口——140 课 R(D) 曲线的理论出身。
# @page: https://en.wikipedia.org/wiki/Rate%E2%80%93distortion_theory
```

```paper
# @title: Overview of the H.264/AVC Video Coding Standard
# @authors: Thomas Wiegand、Gary J. Sullivan、Gisle Bjøntegaard、Ajay Luthra
# @year: 2003
# @venue: IEEE 2003 视频编码综述
# @tag: 论文
# @desc: 与「现代视频编码：H.264 到 AV1 的共同套路」「I/P/B 帧与 GOP」「块匹配与运动估计」相关。
# @page: https://ieeexplore.ieee.org/document/1218189/
```
