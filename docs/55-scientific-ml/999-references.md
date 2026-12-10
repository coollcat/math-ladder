---
title: 科学计算与神经算子 · 参考资料
description: 第 55 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - scientific-computing
  - information-learning
stage: research-elective
difficulty: 5
---

# 科学计算与神经算子 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "科学计算与神经算子 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "科学计算与神经算子",
    "children": [
      {
        "text": "物理约束学习",
        "children": [
          {
            "text": "PINN"
          },
          {
            "text": "物理残差"
          },
          {
            "text": "损失函数"
          }
        ]
      },
      {
        "text": "逆问题与正则",
        "children": [
          {
            "text": "逆问题"
          },
          {
            "text": "吉洪诺夫正则"
          },
          {
            "text": "正则强度"
          }
        ]
      },
      {
        "text": "降阶与替身",
        "children": [
          {
            "text": "基模式"
          },
          {
            "text": "模态坐标"
          },
          {
            "text": "截断阶数"
          }
        ]
      },
      {
        "text": "微分与连续深度",
        "children": [
          {
            "text": "自动微分"
          },
          {
            "text": "计算图"
          },
          {
            "text": "Neural ODE"
          },
          {
            "text": "SDE 网络"
          }
        ]
      },
      {
        "text": "辨识与算子",
        "children": [
          {
            "text": "参数辨识"
          },
          {
            "text": "观测设计"
          },
          {
            "text": "神经算子"
          },
          {
            "text": "频率卷积"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Physics-informed neural networks（PINN）
# @authors: Maziar Raissi, Paris Perdikaris, George Karniadakis
# @year: 2019
# @venue: Journal of Computational Physics 378
# @tag: 论文
# @desc: 把物理方程残差写进损失函数：数据与定律共同训练网络。
# @page: https://en.wikipedia.org/wiki/Physics-informed_neural_networks
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE3MTEuMTA1NjE=
```

```paper
# @title: Neural Ordinary Differential Equations（Neural ODE）
# @authors: Ricky Chen, Yulia Rubanova, Jesse Bettencourt, David Duvenaud
# @year: 2018
# @venue: arXiv:1806.07366 (NeurIPS 2018 最佳论文)
# @tag: 论文
# @desc: 把残差网络看成连续深度动力系统：网络与微分方程合流。
# @page: https://arxiv.org/abs/1806.07366
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE4MDYuMDczNjY=
```

```paper
# @title: Fourier Neural Operator for Parametric PDEs（FNO）
# @authors: Zongyi Li 等（Caltech）
# @year: 2020
# @venue: arXiv:2010.08895 (ICLR 2021)
# @tag: 论文
# @desc: 在傅里叶空间学积分核：学「解算子」而非单个解，快三个数量级。
# @page: https://arxiv.org/abs/2010.08895
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzIwMTAuMDg4OTU=
```

```paper
# @title: Data-Driven Science and Engineering
# @authors: Steven L. Brunton、J. Nathan Kutz
# @year: 2019
# @venue: 数据驱动科学的开源教材
# @tag: 教材
# @desc: 与「PINN：把物理方程写进损失函数」「替代模型与降阶」「Neural ODE 与连续深度」相关。
# @page: https://www.databookuw.com
```
