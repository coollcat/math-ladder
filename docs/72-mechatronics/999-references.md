---
title: 机电系统与嵌入式 · 参考资料
description: 第 72 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L8
track:
  - optimization-control
  - scientific-computing
stage: university-core
difficulty: 3
---

# 机电系统与嵌入式 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "机电系统与嵌入式 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "机电系统与嵌入式",
    "children": [
      {
        "text": "电机与驱动",
        "children": [
          {
            "text": "机/电/控耦合"
          },
          {
            "text": "反电动势与转矩"
          },
          {
            "text": "电气/机械时间常数"
          },
          {
            "text": "六步换向与霍尔"
          },
          {
            "text": "坐标变换 FOC"
          },
          {
            "text": "整步与 m 细分"
          },
          {
            "text": "占空比与 H 桥"
          }
        ]
      },
      {
        "text": "感知与控制",
        "children": [
          {
            "text": "线数与闸门时间"
          },
          {
            "text": "运放放大与滤波"
          },
          {
            "text": "积分饱和与限幅"
          },
          {
            "text": "采样定理与延迟"
          }
        ]
      },
      {
        "text": "实时嵌入式",
        "children": [
          {
            "text": "RMS 与 EDF"
          },
          {
            "text": "消抖与串口成帧"
          },
          {
            "text": "CAN 仲裁/位时间"
          }
        ]
      },
      {
        "text": "硬件与供电",
        "children": [
          {
            "text": "去耦与电源阻抗"
          },
          {
            "text": "返回路径与屏蔽"
          }
        ]
      },
      {
        "text": "工程闭环",
        "children": [
          {
            "text": "需求到样机迭代"
          },
          {
            "text": "决策树导诊"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: On a new electro-magnetical rotation apparatus（电磁旋转新装置）
# @authors: Michael Faraday（法拉第）
# @year: 1821
# @venue: Quarterly Journal of Science
# @tag: 论文
# @desc: 世界上第一台「把电变成转」的装置：磁棒绕通电导线公转——直流电机一课的起点，人类第一次见到电磁力做机械功。
# @page: https://en.wikipedia.org/wiki/Electric_motor
```

```paper
# @title: Mechatronics（机电一体化命名）
# @authors: Yaskawa Electric（安川电机）
# @year: 1969
# @venue: 内部技术报告
# @tag: 论文
# @desc: mecha + electronics 造出的词：把机械、电子、控制捏成一个系统的学科名——本章章名与视角的直接出处。
# @page: https://en.wikipedia.org/wiki/Mechatronics
```

```paper
# @title: Optimum Settings for Automatic Controllers
# @authors: J. G. Ziegler & N. B. Nichols（齐格勒与尼科尔斯）
# @year: 1942
# @venue: Transactions of the ASME
# @tag: 论文
# @desc: 只测两个参数就能整定 PID 的经典方法：让调节器先振荡再读数——PID 数字实现一课讲的「先整定后离散化」路线的源头。
# @page: https://en.wikipedia.org/wiki/Ziegler%E2%80%93Nichols_method
```

```paper
# @title: 脉宽调制（PWM）技术综述
# @authors: IEEE 工业电子学界
# @year: 持续更新
# @venue: Wikipedia 综述
# @tag: 资源
# @desc: 用占空比控制平均功率：H 桥驱动一课里电机调速、LED 调光的公共原理，采样控制系统连接模拟与数字世界的桥梁。
# @page: https://en.wikipedia.org/wiki/Pulse-width_modulation
```

```paper
# @title: CAN 总线规范
# @authors: Robert Bosch GmbH（博世）
# @year: 1986
# @venue: SAE / ISO 11898
# @tag: 论文
# @desc: 汽车里上百个 ECU 用两根线互相说话的协议：多主仲裁、位填充、差错帧——通信总线一课四种现场总线的压轴。
# @page: https://en.wikipedia.org/wiki/CAN_bus
```

```paper
# @title: H 桥驱动电路
# @authors: 功率电子学界通识
# @year: 持续更新
# @venue: Wikipedia 综述
# @tag: 资源
# @desc: 四个开关摆成 H 形就能让电机正反转：H 桥一课的换向、刹车、滑行三态都从这张拓扑图读出来。
# @page: https://en.wikipedia.org/wiki/H_bridge
```

```paper
# @title: Electric Machinery
# @authors: A. E. Fitzgerald、Charles Kingsley
# @year: 1952
# @venue: 电机学经典教材
# @tag: 教材
# @desc: 与「直流电机原理与机械特性」「无刷直流与电子换向」「步进电机与细分驱动」相关。
# @page: https://highered.mheducation.com/sites/0073380466/information_center_view0/
```
