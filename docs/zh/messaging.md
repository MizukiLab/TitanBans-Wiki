# 消息通信

群组服通过消息通道在代理和子服之间传递菜单、弹窗和玩家的操作。处罚记录保存在[数据库](./databases)中。单服无需配置消息通信。

Velocity 和 BungeeCord 默认都可以通过玩家连接传递消息，无需额外服务。要使用 Redis 或 RabbitMQ，请在代理的 `node.yml` 和每台子服的 `server.yml` 中填写相同的 `messaging` 配置。修改后重启代理和各子服。

## Plugin Messaging

消息通过在线玩家的连接传输。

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


使用 Redis 或 RabbitMQ 时，在代理和每台子服上设置所选服务的连接地址。断线后默认每 5 秒尝试重连。
