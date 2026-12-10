---
title: 第 22 章 · ODE 与动力系统
short: 常微分方程
description: 描述随时间演化的系统：方向场、相图、稳定性、振动与数值方法。
volume: 2
layer: L9
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 4
---

# ODE 与动力系统

微分方程把“现在怎么变”翻译成“将来会去哪”。本章从一阶方程到相图和稳定性，再到振动系统与数值解，让物理、生态、金融和控制共享同一套动力语言。

本章你会学到：


```lab
{
  "type": "mindmap",
  "title": "ODE 与动力系统 · 全章导图",
  "root": {
    "text": "ODE 与动力系统",
    "children": [
      {
        "text": "微分方程与方向场",
        "children": [
          {
            "text": "自变量",
            "children": []
          },
          {
            "text": "未知函数",
            "children": []
          },
          {
            "text": "变化率规则",
            "children": []
          }
        ]
      },
      {
        "text": "解的存在与唯一：什么时候一个初值只定一条路",
        "children": [
          {
            "text": "连续",
            "children": []
          },
          {
            "text": "无解",
            "children": []
          },
          {
            "text": "多解",
            "children": []
          }
        ]
      },
      {
        "text": "可分离与一阶线性方程",
        "children": [
          {
            "text": "解族与平衡线",
            "children": []
          },
          {
            "text": "方向场对照",
            "children": []
          },
          {
            "text": "Python 验证解",
            "children": []
          }
        ]
      },
      {
        "text": "Laplace 变换求解 ODE",
        "children": [
          {
            "text": "（脉冲）",
            "children": []
          },
          {
            "text": "卷积性质",
            "children": []
          },
          {
            "text": "常用变换对",
            "children": []
          }
        ]
      },
      {
        "text": "常数变易法",
        "children": [
          {
            "text": "一阶线性方程",
            "children": []
          },
          {
            "text": "与叠加原理的关系",
            "children": []
          },
          {
            "text": "二阶线性方程",
            "children": []
          }
        ]
      },
      {
        "text": "平衡点与稳定性",
        "children": [
          {
            "text": "相线探针",
            "children": []
          },
          {
            "text": "方向场对照",
            "children": []
          },
          {
            "text": "Python 判断稳定性",
            "children": []
          }
        ]
      },
      {
        "text": "相图与线性化",
        "children": [
          {
            "text": "两个负实数",
            "children": []
          },
          {
            "text": "两个正实数",
            "children": []
          },
          {
            "text": "一正一负",
            "children": []
          }
        ]
      },
      {
        "text": "振动、阻尼与共振",
        "children": [
          {
            "text": "共振实验室",
            "children": []
          },
          {
            "text": "阻尼振动的相图",
            "children": []
          },
          {
            "text": "Python 计算振幅",
            "children": []
          }
        ]
      },
      {
        "text": "同一个二阶方程的三种外衣",
        "children": [
          {
            "text": "特征根",
            "children": []
          },
          {
            "text": "质量",
            "children": []
          },
          {
            "text": "阻尼系数",
            "children": []
          }
        ]
      },
      {
        "text": "Euler 法与 Runge-Kutta",
        "children": [
          {
            "text": "三种方法赛跑",
            "children": []
          },
          {
            "text": "方向场里的折线",
            "children": []
          },
          {
            "text": "Python 手算 Euler 一步",
            "children": []
          }
        ]
      },
      {
        "text": "刚性方程：快慢两个时钟的折衷",
        "children": [
          {
            "text": "衰减速率",
            "children": []
          },
          {
            "text": "时间常数",
            "children": []
          },
          {
            "text": "显式放大系数",
            "children": []
          }
        ]
      },
      {
        "text": "从牛顿到拉格朗日",
        "children": [
          {
            "text": "应用速通版",
            "children": []
          },
          {
            "text": "拉格朗日函数",
            "children": []
          },
          {
            "text": "欧拉–拉格朗日方程",
            "children": []
          }
        ]
      },
      {
        "text": "混沌：logistic 映射与倍周期分岔",
        "children": [
          {
            "text": "不动点",
            "children": []
          },
          {
            "text": "两点轮换",
            "children": []
          },
          {
            "text": "周期 2 吸引子",
            "children": []
          }
        ]
      },
      {
        "text": "SIR 与 Lotka-Volterra：相互作用的种群建模",
        "children": [
          {
            "text": "Lotka-Volterra 捕食模型",
            "children": []
          },
          {
            "text": "SIR 模型",
            "children": []
          },
          {
            "text": "基本再生数",
            "children": []
          }
        ]
      },
      {
        "text": "Sturm-Liouville：边值问题为什么只有离散答案",
        "children": [
          {
            "text": "系数函数（权重）",
            "children": []
          },
          {
            "text": "势函数",
            "children": []
          },
          {
            "text": "权函数（密度）",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 600,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [微分方程与方向场](./10-ode-slope-fields.md)——你不知道明天的确切人口，只知道“人口越多，增长越快”；
2. [解的存在与唯一：什么时候一个初值只定一条路](./15-existence-uniqueness.md)——“初值选出一条轨迹”是方向场的承诺，本课审计这份合同何时生效、何时作废；皮卡迭代把解从积分里一层层榨出来；
3. [可分离与一阶线性方程](./20-separable-linear.md)——热咖啡变凉、药物被身体清除、电容放电，都常说“变化率与当前差距成正比”；
4. [Laplace 变换求解 ODE](./25-laplace-transform.md)——开关一合电压就跳变，Laplace 变换把微分方程直接变成代数题；
5. [常数变易法](./27-variation-of-constants.md)——齐次解扛不住外力，就让“常数”跟着时间变，凑出非齐次特解；
6. [平衡点与稳定性](./30-equilibrium-stability.md)——铅笔立在桌上也是“平衡”，但轻碰就倒；
7. [相图与线性化](./40-phase-portraits.md)——追踪一只兔子的数量只需一条数轴；
8. [振动、阻尼与共振](./50-vibration-resonance.md)——秋千被人按正确节奏轻推，越荡越高；
9. [同一个二阶方程的三种外衣](./55-second-order-unified.md)——机械振动、RLC 电路与梁弯曲共享同一个二阶方程，一次讲透；
10. [Euler 法与 Runge-Kutta](./60-euler-runge-kutta.md)——很多微分方程没有漂亮公式，但飞船仍然能飞、气候仍然能算；
11. [刚性方程：快慢两个时钟的折衷](./62-stiff-equations.md)——显式法被快时钟逼到步长禁区，隐式法一招治愈；
12. [从牛顿到拉格朗日](./65-newton-to-lagrange.md)——从矢量受力到标量能量，广义坐标让单摆与机械臂的方程自动写出来；
13. [混沌：logistic 映射与倍周期分岔](./70-chaos-bifurcation.md)——完全确定的规则也能产生不可预测的轨道；plot 滑块把分岔点踩给你看；
14. [SIR 与 Lotka-Volterra：相互作用的种群建模](./80-population-models.md)——传染病与捕食者-猎物都是非线性方程组，相图是唯一地图；
15. [Sturm-Liouville：边值问题为什么只有离散答案](./85-sturm-liouville.md)——两端夹住一根弦，绝大多数参数只剩零解，只有一串离散的 λ 能站住；谱、正交与完备在此立骨。

## 前置回望

导数的语言来自卷一：知道“现在变化多快”，原则上就能推演“将来去哪”；积分则负责把变化率重新攒回总量。上一章的梯度刻画静态坡地，本章再加一根时间轴，让箭头随时间流动起来。

## 生产状态

本章十五门课已全部上线：一阶方程→存在唯一→相图→振动共振→二阶统一→数值解法→刚性方程→拉格朗日→混沌分岔→种群模型→边值问题的离散谱，配套方向场、相图、共振和数值解法交互组件，刚性方程的生死开关走显隐式对比实验。自适应步长可作为后续扩展。

## 实战挑战 · 探空火箭的发射账本

情境原创；公式出自齐奥尔科夫斯基 1903 年论文《利用喷气装置研究宇宙空间》（参见国家航天局官网《宇航之父：康斯坦丁·爱德华多维奇·齐奥尔科夫斯基》）。

学生航天社要发射探空火箭「阶梯一号」：起飞总质量 $m_0 = 2000$ 千克（含燃料 1500 千克），燃尽后干重 $m_f = 500$ 千克；发动机喷气速度 $v_e = 2400$ 米/秒，燃料按每秒 50 千克的恒定速率烧掉，共烧 30 秒。火箭垂直上升，重力加速度取 $g = 9.8$ 米/秒²，忽略空气阻力。齐奥尔科夫斯基公式直接给你（不必推导）：不记重力时的理想速度增量

$$\Delta v = v_e\,\ln\frac{m_0}{m_f}$$

本题需要的对数：$\ln 4 \approx 1.3863$。

**(a)** 求理想关机速度增量 $\Delta v$（保留到个位）；

**(b)** 理想值没有扣「重力损耗」。飞行中质量 $m(t)=m_0-50t$，净加速度为 $a(t)=v_e\cdot 50/m(t)-g$。用步长 $h=6$ 秒的 Euler 法模拟前两步（$t=0$ 到 $t=12$），打印每步结束时的速度。第一步骨架已示范且正确，第二段藏着两处错误：

```exercise
# @title: 实战挑战：火箭上升的两步 Euler 模拟
# @check: 3327
# @check: 301.2
# @check: 665.929
# @hint: 净加速度要减去 g；第二步开始前燃料又烧了 mdot*h 千克——先更新质量 m = m - mdot*h，再算这一步的加速度。
import math

ve = 2400     # 喷气速度（米/秒）
mdot = 50     # 燃料消耗率（千克/秒）
g = 9.8       # 重力加速度（米/秒^2）
h = 6         # 时间步长（秒）

ideal_dv = ve * math.log(2000 / 500)
print(round(ideal_dv))
m = 2000      # t=0 时的总质量（千克）
v = 0.0       # 起飞速度
a = ve * mdot / m - g
v = v + a * h
print(round(v, 3))

a = ve * mdot / m
v = v + a * h
print(round(v, 3))
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 质量比 $m_0/m_f = 2000/500 = 4$，于是

$$\Delta v = 2400\times\ln 4 \approx 2400\times 1.3863 \approx 3327\ \mathrm{m/s}$$

**(b)** 正确的两步账本：

- 第一步（$m=2000$）：推力加速度 $2400\times50/2000=60$，净加速度 $60-9.8=50.2$，$v_1 = 50.2\times6 = 301.2$；
- 第二步（$m=1700$）：推力加速度 $2400\times50/1700\approx70.588$，净加速度约 $60.788$，$v_2 = 301.2+60.788\times6\approx665.929$。

修正后的代码：

```python
import math

ve = 2400     # 喷气速度（米/秒）
mdot = 50     # 燃料消耗率（千克/秒）
g = 9.8       # 重力加速度（米/秒^2）
h = 6         # 时间步长（秒）

ideal_dv = ve * math.log(2000 / 500)
print(round(ideal_dv))       # 3327

m = 2000      # t=0 时的总质量（千克）
v = 0.0       # 起飞速度
a = ve * mdot / m - g
v = v + a * h
print(round(v, 3))           # 301.2

m = m - mdot * h            # 先更新质量：烧掉 300 千克
a = ve * mdot / m - g
v = v + a * h
print(round(v, 3))          # 665.929
```

对照着看：12 秒只攒到约 666 米/秒，而 30 秒烧完的理想增量有 3327 米/秒——重力每秒都在抽走 9.8 米/秒，这就是航天术语里的「重力损耗」；步长越小，Euler 账本记得越细。

工程哨卡：真实型号还要扣大气阻力、考虑推力随高度变化，并且像齐奥尔科夫斯基设想的「火箭列车」那样甩掉烧空的壳体——干重变小、质量比变大，同样的燃料能换更多速度。
</details>

再想一想：同样多的燃料，为什么两级火箭比单级飞得快？

```quiz
同样多的燃料，两级火箭把烧空的壳体抛掉后再点火，主要好处是什么？
- 抛掉壳体让火箭更重更稳
- 干重变小、质量比 m0/mf 变大，对数项随之增大 [*]
- 让喷气速度 ve 变小，更省燃料
? 齐氏公式里是 ln(m0/mf)：mf 减小则质量比增大，Delta v 变大。这正是齐奥尔科夫斯基“火箭列车”设想的核心。
```

相关课程：[可分离与一阶线性方程](./20-separable-linear.md)（消耗模型）、[Euler 法与 Runge-Kutta](./60-euler-runge-kutta.md)（数值模拟）。

## 实战挑战 · 欧拉法别丢了斜率

欧拉法一步：$y_{n+1} = y_n + f(t_n, y_n)\cdot h$，加的是"当前斜率 × 步长"。方程 $y'=y$ 在 $y(0)=2$、步长 $h=0.1$ 时，一步后 $y = 2 + 2\times0.1 = 2.2$。下面这题丢了斜率里的 $y$，修到输出 `2.2`：

```exercise
# @title: 实战挑战：欧拉法别丢了斜率
# @check: 2.2
# @hint: y' = y，斜率就是当前 y 值本身；加的是 y*h，不是光秃秃的 h。
y = 2.0          # 初始值 y(0) = 2
h = 0.1          # 步长
y_new = y + h    # ← 问题在这：漏了斜率的 y 因子
print(round(y_new, 2))
```

<details>
<summary>点开查看逐步解答</summary>

欧拉法的增量是"斜率 × 步长"，而 $y'=y$ 的斜率就是当前的 $y$：

```py
y_new = y + y * h    # y + f(y)·h = 2 + 2*0.1
print(round(y_new, 2))   # 2.2
```

改完：$2 + 2\times0.1 = 2.2$。初始代码 `y + h` 相当于把斜率当成了常数 1，只有当 $y=1$ 时才碰巧对。方程 $y'=y$ 的解是 $e^t$，精确值 $2e^{0.1}\approx2.21$，欧拉一步 $2.2$ 已相当接近——这正是本章数值解法"用斜率外推"的全部思想。

</details>
