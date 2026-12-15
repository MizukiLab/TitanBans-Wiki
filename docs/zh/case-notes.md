# 内部备注与自定义字段

内部调查信息用备注保存。需要在消息模板中显示的内容，例如公开工单编号，可以写进自定义字段。把 `7AB2CDE` 换成实际[案件编号](./cases)。

## 添加内部备注

用 `/tb case 7AB2CDE note 已核对录像` 给其他管理员留一条备注。玩家看不到这条备注。需要 `cases.add-note` 权限。

::: details 可选 · 关联工单号
使用 `/tb case 7AB2CDE set meta:ticket "SUP-42"`，工单号两侧保留引号。用 `/tb case 7AB2CDE get meta:ticket` 查询。[消息模板](./placeholders)引用的字段只填写可以公开的信息。
:::

玩家对处罚有异议时，可以用同一个案件编号[处理申诉](./appeals)。

备注保留作者和时间，只能追加。如果原来的信息有误，请再加一条更正。编辑自定义字段需要 `cases.edit-metadata`。
