---
title: 数字系统与计算机组成 · 参考资料
description: 第 69 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L8
track:
  - discrete-computing
  - information-learning
stage: university-core
difficulty: 3
---

# 数字系统与计算机组成 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "数字系统与计算机组成 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "数字系统与计算机组成",
    "children": [
      {
        "text": "信号与逻辑",
        "children": [
          {
            "text": "采样与量化误差"
          },
          {
            "text": "逻辑门完备性"
          },
          {
            "text": "卡诺圈化简"
          },
          {
            "text": "进位传播链"
          },
          {
            "text": "MUX 与译码器"
          }
        ]
      },
      {
        "text": "记忆与时序",
        "children": [
          {
            "text": "锁存器/触发器"
          },
          {
            "text": "移位即乘二"
          },
          {
            "text": "分频链与计数"
          },
          {
            "text": "状态图到电路"
          },
          {
            "text": "建立/保持窗口"
          },
          {
            "text": "时钟偏斜"
          }
        ]
      },
      {
        "text": "算术与指令",
        "children": [
          {
            "text": "模运算与补码"
          },
          {
            "text": "ALU 标志位"
          },
          {
            "text": "取指到写回"
          },
          {
            "text": "指令字段与译码"
          }
        ]
      },
      {
        "text": "性能与系统",
        "children": [
          {
            "text": "结构/数据冒险"
          },
          {
            "text": "控制冒险与冲刷"
          },
          {
            "text": "命中率与缺失代价"
          },
          {
            "text": "指令边界中断"
          },
          {
            "text": "按症状分诊"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: An Investigation of the Laws of Thought（思维的规律）
# @authors: George Boole（乔治·布尔）
# @year: 1854
# @venue: 伦敦首版
# @tag: 原著
# @desc: 把逻辑变成代数：AND/OR/NOT 从此有了运算律。第 69 章第 20 课那三块积木的全套公理都在这本书里。
# @page: https://en.wikipedia.org/wiki/George_Boole
```

```paper
# @title: A Symbolic Analysis of Relay and Switching Circuits（继电器与开关电路的符号分析）
# @authors: Claude Shannon（克劳德·香农）
# @year: 1937
# @venue: Transactions of the AIEE
# @tag: 论文
# @desc: 硕士论文让布尔代数与开关电路正式结婚——「用电路做逻辑」是数字系统的起点。
# @page: https://en.wikipedia.org/wiki/Claude_Shannon
```

```paper
# @title: The Map Method for Synthesis of Combinational Logic Circuits（组合逻辑综合的图方法）
# @authors: Maurice Karnaugh（莫里斯·卡诺）
# @year: 1953
# @venue: Bell System Technical Journal
# @tag: 论文
# @desc: 把真值表排成格雷码网格，相邻合并圈组化简——第 69 章第 30 课那张图的原始论文。
# @page: https://en.wikipedia.org/wiki/Karnaugh_map
```

```paper
# @title: Computer Architecture: A Quantitative Approach（计算机体系结构：量化研究方法）
# @authors: John Hennessy & David Patterson
# @year: 2019
# @venue: 第 6 版，Morgan Kaufmann
# @tag: 教材
# @desc: 「量化」二字是本章 150–170 课的方法论：流水线收益、缓存命中率、存储层次，全部用数字说话。
# @page: https://en.wikipedia.org/wiki/Computer_architecture
```

```paper
# @title: Cache（缓存）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 局部性原理、命中/缺失、替换策略与写策略的通用条目——160 课 cacheSim 模拟的就是这套机制的骨架。
# @page: https://en.wikipedia.org/wiki/Cache_(computing)
```

```paper
# @title: Interrupt（中断）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 中断请求、屏蔽、优先级与嵌套的标准术语表——170 课时间线上每一个动作都能在这对上正式名字。
# @page: https://en.wikipedia.org/wiki/Interrupt
```

```paper
# @title: First Draft of a Report on the EDVAC
# @authors: John von Neumann（冯·诺依曼）
# @year: 1945
# @venue: 互联网档案馆馆藏扫描件
# @tag: 原著
# @desc: 存储程序思想贯穿单周期数据通路、指令集与译码、流水线等课。
# @page: https://archive.org/details/firstdraftofrepo00vonn
```
