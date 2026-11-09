import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly tituloPrincipal: Locator;
  readonly linkSignupLogin: Locator;
  readonly linkLogout: Locator;
  readonly linkDeleteAccount: Locator;
  readonly linkProducts: Locator;
  readonly linkCart: Locator;
  readonly linkContactUs: Locator;

  constructor(private readonly page: Page) {
    // O título se repete nos 3 slides do carrossel; na troca de slide mais de um fica
    // visível. Só o slide atual tem a classe "active" (docs/interpretacoes.md, I-01).
    this.tituloPrincipal = page.locator('#slider-carousel .item.active').getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
    });
    this.linkSignupLogin = page.getByRole('link', { name: 'Signup / Login' });
    this.linkLogout = page.getByRole('link', { name: 'Logout' });
    this.linkDeleteAccount = page.getByRole('link', { name: 'Delete Account' });
    // O nome acessível começa com o glifo do ícone (ex.: " Products"), então `exact: true`
    // não casa. A regex ancorada equivale ao exato: aceita só o ícone antes do rótulo.
    this.linkProducts = page.getByRole('link', { name: /^\W*Products$/ });
    this.linkCart = page.getByRole('link', { name: /^\W*Cart$/ });
    this.linkContactUs = page.getByRole('link', { name: 'Contact us' });
  }

  async clicarContactUs() {
    await this.linkContactUs.click();
  }

  /** Passa o mouse no card (indice 0 = primeiro) da lista "Features Items" e clica no "Add to cart" do overlay. */
  async adicionarAoCarrinhoPeloHover(indice: number) {
    // Antes do "load" o layout ainda se mexe e o clique no overlay erra o alvo.
    await this.page.waitForLoadState('load');
    const card = this.page.locator('.features_items .product-image-wrapper').nth(indice);
    // Card inteiro na tela antes do hover: se o "Add to cart" do overlay ficar fora dela,
    // o clique rola a página, o mouse sai do card e o overlay some.
    await card.getByRole('link', { name: 'View Product' }).scrollIntoViewIfNeeded();
    await card.hover();
    await card.locator('.overlay-content').getByText('Add to cart').click();
  }

  async clicarCart() {
    await this.linkCart.click();
  }

  /** "View Product" do primeiro card da lista "Features Items" da home. */
  async clicarViewProductDoPrimeiro() {
    await this.page
      .locator('.features_items .product-image-wrapper')
      .first()
      .getByRole('link', { name: 'View Product' })
      .click();
  }

  async clicarProducts() {
    await this.linkProducts.click();
  }

  async clicarDeleteAccount() {
    await this.linkDeleteAccount.click();
  }

  /** Cabeçalho "Logged in as <nome>" exibido após o login (só no #header, nome exato). */
  textoLogadoComo(nome: string): Locator {
    return this.page.locator('#header').getByText(`Logged in as ${nome}`, { exact: true });
  }

  async clicarLogout() {
    await this.linkLogout.click();
  }

  async abrir() {
    await this.page.goto('http://automationexercise.com');
  }

  async clicarSignupLogin() {
    await this.linkSignupLogin.click();
  }
}
