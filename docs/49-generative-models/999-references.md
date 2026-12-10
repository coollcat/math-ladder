---
title: 生成模型 · 参考资料
description: 第 49 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# 生成模型 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "生成模型 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "生成模型",
    "children": [
      {
        "text": "生成问题的语言",
        "children": [
          {
            "text": "真实分布"
          },
          {
            "text": "模型分布"
          },
          {
            "text": "参数化"
          },
          {
            "text": "逆变换采样"
          },
          {
            "text": "累积概率"
          },
          {
            "text": "极大似然"
          },
          {
            "text": "交叉熵"
          }
        ]
      },
      {
        "text": "扩散与分数",
        "children": [
          {
            "text": "加噪去噪"
          },
          {
            "text": "噪声调度"
          },
          {
            "text": "方差保持"
          },
          {
            "text": "反向均值"
          },
          {
            "text": "预测噪声"
          },
          {
            "text": "分数匹配"
          }
        ]
      },
      {
        "text": "自回归、变分与可逆流",
        "children": [
          {
            "text": "条件分解"
          },
          {
            "text": "概率链"
          },
          {
            "text": "ELBO 下界"
          },
          {
            "text": "重构项"
          },
          {
            "text": "KL 罚金"
          },
          {
            "text": "重参数化"
          },
          {
            "text": "可逆变换"
          },
          {
            "text": "雅可比行列式"
          }
        ]
      },
      {
        "text": "对抗与分布匹配",
        "children": [
          {
            "text": "极小极大博弈"
          },
          {
            "text": "模式坍塌"
          },
          {
            "text": "最优传输"
          }
        ]
      },
      {
        "text": "前沿：世界模型",
        "children": [
          {
            "text": "潜在空间推演"
          },
          {
            "text": "视频生成"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Auto-Encoding Variational Bayes（VAE）
# @authors: Diederik Kingma, Max Welling
# @year: 2013
# @venue: arXiv:1312.6114 (ICLR 2014)
# @tag: 论文
# @desc: 重参数化技巧让「采样」可以求梯度：变分生成模型的起点。
# @page: https://arxiv.org/abs/1312.6114
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzEzMTIuNjExNA==
```

```paper
# @title: Generative Adversarial Networks（GAN）
# @authors: Ian Goodfellow 等
# @year: 2014
# @venue: arXiv:1406.2661 (NeurIPS 2014)
# @tag: 论文
# @desc: 生成器与判别器的极简博弈：以假乱真从对抗中长出。
# @page: https://arxiv.org/abs/1406.2661
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE0MDYuMjY2MQ==
```

```paper
# @title: Wasserstein GAN
# @authors: Martin Arjovsky, Soumith Chintala, Léon Bottou
# @year: 2017
# @venue: arXiv:1701.07875 (ICML 2017)
# @tag: 论文
# @desc: 用最优传输距离换掉 JS 散度：GAN 训练稳定性的一次理论升级。
# @page: https://arxiv.org/abs/1701.07875
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE3MDEuMDc4NzU=
```

```paper
# @title: Denoising Diffusion Probabilistic Models（DDPM）
# @authors: Jonathan Ho, Ajay Jain, Pieter Abbeel
# @year: 2020
# @venue: arXiv:2006.11239 (NeurIPS 2020)
# @tag: 论文
# @desc: 「逐步去噪」的生成范式：扩散模型热潮的引爆点。
# @page: https://arxiv.org/abs/2006.11239
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzIwMDYuMTEyMzk=
```

```paper
# @title: Generative Modeling by Estimating Gradients of the Data Distribution
# @authors: Yang Song, Stefano Ermon
# @year: 2019
# @venue: arXiv:1907.05600 (NeurIPS 2019)
# @tag: 论文
# @desc: 学习「对数密度的梯度」做生成：分数模型与扩散模型的汇合点。
# @page: https://arxiv.org/abs/1907.05600
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE5MDcuMDU2MDA=
```

```paper
# @title: High-Resolution Image Synthesis with Latent Diffusion Models（Stable Diffusion）
# @authors: Rombach 等（LMU/Runway）
# @year: 2022
# @venue: arXiv:2112.10752 (CVPR 2022)
# @tag: 论文
# @desc: 在压缩的潜空间做扩散：文生图从实验室走向全民。
# @page: https://arxiv.org/abs/2112.10752
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzIxMTIuMTA3NTI=
```

```paper
# @title: Leonid Kantorovich 与最优传输
# @authors: Leonid Kantorovich（坎托罗维奇）
# @year: 1942
# @venue: 最优传输理论的起点
# @tag: 论文
# @desc: 「把土堆搬成规划后的形状」的最优方案：Wasserstein 距离的源头。
# @page: https://en.wikipedia.org/wiki/Leonid_Kantorovich
```

```paper
# @title: Probabilistic Machine Learning: Advanced Topics
# @authors: Kevin P. Murphy
# @year: 2023
# @venue: MIT Press 2023 教材
# @tag: 教材
# @desc: 对应《变分推断、ELBO 与 VAE》《Normalizing Flow》《Score matching 直觉》三课。
# @page: https://mitpress.ublish.com/book/probabilistic-machine-learning-advanced-topics
```
