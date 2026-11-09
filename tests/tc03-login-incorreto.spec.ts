import { test, expect } from '../fixtures/base';
import { LOGIN_INCORRETO } from '../data/usuarios';

test('TC03 - Login User with incorrect email and password', async ({ homePage, loginPage, page }) => {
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

  await test.step('6. Enter incorrect email address and password', async () => {
    await loginPage.preencherCredenciais(LOGIN_INCORRETO.email, LOGIN_INCORRETO.senha);
  });

  await test.step("7. Click 'login' button", async () => {
    await loginPage.clicarLogin();
  });

  await test.step("8. Verify error 'Your email or password is incorrect!' is visible", async () => {
    await expect(loginPage.erroCredenciais).toBeVisible();
  });
});
