import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly tituloPrincipal: Locator;
  readonly linkSignupLogin: Locator;
  readonly linkLogout: Locator;

  constructor(private readonly page: Page) {
    this.tituloPrincipal = page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
    });
    this.linkSignupLogin = page.getByRole('link', { name: 'Signup / Login' });
    this.linkLogout = page.getByRole('link', { name: 'Logout' });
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
