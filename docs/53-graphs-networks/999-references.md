---
title: 图与网络 · 参考资料
description: 第 53 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L11
track:
  - discrete-computing
  - information-learning
stage: research-elective
difficulty: 4
---

# 图与网络 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "图与网络 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "图与网络",
    "children": [
      {
        "text": "图与网络建模",
        "children": [
          {
            "text": "网络结构"
          },
          {
            "text": "图的类型"
          },
          {
            "text": "经典网络模型"
          },
          {
            "text": "度与中心性"
          }
        ]
      },
      {
        "text": "矩阵表示",
        "children": [
          {
            "text": "邻接矩阵"
          },
          {
            "text": "路径计数"
          },
          {
            "text": "转移矩阵"
          }
        ]
      },
      {
        "text": "谱图论",
        "children": [
          {
            "text": "拉普拉斯矩阵"
          },
          {
            "text": "归一化拉普拉斯"
          },
          {
            "text": "特征值与谱布局"
          },
          {
            "text": "连通分量判据"
          },
          {
            "text": "谱聚类"
          }
        ]
      },
      {
        "text": "随机游走与中心性",
        "children": [
          {
            "text": "随机游走"
          },
          {
            "text": "平稳分布"
          },
          {
            "text": "PageRank"
          },
          {
            "text": "中心性家族"
          }
        ]
      },
      {
        "text": "社区结构",
        "children": [
          {
            "text": "社区检测"
          },
          {
            "text": "模块度"
          }
        ]
      },
      {
        "text": "图神经网络",
        "children": [
          {
            "text": "消息传递"
          },
          {
            "text": "图卷积"
          },
          {
            "text": "图注意力"
          },
          {
            "text": "过平滑"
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
# @title: PageRank
# @authors: Larry Page, Sergey Brin 等
# @year: 1998
# @venue: Stanford 技术报告
# @tag: 论文
# @desc: 随机游走的稳态 = 网页重要性：特征向量的互联网级应用。
# @page: https://en.wikipedia.org/wiki/PageRank
```

```paper
# @title: Semi-Supervised Classification with Graph Convolutional Networks（GCN）
# @authors: Thomas Kipf, Max Welling
# @year: 2016
# @venue: arXiv:1609.02907 (ICLR 2017)
# @tag: 论文
# @desc: 频域卷积化简成邻域平均：图神经网络的标准积木。
# @page: https://arxiv.org/abs/1609.02907
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE2MDkuMDI5MDc=
```

```paper
# @title: Inductive Representation Learning on Large Graphs（GraphSAGE）
# @authors: William Hamilton, Rex Ying, Jure Leskovec（斯坦福）
# @year: 2017
# @venue: arXiv:1706.02216 (NeurIPS 2017)
# @tag: 论文
# @desc: 采样邻居再聚合：为没见过的节点即时生成嵌入。
# @page: https://arxiv.org/abs/1706.02216
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE3MDYuMDIyMTY=
```

```paper
# @title: Graph Attention Networks（GAT）
# @authors: Petar Veličković 等
# @year: 2017
# @venue: arXiv:1710.10903 (ICLR 2018)
# @tag: 论文
# @desc: 给邻居分配注意力权重：重要的邻居多听几句。
# @page: https://arxiv.org/abs/1710.10903
# @pdf64: aHR0cHM6Ly9hcnhpdi5vcmcvcGRmLzE3MTAuMTA5MDM=
```

```paper
# @title: Spectral Graph Theory
# @authors: Fan R. K. Chung
# @year: 1997
# @venue: 美国数学会谱图论专著
# @tag: 专著
# @desc: 与「Laplacian 矩阵」「特征值与谱布局」「谱聚类直觉」相关。
# @page: https://fanchung.ucsd.edu/research/outline.html
```
