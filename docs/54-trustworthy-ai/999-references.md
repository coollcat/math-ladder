---
title: 可信 AI · 参考资料
description: 第 54 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# 可信 AI · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "可信 AI · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "可信 AI",
    "children": [
      {
        "text": "校准与可靠",
        "children": [
          {
            "text": "校准误差"
          },
          {
            "text": "可靠性图"
          },
          {
            "text": "过度自信"
          }
        ]
      },
      {
        "text": "对抗与安全",
        "children": [
          {
            "text": "对抗样本"
          },
          {
            "text": "数据投毒"
          },
          {
            "text": "提示注入"
          }
        ]
      },
      {
        "text": "公平与解释",
        "children": [
          {
            "text": "机会均等"
          },
          {
            "text": "校准公平"
          },
          {
            "text": "归因解释"
          },
          {
            "text": "反事实"
          }
        ]
      },
      {
        "text": "分布偏移与不确定",
        "children": [
          {
            "text": "分布外检测"
          },
          {
            "text": "保形预测"
          },
          {
            "text": "覆盖保证"
          }
        ]
      },
      {
        "text": "隐私与治理",
        "children": [
          {
            "text": "差分隐私"
          },
          {
            "text": "隐私预算"
          },
          {
            "text": "监控审计"
          },
          {
            "text": "失败模式"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Intriguing properties of neural networks
# @authors: Christian Szegedy 等（Google）
# @year: 2013
# @venue: arXiv:1312.6199 (ICLR 2014)
# @tag: 论文
# @desc: 看不见的扰动就能骗过网络：对抗样本的第一次系统披露。
# @page: https://arxiv.org/abs/1312.6199
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzEzMTIuNjE5OQ==
```

```paper
# @title: Explaining and Harnessing Adversarial Examples（FGSM）
# @authors: Ian Goodfellow, Jonathon Shlens, Christian Szegedy
# @year: 2014
# @venue: arXiv:1412.6572 (ICLR 2015)
# @tag: 论文
# @desc: 沿梯度方向一步生成对抗样本：线性解释与快速攻击。
# @page: https://arxiv.org/abs/1412.6572
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE0MTIuNjU3Mg==
```

```paper
# @title: "Why Should I Trust You?"（LIME）
# @authors: Marco Tulio Ribeiro, Sameer Singh, Carlos Guestrin
# @year: 2016
# @venue: arXiv:1602.04938 (KDD 2016)
# @tag: 论文
# @desc: 局部线性近似解释黑盒：可解释 AI 的代表作之一。
# @page: https://arxiv.org/abs/1602.04938
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE2MDIuMDQ5Mzg=
```

```paper
# @title: A Unified Approach to Interpreting Model Predictions（SHAP）
# @authors: Scott Lundberg, Su-In Lee
# @year: 2017
# @venue: arXiv:1705.07874 (NeurIPS 2017)
# @tag: 论文
# @desc: 沙普利值走进机器学习：特征贡献的统一度量框架。
# @page: https://arxiv.org/abs/1705.07874
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE3MDUuMDc4NzQ=
```

```paper
# @title: On Calibration of Modern Neural Networks
# @authors: Guo、Pleiss、Sun、Weinberger
# @year: 2017
# @venue: 现代神经网络校准研究经典
# @tag: 论文
# @desc: 第 10 课可靠性图与 ECE、第 50 课分布偏移、第 80 课监控清单的原始出处。
# @page: https://arxiv.org/abs/1706.04599
```
