---
title: 图论 · 参考资料
description: 第 29 章涉及的核心论文、原著与延伸阅读一览。
volume: 3
layer: L4
track:
  - discrete-computing
  - geometry-space
stage: university-core
difficulty: 3
---

# 图论 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "图论 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "图论",
    "children": [
      {
        "text": "图的基本语言",
        "children": [
          {
            "text": "图的定义与建模"
          },
          {
            "text": "度与握手定理"
          },
          {
            "text": "路径与连通性"
          }
        ]
      },
      {
        "text": "树与路径遍历",
        "children": [
          {
            "text": "树与森林"
          },
          {
            "text": "最小生成树"
          },
          {
            "text": "最短路径"
          },
          {
            "text": "Dijkstra 算法"
          },
          {
            "text": "拓扑排序与 DAG"
          }
        ]
      },
      {
        "text": "匹配连通与着色",
        "children": [
          {
            "text": "二分图与匹配"
          },
          {
            "text": "欧拉图与哈密顿图"
          },
          {
            "text": "强连通分量"
          },
          {
            "text": "平面图初步"
          },
          {
            "text": "图着色与色数"
          }
        ]
      },
      {
        "text": "代数与随机游走",
        "children": [
          {
            "text": "邻接矩阵与图代数"
          },
          {
            "text": "随机游走预告"
          }
        ]
      },
      {
        "text": "方法与进阶",
        "children": [
          {
            "text": "图论方法地图"
          },
          {
            "text": "网络流与最小割"
          },
          {
            "text": "极图与 Ramsey"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Seven Bridges of Königsberg（柯尼斯堡七桥问题）
# @authors: Leonhard Euler（欧拉）
# @year: 1736
# @venue: 图论的第一篇论文
# @tag: 论文
# @desc: 把桥抽象成边、陆地抽象成点：图论与拓扑学共同的生日。
# @page: https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg
```

```paper
# @title: Kruskal's algorithm（克鲁斯卡尔算法）
# @authors: Joseph Kruskal（克鲁斯卡尔）
# @year: 1956
# @venue: 最小生成树经典算法
# @tag: 论文
# @desc: 按边权从小到大「贪心接树枝」：最小生成树的直觉解法。
# @page: https://en.wikipedia.org/wiki/Kruskal%27s_algorithm
```

```paper
# @title: Erdős–Rényi model（随机图模型）
# @authors: Paul Erdős, Alfréd Rényi
# @year: 1959
# @venue: 随机图论奠基文献
# @tag: 论文
# @desc: 随机连边的图何时突然「连通」：网络科学的先声。
# @page: https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93R%C3%A9nyi_model
# @pdf64: aHR0cHM6Ly93d3cucmVueWkuaHUvfnBfZXJkb3MvMTk1OS0xMS5wZGY=
```

```paper
# @title: Graph Theory
# @authors: Frank Harary
# @year: 1969
# @venue: Addison-Wesley 1969
# @tag: 教材
# @desc: 从图的定义到树、连通、着色、匹配与平面图，全章主干可对照。
# @page: https://archive.org/details/graphtheory0000hara
```
