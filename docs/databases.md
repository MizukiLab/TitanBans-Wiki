# Databases

TitanBans saves player history and cases in a database. A single server uses SQLite automatically. On a network, the proxy and all game servers must share the same database, schema and `network-id`.

Use the [configuration builder](./builder) for complete files. To edit by hand, choose one `database` block below for each game server’s `server.yml` and, if you use a proxy, its `node.yml`. Restart the affected servers after saving.

::: warning
Changing the connection does not move your records. [Back up and migrate existing data](./migration) before switching.
:::

## SQLite

Use SQLite for standalone or small networks on one host. Standalone can keep its relative path. On a network create a writable directory first and point every node to the same absolute local path.

```yaml
database:
  type: sqlite
  file: "/srv/minecraft/shared/titanbans.db"
```

On Windows use a path such as `F:/Minecraft/shared/titanbans.db`. Allow WAL and shared-memory files. Avoid network mounts and isolated container filesystems.

## MySQL

Create the database first and use InnoDB. The bundled MariaDB Connector/J accepts the plugin's `jdbc:mysql://` configuration.

```yaml
database:
  type: mysql
  uri: "jdbc:mysql://db.example.org:3306/titanbans"
  username: "${TB_DB_USER}"
  password: "${TB_DB_PASSWORD}"
```

## PostgreSQL

Create the database and grant access and creation rights on the target schema. Both SQL servers require table and index creation plus read and write access.

```yaml
database:
  type: postgresql
  uri: "jdbc:postgresql://db.example.org:5432/titanbans"
  username: "${TB_DB_USER}"
  password: "${TB_DB_PASSWORD}"
```

## MongoDB

The network template defaults to MongoDB. A replica set is required and a single-node replica set works. Set `TB_MONGO_URI` to the full address, for example `mongodb://localhost:27017/?replicaSet=rs0`. Substitute your replica set name.

```yaml
database:
  type: mongodb
  uri: "${TB_MONGO_URI}"
  name: titanbans
```

## Connection settings

Replace example hosts. A `${VARIABLE}` must occupy the whole value. Set variables for each Java service and configure verified TLS remotely.

## If the connection succeeds but history is empty

1. Stop making changes. Check the database name and `network-id` against your backup. A fresh SQLite file can pass health checks.
2. For SQLite, resolve relative paths from each plugin folder. Two servers with the same relative path usually open different files. For SQL check the database and schema. For MongoDB check `name` as well as the URI.
3. Reopen a known case with `/tb case <code>` on the proxy or standalone server. If it is present but the restriction has no effect, check [scope](./scopes) before importing anything.

See [backup and migration](./migration) if you need to move existing records.
