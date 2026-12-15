<script setup>
import ModerationBuilder from './.vitepress/theme/ModerationBuilder.vue'
</script>

# Fixed and escalating penalties

When staff select a rule in `/punish`, TitanBans uses the penalty you set for that violation. A [role](./roles) controls who can use the rule. The default rules are ready to use.

A **fixed penalty** stays the same each time a player breaks a rule. An **escalating penalty** increases as the player repeats the same offense within a set period.

## What comes with TitanBans? {#defaults}

Use `/punish River` and choose a rule. Each row below also gives the shortcut to its preview. Replace `River` with the player’s name. Leave off any extra reason to stay on the preview screen.

| Rule | Preview command | Default penalty |
| --- | --- | --- |
| Chat Spam | `/punish River chat-spam` | Mute for 30 minutes, 6 hours, 1 day or 3 days |
| Harassment and Abuse | `/punish River abuse` | Warn, then ban for 1 day, 7 days or permanently |
| Cheating | `/punish River cheating` | Ban for 30 days, 90 days or permanently |
| Trade Scams | `/punish River scam-trading` | [Restrict trading](./restrictions) for 3 days, restrict trading and payments for 30 days, then ban for 7 days |

Helpers have access to the first two rules up to one day. Moderators have all four up to 30 days. Administrators can also issue longer or permanent penalties.

## How does TitanBans choose the duration? {#ladder}

TitanBans counts incidents for the same player, rule and [scope](./scopes). The default window is 30 days, except for Cheating, which counts 180 days. A spam incident never increases a cheating penalty.

| Current incident | 1–2 | 3–4 | 5–6 | 7+ |
| --- | --- | --- | --- | --- |
| Chat Spam | Mute 30 min | Mute 6 hr | Mute 1 day | Mute 3 days |
| Harassment and Abuse | Warn | Ban 1 day | Ban 7 days | Permanent ban |

If River has two previous spam incidents in the last 30 days, the next one is number three. Enter `/tb ladder status River chat-spam` to see the six-hour mute without applying it.

## Choose a policy for a new rule

For example, if your server prohibits advertising, choose one of these policies.

- [Fixed ban](./fixed-ban) — ban for one day every time. You can let staff apply this rule without granting direct ban access.
- [Escalating penalty](./custom-rule) — warn the first time, then mute for one hour if the player advertises again within 30 days.

## Change the first spam penalty to a warning {#edit}

Open `config/punishments.yml` on the standalone server or proxy. Replace only `chat-spam` under the existing `rules:` with this block. Keep the other rules and the `conduct` category. This example customizes the ladder.

```yaml
  chat-spam:
    category: conduct
    reason: "Repeated messages"
    ladder-window: 30d
    ladder:
      1: warn
      2: mute 30m
      3: mute 6h
      5: mute 1d
```

Each number in `ladder` starts a new step. Here, incident four still gets six hours because the next step starts at five. Save and run `titanbans reload` in the console. Use `show` for the thresholds and `status` for the player's next step.

```text
titanbans reload
titanbans ladder show chat-spam
titanbans ladder status River chat-spam
```

[Compare two more chat spam penalties](./examples#spam).

## Escalation builder {#builder}

For advertising, start with a warning, mute public chat next, include private messages on the third incident and ban from the fourth. You can skip counts. The highest threshold reached applies. Keep just one step for a fixed penalty. For items, ranked play or trades, use the [action rule builder](./action-restrictions#builder).

<ModerationBuilder mode="ladder" />

`channels=["public", "private"]` overrides the mute channels for that step. [Map private commands](./restrictions#channels) on each server. Save, [set a menu name and grant access](./custom-rule), then run `tb reload`. View the ladder with `/tb ladder show advertising`, using your own rule ID.

### Can each step give a different reason? {#step-options}

Yes. Leave a step reason blank to use the rule reason. When step two has its own reason, add a translation under the existing `rules:` in `locales/network/en_US.yml`. The number in `step-reasons` matches the starting incident count.


```yaml
  advertising:
    name: "Advertising"
    reason: "Advertising another server"
    step-reasons:
      2: "Repeated advertising"
```

These two example lines go under `ladder:`. The second step supplies a `meta:headline` for [notifications](./placeholders). The fourth disconnects an online player for a scoped ban. Keep the outer single quotes around a value containing a colon followed by a space. Put confidential information in private notes.

```yaml
      2: 'mute 1h (channels=[public], reason="Repeated advertising", meta={headline: "Chat paused"})'
      4: ban 7d (eviction=disconnect)
```
