---
title: 第 57 章 · 微分几何与流形入门
short: 微分几何
description: 在弯曲的空间里做微积分：曲面、切空间、曲率、测地线与 Riemann 度量。
volume: 5
layer: L8
track:
  - geometry-space
  - analysis-change
stage: research-elective
difficulty: 4
---

# 微分几何与流形入门

欧几里得的直线和平面只是特例；真正一般的空间允许每一点有自己的方向和自己的尺子。本章把多元微积分搬到曲面上，回答三个问题：如何描述弯曲、如何在弯的地方求导、什么是最直的路径。

这一章十一门课全部上线，按下述路线推进：

```lab
{
  "type": "mindmap",
  "title": "微分几何与流形入门 · 全章导图",
  "root": {
    "text": "微分几何与流形入门",
    "children": [
      {
        "text": "参数曲线：速度与弧长",
        "children": [
          {
            "text": "位置向量",
            "children": []
          },
          {
            "text": "速度向量",
            "children": []
          },
          {
            "text": "\\vec r\\,'(t)\\",
            "children": []
          }
        ]
      },
      {
        "text": "曲面参数化与切空间",
        "children": [
          {
            "text": "偏导向量",
            "children": []
          },
          {
            "text": "曲线穿过一点的切线必落在该点的切空间里",
            "children": []
          },
          {
            "text": "曲面片",
            "children": []
          }
        ]
      },
      {
        "text": "第一基本形式：曲面上的量尺",
        "children": [
          {
            "text": "弧长微元",
            "children": []
          },
          {
            "text": "度量系数",
            "children": []
          },
          {
            "text": "面积微元",
            "children": []
          }
        ]
      },
      {
        "text": "球面三角与球面几何选讲",
        "children": [
          {
            "text": "三条边（弧度制）",
            "children": []
          },
          {
            "text": "对应三个顶点的内角",
            "children": []
          },
          {
            "text": "球半径",
            "children": []
          }
        ]
      },
      {
        "text": "Gauss 曲率与绝好定理直觉",
        "children": [
          {
            "text": "主曲率",
            "children": []
          },
          {
            "text": "高斯曲率",
            "children": []
          },
          {
            "text": "平均曲率",
            "children": []
          }
        ]
      },
      {
        "text": "第二基本形式：法向的高度账",
        "children": [
          {
            "text": "第一基本形式",
            "children": []
          },
          {
            "text": "法曲率",
            "children": []
          },
          {
            "text": "Euler 公式",
            "children": []
          }
        ]
      },
      {
        "text": "联络与协变导数：在弯曲的纸上怎么求导",
        "children": [
          {
            "text": "第二基本形式系数",
            "children": []
          },
          {
            "text": "协变导数分量",
            "children": []
          },
          {
            "text": "沿曲线的协变导数",
            "children": []
          }
        ]
      },
      {
        "text": "测地线：曲面上的最直路径",
        "children": [
          {
            "text": "单位切向量",
            "children": []
          },
          {
            "text": "方向变化率",
            "children": []
          },
          {
            "text": "测地曲率",
            "children": []
          }
        ]
      },
      {
        "text": "微分形式与外微分：把积分定理装进一个公式",
        "children": [
          {
            "text": "（0-形式）",
            "children": []
          },
          {
            "text": "1-形式",
            "children": []
          },
          {
            "text": "2-形式",
            "children": []
          }
        ]
      },
      {
        "text": "Riemann 度量与流形直觉",
        "children": [
          {
            "text": "Riemann 流形",
            "children": []
          },
          {
            "text": "一页地图",
            "children": []
          },
          {
            "text": "度量 = 印在每页上的比例尺备注",
            "children": []
          }
        ]
      },
      {
        "text": "应用展望：广义相对论语言、嵌入空间与最优传输接口",
        "children": [
          {
            "text": "类时间隔",
            "children": []
          },
          {
            "text": "类光间隔",
            "children": []
          },
          {
            "text": "类空间隔",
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

1. [参数曲线：速度与弧长](./10-param-curve-arc-length.md)——过山车轨道有一段是竖直回环：小车从底部冲上去，翻个圈再下来；
2. [曲面参数化与切空间](./20-surface-tangent-space.md)——一只蚂蚁生活在篮球表面；
3. [第一基本形式：曲面上的量尺](./30-first-fundamental-form.md)——在平面地图上量布料、裁铁皮，一把直尺走天下；
4. [球面三角与球面几何选讲](./35-spherical-trig.md)——北京飞纽约的大圆航线绕进北冰洋：球面上的"直线"另有其人；
5. [Gauss 曲率与绝好定理直觉](./40-gauss-curvature-egregium.md)——纸能卷成圆筒却包不出橘子；包出来的二维宇宙是直是弯，看内部就知道；
6. [第二基本形式：法向的高度账](./42-second-fundamental-form.md)——主曲率的正式出生证明：法向高度账、形状算子与随方向转动的法曲率；
7. [联络与协变导数：在弯曲的纸上怎么求导](./45-connection-covariant-derivative.md)——平直空间里"平移"是显然的，弯曲空间里要先把基准搬过去：Christoffel 符号与测地线方程在此接上
8. [测地线：曲面上的最直路径](./50-geodesic-path.md)——绷紧的橡皮筋替飞机选航线；
9. [微分形式与外微分：把积分定理装进一个公式](./55-differential-forms.md)——把"被积表达式"本身变成对象，Stokes 定理从此只写一行：$\int_{\partial M}\omega = \int_M d\omega$；
10. [Riemann 度量与流形直觉](./60-riemann-metric-manifold.md)——每一点的尺子和量角器都不是同一副；
11. [应用展望：广义相对论语言、嵌入空间与最优传输接口](./70-application-outlook.md)——当你把时空当成一张会变形的大地。

## 前置回望

第 05 章的圆与勾股提供初等度量；第 20 章的 Jacobian 和 Hessian 是本章的日常工具；第 11 章的基与坐标解释"换图不换本质"；第 22 章的相图与第 26 章的变分法分别从动力系统与能量极值两头接应测地线。

## 交互形态（已落地）

- 球面度量 G 因子热力图与纬线周长滑块（30 课）；
- 半正矢距离引擎与经度缩水曲线滑块（35 课）；
- Hessian 二次山地等高线判读与符号翻转滑块（40 课）；
- 法曲率随方向转动的 Euler 价目表曲线与平均曲率水位线（42 课）；
- 球面测地曲率差分追踪滑块（50 课）；
- 歪尺二次型椭圆、双曲尺价缩水曲线与"同格不同价"滑块（60 课）；
- 时空间隔光锥分类滑块（70 课）。

## 实战挑战 · 拼幅布料的分段丈量

**背景**。第 30 课那位在平面地图上量布料的老裁缝又接到一单活：一幅装饰布由左右两块拼成，共用同一张图纸 $(u,v)$，接缝恰好压在 $u=2$ 处。两幅布纬向脾气不同：左幅织得密，图纸上一格参数对应布面真实走出 $2$ 厘米；右幅织得疏，同样一格对应 $4$ 厘米。经向（$v$ 方向）则处处均匀，一格就是 $1$ 厘米。翻译成第一基本形式：整幅布上 $F=0$、$G=1$，而 $E$ 必须随位置查表——左幅 $E=2^2=4$，右幅 $E=4^2=16$。

**题目**。缝纫机要在布面上试走三条互相独立的装饰线：

- **甲线**：左幅内横移 $2$ 格参数，从 $(0,\ 0.5)$ 到 $(2,\ 0.5)$；
- **乙线**：右幅内横移 $2$ 格参数，从 $(2,\ 0.5)$ 到 $(4,\ 0.5)$；
- **丙线**：右幅内斜跨，从 $(2,\ 1)$ 到 $(4,\ 2)$——$u$ 进 $2$ 格、$v$ 进 $1$ 格。

请用 $ds^2 = E\,du^2 + G\,dv^2$ 分别算出三条线的真实长度（单位 cm），并求出三条全走一遍的总针脚长度。程序已经开工，但带着本课点过名的两个老毛病：**一把尺子用到底**、**斜着走忘了纵向的路费**。把它修到四行检查全部通过——顺手也验证了：只要量尺选对，曲线弧长这笔账怎么算都闭合。

```exercise
# @title: 实战挑战：给拼幅布料换对量尺
# @check: 4.0
# @check: 8.0
# @check: 8.1
# @check: 20.1
# @hint: 量尺跟着位置换档——过接缝前后 sqrt(E) 一个是 2、一个是 4；丙线要用完整的 ds² = E·du² + G·dv² 再开方。
import math                                        # 标准库 math：开平方交给 math.sqrt

def zone_E(u):                                     # def 自定义函数：报到坐标 u 处该用哪把量尺系数 E
    if u < 2.0:                                    # if 条件分支：接缝之前归左幅管
        return 4.0                                 # 左幅织得密：一格参数＝2 厘米，故 E = 2² = 4
    return 16.0                                    # 右幅织得疏：一格参数＝4 厘米，故 E = 4² = 16

E_used = zone_E(0.0)                               # ← 坑 1 在这：开工时抓了一把 E 就想全程通用——可 E 是逐点变化的

seg1 = math.sqrt(E_used) * 2.0                     # 甲线：横向匀步，ds = sqrt(E)·du
print(f"{seg1:.1f}")                               # f-string 里 {x:.1f} 表示保留 1 位小数

seg2 = math.sqrt(E_used) * 2.0                     # 乙线同样栽在坑 1 上：人已站进右幅，手里还攥着左幅的旧尺

du = 2.0                                           # 丙线的 u 方向参数增量
dv = 1.0                                           # 丙线的 v 方向参数增量
seg3 = math.sqrt(E_used) * du                      # ← 坑 2 在这：把丙线当成纯横移；斜着走时 v 方向也在消耗布料（ds² = E·du² + G·dv²）

total = seg1 + seg2 + seg3                         # 总针脚长度＝三条线连加
print(f"{seg2:.1f}")
print(f"{seg3:.1f}")
print(f"{total:.1f}")
```

<details>
<summary>点开查看逐步解答</summary>

**第一步 · 坑 1 的病理：$E,F,G$ 是逐点变化的。** 本课误区卡片第一条点名过的老毛病——三件套不是常数，而是"每点一套"的当地法规。程序一开工就把出发点的 $E=4$ 锁死成全局常量：前半段纯属侥幸正确（左幅本来就一路 $E=4$），一过接缝全线失真。处方很朴素：每条线各自在所在幅区现场查表，$\sqrt{E}$ 该是 $2$ 就是 $2$、该是 $4$ 就是 $4$。

**第二步 · 横向两条线分别求解。**

- 甲线全程在左幅：$ds=\sqrt{E}\,du=2\,du$，横移 $2$ 格参数，实长 $2\times2=4$ cm；
- 乙线全程在右幅：$ds=\sqrt{16}\,du=4\,du$，同样 $2$ 格参数，实长 $2\times4=8$ cm。

同一格参数、两种真实长度——旧尺会把乙线也报成 $4$ cm，整片右幅被低估一半。这就是"第一基本形式随身带尺"最直观的兑现。

**第三步 · 坑 2 的病理：斜着走时两个旋钮都在付路费。** 丙线上每个微小位移同时含 $du$ 与 $dv$，其长度平方由本课核心公式给出：

$$ds^2 = E\,du^2 + G\,dv^2$$

好在这段路始终留在右幅内部，沿途 $E=16$ 恒定，把增量整体代进去再开方即可：$\sqrt{16\times2^2+1\times1^2}=\sqrt{65}\approx8.06$ cm。初始代码的 $\sqrt{E}\cdot du$ 把它当成了纯横移，纵向那 $1$ 格的里程凭空蒸发——公式里少一个平方项，答数就差出一大截。

**第四步 · 验证与汇总。** 总长 $=4+8+\sqrt{65}=20.06\ldots\to20.1$ cm。想亲手复核第三步这个闭式解？把丙线切成一百个等分小步、逐段累加 $\sqrt{16\,\Delta u^2+\Delta v^2}$，数值和会收敛到同一个数——"$ds^2$ 只是微小位移的长度平方，曲线弧长靠积分攒出来"这句话由此得到一次实测。

参考答案（运行输出恰为 @check 四行）：

```python
import math

def zone_E(u):
    if u < 2.0:                          # 接缝之前是左幅
        return 4.0                       # 织得密：sqrt(E) = 2 厘米/格
    return 16.0                          # 织得疏：sqrt(E) = 4 厘米/格

seg1 = math.sqrt(zone_E(0.0)) * 2.0       # 甲线全在左幅：直接乘步数
seg2 = math.sqrt(zone_E(2.0)) * 2.0       # 乙线过缝换尺：√16 = 4 登场
du, dv = 2.0, 1.0                         # 丙线的两个参数增量（一行赋两个变量）
seg3 = math.sqrt(zone_E(3.0) * du * du + 1.0 * dv * dv)   # 完整 ds² = E·du² + G·dv²，G 处处为 1
total = seg1 + seg2 + seg3                # 三条线逐一累加

print(f"{seg1:.1f}")
print(f"{seg2:.1f}")
print(f"{seg3:.1f}")
print(f"{total:.1f}")
```

</details>

相关课程：[第一基本形式](./30-first-fundamental-form.md)、[曲面参数化与切空间](./20-surface-tangent-space.md)。

:::note[生产状态]

本章十一门正式课全部齐线收官（第二基本形式为 2026-08-28 插缝回填）：

- [参数曲线：速度与弧长](./10-param-curve-arc-length.md)
- [曲面参数化与切空间](./20-surface-tangent-space.md)
- [第一基本形式：曲面上的量尺](./30-first-fundamental-form.md)
- [球面三角与球面几何选讲](./35-spherical-trig.md)
- [Gauss 曲率与绝好定理直觉](./40-gauss-curvature-egregium.md)
- [第二基本形式：法向的高度账](./42-second-fundamental-form.md)
- [联络与协变导数：在弯曲的纸上怎么求导](./45-connection-covariant-derivative.md)
- [测地线：曲面上的最直路径](./50-geodesic-path.md)
- [微分形式与外微分：把积分定理装进一个公式](./55-differential-forms.md)
- [Riemann 度量与流形直觉](./60-riemann-metric-manifold.md)
- [应用展望：广义相对论语言、嵌入空间与最优传输接口](./70-application-outlook.md)

后续扩展（伪黎曼几何、李群与对称性等）如有排期，会在 ROADMAP 另行立项。

:::

## 实战挑战 · 圆的曲率 = 1/r

圆的曲率是半径的倒数：$\kappa = \frac1r$。半径越大，圆越"平"。半径 $r=2$ 的圆，曲率是 $0.5$。下面这题把曲率算成了 $\frac1{r^2}$，修到输出 `0.5`：

```exercise
# @title: 实战挑战：圆的曲率 = 1/r
# @check: 0.5
# @hint: 曲率是 1/r，不是 1/r²。
r = 2.0
kappa = 1 / (r * r)    # ← 问题在这：曲率是 1/r
print(kappa)
```

<details>
<summary>点开查看逐步解答</summary>

圆的曲率等于半径的倒数：

```py
kappa = 1 / r    # 1 / 2
print(kappa)     # 0.5
```

改完：$\kappa = \frac{1}{2} = 0.5$。初始代码 $\frac1{r^2} = 0.25$ 是高斯曲率的量纲（曲率×曲率）。半径 $2$ 的圆每走单位弧长方向转过 $0.5$ 弧度；半径 $4$ 则只有 $0.25$——圆越大越"直"。这条 $\kappa=\frac1r$ 是微分几何"曲率"概念的第一块基石。

</details>
