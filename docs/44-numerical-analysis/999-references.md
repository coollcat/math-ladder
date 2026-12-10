---
title: 数值分析 · 参考资料
description: 第 44 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L6
track:
  - scientific-computing
  - optimization-control
stage: university-core
difficulty: 4
---

# 数值分析 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "数值分析 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "数值分析",
    "children": [
      {
        "text": "浮点与舍入误差",
        "children": [
          {
            "text": "机器精度"
          },
          {
            "text": "相对误差"
          },
          {
            "text": "灾难性相消"
          },
          {
            "text": "算法稳定性"
          }
        ]
      },
      {
        "text": "迭代法与收敛",
        "children": [
          {
            "text": "不动点迭代"
          },
          {
            "text": "单调滑入"
          },
          {
            "text": "震荡跑飞"
          },
          {
            "text": "谱半径判决"
          },
          {
            "text": "收敛速度"
          }
        ]
      },
      {
        "text": "插值与逼近",
        "children": [
          {
            "text": "拉格朗日插值"
          },
          {
            "text": "插值 vs 拟合"
          },
          {
            "text": "存在唯一性"
          }
        ]
      },
      {
        "text": "线性代数的数值算法",
        "children": [
          {
            "text": "条件数与病态"
          },
          {
            "text": "误差放大定理"
          },
          {
            "text": "LU 分解"
          },
          {
            "text": "Cholesky 分解"
          },
          {
            "text": "前代与回代"
          },
          {
            "text": "QR 与最小二乘"
          },
          {
            "text": "幂法与 QR 迭代"
          }
        ]
      },
      {
        "text": "微积分与随机方法",
        "children": [
          {
            "text": "数值微分步长"
          },
          {
            "text": "辛普森积分"
          },
          {
            "text": "蒙特卡洛估计"
          },
          {
            "text": "1/√N 收缩"
          },
          {
            "text": "方差缩减"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Newton's method（牛顿迭代法）
# @authors: Newton, Raphson, Simpson
# @year: 17–18 世纪
# @venue: 数值求根经典方法
# @tag: 论文
# @desc: 用切线反复校正估计：二次收敛的典范，浮点时代的日常工具。
# @page: https://en.wikipedia.org/wiki/Newton%27s_method
```

```paper
# @title: Runge–Kutta methods（龙格-库塔方法）
# @authors: Carl Runge, Martin Kutta
# @year: 1895–1901
# @venue: 常微分方程数值解经典方法
# @tag: 论文
# @desc: 多次斜率采样合成一步：RK4 成为ODE 数值解的默认答案。
# @page: https://en.wikipedia.org/wiki/Runge%E2%80%93Kutta_methods
```

```paper
# @title: Monte Carlo method（蒙特卡洛方法）
# @authors: Metropolis, Ulam, von Neumann
# @year: 1940s
# @venue: 随机模拟方法
# @tag: 论文
# @desc: 用随机撒点逼近积分与期望：曼哈顿计划里长出的计算哲学。
# @page: https://en.wikipedia.org/wiki/Monte_Carlo_method
```

```paper
# @title: Numerical Linear Algebra
# @authors: Lloyd N. Trefethen、David Bau
# @year: 1997
# @venue: SIAM 数值线性代数经典
# @tag: 教材
# @desc: 对应《直接法：LU 分解与 Cholesky》《正交化：QR 分解与最小二乘》《特征值的数值解法》。
# @page: https://people.maths.ox.ac.uk/~trefethen/text.html
```
