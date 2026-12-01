# Member 4 — Evidence of Contribution

**Name:** Zholdasbekova Aidana
**GitHub username:** zholdasbekova
**Role:** Security, Privacy, Ethics & Food Safety

## Completed tasks

| Task | File | Issue | PR | Status |
|---|---|---|---|---|
| Separate demo and future service; data table; honest control status | `PRIVACY.md` | #_ | #_ | Done / Draft |
| Vulnerability reporting policy | `SECURITY.md` | #_ | #_ | Done / Draft |
| Threat model + role matrix | `docs/safety-and-threats.md` | #_ | #_ | Done / Draft |
| Reporting channel, review steps, non-discrimination | `CODE_OF_CONDUCT.md` | #_ | #_ | Done / Draft |
| Security and safety test plan | `docs/security-testing.md` | #_ | #_ | Done / Draft |

## Checks actually performed

| Check | Result |
|---|---|
| Demo tests ST-01 … ST-12 | Not tested _(change only after a real run; give date and commit)_ |
| Links in my documents open correctly | Not tested |

## Issues found for other members

- README "Privacy and Data Security" says passwords are hashed and access is role-based as if implemented; PRIVACY.md marks them as planned → comment for M5 (Issue #_).
- `docs/dpg-self-assessment.md` links to `docs/safety-principles.md`, which does not exist → comment for M1 (Issue #_).

## Course SIS applied

_(check numbers against your own assignments — do not guess)_
- SIS №_ — Code of Conduct / Do No Harm
- SIS №_ — Privacy and data protection
- SIS №_ — Security / vulnerability disclosure

## AI disclosure

Claude (Anthropic) was used to draft the structure and first version of PRIVACY.md,
SECURITY.md, CODE_OF_CONDUCT.md.
I reviewed, edited and checked every statement against the repository and the demo.

## Defense talking points

1. **Do No Harm:** Ulesh is not a food inspector; the demo blocks expired food, bad pickup
   windows and unknown allergens, and real launch needs legal and sanitary review.
2. **Data:** the demo uses only synthetic data in the browser; the future service collects
   only what is needed, and contacts are shown only after approval.
3. **Limits of client-side checks:** anyone can edit a page in the browser, so real
   security needs server-side validation, authentication and RBAC.
