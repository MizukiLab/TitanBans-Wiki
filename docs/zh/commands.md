# 命令速查

输入 `/titanbans` 或 `/tb` 查看帮助。两种写法支持相同的子命令，例如 `/tb history River`。用 `/punish River` 打开处罚菜单。

游戏内输入带 `/` 的命令，控制台省略 `/`。`< >` 表示必填，`[ ]` 表示选填。输入时省略括号。权限列列出 [roles.yml 中的动作](./roles)，给玩家分配对应的角色节点即可。

## 按规则处罚

| 用法 | 结果 |
|---|---|
| `/punish <player>` | 打开玩家概览和分类 |
| `/punish <player> <rule>` | 预览下一档并确认 |
| `/punish <player> <rule> <reason...>` | 使用自定义原因直接执行，受保护目标需要确认 |

需要 `punishments.issue-rule` 及对应规则的使用权。只想查看结果时，使用 `/titanbans ladder status River chat-spam`。

## 直接处罚与解除

| 用法 | 动作权限 |
|---|---|
| `/titanbans ban <player> [duration] [scope] <reason...>` | `punishments.ban` |
| `/titanbans mute <player> [duration] [scope] <reason...>` | `punishments.mute` |
| `/titanbans warn <player> <reason...>` | `punishments.warn` |
| `/titanbans kick <player> <reason...>` | `punishments.kick` |
| `/titanbans unban <player> [reason...]` | `punishments.revoke` |
| `/titanbans unmute <player> [reason...]` | `punishments.revoke` |

::: warning
省略封禁或禁言时长会请求永久处罚。临时处罚请明确写 `30m`、`6h`、`7d` 等时长。省略作用域时默认为 `network`。
:::

```text
/titanbans mute River 30m network Repeated messages
/titanbans warn River --note "Reviewed ticket 42" Please keep chat respectful
/titanbans ban River 7d server:survival-1 Griefing
```

最后一条仅适用于群组服。在原因之前放选项。可在封禁、禁言或警告中添加 `--meta {"ticket":"SUP-42"}`。踢出不接受附件。

### 隐藏处罚

`--shadow` 还要求 `punishments.shadow` 和 `lookup.shadow`。隐藏禁言时只有本人能看到所发的聊天内容。隐藏封禁或踢出显示通用连接提示。玩家看不到隐藏案件，规则仍计入累进。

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

## 管理命令

控制台使用 `titanbans setup` 验证配置。`titanbans health` 和 `titanbans reload` 需要 `admin.manage`。重置规则计数请看[纠错流程](./cases)。`titanbans export` 和 `titanbans import` 仅限控制台，操作前阅读[迁移步骤](./migration)。

若 `/ban` 等快捷命令被其他插件接管，请使用 `/titanbans ban`。在 `commands.shortcuts` 调整快捷命令后重启。
