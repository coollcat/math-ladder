# 部署说明（现状）

线上站点不在服务器上构建，只接收 CI 产物。

| 项 | 值 |
| --- | --- |
| 产物来源 | GitHub Actions 运行 `.github/workflows/build.yml`，artifact `math-ladder-build`（保留 3 天） |
| 站点根 | `/opt/math-ladder/build`（`root:root`，目录 755 / 文件 644） |
| 端口 | nginx `:8802`，站点配置 `/etc/nginx/sites-enabled/math-8802.conf` |
| 域名 | `https://math.deeplab.icu`，由 `subdomains-443.conf` 反代 `127.0.0.1:8802` |
| 证书 | `/etc/letsencrypt/live/etf.deeplab.icu`（SAN 含 etf / math / alist） |

## 发布

```bash
gh run download <run-id> -R coollcat/math-ladder -D /tmp/math-dist
sudo rsync -a --delete --chmod=D755,F644 /tmp/math-dist/math-ladder-build/ /opt/math-ladder/build/
sudo chown -R root:root /opt/math-ladder/build
```

不需要 reload nginx。验收：

```bash
curl -sI http://127.0.0.1:8802/ | head -3
curl -s -o /dev/null -w '%{http_code}\n' https://math.deeplab.icu/
```

## 同步服务（可选，当前未部署）

`server/sync-server.mjs` 零依赖，默认 `127.0.0.1:8787`，systemd 模板见同目录 `math-ladder-sync.service`。nginx 需要额外加 `/api/` 反代；当前线上没有这条配置。

## 历史文件

`nginx-math-ladder.conf` 是早期 `/var/www/math-ladder` 布局的样例，与现网路径不一致，仅作参考，不要直接套用。
