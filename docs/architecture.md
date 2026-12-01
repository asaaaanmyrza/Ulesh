# Ulesh Architecture

**Status:** Ulesh is a student project. The browser prototype exists; the full platform described in section 3 is **planned** and not implemented.

## 1. Overview

Ulesh connects restaurants (donors) with charity organizations to redistribute safe surplus food. This document separates two things:

- **Demo architecture:** what exists today in the repository.
- **Target architecture:** what the team plans to build after the course.

## 2. Demo architecture (implemented prototype)

The prototype in [`prototype/`](../prototype/) runs entirely in the browser.

```mermaid
flowchart LR
    U[User in browser] --> H[HTML / CSS / JavaScript]
    H --> S[Browser storage]
    S --> D[(Fictional demo data)]
```

- No server, no database, no real accounts.
- Data is stored in the browser and is not shared between devices.
- Roles (donor and charity) are demo roles, not real authentication.
- Access rules and input checks run on the client only and are not a security boundary.

## 3. Target architecture (planned)

| Layer | Technology |
|---|---|
| Frontend | Vue.js |
| Backend | FastAPI |
| Database | SQLite (initial stage), PostgreSQL possible later |

```mermaid
flowchart LR
    D[Donor: restaurant] --> F[Vue.js frontend]
    C[Charity] --> F
    F --> B[FastAPI backend]
    B --> DB[(SQLite database)]
    B -.-> N[Notification service, planned extension]
```

### Components

**Frontend (Vue.js)**
- Serves donors and charitable organizations.
- Shows listings, collects input and calls the backend API.

**Backend (FastAPI)**
- Registration and account management.
- Manual verification of restaurants and charities.
- Creating, updating and managing food offers.
- Submitting, reviewing and tracking donation requests and their statuses.
- Role-based access permissions.

**Database (SQLite)**
- Accounts and organization information, verification status.
- Food offers: quantity, expiry date, storage conditions, allergen information.
- Donation requests and statuses.

**Notification service (planned extension)**
- Alerts for new requests, approvals, rejections, availability changes and pickup deadlines.

## 4. Offer data and statuses

Planned offer fields, shared by the prototype and the future backend: id, food name, category, quantity, unit, use-by time, pickup window, pickup location, allergens, storage conditions, status.

Statuses: **Available → Requested → Approved → Completed.** An offer can also be **Cancelled** or **Expired**. The pickup time must not be later than the use-by time. If allergens are unknown, handover is blocked until the donor clarifies them.

A full database schema is not defined yet.

## 5. Planned workflow

1. A business registers.
2. Manual verification takes place before it can publish offers.
3. A verified donor publishes an offer.
4. The backend validates and stores the offer and makes it visible to verified charities.
5. A charity browses offers and sends a request.
6. The donor approves or rejects the request.
7. The status is updated and participants are informed.
8. Both parties confirm the pickup, and the donation is completed.

## 6. Implemented vs planned

| Item | Status |
|---|---|
| Browser prototype with fictional data | Implemented |
| CI checks and Dependabot configuration (GitHub Actions) | Configured |
| Vue.js frontend, FastAPI backend, SQLite database | Planned |
| Registration, authentication, role-based access | Planned |
| Manual verification of organizations | Planned |
| Notification service | Planned |
| Hosting and deployment infrastructure | Undecided |

## 7. Platform independence

The project is designed to avoid dependence on one proprietary service:
- open technologies (Vue.js, FastAPI, SQLite) and an open source MIT license;
- separated frontend, backend and database, so each part can be replaced;
- portable data storage, with a possible move to PostgreSQL;
- no mandatory proprietary cloud service. Hosting is not chosen yet, and the prototype works as static files.

## 8. Cross-cutting principles

- **Food safety:** donors are responsible for product safety, storage and expiry. See [safety and threats](safety-and-threats.md).
- **Privacy and security:** see [PRIVACY.md](../PRIVACY.md) and [SECURITY.md](../SECURITY.md). Measures such as authentication, HTTPS and role-based access are planned, not implemented.
- **Non-discrimination:** verified charities should have equal access to listings. See the [Code of Conduct](../CODE_OF_CONDUCT.md).

## 9. Deployment

Planned: separate deployments for frontend and backend, SQLite first, a more scalable database later. The prototype can be served as static files, for example with GitHub Pages.
