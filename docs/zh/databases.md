# 数据库配置

TitanBans 用数据库保存玩家历史和处罚记录。单服默认使用 SQLite，无需另行配置。群组服的代理和每台子服都要连接同一个数据库，使用相同的数据库架构和 `network-id`。

可以用[配置生成器](./builder)下载完整文件。手动配置时，从下方选择一种 `database` 配置，填入游戏服的 `server.yml`。群组服还要在代理的 `node.yml` 中填写同一份配置。保存后重启相关服务器。

::: warning
更改连接地址不会自动转移记录。切换数据库前，请先[备份并迁移已有数据](./migration)。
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

## 连接设置

替换示例主机名。`${VARIABLE}` 必须占整个字段。为每个 Java 服务分别设置环境变量，远程连接配置证书验证。

## 连接正常，历史记录却是空的

1. 暂停写入。对照备份检查数据库名称和 `network-id`。新建的 SQLite 空库也能通过健康检查。
2. SQLite 相对路径以各自插件目录为起点。两台服务器使用相同的相对路径通常会打开两个文件。SQL 数据库请核对库名和 schema，MongoDB 除 URI 外还要核对 `name`。
3. 在代理或单服用 `/tb case <编号>` 查询已知案件。能查到但限制未生效时，先查[作用域](./scopes)，避免重复导入。

需要搬迁旧记录时，请参阅[备份与迁移](./migration)。
