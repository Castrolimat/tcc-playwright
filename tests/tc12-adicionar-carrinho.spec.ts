import { test, expect } from '../fixtures/base';

const QUANTIDADE_ESPERADA = 1;

/** Converte "Rs. 500" em 500. */
function valorEmRupias(texto: string): number {
  return Number(texto.replace(/\D/g, ''));
}

test('TC12 - Add Products in Cart', async ({ homePage, productsPage, cartModal, cartPage, page }) => {
  await test.step('1. Launch browser', async () => {
    // Navegador aberto pelo Playwright (ver docs/interpretacoes.md, I-02).
  });

  await test.step("2. Navigate to url 'http://automationexercise.com'", async () => {
    await homePage.abrir();
  });

  await test.step('3. Verify that home page is visible successfully', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/');
    await expect(homePage.tituloPrincipal).toBeVisible();
  });

  await test.step("4. Click 'Products' button", async () => {
    await homePage.clicarProducts();
  });

  await test.step("5. Hover over first product and click 'Add to cart'", async () => {
    await productsPage.adicionarAoCarrinhoPeloHover(0);
  });

  await test.step("6. Click 'Continue Shopping' button", async () => {
    await cartModal.clicarContinueShopping();
  });

  await test.step("7. Hover over second product and click 'Add to cart'", async () => {
    await productsPage.adicionarAoCarrinhoPeloHover(1);
  });

  await test.step("8. Click 'View Cart' button", async () => {
    await cartModal.clicarViewCart();
  });

  await test.step('9. Verify both products are added to Cart', async () => {
    await expect(cartPage.linhas).toHaveCount(2);
    await expect(cartPage.descricao(0)).toContainText('Blue Top');
    await expect(cartPage.descricao(1)).toContainText('Men Tshirt');
  });

  await test.step('10. Verify their prices, quantity and total price', async () => {
    for (const indice of [0, 1]) {
      await expect(cartPage.preco(indice)).toHaveText(/Rs\. \d+/);
      const preco = valorEmRupias(await cartPage.preco(indice).innerText());
      await expect(cartPage.quantidade(indice)).toHaveText(String(QUANTIDADE_ESPERADA));
      await expect(cartPage.total(indice)).toHaveText(`Rs. ${preco * QUANTIDADE_ESPERADA}`);
    }
  });
});
