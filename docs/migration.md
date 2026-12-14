# Backup and migration

## Upgrade an existing TitanBans installation

1. Record a known case code and a test player's active restrictions. Back up storage and all node settings before replacing files.
2. Stop the backends, then the proxy. Replace each plugin JAR once, keeping a single copy per node. Compare `examples/` with local YAML and merge new keys without overwriting local values.
3. Start the command host first. Run `tb setup`, `tb health` and `tb case <code>` in its console. Start backends and test chat, transfers and menus before reopening.
4. If the checks fail, keep players out and restore the matching backups of the database, configuration and JARs together.

## Upgrading from MightyPunishment

1. Stop every node and [back up your data](#what-should-i-back-up). Replace the old JARs together. The two versions use different messaging channels.
2. Prepare the new folders under `plugins/` before restarting. Use `TitanBansBukkit/` on Paper or Folia, `titanbans/` on Velocity and `TitanBans/` on BungeeCord. Merge your settings into the new templates. Match the environment variables to your YAML placeholders. New templates use `TB_*`.
3. Keep the database name, connection and `network-id`. SQL table names are unchanged. For SQLite, copy the closed database with its companion files and set `database.file` to the copied file. The new default is `data/titanbans.db`.
4. Update default role nodes to `titanbans.role.<role>`, replace `/mp` in scripts and custom messages with `/tb` and rebuild [API integrations](./api). Run `tb setup` and `tb health`, then check an existing case before reopening.

## What should I back up?

- Save the installed plugin version, local YAML for each node, `config/`, `locales/` and screen files.
- Use a consistent backup from the database engine. For SQLite use online backup or close every connection first. Copying only the live main file can miss WAL writes.
- Test recovery in an isolated environment. Pause writes during upgrades, replace the matching JAR on every node and compare existing settings with the new templates.

## Move history from SQLite to MySQL

This procedure also applies to the other supported engines. Schedule maintenance and use the standalone console or the proxy console.

1. Close admission, disconnect players and stop other writers. Stop all network backends first. Deliver pending appeal results.
2. After a full backup, run `titanbans export cases-01.json` on the old instance. Use a new filename under its plugin directory and restrict access.
3. Stop the old instance. Configure the [destination](./databases), keeping the same `network-id`. Start only the destination standalone server or proxy with admission closed.
4. Place the archive in the destination plugin folder. Confirm that the target has no punishment data and run `titanbans import cases-01.json`. If import fails, inspect the target before retrying.
5. Restart and run `titanbans health`. Check sample case codes, active restrictions and appeals. Start backends, test login and transfers, then reopen.

::: warning
The archive includes subjects, cases, infractions, appeals and operations. It omits aliases, sessions, pending appeal-result deliveries and published configuration. Keep the source database and settings until verification is complete.
:::

## Switch deployment modes

Stop the old deployment first. When reusing storage and network ID, transfer rules, roles and translations to the new command host. For a network, [install the proxy](./overview), configure `network.yml` and set every backend to `mode: network`. For standalone, review existing group and server cases, restrict rules to `network` and set `mode: standalone`.

If verification fails, keep admission closed. Stop the destination and restore the matching previous binaries, database and configuration before reopening.
