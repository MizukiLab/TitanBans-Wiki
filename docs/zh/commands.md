# 命令速查

**按服规处理**时，输入 `/punish River`，在[菜单](./first-case)里选规则，核对后确认或取消。想直接预览聊天刷屏的处罚，输入 `/punish River chat-spam`，不要在末尾加理由。

**自己指定处罚**时，使用下表的命令。默认[版主](./roles)可以执行这些操作。封禁、禁言和警告命令可能立即生效。把 `River` 换成玩家名，在控制台输入时去掉开头的斜杠。

| 我想… | 用这条命令 |
|---|---|
| [封禁一周](#bans) | `/tb ban River 7d 破坏建筑` |
| 解除封禁 | `/tb unban River 申诉通过` |
| [禁言半小时](#mutes) | `/tb mute River 30m 刷屏` |
| 解除禁言 | `/tb unmute River 已沟通` |
| [警告玩家](#warnings) | `/tb warn River 请不要刷屏` |
| 查看历史 | `/tb history River` |

`/tb` 是 `/titanbans` 的简写。下文 `< >` 里的内容必填，`[ ]` 里的可省略，输入时不用带括号。谁可以执行哪些命令，见[角色与权限](./roles)。

## 帮助和快捷命令 {#help}

输入 `/tb`、`/titanbans` 或 `/tb help` 查看自己可用的命令。下文的 `/tb` 均可写成 `/titanbans`。

默认快捷命令包括 `/ban`, `/banip`, `/unban`, `/unbanip`, `/mute`, `/unmute`, `/warn`, `/kick`, `/lookup`, `/history`, `/case`。遇到重名时用完整命令，如 `/tb ban`。在单服的 `server.yml` 或代理的 `node.yml` 中修改 `commands.shortcuts` 后重启。

`/punish`、`/appeal` 和 `/alerts` 是独立命令，前面不用加 `/tb`。下文的权限名对应 [roles.yml 中的动作](./roles#actions)。

## 按规则处罚 {#rules}

执行服规需要 `punishments.issue-rule` 和对应规则的使用权。只有 `lookup.player` 时可以查看玩家。暂停权限请使用[限制规则](./restrictions#permissions)，没有单独的 `/tb restrict` 命令。

| 用法 | 结果 |
|---|---|
| `/punish <player>` | 打开玩家概览和分类 |
| `/punish <player> <rule>` | 预览下一档并确认 |
| `/punish <player> <rule> <reason...>` | 使用自定义原因直接执行，受保护目标需要确认 |

只想查看结果时，使用 `/titanbans ladder status River chat-spam`。

## 封禁与解封 {#bans}

- `/tb ban <player> [duration] [scope] [--shadow] <reason>` · `punishments.ban`
- `/tb unban <player> [reason]` · `punishments.revoke`

**临时封禁一定要写时长。** 省略时长会请求永久封禁。下表按需选一条即可。

| 想做什么 | 命令 |
|---|---|
| 封禁一周 | `/tb ban River 7d 破坏建筑` |
| 只禁止进入生存服 | `/tb ban River 7d server:survival-1 破坏建筑` |
| 请求永久封禁 | `/tb ban River permanent 多次作弊` |
| 解除账号封禁 | `/tb unban River 申诉通过` |

第二个例子要求代理注册了 `survival-1`。没有其他处罚时，River 仍可以进入大厅。生效位置不对时请[检查作用域](./scopes)。

## 禁言与解除 {#mutes}

- `/tb mute <player> [duration] [scope] [--shadow] <reason>` · `punishments.mute`
- `/tb unmute <player> [reason]` · `punishments.revoke`

用 `/tb mute River 30m 反复刷屏` 禁止玩家在公共频道发言半小时。省略时长会请求永久禁言。提前解除用 `/tb unmute River 已沟通`。同时有多条禁言时，先[核对案件编号](./cases)。

禁言后还能私聊？检查[频道设置](./restrictions)。希望插件自动选时长，可以使用[处罚菜单](./first-case)。

## 警告与踢出 {#warnings}

- `/tb warn <player> [--shadow] <reason>` · `punishments.warn`
- `/tb kick <player> [--shadow] <reason>` · `punishments.kick`

[警告已读确认](./warnings)介绍确认时间在哪里看。要记录警告且不提示玩家，请看[隐藏处罚](./shadow)。

- `/tb warn River 请不要刷屏` 会留下警告记录，River 需要确认已读。
- `/tb kick River 请修改昵称` 会将 River 踢出一次。没有其他封禁时，玩家可以立即重连。

## 参数与时长 {#flags}

时长中间不要加空格。`30m` 表示半小时，`1d12h` 表示 36 小时，`1w` 表示七天。支持 `ms`、`s`、`m`、`h`、`d`、`w`。最大时长取决于[角色](./roles)。默认范围是 `network`。

::: details 可选 · 内部备注和附加参数
把选项放在理由之前。例如 `/tb warn River --note "已核对工单 42" 请文明发言` 会保存私密备注。封禁、禁言和警告还能附加 `--meta {"ticket":"SUP-42"}`。踢出不支持附件。使用 `--shadow` 前请先了解[隐藏处罚](./shadow)。
:::

[范围](./scopes)可写 `network`、`group:survival` 或 `server:survival-1`。永久封禁或禁言可写 `permanent`。理由以时长或选项开头时，可在理由前用 `--` 分隔。

按规则处罚、直接封禁、禁言和警告可用 `--note` 附加带双引号的备注，用 `--meta` 附加 JSON 对象。`unban` 和 `unmute` 也支持这两种附件。私密内容请写入备注，自定义字段可以被消息模板引用。

```text
/tb mute River 30m --note "Reviewed chat log" --meta {"ticket":"SUP-42"} Spam
```

## IP 封禁与解封 {#ip}

[IP 封禁](./ip-bans)在全网生效，可能影响共享地址的其他账号。可指定在线玩家名、完整 IPv4 或 IPv6 地址。请保存回执中的 IP 封禁 ID，它和七位案件编号不同。

- `/tb banip <target> <duration> <reason>` · `punishments.ban` · 时长必填，可以写 `permanent`。
- `/tb unbanip <address-or-id>` · `punishments.revoke`

```text
/tb banip River 1h Repeated spam
```

## 查询与提醒 {#lookup}

| 命令 | 用途 | 所需权限 |
|---|---|---|
| `/tb lookup` | 打开搜索界面。 | `lookup.player` / `lookup.case` |
| `/tb lookup <query>` | 按玩家名、UUID 或 `#7AB2CDE` 查询。 | `lookup.player` / `lookup.case` |
| `/tb history <player> [page]` | 查询可见历史，从第 1 页开始，每页 20 条。 | `lookup.history` |
| `/tb check <player> [server]` | 查看当前或指定子服上生效的限制。 | `lookup.player` |
| `/alerts` | 切换本次在线期间自己的管理提醒。 | `personal.alerts` |
| `/alerts on` · `/alerts off` | 在游戏中开启或关闭提醒。 | `personal.alerts` |

## 查看、修改和备注案件 {#cases}

先用 `/tb history River` 找到编号，再替换下表的 `<code>`。这些操作都需要 `lookup.case`，修改时还需要表中对应的动作。参见[何时撤销、何时作废](./cases)。

| 命令 | 用途 | 所需权限 |
|---|---|---|
| `/tb case <code>` | 查看详情，普通警告还会显示已读状态。 | `lookup.case` |
| `/tb case <code> debug` | 管理员查看诊断详情。 | `admin.manage` |
| `/tb case <code> get <field>` | 读取 `case:status`、`meta:ticket` 或 `meta:notes` 等字段。 | `lookup.case` |
| `/tb case <code> note <text>` | 追加带作者和时间的内部备注。 | `cases.add-note` |
| `/tb case <code> set meta:<key> <json>` | 新增或修改自定义字段，字符串要带双引号。 | `cases.edit-metadata` |
| `/tb case <code> remove meta:<key>` | 删除一个自定义字段。 | `cases.edit-metadata` |
| `/tb case <code> set case:reason <text>` | 修改理由。 | `cases.amend` |
| `/tb case <code> set case:duration <duration>` | 调整总时长，从最初处罚时间计算。 | `cases.amend` |
| `/tb case <code> revoke [reason]` | 提前解除，保留违规次数。 | `punishments.revoke` |
| `/tb case <code> void <reason>` | 预览并确认作废误罚及重算后续处罚。 | `cases.void` |

```text
/tb case 7AB2CDE note Reviewed the trade log
/tb case 7AB2CDE get meta:notes
/tb case 7AB2CDE set meta:ticket "SUP-42"
/tb case 7AB2CDE get meta:ticket
```

用 `note` 追加备注。`meta:notes` 不能覆盖或删除。内置字段包括 `case:id`、`case:code`、`case:player`、`case:actor`、`case:kind`、`case:scope`、`case:reason`、`case:duration`、`case:rule`、`case:status`、`case:locale` 和 `case:appealable`。

## 规则与累进次数 {#ladder}

| 命令 | 用途 | 所需权限 |
|---|---|---|
| `/tb ladder show <rule>` | 查看一条规则的所有档位。 | `punishments.issue-rule` |
| `/tb ladder status <player> [rule]` | 查看某条或全部可见规则的次数与下一档。 | `lookup.player` |
| `/tb ladder reset <player> <rule>` | 预览并确认重置计数，历史案件仍保留。 | `admin.manage` |

例如，执行[刷屏规则](./rules#defaults)前可先用 `/tb ladder status River chat-spam` 查看下一档。

## 玩家申诉与审批 {#appeals}

玩家登录后可用 `/appeal` 打开申诉界面，也可用 `/appeal <code> <text>` 提交本人符合条件的案件。只写编号会列出可申诉案件。参见[申诉条件](./appeals)。以下管理命令需要 `appeals.review`。

- `/tb appeals` · 查看待处理队列。
- `/tb appeals <code>` · 查看案件与申诉内容。
- `/tb appeals <code> void <reason>` · 通过并作废案件。
- `/tb appeals <code> duration <duration> <reason>` · 通过并缩短总时长。
- `/tb appeals <code> deny <reason>` · 驳回，允许再次申诉。
- `/tb appeals <code> deny-final <reason>` · 驳回并关闭本案的申诉。

## 管理命令 {#admin}

| 命令 | 用途 | 所需权限 |
|---|---|---|
| `/tb health` | 查看服务运行状态。 | `admin.manage` |
| `/tb reload` | 重载[服规、角色、语言和界面](./configuration)。 | `admin.manage` |
| `titanbans setup` | 检查配置并初始化存储。 | 控制台 |
| `titanbans export <file>` | 导出 TitanBans 案件存档。 | 控制台 |
| `titanbans import <file>` | 将 TitanBans 存档导入空的目标库。 | 控制台 |

案件导出不包含 IP 封禁。请先备份数据库，再按[迁移指南](./migration)操作。

::: details 为什么点击按钮会出现额外参数？
聊天按钮可能生成 `/punish menu <menuId> <item>` 或 `/punish menu <menuId> reason [text]`。案件或审批按钮可能在编号后附加 `at <revision>`，用于确认案件没有被他人修改。按钮失效或记录已变更时，重新打开菜单或案件即可。
:::
