# TitanBans 能做什么？

TitanBans 是一款适用于 Minecraft 单服和群组服的管理插件，可以处理警告、踢出、禁言、封禁、行为限制和玩家申诉。

- **角色决定谁能管。** 你可以指定每个角色能用哪些服规、能处罚哪些人、能管理哪些子服，以及最长能罚多久。
- **规则决定怎么罚。** 同一种违规可以每次都罚一样久，也可以根据近期的违规次数逐步加重。值班人员判断玩家违反了哪条服规，在游戏里选择对应规则。

## 协管如何处理刷屏

协管 Alex 看到 River 刷屏，在游戏里输入 `/punish River`，选择「行为规范 → 聊天刷屏」。按默认设置，插件会查看 River 在相同处罚范围内最近 30 天的刷屏记录。

| River 之前的刷屏记录 | 这次按规则应当怎么罚 | Alex 能怎么处理 |
| --- | --- | --- |
| 没有记录 | 禁言 30 分钟 | 核对后确认，或取消 |
| 已有 2 次 | 禁言 6 小时 | 核对后确认，或取消 |
| 已有 6 次 | 禁言 3 天 | 超过协管的 1 天上限，交给版主处理 |

超过角色上限时，插件不会把 3 天自动缩成 1 天。协管也不能用 `/tb mute` 自己指定时长。默认情况下，版主和管理员可以直接禁言。

## 能不能只开放固定封禁，不给直接封禁权限？

可以。比如给巡查员只开放「发布服务器广告」这一条规则，每次固定封禁 1 天。巡查员可以在 `/punish` 里选择这条规则，但不能用 `/tb ban` 自定封禁时长。查看[固定封禁的完整设置](./fixed-ban)，或了解[如何让重复违规罚得更重](./custom-rule)。

## 重复记录了一次违规怎么办？

如果同一次刷屏被登记了两次，下一次刷屏可能被当成第三次，原本 30 分钟的禁言会变成 6 小时。管理员[作废重复案件](./cases#corrections)后，插件会重新计算后续处罚。如果玩家通过游戏内的[申诉](./appeals)反映问题，审批人员也能在确认前查看会影响多少条记录。

## 功能索引 {#features}

| 我想做什么？ | 对应指南 |
|---|---|
| 处理玩家违规 | [处罚菜单](./first-case)、[账号封禁与解封](./commands#bans)、[IP 封禁](./ip-bans)、[禁言与解除](./commands#mutes)、[警告与踢出](./commands#warnings) |
| 跟进警告 | [确认时间和待确认警告](./warnings)、[隐藏处罚](./shadow) |
| 给管理成员授权 | [角色与目标保护](./roles)、[固定封禁](./fixed-ban)、[累进处罚和计数窗口](./custom-rule)、[查询与重置](./commands#ladder) |
| 设置游戏内限制 | [行为限制生成器](./action-restrictions#builder)、[动物保护与 PvP](./action-restrictions#damage)、[红石元件](./action-restrictions#redstone)、[物品与箱子](./action-restrictions#native)、[世界与文字](./action-restrictions#more) |
| 限制某项操作 | [暂停排位与多项限制](./action-restrictions#available)、[分频道禁言](./restrictions#channels)、[隐式禁言](./shadow)、[私聊](./restrictions)、[权限节点与交易行为](./restrictions#permissions)、[生效范围和分组](./scopes) |
| 查案与纠错 | [查询、历史与提醒](./commands#lookup)、[备注与字段](./commands#cases)、[修改、撤销与重算](./cases)、[申诉与回复](./appeals) |
| 定制玩家界面 | [语言、对话框与 XML](./ui)、[占位符](./placeholders)、[基岩版表单](./geyser) |
| 部署与维护 | [安装](./installation)、[配置生成器](./builder)、[存储](./databases)、[消息](./messaging)、[状态和重载](./commands#admin)、[迁移](./migration) |
| 对接其他插件 | [Java API](./api) · [预览规则和订阅事件](./events) |

所有指令的用法和所需权限见[命令速查](./commands)。

## 从哪里开始？

1. **服主**先[安装插件](./quick-start)，再[给管理团队分配角色](./roles)，[选择适合自己的处罚规则](./rules)。默认配置可以直接用。
2. **值班人员**在[处罚菜单](./first-case)核对玩家和处罚内容，确认后可以用七位案件编号[查询记录](./cases)。
3. **负责复核的管理员**可以[处理玩家申诉](./appeals)。合理的处罚可以提前解除，误罚则可以作废，避免影响以后的违规计数。
