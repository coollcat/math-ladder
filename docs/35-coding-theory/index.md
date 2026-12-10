---
title: 第 35 章 · 编码理论
short: 编码理论
description: 在噪声中可靠传信：汉明距离、纠错码、线性码与信息边界。
volume: 3
layer: L4
track:
  - discrete-computing
  - information-learning
stage: university-core
difficulty: 4
---

# 编码理论

通信总会遇到噪声。编码通过刻意加入冗余，使接收方能发现错误甚至纠正错误；距离和球 packing 决定了纠错能力。

## 课程地图

17 门课按顺序学习：

```lab
{
  "type": "mindmap",
  "title": "编码理论 · 全章导图",
  "root": {
    "text": "编码理论",
    "children": [
      {
        "text": "通信模型与噪声",
        "children": [
          {
            "text": "二元对称信道",
            "children": []
          },
          {
            "text": "拉长消息，看风险怎么长大",
            "children": []
          },
          {
            "text": "用固定种子模拟一条信道",
            "children": []
          }
        ]
      },
      {
        "text": "冗余、检错与纠错",
        "children": [
          {
            "text": "不加冗余",
            "children": []
          },
          {
            "text": "奇偶校验",
            "children": []
          },
          {
            "text": "冗余率",
            "children": []
          }
        ]
      },
      {
        "text": "重复码与多数表决",
        "children": [
          {
            "text": "三重复读的错误率骤降",
            "children": []
          },
          {
            "text": "手写投票机",
            "children": []
          }
        ]
      },
      {
        "text": "奇偶校验",
        "children": [
          {
            "text": "校验子",
            "children": []
          },
          {
            "text": "二格钟面就是奇偶机器",
            "children": []
          },
          {
            "text": "编码与报警",
            "children": []
          }
        ]
      },
      {
        "text": "Hamming 距离",
        "children": [
          {
            "text": "点几位，看星号长出来",
            "children": []
          },
          {
            "text": "枚举所有 3 位串的两两距离",
            "children": []
          }
        ]
      },
      {
        "text": "最近邻译码",
        "children": [
          {
            "text": "译码平票",
            "children": []
          },
          {
            "text": "把八个串摆成立方体，看最近邻落谁家",
            "children": []
          },
          {
            "text": "给每个接收块列距离表",
            "children": []
          }
        ]
      },
      {
        "text": "线性码",
        "children": [
          {
            "text": "两个基码字，摊开一整座码本",
            "children": []
          },
          {
            "text": "用基向量生成整座码本",
            "children": []
          }
        ]
      },
      {
        "text": "生成矩阵与校验矩阵",
        "children": [
          {
            "text": "一条流水线从消息走到校验子",
            "children": []
          },
          {
            "text": "\\mathbb F_2 矩阵流水线",
            "children": []
          }
        ]
      },
      {
        "text": "Hamming(7,4) 码",
        "children": [
          {
            "text": "角色",
            "children": []
          },
          {
            "text": "三条奇偶方程拼出一个门牌号",
            "children": []
          },
          {
            "text": "校验子地址机",
            "children": []
          }
        ]
      },
      {
        "text": "纠错能力与最小距离",
        "children": [
          {
            "text": "让程序找短板",
            "children": []
          }
        ]
      },
      {
        "text": "卷积码直观预告",
        "children": [
          {
            "text": "把状态机画成网格图",
            "children": []
          },
          {
            "text": "一步步推进状态机",
            "children": []
          }
        ]
      },
      {
        "text": "循环码与多项式视角",
        "children": [
          {
            "text": "生成多项式",
            "children": []
          },
          {
            "text": "最高次",
            "children": []
          },
          {
            "text": "三格钟面模拟位置轮换",
            "children": []
          }
        ]
      },
      {
        "text": "LDPC 思想预告",
        "children": [
          {
            "text": "让检查节点互相传话，自己把错找出来",
            "children": []
          },
          {
            "text": "把校验子当线索指纹",
            "children": []
          }
        ]
      },
      {
        "text": "Reed-Solomon 码",
        "children": [
          {
            "text": "不是",
            "children": []
          },
          {
            "text": "不要拿一套的 g 去配另一套的伴随式",
            "children": []
          },
          {
            "text": "求值码",
            "children": []
          }
        ]
      },
      {
        "text": "Polar 码与 Turbo 码：靠迭代逼近香农极限",
        "children": [
          {
            "text": "码率",
            "children": []
          },
          {
            "text": "每比特信噪比",
            "children": []
          },
          {
            "text": "信道容量（BEC）",
            "children": []
          }
        ]
      },
      {
        "text": "信息论衔接：冗余与熵预告",
        "children": [
          {
            "text": "二元熵的小山峰",
            "children": []
          },
          {
            "text": "用 math.log2 把熵算出来",
            "children": []
          }
        ]
      },
      {
        "text": "编码理论方法地图",
        "children": [
          {
            "text": "码率",
            "children": []
          },
          {
            "text": "最小距离",
            "children": []
          },
          {
            "text": "约束长度 / 图规模",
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

1. [通信模型与噪声](./10-channel-model.md)——噪声如何被建模成长期风险？
2. [冗余、检错与纠错](./15-redundancy-detection.md)——备用线索要买多少，买到哪种能力？
3. [重复码与多数表决](./20-repetition-code.md)——最朴素的纠错边界在哪里？
4. [奇偶校验](./25-parity-check.md)——一位警报能发现什么、漏掉什么？
5. [Hamming 距离](./30-hamming-distance.md)——二进制串之间的差异怎么量？
6. [最近邻译码](./35-nearest-neighbor-decoding.md)——什么时候可以安全选最近的灯塔？
7. [线性码](./40-linear-codes.md)——异或结构怎样生成整座码本？
8. [生成矩阵与校验矩阵](./45-generator-parity-matrices.md)——编码器和检查器如何分工？
9. [Hamming(7,4) 码](./50-hamming-74-code.md)——校验子为何能变成出错地址？
10. [纠错能力与最小距离](./55-minimum-distance.md)——距离怎样变成精确保证？
11. [卷积码直观预告](./60-convolutional-preview.md)——编码器带着记忆工作时会发生什么？
12. [循环码与多项式视角](./65-cyclic-polynomial-codes.md)——循环移位为什么是多项式乘法？
13. [LDPC 思想预告](./70-ldpc-preview.md)——稀疏检查图怎样汇聚证据？
14. [Reed-Solomon 码](./72-reed-solomon.md)——CD 刮花、二维码沾咖啡渍、深空信号被噪声淹没，用多项式在有限域上求值就能把数据捞回来；
15. [Polar 码与 Turbo 码：靠迭代逼近香农极限](./74-modern-codes.md)——信道极化与迭代译码如何把差距磨到极限跟前；
16. [信息论衔接：冗余与熵预告](./75-entropy-redundancy.md)——删除冗余和加入冗余为何不矛盾？
17. [编码理论方法地图](./80-method-map.md)——不同系统该按什么坐标选码？

## 前置回望

向量空间提供码字空间，概率描述信道噪声，信息论已经把压缩与纠错的极限写成了香农定理（见第 40 章）。

## 计划交互形态

17 门课已全部上线，以下交互件均已落地：

- `plot` 组件呈现噪声增长、码率与二元熵曲线（信道模型、冗余检错、重复码、熵预告四课）；
- `plot` 另承载 BER 瀑布曲线示意（《Polar 码与 Turbo 码》），信道极化与重复码误码率对拍走浮窗 Python；
- `clockmod` 模拟模 2 奇偶机器和循环位置（奇偶校验、循环码两课）；
- 判题式练习与选择题 17 课全覆盖；信道模拟、多数表决、最近邻搜索、矩阵编码、校验子计算与方法选择全部走浮窗 Python。

未来专属组件规格见仓库内的 COMPONENT_SPEC.md；实现前不引用任何未上线组件。

:::note[生产状态]

本章 17 门正式课已全部完成并通过课程闭环校验。

:::

## 实战挑战 · 旅行者号的深空保险单

1977 年发射的旅行者一号、二号探测器最初只靠内层卷积码保护数据。当扩展任务决定启用图像压缩——压缩后的数据对误码率苛刻得多——工程师在编码流水线外层又加了一道保险：里德-所罗门码 RS(255,223)，与内层约束长度 7、码率 1/2 的卷积码级联使用。这套"外码 + 内码"的组合经受住了几十亿公里的考验，后来成为深空通信 CCSDS 标准的基石。

它的参数恰好是本章每个概念的活教材：每个码块 255 个字节符号，其中 223 个装科学数据，剩下的是校验字节；单个符号就是 8 位，所以一个字节内翻几个位也只算一个符号错误——这正是它擅长扛突发错误的原因。

**题目**

设 $n=255$，$k=223$：

**(a)** 每个码块有多少个校验字节？

**(b)** 这套码最多能纠正每块多少个字节错误？（提示：第 55 课的最小距离账本——纠错半径不超过冗余量的一半。）

**(c)** 码率折合成整数百分比是多少？（先乘 100 再整除，别用小数。）

**(d)** 深空的一次宇宙射线事件在同一块里打翻了 12 个字节，译码器能保证救回来吗？打印比较结果。

第一问已示范方向，把其余三处补齐：

```exercise
# @title: 实战挑战：旅行者号的深空保险单
# @check: 32
# @check: 16
# @check: 87
# @check: True
# @hint: 校验字节数 = 总长 − 数据数；可纠错误数 = 校验数整除 2；百分比先乘 100 再整除；最后一问拿破坏量与可纠上限比大小。
n = 255        # 每个码块的总字节数（旅行者号 RS 码）
k = 223        # 其中真正的数据字节数

burst = 12     # 一次宇宙射线事件打翻的字节数

parity = n + k          # (a) 冗余字节数：方向反了，请改
t = parity // 3         # (b) 可纠正的字节错误上限：对半才对
percent = k // n        # (c) 码率的整数百分比：整数相除会得 0
rescued = burst > t     # (d) 这块还救得回来吗：想想大于号该不该换

print(parity)
print(t)
print(percent)
print(rescued)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 校验字节 $= n - k = 255 - 223 = 32$。

**(b)** RS 码的最小距离是 $n-k+1 = 33$，于是纠错半径 $t=\lfloor 32/2 \rfloor = 16$：每块最多纠正 16 个字节错误。这与真实参数完全一致——旅行者号的 Reed-Solomon 码正是按"255 字节一块、最多纠 16 个字节错"设计的。

**(c)** 码率 $\frac{223}{255}\approx 0.875$；用整数运算 $223 \times 100 // 255 = 87$，即约 87%。换句话说，每传 100 个字节，只有约 87 个是科学数据，其余是为可靠性付的保险费。

**(d)** $12 \le t = 16$，打印 `True`：能救回来。若是 17 个字节，就超出了理论保证——未必无法恢复，但不再有任何承诺，只能听天由命。

正确代码：

```python
n = 255
k = 223
burst = 12

parity = n - k          # 32
t = parity // 2         # 16：整除自动向下取整
percent = k * 100 // n  # 22300 整除 255 得 87
rescued = burst <= t    # 12 <= 16 → True

print(parity)
print(t)
print(percent)
print(rescued)
```

顺带一提：手机扫码时那道被钥匙划花的二维码还能扫出来，用的是同一族 Reed-Solomon 码——L/M/Q/H 四档容错大约对应总码字的 7%、15%、25%、30%。深空与掌心，共享同一份代数保险单。

</details>

相关课程：[Hamming(7,4) 码](./50-hamming-74-code.md)（校验子定位）、[纠错能力与最小距离](./55-minimum-distance.md)（纠错半径公式）、[循环码与多项式视角](./65-cyclic-polynomial-codes.md)（Reed-Solomon 是循环码家族的明星）。

## 实战挑战 · 汉明距离：数不同，不是数相同

两个码字的汉明距离是它们**不同位**的个数。码字 `10101` 与 `11011` 的汉明距离是 3。下面这题数成了相同位，修到输出 `3`：

```exercise
# @title: 实战挑战：汉明距离数不同位
# @check: 3
# @hint: 汉明距离 = 不同的位数，比较时该用 !=。
a = "10101"
b = "11011"
dist = 0
for i in range(len(a)):
    if a[i] == b[i]:     # ← 问题在这：数成了相同位
        dist = dist + 1
print(dist)
```

<details>
<summary>点开查看逐步解答</summary>

汉明距离统计的是**不同**的位：

```py
if a[i] != b[i]:     # 这一位不同才计数
    dist = dist + 1
print(dist)          # 3
```

改完：`10101` 与 `11011` 在第 2、3、4 位不同，汉明距离 $3$。初始代码用 `==`，数的是相同位（$2$）。汉明距离是纠错码的度量尺：码字之间离得越远（最小距离越大），越能纠正错误——"数不同"而不是"数相同"，是这把尺子的起点。

</details>
