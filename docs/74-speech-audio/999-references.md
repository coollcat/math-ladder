---
title: 语音与音频智能 · 参考资料
description: 第 74 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L9
track:
  - information-learning
  - scientific-computing
stage: university-core
difficulty: 3
---

# 语音与音频智能 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "语音与音频智能 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "语音与音频智能",
    "children": [
      {
        "text": "发声与分帧",
        "children": [
          {
            "text": "声门激励/声道滤波"
          },
          {
            "text": "短时平稳分帧"
          },
          {
            "text": "时频同框语谱图"
          }
        ]
      },
      {
        "text": "特征提取",
        "children": [
          {
            "text": "梅尔刻度非均匀"
          },
          {
            "text": "梅尔/对数/DCT"
          },
          {
            "text": "自相关寻峰"
          },
          {
            "text": "清浊与端点检测"
          },
          {
            "text": "LPC 声道极点"
          },
          {
            "text": "基频与声道参数"
          }
        ]
      },
      {
        "text": "感知与编码",
        "children": [
          {
            "text": "强音掩弱音"
          },
          {
            "text": "感知编码取舍"
          }
        ]
      },
      {
        "text": "识别与合成",
        "children": [
          {
            "text": "滑窗阈值权衡"
          },
          {
            "text": "HMM 到端到端"
          },
          {
            "text": "文本/声学/声码器"
          },
          {
            "text": "谱减/维纳滤波"
          }
        ]
      },
      {
        "text": "方法总览",
        "children": [
          {
            "text": "特征提取路线"
          },
          {
            "text": "唤醒与识别路线"
          },
          {
            "text": "合成与声码器"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Acoustic Theory of Speech Production（语音产生的声学理论）
# @authors: Gunnar Fant（贡纳·凡特）
# @year: 1960
# @venue: Mouton
# @tag: 原著
# @desc: 源-滤波模型的完整理论：声门源与声道滤波可分离——10 课整章的奠基文献。
# @page: https://en.wikipedia.org/wiki/Source%E2%80%93filter_model_of_speech_production
```

```paper
# @title: Comparison of Parametric Representations for Monosyllabic Word Recognition（单音节词识别的参数表示比较）
# @authors: Steven Davis & Paul Mermelstein
# @year: 1980
# @venue: IEEE Trans. ASSP
# @tag: 论文
# @desc: MFCC 的「身份证」论文：这组对比实验让梅尔倒谱成了语音识别三十年的默认特征。
# @page: https://en.wikipedia.org/wiki/Mel-frequency_cepstrum
```

```paper
# @title: Linear Prediction of Speech（语音的线性预测）
# @authors: John Markel & A. H. Gray Jr.
# @year: 1976
# @venue: Springer
# @tag: 教材
# @desc: LPC 的系统教材：自相关法、反射系数与共振峰提取——80 课全部内容的出处。
# @page: https://en.wikipedia.org/wiki/Linear_predictive_coding
```

```paper
# @title: A Tutorial on Hidden Markov Models and Selected Applications in Speech Recognition（隐马尔可夫模型教程）
# @authors: Lawrence Rabiner（劳伦斯·拉宾纳）
# @year: 1989
# @venue: Proceedings of the IEEE
# @tag: 论文
# @desc: 史上被引最多的教程之一：130 课「第一代识别」的维特比、前后向与训练全套算法都讲透了。
# @page: https://en.wikipedia.org/wiki/Hidden_Markov_model
```

```paper
# @title: Deep Neural Networks for Acoustic Modeling in Speech Recognition（深度神经网络声学建模）
# @authors: Geoffrey Hinton 等
# @year: 2012
# @venue: IEEE Signal Processing Magazine
# @tag: 论文
# @desc: 四篇联合文章终结了 GMM 时代：130 课三代路线的分水岭就在这里。
# @page: https://en.wikipedia.org/wiki/Speech_recognition
```

```paper
# @title: Psychoacoustics（心理声学）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 掩蔽、临界频带与绝对听阈的通用综述——100 课掩蔽实验背后的全部听觉现象。
# @page: https://en.wikipedia.org/wiki/Psychoacoustics
```

```paper
# @title: Digital Processing of Speech Signals
# @authors: Lawrence R. Rabiner、Ronald W. Schafer
# @year: 1978
# @venue: 互联网档案馆馆藏
# @tag: 教材
# @desc: 与源-滤波器模型、LPC、MFCC、基频提取等课相关。
# @page: https://archive.org/details/digitalprocessin00rabi_0
```
