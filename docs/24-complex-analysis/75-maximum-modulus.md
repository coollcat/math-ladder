---
title: 最大模原理
lesson_id: complex-analysis/maximum-modulus
prereqs:
  - complex-analysis/laurent-singularities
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
  - maximum-modulus-principle
  - schwarz-lemma
applications:
  - harmonic-functions
  - potential-theory
exits:
  - conformal-mapping
---

# 最大模原理

## 1. 从一个场景开始

实函数 $f(x) = \sin x$ 在 $[0, \pi]$ 上最大值是 1，在内部 $x = \pi/2$ 处取到。但复解析函数不行——$|f(z)|$ 的最大值**不能在内部取到**（除非 $f$ 是常数）。这就是最大模原理：解析函数的模像一个"鼓包"——最高点一定在边缘。

## 2. 直觉解释

解析函数满足 Cauchy-Riemann 方程，这意味着 $|f(z)|$ 是**次调和函数**（每点的值不超过它周围圆周上的平均值）——它没有局部最大值（就像二维热传导的温度分布，没有内部热源时温度不会在内部最高）。

更直觉地说：$f(z)$ 是解析的意味着它在每点都"忠实地"执行旋转+缩放。如果 $|f|$ 在某内部点最大，那么 $f$ 在该点附近的值都更小——但解析性要求 $f$ 在该点附近的行为由幂级数决定，而幂级数不可能只在一点取最大值（除非它是常数）。

## 3. 正式定义

**最大模原理**：设 $f$ 在有界区域 $D$ 上解析，在 $\overline{D}$（$D$ 加上边界）上连续。若 $f$ 不是常数，则 $|f(z)|$ 在 $D$ 的内部不能取到最大值。即：

$$\max_{z \in \overline{D}} |f(z)| = \max_{z \in \partial D} |f(z)|$$

**推论**（最小模原理）：若 $f$ 在 $D$ 内无零点且不是常数，则 $|f(z)|$ 的最小值也在边界取到。

**Schwarz 引理**：设 $f$ 在单位圆盘 $\mathbb{D}$ 上解析，$f(0) = 0$，$|f(z)| \leq 1$。则：

1. $|f(z)| \leq |z|$ 对所有 $z \in \mathbb{D}$
2. $|f'(0)| \leq 1$
3. 若等号在某非零点成立，或 $|f'(0)| = 1$，则 $f(z) = e^{i\theta} z$（旋转）。

## 4. 分步例题

**例 1**：$f(z) = z^2 + 1$ 在 $|z| \leq 2$ 上的最大模在哪里取到？

1. 边界：$|z| = 2$，$|f(z)| = |z^2 + 1| \leq |z|^2 + 1 = 5$。
2. 在 $z = \pm 2$ 处，$f(\pm 2) = 5$，$|f| = 5$。
3. 在 $z = \pm 2i$ 处，$f(\pm 2i) = -3$，$|f| = 3$。
4. 最大模在边界 $z = \pm 2$ 处取到，值为 5。

**例 2**：用 Schwarz 引理证明：若 $f: \mathbb{D} \to \mathbb{D}$ 解析且 $f(0) = 0$，$f(1/2) = 1/2$，则 $f(z) = z$。

1. $g(z) = f(z)/z$ 在 $\mathbb{D}$ 上解析（$z=0$ 是可去奇点）。
2. $|g(z)| \leq 1$（由 $|f| \leq 1$ 和最大模原理）。
3. $g(1/2) = f(1/2)/(1/2) = 1$。
4. $|g|$ 在内部点 $z=1/2$ 取到最大值 1，由最大模原理，$g$ 是常数。
5. $g \equiv 1$，所以 $f(z) = z$。

## 5. 动手实验

### 实验 1（viz）：|f| 的地形图上，最高点永远在边缘

拖紫点，看它在圆盘里怎么走都爬不到山顶。

```viz
{ "type": "contour-map", "xmin": -2, "xmax": 2, "ymin": -2, "ymax": 2, "expr": "sqrt((x^2-y^2+1)^2 + (2*x*y)^2)", "point": [2, 0] }
```

这里画的是 $|z^2+1|$ 在圆盘上的**模**（用 $x,y$ 写开：$z^2+1=(x^2-y^2+1)+2xy\,i$，所以模是 $\sqrt{(x^2-y^2+1)^2+(2xy)^2}$）。紫点默认在边界 $(2,0)$，读数 5；拖到圆心 $z=0$ 读数是 1，拖到 $z=\pm i$ 才降到 0。**内部只有谷底、没有鼓包**：这正是最大模原理说的，$|f|$ 在内部取不到最大值，山顶一定落在圆盘边上。

### 实验 2：$|f(z)|$ 在边界取最大值

```python title="z^2 + 1 的模：内部 vs 边界"
import numpy as np               # NumPy：数值数组与向量化运算
import matplotlib.pyplot as plt  # matplotlib 绘图：plt.contourf / plt.colorbar

x = np.linspace(-2, 2, 300)
y = np.linspace(-2, 2, 300)
X, Y = np.meshgrid(x, y)
Z = X + 1j * Y

# 只在 |z| ≤ 2 内计算
mask = np.abs(Z) <= 2
W = np.where(mask, np.abs(Z**2 + 1), np.nan)

plt.contourf(X, Y, W, levels=30, cmap="viridis")
theta = np.linspace(0, 2*np.pi, 200)
plt.plot(2*np.cos(theta), 2*np.sin(theta), "r-", linewidth=2, label="边界 |z|=2")
plt.colorbar(label="|f(z)|")
plt.legend()
plt.title("|z²+1| 在圆盘上的分布（最大值在边界）")
plt.axis("equal")
```

### 实验 3：Schwarz 引理的可视化

```python title="|f(z)/z| ≤ 1 的验证"
import numpy as np
import matplotlib.pyplot as plt

# 取 f(z) = 0.8z：它满足 f(0)=0、|f|≤1，于是 |f(z)/z| = 0.8 处处成立
def f(z):
    return 0.8 * z              # 简单的例子

x = np.linspace(-1, 1, 300)
y = np.linspace(-1, 1, 300)
X, Y = np.meshgrid(x, y)
Z = X + 1j * Y
mask = np.abs(Z) < 0.99

# |f(z)/z| = |0.8| = 0.8 处处成立
safe_Z = np.where(mask & (np.abs(Z) > 0.01), Z, 1)   # 掩掉 z≈0，避免 0/0
ratio = np.where(mask & (np.abs(Z) > 0.01), np.abs(f(safe_Z) / safe_Z), np.nan)

plt.contourf(X, Y, ratio, levels=20, cmap="RdYlGn")
plt.colorbar(label="|f(z)/z|")
theta = np.linspace(0, 2*np.pi, 200)
plt.plot(np.cos(theta), np.sin(theta), "k-", linewidth=2)
plt.title("Schwarz 引理：|f(z)/z| ≤ 1（颜色 ≤ 1）")
plt.axis("equal")
```

### 实验 4：最大模原理的"热力图"

```python title="解析函数的模没有内部鼓包"
import numpy as np
import matplotlib.pyplot as plt

# f(z) = e^z 在矩形区域
x = np.linspace(-1, 2, 300)
y = np.linspace(-2, 2, 300)
X, Y = np.meshgrid(x, y)
Z = X + 1j * Y
W = np.abs(np.exp(Z))

plt.contourf(X, Y, W, levels=30, cmap="hot")
plt.colorbar(label="|e^z|")
plt.contour(X, Y, W, levels=[W.max()*0.99], colors="cyan", linewidths=2)
plt.title("|e^z| 的等高线：最大值在边界（青色线）")
plt.xlabel("Re(z)")
plt.ylabel("Im(z)")
```

## 6. 常见误区

:::warning[常见误区]

**误区一**：你以为「边界最大」意味着边界上每一点都比内部大。反例就在例 1 里：边界点 $z=2i$ 给出 $|f|=3$，内部点 $z=1.8$ 却给出 $|f|=|3.24+1|=4.24$——**内部点确实可以比某些边界点大**。定理说的是「最大值在边界取到」，不是「边界处处大于内部」。

**误区二**：你以为 $|f|$ 的最大值不会在内部取到，那最小值同理。方向反了。$f(z)=z$ 在单位圆盘上，$|f|$ 的最大值在边界（处处为 1），最小值却在圆心 $z=0$ 处取到，值是 0——内部点。最小值要下结论，必须额外要求 $f$ **无零点**（最小模原理），否则零点就是内部的谷底。

**误区三**：你以为 Schwarz 引理的等号条件可以放宽成「某点取到最大值」。必须精确到「$|f(z_0)|=|z_0|$ 对某个 $z_0\ne 0$ 成立」或「$|f'(0)|=1$」，结论才是 $f$ 为旋转。练习里 $|z^3-3z|$ 在 $|z|=2$ 上的最大模是 14，取在 $z=\pm 2i$ 处（实跑 $\theta=1.57$）；而若只验一个点就下结论，很容易把这种「最大值恰好落在某个特殊角」误当成等式情形的证据。

:::

## 7. 练习

```quiz
最大模原理说解析函数的模在哪里取最大值？
- 在区域内部
- 在边界上（除非是常数） [*]
- 只在原点
? 最大模原理：若 f 在有界区域 D 上解析且非常数，则 |f| 的最大值只能在边界 ∂D 上取到。
```

```quiz
Schwarz 引理中，若 f:D→D 解析，f(0)=0，且 f(1/2)=1/2，那么 f 是什么？
- f(z) = z²
- f(z) = z [*]
- f(z) = 2z
? |f(z)/z|≤1（Schwarz 引理），且 f(1/2)/(1/2)=1，在内部取到最大值，由最大模原理 f(z)/z 是常数 1，所以 f(z)=z。
```

**练习 1**：$f(z) = z^3 - 3z$ 在 $|z| \leq 2$ 上的最大模是多少？在哪里取到？

```exercise
# @title: 最大模练习
# @check: 最大模 = 14.0
# @check: 在 θ = 1.57 处取到（R = 2.0）
# @hint: 在边界 |z|=2 上，z = 2e^{iθ}，检查 |f| 的最大值。最大点落在 θ=π/2，也就是 z=2i（它的相反数 -2i 同样取到）
import numpy as np

theta = np.linspace(0, 2*np.pi, 1000)
R = 1.5                       # ← 半径取错了：题目要的是 |z| ≤ 2
z = R * np.exp(1j * theta)
f = z**3 - 3*z
max_mod = np.max(np.abs(f))
max_theta = theta[np.argmax(np.abs(f))]
print(f"最大模 = {max_mod:.1f}")
print(f"在 θ = {max_theta:.2f} 处取到（R = {R:.1f}）")   # θ=π/2 对应 z=2i
```

**练习 2**：用最大模原理证明：若 $f$ 在整个复平面解析且有界，则 $f$ 是常数（这是 Liouville 定理的另一种证法）。

<details>
<summary>点开查看解答</summary>

对任意 $z_0 \in \mathbb{C}$ 和任意 $R > 0$，$|f(z_0)| \leq \max_{|z-z_0|=R} |f(z)| \leq M$。

但只对 $f$ 本身用这个不等式确实推不出常数：它只给出 $|f(z_0)| \le M$，没有新信息。要看的是 $f$ 在 $z_0$ 附近**变化得多快**。

固定 $z_0$，令

$$g(z) = \frac{f(z) - f(z_0)}{z - z_0}\quad(z \ne z_0),\qquad g(z_0) = f'(z_0).$$

$z_0$ 是可去奇点，所以 $g$ 在 $|z - z_0| \leq R$ 上解析。在边界 $|z-z_0| = R$ 上，

$$|g(z)| \leq \frac{|f(z)| + |f(z_0)|}{R} \leq \frac{2M}{R}.$$

由最大模原理，内部点 $z_0$ 也满足 $|g(z_0)| \leq \dfrac{2M}{R}$，即 $|f'(z_0)| \leq \dfrac{2M}{R}$。让 $R \to \infty$，得 $f'(z_0) = 0$。$z_0$ 任意，所以 $f' \equiv 0$，$f$ 是常数。

（这正是 Schwarz 引理的套路：把差商补成解析函数，再用最大模原理压住。）

</details>

## 8. 选读：Schwarz 引理的推广

<details>
<summary>选读 · Schwarz-Pick 定理</summary>

Schwarz 引理的推广：若 $f: \mathbb{D} \to \mathbb{D}$ 解析，则对任意 $z_1, z_2 \in \mathbb{D}$：

$$\left|\frac{f(z_1) - f(z_2)}{1 - \overline{f(z_1)}f(z_2)}\right| \leq \left|\frac{z_1 - z_2}{1 - \overline{z_1}z_2}\right|$$

左边是伪双曲距离 $p(f(z_1), f(z_2))$，右边是 $p(z_1, z_2)$；Poincaré 距离是 $\rho = 2\operatorname{artanh} p$，所以这个不等式等价于双曲距离不扩张。

结论：**解析自映射在 Poincaré 度量下是非扩张映射**——它不会拉大双曲距离。当 $z_1 \ne z_2$ 时，等号成立当且仅当 $f$ 是 Möbius 自同构。

这是双曲几何的基本定理，也是复动力系统（如 Mandelbrot 集）的理论基础。

</details>

## 9. 下一站

最大模原理管住了模的最高点，却没说内部那些小洞怎么办——函数在奇点附近可以野得没有边。下一课把注意力挪到奇点周围那一圈：绕一圈积分，绝大部分项自己归零，只剩一个系数留下，于是圈画多大都算得出来，这就是 [留数定理](./80-residue-theorem.md)。再往后，同一套模的比较还能用来数零点：[Rouché 定理与辐角原理](./85-rouche-argument.md)。

→ [留数定理](./80-residue-theorem.md)
