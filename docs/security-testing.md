# Ulesh — Security and Safety Test Plan

Tests for the v0.1.0 browser demo (`index.html`). All tests use **synthetic data**.

**Status rules:** `Not run` → not tested yet. `Passed` / `Failed` → only after a real
run, with the date, browser and commit. Never mark Passed without running the test.

Test environment: _browser + version_, _commit SHA / link_, _date_, tester: _name_.

| ID | Test | Input | Expected | Actual | Status |
|---|---|---|---|---|---|
| ST-01 | Expired use-by date | `useBy` = yesterday | Listing rejected with a clear message | — | Not run |
| ST-02a | Zero quantity | quantity = `0` | Rejected, message shown | — | Not run |
| ST-02b | Negative quantity | quantity = `-1` | Rejected, message shown | — | Not run |
| ST-03 | Pickup after use-by | pickup end later than `useBy` | Rejected, message shown | — | Not run |
| ST-04a | Unknown allergens | allergens = `Unknown` | Warning visible to charity; **Completed** is blocked | — | Not run |
| ST-04b | Missing allergens field | allergens left empty | Rejected (must choose allergens or Unknown) | — | Not run |
| ST-05 | Second active request | Charity requests an offer that is already **Requested** | Second request rejected | — | Not run |
| ST-06 | Wrong role action | In Charity role, try to approve a request | Approve button not available / action refused | — | Not run |
| ST-07 | HTML / script injection | foodName = `<b>test</b>` and `<img src=x onerror=alert(1)>` | Text shown literally, not bold; no alert | — | Not run |
| ST-08 | Real data not required | Complete the full flow | No field asks for real name, phone, email or address | — | Not run |
| ST-09 | Full happy path | Create → Request → Approve → both confirm | Status ends at **Completed** | — | Not run |
| ST-10 | Reject request | Restaurant rejects a request (offer not expired) | Status returns to **Available** | — | Not run |
| ST-11 | Reset demo | Click **Reset demo** | All demo data cleared | — | Not run |
| ST-12 | Console errors | Open DevTools → Console during ST-09 | No errors | — | Not run |

## Defects found

| Test ID | Issue link | Short description (no secrets) | Fixed in PR |
|---|---|---|---|
| — | — | — | — |

## Limitations

These are client-side checks. They show the rules of the product but can be bypassed by
editing the page in the browser. A production service needs the same checks on the server.
