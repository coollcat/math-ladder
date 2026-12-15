---
title: 可数与不可数
lesson_id: math-language/countable-uncountable
prereqs:
  - math-language/induction-advanced
introduces_math: []
introduces_builtin: []
introduces_import: []
volume: 2
layer: L5
track:
  - discrete-computing
  - analysis-change
stage: university-core
difficulty: 4
introduces_concepts:
  - countable-set
  - aleph-null
  - cantor-diagonal
applications:
  - computability
  - measure-theory
exits:
  - set-theory
  - measure-lebesgue
---

# 可数与不可数

## 1. 从一个场景开始

自然数有无穷多个，整数也有无穷多个——它们"一样多"吗？直觉说整数应该更多（它包含了正的和负的），但数学给出的答案令人意外：它们**一样多**。那实数呢？实数也是无穷多——但这次，它确实比自然数**多得多**。无穷不止一种大小。

## 2. 直觉解释

两个集合"一样多"意味着什么？对有限集很简单：把元素一一配对，配完没有剩余就行。

对无穷集，我们沿用同样的思路：如果能把集合 $A$ 的每个元素和集合 $B$ 的每个元素**一一配对**（双射），就说它们"一样多"。

- 整数和自然数能配对：$0 \leftrightarrow 0$，$1 \leftrightarrow 1$，$-1 \leftrightarrow 2$，$2 \leftrightarrow 3$，$-2 \leftrightarrow 4$，…… 交错排列就能覆盖所有整数。
- 有理数和自然数也能配对：把所有分数排成二维表格，走对角线蛇形遍历。
- 但实数不能——康托尔用一个巧妙的"对角线论证"证明了这一点。

能和自然数一一对应的集合叫**可数集**；不能的叫**不可数集**。

```viz
{
  "type": "set-mapper",
  "title": "整数和自然数一一配对",
  "left": ["0", "1", "2", "3", "4"],
  "right": ["0", "1", "-1", "2", "-2"],
  "arrows": [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]]
}
```

左边是自然数、右边是整数：每条箭头都不撞车也不落空，这就是双射，所以 $|\mathbb{Z}| = |\mathbb{N}| = \aleph_0$。点中间圆点增删箭头，试试让某个整数落单，看分类提示怎么变。

## 3. 正式定义

**定义**：集合 $S$ 是**可数的**（countable），若存在双射 $f: \mathbb{N} \to S$（或 $S$ 有限）。若 $S$ 无穷且可数，称 $S$ 为**可数无穷集**，其基数记为 $\aleph_0$（读作"阿列夫零"）。

**关键事实**：

| 集合 | 可数？ | 基数 |
| --- | --- | --- |
| $\mathbb{N}$ | 是 | $\aleph_0$ |
| $\mathbb{Z}$ | 是 | $\aleph_0$ |
| $\mathbb{Q}$ | 是 | $\aleph_0$ |
| $\mathbb{R}$ | **否** | $\mathfrak{c} = 2^{\aleph_0}$ |
| $[0,1]$ | **否** | $\mathfrak{c}$ |

**康托尔对角线定理**：$[0,1]$ 不可数。

证明思路：假设 $[0,1]$ 可数，则可将所有元素排成序列 $x_1, x_2, x_3, \ldots$。写出十进制展开：

$$x_1 = 0.d_{11}d_{12}d_{13}\ldots$$
$$x_2 = 0.d_{21}d_{22}d_{23}\ldots$$
$$x_3 = 0.d_{31}d_{32}d_{33}\ldots$$

构造一个新数 $y = 0.e_1 e_2 e_3 \ldots$，其中 $e_n \neq d_{nn}$（比如 $e_n = 5$ 若 $d_{nn} \neq 5$，否则 $e_n = 6$）。则 $y$ 与每个 $x_n$ 至少在第 $n$ 位不同，所以 $y \notin \lbrace x_1, x_2, \ldots\rbrace$——矛盾。

## 4. 分步例题

**例 1**：证明偶数集 $2\mathbb{N} = \lbrace 0, 2, 4, 6, \ldots\rbrace$ 可数。

1. 构造映射 $f: \mathbb{N} \to 2\mathbb{N}$，$f(n) = 2n$。
2. 单射：若 $f(a) = f(b)$，则 $2a = 2b$，所以 $a = b$。✓
3. 满射：对任意偶数 $2k \in 2\mathbb{N}$，取 $n = k$ 即 $f(k) = 2k$。✓
4. 结论：$f$ 是双射，$|2\mathbb{N}| = \aleph_0$。

**例 2**：证明 $\mathbb{N} \times \mathbb{N}$ 可数。

1. 用"康托尔配对函数"：$f(m,n) = \frac{(m+n)(m+n+1)}{2} + m$。
2. 这个函数按对角线枚举所有 $(m,n)$ 对：$(0,0)$，$(0,1)$，$(1,0)$，$(0,2)$，$(1,1)$，$(2,0)$，……
3. 它是双射，所以 $|\mathbb{N} \times \mathbb{N}| = \aleph_0$。

## 5. 动手实验

### 实验 1：整数的可数排列

```python title="把整数排成一个序列，与自然数一一配对"
def int_to_nat(n):
    """把整数 n 映射到自然数：0→0, 1→1, -1→2, 2→3, -2→4, ..."""
    if n > 0:
        return 2 * n - 1        # 正整数映射到奇数位置
    else:
        return -2 * n          # 0 与负整数映射到偶数位置

# 验证前 10 个自然数对应的整数
nat_to_int = {}                 # 反向映射字典
for z in range(-5, 6):
    n = int_to_nat(z)
    nat_to_int[n] = z
    print(f"整数 {z:+d} ↔ 自然数 {n}")

print("\n按自然数顺序排列整数：")
for n in sorted(nat_to_int):
    print(f"  n={n} → {nat_to_int[n]}")
```

### 实验 2：对角线论证模拟

```python title="模拟康托尔对角线：构造一个不在列表中的数"
import random

random.seed(0)   # 固定随机种子：每次运行的数字表都相同，对角线与新数可复现

# 假装这些是 [0,1] 中所有实数的前 10 位小数（当然不可能真的全部列出）
digits = []
for i in range(10):
    row = [random.randint(0, 9) for _ in range(10)]  # 每行 10 位随机数字
    digits.append(row)

# 取对角线
diagonal = [digits[i][i] for i in range(10)]
print(f"对角线元素: {diagonal}")

# 构造新数：每位都与对角线不同
new_number = []
for d in diagonal:
    new_number.append((d + 1) % 10)   # 加 1 取模 10，确保不等于原数字
print(f"新数的数字: {new_number}")

# 验证：新数与每一行都不同
for i in range(10):
    differs = new_number[i] != digits[i][i]
    print(f"与第 {i} 行在第 {i} 位不同: {differs}")
```

### 实验 3：有理数的蛇形遍历

```python title="按对角线顺序枚举正有理数"
# sliders: max_sum=6 [3:12:1]
import math                          # math.gcd：最大公约数，用来只留最简分数
rationals = []
for s in range(2, max_sum + 1):          # 对角线 s = m + n
    for m in range(1, s):                # m 从 1 到 s-1
        n = s - m                        # n = s - m
        if math.gcd(m, n) == 1:           # 只留最简分数：1/2 与 2/4 只算一个
            rationals.append((m, n))

for i, (m, n) in enumerate(rationals):
    print(f"第 {i} 个: {m}/{n} = {m/n:.4f}")
```

每条对角线上 $m+n = s$ 是常数；只留最简分数后，每个正有理数恰好出现一次，蛇形走过所有正有理数。

### 实验 4：康托尔对角线论证示意

```text
        第1位 第2位 第3位 第4位
x₁  =     3     1     4     1
x₂  =     5     9     2     6
x₃  =     5     3     5     8
x₄  =     9     7     9     3
          ↑     ↑     ↑     ↑
对角线:    3     9     5     3
新数 y:    4     0     6     4   ← 每位 = 对角线位 + 1（模 10）
```

$y$ 与 $x_1$ 在第 1 位不同、与 $x_2$ 在第 2 位不同……与每一行都至少差一位，所以 $y$ 不在表中。表若号称列全了 $[0,1]$ 的所有数，就漏了 $y$——矛盾。对角线在这里的作用是「保证不撞上任何一行」。

## 6. 练习

```quiz
以下哪个集合是不可数的？
- 所有有限长的英文字母串
- 所有非零整系数多项式的根（代数数）
- 所有无穷的 0-1 序列 [*]
? 无穷 0-1 序列构成 {0,1}^N，可以用对角线论证证明不可数。前两个都是可数集。
```

```quiz
整数集 Z 和自然数集 N 的基数关系是什么？
- Z 的基数更大
- 两者基数相等，都是 ℵ₀ [*]
- 无法比较
? 存在双射 f:N→Z（如 0→0, 1→1, -1→2, 2→3, -2→4,...），所以 |Z|=|N|=ℵ₀，整数集可数。
```

**练习 1**：证明奇数集可数，给出具体的双射公式。

```exercise
# @title: 奇数集可数
# @check: f(0) = 1
# @check: f(1) = 3
# @check: f(2) = 5
# @check: f(3) = 7
# @check: f(4) = 9
# @hint: 第 n 个奇数是什么？
def f(n):
    return n + 1                # ← 试试改对公式

for n in range(5):  # 当前公式 n + 1 只给出 1,2,3…，不是第 n 个奇数
    print(f"f({n}) = {f(n)}")
```

**练习 2**：以下集合哪些可数、哪些不可数？给出理由。

(a) 所有有限长的英文字母串
(b) 所有无穷的 0-1 序列
(c) 所有代数数（非零整系数多项式的根）

<details>
<summary>点开查看解答</summary>

(a) **可数**。先按长度分组，每组有限，再把各组拼起来（可数个有限集的并仍可数）。

(b) **不可数**。这就是 $\lbrace 0,1\rbrace^\mathbb{N}$，可用对角线论证：假设列出了所有序列 $s_1, s_2, \ldots$，构造 $t$ 使 $t_n \neq (s_n)_n$，则 $t$ 不在列表中。

(c) **可数**。每个非零整系数多项式由有限个整数确定（$\mathbb{Z}^k$ 可数），每个非零多项式只有有限个根，可数个有限集的并仍可数。
</details>

## 7. 常见误区

:::warning[常见误区]

**误区一**：你以为“无穷集合都无穷多，比大小没意义”。无穷集之间有严格的大小之分，比法沿用有限集的老办法——能不能一一配对。$\mathbb{N}$ 与偶数集 $\lbrace 0,2,4,\ldots\rbrace$ 能靠 $n\mapsto 2n$ 完全配对，所以一样多；但 $[0,1]$ 与 $\mathbb{N}$ **配不上**，康托尔的对角线证明任何一份清单都必然漏掉一个数（构造出的那位 $e_n$ 只要保证 $e_n\neq d_{nn}$ 就行）。这是“齐不了”的证明，不是“暂时还没找到对应”。

**误区二**：你以为“$\mathbb{Q}$ 稠密、$\mathbb{N}$ 稀疏，所以 $\mathbb{Q}$ 一定更多”。稠密与基数无关：$\mathbb{Q}$ 在数轴上是稠密的，任意两个有理数之间还有有理数；但它和 $\mathbb{N}$ 一样可数。按 $p+q$ 分组、组内枚举再消去重复，就能把所有正有理数排成一列——$p/q$ 在 $[0,1]$ 内、分母不超过 $10$ 的既约分数只有 33 个，一张 $10\times10$ 的表就能数完，稠密只是“还没把表拉满”。稠密管的是**顺序**，可数管的是**能不能排队**，两件事互不干涉。

**误区三**：你以为“$A\subseteq B$ 且 $B$ 无穷”就意味着 $|A|<|B|$。真子集可以等势：偶数集是自然数的真子集，两者基数都是 $\aleph_0$；$[0,1]$ 是 $\mathbb{R}$ 的真子集，两者基数都是 $\mathfrak{c}$。这条“部分小于整体”的直觉只在**有限**集成立，一旦无穷，它就正好是要被扔掉的那条公理。反过来说，一边可数、一边不可数是一个常见的充分情形：$\mathbb{N}\subsetneq\mathbb{R}$，这是 $\aleph_0<\mathfrak{c}$ 的来路；但它不是唯一情形，康托定理对任意集合 $A$ 都给出 $|A|<|\mathcal{P}(A)|$，两边都不可数时照样能严格更大（如 $\mathbb{R}$ 与其幂集）。

:::

## 8. 快问快答

```quiz
有理数集 Q 与自然数集 N 的基数关系是？
- |Q| > |N|，因为有理数稠密
- |Q| = |N| = ℵ₀ [*]
- 两者无法比较
? 有理数可按 p+q 分组、组内枚举再消去重复排成一列，所以可数；稠密性管的是顺序，不是基数。
```

## 9. 选读：连续统假设

<details>
<summary>选读 · $\aleph_0$ 与 $\mathfrak{c}$ 之间有没有别的无穷？</summary>

康托尔证明了 $\aleph_0 < \mathfrak{c}$（自然数比实数"少"）。他猜想不存在严格介于二者之间的基数——这就是**连续统假设**（CH）：

$$\nexists\, S \subseteq \mathbb{R},\quad \aleph_0 < |S| < \mathfrak{c}$$

1940 年，哥德尔证明 CH 与 ZFC 公理系统不矛盾。1963 年，科恩证明 CH 的否定也不矛盾。因此 CH 在 ZFC 中**独立**——既不能证明也不能否定。

这意味着"无穷有多少种大小"这个问题，在标准数学公理下没有唯一答案。集合论的这个角落，至今仍是数学基础中最深刻的开放问题之一。

</details>

## 10. 下一站

我们已经学会了区分“大小不同的无穷”，也学会了用对角线造出“漏网”的对象。可这一整套语言——命题、量词、映射、反证、归纳——要到真写证明时才算落地：一条推理链凭什么让人信服？下一课不学新定理，把这些工具装成一张可执行的证明自查清单，七个问题逐条过一遍。

→ [证明写作自查清单](./70-proof-writing-checklist.md)

想先回到分析学看数列的“最终趋势”，也可以跳到 [上极限与下极限](../19-real-analysis/28-limsup-liminf.md)。
