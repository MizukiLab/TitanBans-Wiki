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
