# Rule & Team Examples

Start with the incident you need to handle. Each link includes a rule and its menu text. Use one copy of each rule ID, even when you translate the menu. Keep your existing `rules:` and `roles:` headings.

| Situation | Example |
| --- | --- |
| Players empty a shared chest | [Protect diamonds and allow deposits](./containers#example) |
| Players harm farm animals | [Keep feeding and shearing available](./action-restrictions#apply) |
| Players attack newcomers | [Escalate from a PvP restriction to a ban](./combat#example) |
| Players tamper with machinery | [Protect wiring, levers and repeaters](./redstone#example) |
| Players abuse the economy | [Pause payments and villager trades](./combined#example) |
| Players disrupt ranked matches | [Suspend ranked access only](./plugin-permissions#example) |
| Players advertise | [Limit signs and signed books](./writing#example) or [issue a fixed ban](./fixed-ban) |

The examples default to `network`. On a single server that covers the entire server. On a proxy it covers the whole network. The default moderator can use the new rules within their duration limit. For a dedicated team, see below.

## Give Survival staff one rule {#teams}

On the proxy, make sure `groups.survival` in `config/network.yml` contains your actual backend names. Start with the [spawn camping rule](./combat#example). Change its `scope: network` to `scope: group:survival`. That keeps the lobby open even at the ban step.

In `config/roles.yml`, insert each role you want to use under `roles:`, aligned with `helper:` and above `service-clients:`. Its seven-day limit covers all three steps.

```yaml
  survival-staff:
    limits:
      max-duration: 7d
      scopes:
        include: [group:survival]
    allowed-rules:
      include: [spawn-camping]
    actions:
      lookup:
        player: true
      punishments:
        issue-rule: true
```

Reload with `tb reload`. Grant `titanbans.role.survival-staff` through [LuckPerms on the proxy](./roles#grant). This role can apply the rule to the Survival group. It cannot issue direct bans or choose a network-wide penalty.

## Set up a separate appeal team {#review}

Keep this role under `roles:`, beside `helper:` and above `service-clients:`. The reviewer can look up ordinary cases and decide appeals, including voiding a case through an appeal. This role has no direct ban or rule-issuing permission.

```yaml
  appeal-team:
    limits:
      scopes:
        include: [network]
    actions:
      lookup:
        player: true
        history: true
        case: true
      appeals:
        review: true
```

Run `tb reload` and grant `titanbans.role.appeal-team`. Reviewers open [the queue](./appeals) with `/tb appeals`. Assign these independent roles to different people. Unrelated roles on the same account conflict and leave it without access.
