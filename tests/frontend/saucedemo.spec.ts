import { test, expect } from '../../fixtures/pageFixtures';

test.describe('Login Module', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-FE-01 - Verify login with valid credentials', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
    await expect(page.locator('.inventory_item')).toHaveCount(6);
  });

  test('TC-FE-02 - Verify login fails with invalid credentials', async ({ loginPage, page }) => {
    await loginPage.login('standard_user', 'wrong_password');
    await expect(page).toHaveURL('/');
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match any user in this service'
    );
  });

  test('TC-FE-03 - Verify login is blocked for a locked-out user', async ({ loginPage, page }) => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    await expect(page).toHaveURL('/');
    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });
});

test.describe('Logout Module', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-FE-04 - Verify logout terminates the session', async ({ inventoryPage, page }) => {
    await inventoryPage.logout();
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('username')).toBeVisible();

    // Verify back button does not restore the session
    await page.goBack();
    await expect(page).toHaveURL('/');
  });
});

test.describe('Session Module', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-FE-05 - Verify session remains active after page refresh', async ({ page }) => {
    await page.reload();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('TC-FE-06 - Verify protected page cannot be opened directly without login', async ({ page }) => {
    // Logout first then attempt direct access
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL('/');

    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('username')).toBeVisible();
  });
});

test.describe('Cart Module', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-FE-07 - Verify product can be added to cart', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart('add-to-cart-sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await expect(page.getByTestId('remove-sauce-labs-backpack')).toBeVisible();
  });
});

test.describe('Catalog Module', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC-FE-09 - Verify products can be sorted by price', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const ascPrices = await inventoryPage.getProductPrices();
    for (let i = 0; i < ascPrices.length - 1; i++) {
      expect(ascPrices[i]).toBeLessThanOrEqual(ascPrices[i + 1]);
    }

    await inventoryPage.sortBy('hilo');
    const descPrices = await inventoryPage.getProductPrices();
    for (let i = 0; i < descPrices.length - 1; i++) {
      expect(descPrices[i]).toBeGreaterThanOrEqual(descPrices[i + 1]);
    }
  });
});

test.describe('Checkout Module', () => {
  test.beforeEach(async ({ loginPage, inventoryPage, page }) => {
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory\.html/);
    await inventoryPage.addToCart('add-to-cart-sauce-labs-backpack');
    await inventoryPage.openCart();
  });

  test('TC-FE-08 - Verify complete checkout flow', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    await checkoutPage.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });

  test('TC-FE-10 - Verify checkout fails when required fields are empty', async ({ cartPage, checkoutPage, page }) => {
    await cartPage.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    await checkoutPage.continue();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });
});
