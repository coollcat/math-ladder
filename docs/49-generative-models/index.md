---
title: 第 49 章 · 生成模型
short: 生成模型
description: 从自回归、VAE、Flow 到 GAN、Diffusion、Score 与最优传输的统一地图。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# 生成模型

生成模型要学数据的分布，而不只是给它贴标签。不同家族回答同一个问题的角度不同：直接分解概率、隐式对抗、变分下界、可逆变换或分数去噪。

这一章按下面的路线图推进：

```lab
{
  "type": "mindmap",
  "title": "生成模型 · 全章导图",
  "root": {
    "text": "生成模型",
    "children": [
      {
        "text": "什么是生成模型",
        "children": [
          {
            "text": "真实分布",
            "children": []
          },
          {
            "text": "模型分布",
            "children": []
          },
          {
            "text": "参数",
            "children": []
          }
        ]
      },
      {
        "text": "从分布采样",
        "children": [
          {
            "text": "标准均匀分布",
            "children": []
          },
          {
            "text": "累积概率",
            "children": []
          },
          {
            "text": "落点",
            "children": []
          }
        ]
      },
      {
        "text": "极大似然直觉",
        "children": [
          {
            "text": "连乘结构",
            "children": []
          },
          {
            "text": "MLE",
            "children": []
          },
          {
            "text": "交叉熵",
            "children": []
          }
        ]
      },
      {
        "text": "扩散模型去噪直觉",
        "children": [
          {
            "text": "噪声调度",
            "children": []
          },
          {
            "text": "标准高斯噪声",
            "children": []
          },
          {
            "text": "方差守恒",
            "children": []
          }
        ]
      },
      {
        "text": "扩散模型的完整推导：加噪与去噪的账本",
        "children": [
          {
            "text": "单步噪声强度",
            "children": []
          },
          {
            "text": "信号存留率",
            "children": []
          },
          {
            "text": "反向均值",
            "children": []
          }
        ]
      },
      {
        "text": "Flow Matching：不掺噪声，直接搬",
        "children": [
          {
            "text": "线性（条件最优传输）",
            "children": []
          },
          {
            "text": "方差保持（VP，即扩散路线）",
            "children": []
          },
          {
            "text": "噪声样本",
            "children": []
          }
        ]
      },
      {
        "text": "自回归模型与条件分解",
        "children": [
          {
            "text": "前缀",
            "children": []
          },
          {
            "text": "条件分布",
            "children": []
          },
          {
            "text": "分解方式不唯一但事实无损",
            "children": []
          }
        ]
      },
      {
        "text": "变分推断、ELBO 与 VAE",
        "children": [
          {
            "text": "潜变量",
            "children": []
          },
          {
            "text": "先验",
            "children": []
          },
          {
            "text": "近似后验",
            "children": []
          }
        ]
      },
      {
        "text": "Normalizing Flow 与雅可比行列式",
        "children": [
          {
            "text": "逆映射",
            "children": []
          },
          {
            "text": "雅可比矩阵",
            "children": []
          },
          {
            "text": "双向免费",
            "children": []
          }
        ]
      },
      {
        "text": "GAN 的极小极大博弈",
        "children": [
          {
            "text": "鉴别手置信度",
            "children": []
          },
          {
            "text": "生成器",
            "children": []
          },
          {
            "text": "博弈值",
            "children": []
          }
        ]
      },
      {
        "text": "Score matching 直觉",
        "children": [
          {
            "text": "score 场",
            "children": []
          },
          {
            "text": "步长",
            "children": []
          },
          {
            "text": "高斯抖动",
            "children": []
          }
        ]
      },
      {
        "text": "最优传输与分布匹配展望",
        "children": [
          {
            "text": "搬运方案",
            "children": []
          },
          {
            "text": "单价表",
            "children": []
          },
          {
            "text": "挑方案",
            "children": []
          }
        ]
      },
      {
        "text": "世界模型与视频生成：在脑内预演未来",
        "children": [
          {
            "text": "潜在状态",
            "children": []
          },
          {
            "text": "动作",
            "children": []
          },
          {
            "text": "推演器（动力学）",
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

1. [什么是生成模型](./10-what-is-generation.md)——同一个 AI 实验室里住着两个模型；
2. [从分布采样](./20-sampling.md)——抽卡游戏里金色装备概率 0.05、紫色 0.15，一枚公平骰子怎么捏弯成任意分布；
3. [极大似然直觉](./30-maximum-likelihood.md)——一枚硬币抛十次，七正三反；
4. [扩散模型去噪直觉](./40-diffusion-denoising.md)——你在 AI 绘画工具里输入"一只戴宇航头盔的猫"，进度条上雪花噪声缓缓"显影"成图；
5. [扩散模型的完整推导：加噪与去噪的账本](./42-diffusion-math.md)——β 调度怎么排班、反向均值方差怎么算、"猜噪声"目标从哪塌缩出来，DDPM 的完整账本；
6. [Flow Matching：不掺噪声，直接搬](./44-flow-matching.md)——把生成问题变成"规划路线 + 回归速度"：条件最优传输路径一条直线，无需噪声注入，扩散其实是它的一条特殊路径
7. [自回归模型与条件分解](./45-autoregressive-models.md)——概率链式法则把联合拆成逐位条件，生成就是逐格打字；
8. [变分推断、ELBO 与 VAE](./52-elbo-vae.md)——算不出的后验交给可学的编码器，重构分与 KL 罚金在天平上拉扯；
9. [Normalizing Flow 与雅可比行列式](./60-normalizing-flows.md)——可逆变换一层层把钟形曲线捏成任意形状，账本记在 log|det J| 上；
10. [GAN 的极小极大博弈](./68-gan-minimax.md)——造假者与鉴别手的军备竞赛，以及模式坍塌为什么发生；
11. [Score matching 直觉](./76-score-matching.md)——学一套对数密度的指北针场，不必知道密度本身也能走回数据；
12. [最优传输与分布匹配展望](./84-optimal-transport-outlook.md)——搬土方问题给分布距离一把永远有定义的尺子；
13. [世界模型与视频生成：在脑内预演未来](./90-world-models-video.md)——潜在空间自回归推演：给动作、预言下一帧，扩散与自回归在时间轴上合流（2026-08-29 前沿回填）。

## 前置回望

第 39 章的贝叶斯推断支撑 VAE，第 40 章的 KL 散度和交叉熵贯穿所有目标函数，第 51 章的博弈论帮助理解 GAN。

## 交互形态

已落地（随本章十一课齐线）：

- 参数化一维显式密度变形图（第 10 课，带滑块 plot）；
- 台阶采样机的判题修复与两段浮窗抽签实验（第 20 课）；
- 证据变化时似然峰移动曲线（第 30 课，plot + 浮窗抛硬币实验）；
- 扩散的两个成分分解：信号均值与噪声标准差（第 40 课，plot + 三段浮窗加噪去噪实验）；
- 噪声调度存留率对比与反向均值方差三方对账（第 42 课，plot 滑块 + 两段浮窗账本实验）；
- 字符条件表统计与逐格打字采样（自回归课，plot + 浮窗条件链生成实验）；
- ELBO 重构与 KL 砝码天平、重参数化抖动对比（ELBO 与 VAE 课，plot 滑块 + 两段浮窗实验）；
- 单层仿射流的密度变形与雅可比账本（Normalizing Flow 课，plot 滑块 + 两段浮窗验证）；
- 离散鉴别手博弈值与模式坍塌爬坡（GAN 课，plot + 两段浮窗博弈实验）；
- 双峰混合分布的方向场与朗之万行军（Score matching 课，slope-field + matplotlib 直方图浮窗实验）；
- 支撑错开的高斯对比与 W1 扫描差额算法（最优传输课，plot 滑块 + 收官五把尺子快测）。

:::note[生产状态]

本章十三门已全部按九段式建成齐线：什么是生成 → 从分布采样 → 极大似然直觉 → 扩散去噪直觉 → 扩散完整推导 → 流匹配 → 自回归条件分解 → ELBO 与 VAE → Normalizing Flow → GAN 极小极大博弈 → Score matching → 最优传输收官展望 → 世界模型与视频生成（末门为 2026-08-29 前沿回填）。每门均配 quiz 判题式练习与互动实验（扩散完整推导为 2026-08-28 插缝回填）。

:::

## 实战挑战 · 给真实信号揉进噪声

AI 绘画、语音合成和科学数据同化都会用到扩散模型（代表工作：Ho 等 2020 年的 DDPM）：前向把真实数据一步步掺入噪声——每一步旧信号乘一个略小于 1 的系数（记作 $a$），再加一份随机扰动；反向则学习逐步去噪。同一套规则作用在不同数组上，就得到不同模态：图像的亮度通道、音频的波形样本、气候站的温度距平。下面把三种真实场景各压缩成一个数（系数与噪声取值为**情境原创**的教学简化；把 DDPM 的 $\sqrt{\beta}$ 固定成 1，只保留“缩放旧信号、叠加噪声”的结构）。想看带 β 调度、反向过程与训练目标的完整 DDPM 账本，见[扩散模型的完整推导](./42-diffusion-math.md)。

情境设定：图像起点是一个亮度值 $8$，语音起点是一个波形样本 $-3$，科学数据起点是一个温度距平 $0.2$。三者的加噪规则相同：

$$x_{\text{新}} = a \times x_{\text{旧}} + \varepsilon$$

其中衰减系数 $a = 0.8$（信号每步缩两成），三步的噪声依次为 $\varepsilon_1 = 1$、$\varepsilon_2 = -1$、$\varepsilon_3 = 2$。

请完成：

**(a)** 对三个起点分别走完三步，打印各自的最终值（保留两位小数）；
**(b)** 若图像三步都没有掺任何噪声（纯衰减），亮度还剩多少？（保留一位小数）
**(c)** 对比 (a)(b) 回答：噪声是“毁掉”了信号，还是只是把它“盖住”了？

```exercise
# @title: 实战挑战：图像、语音与气候信号的三步加噪
# @check: 图像 5.94
# @check: 语音 0.3
# @check: 气候 1.94
# @check: 4.1
# @hint: noisy_step 少做了一半工作：先把旧值乘 a 缩小，再加当步噪声。外层循环已经分好三种真实信号。
a = 0.8                                     # 衰减系数：旧信号的存留比例
starts = {"图像": 8.0, "语音": -3.0, "气候": 0.2}
noises = [1, -1, 2]                         # 三步各自收到的固定扰动

def noisy_step(value, eps, decay):          # 单步加噪机器：value 是旧值
    return value + eps                      # ← 问题在这：既没先乘 decay，顺序也不对

for name in starts:                         # 遍历字典：依次取出每个真实场景名
    x = starts[name]
    for eps in noises:                      # 同一条三步噪声链作用于每个信号
        x = noisy_step(x, eps, a)
    print(name, round(x, 2))

signal_left = round(8.0 * 3, 1)             # (b)：三步纯衰减后还剩多少亮度
print(signal_left)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 对每个起点反复代入 $x_{\text{新}} = 0.8 \times x_{\text{旧}} + \varepsilon$：

```python
a = 0.8
starts = {"图像": 8.0, "语音": -3.0, "气候": 0.2}

def noisy_step(value, eps, decay):
    return value * decay + eps

for name in starts:
    x = starts[name]
    for eps in [1, -1, 2]:
        x = noisy_step(x, eps, a)
    print(name, round(x, 2))

signal_left = round(a ** 3 * 8.0, 1)
print(signal_left)
```

图像的轨迹是 $8 \to 7.4 \to 4.92 \to 5.936$；语音是 $-3 \to -1.4 \to -2.12 \to 0.304$；气候距平是 $0.2 \to 1.16 \to -0.072 \to 1.9424$。

**(b)** 纯衰减时噪声项消失，只剩几何级数：$8 \times 0.8^3 = 8 \times 0.512 = 4.096 \approx 4.1$。

**(c)** 关键对比：图像第 3 步里信号成分仍是 4.096，实测值 5.94 与它的差 1.84 恰好是三步噪声到此刻的累计残余（$1\times0.8^2 + (-1)\times0.8 + 2 = 1.84$）。语音样本从负压变成正值、气候距平被推离零点，也都是同一件事：**信号从未被销毁，只是被逐层掩埋**。只要知道每层的掩埋规则（$a$ 与噪声分布），就能反向挖出来。这正是扩散模型“训练学预测噪声、采样步步扣除”的全部秘密——也解释了为什么去噪网络能在图像雪花、语音嘶啦声或仪器抖动后面唤回原来的结构。
</details>

相关课程：[什么是生成模型](./10-what-is-generation.md)（生成 vs 判别）、[从分布采样](./20-sampling.md)（抽卡的数学）、[极大似然直觉](./30-maximum-likelihood.md)（拟合概率表）、[扩散模型去噪直觉](./40-diffusion-denoising.md)（本挑战的完整版实验）、[扩散模型的完整推导](./42-diffusion-math.md)（带 β 调度与反向过程的完整 DDPM 账本）。

## 实战挑战 · 极大似然：数对样本

极大似然估计伯努利硬币的正面概率，就是"数正面、除以总数"。投 6 次得 4 次正面，$\hat p = \frac46$。下面这题数成了反面，修到输出 `0.6667`：

```exercise
# @title: 实战挑战：极大似然数对样本
# @check: 0.6667
# @hint: 1 代表正面，数"1"的个数才对；现在数成了 0。
flips = [1, 0, 1, 1, 0, 1]    # 1=正面，0=反面
heads = 0
for f in flips:
    if f == 0:                # ← 问题在这：数成了反面
        heads = heads + 1
p_hat = heads / len(flips)
print(round(p_hat, 4))
```

<details>
<summary>点开查看逐步解答</summary>

极大似然数的是**正面**（值 1）：

```py
if f == 1:               # 正面才计数
    heads = heads + 1
p_hat = heads / len(flips)   # 4 / 6
print(round(p_hat, 4))       # 0.6667
```

改完：$\hat p = \frac{4}{6} \approx 0.6667$。初始代码数反面得 $\frac{2}{6} \approx 0.3333$。极大似然的精髓就是"让观测到的数据最可能"——对伯努利分布，解恰好就是频率。生成模型的参数学习，几乎都从这一步"数样本、算频率"起步。

</details>
