<script setup>
import ModerationBuilder from './.vitepress/theme/ModerationBuilder.vue'
</script>

# Staff roles and permissions

A role determines which rules a staff member can use, whether they can issue penalties directly, and how long those penalties can last. Assign a built-in role through LuckPerms to get started.

See [Survival staff and appeal team examples](./recipes#teams).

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

## Who can staff punish? {#targets}

By default, a moderator can act on a regular player or a helper. They cannot punish another moderator or an administrator. Set `limits.targets` to `same-or-lower-roles` to allow peers with the same role. Keep `lower-roles` to exclude peers. Protected targets require an extra confirmation when the action is allowed.

Use [scopes](./scopes) to limit a team to specific servers. For example, give a Survival team access to `group:survival` and use rules with that same scope.

Case alerts respect these limits too. Staff assigned only to Survival receive no alerts about cases outside their scope, including hidden cases.

## What do the permission names mean? {#actions}

Grant the **role node** in LuckPerms. The actions below belong inside `roles.yml`. They describe the bundled defaults.

| Task | Role action | First default role |
|---|---|---|
| Preview and apply a permitted rule | `punishments.issue-rule` | helper |
| Look up a player and current restrictions | `lookup.player` | helper |
| Read history | `lookup.history` | helper |
| Read case details and staff notes | `lookup.case` | helper |
| Toggle your own alerts | `personal.alerts` | helper |
| Ban an account or IP directly | `punishments.ban` | moderator |
| Mute directly | `punishments.mute` | moderator |
| Kick directly | `punishments.kick` | moderator |
| Warn directly | `punishments.warn` | moderator |
| Issue a direct restriction through the API | `punishments.restrict` | moderator |
| Lift an active penalty or IP ban | `punishments.revoke` | moderator |
| See eligible shadow cases | `lookup.shadow` | moderator |
| Issue a shadow punishment | `punishments.shadow` + `lookup.shadow` | moderator |
| Add private notes | `cases.add-note` | moderator |
| Edit custom fields | `cases.edit-metadata` | moderator |
| Change the reason or duration | `cases.amend` | moderator |
| Review appeals | `appeals.review` | moderator |
| Void a mistaken case directly | `cases.void` | administrator |
| Reload settings, inspect health and reset offense counts | `admin.manage` | administrator |

A rule-only role can use an allowed rule without direct ban access. Leave `ban` unset for a rule-only ban. Setting `ban: false` also denies bans from rules. See [fixed bans](./fixed-ban). Read access to a case is also required to edit it. Use [service clients](./api) for API callers.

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

## Staff role builder {#builder}

Give a patrol team player lookup and access to selected rules without direct ban commands. The example creates a standalone role. Its default `chat-*` includes `chat-spam` and any future rule starting with `chat-`. Enter an exact ID for just one rule. Separate entries with commas.

<ModerationBuilder mode="role" />

Save, run `tb reload` and [grant the role](#grant). With the defaults, use `lp user Alex permission set titanbans.role.patrol true` in the standalone console. If you set a custom `permission`, grant that node instead. Avoid granting two unrelated roles to the same person.

### Combining rules and scopes {#selectors}

| Goal | Builder settings |
| --- | --- |
| Allow every rule except cheating | Include `*` and exclude `cheating` |
| Manage selected survival servers | Include `server:survival-*` and exclude `server:survival-2` |
| Issue penalties for the entire survival group | Include `group:survival` and give the rule that same scope |
| Manage any individual backend | Include `server:*`. Network-wide rules require `network` |

`allowed-rules.exclude` takes precedence. Exact rule IDs must already exist. Quote wildcard selectors when editing YAML by hand. A group grant covers that group as a whole. To act on individual members, also include the relevant `server:` selectors. A server listed under `limits.scopes.exclude` also prevents issuing penalties for its parent groups or the whole network. Excluding a group excludes its members.

`protected: true` requires extra confirmation. Target rank checks still apply. Setting `max-duration: unlimited` removes the temporary duration cap. Permanent penalties also require `allow-permanent: true`. This role has no parent. When excluding a rule from an existing senior role, review its direct command permissions too.
