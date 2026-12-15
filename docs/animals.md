# Animals & Entities

Choose **Harming animals** to protect animals without blocking feeding, milking or shearing. **Animal interactions** covers right-clicks, even with an empty hand. To block both, select both.

| Selection | Effect | Action ID |
| --- | --- | --- |
| Harming animals | Prevent damage to animals while allowing feeding | `titanbans:animal-damage` |
| Animal interactions | Block right-clicks with either hand, even empty-handed. Select **Harming animals** separately to prevent attacks | `titanbans:animal-interact` |

Animals include Bukkit animals such as cows, sheep, wolves and cats, plus fish, squid, dolphins and bats. Villagers are separate. Install a backend JAR that supports animal restrictions on each game server before using them.

## How do I stop shearing but allow trimming leaves?

To leave other interactions available, keep **Animal interactions** unchecked and choose **Items on entities**. Selecting wheat stops a player from using wheat on cows and sheep. They can still harvest wheat. Selecting shears prevents right-click shearing while leaving leaf cutting available.

| Held items | Examples of affected interactions |
| --- | --- |
| Wheat, carrots, wheat seeds | Using food on cows, pigs or chickens |
| Bones, raw cod, raw salmon | Using these items on wolves or cats |
| Leads, name tags | Leashing or naming entities |
| Empty buckets | Milking cows and other bucket interactions with entities |

**You cannot single out one species.** Wheat generates `titanbans:right-click-entity/wheat`, which applies to every entity. It cannot distinguish feeding from breeding or other right-click uses. Empty hands, left-click attacks and automatic dispensers are unaffected.

[Choose actions and duration](./action-restrictions#builder) · [Add the rule to the menu](./action-restrictions#apply)

## Farm protection in game

Use the [farm protection rule and menu text](./action-restrictions#apply). The first two incidents each restrict animal damage for 30 minutes. The third in 30 days raises it to one day.


Open `/punish River farm-protection`. Check the player at the top. Hover over the book to read the reason. Green applies the penalty. The barrier cancels it.

![Confirmation menu for River](/images/en/farm-preview.webp)

After confirmation, the staff notice shows the case code and penalty length. Use **View Case** to review the record or **Add Note** to explain what happened.

![Farm protection notice for River with a 30-minute restriction](/images/en/farm-notice.webp)
