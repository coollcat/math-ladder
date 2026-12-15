---
title: Cayley-Hamilton 定理
lesson_id: linalg-advanced/cayley-hamilton
prereqs:
  - linalg-advanced/eigenvalues
introduces_math: []
introduces_builtin: []
introduces_import: []
volume: 2
layer: L7
track:
  - geometry-space
  - scientific-computing
stage: university-core
difficulty: 4
introduces_concepts:
  - cayley-hamilton
  - minimal-polynomial
applications:
  - matrix-inverse
  - matrix-exponential
exits:
  - functional-calculus
---

# Cayley-Hamilton 定理

## 1. 从一个场景开始

你知道 $A^2 - 3A + 2I = 0$ 这样的矩阵方程吗？如果 $A$ 是 $2 \times 2$ 矩阵，它的特征多项式恰好是 $\lambda^2 - 3\lambda + 2$——把 $\lambda$ 换成 $A$，方程竟然成立！这不是巧合，而是 Cayley-Hamilton 定理：**每个方阵都满足自己的特征方程**。

## 2. 直觉解释

特征多项式 $p(\lambda) = \det(A - \lambda I)$ 告诉我们 $A$ 的特征值 $\lambda_1, \ldots, \lambda_n$。Cayley-Hamilton 说：如果你把这些特征值"代回"矩阵方程，得到的不是零而是——等一下，$p(A)$ 不是把数代进去，而是把整个矩阵 $A$ 代进去！

更直觉的理解：$A$ 的作用可以被 $I, A, A^2, \ldots, A^{n-1}$ 线性表示。$A^n$ 不是"新方向"——它是 $I, A, \ldots, A^{n-1}$ 的组合。这就像 $\mathbb{R}^n$ 中超过 $n$ 个向量必线性相关一样。

## 3. 正式定义

**Cayley-Hamilton 定理**：设 $A$ 是 $n \times n$ 矩阵，其特征多项式为

$$p(\lambda) = \det(A - \lambda I) = (-1)^n \lambda^n + c_{n-1}\lambda^{n-1} + \cdots + c_1 \lambda + c_0$$

则

$$p(A) = (-1)^n A^n + c_{n-1}A^{n-1} + \cdots + c_1 A + c_0 I = \mathbf{0}$$

**推论 1**（矩阵逆的多项式表示）：若 $A$ 可逆，则

$$A^{-1} = -\frac{1}{c_0}\left[(-1)^n A^{n-1} + c_{n-1}A^{n-2} + \cdots + c_1 I\right]$$

**推论 2**：$A^n$ 可以用 $I, A, \ldots, A^{n-1}$ 线性表示。

## 4. 分步例题

**例 1**：验证 $A = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$ 满足 Cayley-Hamilton 定理。

1. 特征多项式：$p(\lambda) = \det\begin{pmatrix} 2-\lambda & 1 \\ 0 & 3-\lambda \end{pmatrix} = (2-\lambda)(3-\lambda) = \lambda^2 - 5\lambda + 6$。

2. 代入矩阵：$p(A) = A^2 - 5A + 6I$。

3. 计算 $A^2 = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 4 & 5 \\ 0 & 9 \end{pmatrix}$。

4. $p(A) = \begin{pmatrix} 4 & 5 \\ 0 & 9 \end{pmatrix} - 5\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix} + 6\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 4-10+6 & 5-5+0 \\ 0-0+0 & 9-15+6 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$。✓

**例 2**：用 Cayley-Hamilton 求 $A^{-1}$（$A$ 同上）。

1. $A^2 - 5A + 6I = 0 \Rightarrow 6I = 5A - A^2 = A(5I - A)$。
2. 两边左乘 $A^{-1}$：$6A^{-1} = 5I - A$。
3. $A^{-1} = \frac{1}{6}(5I - A) = \frac{1}{6}\begin{pmatrix} 3 & -1 \\ 0 & 2 \end{pmatrix}$。

验证：$AA^{-1} = \frac{1}{6}\begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 3 & -1 \\ 0 & 2 \end{pmatrix} = \frac{1}{6}\begin{pmatrix} 6 & 0 \\ 0 & 6 \end{pmatrix} = I$。✓

## 5. 动手实验

### 实验 1：先换到特征基，多项式就在每条轴上分别归零

拖 a、b、c、d 改矩阵，再按「切换标准基 / 特征基」换一套坐标系看同一个动作。默认的 $A=\begin{pmatrix}2&1\\0&3\end{pmatrix}$ 在特征基里的网格只沿两条轴伸缩，倍率正是 2 和 3——而 $p(\lambda)=\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)$，两个倍率各自把它代成 0。**再把 c 从 0 拖到 $-1$**：迹还是 5，行列式变成 7，判别式 $25-28=-3<0$，画面立刻改口说「实特征方向不足」，网格开始带旋转。对角化这条捷径断了，Cayley-Hamilton 却照样成立（$p(\lambda)=\lambda^2-5\lambda+7$，实跑 $p(A)$ 仍是零矩阵）——定理从来不需要特征向量存在。

```viz
{
  "type": "diagonalize-grid",
  "title": "同一矩阵，两套坐标：p(A) 在哪套里看得见",
  "matrix": [2, 1, 0, 3]
}
```

所以定理的"神"不在 $A$ 上，而在**它作用的那组方向**上：每个特征方向被 $A$ 缩放 $\lambda_i$ 倍，于是被 $p(A)$ 缩放 $p(\lambda_i)=0$ 倍。当 $A$ 的特征方向足够多（可对角化）时，所有方向都被压成 0，$p(A)$ 只能是零矩阵；没有特征基的矩阵（如 Jordan 块）不能这样论证，要靠第 8 节的伴随矩阵证明。

### 实验 2：数值验证 Cayley-Hamilton

```python title="对随机矩阵验证 p(A) = 0"
import numpy as np

def cayley_hamilton_check(A):
    """验证 Cayley-Hamilton 定理：p(A) 应为零矩阵"""
    n = A.shape[0]
    coeffs = np.poly(A)         # np.poly：返回特征多项式系数（最高次在前）
    # 构造 p(A) = c[0]A^n + c[1]A^{n-1} + ... + c[n]I
    result = np.zeros_like(A, dtype=float)
    power = np.eye(n)           # 从 A^0 = I 开始
    for c in reversed(coeffs):  # 系数最高次在前，倒着遍历：先拿常数项配 I
        result += c * power
        power = power @ A       # 累乘：A^0 → A^1 → ... → A^n
    return result

np.random.seed(42)
for size in [2, 3, 4]:
    A = np.random.randn(size, size)
    pA = cayley_hamilton_check(A)
    print(f"{size}×{size} 矩阵: ||p(A)|| = {np.linalg.norm(pA):.2e}")
```

三类矩阵的误差分别是 $5.6\times10^{-17}$、$3.4\times10^{-15}$、$2.4\times10^{-14}$，都在机器精度范围，说明定理成立。

### 实验 3：用 Cayley-Hamilton 求逆

```python title="对比 Cayley-Hamilton 求逆与 numpy 求逆"
import numpy as np

A = np.array([[2, 1, 0], [0, 3, 1], [0, 0, 4]], dtype=float)
n = A.shape[0]

# 方法 1：numpy 直接求逆
A_inv_np = np.linalg.inv(A)

# 方法 2：Cayley-Hamilton
# p(λ) = (2-λ)(3-λ)(4-λ) = -λ^3 + 9λ^2 - 26λ + 24
# A^3 - 9A^2 + 26A - 24I = 0
# A^{-1} = (1/24)(A^2 - 9A + 26I)
A2 = A @ A
A_inv_ch = (A2 - 9*A + 26*np.eye(n)) / 24

print("numpy 求逆:")
print(A_inv_np)
print("Cayley-Hamilton 求逆:")
print(A_inv_ch)
print(f"差异: {np.max(np.abs(A_inv_np - A_inv_ch)):.2e}")
```

### 实验 4：$A^n$ 的快速计算

```python title="用 Cayley-Hamilton 避免矩阵连乘"
import numpy as np

A = np.array([[1, 1], [0, 2]], dtype=float)
# p(λ) = (1-λ)(2-λ) = λ^2 - 3λ + 2
# A^2 = 3A - 2I
# A^3 = 3A^2 - 2A = 3(3A - 2I) - 2A = 7A - 6I
# 一般地：A^n = α_n A + β_n I

def A_power_via_ch(A, n):
    """用递推关系计算 A^n（2×2 矩阵）"""
    if n == 0:
        return np.eye(2)
    if n == 1:
        return A
    tr = np.trace(A)           # np.trace：对角线之和 = 特征值之和
    det = np.linalg.det(A)      # 行列式 = 特征值之积
    # 2×2 的特征多项式是 λ² - tr·λ + det，所以 A^k = tr·A^{k-1} - det·A^{k-2}
    prev2 = np.eye(2)           # A^0
    prev1 = A                   # A^1
    for k in range(2, n + 1):
        curr = tr * prev1 - det * prev2
        prev2 = prev1
        prev1 = curr
    return curr

# 验证
n = 10
fast = A_power_via_ch(A, n)
direct = np.linalg.matrix_power(A, n)  # np.linalg.matrix_power：矩阵幂
print(f"A^{n} 误差: {np.max(np.abs(fast - direct)):.2e}")
```

## 6. 练习

```quiz
Cayley-Hamilton 定理说每个方阵满足什么？
- 自己的逆矩阵方程
- 自己的特征方程 [*]
- 自己的转置方程
? Cayley-Hamilton 定理：若 p(λ)=det(A-λI) 是特征多项式，则 p(A)=0。把 λ 换成 A，方程仍然成立。
```

```quiz
A = [[2,1],[0,3]] 的特征多项式是 λ²-5λ+6。用 Cayley-Hamilton 求 A⁻¹，结果是什么？
- (5I - A)/6 [*]
- (A - 5I)/6
- (A² - 5A)/6
? 由 A²-5A+6I=0 得 6I=5A-A²=A(5I-A)，所以 A⁻¹=(5I-A)/6。验证：A·(5I-A)/6 = I。
```

**练习 1**：对 $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$，用 Cayley-Hamilton 定理求 $A^{-1}$。

```exercise
# @title: Cayley-Hamilton 求逆
# @check: A^-1 = [[-2.0, 1.0], [1.5, -0.5]]
# @check: 验证 A @ A^-1 = [[1.0, 0.0], [0.0, 1.0]]
# @hint: 特征多项式 p(λ)=λ²-5λ-2 给出 A²=5A+2I，两边左乘 A⁻¹ 就能把 A⁻¹ 解出来——先推公式，再判断系数是 A 减 5I 还是 5I 减 A。
import numpy as np

A = np.array([[1, 2], [3, 4]], dtype=float)

# 由 A² - 5A - 2I = 0 推 A^{-1}：是 (5I - A)/2 还是 (A - 5I)/2？
A_inv = (5 * np.eye(2) - A) / 2   # ← 是 5I 减 A，还是 A 减 5I？

print(f"A^-1 = {A_inv.tolist()}")
print(f"验证 A @ A^-1 = {(A @ A_inv).round(10).tolist()}")   # round(10) 抹掉浮点尾巴
```

**练习 2**：$A = \begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix}$，用 Cayley-Hamilton 计算 $A^5$。

<details>
<summary>点开查看解答</summary>

$p(\lambda) = \lambda^2 + 3\lambda + 2$，所以 $A^2 = -3A - 2I$。

递推：$A^3 = -3A^2 - 2A = -3(-3A - 2I) - 2A = 7A + 6I$。

$A^4 = 7A^2 + 6A = 7(-3A - 2I) + 6A = -15A - 14I$。

$A^5 = -15A^2 - 14A = -15(-3A - 2I) - 14A = 31A + 30I$。

$$A^5 = 31\begin{pmatrix} 0 & 1 \\ -2 & -3 \end{pmatrix} + 30\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 30 & 31 \\ -62 & -63 \end{pmatrix}$$
</details>

## 7. 常见误区

:::warning[常见误区]

**误区一**：你以为 $p(A) = 0$ 里的 $p$ 是「把 $\lambda$ 换成 $A$、逐元素算一遍」。矩阵有自己的乘法，代入必须按矩阵运算走。$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ 的 $p(\lambda) = \lambda^2 - 5\lambda - 2$：按矩阵算是 $A^2 - 5A - 2I = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$，逐元素算 $A_{ij}^2 - 5A_{ij} - 2$ 却得到 $\begin{pmatrix} -6 & -8 \\ -8 & -6 \end{pmatrix}$。后者恒不为零——不是定理错了，是代入方式错了。

**误区二**：你以为特征多项式就是「让 $p(A)=0$ 成立的最小那个多项式」。最小的那个叫**极小多项式**，它可能严格小于特征多项式。$A = I_2$ 的特征多项式是 $(\lambda-1)^2$，可 $A - I = 0$ 早已成立，极小多项式只是 $\lambda - 1$。定理保证特征多项式**够用**，不保证它**最省**。

**误区三**：你以为这条定理只对可对角化的矩阵成立。它并不需要任何特征向量存在。$N = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ 只有一个特征值 $0$（代数重数 $2$），特征多项式是 $\lambda^2$，代入得 $N^2 = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$——定理照样应验。Jordan 块这类最不听话的矩阵，正是它最需要的战场。

:::

## 8. 选读：Cayley-Hamilton 的证明思路

<details>
<summary>选读 · 伴随矩阵法</summary>

对可逆矩阵，利用 $\text{adj}(A - \lambda I)(A - \lambda I) = \det(A - \lambda I) \cdot I = p(\lambda) I$。

$\text{adj}(A - \lambda I)$ 的每个元素是 $\lambda$ 的多项式，写成 $B_0 + B_1 \lambda + \cdots + B_{n-1} \lambda^{n-1}$。

展开 $(B_0 + B_1\lambda + \cdots)(A - \lambda I) = p(\lambda)I$，比较 $\lambda$ 的各次幂系数，得到一系列矩阵方程。依次右乘 $A^k$ 并相加，所有项抵消，最终得到 $p(A) = 0$。

对于不可逆的情况，用连续性论证：可逆矩阵在所有矩阵中稠密，$p(A) = 0$ 对可逆矩阵成立，对极限也成立。

</details>

## 9. 下一站

Cayley-Hamilton 告诉我们 $A^n$ 可以降次，可特征方向本身常常歪歪扭扭：一般矩阵的两个特征向量斜着交叉，算投影时处处别扭。下一课请出一类天生享受**正交**特征方向的矩阵——对称矩阵，这条保障叫谱定理，它同时是 SVD 与正定判据的法律依据。

→ [对称矩阵与谱定理：正交的特征方向](./45-symmetric-spectral-theorem.md)

如果更想先学“把歪斜坐标轴掰正”的手艺，也可以跳到 [Gram-Schmidt 正交化与 QR 分解](./55-gram-schmidt-qr.md)。
