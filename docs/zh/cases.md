# 案件与纠错

每次处罚都有一个七位案件编号。以下示例用 `7AB2CDE` 代替实际编号。先用 `/titanbans history River` 确认玩家、时间和案件，再打开详情。

```text
/titanbans lookup #7AB2CDE
/titanbans case 7AB2CDE
/titanbans case 7AB2CDE get case:status
```

## 查询玩家或案件

在游戏里执行 `/titanbans lookup`，输入玩家名、UUID 或案件编号，例如 `#7AB2CDE`。

![查询原生弹窗的输入框和搜索按钮](/images/zh/lookup.webp)

点击「搜索」打开结果。

![测试玩家 River 的查询结果，包含处罚记录、累计违规和处罚入口](/images/zh/player.webp)

如果只知道玩家名，打开「处罚记录」即可查看案件编号。

## 应该撤销还是作废？

| 情况 | 操作 | 对累进记录的影响 |
|---|---|---|
| 处罚合理，提前结束 | `revoke` | 保留违规次数 |
| 误罚或重复处罚 | `void` | 移除本次计数，重新计算后续相关案件 |
| 允许玩家重新开始 | `ladder reset` | 保留历史，重置指定规则之后的计数起点 |

以下三种处理方式请按需选择。作废和重置需要检查预览再确认。

```text
/titanbans case 7AB2CDE revoke Early release
/titanbans case 7AB2CDE void Wrong player
/titanbans ladder reset River chat-spam
```

撤销需要 `punishments.revoke`，作废需要 `cases.void`，重置需要 `admin.manage`。编辑案件还需 `lookup.case`。

## 修改时长和原因

使用 `cases.amend`。时长从最初处罚时间算起。例如 14:00 发出的处罚，在 14:20 把总时长改成 30 分钟，将于 14:30 结束。

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason Repeated messages in public chat
```

## 内部备注与工单号

备注仅供内部查阅，需 `cases.add-note`。自定义字段使用 JSON 值，修改需要 `cases.edit-metadata`。字符串要带双引号。

```text
/titanbans case 7AB2CDE note Reviewed replay
/titanbans case 7AB2CDE set meta:ticket "SUP-42"
/titanbans case 7AB2CDE get meta:ticket
/titanbans case 7AB2CDE remove meta:ticket
```

多人协作时可用 `/titanbans case 7AB2CDE at <playerRevision> note Reviewed`。记录已变更时先重新查看详情。管理员可用 `/titanbans case 7AB2CDE debug` 查看修订号。
