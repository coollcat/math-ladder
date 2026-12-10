---
title: 控制与反馈 · 参考资料
description: 第 52 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L9
track:
  - optimization-control
stage: research-elective
difficulty: 4
---

# 控制与反馈 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "控制与反馈 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "控制与反馈",
    "children": [
      {
        "text": "反馈与建模",
        "children": [
          {
            "text": "开环与闭环"
          },
          {
            "text": "状态空间"
          }
        ]
      },
      {
        "text": "稳定性分析",
        "children": [
          {
            "text": "特征值判稳"
          },
          {
            "text": "相图"
          },
          {
            "text": "Lyapunov 稳定"
          }
        ]
      },
      {
        "text": "PID 与能控能观",
        "children": [
          {
            "text": "PID 控制"
          },
          {
            "text": "可控性"
          },
          {
            "text": "可观性"
          }
        ]
      },
      {
        "text": "最优控制",
        "children": [
          {
            "text": "极大值原理"
          },
          {
            "text": "LQR"
          }
        ]
      },
      {
        "text": "鲁棒与预测",
        "children": [
          {
            "text": "扰动抑制"
          },
          {
            "text": "MPC"
          }
        ]
      },
      {
        "text": "估计与自适应",
        "children": [
          {
            "text": "卡尔曼滤波"
          },
          {
            "text": "扩展卡尔曼"
          },
          {
            "text": "自适应控制"
          },
          {
            "text": "非线性控制"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Cybernetics（控制论）
# @authors: Norbert Wiener（维纳）
# @year: 1948
# @venue: Or Control and Communication in the Animal and the Machine
# @tag: 原著
# @desc: 把「反馈」变成跨学科的科学：机器与动物共用同一套调节原理。
# @page: https://en.wikipedia.org/wiki/Cybernetics
```

```paper
# @title: Kalman filter（卡尔曼滤波）
# @authors: Rudolf Kálmán（卡尔曼）
# @year: 1960
# @venue: A New Approach to Linear Filtering and Prediction Problems
# @tag: 论文
# @desc: 预测-校正循环的最优状态估计：登月飞船到手机导航都在用。
# @page: https://en.wikipedia.org/wiki/Kalman_filter
```

```paper
# @title: Dynamic programming（动态规划）
# @authors: Richard Bellman（贝尔曼）
# @year: 1957
# @venue: Dynamic Programming（1957 年专著）
# @tag: 原著
# @desc: 最优路径的子问题分解：最优性原理撑起控制与算法两个领域。
# @page: https://en.wikipedia.org/wiki/Dynamic_programming
```

```paper
# @title: Pontryagin's maximum principle（庞特里亚金极大值原理）
# @authors: Lev Pontryagin（庞特里亚金）
# @year: 1956
# @venue: 最优控制理论基石
# @tag: 论文
# @desc: 连续时间最优性的必要条件：变分法在控制里的化身。
# @page: https://en.wikipedia.org/wiki/Pontryagin%27s_maximum_principle
```

```paper
# @title: Feedback Systems: An Introduction for Scientists and Engineers
# @authors: Åström & Murray（奥斯特罗姆、默里）
# @year: 2008
# @venue: 反馈系统入门经典教材
# @tag: 教材
# @desc: 开环/闭环、PID、可控性、LQR 与卡尔曼滤波多课的理论母本。
# @page: https://authors.library.caltech.edu/records/yzs24-xsx88
```
