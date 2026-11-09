import type { Locator, Page } from '@playwright/test';

/** Página /checkout ("Address Details" e "Review Your Order"). */
export class CheckoutPage {
  readonly tituloAddressDetails: Locator;
  readonly tituloReviewYourOrder: Locator;
  readonly enderecoEntrega: Locator;
  readonly enderecoCobranca: Locator;
  readonly linhasDoPedido: Locator;
  readonly campoComentario: Locator;
  readonly botaoPlaceOrder: Locator;

  constructor(page: Page) {
    this.tituloAddressDetails = page.getByRole('heading', { name: 'Address Details' });
    this.tituloReviewYourOrder = page.getByRole('heading', { name: 'Review Your Order' });
    // Os blocos de endereço e a tabela da revisão não têm data-qa: usam-se os ids.
    this.enderecoEntrega = page.locator('#address_delivery');
    this.enderecoCobranca = page.locator('#address_invoice');
    this.linhasDoPedido = page.locator('#cart_info tbody tr');
    this.campoComentario = page.locator('textarea[name="message"]');
    this.botaoPlaceOrder = page.getByRole('link', { name: 'Place Order' });
  }

  /** Linhas da revisão do pedido que contêm o texto (nome de produto ou "Total Amount"). */
  linhaDoPedido(texto: string): Locator {
    return this.linhasDoPedido.filter({ hasText: texto });
  }

  async preencherComentario(comentario: string) {
    await this.campoComentario.fill(comentario);
  }

  async clicarPlaceOrder() {
    await this.botaoPlaceOrder.click();
  }
}
