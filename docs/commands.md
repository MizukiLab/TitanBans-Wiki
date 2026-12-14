# Command reference

Run `/titanbans` or `/tb` for help. Both names support every subcommand, including `/tb history River`. Use `/punish River` to open the moderation menu.

Use `/` in game and omit it in the console. Angle brackets mark required values and square brackets mark optional ones. Omit the brackets when typing. The permission column lists [role actions](./roles). Assign the corresponding role node to staff.

## Issue a rule

| Usage | Result |
|---|---|
| `/punish <player>` | Open the player overview and categories |
| `/punish <player> <rule>` | Preview the next step and confirm |
| `/punish <player> <rule> <reason...>` | Issue with a custom reason. Protected targets require confirmation |

Requires `punishments.issue-rule` and access to the rule. To check the next penalty without issuing it, use `/titanbans ladder status River chat-spam`.

## Direct actions

| Usage | Role action |
|---|---|
| `/titanbans ban <player> [duration] [scope] <reason...>` | `punishments.ban` |
| `/titanbans mute <player> [duration] [scope] <reason...>` | `punishments.mute` |
| `/titanbans warn <player> <reason...>` | `punishments.warn` |
| `/titanbans kick <player> <reason...>` | `punishments.kick` |
| `/titanbans unban <player> [reason...]` | `punishments.revoke` |
| `/titanbans unmute <player> [reason...]` | `punishments.revoke` |

::: warning
Omitting the duration on a ban or mute requests a permanent penalty. Specify `30m`, `6h` or `7d` for a temporary case. The default scope is `network`.
:::

```text
/titanbans mute River 30m network Repeated messages
/titanbans warn River --note "Reviewed ticket 42" Please keep chat respectful
/titanbans ban River 7d server:survival-1 Griefing
```

The last example is network-only. Place options before the reason. Bans, mutes and warnings can include `--meta {"ticket":"SUP-42"}`. Kicks take no attachments.

### Shadow cases

Add `--shadow` with both `punishments.shadow` and `lookup.shadow`. Shadow-muted chat appears only to its sender. Shadow bans and kicks show a generic connection message. The player cannot see the case, which still counts toward escalation.

## Lookups and review

| Usage | Purpose | Role action |
|---|---|---|
| `/titanbans lookup [player/UUID/#code]` | Search players or cases | `lookup.player` / `lookup.case` |
| `/titanbans history <player> [page]` | Case history | `lookup.history` |
| `/titanbans check <player> [server]` | Effective restrictions | `lookup.player` |
| `/titanbans case <code>` | [Inspect or edit a case](./cases) | `lookup.case` |
| `/titanbans ladder show <rule>` | Rule thresholds | `punishments.issue-rule` |
| `/titanbans ladder status <player> [rule]` | Next penalty | `lookup.player` |
| `/appeal [code text...]` | [Appeal](./appeals) | Case owner |
| `/titanbans appeals [code]` | Queue and review | `appeals.review` |
| `/alerts [on/off]` | Session alerts | `personal.alerts` |

## Administration

Use `titanbans setup` in the console to validate configuration. `titanbans health` and `titanbans reload` require `admin.manage`. See [case corrections](./cases) for ladder resets and [migration](./migration) for console-only `titanbans export` and `titanbans import`.

If another plugin owns `/ban`, use `/titanbans ban`. Restart after editing `commands.shortcuts`.
