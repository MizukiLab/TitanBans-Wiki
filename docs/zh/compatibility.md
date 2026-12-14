# 运行要求与兼容性

[单服](./standalone)只需在 Spigot、Paper 或 Folia 上安装 TitanBans 和 LuckPerms。群组服需要在 [Velocity](./velocity) 或 [BungeeCord](./bungee) 代理和每台子服上分别安装这两个插件。

## 服务端要求

| 平台 | 服务端版本 | Java 版本 |
| --- | --- | --- |
| Spigot | Minecraft 1.21.11 及以上 | 21 及以上 |
| Paper 或 Folia | Minecraft 1.21.7 及以上 | 21 及以上 |
| Velocity | 4.2.0 及以上 | 25 |
| BungeeCord | 兼容 API 1.21-R0.4 | 21 及以上 |

Spigot、Paper 和 Folia 共用 `backend/` 中的 Bukkit 插件，启动时自动识别服务端，无需手动选择平台。

请使用支持 5.5 API 的 LuckPerms。Folia 需要支持该平台的 LuckPerms 版本，例如 5.5.96。如果服务端要求更高的 Java 版本，请以服务端要求为准。

## 玩家菜单

Minecraft Java 版 1.21.6 及以上客户端支持原生对话框。能进入服务器的旧版客户端可通过聊天提示完成部分操作。

## 基岩版玩家

TitanBans 已内置对 Geyser 和 Floodgate 的支持，Java 版和基岩版玩家共用同一套 TitanBans 插件。查看[间歇泉的安装位置和基岩版玩家名写法](./geyser)。

## 数据库与消息传输

单服默认使用 SQLite。群组服的代理和子服需要共用同一个[数据库](./databases)。跨机器部署可选 MySQL、PostgreSQL 或 MongoDB 副本集。如果所有服务都能访问同一个本地文件，也可以用 SQLite。

默认通过玩家连接[传递消息](./messaging)，无需额外安装 Redis 或 RabbitMQ。
