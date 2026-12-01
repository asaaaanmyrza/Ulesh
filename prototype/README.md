# Ulesh community food exchange

Ulesh is a student prototype for coordinating food donations between kitchens and charities in Almaty. Every organization, collection point, and listing is fictional. Use fictional information for your own demonstration listings.

## Local launch

Extract the entire ZIP and open `prototype/index.html` in a current browser with JavaScript enabled. Keep the four frontend files beside the `assets` folder. The app uses local scripts, system fonts, and local SVG artwork. The GitHub repository link opens an external destination when selected.

## GitHub Pages

1. Upload the extracted `prototype/` folder to the root of your repository on your publishing branch.
2. In repository **Settings → Pages**, choose **Deploy from a branch**, select that branch and **/(root)**, then save.
3. Once Pages finishes deployment, open the site's **/prototype/** path. For the Ulesh repository, the expected path is `https://asaaaanmyrza.github.io/Ulesh/prototype/`.

The same files also work at the site root if you upload the folder's contents there. Navigation uses URL fragments, so a donation detail link can be reloaded without server rewrites. Demo listing IDs created locally belong to the browser holding those records.

## Implementation

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic app shell, skip link, notification region, native dialog, and ordered classic scripts. |
| `styles.css` | Typography, color, responsive layouts, focus indicators, and reduced-motion styles. |
| `state.js` | Date-relative seed data, validation, local persistence, eligibility checks, expiry, and all business transactions. |
| `app.js` | Hash routing, role selection, form handling, searches, status tracking, and accessible interaction feedback. |
| `assets/` | Six original SVG illustrations and brand assets. |

A donation stores its owner, food and pickup information, current status, request history, event history, and separate handover and receipt timestamps. Both dashboards read these records. Counts and filtered lists are derived when a view is rendered.

### Functions to explain

- **seed** creates seven examples relative to the current time. **reset** replaces the Ulesh snapshot with fresh samples, preserving other browser storage.
- **parseTime** converts an Almaty date and time to an epoch timestamp. A round trip rejects impossible dates. Display uses a fixed UTC+5 offset independently of the device's timezone.
- **validate** returns a map of field names to individual errors. **publish** checks donor identity and validation before creating an Available listing.
- **actions** determines the operations available to a specific organization on a particular record. **transition** reloads current data, checks expiry, checks the operation again, updates the record and request together, appends a dated event, and saves the snapshot.
- **refresh** expires uncollected listings at the earlier of pickup end and use-by time. It runs when rendering, before mutations, and periodically while the page is open.
- **route** interprets the fragment into a workspace, organization, and view. **render** draws that view. **write** serializes mutations across same-origin tabs where the browser provides Web Locks. The app escapes text inserted into templates and uses textContent for inline errors and notifications.

## Workflow rules

| Action | Result |
| --- | --- |
| Donor publishes valid food | Available in the charity catalog. |
| Charity requests the full listing | Requested, with one pending request. |
| Donor approves | Approved, awaiting collection. |
| Donor confirms physical handover | Still Approved, displayed as Awaiting receipt. |
| Charity confirms receipt | Completed, with both confirmation times recorded. |
| Charity withdraws a pending request or donor rejects it | Available again while eligible. The previous request outcome stays in history. |
| Donor cancels before handover | Cancelled. Any active request closes. |
| Collection deadline passes before handover | Expired. An active request expires with the listing. |
| Collection deadline passes after handover | The charity can still acknowledge the earlier handover. |

A positive quantity, storage conditions, and an allergen declaration are required. Pickup must start before it ends and end by the use-by time. A pickup window already in progress can be published while it is still open. Unknown allergens allow coordination to begin. The owner must clarify them before handover. Handover is available only during the pickup window.

## Suggested defense demonstration

1. Open **Donor workspace → Create donation** as Juniper Kitchen. Enter a fictional soup listing and select **Allergen information is unknown**.
2. Set quantity to zero and try to publish. Show the inline error, then enter a positive quantity. Keep the default pickup window for an immediately collectible example.
3. Publish, switch to charity, return to **Donation catalog**, search for the food, and request it. Open **My requests** to show the pending record.
4. Switch to the donor on the listing and approve. Show that the handover control is unavailable while the allergen warning is present.
5. Clarify the ingredients, for example **Contains celery**, and confirm handover. Point out **Awaiting receipt**.
6. Switch to charity and confirm receipt. Open the activity log, then show the donor's updated Completed count. Reload to demonstrate persistence.
7. For a second branch, withdraw or reject a pending request and show its history. Use **Reset demo** to return to the original sample set.

## Executed verification

- 47 domain checks covered invalid quantities and dates, required fields, owner and role restrictions, duplicate requests, cancellation, rejection, withdrawal, terminal states, pickup deadlines, late acknowledgment, persistence, reset isolation, and fallback on storage failure.
- A Chromium browser test exercised the interactive workflow, inline validation, unknown-allergen clarification, form text containing literal markup, catalog search and filters, persistence after reload, storage denial, two-tab updates, keyboard menu operation, and dialog dismissal.
- Seven screens were checked at widths of 320, 390, 580, 768, 1024, and 1440 CSS pixels. All 42 checks passed without horizontal overflow. Desktop and mobile screenshots were visually inspected.
- Browser tests used offline request interception to supply the application's actual files at a repository-style subpath. All illustrated landing-page assets decoded. The tested flows produced no uncaught page errors or requests to external resources.

The managed browser blocked direct file URL navigation before the app loaded. Its shared preview relay also failed to start. Direct-file behavior was reviewed structurally. Browser interaction tests used the offline fixture setup described above. Hosted GitHub Pages deployment, other browser engines, assistive-technology sessions, and physical devices remain unverified.

## Prototype boundaries

The simulated donor selector covers all three fictional kitchens. Role switching on a listing selects its owner for the donor view. The charity role represents Common Table Collective. The only saved data is this browser's demonstration snapshot under `ulesh.prototype.v1`. Browsers can restrict localStorage on file URLs or in private mode. If unavailable, the current session continues in memory.

There is no backend, identity verification, cross-device coordination, or independently verified food-safety check. A real deployment needs server-enforced access control and validation, verified organizations, privacy controls, and legal and food-safety review. The project follows Digital Public Goods principles and supports SDGs 2, 12, and 17. The open-source project is shared under the MIT License.

[Ulesh project repository](https://github.com/asaaaanmyrza/Ulesh)
