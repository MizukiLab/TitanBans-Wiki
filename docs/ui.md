# Languages and dialogs

TitanBans uses language files for rule names and reasons, and XML templates for notifications and punishment screens. Edit these files on the [standalone server or proxy](./configuration).

## How do I change the language?

Edit `config/network.yml` on the standalone server or proxy to set the default language and time zone. Keep the other keys.

```yaml
default-locale: en_US
time-zone: UTC
```

The `locales/network/zh_CN.yml` and `en_US.yml` files translate categories, rules and reasons. Match the IDs in `punishments.yml`. For example, edit this entry to change the English rule label.

```yaml
rules:
  chat-spam:
    name: 'Chat spam'
    reason: 'Repeated messages or flooding'
```

Run `titanbans reload`, switch client languages and reopen `/punish River` to check the label. Preserve command keywords, placeholders and rule IDs.

## Menus, dialogs and notifications

- `/punish` uses inventory menus for categories and rules. Native dialogs support editing reasons, submitting appeals and acknowledging warnings.
- See [Java client requirements](./compatibility) and [Bedrock forms](./geyser). Older clients and consoles may see chat prompts. Check [transport availability](./messaging) on networks.
- XML under `config/ui/screens/` defines ban, kick and restriction screens. Shared components live in `config/ui/components/common.xml` and notifications in `config/ui/notifications.xml`.

Back up files before editing. Keep shadow connection messages generic and private notes out of player-facing text.

[Browse placeholders for case details and reasons](./placeholders).
