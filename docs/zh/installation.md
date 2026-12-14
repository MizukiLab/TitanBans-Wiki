# 安装指南

根据玩家的进服方式选择下表中的一份教程。只要玩家通过代理进服，即使只有一台子服，也请按对应的代理教程安装。

[查看服务端和 Java 版本要求](./compatibility) · [为基岩版玩家安装间歇泉](./geyser)

| 玩家通过哪里进服 | 代理的 `plugins/` | 每台游戏服的 `plugins/` |
|---|---|---|
| [Spigot、Paper 或 Folia](./standalone) | 无代理 | Bukkit 插件和 Bukkit 版 LuckPerms |
| [Velocity](./velocity) | Velocity 插件和 Velocity 版 LuckPerms | Bukkit 插件和 Bukkit 版 LuckPerms |
| [BungeeCord](./bungee) | BungeeCord 插件和 BungeeCord 版 LuckPerms | Bukkit 插件和 Bukkit 版 LuckPerms |

解压后，游戏服插件在 `backend/`，两种代理插件在 `proxy/`。单服只需要游戏服插件，群组服再选择对应的代理插件。`examples/` 里是示例配置，无需整目录放进插件文件夹。

安装完成后，给管理团队[分配角色](./roles)。

## 要准备数据库吗？

单服首次启动会创建 SQLite 文件，保留默认设置即可。群组服的代理和**每台子服**都要能访问同一个数据库。

- **同一台机器**，所有进程能通过相同绝对路径打开同一个本地文件时，可以用 SQLite。
- **多台机器**，选择 MySQL、PostgreSQL 或 MongoDB 副本集。启动子服前可以用[配置生成器](./builder)准备文件。

菜单默认通过玩家连接传输，无需额外安装 Redis 或 RabbitMQ。

## 已经有处罚记录了？

先读[备份与迁移](./migration)。修改数据库地址不会搬走旧记录。
