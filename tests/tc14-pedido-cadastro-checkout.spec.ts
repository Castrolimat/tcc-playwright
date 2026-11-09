import { test, expect } from '../fixtures/base';
import { CARTAO, COMENTARIO_PEDIDO, criarUsuario } from '../data/usuarios';

test('TC14 - Place Order: Register while Checkout', async ({
  homePage,
  cartModal,
  cartPage,
  loginPage,
  signupPage,
  accountInfoPage,
  contaConfirmacaoPage,
  checkoutPage,
  paymentPage,
  page,
}) => {
  const usuario = criarUsuario();
  const enderecoEsperado =
    `${usuario.titulo}. ${usuario.primeiroNome} ${usuario.ultimoNome} ${usuario.empresa} ` +
    `${usuario.endereco} ${usuario.endereco2} ${usuario.cidade} ${usuario.estado} ` +
    `${usuario.cep} ${usuario.pais} ${usuario.celular}`;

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
    // Os dois primeiros produtos da home (docs/interpretacoes.md, I-21 e I-28).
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

  await test.step('7. Click Proceed To Checkout', async () => {
    await cartPage.clicarProceedToCheckout();
  });

  await test.step("8. Click 'Register / Login' button", async () => {
    await cartPage.clicarRegisterLogin();
  });

  await test.step('9. Fill all details in Signup and create account', async () => {
    // Mesmos passos 6 a 13 do TC01 (docs/interpretacoes.md, I-27).
    await signupPage.preencherNomeEEmail(usuario.nomeCadastro, usuario.email);
    await signupPage.clicarSignup();
    await accountInfoPage.preencherDadosDaConta(usuario);
    await accountInfoPage.marcarNewsletter();
    await accountInfoPage.marcarOfertasParceiros();
    await accountInfoPage.preencherEndereco(usuario);
    await accountInfoPage.clicarCreateAccount();
  });

  await test.step("10. Verify 'ACCOUNT CREATED!' and click 'Continue' button", async () => {
    await expect(contaConfirmacaoPage.tituloContaCriada).toBeVisible();
    await contaConfirmacaoPage.clicarContinue();
  });

  await test.step("11. Verify ' Logged in as username' at top", async () => {
    await expect(homePage.textoLogadoComo(usuario.nomeCadastro)).toBeVisible();
  });

  await test.step("12.Click 'Cart' button", async () => {
    await homePage.clicarCart();
  });

  await test.step("13. Click 'Proceed To Checkout' button", async () => {
    await cartPage.clicarProceedToCheckout();
  });

  await test.step('14. Verify Address Details and Review Your Order', async () => {
    await expect(checkoutPage.tituloAddressDetails).toBeVisible();
    await expect(checkoutPage.enderecoEntrega).toContainText('Your delivery address');
    await expect(checkoutPage.enderecoEntrega).toContainText(enderecoEsperado);
    await expect(checkoutPage.enderecoCobranca).toContainText('Your billing address');
    await expect(checkoutPage.enderecoCobranca).toContainText(enderecoEsperado);
    await expect(checkoutPage.tituloReviewYourOrder).toBeVisible();
    await expect(checkoutPage.linhaDoPedido('Blue Top')).toBeVisible();
    await expect(checkoutPage.linhaDoPedido('Men Tshirt')).toBeVisible();
    await expect(checkoutPage.linhaDoPedido('Total Amount')).toContainText('Rs. 900');
  });

  await test.step("15. Enter description in comment text area and click 'Place Order'", async () => {
    await checkoutPage.preencherComentario(COMENTARIO_PEDIDO);
    await checkoutPage.clicarPlaceOrder();
  });

  await test.step('16. Enter payment details: Name on Card, Card Number, CVC, Expiration date', async () => {
    await paymentPage.preencherPagamento(CARTAO);
  });

  await test.step("17. Click 'Pay and Confirm Order' button", async () => {
    await paymentPage.clicarPayAndConfirmOrder();
  });

  await test.step("18. Verify success message 'Your order has been placed successfully!'", async () => {
    // O texto literal só aparece oculto/instantâneo em /payment: verifica-se a tela final (I-31).
    await expect(page).toHaveURL('https://automationexercise.com/payment_done/900');
    await expect(paymentPage.tituloOrderPlaced).toBeVisible();
    await expect(paymentPage.textoPedidoConfirmado).toBeVisible();
  });

  await test.step("19. Click 'Delete Account' button", async () => {
    await homePage.clicarDeleteAccount();
  });

  await test.step("20. Verify 'ACCOUNT DELETED!' and click 'Continue' button", async () => {
    await expect(contaConfirmacaoPage.tituloContaExcluida).toBeVisible();
    await contaConfirmacaoPage.clicarContinue();
  });
});
