# DPG Readiness Assessment: Ulesh

> This is a team self-assessment against the Digital Public Goods Standard. Ulesh is **not** a recognized Digital Public Good and has not applied for DPGA review. It is a student concept; features marked Planned are not implemented.
> Assessed branch: `main`.

## Method

Each indicator of the [DPG Standard](https://digitalpublicgoods.net/standard) is described in our own words and compared with files that exist in this repository.

Status values:
- **Evidenced**: a file in `main` meets the requirement for the current stage.
- **Partial**: a document or policy exists, but a working mechanism is missing or incomplete.
- **Planned**: nothing in `main` yet; only listed as future work.
- **Not verified**: we could not confirm it.

## Summary

| # | Indicator | Requirement (own words) | Evidence | Status | Gap | Next action |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | SDG Relevance | The project shows how it helps at least one SDG | [README "Why Ulesh"](README.md); [Product Concept](product-concept.md) | Evidenced | Impact is expected, not measured; README still has a TODO for the FAO source | Collect pilot metrics; M5 fixes README source |
| 2 | Open Licensing | Code and content use an approved open licence | [LICENSE (MIT)](LICENCE); [CONTRIBUTING](CONTRIBUTING.md) | Evidenced | Documentation text has no separate licence statement | Decide whether docs follow MIT; state it in [README](README.md) |
| 3 | Clear Ownership | Owner(s) of the project are clearly stated | [README "License and Ownership"](README.md) ; [LICENSE](LICENCE) | Partial | [LICENSE](LICENCE) names one person; [README "Why Ulesh"](README.md) says "the Ulesh team" | Open Issue to align the copyright line with the repository owner |
| 4 | Platform Independence | No mandatory closed or vendor-locked component | docs/architecture.md (Vue.js, FastAPI, SQLite; section on platform independence) | Partial | Design only; nothing implemented or tested | Re-check when code exists |
| 5 | Documentation | Enough documentation to understand, run and contribute | [README "Why Ulesh"](README.md); docs/user-guide.md; docs/architecture.md; CONTRIBUTING.md | Partial | Documents describe planned features; no install or run instructions | Add run instructions when a prototype exists |
| 6 | Mechanism for Extracting Data | Data can be exported in a non-proprietary format | None in `main` | Planned | No export described or built | Add JSON/CSV export to the roadmap; link it when it exists |
| 7 | Privacy & Applicable Laws | The project respects privacy and other applicable laws | [PRIVACY](PRIVACY.md) (plan; aims at Kazakhstan personal-data law) | Partial | No legal review; retention periods and request procedures not defined | Legal review before any real data |
| 8 | Standards & Best Practices | Uses open standards and good engineering practice | [Architecture](docs/architecture.md) ("Open Standards" principle); [CONTRIBUTING](CONTRIBUTING.md) (review workflow) | Partial | No specific standards are named | Name concrete standards when the design is fixed |
| 9A | Data Privacy & Security | Personal data and the system are protected | [PRIVACY](PRIVACY.md) (planned HTTPS, hashing, access control) | Partial | Controls are not implemented or audited | Implement and test before any live use |
| 9B | Inappropriate & Illegal Content | A way to handle harmful or illegal user content | [Code of Conduct](CODE_OF_CONDUCT.md) (food safety, reporting, moderation to be designed) | Partial | No moderation mechanism built | Design moderation before deployment |
| 9C | Protection from Harassment | Users are protected from harassment | [Code of Conduct](CODE_OF_CONDUCT.md) (rules, reporting, sanctions) | Partial | No private reporting contact is published | Publish a private contact |

## Notes

- `docs/dpg-self-assessment.md` is an earlier assessment that covers seven criteria and uses the status "Meets".
- Statuses may be raised only when a link to a real file or a merged Pull Request exists.

## Limitations

This is a self-assessment by students, not an official review, and it has not been checked by DPGA or a lawyer. Open source licensing (Indicator 2) is only one of the DPG indicators; passing it alone does not make a project a Digital Public Good.
