# 快速开始

一台 Paper 或 Folia 就能用。TitanBans 自带 SQLite 和默认处罚规则，新装单服不用改配置。

使用代理？请直接看 [Velocity](./velocity) 或 [BungeeCord](./bungee) 教程。

## 安装插件

1. 关闭服务器，解压 TitanBans 发行包。
2. 把 `backend/` 里的 Bukkit 插件 JAR 和 [Bukkit 版 LuckPerms](https://luckperms.net/download) 放进 `plugins/`。Folia 请选[兼容的 LuckPerms 构建](./compatibility)。
3. 启动服务器，**现在就可以用了。**

## 给管理团队授权

要把 Alex 设为管理员，将下面的 `Alex` 换成实际游戏名，在游戏服控制台执行。

```text
lp user Alex permission set titanbans.role.moderator true
```

把 `River` 换成要管理的玩家名。管理员可以用 `/punish River` 打开[处罚菜单](./first-case)，也可以用 `/tb history River` [查看历史记录](./cases)。希望协管只能使用部分规则？了解[角色分配](./roles)。
