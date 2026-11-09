import type { Locator, Page } from '@playwright/test';

/** Formulário "Enter Account Information" (/signup), usado por TC01 e TC14. */
export class AccountInfoPage {
  readonly tituloEnterAccountInformation: Locator;
  readonly campoSenha: Locator;
  readonly selectDia: Locator;
  readonly selectMes: Locator;
  readonly selectAno: Locator;
  readonly checkboxNewsletter: Locator;
  readonly checkboxOfertasParceiros: Locator;
  readonly campoPrimeiroNome: Locator;
  readonly campoUltimoNome: Locator;
  readonly campoEmpresa: Locator;
  readonly campoEndereco: Locator;
  readonly campoEndereco2: Locator;
  readonly selectPais: Locator;
  readonly campoEstado: Locator;
  readonly campoCidade: Locator;
  readonly campoCep: Locator;
  readonly campoCelular: Locator;
  readonly botaoCreateAccount: Locator;

  constructor(private readonly page: Page) {
    this.tituloEnterAccountInformation = page.getByRole('heading', {
      name: 'Enter Account Information',
    });
    this.campoSenha = page.locator('[data-qa="password"]');
    this.selectDia = page.locator('[data-qa="days"]');
    this.selectMes = page.locator('[data-qa="months"]');
    this.selectAno = page.locator('[data-qa="years"]');
    this.checkboxNewsletter = page.getByLabel('Sign up for our newsletter!');
    this.checkboxOfertasParceiros = page.getByLabel('Receive special offers from our partners!');
    this.campoPrimeiroNome = page.locator('[data-qa="first_name"]');
    this.campoUltimoNome = page.locator('[data-qa="last_name"]');
    this.campoEmpresa = page.locator('[data-qa="company"]');
    this.campoEndereco = page.locator('[data-qa="address"]');
    this.campoEndereco2 = page.locator('[data-qa="address2"]');
    this.selectPais = page.locator('[data-qa="country"]');
    this.campoEstado = page.locator('[data-qa="state"]');
    this.campoCidade = page.locator('[data-qa="city"]');
    this.campoCep = page.locator('[data-qa="zipcode"]');
    this.campoCelular = page.locator('[data-qa="mobile_number"]');
    this.botaoCreateAccount = page.locator('[data-qa="create-account"]');
  }

  /** Name e Email já vêm preenchidos do signup (ver docs/interpretacoes.md, I-07). */
  async preencherDadosDaConta(dados: {
    titulo: string;
    senha: string;
    nascimento: { dia: string; mes: string; ano: string };
  }) {
    await this.page.getByRole('radio', { name: `${dados.titulo}.` }).check();
    await this.campoSenha.fill(dados.senha);
    await this.selectDia.selectOption(dados.nascimento.dia);
    await this.selectMes.selectOption(dados.nascimento.mes);
    await this.selectAno.selectOption(dados.nascimento.ano);
  }

  async marcarNewsletter() {
    await this.checkboxNewsletter.check();
  }

  async marcarOfertasParceiros() {
    await this.checkboxOfertasParceiros.check();
  }

  async preencherEndereco(dados: {
    primeiroNome: string;
    ultimoNome: string;
    empresa: string;
    endereco: string;
    endereco2: string;
    pais: string;
    estado: string;
    cidade: string;
    cep: string;
    celular: string;
  }) {
    await this.campoPrimeiroNome.fill(dados.primeiroNome);
    await this.campoUltimoNome.fill(dados.ultimoNome);
    await this.campoEmpresa.fill(dados.empresa);
    await this.campoEndereco.fill(dados.endereco);
    await this.campoEndereco2.fill(dados.endereco2);
    await this.selectPais.selectOption(dados.pais);
    await this.campoEstado.fill(dados.estado);
    await this.campoCidade.fill(dados.cidade);
    await this.campoCep.fill(dados.cep);
    await this.campoCelular.fill(dados.celular);
  }

  async clicarCreateAccount() {
    await this.botaoCreateAccount.click();
  }
}
