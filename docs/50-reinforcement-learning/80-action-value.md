---
title: 动作价值函数 Q
lesson_id: rl/action-value
prereqs:
  - rl/state-value
volume: 5
layer: L11
track:
  - optimization-control
stage: research-elective
difficulty: 4
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - action-value-function
applications:
  - ad-selection
  - robot-gait
exits:
  - data-ai
---

# 动作价值函数 Q

## 1. 开场钩子

导航软件不只评估“你在市中心”，还要比较“从市中心开车”“从市中心步行”。前者像状态价值，后者像动作价值 Q。

## 2. 直觉解释

$Q^\pi(s,a)$ 回答：**在状态 $s$ 先执行动作 $a$，之后再按策略 $\pi$ 行动，长期折扣回报的期望是多少？**

注意“先”字。Q 不是动作的单独得分，而是把这一个强制动作放进整条未来轨迹里评估。

## 3. 正式定义

给定策略 $\pi$：

$$Q^\pi(s,a)=\mathbb E_\pi\left[G_t\mid s_t=s,a_t=a\right].$$

两者关系是：

$$V^\pi(s)=\sum_a\pi(a\mid s)Q^\pi(s,a).$$

也就是说，状态价值是把各动作的 Q 按策略概率加权平均。

## 4. 分步例题

状态 $s$ 有左右两个动作：

1. 左：立刻得 1，随后状态价值为 2；
2. 右：立刻得 0，随后状态价值为 5；
3. 取 $\gamma=1$ 的有限例子，$Q(s,\text{左})=1+2=3$；
4. $Q(s,\text{右})=0+5=5$；
5. 若策略以 0.25 概率左、0.75 概率右，则 $V(s)=0.25\times3+0.75\times5=4.5$。

## 5. 动手实验

### 实验 1（网页）：Q 是柱子，V 是那根横线

```lab
{
  "type": "rl-q-surface",
  "title": "Q(s,a) 柱状：V 是 Q 的策略加权平均",
  "piRight": 0.75,
  "gamma": 1.0
}
```

怎么玩：三个状态 × 两个动作 = 六根柱子，柱高就是 $Q(s,a)=r(s,a)+\gamma V(s')$。每个状态顶上那条横线是按当前策略算出的 $V(s)=\sum_a\pi(a|s)Q(s,a)$，白点落在两根柱顶的连线上——它标出“按 0.75 / 0.25 混合”落在哪。拖“策略 π(右)”这根滑块：柱子一根都不动，横线却会在两根柱子之间滑；拖到 1 时横线贴住右柱；只有右动作本身更值钱的状态才有 $V=\max_a Q$（读数里的“贪心动作”会标出哪一格不是）。这就是本课那个等式最直白的样子：**Q 是动作的分数，V 是在当前策略下把分数加权平均**。点“换一组 Q”能换三套小例子（含“即时奖励骗人”的陷阱版），看 Q 的排序怎么反转。

### 实验 2（python，深入）：教学 Q 表与抽样估计

下面维护一张 2 个状态、2 个动作的教学 Q 表，并用有界 rollout 平均估计其中一格。环境完全确定，所以每次回报都一样；但这个平均值是从“低档+加速”出发、8 步截断的折扣回报估计，并不等于表里那一格的初始值 $Q(低档,加速)=0.0$。

```python title="教学 Q 表与抽样估计"
import random  # 抽样动作和环境响应

random.seed(80)                  # 固定随机种子
MAX_EPISODES = 300               # 最大 episode 数
MAX_STEPS = 8                    # 每个 episode 最大步数
states = ["低档", "高档"]
actions = ["省电", "加速"]
q_table = [[1.0, 0.0], [0.0, 3.0]]   # 二维列表当作表格

def choose_greedy(state_idx):         # 选择当前表中较大的动作
    values = q_table[state_idx]
    return values.index(max(values))  # index 返回元素首次出现的位置

def environment(state_idx, action_idx):   # 教学环境的确定性规则
    gain = q_table[state_idx][action_idx]
    next_idx = min(1, state_idx + (1 if action_idx == 1 else 0))
    return next_idx, gain

estimates = []                       # 收集从 低档+加速 开始的回报样本
for ep in range(MAX_EPISODES):
    s, a, g = 0, 1, 0.0              # 强制第一步为 低档+加速
    for t in range(MAX_STEPS):
        s, r = environment(s, a)
        g += (0.9 ** t) * r          # ** 是乘方：第 t 步奖励的权重是折扣因子的 t 次方
        if s == 1 and t > 0:
            a = 1                    # 到高档后继续加速，形成简单策略
        else:
            a = choose_greedy(s)
        if s == 1 and t == MAX_STEPS - 1:
            break
    estimates.append(g)

print("table", q_table)                              # 打印表格自身
print("sampled Q(low, boost)", round(sum(estimates) / len(estimates), 3))  # round 保留三位小数
```

:::warning[常见误区]

- 你以为 Q 就是即时奖励，它还包含之后所有折扣回报。
- 你以为 Q 和 V 是同一个东西，V 平均掉动作选择，Q 先固定第一个动作。
- 你以为最优动作永远让即时奖励最大，延迟收益可能完全反转排序。

:::

## 6. 练习

```exercise
# @title: 从 Q 计算 V
# @check: 4.25
# @hint: 用策略概率给两个动作的 Q 加权平均。
probs = [0.5, 0.5]
qs = [2.0, 6.5]
v = qs[0]  # 学生应完成加权求和
print(v)
```

<details><summary>点开查看逐步解答</summary>

$V(s)=0.5\times2+0.5\times6.5=1+3.25=4.25$。这个公式把“先选动作的价值”汇总成“状态的价值”。

</details>

## 7. 选读证明

<details><summary>选读：全期望公式视角</summary>

对第一个动作使用条件期望：$V^\pi(s)=\sum_a\pi(a\mid s)\mathbb E[G_t\mid s,a]$。括号内正是 $Q^\pi(s,a)$，所以状态价值是 Q 的策略加权平均。

</details>

```quiz
同一个状态 s 下，状态价值 V(s) 与动作价值 Q(s,a) 的关系，下列哪条正确？
- V(s) 就是各动作 Q(s,a) 的最大值
- Q(s,a) 只算即时奖励，V(s) 才算长期回报
- Q(s,a) 等于 V(s) 加上即时奖励，两者只差一步
- V(s) 是按策略概率对各动作 Q(s,a) 的加权平均 [*]
? 全期望公式：V 先按策略抽动作、再取该动作的 Q，所以是加权平均。最容易误选的是第一条：V=max Q 只在策略变成贪心（π(右)=1）时才成立，实验里把滑块拖到底就能看到。
```

## 8. 下一站

有了 V 和 Q，就能写出强化学习的核心递推式：Bellman 方程。

→ [Bellman 期望方程](./90-bellman-expectation.md)
