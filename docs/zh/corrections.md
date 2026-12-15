# 撤销、作废与重置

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

确认作废前，先看[后续处罚会怎样重算](./recalculation)。

## 修改时长和原因

使用 `cases.amend`。时长从最初处罚时间算起。例如 14:00 发出的处罚，在 14:20 把总时长改成 30 分钟，将于 14:30 结束。

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason 公共频道刷屏
```
