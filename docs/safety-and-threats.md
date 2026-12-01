# Ulesh: Food Safety and Threat Model

This document covers the v0.1.0 browser demo and the planned backend.

Status values used below: Implemented in demo, To be verified, Planned, Not addressed.
A threat is marked "Implemented in demo" only after the related test in
[security-testing.md](security-testing.md) has the status Passed.

## 1. Do No Harm principle

Ulesh coordinates donations. It is not a food inspector. A mistake can make people
sick, so the product should make unsafe donations harder, not easier. Before any real
launch, the team needs a legal review and a sanitary (food safety) review in
Kazakhstan, and agreements that state the responsibility of donors and receivers.

## 2. Threat table

| # | Threat | Impact | Mitigation (demo) | Mitigation (planned backend) | Status | Verification |
|---|---|---|---|---|---|---|
| T1 | Expired food is listed | Food poisoning | Reject listing if `useBy` is in the past; mark old listings as Expired | Server-side date check; automatic expiry job | Implemented in demo | ST-01 |
| T2 | Pickup window is after use-by time | Food expires before pickup | Reject if `pickupWindow` end > `useBy` | Same check on server | Implemented in demo | ST-03 |
| T3 | Allergens missing or unknown | Allergic reaction | Allergens required; Unknown shows a warning and blocks completion | Mandatory allergen field; charity must confirm it read the warning | Implemented in demo | ST-04 |
| T4 | Wrong storage (cold chain broken) | Spoiled food | Storage field required and shown to charity | Storage checklist at pickup; charity can reject | Implemented in demo | – |
| T5 | Invalid quantity (0, negative) | Wrong data, fake listings | Quantity must be > 0 | Server validation | Implemented in demo | ST-02 |
| T6 | Double booking (two charities take the same food) | Conflict, wasted trip | Only one active request per offer | Database transaction / lock | Implemented in demo | ST-05 |
| T7 | Fake organization (fake charity resells food, fake restaurant) | Fraud, unsafe food | Cannot be addressed in the demo (no accounts), so it is labelled Demo | Manual verification of documents before activation; reporting and blocking | Implemented in demo | – |
| T8 | User acts in another role | Unauthorized approval | Demo role switch only; buttons limited by current role | Real authentication + server-side RBAC | Implemented in demo (demo level only) | ST-06 |
| T9 | Cross-site scripting (XSS) through form text | Script runs in browser, data change | Show user text with `textContent` / escaping | Output encoding, Content Security Policy | Implemented in demo | ST-07 |
| T10 | Personal data leak | Privacy harm | Synthetic data only; no contacts in demo | Contacts shown only after approval; HTTPS; access logs | Implemented in demo (by design) / Planned | ST-08 |
| T11 | Discrimination (some charities ignored or blocked unfairly) | Unequal access to food | All listings visible to every charity in the demo | Transparent rules, first-come order, appeal process, Code of Conduct | Planned | – |
| T12 | Secrets committed to GitHub | Account takeover | No secrets exist in demo | Environment variables; GitHub secret scanning | Planned | – |

## 3. Role and permission matrix

| Action | Restaurant | Charity | Admin (future) |
|---|---|---|---|
| Create a food offer | Yes (own offers) | No | No |
| Edit or cancel an offer | Yes (own, before approval) | No | Only for moderation |
| Browse the catalog | Yes | Yes | Yes |
| Request an offer | No | Yes (one active request per offer) | No |
| Approve or reject a request | Yes (own offers) | No | No |
| Confirm handover | Yes | Yes (both needed for Completed) | No |
| Delete or hide an unsafe listing | Yes (own) | No (can report it) | Yes |
| Verify organizations | No | No | Yes |
| Handle reports and blocks | No | No | Yes |

In the demo, roles are switched by a button. This shows the rules but does not
protect anything. A real service must enforce the matrix on the server.

## 4. What the demo does not do

- It does not check that food is actually safe.
- It does not verify organizations.
- It does not store or protect real personal data.
- It does not replace legal or sanitary requirements.

## 5. Next actions before a real pilot

1. Legal and food-safety review for Kazakhstan.
2. Organization verification process.
3. Backend with authentication, RBAC and server-side validation.
4. Incident and complaint procedure with a real contact.
