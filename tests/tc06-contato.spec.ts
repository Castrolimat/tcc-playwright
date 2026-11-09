import { test, expect } from '../fixtures/base';
import { CONTATO } from '../data/usuarios';

test('TC06 - Contact Us Form', async ({ homePage, contactPage, page }) => {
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

  await test.step("4. Click on 'Contact Us' button", async () => {
    await homePage.clicarContactUs();
  });

  await test.step("5. Verify 'GET IN TOUCH' is visible", async () => {
    await expect(contactPage.tituloGetInTouch).toBeVisible();
  });

  await test.step('6. Enter name, email, subject and message', async () => {
    await contactPage.preencherFormulario({
      nome: CONTATO.nome,
      email: CONTATO.email,
      assunto: CONTATO.assunto,
      mensagem: CONTATO.mensagem,
    });
  });

  await test.step('7. Upload file', async () => {
    await contactPage.anexarArquivo(CONTATO.arquivo);
  });

  await test.step("8. Click 'Submit' button", async () => {
    // O diálogo nativo abre ao clicar e bloqueia o clique até ser respondido:
    // a espera do diálogo e o aceite (o "OK" do passo 9) rodam junto com o clique (I-25).
    await contactPage.clicarSubmitEAceitarDialogo();
  });

  await test.step('9. Click OK button', async () => {
    // O OK já foi aceito no passo 8, junto com o clique em Submit (I-25).
  });

  await test.step("10. Verify success message 'Success! Your details have been submitted successfully.' is visible", async () => {
    await expect(contactPage.mensagemSucesso).toBeVisible();
  });

  await test.step("11. Click 'Home' button and verify that landed to home page successfully", async () => {
    await contactPage.clicarHome();
    await expect(page).toHaveURL('https://automationexercise.com/');
    await expect(homePage.tituloPrincipal).toBeVisible();
  });
});
