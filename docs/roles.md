# Staff roles and permissions

A role determines which rules a staff member can use, whether they can issue penalties directly, and how long those penalties can last. Assign a built-in role through LuckPerms to get started.

## Default roles

| Role | Main capabilities | Limit |
|---|---|---|
| `helper` | Lookups, alerts, the **Chat Spam** and **Harassment and Abuse** rules | 1 day |
| `moderator` | Inherits helper, adds direct punishments, edits and appeals | 30 days |
| `administrator` | Inherits moderator, adds void and management, protected | Permanent allowed |

**Rule access and direct commands are separate.** A helper can confirm the one-day ban for a third Harassment and Abuse incident within 30 days. They cannot use `/tb ban` to choose a different duration. [See the default penalties](./rules#defaults).

## Grant a role {#grant}

Use the console on your standalone server or network proxy. LuckPerms assigns the role to the player. TitanBans reads its permissions from `config/roles.yml`.

Replace `Alex` with the player's name. Run **only the line for your platform** in its console. To give someone the helper role, change `moderator` to `helper`. For administrators use `administrator`.

| Console | Command |
|---|---|
| Spigot / Paper / Folia | `lp user Alex permission set titanbans.role.moderator true` |
| Velocity | `lpv user Alex permission set titanbans.role.moderator true` |
| BungeeCord | `lpb user Alex permission set titanbans.role.moderator true` |

To remove the role, replace `set titanbans.role.moderator true` with `unset titanbans.role.moderator`. Assign one role per person. Unrelated roles can conflict.

## How do I limit helpers to spam? {#limits}

On the standalone server or proxy, open `config/roles.yml`. Under `roles → helper → allowed-rules`, change `include: [chat-spam, abuse]` to `include: [chat-spam]`. Save and run `titanbans reload` in the console. This affects every helper. The default moderator has its own list and keeps access to all rules.

To change access for just one team, [create a separate role](./fixed-ban). To change the penalty itself, edit the [punishment rules](./rules).

## What do the permission names mean? {#actions}

Grant the **role node** in LuckPerms. The actions below belong inside `roles.yml`. They describe the bundled defaults.

| Task | Action | First role with access |
|---|---|---|
| Preview and issue an allowed rule | `punishments.issue-rule` | helper |
| Check history | `lookup.history` | helper |
| Directly ban an account or IP | `punishments.ban` | moderator |
| End a ban or mute | `punishments.revoke` | moderator |
| Review an appeal | `appeals.review` | moderator |
| Void a mistaken case | `cases.void` | administrator |

A helper can issue an allowed rule and still be denied at its next step if that step exceeds one day. Check `/tb ladder status River chat-spam` before increasing their limit.

::: details Optional · Add a read-only reviewer

Add the following under `roles:`, aligned with `helper:`. Run `titanbans reload` and grant `titanbans.role.reviewer`.

```yaml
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
