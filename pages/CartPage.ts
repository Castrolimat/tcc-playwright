import type { Locator, Page } from '@playwright/test';

/** Página /view_cart. A tabela não tem data-qa: usam-se o id da tabela e as classes das células. */
export class CartPage {
  readonly linhas: Locator;

  constructor(page: Page) {
    this.linhas = page.locator('#cart_info_table tbody tr');
  }

  /** Linha do carrinho na posição `indice` (0 = primeira). */
  linha(indice: number): Locator {
    return this.linhas.nth(indice);
  }

  descricao(indice: number): Locator {
    return this.linha(indice).locator('.cart_description');
  }

  preco(indice: number): Locator {
    return this.linha(indice).locator('.cart_price');
  }

  quantidade(indice: number): Locator {
    return this.linha(indice).locator('.cart_quantity');
  }

  total(indice: number): Locator {
    return this.linha(indice).locator('.cart_total');
  }
}
