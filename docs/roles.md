# Roles and permissions

LuckPerms assigns a role. The `config/roles.yml` file defines what it can do. Grant staff roles on the standalone server or on the network proxy.

## Default roles

| Role | Main capabilities | Limit |
|---|---|---|
| `helper` | Lookups, alerts, `chat-spam` and `abuse` rules | 1 day |
| `moderator` | Inherits helper, adds direct punishments, edits and appeals | 30 days |
| `administrator` | Inherits moderator, adds void and management, protected | Permanent allowed |

## Grant a role

The default node is `titanbans.role.<role-id>`. Pick one line for your platform and run it in the relevant console.

```text
lp user Alex permission set titanbans.role.moderator true
lpv user Alex permission set titanbans.role.moderator true
lpb user Alex permission set titanbans.role.moderator true
```

These correspond to Bukkit, Velocity and BungeeCord. To revoke, run `lp user Alex permission unset titanbans.role.moderator` with the appropriate prefix.

## Add a read-only reviewer

Merge the following entry under the existing `roles:`. Run `titanbans reload` and grant `titanbans.role.reviewer`.

```yaml
roles:
  reviewer:
    limits:
      scopes:
        include: [network]
    actions:
      lookup:
        player: true
        history: true
        case: true
```

The highest role in one inheritance chain wins. Unrelated roles conflict and give no access. Explicit child `include` or `exclude` lists replace the corresponding parent lists.

If an action still fails, check the target rank, `allowed-rules`, duration limit, scopes and [action permissions](./commands).
