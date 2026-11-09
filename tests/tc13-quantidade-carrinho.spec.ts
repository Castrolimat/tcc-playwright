import { test, expect } from '../fixtures/base';

const QUANTIDADE = 4;

test('TC13 - Verify Product quantity in Cart', async ({
  homePage,
  productDetailPage,
  cartModal,
  cartPage,
  page,
}) => {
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

  await test.step("4. Click 'View Product' for any product on home page", async () => {
    await homePage.clicarViewProductDoPrimeiro();
  });

  await test.step('5. Verify product detail is opened', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/product_details/1');
    await expect(productDetailPage.nome('Blue Top')).toBeVisible();
  });

  await test.step('6. Increase quantity to 4', async () => {
    await productDetailPage.definirQuantidade(QUANTIDADE);
  });

  await test.step("7. Click 'Add to cart' button", async () => {
    await productDetailPage.clicarAddToCart();
  });

  await test.step("8. Click 'View Cart' button", async () => {
    await cartModal.clicarViewCart();
  });

  await test.step('9. Verify that product is displayed in cart page with exact quantity', async () => {
    await expect(cartPage.linhas).toHaveCount(1);
    await expect(cartPage.descricao(0)).toContainText('Blue Top');
    await expect(cartPage.quantidade(0)).toHaveText(String(QUANTIDADE));
  });
});
