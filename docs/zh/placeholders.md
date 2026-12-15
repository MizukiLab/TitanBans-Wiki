# 消息占位符

占位符用来在消息或界面里显示案件信息。插件显示消息时，会把占位符替换成当前案件对应的值。

## 案件字段

| 占位符 | 玩家看到的内容 |
|---|---|
| `case:player` | 玩家名 |
| `case:code` | 案件编号 |
| `case:reason` | 处罚理由，有翻译时使用玩家语言 |
| `case:duration` | 时长或永久 |
| `case:scope` | 处罚生效的范围 |
| `case:rule` | 关联的规则名称 |

## 显示案件编号

`config/ui/components/common.xml` 里的 `CaseMetadata` 组件默认已显示案件编号。下面是模板中显示编号的片段。

```xml
#<var name="case:code" />
```

如果案件编号是 `7AB2CDE`，玩家会看到 `#7AB2CDE`。其中 `#` 是固定文字，后面的编号随案件变化。

## 能显示自定义字段吗？

`meta:headline` 等字段可以读取[案件中保存的自定义值](./cases)。只引用适合公开的内容。`meta:notes` 属于内部备注，XML 不允许引用。修改[消息模板](./ui)后执行 `tb reload`。

## 查询案件原始值 {#fields}

用 `/tb case 7AB2CDE get case:status` 查询，替换为实际编号。有效的限时处罚为 `active`，已到期为 `expired`，永久处罚为 `permanent`，撤销和作废为 `revoked`、`voided`。警告和踢出仅记录一次，状态为 `recorded`，`case:duration` 为 `once`。

`case:actor` 是执行者，`case:kind` 是处罚类型，`case:id` 是内部唯一编号，`case:locale` 是当前查看语言。命令读取 `case:appealable` 时会考虑隐藏案件、待审申诉及最终驳回。通知模板里的同名字段只反映案件和规则是否允许申诉，实际提交时还会核对申诉记录。
