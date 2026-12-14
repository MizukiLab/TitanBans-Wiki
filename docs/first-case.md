# Your first case

Use two accounts on a staging server. Here `Alex` is the moderator and `River` is a regular player who has joined before. Omit the leading `/` in the console.

## Test a temporary mute

1. Give Alex the [moderator role](./roles). Send a message as River and confirm Alex receives it.
2. Run the first command as Alex and record the returned case code. Use the second to check active restrictions.

```text
/titanbans mute River 5m network Chat test
/titanbans check River
```

3. Send another message. River should see a mute notice and Alex should receive nothing. On a network, repeat on another backend.
4. Replace the sample code with yours. Revoke the mute and confirm that Alex can see the next message.

```text
/titanbans case 7AB2CDE revoke Test complete
/titanbans history River
```

## Try a rule

Run `/punish River`, select the conduct category and `chat-spam`, then review the target, scope, duration and reason. Cancel to preview only. Use `/punish River chat-spam` to go straight to confirmation.

![Confirm menu for River with the green confirmation block and a Cancel button](/images/en/confirm.webp)

Hover over the book to check the reason. The green block issues the penalty. For this walkthrough, use **Cancel** to leave without changing River’s record.

::: warning
Adding a reason after the rule can issue it immediately. Revoking a case preserves its ladder impact. For a mistake see [case corrections](./cases).
:::
