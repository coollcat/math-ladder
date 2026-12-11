# 部署说明（2026-12-11 起）

线上站点由 GitHub Actions 构建并自动部署到服务器，nginx 按域名直服静态目录，**不再使用端口反代**。

| 项 | 值 |
| --- | --- |
| 产物来源 | GitHub Actions `.github/workflows/build.yml`（push `main` 或手动触发） |
| 部署方式 | 同一 workflow 的 `deploy` job：下载 artifact `math-ladder-build` → `rsync` |
| 服务器目录 | `/var/www/math.deeplab.icu`（`deploy:www-data`，目录 2775 / 文件 644） |
| 站点入口 | `https://math.deeplab.icu`（443），nginx `subdomains-443.conf` |
| 证书 | `/etc/letsencrypt/live/etf.deeplab.icu`（SAN 含 etf / math / alist） |
| 仓库 secrets | `DEPLOY_HOST` / `DEPLOY_USER` / `DEPLOY_SSH_KEY` |

## 服务器一次性配置

- 用户 `deploy`（无 sudo），`~/.ssh/authorized_keys` 中为带 `restrict` 的 ed25519 公钥。
- 目录 `/var/www/math.deeplab.icu` 归 `deploy:www-data`，`chmod 2775`。
- nginx：`/etc/nginx/sites-available/subdomains-443.conf` 中 `math.deeplab.icu` 的 server 块
  `root` 指向该目录，`try_files $uri $uri/ $uri/index.html =404`。
- 旧的 `/opt/math-ladder` 与 `:8802` 站点已于 2026-12-11 删除；该项目没有数据库或后端服务需要迁移。

## 发布

推 `main` 即自动构建 + 部署，无需手动操作。也可以：

```bash
gh workflow run build.yml -R coollcat/math-ladder
gh run watch -R coollcat/math-ladder
```

验收：

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://math.deeplab.icu/
```

## 回滚

`git revert` 后推 `main`，或在 Actions 中重跑上一次成功的 run。

## 同步服务（可选，当前未部署）

`server/sync-server.mjs` 零依赖，默认 `127.0.0.1:8787`，systemd 模板见同目录
`math-ladder-sync.service`。当前线上没有 `/api/` 反代；前端探测不到后端会静默降级。

## 历史文件

`nginx-math-ladder.conf` 是早期 `/var/www/math-ladder` 布局的样例，仅作参考，不要直接套用。
