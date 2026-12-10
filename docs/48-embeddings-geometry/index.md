---
title: 第 48 章 · 表示与嵌入几何
short: 嵌入几何
description: 在向量空间中组织意义：余弦相似度、ANN 检索、潜在空间与高维几何。
volume: 5
layer: L11
track:
  - information-learning
  - geometry-space
stage: research-elective
difficulty: 4
---

# 表示与嵌入几何

嵌入把图像、词句或用户放进同一坐标系，使语义关系变成距离和方向。本章解释这些空间如何学出来、如何检索、又如何欺骗直觉。

这一章按下面的路线图推进：

```lab
{
  "type": "mindmap",
  "title": "表示与嵌入几何 · 全章导图",
  "root": {
    "text": "表示与嵌入几何",
    "children": [
      {
        "text": "什么是嵌入",
        "children": [
          {
            "text": "嵌入向量",
            "children": []
          },
          {
            "text": "维度",
            "children": []
          },
          {
            "text": "距离",
            "children": []
          }
        ]
      },
      {
        "text": "余弦相似度",
        "children": [
          {
            "text": "点积",
            "children": []
          },
          {
            "text": "模长",
            "children": []
          },
          {
            "text": "夹角余弦",
            "children": []
          }
        ]
      },
      {
        "text": "最近邻检索",
        "children": [
          {
            "text": "距离函数",
            "children": []
          },
          {
            "text": "最小值的位置",
            "children": []
          },
          {
            "text": "近似最近邻",
            "children": []
          }
        ]
      },
      {
        "text": "近似最近邻：十亿向量里毫秒级找邻居",
        "children": [
          {
            "text": "库大小、维度",
            "children": []
          },
          {
            "text": "簇数、探测簇数",
            "children": []
          },
          {
            "text": "段数、每段码字位数",
            "children": []
          }
        ]
      },
      {
        "text": "高维空间反直觉",
        "children": [
          {
            "text": "单轴偏移",
            "children": []
          },
          {
            "text": "平方距离",
            "children": []
          },
          {
            "text": "相对波动（变异系数）",
            "children": []
          }
        ]
      },
      {
        "text": "表示学习的目标与约束",
        "children": [
          {
            "text": "语义近邻",
            "children": []
          },
          {
            "text": "组合结构",
            "children": []
          },
          {
            "text": "跨任务迁移",
            "children": []
          }
        ]
      },
      {
        "text": "词嵌入与分布式语义",
        "children": [
          {
            "text": "窗口半宽",
            "children": []
          },
          {
            "text": "共现计数",
            "children": []
          },
          {
            "text": "sigmoid 函数",
            "children": []
          }
        ]
      },
      {
        "text": "对比学习与 triplet 损失",
        "children": [
          {
            "text": "距离函数",
            "children": []
          },
          {
            "text": "间隔 margin",
            "children": []
          },
          {
            "text": "铰链",
            "children": []
          }
        ]
      },
      {
        "text": "潜在空间插值与向量算术",
        "children": [
          {
            "text": "凸组合权重",
            "children": []
          },
          {
            "text": "差向量",
            "children": []
          },
          {
            "text": "弧上距离",
            "children": []
          }
        ]
      },
      {
        "text": "流形假设与降维观察",
        "children": [
          {
            "text": "环境维数",
            "children": []
          },
          {
            "text": "内在维数",
            "children": []
          },
          {
            "text": "投影/映射",
            "children": []
          }
        ]
      },
      {
        "text": "CLIP 与多模态对齐：让图文住进同一个坐标系",
        "children": [
          {
            "text": "图像嵌入",
            "children": []
          },
          {
            "text": "文本嵌入",
            "children": []
          },
          {
            "text": "相似度矩阵",
            "children": []
          }
        ]
      },
      {
        "text": "RAG：先查资料再开口",
        "children": [
          {
            "text": "1. 分块",
            "children": []
          },
          {
            "text": "2. 嵌入",
            "children": []
          },
          {
            "text": "3. 检索",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 560,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [什么是嵌入](./10-what-is-embedding.md)——购物 App 的首页写着"猜你喜欢"；
2. [余弦相似度](./20-cosine-similarity.md)——流媒体网站要比较两位用户的口味；
3. [最近邻检索](./30-nearest-neighbor.md)——你听完一首冷门爵士，App 立刻推来三首"气质相近"的歌；
4. [近似最近邻：十亿向量里毫秒级找邻居](./35-ann-index.md)——倒排索引锁住候选、乘积量化压住内存、分层图跳过长途，三件套一起把十亿量级的检索压进毫秒；
5. [高维空间反直觉](./40-high-dimension.md)——词嵌入动辄几百上千维；
6. [表示学习的目标与约束](./45-representation-goals.md)——货车车厢容积固定，三个愿望决定装什么上车；
7. [词嵌入与分布式语义](./55-word2vec-distributional.md)——输入法从没上过语义课，却知道"拿铁"和"美式"是一家；
8. [对比学习与 triplet 损失](./62-contrastive-triplet.md)——相册 App 从不知道谁是谁，却把同一个人分进了同一堆；
9. [潜在空间插值与向量算术](./68-latent-interpolation-arithmetic.md)——从大笑滑到扑克脸，中间每一帧为什么还是这个人；
10. [流形假设与降维观察](./78-manifold-dim-reduction.md)——数据住在一张弯曲的薄膜上，而每张平面地图都有偏心。
11. [CLIP 与多模态对齐：让图文住进同一个坐标系](./85-clip-multimodal.md)——两座编码塔、一张相似度记分板：图文对的对比学习把文字查询接上图像，零样本分类即最近邻；
12. [RAG：先查资料再开口](./90-rag-retrieval.md)——检索增强生成：最近邻当雷达、Transformer 当嘴，把"记不记得住"换成"找不找得到"。

## 前置回望

第 11 章的点积、夹角和投影给出度量骨架；第 21 章的 PCA 和低秩近似解释降维；第 45 章的监督目标提供学习压力。

## 交互形态

已落地（随主线四课上线）：

- 词向量箭头可视化：每个词是一支箭（第 10 课，vecadd 组件）；
- 点积夹角相似度：夹角才是相似度的本体（第 20 课，dotprod 组件）；
- 粗格检索的访问量衰减曲线（第 30 课，plot + 浮窗格子检索实验）；
- ANN 漏报率随探测桶数指数衰减曲线 + PQ 量化误差统计与 IVF 召回率实验（第 35 课，plot + 两枚浮窗实验）；
- 高维相对波动按 1/sqrt(d) 衰减的集中现象曲线（第 40 课，plot + 浮窗体温实验）；
- 五课均配判题式练习与概念 quiz。

已落地（随第二批五课上线，现役组件 + 浮窗 Python 承载）：

- 维度假约摊薄曲线：每根轴分到的可靠档位 N^(1/x)（第 45 课，plot 双曲线）；
- 关系通道热身：两条通道平行才是同类关系 + 小词典滑窗共现与近邻查询（第 55 课，vecadd + 浮窗实验）；
- triplet 推拉演示：正例拉回、负例推离的双轨迹图（第 62 课，固定初始条件的确定性浮窗推演）；
- RGB 凸组合渐变带与弦穿薄壳空巷（第 68 课，两枚浮窗实验）；
- 同心双环 PCA 投影与沿膜展开的正面对照（第 78 课，pcaprojection 组件 + 浮窗三联图）；
- 玩具双塔对比训练与记分板收敛（第 85 课，浮窗实验）、词袋玩具 RAG 检索拼提示（第 90 课，浮窗实验）；
- 七课均配判题式练习与概念 quiz。

仍为规划（暂由通用组件与浮窗 Python 承担直觉，欢迎立项定制）：

- 词向量方向罗盘专属组件；
- 对比学习吸引排斥实时交互动画（现有版本为准静态轨迹图）；
- ANN 分区检索专属交互演示（第 30 课暂以 plot 曲线与浮窗 Python 承担检索直觉）。

:::note[生产状态]

本章十二门课已全部按九段式建成并互相衔接：什么是嵌入 → 余弦相似度 → 最近邻检索 → 近似最近邻（IVF / PQ / HNSW 与量化误差分析）→ 高维空间反直觉 → 表示学习的目标与约束 → 词嵌入与分布式语义 → 对比学习与 triplet 损失 → 潜在空间插值与向量算术 → 流形假设与降维观察 → CLIP 与多模态对齐 → RAG 检索增强生成（末两门为 2026-08-29 前沿回填，衔接第 49 章生成模型与机器人卷的 VLA）。`npm run validate` 课程闭环校验全绿；判题输出均经实跑核对。

:::

## 实战挑战 · 词向量的国王算术

2013 年，Mikolov、Yih 与 Zweig 在 NAACL HLT 论文中报告了一个轰动结果：对训练好的词向量做**向量算术**，"king − man + woman" 得到的向量，最近的邻居竟是 "queen"。性别、王室地位这些抽象关系，竟然以稳定的"方向"形式活在坐标里（原论文用的是几百维真实词向量加余弦最近邻；下面是同款思想的教学版）。

情境设定：我们手工造一个 2 维语义宇宙——第一维是**性别**（男 +1 / 女 −1），第二维是**王室身份**（王室 +1 / 平民 −1）。四个词的坐标如下：

| 词 | 性别 | 王室 |
| --- | --- | --- |
| king | +1 | +1 |
| man | +1 | −1 |
| woman | −1 | −1 |
| queen | −1 | +1 |

请完成类比推理 king − man + woman = ?：

**(a)** 逐分量计算目标向量 target = king − man + woman；
**(b)** 分别算 target 到四个词向量的平方距离（逐维相减、平方、求和），打印四个数；
**(c)** 距离最小的那个词就是答案。第一行已示范：

```exercise
# @title: 实战挑战：king - man + woman = ?
# @check: 4
# @check: 8
# @check: 4
# @check: 0
# @hint: 类比运算是"减去 man 再加上 woman"——检查两行 target 计算里的加减号；平方距离不用开方就能比大小。
words = {"king": [1, 1], "man": [1, -1], "woman": [-1, -1], "queen": [-1, 1]}

tx = words["king"][0] - words["man"][0] - words["woman"][0]   # ← 问题在这：woman 前应是加号
ty = words["king"][1] - words["man"][1] - words["woman"][1]

for name in ["king", "man", "woman", "queen"]:
    w = words[name]
    d = (w[0] - tx)**2 + (w[1] - ty)**2    # 平方距离：逐维作差、平方、求和
    print(d)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** target 的两个分量：

$$\text{target} = [+1 - (+1) + (-1), \; +1 - (-1) + (-1)] = [-1, \; +1]$$

性别维度从男 (+1) 减去男再加女，落在 −1；王室维度全程保持 +1。"性别换掉、身份保留"——这正是类比的语义结构。

**(b)** 四个平方距离：

```python
words = {"king": [1, 1], "man": [1, -1], "woman": [-1, -1], "queen": [-1, 1]}
tx = words["king"][0] - words["man"][0] + words["woman"][0]
ty = words["king"][1] - words["man"][1] + words["woman"][1]

for name in ["king", "man", "woman", "queen"]:
    w = words[name]
    print((w[0] - tx)**2 + (w[1] - ty)**2)
# 输出: 4, 8, 4, 0
```

到 king 与到 woman 都是 4（各差两个维度之一），到 man 是 8。

**(c)** 唯一的 0 属于 **queen**——精确命中。真实词向量里没有这么干净的命中（所以论文用"余弦最近邻"而不是相等），但方向性结论完全一致：关系 ≈ 平移向量。

顺手验证另一条经典类比 Paris − France + Italy ≈ Rome（首都关系），你会发现同一套流程原封不动地工作。
</details>

相关课程：[什么是嵌入](./10-what-is-embedding.md)（坐标卡与语义地图）、[余弦相似度](./20-cosine-similarity.md)（真实词向量比相似用的度量）。

---

## 实战挑战 · 急诊脑电片段检索

> 场景说明：θ 带（4~8 Hz）与 α 带（8~13 Hz）的划分是神经工程中的通用约定；本题的二维嵌入和四条模板均为教学构造。真实系统还要处理采样、伪迹、患者基线与在线校准。

急诊监护仪刚收到一段 10 秒脑电。为了把它和既往状态快速比对，前端模型先把每个片段压成一张“坐标卡”：第一维是 **α 带能量**，第二维是 **θ 带能量**。库里有四张已标注模板：

| 模板 | 含义 | 向量 |
| --- | --- | --- |
| A | 清醒闭眼 | $[8, 2]$ |
| B | 困倦过渡 | $[4, 5]$ |
| C | 浅睡慢波 | $[2, 6]$ |
| D | 眨眼伪迹 | $[1, 9]$ |

新片段被嵌成 $q=[7, 3]$。请用平方距离找出最像的历史模板，并判断它更像清醒 α 节律还是伪迹。下面的代码能跑，但距离公式把“作差”写成了“相加”：

```exercise
# @title: 实战挑战：给脑电片段找历史邻居
# @check: 2
# @check: 13
# @check: 34
# @check: 72
# @hint: 嵌入检索先比较“差多少”：每一维用模板减查询（或查询减模板），平方后再求和。
templates = {
    "A 清醒闭眼": [8, 2],
    "B 困倦过渡": [4, 5],
    "C 浅睡慢波": [2, 6],
    "D 眨眼伪迹": [1, 9],
}
query = [7, 3]

for name in templates:
    p = templates[name]
    d2 = (p[0] + query[0])**2 + (p[1] + query[1])**2   # ← 问题在这：这里不该相加
    print(d2)
```

<details>
<summary>点开查看逐步解答</summary>

平方距离不用开方就能比大小：

```python
templates = {
    "A 清醒闭眼": [8, 2],
    "B 困倦过渡": [4, 5],
    "C 浅睡慢波": [2, 6],
    "D 眨眼伪迹": [1, 9],
}
query = [7, 3]

for name in templates:
    p = templates[name]
    d2 = (p[0] - query[0])**2 + (p[1] - query[1])**2
    print(d2)
```

四个输出依次是 `2, 13, 34, 72`，最近邻是 **A 清醒闭眼**：它与新片段只在两条轴上各差 1。这个结果和临床直觉一致——片段的 α 能量明显高于 θ 能量，属于 α 占优图形，而不是以 θ/慢波为主的困倦或浅睡模式。

真实脑电嵌入不会只靠两个手工频带特征，还会在多通道、多频带和形态学特征上学出更高维表示；但“把片段变成向量，再找最近历史样本”的检索骨架是一样的。
</details>
