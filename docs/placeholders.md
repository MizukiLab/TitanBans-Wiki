# Placeholders in messages

Want players to include a case number in their appeal? Add it to a line in the appropriate XML screen under `config/ui/screens/`.

```xml
<line><text>Appealing this decision? Quote #</text><var name="case:code" /></line>
```

The code contains seven characters. The `#` above is part of the text. Use these fields in templates with a case available.

| Variable | What the viewer sees |
|---|---|
| `case:player` | Player name |
| `case:code` | Case reference |
| `case:reason` | Reason in the viewer's language when available |
| `case:duration` | Duration or permanent |
| `case:scope` | Where the punishment applies |
| `case:rule` | Rule title, when applicable |

## Can I display my own fields?

A field like `meta:headline` reads a custom value [saved on the case](./cases). Use only public information. `meta:notes` is private and rejected in XML. Reload [message changes](./ui) with `tb reload`.
