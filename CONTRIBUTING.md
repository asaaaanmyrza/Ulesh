# Contributing to Ulesh

Thank you for your interest in Ulesh, an open-source student prototype that
connects restaurants and charity organizations in Kazakhstan to redistribute
safe surplus food.

For the current project status and what is (and is not) implemented, see the
[README](README.md). This guide only describes how to contribute.

## Ways to contribute

- Report a problem or suggest an idea by opening an Issue.
- Improve documentation.
- Improve the HTML prototype (`index.html`).
- Review Pull Requests from other contributors.

## Before you start

- **Small tasks** (a typo, a clarification, a task already listed in an
  Issue) do not need approval. Pick or open an Issue and start working.
- **Large changes** (new features, changes to the prototype contract,
  restructuring docs, changing the license) need an Issue first. Describe the
  proposal and wait for feedback from a maintainer (see
  [GOVERNANCE.md](GOVERNANCE.md)).
- Check existing Issues and Pull Requests so you don't duplicate work.
- To change a file that another team member owns, open an Issue or leave a
  comment on their PR instead of editing it yourself.

## Workflow

1. **Issue.** Open or pick an Issue and assign yourself. A good Issue has a
   specific title, the current state, the expected result and how to check it.
2. **Branch.** Create a branch from `main`. Never commit directly to `main`.
   Use the format `type/short-description`, for example:
   - `docs/product-strategy`
   - `feat/donation-demo`
   - `fix/demo-validation`
   - `chore/ci`

   If you don't have collaborator access, fork the repository, work in your
   fork and open the PR from there.
3. **Commit.** Make small, logical commits (see [Commit messages](#commit-messages)).
   Don't split work up just to increase the commit count.
4. **Pull Request.** Open a PR with base `main` and your branch as compare.
   Fill in the PR template:
   - **Changes**: what you changed and why.
   - **Tests**: what you actually checked and how.
   - **Limitations**: what is not done or not verified.
   - **Closes #N**: the real Issue number.

   You can open a Draft PR early if the work is not finished yet.
5. **Checks.** CI (GitHub Actions) runs on every push and Pull Request. A PR
   is merged only when the checks pass. If CI fails, fix it in the same branch.
6. **Review.** At least one other team member reviews the PR. If your
   reviewer is busy, ask any available member and keep working in the
   meantime. Push fixes to the same branch: the PR updates automatically.
   **Do not approve or merge your own PR.**
7. **Merge.** After approval and passing checks, update the branch from `main`
   if needed (resolve only your own conflicts), merge, and make sure the Issue
   is closed.

## Commit messages

Use the format `type: short description` in English, imperative mood,
lowercase, no trailing period.

| Type       | Use for                                  | Example                                      |
|------------|------------------------------------------|----------------------------------------------|
| `feat`     | New functionality in the prototype       | `feat: add donor and charity views`          |
| `fix`      | Bug fix                                  | `fix: reject invalid or expired offers`      |
| `docs`     | Documentation only                       | `docs: clarify prototype privacy limitations`|
| `style`    | Layout or formatting, no logic change    | `style: improve mobile and keyboard UX`      |
| `ci`       | GitHub Actions workflows                 | `ci: validate baseline files`                |
| `chore`    | Configuration and maintenance            | `chore: configure dependabot`                |
| `refactor` | Code restructuring with no behaviour change | `refactor: split offer rendering logic`   |

## Testing

- Report only checks you actually ran. If something was not checked, write
  **Not tested**, never **Passed**.
- For prototype changes, open `index.html` locally in a browser and go through
  the main scenario: Restaurant creates an offer → Charity requests it →
  Restaurant approves → both confirm handover → Completed. Also check invalid
  input, an empty catalog, a mobile screen size and keyboard navigation, and
  make sure the browser Console shows no errors.
- For documentation changes, check that links work and that the text does not
  describe planned features as already working.

## Data, secrets and safety

- Never commit passwords, API keys, tokens or other secrets. If you commit one
  by mistake, tell a maintainer immediately: deleting the commit is not enough,
  the secret must be revoked.
- Use only synthetic (made-up) data. Do not publish real names, phone numbers,
  addresses or other personal data in code, Issues, PRs or screenshots.
- Report security vulnerabilities privately as described in
  [SECURITY.md](SECURITY.md), not in public Issues.
- Ulesh does not verify organizations or guarantee food safety. Do not add
  text or features that claim otherwise.

## AI disclosure

AI tools are allowed, but their use must be disclosed:

- In the PR description, state which AI tool you used and for what (for
  example, "ChatGPT: first draft of the SWOT table; edited and fact-checked
  manually").
- You are responsible for everything you submit. Review, test and fact-check
  AI-generated content before opening a PR.
- Do not paste secrets or personal data into AI tools.
- Team members also record AI usage in their `docs/evidence/member-N.md` file.

## Code of Conduct

All contributors are expected to follow our
[Code of Conduct](CODE_OF_CONDUCT.md).

## License

By contributing, you agree that your contributions will be licensed under
the [MIT License](LICENSE).
