---
title: 形式语言与自动机 · 参考资料
description: 第 31 章涉及的核心论文、原著与延伸阅读一览。
volume: 3
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 4
---

# 形式语言与自动机 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "形式语言与自动机 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "形式语言与自动机",
    "children": [
      {
        "text": "语言与计算模型",
        "children": [
          {
            "text": "字母表与字符串"
          },
          {
            "text": "语言作为集合"
          },
          {
            "text": "有限状态机直觉"
          }
        ]
      },
      {
        "text": "有限自动机",
        "children": [
          {
            "text": "DFA 正式定义"
          },
          {
            "text": "NFA 与猜测"
          },
          {
            "text": "子集构造"
          },
          {
            "text": "最小 DFA"
          }
        ]
      },
      {
        "text": "正则语言",
        "children": [
          {
            "text": "正则表达式"
          },
          {
            "text": "正则封闭性"
          },
          {
            "text": "泵引理与非正则"
          }
        ]
      },
      {
        "text": "上下文无关语言",
        "children": [
          {
            "text": "上下文无关文法"
          },
          {
            "text": "下推自动机"
          },
          {
            "text": "解析树与歧义"
          },
          {
            "text": "CYK 动态解析"
          },
          {
            "text": "CFL 泵引理"
          },
          {
            "text": "CFL 封闭性"
          }
        ]
      },
      {
        "text": "方法地图",
        "children": [
          {
            "text": "先判语言类别"
          },
          {
            "text": "括号配对用栈"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: On Computable Numbers（论可计算数）
# @authors: Alan Turing（图灵）
# @year: 1936
# @venue: 图灵机与计算模型的原典
# @tag: 原著
# @desc: 一根纸带加一个读写头，定义了「什么是可计算的」。
# @page: https://en.wikipedia.org/wiki/On_Computable_Numbers,_with_an_Application_to_the_Entscheidungsproblem
```

```paper
# @title: Regular expression（正则表达式）
# @authors: Stephen Kleene（克林）
# @year: 1956
# @venue: Representation of Events in Nerve Nets
# @tag: 论文
# @desc: 用三种基本运算描述全部正则语言：从神经元模型长出的记号系统。
# @page: https://en.wikipedia.org/wiki/Regular_expression
# @pdf64: aHR0cHM6Ly93d3cuY3NlLmNoYWxtZXJzLnNlL35jb3F1YW5kL0FVVE9NQVRBL21jcC5wZGY=
```

```paper
# @title: Chomsky hierarchy（乔姆斯基层级）
# @authors: Noam Chomsky（乔姆斯基）
# @year: 1956
# @venue: 形式语言经典分类
# @tag: 论文
# @desc: 语言强度分四级，每级对应一台能力递增的自动机。
# @page: https://en.wikipedia.org/wiki/Chomsky_hierarchy
```

```paper
# @title: Introduction to Automata Theory, Languages, and Computation
# @authors: Hopcroft、Motwani、Ullman
# @year: 2006
# @venue: 自动机理论标准教材
# @tag: 教材
# @desc: DFA/NFA、泵引理、下推自动机与 CYK 的经典来源。
# @page: https://www.pearson.com/en-us/subject-catalog/p/introduction-to-automata-theory-languages-and-computation/P200000003517/9780321455369
```
