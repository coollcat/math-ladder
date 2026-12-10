---
title: 第 52 章 · 控制与反馈
short: 控制
description: 用状态空间、反馈、可控性和最优控制让动态系统稳定地到达目标。
volume: 5
layer: L9
track:
  - optimization-control
stage: research-elective
difficulty: 4
---

# 控制与反馈

控制关心的是持续变化的系统：小车如何停在轨道上，温度如何跟随设定值，火箭如何在风里保持姿态。反馈让误差成为修正的燃料。

这一章按下面的路线图推进：

```lab
{
  "type": "mindmap",
  "title": "控制与反馈 · 全章导图",
  "root": {
    "text": "控制与反馈",
    "children": [
      {
        "text": "开环与闭环：反馈让误差变成燃料",
        "children": [
          {
            "text": "被控量",
            "children": []
          },
          {
            "text": "控制量",
            "children": []
          },
          {
            "text": "扰动",
            "children": []
          }
        ]
      },
      {
        "text": "状态空间：把动力学装进矩阵",
        "children": [
          {
            "text": "状态向量",
            "children": []
          },
          {
            "text": "输入向量",
            "children": []
          },
          {
            "text": "状态矩阵",
            "children": []
          }
        ]
      },
      {
        "text": "特征值判决书：稳定性与相图",
        "children": [
          {
            "text": "判别式",
            "children": []
          },
          {
            "text": "相图实验室",
            "children": []
          },
          {
            "text": "数值迭代看模态此消彼长",
            "children": []
          }
        ]
      },
      {
        "text": "PID 控制：三股力量的分工",
        "children": [
          {
            "text": "误差",
            "children": []
          },
          {
            "text": "比例增益",
            "children": []
          },
          {
            "text": "积分增益",
            "children": []
          }
        ]
      },
      {
        "text": "可控性与可观性",
        "children": [
          {
            "text": "可控性矩阵",
            "children": []
          },
          {
            "text": "可观性矩阵",
            "children": []
          },
          {
            "text": "画出\"够得着\"的疆域",
            "children": []
          }
        ]
      },
      {
        "text": "Lyapunov 稳定性直觉",
        "children": [
          {
            "text": "负定（除原点外恒为负）",
            "children": []
          },
          {
            "text": "半负定（ 但有一片平地）",
            "children": []
          },
          {
            "text": "存在某处",
            "children": []
          }
        ]
      },
      {
        "text": "Pontryagin 极大值原理：最优控制的另一半地图",
        "children": [
          {
            "text": "状态",
            "children": []
          },
          {
            "text": "协态",
            "children": []
          },
          {
            "text": "与 LQR 的关系",
            "children": []
          }
        ]
      },
      {
        "text": "LQR 与最优控制",
        "children": [
          {
            "text": "代价泛函",
            "children": []
          },
          {
            "text": "状态罚阵",
            "children": []
          },
          {
            "text": "控制罚阵",
            "children": []
          }
        ]
      },
      {
        "text": "鲁棒性与扰动抑制",
        "children": [
          {
            "text": "增益裕度",
            "children": []
          },
          {
            "text": "灵敏度函数",
            "children": []
          },
          {
            "text": "相位裕度",
            "children": []
          }
        ]
      },
      {
        "text": "模型预测控制 MPC",
        "children": [
          {
            "text": "关键区别",
            "children": []
          },
          {
            "text": "无约束 + 无限时域 + 线性",
            "children": []
          },
          {
            "text": "有约束",
            "children": []
          }
        ]
      },
      {
        "text": "卡尔曼滤波",
        "children": [
          {
            "text": "$\\hat{x}_{k",
            "children": []
          },
          {
            "text": "$z_k - H\\hat{x}_{k",
            "children": []
          },
          {
            "text": "更新（融合）",
            "children": []
          }
        ]
      },
      {
        "text": "扩展卡尔曼滤波",
        "children": [
          {
            "text": "拖住估计值，看那条被掰直的切线",
            "children": []
          },
          {
            "text": "非线性观测的一步 EKF",
            "children": []
          }
        ]
      },
      {
        "text": "非线性与自适应控制：当线性化不够用",
        "children": [
          {
            "text": "向量场与输出",
            "children": []
          },
          {
            "text": "相对阶",
            "children": []
          },
          {
            "text": "Lie 导数",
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

1. [开环与闭环：反馈让误差变成燃料](./10-open-loop-closed-loop.md)——定速巡航把目标设成 90 km/h；
2. [状态空间：把动力学装进矩阵](./20-state-space-model.md)——水厂有两级水箱：泵把水打进高位箱 A，A 满了溢流到低位箱 B，用户从 B 取水；
3. [特征值判决书：稳定性与相图](./30-stability-eigenvalues.md)——把扫帚倒立在指尖：稍一歪就倒，怎么扶都白搭；
4. [PID 控制：三股力量的分工](./40-pid-control.md)——第 10 课的定速巡航留下了悬案：比例反馈只能把上坡掉速压小，压不到零；
5. [可控性与可观性](./50-controllability-observability.md)——不是每个状态都能被打到，也不是每个内部都看得清；
6. [Lyapunov 稳定性直觉](./60-lyapunov-stability.md)——给系统找一座只能往低处滚的山；
7. [Pontryagin 极大值原理：最优控制的另一半地图](./65-pontryagin.md)——推进器只有全速前进和全速后退两档，最短时间停车怎么踩？控制被关进硬上限的笼子，微积分让位给极大值原理；
8. [LQR 与最优控制](./70-lqr-optimal-control.md)——省力和舒服之间的黄金分割；
9. [鲁棒性与扰动抑制](./80-robust-disturbance.md)——模型永远不准，但控制器可以不那么挑；
10. [模型预测控制 MPC](./85-model-predictive-control.md)——像下棋一样想三步只走一步：每个周期在有限时域里解带约束的优化，走完第一步再重新规划；
11. [卡尔曼滤波](./87-kalman-filter.md)——用预测和观测融合两类不完美信息；
12. [扩展卡尔曼滤波](./88-extended-kalman-filter.md)——在当前工作点把非线性系统局部线性化；
13. [非线性与自适应控制](./90-nonlinear-adaptive.md)——线性化只在平衡点附近管用，大范围靠反馈线性化、滑模与自适应顶住。

## 前置回望

第 22 章的 ODE、平衡点和稳定性给出动态对象；第 11 章的矩阵语言负责把动力学记账，第 21 章的特征值与最小二乘支撑稳定性判决和系统辨识。

## 交互形态

已落地（随全章十三课上线）：

- 定速巡航的闭环响应曲线（第 10 课，plot 组件）；
- 双水箱状态矩阵的单步推演（第 20 课，matrix 组件）；
- 相图速度场与不变方向判决书（第 30 课，phase-portrait 组件）；
- 纯 P 反馈稳态误差随增益变化曲线（第 40 课，plot 组件）；
- 可控疆域张成图景与可控可观四联体检（第 50 课，span-space 组件 + numpy 浮窗体检）；
- 候选函数地形正定性体检与能量单调掉分验收（第 60 课，quadratic-form 组件 + 欧拉仿真）；
- 协态鞍点相图与 bang-bang 最短时间轨迹复现（第 65 课，phase-portrait 组件 + 浮窗 Python 判题）；
- LQR 比价一维速写曲线与 Riccati 迭代三档对照实验（第 70 课，plot 组件 + numpy 浮窗迭代）；
- 灵敏度水床双曲线与阵风下 P/PI 对照实录（第 80 课，plot 组件 + 浮窗仿真）；
- MPC 滚动时域重规划演示与无约束求解手推（第 85 课，plot 组件 + 浮窗 Python 判题）；
- 卡尔曼滤波的预测—观测融合曲线（第 87 课，plot 组件 + numpy 浮窗实验）；
- 扩展卡尔曼滤波的局部 Jacobian 更新（第 88 课，浮窗 Python 判题）；
- 倒立摆线性化的鞍点相图与滑模抖振对比（第 90 课，phase-portrait 组件 + 浮窗滑模/自适应仿真）；
- 十三课均配判题式练习与浮窗 Python 手推。

仍在规划清单的进阶实验室：

- 小车倒立摆反馈实验室；
- LQR 权衡曲面（本版先以一维比价曲线替代）。

:::note[生产状态]

本章十三门课全部上线：开环/闭环 → 状态空间 → 特征值判决 → PID → 可控性与可观性 → Lyapunov 直觉 → Pontryagin 极大值原理 → LQR 最优控制 → 鲁棒性与扰动抑制 → 模型预测控制 → 卡尔曼滤波 → 扩展卡尔曼滤波 → 非线性与自适应控制。想继续把故事推向更大的工程舞台（观测器、奈奎斯特判据、最优调度、人机边界），下一站是第 60 章工程控制论。

:::

## 实战挑战 · 定速巡航的 PID 记账表

真实车辆的巡航控制器每隔一小段时间做一次决策。情境原创（经典控制教材题型）：目标车速 90 km/h，一段缓上坡让速度偏差（误差）逐拍记录为 6 → 3 → 1 km/h。控制器参数：比例增益 $K_p = 5$、积分增益 $K_i = 0.5$、微分增益 $K_d = 2$，决策间隔 $\Delta t = 2$ 秒。离散 PID 公式：

$$u = K_p\,e + K_i \times (\text{误差和}) \times \Delta t + K_d \times \frac{e_{\text{本拍}} - e_{\text{上拍}}}{\Delta t}$$

约定：第一拍没有"上一拍"，微分项记 0。请算出三拍各自的油门指令 $u_1, u_2, u_3$。第一拍已示范：

```exercise
# @title: 实战挑战：给巡航控制器记三笔 PID 账
# @check: 36.0
# @check: 21.0
# @check: 13.0
# @hint: 积分项 = 累计误差 × Ki × Δt；微分项 = （本拍误差 − 上拍误差）÷ Δt × Kd，误差在缩小所以微分为负；Ki=0.5 是小数，结果会带一位 .0。
kp = 5     # 比例增益
ki = 0.5   # 积分增益
kd = 2     # 微分增益
dt = 2     # 决策间隔（秒）

# 第一拍：误差 6，累计误差 6，无历史 → 微分项 0（已示范）
e1 = 6
print(kp * e1 + ki * e1 * dt)

# 第二拍：误差 3，累计误差 6+3=9，上一拍误差 6
e2 = 3
sum_e2 = 9
prev_e2 = 6
print()    # ← 补上第二拍油门指令

# 第三拍：误差 1，累计误差 6+3+1=10，上一拍误差 3
e3 = 1
sum_e3 = 10
prev_e3 = 3
print()    # ← 补上第三拍油门指令
```

```quiz
误差一路缩小到接近零时，三股力量各自在做什么？
- P 和 I 都在加油门，D 在踩刹车 [*]
- 三项全在踩刹车，因为误差快没了
- 只有 I 在工作，P 和 D 已经下班
? 误差为正说明还偏慢：P 继续补油、I 因历史欠账继续加码，而 D 看到"误差在快速缩小"会给出负修正提前收油——三者方向不同正是分工。
```

<details>
<summary>点开查看逐步解答</summary>

**第一拍（示范）**：$u_1 = 5\times6 + 0.5\times6\times2 + 0 = 30 + 6 = 36$。

**第二拍**：
1. 比例项 $5\times3 = 15$；
2. 积分项 $0.5\times9\times2 = 9$；
3. 微分项 $2\times\dfrac{3-6}{2} = -3$；
4. 合计 $u_2 = 15 + 9 - 3 = 21$。

**第三拍**：
1. 比例项 $5\times1 = 5$；
2. 积分项 $0.5\times10\times2 = 10$；
3. 微分项 $2\times\dfrac{1-3}{2} = -2$；
4. 合计 $u_3 = 5 + 10 - 2 = 13$。

读表：比例项随误差衰减，积分项因历史欠账仍在加码，微分项一路负值提前刹车——第 40 课仿真里"清误差但不冲头"的手感，就是这三列数字的合奏。
</details>

深入原理：[开环与闭环](./10-open-loop-closed-loop.md)（误差从哪来）、[PID 控制](./40-pid-control.md)（三参数如何配伍）。

## 工程大题 · 四旋翼高度通道的稳定性验收

一台四旋翼在悬停附近做了高度通道系统辨识。采样周期为 0.05 秒，状态取 $x=(\Delta h,\Delta v)$：高度误差（正数表示低于目标）和竖直速度。设计后的闭环差分模型为

$$x_{k+1}=\begin{bmatrix}0.84 & 0.04\\ -0.30 & 0.62\end{bmatrix}x_k$$

飞控验收要求：每个离散特征值的模都小于 1，否则不能进入外场试飞。请算出闭环矩阵的迹、行列式、两个特征值和稳定判决。

```exercise
# @title: 工程大题：四旋翼高度通道能否放行
# @check: 1.46
# @check: 0.53
# @check: 0.74
# @check: 0.72
# @check: True
# @hint: 迹是主对角线之和；行列式是 ad-bc，不是 ac-bd。复判时看两个特征值的模是否都小于 1。
a, b, c, d = 0.84, 0.04, -0.30, 0.62
import math  # sqrt：开平方，用来解特征方程

tr = a + c                     # ← 问题在这：迹拿错了第二个对角元
det = a * c - b * d            # ← 行列式公式也用错了位置
disc = math.sqrt(tr * tr - 4 * det)
lam1 = (tr + disc) / 2
lam2 = (tr - disc) / 2
stable = abs(lam1) < 1 and abs(lam2) < 1

print(round(tr, 2))
print(round(det, 2))
print(round(lam1, 2))
print(round(lam2, 2))
print(stable)
```

<details>
<summary>点开查看逐步解答</summary>

$\tau=0.84+0.62=1.46$；
$\Delta=0.84\times0.62-0.04\times(-0.30)=0.5208+0.0120=0.5328$。

特征方程 $\lambda^2-1.46\lambda+0.5328=0$ 的判别式是
$1.46^2-4\times0.5328=2.1316-2.1312=0.0004$，所以
$\lambda_{1,2}=(1.46\pm0.02)/2=0.74,\ 0.72$。

两个模都小于 1，高度误差和速度模态都会衰减，`stable=True` 可以放行。这个例子也说明“闭环”很关键：开环的高度通道常有一个接近积分器的慢模态，反馈才把它搬进单位圆内。
</details>
