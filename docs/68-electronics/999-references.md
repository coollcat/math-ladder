---
title: 电子电路与电子设计 · 参考资料
description: 第 68 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 3
---

# 电子电路与电子设计 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "电子电路与电子设计 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "电子电路与电子设计",
    "children": [
      {
        "text": "电路基础",
        "children": [
          {
            "text": "电荷电流电压"
          },
          {
            "text": "欧姆定律"
          },
          {
            "text": "基尔霍夫定律"
          },
          {
            "text": "节点分析"
          },
          {
            "text": "分压与分流"
          },
          {
            "text": "戴维南等效"
          }
        ]
      },
      {
        "text": "动态元件与响应",
        "children": [
          {
            "text": "电容惯性"
          },
          {
            "text": "电感惯性"
          },
          {
            "text": "RC 一阶响应"
          },
          {
            "text": "RLC 二阶"
          },
          {
            "text": "阻尼振荡"
          }
        ]
      },
      {
        "text": "交流与半导体",
        "children": [
          {
            "text": "相量与阻抗"
          },
          {
            "text": "交流功率"
          },
          {
            "text": "功率因数"
          },
          {
            "text": "二极管整流"
          },
          {
            "text": "晶体管开关"
          },
          {
            "text": "晶体管放大"
          }
        ]
      },
      {
        "text": "模拟电路设计",
        "children": [
          {
            "text": "运算放大器"
          },
          {
            "text": "虚短与负反馈"
          },
          {
            "text": "仪表放大器"
          },
          {
            "text": "CMRR"
          },
          {
            "text": "有源滤波"
          },
          {
            "text": "振荡器"
          }
        ]
      },
      {
        "text": "电源与数字化",
        "children": [
          {
            "text": "稳压与纹波"
          },
          {
            "text": "DC-DC 变换"
          },
          {
            "text": "Buck 拓扑"
          },
          {
            "text": "ADC 与 DAC"
          },
          {
            "text": "传输线"
          }
        ]
      },
      {
        "text": "方法地图",
        "children": [
          {
            "text": "原理图到 PCB"
          },
          {
            "text": "故障分诊地图"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Die galvanische Kette, mathematisch bearbeitet（电路的数学研究）
# @authors: Georg Ohm（格奥尔格·欧姆）
# @year: 1827
# @venue: 柏林首版（德文）
# @tag: 原著
# @desc: 「电流正比于电压、反比于电阻」第一次被写成公式——第 68 章第 20 课那颗 150 Ω 限流电阻的全部依据都在这里。
# @page: https://en.wikipedia.org/wiki/Ohm%27s_law
```

```paper
# @title: Ueber den Durchgang eines electrischen Stromes durch eine Ebene（论电流通过平面的传导）
# @authors: Gustav Kirchhoff（古斯塔夫·基尔霍夫）
# @year: 1845
# @venue: Poggendorff's Annalen der Physik
# @tag: 原著
# @desc: KCL 与 KVL 的出生证明：把「节点」和「回路」变成可列的方程，电路从此不再靠直觉，而是一门线性代数。
# @page: https://en.wikipedia.org/wiki/Kirchhoff%27s_circuit_laws
```

```paper
# @title: A Dynamical Theory of the Electromagnetic Field（电磁场的动力学理论）
# @authors: James Clerk Maxwell（麦克斯韦）
# @year: 1865
# @venue: Philosophical Transactions of the Royal Society
# @tag: 原著
# @desc: 把电、磁、光统一进一组方程；本章电容与电感的「惯性」只是它在集总参数电路里投下的影子。
# @page: https://en.wikipedia.org/wiki/A_Dynamical_Theory_of_the_Electromagnetic_Field
```

```paper
# @title: Stabilized Feedback Amplifiers（稳定化反馈放大器）
# @authors: Harold S. Black（哈罗德·布莱克）
# @year: 1934
# @venue: Bell System Technical Journal 13(1)
# @tag: 论文
# @desc: 负反馈的发明：用一大堆不可靠的增益，换一个精确可靠的增益——第 68 章第 130 课「虚短」的祖师爷。
# @page: https://en.wikipedia.org/wiki/Negative-feedback_amplifier
# @pdf64: aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC9ic3RqMTMtMS0xL2JzdGoxMy0xLTEucGRm
```

```paper
# @title: The Theory of p-n Junctions in Semiconductors and p-n Junction Transistors（p-n 结与面结型晶体管理论）
# @authors: William Shockley（威廉·肖克利）
# @year: 1949
# @venue: Bell System Technical Journal 28(3)
# @tag: 论文
# @desc: 把 0.7 V 这个数字从实验台算了出来：二极管与双极型晶体管的定量理论起点，第 11、12 课的理论底座。
# @page: https://en.wikipedia.org/wiki/P%E2%80%93n_junction
# @pdf64: aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC9ic3RqMjgtMy00MzUvYnN0ajI4LTMtNDM1LnBkZg==
```

```paper
# @title: A Mathematical Theory of Communication（通信的数学理论）
# @authors: Claude Shannon（克劳德·香农）
# @year: 1948
# @venue: Bell System Technical Journal
# @tag: 论文
# @desc: 采样定理的原始出处：第 68 章第 170 课 ADC 那把「把时间切段」的刀，是从这里递过来的。
# @page: https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem
# @pdf64: aHR0cHM6Ly9wZW9wbGUubWF0aC5oYXJ2YXJkLmVkdS9+Y3RtL2hvbWUvdGV4dC9vdGhlcnMvc2hhbm5vbi9lbnRyb3B5L2VudHJvcHkucGRm
```

```paper
# @title: The Art of Electronics
# @authors: Paul Horowitz、Winfield Hill
# @year: 1980
# @venue: 电子学圣经级教材
# @tag: 教材
# @desc: 与「晶体管：开关与放大」「运算放大器：虚短与负反馈」「有源滤波器设计」相关。
# @page: https://artofelectronics.net/
```
