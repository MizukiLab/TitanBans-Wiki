# Messaging

Networks only. Put the same `messaging` block in the proxy's `node.yml` and each backend's `server.yml`. Restart all nodes.

## Plugin Messaging

The default transport works on Velocity and BungeeCord. Messages travel over a player connection.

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

## Where do cases live?

Only the selected broker needs a URI. Both brokers retry after five seconds by default. Messages deliver menus, dialogs and player responses. The [database](./databases) stores cases.
