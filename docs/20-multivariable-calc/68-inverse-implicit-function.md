---
title: 反函数定理与隐函数定理
lesson_id: multivariable-calc/inverse-implicit-function
prereqs:
  - multivariable/divergence-stokes
introduces_math: []
introduces_builtin: []
introduces_import: []
volume: 2
layer: L8
track:
  - analysis-change
stage: university-core
difficulty: 5
introduces_concepts:
  - inverse-function-theorem
  - implicit-function-theorem
  - jacobian-invertibility
applications:
  - nonlinear-systems
  - constrained-optimization
exits:
  - differential-geometry
  - optimization
---

# 反函数定理与隐函数定理

## 1. 从一个场景开始

你有一个方程组 $u = x^2 + y$，$v = x + y^2$。在某点附近，能不能把 $x, y$ 反过来表示成 $u, v$ 的函数？直觉上，如果变换"足够不退化"，局部应该可逆。反函数定理精确回答了"什么时候可逆"以及"逆函数的导数是什么"。

## 2. 直觉解释

一元函数 $f(x) = x^3$ 在 $x=0$ 处导数为 0——图像在原点"平躺"，不是局部微分同胚（$f$ 整体可逆，逆 $x^{1/3}$ 连续但在 0 处不可微）。而 $f(x) = e^x$ 处处导数非零，处处局部可逆。

推广到多元：向量函数 $\mathbf{F}: \mathbb{R}^n \to \mathbb{R}^n$ 的"导数"是 **Jacobian 矩阵** $J_\mathbf{F}$。如果 $J_\mathbf{F}$ 在某点可逆（行列式非零），则 $\mathbf{F}$ 在该点附近局部可逆——就像一元函数导数非零时局部可逆一样。

隐函数定理则回答另一个问题：方程 $F(x, y) = 0$ 在什么条件下能把 $y$ 局部表示为 $x$ 的函数？

## 3. 正式定义

**反函数定理**：设 $\mathbf{F}: \mathbb{R}^n \to \mathbb{R}^n$ 在开集 $U$ 上 $C^1$（连续可微），$\mathbf{a} \in U$。若 Jacobian 行列式 $\det J_\mathbf{F}(\mathbf{a}) \neq 0$，则存在 $\mathbf{a}$ 的邻域 $V \subseteq U$ 和 $\mathbf{F}(\mathbf{a})$ 的邻域 $W$，使得 $\mathbf{F}: V \to W$ 是双射，且逆函数 $\mathbf{F}^{-1}: W \to V$ 也是 $C^1$，其 Jacobian 为：

$$J_{\mathbf{F}^{-1}}(\mathbf{y}) = \left[J_\mathbf{F}\big(\mathbf{F}^{-1}(\mathbf{y})\big)\right]^{-1}$$

**隐函数定理**：设 $F: \mathbb{R}^{n+m} \to \mathbb{R}^m$ 在开集上 $C^1$，$\mathbf{F}(\mathbf{a}, \mathbf{b}) = \mathbf{0}$。若偏导矩阵 $\frac{\partial \mathbf{F}}{\partial \mathbf{y}}\big|_{(\mathbf{a},\mathbf{b})}$ 可逆，则存在 $\mathbf{a}$ 的邻域 $U$ 和唯一的 $C^1$ 函数 $\mathbf{g}: U \to \mathbb{R}^m$ 使得 $\mathbf{g}(\mathbf{a}) = \mathbf{b}$ 且 $\mathbf{F}(\mathbf{x}, \mathbf{g}(\mathbf{x})) = \mathbf{0}$ 对所有 $\mathbf{x} \in U$ 成立。

**关键条件**：

| 定理 | 核心条件 | 结论 |
| --- | --- | --- |
| 反函数 | $\det J_\mathbf{F}(\mathbf{a}) \neq 0$ | 局部可逆 |
| 隐函数 | $\frac{\partial \mathbf{F}}{\partial \mathbf{y}}$ 可逆 | $y$ 可局部表示为 $x$ 的函数 |

## 4. 分步例题

**例 1**（反函数定理）：$\mathbf{F}(x, y) = (e^x \cos y,\; e^x \sin y)$，在 $(0, 0)$ 处验证反函数定理。

1. 计算 Jacobian：

$$J_\mathbf{F} = \begin{pmatrix} e^x \cos y & -e^x \sin y \\ e^x \sin y & e^x \cos y \end{pmatrix}$$

2. 在 $(0,0)$ 处：$J_\mathbf{F}(0,0) = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$。

3. $\det J_\mathbf{F}(0,0) = 1 \neq 0$。✓

4. 结论：$\mathbf{F}$ 在 $(0,0)$ 附近局部可逆。（实际上 $\mathbf{F}$ 是极坐标映射 $(r, \theta) \mapsto (r\cos\theta, r\sin\theta)$ 的指数版。）

**例 2**（隐函数定理）：$F(x, y) = x^2 + y^2 - 1 = 0$（单位圆），在 $(1, 0)$ 处能否把 $y$ 表示为 $x$ 的函数？

1. $\frac{\partial F}{\partial y} = 2y$。
2. 在 $(1, 0)$ 处 $\frac{\partial F}{\partial y} = 0$。**条件不满足！**
3. 换到 $(\frac{\sqrt{2}}{2}, \frac{\sqrt{2}}{2})$：$\frac{\partial F}{\partial y} = \sqrt{2} \neq 0$。✓
4. 在该点附近，$y = g(x) = \sqrt{1 - x^2}$ 是 $C^1$ 函数。

## 5. 动手实验

### 实验 1：Jacobian 行列式与局部可逆性

```python title="检查 Jacobian 行列式何时非零"
import numpy as np

def jacobian_F(x, y):
    """F(x,y) = (x^2 + y, x + y^2) 的 Jacobian 矩阵"""
    return np.array([
        [2*x, 1],               # ∂F₁/∂x, ∂F₁/∂y
        [1, 2*y]                # ∂F₂/∂x, ∂F₂/∂y
    ])

# 在几个点检查行列式
points = [(1, 1), (0, 0), (0.5, 0.5), (-1, 2)]
for (x, y) in points:
    J = jacobian_F(x, y)
    det = np.linalg.det(J)      # np.linalg.det：计算矩阵行列式
    inv_ok = abs(det) > 1e-10   # 行列式足够远离 0 → 可逆
    print(f"({x},{y}): det(J) = {det:.2f}, 局部可逆 = {inv_ok}")
```

在 $(0,0)$ 处 $\det = -1 \neq 0$，局部可逆；你需要找到 $\det = 0$ 的点来观察"不可逆"的样子。也可以直接拖：白点是源平面上的输入，橙色方块是 Jacobian 给出的一阶近似；把点拖到 $(0.5,0.5)$，$\det J$ 归零，网格当场被压扁。

```viz
{
  "type": "jacobian-grid",
  "title": "网格变形机：拖动白点，看 det J 何时归零",
  "fx": "u^2 + v",
  "fy": "u + v^2",
  "point": [0, 0]
}
```

### 实验 2：隐函数的数值求解

```python title="用 Newton 法从 F(x,y)=0 解出 y(x)"
import matplotlib.pyplot as plt
import numpy as np

# F(x, y) = x^2 + y^2 - 1（单位圆）
def F(x, y):
    return x**2 + y**2 - 1

def dFdy(x, y):
    return 2 * y               # ∂F/∂y

# 从 (√2/2, √2/2) 出发，逐步改变 x，用 Newton 法解 y
xs = []
ys = []
x, y = 0.7071, 0.7071         # 初始点
dx = 0.01                     # x 步长

for _ in range(25):            # x 只走到 0.9571：越过 1 圆上就没有实解，Newton 会发散
    xs.append(x)
    ys.append(y)
    x_new = x + dx
    # Newton 迭代：y_{k+1} = y_k - F(x_new, y_k) / (∂F/∂y)(x_new, y_k)
    for _ in range(10):
        y = y - F(x_new, y) / dFdy(x_new, y)
    x = x_new

plt.plot(xs, ys, "b-o", markersize=3, label="隐函数 y(x)")
theta = np.linspace(0, np.pi/2, 100)
plt.plot(np.cos(theta), np.sin(theta), "r--", label="x²+y²=1")
plt.legend()
plt.axis("equal")
plt.grid(True)
plt.title("隐函数定理：从方程解出 y(x)")
```

### 实验 3：Jacobian 行列式的热力图

```python title="哪里可逆？Jacobian 行列式的颜色地图"
import numpy as np
import matplotlib.pyplot as plt

# F(x,y) = (e^x cos y, e^x sin y)
xs = np.linspace(-2, 2, 100)
ys = np.linspace(-np.pi, np.pi, 100)
X, Y = np.meshgrid(xs, ys)
det = np.exp(2 * X)           # det(J) = e^{2x} 对这个映射

plt.contourf(X, Y, det, levels=20, cmap="viridis")
plt.colorbar(label="det(J)")
plt.contour(X, Y, det, levels=[0.05], colors="red", linewidths=2)
plt.xlabel("x")
plt.ylabel("y")
plt.title("det(J) 热力图：红色线附近行列式接近 0")
```

### 实验 4：隐函数曲线族

```viz
{
  "type": "plot",
  "title": "隐函数 F(x,y) = x² + y² - r² = 0",
  "expr": "sqrt(r*r - x*x)",
  "expr2": "-sqrt(r*r - x*x)",
  "xmin": -3,
  "xmax": 3,
  "ymin": -3,
  "ymax": 3,
  "sliders": [
    {"name": "r", "min": 0.5, "max": 3, "step": 0.1, "value": 1}
  ]
}
```

圆 x²+y²=r² 是隐函数 F(x,y)=0 的典型例子。拖动滑块 r 改变半径，观察曲线族的变化（蓝实线是上半圆，橙虚线是下半圆）。在圆上除 (±r,0) 外的点，∂F/∂y≠0，隐函数定理保证 y 可局部表示为 x 的函数。

## 6. 练习

```quiz
反函数定理的核心条件是什么？
- 函数连续
- Jacobian 行列式非零 [*]
- 函数有界
? Jacobian 行列式非零意味着线性近似可逆，从而原函数在该点附近局部可逆。行列式为零时变换退化，信息丢失。
```

```quiz
F(x,y)=x²+y²-1=0，在点 (1,0) 处能否用隐函数定理把 y 表示为 x 的函数？
- 能，因为 F 在该点可微
- 不能，因为 ∂F/∂y = 2y = 0 在该点 [*]
- 能，因为圆是光滑曲线
? 隐函数定理要求 ∂F/∂y ≠ 0。在 (1,0) 处 ∂F/∂y = 2×0 = 0，条件不满足。需要换到 y≠0 的点（如 (√2/2, √2/2)）。
```

**练习 1**：对 $\mathbf{F}(x,y) = (x^2 - y^2,\; 2xy)$（复数平方映射 $z \mapsto z^2$ 的实虚部），计算 Jacobian 并求 $\det J_\mathbf{F} = 0$ 的点集。

```exercise
# @title: 复数平方映射的 Jacobian
# @check: (1,0): det = 4.0
# @check: (0,1): det = 4.0
# @check: (1,1): det = 8.0
# @check: (0,0): det = 0.0
# @hint: J = [[2x, -2y], [2y, 2x]]，行列式是 ad − bc —— 注意 -2y 与 2y 相乘那一项的符号。
import numpy as np  # numpy 用 np 作别名是社区惯例，省得每次写全名

def jacobian(x, y):  # 2×2 Jacobian：第一行对 x 求偏导，第二行对 y 求偏导
    return np.array([[2*x, 2*y], [2*y, 2*x]])   # ← 问题在这：四个偏导的符号都对吗？

# 算四个点的行列式：原点那行应当恰好为 0
for (x, y) in [(1, 0), (0, 1), (1, 1), (0, 0)]:
    J = jacobian(x, y)
    det = np.linalg.det(J)  # np.linalg.det 直接算行列式，不用手写 ad − bc
    print(f"({x},{y}): det = {det:.1f}")  # :.1f 保留一位小数
```

**练习 2**：$F(x, y, z) = x^2 + y^2 + z^2 - 1 = 0$。在点 $(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}})$ 处，能否把 $z$ 表示为 $(x, y)$ 的函数？

<details>
<summary>点开查看解答</summary>

$\frac{\partial F}{\partial z} = 2z$。在给定点处 $z = \frac{1}{\sqrt{3}} \neq 0$，条件满足。

隐函数定理保证：存在 $(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}})$ 的邻域，$z = g(x,y) = \sqrt{1 - x^2 - y^2}$ 是 $C^1$ 函数。

隐函数的偏导：$\frac{\partial z}{\partial x} = -\frac{\partial F/\partial x}{\partial F/\partial z} = -\frac{2x}{2z} = -\frac{x}{z}$。
</details>

## 7. 常见误区

:::warning[常见误区]

**误区一**：你以为 $\det J_\mathbf{F}(\mathbf{a})\neq 0$ 保证的是"$\mathbf{F}$ 可逆"。定理给的只是**局部**双射：在 $\mathbf{a}$ 附近存在一对邻域 $V,W$，使 $\mathbf{F}:V\to W$ 一对一且满；换到别处完全不保证。同一个 $\det$ 图像就是现成的反例——$\mathbf{F}(x,y)=(e^x\cos y,\,e^x\sin y)$ 的 $\det J=e^{2x}$ 处处为正（$x=-1$ 时 $0.1353$，$x=0$ 时 $1.0$，$x=1$ 时 $7.3891$），局部可逆点满全平面；但它是极坐标的指数版，$y$ 差 $2\pi$ 的整数倍会落到同一点，所以 $\mathbf{F}$ 整体根本不单射。

**误区二**：你以为条件不满足就等于"不能表示"。定理只说"条件满足 ⇒ 能表示"，从来没有反向承诺。单位圆 $x^2+y^2=1$ 在 $(1,0)$ 处 $\frac{\partial F}{\partial y}=2y=0$，定理失效；这确实说明 $y$ 不能作为 $x$ 的局部图坐标（同一个 $x<1$ 对应上下两个 $y$，$x>1$ 连实解都没有；上半支 $y=\sqrt{1-x^2}$ 在 $x\to1^-$ 处导数 $\to-\infty$，是竖直切线）。但换一个变量就没事：改解 $x=g(y)=\sqrt{1-y^2}$，那里 $\frac{\partial F}{\partial x}=2\neq0$，$g$ 在 $y=0$ 附近是 $C^\infty$ 的。真正的教训是：条件失效时你要换一个变量来解，而不是宣布无解。

**误区三**：你以为逆映射的 Jacobian 就是把 $J_\mathbf{F}$ 的元素逐个取倒数。矩阵求逆与逐元素倒数完全不是一回事：取 $J=\begin{pmatrix}2&1\\1&2\end{pmatrix}$，$\det J=3$，真正的 $J^{-1}=\begin{pmatrix}0.6667&-0.3333\\-0.3333&0.6667\end{pmatrix}$，而逐元素倒数给出 $\begin{pmatrix}0.5&1.0\\1.0&0.5\end{pmatrix}$——后者连 $J\cdot J^{-1}=I$ 都对不上。$J_{\mathbf{F}^{-1}}(\mathbf{y})=\left[J_\mathbf{F}(\mathbf{F}^{-1}(\mathbf{y}))\right]^{-1}$ 里的 $-1$ 是矩阵的逆，不是数字的倒数。

:::

## 8. 快问快答

```quiz
反函数定理最核心的前提条件是什么？
- 该点处 Jacobian 行列式非零 [*]
- 函数在该点有定义
- Jacobian 的每个元素都非零
? 关键是 det J ≠ 0（矩阵整体可逆），单个元素非零并不够；隐函数定理的对应条件是 ∂F/∂y 可逆。
```

## 9. 选读：为什么 Jacobian 可逆是关键条件

<details>
<summary>选读 · 从线性近似到反函数定理</summary>

在 $\mathbf{a}$ 附近，$\mathbf{F}(\mathbf{x}) \approx \mathbf{F}(\mathbf{a}) + J_\mathbf{F}(\mathbf{a})(\mathbf{x} - \mathbf{a})$。

如果 $J_\mathbf{F}(\mathbf{a})$ 可逆，这个线性近似本身就是可逆的——逆映射近似为 $J_\mathbf{F}(\mathbf{a})^{-1}$。反函数定理的本质是说：**线性近似可逆 ⇒ 原函数局部可逆**。

证明的核心技巧是压缩映射原理：构造 $\mathbf{g}(\mathbf{y}) = \mathbf{x} - J_\mathbf{F}(\mathbf{a})^{-1}[\mathbf{F}(\mathbf{x}) - \mathbf{y}]$，证明它是压缩映射，从而有唯一不动点——这个不动点就是 $\mathbf{F}^{-1}(\mathbf{y})$。

Jacobian 不可逆时，线性近似退化（把空间压扁了），反函数定理失效，不能据此保证存在 $C^1$ 的局部逆。但这不等于一定无法局部反转：$f(x)=x^3$ 在 $0$ 处 $f'(0)=0$，它仍局部一一，只是逆 $x^{1/3}$ 在 $0$ 处不可微。可逆的 Jacobian 是"局部微分同胚"的充分条件，而不是必要条件。

</details>

## 10. 下一站

本章到此收官：偏导、梯度、Hessian、Jacobian，加上"局部可逆"的两条定理，多元微积分的微分一支配齐了。可整章反复出现的 Jacobian 只是被当成一台"查表机器"——它本身作为矩阵有什么结构可拆？下一章把这批对象搬到结构语言里：从解方程组与秩出发，一路走到特征值、SVD 与低秩近似。

→ [第 21 章 · 线性代数进阶](../21-linear-algebra-advanced/index.md)

想先看那台机器最实用的一次拆解，也可以跳到 [LU 分解](../21-linear-algebra-advanced/25-lu-decomposition.md)。
