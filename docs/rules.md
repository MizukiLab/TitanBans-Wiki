# Rules and escalation

River has flooded chat twice this month. What happens next? With the default rule, the third incident in the same scope brings a six-hour mute. Preview it with `/punish River chat-spam` and choose **Cancel** to leave the record untouched.

[Create your own rule](./custom-rule) or change the existing ladder below.

In `config/punishments.yml`, `categories` organize the menu, `rules` define penalties and `defaults` supply shared values. Keep rule IDs stable so existing history remains associated.

## When does a penalty escalate?

The default `chat-spam` rule counts incidents for the same player, rule and scope over 30 days. It uses the highest threshold reached by the current incident.

| Incident | 1–2 | 3–4 | 5–6 | 7+ |
|---|---|---|---|---|
| Mute | 30 minutes | 6 hours | 1 day | 3 days |

## Warn on the first offense

Edit `chat-spam` inside the existing `rules` section. Keep the other rules and the `conduct` category. This example customizes the ladder.

```yaml
rules:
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

Save and run `titanbans reload` in the console. Use `show` for the thresholds and `status` for the player's next step.

```text
titanbans reload
titanbans ladder show chat-spam
titanbans ladder status River chat-spam
```

[Compare two more chat spam penalties](./examples#spam).

## Bundled rules

- `abuse` moves from a warning to temporary or permanent bans.
- `cheating` uses a 180-day window. Bans last 30 days, then 90 days, then permanently.
- `scam-trading` restricts trades, then payment permissions, then bans for seven days. See [restrictions](./restrictions).

For new rules, update [role allowlists](./roles) and [translations](./ui). Review [revocation, voiding and resets](./cases) before changing counts.
