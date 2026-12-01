# Member 4 — Evidence of Contribution

**Name:** Zholdasbekova Aidana
**GitHub username:** zholdasbekova
**Role:** Security, Privacy, Ethics & Food Safety

## Completed tasks

| Task | File | Issue | PR | Status |
|---|---|---|---|---|
| Separate demo and future service; data table; honest control status | `PRIVACY.md` | #16 | #19 | Done / Draft |
| Vulnerability reporting policy | `SECURITY.md` | #16 | #19 | Done / Draft |
| Threat model + role matrix | `docs/safety-and-threats.md` | #16 | #19 | Done / Draft |
| Reporting channel, review steps, non-discrimination | `CODE_OF_CONDUCT.md` | #17 | #21 | Done / Draft |
| Security and safety test plan | `docs/security-testing.md` | #17 | #21 | Done / Draft |

## Checks actually performed

| Check | Result |
|---|---|
| Demo tests ST-01 … ST-12 | Run on 02.12.2026 in Microsoft Edge <158.0.4370.45>, commit [6bcb1bb](https://github.com/asaaaanmyrza/Ulesh/commit/6bcb1bb) (prototype/index.html). All 14 checks Passed. Details in docs/security-testing.md |
| Console errors during full flow | No errors after opening the prototype with all its files |
| Links in my documents open correctly | All links work (checked 02.12.2026) |

## Issues found for other members

README (M5): in the “Privacy and Data Security” section, password hashing, HTTPS, and role-based access are described as already working, while in PRIVACY.md they are marked as planned. Issue: README claims planned security controls as implemented.
docs/dpg-self-assessment.md (M1): there is a reference to docs/safety-principles.md, but that file does not exist. Let the link lead to your docs/safety-and-threats.md.

## Course SIS applied

- SIS №3 (DPG Standard): PRIVACY.md and docs/safety-and-threats.md give evidence for the privacy and Do No Harm indicators.
- SIS №4 (Welcome Mat): updated CODE_OF_CONDUCT.md and added SECURITY.md as community health files.
- SIS №7 (First Contribution): real workflow – Issues, branches docs/privacy-security and docs/safety-review, commits and Pull Requests.
- SIS №10 (Documentation Detective): found that README describes planned security controls as implemented, and a broken link in docs/dpg-self-assessment.md (Issues #_ and #_).
- SIS №11 (Project Rules): reporting channel, review steps and non-discrimination rules in CODE_OF_CONDUCT.md.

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
