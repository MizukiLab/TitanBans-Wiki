<script setup>
import { withBase } from 'vitepress'
</script>

# Java API

Build integrations for Paper, Folia, Velocity or BungeeCord. For example, a shop can check a restriction before a trade, and a staff tool can issue a case and subscribe to changes.

<a :href="withBase('/api/reference/index.html')" target="_blank" rel="noopener">Java API reference</a> · <a :href="withBase('/api/reference/search.html')" target="_blank" rel="noopener">Search classes and methods</a> · <a :href="withBase('/api/reference/net/mizukilab/titanbans/api/TitanBansAccess.html')" target="_blank" rel="noopener">TitanBansAccess</a>

## Compile dependency

Use the separate `titanbans-api` JAR matching the installed plugin. If you only have the server distribution, request the API artifact from your distributor. You can also compile against the matching Bukkit plugin JAR from `backend/`, which includes the public API. Import only `net.mizukilab.titanbans.api.*`.

Copy **one** of these JARs into your project as `libs/titanbans-api.jar`. In `build.gradle.kts` add

```kotlin
dependencies {
    compileOnly(files("libs/titanbans-api.jar"))
}
```

Use Java 21 or later for the API module. Keep the dependency compile-only and do not shade or relocate its classes. The host plugin supplies the API at runtime. Declare TitanBans as a required plugin dependency so it starts first. Use the dependency metadata format for your platform.

## Get the caller-bound API

Obtain `TitanBansAccess` from the installed TitanBans plugin, then pass your plugin's own instance to `api`. Do this after TitanBans is enabled. Retain the returned API for your plugin's lifetime and close event subscriptions when disabling.

| Host | Required dependency |
|---|---|
| Paper / Folia (`plugin.yml`) | `depend: [TitanBansBukkit]` |
| Velocity (`@Plugin`) | `dependencies = {@Dependency(id = "titanbans")}` |
| BungeeCord (`bungee.yml`) | `depends: [TitanBans]` |

### Paper and Folia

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

Get the installed TitanBans plugin instance from the proxy plugin manager and cast it to `TitanBansAccess`:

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

## Authorize the integration

Local chat and custom-action checks work without a `service-clients` entry. Punishment, case, metadata, and event access are checked against the integration's current role.

Add an entry under the command host's `config/roles.yml`. The ID is the lowercase Bukkit plugin name on Paper, the declared plugin ID on Velocity, or the lowercase plugin name on BungeeCord.

```yaml
# Merge into the existing roles map.
roles:
  shop-integration:
    extends: helper

# Replace the empty mapping or append to the existing one.
service-clients:
  myshop:
    role: shop-integration
```

Use a dedicated least-privilege role for production. Choose its allowed rules, action grants, scopes, maximum duration, permanent-punishment grant, and target hierarchy deliberately. Apply changes with `titanbans reload`, then test both an allowed and a denied operation.

## Restriction checks

Check at the point where a sensitive action is committed. Restriction checks are synchronous and use the platform's local online player state. If Bukkit returns no service, defer the trade. A player with no loaded state returns `UNAVAILABLE`. The trade functions below belong to your shop plugin. Choose a fail-closed or retry policy appropriate for the protected action.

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

`ALLOWED` does not replace your shop's own balance, inventory, or eligibility checks. `SHADOWED` should look like an ordinary rejection to the player. See [scope behavior](./scopes).

## Read and issue cases

The example uses a target UUID (`playerId`) and a Bukkit plugin logger. Punishment reads and writes return `CompletableFuture`. Storage and permission work completes asynchronously. Never block a game, region, proxy, or event thread with `join()` or `get()`.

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

Use a rule request when the server's configured ladder should choose the duration. Use `PunishRequest.direct(...)` for an explicitly selected punishment kind, then attach a duration or scope with the request's fluent methods. Direct operations still obey role limits. The service rechecks the integration role, target hierarchy, and scope when the call runs.

The API does not submit or review player appeals. Use TitanBans's built-in player and staff flows.

## Read cases and metadata

`active(UUID)` returns visible active cases for a player. `history(UUID, PageRequest)` provides cursor pagination. `caseByCode(String)` reads an individual visible case. These operations respect the integration role's history, case, shadow, and scope permissions.

Custom fields and private staff notes use `api.metadata()`. Read before displaying private values, check the operation's result, and never send staff notes to a player-facing channel. Editing metadata does not change the punishment reason.

## Subscribe to events

```java
var subscription = api.onEvent(event -> {
    if (event instanceof net.mizukilab.titanbans.api.event.PunishmentEvent.Issued issued) {
        getLogger().info("New case " + issued.punishment().caseCode());
    }
});
```

Event subscription requires `lookup.history`. The callback is asynchronous, checks current grants, and skips targets or scopes the role cannot read. Listener exceptions are logged and do not stop other delivery. Return quickly, dispatch Bukkit or proxy work onto its scheduler, and close the subscription when your plugin disables.

Events report saved changes. A successful write may persist even if downstream event delivery later fails. Read case history before retrying a write whose commit status is uncertain.

## Handle failures

Branch on `ApiException.code()`, not the English diagnostic message. For futures, use `ApiException.unwrap(Throwable)` to unwrap `CompletionException` or `ExecutionException`. Useful codes include `UNAUTHORIZED`, `UNSUPPORTED_SCOPE`, `TARGET_PROTECTED`, `RULE_NOT_ALLOWED`, `DURATION_OVER_LIMIT`, `PERMANENT_NOT_ALLOWED`, `NOT_FOUND`, `STORAGE_UNAVAILABLE`, and `WRITE_COMMIT_UNCONFIRMED`.

A refusal or definite storage failure saves nothing. For `WRITE_COMMIT_UNCONFIRMED`, a caller timeout, or cancellation, read the case or player's history before retrying to avoid duplicate actions.

## API surface

| Service | Typical operations |
|---|---|
| `punishments()` | Active cases, paged history, case lookup, issue, amend, revoke, void, rules, and ladder operations |
| `metadata()` | Read metadata, set or remove custom fields, append notes |
| `restrictions()` | Check registered or custom actions against local online state |
| `onEvent(...)` | Subscribe to visible case and appeal changes |

Continue with [previewing a rule and subscribing to changes](./events).
