---
title: 第 63 章 · 无线电与无线信道
short: 无线电
description: 从电磁波传播、天线增益、链路预算到多径衰落、蜂窝组网、抗衰落三板斧、MIMO 空间复用与卫星定位几何。
volume: 5
layer: L9
track:
  - scientific-computing
  - optimization-control
stage: research-elective
difficulty: 4
---

# 无线电与无线信道

无线电把信号交给空间。距离、地形、天线方向、噪声、反射体和移动速度共同决定一个比特能否抵达接收机。

这一章按下面的路线图推进：

```lab
{
  "type": "mindmap",
  "title": "无线电与无线信道 · 全章导图",
  "root": {
    "text": "无线电与无线信道",
    "children": [
      {
        "text": "电波与频谱：看不见的高速公路",
        "children": [
          {
            "text": "频率",
            "children": []
          },
          {
            "text": "波长",
            "children": []
          },
          {
            "text": "周期",
            "children": []
          }
        ]
      },
      {
        "text": "卫星导航与定位几何：伪距方程、钟差未知数、最小二乘解算与 DOP 精度因子",
        "children": [
          {
            "text": "HDOP/VDOP",
            "children": []
          },
          {
            "text": "最小二乘一行解",
            "children": []
          },
          {
            "text": "指向卫星",
            "children": []
          }
        ]
      },
      {
        "text": "天线方向图与增益",
        "children": [
          {
            "text": "各向同性",
            "children": []
          },
          {
            "text": "半功率波束宽度",
            "children": []
          },
          {
            "text": "分贝换算",
            "children": []
          }
        ]
      },
      {
        "text": "Friis 公式与链路预算",
        "children": [
          {
            "text": "灵敏度",
            "children": []
          },
          {
            "text": "链路余量",
            "children": []
          },
          {
            "text": "衰减指数决定曲线脾气",
            "children": []
          }
        ]
      },
      {
        "text": "多径与衰落：当电波学会走捷径和弯路",
        "children": [
          {
            "text": "Doppler 频移",
            "children": []
          },
          {
            "text": "两径模型",
            "children": []
          },
          {
            "text": "平坦衰落",
            "children": []
          }
        ]
      },
      {
        "text": "蜂窝频率复用：六边形棋盘上的频谱魔术",
        "children": [
          {
            "text": "小区半径",
            "children": []
          },
          {
            "text": "复用距离",
            "children": []
          },
          {
            "text": "复用因子",
            "children": []
          }
        ]
      },
      {
        "text": "噪声系数与级联系统",
        "children": [
          {
            "text": "Friis 级联公式",
            "children": []
          },
          {
            "text": "热噪声底",
            "children": []
          },
          {
            "text": "第一级增益是后级的\"减噪旋钮\"",
            "children": []
          }
        ]
      },
      {
        "text": "大尺度路径损耗与阴影衰落",
        "children": [
          {
            "text": "log-distance 路径损耗模型",
            "children": []
          },
          {
            "text": "与第 30 课的分工",
            "children": []
          },
          {
            "text": "确定底座",
            "children": []
          }
        ]
      },
      {
        "text": "多径、Doppler 与相干带宽",
        "children": [
          {
            "text": "相干时间",
            "children": []
          },
          {
            "text": "Doppler 频移与扩展",
            "children": []
          },
          {
            "text": "多普勒扩展",
            "children": []
          }
        ]
      },
      {
        "text": "分集、均衡与 OFDM 直觉",
        "children": [
          {
            "text": "宽带撞谷，窄带绕谷",
            "children": []
          },
          {
            "text": "分集把深谷降成传奇",
            "children": []
          },
          {
            "text": "均衡器的补丁与它的代价",
            "children": []
          }
        ]
      },
      {
        "text": "MIMO：把空间也变成车道",
        "children": [
          {
            "text": "收发天线数",
            "children": []
          },
          {
            "text": "空间自由度",
            "children": []
          },
          {
            "text": "左右旋转",
            "children": []
          }
        ]
      },
      {
        "text": "无线系统方法地图",
        "children": [
          {
            "text": "覆盖够不够、半径多远",
            "children": []
          },
          {
            "text": "平均信号随距离怎么掉",
            "children": []
          },
          {
            "text": "阴影导致的位置概率",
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

1. [电波与频谱：看不见的高速公路](./10-radio-wave.md)——按下汽车钥匙，隔着两排楼车门"咔哒"解锁了；
2. [天线方向图与增益](./20-antenna-gain.md)——路由器厂商宣传"高增益天线，信号增强 5 倍"！；
3. [Friis 公式与链路预算](./30-friis-budget.md)——路由器说明书上印着：发射功率 20 dBm，灵敏度 −70 dBm；
4. [多径与衰落：当电波学会走捷径和弯路](./40-multipath-fading.md)——老式电视机的雪花时代有个都市传说：有人往天线旁一站，画面立刻模糊；
5. [蜂窝频率复用：六边形棋盘上的频谱魔术](./50-cellular-reuse.md)——一座千万人口的城市，几百万人同时举着手机；
6. [噪声系数与级联系统](./60-noise-figure-cascade.md)——信号还没发烧，噪声已经到岗；
7. [大尺度路径损耗与阴影衰落](./70-path-loss-shadowing.md)——十公里外少一格，不是玄学是对数；
8. [多径、Doppler 与相干带宽](./80-doppler-coherence-bandwidth.md)——你追着基站跑，频率悄悄变了调；
9. [分集、均衡与 OFDM 直觉](./90-diversity-equalizer-ofdm.md)——深谷不再致命的三个保险；
10. [MIMO：把空间也变成车道](./92-mimo-spatial-multiplexing.md)——两支天线各发各的，SVD 把串扰拧成并行子信道；
11. [无线系统方法地图](./95-method-map.md)——实习第一天导师甩来三句话：覆盖、卡顿、打架；先分诊再开药；
12. [卫星导航与定位几何：伪距方程、钟差未知数、最小二乘解算与 DOP 精度因子](./100-gnss-positioning.md)——天上四盏灯，把你钉在地图上。

## 方法主线

用波前动画理解空间传播，用可拖动天线观察方向性，用链路预算表把 dB 变成工程判断；再用随机衰落模型连接概率统计；后半程用级联账本拆噪声系数、用对数直线规划覆盖半径、用两对互补宽度给信道画像，用 SVD 把 MIMO 信道拧成并行车道，最后用卫星几何把第 21 章的最小二乘请回天空。

## 课程地图


## 生产状态

本章十二门正式课全部按九段式齐线（电波→天线→链路预算→衰落→复用→噪声级联→路损阴影→Doppler 相干→分集均衡 OFDM→MIMO 空间复用→卫星定位→方法地图），95 号方法地图回填后收链完毕；实战挑战见上方专节。

## 实战挑战 · Wi-Fi 穿墙链路预算

**背景**（参数出处均为公开资料）：中国工信部规定 2.4 GHz 频段免执照设备 EIRP 不超过 20 dBm（100 mW，天线增益小于 10 dBi 时，信部无〔2002〕353 号通知）；Cisco 无线勘测参考指南给出常见建材在 2.4 GHz 的典型穿透损耗：石膏板隔墙约 3 dB、承重混凝土墙约 12 dB。工程速算公式 FSPL = 32.44 + 20log₁₀(f_MHz) + 20log₁₀(d_km) 在 2450 MHz、5 米处约为 **54 dB**（本挑战直接取用，整数化后正好 54）。

**题目**：路由器（EIRP 取满额 20 dBm）放在客厅，你在卧室刷手机（接收天线按 0 dBi 算），直线距离 5 米，中间隔着 **2 堵石膏板墙 + 1 堵承重混凝土墙**。手机灵敏度 −75 dBm。

- (a) 三堵墙的总穿透损耗是多少 dB？
- (b) 手机收到的功率 Pr = 多少 dBm？
- (c) 相对灵敏度的链路余量还有几 dB？还能愉快刷视频吗？

(a) 已示范：

```exercise
# @title: 实战挑战：三堵墙之后的 Wi-Fi 存活报告
# @check: 18
# @check: -52
# @check: 23
# @hint: 承重墙不是普通隔墙——它要按 12 dB 计账；Pr 与余量都是纯加减法，对照第 30 课的账单格式。
wall_total = 3 + 3 + 3        # ← (a) 问题在这：最后一堵是承重墙，单价不同

pr = 20 - 54 - wall_total     # (b) EIRP − 自由空间损耗 − 穿透损耗
margin = pr + 75              # (c) 余量 = Pr − (−75)
print(wall_total)
print(pr)
print(margin)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 石膏板按 3 dB/堵计两堵，承重墙按 12 dB 计一堵：$3+3+12=18$ dB。把承重墙也当 3 dB 是新手最常见的漏账——误差整整 9 dB，足以让"满格"变"找网"。

**(b)** 链路预算一行加法（第 30 课格式）：$P_r = 20 - 54 - 18 = -52$ dBm。若没有墙，$20-54=-34$ dBm；穿墙吃掉了 18 dB，按每 20 dB 十倍距折算就是 10 的 0.9 次幂 ≈ 8 倍——相当于把距离从 5 米等效拉到约 $5\times8\approx40$ 米，这就是「三堵墙合计 ≈ 八倍距离」的由来（其中承重墙的 12 dB 独占约四倍）。

**(c)** 余量 $=-52-(-75)=23$ dB。结论：能刷，而且家底厚实；但若再叠一层楼板（15~20 dB 量级），余量就见底了。完整代码：

```python
wall_total = 3 + 3 + 12
pr = 20 - 54 - wall_total
margin = pr + 75
print(wall_total, pr, margin)
```

工程哨卡：余量为正且大于 10 dB 才谈得上稳定体验；多径深衰落还要再吃掉 10~20 dB（第 40 课的 Rayleigh 账单），所以现场勘测永远比纸面悲观。
</details>

相关课程：[Friis 公式与链路预算](./30-friis-budget.md)（账单格式）、[多径与衰落：当电波学会走捷径和弯路](./40-multipath-fading.md)（为什么余量要留厚）。

## 实战挑战 · 自由空间损耗：距离的平方

自由空间里接收功率与距离的**平方**成反比：距离翻倍，功率降到 $\frac14$。下面这题只除了距离本身，修到输出 `0.25`：

```exercise
# @title: 实战挑战：自由空间损耗是距离平方
# @check: 0.25
# @hint: 功率 ∝ 1/d²，分母是 d 的平方。
d = 2.0          # 距离（相对原点的倍数）
P1 = 1.0         # 距离 1 时的接收功率
P2 = P1 / d      # ← 问题在这：该除以 d²
print(P2)
```

<details>
<summary>点开查看逐步解答</summary>

自由空间传播损耗与距离平方成反比：

```py
d, P1 = 2.0, 1.0
P2 = P1 / (d * d)   # 1 / 4
print(P2)           # 0.25
```

改完：距离从 1 翻倍到 2，功率从 1 降到 $\frac{1}{2^2}=0.25$。初始代码得 $0.5$，等于把三维空间的能量扩散当成了线性衰减——真实是电波在一个不断膨胀的球面上摊开，面积 $\propto d^2$，所以功率 $\propto \frac1{d^2}$。这正是 Friis 公式里那个 $20\log_{10} d$ 的来历。

</details>

