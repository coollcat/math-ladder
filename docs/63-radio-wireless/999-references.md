---
title: 无线电与无线信道 · 参考资料
description: 第 63 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L9
track:
  - scientific-computing
  - optimization-control
stage: research-elective
difficulty: 4
---

# 无线电与无线信道 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "无线电与无线信道 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "无线电与无线信道",
    "children": [
      {
        "text": "电波与天线",
        "children": [
          {
            "text": "频率与波长"
          },
          {
            "text": "天线方向图"
          },
          {
            "text": "增益与波束宽度"
          },
          {
            "text": "分贝换算"
          }
        ]
      },
      {
        "text": "链路预算",
        "children": [
          {
            "text": "Friis 公式"
          },
          {
            "text": "链路余量"
          },
          {
            "text": "噪声系数"
          },
          {
            "text": "级联系统"
          }
        ]
      },
      {
        "text": "传播与衰落",
        "children": [
          {
            "text": "多径衰落"
          },
          {
            "text": "大尺度路径损耗"
          },
          {
            "text": "阴影衰落"
          },
          {
            "text": "多普勒与相干带宽"
          }
        ]
      },
      {
        "text": "组网与抗衰落",
        "children": [
          {
            "text": "蜂窝频率复用"
          },
          {
            "text": "分集"
          },
          {
            "text": "均衡"
          },
          {
            "text": "OFDM"
          },
          {
            "text": "MIMO 空间复用"
          }
        ]
      },
      {
        "text": "定位与方法地图",
        "children": [
          {
            "text": "伪距方程"
          },
          {
            "text": "钟差未知数"
          },
          {
            "text": "最小二乘与 DOP"
          },
          {
            "text": "系统分诊地图"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Rayleigh fading（瑞利衰落）
# @authors: Lord Rayleigh（瑞利）理论 → 无线工程应用
# @year: 19 世纪理论 / 20 世纪应用
# @venue: 多径信道统计模型
# @tag: 论文
# @desc: 没有直射径时信号强度服从瑞利分布：手机信号飘忽的数学解释。
# @page: https://en.wikipedia.org/wiki/Rayleigh_fading
```

```paper
# @title: Path loss（路径损耗）
# @authors: 自由空间与对数距离模型
# @year: 20 世纪
# @venue: 无线传播基础模型
# @tag: 论文
# @desc: 距离每翻一倍功率掉多少分贝：网络规划的第一张表。
# @page: https://en.wikipedia.org/wiki/Path_loss
```

```paper
# @title: MIMO（多输入多输出）
# @authors: Ezio Biglieri / Telatar / Foschini 等
# @year: 1990s
# @venue: 容量随天线数线性增长
# @tag: 论文
# @desc: 多天线并行传数据：4G/5G 频谱效率的功臣。
# @page: https://en.wikipedia.org/wiki/MIMO
```

```paper
# @title: A Note on a Simple Transmission Formula
# @authors: Harald T. Friis
# @year: 1946
# @venue: Friis 传输公式原始论文
# @tag: 论文
# @desc: 与《Friis 公式与链路预算》《天线方向图与增益》直接相关。
# @page: https://ieeexplore.ieee.org/document/1697062
```
