import { test, expect } from '../fixtures/base';

test('TC17 - Remove Products From Cart', async ({ homePage, cartModal, cartPage, page }) => {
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

  await test.step('4. Add products to cart', async () => {
    // Os dois primeiros produtos da home (docs/interpretacoes.md, I-21).
    await homePage.adicionarAoCarrinhoPeloHover(0);
    await cartModal.clicarContinueShopping();
    await homePage.adicionarAoCarrinhoPeloHover(1);
    await cartModal.clicarContinueShopping();
  });

  await test.step("5. Click 'Cart' button", async () => {
    await homePage.clicarCart();
  });

  await test.step('6. Verify that cart page is displayed', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/view_cart');
    await expect(cartPage.linhasDoProduto('Blue Top')).toBeVisible();
    await expect(cartPage.linhasDoProduto('Men Tshirt')).toBeVisible();
  });

  await test.step("7. Click 'X' button corresponding to particular product", async () => {
    await cartPage.removerProduto('Blue Top');
  });

  await test.step('8. Verify that product is removed from the cart', async () => {
    await expect(cartPage.linhas).toHaveCount(1);
    await expect(cartPage.linhasDoProduto('Men Tshirt')).toBeVisible();
    await expect(cartPage.linhasDoProduto('Blue Top')).toHaveCount(0);
  });
});
