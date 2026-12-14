# Databases

Choose **one** `database` block for `server.yml` or the proxy's `node.yml`. The proxy and all backends connect directly and must share the database, schema and `network-id`. Restart affected processes after editing.

::: warning
Switching types does not copy cases. [Export and back up](./migration) existing data first.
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

## Verify the connection

Replace example hosts. A `${VARIABLE}` must occupy the whole value. Set variables for each Java service and configure verified TLS remotely. Run `titanbans setup` and `titanbans health`, then verify the same case on both nodes.

Storage tests covered SQLite 3.50.3, MySQL 8.3.0, PostgreSQL 16.6 and MongoDB 7.0.8. Live player tests used SQLite.
