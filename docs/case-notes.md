# Notes & Custom Fields

Use notes for staff-only evidence. Use a custom field for a value that a message template might display, such as a public ticket number. Replace `7AB2CDE` with the [case code](./cases).

## Add a private note

Use `/tb case 7AB2CDE note Reviewed replay` to record a detail for other staff. The note stays private. This requires `cases.add-note`.

::: details Optional · Attach a ticket number
Use `/tb case 7AB2CDE set meta:ticket "SUP-42"`. Keep the quotes around the ticket number. Use `/tb case 7AB2CDE get meta:ticket` to read it. Only store public information in fields used by [message templates](./placeholders).
:::

If a player disputes a case, [review their appeal](./appeals) using the same case code.

Notes keep their author and time and cannot be edited. Add another note to correct an earlier one. Editing custom fields requires `cases.edit-metadata`.
