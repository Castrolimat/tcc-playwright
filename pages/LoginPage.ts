import type { Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly tituloLogin: Locator;
  readonly campoEmail: Locator;
  readonly campoSenha: Locator;
  readonly botaoLogin: Locator;
  readonly erroCredenciais: Locator;

  constructor(page: Page) {
    this.tituloLogin = page.getByRole('heading', { name: 'Login to your account' });
    // A página tem dois campos "Email Address" (login e signup): usa-se o data-qa.
    this.campoEmail = page.locator('[data-qa="login-email"]');
    this.campoSenha = page.locator('[data-qa="login-password"]');
    this.botaoLogin = page.locator('[data-qa="login-button"]');
    this.erroCredenciais = page.getByText('Your email or password is incorrect!');
  }

  async preencherCredenciais(email: string, senha: string) {
    await this.campoEmail.fill(email);
    await this.campoSenha.fill(senha);
  }

  async clicarLogin() {
    await this.botaoLogin.click();
  }
}
