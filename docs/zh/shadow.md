# 隐藏处罚

希望对当事人隐藏案件记录时，可以使用隐藏处罚。需要玩家确认已读或允许申诉时，请使用普通处罚。

## 玩家会看到什么？

| 操作 | 效果 |
|---|---|
| 隐藏禁言 | 在受限频道内，发送者看到自己的消息，其他玩家收不到。 |
| 隐藏封禁或踢出 | 玩家看到通用连接提示，不显示案件详情。踢出只断开一次，封禁会持续生效。 |
| 隐藏警告 | 管理组可以记录事件，玩家不会收到已读确认提示。参见[普通警告](./warnings)。 |
| 限制权限或自定义行为的服规 | 限制仍然有效。操作失败后玩家看到的提示由对接插件决定。隐藏案件无法保证玩家察觉不到权限变化。 |

## 如何执行？

在确认界面开启隐藏选项，或在理由之前添加 `--shadow`。以下每行是单独的示例。规则命令不写理由会打开预览，直接处罚命令可能立即生效。

```text
/punish River chat-spam --shadow
/tb mute River 5m --shadow Repeated spam
/tb warn River --shadow Staff observation
/tb kick River --shadow Disruption
/tb ban River 1d --shadow Repeated harassment
```

[角色](./roles#actions)除原操作权限外，还需要 `punishments.shadow` 和 `lookup.shadow`。IP 封禁使用独立命令，不支持该开关。

## 谁能查到案件？

有相应查看权限的管理人员可以用 `/tb history River` 和 `/tb case 7AB2CDE` 查询。当事人不能查看或申诉自己的隐藏案件。按服规发出的隐藏处罚仍计入该规则的累进次数。同一频道同时有普通和隐藏禁言时，普通禁言优先。

要提前结束生效中的处罚，请替换 `/tb case 7AB2CDE revoke 已处理` 中的编号。遇到重复处罚或误罚，请看[案件纠错](./cases)。自定义聊天或交易插件应正确处理[隐藏结果](./api)，避免泄露案件详情。
