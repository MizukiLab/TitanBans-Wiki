# Movement & Worlds

For a parkour event, select **Use ender pearls** and **Start gliding** together. Apply the rule to the event server if players should still be able to fly elsewhere.

| Choose in the builder | Effect | Action ID |
| --- | --- | --- |
| Movement & worlds → Use ender pearls | Block pearl launches and pearl teleports | `titanbans:ender-pearl` |
| Movement & worlds → Start gliding | Prevent new glides while letting players already gliding land normally | `titanbans:elytra` |
| Movement & worlds → Enter the Nether / Enter the End | Block travel into the chosen dimension | `titanbans:enter-nether` / `titanbans:enter-end` |
| Movement & worlds → Enter a named world | Match the exact world name, including case | `titanbans:world/event` |

Replace `event` with your world name. World restrictions check cross-world teleports and portals. Players already there stay put, and login and respawn locations are unchanged. To disable PvP on an event server while allowing entry, select **PvP damage** and choose that [server as the scope](./scopes).

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)
