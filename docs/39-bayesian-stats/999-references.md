---
title: 贝叶斯统计 · 参考资料
description: 第 39 章涉及的核心论文、原著与延伸阅读一览。
volume: 4
layer: L5
track:
  - probability-statistics
stage: university-core
difficulty: 4
---

# 贝叶斯统计 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "贝叶斯统计 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "贝叶斯统计",
    "children": [
      {
        "text": "贝叶斯基础",
        "children": [
          {
            "text": "先验分布"
          },
          {
            "text": "后验分布"
          },
          {
            "text": "共轭先验"
          },
          {
            "text": "Beta-二项更新"
          },
          {
            "text": "序列更新"
          },
          {
            "text": "后验预测"
          }
        ]
      },
      {
        "text": "连续推断",
        "children": [
          {
            "text": "数值积分"
          },
          {
            "text": "正态均值推断"
          },
          {
            "text": "正态方差推断"
          },
          {
            "text": "频率派对照"
          }
        ]
      },
      {
        "text": "模型比较",
        "children": [
          {
            "text": "边际似然"
          },
          {
            "text": "奥卡姆剃刀"
          }
        ]
      },
      {
        "text": "计算与采样",
        "children": [
          {
            "text": "MCMC"
          },
          {
            "text": "M-H 采样"
          },
          {
            "text": "哈密顿蒙特卡洛"
          },
          {
            "text": "Gibbs 采样"
          },
          {
            "text": "粒子滤波"
          }
        ]
      },
      {
        "text": "模型结构",
        "children": [
          {
            "text": "层次模型"
          },
          {
            "text": "部分池化"
          },
          {
            "text": "贝叶斯线性回归"
          },
          {
            "text": "概率图模型"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: An Essay towards Solving a Problem in the Doctrine of Chances
# @authors: Thomas Bayes（贝叶斯）
# @year: 1763
# @venue: 皇家学会哲学汇刊（遗作）
# @tag: 论文
# @desc: 逆概率的原始论证：从结果反推原因的数学首次成型。
# @page: https://en.wikipedia.org/wiki/An_Essay_Towards_Solving_a_Problem_in_the_Doctrine_of_Chances
# @pdf64: aHR0cHM6Ly9hcmNoaXZlLm9yZy9kb3dubG9hZC9waGlsdHJhbnMwOTk0ODA3MC8wOTk0ODA3MC5wZGY=
```

```paper
# @title: Metropolis–Hastings algorithm（MH 算法）
# @authors: Metropolis (1953), Hastings (1970)
# @year: 1953 / 1970
# @venue: MCMC 采样奠基文献
# @tag: 论文
# @desc: 按接受概率随机游走：让 impossible 的积分变成可模拟的实验。
# @page: https://en.wikipedia.org/wiki/Metropolis%E2%80%93Hastings_algorithm
# @pdf64: aHR0cHM6Ly93d3cub3N0aS5nb3Yvc2VydmxldHMvcHVybC80MzkwNTc4
```

```paper
# @title: Expectation–maximization algorithm（EM 算法）
# @authors: Dempster, Laird, Rubin
# @year: 1977
# @venue: Maximum Likelihood from Incomplete Data
# @tag: 论文
# @desc: 在「猜测-更新」循环里爬向极大似然：缺失数据的通用引擎。
# @page: https://en.wikipedia.org/wiki/Expectation%E2%80%93maximization_algorithm
# @pdf64: aHR0cHM6Ly93ZWIubWl0LmVkdS82LjQzNS93d3cvRGVtcHN0ZXI3Ny5wZGY=
```

```paper
# @title: Theory of Probability
# @authors: Harold Jeffreys
# @year: 1939
# @venue: Oxford 贝叶斯经典专著
# @tag: 专著
# @desc: 对应《先验与后验》《频率派与贝叶斯》《边际似然与模型比较》三课。
# @page: https://www.york.ac.uk/depts/maths/histstat/jeffreys.pdf
```
