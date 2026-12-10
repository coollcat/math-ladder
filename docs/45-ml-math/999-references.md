---
title: 机器学习数学 · 参考资料
description: 第 45 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L10
track:
  - information-learning
stage: university-core
difficulty: 4
---

# 机器学习数学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "机器学习数学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "机器学习数学",
    "children": [
      {
        "text": "损失与线性回归",
        "children": [
          {
            "text": "平方损失 L2"
          },
          {
            "text": "绝对损失 L1"
          },
          {
            "text": "中位数"
          },
          {
            "text": "均值"
          },
          {
            "text": "正规方程"
          },
          {
            "text": "梯度下降闭环"
          }
        ]
      },
      {
        "text": "分类与概率输出",
        "children": [
          {
            "text": "逻辑回归"
          },
          {
            "text": "交叉熵损失"
          },
          {
            "text": "决策边界"
          },
          {
            "text": "朴素贝叶斯"
          },
          {
            "text": "概率校准"
          }
        ]
      },
      {
        "text": "泛化、正则化与评估",
        "children": [
          {
            "text": "过拟合与欠拟合"
          },
          {
            "text": "健康区间"
          },
          {
            "text": "两条曲线岔路"
          },
          {
            "text": "反馈循环"
          },
          {
            "text": "时间漂移"
          },
          {
            "text": "L2 岭回归"
          },
          {
            "text": "L1 套索稀疏"
          },
          {
            "text": "交叉验证"
          },
          {
            "text": "召回率"
          },
          {
            "text": "阈值"
          }
        ]
      },
      {
        "text": "非参数与集成",
        "children": [
          {
            "text": "K 近邻"
          },
          {
            "text": "K-means 聚类"
          },
          {
            "text": "决策树分裂"
          },
          {
            "text": "集成投票"
          }
        ]
      },
      {
        "text": "核方法与不确定性",
        "children": [
          {
            "text": "核技巧"
          },
          {
            "text": "SVM 大间隔"
          },
          {
            "text": "高斯过程"
          },
          {
            "text": "不确定度"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Least squares（最小二乘法）
# @authors: Legendre (1805), Gauss (1809)
# @year: 1805
# @venue: Nouvelles méthodes pour la détermination des orbites des comètes
# @tag: 论文
# @desc: 两人争夺优先权的经典方法：线性回归两百岁的源头。
# @page: https://en.wikipedia.org/wiki/Least_squares
```

```paper
# @title: Logistic regression（逻辑回归）
# @authors: Berkson 等（统计）→ 现代机器学习
# @year: 1944–1958 推广
# @venue: 分类模型基础
# @tag: 论文
# @desc: 把线性打分压进 0-1 区间：概率输出的第一课。
# @page: https://en.wikipedia.org/wiki/Logistic_regression
```

```paper
# @title: Platt scaling（普拉特缩放）
# @authors: John Platt
# @year: 1999
# @venue: Probabilistic Outputs for Support Vector Machines
# @tag: 论文
# @desc: 给分类器的打分再过一层 sigmoid：概率校准的起点。
# @page: https://en.wikipedia.org/wiki/Platt_scaling
```

```paper
# @title: The Elements of Statistical Learning
# @authors: Hastie、Tibshirani、Friedman
# @year: 2009
# @venue: Springer 统计学习经典教材
# @tag: 教材
# @desc: 对应《线性回归：从数据到预测线》《L1、L2 正则化与稀疏性》《核技巧与 SVM 大间隔》。
# @page: https://hastie.su.domains/ElemStatLearn/aboutbook.html
```
