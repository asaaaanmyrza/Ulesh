# Ulesh — Privacy and Data Protection Plan

> **Status:** Student open-source prototype (v0.1.0, in progress).
> This document is **not** a production privacy notice and does **not** claim that any
> security control is implemented unless its status below says **Implemented**.

## 1. Introduction

Ulesh is an open-source project that aims to connect restaurants and charitable
organizations in Kazakhstan to redistribute safe surplus food.

This document describes, separately:

1. **The current demo** — what the browser prototype (`index.html`) does with data today.
2. **The future service** — what a real platform would need to collect and protect.

## 2. Current demo (v0.1.0)

| Question | Answer for the demo |
|---|---|
| Is there registration or login? | **No.** Users switch between demo roles (Restaurant / Charity). This is not authentication. |
| What data is used? | **Synthetic (invented) data only**: food name, category, quantity, unit, use-by date, pickup window, a fictional pickup location, allergens, storage, status. |
| Is personal data collected? | **No.** The demo does not ask for names, emails, phone numbers or real addresses. Users must not enter real data. |
| Where is data stored? | In the browser only (page memory and, if used, `localStorage` on the user's own device). There is no server and no database. |
| Is data sent anywhere? | The demo code does not send entered data to any server or API. |
| Can data be deleted? | Yes — the **Reset demo** button and clearing browser storage remove all demo data. |
| Hosting logs | If the demo is opened through GitHub Pages, GitHub may record technical logs (for example IP address) under its own privacy statement. The Ulesh team does not control or access these logs. |

**Rule for testers:** use only invented names and places. Do not type real contacts,
addresses or personal information into the demo.

## 3. Future service — planned data

A real platform may need the following data. Retention periods are **TBD** and must be
defined before production.

| Data field | Why it is needed | Who can access it | Retention / deletion |
|---|---|---|---|
| Organization name and type | Identify and verify participants | Admins; other party in an active donation | TBD before production |
| Representative name, business email, phone | Coordinate pickup | Admins; other party **only after a request is approved** | TBD before production |
| Pickup address | Food collection | Charity with an approved request | TBD before production |
| Food listing (type, quantity, use-by, storage, allergens) | Safe matching | All verified charities (no personal data in listing) | TBD before production |
| Request and pickup status history | Coordination, dispute handling, statistics | Both parties; admins | TBD before production |
| Account security logs | Detect abuse and incidents | Authorized admins only | TBD before production |

We do **not** plan to collect data about the people who finally receive the food,
health records, or national ID numbers.

## 4. Purpose and sharing

Data would be used only to verify organizations, coordinate donations, prevent fraud
and unsafe transactions, and keep the service secure. Personal data will not be sold
to advertisers or unrelated third parties. Contact details should be shared only when
needed for an approved pickup.

## 5. Security measures — status

| Measure | Status |
|---|---|
| Synthetic data only, no real accounts | **Implemented in demo** (by design) |
| Dynamic text shown with `textContent` / escaping (XSS protection) | **To be verified** — see [docs/security-testing.md](docs/security-testing.md) |
| HTTPS | Planned (GitHub Pages serves HTTPS; a future backend must also use it) |
| Password hashing | Planned — no passwords exist in the demo |
| Role-based access control (server-side) | Planned — demo roles are not real access control |
| Secrets in environment variables, never in the repository | Planned rule for the backend |
| Backups, logging, incident response | Planned |
| Independent security audit | Not done |

## 6. Legal compliance

Before collecting real data, the team must review the Law of the Republic of Kazakhstan
"On Personal Data and Their Protection", define the lawful basis and consent, and
publish a production privacy notice. This has **not** been done yet. This document is
not legal advice.

## 7. Requests and incidents

- Privacy questions about the project: open a GitHub Issue **without personal data**.
- Security problems: follow [SECURITY.md](SECURITY.md). Do not publish vulnerability
  details in public Issues.
- A real privacy contact for users must be published before a live service starts.

## 8. Open source does not mean open personal data

The source code is public. Passwords, private user records, real contacts and
credentials must never be committed to this repository.

## 9. Review

Last reviewed: December 2026 (v0.1.0 prototype). Must be reviewed again before any
pilot with real organizations.
