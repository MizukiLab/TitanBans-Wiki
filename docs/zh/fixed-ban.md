# 让巡查员只能按指定规则封禁

假设你希望巡查员只能处理「发布服务器广告」，每次固定封禁 **1 天**。巡查员能选择玩家，但不能改时长，也不能直接用封禁命令。这是自定义示例，是否违规仍由巡查员判断。

## 1. 设置固定处罚

打开单服或代理的[插件目录](./configuration)。在 `config/punishments.yml` 已有的 `rules:` 下加入以下内容，与 `chat-spam:` 对齐。

```yaml
  server-ad:
    category: conduct
    reason: "发布其他服务器广告"
    scope: network
    ladder:
      1: ban 1d
```

这里只有一档，第一次和以后每次都是封禁 1 天。`network` 在单服表示整台服务器，在群组服表示整个群组。

## 2. 创建只能用这条规则的角色

在 `config/roles.yml` 已有的 `roles:` 下加入以下内容，与 `helper:` 对齐，保留原来的角色。

```yaml
  patrol:
    limits:
      max-duration: 1d
      allow-permanent: false
      scopes:
        include: [network]
    allowed-rules:
      include: [server-ad]
    actions:
      lookup:
        player: true
      punishments:
        issue-rule: true
```

`issue-rule: true` 允许巡查员执行上面列出的规则。这个新角色里不要写 `ban`。写成 `ban: true` 会额外开放直接封禁，写成 `ban: false` 则连这条规则里的封禁也会被禁止。

这里限制的是巡查员。默认版主和管理员可以使用所有规则，包括新增的规则。

| 配置项 | 这里的作用 |
| --- | --- |
| `allowed-rules.include` | 只能使用列表中的规则 |
| `limits.max-duration` | 如果以后把规则改成超过 1 天，巡查员就不能执行那一档 |
| `limits.scopes.include` | 允许使用对整个群组生效的规则 |

## 3. 添加菜单名称并重载

把下面内容加入 `locales/network/zh_CN.yml` 已有的 `rules:` 下。需要多种语言时，在[其他语言文件](./ui)里沿用同一个规则 ID。

```yaml
  server-ad:
    name: '发布服务器广告'
    reason: '发布其他服务器广告'
```

保存这三个文件，在单服或代理控制台执行 `titanbans reload`。

## 4. 把巡查员角色授予 Alex

选择一名没有其他 TitanBans 角色的成员。将 `Alex` 换成对方的游戏名，在对应控制台**只执行一行**。

| 控制台 | 命令 |
| --- | --- |
| Spigot / Paper / Folia | `lp user Alex permission set titanbans.role.patrol true` |
| Velocity | `lpv user Alex permission set titanbans.role.patrol true` |
| BungeeCord | `lpb user Alex permission set titanbans.role.patrol true` |

## 5. 在游戏里使用

Alex 输入 `/punish River`，选择「行为规范 → 发布服务器广告」。也可以直接用 `/punish River server-ad` 打开同一个预览。核对玩家名和 1 天的封禁时长后，点「确认」执行封禁，点「取消」则不留下案件。预览时别在命令末尾加理由，加了可能立即执行封禁。

如果希望先警告、再禁言，请看[重复违规加重处罚](./custom-rule)。想看游戏界面，请看[处罚菜单图解](./first-case)。
