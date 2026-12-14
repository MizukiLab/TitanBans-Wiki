# Troubleshooting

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

Inspect the effective scope with `/titanbans check River`. The default mute covers public chat. Private messaging uses channel mappings and trading requires a custom action check or permission node. See [restrictions](./restrictions).

## Why can’t I find a Bedrock player?

Use the name in the server player list. Keep any Floodgate prefix, for example `/tb history .River`. [See examples for spaces, prefixes and linked accounts](./geyser#names).

## Why does a restriction disappear after a server transfer?

1. Run `/titanbans check River lobby` and `/titanbans check River survival-1` on the proxy, substituting your backend names. If the results differ, check the [case scope](./scopes) and group membership.
2. If both show the restriction, compare the network ID, database and system clock across nodes. With SQLite, make sure all nodes open the same local file.
3. If payments still work on one backend, check that LuckPerms loaded there and confirm which permission the trading plugin checks. If only menu clicks fail, see [messaging](./messaging).

## If the cause is still unclear

Run `titanbans setup` and `titanbans health` in the standalone or proxy console. Note the first error and the file or setting it mentions.

[Still stuck? Get help](./support)
