# 账号与登录

当前线上（`https://math.deeplab.icu`）**没有部署同步服务**，因此登录不可用，站点按游客模式提供全部课程内容。下面的流程只在手动部署 `server/sync-server.mjs` 后生效。

## 账号库在哪

- 服务端唯一账号库：`server/data/accounts.json`（不入库，`.gitignore` 覆盖）。
- 每个账号的学习数据：`server/data/store/<user>.json`，权限 `0600`。
- 登录令牌：`server/data/tokens.json`。
- 旧的静态账号库 `src/data/accounts.json` 与 `scripts/add-user.mjs` 已删除；前端从不打包任何账号数据。

## 开通 / 管理账号

```bash
node server/sync-server.mjs --add-user <用户名> <显示名> <密码> --data ./server/data
node server/sync-server.mjs --list-users --data ./server/data
node server/sync-server.mjs --remove-user <用户名> --data ./server/data
```

密码不要放在命令行历史里：交互式场景优先用 stdin（服务支持从标准输入读取），或在受控终端里执行后清理历史。

哈希口径：`sha256(salt + ':' + 密码)`，由 `server/sync-server.mjs` 单一实现；前端只发 `POST /api/login`，不保留校验代码。

## 部署同步服务（可选）

1. 复制 `server/` 到服务器（不要复制 `server/data/`，那是运行时数据）。
2. 用 `deploy/math-ladder-sync.service` 作为 systemd 模板，默认监听 `127.0.0.1:8787`。
3. nginx 增加 `location /api/ { proxy_pass http://127.0.0.1:8787; }`，并保留 `X-Real-IP` 与 `X-Forwarded-For`。
4. 限流按真实客户端 IP 计；反代场景应只信任最后一跳，不要直接取 `X-Forwarded-For` 的第一段。

## 降级纪律

- 后端未部署、挂掉或断网：登录页提示本地模式，浏览与本地进度不受影响。
- 前端任何模块不得假设 `/api` 存在；同步失败只记录本地，不弹阻断式错误。
