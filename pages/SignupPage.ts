import type { Locator, Page } from '@playwright/test';

/** Bloco "New User Signup!" da tela /login. */
export class SignupPage {
  readonly tituloNovoUsuario: Locator;
  readonly campoNome: Locator;
  readonly campoEmail: Locator;
  readonly botaoSignup: Locator;

  constructor(page: Page) {
    this.tituloNovoUsuario = page.getByRole('heading', { name: 'New User Signup!' });
    // A página tem dois campos "Email Address" (login e signup): usa-se o data-qa.
    this.campoNome = page.locator('[data-qa="signup-name"]');
    this.campoEmail = page.locator('[data-qa="signup-email"]');
    this.botaoSignup = page.locator('[data-qa="signup-button"]');
  }

  async preencherNomeEEmail(nome: string, email: string) {
    await this.campoNome.fill(nome);
    await this.campoEmail.fill(email);
  }

  async clicarSignup() {
    await this.botaoSignup.click();
  }
}
