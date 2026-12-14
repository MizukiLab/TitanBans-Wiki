# 玩家申诉与审批

## 玩家如何申诉？

登录后运行 `/appeal`，选择自己的案件，填写发生的时间、事情经过和需要复查的证据。如果已知编号，也可直接提交 1 到 512 个字符的说明。

```text
/appeal 7AB2CDE Please review the lobby chat at 14:05.
```

看不到案件时先检查是否为本人案件、规则是否允许申诉，以及是否已有待处理申诉或最终决定。隐藏处罚不显示。全网封禁期间若无法登录，请使用服主公布的站外申诉渠道。

## 管理员如何审批？

1. 使用有 `appeals.review` 权限的角色，输入 `/titanbans appeals` 找到待办。
2. 运行 `/titanbans appeals 7AB2CDE` 查看原处罚和玩家说明。核对证据，选择下表中的一个决定。
3. 填写会发送给玩家的理由。弹窗要求确认时，勾选确认框再提交。

| 决定 | 效果 |
|---|---|
| `void` | 批准并作废案件 |
| `duration 10m` | 批准并将总时长缩短至 10 分钟 |
| `deny` | 驳回，允许再次申诉 |
| `deny-final` | 驳回，关闭此案件的申诉 |

## 示例：将一小时禁言缩短为十分钟

```text
/titanbans appeals 7AB2CDE duration 10m First offense, reduced after review
/titanbans check River
```

检查队列和玩家当前状态。若他人已经处理，请刷新详情再操作。对误罚，先了解[作废对后续案件的影响](./cases)。
