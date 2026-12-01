# Product Concept: Ulesh

> Status: student project (Introduction to Open Source, DPG track). Ulesh is a concept with documentation and a demo prototype, not a production service. No real donations have been made through it.

## 1. Problem

Restaurants often hold food that is still safe to eat but cannot be sold, while charitable organizations struggle to find reliable food sources. The two sides rarely have a simple, trusted way to coordinate quickly.

**Global context.** According to the UNEP Food Waste Index Report 2024, about 1.05 billion tonnes of food were wasted in 2022, which is 19% of food available to consumers at retail, food service and household levels. Households produced 60% of it; the global average is about 79 kg of waste per person per year. In the same period, 783 million people were affected by hunger [1].

**Limitations of this evidence.**
- The UNEP figures are global. They include inedible parts (such as bones and peels) and are not statistics for Kazakhstan or for restaurants.
- We have not found a verified, recent national figure for edible restaurant surplus in Kazakhstan. The FAO-commissioned country report (2014) covers losses along selected agricultural chains, not restaurant surplus [2].
- Because of this, Ulesh does not claim a specific amount of food that can be saved. The size of the opportunity must be measured (see Section 7).

## 2. Target users

| User | Who they are | What they need |
| --- | --- | --- |
| Donor (restaurant, cafe, shop) | A business with safe surplus food at the end of the day | A fast way to offer food, clear pickup rules, less waste, no extra paperwork |
| Receiver (charity, shelter, food bank) | A non-profit that feeds people in need | To see available food, request it, know the pickup window, allergens and storage conditions |
| Administrator (future role) | Platform maintainer | To verify organizations and respond to misuse |

Ulesh deliberately works between **organizations** (restaurant to charity), not between private individuals. Reason: an organization can be verified and is accountable for food quality, and a charity can distribute food to many people at once. This is a team design decision, not a proven market finding.

## 3. Proposed solution

Ulesh is a free, open-source web application that any organization can host itself.

1. A restaurant publishes a surplus food offer (food, quantity, use-by time, pickup window, location, allergens, storage).
2. A charity browses offers and sends a pickup request.
3. The restaurant confirms; after pickup both sides confirm completion.

Safety rules: only safe food within its time limit; the charity may inspect and reject; unknown allergens must be flagged. Ulesh is a coordination tool and not a food-inspection authority.

## 4. Value proposition

- **For restaurants:** a simple, documented way to give surplus food to a verified recipient instead of throwing it away.
- **For charities:** one place to find offers with the information needed to decide quickly and safely.
- **For the public:** open code, open documentation and no vendor lock-in, so any city or organization can run its own copy.

## 5. Sustainable Development Goals

| SDG | How Ulesh is expected to contribute | Status |
| --- | --- | --- |
| SDG 2 Zero Hunger | Surplus food reaches organizations that feed people in need | Expected benefit, not measured |
| SDG 12 Responsible Consumption and Production, Target 12.3 | Less edible food from food service ends up as waste (12.3 aims to halve per-capita food waste at retail and consumer level and reduce food losses along production and supply chains by 2030) | Expected benefit, not measured |
| SDG 17 Partnerships for the Goals | The platform connects businesses and non-profits | Supported by design (workflow); no real partners yet |

## 6. Expected benefit vs. actual results

| Claim | Type | Evidence today |
| --- | --- | --- |
| Ulesh can reduce food waste in Kazakhstan | Expected benefit | None yet, no pilot |
| The donation workflow can be completed in a browser | Demonstrated in prototype | See the demo, synthetic data only |
| Restaurants and charities will adopt it | Assumption | Not tested with real users |

## 7. Success metrics (to be measured in a pilot)

- Kilograms of food transferred (requested vs. completed).
- Number of completed transfers.
- Cancellation rate (cancelled or expired offers / all offers).

No values are reported here because no real pilot has been run.

## 8. Limitations of the current version

- Concept and demo prototype; no production deployment, real users or real donations.
- No legal or food-safety review has been done.
- Local data on food waste in Kazakhstan is not yet collected.

## Sources

[1] UNEP, Food Waste Index Report 2024 and press release: https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report
[2] S. Shortan, Food Losses and Waste in Kazakhstan: Country Report, FAO-commissioned, 2014: https://www.fao.org/fileadmin/user_upload/reu/europe/documents/FLW/FLW_assessment_Kazakstan.pdf
