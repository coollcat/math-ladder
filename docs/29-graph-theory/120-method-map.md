---
title: 图论方法地图
lesson_id: graph-theory/method-map
prereqs:
  - graph-theory/random-walk-preview
volume: 3
layer: L4
track:
  - discrete-computing
  - geometry-space
stage: university-core
difficulty: 3
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - modeling-checklist
  - algorithm-selection
  - graph-thinking
applications:
  - project-review
  - system-design
exits:
  - life-reason
  - engineering
---
# 图论方法地图

## 1. 开场钩子

学完一章容易留下十几把工具，却不知什么时候拔哪一把。这一课把图论压缩成三问：对象是谁？约束在哪？目标是什么？

## 2. 直觉解释

先把真实场景翻译成顶点和边：人、地点、任务可为点；相识、道路、依赖可为边。再看方向、权重和目标函数，最后匹配算法族。

## 3. 正式定义

建模流程：明确顶点集合；明确边及方向；决定权重或标签；选择目标函数；匹配算法族；用小例验证输出含义。

## 4. 分步例题

外卖配送用 Dijkstra 找最快路线；课程排期用拓扑排序处理先修；社团招新用二分图匹配分配岗位。同一批对象，目标不同，工具就不同。

## 5. 动手实验

### 实验 1（lab）：三个开关，把工具表压缩成一条决策链

```lab
{
  "type": "gt-method-map",
  "title": "先问有向还是无向、带权还是无权，再问要回答什么——工具自己会浮上来",
  "height": 540
}
```

左边两个开关（**「有向图」**、**「带权图」**）加上一排目标按钮，每次改动都会重新给九种工具打分排序：**目标吻合**加满分，**结构吻合**再加一档，结构明确不符则倒扣。右侧同时列出「这条路上不该用的工具」以及它为什么不合适——不推荐的项也摆出来，才看得出边界在哪。

试着走一遍那三个场景：无向 + 带权 + 「最短路径」把 Dijkstra 顶到第一；切到有向 + 无权 + 「先后顺序」，Kahn 冒头而 Dijkstra 掉下去；再切到「互相可达」，只有 SCC 那一项拿满。最后看一眼「覆盖全网最省」——它推的是 MST，并会明确告诉你：**MST 不回答「任意两点最短」**，那是另一件事。

### 实验 2（python）：根据特征推荐图论方法

```python title="根据特征推荐图论方法"
def recommend(directed,weighted,target):   # def 定义可复用函数
    if target=="order":
        return "topological-sort"
    if target in ("match", "assign"):   # 分配问题就是二分图匹配
        return "bipartite-matching"
    if weighted:
        return "dijkstra-or-mst"
    return "bfs-connectivity"
print(recommend(False,True,"connect"))
print(recommend(True,False,"order"))
print(recommend(False,True,"assign"))
```

:::warning[常见误区]

**误区一**：不要先选算法再硬凑模型。

**误区二**：依赖和网页链接有方向。

**误区三**：小图可直接枚举验证，不必追求复杂算法。

:::

## 6. 练习与定理快问

```exercise
# @title: 完成方法推荐器
# @check: bfs-connectivity
# @check: dijkstra-or-mst
# @check: topological-sort
# @hint: order 优先返回拓扑排序；带权连通再看成本结构。
def recommend(directed,weighted,target):
    if target=="order":
        return "wrong"
    if weighted:
        return "wrong"
    return "bfs-connectivity"
print(recommend(False,False,"connect"))
print(recommend(False,True,"connect"))
print(recommend(True,False,"order"))
```

```quiz
建模时应当最先确定什么？
- 使用哪种编程语言
- 顶点、边、方向与目标 [*]
- 算法名
? 工具由结构和目标决定；语言只是实现细节。
```

<details>
<summary>选读 · 为什么这个结论可靠</summary>

这张地图不是定理证明，而是决策表：结构判断看树、二分和平面；度量目标看度、路径和匹配；动态过程看遍历和游走。
</details>

## 7. 方法边界

图论还有流、割、谱方法、超图等未展开主题；后续算法章会把遍历与复杂度讲得更严格。

```lab
{
  "type": "mindmap",
  "title": "图论方法地图 · 结构导图",
  "root": {
    "text": "图论方法地图",
    "children": [
      {
        "text": "动手实验",
        "children": [
          {
            "text": "三个开关，把工具表压缩成一条决策链",
            "children": []
          },
          {
            "text": "根据特征推荐图论方法",
            "children": []
          }
        ]
      },
      {
        "text": "方法边界",
        "children": []
      },
      {
        "text": "有向图",
        "children": []
      },
      {
        "text": "带权图",
        "children": []
      },
      {
        "text": "目标吻合",
        "children": []
      },
      {
        "text": "结构吻合",
        "children": []
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 520,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

## 8. 下一站

工具地图已经铺好，但图论还有两块最硬的拼图没翻：最多能送多少水（网络流）、边或点数越过多少就躲不掉某种结构（极图与 Ramsey）。先看第一块。

→ [网络流与最大流最小割定理](./125-max-flow.md)
