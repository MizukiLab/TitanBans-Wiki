# Placeholders in messages

Placeholders insert details from a case into a message or screen. TitanBans replaces each placeholder with the matching value when it displays the message.

## Case fields

| Variable | What the viewer sees |
|---|---|
| `case:player` | Player name |
| `case:code` | Case reference |
| `case:reason` | Reason in the viewer's language when available |
| `case:duration` | Duration or permanent |
| `case:scope` | Where the punishment applies |
| `case:rule` | Rule title, when applicable |

## Display a case code

The default `CaseMetadata` component in `config/ui/components/common.xml` already shows the case code. It uses this expression inside the line that displays the ID.

```xml
#<var name="case:code" />
```

For a case with code `7AB2CDE`, the player sees `#7AB2CDE`. The `#` is ordinary text. Only the code changes.

## Can I display my own fields?

A field like `meta:headline` reads a custom value [saved on the case](./cases). Use only public information. `meta:notes` is private and rejected in XML. Reload [message changes](./ui) with `tb reload`.

## Read raw case values {#fields}

Run `/tb case 7AB2CDE get case:status` with the actual case code. Timed penalties use `active` or `expired`. Permanent penalties use `permanent`. Revoked and voided cases use `revoked` and `voided`. Warnings and kicks use `recorded` with a `case:duration` of `once`.

Use `case:actor` for the issuer, `case:kind` for the penalty type, `case:id` for the internal ID and `case:locale` for the viewer’s language. The command checks shadow status, pending appeals and final denials when reading `case:appealable`. In notifications the same field reflects case and rule eligibility. Submitting an appeal also checks appeal history.
