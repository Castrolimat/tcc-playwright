import { test, expect } from '../fixtures/base';
import { BUSCA_PRODUTO } from '../data/usuarios';

// Resultado esperado da busca "Top" (docs/interpretacoes.md, I-13).
const PRODUTOS_ENCONTRADOS = [
  'Blue Top',
  'Winter Top',
  'Summer White Top',
  'Madame Top For Women',
  'Fancy Green Top',
  'Sleeves Printed Top - White',
  'Half Sleeves Top Schiffli Detailing - Pink',
  'Frozen Tops For Kids',
  'Full Sleeves Top Cherry - Pink',
  'Printed Off Shoulder Top - White',
  'Sleeves Top and Short - Blue & Pink',
  'Little Girls Mr. Panda Shirt',
  'Colour Blocked Shirt – Sky Blue',
  'Lace Top For Women',
];

test('TC09 - Search Product', async ({ homePage, productsPage, page }) => {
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

  await test.step('6. Enter product name in search input and click search button', async () => {
    await productsPage.preencherBusca(BUSCA_PRODUTO);
    await productsPage.clicarBuscar();
  });

  await test.step("7. Verify 'SEARCHED PRODUCTS' is visible", async () => {
    await expect(page).toHaveURL(`https://automationexercise.com/products?search=${BUSCA_PRODUTO}`);
    await expect(productsPage.tituloSearchedProducts).toBeVisible();
  });

  await test.step('8. Verify all the products related to search are visible', async () => {
    await expect(productsPage.cardsDeProdutos).toHaveCount(PRODUTOS_ENCONTRADOS.length);
    await expect(productsPage.nomesDosProdutos).toHaveText(PRODUTOS_ENCONTRADOS);
    for (const nome of PRODUTOS_ENCONTRADOS) {
      await expect(productsPage.nomeDoProduto(nome).first()).toBeVisible();
    }
  });
});
