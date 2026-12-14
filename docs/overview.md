# How TitanBans works

TitanBans is a Minecraft moderation plugin for single servers and proxy networks. It handles warnings, kicks, mutes, bans, restrictions and appeals.

You want helpers to handle chat spam while moderators deal with cheating. You also want the same penalty for the same offense, whoever is on duty. TitanBans lets you make those decisions in advance.

- **Roles decide who can act.** Choose the rules a staff member may use, the players and servers they can moderate, and the longest penalty they can issue.
- **Rules decide what happens.** Set one penalty for every incident, or increase it for repeat offenses. Staff identify the violation and select the rule in game.

## What does this look like in game?

Alex is a **helper**. River floods chat. Alex opens `/punish River` and chooses **Conduct → Chat Spam**. With the default rules, TitanBans counts River’s previous spam incidents in the same scope over the past 30 days.

| River’s history | Penalty under the rule | What Alex can do |
| --- | --- | --- |
| No earlier incidents | 30-minute mute | Confirm or cancel |
| Two earlier incidents | 6-hour mute | Confirm or cancel |
| Six earlier incidents | The next mute lasts 3 days | Ask a moderator to handle it. Helpers have a 1-day limit. |

A role’s limit never shortens the rule. Alex also cannot use `/tb mute` to pick a different duration. A moderator can issue a mute directly.

## Can I allow a fixed ban without granting the ban command?

Yes. For example, give a patrol member one rule, **Server Advertising**, that always bans for one day. They can apply it through `/punish` without permission to choose an arbitrary ban length with `/tb ban`. [Set up this fixed ban](./fixed-ban) or [increase penalties for repeat offenses](./custom-rule).

## Where do I start?

1. **Owner** — [Install TitanBans](./quick-start), [assign staff roles](./roles) and [choose your rules](./rules). The defaults work immediately.
2. **Staff** — [Open the menu](./first-case), confirm the player and penalty, then [look up the case](./cases) by its seven-character code.
3. **Reviewers** — [Handle appeals](./appeals). End a valid penalty early or void a mistake so it no longer counts toward future penalties.
