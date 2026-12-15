# 移动与世界

跑酷活动中，可以同时选择「使用末影珍珠」和「开始滑翔」。如果其他子服仍允许飞行，把[处罚范围](./scopes)设为活动服。

| 在生成器中选择 | 限制效果 | 行为 ID |
| --- | --- | --- |
| 移动与世界 → 使用末影珍珠 | 限制投掷及珍珠传送 | `titanbans:ender-pearl` |
| 移动与世界 → 开始滑翔 | 不能开始鞘翅滑翔，不会强制正在滑翔的玩家落地 | `titanbans:elytra` |
| 移动与世界 → 进入下界 / 进入末地 | 限制进入对应维度 | `titanbans:enter-nether` / `titanbans:enter-end` |
| 移动与世界 → 进入指定世界 | 按实际世界名匹配，区分大小写 | `titanbans:world/event` |

「进入指定世界」里的 `event` 要换成世界名称。它限制跨世界传送和传送门，不会把已经在里面的玩家移走，也不会改变登录和重生位置。如果只想在活动服禁止 PvP，请在[生效范围](./scopes)选择该子服，保留玩家进入世界的权限。

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)
