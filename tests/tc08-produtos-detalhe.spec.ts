import { test, expect } from '../fixtures/base';

test('TC08 - Verify All Products and product detail page', async ({
  homePage,
  productsPage,
  productDetailPage,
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

  await test.step("4. Click on 'Products' button", async () => {
    await homePage.clicarProducts();
  });

  await test.step('5. Verify user is navigated to ALL PRODUCTS page successfully', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/products');
    await expect(productsPage.tituloAllProducts).toBeVisible();
  });

  await test.step('6. The products list is visible', async () => {
    await expect(productsPage.primeiroCard).toBeVisible();
  });

  await test.step("7. Click on 'View Product' of first product", async () => {
    await productsPage.clicarViewProductDoPrimeiro();
  });

  await test.step('8. User is landed to product detail page', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/product_details/1');
  });

  await test.step(
    '9. Verify that detail detail is visible: product name, category, price, availability, condition, brand',
    async () => {
      await expect(productDetailPage.nome('Blue Top')).toBeVisible();
      await expect(productDetailPage.categoria('Category: Women > Tops')).toBeVisible();
      await expect(productDetailPage.preco('Rs. 500')).toBeVisible();
      await expect(productDetailPage.disponibilidade('In Stock')).toBeVisible();
      await expect(productDetailPage.condicao('New')).toBeVisible();
      await expect(productDetailPage.marca('Polo')).toBeVisible();
    },
  );
});
