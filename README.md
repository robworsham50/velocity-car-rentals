# Velocity Car Rentals

A **fictional** demo website — static HTML, CSS and JavaScript, no build step. It exists as a
safe, shareable stand-in for client work: somewhere to demonstrate QA practice, test design and
automation without exposing anything confidential.

**Live site → https://robworsham50.github.io/velocity-car-rentals/**

---

## QA artefacts

A worked example of taking a User Story from Acceptance Criteria through to executable
Test Cases, authored against this site and mirrored from Azure DevOps:

| Document | |
|---|---|
| [User Stories & Test Cases](docs/user-stories-and-test-cases.md) | Rendered on GitHub |
| [Word version](docs/user-stories-and-test-cases.docx) | Download |

Two user stories, twelve test cases, seventy-five steps. They follow the conventions we use on
real projects:

- Test cases are derived from the story's Acceptance Criteria — never invented
- Gherkin-format titles: *"As a &lt;role&gt;, I should be able to …"*
- Each case links to its parent story and is tagged with the parent story ID
- Pre-Conditions are always Step 1, so a case is runnable by someone new to the feature
- One case per AC section, so one failure doesn't block the others
- Desktop and mobile are separate cases, and every story carries a negative case

Every pre-condition points at the live URL above, so the cases can be executed as written.

> **A note on what test design is for:** writing these cases surfaced a real inconsistency in
> this site. `404.html` is the only page without the mobile hamburger navigation toggle — all
> five content pages have it. The relevant test case is expected to fail until that's fixed.
> The defect was found before a single line of automation ran.

## The site

| Page | |
|---|---|
| [Home](https://robworsham50.github.io/velocity-car-rentals/) | Hero search widget with location autocomplete, featured vehicles |
| [Vehicles](https://robworsham50.github.io/velocity-car-rentals/vehicles.html) | Fleet listing with filters, sort and a booking modal |
| [Locations](https://robworsham50.github.io/velocity-car-rentals/locations.html) | Six branches, with 24/7 availability badges |
| [Deals](https://robworsham50.github.io/velocity-car-rentals/deals.html) | Promotional cards and a notification banner |
| [Contact](https://robworsham50.github.io/velocity-car-rentals/contact.html) | Form with client-side validation and a success state |

All interactive behaviour lives in a single `js/app.js`: notification banner, mobile nav,
location typeahead, booking modal, contact-form validation and vehicle filtering.

## Running it locally

There's no build step, so any static server will do:

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173/>. Note the deployed site is served from a
`/velocity-car-rentals/` path prefix, which some absolute links depend on.

## Automated tests

A config-driven **Playwright smoke test suite** (72/72 across Chromium, Firefox, WebKit and
mobile Safari) lives on the `add-smoke-tests` branch and is open as a pull request. It is not
yet merged into `main`, so the `npm` scripts it documents are only available on that branch.
