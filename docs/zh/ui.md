<script setup>
import ModerationBuilder from '../.vitepress/theme/ModerationBuilder.vue'
</script>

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

## 自定义通知 {#notifications}

打开单服或代理的 `config/ui/notifications.xml`。例如玩家触发行为限制时，希望提示原因和案件编号，选择「操作被拦截」，在 `default-restrict` 下替换原有的整个 `<on-deny>…</on-deny>`。其他示例在 `base-moderation` 中替换。保留外层标签、其他事件和导入项，保存后执行 `tb reload`。

<ModerationBuilder mode="notification" />

| 事件 | 默认模板中的用途 |
| --- | --- |
| `on-issue` | 发出处罚时通知管理成员，禁言和警告另有当事人通知 |
| `on-revoke` / `on-expire` | 分别在提前撤销、到期处理时通知管理成员 |
| `on-appeal` | 提交申诉后通知管理成员，仅支持 `staff` |
| `on-deny` | 禁言或行为限制被触发时提示当事人。自动拾取和隐藏限制不会反复提示 |

`audience` 决定接收人。常用值为当事人 `subject` 和管理成员 `staff`。公开通知还可以指定处罚范围内的玩家 `scope` 或全网玩家 `network`，请先核对[消息字段](./placeholders)是否适合公开。生成器沿用默认接收人。管理成员可用 `/alerts` 切换自己的提醒。
