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

## Issue a rule

| Usage | Result |
|---|---|
| `/punish <player>` | Open the player overview and categories |
| `/punish <player> <rule>` | Preview the next step and confirm |
| `/punish <player> <rule> <reason...>` | Issue with a custom reason. Protected targets require confirmation |

Requires `punishments.issue-rule` and access to the rule. To check the next penalty without issuing it, use `/titanbans ladder status River chat-spam`.

## Bans and unbans {#bans}

**Include a duration for a temporary ban.** Leaving it out requests a permanent ban. Choose one example.

| What you want to do | Command |
|---|---|
| Ban River for a week | `/tb ban River 7d Griefing` |
| Keep River out of Survival only | `/tb ban River 7d server:survival-1 Griefing` |
| Request a permanent ban | `/tb ban River permanent Repeated cheating` |
| Lift an account ban | `/tb unban River Appeal accepted` |

The second example needs a backend called `survival-1`. River can still play in the lobby if no other case blocks access. [Check the scope](./scopes) if the player can join somewhere unexpected.

## Mutes {#mutes}

Use `/tb mute River 30m Repeated messages` to block public chat for half an hour. A missing duration requests a permanent mute. To end it early, run `/tb unmute River Chat resolved`. If several mutes apply, [identify the exact case](./cases) first.

Still seeing private messages? Check [channel settings](./restrictions). To let the server decide the duration, use the [rule menu](./first-case).

## Warnings and kicks {#warnings}

- `/tb warn River Please stop flooding chat` records a warning that River must acknowledge.
- `/tb kick River Please change your nickname` disconnects River once. They can reconnect immediately if no ban applies.

## Flags and durations {#flags}

Use one duration token. `30m` means half an hour, `1d12h` means 36 hours and `1w` means seven days. Units are `ms`, `s`, `m`, `h`, `d` and `w`. Your [role](./roles) sets the maximum. The default scope is `network`.

::: details Optional · Staff notes and extra flags
Put flags before the reason. For example, `/tb warn River --note "Reviewed ticket 42" Please keep chat respectful` saves a private note. A ban, mute or warning can also carry `--meta {"ticket":"SUP-42"}`. Kicks take no attachments. Read about [shadow punishments](./shadow) before using `--shadow`.
:::

## IP bans

`/tb banip River 1h Repeated spam` can disconnect other players at the same address. [Read the shared address warning and removal steps](./ip-bans) first.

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

## Administration {#admin}

Use `titanbans setup` in the console to validate configuration. `titanbans health` and `titanbans reload` require `admin.manage`. See [case corrections](./cases) for ladder resets and [migration](./migration) for console-only `titanbans export` and `titanbans import`.

If another plugin owns `/ban`, use `/titanbans ban`. Restart after editing `commands.shortcuts`.
