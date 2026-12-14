# Troubleshooting

Run `titanbans setup` and then `titanbans health` in the standalone or proxy console. Record the first error and its configuration path, then match the symptom below.

## Why is standalone trying MongoDB?

Inspect `plugins/TitanBansBukkit/server.yml`. Legacy files without `mode` use network behavior. Check whether you copied `examples/network.yml`. Confirm the data location before applying [standalone settings](./standalone) and restarting.

## Why does storage fail to connect?

- MongoDB needs a replica set. Check the `replicaSet` name and each process environment.
- Create the MySQL or PostgreSQL database first. Verify host, username and table and index creation rights.
- Check write access to SQLite's parent directory. Network nodes must open the same file.

## Why am I denied after a role grant?

Inspect LuckPerms where commands run. Check conflicting roles, target rank, duration, scope and rule access. A `helper` can issue some rules but cannot use `/titanbans ban` directly. See [roles](./roles).

## Why do commands work without a dialog?

The first screen of `/punish River` is an inventory. Try `/titanbans lookup` for a native dialog. Verify [client protocol](./compatibility) and [messaging](./messaging) on the proxy and current backend. Reopen the screen after a transfer.

## Why can a muted player still message or trade?

Inspect the effective scope with `/titanbans check River`. The default mute covers public chat. Private messaging uses channel mappings and trading requires a custom action check or permission node. See [restrictions](./scopes).

## What about Folia or BungeeCord warnings?

Folia needs a compatible LuckPerms build. BungeeCord #2118 sometimes reports `ErrorManager: 1` after shutdown, including in a LuckPerms-only run. The exact cause remains unconfirmed. Inspect the first exception before shutdown to distinguish logging issues from failed writes.

## Why does a restriction disappear after a server transfer?

1. Run `/titanbans check River lobby` and `/titanbans check River survival-1` on the proxy, substituting your backend names. If the results differ, check the [case scope](./scopes) and group membership.
2. If both show the restriction, compare the network ID, database and system clock across nodes. With SQLite, make sure all nodes open the same local file.
3. If payments still work on one backend, check that LuckPerms loaded there and confirm which permission the trading plugin checks. If only menu clicks fail, see [messaging](./messaging).

## What should I include in a report?

Include plugin and platform versions, Java, mode, storage engine, transport, reproduction steps, expected behavior and the first stack trace. Redact credentials, addresses, player data, staff notes and real case contents.
