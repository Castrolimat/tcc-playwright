import path from 'path';
import type { Locator, Page } from '@playwright/test';

/** Página /contact_us. */
export class ContactPage {
  readonly tituloGetInTouch: Locator;
  readonly campoNome: Locator;
  readonly campoEmail: Locator;
  readonly campoAssunto: Locator;
  readonly campoMensagem: Locator;
  readonly campoArquivo: Locator;
  readonly botaoSubmit: Locator;
  readonly mensagemSucesso: Locator;
  readonly botaoHome: Locator;

  constructor(private readonly page: Page) {
    this.tituloGetInTouch = page.getByRole('heading', { name: 'Get In Touch' });
    this.campoNome = page.locator('[data-qa="name"]');
    this.campoEmail = page.locator('[data-qa="email"]');
    this.campoAssunto = page.locator('[data-qa="subject"]');
    this.campoMensagem = page.locator('[data-qa="message"]');
    // O campo de arquivo não tem data-qa nem label.
    this.campoArquivo = page.locator('input[type="file"]');
    this.botaoSubmit = page.locator('[data-qa="submit-button"]');
    // O rodapé tem outro aviso oculto com o mesmo formato: restringe-se à área do formulário.
    this.mensagemSucesso = page
      .locator('#contact-page')
      .getByText('Success! Your details have been submitted successfully.');
    // Existe também o link "Home" do menu: o botão do caso é o verde da mensagem de sucesso.
    this.botaoHome = page.locator('a.btn-success', { hasText: 'Home' });
  }

  async preencherFormulario(dados: { nome: string; email: string; assunto: string; mensagem: string }) {
    await this.campoNome.fill(dados.nome);
    await this.campoEmail.fill(dados.email);
    await this.campoAssunto.fill(dados.assunto);
    await this.campoMensagem.fill(dados.mensagem);
  }

  /** `arquivo` é relativo à raiz do projeto (ex.: data/arquivo-contato.txt). */
  async anexarArquivo(arquivo: string) {
    await this.campoArquivo.setInputFiles(path.resolve(__dirname, '..', arquivo));
  }

  /**
   * Clica em Submit e aceita o diálogo nativo (confirm) que ele abre.
   * O confirm bloqueia o clique até ser respondido, por isso a espera do diálogo e o
   * clique rodam juntos; se o diálogo não abrir, waitForEvent falha no actionTimeout.
   */
  async clicarSubmitEAceitarDialogo() {
    // O site liga o confirm num script inline depois do Google Maps (síncrono e lento):
    // antes do "load", o Submit envia o form sem abrir o diálogo.
    await this.page.waitForLoadState('load');
    await Promise.all([
      this.page.waitForEvent('dialog').then((dialogo) => dialogo.accept()),
      this.botaoSubmit.click(),
    ]);
  }

  async clicarHome() {
    await this.botaoHome.click();
  }
}
