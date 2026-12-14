# Managing cases

A **case** records a punishment issued to a player. Each case has a seven-character code. Helpers can view ordinary cases, moderators can end penalties early, and administrators can void mistakes. [Compare staff roles](./roles#actions).

## Find a player or case

| What you have | Command | Result |
| --- | --- | --- |
| Player name | `/tb history River` | The player’s punishment history |
| Case code | `/tb case 7AB2CDE` | Details of that case |

Replace `River` or `7AB2CDE` with the player's name or the code from the punishment notice.

Run `/titanbans lookup` in game. Enter a player name, a UUID or a case code such as `#7AB2CDE`.

![Minecraft lookup dialog with a search field and Search and Close buttons](/images/en/lookup.webp)

Choose **Search** to open the result. Use the player’s history to find the case code if you only know their name.

## What can I do from chat?

Open a case from the history list. In this example, River has a one-day payment restriction. Staff can see the time left and use the buttons below the case to add a note, change the length or reason, or correct a mistake. Your role determines which actions are available.

![Case details in chat with remaining time and actions for the moderator](/images/en/case-actions.webp)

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
