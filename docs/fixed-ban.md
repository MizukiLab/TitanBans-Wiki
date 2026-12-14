# Let patrol staff ban only by rule

Suppose a patrol member may ban for advertising another server, always for **one day**. They can choose the player but cannot set a different duration or use the direct ban command. This is an optional example. TitanBans does not detect advertising automatically.

## 1. Add the fixed penalty

Open the [plugin folder](./configuration) on the single server or proxy. In `config/punishments.yml`, paste this under the existing `rules:` at the same indentation as `chat-spam:`.

```yaml
  server-ad:
    category: conduct
    reason: "Advertising another server"
    scope: network
    ladder:
      1: ban 1d
```

There’s only one step, so the first and every later incident carry the same one-day ban. `network` covers the whole standalone server or all servers on a proxy.

## 2. Create a role with just this rule

Add the following under the existing `roles:` in `config/roles.yml`, aligned with `helper:`. Keep the existing roles.

```yaml
  patrol:
    limits:
      max-duration: 1d
      allow-permanent: false
      scopes:
        include: [network]
    allowed-rules:
      include: [server-ad]
    actions:
      lookup:
        player: true
      punishments:
        issue-rule: true
```

`issue-rule: true` lets patrol staff use the listed rule. Leave `ban` out of this new role. Setting `ban: true` would also grant direct bans. Setting `ban: false` would block bans even through this rule.

The default moderator and administrator already have access to all rules, including new ones. The new restriction applies to `patrol`.

| Setting | Effect |
| --- | --- |
| `allowed-rules.include` | Only the listed rule IDs are available. |
| `limits.max-duration` | A step longer than one day needs another staff role. |
| `limits.scopes.include` | The role can use rules that apply to the whole network. |

## 3. Name the menu item and reload

In `locales/network/en_US.yml`, add the following under `rules:`. Use the same ID in each [language file](./ui) your players use.

```yaml
  server-ad:
    name: 'Server Advertising'
    reason: 'Advertising another server'
```

Save the three files. Run `titanbans reload` in the standalone or proxy console.

## 4. Assign patrol to Alex

Choose a staff member with no other TitanBans role. Replace `Alex` with their name and run **one** command in the correct console.

| Console | Command |
| --- | --- |
| Spigot / Paper / Folia | `lp user Alex permission set titanbans.role.patrol true` |
| Velocity | `lpv user Alex permission set titanbans.role.patrol true` |
| BungeeCord | `lpb user Alex permission set titanbans.role.patrol true` |

## 5. Apply the rule in game

Alex opens `/punish River` and selects **Conduct → Server Advertising**. The shortcut `/punish River server-ad` opens the same preview. Check the name and one-day ban. **Confirm** applies the ban. **Cancel** closes the menu without creating a case. Leave off any extra reason when previewing, as it can issue the ban immediately.

For a warning followed by a mute, see [escalating penalties](./custom-rule). For the menu with screenshots, see [using the punishment menu](./first-case).
