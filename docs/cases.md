# Managing cases

Looking for a player's history? Type `/tb history River` with the player's name. If someone sent you a case number, look it up directly with `/tb case 7AB2CDE`. Replace `7AB2CDE` with the seven characters from their message.

A **case** is the record created when staff issue a punishment. Helpers can view ordinary cases. Moderators can lift a penalty early, and administrators can void mistakes. [Compare roles](./roles#actions).

## Find a player or case

Run `/titanbans lookup` in game. Enter a player name, a UUID or a case code such as `#7AB2CDE`.

![Minecraft lookup dialog with a search field and Search and Close buttons](/images/en/lookup.webp)

Choose **Search** to open the result. Use the player’s history to find the case code if you only know their name.

## Revoke or void?

| Situation | Action | Ladder impact |
|---|---|---|
| Valid penalty ending early | `revoke` | Incident still counts |
| Wrong target or duplicate | `void` | Removes this incident and recalculates later related cases |
| Give the player a fresh start | `ladder reset` | Keeps history and starts a new counting window for the rule |

Choose one of the following operations. Inspect the preview before confirming a void or a reset.

- `/titanbans case 7AB2CDE revoke Early release`
- `/titanbans case 7AB2CDE void Wrong player`
- `/titanbans ladder reset River chat-spam`

Revocation requires `punishments.revoke`, voiding requires `cases.void`, and resetting requires `admin.manage`. Case edits also need `lookup.case`.

## Amend duration and reason

Use `cases.amend`. Duration runs from the original issue time. A case issued at 14:00 and changed at 14:20 to 30 minutes ends at 14:30.

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason Repeated messages in public chat
```

## Add a private note

Use `/tb case 7AB2CDE note Reviewed replay` to record a detail for other staff. The note stays private. This requires `cases.add-note`.

::: details Optional · Attach a ticket number
Use `/tb case 7AB2CDE set meta:ticket "SUP-42"`. Keep the quotes around the ticket number. Use `/tb case 7AB2CDE get meta:ticket` to read it. Only store public information in fields used by [message templates](./placeholders).
:::


If a player disputes a case, [review their appeal](./appeals) using the same case code.
