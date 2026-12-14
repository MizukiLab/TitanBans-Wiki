# 案件与纠错

**案件**是玩家受到处罚时生成的记录，每个案件都有一个七位编号。默认情况下，协管可以查询普通案件，版主可以提前解除处罚，管理员可以作废误罚。[查看角色权限](./roles#actions)。

## 查询玩家或案件

| 已知信息 | 命令 | 查询结果 |
| --- | --- | --- |
| 玩家名 | `/tb history River` | 该玩家的处罚记录 |
| 案件编号 | `/tb case 7AB2CDE` | 该案件的详情 |

将 `River` 或 `7AB2CDE` 换成实际玩家名或处罚通知中的案件编号。

在游戏里执行 `/titanbans lookup`，输入玩家名、UUID 或案件编号，例如 `#7AB2CDE`。

![查询原生弹窗的输入框和搜索按钮](/images/zh/lookup.webp)

点击「搜索」打开结果。

![玩家 River 的查询结果，包含处罚记录、累计违规和处罚入口](/images/zh/player.webp)

如果只知道玩家名，打开「处罚记录」即可查看案件编号。

## 聊天栏里的案件按钮能做什么？

从处罚记录打开案件，查看剩余时间。根据角色权限，你还可以点击案件下方的按钮，添加内部备注、调整时长、修改原因或作废误罚。

## 应该撤销还是作废？

| 情况 | 操作 | 对累进记录的影响 |
|---|---|---|
| 处罚合理，提前结束 | `revoke` | 保留违规次数 |
| 误罚或重复处罚 | `void` | 移除本次计数，重新计算后续相关案件 |
| 允许玩家重新开始 | `ladder reset` | 保留历史，重置指定规则之后的计数起点 |

以下三种处理方式请按需选择。作废和重置需要检查预览再确认。

- `/titanbans case 7AB2CDE revoke 提前解除`
- `/titanbans case 7AB2CDE void 误罚玩家`
- `/titanbans ladder reset River chat-spam`

撤销需要 `punishments.revoke`，作废需要 `cases.void`，重置需要 `admin.manage`。编辑案件还需 `lookup.case`。

## 修改时长和原因

使用 `cases.amend`。时长从最初处罚时间算起。例如 14:00 发出的处罚，在 14:20 把总时长改成 30 分钟，将于 14:30 结束。

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason 公共频道刷屏
```

## 添加内部备注

用 `/tb case 7AB2CDE note 已核对录像` 给其他管理员留一条备注。玩家看不到这条备注。需要 `cases.add-note` 权限。

::: details 可选 · 关联工单号
使用 `/tb case 7AB2CDE set meta:ticket "SUP-42"`，工单号两侧保留引号。用 `/tb case 7AB2CDE get meta:ticket` 查询。[消息模板](./placeholders)引用的字段只填写可以公开的信息。
:::

玩家对处罚有异议时，可以用同一个案件编号[处理申诉](./appeals)。
