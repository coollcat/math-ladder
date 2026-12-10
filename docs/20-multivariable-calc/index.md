---
title: 第 20 章 · 多元微积分
short: 多元微积分
description: 用偏导、梯度、Jacobian、Hessian 与积分公式描述高维变化。
volume: 2
layer: L7
track:
  - analysis-change
  - optimization-control
stage: university-core
difficulty: 4
---

# 多元微积分

现实模型很少只有一个变量。本章把变化率升级为梯度，把链式法则升级为 Jacobian，把曲率升级为 Hessian，并通向重积分与向量微积分。它也是优化和深度学习的几何发动机。

这一章按下面的路线图推进：


```lab
{
  "type": "mindmap",
  "title": "多元微积分 · 全章导图",
  "root": {
    "text": "多元微积分",
    "children": [
      {
        "text": "多元函数与等高线",
        "children": [
          {
            "text": "定义域",
            "children": []
          },
          {
            "text": "高度",
            "children": []
          },
          {
            "text": "水平集",
            "children": []
          }
        ]
      },
      {
        "text": "二元极限与连续：路径一变命运就变",
        "children": [
          {
            "text": "二维逼近",
            "children": []
          },
          {
            "text": "误差容限",
            "children": []
          },
          {
            "text": "半径",
            "children": []
          }
        ]
      },
      {
        "text": "偏导数与梯度",
        "children": [
          {
            "text": "梯度探针",
            "children": []
          },
          {
            "text": "等高线与梯度对照",
            "children": []
          },
          {
            "text": "Python 数值偏导",
            "children": []
          }
        ]
      },
      {
        "text": "Jacobian 与多元链式法则",
        "children": [
          {
            "text": "链式法则走一遍",
            "children": []
          },
          {
            "text": "网格变形机",
            "children": []
          },
          {
            "text": "先看线性近似",
            "children": []
          }
        ]
      },
      {
        "text": "Hessian 与局部形状",
        "children": [
          {
            "text": "正定",
            "children": []
          },
          {
            "text": "负定",
            "children": []
          },
          {
            "text": "不定",
            "children": []
          }
        ]
      },
      {
        "text": "二重积分与 Fubini 直觉",
        "children": [
          {
            "text": "二维黎曼柱体",
            "children": []
          },
          {
            "text": "一元切片对照",
            "children": []
          },
          {
            "text": "Python 数值二重黎曼和",
            "children": []
          }
        ]
      },
      {
        "text": "二重积分换元：极坐标与雅可比",
        "children": [
          {
            "text": "地砖的尺寸变了",
            "children": []
          },
          {
            "text": "面积放大率",
            "children": []
          },
          {
            "text": "极坐标面积元",
            "children": []
          }
        ]
      },
      {
        "text": "路径积分与 Green 定理",
        "children": [
          {
            "text": "路径功",
            "children": []
          },
          {
            "text": "闭路径环流",
            "children": []
          },
          {
            "text": "Python 数值环流",
            "children": []
          }
        ]
      },
      {
        "text": "保守场与势函数",
        "children": [
          {
            "text": "边界之外与选读",
            "children": []
          },
          {
            "text": "判据",
            "children": []
          },
          {
            "text": "单连通",
            "children": []
          }
        ]
      },
      {
        "text": "散度定理与 Stokes：三维的边界定理",
        "children": [
          {
            "text": "外法向",
            "children": []
          },
          {
            "text": "Stokes 定理",
            "children": []
          },
          {
            "text": "之外",
            "children": []
          }
        ]
      },
      {
        "text": "反函数定理与隐函数定理",
        "children": [
          {
            "text": "关键条件",
            "children": []
          },
          {
            "text": "Jacobian 行列式与局部可逆性",
            "children": []
          },
          {
            "text": "隐函数的数值求解",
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

1. [多元函数与等高线](./10-multivariable-functions.md)——一张山的地图不会把每座山峰画成浮雕，而是画一圈圈等高线；
2. [二元极限与连续：路径一变命运就变](./15-two-var-limits.md)——逼近一个点的路有无穷多条，所有路径必须异口同声，极限才存在；
3. [偏导数与梯度](./20-partial-gradient.md)——飞机同时受风速和油门影响；
4. [Jacobian 与多元链式法则](./30-jacobian-chain.md)——一元函数的导数是一个数：输入动一点，输出放大多少倍；
5. [Hessian 与局部形状](./40-hessian-shape.md)——地形图上坡度为零的点可能是谷底、山顶，也可能是马鞍；
6. [二重积分与 Fubini 直觉](./50-double-integrals.md)——一元积分把曲线下的线段切成小条；
7. [二重积分换元：极坐标与雅可比](./55-change-variables.md)——换地砖重记账：扇形地砖 r·dr·dθ 与高斯积分 √π 的现场推演；
8. [路径积分与 Green 定理](./60-green-path-integrals.md)——风吹过一片湖面；
9. [保守场与势函数](./62-conservative-fields.md)——爬山看海拔、拖箱看路程：给"路径无关"的场发一张隐藏的海拔图，功只认端点不认走法；
10. [散度定理与 Stokes：三维的边界定理](./65-divergence-stokes.md)——Green 定理升维：闭曲面通量 = 内部散度的体积分，统一“边界读内部”的思想；
11. [反函数定理与隐函数定理](./68-inverse-implicit-function.md)——方程组能不能反解回来？Jacobian 非零就是那张可逆通行证。

## 前置回望

一元微积分早已备好全部原料：偏导数就是冻住其余变量后的普通导数，链式法则升级成 Jacobian，重积分沿用“切条求和”的老账本；卷一向量的点积则提供方向感的雏形。本章不做新发明，而是把这些单变量工具搬上高维地形。

## 生产状态

本章十一门课（10–68）已全部上线；15 号课补齐多元语境下极限、累次极限与连续的定义缺口，散度记账与通量对账走浮窗 Python 实验。第 62 课承接第 60 课的路径积分与其选读判据，正式引入保守场、势函数与线积分基本定理；三维积分公式的应用深化可作为后续扩展。

## 实战挑战 · 浓雾搜救：跟着梯度找火源

情境原创，题型对标考研数学「方向导数与梯度」高频考点。

深夜山里两名远足者失联，他们生了一堆篝火取暖。热成像无人机把搜救区近似成一张温度地图：以篝火为原点，地表温度模型（摄氏度；坐标单位：十米）为

$$T(x,y) = 100 - 3x^2 - 4y^2$$

离火越近越热，原点处最热，为 100 度。无人机悬停在救援中转点 $P(1,1)$，电量只够再飞一小段，每一步都要问「往哪飞最值」。

**(a)** 求温度场在 $P$ 处的梯度 $\nabla T(1,1)$；

**(b)** 朝哪个方向飞升温最快？最大升温率是多少（度/十米）？把这个方向写成单位向量；

**(c)** 队长要求先沿「温度暂时不变」的方向横移侦察——找出一个方向导数为零的方向并验证；

**(d)** 若无人机沿正东 $(1,0)$ 飞，温度变化率是多少？

计算骨架已搭好，但藏着六处错误，请修到全部通过：

```exercise
# @title: 实战挑战：温度场的梯度与方向导数
# @check: -6
# @check: -8
# @check: 10.0
# @check: -0.6
# @check: -0.8
# @check: 0
# @check: -6
# @hint: T=100-3x^2-4y^2 对 x 求偏导时，100 和 -4y^2 都是常数、别丢负号；最大变化率不是分量相加。单位方向要把梯度除以它的长度；和 (-6,-8) 垂直的方向可试 (4,-3)。
x = 1   # P 点横坐标
y = 1   # P 点纵坐标

gx = 3 * x        # ← 有错一：对 x 的偏导是 -6x
gy = -8 * y       # 对 y 的偏导（这行是对的）
print(gx)
print(gy)

rate = gx + gy    # ← 有错二：最大变化率不是把两个分量相加
print(rate)

unit_x = 0.6      # ← 有错三：单位方向要保留梯度的符号
unit_y = 0.8      # ← 有错四：长度已经除过，方向也不能翻
print(unit_x)
print(unit_y)

probe_x = 4
probe_y = 3       # ← 有错五：这个候选方向应和梯度垂直
zero_check = gx * probe_x + gy * probe_y
print(zero_check)

east = gy         # ← 有错六：沿正东 (1,0) 的变化率只跟 gx 有关
print(east)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 固定另一个变量求一元导数：$T_x = -6x$，$T_y = -8y$；代入 $P(1,1)$ 得

$$\nabla T(1,1) = (-6,\,-8)$$

**(b)** 最快升温方向就是梯度方向 $(-6,-8)$；它的长度 $\sqrt{(-6)^2+(-8)^2}=10$，所以最大升温率为每十米 10 度，单位向量是 $(-6,-8)/10=(-0.6,\,-0.8)$——直指火堆。

**(c)** 方向导数为零当且仅当方向与梯度垂直。取候选 $(4,-3)$：$(-6)\times4+(-8)\times(-3)=-24+24=0$ ✓。它正是等温线 $3x^2+4y^2=c$ 在 $P$ 点的切向——沿等温线走，读数不动。

**(d)** 正东 $(1,0)$ 已是单位向量，变化率 $D=\nabla T\cdot(1,0)=-6$：向东每十米降温 6 度。

用 Python 全面复查：

```python
x, y = 1, 1
gx = -6 * x
gy = -8 * y
rate = (gx * gx + gy * gy) ** 0.5    # 最大变化率
unit_x = gx / rate                   # 单位方向分量
unit_y = gy / rate
zero_check = gx * 4 + gy * (-3)      # 与候选方向 (4,-3) 作点积
east = gx                            # 正东方向的变化率
print(gx)
print(gy)
print(rate)
print(unit_x)
print(unit_y)
print(zero_check)
print(east)
```

物理哨卡：全图最热点在原点，而梯度永远指向升温最快的方向——所以从任何一点出发，梯度都「指回」火堆；反过来沿 $-\nabla T$ 走会越来越冷。(b) 中方向带负号的物理含义就在这里。
</details>

相关课程：[偏导数与梯度](./20-partial-gradient.md)（梯度与方向导数）、[多元函数与等高线](./10-multivariable-functions.md)（等温线）。

## 实战挑战 · 偏导别丢常数项

$f(x,y)=x^2y+3x$ 对 $x$ 求偏导：把 $y$ 冻成常数，得到 $f_x = 2xy + 3$。下面这题丢了 $3x$ 求导出的 $3$，修到输出 `7`：

```exercise
# @title: 实战挑战：偏导别丢常数项
# @check: 7
# @hint: 对 x 求偏导时，3x 这项求导得 3，别丢掉。
x, y = 1, 2
fx = 2 * x * y          # ← 问题在这：漏了 3x 求导得到的 3
print(fx)
```

<details>
<summary>点开查看逐步解答</summary>

对 $x$ 求偏导时把 $y$ 当常数，逐项求导：$x^2y$ 得 $2xy$，$3x$ 得 $3$：

```py
fx = 2 * x * y + 3    # 2xy + 3
print(fx)             # 2*1*2 + 3 = 7
```

初始代码漏了 $3x$ 这一项的导数 $3$。代值 $f_x(1,2) = 2\times1\times2 + 3 = 7$。偏导的"冻住其他变量"常让人只盯着含 $y$ 的项，忘了纯 $x$ 项也要照常求导——这是多元微积分第一课的头号陷阱。

</details>
