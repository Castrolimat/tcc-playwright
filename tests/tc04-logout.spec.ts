import { test, expect } from '../fixtures/base';

test('TC04 - Logout User', async ({ homePage, loginPage, page }) => {
  const email = process.env.CONTA_FIXA_EMAIL;
  const senha = process.env.CONTA_FIXA_SENHA;
  const nome = process.env.CONTA_FIXA_NOME;
  const faltando = Object.entries({ CONTA_FIXA_NOME: nome, CONTA_FIXA_EMAIL: email, CONTA_FIXA_SENHA: senha })
    .filter(([, valor]) => !valor)
    .map(([chave]) => chave);
  if (!nome || !email || !senha) {
    throw new Error(`Variáveis ausentes no .env: ${faltando.join(', ')}. Configure a conta fixa antes de rodar o TC04.`);
  }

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

  await test.step("4. Click on 'Signup / Login' button", async () => {
    await homePage.clicarSignupLogin();
  });

  await test.step("5. Verify 'Login to your account' is visible", async () => {
    await expect(loginPage.tituloLogin).toBeVisible();
  });

  await test.step('6. Enter correct email address and password', async () => {
    await loginPage.preencherCredenciais(email, senha);
  });

  await test.step("7. Click 'login' button", async () => {
    await loginPage.clicarLogin();
  });

  await test.step("8. Verify that 'Logged in as username' is visible", async () => {
    await expect(homePage.textoLogadoComo(nome)).toBeVisible();
  });

  await test.step("9. Click 'Logout' button", async () => {
    await homePage.clicarLogout();
  });

  await test.step('10. Verify that user is navigated to login page', async () => {
    await expect(page).toHaveURL('https://automationexercise.com/login');
    await expect(loginPage.tituloLogin).toBeVisible();
  });
});
