---
title: 偏序关系与良序
lesson_id: math-language/partial-order-well-order
prereqs:
  - math-language/sets-relations-functions
introduces_math: []
introduces_builtin:
  - min
introduces_import: []
volume: 2
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 3
introduces_concepts:
  - partial-order
  - total-order
  - well-order
  - hasse-diagram
applications:
  - scheduling
  - set-inclusion
exits:
  - abstract-algebra
  - order-theory
---

# 偏序关系与良序

## 1. 从一个场景开始

大学选课表里，"数据结构"要求先修"程序设计基础"，"算法"要求先修"数据结构"。这些依赖关系不是全序的——"线性代数"和"程序设计基础"之间没有先后要求。但只要有依赖关系，就不能乱排。偏序关系描述的正是这种"部分有先后、部分不可比"的结构。

## 2. 直觉解释

想象一群人站在一起，有些人之间可以比较高矮，有些人不能（比如一人站着一人蹲着，没法直接比）。

- **全序**：任意两个人都能比高矮——所有元素排成一条线。
- **偏序**：有些能比，有些不能——元素排成一棵树或一个有向无环图。
- **良序**：任意非空子集都有"最矮的人"——不管你怎么挑一堆人，总能找到最小的。

自然数 $\lbrace 0, 1, 2, 3, \ldots\rbrace$ 按 $\leq$ 既是全序又是良序；幂集 $\mathcal{P}(S)$ 按 $\subseteq$ 是偏序但不是全序（$\lbrace 1\rbrace$ 和 $\lbrace 2\rbrace$ 不可比）。

## 3. 正式定义

集合 $P$ 上的二元关系 $\preceq$ 若满足以下三条，称为**偏序**：

| 性质 | 符号 | 含义 |
| --- | --- | --- |
| 自反性 | $\forall a,\; a \preceq a$ | 自己不大于自己 |
| 反对称性 | $a \preceq b \land b \preceq a \Rightarrow a = b$ | 互相不大于则相等 |
| 传递性 | $a \preceq b \land b \preceq c \Rightarrow a \preceq c$ | 可链式传递 |

记作 $(P, \preceq)$，称为**偏序集**。

- **全序**（线序）：偏序 + 任意两个元素可比，即 $\forall a,b \in P,\; a \preceq b \lor b \preceq a$。
- **良序**：全序 + 任意非空子集都有最小元。

**哈斯图**：偏序集的简化有向图——省略自反环和传递边，只画"直接覆盖"关系。

## 4. 分步例题

**例 1**：画出 $\lbrace 1, 2, 3, 4, 6, 12\rbrace$ 按整除关系 $|$ 的哈斯图。

1. 列出覆盖关系（$a \prec b$ 且中间没有 $c$ 使 $a \prec c \prec b$）：
   - $1 \mid 2$，$1 \mid 3$
   - $2 \mid 4$，$2 \mid 6$，$3 \mid 6$
   - $4 \mid 12$，$6 \mid 12$
2. 画图：底层 1，第二层 2 和 3，第三层 4 和 6，顶层 12。
3. 边：$1 \to 2$，$1 \to 3$，$2 \to 4$，$2 \to 6$，$3 \to 6$，$4 \to 12$，$6 \to 12$。

这不是全序，因为 4 和 6 不可比（$4 \nmid 6$ 且 $6 \nmid 4$）。

**例 2**：$(\mathbb{N}, \leq)$ 是良序吗？

是。对任意非空 $A \subseteq \mathbb{N}$，取 $n_0 = \min A$（自然数的非空子集一定有最小元——这就是良序原理，等价于数学归纳法）。

但 $(\mathbb{Z}, \leq)$ 不是良序，因为 $\mathbb{Z}$ 本身没有最小元。

## 5. 动手实验

### 实验 0（lab）：哈斯图只画「直接覆盖」的那几条边

下面这张卡把偏序集画成哈斯图。点两个元素，读数栏立刻告诉你它们**可比不可比**；按「全部可比对」，虚线补出被哈斯图省掉的传递边。

```lab
{ "type": "poset-hasse", "preset": "div6", "title": "整除 {2,3,4,6}：极大元有两个，最大元一个也没有" }
```

默认状态正是本课最该记住的样子：$\lbrace 2,3,4,6\rbrace$ 按整除排，$4$ 与 $6$ 同层且互不整除，读数栏写着「不可比（同层）」——**极大元有两个（4 和 6），最大元一个也没有**：极大只要求「上面没人」，最大要求「压得住所有元素」。切到「幂集 ⊆」再按「全部可比对」，虚线一下多出 7 条（12 条覆盖边补成 19 条可比对）：哈斯图不是「画得省」，是**只保留推不出来的那些**（$2\to4\to12$ 已经说完了，$2\to12$ 就不配进图）。

### 实验 1：哈斯图可视化

```python title="幂集 {a,b,c} 的包含关系哈斯图"
import matplotlib.pyplot as plt

# 用 3 位二进制编码 {a,b,c} 的子集：bit 0=a, bit 1=b, bit 2=c
labels = ["∅", "a", "b", "c", "ab", "ac", "bc", "abc"]
# 每个子集的层级 = 元素个数（popcount）
levels = [0, 1, 1, 1, 2, 2, 2, 3]

fig, ax = plt.subplots(figsize=(6, 4))
for i, label in enumerate(labels):
    ax.plot(i, levels[i], "o", markersize=14, color="steelblue")
    ax.annotate(label, (i, levels[i]), textcoords="offset points",
                xytext=(0, 12), ha="center", fontsize=9)

# 覆盖边（手动列举）
edges = [(0,1),(0,2),(0,3),(1,4),(1,5),(2,4),(2,6),(3,5),(3,6),(4,7),(5,7),(6,7)]
for u, v in edges:
    ax.plot([u, v], [levels[u], levels[v]], "k-", linewidth=0.8)

ax.set_yticks([0, 1, 2, 3])
ax.set_ylabel("元素个数（层级）")
ax.set_title("P({a,b,c}) 的哈斯图")
ax.set_xticks([])
plt.tight_layout()
```

注意：ab 和 ac 不可比——偏序不是全序。

### 实验 2：检验良序性质

```python title="随机取自然数子集，验证一定有最小元"
import random

random.seed(0)   # 固定随机种子：每次运行都抽到同一组子集，输出可复现

for trial in range(5):
    subset = set(random.sample(range(1, 100), k=random.randint(3, 8)))
    # set()：集合；random.sample：无重复随机抽取
    minimum = min(subset)       # min()：内置函数，返回最小值
    print(f"子集 {sorted(subset)} → 最小元 = {minimum}")
```

每次运行，任意子集都能找到最小元——这就是 $\mathbb{N}$ 的良序性。

### 实验 3：偏序 vs 全序的矩阵

```python title="可比性矩阵：偏序与全序的区别"
import numpy as np
import matplotlib.pyplot as plt

# 整除偏序 vs 自然数全序
n = 8
div_mat = np.zeros((n, n))     # 整除矩阵
leq_mat = np.zeros((n, n))     # 全序矩阵
for i in range(1, n + 1):
    for j in range(1, n + 1):
        if j % i == 0:
            div_mat[i-1][j-1] = 1
        if i <= j:
            leq_mat[i-1][j-1] = 1

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 4))
ax1.imshow(div_mat, cmap="Blues", origin="upper")
ax1.set_title("整除偏序")
ax1.set_xticks(range(n)); ax1.set_xticklabels(range(1, n+1))
ax1.set_yticks(range(n)); ax1.set_yticklabels(range(1, n+1))

ax2.imshow(leq_mat, cmap="Blues", origin="upper")
ax2.set_title("自然数全序 ≤")
ax2.set_xticks(range(n)); ax2.set_xticklabels(range(1, n+1))
ax2.set_yticks(range(n)); ax2.set_yticklabels(range(1, n+1))

plt.tight_layout()
```

全序矩阵是**上三角全 1**（含对角线；每对元素都能比）；偏序矩阵有一些空洞（不可比的元素对）。

### 实验 4：亲手把哈斯图的层级算出来

哈斯图不是"画得像棵树"就行，它要满足一条硬规则：**只连"直接覆盖"的边**（$a\prec b$ 且中间没有第三个元素）。这条规则能纯靠程序算出来：

```python title="整除偏序：算出覆盖关系与层级"
N = 12                                        # 只看 1..12 这一段
elems = list(range(1, N + 1))                 # 偏序的载体

def divides(a, b):                            # 整除关系：a | b
    return b % a == 0

def covers(a, b):                             # 覆盖：a | b 且其间没有 c 使 a | c | b
    if a == b or not divides(a, b):
        return False
    for c in elems:
        if c != a and c != b and divides(a, c) and divides(c, b):
            return False
    return True

edges = [(a, b) for a in elems for b in elems if covers(a, b)]
print("覆盖关系（哈斯图的全部边）：")
print("  " + "  ".join(f"{a}->{b}" for a, b in edges))

level = {}                                    # 层级 = 质因数个数（含重数）
for n0 in elems:
    k, m = 0, n0
    d = 2
    while d * d <= m:
        while m % d == 0:
            m //= d
            k += 1              # += 是"就地加并赋值"：k = k + 1 的简写（本站首见）
        d += 1
    if m > 1:
        k += 1
    level[n0] = k

print("\n按层级分层：")
for L in range(0, max(level.values()) + 1):
    print(f"  第 {L} 层：" + " ".join(str(n0) for n0 in elems if level[n0] == L))

print("\n4 与 6 可比吗？", divides(4, 6) or divides(6, 4))
print("4 与 12 可比吗？", divides(4, 12) or divides(12, 4))
```

边只连到"直接覆盖"的一对——比如 $2\to 4$、$2\to 6$ 都有边，但 $2\to 12$ **没有**：因为中间夹着 4 和 6，那条边会被它们"顶掉"。层级那一列是质因数个数：$1$ 在第 0 层，质数在第 1 层，$4=2^2$ 与 $6=2\times 3$ 都在第 2 层，$12=2^2\times 3$ 在第 3 层。**4 和 6 同层且互不整除——这就是"不可比"**，也正是偏序与全序的分界线：全序里任意两个元素都得分出上下，偏序允许它们并排待着。

## 6. 练习

```quiz
偏序关系必须满足哪些性质？
- 自反性、对称性、传递性
- 自反性、反对称性、传递性 [*]
- 反自反性、反对称性、传递性
? 偏序需要自反性（a≤a）、反对称性（a≤b且b≤a⇒a=b）和传递性。对称性是等价关系的要求，不是偏序的。
```

```quiz
自然数集 N 按 ≤ 是良序，但整数集 Z 按 ≤ 不是良序。为什么？
- Z 不满足传递性
- Z 本身没有最小元 [*]
- Z 不满足反对称性
? 良序要求任意非空子集都有最小元。Z 本身是非空子集但没有最小元（可以无限取负），所以不是良序。
```

**练习 1**：判断以下关系哪些是偏序、全序、良序：

(a) $(\mathbb{Q}^+, \leq)$
(b) $(\mathbb{Q}^+, |)$（整除）
(c) $(\lbrace 1, 2, 4, 8, 16\rbrace, |)$

<details>
<summary>点开查看解答</summary>

(a) 全序（任意两个正有理数可比），但**不是**良序：子集 $\lbrace 1, 1/2, 1/3, \ldots\rbrace$ 没有最小元。

(b) 偏序，但不是全序（$2 \nmid 3$ 且 $3 \nmid 2$）。

(c) 全序（$1 \mid 2 \mid 4 \mid 8 \mid 16$），也是良序（有限全序集自动良序）。
</details>

**练习 2**：画出 $\lbrace 2, 3, 4, 6, 8, 12\rbrace$ 按整除关系的哈斯图，并找出所有极大元和极小元。下面的代码把其中一条判据的方向写反了，于是极大元算成了 `{2, 3}`——和极小元撞了。改对之后再核对：极大元应是 `{8, 12}`。

```exercise
# @title: 整除哈斯图
# @check: 极小元 = {2, 3}
# @check: 极大元 = {8, 12}
# @hint: 极小元是没有更小的元素能整除它的；极大元是它不能整除任何更大的元素
S = [2, 3, 4, 6, 8, 12]
minimal = []  # 两个标志位都先假设成立，找到反例再推翻
maximal = []
for a in S:
    is_minimal = True          # 假设 a 是极小元
    is_maximal = True          # 假设 a 是极大元
    for b in S:  # 逐个比较所有 (a, b) 对，把整张偏序关系扫一遍
        if a != b and a % b == 0:   # ← 问题在这：方向反了，应是 b % a == 0（b 能被 a 整除）
            is_maximal = False  # 一旦找到比它“大”的见证元素，就推翻极大元的假设
        if a != b and a % b == 0:   # a 能被 b 整除 → a 不是极小元
            is_minimal = False
    if is_minimal:
        minimal.append(a)
    if is_maximal:
        maximal.append(a)

print(f"极小元 = {set(minimal)}")  # set 去重后再打印成 {2, 3} 这样的集合形式
print(f"极大元 = {set(maximal)}")
```

## 7. 常见误区

:::warning[常见误区]

**误区一**：你以为偏序只是“全序还没排完”，把缺的边补齐就行。补不上。取 $\lbrace 2,3,4,6\rbrace$ 上的整除偏序：$2$ 与 $3$ 不可比，$4$ 与 $6$ 也不可比（$4\nmid 6$、$6\nmid 4$）；而反对称性禁止“$a\mid b$ 且 $b\mid a$ 又不相等”这种双向边。于是无论怎么加边，要让它变成全序就只能硬塞一条方向相反、并不成立的整除关系。偏序是一类独立的结构，不是全序的残次品。

**误区二**：你以为哈斯图上“能走到的点”之间都画边。哈斯图只画**覆盖**关系，跳级的一律省略：在 $1$ 到 $12$ 的整除偏序里 $2\mid 12$，但 $2$ 与 $12$ 之间没有边，因为中间夹着 $4$ 和 $6$，两条边 $2\to 4\to 12$ 与 $2\to 6\to 12$ 已经把那层意思说完了。画上 $2\to 12$ 不算错知识，但会让图失去“层”的信息——覆盖边才是唯一能还原层级的骨架。

**误区三**：你以为“极大元”就是“最大元”，“良序”就是“有最小元”。$\lbrace 2,3,4,6\rbrace$ 按整除有**两个**极大元 $\lbrace 4,6\rbrace$、两个极小元 $\lbrace 2,3\rbrace$，却**没有**最大元（$4$ 与 $6$ 不可比，谁也压不住对方）——极大元只要求“上面没有别人”，最大元要求“比所有人都大”。良序的要求同样更硬：不是“整个集合有最小元”，而是**每个非空子集**都有最小元。$(\mathbb{Z},\leq)$ 不是良序不是因为缺最小元这句就完了，而是 $\mathbb{Z}$ 这个非空子集本身没有最小元；$(\mathbb{Q}^+,\leq)$ 更隐蔽：$\lbrace 1,\tfrac12,\tfrac13,\ldots\rbrace$ 也没有最小元。

:::

## 8. 快问快答

```quiz
在 {2,3,4,6} 的整除偏序里（a ≤ b 当且仅当 a 整除 b），下面哪个说法成立？
- 4 与 6 可比
- 4 与 6 都是极大元，但彼此不可比 [*]
- 存在最大元
? 4 不整除 6、6 不整除 4，两者不可比；它们上面都没有更大的元素，所以都是极大元，集合却没有最大元。
```

## 9. 选读：良序原理与强归纳法

<details>
<summary>选读 · 良序原理为何等价于归纳法</summary>

**良序原理**：$\mathbb{N}$ 的每个非空子集都有最小元。

**强归纳法**：若 $P(0)$ 成立，且 $\forall k\,[(\forall j < k,\; P(j)) \Rightarrow P(k)]$，则 $\forall n,\; P(n)$。

二者等价。从良序推出强归纳法：假设 $P$ 不恒真，令 $S = \lbrace n \in \mathbb{N} \mid \neg P(n)\rbrace$，$S$ 非空，取 $n_0 = \min S$。则 $P(0), P(1), \ldots, P(n_0-1)$ 全真，由归纳步得 $P(n_0)$ 真——矛盾。

从强归纳推出良序：设 $A \subseteq \mathbb{N}$ 非空但无最小元。令 $P(n) = "n \notin A"$。$P(0)$ 真（否则 0 是 $A$ 的最小元）。若 $\forall j < k,\; P(j)$，则 $k \notin A$（否则 $k$ 是 $A$ 的最小元）。由强归纳，$P(n)$ 对所有 $n$ 成立，即 $A = \emptyset$——矛盾。

所以"自然数可以做归纳"和"自然数总有最小元"是同一件事的两面。

</details>

## 10. 下一站

偏序让我们区分了“可比”和“不可比”，也把“最小元”从一个数变成了一个结构概念。可光有结构还不够，数学要的是能检查的推理——一条链凭什么把前提送到结论？下一课搭直接证明的骨架：从定义出发，每一步都指明用了哪条前提。

→ [直接证明](./40-direct-proof.md)

想先看“无穷也有大小之分”，也可以跳到 [可数与不可数](./65-countable-uncountable.md)。
