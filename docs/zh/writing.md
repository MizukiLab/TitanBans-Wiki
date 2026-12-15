# 告示牌与书

有人用成书散发广告时，可以只禁止签署，允许继续编辑草稿。如果还在告示牌上打广告，再勾选「修改告示牌」。两项都不影响正常聊天。

| 在生成器中选择 | 限制效果 | 行为 ID |
| --- | --- | --- |
| 告示牌与书 → 修改告示牌 | 限制新建或修改告示牌上的文字 | `titanbans:sign-write` |
| 告示牌与书 → 编辑或签署书 / 仅签署书 | 前者拦截编辑和签署，后者允许保存草稿 | `titanbans:book-write` / `titanbans:book-sign` |

[选择操作和时长](./action-restrictions#builder) · [把规则加入处罚菜单](./action-restrictions#apply)

## 示例 · 文字广告 {#example}

这条规则限制一天内的新编辑和签署操作，已有广告需要管理人员另行清理。聊天广告可用[分频道禁言](./restrictions#channels)。

将下面这段放进 `config/punishments.yml` 的 `rules:` 下。

```yaml
  written-ads:
    category: conduct
    reason: "通过告示牌或成书发布广告"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:sign-write, titanbans:book-sign])
```

菜单文字放在 `locales/network/zh_CN.yml` 的 `rules:` 下。

```yaml
  written-ads:
    name: "文字广告"
    reason: "通过告示牌或成书发布广告"
```

在单服或代理控制台运行 `tb reload`。把 `River` 换成进过服的玩家，在游戏中用 `/punish River written-ads` 预览，末尾不要附加理由。看不到规则时先[检查角色权限](./roles#limits)。
