# 配置文件与重载

想改[角色权限](./roles)或[处罚规则](./rules)，先按开服方式找到对应目录。注意目录名的大小写。

| 开服方式 | `config/` 和 `locales/` 在哪个目录 |
| --- | --- |
| Spigot、Paper 或 Folia 单服 | `plugins/TitanBansBukkit/` |
| Velocity 群组服 | 代理的 `plugins/titanbans/` |
| BungeeCord 群组服 | 代理的 `plugins/TitanBans/` |

群组服的角色和规则只需在代理改一次。每台子服仍要在自己的 `plugins/TitanBansBukkit/server.yml` 中配置数据库、通信和聊天设置。

可以[下载示例配置](./examples)，也可以[自己选择数据库和通信方式](./builder)。

## 修改哪个文件？

| 文件 | 用途 | 如何生效 |
|---|---|---|
| `server.yml` | 单服或子服的模式、数据库、聊天拦截 | 重启该服 |
| `node.yml` | 代理存储、消息、快捷命令 | 重启代理 |
| `config/network.yml` | 群组服分组、回退顺序和语言 | `titanbans reload` |
| `config/roles.yml` | 管理员角色、插件调用权限 | `titanbans reload` |
| `config/punishments.yml` | 规则、分类和阶梯 | `titanbans reload` |
| `config/ui/` · `locales/` | 通知、界面与翻译 | `titanbans reload` |

## 安全地更新配置

先备份，再修改一类设置。YAML 用空格缩进，每个顶层键只出现一次。运行 `titanbans reload` 可更新规则、角色和消息。更改 `node.yml` 或 `server.yml` 后需重启。

## 高级设置 {#advanced}

| 配置项 | 默认值 | 何时调整 |
| --- | --- | --- |
| `login.database-failure-policy` | `deny` | 单服改 `server.yml`，群组服只改代理的 `node.yml`，重启生效。查封禁失败时默认拒绝登录，旧配置未填写时也一样。选 `allow` 可能让被封禁的玩家在故障期间进入。Velocity 切服时会重新检查，默认检查失败会留在原服。BungeeCord 切服时使用缓存。 |
| `workers.storage` | `2` | 游戏服的 `server.yml` 或代理的 `node.yml` 中执行存储任务的线程数。通常保留默认值 |
| `timing.expiry-interval` | `30s` | 单服的 `server.yml` 或代理的 `node.yml` 中处理到期事件与通知的周期。缩短周期会增加查询频率，不会改变案件截止时间 |
| `defaults.online-ban-action` | `move-to-fallback` | 在 `config/punishments.yml` 中设置局部封禁后的处理方式。默认按 `fallback-servers` 顺序尝试转移，改成 `disconnect` 则断开连接 |

全网封禁始终断开连接。可以在[单个封禁档位](./rules#step-options)使用 `eviction=disconnect` 或 `eviction=move-to-fallback` 覆盖默认值。调整处罚规则用 `tb reload`，更改启动配置需要重启对应节点。
