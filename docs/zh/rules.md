# 规则与累进处罚

River 这个月已经刷屏两次，这次该禁言多久？按默认规则，同一范围内第三次刷屏会禁言六小时。可以用 `/punish River chat-spam` 预览，再点「取消」，不会新增记录。

你可以[创建自己的规则](./custom-rule)，也可以按下文修改现有阶梯。

`config/punishments.yml` 中的 `categories` 决定菜单分类，`rules` 定义处罚规则，`defaults` 提供默认值。规则 ID 会关联历史记录，请保持稳定。

## 第几次会升级？

默认 `chat-spam` 统计同一玩家、规则和作用域最近 30 天的违规。应用不超过本次次数的最高阶梯。

| 次数 | 第 1–2 次 | 第 3–4 次 | 第 5–6 次 | 第 7 次起 |
|---|---|---|---|---|
| 禁言 | 30 分钟 | 6 小时 | 1 天 | 3 天 |

## 把首次刷屏改成警告

在原有 `rules` 中修改 `chat-spam`，保留其他规则和 `conduct` 分类。以下是自定义示例。

```yaml
rules:
  chat-spam:
    category: conduct
    reason: "Repeated messages"
    ladder-window: 30d
    ladder:
      1: warn
      2: mute 30m
      3: mute 6h
      5: mute 1d
```

保存后在控制台重载。`show` 查看规则，`status` 查看指定玩家下次会触发哪一档。

```text
titanbans reload
titanbans ladder show chat-spam
titanbans ladder status River chat-spam
```

[查看另外两套刷屏处罚示例](./examples#spam)。

## 内置规则

- `abuse` 从警告升级到限时或永久封禁。
- `cheating` 使用 180 天窗口。前两次分别封禁 30、90 天，第三次永久。
- `scam-trading` 从交易限制升级到付款权限限制，第三次封禁 7 天。详见[行为限制](./restrictions)。

新增规则时同步更新 [角色白名单](./roles) 和 [语言文件](./ui)。需要免除历史计数时，先区分[撤销、作废和重置](./cases)。
