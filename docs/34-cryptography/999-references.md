---
title: 密码学 · 参考资料
description: 第 34 章涉及的核心论文、原著与延伸阅读一览。
volume: 3
layer: L4
track:
  - discrete-computing
stage: university-core
difficulty: 4
---

# 密码学 · 参考资料

本章涉及的核心论文、原著与延伸阅读，按课程推进顺序整理。

```lab
{
  "type": "mindmap",
  "title": "密码学 · 知识点导图",
  "layout": "tree",
  "collapsible": true,
  "height": 640,
  "root": {
    "text": "密码学",
    "children": [
      {
        "text": "基础与古典",
        "children": [
          {
            "text": "柯克霍夫原则"
          },
          {
            "text": "威胁模型"
          },
          {
            "text": "古典密码"
          },
          {
            "text": "频率攻击"
          },
          {
            "text": "完美保密"
          },
          {
            "text": "一次一密"
          }
        ]
      },
      {
        "text": "对称密码",
        "children": [
          {
            "text": "哈希函数"
          },
          {
            "text": "消息认证"
          },
          {
            "text": "对称加密"
          },
          {
            "text": "AES"
          },
          {
            "text": "分组密码模式"
          }
        ]
      },
      {
        "text": "公钥密码",
        "children": [
          {
            "text": "DH 密钥交换"
          },
          {
            "text": "RSA"
          },
          {
            "text": "模指数"
          },
          {
            "text": "椭圆曲线"
          },
          {
            "text": "数字签名"
          }
        ]
      },
      {
        "text": "前沿方向",
        "children": [
          {
            "text": "零知识证明"
          },
          {
            "text": "Schnorr 协议"
          },
          {
            "text": "挑战-应答"
          },
          {
            "text": "后量子密码"
          },
          {
            "text": "Shor 算法"
          },
          {
            "text": "格密码"
          },
          {
            "text": "安全多方计算"
          },
          {
            "text": "秘密分享"
          },
          {
            "text": "同态加密"
          },
          {
            "text": "密文运算"
          }
        ]
      }
    ]
  }
}
```

文献页面对所有人开放；带归档副本的条目，未登录点「原站下载」前往出处，登录后点「本地下载」直接取本站副本。

```paper
# @title: Kerckhoffs's principle（柯克霍夫原则）
# @authors: Auguste Kerckhoffs（柯克霍夫）
# @year: 1883
# @venue: La cryptographie militaire
# @tag: 原著
# @desc: 「假设算法公开，保密全靠密钥」：现代密码学的第一设计原则。
# @page: https://en.wikipedia.org/wiki/Kerckhoffs%27s_principle
```

```paper
# @title: Diffie–Hellman key exchange（DH 密钥交换）
# @authors: Whitfield Diffie, Martin Hellman
# @year: 1976
# @venue: New Directions in Cryptography
# @tag: 论文
# @desc: 素数幂的模运算让陌生人在公开频道协商出共同秘密。
# @page: https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange
# @pdf64: aHR0cHM6Ly9lZS5zdGFuZm9yZC5lZHUvfmhlbGxtYW4vcHVibGljYXRpb25zLzI0LnBkZg==
```

```paper
# @title: RSA (cryptosystem)
# @authors: Rivest, Shamir, Adleman
# @year: 1977
# @venue: 公钥加密经典方案
# @tag: 论文
# @desc: 「大数分解很难」这个假设撑起了互联网的保密通信。
# @page: https://en.wikipedia.org/wiki/RSA_(cryptosystem)
# @pdf64: aHR0cHM6Ly9wZW9wbGUuY3NhaWwubWl0LmVkdS9yaXZlc3QvUnNhcGFwZXIucGRm
```

```paper
# @title: Communication Theory of Secrecy Systems
# @authors: Claude E. Shannon
# @year: 1949
# @venue: BSTJ 1949 年论文
# @tag: 论文
# @desc: 完美保密与一次一密的理论源头，也支撑威胁模型和对称加密。
# @page: https://archive.org/details/bstj28-4-656
```
