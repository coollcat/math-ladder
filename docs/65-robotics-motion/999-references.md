---
title: 机器人与无人机的运动数学 · 参考资料
description: 第 65 章涉及的核心论文、原著与延伸阅读一览。
volume: 5
layer: L9
track:
  - optimization-control
  - scientific-computing
stage: university-core
difficulty: 4
---

# 机器人与无人机的运动数学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "机器人与无人机的运动数学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "机器人与无人机的运动数学",
    "children": [
      {
        "text": "位姿与运动学",
        "children": [
          {
            "text": "位姿与坐标系"
          },
          {
            "text": "正运动学"
          },
          {
            "text": "逆运动学"
          },
          {
            "text": "速度雅可比"
          },
          {
            "text": "奇异位形"
          },
          {
            "text": "四元数姿态"
          }
        ]
      },
      {
        "text": "动力学与控制",
        "children": [
          {
            "text": "广义坐标"
          },
          {
            "text": "拉格朗日方程"
          },
          {
            "text": "机械臂动力学"
          },
          {
            "text": "四旋翼动力学"
          },
          {
            "text": "微分平坦"
          },
          {
            "text": "计算力矩控制"
          },
          {
            "text": "LQR 与 MPC"
          }
        ]
      },
      {
        "text": "规划与状态估计",
        "children": [
          {
            "text": "A* 路径规划"
          },
          {
            "text": "RRT 采样规划"
          },
          {
            "text": "卡尔曼滤波"
          },
          {
            "text": "IMU/GNSS 融合"
          }
        ]
      },
      {
        "text": "SLAM 与重建",
        "children": [
          {
            "text": "粒子滤波 SLAM"
          },
          {
            "text": "EKF-SLAM"
          },
          {
            "text": "SfM 位姿估计"
          },
          {
            "text": "位姿图优化"
          },
          {
            "text": "ICP 配准"
          },
          {
            "text": "视觉 SLAM"
          },
          {
            "text": "3DGS-SLAM"
          }
        ]
      },
      {
        "text": "交互与智能",
        "children": [
          {
            "text": "视觉伺服"
          },
          {
            "text": "阻抗控制"
          },
          {
            "text": "模仿学习"
          },
          {
            "text": "行为克隆"
          },
          {
            "text": "VLA 机器人模型"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Denavit–Hartenberg parameters（DH 参数）
# @authors: Jacques Denavit, Richard Hartenberg
# @year: 1955
# @venue: A Kinematic Notation for Lower-Pair Mechanisms
# @tag: 论文
# @desc: 四个参数定住一段连杆：机械臂正运动学的通用记法。
# @page: https://en.wikipedia.org/wiki/Denavit%E2%80%93Hartenberg_parameters
```

```paper
# @title: A* search algorithm（A 星算法）
# @authors: Peter Hart, Nils Nilsson, Bertram Raphael
# @year: 1968
# @venue: SRI 移动机器人项目（Shakey 机器人）
# @tag: 论文
# @desc: 启发式搜索保证最优：机器人与游戏寻路的共同祖先。
# @page: https://en.wikipedia.org/wiki/A*_search_algorithm
```

```paper
# @title: Rapidly-exploring random tree（RRT 快速探索随机树）
# @authors: Steven LaValle（拉瓦莱）
# @year: 1998
# @venue: 运动规划采样经典算法
# @tag: 论文
# @desc: 朝随机方向疯狂生长的树：高维空间避障的利器。
# @page: https://en.wikipedia.org/wiki/Rapidly-exploring_random_tree
# @pdf64: aHR0cHM6Ly9tc2wuY3MuaWxsaW5vaXMuZWR1L35sYXZhbGxlL3BhcGVycy9MYXY5OGMucGRm
```

```paper
# @title: Simultaneous localization and mapping（SLAM）
# @authors: Smith, Cheeseman 等 → Durrant-Whyte 综述
# @year: 1986 起
# @venue: 机器人定位与建图
# @tag: 论文
# @desc: 「我在哪」和「地图长啥样」互为鸡与蛋：概率估计同时解出两者。
# @page: https://en.wikipedia.org/wiki/Simultaneous_localization_and_mapping
```

```paper
# @title: Probabilistic Robotics
# @authors: Sebastian Thrun、Wolfram Burgard、Dieter Fox
# @year: 2005
# @venue: MIT Press 概率机器人教材
# @tag: 教材
# @desc: 与「状态估计：卡尔曼滤波与 IMU/GNSS 融合直觉」「SLAM：边建图边找自己」「位姿图优化与 ICP」相关。
# @page: https://mitpress.mit.edu/9780262201629/probabilistic-robotics/
```
