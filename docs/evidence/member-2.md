# Member 2 — Prototype & UX

## Contributor

Name: Talgatov Eldiyar

Role: Prototype & UX

## Contribution Overview

Designed the requirements and coordinated the AI-assisted implementation of the interactive Ulesh web prototype.

The prototype demonstrates food redistribution between donor organizations and charitable organizations through a complete simulated donation workflow.

## Implemented Features

- Responsive landing page
- Donor and charity workspaces
- Donation creation and management
- Donation catalog with search and filtering
- Request submission and approval
- Handover and receipt confirmation
- Donation status tracking
- Food safety validation
- Local demo data persistence
- Reset Demo functionality
- Offline-compatible frontend

## Technical Implementation

| Component | Responsibility |
|---|---|
| index.html | Application structure |
| styles.css | Visual design and responsive layouts |
| app.js | Interface rendering and user interactions |
| state.js | State management, validation and business logic |
| assets/ | Local SVG illustrations and branding |

All implementation files are located in the `prototype/` directory.

## Testing

Record the actual outcome of each manual test before marking it as passed.

- [ ] Local browser launch
- [ ] Donation creation
- [ ] Charity request submission
- [ ] Donor approval
- [ ] Handover and receipt confirmation
- [ ] Invalid quantity rejection
- [ ] Expired donation rejection
- [ ] Unknown allergen restriction
- [ ] Local data persistence
- [ ] Reset Demo
- [ ] Responsive layout
- [ ] Offline operation

Additional AI-assisted verification is documented in `prototype/README.md`.

## DPG Alignment

The prototype demonstrates the following principles:

- Open-source implementation and platform independence
- Data minimization through synthetic demonstration data
- Accessibility and responsive design
- Do No Harm through food safety validation
- Transparency about implementation limitations

## Known Limitations

The current implementation is a frontend prototype, not a production-ready platform.

Authentication, organization verification, centralized data storage and server-side security controls are outside the current scope.

Demo data is stored locally in the browser and is not synchronized across devices.

## AI Usage Disclosure

ChatGPT was used to develop product requirements, technical specifications and the implementation plan.

OpenAI Codex was used to generate and organize frontend source code, implement application functionality, and assist with testing.

The team member directed the implementation, reviewed the delivered prototype and is responsible for documenting actual verification results and integrating the code into the team repository.

## Deliverables

- Interactive frontend prototype
- Prototype documentation
- GitHub Issue and Pull Request
- Demonstration screenshots

## Live Demo

GitHub Pages deployment: pending verification.

## Repository

https://github.com/asaaaanmyrza/Ulesh
