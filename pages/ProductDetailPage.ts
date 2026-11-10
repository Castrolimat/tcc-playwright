import type { Locator, Page } from '@playwright/test';

/** Página /product_details/{id}. Os dados ficam em .product-information (sem data-qa). */
export class ProductDetailPage {
  private readonly informacoes: Locator;
  readonly campoQuantidade: Locator;
  readonly botaoAddToCart: Locator;

  constructor(private readonly page: Page) {
    this.informacoes = page.locator('.product-information');
    // O campo "Quantity" não tem data-qa nem label associada: usa-se o id.
    this.campoQuantidade = page.locator('#quantity');
    this.botaoAddToCart = page.getByRole('button', { name: 'Add to cart' });
  }

  async definirQuantidade(quantidade: number) {
    await this.campoQuantidade.fill(String(quantidade));
  }

  async clicarAddToCart() {
    // O botão (type="button", sem form) adiciona via script do site e abre o modal "Added!":
    // clicado antes do "load", não faz nada.
    await this.page.waitForLoadState('load');
    await this.botaoAddToCart.click();
  }

  nome(texto: string): Locator {
    return this.informacoes.getByRole('heading', { name: texto, exact: true });
  }

  categoria(texto: string): Locator {
    return this.informacoes.getByText(texto, { exact: true });
  }

  preco(texto: string): Locator {
    return this.informacoes.getByText(texto, { exact: true });
  }

  disponibilidade(texto: string): Locator {
    return this.informacoes.getByText(`Availability: ${texto}`, { exact: true });
  }

  condicao(texto: string): Locator {
    return this.informacoes.getByText(`Condition: ${texto}`, { exact: true });
  }

  marca(texto: string): Locator {
    return this.informacoes.getByText(`Brand: ${texto}`, { exact: true });
  }
}
