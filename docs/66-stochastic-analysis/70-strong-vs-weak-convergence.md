---
title: 强收敛与弱收敛选讲
lesson_id: stochastic-analysis/strong-vs-weak-convergence
prereqs:
  - stochastic-analysis/sde-euler-maruyama
volume: 5
layer: L9
track:
  - probability-statistics
  - scientific-computing
stage: research-elective
difficulty: 5
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - strong-convergence-order
  - weak-convergence-order
applications:
  - option-pricing-simulation
  - climate-ensemble-average
exits:
  - stochastic-analysis
---

# 强收敛与弱收敛选讲

## 1. 从一个场景开始

两家天气预报台在打擂台。甲台的招牌战绩是：随机抽一天对比，它报的逐小时气温曲线几乎和实测重合——**具体到某一条历史轨迹都贴得准**。乙台的长项则是：长期来看，它估的"七月中旬平均气温"极少失手——**要的是总量级的平均，不在乎单日剧情**。哪个更好？问题问错了：它们测的是两种不同的忠诚。数值解 SDE 也面对同一场拷问——本课就是那台用来给格式称重的天平，你会发现同一台 Euler-Maruyama 机器，在两杆秤上的读数竟然差出一整个数量级。

## 2. 直觉解释

**核心直觉：贴身跟踪是"强"，平均到位是"弱"；用途决定买哪一种。**

| 指标 | 提问方式 | 数学表达 | 适用场景 |
| --- | --- | --- | --- |
| 强收敛 | 单条路径级有多像？ | $\operatorname{E}\,\lvert X_T-\hat{X}_T\rvert^2$ 的方根 | 轨迹追踪、控制、filtering |
| 弱收敛 | 统计总量算得准吗？ | $\lvert\operatorname{E}f(X_T)-\operatorname{E}f(\hat{X}_T)\rvert$ | 定价、期望、稳态统计 |

两件常识帮你建立方位感：其一，路径贴合太好了自然平均也差不了——**强收敛推出弱收敛**（对足够正则的测试函数，如有界连续或满足增长条件的连续函数；反过来不成立）；其二，欧式期权定价只要终点价的期望（弱的事），而风险敞口模拟关心整条最坏路径（强的事）。所以市面上无数论文里"Euler-Maruyama 收敛阶为 $\tfrac12$"与另一批论文里的"$1$"并不打架——前者谈强、后者谈弱。

## 3. 正式定义

设步长 $\Delta t_j=\tfrac{T}{N_j}$ 且 $N_{j+1}/N_j$ 固定。若存在 $C>0$：

$$\text{强：}\quad \Bigl(\operatorname{E}\lvert X_T-X_T^{(\Delta)}\rvert^{2}\Bigr)^{1/2}\le C\,\Delta t^{\alpha}\qquad\qquad \text{弱：}\quad \bigl\lvert\operatorname{E}f(X_T)-\operatorname{E}f(X_T^{(\Delta)})\bigr\rvert\le C\,\Delta t^{\beta}$$

则称格式的强阶为 $\alpha$、弱阶为 $\beta$。

| 符号 | 含义 |
| --- | --- |
| $X_T^{(\Delta)}$ | 步长 $\Delta t$ 下 EM 格式的终点 |
| $\operatorname{E}\lvert\cdot\rvert^2$ 开根 | 全体路径的平均平方误差——一杆秤读一个数 |
| 测试函数 $f$ | 你真正关心的统计量（例如收益封顶 $f(x)=(x-K)^+$）；弱阶允许对一类 $f$ 成立 |

在系数 Lipschitz、线性增长且测试函数足够光滑（如有界、各阶导数多项式增长）的条件下，Euler–Maruyama 的一般结论是 $\alpha=\tfrac12$、$\beta=1$（加性噪声等特殊情形强阶可以更高）。上一课埋的伏笔在此兑现：噪声的振幅天生按 $\sqrt{\Delta t}$ 出手，盯单条轨迹时你逃不开这份粗粝；但翻到平均值那边，上下乱蹦的正负误差互相抵消，账面立刻体面起来。

## 4. 分步例题

**问**：某格式跑出两档终点均方根误差：$\Delta t=0.01$ 时 RMSE $=0.1200$；加密一倍（$\Delta t=0.005$）得 RMSE $=0.0600$。它是几阶的好手？若第二档换成 $0.0849$ 呢？

1. 网格比 $=2$，误差比 $=0.12/0.06=2$。恰好每次翻倍——线性缩放，判定：$\alpha=1$；
2. 若误差比是 $2/\sqrt{2}\approx1.414$（即 $0.12$ 对 $0.0849$）：这是"除以根号二"的节奏，判定：$\alpha=\tfrac12$；
3. 读法口诀：网格加倍、误差减半的是一阶；网格加倍、误差只缩小约三成的是半阶；
4. 应用一句：遇到后半种格式却预期前半种的精度，你就把网格加密量低估了四倍——预算就是这么超支的。

## 5. 动手实验

先两条曲线对眼，再上机用 GBM 靶场实测。

### 实验 0（viz）：网格加倍，误差减半还是一阶、只缩三成是半阶

横轴是网格加密倍数 $m$（相对最粗那一档），纵轴是误差。实线是一阶 $0.12/m$，虚线是半阶 $0.12/\sqrt{m}$。

```viz
{
  "type": "plot",
  "title": "两种阶数的收敛速度：一阶 0.12/m 与半阶 0.12/sqrt(m)",
  "expr": "0.12/x",
  "expr2": "0.12/sqrt(x)",
  "xmin": 1,
  "xmax": 16,
  "label": "一阶 alpha=1",
  "label2": "半阶 alpha=1/2"
}
```

两条线在 $m=1$ 处同起于 $0.120000$，之后立刻分家：$m=2$ 时一阶已经降到 $0.060000$（正好减半），半阶只到 $0.084853$（缩了约三成）；$m=4$ 是 $0.030000$ 对 $0.060000$，$m=8$ 是 $0.015000$ 对 $0.042426$，$m=16$ 是 $0.007500$ 对 $0.030000$。**看横轴每翻倍时纵轴缩多少，就是例题那句口诀的全部内容**——比值 $2$ 判一阶，比值 $\sqrt{2}\approx1.414$ 判半阶。两条线的间距随 $m$ 一路拉开，这正是"把半阶格式当一阶用"会让预算超支四倍的原因：要把误差压到同一档，半阶格式得把网格加密四倍（例如压到 $0.03$，一阶只要 $m=4$，半阶要 $m=16$）。下面实验 1 的表格读数就是这条虚线的实测版。

### 实验 1（python）：GBM 靶场，两杆秤分头称

用已知真解的 GBM 当靶场（上一课的显式解直接当裁判），两杆秤同时上机：强秤抽多条路径求 RMS 误差，弱秤只比较终端均值。参数与上一课一致（$\mu=0.08$、$\sigma=0.2$、$T=1$、$S_0=100$）。

```python title="GBM 靶场：两杆秤分头称"
import random                     # 标准库随机模块；seed 固定保证可复现
import numpy as np                # 数值库：exp、sqrt、mean 都在这里

random.seed(77)
s0, mu, sig, T = 100.0, 0.08, 0.2, 1.0
paths_per_grid = 400              # 每档格子抽多少条路径

def em_terminal(dt, zs):          # 一条 GBM 的 EM 终点价，用外部给好的增量
    x = s0
    n = int(round(T / dt))
    for k in range(n):
        x = x * (1.0 + mu * dt + sig * (dt ** 0.5) * zs[k])   # 朴素 EM：扩散系数 ∝ s 不随状态变
    return x

def truth(zs, dt):                # 显式解裁判，吃同一串增量
    """强收敛比较的是「同一条布朗路径上，数值解与真解差多少」，
    所以两者必须用**同一串**随机数。若各自 random.gauss 抽一个新的，
    减出来的东西方差是解析解的两倍、且与 dt 无关，表格根本不会收敛。"""
    # n 段独立增量各乘 √dt 后求和：方差 = dt·n = T，才是 T 时刻的布朗运动
    W = (dt ** 0.5) * float(np.sum(zs))
    return s0 * np.exp((mu - 0.5 * sig * sig) * T + sig * W)

print("dt       强尺(RMS)     弱尺(解析)")
for dt in [0.05, 0.025, 0.0125]:
    errs = []
    n = int(round(T / dt))
    for i in range(paths_per_grid):
        zs = [random.gauss(0.0, 1.0) for _ in range(n)]   # 同一条路径的增量，两边共用
        errs.append(em_terminal(dt, zs) - truth(zs, dt))  # 同抽签配对的路径级偏差
    rms = np.sqrt(np.mean(np.square(errs)))   # square 平方后 mean 平均再开方
    # 弱尺没法用这几百条路径"测"出来：EM 的弱误差只有 1e-2 量级，
    # 而 400 条路径的均值标准误 ≈ 0.5，噪声比信号大 50 倍。
    # 一期的 EM 终点均值可以精确算：E[x_T] = S0·(1+μΔt)^n，直接拿它比解析真值。
    em_mean = s0 * (1.0 + mu * dt) ** n
    weak_err = em_mean - s0 * np.exp(mu * T)
    print(str(dt).ljust(9), str(round(float(rms), 3)).ljust(13), round(float(weak_err), 4))
```

读表要点：左侧强尺一栏大体按 $\sqrt{2}$ 相邻缩放（半阶的面相：$0.649\to0.496\to0.357$，相邻比约 $1.31$），右侧弱尺一栏接近相邻减半（一阶的面相：$-0.0173\to-0.0087\to-0.0043$，每次恰好除以 $2$）。抽样噪声会让强尺个别行抖动——加大 `paths_per_grid` 可以让它更稳。

**为什么弱尺要走解析而不是抽样**：EM 的弱误差只有 $10^{-2}$ 量级，而 $400$ 条路径算出的均值标准误约 $0.5$——噪声比信号大五十倍，抽样根本分不出 $0.017$ 与 $0.0087$。这不是偷懒：强阶本来就是「逐路径」的性质，必须抽样；弱阶是「分布」的性质，能用矩精确算就该精确算。两杆秤的用法本来就不一样。

概念自检就靠上面那条双曲线：把「网格翻倍、误差缩多少」这一个比值记住，比记两个希腊字母管用。下一课把这套账搬到密度那一侧，看整群粒子的分布怎么演化。

## 6. 常见误区

:::warning[常见误区]

- **"既然弱阶更高，平时就都说弱阶吧"** —— 措辞必须先声明用的是哪杆秤。对冲误差、最优停止这类路径敏感型问题，弱阶漂亮救不了命。
- **"误差比看起来接近 2 或 1.41 就能定案"** —— 单点抽样有噪声。规范做法是多档网格连看趋势，或固定种子做配对试验（上文代码正是这么干的）。
- **"强收敛必然意味着每条模拟路径都有意义"** —— 强阶说的是统计意义上的平均贴近，不是给你制造"第 42 号路径从此代表现实"的许诺。

:::

## 7. 练习

写一个"阶数预测器"，按公式 $\text{error}=C\,\Delta t^{p}$ 给出不同合同下的理论读数。初始代码把幂次安错了部位——修好并通过检查：

```exercise
# @title: 阶数预测器：别把幂装错位置
# @check: 1.0
# @check: 0.001
# @check: 0.5
# @hint: 合同形态是 C·Δt^p：常数 C 只是音量旋钮，Δt 才该被送上 p 次方的舞台。
import numpy as np    # sqrt 开平方

def predicted_strong(C, dt):
    return C ** 0.5 * dt        # ← 幂次跑到常数头上去了

def predicted_weak(C, dt):
    return C * dt               # 弱阶合同默认 p = 1

print(round(predicted_strong(2.0, 0.25), 3))
print(round(predicted_weak(1.0, 0.001), 4))
print(round(predicted_strong(2.0, 0.0625), 3))
```

<details>
<summary>点开查看逐步解答</summary>

```python
def predicted_strong(C, dt):
    return C * dt ** 0.5        # 强阶合同 p = 1/2：误差 ~ C·√Δt

def predicted_weak(C, dt):
    return C * dt               # 弱阶合同 p = 1：误差 ~ C·Δt

print(round(predicted_strong(2.0, 0.25), 3))     # 2×0.5   = 1.0
print(round(predicted_weak(1.0, 0.001), 4))      # 1×0.001 = 0.001
print(round(predicted_strong(2.0, 0.0625), 3))   # 2×0.25  = 0.5
```

第三条检查故意让你亲眼看半阶的代价：想从 $1.0$ 的误差压到 $0.5$，一阶格式只需把格子减半，半阶格式却要把格子砍成四分之一（$\Delta t$ 从 $0.25$ 降到 $0.0625$，正好除 4；误差 $\propto\sqrt{\Delta t}$，所以只降到一半）。预测器在手，实验预算不再拍脑袋。

</details>

```quiz
你的任务是为欧式看涨期权定价，只需要终端价格的一个期望值。哪杆秤是合适的验收标准？
- 强收敛阶
- 弱收敛阶 [*]
- 必须两者都达到最高才算合格
? 定价的原命题是 E[f(S_T)] 这个数本身；路径中段长得像不像毫无价值。所以弱阶（EM 达 1 阶）正是为这类任务量身定做的秤。
```

```quiz
同一个 Euler-Maruyama 格式，为何文献里既有"收敛阶 1/2"又有"收敛阶 1"的说法？
- 其中一方算错了
- 两处说的不是同一杆秤：1/2 是强阶、1 是弱阶 [*]
- 说法取决于编程语言
? 半阶的出处是单条路径级误差受噪声配速拖累；一阶的出处是平均意义下正负误差相互抵消。声明结论时补上"强/弱"两个字，一切之争烟消云散。
```

## 8. 选读证明：为什么"平均一下"白赚半个阶

<details>
<summary>选读：抵消机制的两行账</summary>

关键是把弱误差按增量展开并逐项记账。令终局函数 $f$ 光滑，路径级差值为

$$f(X_T^{(\Delta)})-f(X_T)\approx f'(X_T)\,(X_T^{(\Delta)}-X_T)+\frac12 f''\,(\cdots)^2+\cdots$$

取期望后，首项的关键在于 $\operatorname{E}[f'(X_T)(X^{(\Delta)}-X)]$ 的结构：把两者的差异逐步回溯到各段噪声增量的矩缺口。噪声的一段贡献形如

$$\sigma\sqrt{\Delta t}\,\Delta W\quad\text{与}\quad (\Delta B)^2-\Delta t,$$

前者对期望贡献为零（奇数矩消失），后者尺寸 $\Delta t$ 但**其影响经由二阶项进入账本后恰与 Itō 修正精妙相消**。于是留给弱误差的主导项只剩漂移侧的 $O(\Delta t)$ 缺口——阶数凭空抬升一级。

而强误差之所以享受不到这个福利，是因为它的判据卡在最不走运的那批路径上：RMS 把每一家的平方都收进账本，符号相反的两笔无法互相注销，于是半阶的噪声底噪原样浮现在天平上。Milstein 格式往格式里添 $\tfrac12\sigma\sigma'\bigl[(\Delta B)^2-\Delta t\bigr]$ 这一勺，等价于手工替强尺度付清了那笔二阶欠款——强阶升到 $1$。整条逻辑链的抵押物，仍然是那本二次变差的存折。

</details>

## 9. 下一站

单条路径说完了，是时候换一群粒子全体登台——[Fokker-Planck 方程](./80-fokker-planck.md)：看密度云如何沿着人群的整体命运流动。
