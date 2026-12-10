---
title: 第 47 章 · Transformer 数学
short: Transformer
description: 把注意力拆开看：tokenization、QKV、softmax、缩放点积、Flash Attention、RoPE、多头、LayerNorm/残差/FFN、MoE、KV cache、解码策略与线性 RNN/SSM。
volume: 5
layer: L11
track:
  - information-learning
stage: research-elective
difficulty: 5
---

# Transformer 数学

Transformer 的关键不是神秘架构，而是把序列中的元素两两比较，再按相关性加权汇总信息。本章逐个拆开它的张量形状和计算含义。

这一章共 13 门课，按下述路线图依次推进：


```lab
{
  "type": "mindmap",
  "title": "Transformer 数学 · 全章导图",
  "root": {
    "text": "Transformer 数学",
    "children": [
      {
        "text": "Token 与词向量",
        "children": [
          {
            "text": "相似度就是夹角",
            "children": []
          },
          {
            "text": "手写一个迷你语义地图",
            "children": []
          }
        ]
      },
      {
        "text": "注意力之外：线性 RNN、状态空间与 RWKV",
        "children": [
          {
            "text": "S4",
            "children": []
          },
          {
            "text": "Mamba",
            "children": []
          },
          {
            "text": "复杂度的交换",
            "children": []
          }
        ]
      },
      {
        "text": "注意力：查询、键、值",
        "children": [
          {
            "text": "点积 = 键长 × 方向匹配",
            "children": []
          },
          {
            "text": "手写打分循环",
            "children": []
          }
        ]
      },
      {
        "text": "Softmax 与温度",
        "children": [
          {
            "text": "保序",
            "children": []
          },
          {
            "text": "归一",
            "children": []
          },
          {
            "text": "极限",
            "children": []
          }
        ]
      },
      {
        "text": "自注意力手算",
        "children": [
          {
            "text": "softmax 按行",
            "children": []
          },
          {
            "text": "缩放旋钮与冠军概率",
            "children": []
          },
          {
            "text": "纯循环版自注意力",
            "children": []
          }
        ]
      },
      {
        "text": "位置编码",
        "children": [
          {
            "text": "有界",
            "children": []
          },
          {
            "text": "波长几何级数",
            "children": []
          },
          {
            "text": "逐元素相加",
            "children": []
          }
        ]
      },
      {
        "text": "Flash Attention",
        "children": [
          {
            "text": "计算量",
            "children": []
          },
          {
            "text": "HBM 访问",
            "children": []
          },
          {
            "text": "额外内存",
            "children": []
          }
        ]
      },
      {
        "text": "旋转位置编码 RoPE",
        "children": [
          {
            "text": "二维情形",
            "children": []
          },
          {
            "text": "复数视角",
            "children": []
          },
          {
            "text": "相对位置性质",
            "children": []
          }
        ]
      },
      {
        "text": "多头注意力的子空间分工",
        "children": [
          {
            "text": "切多桌不涨账",
            "children": []
          },
          {
            "text": "参数账",
            "children": []
          },
          {
            "text": "横向并排",
            "children": []
          }
        ]
      },
      {
        "text": "LayerNorm、残差与前馈层：每个 Transformer 块的骨架",
        "children": [
          {
            "text": "FFN 两层",
            "children": []
          },
          {
            "text": "高速公路的主路始终是那条直线",
            "children": []
          },
          {
            "text": "参数大头账本 + 大嗓门调节器",
            "children": []
          }
        ]
      },
      {
        "text": "MoE 与稀疏门控：专家们的分诊台",
        "children": [
          {
            "text": "负载均衡辅助损失",
            "children": []
          },
          {
            "text": "路由的温度——分诊台也有手感",
            "children": []
          },
          {
            "text": "拖动温度与名额数，看门控权重怎么分",
            "children": []
          }
        ]
      },
      {
        "text": "KV cache 与推理成本",
        "children": [
          {
            "text": "数学等价性",
            "children": []
          },
          {
            "text": "每 token 代价",
            "children": []
          },
          {
            "text": "每层每 token",
            "children": []
          }
        ]
      },
      {
        "text": "解码策略：模型吐出概率之后怎么办",
        "children": [
          {
            "text": "温度",
            "children": []
          },
          {
            "text": "三种筛选/挑选",
            "children": []
          },
          {
            "text": "大小自动伸缩",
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

1. [Token 与词向量](./10-token-embedding.md)——你对着手机说"给妈妈回个消息"，ChatGPT 这类模型却根本不认识汉字——它眼里只有一串编号：先切分、再查表，把门牌号翻译成一张学出来的语义身份证；
2. [注意力：查询、键、值](./20-attention-qkv.md)——读"小明把书放下，因为他累了"——你瞬间知道"他"指小明而不是书，靠的是"按需求加权取材"的检索动作；
3. [Softmax 与温度](./30-softmax-temperature.md)——问 ChatGPT"天空为什么是蓝色"，它的每一步都在掷骰子：先把打分变成合法概率表，再用温度旋钮决定口吻笃定还是放飞；
4. [自注意力手算](./40-self-attention.md)——前三课的零件组装成心脏：全员互相打分、加权抄录价值，一次运算人人带上全句语境；
5. [位置编码](./50-positional-encoding.md)——「狗咬人」是新闻，「人咬狗」显然不是同一条；一组正弦波时钟把座位号缝进词向量，还不破坏并行计算；
6. [Flash Attention](./55-flash-attention.md)——把注意力矩阵留在片上缓存里，用分块和 online softmax 减少显存搬运；
7. [旋转位置编码 RoPE](./57-rope-math.md)——把位置变成旋转，让注意力分数直接编码相对位置差；
8. [多头注意力的子空间分工](./60-multihead-attention.md)——一场会议记不全那么多线索：把空间切成几份同时开几桌小会，有的头盯语法、有的头追远亲，散会后拼回一本总账；
9. [LayerNorm、残差与前馈层：每个 Transformer 块的骨架](./70-layernorm-residual-ffn.md)——明星工位之外还得有输送带、质检仪和仓储车间，顺带揭开参数大头藏在哪一站；
10. [MoE 与稀疏门控：专家们的分诊台](./80-moe-gating.md)——每位病人只进对口的诊室而非全院会诊；参数量与计算量在这里第一次分家；
11. [KV cache 与推理成本](./90-kv-cache-inference-cost.md)——模型每多说一个字都要回头翻整本书吗？把旧的存档卡片留在桌上，显存与算力的账才压得住；
12. [解码策略：模型吐出概率之后怎么办](./95-decoding-strategies.md)——模型只吐出概率表，挑法却决定话风：温度定"多随机"、top-k/top-p 定"在哪几个候选里随机"；
13. [注意力之外：线性 RNN、状态空间与 RWKV](./100-modern-rnn-ssm.md)——注意力的账单随上下文平方增长；把循环捡回来、用对角状态空间换 $O(T)$ 推理，S4、Mamba、RWKV 三条路线都在这道交换题上做文章。

:::note[生产状态]

本章 13 门课全部上线：主干五课（tokenization 与嵌入查表、QKV、softmax 与温度、含缩放的点积注意力手算、位置编码与排列不变性）加 Flash Attention、RoPE、多头注意力的子空间分工、LayerNorm/残差与前馈层骨架、MoE 与稀疏门控、KV cache 与推理成本、解码策略（贪心/beam/温度/top-k/top-p），以及线性 RNN、状态空间与 RWKV 的补线路线。

原路线图中四个「深化·待写」条目经逐课核对磁盘正文，判定已由现有正课实质覆盖，条目合并到对应链接（同一门课不再重复占位）：**tokenization 与嵌入查表** → 第 10 课（切分动机、编号无语义、子词/BPE 为什么存在、嵌入矩阵查表全流程）；**序列数据的排列不变性问题** → 第 40 课误区三陈述问题 + 第 50 课全文求解（正弦方案→可学习编码→RoPE）；**Query、Key、Value 的几何含义** → 第 20 课（三重变换的形状账，以及“点积 = 键长 × 投影长度”的三幕交互）；**缩放点积注意力** → 第 40 课（$\sqrt{d_k}$ 缩放专步与维度拖动实验）。四个主题若未来要做算法级深挖（如 BPE 合并算法专讲、注意力低秩结构），再另立新课。

:::

## 前置回望

第 11 章的点积、投影和基变换，第 12 章的旋转复数，第 46 章的反向传播、归一化与残差连接，都是理解注意力和它的骨架件的必要工具。

## 交互形态

已落地（随主干五课上线）：

- 点积夹角可视化：夹角越小词义越像（第 10 课，dotprod 组件）；
- QKV 三幕流水线：查询扫键 → softmax 分账 → Value 汇总；点积与余弦可切换，键长可拖（第 20 课，attention-pipeline）；
- 温度旋钮下的冠军概率曲线（第 30 课，带滑块 plot）；
- 缩放维度 d_k 拖动实验：缩放决定 softmax 是否独断（第 40 课，带滑块 plot）；
- 位置编码单维波长波形（第 50 课，plot + 浮窗生成指纹实验）。

已落地（随第二批四课上线，浮窗 matplotlib 实验）：

- 同一句子的两套注意力热力图并排对照：局部位置头 vs 语义配对头（第 60 课）；
- Pre-LN 块逐步记账、参数大头账本与大嗓门 token 归一实验（第 70 课）；
- MoE 分诊台模拟：top-1 路由失衡与容量限额分流（第 80 课）；
- 重算 vs KV cache 的打分计数器与显存斜率表（第 90 课）。

线性循环补线已加入 RWKV 记忆赛跑：完整 KV、固定衰减状态与内容门控状态同台比较（第 100 课）。

仍在规划（专属 lab 组件）：多头注意力分流器——注意力热力图已先以第 60 课的浮窗双图形式落地。

## 实战挑战 · 给下一个词下注

大语言模型每生成一个字，本质都在回答一个问题："给定前文，词表里每个候选的概率是多少？"把连续几个词的概率**连乘**，就得到整句话的出现概率——这是语言模型的经典题型（概率链式法则 $P(x_1,\dots,x_n)=\prod_t P(x_t \mid x_{<t})$，情境为教学原创）。

某迷你模型的概率表如下：

| 前文 | 候选词 | 概率 |
| --- | --- | --- |
| 句首 | 我 | 0.5 |
| 我 | 爱 | 0.6 |
| 我 爱 | 数学 | 0.2 |
| 我 爱 | 物理 | 0.1 |

**(a)** 算出两句话各自的整句概率：「我爱数学」与「我爱物理」；**(b)** 判断模型会把赌注押给谁。第一问已示范：

```exercise
# @title: 实战挑战：下一个词的概率链
# @check: 0.06
# @check: 0.03
# @check: 1
# @hint: 整句概率 = 沿途条件概率连乘；第三处比较两个整句概率，数学更大就打印 1。
p_start = 0.5              # P(我 | 句首)
p_love = 0.6               # P(爱 | 我)
p_math = 0.2               # P(数学 | 我 爱)
p_physics = 0.1            # P(物理 | 我 爱)

joint_math = p_start * p_love * p_math       # 已示范
joint_physics = 0                            # ← 问题在这：算出「我爱物理」的整句概率

print(round(joint_math, 3))
print(round(joint_physics, 3))

# ← 问题在这：比较两个整句概率——「数学」更大就打印 1，否则打印 0
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 「我爱数学」：$0.5 \times 0.6 \times 0.2 = 0.06$；「我爱物理」：$0.5 \times 0.6 \times 0.1 = 0.03$。

**(b)** $0.06 > 0.03$，模型押"数学"——注意两个候选共享同一条前缀 $0.5 \times 0.6 = 0.3$，胜负完全由最后一个条件概率决定。这就是为什么 ChatGPT 的每个字都由局部概率竞争产生，而整段文字的概率随长度指数缩小：再乘十个 0.x 的因子，任何句子都会变成小概率事件。

**延伸一步（注意力视角）**：若模型融合两个语义方向的信息——以权重 0.7 取"数量语义"价值向量 $(1,\ 2)$、以权重 0.3 取"学科语义"价值向量 $(3,\ 0)$，加权结果为：

$$0.7 \times (1,2) + 0.3 \times (3,0) = (1.6,\ 1.4)$$

这正是第 40 课自注意力最后一站的手算。
</details>

相关课程：[Softmax 与温度](./30-softmax-temperature.md)（分数怎么变成抽样概率表）、[自注意力手算](./40-self-attention.md)（加权融合的完整流程）。

## 实战挑战 · softmax 别忘了除以和

softmax 把分数变成概率表：$p_i = \frac{e^{z_i}}{\sum_j e^{z_j}}$，分母是所有指数的**和**。分数 $z=(1,0)$ 时，$p_0 = \frac{e}{e+1} \approx 0.731$。下面这题漏了分母，修到输出 `0.731`：

```exercise
# @title: 实战挑战：softmax 别忘了除以和
# @check: 0.731
# @hint: p0 = e^z0 / (e^z0 + e^z1)，分母是两个指数之和。
import math

z = [1.0, 0.0]
e0 = math.exp(z[0])      # e^1 = e
e1 = math.exp(z[1])      # e^0 = 1
p0 = e0                  # ← 问题在这：漏了除以 (e0 + e1)
print(round(p0, 3))
```

<details>
<summary>点开查看逐步解答</summary>

softmax 要除以所有指数之和：

```py
p0 = e0 / (e0 + e1)    # e / (e + 1)
print(round(p0, 3))    # 0.731
```

改完：$p_0 = \frac{e}{e+1} = \frac{2.718}{3.718} \approx 0.731$。初始代码直接输出 $e \approx 2.718$——那不是概率（概率必须落在 $[0,1]$ 且总和为 1）。这个"除以总和"的归一化，正是 softmax 能把任意打分变成合法概率表、供注意力加权和采样使用的全部秘密。

</details>
