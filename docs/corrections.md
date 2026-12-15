# Revoke, Void & Reset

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

Before committing a void, [review the recalculation](./recalculation).

## Amend duration and reason

Use `cases.amend`. Duration runs from the original issue time. A case issued at 14:00 and changed at 14:20 to 30 minutes ends at 14:30.

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason Repeated messages in public chat
```
