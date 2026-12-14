# Java API 接入

本例让 Paper 商店插件在交换物品前检查 `shops:trade`，配合[内置交易限制](./scopes)。只读限制检查无需在 `service-clients` 中注册。

## 1. 添加编译依赖

从发行包的 `api/` 复制 API JAR 到项目的 `libs/`。使用 Java 21 或更高版本。在 `build.gradle.kts` 中添加以下内容，保留现有 Paper API 依赖。运行时由服务器提供 API，请勿重复打包。

```kotlin
dependencies {
    compileOnly(files("libs/titanbans-api-1.0.0.jar"))
}
```

在你的 `plugin.yml` 中合并依赖，确保启动顺序正确。

```yaml
depend: [TitanBansBukkit]
```

## 2. 提交交易前检查

```java
import java.util.UUID;
import org.bukkit.Bukkit;
import net.mizukilab.titanbans.api.restriction.RestrictedAction;
import net.mizukilab.titanbans.api.restriction.RestrictionResult;
import net.mizukilab.titanbans.api.restriction.RestrictionService;

final class TradeChecks {
    static RestrictionResult check(UUID playerId) {
        var service = Bukkit.getServicesManager().load(RestrictionService.class);
        if (service == null) return RestrictionResult.UNAVAILABLE;
        return service.check(playerId, RestrictedAction.custom("shops:trade"));
    }
}
```

| 返回值 | 商店应如何处理 |
|---|---|
| `ALLOWED` | 继续业务校验，满足条件后成交 |
| `BLOCKED` | 拒绝交易并提示玩家 |
| `SHADOWED` | 不执行交易，避免泄露隐藏处罚 |
| `UNAVAILABLE` | 数据尚不可用，暂停交易并提示稍后重试 |

检查使用本机在线玩家缓存。在最终扣款或交付物品之前检查，不能仅在打开商店时检查。

## 3. 验证

用普通测试账号完成一次交易，应用 `scam-trading` 第一档后再试。检查物品和余额未变。撤销对应案件后再次验证。希望写入案件或订阅变化，请继续阅读[处罚与事件](./events)。
