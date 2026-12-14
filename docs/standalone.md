# Standalone Spigot, Paper & Folia

Install [LuckPerms for Bukkit](https://luckperms.net/download) and the Bukkit JAR from `backend/` in your server's `plugins/` folder. On Folia, pick a [Folia-compatible LuckPerms build](./compatibility). Start the server and you're done.

Next, [give yourself access and open the menu](./quick-start). For an external database, [choose an example](./examples).

## What can I leave alone?

TitanBans creates `plugins/TitanBansBukkit/server.yml` for you. New servers use SQLite in `data/titanbans.db` inside that folder. You can skip the proxy JARs, external databases and message brokers. In commands, `network` means your entire server.

## What can I customize?

- [Give staff access](./roles) with LuckPerms.
- [Change the penalty for repeat offenses](./rules) in `config/punishments.yml`.
- [Use a different database](./databases) if your hosting plan includes one. [Move your records](./migration) before switching.

Coming from a network? An existing file without `mode` keeps network behavior. Read [switching modes](./migration) before reusing it.
