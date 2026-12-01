# Security Policy

## Scope

Ulesh is a **student open-source prototype**. The current version (v0.1.0) is a static
browser demo (`index.html`) that uses **synthetic data only**. It has no server,
database, login or payment features.

In scope:
- `index.html` and files in `assets/` (for example XSS, unsafe input handling,
  broken validation that allows unsafe food listings in the demo flow);
- GitHub configuration in `.github/` (workflows, Dependabot);
- documentation that could lead users to share personal data unsafely.

Out of scope:
- GitHub's own infrastructure and GitHub Pages hosting;
- the planned Vue.js / FastAPI / SQLite backend, which does not exist yet;
- social engineering or attacks on team members.

## Supported versions

| Version | Supported |
|---|---|
| `main` branch (v0.1.0 prototype) | Yes — best effort by the student team |
| Older commits | No |

## How to report a vulnerability

**Do not open a public Issue for security problems.**

1. Preferred: use GitHub **Security → Report a vulnerability** (private vulnerability
   reporting) on this repository.
   _Status: requested from the repository owner — if the button is not visible, it
   is not enabled yet._
2. If private reporting is not available, contact the repository owner
   ([@asaaaanmyrza](https://github.com/asaaaanmyrza)) through GitHub and ask for a
   private channel. Do not include exploit details in the first public message.

Please include:
- what is affected (file, page, branch or commit);
- steps to reproduce, using **synthetic data only**;
- the expected and the actual behaviour;
- possible impact.

Never include real personal data, passwords or secrets in a report.

## What happens next

The team will try to confirm the report, fix it in a separate branch and Pull Request,
and credit the reporter if they agree. Because this is a student project, **we do not
promise fixed response times**.

## Limitations

The demo runs entirely in the browser. Any client-side check (role switch, validation)
can be bypassed by editing the page; it demonstrates rules but is **not** a real
security control. A production service would need server-side validation,
authentication and access control.
