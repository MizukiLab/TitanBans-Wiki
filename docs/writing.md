# Signs & Books

If someone is handing out books with server ads, block signing. Players can still edit drafts. For ads on signs, also select **Edit signs**. These actions leave ordinary chat open.

| Choose in the builder | Effect | Action ID |
| --- | --- | --- |
| Signs & books → Edit signs | Block writing on new or existing signs | `titanbans:sign-write` |
| Signs & books → Edit or sign books / Sign books only | Block both changes or allow drafts while preventing signing | `titanbans:book-write` / `titanbans:book-sign` |

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Example · Advertising in writing {#example}

This rule stops new edits and signatures for a day. Staff still have to remove existing ads. For chat, see [channel mutes](./restrictions#channels).

Add this under `rules:` in `config/punishments.yml`.

```yaml
  written-ads:
    category: conduct
    reason: "Advertising on signs or in signed books"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 1d (actions=[titanbans:sign-write, titanbans:book-sign])
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  written-ads:
    name: "Written advertising"
    reason: "Advertising on signs or in signed books"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River written-ads` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.
