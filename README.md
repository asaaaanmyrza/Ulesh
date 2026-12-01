# Ulesh

> **Student project · Interactive prototype available.** Built for an open source development course. Not a production service.

Ulesh is an open-source project that connects restaurants and charity organizations in Kazakhstan to reduce food waste. Restaurants can share safe surplus food before it expires, and charities can request it for people in need. "Ulesh" means "share" or "portion" in Kazakh.

## Problem

Large amounts of edible food are thrown away while many people need support. According to the UNEP Food Waste Index Report 2024, about 1.05 billion tonnes of food waste were generated worldwide in 2022, including inedible parts. Source: [UNEP press release](https://www.unep.org/en/news-and-stories/press-release/world-squanders-over-1-billion-meals-day-un-report). This is a global figure, not a statistic for Kazakhstan.

## Solution

Ulesh describes a simple donation flow between two roles:

1. **Restaurant (donor)** publishes a food offer with quantity, expiry time, pickup window, allergens and storage conditions.
2. **Charity** browses available offers and sends a request.
3. **Restaurant** approves or rejects the request.
4. After pickup, both sides confirm the handover and the donation is marked as completed.

Offer statuses: Available → Requested → Approved → Completed. An offer can also be Cancelled or Expired.

## Sustainable Development Goals

- **SDG 2 – Zero Hunger:** helps surplus food reach people in need.
- **SDG 12.3 – Responsible Consumption and Production:** reduces food waste.
- **SDG 17 – Partnerships for the Goals:** connects businesses and non-profit organizations.

## Project status

| Area | Status |
|---|---|
| License, contributing guide, code of conduct, privacy and security policies | Implemented (documents) |
| Architecture, user guide, product and market analysis, DPG assessment | Implemented (documents) |
| Interactive browser prototype with fictional data | Implemented as a prototype (`prototype/`) |
| CI checks and Dependabot configuration for GitHub Actions | Configured |
| Backend, database, real accounts | Planned |
| Verification of restaurants and charities | Planned |
| Maps, notifications, Kazakh/Russian/English interface, impact statistics | Planned |

Ulesh is at the concept, documentation and prototype stage. A production service does not exist yet.

## How to use

The demo is a browser-based prototype in the [`prototype/`](prototype/) folder. It uses fictional data only and does not process real donations. Data is stored in the browser and is not shared between devices.

- Live demo: https://asaaaanmyrza.github.io/Ulesh/prototype/
- Source code: [`prototype/`](prototype/)

See the [User Guide](docs/user-guide.md) for the step-by-step scenario.

## Safety and privacy

- Restaurants are responsible for the quality and safety of the food they offer. Ulesh is not a food safety inspector.
- Only food that is safe and not expired should be offered.
- The demo uses fictional data only. Security measures such as authentication, HTTPS and role-based access are planned for a future backend and are not implemented yet.

See [PRIVACY.md](PRIVACY.md), [SECURITY.md](SECURITY.md) and [docs/safety-and-threats.md](docs/safety-and-threats.md).

## Documentation

- [User Guide](docs/user-guide.md)
- [Architecture](docs/architecture.md)
- [Product concept](product-concept.md) and [Market analysis](market-analysis.md)
- [DPG assessment](dpg-assessment.md)
- [Safety and threat model](docs/safety-and-threats.md)
- [Contributing](CONTRIBUTING.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Privacy](PRIVACY.md), [Security](SECURITY.md)

## How to contribute

We use the workflow Issue → Branch → Commit → Pull Request → Review → Merge. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Team

| Member | GitHub | Role |
|---|---|---|
| Asanmyrza | [@asaaaanmyrza](https://github.com/asaaaanmyrza) | Member 1 – Product strategy, market analysis, DPG; repository owner |
| Eldiyar | [@urluvcupid](https://github.com/urluvcupid) | Member 2 – Interactive prototype and UX |
| Aisultan | [@iceultanbrynza](https://github.com/iceultanbrynza) | Member 3 – GitHub engineering and governance |
| Aidana | [@zholdasbekova](https://github.com/zholdasbekova) | Member 4 – Security, privacy, ethics and food safety |
| Sultan | [@Foresi9ht](https://github.com/Foresi9ht) | Member 5 – Documentation and release |

## License and ownership

Ulesh is released under the [MIT License](LICENSE). The project is owned and maintained by the student team listed above:

- Assan Myrzakhmetov
- Aidana Zholdasbekova
- Eldiyar Talgatov
- Sultanbek Ayanbek
- Aisultan Suleimenov

The copyright notice is in the [LICENSE](LICENSE) file.

## Contact

- Issues and feature requests: [GitHub Issues](https://github.com/asaaaanmyrza/Ulesh/issues)
- Security reports: see [SECURITY.md](SECURITY.md)
