# 固定处罚与累进处罚

管理人员在 `/punish` 里选中一条服规后，TitanBans 会按服主设好的标准给出处罚。[角色](./roles)决定谁可以使用这条规则。默认服规可以直接用。

| 你的服规 | 怎么设置 |
| --- | --- |
| 发布广告，每次都封 1 天 | [固定处罚](./fixed-ban)，在 `ladder` 下只保留 `1: ban 1d` 这一档 |
| 发布广告，先警告，再犯禁言 1 小时 | [累进处罚](./custom-rule)，在第一次的基础上再加一档 |
| 使用内置的聊天刷屏规则 | [打开菜单选择「聊天刷屏」](./first-case)，无需改配置 |

上面的两种广告处理方式选一种即可。直接用 `/tb ban` 时，时长由执行命令的版主填写。想按预设的服规处罚，请用 `/punish` 选规则。

## 默认有哪些服规？ {#defaults}

输入 `/punish River` 可以从菜单选规则，也可以用下表的命令直接预览。把 `River` 换成玩家名，预览时不要在末尾加理由。

| 服规 | 直接预览 | 默认处罚 |
| --- | --- | --- |
| 聊天刷屏 | `/punish River chat-spam` | 从禁言 30 分钟逐步加重到 3 天 |
| 辱骂与骚扰 | `/punish River abuse` | 从警告逐步加重到永久封禁 |
| 作弊 | `/punish River cheating` | 第一次封禁 30 天，第二次 90 天，第三次起永久封禁 |
| 交易诈骗 | `/punish River scam-trading` | 第一次[限制交易](./restrictions) 3 天，第二次限制交易和付款 30 天，第三次起封禁 7 天 |

协管可以使用前两条规则，最长 1 天。版主可以使用全部四条，最长 30 天。超出 30 天或需要永久封禁时，交给管理员处理。

## 插件怎么决定罚多久？ {#ladder}

插件只统计同一玩家、同一规则、同一[处罚范围](./scopes)内的违规。默认统计最近 30 天，作弊规则单独统计最近 180 天。聊天刷屏的记录不会加重作弊处罚。

| 算上这次 | 第 1–2 次 | 第 3–4 次 | 第 5–6 次 | 第 7 次起 |
| --- | --- | --- | --- | --- |
| 聊天刷屏 | 禁言 30 分钟 | 禁言 6 小时 | 禁言 1 天 | 禁言 3 天 |
| 辱骂与骚扰 | 警告 | 封禁 1 天 | 封禁 7 天 | 永久封禁 |

例如 River 在最近 30 天已有两次刷屏记录，这次算第三次。输入 `/tb ladder status River chat-spam` 能看到下次将禁言 6 小时，查询本身不会执行处罚。

## 把首次刷屏改成警告 {#edit}

打开单服或代理的 `config/punishments.yml`。在原有 `rules:` 下只替换 `chat-spam` 这一段，保留其他规则和 `conduct` 分类。以下是自定义示例。

```yaml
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

`ladder` 里的数字表示从第几次开始执行这一档。这里第四次仍禁言 6 小时，因为下一档从第五次开始。保存后在控制台重载。`show` 查看规则，`status` 查看指定玩家下次会触发哪一档。

```text
titanbans reload
titanbans ladder show chat-spam
titanbans ladder status River chat-spam
```

[查看另外两套刷屏处罚示例](./examples#spam)。
