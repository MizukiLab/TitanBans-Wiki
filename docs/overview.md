# How TitanBans works

TitanBans is a Minecraft moderation plugin for single servers and proxy networks. It handles warnings, kicks, mutes, bans, restrictions and appeals.

- **Roles decide who can act.** Choose the rules a staff member may use, the players and servers they can moderate, and the longest penalty they can issue.
- **Rules decide what happens.** Set one penalty for every incident, or increase it for repeat offenses. Staff identify the violation and select the rule in game.

## Can players keep playing?

Staff can apply a temporary restriction to one player in the punishment menu. The player keeps access to everything outside the restriction.

- [Protect animals](./animals) while allowing feeding and shearing.
- [Block diamond withdrawals](./containers) while allowing deposits and other supplies.
- [Pause PvP](./combat#example) for an hour, add a pearl restriction next time and escalate to a ban for repeated incidents.
- [Suspend payments](./combined#example) while leaving chat and building open. Payment restrictions depend on the permissions checked by your economy plugin.

These are examples you can add to your server. [See the built-in rules](./rules#defaults) or [copy a rule and its menu text](./recipes).

## How a helper handles chat spam

Alex is a **helper**. River floods chat. Alex opens `/punish River` and chooses **Conduct → Chat Spam**. With the default rules, TitanBans counts River’s previous spam incidents in the same scope over the past 30 days.

| River’s history | Penalty under the rule | What Alex can do |
| --- | --- | --- |
| No earlier incidents | 30-minute mute | Confirm or cancel |
| Two earlier incidents | 6-hour mute | Confirm or cancel |
| Six earlier incidents | The next mute lasts 3 days | Ask a moderator to handle it. Helpers have a 1-day limit. |

A role’s limit never shortens the rule. Alex also cannot use `/tb mute` to pick a different duration. A moderator can issue a mute directly.

## Can I allow a fixed ban without granting the ban command?

Yes. For example, give a patrol member one rule, **Server Advertising**, that always bans for one day. They can apply it through `/punish` without permission to choose an arbitrary ban length with `/tb ban`. [Set up this fixed ban](./fixed-ban) or [increase penalties for repeat offenses](./custom-rule).

## What if staff record the same incident twice?

A duplicate spam case can turn the next 30-minute mute into a six-hour mute. [Void the duplicate](./corrections) and TitanBans recalculates later penalties. If the player [appeals in game](./appeals), the reviewer can see how many later cases would change before confirming.

## Find a feature {#features}

| What do you want to do? | Open this guide |
|---|---|
| Moderate a player | [Punishment menu](./first-case), [ban or unban](./commands#bans), [IP bans](./ip-bans), [mute or unmute](./commands#mutes), [warn or kick](./commands#warnings) |
| Follow up on a warning | [Acknowledgement time and pending warnings](./warnings), [shadow punishments](./shadow) |
| Delegate a rule | [Roles and target protection](./roles), [fixed bans](./fixed-ban), [escalation and counting windows](./custom-rule), [rule status and resets](./commands#ladder) |
| Restrict gameplay | [Action rule builder](./action-restrictions#builder), [animals](./animals), [PvP](./combat), [redstone](./redstone), [item clicks](./items), [chests](./containers), [worlds](./movement), [writing](./writing) |
| Limit specific actions | [Ranked play and overlapping restrictions](./plugin-permissions), [channel mutes](./restrictions#channels), [shadow mutes](./shadow), [private messages](./restrictions), [LuckPerms nodes and trade actions](./restrictions#permissions), [server groups and scopes](./scopes) |
| Investigate and correct a case | [Search, history and staff alerts](./commands#lookup), [notes and fields](./case-notes), [revocation](./corrections), [automatic corrections](./recalculation), [appeals and replies](./appeals) |
| Customize player screens | [Languages, dialogs and XML](./ui), [placeholders](./placeholders), [Bedrock forms](./geyser) |
| Run the server | [Installation](./installation), [configuration builder](./builder), [storage](./databases), [messaging](./messaging), [health and reload](./commands#admin), [migration](./migration) |
| Connect another plugin | [Java API](./api) · [Rule previews and events](./events) |

For exact syntax and role actions see the [command reference](./commands).

## Where do I start?

1. **Owner** — [Install TitanBans](./quick-start), [assign staff roles](./roles) and [choose your rules](./rules). The defaults work immediately.
2. **Staff** — [Open the menu](./first-case), confirm the player and penalty, then [look up the case](./cases) by its seven-character code.
3. **Reviewers** — [Handle appeals](./appeals). End a valid penalty early or void a mistake so it no longer counts toward future penalties.
