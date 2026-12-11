---
title: GRU 门控循环单元
lesson_id: deep-learning/gru
prereqs:
  - deep-learning/rnn-lstm
volume: 5
layer: L9
track:
  - information-learning
stage: university-core
difficulty: 4
introduces_math: []
introduces_builtin: []
introduces_import: []
introduces_concepts:
  - gru-gate
  - reset-gate
  - update-gate
applications:
  - text-generation
  - speech-recognition
  - time-series-forecasting
exits:
  - transformer/self-attention
---

# GRU 门控循环单元

## 1. 从一个场景开始

你训练了一个 LSTM 来翻译句子。效果不错，但模型参数太多，手机上跑起来卡顿。能不能找个**更轻量**的方案，保留 LSTM"选择性记忆"的核心思想，同时砍掉冗余？

GRU（Gated Recurrent Unit）就是答案——2014 年 Cho 等人提出，用**两个门**替代 LSTM 的三个门，参数量减少约 25%，在许多任务上效果相当。

## 2. 直觉解释

LSTM 有两条信息通道：长期记忆 $c_t$ 和短期状态 $h_t$，外加三个门（遗忘、输入、输出）来管理它们。

GRU 说：**一条通道就够了**。它把长期和短期合并成单一状态 $h_t$，然后用两个门来控制：

- **重置门 $r$**：决定候选态里保留多少旧记忆（$r\odot h_{t-1}$）——管的是"旧状态进候选前先筛一遍"
- **更新门 $z$**：决定"新旧状态各保留多少"——相当于 LSTM 遗忘门 + 输入门的合并角色（不是输出门）

```viz
{
  "type": "plot",
  "title": "sigmoid 函数：门的输出范围",
  "expr": "1 / (1 + 2.718^(-x))",
  "xmin": -6, "xmax": 6,
  "sliders": []
}
```

所有门的值都在 0 到 1 之间（通过 sigmoid），0 表示"完全关闭"，1 表示"完全打开"。

## 3. 正式定义

GRU 在时间步 $t$ 的计算：

### 更新门

$$z_t = \sigma(W_z x_t + U_z h_{t-1} + b_z)$$

控制新旧状态的混合比例。

### 重置门

$$r_t = \sigma(W_r x_t + U_r h_{t-1} + b_r)$$

控制计算候选状态时参考多少旧记忆。

### 候选隐藏状态

$$\tilde{h}_t = \tanh(W_h x_t + U_h (r_t \odot h_{t-1}) + b_h)$$

$r_t \odot h_{t-1}$：逐元素相乘，重置门"过滤"旧状态。

### 最终隐藏状态

$$h_t = (1 - z_t) \odot h_{t-1} + z_t \odot \tilde{h}_t$$

| 符号 | 含义 |
| --- | --- |
| $z_t$ | 更新门，$\in (0,1)^d$ |
| $r_t$ | 重置门，$\in (0,1)^d$ |
| $\tilde{h}_t$ | 候选状态 |
| $h_t$ | 最终隐藏状态 |
| $\odot$ | Hadamard 积（逐元素乘法） |
| $\sigma$ | sigmoid 函数 |

## 4. 分步例题

**例**：给定单变量、隐层维度 2 的 GRU，手算一步前向传播。

已知：$h_{t-1} = [0.5, -0.3]^T$，$x_t = 1.0$，所有权重均为 0.1，偏置为 0。

1. **更新门**：$z_t = \sigma(0.1 \cdot 1 + 0.1 \cdot 0.5) = \sigma(0.15) \approx 0.537$
2. **重置门**：$r_t = \sigma(0.1 \cdot 1 + 0.1 \cdot 0.5) = \sigma(0.15) \approx 0.537$
3. **过滤旧状态**：$r_t \odot h_{t-1} = [0.537 \times 0.5,\ 0.537 \times (-0.3)] = [0.269,\ -0.161]$
4. **候选状态**：$\tilde{h}_t = \tanh(0.1 \cdot 1 + 0.1 \cdot 0.269) \approx \tanh(0.127) \approx 0.126$
5. **混合**：$h_t = (1 - 0.537) \cdot 0.5 + 0.537 \cdot 0.126 \approx 0.232 + 0.068 = 0.300$

## 5. 动手实验

### 实验 1：GRU vs LSTM 参数量对比

不装 PyTorch 也能把这笔账算清——参数量就是矩阵尺寸相乘求和。组数不同是唯一的差别：

```python title="参数量对比：GRU vs LSTM"
d_in, d_h = 128, 256                 # 输入维度、隐层维度

# 一组门 = 输入权重(d_in×d_h) + 隐层权重(d_h×d_h) + 两个偏置(各 d_h)
per_gate = d_in * d_h + d_h * d_h + 2 * d_h
lstm_params = 4 * per_gate           # LSTM：遗忘/输入/输出门 + 候选态 = 4 组
gru_params  = 3 * per_gate           # GRU：更新门/重置门 + 候选态 = 3 组

print(f"LSTM 参数量: {lstm_params:,}")
print(f"GRU  参数量: {gru_params:,}")
print(f"GRU 节省: {(1 - gru_params/lstm_params)*100:.1f}%")
```

实测输出 `395,264` 与 `296,448`，GRU 省下正好 25%——因为它少了一整组门的权重矩阵。这与 `nn.GRU(128, 256)` / `nn.LSTM(128, 256)` 在 PyTorch 里数出来的数逐位一致，所以这份手算可以当真。

### 实验 2：手算一步 GRU 前向

§4 的例题只走了标量版。把隐层维度加到 2、三组权重都给成具体矩阵，就能看清每个门各自算了什么：

```python title="一步 GRU 前向：三个量逐个落地"
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

def mat_vec(M, v):                   # 矩阵乘向量：M 的每一行与 v 点积
    return [sum(m * x for m, x in zip(row, v)) for row in M]

def vadd(a, b):                      # 向量相加
    return [x + y for x, y in zip(a, b)]

def vmul(a, b):                      # 向量逐元素相乘（Hadamard 积）
    return [x * y for x, y in zip(a, b)]
# 单变量输入、隐层维度 2：三组权重都按 2 行写
W_z, U_z, b_z = [[0.40], [-0.10]], [[0.25, 0.15], [0.05, -0.35]], [0.10, -0.05]
W_r, U_r, b_r = [[0.60], [0.30]], [[-0.20, 0.45], [0.10, 0.25]], [0.00, 0.05]
W_h, U_h, b_h = [[0.70], [-0.45]], [[0.35, 0.10], [-0.25, 0.55]], [0.05, 0.00]

x_t = [1.0]                          # 当前输入
h_prev = [0.5, -0.3]                 # 上一步的隐藏状态

z_t = [sigmoid(v) for v in vadd(vadd(mat_vec(W_z, x_t), mat_vec(U_z, h_prev)), b_z)]
r_t = [sigmoid(v) for v in vadd(vadd(mat_vec(W_r, x_t), mat_vec(U_r, h_prev)), b_r)]
# 候选态里旧状态要先被重置门 vmul 一遍，再进隐层权重
h_cand = [math.tanh(v) for v in vadd(vadd(mat_vec(W_h, x_t), mat_vec(U_h, vmul(r_t, h_prev))), b_h)]

h_new = vadd(vmul([1 - z for z in z_t], h_prev), vmul(z_t, h_cand))
print("重置门 r =", [round(v, 3) for v in r_t])
print("更新门 z =", [round(v, 3) for v in z_t])
print("新状态 h =", [round(v, 3) for v in h_new])
```

读账：更新门第一维 $z_1=0.641$ 偏大，说明这个维度更愿意换成候选值；把 $z$ 改成全 0 再跑，`h` 会原封不动等于 `h_prev`——这正是下一节「更新门为 0 时完全保持旧状态」那句话的实测版。

:::warning[常见误区]

**误区一**："GRU 是 LSTM 的简化版，效果一定更差。"
不完全对。在数据量较小或序列较短的任务上，GRU 经常表现得和 LSTM 一样好甚至更好——更少的参数意味着更不容易过拟合。

**误区二**："$h_t = (1-z)h_{t-1} + z\tilde{h}_t$ 里的 $z$ 和 LSTM 遗忘门一样。"
不一样。GRU 的更新门 $z$ 控制的是"新旧混合比例"，而 LSTM 的遗忘门 $f$ 控制的是"旧记忆保留多少"——语义不同。

**误区三**："GRU 没有梯度消失问题。"
GRU 缓解但**不能完全消除**梯度消失。极端长序列仍然需要 Transformer 等架构。

:::

## 6. 练习

**练习 1**：对于隐层维度 $d=256$ 的 GRU 单元，输入维度 $d_{in}=128$，计算一个 GRU 层的总参数量。

<details>
<summary>点开查看解答</summary>

每组门有：$W$ 矩阵 $d_{in} \times d = 128 \times 256$，$U$ 矩阵 $d \times d = 256 \times 256$，偏置 $d = 256$。

每组参数 = $128 \times 256 + 256 \times 256 + 2 \times 256 = 32768 + 65536 + 512 = 98816$

3 组（$z, r, \tilde{h}$）= $3 \times 98816 = 296448$

验证：`nn.GRU(128, 256)` 的参数总数正是 296,448 —— 注意偏置有两份（`bias_ih` 与 `bias_hh`），漏掉一份就会少算 768。
</details>

**练习 2**：补全 GRU 前向传播代码。

```exercise
# @title: 手写 GRU 单步前向
# @check: 重置门 r = [0.59, 0.581]
# @check: 更新门 z = [0.641, 0.495]
# @check: 新状态 h = [0.618, -0.424]
# @hint: 回到 §3 最后一个公式：谁是 h_{t-1} 的系数、谁是候选态的系数？想清楚 z 大时更信谁。
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

def mat_vec(M, v):                   # 矩阵乘向量：M 的每一行与 v 点积
    return [sum(m * x for m, x in zip(row, v)) for row in M]

def vadd(a, b):                      # 向量相加
    return [x + y for x, y in zip(a, b)]

def vmul(a, b):                      # 向量逐元素相乘（Hadamard 积）
    return [x * y for x, y in zip(a, b)]

# 单变量输入、隐层维度 2
W_z, U_z, b_z = [[0.40], [-0.10]], [[0.25, 0.15], [0.05, -0.35]], [0.10, -0.05]
W_r, U_r, b_r = [[0.60], [0.30]], [[-0.20, 0.45], [0.10, 0.25]], [0.00, 0.05]
W_h, U_h, b_h = [[0.70], [-0.45]], [[0.35, 0.10], [-0.25, 0.55]], [0.05, 0.00]

x_t = [1.0]                          # 当前输入
h_prev = [0.5, -0.3]                 # 上一步的隐藏状态

# 三组门：先过 sigmoid 压到 (0,1)
z_t = [sigmoid(v) for v in vadd(vadd(mat_vec(W_z, x_t), mat_vec(U_z, h_prev)), b_z)]
r_t = [sigmoid(v) for v in vadd(vadd(mat_vec(W_r, x_t), mat_vec(U_r, h_prev)), b_r)]
# 候选态里旧状态先被重置门 vmul 一遍，再进隐层权重
h_cand = [math.tanh(v) for v in vadd(vadd(mat_vec(W_h, x_t), mat_vec(U_h, vmul(r_t, h_prev))), b_h)]

h_new = vadd(vmul(z_t, h_prev), vmul([1 - z for z in z_t], h_cand))   # ← 问题在这：新旧各拿多少权重？

print("重置门 r =", [round(v, 3) for v in r_t])
print("更新门 z =", [round(v, 3) for v in z_t])
print("新状态 h =", [round(v, 3) for v in h_new])
```

```quiz
GRU 相比 LSTM 减少了哪个组件？
- 候选隐藏状态
- 输出门（cell state 独立通道） [*]
- 更新门
- sigmoid 激活函数
? GRU 用单一隐藏状态 h_t 替代 LSTM 的 (h_t, c_t) 双通道，因此不再需要独立的输出门。
```

```quiz
GRU 更新门 z_t = 0 时，隐藏状态会怎样？
- 完全由候选状态决定
- 完全保持旧状态 h_{t-1} [*]
- 变为零向量
- 随机初始化
? h_t = (1-0)*h_{t-1} + 0*ḧ = h_{t-1}，更新门为 0 时旧状态完全保留。
```

## 7. 选读：GRU 的梯度流分析

<details>
<summary>选读 · 更新门如何缓解梯度消失</summary>

沿时间反向传播时，$\frac{\partial h_t}{\partial h_{t-1}} = (1 - z_t) + z_t \cdot \frac{\partial \tilde{h}_t}{\partial h_{t-1}}$。

当 $z_t \approx 0$（更新门关闭），梯度几乎直接通过 $(1-z_t) \approx 1$ 传播——这是一条"梯度高速公路"。LSTM 通过 cell state 实现类似效果，GRU 则通过更新门的线性插值实现。

两者殊途同归：都创造了**接近恒等映射的路径**，让梯度能走远。

</details>

## 8. 下一站

门控这一路走到这里，序列内部的时间轴已经稳了；可网络"深度"方向的天敌还没着落——层越深，梯度穿越重重非线性仍会指数式衰减。下一课搬来残差连接，给纵向通道修一条永不塌方的高速路。

→ [残差连接与深路梯度流](./65-residual-path.md)

GRU 和 LSTM 都是"逐步处理序列"的设计，timestep 之间必须串行——有没有办法**一步看到整个序列**？那是后面的事了，想先看也可以跳到 [自注意力手算](../47-transformer/40-self-attention.md)。
