import type { Locator, Page } from '@playwright/test';

/** Página /view_cart. A tabela não tem data-qa: usam-se o id da tabela e as classes das células. */
export class CartPage {
  readonly linhas: Locator;
  readonly botaoProceedToCheckout: Locator;
  /** Link "Register / Login" do modal que abre ao tentar o checkout sem estar logado. */
  readonly linkRegisterLogin: Locator;

  constructor(private readonly page: Page) {
    this.linhas = page.locator('#cart_info_table tbody tr');
    // O botão é um <a> sem href: não tem role de link.
    this.botaoProceedToCheckout = page.getByText('Proceed To Checkout', { exact: true });
    this.linkRegisterLogin = page.locator('#checkoutModal').getByRole('link', { name: 'Register / Login' });
  }

  async clicarProceedToCheckout() {
    // O modal do checkout é aberto pelo script do site: clicado antes do "load", o botão não faz nada.
    await this.page.waitForLoadState('load');
    await this.botaoProceedToCheckout.click();
  }

  async clicarRegisterLogin() {
    await this.linkRegisterLogin.click();
  }

  /** Linha do carrinho na posição `indice` (0 = primeira). */
  linha(indice: number): Locator {
    return this.linhas.nth(indice);
  }

  /** Linhas cuja descrição contém o nome do produto. */
  linhasDoProduto(nome: string): Locator {
    return this.linhas.filter({ hasText: nome });
  }

  /** Clica no "X" da linha do produto `nome` (o link do X não tem texto nem data-qa). */
  async removerProduto(nome: string) {
    // O "X" só funciona depois que o script do site é carregado: antes do "load", o clique não faz nada.
    await this.page.waitForLoadState('load');
    await this.linhasDoProduto(nome).locator('.cart_delete a').click();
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
