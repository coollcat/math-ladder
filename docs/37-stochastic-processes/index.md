---
title: 第 37 章 · 随机过程
short: 随机过程
description: 研究随时间演化的不确定性：马尔可夫链、泊松过程和布朗运动入门。
volume: 4
layer: L5
track:
  - probability-statistics
stage: university-core
difficulty: 4
---

# 随机过程

一个随机变量的命运在某一刻就揭晓了；随机过程则是一整条不断分岔的时间线。本章关注状态如何转移、长期会不会稳定，以及微小扰动如何累积成运动。

## 课程路线

主线十五站，按顺序学习：

```lab
{
  "type": "mindmap",
  "title": "随机过程 · 全章导图",
  "root": {
    "text": "随机过程",
    "children": [
      {
        "text": "马尔可夫链：状态与转移",
        "children": [
          {
            "text": "时刻 t 的状态",
            "children": []
          },
          {
            "text": "转移概率",
            "children": []
          },
          {
            "text": "转移矩阵",
            "children": []
          }
        ]
      },
      {
        "text": "多步转移与 Chapman-Kolmogorov",
        "children": [
          {
            "text": "n 步转移概率",
            "children": []
          },
          {
            "text": "对中途站求和",
            "children": []
          },
          {
            "text": "矩阵幂",
            "children": []
          }
        ]
      },
      {
        "text": "平稳分布与遍历性",
        "children": [
          {
            "text": "不动点方程",
            "children": []
          },
          {
            "text": "全连通",
            "children": []
          },
          {
            "text": "无节拍锁",
            "children": []
          }
        ]
      },
      {
        "text": "吸收态：常返、暂过与逃逸时间",
        "children": [
          {
            "text": "吸收条件",
            "children": []
          },
          {
            "text": "吸收概率",
            "children": []
          },
          {
            "text": "期望吸收时间",
            "children": []
          }
        ]
      },
      {
        "text": "PageRank：互联网上的马尔可夫链",
        "children": [
          {
            "text": "出链度",
            "children": []
          },
          {
            "text": "链接矩阵",
            "children": []
          },
          {
            "text": "阻尼系数",
            "children": []
          }
        ]
      },
      {
        "text": "样本路径与有限维分布",
        "children": [
          {
            "text": "基本结果",
            "children": []
          },
          {
            "text": "有限维随机向量",
            "children": []
          },
          {
            "text": "剧照定不了电影",
            "children": []
          }
        ]
      },
      {
        "text": "布朗运动入门",
        "children": [
          {
            "text": "独立增量",
            "children": []
          },
          {
            "text": "正态增量",
            "children": []
          },
          {
            "text": "路径连续",
            "children": []
          }
        ]
      },
      {
        "text": "更新过程：事件反复发生时的节拍",
        "children": [
          {
            "text": "间隔",
            "children": []
          },
          {
            "text": "计数过程",
            "children": []
          },
          {
            "text": "更新函数",
            "children": []
          }
        ]
      },
      {
        "text": "泊松过程与等待时间",
        "children": [
          {
            "text": "平均次数",
            "children": []
          },
          {
            "text": "相邻间隔",
            "children": []
          },
          {
            "text": "无记忆",
            "children": []
          }
        ]
      },
      {
        "text": "连续时间马尔可夫链",
        "children": [
          {
            "text": "Q 矩阵",
            "children": []
          },
          {
            "text": "嵌入链",
            "children": []
          }
        ]
      },
      {
        "text": "隐马尔可夫模型与 Viterbi 解码",
        "children": [
          {
            "text": "初始分布",
            "children": []
          },
          {
            "text": "转移表",
            "children": []
          },
          {
            "text": "发射表",
            "children": []
          }
        ]
      },
      {
        "text": "AR/MA 时间序列模型",
        "children": [
          {
            "text": "天然平稳",
            "children": []
          },
          {
            "text": "AR(p) 模型",
            "children": []
          },
          {
            "text": "MA(q) 模型",
            "children": []
          }
        ]
      },
      {
        "text": "时间序列与平稳性",
        "children": [
          {
            "text": "常数均值",
            "children": []
          },
          {
            "text": "常数方差",
            "children": []
          },
          {
            "text": "滞后",
            "children": []
          }
        ]
      },
      {
        "text": "鞅直觉：公平游戏的账本",
        "children": [
          {
            "text": "信息流",
            "children": []
          },
          {
            "text": "条件期望",
            "children": []
          },
          {
            "text": "上鞅",
            "children": []
          }
        ]
      },
      {
        "text": "GARCH 波动率模型",
        "children": [
          {
            "text": "波动聚集成串，σ² 又总被拉回水位线",
            "children": []
          },
          {
            "text": "让大波动在时间序列里留下余波",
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

1. [马尔可夫链：状态与转移](./10-markov-chain.md)——健忘的链条：转移矩阵与分布演化；
2. [多步转移与 Chapman-Kolmogorov](./20-chapman-kolmogorov.md)——让矩阵幂把时间折叠起来；
3. [平稳分布与遍历性](./30-stationary-distribution.md)——时间尽头的不动点；
4. [吸收态：常返、暂过与逃逸时间](./40-absorbing-chains.md)——终点站、候车室与赌徒的宿命；
5. [PageRank：互联网上的马尔可夫链](./50-pagerank.md)——本章工具箱的十亿美元应用；
6. [样本路径与有限维分布](./55-sample-paths.md)——随机过程既是时间的函数也是随机变量族，有限维分布是它的完整指纹；
7. [布朗运动入门](./60-brownian-motion.md)——连续弥漫的原型：√t 法则与处处无切线的轨迹；
8. [更新过程：事件反复发生时的节拍](./66-renewal-process.md)——间隔独立同分布就够：长期速率 = 1/平均间隔，随机一瞥总撞上长间隔；
9. [泊松过程与等待时间](./70-poisson-process.md)——离散蹦豆的原型：计数、指数间隔与无记忆性；
10. [连续时间马尔可夫链](./75-ctmc.md)——把状态跳转与指数等待时间放进同一套生成元；
11. [隐马尔可夫模型与 Viterbi 解码](./80-hmm-viterbi.md)——状态看不见、只听见发射，Viterbi 用动态规划找回最可能的路径；
12. [时间序列与平稳性](./85-time-series-stationarity.md)——统计量不随时间漂移，才敢用过去预测未来；
13. [AR/MA 时间序列模型](./82-time-series-models.md)——用过去观测值与噪声冲击给序列建立可计算的模型；
14. [鞅直觉：公平游戏的账本](./90-martingale-intuition.md)——下一步的条件期望等于当前值，随机分析的核心概念；
15. [GARCH 波动率模型](./95-garch-volatility.md)——让波动率也拥有记忆，解释金融收益的聚集现象。

## 前置回望

第 08 章的递推提供时间步语言；第 10 章的模运算可制造小状态循环；第 36 章的条件概率和期望是每一步的计算器。

## 计划交互形态

全部课程上线，以下交互件均已落地：

- 多步转移概率随步数演化的曲线（Chapman-Kolmogorov 课，plot 组件）；
- 布朗位移幅度的平方根包络 $|B_t|\approx c\sqrt{t}$ 曲线（布朗运动课，plot 组件）；
- 更新函数的长期直线与常数偏移对比（更新过程课，plot 组件）；
- 转移矩阵幂迭代、平稳分布求解、吸收时间与 PageRank 计算全部走浮窗 Python；
- 判题式练习与选择题全章全覆盖。

:::note[生产状态]

已建成 15 门正式课：马尔可夫性质与转移矩阵 / Chapman-Kolmogorov / 平稳分布与遍历性 / 常返暂过与吸收态 / PageRank / 样本路径与有限维分布 / 布朗运动入门 / 更新过程 / 泊松过程与等待时间 / 连续时间马尔可夫链 / 隐马尔可夫模型与 Viterbi 解码 / 时间序列与平稳性 / ARMA 时间序列模型 / 鞅直觉 / GARCH 波动率模型，本章齐线收官。布朗运动入门同时是 66-stochastic-analysis 的先修门——该章已解锁。

:::

## 实战挑战 · 无线基站的三包缓存

一个真实通信系统里的缓存，就是一条带边界的随机游走。某无线基站为一路传感器保留 3 个包位；时隙开始时的排队包数是状态 $X_t\in\lbrace0,1,2,3\rbrace$。每个时隙**先发送**：非空队首以 $\mu=0.7$ 成功发出一包，失败则以 $0.3$ 留在原地；**后到达**：新包以 $\lambda=0.5$ 概率到来，若缓存已满则被拒绝。于是积压量是在 0 处反射、在 3 处可能被挡回的有限随机游走。

逐状态追踪可得到转移矩阵：

$$P=\begin{pmatrix}0.50&0.50&0&0\\0.35&0.50&0.15&0\\0&0.35&0.50&0.15\\0&0&0.35&0.65\end{pmatrix}$$

例如从“满缓存 3”出发：发送成功（0.7）后腾出一个位置，随后无论是否到包都只会在 2 或 3；发送失败（0.3）时仍在 3，新包必然被拒，所以留在 3。

**(a)** 写出满缓存状态的转移行。
**(b)** 用幂迭代求四个状态的长期占比，并给出满缓存概率。
**(c)** 求长期每时隙成功发送概率（吞吐量）。
**(d)** 求长期每时隙新包因满缓存被拒的概率（阻塞率）。

```exercise
# @title: 实战挑战：无线基站的三包缓存
# @check: [0.0, 0.0, 0.35, 0.65]
# @check: 0.3027
# @check: 0.4881
# @check: 0.0119
# @hint: 满缓存时只有“先发送失败”才会拒绝新包；平稳分布用幂迭代算，吞吐量用 μ 乘非空概率，阻塞率用 λ(1−μ) 乘满缓存概率
P = [
    [0.50, 0.50, 0.00, 0.00],
    [0.35, 0.50, 0.15, 0.00],
    [0.00, 0.35, 0.50, 0.15],
    [0.00, 0.00, 0.35, 0.50],   # ← 满缓存失败时仍应留在 3
]
p = [0.25, 0.25, 0.25, 0.25]

for step in range(5):            # ← 太短，还远没有混匀
    nxt = [0.0, 0.0, 0.0, 0.0]
    for i in range(4):
        for j in range(4):
            nxt[j] = nxt[j] + p[i] * P[i][j]
    p = nxt

throughput = 0.5 * (p[1] + p[2] + p[3])     # ← 发送成功率应是 μ=0.7
block_rate = 0.5 * p[3]                     # ← 还要乘上“发送失败”这个条件

print(P[3])
print(round(p[0], 4))
print(round(throughput, 4))
print(round(block_rate, 4))
```

<details>
<summary>点开查看逐步解答</summary>

满缓存一行是 $[0,\ 0,\ 0.35,\ 0.65]$：发送成功且无到包落在 2，概率为 $0.7\times0.5=0.35$；发送成功且有到包留在 3，概率也是 $0.35$；发送失败时到包必被拒，留在 3 的概率为 $0.3$。合并后就是 $0.35+0.3=0.65$。

幂迭代收敛到：

$$\pi\approx(0.3027,\ 0.4325,\ 0.1853,\ 0.0794)$$

因此满缓存概率约为 $0.0794$。吞吐量是“非空才可发送”乘以发送成功率：

$$0.7\times(0.4325+0.1853+0.0794)\approx0.4881$$

阻塞只在“开始时已满且发送失败”时发生，所以：

$$0.5\times0.3\times0.0794\approx0.0119$$

</details>

相关课程：[马尔可夫链：状态与转移](./10-markov-chain.md)（转移规则的表格化）、[多步转移与 Chapman-Kolmogorov](./20-chapman-kolmogorov.md)（多步之后的落点）、[吸收态：常返、暂过与逃逸时间](./40-absorbing-chains.md)（当"入狱"变成"出局"）、[PageRank：互联网上的马尔可夫链](./50-pagerank.md)（同一套矩阵幂的真实战场）。

## 实战挑战 · 马尔可夫一步转移

转移矩阵 $P$ 的第 $j$ 列是从状态 $j$ 出发的去向。从分布 $\pi=(0.5,0.5)$ 出发，走一步得到 $\pi'=\pi P$。下面这题第二个分量把行列弄反了，修到输出 `0.55` 和 `0.45`：

```exercise
# @title: 实战挑战：马尔可夫一步转移
# @check: 0.55
# @check: 0.45
# @hint: 新分布每个分量 = 旧分布逐项点乘对应列；第二项应是 P[1][1]。
P = [[0.9, 0.1], [0.2, 0.8]]    # 转移矩阵（列随机）
pi = [0.5, 0.5]                  # 初始分布

new0 = pi[0] * P[0][0] + pi[1] * P[1][0]    # 0.5*0.9 + 0.5*0.2 = 0.55
new1 = pi[0] * P[0][1] + pi[1] * P[1][0]    # ← 问题在这：第二项应为 P[1][1]

print(round(new0, 2))
print(round(new1, 2))
```

<details>
<summary>点开查看逐步解答</summary>

一步转移是 $\pi' = \pi P$，每个分量都取**同一列**与分布的逐项乘积之和：

```py
new1 = pi[0] * P[0][1] + pi[1] * P[1][1]    # 0.5*0.1 + 0.5*0.8 = 0.45
```

改完：$\pi'_0 = 0.5\times0.9 + 0.5\times0.2 = 0.55$，$\pi'_1 = 0.5\times0.1 + 0.5\times0.8 = 0.45$。初始代码第二个分量误用 $P[1][0]$，得 $0.15$，两分量加起来不等于 1——马尔可夫链的分布必须处处归一，这个"守恒检查"正是找错的线索。

</details>
