# Ulesh User Guide

Ulesh helps restaurants share safe surplus food with charity organizations. This guide describes the donation scenario as it works in the **browser prototype**.

> **Important:** the prototype uses fictional data only. It has no backend, no real accounts and does not process real donations. Real registration and verification are planned for the future platform.

## 1. Open the prototype

- Online: https://asaaaanmyrza.github.io/Ulesh/prototype/
- Locally: download the repository and open `prototype/index.html` in a current browser with JavaScript enabled.

Data is stored in the browser and is not shared between devices.

## 2. Restaurant (donor) guide

1. Choose one of the fictional kitchens in the donor workspace.
2. Open **Create donation** and fill in the food description, quantity, storage conditions, allergen information and pickup window.
3. Publish the donation. It appears in the catalog as **Available**.
4. When a charity sends a request, review it and **approve** or **reject** it.
5. After approval, confirm the physical handover during the pickup window.
6. When the charity confirms receipt, the donation becomes **Completed**.

You can cancel a donation before handover. If the collection deadline passes, the donation becomes **Expired**.

## 3. Charity guide

1. Open the donation catalog and search or filter the available offers.
2. Open an offer and send a request. Only one pending request is allowed per offer.
3. Track the request in **My requests**. You can withdraw a pending request.
4. After the restaurant approves and hands over the food, confirm receipt to complete the donation.

## 4. Input checks in the demo

- Quantity must be greater than zero.
- Storage conditions and an allergen declaration are required.
- The pickup window must start before it ends and must end by the use-by time.
- If allergens are unknown, requests can continue, but handover is blocked until the donor clarifies them.

These checks run in the browser only. A real service would need server-side validation.

## 5. Food safety

Only suitable food should be offered. Both sides should check expiry dates, storage conditions and safe transport. Ulesh does not inspect food, and the restaurant remains responsible for it. See [safety and threats](safety-and-threats.md).

## 6. Current status

| Part | Status |
|---|---|
| Browser prototype (this guide) | Implemented, fictional data |
| Real registration and organization verification | Planned |
| Backend, database, notifications, maps, multiple languages | Planned |

See [Architecture](architecture.md) for the demo and target designs.
