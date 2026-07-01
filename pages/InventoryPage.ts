import { Page, Locator } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly sortDropdown: Locator;
  readonly hamburgerMenu: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.hamburgerMenu = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  async addToCart(productDataTest: string) {
    await this.page.getByTestId(productDataTest).click();
  }

  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(value);
  }

  async logout() {
    await this.hamburgerMenu.click();
    await this.logoutLink.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async getProductPrices(): Promise<number[]> {
    const priceEls = this.page.locator('.inventory_item_price');
    const texts = await priceEls.allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }
}
