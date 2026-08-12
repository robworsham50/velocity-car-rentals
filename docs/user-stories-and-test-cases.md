# Velocity Car Rentals — User Stories & Test Cases

*Example artefacts from Azure DevOps — `worsham-demos` / `Web-Platform-Demo`*

This document is a worked example of how we take a User Story from Acceptance Criteria through to executable Test Cases. It was produced against Velocity Car Rentals, a fictional demo site, so it can be shared freely without exposing client work.

Every artefact below exists in Azure DevOps and follows our standing conventions:
• Test cases are written from the story's Acceptance Criteria — never invented
• Titles use Gherkin form: "As a <role>, I should be able to …"
• Each case is linked to its parent story via the Tests / Tested By relationship
• Each case is tagged with its parent story ID, which drives query-based suite filtering
• Pre-Conditions are always Step 1, so a case is runnable by someone new to the feature
• One case per Acceptance Criteria section, so one failure does not block the others
• Desktop and mobile are separate cases, and every story carries at least one negative case
• Steps are capped at roughly 9 to keep a case reviewable and re-runnable

> Worth noting: writing these cases surfaced a real inconsistency in the build. The 404 page is the only page on the site without the mobile hamburger navigation toggle — all five content pages have it. Acceptance Criteria AC3 on the 404 story pins the expected behaviour, and the corresponding mobile test case is expected to fail until that gap is closed. That is test design doing its job: the defect was found before a line of test automation ran.

---

## User Story #18 — New: Locations Page - Location Cards with 24/7 Availability Badges

| Field | Value |
|---|---|
| Work item type | User Story |
| State | New |
| Iteration | Web-Platform-Demo |
| Tags | Component; Frontend; Sprint-1; VelocityDemo |
| Test cases | 6 |

### Story

As a customer planning a rental,
I want to see every Velocity pickup location with its address, phone number and opening hours,
So that I can choose a branch that is convenient and open when I need it.
Page: /locations.html — "Our Locations"
Context: Velocity operates six branches across Texas. Four are airport locations open 24/7; two are downtown branches with limited hours. Customers repeatedly arrive after hours at downtown branches, so availability must be obvious at a glance.
Test URL: https://robworsham50.github.io/velocity-car-rentals/ (public GitHub Pages deployment of the demo site)

### Acceptance Criteria

AC1 — Page loads with all six locations
• The Locations page loads with hero title "Our Locations" and subtitle "Convenient pickup at major airports and city centers".
• Exactly six location cards render in the locations grid.
• Locations shown: Houston Hobby Airport, Houston IAH, Dallas/Fort Worth Airport, Downtown Houston, Austin-Bergstrom Airport, Downtown Dallas.
AC2 — Each card shows complete contact details
• Every card displays the branch name as a heading, a street address, a phone number, and an Hours line.
• Phone numbers render in (NNN) NNN-NNNN format.
• No card renders with an empty address, phone or hours value.
AC3 — 24/7 availability is visually distinguished
• The four airport locations display an "Open 24/7" badge and hours of "24 hours / 7 days".
• The two downtown locations display no badge and show their real hours (Mon-Fri 7am-9pm, Sat-Sun 8am-6pm).
• Exactly four badges appear on the page.
AC4 — Responsive layout
• At 375x667 (mobile) the grid reflows to a single column with no horizontal scroll.
• All six cards remain reachable by vertical scrolling and no content is clipped.
• The mobile navigation toggle is available in the header.
AC5 — Accessibility
• Each location card is an <article> element with an <h3> heading.
• The header navigation exposes role="navigation" with aria-label="Main navigation", and the footer exposes role="contentinfo".
• Heading order is logical: a single <h1> followed by <h3> card headings.

### Test Cases (6)

#### Test Case #19 — As a customer, I should be able to see all six rental locations on the Locations page

*State: Ready · Tags: 18; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Use a desktop viewport of 1440x900 in Chrome. | Browser is open at the desktop viewport. |
| 2 | Navigate to /locations.html. | The Locations page loads. The browser tab title is "Locations \| Velocity Car Rentals". |
| 3 | Observe the page hero. | The h1 reads "Our Locations" and the subtitle reads "Convenient pickup at major airports and city centers". |
| 4 | Count the location cards in the locations grid. | Exactly six location cards are displayed. |
| 5 | Read the branch name on each card. | The six names are: Houston Hobby Airport, Houston IAH, Dallas/Fort Worth Airport, Downtown Houston, Austin-Bergstrom Airport, Downtown Dallas. |
| 6 | Open Dev Tools (F12) and inspect the grid container. | Six elements with class "location-card" are present in the DOM, each an element. |

#### Test Case #20 — As a customer, I should be able to see complete contact details on each location card

*State: Ready · Tags: 18; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. | Browser is open at the desktop viewport. |
| 2 | Navigate to /locations.html. | The Locations page loads with six location cards. |
| 3 | For each card, confirm a street address is displayed. | All six cards show a non-empty street address including city, state and ZIP. |
| 4 | For each card, confirm a phone number is displayed. | All six cards show a phone number in (NNN) NNN-NNNN format, for example (713) 555-0101. |
| 5 | For each card, confirm the Hours line is displayed. | All six cards show an "Hours:" label followed by a non-empty hours value. |
| 6 | Open Dev Tools and inspect one card's HTML structure. | The card contains elements with classes location-card__address, location-card__phone and location-card__hours, none of which are empty. |

#### Test Case #21 — As a customer, I should be able to identify which locations are open 24/7

*State: Ready · Tags: 18; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. | Browser is open at the desktop viewport. |
| 2 | Navigate to /locations.html. | The Locations page loads with six location cards. |
| 3 | Count the "Open 24/7" badges on the page. | Exactly four badges are displayed. |
| 4 | Identify which cards carry the badge. | The badge appears on Houston Hobby Airport, Houston IAH, Dallas/Fort Worth Airport and Austin-Bergstrom Airport. |
| 5 | Read the Hours value on each badged card. | Each badged card shows "24 hours / 7 days". |
| 6 | Open Dev Tools and inspect a badge element. | The badge uses class location-card__badge and its text content is "Open 24/7". |

#### Test Case #22 — As a customer, I should see the locations grid adapt to a mobile viewport

*State: Ready · Tags: 18; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Open Dev Tools device toolbar and select a 375x667 viewport (iPhone SE). | Browser is emulating a mobile viewport. |
| 2 | Navigate to /locations.html. | The Locations page loads at mobile width. |
| 3 | Observe the locations grid layout. | Location cards are stacked in a single column. |
| 4 | Scroll the page horizontally. | No horizontal scrolling is possible; document scrollWidth does not exceed the viewport width. |
| 5 | Scroll vertically to the bottom of the page. | All six location cards are reachable and no card content is clipped or overlapping. |
| 6 | Confirm the mobile navigation toggle is present in the header. | The hamburger toggle button is visible and has aria-label "Open navigation menu" with aria-expanded="false". |

#### Test Case #23 — As a customer, I should be able to navigate the Locations page using assistive technology

*State: Ready · Tags: 18; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. Dev Tools available. | Browser is open at the desktop viewport. |
| 2 | Navigate to /locations.html and inspect the header navigation in Dev Tools. | The nav element has role="navigation" and aria-label="Main navigation". |
| 3 | Inspect the footer element. | The footer has role="contentinfo". |
| 4 | Inspect the heading structure using the Dev Tools Accessibility pane. | There is exactly one h1 ("Our Locations"), followed by h3 headings for each location card. No heading level is skipped between h1 and h3 within the cards. |
| 5 | Inspect each location card element. | Each card is a semantic element rather than a plain div. |
| 6 | Press Tab repeatedly from the top of the page. | Focus moves through the header navigation links in visual order and each focused link shows a visible focus indicator. |

#### Test Case #24 — As a customer, I should NOT see a 24/7 badge on downtown locations with limited hours

*State: Ready · Tags: 18; Component; Negative; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. | Browser is open at the desktop viewport. |
| 2 | Navigate to /locations.html. | The Locations page loads with six location cards. |
| 3 | Locate the Downtown Houston card. | The card is displayed and shows NO "Open 24/7" badge. |
| 4 | Read the Hours value on the Downtown Houston card. | Hours read "Mon-Fri 7am-9pm, Sat-Sun 8am-6pm" and not "24 hours / 7 days". |
| 5 | Locate the Downtown Dallas card and repeat the two checks above. | The Downtown Dallas card also shows no badge and the same limited hours. |
| 6 | Open Dev Tools and query the page for badge elements. | Only four badge elements exist in total, and neither downtown card contains one. |

---

## User Story #25 — New: 404 Error Page - Recovery Navigation and Consistent Global Header

| Field | Value |
|---|---|
| Work item type | User Story |
| State | New |
| Iteration | Web-Platform-Demo |
| Tags | Component; Frontend; Sprint-1; VelocityDemo |
| Test cases | 6 |

### Story

As a visitor who has followed a broken or outdated link,
I want a clear error page that offers me obvious ways back into the site,
So that I can continue browsing instead of abandoning the site.
Page: /404.html — "We couldn't find that page"
Context: The site is statically hosted, so the 404 page is also the fallback for any unmatched route. It must therefore work as a standalone entry point: a visitor may land on it as the very first page they ever see.
Note from test design: while writing these cases against the current build, the 404 page was found to be the only page without the mobile hamburger navigation toggle — all five content pages include it. AC3 pins the expected behaviour, and TC "...consistent header navigation on mobile" is expected to FAIL against the current build until that gap is closed.
Test URL: https://robworsham50.github.io/velocity-car-rentals/ (public GitHub Pages deployment of the demo site)

### Acceptance Criteria

AC1 — The error page renders for an unknown URL
• Requesting a URL that does not exist serves the 404 page.
• The page displays the code "404", the heading "We couldn't find that page", and explanatory text stating the page may have been moved or no longer exists.
• The browser tab title is "Page Not Found | Velocity Car Rentals".
AC2 — Three recovery actions are offered
• Exactly three call-to-action buttons are shown: Back to Home, Browse Vehicles, Contact Us.
• Each button navigates to its target page and returns HTTP 200.
• "Back to Home" is styled as the primary action; the other two are secondary.
AC3 — Global header and footer are consistent with the rest of the site
• The header shows the Velocity logo and all five main navigation links (Home, Vehicles, Locations, Deals, Contact).
• The mobile hamburger toggle is present and functional, matching every other page.
• The footer is present with role="contentinfo".
AC4 — Links resolve correctly from any depth
• All header and CTA links use root-relative paths so they resolve correctly even when the 404 is served for a deep URL such as /velocity-car-rentals/some/deep/path.
• No link resolves to a nested, non-existent path.
AC5 — The page is clean and not indexable as content
• The page loads with no JavaScript console errors.
• No notification banner is rendered on the 404 page.

### Test Cases (6)

#### Test Case #26 — As a visitor, I should be able to see the 404 page when I request a URL that does not exist

*State: Ready · Tags: 25; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900, Dev Tools available. | Browser is open at the desktop viewport. |
| 2 | Navigate to a URL that does not exist, for example /this-page-does-not-exist. | The 404 error page is served. |
| 3 | Observe the large error code near the top of the page. | The code "404" is displayed prominently. |
| 4 | Read the page heading. | The h1 reads "We couldn't find that page". |
| 5 | Read the explanatory paragraph below the heading. | Text states the page may have been moved or no longer exists and invites the visitor to use the links below. |
| 6 | Check the browser tab title. | The title is "Page Not Found \| Velocity Car Rentals". |
| 7 | Open the Dev Tools Network tab and reload, then inspect the document request. | The document response status is 404, not 200. |

#### Test Case #27 — As a visitor, I should be able to return to the site using the three recovery links

*State: Ready · Tags: 25; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. Start on the 404 page via an unknown URL. | The 404 error page is displayed. |
| 2 | Count the call-to-action buttons in the recovery links area. | Exactly three buttons are displayed: Back to Home, Browse Vehicles, Contact Us. |
| 3 | Confirm the visual hierarchy of the three buttons. | "Back to Home" is rendered as the primary style; "Browse Vehicles" and "Contact Us" are secondary. |
| 4 | Click "Back to Home". | The home page loads with h1 "Find Your Perfect Ride". |
| 5 | Return to the 404 page and click "Browse Vehicles". | The vehicles page loads with h1 "Our Fleet". |
| 6 | Return to the 404 page and click "Contact Us". | The contact page loads with h1 "Contact Us". |
| 7 | In Dev Tools Network, confirm the status of each of the three destination pages. | All three destinations return HTTP 200. |

#### Test Case #28 — As a visitor, I should be able to reach any main section from the 404 page header

*State: Ready · Tags: 25; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. Start on the 404 page. | The 404 error page is displayed. |
| 2 | Observe the site header. | The Velocity logo is displayed and links to the home page. |
| 3 | Count the links in the header navigation. | Five navigation links are present: Home, Vehicles, Locations, Deals, Contact. |
| 4 | Click each navigation link in turn, returning to the 404 page between clicks. | Each link loads its corresponding page successfully with the expected h1. |
| 5 | Inspect the footer at the bottom of the page. | The footer is present and contains the copyright line. |
| 6 | Open Dev Tools and inspect the footer element. | The footer element exposes role="contentinfo". |

#### Test Case #29 — As a visitor, I should see consistent header navigation on the 404 page on mobile

*State: Ready · Tags: 25; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Open Dev Tools device toolbar and select a 375x667 viewport. | Browser is emulating a mobile viewport. |
| 2 | Navigate to any content page, for example /locations.html, and observe the header. | A hamburger navigation toggle is visible with aria-label "Open navigation menu". |
| 3 | Navigate to a URL that does not exist so the 404 page is served. | The 404 error page is displayed at mobile width. |
| 4 | Observe the header on the 404 page. | A hamburger navigation toggle is present, matching the behaviour of the content pages. |
| 5 | Tap the hamburger toggle. | The navigation menu expands and aria-expanded changes to "true". |
| 6 | Tap a navigation link from the expanded menu. | The selected page loads successfully. |
| 7 | Confirm no horizontal scrolling is introduced at mobile width. | The page does not scroll horizontally and all recovery links remain reachable. |

#### Test Case #30 — As a visitor, I should be able to use the 404 page links when served for a deep URL

*State: Ready · Tags: 25; Component; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. Dev Tools available. | Browser is open at the desktop viewport. |
| 2 | Navigate to a deep URL that does not exist, for example /some/deep/missing/path. | The 404 error page is served. |
| 3 | Open Dev Tools and inspect the href of each header navigation link. | Every href is root-relative and resolves to the site root, not to a path nested under the requested deep URL. |
| 4 | Inspect the href of each of the three recovery CTA buttons. | All three hrefs are root-relative. |
| 5 | Click "Back to Home". | The home page loads successfully rather than producing a second 404. |
| 6 | Repeat with the header "Vehicles" link from the deep 404 URL. | The vehicles page loads successfully. |

#### Test Case #31 — As a visitor, I should NOT see the 404 error page content on a valid page URL

*State: Ready · Tags: 25; Component; Negative; Sprint-1; VelocityDemo*

| # | Action | Expected Result |
|---|---|---|
| 1 | PRE-CONDITIONS: Velocity Car Rentals site is live at https://robworsham50.github.io/velocity-car-rentals/ (public demo). Desktop viewport 1440x900. Dev Tools console open. | Browser is open with the console visible. |
| 2 | Navigate to each valid page in turn: /index.html, /vehicles.html, /locations.html, /deals.html, /contact.html. | Each page loads its own content. |
| 3 | On each page, confirm the 404 error code is absent. | No "404" error code element and no "We couldn't find that page" heading appear on any valid page. |
| 4 | Check the document response status for each valid page in the Network tab. | Each valid page returns HTTP 200, not 404. |
| 5 | Navigate to an unknown URL, then check the console. | The 404 page loads with no JavaScript console errors. |
| 6 | Confirm no notification banner is rendered on the 404 page. | No notification banner element is present on the 404 page. |

---
