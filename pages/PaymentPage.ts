import type { Locator, Page } from '@playwright/test';

/** Páginas /payment (dados do cartão) e /payment_done/{valor} ("ORDER PLACED!"). */
export class PaymentPage {
  readonly campoNomeNoCartao: Locator;
  readonly campoNumeroDoCartao: Locator;
  readonly campoCvc: Locator;
  readonly campoMesExpiracao: Locator;
  readonly campoAnoExpiracao: Locator;
  readonly botaoPayAndConfirm: Locator;
  readonly tituloOrderPlaced: Locator;
  readonly textoPedidoConfirmado: Locator;

  constructor(page: Page) {
    this.campoNomeNoCartao = page.locator('[data-qa="name-on-card"]');
    this.campoNumeroDoCartao = page.locator('[data-qa="card-number"]');
    this.campoCvc = page.locator('[data-qa="cvc"]');
    this.campoMesExpiracao = page.locator('[data-qa="expiry-month"]');
    this.campoAnoExpiracao = page.locator('[data-qa="expiry-year"]');
    this.botaoPayAndConfirm = page.locator('[data-qa="pay-button"]');
    this.tituloOrderPlaced = page.locator('[data-qa="order-placed"]');
    this.textoPedidoConfirmado = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async preencherPagamento(cartao: { nome: string; numero: string; cvc: string; mes: string; ano: string }) {
    await this.campoNomeNoCartao.fill(cartao.nome);
    await this.campoNumeroDoCartao.fill(cartao.numero);
    await this.campoCvc.fill(cartao.cvc);
    await this.campoMesExpiracao.fill(cartao.mes);
    await this.campoAnoExpiracao.fill(cartao.ano);
  }

  async clicarPayAndConfirmOrder() {
    await this.botaoPayAndConfirm.click();
  }
}
