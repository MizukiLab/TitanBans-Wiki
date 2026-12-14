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

## 按规则处罚

| 用法 | 结果 |
|---|---|
| `/punish <player>` | 打开玩家概览和分类 |
| `/punish <player> <rule>` | 预览下一档并确认 |
| `/punish <player> <rule> <reason...>` | 使用自定义原因直接执行，受保护目标需要确认 |

需要 `punishments.issue-rule` 及对应规则的使用权。只想查看结果时，使用 `/titanbans ladder status River chat-spam`。

## 封禁与解封 {#bans}

**临时封禁一定要写时长。** 省略时长会请求永久封禁。下表按需选一条即可。

| 想做什么 | 命令 |
|---|---|
| 封禁一周 | `/tb ban River 7d 破坏建筑` |
| 只禁止进入生存服 | `/tb ban River 7d server:survival-1 破坏建筑` |
| 请求永久封禁 | `/tb ban River permanent 多次作弊` |
| 解除账号封禁 | `/tb unban River 申诉通过` |

第二个例子要求代理注册了 `survival-1`。没有其他处罚时，River 仍可以进入大厅。生效位置不对时请[检查作用域](./scopes)。

## 禁言与解除 {#mutes}

用 `/tb mute River 30m 反复刷屏` 禁止玩家在公共频道发言半小时。省略时长会请求永久禁言。提前解除用 `/tb unmute River 已沟通`。同时有多条禁言时，先[核对案件编号](./cases)。

禁言后还能私聊？检查[频道设置](./restrictions)。希望插件自动选时长，可以使用[处罚菜单](./first-case)。

## 警告与踢出 {#warnings}

- `/tb warn River 请不要刷屏` 会留下警告记录，River 需要确认已读。
- `/tb kick River 请修改昵称` 会将 River 踢出一次。没有其他封禁时，玩家可以立即重连。

## 参数与时长 {#flags}

时长中间不要加空格。`30m` 表示半小时，`1d12h` 表示 36 小时，`1w` 表示七天。支持 `ms`、`s`、`m`、`h`、`d`、`w`。最大时长取决于[角色](./roles)。默认范围是 `network`。

::: details 可选 · 内部备注和附加参数
把选项放在理由之前。例如 `/tb warn River --note "已核对工单 42" 请文明发言` 会保存私密备注。封禁、禁言和警告还能附加 `--meta {"ticket":"SUP-42"}`。踢出不支持附件。使用 `--shadow` 前请先了解[隐藏处罚](./shadow)。
:::

## IP 封禁

`/tb banip River 1h 反复刷屏` 可能同时断开其他共用该地址的玩家。请先阅读[共享地址风险和解封步骤](./ip-bans)。

## 查询与审核

| 用法 | 用途 | 动作权限 |
|---|---|---|
| `/titanbans lookup [player/UUID/#code]` | 查人或案件 | `lookup.player` / `lookup.case` |
| `/titanbans history <player> [page]` | 历史记录 | `lookup.history` |
| `/titanbans check <player> [server]` | 当前生效的限制 | `lookup.player` |
| `/titanbans case <code>` | [查看和修改案件](./cases) | `lookup.case` |
| `/titanbans ladder show <rule>` | 规则各档 | `punishments.issue-rule` |
| `/titanbans ladder status <player> [rule]` | 下次处罚 | `lookup.player` |
| `/appeal [code text...]` | [申诉](./appeals) | 玩家本人 |
| `/titanbans appeals [code]` | 队列与审批 | `appeals.review` |
| `/alerts [on/off]` | 当前会话提醒 | `personal.alerts` |

## 管理命令 {#admin}

控制台使用 `titanbans setup` 验证配置。`titanbans health` 和 `titanbans reload` 需要 `admin.manage`。重置规则计数请看[纠错流程](./cases)。`titanbans export` 和 `titanbans import` 仅限控制台，操作前阅读[迁移步骤](./migration)。

若 `/ban` 等快捷命令被其他插件接管，请使用 `/titanbans ban`。在 `commands.shortcuts` 调整快捷命令后重启。
