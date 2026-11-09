import type { Locator, Page } from '@playwright/test';

/** Telas "Account Created!" e "Account Deleted!" (ambas com botão Continue). */
export class ContaConfirmacaoPage {
  readonly tituloContaCriada: Locator;
  readonly tituloContaExcluida: Locator;
  readonly botaoContinue: Locator;

  constructor(page: Page) {
    this.tituloContaCriada = page.locator('[data-qa="account-created"]');
    this.tituloContaExcluida = page.locator('[data-qa="account-deleted"]');
    this.botaoContinue = page.locator('[data-qa="continue-button"]');
  }

  async clicarContinue() {
    await this.botaoContinue.click();
  }
}
