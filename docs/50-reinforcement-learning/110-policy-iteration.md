---
title: 策略迭代
lesson_id: rl/policy-iteration
prereqs:
  - rl/bellman-optimality
volume: 5
layer: L11
track:
  - optimization-control
stage: research-elective
difficulty: 5
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - policy-iteration
applications:
  - gridworld-navigation
  - inventory-planning
exits:
  - engineering
  - data-ai
---

# 策略迭代

## 1. 开场钩子

教练先看一套战术能拿多少分，再针对弱点改一套战术；改完继续评估。策略迭代就是“评估—改进”的两个舞步反复交替。

## 2. 直觉解释

策略迭代有两半：

1. **策略评估**：固定当前策略，解 Bellman 期望方程，得到 $V^\pi$；
2. **策略改进**：在每个状态看看有没有动作的 $Q^\pi(s,a)$ 大于当前 $V^\pi(s)$，有就换。

只要改进存在，新策略不会更差。有限表格 MDP 通常在有限轮内停止改进。

## 3. 正式定义

策略改进规则：

$$\pi'(s)\in\arg\max_a\sum_{s'}P(s'\mid s,a)\left[R(s,a,s')+\gamma V^\pi(s')\right].$$

若对所有 $s$ 都有 $\pi'(s)=\pi(s)$，则当前策略已最优。

## 4. 分步例题

一行三格，动作左右，$\gamma=0.9$：

1. 初始策略全部向左；
2. 评估后发现多数状态远离奖励；
3. 用 $r+\gamma V$ 检查向右；
4. 中间格的向右 backup 更大，先改进为向右；再评估后，左侧的向右 backup 也更大，于是两个非终点状态都向右；
5. 再评估新策略，若无动作可改进，算法结束。

## 5. 动手实验

### 实验 1（网页）：评估 → 改进，箭头一根根扶正

```lab
{
  "type": "rl-policy-flip",
  "title": "策略迭代：箭头什么时候翻转",
  "gamma": 0.9,
  "grid": 4
}
```

怎么玩：初始策略全向上（箭头都朝上）。点“单步 ▶”做一次**策略评估**扫描——格子里跳的是 $V^{\pi}(s)$，箭头一动不动；评估到 $\Delta<10^{-5}$ 后点“改进 ⤴”，每个格子重新算四遍 $Q(s,a)=r+\gamma V(s')$ 取最大，翻转的箭头会亮绿圈并写进“本轮翻转”。点某个格子（比如中间那格），右栏会画出它的四条 Q 值柱与当前 $V$ 的虚线：**改进就是“把箭头挪到虚线右边那根柱子”**。点“自动”看完整循环，直到某一轮“翻转 0 格”——策略满足 Bellman 最优方程，算法停。把 γ 拖到 0.5，价值渗得更短，箭头收敛得更早。

### 实验 2（python，深入）：三格世界的策略迭代

下面的三格世界显式执行最多 10 轮外循环，每轮内部最多 50 次评估扫描。

```python title="三格世界的策略迭代"
GAMMA = 0.9                 # 折扣因子
MAX_OUTER = 10              # 最大策略迭代轮数
MAX_EVAL = 50               # 每轮最大评估扫描数
n_states = 3                # 格子数

def reward_for(next_state):          # 到达终点时给奖励
    return 1 if next_state == 2 else 0

def transition(s, action):           # action: 0 左，1 右
    if action == 0:
        return max(0, s - 1)
    return min(2, s + 1)

policy = [0] * n_states              # 初始全向左
v = [0.0] * n_states            # 同样建一张全零价值表

for outer in range(MAX_OUTER):
    for _ in range(MAX_EVAL):        # 下划线表示不用循环变量
        old_v = v[:]
        for s in range(n_states - 1):
            ns = transition(s, policy[s])
            v[s] = reward_for(ns) + GAMMA * old_v[ns]

    changed = False                  # 标记本轮是否发生策略改进
    for s in range(n_states - 1):
        backups = []
        for a in [0, 1]:
            ns = transition(s, a)
            backups.append(reward_for(ns) + GAMMA * v[ns])
        best = backups.index(max(backups))
        if best != policy[s]:
            policy[s] = best
            changed = True
    print("outer", outer + 1, "value", [round(x, 4) for x in v], "policy", policy)
    if not changed:
        break
```

:::warning[常见误区]

- 你以为每次都要精确解评估，截断的 modified policy iteration 常够用。
- 你以为策略改进一定立刻改变所有箭头，很多状态本来已指向正确方向。
- 你以为终止条件是价值等于 0，实际是没有动作能改进当前策略。

:::

## 6. 练习

```exercise
# @title: 实现策略改进判断
# @check: 改进
# @hint: 如果任一动作的 backup 高于当前状态价值，就应该改进。
q_left = 1.2
q_right = 1.8
current_v = 1.2
verdict = "不变"
# 学生应根据 q_left/q_right 与 current_v 比较，把 verdict 改成 “改进”
print(verdict)
```

<details><summary>点开查看逐步解答</summary>

右侧动作的 $Q=1.8>1.2$，说明存在严格更好的动作。代码可用 `if q_right > current_v: verdict="改进"`。

</details>

## 7. 选读证明

<details><summary>选读：策略改进定理</summary>

设 $\pi'$ 由 $V^\pi$ 的贪心规则产生。对每个 $s$ 有 $Q^\pi(s,\pi'(s))\ge V^\pi(s)$。展开递推并对时间归纳，得到 $V^{\pi'}(s)\ge V^\pi(s)$。若处处相等且无改进动作，则满足 Bellman 最优方程。

</details>

```quiz
在表格 MDP 上跑策略迭代，某一轮改进后所有状态的箭头都没有变化。接下来最应该做什么？
- 继续评估，因为价值还没收敛到 0
- 停止：π 已满足 Bellman 最优方程，就是最优策略 [*]
- 把 γ 调大再重跑，防止停在局部最优
- 强制随机改一个动作，让循环继续转起来
? 没有动作的 Q 超过当前 V 时，π 已满足 Bellman 最优方程，策略迭代收敛到最优而不是局部最优。最容易误选的是第一条：价值等于 0 不是终止条件，评估到不动点只是为了给改进提供依据。
```

## 8. 下一站

策略迭代先完整评估再改进。价值迭代把两者压得更紧：每扫一遍就直接朝最优价值收缩。

→ [价值迭代](./120-value-iteration.md)
