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
