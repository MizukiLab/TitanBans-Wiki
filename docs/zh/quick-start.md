# 快速开始

玩家通过代理进服？即使只有一台子服，也请看 [Velocity](./velocity) 或 [BungeeCord](./bungee) 教程。玩家直接连接 Spigot、Paper 或 Folia 时，按下面三步安装。

## 1. 安装两个插件

1. 关闭服务器，解压 TitanBans 下载包。
2. 将 `backend/` 里的 Bukkit 版 JAR 和 [Bukkit 版 LuckPerms](https://luckperms.net/download) 放进服务器的 `plugins/` 文件夹。Folia 请选[兼容的 LuckPerms 版本](./compatibility)。
3. 启动服务器。TitanBans 会自动创建 SQLite 数据库和默认规则。下载包里的 `proxy/` 和 `examples/` 不用上传。

有基岩版玩家？查看[间歇泉安装位置和玩家名写法](./geyser)。

## 2. 按职责选一个角色

只需要按预设规则处理聊天刷屏、辱骂与骚扰，选**协管**。还需要自己指定封禁或禁言时长，选**版主**，默认上限 30 天。[查看三个角色的区别](./roles)。

在**服务器控制台**选一行执行，把 `Alex` 换成要授权的游戏名。给自己授权时就填自己的名字，命令开头不用加斜杠。

| 角色 | 控制台命令 |
| --- | --- |
| 协管 | `lp user Alex permission set titanbans.role.helper true` |
| 版主 | `lp user Alex permission set titanbans.role.moderator true` |

## 3. 在游戏里打开菜单

用刚刚授权的账号进服，在 **Minecraft 聊天框**输入带斜杠的命令。把 `River` 换成一名进过服的普通玩家。

```text
/punish River
```

选择「行为规范 → 聊天刷屏」查看将要执行的禁言。默认首次禁言 30 分钟，30 天内第三次禁言 6 小时。点「确认」执行处罚，点「取消」不会留下处罚记录。[查看图文操作步骤](./first-case)或[查询玩家记录](./cases)。

默认规则可以直接使用。以后想扩展服规，可查看[场景示例](./recipes)。
