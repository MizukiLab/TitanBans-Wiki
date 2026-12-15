# Plugin Permissions

In the [action rule builder](./action-restrictions#builder), select **Plugin permissions** and enter the LuckPerms nodes the plugin checks, such as `essentials.pay`. Separate multiple nodes with commas. Select **Villager trades** as well to make both restrictions expire with the same case.

Start with the plugin that handles the action. Check its permissions list to see whether it checks the two activities separately. If a single permission controls both, suspending it affects both.

| Pause this activity | Leave this available |
| --- | --- |
| Joining ranked matches | Casual matches and practice |
| Listing items at auction | Buying and bidding |
| Sending payments | Receiving money |
| Inviting guild members | Guild chat and existing membership |
| Sending teleport requests | Accepting incoming requests |
| Setting new homes | Returning to saved homes |

For a complete example, follow [Suspend a payment permission for one day](./restrictions#permissions). Replace the payment permission with the one your plugin checks. The restriction takes effect the next time the plugin checks access.

**What if the plugin has no separate permission?** Some shops check TitanBans directly before completing a trade. Ask the plugin author whether it supports [TitanBans action checks](./api). For chat, you can [mute specific channels](./restrictions#channels) directly.

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Example · Ranked suspension {#example}

Replace `arena.queue.ranked` with the actual permission checked by your matchmaking plugin. Casual matches stay available only if they use a different check. This does not remove players from an ongoing match.

Add this under `rules:` in `config/punishments.yml`.

```yaml
  ranked-timeout:
    category: gameplay
    reason: "Disrupting ranked matches"
    scope: network
    ladder-window: 30d
    ladder:
      1: restrict 7d (nodes=[arena.queue.ranked])
```

Add the menu text under `rules:` in `locales/network/en_US.yml`.

```yaml
  ranked-timeout:
    name: "Ranked suspension"
    reason: "Disrupting ranked matches"
```

Run `tb reload` in the standalone or proxy console. To preview, replace `River` with a player who has joined and use `/punish River ranked-timeout` with no extra reason. [Check staff access](./roles#limits) if the rule is missing.
