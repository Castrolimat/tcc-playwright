import type { Locator, Page } from '@playwright/test';

/**
 * Passa o mouse no card de produto e clica no "Add to cart" do overlay de hover.
 * Usado pela lista da home ("Features Items") e pela /products: o card é o mesmo.
 *
 * Por que não basta hover + click: sem hover, o overlay do site fica com height 0 e
 * overflow visível, então o "Add to cart" dele é desenhado ACIMA do card, por cima do
 * h2 "Features Items"/"All Products" (que intercepta o clique). Se o card estiver
 * colado no topo da viewport ou a transição de altura (0,5 s) ainda estiver correndo,
 * o clique rola a página ou mira o botão em movimento, o mouse sai do card, o overlay
 * se recolhe e o clique fica preso no h2 até o timeout.
 */
export async function adicionarAoCarrinhoPeloHover(page: Page, card: Locator) {
  // Antes do "load" o layout ainda se mexe (imagens) e o card sai de baixo do mouse.
  await page.waitForLoadState('load');
  // Card no meio da viewport: o botão fica na tela durante toda a transição, então o
  // clique não precisa rolar a página e o card não fica sob o título da seção.
  await card.evaluate((el) => el.scrollIntoView({ block: 'center' }));
  await card.hover();
  // Espera a transição de abertura do overlay terminar. Se o hover se perder no meio,
  // a transição é cancelada e `finished` rejeita: a falha aparece aqui, com a causa.
  await card
    .locator('.product-overlay')
    .evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => undefined));
  await card.locator('.overlay-content').getByText('Add to cart').click();
}
