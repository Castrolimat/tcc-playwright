import type { Locator, Page } from '@playwright/test';
import { adicionarAoCarrinhoPeloHover } from './ProductCard';

/** Página /products ("All Products"). */
export class ProductsPage {
  readonly tituloAllProducts: Locator;
  readonly cardsDeProdutos: Locator;
  readonly campoBusca: Locator;
  readonly botaoBusca: Locator;
  readonly tituloSearchedProducts: Locator;

  constructor(private readonly page: Page) {
    this.tituloAllProducts = page.getByRole('heading', { name: 'All Products' });
    this.campoBusca = page.getByPlaceholder('Search Product');
    // O botão de busca não tem texto nem data-qa: usa-se o id.
    this.botaoBusca = page.locator('#submit_search');
    this.tituloSearchedProducts = page.getByRole('heading', { name: 'Searched Products' });
    // O site não tem data-qa nos cards: usa-se a classe do wrapper de cada produto.
    this.cardsDeProdutos = page.locator('.features_items .product-image-wrapper');
  }

  get primeiroCard(): Locator {
    return this.cardsDeProdutos.first();
  }

  /** Nome de um produto na lista (o card tem uma cópia no overlay de hover; usa-se a visível). */
  nomeDoProduto(nome: string): Locator {
    return this.cardsDeProdutos.locator('.productinfo p').filter({ hasText: nome });
  }

  get nomesDosProdutos(): Locator {
    return this.cardsDeProdutos.locator('.productinfo p');
  }

  /** Passa o mouse no card (indice 0 = primeiro) e clica no "Add to cart" do overlay. */
  async adicionarAoCarrinhoPeloHover(indice: number) {
    await adicionarAoCarrinhoPeloHover(this.page, this.cardsDeProdutos.nth(indice));
  }

  async preencherBusca(termo: string) {
    await this.campoBusca.fill(termo);
  }

  async clicarBuscar() {
    // A busca é feita por script do site: clicado antes do "load", o botão não faz nada.
    await this.page.waitForLoadState('load');
    await this.botaoBusca.click();
  }

  async clicarViewProductDoPrimeiro() {
    await this.primeiroCard.getByRole('link', { name: 'View Product' }).click();
  }
}
