---
title: 偏微分方程入门 · 参考资料
description: 第 23 章涉及的核心论文、原著与延伸阅读一览。
volume: 2
layer: L9
track:
  - analysis-change
stage: research-elective
difficulty: 5
---

# 偏微分方程入门 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "偏微分方程入门 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "偏微分方程入门",
    "children": [
      {
        "text": "方程与定解条件",
        "children": [
          {
            "text": "从 ODE 到 PDE"
          },
          {
            "text": "通量与守恒律"
          },
          {
            "text": "初值与边界条件"
          }
        ]
      },
      {
        "text": "热方程与稳定",
        "children": [
          {
            "text": "一维热方程"
          },
          {
            "text": "差分与稳定性"
          },
          {
            "text": "CFL 与显式稳定性"
          }
        ]
      },
      {
        "text": "对流波动激波",
        "children": [
          {
            "text": "对流与特征线"
          },
          {
            "text": "激波与相交特征线"
          },
          {
            "text": "波动方程与弦振动"
          },
          {
            "text": "达朗贝尔解"
          }
        ]
      },
      {
        "text": "模态与分离变量",
        "children": [
          {
            "text": "热核与扩散"
          },
          {
            "text": "分离变量"
          },
          {
            "text": "贝塞尔与勒让德函数"
          },
          {
            "text": "特征函数与边界"
          },
          {
            "text": "Fourier 合成"
          }
        ]
      },
      {
        "text": "稳态与数值计算",
        "children": [
          {
            "text": "拉普拉斯与泊松方程"
          },
          {
            "text": "二维热扩散"
          },
          {
            "text": "有限元入门"
          }
        ]
      },
      {
        "text": "分类与方法地图",
        "children": [
          {
            "text": "判别式分三家"
          },
          {
            "text": "五把钥匙配锁"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Heat equation（热传导方程）
# @authors: Fourier（傅里叶）
# @year: 1822
# @venue: 《热的解析理论》
# @tag: 原著
# @desc: 为解热方程而发明级数展开：偏微分方程与傅里叶分析是同一次诞生。
# @page: https://en.wikipedia.org/wiki/Heat_equation
```

```paper
# @title: d'Alembert 与波动方程
# @authors: Jean le Rond d'Alembert（达朗贝尔）
# @year: 1747
# @venue: 弦振动研究
# @tag: 原著
# @desc: 行波解 f(x-ct)+g(x+ct)：偏微分方程的第一个显式解。
# @page: https://en.wikipedia.org/wiki/Jean_le_Rond_d%27Alembert
```

```paper
# @title: Courant–Friedrichs–Lewy condition（CFL 条件）
# @authors: Courant, Friedrichs, Lewy
# @year: 1928
# @venue: 偏微分方程数值解的稳定性基石
# @tag: 论文
# @desc: 一步不能跨得太远：数值稳定性与信息传播速度的匹配条件。
# @page: https://en.wikipedia.org/wiki/Courant%E2%80%93Friedrichs%E2%80%93Lewy_condition
```

```paper
# @title: Partial Differential Equations
# @authors: Lawrence C. Evans
# @year: 1998
# @venue: 研究生 PDE 标准教材
# @tag: 教材
# @desc: 热方程、波动方程与分离变量的系统来源，对应「一维热方程」「波动方程」「特征函数与边界」等课。
# @page: http://www.ams.org/books/gsm/019/
```
