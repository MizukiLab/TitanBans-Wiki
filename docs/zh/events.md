# 处罚写入与事件

通过 [Java API](./api)，其他插件可以预览处罚、在确认后执行规则，并在处罚生效时接收事件。下文以 Paper 插件 `ChatBridge` 为例。

## 注册服务客户端

在管理端 `config/roles.yml` 中用下面的映射替换空的 `service-clients: {}`。示例插件在 Bukkit 注册为 `ChatBridge`，对应 ID 为 `chatbridge`。Velocity 使用插件描述中的 ID。

```yaml
service-clients:
  chatbridge:
    role: helper
```

运行 `titanbans reload`。示例使用内置 `helper` 的历史查询和 `chat-spam` 规则权限。生产环境可为集成创建专属[角色](./roles)。

## 在 Paper 中获取 API

完成[编译依赖配置](./api)后，在已启用的 `JavaPlugin` 实例中使用以下代码。

```java
var access = getServer().getServicesManager().load(
    net.mizukilab.titanbans.api.TitanBansAccess.class);
if (access == null) throw new IllegalStateException("TitanBans unavailable");
var api = access.api(this);
```

## 预览与执行

先用 `api.punishments().previewRuleIssue(playerId, "chat-spam")` 预览。在审核人确认后调用以下方法。`playerId` 为目标 UUID，`logger` 为插件日志对象。

```java
var request = net.mizukilab.titanbans.api.punishment.PunishRequest
    .rule(playerId, "chat-spam", "Repeated messages");
api.punishments().punish(request).whenComplete((result, error) -> {
    if (error != null) {
        logger.log(java.util.logging.Level.WARNING, "Review case history", error);
        return;
    }
    logger.info("Saved case " + result.punishment().caseCode());
});
```

规则决定时长。不要在服务器主线程、区域线程或网络线程调用 `join()` 或 `get()` 等待结果。投递失败时案件可能已保存，重试前请查询历史，避免重复处罚。

## 监听案件变化

```java
var subscription = api.onEvent(event -> {
    if (event instanceof net.mizukilab.titanbans.api.event.PunishmentEvent.Issued issued) {
        logger.info("New case " + issued.punishment().caseCode());
    }
});
```

订阅需要 `lookup.history`。回调异步执行并受当前角色权限限制。将 `EventSubscription` 保存在实例字段，插件停用时调用 `subscription.close()`。如需与游戏世界交互，请切换到对应平台的调度线程。
