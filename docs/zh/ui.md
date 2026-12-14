# 语言、菜单与弹窗

语言文件决定规则名称和处罚原因的显示文字，XML 模板控制通知和处罚界面。请在[单服或代理](./configuration)上修改这些文件。

## 如何显示中文？

在单服或代理的 `config/network.yml` 中调整默认语言与时区。保留其他键。

```yaml
default-locale: zh_CN
time-zone: Asia/Shanghai
```

`locales/network/zh_CN.yml` 和 `en_US.yml` 提供分类、规则和原因的翻译。键名要与 `punishments.yml` 对应。例如修改中文规则名时可编辑以下子项。

```yaml
rules:
  chat-spam:
    name: '聊天刷屏'
    reason: '重复发送消息或刷屏'
```

运行 `titanbans reload`，切换客户端语言后重新打开 `/punish River`，检查显示的规则名。翻译时保留命令关键字、占位符和规则 ID。

## 菜单、弹窗和通知

- `/punish` 用物品栏选择分类和规则。修改原因、提交申诉和确认警告等操作可使用原生弹窗。
- 原生弹窗需要[兼容的 Java 版客户端](./compatibility)，基岩版请看[间歇泉与表单](./geyser)。旧客户端或控制台可能看到聊天提示。群组服还要确保[通信可用](./messaging)。
- `config/ui/screens/` 中的 XML 定义封禁、踢出和限制界面。共享组件位于 `config/ui/components/common.xml`，通知位于 `config/ui/notifications.xml`。

修改前备份文件。隐藏处罚的连接提示应保持通用，避免显示内部备注。

[查看案件详情与处罚原因占位符](./placeholders)。
