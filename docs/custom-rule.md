# Create a rule for advertising

Suppose you want staff to warn players the first time they advertise another server, then mute them for an hour if it happens again within 30 days.

This is an alternative to the [fixed advertising ban](./fixed-ban). Choose one policy. In this example moderators handle advertising unless you also allow helpers.

## 1. Add a rule to Conduct

Open `config/punishments.yml` on the standalone server or proxy. Paste the following **inside the existing `rules:` section**, aligned with `chat-spam`. Keep the other rules.

```yaml
  advertising:
    category: conduct
    reason: "Advertising another server"
    ladder-window: 30d
    ladder:
      1: warn
      2: mute 1h
```

The number is the first incident that uses a step. With these two steps, the third incident still gets one hour. Add `3: mute 1d` to make the third penalty longer. [How ladders work](./rules)

## 2. Choose who can use it

The bundled moderator role allows every rule. To include helpers, edit `roles.helper.allowed-rules.include` in `config/roles.yml` to read `[chat-spam, abuse, advertising]`. Keep any other entries you already use.

## 3. Name it in the menu

Add this under `rules:` in `locales/network/en_US.yml`. Use the same ID in other [translations](./ui).

```yaml
  advertising:
    name: 'Advertising'
    reason: 'Advertising another server'
```

Run `tb reload` in the console. Staff can now select **Conduct → Advertising** in the [menu](./first-case). Keep `advertising` as the rule ID if you rename the label later so past incidents still count.


In game, `/punish River advertising` opens the preview. If River already has one qualifying incident, the preview shows a one-hour mute. [Review the case after confirming](./cases).
