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
    this.tituloPrincipal = page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
    });
    this.linkSignupLogin = page.getByRole('link', { name: 'Signup / Login' });
    this.linkLogout = page.getByRole('link', { name: 'Logout' });
    this.linkDeleteAccount = page.getByRole('link', { name: 'Delete Account' });
    this.linkProducts = page.getByRole('link', { name: 'Products' });
    this.linkCart = page.getByRole('link', { name: 'Cart' });
    this.linkContactUs = page.getByRole('link', { name: 'Contact us' });
  }

  async clicarContactUs() {
    await this.linkContactUs.click();
  }

  /** Passa o mouse no card (indice 0 = primeiro) da lista "Features Items" e clica no "Add to cart" do overlay. */
  async adicionarAoCarrinhoPeloHover(indice: number) {
    const card = this.page.locator('.features_items .product-image-wrapper').nth(indice);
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

  /** Cabeçalho "Logged in as <nome>" exibido após o login. */
  textoLogadoComo(nome: string): Locator {
    return this.page.getByText(`Logged in as ${nome}`);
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
