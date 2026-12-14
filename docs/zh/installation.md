# 插件到底装在哪里？

玩家直接连 Paper 或 Folia，按[单服教程](./standalone)安装。玩家通过代理进服，选下表对应的代理教程。下载前先看[兼容性](./compatibility)。

两种方式都能让基岩版玩家进服。[查看间歇泉和 Floodgate 的安装位置](./geyser)。

| 玩家通过哪里进服 | 代理的 `plugins/` | 每台游戏服的 `plugins/` |
|---|---|---|
| [Paper 或 Folia](./standalone) | 无代理 | Bukkit 插件和 Bukkit 版 LuckPerms |
| [Velocity](./velocity) | Velocity 插件和 Velocity 版 LuckPerms | Bukkit 插件和 Bukkit 版 LuckPerms |
| [BungeeCord](./bungee) | BungeeCord 插件和 BungeeCord 版 LuckPerms | Bukkit 插件和 Bukkit 版 LuckPerms |

解压后，游戏服插件在 `backend/`，两种代理插件在 `proxy/`。代理插件二选一。`examples/` 里是示例配置，无需整目录放进插件文件夹。

上面的三种安装方式只选一种。装好后就可以[分配角色](./roles)。

## 要准备数据库吗？

单服首次启动会创建 SQLite 文件，保留默认设置即可。群组服的代理和**每台子服**都要能访问同一个数据库。

- **同一台机器**，所有进程能通过相同绝对路径打开同一个本地文件时，可以用 SQLite。
- **多台机器**，选择 MySQL、PostgreSQL 或 MongoDB 副本集。启动子服前可以用[配置生成器](./builder)准备文件。

菜单默认通过玩家连接传输，无需额外安装 Redis 或 RabbitMQ。

## 已经有处罚记录了？

先读[备份与迁移](./migration)。修改数据库地址不会搬走旧记录。
