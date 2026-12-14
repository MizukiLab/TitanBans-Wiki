# Shadow punishments

Use a shadow punishment when the case itself should stay hidden from the affected player. For a warning that the player must acknowledge or a penalty they can appeal, use an ordinary visible case.

## What changes for the player?

| Action | Effect |
|---|---|
| Shadow mute | The sender sees their message. Other players do not receive it on the affected channels. |
| Shadow ban or kick | The player sees a generic connection message instead of the case details. A kick disconnects once. A ban continues to apply. |
| Shadow warning | Staff can record an incident without an acknowledgement prompt. [How visible warnings work](./warnings). |
| Rule with a permission or custom action restriction | The restriction still applies. The other plugin controls what the player sees if an action fails. A hidden case cannot guarantee that a missing permission goes unnoticed. |

## Issue a shadow punishment

Use the shadow toggle on the confirmation screen or put `--shadow` before the reason. Each line is a separate example. A rule without a reason opens a preview. Direct commands may apply immediately.

```text
/punish River chat-spam --shadow
/tb mute River 5m --shadow Repeated spam
/tb warn River --shadow Staff observation
/tb kick River --shadow Disruption
/tb ban River 1d --shadow Repeated harassment
```

The [role](./roles#actions) needs both `punishments.shadow` and `lookup.shadow` in addition to the underlying action. IP bans have separate commands and do not accept this flag.

## Who can find the case?

Authorized staff can use `/tb history River` and `/tb case 7AB2CDE`. The affected player cannot see their own hidden case or appeal it. Shadow cases issued under a rule still count toward that rule. A regular mute takes priority over a shadow mute on the same channel.

To stop an active penalty, replace the code in `/tb case 7AB2CDE revoke Resolved`. For a duplicate or mistake, see [case corrections](./cases). Custom chat or trade plugins should handle [shadow results](./api) without exposing case details.
