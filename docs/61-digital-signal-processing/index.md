---
title: 第 61 章 · 数字信号处理
short: 数字信号处理
description: 从采样、卷积和 Z 变换到滤波器、DFT/FFT 与现代频谱分析。
volume: 5
layer: L8
track:
  - analysis-change
  - scientific-computing
stage: university-core
difficulty: 4
---

# 数字信号处理

数字信号处理研究连续世界进入计算机后的表示、变换与修复。它把傅里叶的频率视角推进到可实现的采样、滤波、谱估计和实时算法。

这一章已全线成型，按下面的路线图逐门铺开：

```lab
{
  "type": "mindmap",
  "title": "数字信号处理 · 全章导图",
  "root": {
    "text": "数字信号处理",
    "children": [
      {
        "text": "采样与混叠：连续世界的数字快照",
        "children": [
          {
            "text": "采样率",
            "children": []
          },
          {
            "text": "采样间隔",
            "children": []
          },
          {
            "text": "奈奎斯特频率",
            "children": []
          }
        ]
      },
      {
        "text": "自适应滤波选讲：跟着信号自我校准",
        "children": [
          {
            "text": "参考输入",
            "children": []
          },
          {
            "text": "期望信号",
            "children": []
          },
          {
            "text": "误差",
            "children": []
          }
        ]
      },
      {
        "text": "数字信号处理方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "数字化之前先问会不会糊掉",
            "children": []
          },
          {
            "text": "平移不变系统的万能预测",
            "children": []
          }
        ]
      },
      {
        "text": "卷积与线性时不变系统",
        "children": [
          {
            "text": "输入序列",
            "children": []
          },
          {
            "text": "冲激响应",
            "children": []
          },
          {
            "text": "输出序列",
            "children": []
          }
        ]
      },
      {
        "text": "冲激响应与差分方程",
        "children": [
          {
            "text": "输入侧系数",
            "children": []
          },
          {
            "text": "反馈系数",
            "children": []
          },
          {
            "text": "输入、输出",
            "children": []
          }
        ]
      },
      {
        "text": "Z 变换与零极点图入门",
        "children": [
          {
            "text": "复变量",
            "children": []
          },
          {
            "text": "分子为零处",
            "children": []
          },
          {
            "text": "极点必须住在单位圆内",
            "children": []
          }
        ]
      },
      {
        "text": "FIR 滤波器：加权滑动平均",
        "children": [
          {
            "text": "滤波系数",
            "children": []
          },
          {
            "text": "数字频率",
            "children": []
          },
          {
            "text": "幅频响应",
            "children": []
          }
        ]
      },
      {
        "text": "IIR 滤波器设计：用反馈换陡峭",
        "children": [
          {
            "text": "前馈系数",
            "children": []
          },
          {
            "text": "反馈系数",
            "children": []
          },
          {
            "text": "阶数",
            "children": []
          }
        ]
      },
      {
        "text": "DFT 与频谱泄漏",
        "children": [
          {
            "text": "桶宽",
            "children": []
          },
          {
            "text": "卷积",
            "children": []
          },
          {
            "text": "泄漏显微镜——整桶一根针，骑桶一座山",
            "children": []
          }
        ]
      },
      {
        "text": "FFT：DFT 背后的分治魔法",
        "children": [
          {
            "text": "旋转因子",
            "children": []
          },
          {
            "text": "偶 / 奇子变换",
            "children": []
          },
          {
            "text": "蝴蝶操作",
            "children": []
          }
        ]
      },
      {
        "text": "窗函数与时频权衡",
        "children": [
          {
            "text": "矩形",
            "children": []
          },
          {
            "text": "Hann（汉宁）",
            "children": []
          },
          {
            "text": "Hamming（海明）",
            "children": []
          }
        ]
      },
      {
        "text": "DCT 与 JPEG：图像如何被压缩",
        "children": [
          {
            "text": "量化",
            "children": []
          },
          {
            "text": "同一块 8×8，只留前 k 个系数",
            "children": []
          },
          {
            "text": "质量因子往下拖，块效应长出来",
            "children": []
          }
        ]
      },
      {
        "text": "多速率处理与重采样",
        "children": [
          {
            "text": "抽取因子",
            "children": []
          },
          {
            "text": "内插因子",
            "children": []
          },
          {
            "text": "假频换算",
            "children": []
          }
        ]
      },
      {
        "text": "小波变换选讲：时间与频率一起放大",
        "children": [
          {
            "text": "还原式",
            "children": []
          },
          {
            "text": "DFT/FFT（第 16 章）",
            "children": []
          },
          {
            "text": "窗函数与 STFT（上一课）",
            "children": []
          }
        ]
      },
      {
        "text": "脑电节律与伪迹地图",
        "children": [
          {
            "text": "桶宽",
            "children": []
          },
          {
            "text": "1 Hz 以下的缓漂与大幅宽山",
            "children": []
          },
          {
            "text": "高频段一地毛刺",
            "children": []
          }
        ]
      },
      {
        "text": "ICA 与盲源分离：鸡尾酒会上挑声音",
        "children": [
          {
            "text": "中心化",
            "children": []
          },
          {
            "text": "白化",
            "children": []
          },
          {
            "text": "非高斯性搜索",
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

1. [采样与混叠：连续世界的数字快照](./10-sampling-aliasing.md)——视频里的汽车加速时，车轮先变快、然后仿佛停住、最后竟然倒着转；
2. [卷积与线性时不变系统](./20-convolution-lti.md)——在大教堂里拍一下手，声音会拖着长长的尾巴——每一面墙壁都把声音延迟、削弱后送回来一点；
3. [冲激响应与差分方程](./30-diff-eq-response.md)——反馈线接到输出端，两行循环长出无限记忆的回声尾巴；
4. [Z 变换与零极点图入门](./40-z-plane-stability.md)——复平面户口普查：极点住进单位圆才签发签证，零点负责挖坑消音；
5. [FIR 滤波器：加权滑动平均](./50-fir-iir.md)——智能手环的心率数字在跑步时疯狂跳动：130、97、142……没法看；
6. [IIR 滤波器设计：用反馈换陡峭](./55-iir-design.md)——FIR 靠加窗换来线性相位，IIR 用更少的阶数换更陡的滚降：模拟原型如何变换成数字滤波器
7. [DFT 与频谱泄漏](./60-dft-leakage.md)——吉他调音器 App 把琴声对准 110 Hz 的标准音 A2——可屏幕上的频谱里，110 Hz 附近…；
8. [FFT：DFT 背后的分治魔法](./65-fft-divide-conquer.md)——从 N 平方到 N log N：按奇偶分治的蝴蝶结构，让实时频谱分析成为可能；
9. [窗函数与时频权衡](./80-windows-tradeoff.md)——音乐软件的频谱瀑布图设置里藏着一个下拉框：Window —— Rectangular / Hann …；
10. [DCT 与 JPEG：图像如何被压缩](./85-dct-jpeg.md)——能量集中才能压缩，JPEG 的 8×8 方块是离散余弦变换的工位；
11. [小波变换选讲：时间与频率一起放大](./95-wavelets.md)——固定窗长的 STFT 总在「看得准频率」和「抓得住时刻」之间二选一，小波干脆让窗口伸缩起来：viz 里一只母波拉出八档焦距；
12. [脑电节律与伪迹地图](./96-eeg-rhythms.md)——那台忘装抗混叠滤波的脑电台吃过工频伪装成 α 波的亏：现在正式学读脑电谱，节律带四层楼对节目单，伪迹三家谱各开处置单；
13. [ICA 与盲源分离：鸡尾酒会上挑声音](./97-ica-blind-source.md)——去相关只是互不理睬，独立才是各过各的日子：白化摆好圆桌面之后，峰度罗盘把方波从混合里拧出来；
14. [多速率处理与重采样](./90-multirate-resampling.md)——降先滤后丢、升先插零再滤：搬入新格网前的两道防伪安检；
15. [自适应滤波选讲：跟着信号自我校准](./100-adaptive-filter.md)——误差当老师、梯度当脚步，滤波器学会自己拧旋钮；
16. [数字信号处理方法地图](./110-method-map.md)——毛刺、变速、漂移各挂哪个科室号：按症状分诊选对工具。

## 本站课程


## 方法主线

先用可拖动的采样实验解释“为什么高频会伪装成低频”；再用滑动平均引出卷积；最后让零极点、频谱和滤波器响应共享同一套交互坐标。

## 生产状态

本章十六门课程现已全部上线：主线七课（采样混叠 → 卷积 → 冲激响应与差分方程 → Z 变换零极点 → FIR 滤波器 → IIR 滤波器设计 → DFT 泄漏），频谱工程三课（FFT 分治魔法、窗函数时频权衡、DCT 与 JPEG），深度专题五课（小波变换选讲、脑电节律与伪迹地图、ICA 盲源分离、多速率处理与重采样、自适应滤波选讲），并以方法地图一门收束全章工具选择。

EEG 两课新增固定叙事组件：`eeg-band-spectrum` 把时域、δ/θ/α/β/γ 频段、工频/肌电/眨眼与窗函数放在同一实验台；`eeg-ica-cleaner` 把“原始混合 → 候选成分 → 逆变换重建”拆成四幕，强调 ICA 不自动给出“生理源标签”。


## 实战挑战 · 一台自制脑电台的混叠诊断

> 场景说明：α 节律 8~13 Hz、临床脑电采样率下限（ACNS 指南要求常规脑电不低于 256 Hz）、假频折算公式「假频 = |采样率 − 真实频率|」均为公开文献与临床技术指南的标准表述。本题的头带参数为教学构造，情境原创。

你给实验室攒了一台单导联脑电头带，ADC 以 $f_s = 60$ Hz 直采，**忘了装抗混叠滤波器**。受试者闭眼放松，信号里实际混着三个成分：

- 2 Hz 的 δ 样慢波；
- 10 Hz 的 α 节律（闭眼枕区该有的那个）；
- 50 Hz 的市电工频残留（墙里电线漏进来的）。

数据导出后你看到一条奇怪的曲线：除了慢波，还有一条约 10 Hz 的「α 波」。请做诊断：

**(a)** 奈奎斯特频率是多少？打印它；
**(b)** 50 Hz 工频残留会伪装成多少赫兹的假频？打印它；
**(c)** 想让工频残留不混叠，采样率必须超过多少赫兹？打印这个门槛。

```exercise
# @title: 实战挑战：脑电台的混叠诊断
# @check: 30.0
# @check: 10
# @check: 100
# @hint: (a) 奈奎斯特 = 采样率的一半；(b) 50 超过了 (a) 的镜子，第一折叠区假频 = fs − f；(c) 定理要求采样率大于信号最高频率的两倍
fs = 60                   # 头带的采样率（Hz）
mains = 50                # 工频干扰的真实频率（Hz）

nyquist = fs              # ← 问题在这：镜子立在采样率的哪一处？
fake = mains % fs         # ← 问题在这：取余不是折叠
safe_rate = fs + mains    # ← 问题在这：定理说的是哪个数？
print(nyquist)
print(fake)
print(safe_rate)
```

<details>
<summary>点开查看逐步解答</summary>

**(a)** 奈奎斯特频率 $f_N = f_s/2 = 60/2 = 30$ Hz——超过它的成分一律折叠。

**(b)** 50 Hz 落在第一折叠区（30~60），假频 $= |60 - 50| = 10$ Hz。灾难点在于：它与真实 α 节律同频！工频干扰顶替了 α 波的位置——你以为看到了放松的 α 节律，其实看的是墙里的市电。这正是临床设备必须先抗混叠滤波再采样的原因。

**(c)** $f_s > 2 \times 50 = 100$ Hz。工程上还要留余量给滤波器的缓坡滚降（ACNS 建议 256 Hz 起步）。

验证代码：

```python
print(60 / 2)      # 30.0
print(60 - 50)     # 10
print(2 * 50)      # 100
```
</details>

相关课程：[采样与混叠](./10-sampling-aliasing.md) · [DFT 与频谱泄漏](./60-dft-leakage.md) · [窗函数与时频权衡](./80-windows-tradeoff.md)

## 实战挑战 · 奈奎斯特频率是采样率的一半

奈奎斯特频率 $f_N = f_s/2$，是采样系统能忠实表示的最高频率。CD 音质采样率 $44100$ Hz，其奈奎斯特频率是 $22050$ Hz。下面这题忘了除以 2，修到输出 `22050`：

```exercise
# @title: 实战挑战：奈奎斯特频率是采样率的一半
# @check: 22050
# @hint: 奈奎斯特频率 = 采样率 ÷ 2，别忘了那个 2。
fs = 44100       # 采样率（Hz）
nyquist = fs     # ← 问题在这：漏了除以 2
print(nyquist)
```

<details>
<summary>点开查看逐步解答</summary>

奈奎斯特频率是采样率的一半：

```py
nyquist = fs / 2    # 44100 / 2
print(nyquist)      # 22050
```

改完：$f_N = 22050$ Hz——这也正是人耳听力的上限附近，CD 的 $44100$ Hz 采样率正是为此而选。初始代码输出 $44100$，等于把"采样率"和"可表示的最高频率"混为一谈。超过 $f_N$ 的信号会**混叠**成假低频，这是本章采样课的第一条铁律。

</details>
