import { test as base, expect } from '@playwright/test';
import dominiosBloqueados from '../data/dominios-bloqueados.json';

// Os page objects serão registrados aqui conforme nascerem com os casos
// (ex.: homePage: HomePage), cada um instanciado com a `page` do teste.
type PageObjects = Record<never, never>;

function dominioBloqueado(hostname: string): boolean {
  return dominiosBloqueados.some(
    (dominio) => hostname === dominio || hostname.endsWith(`.${dominio}`),
  );
}

export const test = base.extend<PageObjects & { bloqueioDeAnuncios: void }>({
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
