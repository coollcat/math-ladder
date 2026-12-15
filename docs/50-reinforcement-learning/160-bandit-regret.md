---
title: 多臂老虎机与 regret 预告
lesson_id: rl/bandit-regret
prereqs:
  - rl/epsilon-greedy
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
  - multi-armed-bandit
  - regret
applications:
  - ab-testing
  - clinical-trial-design
exits:
  - data-ai
  - research
---

# 多臂老虎机与 regret 预告

## 1. 开场钩子

医院要在两种疗法间分配病人，广告系统要在多个素材间分配曝光。没有状态转移，只有“选哪个臂”的困境：早知道哪个好很重要，但试验本身也有代价。

## 2. 直觉解释

多臂老虎机去掉 MDP 的状态转移：每拉一根臂只得到一次奖励。核心矛盾变成探索与利用。

Regret 衡量“如果一开始就拉最佳臂”和“算法实际所得”的差距。好的算法让总 regret 随时间增长得很慢，而不是线性落后。

## 3. 正式定义

设臂 $a$ 的期望奖励为 $\mu_a$，最优值为：

$$\mu^*=\max_a\mu_a.$$

前 $T$ 步的 pseudo-regret 为：

$$\mathbb E[\text{Regret}_T]=T\mu^*-\mathbb E\left[\sum_{t=1}^{T}\mu_{A_t}\right].$$

也可写成 $\sum_a\Delta_a\mathbb E[N_T(a)]$，其中 $\Delta_a=\mu^*-\mu_a$。

## 4. 分步例题

三根臂的真实均值是 0.2、0.5、0.6：

1. 最佳均值是 0.6；
2. 若 100 次全拉第二臂，得期望 50；
3. 理想可得 60；
4. regret 为 10；
5. 若前 20 次探索后锁定第三臂，regret 通常远小于 10。

## 5. 动手实验

### 实验 1（网页）：两条 regret 曲线，同一台老虎机

```lab
{
  "type": "rl-bandit-regret",
  "title": "ε-greedy vs UCB1：同一串随机数，两条后悔曲线",
  "epsilon": 0.1,
  "c": 1.0,
  "horizon": 1200
}
```

怎么玩：三根臂的真实均值 0.25 / 0.45 / 0.65，两条策略共用同一条随机数流（共同随机数只减小对照的方差，差别仍主要来自决策规则，但单次运行仍有抽样波动）。横轴是轮数，纵轴是累积 regret——那条浅色的直线是“一直拉最差臂”的参照线，斜率就是“每轮固定亏多少”。ε-greedy 前期更抖（探索是随机的），UCB1 的曲线往往更贴底部。**把 c 拖到 0，UCB1 立刻退化成纯贪心**，曲线陡成一条几乎直的斜线（斜率 ≈ 0.4）——因为它一旦落在非最优的臂上就不再回头，这一步要亲眼看到（本组参数下 c=0 的「最优臂占比」读数是 0%，regret 一路涨到 479.4，而同一局 ε-greedy 只丢 26.0）。

往反方向拖也值得看一眼：c 调大等于把「没试过」的奖励抬高，探索变贪、收敛变慢——c 拖到 1.5 时 UCB1 丢 59.6，已经比 ε-greedy 还多。所以 c 不是越大越保险。

补一句诚实的提醒：c=0 到底会不会真的锁错臂，取决于运气。换一批随机种子，多数情况下 c=0 反而更快咬住最优臂、regret 最低；只有像本页这样恰好锁在最差臂上，才会一路错到底。这正是「探索不足的代价是**方差大**」的具体形状——不是每次都很惨，而是偶尔惨到没有回头路。被拉次数画在柱内（柱内数字 = 被拉次数），不在读数条里。

### 实验 2（python，深入）：纯贪心 vs 带探索

下面比较纯贪心和带探索的策略。所有轮数硬编码，随机种子固定。

```python title="教学规模 bandit regret"
import random  # 抽样臂奖励

random.seed(160)                  # 固定随机种子
HORIZON = 1200                    # 最大时间步
mus = [0.25, 0.45, 0.65]          # 三根臂真实均值
optimal = max(mus)

def run(policy_name):             # policy_name 只用于标签
    counts = [0] * len(mus)
    sums = [0.0] * len(mus)
    total_reward = 0.0
    def empirical_best():         # 用均值而不是累计和比较老虎机
        values = [
            sums[i] / counts[i] if counts[i] else -float("inf")  # -float("inf") 是负无穷：没试过的臂先当最差
            for i in range(len(mus))
        ]
        return values.index(max(values))

    for t in range(HORIZON):
        if policy_name == "greedy":
            a = empirical_best()          # 没试过的臂先当最差，纯贪心一轮选中后便不再换臂
        else:
            if t < 30 or random.random() < 0.08:
                a = random.randrange(len(mus))
            else:
                a = empirical_best()
        r = 1 if random.random() < mus[a] else 0
        counts[a] += 1
        sums[a] += r
        total_reward += r
    return total_reward, counts

for name in ["greedy", "explore"]:
    reward, counts = run(name)
    print(name, "reward", reward,
          "sample regret", round(HORIZON * optimal - reward, 2),
          "counts", counts)
```

:::warning[常见误区]

- 你以为一次模拟的样本 regret 就是理论期望 regret，前者只是后者的噪声估计。
- 你以为多臂老虎机就是简化 RL，它是无状态特例，也是探索理论的清晰入口。
- 你以为平均样本最高就能直接上线，还要考虑置信度、变化环境和商业约束。

:::

## 6. 练习

```exercise
# @title: 计算简单 regret
# @check: 30.0
# @hint: 最优均值乘次数，减去实际均值乘次数。
mu_best = 0.75
mu_chosen = 0.5
n_pulls = 120
regret = 0.0  # 学生应写成 (mu_best-mu_chosen)*n_pulls
print(regret)
```

<details><summary>点开查看逐步解答</summary>

理想收益为 $120\times0.75=90$，实际期望收益为 $120\times0.5=60$，regret 为 30。也可以直接用 $(0.75-0.5)\times120$。

</details>

## 7. 选读预告

UCB1 选择 $\hat\mu_a+c\sqrt{\ln T/N_a}$ 最大的臂；Thompson sampling 为每根臂维护 Beta 分布并从中抽样。两者的共同目标是让探索次数集中在真正接近最优的臂上。

```quiz
算法 A 的累积 regret 近似线性增长，算法 B 近似对数增长。这说明什么？
- A 更好，因为线性增长说明它在持续探索
- 两者没有区别，因为 regret 最终都趋于无穷
- B 更好：regret 增长越慢，说明探索越快集中到最优臂 [*]
- B 一定从不丢分，因为对数增长有上界
? 好的算法把总 regret 压到亚线性：线性斜率意味着每轮固定亏在次优臂上，而 B 按对数慢下来。最容易误选的是最后一条：对数增长只是慢，B 仍然会丢分。
```

## 8. 下一站

接下来从逐格 Q 表转向直接优化策略本身：REINFORCE。

→ [REINFORCE 策略梯度](./170-reinforce.md)
