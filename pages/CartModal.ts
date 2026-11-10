import type { Locator, Page } from '@playwright/test';

/** Modal "Added!" que abre depois de qualquer "Add to cart". */
export class CartModal {
  readonly modal: Locator;
  readonly botaoContinueShopping: Locator;
  readonly linkViewCart: Locator;

  constructor(page: Page) {
    // O modal não tem data-qa nem nome acessível: usa-se o id.
    this.modal = page.locator('#cartModal');
    this.botaoContinueShopping = page.getByRole('button', { name: 'Continue Shopping' });
    this.linkViewCart = page.getByRole('link', { name: 'View Cart' });
  }

  async clicarContinueShopping() {
    await this.botaoContinueShopping.click();
    // O modal fecha com animação (fade): um hover feito durante ela pode se perder e o
    // overlay do próximo card se recolher antes do clique. Espera o modal sumir de fato.
    await this.modal.waitFor({ state: 'hidden' });
  }

  async clicarViewCart() {
    await this.linkViewCart.click();
  }
}
