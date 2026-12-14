# Java API

This example checks `shops:trade` before a Paper shop exchanges items. It integrates the [bundled trading restriction](./scopes). Local restriction checks require no `service-clients` entry.

## 1. Add the compile dependency

Copy the API JAR from `api/` in the distribution to your project's `libs/` directory. Use Java 21 or later. Add this to `build.gradle.kts` alongside Paper API. The server supplies the API at runtime, so exclude it from your packaged JAR.

```kotlin
dependencies {
    compileOnly(files("libs/titanbans-api-1.0.0.jar"))
}
```

Merge the dependency into your `plugin.yml` for correct load order.

```yaml
depend: [TitanBansBukkit]
```

## 2. Check before committing a trade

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

| Result | Shop behavior |
|---|---|
| `ALLOWED` | Continue normal validation before settling |
| `BLOCKED` | Reject the trade and notify the player |
| `SHADOWED` | Skip settlement without revealing the shadow case |
| `UNAVAILABLE` | Defer settlement and ask the player to retry |

The check uses local online player state. Run it at settlement before moving items or funds, even if the shop already checked when opening.

## 3. Verify

Trade with a regular test account, apply the first `scam-trading` step and try again. Confirm balances and items stay unchanged. Revoke the case and retest. For writes and subscriptions see [writes and events](./events).
