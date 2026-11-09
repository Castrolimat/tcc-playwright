import type { Locator, Page } from '@playwright/test';

export class HomePage {
  readonly tituloPrincipal: Locator;
  readonly linkSignupLogin: Locator;

  constructor(private readonly page: Page) {
    this.tituloPrincipal = page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
    });
    this.linkSignupLogin = page.getByRole('link', { name: 'Signup / Login' });
  }

  async abrir() {
    await this.page.goto('http://automationexercise.com');
  }

  async clicarSignupLogin() {
    await this.linkSignupLogin.click();
  }
}
