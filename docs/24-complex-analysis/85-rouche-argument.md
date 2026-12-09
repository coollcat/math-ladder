---
title: Rouché 定理与辐角原理
lesson_id: complex-analysis/rouche-argument
prereqs:
  - complex-analysis/residue-theorem
introduces_math: []
introduces_builtin: []
introduces_import: []
volume: 2
layer: L9
track:
  - analysis-change
stage: university-core
difficulty: 4
introduces_concepts:
  - rouche-theorem
  - argument-principle
  - winding-number
applications:
  - zero-counting
  - stability-analysis
exits:
  - complex-dynamics
  - control-theory
---

# Rouché 定理与辐角原理

## 1. 从一个场景开始

多项式 $z^5 + 3z + 1$ 在单位圆内有几个零点？直接求解五次方程不行（一般没有根式解）。但 Rouché 定理让我们只需比较 $|z^5|$ 和 $|3z + 1|$ 在边界上的大小，就能数出零点个数——不需要知道零点在哪里。

## 2. 直觉解释

想象你沿着一个闭合曲线走一圈，同时观察 $f(z)$ 的值在复平面上画出的轨迹。如果 $f$ 在曲线内部有 $N$ 个零点（计重数），$f(z)$ 的轨迹就会绕原点转 $N$ 圈——这就是**辐角原理**。

Rouché 定理是它的推论：如果 $|f(z) - g(z)| < |f(z)|$ 在边界上成立，那么 $f$ 和 $g$ 的轨迹绕原点的圈数相同——零点个数相同。直觉：$g$ 是 $f$ 的"小扰动"，不够大到改变绕原点的圈数。

## 3. 正式定义

**辐角原理**：设 $f$ 在简单闭曲线 $\gamma$ 上及内部解析，在 $\gamma$ 上无零点。则

$$\frac{1}{2\pi i}\oint_\gamma \frac{f'(z)}{f(z)}\,dz = N$$

其中 $N$ 是 $f$ 在 $\gamma$ 内部的零点个数（计重数）。

等价地，$N$ 等于 $f \circ \gamma$ 绕原点的**卷绕数**（winding number）。

**Rouché 定理**：设 $f, g$ 在 $\gamma$ 上及内部解析。若在 $\gamma$ 上

$$|f(z) - g(z)| < |f(z)|$$

则 $f$ 和 $g$ 在 $\gamma$ 内部有相同个数的零点（计重数）。

**另一个常用写法**：$|f(z) - g(z)| < |g(z)|$。它与上一版在 $f \leftrightarrow g$ 互换下是同一个定理，所以两种写法都可放心使用；但两条不等式本身并不等价（例如常函数 $f=10$、$g=1$：$|f-g|=9<10=|f|$，而 $9>1=|g|$），各自都能单独作为 Rouché 条件。

## 4. 分步例题

**例 1**：$z^5 + 3z + 1$ 在 $|z| < 1$ 内有几个零点？

1. 设 $f(z) = 3z$，$g(z) = z^5 + 3z + 1$。
2. 在 $|z| = 1$ 上：$|g(z) - f(z)| = |z^5 + 1| \leq |z|^5 + 1 = 2$。
3. $|f(z)| = |3z| = 3$。
4. $2 < 3$ ✓，所以 Rouché 条件满足。
5. $f(z) = 3z$ 在 $|z| < 1$ 内有 1 个零点（$z = 0$）。
6. 结论：$z^5 + 3z + 1$ 在 $|z| < 1$ 内有 **1 个**零点。

**例 2**：$z^5 + 3z + 1$ 在 $|z| < 2$ 内有几个零点？

1. 设 $f(z) = z^5$，$g(z) = z^5 + 3z + 1$。
2. 在 $|z| = 2$ 上：$|g - f| = |3z + 1| \leq 3 \cdot 2 + 1 = 7$。
3. $|f(z)| = |z^5| = 32$。
4. $7 < 32$ ✓。
5. $f(z) = z^5$ 在 $|z| < 2$ 内有 5 个零点（$z = 0$，重数 5）。
6. 结论：$z^5 + 3z + 1$ 在 $|z| < 2$ 内有 **5 个**零点。

因此 4 个零点在 $1 \leq |z| < 2$ 的环内。

## 5. 动手实验

### 实验 1：辐角变化可视化

```python title="f(z) 绕原点的圈数 = 零点个数"
import numpy as np               # NumPy：数值数组与向量化运算
import matplotlib.pyplot as plt  # matplotlib 绘图：plt.subplots / ax.plot

# f(z) = z^3 - 1，3 个零点在单位圆上
theta = np.linspace(0, 2*np.pi, 1000)
z = 2 * np.exp(1j * theta)      # |z| = 2 的圆（包住所有零点）
f = z**3 - 1

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 5))

# 左图：z 的轨迹
ax1.plot(z.real, z.imag, "b-")
ax1.plot(0, 0, "k+", markersize=10)
ax1.set_title("z 的轨迹（|z|=2）")
ax1.set_aspect("equal")
ax1.grid(True)

# 右图：f(z) 的轨迹
ax2.plot(f.real, f.imag, "r-")
ax2.plot(0, 0, "k+", markersize=10)
ax2.set_title("f(z) 的轨迹：绕原点 3 圈")
ax2.set_aspect("equal")
ax2.grid(True)

plt.tight_layout()
```

$f(z) = z^3 - 1$ 的轨迹绕原点 3 圈——3 个零点。

### 实验 2：Rouché 定理的数值验证

```python title="数 z^5 + 3z + 1 的零点"
import numpy as np

# 用 numpy 直接求根
coeffs = [1, 0, 0, 0, 3, 1]     # z^5 + 0z^4 + 0z^3 + 0z^2 + 3z + 1
roots = np.roots(coeffs)         # np.roots：多项式求根

print("所有零点：")
for r in roots:
    print(f"  z = {r:.4f}, |z| = {abs(r):.4f}")

inside_unit = sum(1 for r in roots if abs(r) < 1)
inside_2 = sum(1 for r in roots if abs(r) < 2)
print(f"\n|z| < 1 内零点数: {inside_unit}（Rouché 预测: 1）")
print(f"|z| < 2 内零点数: {inside_2}（Rouché 预测: 5）")
```

### 实验 3：零点搜索——基于 Rouché 的二分法

```python title="用 Rouché 定理逐步缩小零点位置"
import numpy as np

def count_zeros(f, center, R, n=1000):
    """用辐角原理数值计算 f 在 |z-center|<R 内的零点数"""
    theta = np.linspace(0, 2*np.pi, n, endpoint=False)
    z = center + R * np.exp(1j * theta)
    fz = f(z)
    # 计算辐角变化
    angles = np.angle(fz)        # np.angle：复数的辐角
    d_angles = np.diff(angles)   # np.diff：相邻元素的差
    # 处理 ±2π 跳变
    d_angles = (d_angles + np.pi) % (2*np.pi) - np.pi
    total = np.sum(d_angles)
    return int(round(total / (2 * np.pi)))

f = lambda z: z**5 + 3*z + 1

# 逐半径搜索
for R in [0.5, 1.0, 1.5, 2.0]:
    N = count_zeros(f, 0, R)
    print(f"|z| < {R}: {N} 个零点")
```

### 实验 4：复平面上零点计数

```viz
{
  "type": "contour-map",
  "title": "Rouché 定理：零点计数可视化",
  "expr": "sqrt((x^5 - 10*x^3*y^2 + 5*x*y^4 + 3*x + a)^2 + (5*x^4*y - 10*x^2*y^3 + y^5 + 3*y)^2)",
  "xmin": -2,
  "xmax": 2,
  "ymin": -2,
  "ymax": 2,
  "sliders": [
    {"name": "a", "min": -2, "max": 2, "step": 0.5, "value": 1}
  ]
}
```

这张图画的是 $|f(z)|=|z^5+3z+a|$：颜色代表模的大小，白线是等模线，颜色最深、等高线最密的谷底就是零点。拖动滑块 $a$ 改变常数项，五个谷底会一起移动，但**个数始终是 5**（代数基本定理）——Rouché 定理保证的正是「个数相同」，而不是「位置相同」。

## 6. 常见误区

:::warning[常见误区]

**误区一**：你以为条件 $|f-g|<|f|$ 里的 $<$ 可以换成 $\le$。不行，等号一出现定理就塌。取 $f(z)=z^2$、$g(z)=z^2-1$，在 $|z|=1$ 上 $|f|=1$ 而 $|g-f|=1$，等号成立；此时 $z^2$ 在圆内 2 个零点，$z^2-1$ 的零点在 $z=\pm1$——正好落在圆周上，圆内 **0 个**。结论直接反了。

**误区二**：你以为随便挑哪一项当「主导项 $f$」都行。必须是边界上**模更大**的那一项。以 $z^5+3z+1$ 在 $|z|=2$ 上为例：拿 $f=3z+1$ 当主导，$|f|\le 7$；扰动项 $|-z^5|=32$，$32<7$ 不成立，Rouché 用不了。换成 $f=z^5$（$|f|=32$）压 $|3z+1|\le7$ 才过关。

**误区三**：你以为「零点个数相同」等于「零点位置相同」。Rouché 只数个数，不管位置。$z^5$ 的零点是原点（五重），$z^5+3z+1$ 的五个零点散在圆周附近——个数都对得上 5，位置可以差得很远。要定位得靠辐角原理逐个围道去数，或者数值求根。

:::

## 7. 练习

```quiz
Rouché 定理的条件是什么？
- |f(z)| < |g(z)| 在边界上
- |f(z) - g(z)| < |f(z)| 在边界上 [*]
- f 和 g 在内部无零点
? Rouché 定理：若 |f-g| < |f| 在闭曲线上成立，则 f 和 g 在曲线内部有相同个数的零点。
```

```quiz
z^5 + 3z + 1 在 |z|<2 内有几个零点？
- 1 个
- 3 个
- 5 个 [*]
? 设 f(z)=z^5，g(z)=z^5+3z+1。在 |z|=2 上 |g-f|=|3z+1|≤7 < 32=|f|，Rouché 条件满足。z^5 有 5 个零点，所以 g 也有 5 个。
```

**练习 1**：用 Rouché 定理证明 $z^4 + z^3 + 1$ 在 $|z| < 2$ 内有 4 个零点。

```exercise
# @title: Rouché 定理的数值验证
# @check: max|g-f| = 1.0
# @check: min|f|   = 8.0
# @check: 条件满足: True
# @hint: 直接在 |z|=2 上密采样算模，别用三角不等式估。比较的是 max|g−f| 与 **min**|f|——取哪个界？
import numpy as np

R = 2
theta = np.linspace(0, 2*np.pi, 400000, endpoint=False)   # 在 |z|=2 上均匀密采样
z = R * np.exp(1j * theta)                                # exp：复数指数，落在半径为 R 的圆上

f = z**4 + z**3           # 主项：在 |z|=2 上 |f| = |z|³·|z+1| 至少 8
g = f + 1                 # 扰动项 1，模长最多 1

print(f"max|g-f| = {np.abs(g-f).max():.1f}")
print(f"min|f|   = {np.abs(f).max():.1f}")   # ← 问题在这：要的是模的下界还是上界？
print(f"条件满足: {np.abs(g-f).max() < np.abs(f).min()}")
```

**练习 2**：$e^z = 4z$ 在 $|z| < 1$ 内有几个解？

<details>
<summary>点开查看解答</summary>

改写为 $f(z) = e^z - 4z = 0$。设 $g(z) = -4z$，$h(z) = e^z$。

在 $|z| = 1$ 上：$|h(z)| = |e^z| = e^{\text{Re}(z)} \leq e^1 = e \approx 2.72$。

$|g(z)| = 4$。

$|h(z)| < |g(z)|$（$e < 4$），所以 $g(z) = -4z$ 和 $f(z) = g(z) + h(z) = e^z - 4z$ 在 $|z| < 1$ 内零点数相同。

$-4z$ 在 $|z| < 1$ 内有 1 个零点。结论：$e^z = 4z$ 在 $|z| < 1$ 内有 1 个解。

</details>

## 8. 选读：Rouché 定理的证明

<details>
<summary>选读 · 从辐角原理到 Rouché</summary>

设 $F(z) = g(z)/f(z)$。在 $\gamma$ 上，$|F(z) - 1| = |g-f|/|f| < 1$。

这意味着 $F(\gamma)$ 完全落在以 1 为圆心、半径 1 的圆盘内——不包含原点。

$F$ 在 $\gamma$ 内部的零点数 - 极点数 = $\frac{1}{2\pi i}\oint_\gamma \frac{F'}{F}\,dz$ = $F \circ \gamma$ 绕原点的卷绕数。

$F(\gamma)$ 不绕原点，所以卷绕数为 0。即 $g$ 的零点数 - $f$ 的零点数 = 0。

因此 $f$ 和 $g$ 在 $\gamma$ 内部零点数相同。

</details>

## 9. 下一站

会数零点了，第 1 课那类「看起来无从下手」的实积分就成了待宰的羔羊：把积分路径补成闭合围道，让上半平面的极点替你把答案算出来。下一课集中处理这一族套路，[定积分计算应用](./90-real-integrals.md) 会给出三角积分、有理函数与半圆围道的标准配方。想先看这套工具在测度论一侧的回响，也可以直接跳到 [σ-代数与 Borel 集](../25-measure-lebesgue/15-sigma-algebra.md)。

→ [定积分计算应用](./90-real-integrals.md)
