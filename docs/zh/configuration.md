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
