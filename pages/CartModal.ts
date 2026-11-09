import type { Locator, Page } from '@playwright/test';

/** Modal "Added!" que abre depois de qualquer "Add to cart". */
export class CartModal {
  readonly botaoContinueShopping: Locator;
  readonly linkViewCart: Locator;

  constructor(page: Page) {
    this.botaoContinueShopping = page.getByRole('button', { name: 'Continue Shopping' });
    this.linkViewCart = page.getByRole('link', { name: 'View Cart' });
  }

  async clicarContinueShopping() {
    await this.botaoContinueShopping.click();
  }

  async clicarViewCart() {
    await this.linkViewCart.click();
  }
}
