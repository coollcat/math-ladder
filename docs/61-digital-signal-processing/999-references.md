---
title: 数字信号处理 · 参考资料
description: 第 61 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 4
---

# 数字信号处理 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "数字信号处理 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "数字信号处理",
    "children": [
      {
        "text": "采样与系统基础",
        "children": [
          {
            "text": "采样与混叠"
          },
          {
            "text": "奈奎斯特频率"
          },
          {
            "text": "卷积与 LTI"
          },
          {
            "text": "冲激响应"
          },
          {
            "text": "差分方程"
          }
        ]
      },
      {
        "text": "Z 变换与滤波器",
        "children": [
          {
            "text": "Z 变换"
          },
          {
            "text": "零极点图"
          },
          {
            "text": "单位圆稳定"
          },
          {
            "text": "FIR 加权滑动平均"
          },
          {
            "text": "IIR 反馈换陡峭"
          }
        ]
      },
      {
        "text": "频域分析",
        "children": [
          {
            "text": "DFT 与泄漏"
          },
          {
            "text": "FFT 分治"
          },
          {
            "text": "窗函数权衡"
          },
          {
            "text": "DCT 与 JPEG"
          }
        ]
      },
      {
        "text": "进阶变换与专题",
        "children": [
          {
            "text": "小波变换"
          },
          {
            "text": "多速率重采样"
          },
          {
            "text": "自适应滤波"
          },
          {
            "text": "ICA 盲源分离"
          }
        ]
      },
      {
        "text": "应用与方法地图",
        "children": [
          {
            "text": "脑电节律"
          },
          {
            "text": "伪迹识别"
          },
          {
            "text": "按症状选工具"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Nyquist–Shannon sampling theorem（采样定理）
# @authors: Harry Nyquist, Claude Shannon
# @year: 1928 / 1949
# @venue: 数字信号处理第一定理
# @tag: 论文
# @desc: 两倍最高频率以上采样即可完美复原：模拟转数字的法律。
# @page: https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem
```

```paper
# @title: Cooley–Tukey FFT algorithm（快速傅里叶变换）
# @authors: James Cooley, John Tukey
# @year: 1965
# @venue: An Algorithm for the Machine Calculation of Complex Fourier Series
# @tag: 论文
# @desc: 把 DFT 从平方复杂度降到对数线性：信号处理史上最重要的加速。
# @page: https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm
```

```paper
# @title: Ingrid Daubechies 与小波变换
# @authors: Ingrid Daubechies（多贝西）
# @year: 1988
# @venue: Orthonormal Bases of Compactly Supported Wavelets
# @tag: 论文
# @desc: 紧支撑正交小波：既看全局又看局部的信号显微镜。
# @page: https://en.wikipedia.org/wiki/Ingrid_Daubechies
```

```paper
# @title: Least mean squares filter（LMS 自适应滤波）
# @authors: Bernard Widrow 等
# @year: 1960
# @venue: 自适应信号处理奠基工作
# @tag: 论文
# @desc: 边跑边调权重的滤波器：降噪与回声消除的祖师爷。
# @page: https://en.wikipedia.org/wiki/Least_mean_squares_filter
```

```paper
# @title: Discrete-Time Signal Processing
# @authors: Alan V. Oppenheim、Ronald W. Schafer
# @year: 1989
# @venue: MIT OCW 课程资料
# @tag: 教材
# @desc: 与《采样与混叠：连续世界的数字快照》《Z 变换与零极点图入门》《FIR 滤波器：加权滑动平均》有关。
# @page: https://ocw.mit.edu/courses/res-6-dtsp-discrete-time-signal-processing/
```
