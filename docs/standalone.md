# Standalone Paper & Folia

Use this route for one independent Paper or Folia server. Check [Java and LuckPerms compatibility](./compatibility) and stop the server.

## Install

1. Copy the Bukkit plugin JAR from the distribution's `backend/` directory and LuckPerms into `plugins/`.
2. Start the server and wait for `Done` in the console. Open `plugins/TitanBansBukkit/server.yml`.
3. Check these fields and keep the other settings. Fresh installations already use these values.

```yaml
mode: standalone
network-id: main
database:
  type: sqlite
  file: data/titanbans.db
```

Relative paths start in the plugin directory. Existing files without `mode` keep network behavior. Read [migration](./migration) before reusing existing history.

## Verify the installation

Run each line in the game server console.

```text
titanbans setup
titanbans health
titanbans ladder show chat-spam
```

Check that storage is healthy and the ladder is visible. Assign a [role](./roles) to a test moderator and [verify your first case](./first-case). The `network` scope covers the entire standalone server.
