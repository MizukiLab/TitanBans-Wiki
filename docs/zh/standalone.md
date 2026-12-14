# Spigot、Paper 与 Folia 单服

把 [Bukkit 版 LuckPerms](https://luckperms.net/download) 和 `backend/` 中的 Bukkit 插件 JAR 放入游戏服的 `plugins/`。Folia 请选[支持 Folia 的 LuckPerms 构建](./compatibility)。启动服务器就能使用。

接下来可以[给自己授权并打开菜单](./quick-start)。如果想用外部数据库，请看[配置示例](./examples)。

## 哪些可以保持默认？

插件会自动生成 `plugins/TitanBansBukkit/server.yml`。新安装默认使用 SQLite，数据保存在插件目录下的 `data/titanbans.db`。无需安装代理插件、外部数据库或消息服务。命令里的 `network` 在单服代表整台服务器。

## 想按自己的服规调整？

- 通过 LuckPerms [给管理团队分配角色](./roles)。
- 在 `config/punishments.yml` [调整重复违规的处罚力度](./rules)。
- 如果主机提供数据库，也可以[选择其他存储](./databases)。切换前先[迁移记录](./migration)。

从群组服切回单服？已有文件缺少 `mode` 时会按群组模式运行，复用前请先看[模式切换](./migration)。
