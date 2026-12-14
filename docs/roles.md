# Roles and permissions

LuckPerms assigns a role. The `config/roles.yml` file defines what it can do. Grant staff roles on the standalone server or on the network proxy.

## Default roles

| Role | Main capabilities | Limit |
|---|---|---|
| `helper` | Lookups, alerts, `chat-spam` and `abuse` rules | 1 day |
| `moderator` | Inherits helper, adds direct punishments, edits and appeals | 30 days |
| `administrator` | Inherits moderator, adds void and management, protected | Permanent allowed |

## Grant a role {#grant}

Replace `Alex` with the player's name. Run **only the line for your platform** in its console. To give someone the helper role, change `moderator` to `helper`.

| Console | Command |
|---|---|
| Paper / Folia | `lp user Alex permission set titanbans.role.moderator true` |
| Velocity | `lpv user Alex permission set titanbans.role.moderator true` |
| BungeeCord | `lpb user Alex permission set titanbans.role.moderator true` |

To remove the role, replace `set titanbans.role.moderator true` with `unset titanbans.role.moderator`. Assign one role per person. Unrelated roles can conflict.

## Which role do I need? {#actions}

Grant the **role node** in LuckPerms. The actions below belong inside `roles.yml`. They describe the bundled defaults.

| Task | Action | First role with access |
|---|---|---|
| Preview and issue an allowed rule | `punishments.issue-rule` | helper |
| Check history | `lookup.history` | helper |
| Ban an account or IP temporarily | `punishments.ban` | moderator |
| End a ban or mute | `punishments.revoke` | moderator |
| Review an appeal | `appeals.review` | moderator |
| Void a mistaken case | `cases.void` | administrator |

A helper can issue an allowed rule and still be denied at its next step if that step exceeds one day. Check `/tb ladder status River chat-spam` before increasing their limit.


::: details Optional · Add a read-only reviewer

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

:::
