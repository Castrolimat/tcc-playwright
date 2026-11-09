import { test, expect } from '../fixtures/base';
import { criarUsuario } from '../data/usuarios';

test('TC01 - Register User', async ({
  homePage,
  loginPage,
  signupPage,
  accountInfoPage,
  contaConfirmacaoPage,
  page,
}) => {
  const usuario = criarUsuario();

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

  await test.step("5. Verify 'New User Signup!' is visible", async () => {
    await expect(signupPage.tituloNovoUsuario).toBeVisible();
  });

  await test.step('6. Enter name and email address', async () => {
    await signupPage.preencherNomeEEmail(usuario.nomeCadastro, usuario.email);
  });

  await test.step("7. Click 'Signup' button", async () => {
    await signupPage.clicarSignup();
  });

  await test.step("8. Verify that 'ENTER ACCOUNT INFORMATION' is visible", async () => {
    await expect(accountInfoPage.tituloEnterAccountInformation).toBeVisible();
  });

  await test.step('9. Fill details: Title, Name, Email, Password, Date of birth', async () => {
    // Name e Email já vêm preenchidos do passo 6 (docs/interpretacoes.md, I-07).
    await accountInfoPage.preencherDadosDaConta(usuario);
  });

  await test.step("10. Select checkbox 'Sign up for our newsletter!'", async () => {
    await accountInfoPage.marcarNewsletter();
  });

  await test.step("11. Select checkbox 'Receive special offers from our partners!'", async () => {
    await accountInfoPage.marcarOfertasParceiros();
  });

  await test.step(
    '12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number',
    async () => {
      await accountInfoPage.preencherEndereco(usuario);
    },
  );

  await test.step("13. Click 'Create Account button'", async () => {
    await accountInfoPage.clicarCreateAccount();
  });

  await test.step("14. Verify that 'ACCOUNT CREATED!' is visible", async () => {
    await expect(contaConfirmacaoPage.tituloContaCriada).toBeVisible();
  });

  await test.step("15. Click 'Continue' button", async () => {
    await contaConfirmacaoPage.clicarContinue();
  });

  await test.step("16. Verify that 'Logged in as username' is visible", async () => {
    await expect(homePage.textoLogadoComo(usuario.nomeCadastro)).toBeVisible();
  });

  await test.step("17. Click 'Delete Account' button", async () => {
    await homePage.clicarDeleteAccount();
  });

  await test.step("18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button", async () => {
    await expect(contaConfirmacaoPage.tituloContaExcluida).toBeVisible();
    await contaConfirmacaoPage.clicarContinue();
  });
});
