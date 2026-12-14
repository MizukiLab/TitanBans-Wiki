# 数据库配置

在 `server.yml` 或代理的 `node.yml` 里选用下方**一个** `database` 块。群组服的代理和子服都直接连接数据库，必须使用同一个库、模式和 `network-id`。修改后重启所有相关进程。

::: warning
切换类型不会自动复制案件。已有数据请先[导出并备份](./migration)。
:::

## SQLite

适合独立单服或同一主机上的小型群组服。单服可沿用默认相对路径。群组服请预先创建可写目录，每个节点都指向同一个本地绝对路径。

```yaml
database:
  type: sqlite
  file: "/srv/minecraft/shared/titanbans.db"
```

Windows 示例为 `F:/Minecraft/shared/titanbans.db`。需允许创建 WAL 和共享内存文件。避开网络盘及互相隔离的容器目录。

## MySQL

使用 InnoDB，先创建库。驱动为 MariaDB Connector/J，配置地址仍以 `jdbc:mysql://` 开头。

```yaml
database:
  type: mysql
  uri: "jdbc:mysql://db.example.org:3306/titanbans"
  username: "${TB_DB_USER}"
  password: "${TB_DB_PASSWORD}"
```

## PostgreSQL

先创建库，授予目标 schema 的访问与创建权限。两种 SQL 服务都需要建表、建索引和增删改查权限。

```yaml
database:
  type: postgresql
  uri: "jdbc:postgresql://db.example.org:5432/titanbans"
  username: "${TB_DB_USER}"
  password: "${TB_DB_PASSWORD}"
```

## MongoDB

群组服模板默认使用 MongoDB。需要副本集，可用单节点副本集。将完整地址放在 `TB_MONGO_URI`，例如 `mongodb://localhost:27017/?replicaSet=rs0`。请替换实际副本集名。

```yaml
database:
  type: mongodb
  uri: "${TB_MONGO_URI}"
  name: titanbans
```

## 连接检查

替换示例主机名。`${VARIABLE}` 必须占整个字段。为每个 Java 服务分别设置环境变量，远程连接配置证书验证。运行 `titanbans setup` 和 `titanbans health`，再确认两个节点能看到同一案件。

存储层验证过 SQLite 3.50.3、MySQL 8.3.0、PostgreSQL 16.6 和 MongoDB 7.0.8。玩家实服测试使用 SQLite。
