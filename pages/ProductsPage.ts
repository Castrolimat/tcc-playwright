import type { Locator, Page } from '@playwright/test';

/** Página /products ("All Products"). */
export class ProductsPage {
  readonly tituloAllProducts: Locator;
  readonly cardsDeProdutos: Locator;

  constructor(page: Page) {
    this.tituloAllProducts = page.getByRole('heading', { name: 'All Products' });
    // O site não tem data-qa nos cards: usa-se a classe do wrapper de cada produto.
    this.cardsDeProdutos = page.locator('.features_items .product-image-wrapper');
  }

  get primeiroCard(): Locator {
    return this.cardsDeProdutos.first();
  }

  async clicarViewProductDoPrimeiro() {
    await this.primeiroCard.getByRole('link', { name: 'View Product' }).click();
  }
}
