---
title: 第 69 章 · 数字系统与计算机组成
short: 数字系统
description: 从模拟到数字、布尔代数到补码与 ALU，从锁存器到流水线与缓存——一台计算机是怎么从逻辑门长出来的。
volume: 6
layer: L8
track:
  - discrete-computing
  - information-learning
stage: university-core
difficulty: 3
---

# 数字系统与计算机组成

模拟电路（第 68 章）把数学逼到了必须兑现的地方；这一章把兑现过的信号**彻底交还给数字**——从此不再有噪声累积、不再有器件漂移，一切布尔。而"计算机"并不是被发明的，它是从**一个能记住 1 个位的元件**开始，一级一级长出来的：记住一位 → 记住一串 → 按状态行动 → 按节拍行动 → 会算术 → 会执行指令 → 会流水 → 会记住更多。

## 路线图

```lab
{
  "type": "mindmap",
  "title": "数字系统与计算机组成 · 全章导图",
  "root": {
    "text": "数字系统与计算机组成",
    "children": [
      {
        "text": "从模拟到数字：为什么离散",
        "children": [
          {
            "text": "采样率",
            "children": []
          },
          {
            "text": "电平数",
            "children": []
          },
          {
            "text": "台阶",
            "children": []
          }
        ]
      },
      {
        "text": "时序约束：建立与保持",
        "children": [
          {
            "text": "时钟周期",
            "children": []
          },
          {
            "text": "时钟到输出延迟",
            "children": []
          },
          {
            "text": "组合逻辑延迟",
            "children": []
          }
        ]
      },
      {
        "text": "二进制、定点与补码",
        "children": [
          {
            "text": "位模式",
            "children": []
          },
          {
            "text": "无符号读法",
            "children": []
          },
          {
            "text": "补码读法",
            "children": []
          }
        ]
      },
      {
        "text": "ALU 设计",
        "children": [
          {
            "text": "进位/借位",
            "children": []
          },
          {
            "text": "溢出",
            "children": []
          },
          {
            "text": "4 位 ALU",
            "children": []
          }
        ]
      },
      {
        "text": "单周期数据通路",
        "children": [
          {
            "text": "$0 恒为 0",
            "children": []
          },
          {
            "text": "三条关键语义",
            "children": []
          },
          {
            "text": "指令格式",
            "children": []
          }
        ]
      },
      {
        "text": "指令集与译码",
        "children": [
          {
            "text": "字段语义",
            "children": []
          },
          {
            "text": "寄存器有名字",
            "children": []
          },
          {
            "text": "按补码读",
            "children": []
          }
        ]
      },
      {
        "text": "流水线与冒险",
        "children": [
          {
            "text": "结构冒险",
            "children": []
          },
          {
            "text": "数据冒险",
            "children": []
          },
          {
            "text": "控制冒险",
            "children": []
          }
        ]
      },
      {
        "text": "存储层次与缓存",
        "children": [
          {
            "text": "命中耗时",
            "children": []
          },
          {
            "text": "缺失代价",
            "children": []
          },
          {
            "text": "块大小",
            "children": []
          }
        ]
      },
      {
        "text": "总线、中断与 I/O",
        "children": [
          {
            "text": "地址线",
            "children": []
          },
          {
            "text": "数据线",
            "children": []
          },
          {
            "text": "控制线",
            "children": []
          }
        ]
      },
      {
        "text": "数字系统方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "数值表示",
            "children": []
          },
          {
            "text": "逻辑功能",
            "children": []
          }
        ]
      },
      {
        "text": "布尔代数与逻辑门",
        "children": [
          {
            "text": "（AB）",
            "children": []
          },
          {
            "text": "布尔代数基本恒等式",
            "children": []
          },
          {
            "text": "真值表",
            "children": []
          }
        ]
      },
      {
        "text": "卡诺图与逻辑化简",
        "children": [
          {
            "text": "质蕴涵项",
            "children": []
          },
          {
            "text": "最小覆盖",
            "children": []
          },
          {
            "text": "最小项",
            "children": []
          }
        ]
      },
      {
        "text": "组合逻辑：加法器",
        "children": [
          {
            "text": "产生 G（generate）",
            "children": []
          },
          {
            "text": "传播 P（propagate）",
            "children": []
          },
          {
            "text": "掐断 K（kill）",
            "children": []
          }
        ]
      },
      {
        "text": "多路选择器与译码器",
        "children": [
          {
            "text": "MUX（ 选 1）",
            "children": []
          },
          {
            "text": "译码器（ 线入）",
            "children": []
          },
          {
            "text": "使能端 EN",
            "children": []
          }
        ]
      },
      {
        "text": "锁存器与触发器",
        "children": [
          {
            "text": "电平敏感",
            "children": []
          },
          {
            "text": "边沿触发",
            "children": []
          },
          {
            "text": "亚稳态",
            "children": []
          }
        ]
      },
      {
        "text": "寄存器与移位寄存器",
        "children": [
          {
            "text": "左移（补 0）",
            "children": []
          },
          {
            "text": "右移（补 0）",
            "children": []
          },
          {
            "text": "循环移位",
            "children": []
          }
        ]
      },
      {
        "text": "计数器与时钟分频",
        "children": [
          {
            "text": "模（mod）",
            "children": []
          },
          {
            "text": "回零",
            "children": []
          },
          {
            "text": "分频系数",
            "children": []
          }
        ]
      },
      {
        "text": "同步状态机设计",
        "children": [
          {
            "text": "S0",
            "children": []
          },
          {
            "text": "S1",
            "children": []
          },
          {
            "text": "S2",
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

1. [从模拟到数字：为什么离散](./10-analog-vs-digital.md)——同一只麦克风，采得越稀、量得越粗，声音就烂得越快：离散化的代价与回报。
2. [布尔代数与逻辑门](./20-logic-gates.md)——AND、OR、NOT 三块积木，凭什么能搭出一切计算？
3. [卡诺图与逻辑化简](./30-karnaugh.md)——五个圈省下一半门电路：化简不是 aesthetic，是真金白银。
4. [组合逻辑：加法器](./40-adder-lab.md)——进位从低位一路冲到高位：计算机做的第一件"像计算"的事。
5. [多路选择器与译码器](./50-mux-decoder.md)——一根选择线决定谁通行：数字世界的交通警察。
6. [锁存器与触发器](./60-latch-flipflop.md)——第一个能"记住"的元件：数字世界从此有了记忆。
7. [寄存器与移位寄存器](./70-register-shift.md)——把一串位排成队，左移一位就是乘二。
8. [计数器与时钟分频](./80-counter-lab.md)——靠时钟一步步数数，顺手把高频切成低频。
9. [同步状态机设计](./90-fsm-lab.md)——状态图落成电路：31 章的形式语言在这里接上了线。
10. [时序约束：建立与保持](./100-timing-setup.md)——数据不许在时钟沿附近变卦：违反窗口，电路当场说谎。
11. [二进制、定点与补码](./110-twos-complement.md)——减法用加法做、负数有唯一零：10 章的模运算在这里落地成硬件。
12. [ALU 设计](./120-alu-lab.md)——AND/OR/ADD/SUB 一块芯片全包，四颗标志位报告一切。
13. [单周期数据通路](./130-datapath-single.md)——一条指令的一生：取指、译码、执行、访存、写回。
14. [指令集与译码](./140-isa-decode.md)——32 个位怎么讲清"做什么、对谁做、结果放哪"。
15. [流水线与冒险](./150-pipeline-hazard.md)——把指令叠起来跑，然后处理"后一条要用前一条的结果"这类麻烦。
16. [存储层次与缓存](./160-cache-lab.md)——为什么 CPU 不直接访问内存：局部性 + 一层小而快的记忆。
17. [总线、中断与 I/O](./170-bus-interrupt.md)——键盘按下时 CPU 在干什么：打断它，但要在指令边界上。
18. [数字系统方法地图](./180-method-map.md)——按症状分诊：门不够省找谁、时序违规找谁、缓存不命中找谁？

## 方法主线

**离散 → 逻辑 → 记忆 → 状态 → 节拍 → 算术 → 指令 → 流水 → 层次。**

前五课解决"信号与逻辑"：离散化要付代价，布尔代数是通用语言，化简是省钱，加法器是第一件正经计算。六到十课解决"记忆与时序"：锁存器给了记忆，状态机给了行为，时钟给了节拍，建立保持窗口给了物理底线。十一到十四课解决"算术与指令"：补码让减法消失，ALU 让运算集中，数据通路让指令流动，指令集让软件与硬件签约。最后四课解决"跑得快与记得多"：流水线重叠指令，缓存掩盖延迟，中断让 CPU 一心多用。

## 生产状态

本章十七门课程加一篇方法地图全线成型，十七个专属 lab 组件全部就绪：卡诺图能点格自动圈组，加法器能看进位逐位传播，状态机能拖输入序列看状态跳转，补码能刷位看溢出标红，流水线能切转发与停顿看气泡怎么消，缓存能拖地址序列看命中与替换。

## 实战挑战 · 200 装进 8 位会发生什么

8 位无符号数能装 0–255，可 8 位补码只到 127。程序里写 100 + 100，无符号读是 200，硬件不会报错——它照旧存成 `11001000`，只是**按补码读**时 200 越过 127 就卷成了负数。下面这段代码的"按补码读回"忘了看符号位，修到输出 `11001000` 与 `-56`：

```exercise
# @title: 实战挑战：8 位补码的溢出与读回
# @check: 11001000
# @check: -56
# @hint: 位模式 = 值按模 256 取（v % 256 再转二进制）；按补码读回时，最高位是 1 就要减 256——200 − 256 = −56
def to_bits8(v):
    return format(v % 256, '08b')   # 位模式：按模 256 取

def from_bits8(b):
    return int(b, 2)                # ← 问题在这：最高位是 1 时这不是它表示的值

print(to_bits8(200))
print(from_bits8(to_bits8(200)))
```

<details>
<summary>点开查看逐步解答</summary>

1. $200$ 超出了 8 位有符号范围 $[-128, 127]$，硬件按模 $2^8 = 256$ 卷回：位模式 $200 = 11001000_2$；
2. 按补码读：最高位是 1，表示的值为 $200 - 256 = -56$；
3. 这就是 $100 + 100$ 在 8 位补码里的下场：结果"变成了" $-56$——溢出不报错，只换脸；
4. 验算：$-56$ 的补码 $= 256 - 56 = 200 = 11001000_2$，往返一致 ✓。

初始代码把 $11001000_2$ 读成 200——那是无符号的读法。补码的世界里同一个位模式有两副面孔，符号位决定用哪副。

</details>

相关课程：[单周期数据通路](./130-datapath-single.md) · [ALU 设计](./120-alu-lab.md) · [存储层次与缓存](./160-cache-lab.md)
