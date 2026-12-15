<script setup>
import ModerationBuilder from './.vitepress/theme/ModerationBuilder.vue'
</script>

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

## Notification builder {#notifications}

Open `config/ui/notifications.xml` on your standalone server or proxy. For a message when a restricted action is blocked, choose **Action blocked** and replace the entire `<on-deny>…</on-deny>` block in `default-restrict`. The other examples replace matching blocks in `base-moderation`. Keep the surrounding profile, imports and other events. Save and run `tb reload`.

<ModerationBuilder mode="notification" />

| Event | Use in the default templates |
| --- | --- |
| `on-issue` | Notify staff of a new penalty. Mutes and warnings have separate player messages |
| `on-revoke` / `on-expire` | Notify staff when a penalty is lifted early or its expiry is processed |
| `on-appeal` | Notify staff of a submitted appeal. Only `staff` is supported |
| `on-deny` | Tell the player when a mute or gameplay restriction blocks an action. Automatic pickups and shadow restrictions stay silent |

The `audience` selects recipients. The builder keeps the default recipients, either the player (`subject`) or moderators (`staff`). For public announcements you can also choose players in the affected `scope` or across the `network`. Review [message fields](./placeholders) before publishing them. Staff can toggle personal alerts with `/alerts`.
