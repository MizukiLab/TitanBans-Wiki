# Messaging

On a network, the proxy and game servers exchange menus, dialogs and player responses. The [database](./databases) stores the cases. Single servers need no messaging setup.

The default option works on both Velocity and BungeeCord without extra services. If you choose Redis or RabbitMQ, use the same `messaging` settings in the proxy’s `node.yml` and every game server’s `server.yml`. Restart the proxy and game servers after a change.

## Plugin Messaging

This option sends messages over an online player’s connection.

```yaml
messaging:
  type: plugin-message
```

## Redis Pub/Sub

Use an existing Redis service by setting `TB_REDIS_URI`, for example `redis://localhost:6379`.

```yaml
messaging:
  type: redis
  redis:
    uri: "${TB_REDIS_URI}"
    reconnect-delay: 5s
```

## RabbitMQ

Point all nodes at the same RabbitMQ virtual host and set `TB_RABBITMQ_URI` for each process.

```yaml
messaging:
  type: rabbitmq
  rabbitmq:
    uri: "${TB_RABBITMQ_URI}"
    reconnect-delay: 5s
```


For Redis and RabbitMQ, set the connection address for the service you chose on each server. TitanBans retries the connection every five seconds by default.
