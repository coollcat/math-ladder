---
title: 第 28 章 · 组合数学
short: 组合
description: 从乘法原理走向容斥、递推、生成函数与二项式结构。
volume: 3
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 3
---

# 组合数学

组合研究“有多少种方式”。本章把卷一的排列组合扩展为系统方法：分类不重不漏、排除重复、用递推处理依赖，用生成函数把计数问题变成代数问题。

## 学习路线

```lab
{
  "type": "mindmap",
  "title": "组合数学 · 全章导图",
  "root": {
    "text": "组合数学",
    "children": [
      {
        "text": "加法原理与乘法原理进阶",
        "children": [
          {
            "text": "不重不漏",
            "children": []
          },
          {
            "text": "独立",
            "children": []
          },
          {
            "text": "先分清「或」与「且」，再动手算",
            "children": []
          }
        ]
      },
      {
        "text": "排列、组合与多重集",
        "children": [
          {
            "text": "全排列",
            "children": []
          },
          {
            "text": "排列与组合的分野现场",
            "children": []
          },
          {
            "text": "用阶乘批量生产组合数",
            "children": []
          }
        ]
      },
      {
        "text": "容斥原理",
        "children": [
          {
            "text": "七块地皮，每块被数几次",
            "children": []
          },
          {
            "text": "让机器执行加减节奏",
            "children": []
          },
          {
            "text": "三个圈的会计现场",
            "children": []
          }
        ]
      },
      {
        "text": "鸽笼原理",
        "children": [
          {
            "text": "加强形式",
            "children": []
          },
          {
            "text": "存在性结论",
            "children": []
          },
          {
            "text": "简单形式",
            "children": []
          }
        ]
      },
      {
        "text": "递推与特征方程",
        "children": [
          {
            "text": "二阶线性常系数递推",
            "children": []
          },
          {
            "text": "斐波那契长期看就是黄金比例的等比数列",
            "children": []
          },
          {
            "text": "相邻项比值悄悄靠向谁",
            "children": []
          }
        ]
      },
      {
        "text": "普通生成函数入门",
        "children": [
          {
            "text": "数列",
            "children": []
          },
          {
            "text": "系数",
            "children": []
          },
          {
            "text": "卷积",
            "children": []
          }
        ]
      },
      {
        "text": "Catalan 数与 Stirling 数：两类会数数的数列",
        "children": [
          {
            "text": "第二类",
            "children": []
          },
          {
            "text": "第一类",
            "children": []
          },
          {
            "text": "中心二项式系数",
            "children": []
          }
        ]
      },
      {
        "text": "二项式系数与杨辉三角",
        "children": [
          {
            "text": "对称性",
            "children": []
          },
          {
            "text": "行和",
            "children": []
          },
          {
            "text": "单峰性",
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

1. [加法原理与乘法原理进阶](./10-count-principles.md)——你要从家到新学校报到，行李很多，只能坐车；
2. [排列、组合与多重集](./20-permutations-combinations.md)——班上选三人参加数学竞赛；
3. [容斥原理](./30-inclusion-exclusion.md)——班主任做统计："报数学社的举手"——45 只手；
4. [鸽笼原理](./40-pigeonhole.md)——任意挑 13 个人，断言：其中必有两人出生在同一个月；
5. [递推与特征方程](./50-recurrence-characteristic.md)——楼梯有 10 级，你每次跨 1 级或 2 级；
6. [普通生成函数入门](./55-generating-functions.md)——规格表永远列不完的挂面压进一枚系数胶囊：递推雪球当场升级成多项式代数；
7. [Catalan 数与 Stirling 数](./57-catalan-stirling.md)——同一串 1、2、5、14、42 同时数着括号、二叉树、三角剖分、Dyck 路径与栈序列；另一头分堆与排圈各归一队。通项里那个"除以 n+1"到底在剪掉什么？
8. [二项式系数与杨辉三角](./60-binomial-pascal.md)——$(a+b)^2$ 端出 $1,2,1$，$(a+b)^4$ 又端出 $1,4,6,4,1$：展开式的系数和杨辉三角看着眼熟？；

## 前置回望

卷一已经建立排列组合、概率份额和数学归纳法；本章让这些技巧成为可迁移的离散建模工具。

## 交互形态

- 格路计数器（待实现，见规划）；
- 容斥区域高亮（当前用 matplotlib 三圈 Venn + 数值核算替代）；
- 杨辉三角递推实验（当前用浮窗 Python 生成 + 热力图替代）；
- 生成函数系数提取（当前用浮窗 Python 卷积机器 + 部分和读数曲线替代）；
- Catalan 递推表与 Stirling 表（当前用浮窗 Python 逐格对拍递推、闭式与行和替代）。

:::note[生产状态]

8 / 8 个规划模块全部建成正式课，本章完工；各课之间的衔接互链（特征方程 → 生成函数 → Catalan/Stirling → 杨辉三角）已接通。

:::

## 实战挑战 · 双色球头奖有多大

中国福利彩票"双色球"的公开规则：从 33 个红球中挑 **6 个**（号码**不计顺序**），再从 16 个蓝球中挑 **1 个**，7 个号全对即中一等奖。头奖概率是彩票店里流传最广也最常被算错的数字——错就错在"顺不顺序"这一念之间。情境改编自公开彩票规则与概率科普材料（非考题）。

**(a)** 红球共有多少种组合？
**(b)** 一注完整号码（红 + 蓝）共有多少种？
**(c)** 于是头奖概率的分母是多少？算完再感受一下这个数。

```exercise
# @title: 实战挑战：双色球头奖概率
# @check: 1107568
# @check: 17721088
# @hint: 彩票不计顺序：6 个红球的 720 种站姿算同一注。初始代码把顺序当了真。
ordered_red = 33 * 32 * 31 * 30 * 29 * 28   # 六个红球按顺序抽取的种数
blue_choices = 16                            # 蓝球从 16 个里挑 1 个

red_combos = ordered_red                     # ← 问题在这：还需除以 720 才是不计顺序的组合数
print(red_combos)
print(red_combos * blue_choices)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 若讲究顺序，红球有 $33 \times 32 \times 31 \times 30 \times 29 \times 28$ 种抽法；但同一组 6 个号码在开奖时被算了 $6! = 720$ 次"站姿"，所以组合数为

$$\frac{33 \times 32 \times 31 \times 30 \times 29 \times 28}{720} = \frac{797448960}{720} = 1107568$$

这正是 $C(33,6)$——第 20 课的组合公式在彩票店的实体化。

**(b)** 蓝球独立挑选、16 种可能，两阶段串联用乘法原理：

$$1107568 \times 16 = 17{,}721{,}088$$

**(c)** 头奖只有一种号码组合能命中，故概率为 $\dfrac{1}{17721088} \approx 0.0000056\%$。直观对比：比"从 1770 多万人的体育场里被随机点名"还难一点。每注 2 元、全包所有组合需约 3544 万元——期望收益为负是所有乐透型彩票的数学宿命。

验算习惯：先算排列再除以 $k!$ 的"两段式"，正是 [排列、组合与多重集](./20-permutations-combinations.md) 的核心动作；"红 × 蓝"的独立阶段则来自 [加法原理与乘法原理进阶](./10-count-principles.md)。
</details>

## 实战挑战 · 组合数别漏了分母

组合数 $C(n,k)=\frac{n!}{k!(n-k)!}$，分母里除了 $k!$ 还有 $(n-k)!$。下面算 $C(5,2)$ 漏了 $(n-k)!$，修到输出 `10`：

```exercise
# @title: 实战挑战：组合数别漏了分母
# @check: 10
# @hint: C(n,k) = n! / (k! · (n-k)!)，分母有两个阶乘。
def fact(m):              # 阶乘：1×2×…×m
    f = 1
    for i in range(1, m + 1):
        f = f * i
    return f

n, k = 5, 2
c = fact(n) // (fact(k))     # ← 问题在这：漏了 fact(n-k)
print(c)
```

<details>
<summary>点开查看逐步解答</summary>

组合数公式的分母是 $k!$ 与 $(n-k)!$ 的乘积：

```py
c = fact(n) // (fact(k) * fact(n - k))   # 120 // (2 * 6)
print(c)                                 # 10
```

改完：$C(5,2)=\frac{5!}{2!\cdot3!}=\frac{120}{2\times6}=10$。初始代码只除了 $k!$，得 $\frac{120}{2}=60$——那其实是"从 5 个里有序选 2 个"的排列数。组合与排列差的那一个 $(n-k)!$，正是"选出来之后不计顺序"的关键。

</details>

