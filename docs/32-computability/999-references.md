---
title: 可计算性与复杂度 · 参考资料
description: 第 32 章涉及的核心论文、原著与延伸阅读一览。
volume: 3
layer: L4
track:
  - discrete-computing
stage: research-elective
difficulty: 5
---

# 可计算性与复杂度 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "可计算性与复杂度 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "可计算性与复杂度",
    "children": [
      {
        "text": "计算模型",
        "children": [
          {
            "text": "算法直觉"
          },
          {
            "text": "状态转移表"
          },
          {
            "text": "纸带与读写头"
          },
          {
            "text": "通用图灵机"
          }
        ]
      },
      {
        "text": "可判定性",
        "children": [
          {
            "text": "可判定语言"
          },
          {
            "text": "停机问题"
          },
          {
            "text": "归约"
          },
          {
            "text": "不可判定问题族"
          }
        ]
      },
      {
        "text": "计算复杂度",
        "children": [
          {
            "text": "P 类"
          },
          {
            "text": "NP 类"
          },
          {
            "text": "验证证书"
          },
          {
            "text": "多项式归约"
          },
          {
            "text": "NP 完全性"
          },
          {
            "text": "复杂度类地图"
          },
          {
            "text": "PSPACE 与指数时间"
          }
        ]
      },
      {
        "text": "NP 完全案例",
        "children": [
          {
            "text": "SAT 与 3-SAT"
          },
          {
            "text": "图着色与团"
          },
          {
            "text": "独立集"
          },
          {
            "text": "子集和"
          },
          {
            "text": "顶点覆盖"
          },
          {
            "text": "Hamilton 路径"
          },
          {
            "text": "近似比与启发式"
          }
        ]
      },
      {
        "text": "更多边界",
        "children": [
          {
            "text": "哥德尔不完备"
          },
          {
            "text": "随机化复杂度"
          },
          {
            "text": "计数复杂度"
          },
          {
            "text": "参数化复杂度"
          }
        ]
      },
      {
        "text": "方法地图",
        "children": [
          {
            "text": "可判定性分流"
          },
          {
            "text": "复杂度级别定位"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Halting problem（停机问题）
# @authors: Alan Turing（图灵）
# @year: 1936
# @venue: 可计算性理论奠基结果
# @tag: 论文
# @desc: 对角线反驳「万能判定机」：不可计算的具体模样。
# @page: https://en.wikipedia.org/wiki/Halting_problem
```

```paper
# @title: Lambda calculus（λ 演算）
# @authors: Alonzo Church（丘奇）
# @year: 1930s
# @venue: 函数式计算模型
# @tag: 原著
# @desc: 只用「函数定义与调用」就表达一切计算，与图灵机等价。
# @page: https://en.wikipedia.org/wiki/Lambda_calculus
```

```paper
# @title: Rice's theorem（莱斯定理）
# @authors: Henry Gordon Rice（莱斯）
# @year: 1951
# @venue: 可计算性理论经典结果
# @tag: 论文
# @desc: 程序的一切「非平凡语义性质」都不可判定：静态分析的天然天花板。
# @page: https://en.wikipedia.org/wiki/Rice%27s_theorem
```

```paper
# @title: The Complexity of Theorem-Proving Procedures
# @authors: Stephen A. Cook
# @year: 1971
# @venue: NP 完全性的奠基论文
# @tag: 论文
# @desc: 定义 P、NP 并证明 SAT 是 NP 完全的，对应「P 与 NP」「NP 完全性」「SAT 与 3-SAT」诸课。
# @page: https://www.cs.toronto.edu/~sacook/homepage/1971.pdf
```
