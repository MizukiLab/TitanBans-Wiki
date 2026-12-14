# 间歇泉与基岩版玩家

基岩版玩家已经能进服了？保留现有 TitanBans 配置即可，无需另装扩展或打开开关。可以直接看[玩家名怎么填](#names)。

## 插件装在哪里？

[Geyser（间歇泉）](https://geysermc.org/wiki/geyser/setup/) 让基岩版玩家进入 Java 版服务器。如果希望玩家只用基岩版账号就能进服，无需拥有 Java 版，还要安装 [Floodgate](https://geysermc.org/wiki/floodgate/setup/)。

| 玩家从哪里进入 | Geyser 和可选的 Floodgate 装在哪里 | TitanBans 装在哪里 |
| --- | --- | --- |
| [Paper 单服](./standalone) | 游戏服 | 同一台游戏服 |
| [Velocity 群组服](./velocity) | Velocity 代理 | 代理和每台子服 |
| [BungeeCord 群组服](./bungee) | BungeeCord 代理 | 代理和每台子服 |

按平台下载对应插件。使用 Floodgate 时，按官方安装指南将 Geyser 的 `auth-type` 设为 `floodgate`，保存后重启。群组服先启动代理，再启动子服。

如果使用独立运行的 Geyser Standalone，想让玩家收到基岩版原生表单，请在玩家连接的单服或代理上安装并配置 Floodgate。Java 版和基岩版玩家共用同一套[数据库](./databases)和[管理权限](./roles)。

## 玩家名怎么填？ {#names}

以**服务器玩家列表**里的名字为准。Floodgate 通常会在名字前加一个点。保留实际显示的前缀和下划线，玩家在线时可以用 Tab 补全。

| 服内显示名 | 查询历史 | 打开处罚菜单 |
| --- | --- | --- |
| `River` | `/tb history River` | `/punish River` |
| `.River` | `/tb history .River` | `/punish .River` |
| `.River_Doe` | `/tb history .River_Doe` | `/punish .River_Doe` |
| `*River` | `/tb history "*River"` | `/punish "*River"` |

如果显示名里确实有空格，使用英文双引号，例如 `/tb history ".River Doe"`。按名字搜索时直接输入 `/tb lookup .River Doe`，不用加引号。

**River 和 .River 可能是两个人。** 如果出现多个匹配结果，选用对应玩家的 UUID。TitanBans 记录过的玩家下线后仍能查询。

## 常见问题

**绑定 Java 账号后，以前的记录去哪里了？** 案件保存在当时的玩家 UUID 下。绑定后如果 UUID 变了，请用原来的 UUID 查询旧记录。

**手机上怎么操作？** 输入 `/punish .River` 选择规则。警告等带按钮的界面可以显示为基岩版表单。收到警告后，点确认按钮才算已读。输入不方便时，管理员也可以使用[命令](./commands)，玩家可以用 `/appeal` [提交申诉](./appeals)。

**为什么按名字封 IP 会失败？** 当 TitanBans 识别到基岩版玩家使用本机或内网地址时，会拒绝按名字封禁该地址。即便是公网地址，也可能有多人共用同一个网关。只想限制一个人时，请用[账号封禁](./commands#bans)。[了解 IP 封禁](./ip-bans)
