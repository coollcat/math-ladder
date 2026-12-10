---
title: 第 59 章 · 量子信息
short: 量子信息
description: 用复向量空间重写概率与信息：量子比特、Bloch 球、张量积、纠缠与量子门。
volume: 5
layer: L11
track:
  - information-learning
  - scientific-computing
stage: research-elective
difficulty: 5
---

# 量子信息

量子计算不需要物理实验也能讲清骨架：状态是归一化复向量，演化是酉矩阵，测量是概率投影。本章只用线性代数和一点复数，把"叠加、纠缠、干涉"变成可计算的几何。

十四门正式课已全部按下列路线图上线：

```lab
{
  "type": "mindmap",
  "title": "量子信息 · 全章导图",
  "root": {
    "text": "量子信息",
    "children": [
      {
        "text": "量子比特与叠加",
        "children": [
          {
            "text": "振幅",
            "children": []
          },
          {
            "text": "因子",
            "children": []
          },
          {
            "text": "全局相位",
            "children": []
          }
        ]
      },
      {
        "text": "测量与玻恩规则",
        "children": [
          {
            "text": "结果为 0 的概率",
            "children": []
          },
          {
            "text": "投影",
            "children": []
          },
          {
            "text": "归一化保证合法性",
            "children": []
          }
        ]
      },
      {
        "text": "单比特门与矩阵表示",
        "children": [
          {
            "text": "原则上不丢失信息",
            "children": []
          },
          {
            "text": "酉矩阵",
            "children": []
          },
          {
            "text": "量子门",
            "children": []
          }
        ]
      },
      {
        "text": "纠缠与贝尔不等式一瞥",
        "children": [
          {
            "text": "经典隐变量（事前约定）",
            "children": []
          },
          {
            "text": "量子力学",
            "children": []
          },
          {
            "text": "关联函数与 CHSH 组合",
            "children": []
          }
        ]
      },
      {
        "text": "密度矩阵：混合态的账本",
        "children": [
          {
            "text": "外积",
            "children": []
          },
          {
            "text": "纯度",
            "children": []
          },
          {
            "text": "纯态判据",
            "children": []
          }
        ]
      },
      {
        "text": "复内积空间回顾与 Dirac 记号",
        "children": [
          {
            "text": "右矢（ket）",
            "children": []
          },
          {
            "text": "左矢（bra）",
            "children": []
          },
          {
            "text": "内积（bra+ket 扣合）",
            "children": []
          }
        ]
      },
      {
        "text": "量子信息论：von Neumann 熵与被限定的信道",
        "children": [
          {
            "text": "密度矩阵",
            "children": []
          },
          {
            "text": "特征值",
            "children": []
          },
          {
            "text": "Holevo 界",
            "children": []
          }
        ]
      },
      {
        "text": "Bloch 球：单量子比特的几何地图",
        "children": [
          {
            "text": "半角",
            "children": []
          },
          {
            "text": "布洛赫球参数化",
            "children": []
          },
          {
            "text": "布洛赫矢量",
            "children": []
          }
        ]
      },
      {
        "text": "干涉直觉与 Hadamard 实验",
        "children": [
          {
            "text": "干涉条件",
            "children": []
          },
          {
            "text": "每个个体的振幅账本",
            "children": []
          },
          {
            "text": "移相器",
            "children": []
          }
        ]
      },
      {
        "text": "张量积：维数爆炸从哪里来",
        "children": [
          {
            "text": "联合基",
            "children": []
          },
          {
            "text": "n 比特态维数",
            "children": []
          },
          {
            "text": "并行威力",
            "children": []
          }
        ]
      },
      {
        "text": "量子傅里叶变换与相位估计：Shor 算法的引擎",
        "children": [
          {
            "text": "空间维数",
            "children": []
          },
          {
            "text": "次单位根",
            "children": []
          },
          {
            "text": "未知相位",
            "children": []
          }
        ]
      },
      {
        "text": "Grover 与 Shor：量子加速的样板间",
        "children": [
          {
            "text": "Oracle",
            "children": []
          },
          {
            "text": "扩散算子",
            "children": []
          },
          {
            "text": "Grover 角",
            "children": []
          }
        ]
      },
      {
        "text": "量子纠错：不能克隆怎么备份",
        "children": [
          {
            "text": "Pauli 算符",
            "children": []
          },
          {
            "text": "逻辑算符",
            "children": []
          },
          {
            "text": "稳定子生成元",
            "children": []
          }
        ]
      },
      {
        "text": "应用展望：隐形传态选讲与量子机器学习接口",
        "children": [
          {
            "text": "CNOT 门",
            "children": []
          },
          {
            "text": "隐形传态协议",
            "children": []
          },
          {
            "text": "四条分支只取两个值，平均恒为 0.5",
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

1. [量子比特与叠加](./10-qubit-superposition.md)——抛一枚硬币，落定前用手掌盖住——它是正面还是反面？；
2. [测量与玻恩规则](./20-measurement-born.md)——一台制备机器，每次都吐出一模一样的状态，读数却像掷骰子：玻恩规则给概率立账；
3. [单比特门与矩阵表示](./30-single-qubit-gates.md)——经典计算机靠逻辑门干活：与、或、非，把比特搅来搅去算出答案；
4. [纠缠与贝尔不等式一瞥](./40-entanglement-bell.md)——把一对骰子分寄给北京和巴黎的朋友；
5. [密度矩阵：混合态的账本](./45-density-matrix.md)——制备机器会手抖、纠缠态不肯交代局部家底：一本升级账全记下；
6. [复内积空间回顾与 Dirac 记号](./50-dirac-inner-product.md)——bra 就是共轭转置，ket 就是列向量：墨水换了，数学没换；
7. [量子信息论：von Neumann 熵与被限定的信道](./55-quantum-information-theory.md)——香农熵的量子版就是密度矩阵的熵，而 Holevo 界给出了"一个量子比特最多能捎带多少经典信息"的硬上限
8. [Bloch 球：单量子比特的几何地图](./60-bloch-sphere.md)——把整枚量子比特摊在一张球面上：纬度管概率，经度管相位；
9. [干涉直觉与 Hadamard 实验](./70-interference-hadamard.md)——挡住一条光路反而更亮：振幅相长相消，Hadamard 当堂演示；
10. [张量积：维数爆炸从哪里来](./80-tensor-product-dimension.md)——两枚比特手拉手，状态空间不是 2+2 而是 2×2：指数账从这里起步；
11. [量子傅里叶变换与相位估计](./83-qft-phase-estimation.md)——受控相位把未知相位抄成频率，逆 QFT 再把频率读成整数：Shor 的心脏；
12. [Grover 与 Shor：量子加速的样板间](./85-grover-shor.md)——搜索按根号 N 收工、分解靠周期换因数：两台招牌机器的干涉现场；
13. [量子纠错：不能克隆怎么备份](./87-quantum-error-correction.md)——不能复制，就把一个逻辑比特编码进纠缠子空间，只测错误不测数据；
14. [应用展望：隐形传态选讲与量子机器学习接口](./90-teleportation-outlook.md)——一对接纠缠比特加两条经典短信，把未知状态原样搬走，顺脚跨进量子机器学习门口。

## 前置回望

第 12 章的复数乘法=旋转和欧拉公式是酉演化的种子；第 21 章的内积、特征值与 SVD 提供全部线性代数；第 40 章的熵用于刻画纠缠与信息；第 36 章的概率解释测量结果。Dirac 记号一课再回收三样更早的旧料：复平面与共轭（第 12 章）、点积的"合拍度"直觉（第 11 章）、Hilbert 空间的内积公理与完备性（第 26 章）——bra 就是共轭转置，ket 就是列向量，墨水换了数学没换。

## 实战挑战

Alice 和 Bob 对比测量基后留下 5000 个筛后比特。窃听者 Eve 用拦截—重发攻击随机选基，其中约一半选错；她选错时会把原状态坍缩成随机答案再转发，Bob 在这些位置约有半数收到和 Alice 不同的比特。请算出这轮筛后通信的错误率和可疑错误数。

```exercise
# @title: BB84 窃听指纹
# @check: 1250
# @check: 0.25
# @hint: Eve 选错基只是让错误有机会出现；这一半位置里还要再有一半真的变成 Bob 的错码。
sifted = 5000
eve_wrong_basis = round(sifted / 2)

bob_errors = eve_wrong_basis          # ← 错在这：选错基不等于每次都造成错码
qber = bob_errors / sifted
print(bob_errors)
print(round(qber, 2))
```

<details>
<summary>点开查看逐步解答</summary>

Eve 选错的约 $2500$ 个位置会被重新随机化；其中约 $\frac12\times2500=1250$ 个会和 Alice 原比特不同。因此筛后误码率约为 $QBER=\frac{1250}{5000}=0.25$。公开比对一小部分筛后比特时，这么高的错误率会立刻暴露窃听者。

```python
sifted = 5000
eve_wrong_basis = round(sifted / 2)
bob_errors = round(eve_wrong_basis / 2)
qber = bob_errors / sifted
print(bob_errors)
print(round(qber, 2))
```
</details>

## 交互形态

已落地（随本章十四讲上线）：

- 振幅的复平面肖像：模长才是要紧量（第 10 课，complexplane 组件）；
- 全局相位转盘：转圈不改变身份（第 10 课，unitcircle 组件）；
- 互补概率此消彼长曲线（第 20 课，plot 组件 + 浮窗掷一万次统计实验）；
- X 门矩阵动作演示：交换两坐标的镜像动作（第 30 课，matrix 组件）；
- 贝尔关联对决：量子 cos 曲线对经典折线（第 40 课，plot 组件）；
- 纯度缩水与半径收缩同框曲线 + 退相干指数蒸发滑块（第 45 课，plot 组件）；
- 实向量合拍读数到复内积的桥（第 50 课，dotprod 组件）；
- 纬度双刻度联动曲线：概率半角 vs 高度整角（第 60 课，plot 组件 + 赤道巡航滑块）；
- 马赫-曾德尔互补条纹曲线 + 移相器浮窗扫描（第 70 课，plot 组件）；
- 维数翻倍内存台账滑块（第 80 课，浮窗滑块实验）；
- 振幅放大逐轮概率曲线 + 相位轮盘频率滑块（第 85 课，plot 组件）；
- 单比特 QFT 的镜面反射矩阵 + 4 维 QFT 与相位估计读数浮窗（第 83 课，matrix 组件 + 复矩阵模拟）；
- 码距 3 与码距 5 的阈值交叉曲线 + 三比特重复码综合征纠错浮窗（第 87 课，plot 组件 + 枚举式纠错模拟）；
- 隐形传态四分支纠错核对表（第 90 课，浮窗全协议实验）。

仍为规划（后续升级）：

- Bloch 球旋转台（当前以纬度曲线 + 赤道巡航滑块替代）；
- 多门序列模拟器。

:::note[生产状态]

本章十四门正式课已全部按路线图上线：量子比特与叠加、测量与玻恩规则、单比特门与矩阵表示、纠缠与贝尔不等式、密度矩阵（混合态账本，偏迹与退相干，2026-08-28 插缝）、复内积空间与 Dirac 记号、量子信息论（von Neumann 熵与 Holevo 界）、Bloch 球几何、干涉与 Hadamard、张量积维数账、量子傅里叶变换与相位估计（Shor 的引擎，2026-08-28 插缝）、Grover 与 Shor 样板间（振幅放大与周期归约，2026-08-28 插缝）、量子纠错（三比特重复码与阈值定理，2026-08-28 插缝）、隐形传态与 QML 展望收官。每课配判题式练习与浮窗实验，形成完整可交互闭环。

:::

## 实战挑战 · 玻恩规则：概率是振幅的平方

玻恩规则：态 $|\psi\rangle = a|0\rangle + b|1\rangle$ 测量得到 $|0\rangle$ 的概率是 $|a|^2$，不是 $a$ 本身。均匀叠加态 $|\psi\rangle = \frac1{\sqrt2}(|0\rangle+|1\rangle)$ 测得 $|0\rangle$ 的概率是 $\frac12$。下面这题忘了平方，修到输出 `0.5`：

```exercise
# @title: 实战挑战：玻恩规则别忘平方
# @check: 0.5
# @hint: 概率 = 振幅的平方 |a|²，不是振幅 a 本身。
import math

a = 1 / math.sqrt(2)    # 振幅 1/√2
p = a                   # ← 问题在这：漏了平方
print(round(p, 3))
```

<details>
<summary>点开查看逐步解答</summary>

玻恩规则取振幅的**模平方**：

```py
p = a * a            # (1/√2)² = 1/2
print(round(p, 3))   # 0.5
```

改完：$|a|^2 = (\frac1{\sqrt2})^2 = 0.5$。初始代码输出 $0.707$，那是振幅本身——振幅可以是负的、复数，但概率必须是 $[0,1]$ 的实数，所以一定要取模平方。这条规则是量子力学从"叠加态"走到"观测结果"的唯一桥梁。

</details>
