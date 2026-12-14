<script setup>
import { withBase } from 'vitepress'
</script>

# Java API

在 Spigot、Paper、Folia、Velocity 或 BungeeCord 上对接 TitanBans。商店插件可以在交易前检查限制，管理插件可以创建案件并订阅变更。

<a :href="withBase('/api/reference/index.html')" target="_blank" rel="noopener">Java API 参考（英文）</a> · <a :href="withBase('/api/reference/search.html')" target="_blank" rel="noopener">搜索类与方法</a> · <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/TitanBansAccess.html')" target="_blank" rel="noopener">TitanBansAccess</a>

## 编译依赖

建议使用与已安装插件配套的独立 `titanbans-api` JAR。只有服主安装包时，可以向发行方获取 API 构件，也可以直接用 `backend/` 中包含公开 API 的 Bukkit 插件 JAR 编译。只引用 `net.mizukilab.titanbans.api.*` 下的公开类型。

从两种 JAR 中选一个，复制到开发项目并命名为 `libs/titanbans-api.jar`。在 `build.gradle.kts` 加入以下依赖。

```kotlin
dependencies {
    compileOnly(files("libs/titanbans-api.jar"))
}
```

API 模块可使用 Java 21 或更高版本。依赖应保持为 compile-only，禁止将 API 类重复打包或重定位。宿主插件会在运行时提供这些类。声明对 TitanBans 的必需依赖，确保它先启动，并使用对应平台的依赖声明格式。

## 获取当前插件专属的 API

从已安装的 TitanBans 插件获取 `TitanBansAccess`，再将你自己的插件实例传给 `api`。应在 TitanBans 启用后获取。可在插件生命周期内保留 API 对象，插件停用时关闭事件订阅。

| 平台 | 必需依赖 |
|---|---|
| Spigot / Paper / Folia (`plugin.yml`) | `depend: [TitanBansBukkit]` |
| Velocity (`@Plugin`) | `dependencies = {@Dependency(id = "titanbans")}` |
| BungeeCord (`bungee.yml`) | `depends: [TitanBans]` |

### Spigot、Paper 和 Folia

```java
var access = getServer().getServicesManager()
        .load(net.mizukilab.titanbans.api.TitanBansAccess.class);
if (access == null) {
    getLogger().warning("TitanBans is not available");
    return;
}
var api = access.api(this);
```

### Velocity

从代理插件管理器取得已安装的 TitanBans 插件实例，再转换为 `TitanBansAccess`：

```java
Object instance = proxy.getPluginManager().getPlugin("titanbans")
        .flatMap(container -> container.getInstance())
        .orElseThrow(() -> new IllegalStateException("TitanBans is not available"));
var api = ((net.mizukilab.titanbans.api.TitanBansAccess) instance).api(this);
```

### BungeeCord

```java
var installed = getProxy().getPluginManager().getPlugin("TitanBans");
if (!(installed instanceof net.mizukilab.titanbans.api.TitanBansAccess access)) {
    throw new IllegalStateException("TitanBans is not available");
}
var api = access.api(this);
```

## 配置对接权限

本地聊天和自定义行为检查无需 `service-clients` 配置。处罚、案件、元数据和事件操作都会按照当前对接角色进行权限检查。

在命令宿主的 `config/roles.yml` 中添加映射。对接 ID 在 Bukkit 上是小写 Bukkit 插件名，在 Velocity 上是声明的插件 ID，在 BungeeCord 上是小写插件名。

```yaml
# 合并到现有 roles 节点。
roles:
  shop-integration:
    extends: helper

# 替换空映射，已有其他对接插件时保留原条目。
service-clients:
  myshop:
    role: shop-integration
```

生产环境建议单独创建最小权限角色，谨慎设置可用规则、动作权限、作用域、时长上限、永久处罚权限和目标等级。运行 `titanbans reload` 应用配置。

## 检查操作限制

在提交敏感操作的时刻执行检查。限制检查是同步的，使用当前平台上的本地在线玩家状态。Bukkit 找不到服务时应暂停交易。玩家状态尚未加载时，检查会返回 `UNAVAILABLE`。示例里的交易方法由商店插件自行实现。根据业务风险选择拒绝操作或延后重试的策略。

```java
var service = org.bukkit.Bukkit.getServicesManager()
        .load(net.mizukilab.titanbans.api.restriction.RestrictionService.class);
if (service == null) {
    deferTrade();
    return;
}

var result = service.check(playerId,
        net.mizukilab.titanbans.api.restriction.RestrictedAction.custom("shops:trade"));
switch (result) {
    case ALLOWED -> settleTrade();
    case BLOCKED, SHADOWED -> denyTradeWithoutDisclosingCase();
    case UNAVAILABLE -> deferTrade();
}
```

`ALLOWED` 不会代替商店自身的余额、物品和资格检查。`SHADOWED` 对玩家显示时应和普通拒绝一致。请同时阅读[作用域说明](./scopes)。

## 查询和创建案件

下例使用目标 UUID（`playerId`）及 Bukkit 插件日志。处罚读取与写入操作返回 `CompletableFuture`，存储和权限查询会异步完成。不要在游戏主线程、区域线程、代理线程或事件线程调用 `join()` 或 `get()` 阻塞等待。

```java
var request = net.mizukilab.titanbans.api.punishment.PunishRequest
        .rule(playerId, "chat-spam", "Repeated messages");

api.punishments().punish(request).whenComplete((saved, failure) -> {
    if (failure != null) {
        var refusal = net.mizukilab.titanbans.api.exception.ApiException
                .unwrap(failure);
        refusal.ifPresent(error -> getLogger().warning(
                "Punishment refused: " + error.code()));
        return;
    }
    getLogger().info("Saved case " + saved.punishment().caseCode());
});
```

规则处罚由服务器配置的累进规则决定时长。直接处罚使用 `PunishRequest.direct(...)`，并可通过请求对象的链式方法附加时长和作用域。直接操作也受角色限制。服务会在操作执行时重新检查对接角色、目标等级和作用域。

API 不提交或审批玩家申诉。请使用 TitanBans 自带的玩家与管理流程。

## 查询案件和元数据

`active(UUID)` 返回玩家当前可见的生效案件。`history(UUID, PageRequest)` 使用游标读取分页历史。`caseByCode(String)` 按编号读取单个可见案件。这些操作都会遵循对接角色的历史、案件、隐藏案件和作用域权限。

自定义字段和内部管理备注通过 `api.metadata()` 访问。显示私有信息前先读取并检查操作结果，绝不要把管理备注发送到玩家可见频道。修改元数据不会改变处罚理由。

## 订阅事件

```java
var subscription = api.onEvent(event -> {
    if (event instanceof net.mizukilab.titanbans.api.event.PunishmentEvent.Issued issued) {
        getLogger().info("New case " + issued.punishment().caseCode());
    }
});
```

订阅事件需要 `lookup.history`。回调异步执行，按最新权限过滤无权查看的目标或作用域。监听器异常会被记录，不影响其他事件投递。回调应尽快返回，将 Bukkit 或代理操作调度到相应线程，并在插件停用时关闭订阅。

事件报告已保存的变更。处罚可能已经持久化，但后续事件投递仍可能失败。若写入结果不确定，重试前应先查询案件历史。

## 处理失败

根据 `ApiException.code()` 分支，不要依赖英文诊断文本。Future 中的错误可通过 `ApiException.unwrap(Throwable)` 解开 `CompletionException` 或 `ExecutionException` 包装。常见错误码包括 `UNAUTHORIZED`、`UNSUPPORTED_SCOPE`、`TARGET_PROTECTED`、`RULE_NOT_ALLOWED`、`DURATION_OVER_LIMIT`、`PERMANENT_NOT_ALLOWED`、`NOT_FOUND`、`STORAGE_UNAVAILABLE` 和 `WRITE_COMMIT_UNCONFIRMED`。

明确的权限拒绝或存储失败不会保存处罚。遇到 `WRITE_COMMIT_UNCONFIRMED`、调用方超时或取消时，先查案件或玩家历史再重试，避免重复操作。

## API 服务一览

| 服务 | 常用操作 |
|---|---|
| `punishments()` | 生效案件、分页历史、按编号查询、处罚、修改、撤销、作废、规则和累进处罚 |
| `metadata()` | 读取元数据、增删自定义字段、添加内部备注 |
| `restrictions()` | 基于本地在线状态检查预设或自定义行为 |
| `onEvent(...)` | 订阅有权查看的案件与申诉变化 |

下一步可查看[规则预览与事件订阅示例](./events)。
