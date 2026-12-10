---
title: 第 73 章 · 音频与声学
short: 音频声学
description: 从空气的压强波到分贝、音色、混响与立体声——这一章的一切都要真出声：能拖、能听、能对上耳朵的直觉。
volume: 6
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 3
---

# 音频与声学

前面五卷的数学大多"看得见"，这一章的数学要"**听得见**"。空气的压强波撞击耳膜，大脑把它翻译成音高、响度、音色与空间方位——每个环节背后都站着一位前五卷的老朋友：正弦波（07）、对数（03）、傅里叶（16）、微分方程（22）、卷积（61）。这一章不引入多少新数学，它做的是**把老数学接上耳朵**，让你第一次听见自己学过的东西。

## 路线图

```lab
{
  "type": "mindmap",
  "title": "音频与声学 · 全章导图",
  "root": {
    "text": "音频与声学",
    "children": [
      {
        "text": "声音是空气的压强波",
        "children": [
          {
            "text": "大气压",
            "children": []
          },
          {
            "text": "声压振幅",
            "children": []
          },
          {
            "text": "频率",
            "children": []
          }
        ]
      },
      {
        "text": "共振与房间模式",
        "children": [
          {
            "text": "轴向模式",
            "children": []
          },
          {
            "text": "切向模式",
            "children": []
          },
          {
            "text": "斜向模式",
            "children": []
          }
        ]
      },
      {
        "text": "混响与卷积混响",
        "children": [
          {
            "text": "直达声",
            "children": []
          },
          {
            "text": "预延迟（predelay）",
            "children": []
          },
          {
            "text": "早期反射",
            "children": []
          }
        ]
      },
      {
        "text": "延迟、回声与梳状滤波",
        "children": [
          {
            "text": "延迟量（样本数）",
            "children": []
          },
          {
            "text": "反馈系数",
            "children": []
          },
          {
            "text": "往回看 D 拍",
            "children": []
          }
        ]
      },
      {
        "text": "动态范围压缩与限幅",
        "children": [
          {
            "text": "阈值 threshold",
            "children": []
          },
          {
            "text": "压缩比 ratio",
            "children": []
          },
          {
            "text": "拐点宽度",
            "children": []
          }
        ]
      },
      {
        "text": "立体声与双耳线索",
        "children": [
          {
            "text": "时间差 ITD",
            "children": []
          },
          {
            "text": "强度差 ILD",
            "children": []
          },
          {
            "text": "头半径",
            "children": []
          }
        ]
      },
      {
        "text": "音频与声学方法地图",
        "children": [
          {
            "text": "分诊两问法",
            "children": []
          },
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "听见",
            "children": []
          }
        ]
      },
      {
        "text": "频率、音高与八度",
        "children": [
          {
            "text": "感觉量",
            "children": []
          },
          {
            "text": "×2",
            "children": []
          },
          {
            "text": "八度等价",
            "children": []
          }
        ]
      },
      {
        "text": "振幅、声压级与分贝",
        "children": [
          {
            "text": "基准声压",
            "children": []
          },
          {
            "text": "为什么是 20 不是 10",
            "children": []
          },
          {
            "text": "健康年轻人 1 kHz 的平均听阈",
            "children": []
          }
        ]
      },
      {
        "text": "等响曲线：人耳不平直",
        "children": [
          {
            "text": "声压级",
            "children": []
          },
          {
            "text": "响度级",
            "children": []
          },
          {
            "text": "0 phon",
            "children": []
          }
        ]
      },
      {
        "text": "谐波、音色与频谱",
        "children": [
          {
            "text": "全部",
            "children": []
          },
          {
            "text": "奇次",
            "children": []
          },
          {
            "text": "方波",
            "children": []
          }
        ]
      },
      {
        "text": "拍频与音程",
        "children": [
          {
            "text": "同度",
            "children": []
          },
          {
            "text": "纯四度",
            "children": []
          },
          {
            "text": "纯五度",
            "children": []
          }
        ]
      },
      {
        "text": "包络 ADSR：声音的骨架",
        "children": [
          {
            "text": "起音",
            "children": []
          },
          {
            "text": "衰减",
            "children": []
          },
          {
            "text": "延音",
            "children": []
          }
        ]
      },
      {
        "text": "加法合成：音色是拼出来的",
        "children": [
          {
            "text": "基频",
            "children": []
          },
          {
            "text": "谐波次数",
            "children": []
          },
          {
            "text": "谐波幅度",
            "children": []
          }
        ]
      },
      {
        "text": "滤波与均衡",
        "children": [
          {
            "text": "中心频率",
            "children": []
          },
          {
            "text": "峰值增益",
            "children": []
          },
          {
            "text": "品质因数",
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

1. [声音是空气的压强波](./10-wave-basics.md)——喇叭推空气，空气推耳膜：07 章那条正弦曲线换了个物理身份。
2. [频率、音高与八度](./20-tone-sweep.md)——拖一遍频率轴：高八度为什么恰好是两倍频？
3. [振幅、声压级与分贝](./30-db-meter.md)——耳朵的量程横跨一万亿倍，对数是为它发明的。
4. [等响曲线：人耳不平直](./40-loudness-contour.md)——同样响度，低频和高频要多给十几 dB：你的耳朵自带一条 EQ。
5. [谐波、音色与频谱](./50-spectrum-live.md)——同一音高的钢琴和小提琴差在哪：频谱就是音色的配方。
6. [拍频与音程](./60-beats-audio.md)——两个频率近的声音叠在一起会"呜——呜——"地拍，每秒拍数就是频率差。
7. [包络 ADSR：声音的骨架](./70-adsr-shaper.md)——音头、衰减、延音、释放：钢琴与管风琴的差别不在频谱在形状。
8. [加法合成：音色是拼出来的](./80-harmonic-builder.md)——傅里叶的逆过程：把正弦按配方叠加，拼出任何音色。
9. [滤波与均衡](./90-eq-sweep.md)——把频谱上不想要的频段推下去：biquad 滤波器的三个旋钮。
10. [共振与房间模式](./100-room-modes.md)——房间会替某些频率"撑腰"：矩形屋子里驻波住在哪里。
11. [混响与卷积混响](./110-convolution-reverb.md)——"混响就是听间与房间的卷积"：61 章的卷积在耳朵里兑现。
12. [延迟、回声与梳状滤波](./120-delay-comb.md)——时域里等间隔回声，频域里就是一把梳子：傅里叶对偶的现场演示。
13. [动态范围压缩与限幅](./130-compressor-lab.md)——大声压下来、小声抬上去：广播为什么不忽大忽小。
14. [立体声与双耳线索](./140-panning-binaural.md)——两只耳朵怎么定位声源：时间差与强度差。
15. [音频与声学方法地图](./150-method-map.md)——按症状分诊：音色不对找谁、房间嗡嗡找谁、动态忽大忽小找谁？

## 方法主线

**波 → 对数 → 频谱 → 形状 → 滤波 → 空间。**

前两课建立"声音是波"的物理直觉与"耳朵是对数仪器"的度量框架；四十与五十课引入频谱视角——音色是配方，谐波的幅度表就是乐器的指纹；七十与八十课从分析转向合成：包络给骨架，加法给血肉；九十到一百二十课是处理——滤波切频段，卷积造空间，延迟与压缩整形时间与动态；最后两课把声音放进立体空间。

## 生产状态

本章十五门课程全线成型，十四个专属 lab 组件全部就绪：其中十二个能真出声——扫频能拖着爬八度，拍频能听见每秒几拍，ADSR 能拖着听音头变化，均衡器曲线与听感同步，混响真的卷积，声像真的在两耳之间移动；等响曲线与房间模式两个是纯可视化，刻意不出声（等响曲线要用真实声压级标定，浏览器拿不到回放声压级，硬做「补偿试听」只会骗人）。出声组件都遵守音频四规矩：手势解锁、停止按钮、离屏自动停、默认音量约 0.2。

## 实战挑战 · 分贝的三笔账

分贝是这一章通用的度量语言，三笔账覆盖它的三个最常用场景：振幅减半掉多少 dB、60 dB SPL 对应多大的振幅比、两个独立等声源叠加涨多少 dB。下面这段代码三处全错，修到输出 `-6.0`、`1000.0`、`3.0`：

```exercise
# @title: 实战挑战：分贝的三笔账
# @check: -6.0
# @check: 1000.0
# @check: 3.0
# @hint: 声压（振幅）比用 20*log10，功率比才用 10*log10；60 dB 的振幅比是 10^(60/20)；两个独立等声源总功率翻倍，功率比 2 对应 +3 dB
import math

ratio = 0.5
db = 10 * math.log10(ratio)          # ← 振幅（声压）比，系数用错了
print(round(db, 1))

spl_db = 60.0
amp_ratio = 10 ** (spl_db / 10)      # ← 60 dB SPL 是声压级，换算公式用错了
print(amp_ratio)

two = round(20 * math.log10(2), 1)   # ← 两个独立等声源是功率翻倍，不是声压翻倍
print(two)
```

<details>
<summary>点开查看逐步解答</summary>

1. 振幅**减半**：$20\lg 0.5 = -6.02$ dB ≈ **−6.0 dB**——"-6 dB 就是一半"是音频工程师的口头禅；
2. $60$ dB SPL 的振幅比：$10^{60/20} = 10^3 = $ **1000 倍**——每 20 dB 声压差十倍；
3. 两个**独立**等声源：总功率翻倍（功率比 2），$10\lg 2 = 3.01$ ≈ **+3.0 dB**。注意不是振幅翻倍（那会 +6 dB）：不相干的两个声源，能量相加、振幅不相加。

初始代码的三处错误：功率比公式用到了振幅上（差了系数 2）、SPL 换算的分母用错（差了 6 个数量级）、声压翻倍冒充功率翻倍。三处都是"20 还是 10"的分账错误——分贝的全部玄机就在这个系数里。

</details>

相关课程：[谐波、音色与频谱](./50-spectrum-live.md) · [混响与卷积混响](./110-convolution-reverb.md) · [梅尔刻度与听觉滤波组](../74-speech-audio/40-mel-filterbank.md)
