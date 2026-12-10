---
title: 脑机接口的数学 · 参考资料
description: 第 78 章涉及的核心论文、原著与延伸阅读一览。
volume: 7
layer: L11
track:
  - information-learning
  - probability-statistics
stage: research-elective
difficulty: 4
---

# 脑机接口的数学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "脑机接口的数学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "脑机接口的数学",
    "children": [
      {
        "text": "神经元与编码",
        "children": [
          {
            "text": "膜电位"
          },
          {
            "text": "积分点火"
          },
          {
            "text": "f–I 曲线"
          },
          {
            "text": "调谐曲线"
          },
          {
            "text": "点过程"
          }
        ]
      },
      {
        "text": "神经解码",
        "children": [
          {
            "text": "贝叶斯解码"
          },
          {
            "text": "群体向量"
          },
          {
            "text": "卡尔曼滤波"
          },
          {
            "text": "光标控制"
          }
        ]
      },
      {
        "text": "脑电与空间滤波",
        "children": [
          {
            "text": "正问题"
          },
          {
            "text": "反问题"
          },
          {
            "text": "源定位"
          },
          {
            "text": "CSP 空间滤波"
          }
        ]
      },
      {
        "text": "诱发电位与几何",
        "children": [
          {
            "text": "基线校正"
          },
          {
            "text": "叠加平均"
          },
          {
            "text": "SNR 提升"
          },
          {
            "text": "SPD 流形"
          },
          {
            "text": "协方差分类"
          }
        ]
      },
      {
        "text": "信息与闭环",
        "children": [
          {
            "text": "互信息"
          },
          {
            "text": "信道容量"
          },
          {
            "text": "闭环刺激"
          },
          {
            "text": "延迟裕度"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: A quantitative description of membrane current and its application to conduction and excitation in nerve（膜电流的定量描述）
# @authors: Alan Hodgkin & Andrew Huxley（霍奇金、赫胥黎）
# @year: 1952
# @venue: The Journal of Physiology
# @tag: 论文
# @desc: 动作电位的定量模型（1963 年诺奖）：膜电导动力学如何长出脉冲——10 课的生物出身。
# @page: https://pmc.ncbi.nlm.nih.gov/articles/PMC1392413/
```

```paper
# @title: Biological neuron model（生物神经元模型）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 从漏积分点火到 HH 的模型谱系：工程实现为什么偏爱前者——10、20 两课的模型对照。
# @page: https://en.wikipedia.org/wiki/Biological_neuron_model
```

```paper
# @title: Neural coding（神经编码）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 发放率编码、时间编码与群体编码的总条目——20、30 两课的术语基准。
# @page: https://en.wikipedia.org/wiki/Neural_coding
```

```paper
# @title: Brain–computer interface（脑机接口）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 侵入式与非侵入式、解码与闭环刺激的全景图——整章的行业口径。
# @page: https://en.wikipedia.org/wiki/Brain%E2%80%93computer_interface
```

```paper
# @title: Common spatial pattern（共空间模式）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 用广义特征值找判别方向：EEG 运动想象的经典空间滤波——50 课的算法出身。
# @page: https://en.wikipedia.org/wiki/Common_spatial_pattern
```

```paper
# @title: Information geometry（信息几何）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 把分布族当流形：SPD 矩阵上的仿射不变度量与测地线——60 课几何视角的出身。
# @page: https://en.wikipedia.org/wiki/Information_geometry
```

```paper
# @title: BrainGate（脑机接口临床试验系统）
# @authors: BrainGate 研究团队（Brown University 等）
# @year: 2004
# @venue: Wikipedia 综述
# @tag: 资源
# @desc: 植入式电极阵列让瘫痪受试者用意念控制光标与机械臂——80 课闭环与神经假体的真实案例。
# @page: https://en.wikipedia.org/wiki/BrainGate
```

```paper
# @title: Neuroethics（神经伦理）
# @authors: Wikipedia 综述
# @year: 持续更新
# @venue: Wikipedia
# @tag: 资源
# @desc: 神经数据的隐私、知情同意与增强边界。
# @page: https://en.wikipedia.org/wiki/Neuroethics
```

```paper
# @title: Theoretical Neuroscience
# @authors: Peter Dayan、L. F. Abbott
# @year: 2001
# @venue: MIT Press 神经科学教材
# @tag: 教材
# @desc: 与「神经元为什么放电：膜电位与积分点火」「神经解码 I：贝叶斯解码」「神经编码能传多少比特」相关。
# @page: https://mitpress.mit.edu/9780262041997/theoretical-neuroscience/
```
