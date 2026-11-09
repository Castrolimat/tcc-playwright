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

  private dialogoAceito: Promise<string> | undefined;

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

  /** Registra o aceite do diálogo nativo (confirm). Deve ser chamado antes do clique em Submit. */
  prepararAceiteDoDialogo() {
    this.dialogoAceito = new Promise<string>((resolve) => {
      this.page.once('dialog', async (dialogo) => {
        const mensagem = dialogo.message();
        await dialogo.accept();
        resolve(mensagem);
      });
    });
  }

  async clicarSubmit() {
    await this.botaoSubmit.click();
  }

  /** Espera o diálogo registrado ser aceito (o "OK"). */
  async aguardarAceiteDoDialogo() {
    if (!this.dialogoAceito) {
      throw new Error('prepararAceiteDoDialogo() não foi chamado antes do Submit.');
    }
    await this.dialogoAceito;
  }

  async clicarHome() {
    await this.botaoHome.click();
  }
}
