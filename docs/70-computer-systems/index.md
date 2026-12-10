---
title: 第 70 章 · 计算机系统
short: 计系
description: 从源码到进程、从调度到内存、从编译器到数据库、从报文到分布式一致性，一条完整的计算机系统主线。
volume: 6
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 3
---

# 计算机系统

第 69 章造出了一台会取指、会译码、会流水的机器。可你双击一个图标，从磁盘上的一串字节到屏幕上跳出的窗口，中间隔着的不只是 CPU——是**操作系统、编译器、数据库和网络协议**这四层"看不见的软件"。

这一章回答一个朴素的问题：**机器凭什么能同时干一百件事，还不把任何一件事干错？**

主线只有一条：**一台机器 → 许多任务 → 共享的资源 → 共享的真相。**

## 路线图

```lab
{
  "type": "mindmap",
  "title": "计算机系统 · 全章导图",
  "root": {
    "text": "计算机系统",
    "children": [
      {
        "text": "程序是怎么跑起来的",
        "children": [
          {
            "text": "128 TiB（约 140 TB）",
            "children": []
          },
          {
            "text": "可重定位",
            "children": []
          },
          {
            "text": "地址空间（address space）",
            "children": []
          }
        ]
      },
      {
        "text": "索引与 B 树",
        "children": [
          {
            "text": "键数上限",
            "children": []
          },
          {
            "text": "键数下限",
            "children": []
          },
          {
            "text": "平衡性",
            "children": []
          }
        ]
      },
      {
        "text": "事务与 ACID",
        "children": [
          {
            "text": "脏读",
            "children": []
          },
          {
            "text": "不可重复读",
            "children": []
          },
          {
            "text": "幻读",
            "children": []
          }
        ]
      },
      {
        "text": "网络分层与协议栈",
        "children": [
          {
            "text": "应用层",
            "children": []
          },
          {
            "text": "表示层",
            "children": []
          },
          {
            "text": "会话层",
            "children": []
          }
        ]
      },
      {
        "text": "可靠传输与拥塞控制",
        "children": [
          {
            "text": "慢启动",
            "children": []
          },
          {
            "text": "拥塞避免",
            "children": []
          },
          {
            "text": "超时重传",
            "children": []
          }
        ]
      },
      {
        "text": "路由与转发",
        "children": [
          {
            "text": "RIP",
            "children": []
          },
          {
            "text": "OSPF",
            "children": []
          },
          {
            "text": "BGP",
            "children": []
          }
        ]
      },
      {
        "text": "分布式一致性",
        "children": [
          {
            "text": "一致性（Agreement）",
            "children": []
          },
          {
            "text": "有效性（Validity）",
            "children": []
          },
          {
            "text": "终止性（Termination）",
            "children": []
          }
        ]
      },
      {
        "text": "计算机系统方法地图",
        "children": [
          {
            "text": "症状对照表",
            "children": []
          },
          {
            "text": "资源争抢",
            "children": []
          },
          {
            "text": "内存/存储",
            "children": []
          }
        ]
      },
      {
        "text": "进程与线程",
        "children": [
          {
            "text": "PCB（进程控制块）",
            "children": []
          },
          {
            "text": "TCB（线程控制块）",
            "children": []
          },
          {
            "text": "CR3",
            "children": []
          }
        ]
      },
      {
        "text": "调度算法与权衡",
        "children": [
          {
            "text": "到达时刻",
            "children": []
          },
          {
            "text": "服务时间（burst）",
            "children": []
          },
          {
            "text": "完成时刻",
            "children": []
          }
        ]
      },
      {
        "text": "同步、互斥与死锁",
        "children": [
          {
            "text": "持有并等待",
            "children": []
          },
          {
            "text": "不可抢占",
            "children": []
          },
          {
            "text": "P0",
            "children": []
          }
        ]
      },
      {
        "text": "虚拟内存与分页",
        "children": [
          {
            "text": "PTE",
            "children": []
          },
          {
            "text": "FIFO",
            "children": []
          },
          {
            "text": "LRU",
            "children": []
          }
        ]
      },
      {
        "text": "文件系统与持久化",
        "children": [
          {
            "text": "直接块",
            "children": []
          },
          {
            "text": "一级间接",
            "children": []
          },
          {
            "text": "二级间接",
            "children": []
          }
        ]
      },
      {
        "text": "编译原理：词法与语法",
        "children": [
          {
            "text": "非终结符集",
            "children": []
          },
          {
            "text": "产生式集",
            "children": []
          },
          {
            "text": "读的方向",
            "children": []
          }
        ]
      },
      {
        "text": "中间表示与优化",
        "children": [
          {
            "text": "常量折叠",
            "children": []
          },
          {
            "text": "代数化简",
            "children": []
          },
          {
            "text": "公共子表达式消除",
            "children": []
          }
        ]
      },
      {
        "text": "关系代数与 SQL 数学",
        "children": [
          {
            "text": "选择",
            "children": []
          },
          {
            "text": "投影",
            "children": []
          },
          {
            "text": "笛卡尔积",
            "children": []
          }
        ]
      }
    ]
  },
  "layout": "radial",
  "collapsible": true,
  "height": 600,
  "note": "点节点可折叠分支；Ctrl/⌘ + 滚轮缩放，拖动平移。"
}
```

1. [程序是怎么跑起来的](./10-program-lifecycle.md)——`gcc hello.c` 一行命令，背后其实排着七道工序。
2. [进程与线程](./20-process-thread.md)——浏览器开了 30 个标签，一个崩了为什么别的还活着？
3. [调度算法与权衡](./30-scheduler-lab.md)——SJF 平均等待最短，为什么没有操作系统真的用它？
4. [同步、互斥与死锁](./40-deadlock-lab.md)——四个条件同时成立才死锁，破掉任意一个就行。
5. [虚拟内存与分页](./50-paging-lab.md)——4 KB 一页，TLB 命中率 99%，这两个数字撑起了整个内存 hierarchy。
6. [文件系统与持久化](./60-filesystem-lab.md)——路径 `/home/alice/notes.txt` 是怎么变成磁盘上第 41 号块的？
7. [编译原理：词法与语法](./70-lexer-parser.md)——`3 + 4 * 5` 凭什么是 23 而不是 35？答案藏在文法分层里。
8. [中间表示与优化](./80-ir-optimize.md)——编译器不是翻译机，它是个会算账的会计。
9. [关系代数与 SQL 数学](./90-relational-algebra.md)——SQL 不是"查表语言"，它是集合论穿了件外套。
10. [索引与 B 树](./100-btree-lab.md)——为什么索引不用二叉搜索树？因为一个节点等于一次磁盘 I/O。
11. [事务与 ACID](./110-transaction-acid.md)——两个事务同时改同一行，答案由"冲突图有没有环"说了算。
12. [网络分层与协议栈](./120-network-layers.md)——100 字节的数据发出去，线上跑的是 158 字节。
13. [可靠传输与拥塞控制](./130-tcp-congestion.md)——"加性增、乘性减"这条锯齿，是整个互联网的呼吸节拍。
14. [路由与转发](./140-routing-lab.md)——Dijkstra 在每台路由器里各跑一遍，跑的还不是同一张图。
15. [分布式一致性](./150-consensus-lab.md)——五台机器，坏两台，凭什么还能对"真相"达成一致？
16. [计算机系统方法地图](./160-method-map.md)——卡了、慢了、错了、数据不一致了，分别该翻哪一页？

## 方法主线

**抽象 → 共享 → 调度 → 一致性。**

前两课先把"一个程序"拆成静态映像与动态进程；三四五课处理最紧俏的资源——CPU 与内存，核心工具是**排队、图论与概率**；六到八课进入"把一种语言变成另一种语言"的编译器世界，工具是**形式文法与图算法**；九到十一课是数据的持久化与并发，工具是**集合代数与偏序**；最后五课把单机放大到网络，工具是**图论、反馈控制与多数派投票**。

你会发现整章只反复使用一个动作：**把"同时发生"的一团乱麻，排成一个可以判定的顺序。** 调度排任务，页表排地址，事务排读写，共识排日志——系统工程的艺术，几乎全在这个"排"字上。

## 生产状态

本章十六门课程全线成型，每课都配了可交互的离散事件模拟器：调度甘特图、页表逐访问追踪、B 树分裂合并、TCP 拥塞窗口、Raft 选主——全部当场算，不是预渲染动画。

## 实战挑战 · 一次内存访问到底多久

> 场景说明：以下数字取自典型 x86-64 服务器（DDR4、4 级页表、4 KB 页），用于建立数量级直觉。

L1 缓存命中约 1 ns，内存访问约 100 ns，磁盘约 10 ms。若 TLB 命中率 99%、TLB 未命中时要额外走 4 级页表（4 次内存访问），求有效访问时间（ns）。下面的代码少算了一次访存，跑出来是 `104.0`——差的那 1 ns 恰好就是 TLB 未命中路径上漏掉的那次数据访问。修到输出 `105`：

```exercise
# @title: 实战挑战：TLB 命中率 99% 时的有效访问时间
# @check: 105
# @hint: 分两条路：命中路径是「查 TLB + 访内存」≈ 1 + 100；未命中路径是「查 TLB + 走 4 级页表（4×100）+ 访内存」= 1 + 400 + 100。按 0.99 / 0.01 加权求和
t_mem = 100.0      # 一次内存访问（ns）
t_tlb = 1.0        # 一次 TLB 查找（ns）
h = 0.99           # TLB 命中率
levels = 4         # 4 级页表

hit = t_tlb + t_mem
miss = t_tlb + levels * t_mem   # ← 错了：漏掉最后访问数据的那一次内存访问
eat = h * hit + (1 - h) * miss
print(eat)
```

<details>
<summary>点开查看逐步解答</summary>

1. 命中路径：查 TLB 1 ns，直接拿到物理地址，访内存 100 ns，共 101 ns；
2. 未命中路径：查 TLB 1 ns，再依次读 4 级页表（每级一次内存访问 = 400 ns），最后访数据 100 ns，共 501 ns；
3. 加权：$0.99 \times 101 + 0.01 \times 501 = 99.99 + 5.01 = 105.0$ ns；
4. 结论：TLB 把"最坏 501 ns"压成了平均 105 ns——**多出来的 5 ns 就是虚拟内存的定价**。若命中率掉到 90%，$0.9\times101+0.1\times501 = 141$ ns，慢了三分之一。

这个 105 ns 是第 50 课的核心数字。它解释了为什么 4 KB 页、多级页表、TLB 这三件东西必须打包出现。

</details>

相关课程：[虚拟内存与分页](./50-paging-lab.md) · [进程与线程](./20-process-thread.md) · [调度算法与权衡](./30-scheduler-lab.md)
