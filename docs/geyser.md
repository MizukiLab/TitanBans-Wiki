# Geyser & Floodgate

Bedrock players already joining your server? Keep your current TitanBans files. There is no extra TitanBans JAR or switch to enable. [Skip to player names](#names).

## Where do I install the plugins?

[Geyser](https://geysermc.org/wiki/geyser/setup/) lets Bedrock players join a Java server. Add [Floodgate](https://geysermc.org/wiki/floodgate/setup/) if you want players to join with their Bedrock accounts without owning Java Edition.

| Players join through | Install Geyser and optional Floodgate on | Install TitanBans on |
| --- | --- | --- |
| [One Paper server](./standalone) | The game server | The same server |
| [Velocity](./velocity) | The Velocity proxy | The proxy and every game server |
| [BungeeCord](./bungee) | The BungeeCord proxy | The proxy and every game server |

Choose the downloads for your platform. If you use Floodgate, follow its setup guide to set Geyser’s `auth-type` to `floodgate`. Restart the server or proxy. On a network, start the proxy first.

If you run Geyser Standalone, install Floodgate on the game server or proxy that players join to enable Bedrock forms. Keep the same [database](./databases) and [staff roles](./roles) for both editions.

## Which name should I type? {#names}

Use the name in the **server player list**. Floodgate usually adds a dot. Keep the prefix and any underscores exactly as shown. Use Tab to complete an online player's name.

| Name on the server | View history | Open the menu |
| --- | --- | --- |
| `River` | `/tb history River` | `/punish River` |
| `.River` | `/tb history .River` | `/punish .River` |
| `.River_Doe` | `/tb history .River_Doe` | `/punish .River_Doe` |
| `*River` | `/tb history "*River"` | `/punish "*River"` |

If the displayed name contains a space, use `/tb history ".River Doe"`. For free-text search, use `/tb lookup .River Doe` without quotes.

**River and .River can be different people.** If several accounts match, use the UUID shown for the intended player. You can look up a player who has left if TitanBans has seen them before.

## Common questions

**What happens after linking accounts?** Cases stay with the UUID the server used at the time. If linking changes the UUID, use the previous UUID to find older cases.

**How do I use menus on Bedrock?** Open `/punish .River` to choose a rule. Button dialogs such as warnings can appear as Bedrock forms. Tap the acknowledgement button to confirm a warning. If an input screen is difficult to use, [commands](./commands) are available too. Players can [appeal](./appeals) with `/appeal`.

**Why did an IP ban fail?** TitanBans declines a ban by name when it detects a Bedrock player with a local or private address. A shared gateway can put many players behind one public address too. Use an [account ban](./commands#bans) to restrict only one player. [How IP bans work](./ip-bans)
