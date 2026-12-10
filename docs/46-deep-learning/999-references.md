---
title: 深度学习基础 · 参考资料
description: 第 46 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L7
track:
  - information-learning
stage: university-core
difficulty: 4
---

# 深度学习基础 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "深度学习基础 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "深度学习基础",
    "children": [
      {
        "text": "神经元与前向传播",
        "children": [
          {
            "text": "线性层与激活"
          },
          {
            "text": "没有激活函数"
          },
          {
            "text": "万能逼近"
          },
          {
            "text": "矩阵形状匹配"
          },
          {
            "text": "前向传播"
          }
        ]
      },
      {
        "text": "损失、计算图与反向传播",
        "children": [
          {
            "text": "损失函数"
          },
          {
            "text": "梯度下降"
          },
          {
            "text": "计算图"
          },
          {
            "text": "自动微分"
          },
          {
            "text": "梯度回传流水线"
          }
        ]
      },
      {
        "text": "初始化与训练稳定",
        "children": [
          {
            "text": "对称性破缺"
          },
          {
            "text": "梯度尺度"
          },
          {
            "text": "BatchNorm"
          },
          {
            "text": "LayerNorm"
          },
          {
            "text": "残差连接"
          },
          {
            "text": "学习率调度"
          },
          {
            "text": "训练诊断"
          }
        ]
      },
      {
        "text": "卷积网络",
        "children": [
          {
            "text": "权值共享"
          },
          {
            "text": "池化与步长"
          },
          {
            "text": "填充与感受野"
          },
          {
            "text": "CNN 分类流水线"
          }
        ]
      },
      {
        "text": "循环网络",
        "children": [
          {
            "text": "梯度消失爆炸"
          },
          {
            "text": "LSTM 三扇门"
          },
          {
            "text": "GRU 两个门"
          }
        ]
      },
      {
        "text": "过拟合与泛化",
        "children": [
          {
            "text": "训练集与测试集"
          },
          {
            "text": "背答案与懂方法"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Learning representations by back-propagating errors（反向传播）
# @authors: Rumelhart, Hinton, Williams
# @year: 1986
# @venue: Nature
# @tag: 论文
# @desc: 链式法则逐层传误差：多层网络真正能训练的开端。
# @page: https://en.wikipedia.org/wiki/Backpropagation
# @pdf64: aHR0cDovL3d3dy5jcy50b3JvbnRvLmVkdS9+aGludG9uL2Fic3BzL25hdHVyZWJwLnBkZg==
```

```paper
# @title: Deep Residual Learning（ResNet）
# @authors: Kaiming He 等（微软亚洲研究院）
# @year: 2015
# @venue: arXiv:1512.03385 (CVPR 2016)
# @tag: 论文
# @desc: 「学残差比学映射容易」：跳线让百层网络成为可能。
# @page: https://arxiv.org/abs/1512.03385
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE1MTIuMDMzODU=
```

```paper
# @title: Batch Normalization
# @authors: Sergey Ioffe, Christian Szegedy
# @year: 2015
# @venue: arXiv:1502.03167 (ICML 2015)
# @tag: 论文
# @desc: 把每层输入拉回稳定分布：训练加速的标配组件。
# @page: https://arxiv.org/abs/1502.03167
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE1MDIuMDMxNjc=
```

```paper
# @title: Dropout（随机失活）
# @authors: Srivastava, Hinton 等
# @year: 2014
# @venue: JMLR（思想源于 2012 年 arXiv 预印本）
# @tag: 论文
# @desc: 训练时随机关掉一部分神经元：集成思想防过拟合。
# @page: https://en.wikipedia.org/wiki/Dropout_(neural_networks)
# @pdf64: aHR0cHM6Ly9qbWxyLm9yZy9wYXBlcnMvdm9sdW1lMTUvc3JpdmFzdGF2YTE0YS9zcml2YXN0YXZhMTRhLnBkZg==
```

```paper
# @title: Deep Learning
# @authors: Goodfellow、Bengio、Courville
# @year: 2016
# @venue: MIT Press「花书」
# @tag: 教材
# @desc: 对应《反向传播：梯度的回传流水线》《初始化、对称性与梯度尺度》《BatchNorm 与 LayerNorm》。
# @page: https://www.deeplearningbook.org/
```
