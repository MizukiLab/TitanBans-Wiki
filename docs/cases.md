# Managing cases

Each case has a seven-character code. Replace `7AB2CDE` with the actual one. Use `/titanbans history River` to confirm the player, timestamp and case before opening the details.

```text
/titanbans lookup #7AB2CDE
/titanbans case 7AB2CDE
/titanbans case 7AB2CDE get case:status
```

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

```text
/titanbans case 7AB2CDE revoke Early release
/titanbans case 7AB2CDE void Wrong player
/titanbans ladder reset River chat-spam
```

Revocation requires `punishments.revoke`, voiding requires `cases.void`, and resetting requires `admin.manage`. Case edits also need `lookup.case`.

## Amend duration and reason

Use `cases.amend`. Duration runs from the original issue time. A case issued at 14:00 and changed at 14:20 to 30 minutes ends at 14:30.

```text
/titanbans case 7AB2CDE set case:duration 30m
/titanbans case 7AB2CDE set case:reason Repeated messages in public chat
```

## Staff notes and ticket IDs

Staff notes require `cases.add-note` and stay private. Custom fields take JSON values and require `cases.edit-metadata` to edit. Quote strings.

```text
/titanbans case 7AB2CDE note Reviewed replay
/titanbans case 7AB2CDE set meta:ticket "SUP-42"
/titanbans case 7AB2CDE get meta:ticket
/titanbans case 7AB2CDE remove meta:ticket
```

Use `/titanbans case 7AB2CDE at <playerRevision> note Reviewed` during concurrent reviews. Reopen changed records before editing. Administrators can find the revision with `/titanbans case 7AB2CDE debug`.
