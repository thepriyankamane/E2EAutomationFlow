# Manual Execution Summary

## Scope
- Source: `testcases/manual-test-cases.csv`
- Frontend target: `https://www.saucedemo.com`
- Backend target: `https://reqres.in`
- Execution date: 2026-07-01

## Discovered Test Cases
- Frontend UI cases: 10 (`TC-FE-01` through `TC-FE-10`)
- Backend API cases: 10 (`TC-BE-01` through `TC-BE-10`)
- Execution order preserved from the CSV.

## Frontend Exploration

### Stable selectors observed
- Login username: `[data-test="username"]`
- Login password: `[data-test="password"]`
- Login button: `[data-test="login-button"]`
- Error message: `[data-test="error"]`
- Sort dropdown: `[data-test="product-sort-container"]`
- Add backpack button: `[data-test="add-to-cart-sauce-labs-backpack"]`
- Remove backpack button: `[data-test="remove-sauce-labs-backpack"]`
- Cart link: `.shopping_cart_link`
- Cart badge: `.shopping_cart_badge`
- Checkout button: `[data-test="checkout"]`
- Checkout first name: `[data-test="firstName"]`
- Checkout last name: `[data-test="lastName"]`
- Checkout postal code: `[data-test="postalCode"]`
- Continue button: `[data-test="continue"]`
- Finish button: `[data-test="finish"]`
- Hamburger menu: `#react-burger-menu-btn`
- Logout link: `#logout_sidebar_link`

### Observed flows and results
- `TC-FE-01`: Valid login redirects to `/inventory.html`; Products page loads with 6 inventory items.
- `TC-FE-02`: Invalid password shows `Epic sadface: Username and password do not match any user in this service` and remains on login page.
- `TC-FE-03`: Locked user shows `Epic sadface: Sorry, this user has been locked out.` and remains on login page.
- `TC-FE-04`: Logout from burger menu redirects to login page; direct back navigation did not restore the inventory page in manual exploration.
- `TC-FE-05`: Refresh on `/inventory.html` kept the active session.
- `TC-FE-06`: Direct navigation to `/inventory.html` while logged out redirected back to login.
- `TC-FE-07`: Adding Sauce Labs Backpack incremented the cart badge to `1` and changed the CTA to Remove.
- `TC-FE-08`: Checkout flow completed successfully; confirmation header was `Thank you for your order!`.
- `TC-FE-09`: Sorting low-to-high and high-to-low reordered inventory correctly by price.
- `TC-FE-10`: Empty checkout form showed validation message `Error: First Name is required`.

### Dynamic behavior and waits
- No hard waits were required; application behavior was stable with Playwright auto-waiting.
- Inventory, cart, and checkout page transitions completed immediately after CTA clicks.
- Burger menu logout link became actionable after opening the side menu.

### Screenshots captured
- `exploration/screenshots/login-page.png`
- `exploration/screenshots/tc-fe-01-products-page.png`
- `exploration/screenshots/tc-fe-02-invalid-login-error.png`
- `exploration/screenshots/tc-fe-03-locked-user-error.png`
- `exploration/screenshots/tc-fe-04-logout-redirect.png`
- `exploration/screenshots/tc-fe-07-cart-badge.png`
- `exploration/screenshots/tc-fe-08-checkout-complete.png`
- `exploration/screenshots/tc-fe-09-sort-price.png`
- `exploration/screenshots/tc-fe-10-checkout-validation.png`

## Backend Exploration

### Endpoints exercised
- `POST /api/login`
- `POST /api/register`
- `GET /api/users/2`
- `GET /api/users/9999`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

### Observed results
- `TC-BE-01`: Valid login returned `200` with a token.
- `TC-BE-02`: Missing password returned `400` with `Missing password`.
- `TC-BE-03`: Unregistered email returned `400` with `user not found`.
- `TC-BE-04`: Expected protected-resource denial did not occur; endpoint returned `200` without authentication.
- `TC-BE-05`: Expected invalid-token denial did not occur; endpoint returned `200` even with an invalid token/key.
- `TC-BE-06`: Valid registration returned `200` with `id` and `token`.
- `TC-BE-07`: Missing password on registration returned `400` with `Missing password`.
- `TC-BE-08`: User `2` returned `200` with `id`, `email`, `first_name`, `last_name`, and `avatar`.
- `TC-BE-09`: Non-existent user `9999` returned `404`.
- `TC-BE-10`: Create returned `201`, update returned `200`, delete returned `204`.

## Defects and risks discovered during exploration
- `TC-BE-04`: ReqRes `GET /api/users/:id` does not enforce authentication as the test case expects.
- `TC-BE-05`: ReqRes accepts invalid auth input for `GET /api/users/:id` instead of returning `401` or `403`.
- The workflow prompt file exists at `.github/propmts/playwright-qa-workflow.md`; the requested `.github/prompts/...` path is not present in the workspace.
