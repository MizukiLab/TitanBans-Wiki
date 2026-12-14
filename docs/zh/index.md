---
pageClass: wiki-guide
---

# TitanBans Wiki

TitanBans 是一款 Minecraft 服务器管理插件，用于处理警告、禁言、封禁和玩家申诉。想了解处罚规则和案件记录的关系，可以先看[插件介绍](./overview)。

## 安装插件

根据玩家进入服务器的方式选择教程。

- **Paper 或 Folia 单服** — 按[快速开始](./quick-start)安装。默认使用本地 SQLite，无需另外安装数据库。
- **Velocity 或 BungeeCord 群组服** — 按 [Velocity](./velocity) 或 [BungeeCord](./bungee) 教程，在代理和每台子服上安装对应的插件。

支持哪些 Minecraft 和 Java 版本，请查看[运行要求与兼容性](./compatibility)。

## 常用命令

先给管理人员[分配角色](./roles#grant)。使用下面的命令时，把 `River` 换成玩家名。

| 命令 | 用途 |
| --- | --- |
| `/punish River` | 打开[处罚菜单](./first-case) |
| `/tb history River` | 查看玩家的[历史记录](./cases) |
| `/tb check River` | 查看当前生效的限制 |
| `/tb appeals` | 查看[待处理的申诉](./appeals) |

有关[封禁与解封](./commands#bans)、[禁言与解除](./commands#mutes)和[时长写法](./commands#flags)，请查看[命令速查](./commands)。

## 获取帮助

一般使用问题可以先看[常见问题](./questions)。如果命令报错或插件无法启动，请查看[故障排查](./faq)，或[联系支持](./support)。
