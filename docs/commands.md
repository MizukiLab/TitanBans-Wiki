# Command reference

**Use a preset rule** with `/punish River`. Select the rule in the [menu](./first-case), then confirm or cancel. To preview Chat Spam directly, enter `/punish River chat-spam` without a reason.

**Choose the penalty yourself** with the commands below. The default [moderator role](./roles) can use them. Ban, mute and warning commands can take effect immediately. Replace `River` with the player’s name. In the console, omit the slash.

| I want to… | Use |
|---|---|
| [Ban for a week](#bans) | `/tb ban River 7d Griefing` |
| Lift a ban | `/tb unban River Appeal accepted` |
| [Mute for 30 minutes](#mutes) | `/tb mute River 30m Spam` |
| Let someone speak again | `/tb unmute River Resolved` |
| [Warn a player](#warnings) | `/tb warn River Please stop spamming` |
| See past actions | `/tb history River` |

`/tb` is short for `/titanbans`. In the reference below, replace required values in `< >` and leave out optional ones in `[ ]`. Don't type the brackets. See [permissions](./roles) for the staff roles.

## Help and shortcuts {#help}

Use `/tb`, `/titanbans` or `/tb help` to see commands available to you. The examples use `/tb`. You can always spell it out as `/titanbans`.

The default shortcuts are `/ban`, `/banip`, `/unban`, `/unbanip`, `/mute`, `/unmute`, `/warn`, `/kick`, `/lookup`, `/history`, `/case`. If a name conflicts, use the full command, such as `/tb ban`. Change `commands.shortcuts` in the command host’s `server.yml` or `node.yml` and restart.

Run `/punish`, `/appeal` and `/alerts` as separate commands. The action names below belong in [roles.yml](./roles#actions).

## Issue a rule {#rules}

Issuing a rule requires `punishments.issue-rule` and access to that rule. A role with only `lookup.player` can inspect the player. Use a [restriction rule](./restrictions#permissions) to suspend permissions. There is no `/tb restrict` command.

| Usage | Result |
|---|---|
| `/punish <player>` | Open the player overview and categories |
| `/punish <player> <rule>` | Preview the next step and confirm |
| `/punish <player> <rule> <reason...>` | Issue with a custom reason. Protected targets require confirmation |

To check the next penalty without issuing it, use `/titanbans ladder status River chat-spam`.

## Bans and unbans {#bans}

- `/tb ban <player> [duration] [scope] [--shadow] <reason>` · `punishments.ban`
- `/tb unban <player> [reason]` · `punishments.revoke`

**Include a duration for a temporary ban.** Leaving it out requests a permanent ban. Choose one example.

| What you want to do | Command |
|---|---|
| Ban River for a week | `/tb ban River 7d Griefing` |
| Keep River out of Survival only | `/tb ban River 7d server:survival-1 Griefing` |
| Request a permanent ban | `/tb ban River permanent Repeated cheating` |
| Lift an account ban | `/tb unban River Appeal accepted` |

The second example needs a backend called `survival-1`. River can still play in the lobby if no other case blocks access. [Check the scope](./scopes) if the player can join somewhere unexpected.

## Mutes {#mutes}

- `/tb mute <player> [duration] [scope] [--shadow] <reason>` · `punishments.mute`
- `/tb unmute <player> [reason]` · `punishments.revoke`

Use `/tb mute River 30m Repeated messages` to block public chat for half an hour. A missing duration requests a permanent mute. To end it early, run `/tb unmute River Chat resolved`. If several mutes apply, [identify the exact case](./cases) first.

Still seeing private messages? Check [channel settings](./restrictions). To let the server decide the duration, use the [rule menu](./first-case).

## Warnings and kicks {#warnings}

- `/tb warn <player> [--shadow] <reason>` · `punishments.warn`
- `/tb kick <player> [--shadow] <reason>` · `punishments.kick`

Check [warning acknowledgements](./warnings) for the recorded time or see [shadow punishments](./shadow) to record a warning without prompting the player.

- `/tb warn River Please stop flooding chat` records a warning that River must acknowledge.
- `/tb kick River Please change your nickname` disconnects River once. They can reconnect immediately if no ban applies.

## Flags and durations {#flags}

Use one duration token. `30m` means half an hour, `1d12h` means 36 hours and `1w` means seven days. Units are `ms`, `s`, `m`, `h`, `d` and `w`. Your [role](./roles) sets the maximum. The default scope is `network`.

::: details Optional · Staff notes and extra flags
Put flags before the reason. For example, `/tb warn River --note "Reviewed ticket 42" Please keep chat respectful` saves a private note. A ban, mute or warning can also carry `--meta {"ticket":"SUP-42"}`. Kicks take no attachments. Read about [shadow punishments](./shadow) before using `--shadow`.
:::

Use `network`, `group:survival` or `server:survival-1` for [scope](./scopes). Use `permanent` for an indefinite ban or mute. Put `--` before a reason if its first word looks like a duration or option.

You can attach a quoted `--note` and a JSON object with `--meta` to a rule, ban, mute or warning. You can also use them with `unban` and `unmute`. Keep private information in notes. Templates can display custom fields.

```text
/tb mute River 30m --note "Reviewed chat log" --meta {"ticket":"SUP-42"} Spam
```

## IP bans {#ip}

An [IP ban](./ip-bans) affects the entire network and may affect other accounts at the same address. Use an online name or exact IPv4 or IPv6 address. Save the IP ban ID from the confirmation. It differs from a seven-character case code.

- `/tb banip <target> <duration> <reason>` · `punishments.ban` · Use a duration or `permanent`.
- `/tb unbanip <address-or-id>` · `punishments.revoke`

```text
/tb banip River 1h Repeated spam
```

## Lookup and alerts {#lookup}

| Command | What it does | Access |
|---|---|---|
| `/tb lookup` | Open the search dialog. | `lookup.player` / `lookup.case` |
| `/tb lookup <query>` | Search by name or UUID, or use a code like `#7AB2CDE`. | `lookup.player` / `lookup.case` |
| `/tb history <player> [page]` | Read visible cases, 20 per page starting at 1. | `lookup.history` |
| `/tb check <player> [server]` | Check active restrictions here or on a named server. | `lookup.player` |
| `/alerts` | Toggle your alerts for this session. | `personal.alerts` |
| `/alerts on` · `/alerts off` | Turn alerts on or off in game. | `personal.alerts` |

## Case details, edits and notes {#cases}

Start with `/tb history River`. Replace `<code>` with a code from the list. All of these commands require `lookup.case` plus any extra action shown below. [When to revoke or void](./cases).

| Command | What it does | Access |
|---|---|---|
| `/tb case <code>` | Show details, including a warning’s acknowledgement status. | `lookup.case` |
| `/tb case <code> debug` | Show diagnostic details to an administrator. | `admin.manage` |
| `/tb case <code> get <field>` | Read a field such as `case:status`, `meta:ticket` or `meta:notes`. | `lookup.case` |
| `/tb case <code> note <text>` | Append a private note with author and time. | `cases.add-note` |
| `/tb case <code> set meta:<key> <json>` | Create or update a custom field. Quote JSON strings. | `cases.edit-metadata` |
| `/tb case <code> remove meta:<key>` | Delete one custom field. | `cases.edit-metadata` |
| `/tb case <code> set case:reason <text>` | Change the reason. | `cases.amend` |
| `/tb case <code> set case:duration <duration>` | Set the total duration from the original issue time. | `cases.amend` |
| `/tb case <code> revoke [reason]` | End a valid penalty early and keep the strike. | `punishments.revoke` |
| `/tb case <code> void <reason>` | Preview and confirm a correction to the case and later penalties. | `cases.void` |

```text
/tb case 7AB2CDE note Reviewed the trade log
/tb case 7AB2CDE get meta:notes
/tb case 7AB2CDE set meta:ticket "SUP-42"
/tb case 7AB2CDE get meta:ticket
```

Use the `note` command to append notes. You cannot overwrite or remove `meta:notes`. For built-in values, try `case:id`, `case:code`, `case:player`, `case:actor`, `case:kind`, `case:scope`, `case:reason`, `case:duration`, `case:rule`, `case:status`, `case:locale` and `case:appealable`.

## Rule progression {#ladder}

| Command | What it does | Access |
|---|---|---|
| `/tb ladder show <rule>` | Show every threshold for a rule. | `punishments.issue-rule` |
| `/tb ladder status <player> [rule]` | See counts and next penalties for one or all visible rules. | `lookup.player` |
| `/tb ladder reset <player> <rule>` | Preview a fresh count. Confirm to keep history and restart counting. | `admin.manage` |

For example, run `/tb ladder status River chat-spam` before deciding whether to apply the [spam rule](./rules#defaults).

## Appeals and decisions {#appeals}

Players can open `/appeal` in game or submit `/appeal <code> <text>` about their own eligible case. A code alone lists eligible cases. See [appeal eligibility](./appeals). Staff need `appeals.review` for the following commands.

- `/tb appeals` · Open the queue.
- `/tb appeals <code>` · Read the case and statement.
- `/tb appeals <code> void <reason>` · Accept and void the case.
- `/tb appeals <code> duration <duration> <reason>` · Accept and shorten the total duration.
- `/tb appeals <code> deny <reason>` · Deny and allow a later appeal.
- `/tb appeals <code> deny-final <reason>` · Deny and close appeals for this case.

## Administration {#admin}

| Command | What it does | Access |
|---|---|---|
| `/tb health` | Show service status. | `admin.manage` |
| `/tb reload` | Reload [rules, roles, languages and layouts](./configuration). | `admin.manage` |
| `titanbans setup` | Check setup and initialize storage. | Console |
| `titanbans export <file>` | Export a TitanBans case archive. | Console |
| `titanbans import <file>` | Import a TitanBans archive into an empty destination. | Console |

Case exports exclude IP bans. Back up your database before following the [migration guide](./migration).

::: details Why does a clickable command contain extra arguments?
Chat buttons can generate `/punish menu <menuId> <item>` or `/punish menu <menuId> reason [text]`. Case and appeal buttons can add `at <revision>` after the case code to check that you are acting on the same record. If a button expires or another staff member changes the case, reopen the menu or case.
:::
