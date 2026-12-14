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

## IP bans

```text
/tb banip River 1h Repeated spam
/tb banip 192.0.2.10 7d Repeated violations
/tb banip 2001:db8::1 permanent Repeated violations
/tb unbanip 192.0.2.10
```

Use an online player name or an exact IPv4 or IPv6 address. Include a duration or `permanent` and a reason. Save the reference from the confirmation. Run `/tb unbanip <reference>` even after the player disconnects.

These commands require `network` scope and the usual `punishments.ban` or `punishments.revoke` action. Role duration limits apply. To enable the shortcuts on an existing installation, add `banip` and `unbanip` to `commands.shortcuts` and restart.

::: warning Shared addresses
Check that your standalone server or proxy sees real client addresses first. A ban disconnects online players sharing the address and can affect other accounts. You cannot ban your own connection or the address of an online player who is protected or outside your authority. Protected accounts and those beyond the issuing role's reach are also exempt at login.
:::

Use an online name to keep addresses out of command logs. Affected players can see the reason. IP bans are separate from account cases and survive `/unban`. Keep a full database backup because case exports exclude IP bans.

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
