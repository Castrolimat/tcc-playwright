import { test as base, expect } from '@playwright/test';
import dominiosBloqueados from '../data/dominios-bloqueados.json';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountInfoPage } from '../pages/AccountInfoPage';
import { ContaConfirmacaoPage } from '../pages/ContaConfirmacaoPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';
import { CartModal } from '../pages/CartModal';
import { ContactPage } from '../pages/ContactPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';

// Os page objects são registrados aqui conforme nascem com os casos,
// cada um instanciado com a `page` do teste.
type PageObjects = {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  accountInfoPage: AccountInfoPage;
  contaConfirmacaoPage: ContaConfirmacaoPage;
  productsPage: ProductsPage;
  productDetailPage: ProductDetailPage;
  cartPage: CartPage;
  cartModal: CartModal;
  contactPage: ContactPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
};

function dominioBloqueado(hostname: string): boolean {
  return dominiosBloqueados.some(
    (dominio) => hostname === dominio || hostname.endsWith(`.${dominio}`),
  );
}

export const test = base.extend<PageObjects & { bloqueioDeAnuncios: void }>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  accountInfoPage: async ({ page }, use) => {
    await use(new AccountInfoPage(page));
  },
  contaConfirmacaoPage: async ({ page }, use) => {
    await use(new ContaConfirmacaoPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  productDetailPage: async ({ page }, use) => {
    await use(new ProductDetailPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  cartModal: async ({ page }, use) => {
    await use(new CartModal(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  // Auto: roda em todo teste. Está no contexto para cobrir também pop-ups/abas.
  bloqueioDeAnuncios: [
    async ({ context }, use) => {
      await context.route('**/*', (route) => {
        const { hostname } = new URL(route.request().url());
        return dominioBloqueado(hostname) ? route.abort() : route.continue();
      });
      await use();
    },
    { auto: true },
  ],
});

export { expect };
