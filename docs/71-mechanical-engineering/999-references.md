---
title: 机械工程与力学 · 参考资料
description: 第 71 章涉及的核心论文、原著与延伸阅读一览。
volume: 6
layer: L7
track:
  - geometry-space
  - analysis-change
stage: university-core
difficulty: 3
---

# 机械工程与力学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "机械工程与力学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "机械工程与力学",
    "children": [
      {
        "text": "静力学",
        "children": [
          {
            "text": "力与力矩"
          },
          {
            "text": "静力平衡"
          },
          {
            "text": "自由体图"
          },
          {
            "text": "约束反力"
          },
          {
            "text": "桁架"
          },
          {
            "text": "杆件内力"
          }
        ]
      },
      {
        "text": "材料与应力",
        "children": [
          {
            "text": "应力与应变"
          },
          {
            "text": "本构关系"
          },
          {
            "text": "弹性模量"
          },
          {
            "text": "疲劳"
          },
          {
            "text": "S-N 曲线"
          }
        ]
      },
      {
        "text": "流体与传热",
        "children": [
          {
            "text": "连续性方程"
          },
          {
            "text": "伯努利方程"
          },
          {
            "text": "雷诺数"
          },
          {
            "text": "传热三方式"
          },
          {
            "text": "热阻网络"
          }
        ]
      },
      {
        "text": "梁与构件",
        "children": [
          {
            "text": "剪力图"
          },
          {
            "text": "弯矩图"
          },
          {
            "text": "梁挠度"
          },
          {
            "text": "截面惯性矩"
          },
          {
            "text": "压杆屈曲"
          },
          {
            "text": "欧拉临界力"
          }
        ]
      },
      {
        "text": "传动与机构",
        "children": [
          {
            "text": "扭转与轴设计"
          },
          {
            "text": "公差尺寸链"
          },
          {
            "text": "机构自由度"
          },
          {
            "text": "四连杆"
          },
          {
            "text": "凸轮从动件"
          },
          {
            "text": "齿轮传动比"
          },
          {
            "text": "带链传动"
          }
        ]
      },
      {
        "text": "振动与数值",
        "children": [
          {
            "text": "机械振动"
          },
          {
            "text": "隔振"
          },
          {
            "text": "有限元思想"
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
# @title: Discorsi e dimostrazioni matematiche（关于两门新科学的对话）
# @authors: Galileo Galilei（伽利略）
# @year: 1638
# @venue: Leiden · Elsevirii
# @tag: 原著
# @desc: 悬臂梁该多粗才不断？伽利略在禁闭中写下的这本书第一次把「强度」变成数学题——材料力学的第一章从这开始。
# @page: https://en.wikipedia.org/wiki/Two_New_Sciences
```

```paper
# @title: Lectures de Potentia Restitutiva（回复力讲义）
# @authors: Robert Hooke（罗伯特·胡克）
# @year: 1678
# @venue: 伦敦 · John Martyn
# @tag: 原著
# @desc: 「伸长与力成正比」Ut tensio, sic vis——弹性模量那节课里每根弹簧都遵守的定律的出生证明，以字谜形式藏在书末。
# @page: https://en.wikipedia.org/wiki/Hooke%27s_law
```

```paper
# @title: Methodus inveniendi lineas curvas（寻求具有某种极大极小性质曲线的方法）
# @authors: Leonhard Euler（欧拉）
# @year: 1744
# @venue: 洛桑 · Marc-Michel Bousquet
# @tag: 原著
# @desc: 弹性曲线与压杆临界载荷：细长杆为什么会在远低于强度的压力下突然弯掉——屈曲一课的欧拉公式出处。
# @page: https://en.wikipedia.org/wiki/Euler%27s_critical_load
```

```paper
# @title: 柯西应力张量
# @authors: Augustin-Louis Cauchy（柯西）
# @year: 1822
# @venue: 科学院报告
# @tag: 论文
# @desc: 把「材料内部某点某方向的受力」压缩成一个 3×3 张量——应力应变一课的核心语言，二阶张量的第一个工程应用。
# @page: https://en.wikipedia.org/wiki/Cauchy_stress_tensor
```

```paper
# @title: Wöhler 疲劳试验与 S-N 曲线
# @authors: August Wöhler（奥古斯特·沃勒）
# @year: 1870
# @venue: 铁路工程汇总报告
# @tag: 论文
# @desc: 火车轮轴为什么会在远低于强度极限的载荷下断掉？沃勒用千万次循环试验给出答案，疲劳设计从此有了 S-N 曲线。
# @page: https://en.wikipedia.org/wiki/Fatigue_(material)
```

```paper
# @title: Grashof 条件与四连杆分析
# @authors: Franz Grashof（弗朗茨·格拉晓夫）
# @year: 1883
# @venue: Theoretische Maschinenlehre
# @tag: 原著
# @desc: 连杆长度满足什么关系曲柄才能整周转？四连杆一课判断「曲柄摇杆还是双摇杆」就靠这一条不等式。
# @page: https://en.wikipedia.org/wiki/Four-bar_linkage
```

```paper
# @title: The Finite Element Method in Plane Stress Analysis
# @authors: Ray W. Clough（克劳夫）
# @year: 1960
# @venue: ASCE 结构分会会议
# @tag: 论文
# @desc: 「有限元」这个名字第一次被写下：把连续体切成小块拼刚度方程——有限元思想一课把整根梁切成小段就是它的思想雏形。
# @page: https://en.wikipedia.org/wiki/Finite_element_method
```

```paper
# @title: Strength of Materials
# @authors: Stephen Timoshenko
# @year: 1955
# @venue: 材料力学奠基教材
# @tag: 教材
# @desc: 与「应力与应变」「梁的剪力图与弯矩图」「梁的挠度与刚度」相关。
# @page: https://archive.org/details/strengthofmateri0000timo_x6e5
```
