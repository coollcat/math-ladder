---
title: 第 75 章 · 图像与视频
short: 图像视频
description: 从"图像是二元函数"到卷积、二维傅里叶、DCT 与 JPEG，再到帧间预测与率失真——静态图片与流动视频背后的同一条数学流水线。
volume: 6
layer: L9
track:
  - information-learning
  - scientific-computing
  - analysis-change
stage: university-core
difficulty: 3
---

# 图像与视频

把 20 章"多元函数"那张曲面图竖起来对准眼睛，它就是一张灰度图。这一章的全部内容都从这一个视角出发：图像是 $z = f(x, y)$，视频是再加一维时间 $f(x, y, t)$。于是梯度变成边缘、卷积变成模糊与锐化、傅里叶变成频谱压制、采样定理变成分辨率与帧率——前面六十五章的每一件工具都在像素世界里找到了第二份工作。而 JPEG 与视频编码，则是信息论（40 章）最成功的落地。

## 路线图

```lab
{
  "type": "mindmap",
  "title": "图像与视频 · 全章导图",
  "root": {
    "text": "图像与视频",
    "children": [
      {
        "text": "图像是二元函数",
        "children": [
          {
            "text": "分辨率",
            "children": []
          },
          {
            "text": "像素坐标",
            "children": []
          },
          {
            "text": "灰度值",
            "children": []
          }
        ]
      },
      {
        "text": "帧间差分与运动检测",
        "children": [
          {
            "text": "差分图",
            "children": []
          },
          {
            "text": "阈值",
            "children": []
          },
          {
            "text": "运动掩膜",
            "children": []
          }
        ]
      },
      {
        "text": "块匹配与运动估计",
        "children": [
          {
            "text": "当前帧",
            "children": []
          },
          {
            "text": "参考帧",
            "children": []
          },
          {
            "text": "块边长",
            "children": []
          }
        ]
      },
      {
        "text": "帧间预测与残差",
        "children": [
          {
            "text": "当前帧",
            "children": []
          },
          {
            "text": "参考帧",
            "children": []
          },
          {
            "text": "运动矢量场",
            "children": []
          }
        ]
      },
      {
        "text": "I/P/B 帧与 GOP",
        "children": [
          {
            "text": "不到三分之一",
            "children": []
          },
          {
            "text": "它后面的那个锚点",
            "children": []
          },
          {
            "text": "相对码率",
            "children": []
          }
        ]
      },
      {
        "text": "码率控制与率失真",
        "children": [
          {
            "text": "原始像素",
            "children": []
          },
          {
            "text": "重建像素",
            "children": []
          },
          {
            "text": "均方误差",
            "children": []
          }
        ]
      },
      {
        "text": "现代视频编码：H.264 到 AV1 的共同套路",
        "children": [
          {
            "text": "失真",
            "children": []
          },
          {
            "text": "码率",
            "children": []
          },
          {
            "text": "拉格朗日乘子",
            "children": []
          }
        ]
      },
      {
        "text": "图像与视频方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "空域（单张图内）",
            "children": []
          },
          {
            "text": "频域（单张图内）",
            "children": []
          }
        ]
      },
      {
        "text": "采样与量化：分辨率的两副面孔",
        "children": [
          {
            "text": "采样步长",
            "children": []
          },
          {
            "text": "量化级数",
            "children": []
          },
          {
            "text": "位深",
            "children": []
          }
        ]
      },
      {
        "text": "色彩空间与色度子采样",
        "children": [
          {
            "text": "三原色",
            "children": []
          },
          {
            "text": "亮度",
            "children": []
          },
          {
            "text": "色度（蓝向）",
            "children": []
          }
        ]
      },
      {
        "text": "图像卷积：模糊与锐化",
        "children": [
          {
            "text": "卷积核",
            "children": []
          },
          {
            "text": "输出像素",
            "children": []
          },
          {
            "text": "核系数和为 1",
            "children": []
          }
        ]
      },
      {
        "text": "边缘检测与梯度",
        "children": [
          {
            "text": "水平 / 垂直差分",
            "children": []
          },
          {
            "text": "梯度方向",
            "children": []
          },
          {
            "text": "Sobel 算子",
            "children": []
          }
        ]
      },
      {
        "text": "图像的二维傅里叶",
        "children": [
          {
            "text": "像素值",
            "children": []
          },
          {
            "text": "频谱",
            "children": []
          },
          {
            "text": "幅度谱",
            "children": []
          }
        ]
      },
      {
        "text": "DCT 与 8×8 块：能量集中",
        "children": [
          {
            "text": "像素行",
            "children": []
          },
          {
            "text": "DCT 系数",
            "children": []
          },
          {
            "text": "直流系数",
            "children": []
          }
        ]
      },
      {
        "text": "量化矩阵与 JPEG 取舍",
        "children": [
          {
            "text": "DCT 系数",
            "children": []
          },
          {
            "text": "量化系数",
            "children": []
          },
          {
            "text": "保真度怎么量",
            "children": []
          }
        ]
      },
      {
        "text": "视频是图像序列：帧率",
        "children": [
          {
            "text": "奈奎斯特频率",
            "children": []
          },
          {
            "text": "运动频率",
            "children": []
          },
          {
            "text": "符号为负就是倒转",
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

1. [图像是二元函数](./10-image-pixels.md)——放大再放大，像素浮出水面：每个位置一个数，整张图一张曲面。
2. [采样与量化](./20-sampling-quantize.md)——空间上切格子、亮度上分级：61 章的采样定理在空间域重演。
3. [色彩空间与色度子采样](./30-color-space.md)——RGB 换成 YUV 是一次基变换，人眼放过色度的理由是进化给的。
4. [图像卷积：模糊与锐化](./40-image-conv.md)——一个小矩阵滑过全图：滤镜的全部秘密。
5. [边缘检测与梯度](./50-edge-detect.md)——梯度大的地方亮度突变：20 章的梯度在图像里长成了轮廓。
6. [图像的二维傅里叶](./60-image-fft.md)——频谱上的亮点对应周期纹理：低通就是模糊，高通只留边缘。
7. [DCT 与 8×8 块：能量集中](./70-dct-block.md)——为什么 JPEG 偏爱 DCT 不用 FFT：能量挤进左上角，剩下的敢扔。
8. [量化矩阵与 JPEG 取舍](./80-jpeg-quant.md)——量化矩阵是人眼特性的编码：块效应与振铃是怎么被"买"进来的。
9. [视频是图像序列：帧率](./90-frame-rate.md)——时间轴上的采样定理：帧率、流畅与动态模糊。
10. [帧间差分与运动检测](./100-frame-diff.md)——相邻两帧相减：运动的地方亮起来，阈值决定噪声与漏检。
11. [块匹配与运动估计](./110-motion-estimate.md)——在搜索窗口里找最像的块：43 章优化的最小实例。
12. [帧间预测与残差](./120-inter-predict.md)——预测帧 + 残差：压缩率的全部来源是"残差比原图更空"。
13. [I/P/B 帧与 GOP](./130-gop-structure.md)——关键帧与预测帧的分工：压缩率与随机访问的折中。
14. [码率控制与率失真](./140-rate-distortion.md)——R(D) 曲线上每个点都是一次取舍：40 章香农理论的应用收口。
15. [现代视频编码：H.264 到 AV1 的共同套路](./145-video-codecs.md)——块划分、亚像素运动补偿、环内滤波与 CABAC 四件套：标准换代的增益从哪来。
16. [图像与视频方法地图](./150-method-map.md)——按任务分诊：提特征找谁、做压缩找谁、做运动分析找谁？附卷六五章总览。

## 方法主线

**函数 → 采样 → 变换 → 编码 → 序列。**

前三课确立"图像是离散的二元函数"与"人眼是不均匀的传感器"；四十到五十课是空间域分析：卷积与梯度这对搭档包办了绝大多数传统滤镜；六十到八十课转入变换域：二维傅里叶给视角，DCT 给能量集中，量化矩阵给"按人眼扔信息"的执行细则；九十到一百四十课加上时间轴：帧率是时间采样，帧间预测把"时间冗余"变成码率，GOP 与率失真把整个编码问题写成一道优化题。

## 生产状态

本章十六门课程全线成型，十四个专属 lab 组件全部就绪（示例图与帧序列全部程序化生成，不依赖外部资源）：像素放大器能逐点读值，卷积核能逐格拖数值，二维频谱能画遮罩看反变换，DCT 块能拖"保留前 k 个系数"看图像长回来，块匹配能拖搜索半径看 SAD 曲面，GOP 时间线能拖 I 帧间隔看依赖箭头重排；现代视频编码课复用 plot 画理论率失真下界与工程编码器的间距，搭配浮窗 Python 算 R(D) 与亚像素搜索点数账。

## 实战挑战 · 4:2:0 省下了一半

1920×1080 的视频，YUV 4:4:4 每像素 3 字节；4:2:0 里色度在横竖两个方向都减半，每 4 个像素共用 1 组 U/V。下面这段代码把 4:2:0 的字节数算错了，修到输出 `2.0`：

```exercise
# @title: 实战挑战：色度子采样的压缩比
# @check: 2.0
# @hint: 4:2:0 = Y 全分辨率（每像素 1 字节）+ U/V 各占 1/4（合计 0.5 字节/像素）——每像素 1.5 字节
w, h = 1920, 1080

yuv444 = w * h * 3          # 每像素 3 字节：Y、U、V 都是全分辨率
yuv420 = w * h * 1          # ← 问题在这：4:2:0 不是只留 Y
ratio = yuv444 / yuv420
print(round(ratio, 1))
```

<details>
<summary>点开查看逐步解答</summary>

1. 4:4:4：三个分量都全分辨率，每像素 $3$ 字节；
2. 4:2:0：Y 全分辨率（1 字节/像素），U 与 V 横竖各减半——每 4 像素共用 1 组，合计 $0.25 + 0.25 = 0.5$ 字节/像素；
3. 每像素合计 $1.5$ 字节，压缩比 $= 3 / 1.5 = $ **2.0**；
4. 为什么敢这么砍：人眼对亮度敏感、对色度迟钝（进化使然）——这就是 30 课"基变换 + 人眼特性"的落地。初始代码算出 3.0，把"扔掉色度"错当成了"只留亮度"。

</details>

相关课程：[色彩空间与色度子采样](./30-color-space.md) · [量化矩阵与 JPEG 取舍](./80-jpeg-quant.md) · [码率控制与率失真](./140-rate-distortion.md)
