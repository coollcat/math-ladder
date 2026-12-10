---
title: 第 68 章 · 电子电路与电子设计
short: 电子电路
description: 从电荷、电流、电压到阻抗、功率、半导体与 PCB，一条完整的现代电子工程设计主线。
volume: 6
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 3
---

# 电子电路与电子设计

电子学研究如何**约束电子的运动**，让它按人类的意图搬运能量与信息。它是卷六唯一一门"你做错了会冒烟"的学科——也因此，它是把前面五卷的数学第一次逼到必须兑现的地方。

这一章的主线只有一条：**先建立两个守恒律（KCL / KVL），再引入两个惯性元件（C / L），然后把交流、非线性、反馈、离散化逐层加上去。**

## 路线图

```lab
{
  "type": "mindmap",
  "title": "电子电路与电子设计 · 全章导图",
  "root": {
    "text": "电子电路与电子设计",
    "children": [
      {
        "text": "电荷、电流与电压",
        "children": [
          {
            "text": "水压（水泵给的）",
            "children": []
          },
          {
            "text": "水流量（每秒流过多少升）",
            "children": []
          },
          {
            "text": "伏特",
            "children": []
          }
        ]
      },
      {
        "text": "交流功率与功率因数",
        "children": [
          {
            "text": "有功功率",
            "children": []
          },
          {
            "text": "无功功率",
            "children": []
          },
          {
            "text": "视在功率",
            "children": []
          }
        ]
      },
      {
        "text": "二极管与整流",
        "children": [
          {
            "text": "反向饱和电流",
            "children": []
          },
          {
            "text": "理想因子",
            "children": []
          },
          {
            "text": "热电压",
            "children": []
          }
        ]
      },
      {
        "text": "晶体管：开关与放大",
        "children": [
          {
            "text": "直流电流放大倍数",
            "children": []
          },
          {
            "text": "基极导通压降",
            "children": []
          },
          {
            "text": "饱和压降",
            "children": []
          }
        ]
      },
      {
        "text": "运算放大器：虚短与负反馈",
        "children": [
          {
            "text": "反相放大",
            "children": []
          },
          {
            "text": "同相放大",
            "children": []
          },
          {
            "text": "电压跟随器",
            "children": []
          }
        ]
      },
      {
        "text": "生物电位放大：仪表放大器、CMRR 与驱动右腿",
        "children": [
          {
            "text": "差模电压",
            "children": []
          },
          {
            "text": "共模电压",
            "children": []
          },
          {
            "text": "差分增益",
            "children": []
          }
        ]
      },
      {
        "text": "有源滤波器设计",
        "children": [
          {
            "text": "Butterworth（最平坦）",
            "children": []
          },
          {
            "text": "Bessel",
            "children": []
          },
          {
            "text": "Chebyshev 型",
            "children": []
          }
        ]
      },
      {
        "text": "振荡器与时钟",
        "children": [
          {
            "text": "放大器增益",
            "children": []
          },
          {
            "text": "反馈网络传输系数",
            "children": []
          },
          {
            "text": "环路增益",
            "children": []
          }
        ]
      },
      {
        "text": "电源、稳压与纹波",
        "children": [
          {
            "text": "AMS1117-5.0",
            "children": []
          },
          {
            "text": "MCP1700",
            "children": []
          },
          {
            "text": "Buck 转换器",
            "children": []
          }
        ]
      },
      {
        "text": "DC-DC 变换器：开关 + 储能如何改电压",
        "children": [
          {
            "text": "占空比",
            "children": []
          },
          {
            "text": "开关频率",
            "children": []
          },
          {
            "text": "电感纹波电流",
            "children": []
          }
        ]
      },
      {
        "text": "ADC 与 DAC",
        "children": [
          {
            "text": "分辨率",
            "children": []
          },
          {
            "text": "量化步长（1 LSB）",
            "children": []
          },
          {
            "text": "量化噪声有效值",
            "children": []
          }
        ]
      },
      {
        "text": "从原理图到 PCB",
        "children": [
          {
            "text": "网表检查",
            "children": []
          },
          {
            "text": "DRC",
            "children": []
          },
          {
            "text": "几条硬规则",
            "children": []
          }
        ]
      },
      {
        "text": "电子设计方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "静态/直流",
            "children": []
          },
          {
            "text": "动态/时域",
            "children": []
          }
        ]
      },
      {
        "text": "传输线：当导线比波长还长",
        "children": [
          {
            "text": "特征阻抗",
            "children": []
          },
          {
            "text": "传播速度",
            "children": []
          },
          {
            "text": "线上波长",
            "children": []
          }
        ]
      },
      {
        "text": "欧姆定律与电阻",
        "children": [
          {
            "text": "电压",
            "children": []
          },
          {
            "text": "电流",
            "children": []
          },
          {
            "text": "功率",
            "children": []
          }
        ]
      },
      {
        "text": "基尔霍夫定律与节点分析",
        "children": [
          {
            "text": "第 k 条支路电流",
            "children": []
          },
          {
            "text": "节点 j 的电压",
            "children": []
          },
          {
            "text": "节点 j 与 k 之间的电阻",
            "children": []
          }
        ]
      },
      {
        "text": "分压、分流与戴维南等效",
        "children": [
          {
            "text": "戴维南电压",
            "children": []
          },
          {
            "text": "戴维南电阻",
            "children": []
          },
          {
            "text": "负载电阻",
            "children": []
          }
        ]
      },
      {
        "text": "电容：电压的惯性",
        "children": [
          {
            "text": "储存电荷",
            "children": []
          },
          {
            "text": "电流",
            "children": []
          },
          {
            "text": "水位",
            "children": []
          }
        ]
      },
      {
        "text": "电感：电流的惯性",
        "children": [
          {
            "text": "电压",
            "children": []
          },
          {
            "text": "顶住的量",
            "children": []
          },
          {
            "text": "定义式",
            "children": []
          }
        ]
      },
      {
        "text": "RC 一阶响应与时间常数",
        "children": [
          {
            "text": "自然常数",
            "children": []
          },
          {
            "text": "阶跃幅值",
            "children": []
          },
          {
            "text": "RC 一阶电路",
            "children": []
          }
        ]
      },
      {
        "text": "RLC 二阶与阻尼振荡",
        "children": [
          {
            "text": "无阻尼自然角频率",
            "children": []
          },
          {
            "text": "自然频率",
            "children": []
          }
        ]
      },
      {
        "text": "相量法与阻抗",
        "children": [
          {
            "text": "电阻（实部）",
            "children": []
          },
          {
            "text": "感抗",
            "children": []
          },
          {
            "text": "三种基本元件的阻抗",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 640,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [电荷、电流与电压](./10-charge-current.md)——手机壳上印着"4000 mAh"，可"毫安时"既不是电流也不是能量，它到底是什么？
2. [欧姆定律与电阻](./20-ohm-lab.md)——5 V 电源点一颗 LED，为什么直连就烧、串一颗 150 Ω 就活？
3. [基尔霍夫定律与节点分析](./30-kcl-kvl.md)——一张电路图有十几个节点，凭什么列几个方程就能全部解出？
4. [分压、分流与戴维南等效](./40-divider-thevenin.md)——传感器明明输出 9 V，接到单片机上只剩 6.5 V，电压被谁偷走了？
5. [电容：电压的惯性](./50-capacitor-lab.md)——为什么每颗芯片的电源脚旁都要蹲一颗 0.1 µF 的小电容？
6. [电感：电流的惯性](./60-inductor-lab.md)——断开继电器的一瞬间，12 V 的电源能打出 268 V 的火花。
7. [RC 一阶响应与时间常数](./70-rc-step.md)——"1τ 到 63%"这句话，撑起了从按键消抖到采样保持的半壁江山。
8. [RLC 二阶与阻尼振荡](./80-rlc-ring.md)——上电的那一下过冲，是振铃、临界还是迟钝，只由一个数 ζ 说了算。
9. [相量法与阻抗](./90-impedance-phasor.md)——把 R、L、C 画到复平面上，交流电路退化成矢量加法。
10. [交流功率与功率因数](./100-ac-power.md)——电表只按"真正干的活"收钱，电线却要按"搬运的总量"来配。
11. [二极管与整流](./110-diode-rectifier.md)——0.7 V 这个数字到底从哪来，以及充电器里的"220 V 变 5 V"第一步做了什么。
12. [晶体管：开关与放大](./120-transistor-switch.md)——20 mA 的 GPIO 如何驱动 80 mA 的继电器，以及"放大"与"饱和"的分界线。
13. [运算放大器：虚短与负反馈](./130-opamp-lab.md)——一颗 LM358 加两颗电阻，就能得到分毫不差的 47 倍增益。
14. [生物电位放大：仪表放大器、CMRR 与驱动右腿](./135-instrumentation-amp.md)——10 µV 的脑电坐在伏级共模和几百 mV 电极偏置上，怎么把它干净地拎出来？
15. [有源滤波器设计](./140-active-filter.md)——用心电放大器把 50 Hz 工频挡在门外，斜率 −20 还是 −40 dB/dec？
16. [振荡器与时钟](./150-oscillator-circuit.md)——没有输入信号，一块电路凭什么自己唱起来？
17. [电源、稳压与纹波](./160-power-regulator.md)——7805 为什么烫手，以及"平均值够高"为什么救不了你。
18. [DC-DC 变换器：开关 + 储能如何改电压](./165-dc-dc-converter.md)——12 V 铅酸电池要给 5 V/2 A 供电，上一课的 7805 白白烧掉 14 W 热，拇指大的 Buck 模块凭什么温温地干活？
19. [ADC 与 DAC](./170-adc-dac.md)——模拟与数字之间有两道门：采样把时间切段，量化把幅度分级。
20. [从原理图到 PCB](./180-pcb-flow.md)——同一个错误，在网表阶段改是零成本，在制板后改就是灾难。
21. [电子设计方法地图](./190-method-map.md)——按症状分诊：冒烟找谁、噪声找谁、振荡找谁？
22. [传输线：当导线比波长还长](./195-transmission-line.md)——同一根同轴电缆，接 1 MHz 像理想短接线、接 1 GHz 波形剧烈起伏，差别只在波长与线长的尺度；

## 方法主线

**守恒 → 惯性 → 复数 → 非线性 → 反馈 → 离散。**

前四课建立"电路是一个线性方程组"的世界观；五六两课引入储能元件，方程变成微分方程；九十两课用复数把微分方程打回代数；十一、十二课承认世界是非线性的，用分段与工作点近似；十三到十七课用负反馈把"不确定的器件"变成"确定的系统"；最后三课把模拟世界交还给数字世界。

## 生产状态

本章二十二门课程全线成型：地基四课（电荷电流 → 欧姆定律 → 基尔霍夫 → 戴维南），动态四课（电容 → 电感 → RC → RLC），交流两课（相量阻抗 → 交流功率），有源电路四课（二极管 → 晶体管 → 运放 → 仪表放大器），系统六课（有源滤波 → 振荡器 → 电源稳压 → DC-DC → ADC/DAC → 传输线），工程两课（PCB 流程 → 方法地图）。

电路实验台可拖动：节点电压、瞬态波形、扫频曲线全部由在线电路引擎真解，不是预渲染的动画；新增的生物电位放大课用可调电阻容差的 CMRR 曲线与浮窗 Python 演示误差链。

## 实战挑战 · 5 V 点亮一颗 LED

> 场景说明：红色 LED 正向压降约 2.0 V、额定工作电流 20 mA，5 V 逻辑电源供电，均为公开器件手册的典型值。本题的操作情境为教学构造。

手头有一颗红色 LED（正向压降 $V_f = 2.0$ V，想要 20 mA 的工作电流）和一个 5 V 电源。直连会烧，必须串一颗限流电阻。下面这段代码忘了考虑 LED 自己吃掉的那 2 V，修到输出 `150.0`：

```exercise
# @title: 实战挑战：5 V 点亮 LED 要串多大电阻
# @check: 150.0
# @hint: 电阻分到的是「电源电压减去 LED 正向压降」后剩下的那部分电压；欧姆定律 R = V/I，电流 20 mA 要先换成 0.02 A
Vcc = 5.0          # 电源电压（V）
Vf = 2.0           # LED 正向压降（V）
I = 20.0 / 1000.0  # 目标电流（A）
R = Vcc / I        # ← 问题在这：电阻两端的电压不是全部 5 V
print(R)
```

<details>
<summary>点开查看逐步解答</summary>

1. LED 导通后两端压降锁在 $V_f = 2.0$ V，剩下的 $5.0 - 2.0 = 3.0$ V 全部落在电阻上；
2. 串联电路电流处处相等，电阻上流过的也是 20 mA = 0.02 A；
3. 欧姆定律：$R = \dfrac{3.0}{0.02} = 150\ \Omega$；
4. 校验功率：$P = I^2 R = 0.02^2 \times 150 = 0.06$ W = 60 mW，远低于 1/4 W 电阻的额定功率，安全。

初始代码算出 250 Ω——它把 5 V 全部分给了电阻，电流会掉到 12 mA，LED 偏暗。这个"忘记扣掉器件自身压降"的错误，是电子学入门的第一号事故。

</details>

相关课程：[欧姆定律与电阻](./20-ohm-lab.md) · [分压、分流与戴维南等效](./40-divider-thevenin.md) · [晶体管：开关与放大](./120-transistor-switch.md)
