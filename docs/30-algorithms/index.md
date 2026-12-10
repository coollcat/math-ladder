---
title: 第 30 章 · 算法与数据结构数学
short: 算法
description: 用不变式、递推和增长率理解排序、搜索、哈希与复杂度。
volume: 3
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 3
---

# 算法与数据结构数学

算法不只是代码步骤。本章关注三件事：循环为什么保持不变式、规模变大时代价如何增长、数据结构如何在不同操作之间做权衡。

## 学习路线

```lab
{
  "type": "mindmap",
  "title": "算法与数据结构数学 · 全章导图",
  "root": {
    "text": "算法与数据结构数学",
    "children": [
      {
        "text": "渐近记号与增长率",
        "children": [
          {
            "text": "大 O（上界）",
            "children": []
          },
          {
            "text": "大 Θ（紧贴）",
            "children": []
          },
          {
            "text": "大 Ω（下界）",
            "children": []
          }
        ]
      },
      {
        "text": "循环不变式与正确性",
        "children": [
          {
            "text": "初始化",
            "children": []
          },
          {
            "text": "保持",
            "children": []
          },
          {
            "text": "终止",
            "children": []
          }
        ]
      },
      {
        "text": "分治与主定理直觉",
        "children": [
          {
            "text": "叶子重",
            "children": []
          },
          {
            "text": "两边同阶",
            "children": []
          },
          {
            "text": "根重（多项式级更重）",
            "children": []
          }
        ]
      },
      {
        "text": "动态规划：从递推到记忆化",
        "children": [
          {
            "text": "定义状态",
            "children": []
          },
          {
            "text": "写转移方程",
            "children": []
          },
          {
            "text": "定计算顺序",
            "children": []
          }
        ]
      },
      {
        "text": "贪心算法：只做当下最好的选择",
        "children": [
          {
            "text": "最优子结构",
            "children": []
          },
          {
            "text": "必要",
            "children": []
          },
          {
            "text": "某个",
            "children": []
          }
        ]
      },
      {
        "text": "排序下界与决策树",
        "children": [
          {
            "text": "最坏情况",
            "children": []
          },
          {
            "text": "某输入",
            "children": []
          },
          {
            "text": "比较排序的决策树",
            "children": []
          }
        ]
      },
      {
        "text": "哈希、冲突与期望分析",
        "children": [
          {
            "text": "哈希函数",
            "children": []
          },
          {
            "text": "成功查找",
            "children": []
          },
          {
            "text": "网页里的哈希钟",
            "children": []
          }
        ]
      },
      {
        "text": "栈、队列、堆与图遍历",
        "children": [
          {
            "text": "二叉堆",
            "children": []
          },
          {
            "text": "上浮",
            "children": []
          },
          {
            "text": "下沉",
            "children": []
          }
        ]
      },
      {
        "text": "二叉搜索树：有序数据的家",
        "children": [
          {
            "text": "两条直接推论",
            "children": []
          },
          {
            "text": "中序有序定理",
            "children": []
          },
          {
            "text": "二叉搜索树性质",
            "children": []
          }
        ]
      },
      {
        "text": "字符串算法：KMP 与 Trie 为什么能省时间",
        "children": [
          {
            "text": "模式",
            "children": []
          },
          {
            "text": "文本",
            "children": []
          },
          {
            "text": "KMP 的两条规则",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 560,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [渐近记号与增长率](./10-asymptotic-growth.md)：大 O 三兄弟与主项吞噬定律；
2. [循环不变式与正确性](./20-loop-invariants.md)：给循环立字据的三步曲；
3. [分治与主定理直觉](./30-divide-and-conquer.md)：递归树上的层数×每层总账；
4. [动态规划：从递推到记忆化](./35-dynamic-programming.md)：把指数账单的重复劳动记成一张表；
5. [贪心算法：只做当下最好的选择](./37-greedy.md)：局部最优何时撑得起全局最优；
6. [排序下界与决策树](./40-sorting-lower-bound.md)：证明天花板不可突破；
7. [哈希、冲突与期望分析](./50-hashing-collisions.md)：$O(1)$ 承诺的真实账单；
8. [栈、队列、堆与图遍历](./60-stack-queue-traversal.md)：三种容器指挥三种队形；
9. [二叉搜索树：有序数据的家](./65-binary-search-tree.md)：左小右大的家规，中序一走全有序；
10. [字符串算法：KMP 与 Trie 为什么能省时间](./70-string-algorithms.md)：前缀函数记住模式的自相似，失配只挪状态不挪文本。

## 前置回望

逻辑保证正确性，组合估计状态数，图论描述结构；本章把三者合并为算法思维的数学核心。

## 交互形态

已落地：渐近记号、分治与排序下界三课配 plot 曲线与 curverace 曲线赛跑，循环不变式课配 domino 步进演示，哈希课配 clockmod 时钟实验，图遍历课配 datachart 统计图表，动态规划课配 plot 指数与线性账单对比曲线，贪心课配 datachart 找零对照柱状图，二叉搜索树课配 plot 树高对比曲线，字符串算法课配 dfa-runner 跑 KMP 自动机；判题练习覆盖全部十门。

后续增强（登记待实现）：拖拽式排序逐帧控制、冲突分布模拟面板、更完整的不变式步骤验证器与 BST 树形插入动画。

## 实战挑战 · 外卖骑手的送餐路线

**题型出处**：情境改编自考研数据结构的经典高频题型「最短路·手工模拟」（图的应用章的常客，历年真题反复考查）；本题路网数据为情境原创，未对应任何具体年份卷别题号。

外卖骑手小周从商圈配送站 $S$ 出发，要把晚餐送进四个小区。午高峰实时路况如下（单位：分钟，单向边）：

| 道路 | 耗时 |
| --- | --- |
| $S \to A$ | 4 |
| $S \to B$ | 1 |
| $B \to A$ | 1 |
| $B \to C$ | 4 |
| $A \to C$ | 3 |
| $A \to D$ | 8 |
| $C \to D$ | 2 |

按 Dijkstra 的节奏走一遍（29 章最短路径课的手工表格法）：

**(a)** 起点 $S$ 先落定；接着 $B$（当前距离 1）落定。用 $B$ 松弛邻居后，$A$ 的临时距离变成多少？

**(b)** 全部落定后，$C$ 的最短距离是多少？

**(c)** $D$ 的最短距离是多少？（提示：它最后是被哪个中间点救短的？）

第一问已示范写法——每问一行输出：

```exercise
# @title: 实战挑战：骑手的最短路线账本
# @check: 2
# @check: 5
# @check: 7
# @hint: 松弛就是"绕行是否比现有记录更短"。B 落定后 A 的候选是 直达 4 与 绕行 1+1；C 的两个候选殊途同归都是 5；D 要比较 绕 A 的 2+8 与 经 C 的 5+2。
s_a = 4    # S -> A 直达
s_b = 1    # S -> B 直达
b_a = 1    # B -> A
a_c = 3    # A -> C
b_c = 4    # B -> C
a_d = 8    # A -> D
c_d = 2    # C -> D

dist_a_after_b = s_a           # (a) ← 别忘了拿"绕行 B"来比一比
dist_c_final = b_c             # (b) ← 两个候选：经 A 的 2+3 与 经 B 的 1+4
dist_d_final = a_d             # (c) ← 经 C 的那条路还没被记上账！

print(dist_a_after_b)
print(dist_c_final)
print(dist_d_final)
```

<details>
<summary>点开查看逐步解答</summary>

初始化：$\text{dist} = [S{:}0,\ A{:}4,\ B{:}1,\ C{:}\infty,\ D{:}\infty]$。

1. 取最小未落定点 $B(1)$，松弛出边：$A \gets \min(4,\ 1{+}1) = 2$；$C \gets 1{+}4 = 5$；
2. 取 $A(2)$：$C \gets \min(5,\ 2{+}3)=5$（不变）；$D \gets 2{+}8=10$；
3. 取 $C(5)$：$D \gets \min(10,\ 5{+}2)=\mathbf{7}$——负权不存在时，Dijkstra 的贪心次序保证此刻的 7 就是终局；
4. 答案：(a) 2；(b) 5；(c) 7。完整路线 $S\to B\to A\to C\to D$ 合计 $1{+}1{+}3{+}2=7$ 分钟。

用代码复核三个答案（每问把所有候选路径列出来取 min，各打一行）：

```python
s_a, s_b = 4, 1                 # 从 S 出发的直达边
b_a, b_c = 1, 4                 # 从 B 出发
a_c, a_d = 3, 8                 # 从 A 出发
c_d = 2                        # 从 C 出发

dist_a = min(s_a, s_b + b_a)              # (a) 直达 4 vs 绕 B 1+1
dist_c = min(s_b + b_c, dist_a + a_c)      # (b) 经 B 1+4 vs 经 A 2+3
dist_d = min(dist_a + a_d, dist_c + c_d)   # (c) 经 A 2+8 vs 经 C 5+2
print(dist_a)   # (a) 2
print(dist_c)   # (b) 5
print(dist_d)   # (c) 7
```

注意 $B\to C$ 的直连边（1+4=5）与 $S\to B\to A\to C$ 打平——最短路径不必唯一，但最短**值**唯一。
</details>

相关课程：[最短路径与 Dijkstra](../29-graph-theory/60-shortest-path.md)（算法本体）、[分治与主定理直觉](./30-divide-and-conquer.md)（复杂度来源）、[栈、队列、堆与图遍历](./60-stack-queue-traversal.md)（优先队列如何加速）。

:::note[生产状态]

10 门规划课已全部落成正式课并通过课程闭环校验。章名承诺的「数据结构」版图补齐：栈/队列/堆三容器之外，65 课添上有序树 BST（AVL/红黑点名引入）；37 课为贪心范式补上出生证明。专属拖拽组件（排序逐帧控制、冲突分布面板、不变式步骤验证器、BST 树形插入动画）登记待实现。

:::

## 实战挑战 · 找最大值的比较方向

"打擂台找最大"是最朴素的算法：见一个更大的就换擂主。下面这题比较方向反了，把最小值当成了擂主，修到输出 `9`：

```exercise
# @title: 实战挑战：找最大值的比较方向
# @check: 9
# @hint: 擂主应该换成"更大"的值，比较符号用 >。
arr = [3, 1, 7, 2, 9, 4]
m = arr[0]               # 先让第一个元素当擂主
for x in arr:
    if x < m:            # ← 问题在这：方向反了，该找更大的
        m = x
print(m)
```

<details>
<summary>点开查看逐步解答</summary>

找最大值要"见大换擂主"：

```py
if x > m:        # 遇到更大的值就更新擂主
    m = x
print(m)         # 9
```

改完：遍历 $[3,1,7,2,9,4]$，擂主依次更新为 $3 \to 7 \to 9$，输出 `9`。初始代码用 `<`，擂主一路换成最小值 $1$。这个"打擂台"模式是线性扫描的鼻祖，本章排序、选最大、统计都从它变体而来——比较的方向，就是算法的灵魂。

</details>
