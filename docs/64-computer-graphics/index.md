---
title: 第 64 章 · 计算机图形学
short: 计算机图形学
description: 用线性代数、投影、光栅化、样条和光照模型制造可见的计算几何。
volume: 5
layer: L7
track:
  - geometry-space
  - scientific-computing
stage: university-core
difficulty: 4
---

# 计算机图形学

计算机图形学是应用最直观的线性代数之一：物体被矩阵移动，相机把三维场景压成二维像素，光栅化和着色再决定屏幕上的最终颜色。

这一章按下面的路线图推进：

```lab
{
  "type": "mindmap",
  "title": "计算机图形学 · 全章导图",
  "root": {
    "text": "计算机图形学",
    "children": [
      {
        "text": "点、向量与屏幕坐标",
        "children": [
          {
            "text": "y 轴向下",
            "children": []
          },
          {
            "text": "向下",
            "children": []
          },
          {
            "text": "屏幕坐标系",
            "children": []
          }
        ]
      },
      {
        "text": "齐次坐标与仿射变换",
        "children": [
          {
            "text": "平移 T",
            "children": []
          },
          {
            "text": "缩放 S",
            "children": []
          },
          {
            "text": "旋转 R(θ)",
            "children": []
          }
        ]
      },
      {
        "text": "叉积与法向量",
        "children": [
          {
            "text": "方向",
            "children": []
          },
          {
            "text": "模长",
            "children": []
          },
          {
            "text": "反交换",
            "children": []
          }
        ]
      },
      {
        "text": "相机视图与透视投影",
        "children": [
          {
            "text": "焦距",
            "children": []
          },
          {
            "text": "深度",
            "children": []
          },
          {
            "text": "正交投影",
            "children": []
          }
        ]
      },
      {
        "text": "四元数：三维旋转的省心写法",
        "children": [
          {
            "text": "实部",
            "children": []
          },
          {
            "text": "向量部",
            "children": []
          },
          {
            "text": "共轭",
            "children": []
          }
        ]
      },
      {
        "text": "三角形光栅化与重心坐标",
        "children": [
          {
            "text": "归一化",
            "children": []
          },
          {
            "text": "顶点取值",
            "children": []
          },
          {
            "text": "外点",
            "children": []
          }
        ]
      },
      {
        "text": "计算几何：凸包、Delaunay 三角剖分与 Voronoi 图",
        "children": [
          {
            "text": "叉积判向",
            "children": []
          },
          {
            "text": "外接圆内部不含 P 中其它点",
            "children": []
          },
          {
            "text": "左转",
            "children": []
          }
        ]
      },
      {
        "text": "Bezier 曲线与 de Casteljau 套娃",
        "children": [
          {
            "text": "端点插值",
            "children": []
          },
          {
            "text": "凸包性",
            "children": []
          },
          {
            "text": "对称性",
            "children": []
          }
        ]
      },
      {
        "text": "曲面细分选讲：递归中点的威力",
        "children": [
          {
            "text": "一层中点",
            "children": []
          },
          {
            "text": "二层中点",
            "children": []
          },
          {
            "text": "曲线点",
            "children": []
          }
        ]
      },
      {
        "text": "Phong 光照直觉",
        "children": [
          {
            "text": "环境光系数",
            "children": []
          },
          {
            "text": "漫反射系数",
            "children": []
          },
          {
            "text": "镜面反射系数",
            "children": []
          }
        ]
      },
      {
        "text": "纹理采样、深度测试与混合",
        "children": [
          {
            "text": "权重和",
            "children": []
          },
          {
            "text": "alpha 混合",
            "children": []
          },
          {
            "text": "UV 插值",
            "children": []
          }
        ]
      },
      {
        "text": "光线求交与路径追踪入门",
        "children": [
          {
            "text": "光线与三角形求交",
            "children": []
          },
          {
            "text": "光线与球求交",
            "children": []
          },
          {
            "text": "光线方程",
            "children": []
          }
        ]
      },
      {
        "text": "图形学方法地图",
        "children": [
          {
            "text": "物体要动/转/缩放",
            "children": []
          },
          {
            "text": "谁挡住谁",
            "children": []
          },
          {
            "text": "表面亮暗与高光",
            "children": []
          }
        ]
      },
      {
        "text": "可微分渲染：让画面倒过来教参数",
        "children": [
          {
            "text": "场景参数",
            "children": []
          },
          {
            "text": "渲染像素",
            "children": []
          },
          {
            "text": "目标像素",
            "children": []
          }
        ]
      },
      {
        "text": "NeRF 与体渲染：把场景装进一枚 MLP",
        "children": [
          {
            "text": "密度",
            "children": []
          },
          {
            "text": "步长",
            "children": []
          },
          {
            "text": "不透明度",
            "children": []
          }
        ]
      },
      {
        "text": "3D 高斯泼溅：一团椭球拼出照片级场景",
        "children": [
          {
            "text": "中心",
            "children": []
          },
          {
            "text": "协方差矩阵",
            "children": []
          },
          {
            "text": "旋转",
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

1. [点、向量与屏幕坐标](./05-points-vectors-coords.md)——屏幕上的小房子在文件里就是一串顶点数字；点和向量长得一样，语义却不同；
2. [齐次坐标与仿射变换](./10-homogeneous-affine.md)——游戏引擎每秒要做上千万次这样的操作：把精灵平移到新位置，再旋转一个角度，顺便缩放一下；
3. [叉积与法向量](./15-cross-product-normals.md)——同一盏灯，照正脸晃眼、照斜面温柔，差别全在那根"朝外的针"：右手定则、面积含义与分量式记忆卡；配套 det-area 有向面积盘与三维法线拖视角实验；
4. [相机视图与透视投影](./20-perspective-projection.md)——站在笔直的公路中央向远方望：两侧的电线杆越远越矮、越靠越拢，最后在地平线上汇成一点；
5. [四元数：三维旋转的省心写法](./25-rotation-quaternion.md)——飞行游戏拉杆变侧滚不是 bug，是欧拉角的万向节死锁；四元数用四个数编码任意旋转；
6. [三角形光栅化与重心坐标](./30-rasterization-barycentric.md)——上一课结束时，游戏里的每个三角形都还带着三个"漂浮在连续空间里"的顶点；
7. [计算几何：凸包、Delaunay 三角剖分与 Voronoi 图](./35-computational-geometry.md)——撒一把传感器：橡皮筋收紧圈出凸包、中垂线围出各站 Voronoi 辖区，中间夹着没有瘦三角形的 Delaunay 网格；
8. [Bezier 曲线与 de Casteljau 套娃](./40-bezier-curves.md)——在 PS 里用钢笔工具画一条优雅的曲线：你只拖了几个控制点，曲线就温柔地跟着走——拉一下"手柄"，弧…；
9. [曲面细分选讲：递归中点的威力](./45-tessellation.md)——把一条曲线从中点切成两条精确的 Bezier，切到像素分不出为止；
10. [Phong 光照直觉](./50-phong-lighting.md)——同一个 3D 场景，关掉光照是一张扁平的剪纸；
11. [纹理采样、深度测试与混合](./60-texture-depth-blend.md)——一张贴图包住万物的 UV 地图术：顶点别图钉、重心配方勾兑坐标，最近邻与双线性的像素账、z-buffer 按片元记深度、alpha 混合的出场顺序陷阱；
12. [光线求交与路径追踪入门](./70-ray-intersection-pathtrace.md)——从眼睛反向出发的算账革命：光线撞向球与三角形的判别式，递归弹射几跳，蒙特卡洛平均把间接光照记进账本。
13. [图形学方法地图](./80-method-map.md)——实时还是离线？先分诊再开药：几何回矩阵、遮挡回深度、颜色回光照；
14. [可微分渲染：让画面倒过来教参数](./85-differentiable-rendering.md)——把反向传播接进渲染管线：画面差多少，参数该往哪动；
15. [NeRF 与体渲染：把场景装进一枚 MLP](./90-nerf-volume-rendering.md)——沿视线积雾的连续版 alpha 调酒：透过率连乘、位置编码递放大镜；
16. [3D 高斯泼溅：一团椭球拼出照片级场景](./95-gaussian-splatting.md)——几十万枚带球谐颜色的半透明椭球，光栅化泼溅加深度排序混合，实时新视角。

## 课程地图

四条线各走各的，最后在方法地图汇合：

- **几何与变换**：[点、向量与屏幕坐标](./05-points-vectors-coords.md) → [齐次坐标与仿射变换](./10-homogeneous-affine.md) → [叉积与法向量](./15-cross-product-normals.md) → [相机视图与透视投影](./20-perspective-projection.md) → [四元数](./25-rotation-quaternion.md)
- **成像与着色**：[三角形光栅化与重心坐标](./30-rasterization-barycentric.md) → [Phong 光照直觉](./50-phong-lighting.md) → [纹理采样、深度测试与混合](./60-texture-depth-blend.md)
- **曲线、网格与光线**：[计算几何](./35-computational-geometry.md) → [Bezier 曲线](./40-bezier-curves.md) → [曲面细分](./45-tessellation.md) → [光线求交与路径追踪入门](./70-ray-intersection-pathtrace.md)
- **神经渲染**：[可微分渲染](./85-differentiable-rendering.md) → [NeRF 与体渲染](./90-nerf-volume-rendering.md) → [3D 高斯泼溅](./95-gaussian-splatting.md)
- **汇合**：[图形学方法地图](./80-method-map.md)

## 方法主线

每个阶段都保留“数据长什么样”的可视化：矩阵改变模型，投影裁剪视野，光栅化把连续三角形离散成像素，光照模型再把几何和材质翻译成颜色。

## 生产状态

本章十六门课已按九段式齐线收官（点向量→仿射→叉积→投影→四元数→光栅化→计算几何→Bezier→细分→光照→纹理与混合→光线求交→方法地图，以及 2026-08-29 回填的神经渲染子线：可微分渲染 → NeRF → 3D 高斯泼溅），05/25/45/80 四个缺口号位回填后，主列表、课程地图与实战挑战收链完毕。

## 实战挑战 · 游戏引擎的精灵变身流水线

**背景**（情境原创，流程为通用游戏引擎渲染管线常识）：2D 游戏里每个精灵都挂着一张变换矩阵，每帧由引擎按「缩放 → 旋转 → 平移」的标准顺序合成。美术只负责拖参数，真正干活的是矩阵乘法——顺序错一点，精灵就飞出屏幕。本挑战全程纯手算矩阵乘法，不借助任何库。

**题目**：某精灵上的关键点 $P=(2, 1)$，引擎本帧的动作依次为：

- 缩放：放大 2 倍（S）；
- 旋转：绕原点逆时针 90°（R）；
- 平移：搬到 $(10, 5)$（T）。

已知三块矩阵：

$$S=\begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}\quad R=\begin{pmatrix}0&-1&0\\1&0&0\\0&0&1\end{pmatrix}\quad T=\begin{pmatrix}1&0&10\\0&1&5\\0&0&1\end{pmatrix}$$

- (a) 按正确作用顺序合成 $M = T\cdot R\cdot S$，写出第一行的三个元素；
- (b) 点 P 变换后的最终坐标？

(a) 已示范合成函数，但顺序装反了——先修顺序，再补齐打印：

```exercise
# @title: 实战挑战：谁把精灵传送出了地图
# @check: 10
# @check: 5
# @check: 8
# @check: 9
# @hint: 从右往左念：先 S 后 R 最后 T，所以 T 必须站在乘法最左边；对照第 10 课的组合规则。
def mul(a, b):                       # 3x3 矩阵乘法：行乘列累加
    out = []
    for r in range(3):
        row = []
        for c in range(3):
            s = 0
            for k in range(3):
                s = s + a[r][k] * b[k][c]
            row.append(s)
        out.append(row)
    return out

S = [[2, 0, 0], [0, 2, 0], [0, 0, 1]]
R = [[0, -1, 0], [1, 0, 0], [0, 0, 1]]
T = [[1, 0, 10], [0, 1, 5], [0, 0, 1]]

M = mul(S, R)      # ← 问题在这：这个顺序把平移也缩放旋转了
M = mul(M, T)

p = [2, 1, 1]                        # 齐次坐标的点
o = []
for r in range(3):
    s = M[r][0] * p[0] + M[r][1] * p[1] + M[r][2] * p[2]
    o.append(s)

print(M[0][2])   # (a)-1 合成矩阵第一行第三个元素
print(M[1][2])   # (a)-2 合成矩阵第二行第三个元素
print(o[0])      # (b)-1 终点 x
print(o[1])      # (b)-2 终点 y
```

<details>
<summary>点开查看逐步解答</summary>

一句话概括：正确顺序从右往左（先 S、再 R、最后 T），合成矩阵第一行为 $(0,\ -2,\ 10)$，作用于 $(2,1,1)$ 得终点 $(8, 9)$。装反时平移会被旋转、缩放甩到反方向，精灵直接飞出地图。

完整推导、几何复核与修正代码见 [齐次坐标与仿射变换](./10-homogeneous-affine.md) 的练习 2 解答。
</details>

相关课程：[齐次坐标与仿射变换](./10-homogeneous-affine.md)（组合规则的出生地）、[相机视图与透视投影](./20-perspective-projection.md)（w 分量的下一步使命）。

## 实战挑战 · 透视投影：除以深度 z

透视投影把三维点 $(x,y,z)$ 投到距离 $d$ 的屏幕上：$s_x = \frac{d\,x}{z}$、$s_y = \frac{d\,y}{z}$——**除以深度 $z$** 才有"近大远小"。点 $(2,4,8)$、屏幕距离 $4$ 时，投影是 $(1,2)$。下面这题漏除了 $z$，修到输出 `1.0 2.0`：

```exercise
# @title: 实战挑战：透视投影除以深度
# @check: 1.0 2.0
# @hint: 投影坐标 = d·x/z，别忘了除以 z。
x, y, z = 2.0, 4.0, 8.0    # 相机前方的三维点
d = 4.0                     # 投影平面到相机的距离
sx = d * x                  # ← 问题在这：漏了除以 z
sy = d * y / z
print(sx, sy)
```

<details>
<summary>点开查看逐步解答</summary>

透视投影的两个分量都要除以深度 $z$：

```py
sx = d * x / z    # 4*2/8 = 1.0
sy = d * y / z    # 4*4/8 = 2.0
print(sx, sy)     # 1.0 2.0
```

改完：$s_x = \frac{4\times2}{8} = 1.0$、$s_y = \frac{4\times4}{8} = 2.0$。初始代码 $s_x = 8$，把点投到了屏幕外。这个"除以 $z$"是透视投影的灵魂——$z$ 越大（越远），投影越小，两条平行铁轨才在远处汇成一点；少了它，透视就退化成正交投影。

</details>
