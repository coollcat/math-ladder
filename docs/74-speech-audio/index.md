---
title: 第 74 章 · 语音与音频智能
short: 语音音频
description: 从源-滤波器模型到 MFCC、LPC、掩蔽与 MP3，再到 HMM、端到端识别与神经声码器——模拟语音是怎么变成机器能吃的特征，再变回声音的。
volume: 6
layer: L9
track:
  - information-learning
  - scientific-computing
stage: university-core
difficulty: 3
---

# 语音与音频智能

上一章让数学接上了耳朵；这一章让它接上**机器**。语音是流动的空气压强，机器只认数字特征——中间隔着一条完整的流水线：切片、拍照、按人耳加权、压成十几维系数；再往回走一遍，就是合成。这条流水线的每一站都是前五卷数学的会师点：DFT（16/61）、梅尔刻度、信息论（第 40 章）、线性预测（11）、维特比（37）、Transformer（47）、生成模型（49）。

## 路线图

```lab
{
  "type": "mindmap",
  "title": "语音与音频智能 · 全章导图",
  "root": {
    "text": "语音与音频智能",
    "children": [
      {
        "text": "源-滤波器模型：人是怎样发声的",
        "children": [
          {
            "text": "浊音",
            "children": []
          },
          {
            "text": "清音",
            "children": []
          },
          {
            "text": "混合",
            "children": []
          }
        ]
      },
      {
        "text": "心理声学与感知掩蔽",
        "children": [
          {
            "text": "Bark 刻度",
            "children": []
          },
          {
            "text": "判定",
            "children": []
          },
          {
            "text": "扩展函数",
            "children": []
          }
        ]
      },
      {
        "text": "音频编码：MP3/AAC 的取舍",
        "children": [
          {
            "text": "安全余量",
            "children": []
          },
          {
            "text": "文件体积",
            "children": []
          },
          {
            "text": "码率",
            "children": []
          }
        ]
      },
      {
        "text": "关键词唤醒与端点检测",
        "children": [
          {
            "text": "CMS",
            "children": []
          },
          {
            "text": "判决",
            "children": []
          },
          {
            "text": "帧特征",
            "children": []
          }
        ]
      },
      {
        "text": "语音识别概貌：从 HMM 到端到端",
        "children": [
          {
            "text": "① HMM+GMM（1990s）",
            "children": []
          },
          {
            "text": "② CTC/RNN-T（2015s）",
            "children": []
          },
          {
            "text": "CTC 坍缩规则",
            "children": []
          }
        ]
      },
      {
        "text": "语音合成与神经声码器",
        "children": [
          {
            "text": "参数声码器",
            "children": []
          },
          {
            "text": "声学模型",
            "children": []
          },
          {
            "text": "梅尔刻度",
            "children": []
          }
        ]
      },
      {
        "text": "语音增强与说话人：从降噪到分离",
        "children": [
          {
            "text": "观测信号",
            "children": []
          },
          {
            "text": "干净语音 / 噪声",
            "children": []
          },
          {
            "text": "短时频谱",
            "children": []
          }
        ]
      },
      {
        "text": "语音与音频智能方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "特征",
            "children": []
          },
          {
            "text": "检测",
            "children": []
          }
        ]
      },
      {
        "text": "分帧与短时分析",
        "children": [
          {
            "text": "频率分辨率",
            "children": []
          },
          {
            "text": "时间分辨率",
            "children": []
          },
          {
            "text": "加窗",
            "children": []
          }
        ]
      },
      {
        "text": "语谱图：声音的照片",
        "children": [
          {
            "text": "128（8 ms）",
            "children": []
          },
          {
            "text": "2048（128 ms）",
            "children": []
          },
          {
            "text": "一列不可能同时\"瞬间\"又\"单频\"",
            "children": []
          }
        ]
      },
      {
        "text": "梅尔刻度与听觉滤波组",
        "children": [
          {
            "text": "半重叠",
            "children": []
          },
          {
            "text": "把几百个频点压成 26 个数",
            "children": []
          },
          {
            "text": "把谱的细刺抹平只留包络",
            "children": []
          }
        ]
      },
      {
        "text": "MFCC：语音识别的老饭碗",
        "children": [
          {
            "text": "响度",
            "children": []
          },
          {
            "text": "截断高阶顺带完成了一次去噪",
            "children": []
          },
          {
            "text": "DCT",
            "children": []
          }
        ]
      },
      {
        "text": "基频与音高检测",
        "children": [
          {
            "text": "搜索下限",
            "children": []
          },
          {
            "text": "搜索上限",
            "children": []
          },
          {
            "text": "帧长",
            "children": []
          }
        ]
      },
      {
        "text": "清浊音与端点检测",
        "children": [
          {
            "text": "静音",
            "children": []
          },
          {
            "text": "清音",
            "children": []
          },
          {
            "text": "浊音（a、o、m）",
            "children": []
          }
        ]
      },
      {
        "text": "线性预测：用前几个样点猜下一个",
        "children": [
          {
            "text": "正规方程",
            "children": []
          },
          {
            "text": "自相关矩阵",
            "children": []
          },
          {
            "text": "阶数经验值",
            "children": []
          }
        ]
      },
      {
        "text": "声码器：把语音压缩成参数",
        "children": [
          {
            "text": "V/UV",
            "children": []
          },
          {
            "text": "反向运转",
            "children": []
          },
          {
            "text": "合成器",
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

1. [源-滤波器模型：人是怎样发声的](./10-source-filter.md)——声门给激励、声道做滤波：一句话拆成"源"与"滤波器"两个部件。
2. [分帧与短时分析](./20-frame-window.md)——语音的统计特性每 20 ms 变一次：为什么要切着分析。
3. [语谱图：声音的照片](./30-spectrogram-lab.md)——傅里叶变换按帧滑动：时间与频率终于同框。
4. [梅尔刻度与听觉滤波组](./40-mel-filterbank.md)——人耳低频密高频疏：按耳朵的分辨率重新铺频率轴。
5. [MFCC：语音识别的老饭碗](./50-mfcc-lab.md)——梅尔滤波、取对数、DCT 三连：把一帧语音压成 13 个数。
6. [基频与音高检测](./60-pitch-detect.md)——自相关函数的峰值就是周期：机器听出"这是哪个音"。
7. [清浊音与端点检测 VAD](./70-vad-lab.md)——短时能量加过零率两把尺子：把说话的人从静音里切出来。
8. [线性预测 LPC](./80-lpc-lab.md)——用前几个采样预测下一个：声道滤波器的极点自己现形。
9. [声码器：把语音压缩成参数](./90-vocoder-lab.md)——基频 + 清浊 + 声道参数：一秒钟语音只剩几百个数。
10. [心理声学与感知掩蔽](./100-masking-lab.md)——强音旁边听不见弱音：耳朵的"动态压缩"是编码的理论地基。
11. [音频编码：MP3/AAC 的取舍](./110-audio-codec-lab.md)——听不见的就别编码：感知编码把信息论用到了耳朵上。
12. [关键词唤醒与端点检测](./120-wake-word-lab.md)——"小爱同学"为什么总能听见：滑窗、阈值与漏报误报的权衡。
13. [语音识别概貌：从 HMM 到端到端](./130-asr-overview.md)——同一个任务的三种数学化：生成式、对齐式、直接翻译式。
14. [语音合成与神经声码器](./140-tts-overview.md)——文本到波形四级流水线：49 章生成模型的语音版。
15. [语音增强与说话人：从降噪到分离](./145-speech-enhancement.md)——谱减法、维纳滤波与说话人嵌入：把不属于你的那部分声音按下去。
16. [语音与音频智能方法地图](./150-method-map.md)——按任务分诊：提特征找谁、做唤醒找谁、做识别找谁、做合成找谁？

## 方法主线

**建模 → 切片 → 拍照 → 加权 → 压缩 → 检测 → 参数化 → 编码 → 智能。**

前五课把模拟语音改造成特征：源-滤波给物理模型，分帧给分析单元，语谱图给时频照片，梅尔给人类分辨率，MFCC 给机器食物。六十到九十课提取与反转：音高、清浊、声道参数能从信号里"解"出来，也能合成回去——参数化的语音是可以双向走的。一百到一百四十课把感知与统计请上台：掩蔽决定编码策略，滑窗决定唤醒延迟，三代识别架构是同一个任务的数学化之争。

## 生产状态

本章十六门课程全线成型，十四个专属 lab 组件全部就绪：语谱图能实时渲染，MFCC 五级流水线每一级都能点开看中间结果，LPC 包络能贴着共振峰跑，掩蔽实验能拖探针音听"消失"，识别概貌的三代路线能逐级点开对比（HMM 的维特比状态带、CTC 的贪心坍缩、注意力的对齐热图都是真算出来的，不是示意图）；语音增强课复用 spectrogram-lab 读"该留的横条纹"与"该压的乱纹"，搭配浮窗 Python 跑谱减法与维纳增益。出声组件遵守音频四规矩：手势解锁、停止按钮、离屏自动停、默认音量 0.2。

## 实战挑战 · 这段音频切出多少帧

MFCC 的第一问永远是"切多少帧"：16 kHz 采样、1.6 秒语音、帧长 25 ms、帧移 10 ms。下面这段代码把帧数算多了，修到输出 `158`：

```exercise
# @title: 实战挑战：分帧的帧数账
# @check: 158
# @hint: 最后一帧要完整放下，所以总采样数要先减去一个帧长再除以帧移；别忘了最后一帧本身要 +1
fs = 16000
dur = 1.6
frame_len = int(fs * 0.025)    # 帧长 400 个采样
frame_step = int(fs * 0.010)   # 帧移 160 个采样

n_frames = int(fs * dur / frame_step)   # ← 问题在这：没扣掉最后一帧自己的长度
print(n_frames)
```

<details>
<summary>点开查看逐步解答</summary>

1. 总采样数：$16000 \times 1.6 = 25600$；帧长 400，帧移 160；
2. 第一帧占 $[0, 400)$，下一帧从 160 起——帧起点每 160 个采样前进一次，但**最后一帧必须完整**，所以起点最远到 $25600 - 400 = 25200$；
3. 帧数 $= \lfloor 25200 / 160 \rfloor + 1 = 157 + 1 = $ **158**；
4. 验算：第 158 帧占 $[157 \times 160, 157 \times 160 + 400) = [25120, 25520)$，没有越界 ✓；第 159 帧占 $[25280, 25680)$，越界 ✗。

初始代码直接用总长除以帧移得 160——多出的两帧越过了信号末尾。分帧的"减帧长再加一"是所有短时分析（语谱图、MFCC、VAD）共同的账。

</details>

相关课程：[语谱图：声音的照片](./30-spectrogram-lab.md) · [MFCC：语音识别的老饭碗](./50-mfcc-lab.md) · [语音识别概貌](./130-asr-overview.md)
