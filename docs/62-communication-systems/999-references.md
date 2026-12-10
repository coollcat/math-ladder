---
title: 通信系统 · 参考资料
description: 第 62 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - information-learning
  - scientific-computing
stage: research-elective
difficulty: 4
---

# 通信系统 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "通信系统 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "通信系统",
    "children": [
      {
        "text": "链路与基带",
        "children": [
          {
            "text": "收发链路模型"
          },
          {
            "text": "基带码型"
          },
          {
            "text": "时钟恢复"
          },
          {
            "text": "波特率与符号集"
          }
        ]
      },
      {
        "text": "调制与星座",
        "children": [
          {
            "text": "ASK/FSK/PSK"
          },
          {
            "text": "QAM 星座"
          },
          {
            "text": "星距与误码率"
          }
        ]
      },
      {
        "text": "噪声与接收",
        "children": [
          {
            "text": "AWGN 与眼图"
          },
          {
            "text": "匹配滤波"
          },
          {
            "text": "最大似然判决"
          }
        ]
      },
      {
        "text": "同步与纠错",
        "children": [
          {
            "text": "载波同步"
          },
          {
            "text": "符号定时"
          },
          {
            "text": "信道编码"
          },
          {
            "text": "差错控制"
          }
        ]
      },
      {
        "text": "容量与扩展",
        "children": [
          {
            "text": "香农极限"
          },
          {
            "text": "扩频跳频"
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
# @title: A Mathematical Theory of Communication（通信的数学理论）
# @authors: Claude Shannon（香农）
# @year: 1948
# @venue: Bell System Technical Journal
# @tag: 论文
# @desc: 信道容量的极限公式：调制解调与纠错的共同天花板。
# @page: https://en.wikipedia.org/wiki/A_Mathematical_Theory_of_Communication
# @pdf64: aHR0cHM6Ly9wZW9wbGUubWF0aC5oYXJ2YXJkLmVkdS9+Y3RtL2hvbWUvdGV4dC9vdGhlcnMvc2hhbm5vbi9lbnRyb3B5L2VudHJvcHkucGRm
```

```paper
# @title: Phase-shift keying（相移键控）
# @authors: 通信工程界
# @year: 20 世纪
# @venue: 数字调制经典方案
# @tag: 论文
# @desc: 用相位携带比特：从拨号上网到卫星链路的通用语言。
# @page: https://en.wikipedia.org/wiki/Phase-shift_keying
```

```paper
# @title: Quadrature amplitude modulation（正交幅度调制）
# @authors: 通信工程界
# @year: 20 世纪
# @venue: 高效数字调制
# @tag: 论文
# @desc: 幅度与相位同时上货：Wi-Fi 与 5G 星座图的骨架。
# @page: https://en.wikipedia.org/wiki/Quadrature_amplitude_modulation
```

```paper
# @title: Digital Communications
# @authors: John G. Proakis
# @year: 1983
# @venue: 通信系统经典教材
# @tag: 教材
# @desc: 与《匹配滤波器与最大似然接收》《QAM 星座图》《ASK、FSK 与 PSK》互通。
# @page: https://highered.mheducation.com/sites/0072957166/
```
