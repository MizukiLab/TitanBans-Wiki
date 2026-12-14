# Writes and events

Use the [Java API](./api) to preview a rule, apply it after confirmation and receive notifications when a punishment is issued. The example below uses a Paper plugin named `ChatBridge`.

## Register a service client

Replace the empty `service-clients: {}` in the command host's `config/roles.yml`. Here the Bukkit plugin name `ChatBridge` becomes `chatbridge`. Velocity uses its plugin description ID.

```yaml
service-clients:
  chatbridge:
    role: helper
```

Run `titanbans reload`. The example relies on the default `helper` role's history access and `chat-spam` rule. Consider a dedicated [role](./roles) for production integrations.

## Obtain the API on Paper

After [setting up the dependency](./api), run this inside an enabled `JavaPlugin` instance.

```java
var access = getServer().getServicesManager().load(
    net.mizukilab.titanbans.api.TitanBansAccess.class);
if (access == null) throw new IllegalStateException("TitanBans unavailable");
var api = access.api(this);
```

## Preview and issue

Call `api.punishments().previewRuleIssue(playerId, "chat-spam")` for a preview. Run the following after moderator confirmation. Use the target UUID for `playerId` and your plugin logger for `logger`.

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

Rules determine duration. Avoid waiting with `join()` or `get()` on server, region or network threads. Delivery can fail after persistence. Check history before retrying to avoid duplicates.

## Listen for changes

```java
var subscription = api.onEvent(event -> {
    if (event instanceof net.mizukilab.titanbans.api.event.PunishmentEvent.Issued issued) {
        logger.info("New case " + issued.punishment().caseCode());
    }
});
```

Subscribing requires `lookup.history`. Callbacks run asynchronously and respect current permissions. Store the `EventSubscription` in an instance field and call `subscription.close()` when disabling. Dispatch world interactions to the correct platform scheduler.
