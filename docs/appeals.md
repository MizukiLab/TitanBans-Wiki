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

## What does a review look like?

When River appeals, staff with alerts enabled see the case code in chat.

![Appeal alert for River in Minecraft chat](/images/en/appeal-notice.webp)

Open the case to read River’s explanation. In this example, River paid twice for the same order. Check the trade log before choosing a decision.

![River’s appeal and the four decisions in the review dialog](/images/en/review.webp)

If the payment restriction was a mistake, select **Accept · Void**, enter a reply and check which later cases will change. Tick the confirmation box and choose **Save decision**.

![Confirmation of the reply and the number of affected later cases](/images/en/confirm-void.webp)

## What if two moderators review the same appeal?

The first decision saved takes effect. If the other reviewer submits from an outdated dialog, TitanBans rejects that submission to preserve the first decision and reply. Reopen the case to see the result.

## How do I shorten a one-hour mute to ten minutes?

```text
/titanbans appeals 7AB2CDE duration 10m First offense, reduced after review
/titanbans check River
```

Check the queue and the player's current status. Refresh the case if someone else handled it. For errors, review [how voiding affects later cases](./cases).

## What if the player logs out?

The decision is saved. If the player is offline when staff finish reviewing, the result waits for their next login. A player who cannot join because of a network ban needs a separate way to contact your team.

Revoked, voided and [shadow cases](./shadow) cannot be appealed. A player cannot open a second appeal while the first is pending. To disable appeals for a rule, set `appealable: false` on that rule in `config/punishments.yml` and reload.
