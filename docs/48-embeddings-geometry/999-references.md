---
title: 表示与嵌入几何 · 参考资料
description: 第 48 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - information-learning
  - geometry-space
stage: research-elective
difficulty: 4
---

# 表示与嵌入几何 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "表示与嵌入几何 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "表示与嵌入几何",
    "children": [
      {
        "text": "嵌入与相似度",
        "children": [
          {
            "text": "嵌入向量"
          },
          {
            "text": "维度与坐标卡"
          },
          {
            "text": "点积与模长"
          },
          {
            "text": "夹角余弦"
          }
        ]
      },
      {
        "text": "最近邻检索",
        "children": [
          {
            "text": "距离函数"
          },
          {
            "text": "最近邻"
          },
          {
            "text": "倒排索引"
          },
          {
            "text": "乘积量化"
          },
          {
            "text": "分层图"
          },
          {
            "text": "RAG 检索"
          }
        ]
      },
      {
        "text": "高维几何",
        "children": [
          {
            "text": "距离集中"
          },
          {
            "text": "变异系数"
          },
          {
            "text": "流形假设"
          },
          {
            "text": "降维偏心"
          }
        ]
      },
      {
        "text": "表示学习",
        "children": [
          {
            "text": "语义近邻"
          },
          {
            "text": "组合结构"
          },
          {
            "text": "跨任务迁移"
          },
          {
            "text": "分布式语义"
          },
          {
            "text": "对比学习"
          },
          {
            "text": "triplet 损失"
          },
          {
            "text": "潜在空间插值"
          },
          {
            "text": "向量算术"
          }
        ]
      },
      {
        "text": "多模态对齐",
        "children": [
          {
            "text": "双塔编码器"
          },
          {
            "text": "图文对比"
          },
          {
            "text": "零样本分类"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Efficient Estimation of Word Representations（word2vec）
# @authors: Tomas Mikolov 等（Google）
# @year: 2013
# @venue: arXiv:1301.3781
# @tag: 论文
# @desc: 词的语义变成几何向量：国王减男人加女王成为经典。
# @page: https://arxiv.org/abs/1301.3781
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzEzMDEuMzc4MQ==
```

```paper
# @title: BERT: Pre-training of Deep Bidirectional Transformers
# @authors: Jacob Devlin 等（Google）
# @year: 2018
# @venue: arXiv:1810.04805 (NAACL 2019)
# @tag: 论文
# @desc: 完形填空式预训练：语言表示学习进入「预训练+微调」时代。
# @page: https://arxiv.org/abs/1810.04805
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE4MTAuMDQ4MDU=
```

```paper
# @title: GloVe: Global Vectors for Word Representation
# @authors: Jeffrey Pennington, Richard Socher, Christopher Manning
# @year: 2014
# @venue: EMNLP 2014
# @tag: 论文
# @desc: 共现矩阵 + 降维：词向量的另一条统计路线。
# @page: https://en.wikipedia.org/wiki/GloVe
# @pdf64: aHR0cHM6Ly9hY2xhbnRob2xvZ3kub3JnL0QxNC0xMTYyLnBkZg==
```

```paper
# @title: Efficient and Robust Approximate Nearest Neighbor Search Using Hierarchical Navigable Small World Graphs
# @authors: Yu. A. Malkov、D. A. Yashunin
# @year: 2016
# @venue: HNSW 分层图检索原论文
# @tag: 论文
# @desc: 对应《近似最近邻：十亿向量里毫秒级找邻居》一课：分层图索引。
# @page: https://arxiv.org/abs/1603.09320
```
