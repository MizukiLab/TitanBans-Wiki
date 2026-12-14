# 处罚生效范围

处罚范围决定**在哪些服生效**。例如只想在生存服禁言，保留大厅聊天，就选生存分组或指定子服。[执行人的角色](./roles)也要有权管理这个范围。

## 限制生效在哪里？

| 作用域 | 生效位置 |
|---|---|
| `network` | 全网，单服模式下表示整台服务器 |
| `group:survival` | `config/network.yml` 中 survival 组的成员 |
| `server:survival-1` | 代理注册的指定子服 |

单服只支持 `network`。群组服授予管理员对应的 `limits.scopes.include` 后，以下示例只在生存组禁言 River，大厅不受影响。

```text
/titanbans mute River 10m group:survival 重复刷屏
/titanbans check River survival-1
/titanbans check River lobby
```

全网封禁会断开连接。局部封禁默认按 `fallback-servers` 顺序尝试转移到允许进入的服务器，无法转移时断开。


若规则只针对公共聊天，玩家仍可能使用私聊或商店。[配置聊天与交易限制](./restrictions)。
