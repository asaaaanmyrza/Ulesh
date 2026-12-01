# Market Analysis: Ulesh

> Information is taken from the official or organization pages listed in Sources and was checked on 1 December 2026. "Unknown" means that the page does not state it.

## 1. Comparison of existing solutions

| | Food Rescue Hero | OLIO | FoodBank Kazakhstan (Red Crescent) | Ulesh (concept) |
| --- | --- | --- | --- | --- |
| Users | Food rescue organizations (staff, dispatchers), volunteer drivers, food donors, distribution partners | Private individuals sharing food and items; volunteers who collect surplus from businesses; businesses | Retail chains and producers as donors; partner NGOs; vulnerable families as final recipients | Restaurants (donors) and charitable organizations (receivers); administrator as a future role |
| Transfer model | A partner organization creates a rescue, the app alerts nearby volunteer drivers who pick up and deliver to a recipient | Peer-to-peer listing, in-app messages, doorstep or public handover; volunteer pickup program for businesses | Food collected from producers and retailers, then distributed through partner NGOs to families, with volunteers helping with delivery | Direct organization-to-organization: restaurant lists, charity requests, both confirm pickup |
| Geography | Headquarters in Pennsylvania, USA; partner organizations in several US states | Started in the UK in 2016; page reports sharing in 54 countries | Headquarters in Almaty; the page does not clearly state coverage | Kazakhstan (planned); no deployment yet |
| Open-source code | Unknown (not stated on the page) | Unknown (not stated on the page) | Unknown (not a software product) | Yes, MIT License |
| How Ulesh differs | Ulesh has no volunteer-driver logistics and is much smaller; it is open and self-hostable | Ulesh is not peer-to-peer: only verified organizations take part, which supports food-safety accountability | FoodBank is an established operator with supply partners; Ulesh offers a lightweight, open digital tool for direct restaurant-to-charity transfers | (this is Ulesh) |

## 2. SWOT of Ulesh

| Strengths | Weaknesses |
| --- | --- |
| MIT-licensed and self-hostable, so no vendor lock-in (LICENSE, docs/architecture.md) | Concept stage: no deployment, no real users, no pilot |
| Organization-to-organization model with manual verification (README) | Safety, privacy and moderation controls are planned, not implemented (PRIVACY.md, CODE_OF_CONDUCT.md) |
| Written safety, privacy and contribution rules (CODE_OF_CONDUCT.md, PRIVACY.md, CONTRIBUTING.md) | Small student team; no legal or food-safety review; no local data on restaurant surplus |

| Opportunities | Threats |
| --- | --- |
| Partnering with existing food-assistance networks, for example FoodBank Kazakhstan, as an NGO channel (hypothesis, not yet discussed with them) | Food-safety liability and unclear legal responsibility for donated food (not yet reviewed) |
| Planned Kazakh, Russian and English interface may fit the local market better than foreign apps (planned, not built) | Data-protection obligations in Kazakhstan must be met before any real data is handled |
| Interest in the SDG 12.3 food waste target and digital public goods | Low adoption or trust from restaurants; competition from larger established platforms; maintenance after the course ends |

## 3. Positioning

For restaurants and charitable organizations in Kazakhstan that need a simple, safe way to move surplus food, Ulesh is a free, open-source, self-hostable coordination tool that connects verified organizations directly. Unlike peer-to-peer food-sharing apps and volunteer-logistics platforms, Ulesh focuses on organization-to-organization transfers with explicit safety information on every offer.

## 4. Limitations

This comparison is based only on public web pages. We did not interview users or test the competing products. Ulesh is a student concept, so it is compared on design intent, not on results.

## Sources

- Food Rescue Hero, product page: https://foodrescuehero.org/our-product/
- OLIO, FAO Agritech Observatory entry: https://agritechobservatory.review.fao.org/en/olio
- FoodBank Kazakhstan, Red Crescent Society of Kazakhstan: https://redcrescent.kz/usluga/foodbank-kazakhstan
