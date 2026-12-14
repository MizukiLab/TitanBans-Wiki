# 消息通信

仅群组服需要此设置。把同一个 `messaging` 块写入代理的 `node.yml` 和每台子服的 `server.yml`。重启所有节点。

## Plugin Messaging

默认方案。Velocity 和 BungeeCord 都能使用原生通道。消息依赖在线玩家连接。

```yaml
messaging:
  type: plugin-message
```

## Redis Pub/Sub

已有 Redis 服务时可复用。设置 `TB_REDIS_URI`，例如 `redis://localhost:6379`。

```yaml
messaging:
  type: redis
  redis:
    uri: "${TB_REDIS_URI}"
    reconnect-delay: 5s
```

## RabbitMQ

给所有节点配置相同的 RabbitMQ 虚拟主机，在各自进程设置 `TB_RABBITMQ_URI`。

```yaml
messaging:
  type: rabbitmq
  rabbitmq:
    uri: "${TB_RABBITMQ_URI}"
    reconnect-delay: 5s
```

## 消息和数据分别存在哪里？

只有选中的服务需要 URI。两个外部服务默认断线后每 5 秒重试。消息用于菜单、弹窗和玩家响应，案件保存在[数据库](./databases)。
