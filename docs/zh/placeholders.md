# 消息占位符

希望玩家申诉时带上案件编号？在 `config/ui/screens/` 下的对应 XML 界面里加入一行。

```xml
<line><text>如需申诉，请提供案件编号 #</text><var name="case:code" /></line>
```

编号本身有七位，`#` 是上面文字的一部分。以下字段适用于能读取案件的模板。

| 占位符 | 玩家看到的内容 |
|---|---|
| `case:player` | 玩家名 |
| `case:code` | 案件编号 |
| `case:reason` | 处罚理由，有翻译时使用玩家语言 |
| `case:duration` | 时长或永久 |
| `case:scope` | 处罚生效的范围 |
| `case:rule` | 关联的规则名称 |

## 能显示自定义字段吗？

`meta:headline` 等字段可以读取[案件中保存的自定义值](./cases)。只引用适合公开的内容。`meta:notes` 属于内部备注，XML 不允许引用。修改[消息模板](./ui)后执行 `tb reload`。
