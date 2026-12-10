---
title: 优化 · 参考资料
description: 第 43 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L7
track:
  - optimization-control
stage: university-core
difficulty: 4
---

# 优化 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "优化 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "优化",
    "children": [
      {
        "text": "问题语言：目标与凸性",
        "children": [
          {
            "text": "可行域"
          },
          {
            "text": "全局最优与局部最优"
          },
          {
            "text": "凸集与凸函数"
          },
          {
            "text": "局部即全局"
          }
        ]
      },
      {
        "text": "无约束方法与最优性",
        "children": [
          {
            "text": "梯度下降"
          },
          {
            "text": "学习率与收敛"
          },
          {
            "text": "一阶驻点条件"
          },
          {
            "text": "Hessian 二阶判定"
          },
          {
            "text": "牛顿法一步"
          },
          {
            "text": "拟牛顿 BFGS"
          }
        ]
      },
      {
        "text": "随机与自适应优化器",
        "children": [
          {
            "text": "动量与 RMSProp"
          },
          {
            "text": "Adam 自适应步长"
          },
          {
            "text": "SGD 噪声"
          }
        ]
      },
      {
        "text": "约束优化与对偶",
        "children": [
          {
            "text": "拉格朗日乘子"
          },
          {
            "text": "影子价格"
          },
          {
            "text": "KKT 条件"
          },
          {
            "text": "对偶问题"
          },
          {
            "text": "线性规划与单纯形"
          },
          {
            "text": "内点法与中心路径"
          },
          {
            "text": "锥规划"
          },
          {
            "text": "Fenchel 对偶"
          }
        ]
      },
      {
        "text": "非光滑与分解算法",
        "children": [
          {
            "text": "次梯度与 L1 稀疏"
          },
          {
            "text": "EM 坐标上升"
          },
          {
            "text": "ADMM 分布式"
          }
        ]
      },
      {
        "text": "黑箱搜索：贝叶斯优化",
        "children": [
          {
            "text": "高斯过程代理"
          },
          {
            "text": "采集函数权衡"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Stochastic gradient descent（随机梯度下降）
# @authors: Herbert Robbins, Sutton Monro
# @year: 1951
# @venue: A Stochastic Approximation Method
# @tag: 论文
# @desc: 用带噪声的小步逼近最优点：整个深度学习训练的地基。
# @page: https://en.wikipedia.org/wiki/Stochastic_gradient_descent
```

```paper
# @title: Adam: A Method for Stochastic Optimization
# @authors: Diederik Kingma, Jimmy Ba
# @year: 2014
# @venue: arXiv:1412.6980 (ICLR 2015)
# @tag: 论文
# @desc: 动量 + 自适应学习率：被引用最多的优化器，深度学习的默认引擎。
# @page: https://arxiv.org/abs/1412.6980
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE0MTIuNjk4MA==
```

```paper
# @title: Convex Optimization（凸优化）
# @authors: Stephen Boyd, Lieven Vandenberghe
# @year: 2004
# @venue: Cambridge University Press（官方免费电子版）
# @tag: 教材
# @desc: 凸性的「局部最优即全局最优」：优化理论的分水岭。
# @page: https://web.stanford.edu/~boyd/cvxbook/
# @pdf64: aHR0cHM6Ly93ZWIuc3RhbmZvcmQuZWR1L35ib3lkL2N2eGJvb2svYnZfY3Z4Ym9vay5wZGY=
```

```paper
# @title: Simplex algorithm（单纯形法）
# @authors: George Dantzig（丹齐格）
# @year: 1947
# @venue: 线性规划奠基算法
# @tag: 论文
# @desc: 沿多面体棱边走向最优：规划论的诞生与运筹学的开端。
# @page: https://en.wikipedia.org/wiki/Simplex_algorithm
```

```paper
# @title: Numerical Optimization
# @authors: Jorge Nocedal、Stephen J. Wright
# @year: 2006
# @venue: Springer 数值优化标准教材
# @tag: 教材
# @desc: 对应《梯度下降、学习率与收敛》《牛顿法与拟牛顿》《KKT 条件与对偶问题》三课。
# @page: https://link.springer.com/book/10.1007/978-0-387-40065-5
```
