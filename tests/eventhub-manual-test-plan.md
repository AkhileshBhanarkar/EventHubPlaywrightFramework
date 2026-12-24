# EventHub Manual Test Plan — Independent API-Authenticated Cases

## Application Overview

Every TC is independent: it must create its own API and browser contexts and must not depend on execution order, state, or a token from another TC. At the start of every TC, POST to {API_BASE_URL}/auth/login using a secret-managed test account; assert success, extract the bearer token from the documented AuthResponse, call GET /auth/me with that token, and verify the returned identity. Before navigating the fresh browser context to {UI_BASE_URL}, set localStorage key eventhub_token to the token; then verify the authenticated account indicator in the UI. Never put credentials or tokens in this plan or source. Use a dedicated test-user account for customer flows, an admin-capable test account for admin flows, and a separate pre-provisioned empty account for the zero-bookings case. For data setup, use API GET /events to find a suitable event and POST /bookings with unique test customer data; record every created booking/event ID. Clean up only the exact disposable IDs with DELETE /bookings/{id} or DELETE /events/{id}. Do not use Clear all bookings on shared accounts. Run API mutations only against an approved non-production/test environment; do not mutate production data. Login and registration UI scenarios are excluded; API login is setup for every case, not a test under test.

## Test Scenarios

### 1. SC01: Home page

**Seed:** `tests/seed.spec.ts`

#### 1.1. TC01: Verify authenticated home page content

**File:** `tests/manual-scenarios/home.spec.ts`

**Steps:**
  1. Independently run the per-TC API login and fresh browser-context bootstrap defined in the overview; open the home route.
    - expect: API login and GET /auth/me succeed; the fresh UI context is authenticated as the expected test identity.
    - expect: The home page shows Discover & Book Amazing Events, featured events, primary browse actions, authenticated navigation, and the account indicator.
  2. Review the featured cards and the lower-page call to action.
    - expect: Featured cards identify their events and offer a route to details/booking.
    - expect: Explore All Events routes to /events; no blocking error or stale prior-TC data is present.

#### 1.2. TC02: Navigate from home to event discovery

**File:** `tests/manual-scenarios/home.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; open the home page and select Browse Events, View all, or Explore All Events.
    - expect: The browser navigates to /events and displays Upcoming Events.
    - expect: Search, category, and city controls are available with default values.

#### 1.3. TC03: Open a featured event from home

**File:** `tests/manual-scenarios/home.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; use GET /events to select an available featured event and note its ID/title.
    - expect: The API fixture lookup succeeds and returns the selected event identity.
  2. Open home, select that featured event's title or Book Now action.
    - expect: The detail route contains the selected event ID and title, matching the API fixture.

#### 1.4. TC04: Open My Bookings from the home shortcut

**File:** `tests/manual-scenarios/home.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; do not reuse a browser context from another case.
    - expect: The account indicator matches the API-authenticated test user.
  2. Select the home page My Bookings shortcut.
    - expect: /bookings opens and displays only records belonging to the authenticated user.
    - expect: The page does not show another user's booking data.

#### 1.5. TC05: Verify footer navigation

**File:** `tests/manual-scenarios/home.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; open the home page and scroll to the footer.
    - expect: The footer and its EventHub Practice App links are visible.
  2. Follow Browse Events, My Bookings, Manage Events, and API Documentation links, returning to the home page between checks.
    - expect: Each internal link opens the expected route.
    - expect: API Documentation opens the EventHub API Docs URL; external academy and hiring-platform links use their configured destinations.

### 2. SC02: Event listing and discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. TC01: Verify default event list and card information

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; use GET /events as a read-only fixture check, then open /events with no query parameters.
    - expect: The page shows Upcoming Events and its introduction.
    - expect: Each displayed card matches an event returned by the API and shows title, category, date, venue/city, price, seat availability, and a details/booking link.
    - expect: Category and city filters start at All Categories and All Cities.

#### 2.2. TC02: Search events by title and venue

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; call GET /events and select a unique substring from an existing event title or venue.
    - expect: A suitable read-only event fixture is available; no data is created.
  2. Open /events, enter the substring in Search events, venues…, then replace it with a different case variant.
    - expect: Results match the entered search against available event content and exclude nonmatches.
    - expect: The relevant event remains discoverable with the case variant; search state is reflected in the URL where supported.

#### 2.3. TC03: Filter events by category and city

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; use GET /events to choose a category/city combination with known matching records.
    - expect: The fixture data provides at least one match; no fixture mutation is required.
  2. Open /events, select the category and city filters, then change only the city while retaining the category.
    - expect: The first result set contains only records matching both filters.
    - expect: Changing one filter preserves the other selection and updates results and URL state consistently.

#### 2.4. TC04: Show no-results state for unmatched filters

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; open /events and enter a unique search string that cannot match any event.
    - expect: A No events found message and guidance to adjust filters are displayed.
    - expect: No event cards are presented as matches and the page remains usable.

#### 2.5. TC05: Clear search and filters

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; open /events, set a search term and at least one filter, then select Clear filters.
    - expect: Search and both filters return to their defaults.
    - expect: Query parameters are cleared, all available events return, and any no-results message disappears.

#### 2.6. TC06: Open event details from a listing card

**File:** `tests/manual-scenarios/events.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; call GET /events and note the ID/title of a selected available event.
    - expect: The selected event exists in the fixture response.
  2. Open /events and select that event title or its Book Now action.
    - expect: The browser opens the matching /events/{id} detail route and the displayed title matches the selected event.
    - expect: Browser Back returns to the listing without a broken page.

### 3. SC03: Event detail and ticket booking

**Seed:** `tests/seed.spec.ts`

#### 3.1. TC01: Verify event detail information

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events and GET /events/{id} for one available event, then open its detail route.
    - expect: API responses identify the same event and return its detail fields.
  2. Compare the UI detail page with the API fixture.
    - expect: Title, category, featured marker if applicable, description, date/time, venue, city, available seats, and price match the event data.
    - expect: The booking form is for the same event and shows the same per-ticket price.

#### 3.2. TC02: Verify event breadcrumb navigation

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; use GET /events to select a valid event and open /events/{id}.
    - expect: The detail page corresponds to the selected API event.
  2. Select the Events breadcrumb.
    - expect: The browser returns to /events and the event listing is visible.

#### 3.3. TC03: Verify ticket quantity and total calculation

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events/{id} and choose an event with enough inventory for the displayed maximum; open its detail page.
    - expect: The event has positive available seats and the booking form starts at quantity one.
  2. Increase quantity once, record the displayed total, decrease to one, and attempt to decrease again.
    - expect: Quantity increments once and total equals quantity multiplied by price per ticket.
    - expect: At quantity one, decrement is disabled and quantity cannot fall below one.
  3. Increase quantity to the allowed maximum or inventory boundary and attempt one more increment.
    - expect: The control prevents quantity exceeding its displayed maximum/remaining seats.
    - expect: The total remains correct at every quantity and no booking is submitted.

#### 3.4. TC04: Validate required booking fields

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events/{id} to choose a bookable event and open the detail page.
    - expect: The event has at least one available seat; record its initial inventory through the API.
  2. Leave Full Name, Email, and Phone Number blank and select Confirm Booking.
    - expect: Required field validation blocks submission and identifies the first invalid required field.
    - expect: No booking is created and event inventory is unchanged.

#### 3.5. TC05: Validate malformed booking contact details

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; choose a bookable event with GET /events/{id}; record initial inventory.
    - expect: The event has sufficient inventory for one ticket.
  2. Enter a valid name, malformed email, and malformed phone number; submit the form.
    - expect: Invalid contact details are rejected with clear validation feedback.
    - expect: No booking is created and inventory remains at its recorded value.

#### 3.6. TC06: Complete a valid booking through the UI

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events/{id}, choose an event with sufficient seats, and record its current inventory.
    - expect: The selected event exists and has enough seats for the planned quantity.
  2. Open the event, select a quantity of two if available (otherwise one), enter valid disposable name/email/phone values, verify the displayed total, and confirm once.
    - expect: A success/confirmation state displays a booking ID or reference.
    - expect: The displayed total equals quantity times unit price; the booking is confirmed and appears in My Bookings with matching data.
    - expect: Inventory decreases exactly by the booked quantity.
  3. Use the returned booking ID to DELETE only this disposable booking through the API; GET the event again.
    - expect: The targeted test booking is removed/cancelled according to the API contract and inventory is restored consistently.
    - expect: No unrelated booking is changed.

#### 3.7. TC07: Reject a booking with no remaining inventory

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh browser bootstrap; in an approved test environment create a disposable event via POST /events with one seat, then reserve that one seat via POST /bookings; record event and booking IDs.
    - expect: The setup API calls succeed and the event has zero remaining seats before UI validation.
  2. Open the event detail page and try to select/submit a ticket.
    - expect: Booking controls prevent a quantity above remaining inventory or submission returns a clear sold-out/inventory error.
    - expect: No second booking is created and inventory does not become negative.
  3. DELETE the disposable booking and event by their recorded IDs.
    - expect: Only the two fixtures created by this TC are cleaned up.

#### 3.8. TC08: Handle a nonexistent event URL

**File:** `tests/manual-scenarios/event-booking.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; use GET /events to confirm a chosen nonexistent ID is absent, then navigate to /events/{nonexistentId}.
    - expect: The UI displays Event not found with an explanation and a Browse Events action.
    - expect: No booking form is displayed; Browse Events returns to /events.

### 4. SC04: My Bookings page

**Seed:** `tests/seed.spec.ts`

#### 4.1. TC01: Verify empty bookings state

**File:** `tests/manual-scenarios/my-bookings.spec.ts`

**Steps:**
  1. Independently perform API login using a dedicated pre-provisioned user with no booking history; verify identity with GET /auth/me and bootstrap a fresh browser context.
    - expect: This user has zero bookings before navigation; do not clear a shared account to create the empty state.
  2. Open /bookings.
    - expect: A clear no-bookings/empty state appears with a useful browse-events route.
    - expect: No other user's data or booking row is displayed.

#### 4.2. TC02: Verify booking summaries from API-seeded data

**File:** `tests/manual-scenarios/my-bookings.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events and POST /bookings for one event with unique disposable customer details; record booking ID/reference and inventory.
    - expect: The API reports successful creation and returns identifiers needed for UI assertion and cleanup.
  2. Open /bookings and locate only the booking created by this TC.
    - expect: The row shows matching reference/ID, event title/date/city, confirmed status, quantity, booking date, and total.
    - expect: Other account bookings, if present, remain unchanged.
  3. DELETE the created booking by its exact ID through the API.
    - expect: Cleanup targets only this TC's booking.

#### 4.3. TC03: Open a booking from the list

**File:** `tests/manual-scenarios/my-bookings.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events and POST /bookings for a disposable booking; record ID/reference.
    - expect: The booking exists and belongs to the authenticated test account.
  2. Open /bookings and select View Details on the row matching the recorded reference.
    - expect: The detail route contains the recorded booking ID/reference and matching event details.
  3. DELETE the exact disposable booking using the API.
    - expect: Only this TC's seeded booking is cleaned up.

#### 4.4. TC04: Cancel a test booking from the list

**File:** `tests/manual-scenarios/my-bookings.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; create one disposable booking via POST /bookings and record its ID and event inventory.
    - expect: The booking is confirmed and visible to the authenticated test account.
  2. Open /bookings, choose Cancel Booking for the row matching this ID, inspect the prompt, and confirm only this booking.
    - expect: Any confirmation names/describes cancellation and requires explicit confirmation.
    - expect: The target booking changes to cancelled or is removed according to UI behavior; no other row is affected.
    - expect: GET /bookings/{id} and GET /events/{eventId} confirm consistent status and inventory restoration.

#### 4.5. TC05: Clear all bookings with disposable data only

**File:** `tests/manual-scenarios/my-bookings.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap using a dedicated disposable account; create two test bookings via POST /bookings and record both IDs.
    - expect: The account contains only these disposable bookings; never use an account with unrelated records.
  2. Open /bookings, select Clear all bookings, inspect the warning, and confirm.
    - expect: The UI clearly warns that the action clears all bookings before execution.
    - expect: Both test bookings are removed/cancelled and the empty state is shown.
  3. Query each recorded booking through the API and clean up any remaining test records individually.
    - expect: No unrelated account data is affected and cleanup uses only recorded IDs.

### 5. SC05: Booking details and refund

**Seed:** `tests/seed.spec.ts`

#### 5.1. TC01: Verify booking detail sections from API-seeded booking

**File:** `tests/manual-scenarios/booking-details.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; GET /events and POST /bookings for a disposable single-ticket booking; record the response fields and ID.
    - expect: The API returns a confirmed booking linked to the authenticated test account.
  2. Open the booking's View Details route from /bookings.
    - expect: Event Details, Customer Details, Payment Summary, Booking Information, booking status, and reference are visible.
    - expect: Event, contact, quantity, unit price, total, booking date, and ID match the API response.
    - expect: Back to My Bookings returns to /bookings.
  3. DELETE the exact test booking through the API.
    - expect: Only this TC's booking is cleaned up.

#### 5.2. TC02: Check refund eligibility for a single-ticket booking

**File:** `tests/manual-scenarios/booking-details.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; create one confirmed single-ticket booking with POST /bookings and record its ID.
    - expect: The booking is confirmed and has exactly one ticket.
  2. Open its detail page and select Check eligibility for refund?.
    - expect: A loading indicator appears while the request runs.
    - expect: The result clearly states eligibility and the reason; the observed single-ticket case reports eligible for a full refund.
  3. DELETE the exact test booking using the API.
    - expect: Only the booking created by this TC is cleaned up.

#### 5.3. TC03: Cancel a booking from its detail page

**File:** `tests/manual-scenarios/booking-details.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; seed one disposable confirmed booking with POST /bookings and record its ID/event ID.
    - expect: The booking exists and is displayed in My Bookings.
  2. Open its detail page, select Cancel Booking, inspect any confirmation, and confirm.
    - expect: The page reports cancellation and updates status/available actions consistently.
    - expect: GET /bookings/{id} confirms the cancellation and GET /events/{eventId} confirms inventory behavior.
    - expect: No other booking is modified.

#### 5.4. TC04: Handle an invalid booking ID

**File:** `tests/manual-scenarios/booking-details.spec.ts`

**Steps:**
  1. Independently perform API login and fresh UI bootstrap; call GET /bookings/{nonexistentId} to verify the ID is absent, then navigate to that UI route.
    - expect: The page displays Booking not found and states that it does not exist or may have been cancelled.
    - expect: View My Bookings navigates to /bookings; no private record details are shown.

### 6. SC06: Admin event management

**Seed:** `tests/seed.spec.ts`

#### 6.1. TC01: Verify event creation form and event table

**File:** `tests/manual-scenarios/admin-events.spec.ts`

**Steps:**
  1. Independently perform API login with an admin-capable test account, verify role/identity with GET /auth/me, and bootstrap a fresh browser context.
    - expect: The account has admin access; the test does not depend on another TC's session.
  2. Open Admin > Manage Events and inspect the form and All Events table.
    - expect: The form has title, description, category, city, venue, date/time, price, total seats, optional image URL, and Add Event controls.
    - expect: Categories are selectable; event rows show title/category/city/date/price/seats and mark seeded featured rows read-only.
    - expect: No event is created or modified by this inspection.

#### 6.2. TC02: Create an event through UI and verify it

**File:** `tests/manual-scenarios/admin-events.spec.ts`

**Steps:**
  1. Independently API-login as admin and bootstrap fresh UI; verify the approved test server. Record baseline event IDs with GET /events.
    - expect: The test environment is non-production and the event has a unique test title.
  2. Fill every required field with valid values (unique title, description, category, city, venue, future date/time, positive price/seats) and an optional valid image URL; select Add Event.
    - expect: The form accepts valid values and reports success once.
    - expect: The new event appears in the admin table and GET /events returns it.
  3. Open the new event in the UI and compare all submitted values; DELETE that exact event ID via API after assertions.
    - expect: The detail page matches the submitted event data and initial seat count.
    - expect: The API confirms only the new test event is removed during cleanup.

#### 6.3. TC03: Validate event form constraints

**File:** `tests/manual-scenarios/admin-events.spec.ts`

**Steps:**
  1. Independently API-login as admin and bootstrap fresh UI; record existing event IDs via GET /events.
    - expect: The account can access the event form and the baseline is available to detect unintended creation.
  2. Submit with each required field blank in turn, then test invalid date, zero/negative price or seats, and malformed image URL.
    - expect: Required and invalid fields show validation and block creation.
    - expect: GET /events shows no unintended event; seeded/previous events remain unchanged.

#### 6.4. TC04: Verify event limit behavior using disposable fixtures

**File:** `tests/manual-scenarios/admin-events.spec.ts`

**Steps:**
  1. Independently API-login as admin in a dedicated non-production environment; use POST /events to create only disposable test events until the UI's custom-event limit is reached; record all IDs and order.
    - expect: The test setup does not touch featured events or production data.
  2. Open Manage Events, verify the six-event limit warning, then attempt one additional valid UI-created test event.
    - expect: The warning accurately states the cap and oldest-event replacement behavior.
    - expect: If replacement occurs, only the oldest disposable event is replaced; no featured or unrelated event changes.
  3. DELETE any remaining disposable event IDs through the API.
    - expect: Cleanup is restricted to this TC's recorded IDs.

#### 6.5. TC05: Verify featured event records are read-only

**File:** `tests/manual-scenarios/admin-events.spec.ts`

**Steps:**
  1. Independently API-login as admin and bootstrap fresh UI; capture featured event IDs and values using GET /events.
    - expect: The API fixture response identifies the records used for comparison.
  2. Open Manage Events and inspect the featured rows and their actions.
    - expect: Featured rows are marked read-only and do not expose unsupported edit/delete controls.
    - expect: Their values match the API baseline and remain unchanged.

### 7. SC07: Admin booking management

**Seed:** `tests/seed.spec.ts`

#### 7.1. TC01: Verify admin booking table

**File:** `tests/manual-scenarios/admin-bookings.spec.ts`

**Steps:**
  1. Independently API-login with an admin-capable test account and bootstrap a new browser context.
    - expect: GET /auth/me confirms the expected admin identity and role.
  2. Open Admin > Manage Bookings; use GET /bookings as a read-only comparison.
    - expect: The page shows a total count and Ref, Customer, Event, Qty, Total, Status, Date, and Actions columns.
    - expect: Rows match API records and only authorized admin context can access the table.

#### 7.2. TC02: Filter admin bookings by status

**File:** `tests/manual-scenarios/admin-bookings.spec.ts`

**Steps:**
  1. Independently API-login as admin; create one disposable confirmed booking via POST /bookings and a second disposable booking that is cancelled via DELETE /bookings/{id}; record both IDs.
    - expect: API GET confirms one confirmed and one cancelled fixture and no non-test record is changed.
  2. Bootstrap the admin UI and open Manage Bookings; select Confirmed, Cancelled, then All Statuses.
    - expect: Each status filter shows only matching rows and an accurate count.
    - expect: All Statuses restores both test rows.
    - expect: A status with no matching records shows No bookings found.
  3. Clean up remaining test bookings individually through API.
    - expect: Cleanup uses only the IDs created by this TC.

#### 7.3. TC03: View a booking from admin table

**File:** `tests/manual-scenarios/admin-bookings.spec.ts`

**Steps:**
  1. Independently API-login as admin; create one disposable booking via API and record its ID/reference.
    - expect: The test booking is available to the admin list.
  2. Bootstrap the admin UI, open Manage Bookings, and select View for the row matching the recorded reference.
    - expect: The detail page has the same booking reference, customer/event summary, quantity, and total as API data.
  3. DELETE the exact test booking by API.
    - expect: Only this case's test booking is cleaned up.

#### 7.4. TC04: Cancel a booking from the admin table

**File:** `tests/manual-scenarios/admin-bookings.spec.ts`

**Steps:**
  1. Independently API-login as admin; create one disposable confirmed booking via API and record its ID/event ID.
    - expect: The booking is confirmed and available to the admin list.
  2. Bootstrap admin UI, open Manage Bookings, and select Cancel for that exact test row; confirm the action.
    - expect: The row changes to cancelled status and appears under the Cancelled filter.
    - expect: GET /bookings/{id} and GET /events/{eventId} show consistent cancellation and inventory.
    - expect: No booking other than this disposable record changes.

### 8. SC08: API documentation and major API flows

**Seed:** `tests/seed.spec.ts`

#### 8.1. TC01: Verify API Docs page and endpoint groups

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login using the test identity and bootstrap a fresh authenticated EventHub context.
    - expect: The authenticated UI is ready and the case does not reuse another case's context.
  2. Open API Docs from EventHub navigation; inspect title, version, server selector, endpoint groups, and schema list.
    - expect: EventHub API Docs loads with its version and server selector.
    - expect: Events, Bookings, Health, Config, and schemas are present.
    - expect: Auth docs may be visible, but login and registration endpoint tests remain excluded.

#### 8.2. TC02: Verify event read APIs and UI representation

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap fresh UI; call GET /events and GET /events/{id} for an existing event.
    - expect: Both calls return documented success responses and the detail ID matches the request.
  2. Open the same event in the UI using its ID.
    - expect: The UI title, category, location, price, and availability correspond to API event data.
    - expect: GET for a nonexistent ID returns the documented not-found result; the UI route shows Event not found with Browse Events.

#### 8.3. TC03: Verify event create/update/delete using test API data

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login as admin in an approved non-production environment; POST /events with unique valid test fields and record the created ID.
    - expect: Creation returns the documented success status and event representation.
  2. Open that event in UI; update one non-critical field with PUT /events/{id} and refresh the UI.
    - expect: The UI shows the API-updated value and other fields remain unchanged.
  3. DELETE only this event ID; request it again and verify it is absent/not found.
    - expect: Deletion follows the documented contract and no seeded/featured event is changed.

#### 8.4. TC04: Verify booking API lifecycle and UI consistency

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap fresh UI; GET /events, then POST /bookings for a disposable event with unique customer data; record booking ID, reference, quantity, and initial inventory.
    - expect: Booking creation returns documented identifiers and confirmed data.
    - expect: Inventory is decremented atomically by the requested quantity.
  2. Open My Bookings and the matching detail page; call GET /bookings, GET /bookings/{id}, and GET /bookings/ref/{ref}.
    - expect: The UI and all GET responses agree on booking identity, status, event, quantity, and total.
  3. Attempt a malformed or over-capacity API booking, then DELETE the disposable valid booking and re-read event inventory.
    - expect: Invalid request returns documented validation/inventory error without partial booking or negative inventory.
    - expect: The valid test booking cancellation follows contract and inventory is consistent.

#### 8.5. TC05: Verify health and public configuration APIs

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap fresh UI; open API Docs and call GET /health and GET /config using the approved test server.
    - expect: Both endpoints return documented successful status codes and response shapes.
    - expect: Health indicates service state; config exposes only public feature flags.

#### 8.6. TC06: Verify API authorization behavior

**File:** `tests/manual-scenarios/api-docs.spec.ts`

**Steps:**
  1. Independently API-login, extract token, verify GET /auth/me with Bearer token, and open the authenticated EventHub UI.
    - expect: The authorized identity matches the test account and UI displays that identity.
  2. Using a separate unauthenticated API context, call a documented protected endpoint; repeat with the valid bearer token.
    - expect: Unauthenticated access is rejected with the documented authorization response.
    - expect: Authorized access succeeds only for permitted operations and account scope.

### 9. SC09: Global navigation and session

**Seed:** `tests/seed.spec.ts`

#### 9.1. TC01: Verify authenticated navigation between major pages

**File:** `tests/manual-scenarios/session-navigation.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap a new browser context; open the home page.
    - expect: The header identity matches the API-authenticated test user.
  2. Navigate via the header to Home, Events, My Bookings, API Docs, and Admin pages; use the Admin identity only for admin routes.
    - expect: Every link opens its expected route and content.
    - expect: Authentication remains valid across navigation; no prior TC state is required.

#### 9.2. TC02: Verify logout ends the session

**File:** `tests/manual-scenarios/session-navigation.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap fresh UI; confirm the account indicator, then select Logout.
    - expect: The session ends and the app routes to /login.
    - expect: Authenticated navigation and account indicator disappear.

#### 9.3. TC03: Verify protected-route redirect after logout

**File:** `tests/manual-scenarios/session-navigation.spec.ts`

**Steps:**
  1. Independently API-login and bootstrap fresh UI, select Logout, then directly navigate to /bookings.
    - expect: The browser is redirected to /login and protected booking details are not exposed.
    - expect: This case does not reuse the logout result or browser context of TC02.
