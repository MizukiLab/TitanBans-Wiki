# Appeals and reviews

Players submit an appeal about their own [case](./cases). A moderator or administrator reviews it. Replace `7AB2CDE` below with the case code from the punishment notice.

## How do I appeal?

Run `/appeal` while connected, select your case and describe when it happened, what happened and what staff should check. If you know the case code, submit a message of 1–512 characters directly.

```text
/appeal 7AB2CDE Please review the lobby chat at 14:05.
```

If the case is missing, check ownership, rule eligibility, pending reviews and final decisions. Shadow cases stay hidden. If a network ban prevents login, use the server's published external appeal process.

## How do staff review an appeal?

1. With `appeals.review`, open the queue using `/titanbans appeals`.
2. Run `/titanbans appeals 7AB2CDE` to compare the case and the player's statement. Review the evidence and select one decision below.
3. Enter a reason suitable for the player. If the dialog requests confirmation, select the checkbox before submitting.

| Decision | Effect |
|---|---|
| `void` | Accept and void the case |
| `duration 10m` | Accept and reduce total duration to ten minutes |
| `deny` | Deny and allow a future appeal |
| `deny-final` | Deny and close appeals for this case |

## Example: shorten a one-hour mute to ten minutes

```text
/titanbans appeals 7AB2CDE duration 10m First offense, reduced after review
/titanbans check River
```

Check the queue and the player's current status. Refresh the case if someone else handled it. For errors, review [how voiding affects later cases](./cases).
