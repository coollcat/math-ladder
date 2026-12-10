---
title: 音频与声学 · 参考资料
description: 第 73 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 3
---

# 音频与声学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "音频与声学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "音频与声学",
    "children": [
      {
        "text": "声音与听觉",
        "children": [
          {
            "text": "空气压强波"
          },
          {
            "text": "八度 = 倍频"
          },
          {
            "text": "dB 对数刻度"
          },
          {
            "text": "phon 与等响补偿"
          }
        ]
      },
      {
        "text": "音色与合成",
        "children": [
          {
            "text": "频谱决定音色"
          },
          {
            "text": "拍频 = 频差"
          },
          {
            "text": "ADSR 包络"
          },
          {
            "text": "正弦叠加合成"
          }
        ]
      },
      {
        "text": "滤波与混响",
        "children": [
          {
            "text": "biquad 三旋钮"
          },
          {
            "text": "矩形房间驻波"
          },
          {
            "text": "冲激响应卷积"
          },
          {
            "text": "梳状滤波对偶"
          }
        ]
      },
      {
        "text": "动态与立体声",
        "children": [
          {
            "text": "压缩比与释放"
          },
          {
            "text": "ITD 与 ILD"
          }
        ]
      },
      {
        "text": "方法总览",
        "children": [
          {
            "text": "音色查频谱"
          },
          {
            "text": "房间嗡声查驻波"
          },
          {
            "text": "动态查压缩"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Loudness, its Definition, Measurement and Calculation（响度：定义、测量与计算）
# @authors: Harvey Fletcher & Wilden Munson
# @year: 1933
# @venue: Journal of the Acoustical Society of America
# @tag: 论文
# @desc: 等响曲线族的原始测量：40 课那条「人耳不平直」的曲线，就是这组数据的 smoothing 版。
# @page: https://en.wikipedia.org/wiki/Equal-loudness_contour
```

```paper
# @title: Collected Papers on Acoustics（声学论文集）
# @authors: Wallace Clement Sabine（华莱士·克莱门特·赛宾）
# @year: 1922
# @venue: 哈佛大学出版社
# @tag: 原著
# @desc: 混响时间公式 RT60 = 0.161·V/A 的出生地：110 课的赛宾账就是从这里算起的。
# @page: https://en.wikipedia.org/wiki/Wallace_Clement_Sabine
```

```paper
# @title: Natural Sounding Artificial Reverberation（自然听觉的人工混响）
# @authors: Manfred R. Schroeder（曼弗雷德·施罗德）
# @year: 1962
# @venue: Journal of the Audio Engineering Society
# @tag: 论文
# @desc: 用全通与梳状滤波器造混响的开山之作——120 课的延迟与梳状滤波正是它的积木。
# @page: https://en.wikipedia.org/wiki/Reverberation
```

```paper
# @title: Psychoacoustics: Facts and Models（心理声学：事实与模型）
# @authors: Eberhard Zwicker & Hugo Fastl
# @year: 1999
# @venue: 第 3 版，Springer
# @tag: 教材
# @desc: Bark 刻度、掩蔽曲线与响度模型的系统参考：40 课等响与掩蔽话题的深造入口。
# @page: https://en.wikipedia.org/wiki/Bark_scale
```

```paper
# @title: Dynamic range compression（动态范围压缩）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 阈值、比率、拐点、启动与释放的标准术语——130 课压缩器的全部旋钮在这对得上行业叫法。
# @page: https://en.wikipedia.org/wiki/Dynamic_range_compression
```

```paper
# @title: Binaural recording（双耳录音）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: ITD 与 ILD 两种定位线索的人头录音实践——140 课声像实验的双耳版本。
# @page: https://en.wikipedia.org/wiki/Binaural_recording
```

```paper
# @title: The Theory of Sound
# @authors: Lord Rayleigh（J. W. Strutt）
# @year: 1877
# @venue: 声学理论奠基之作
# @tag: 专著
# @desc: 与「声音是空气的压强波」「共振与房间模式」「谐波、音色与频谱」相关。
# @page: https://www.cambridge.org/core/books/theory-of-sound/63A09A27C9F93C4ECD8C195544C14D57
```
