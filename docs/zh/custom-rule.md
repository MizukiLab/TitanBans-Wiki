# 创建一条广告处罚规则

假设你希望第一次发其他服务器广告时只警告，30 天内再次发布则禁言一小时。

这是[广告固定封禁](./fixed-ban)的另一种处理方式，两种方案选一个即可。本例由版主处理广告，也可以按第二步开放给协管。

## 1. 加入行为规范分类

打开单服或代理的 `config/punishments.yml`。把下面的内容加在**已有的 `rules:` 下**，和 `chat-spam` 对齐，保留其他规则。

```yaml
  advertising:
    category: conduct
    reason: "发布其他服务器广告"
    ladder-window: 30d
    ladder:
      1: warn
      2: mute 1h
```

数字表示从第几次开始使用这一档。目前第三次仍然禁言一小时。如果希望第三次加重，添加 `3: mute 1d` 即可。[了解累进规则](./rules)

## 2. 谁能使用这条规则？

默认 moderator 能使用所有规则。若希望 helper 也能处理广告，在 `config/roles.yml` 中把 `roles.helper.allowed-rules.include` 改为 `[chat-spam, abuse, advertising]`。已有其他条目时一并保留。

## 3. 让菜单显示中文名

把下列内容加入 `locales/network/zh_CN.yml` 已有的 `rules:` 下。[其他语言](./ui)也使用同一个 ID。

```yaml
  advertising:
    name: '发布广告'
    reason: '发布其他服务器广告'
```

在控制台运行 `tb reload`。管理员现在可以在[菜单](./first-case)里选择「行为规范 → 发布广告」。以后想改显示名称，保留 `advertising` 这个 ID，旧记录就能继续参与计数。


在游戏里用 `/punish River advertising` 打开预览。如果 River 已有一次符合条件的记录，预览会显示禁言 1 小时。确认后可以[查询案件](./cases)。
