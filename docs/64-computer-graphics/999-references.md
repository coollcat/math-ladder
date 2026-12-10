---
title: 计算机图形学 · 参考资料
description: 第 64 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L7
track:
  - geometry-space
  - scientific-computing
stage: university-core
difficulty: 4
---

# 计算机图形学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "计算机图形学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "计算机图形学",
    "children": [
      {
        "text": "几何与变换",
        "children": [
          {
            "text": "屏幕坐标"
          },
          {
            "text": "齐次坐标"
          },
          {
            "text": "仿射变换"
          },
          {
            "text": "叉积与法向量"
          },
          {
            "text": "四元数旋转"
          }
        ]
      },
      {
        "text": "相机与光栅化",
        "children": [
          {
            "text": "透视投影"
          },
          {
            "text": "三角形光栅化"
          },
          {
            "text": "重心坐标"
          },
          {
            "text": "深度测试"
          },
          {
            "text": "纹理采样与混合"
          }
        ]
      },
      {
        "text": "曲线与计算几何",
        "children": [
          {
            "text": "Bezier 曲线"
          },
          {
            "text": "de Casteljau"
          },
          {
            "text": "曲面细分"
          },
          {
            "text": "凸包"
          },
          {
            "text": "Voronoi 图"
          }
        ]
      },
      {
        "text": "光照与渲染",
        "children": [
          {
            "text": "Phong 光照"
          },
          {
            "text": "光线求交"
          },
          {
            "text": "路径追踪"
          },
          {
            "text": "可微分渲染"
          }
        ]
      },
      {
        "text": "现代重建",
        "children": [
          {
            "text": "NeRF 体渲染"
          },
          {
            "text": "3D 高斯泼溅"
          },
          {
            "text": "方法地图"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Bresenham's line algorithm（布雷森汉姆直线算法）
# @authors: Jack Bresenham（布雷森汉姆）
# @year: 1965
# @venue: IBM Systems Journal
# @tag: 论文
# @desc: 只用整数加减画直线：早期硬件的生存智慧。
# @page: https://en.wikipedia.org/wiki/Bresenham%27s_line_algorithm
```

```paper
# @title: Phong shading（冯氏着色）
# @authors: Bui Tuong Phong（裴祥风）
# @year: 1975
# @venue: Illumination for Computer Generated Pictures
# @tag: 论文
# @desc: 环境光-漫反射-镜面高光三件套：实时渲染光照模型的起点。
# @page: https://en.wikipedia.org/wiki/Phong_shading
# @pdf64: aHR0cHM6Ly93d3cuY3Mubm9ydGh3ZXN0ZXJuLmVkdS9+YWdvODIwL2NzMzk1L1BhcGVycy9QaG9uZ18xOTc1LnBkZg==
```

```paper
# @title: Z-buffering（深度缓冲）
# @authors: Edwin Catmull（卡姆尔）
# @year: 1974
# @venue: A Subdivision Algorithm for Computer Display of Curved Surfaces
# @tag: 论文
# @desc: 逐像素比远近解决遮挡：3D 图像正确叠放的基础设施。
# @page: https://en.wikipedia.org/wiki/Z-buffering
```

```paper
# @title: The rendering equation（渲染方程）
# @authors: James Kajiya
# @year: 1986
# @venue: SIGGRAPH
# @tag: 论文
# @desc: 把光传播写成积分方程：现代离线渲染器全部在解它。
# @page: https://en.wikipedia.org/wiki/Rendering_equation
```

```paper
# @title: Computer Graphics: Principles and Practice
# @authors: James D. Foley、Andries van Dam、Steven K. Feiner、John F. Hughes
# @year: 1990
# @venue: 图形学奠基教材
# @tag: 教材
# @desc: 与《齐次坐标与仿射变换》《三角形光栅化与重心坐标》《Phong 光照直觉》有关。
# @page: https://www.informit.com/store/computer-graphics-principles-practice-9780201121100
```
