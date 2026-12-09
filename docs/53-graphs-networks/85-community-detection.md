---
title: 社区检测
lesson_id: graphs-networks/community-detection
prereqs:
  - graphs-networks/centrality-families
volume: 5
layer: L11
track:
  - information-learning
  - discrete-computing
stage: research-elective
difficulty: 4
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - community-detection
applications:
  - customer-segmentation
  - protein-complex-discovery
exits:
  - data-ai
---

# 社区检测

## 1. 开场钩子

一张校园 friendship 网里，班级、社团和室友群会叠在一起。社区检测想找的不是一个人，而是“内部连接密集、之间连接稀疏”的节点组。

它常是无监督学习：图结构先给出假设，人再解释含义。

## 2. 直觉解释

好的分区像两个紧密的 friend group，中间只有一座桥；坏分区会把同一群好友硬切成两半。

所以可以用三个量评估：

1. 内部边数：组内保留了多少关系；
2. 切割边数：跨组损失多少关系；
3. 平衡度：是否把三个点算成社区、其余全算噪声。

## 3. 正式定义

给定节点划分 $\mathcal C$，切割集是

$$\text{cut}(\mathcal C)=\lbrace(u,v)\in E:c(u)\ne c(v)\rbrace.$$

Ratio cut 把切边数量除以各组大小、再对各组求和：

$$\text{RatioCut}=\sum_{k}\frac{\text{cut}(C_k,V\setminus C_k)}{|C_k|}.$$

谱聚类可看作近似最小化这类目标。归一化不同，小社区的待遇也不同。

## 4. 分步例题

六个点分两组：三角形 `{0,1,2}` 与三角形 `{3,4,5}`，中间只有桥 `(2,3)`。

1. 第一组内部有 3 条边；
2. 第二组内部有 3 条边；
3. 跨组边只有 1 条；
4. 若按符号分成两组，总内部边为 6，切割为 1；
5. 这比随机分组明显更像两个社区。

## 5. 动手实验

### 实验 1（lab）：亲手改标签，看三个量怎么互相拉扯

下面这张卡把「划分」交到你手上：**点任意一个节点，它在 A/B 两组之间来回跳**，右边的内部边、切割、平衡比、RatioCut 立刻重算：

```lab
{
  "type": "g53-cut-balance",
  "title": "划分评估器：切割、平衡、RatioCut 一起看",
  "nodes": ["0", "1", "2", "3", "4", "5"],
  "edges": [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5], [2, 3]]
}
```

初始划分是按编号奇偶分的（`{0,2,4}` 对 `{1,3,5}`），切掉一大把边。点 `用谱切法`：节点按 Fiedler 符号分成 `{0,1,2}` 和 `{3,4,5}`，切边只剩 1 条，两组都是 3 个点，平衡比 1.0——**这就是课程例题那个划分，而且它确实是这批切法里最好的一档**。

再点两个退化按钮。`全部塞进一组`：cut 直接变 0，看起来「完美」，但平衡比是 0、什么都没分出来。`人人自成一组`：只剩一个点在 A、其余全在 B，cut 很小，可是 $|C|=1$ 那一项让 RatioCut 被撑大——**两个极端都会把只看 cut 的目标函数骗过去**。正文最后那句「只优化切割会把所有点分进 singleton」就是这两个按钮的实验版。

### 实验 2（python）：改标签算三个量

下面代码允许你改每个节点的社区标签。每次改动后立即输出内部、外部和平衡量。

```python title="评估一个社区划分"
edges = [
    (0, 1), (1, 2), (0, 2),
    (3, 4), (4, 5), (3, 5),
    (2, 3),
]
labels = ["A", "A", "A", "B", "B", "B"] # 可改实验变量

internal = 0
external = 0
for u, v in edges:
    if labels[u] == labels[v]:
        internal += 1   # 同社区边
    else:
        external += 1   # 跨社区切割边

sizes = {"A": labels.count("A"), "B": labels.count("B")} # count 统计出现次数
size_pair = sorted(sizes.values())       # 从小到大排列两组规模
balance = size_pair[0] / size_pair[-1]   # 最小组除以最大组，避免引入新内置函数
print(internal)
print(external)
print(round(balance, 3))
```

只优化切割会把所有点分进 singleton；必须同时看平衡和解释成本。

## 6. 常见误区

:::warning[常见误区]

**误区一**：你以为社区天然唯一。重叠社区、层级社区和多关系网可能都有合理答案。

**误区二**：你忽略观测缺失。蛋白质网中未测到的相互作用会让“稀疏”变成采样盲区。

**误区三**：你只报告算法标签。没有稳定性检查和领域解释的社区很难复用。

:::

## 7. 练习

```exercise
# @title: 练习：统计社区内边与切边
# @check: 6
# @check: 1
# @hint: 标签相同计 internal，否则计 external。
edges = [
    (0, 1), (1, 2), (0, 2),
    (3, 4), (4, 5), (3, 5),
    (2, 3),
]
labels = ["A", "A", "A", "B", "B", "B"]

internal = len(edges)
external = len(edges)
print(internal)
print(external)
```

<details>
<summary>点开查看逐步解答</summary>

前六条边的两端标签相同，第七条 `(2,3)` 从 A 到 B。

所以 `internal=6`，`external=1`。

</details>

```quiz
两个社区之间只有一条切边，就能断言社区划分很好吗？
- 不一定，还要看社区大小平衡和结果稳定性 [*]
- 一定很好，因为外连边越少越纯
- 一定不好，因为社区之间必须有大量边
? 极小群组、观测缺失和参数扰动都可能制造低切边假象。
```

## 8. 方法边界

社区检测结果取决于边定义、权重、归一化和分辨率。同一张知识图谱按引用、共现和作者关系建图，可能得到完全不同的社区。应保存参数并做扰动检验。

## 9. 选读：切边数一样，好坏可能差一倍

<details>
<summary>选读 · 为什么"切得少"不等于"分得好"</summary>

正文说"好分区内部密集、之间稀疏"。但**只数切边会掉进一个陷阱**：把所有节点塞进一个大组，切边数为 0。

这就是需要归一化的理由。两种主流代价：

$$\text{RatioCut}(S)=\text{cut}(S)\Big(\frac{1}{|S|}+\frac{1}{|\bar S|}\Big),\qquad \text{Ncut}(S)=\text{cut}(S)\Big(\frac{1}{\text{vol}(S)}+\frac{1}{\text{vol}(\bar S)}\Big).$$

前者用**人头**做分母，后者用**度数和**。两者都能把"全塞一起"判成坏解（此时其中一项分母为 0，代价趋于无穷）。

**实跑对账**（六节点：两个三角形 $\lbrace0,1,2\rbrace$、$\lbrace3,4,5\rbrace$，桥上一条边 $2{-}3$，$m=7$）：

| 切法 | cut | vol | RatioCut | Ncut |
| --- | --- | --- | --- | --- |
| 两个三角形 | 1 | 7 | $0.667$ | $0.286$ |
| $\lbrace0,1\rbrace$ vs 其余 | 2 | 4 | $1.500$ | $0.700$ |
| $\lbrace0\rbrace$ vs 其余 | 2 | 2 | $2.400$ | $1.167$ |

正确切法在两种度量下都最好，但**相对优势不同**：Ncut 认为它比"切掉一个点"好 $4.1$ 倍，RatioCut 只认为好 $3.6$ 倍。这决定了算法在边界情形下更愿意保住小社区还是牺牲它。

**为什么 Ncut 更常用**：真实网络的度分布极不均匀，用人数做分母会让"把一堆低度节点单独切出去"看起来很划算；用度数和则天然惩罚这种解。

**边界**：两种代价都需要预先给定组数（或阈值）。组数不定时，"最小化 Ncut"会退化成不断细分，得配合别的判据（如模块度或稳定性）才能停。

</details>

## 10. 下一站

要比较不同分辨率下的分区，需要一把更公平的尺子——模块度。

→ [模块度](./90-modularity.md)
