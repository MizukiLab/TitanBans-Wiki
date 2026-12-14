# 兼容性与实测版本

本页列出的实服测试和指南中的游戏截图均来自更名为 TitanBans 前的版本。

## 运行要求

| 组件 | 1.0.0 声明要求 |
|---|---|
| Paper / Folia | Minecraft 1.21.7+ · Java 21+ |
| Velocity | 4.2.0+ · Java 25 |
| BungeeCord | API 1.21-R0.4 · Java 21+ |
| LuckPerms | 5.5 API |
| Minecraft 原生 Dialog | 客户端协议 771（1.21.6）及以上 |

客户端门槛只决定交互方式。旧协议可用聊天交互，连接服务器仍需版本兼容。Paper 编译 API 是 1.21.11。使用协议转换插件时应实测实际客户端。

## 已验证的组合

| 平台 | 环境和验证范围 |
|---|---|
| Paper 1.21.7 #32 / 1.21.11 #133 | Java 21、LuckPerms 5.5.17、SQLite。单服启动、控制台命令、Dialog 对象构造 |
| Velocity 4.2.0 #30 | 双 Paper 子服切换、原生消息、Redis 5.0.14.1、权限恢复 |
| BungeeCord 26.1 #2118 | RabbitMQ 4.1.4、菜单、警告确认和申诉审批 |
| Folia 1.21.11 #14 | LuckPerms 5.5.96、单服封禁、禁言、重连和权限限制 |

后三组使用 Java 25、SQLite 和 1.21.11 协议模拟客户端。两个代理使用 LuckPerms 5.5.95，连接 Paper 1.21.11 #133。教程截图来自 Minecraft Java 1.21.11 客户端和 Paper 构建 133。未逐一验证所有中间版本、协议转换或大规模负载。

::: warning Folia
Folia 拒绝加载 LuckPerms 5.5.17。请使用声明支持 Folia 的版本，例如 5.5.96。
:::

## 存储测试

存储层验证过 SQLite 3.50.3、MySQL 8.3.0、PostgreSQL 16.6 和 MongoDB 7.0.8。玩家实服测试使用 SQLite。
