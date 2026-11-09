export const SENHA_CONTAS_NOVAS = 'Tcc@2026';

export const USUARIO_FIXO = {
  nomeCadastro: 'Thiago TCC',
  senha: SENHA_CONTAS_NOVAS,
  titulo: 'Mr',
  nascimento: { dia: '10', mes: 'May', ano: '1995' },
  primeiroNome: 'Thiago',
  ultimoNome: 'Lima',
  empresa: 'FeMASS',
  endereco: 'Rua Teste 100',
  endereco2: 'Apto 1',
  pais: 'India',
  estado: 'Rio de Janeiro',
  cidade: 'Macae',
  cep: '27930000',
  celular: '22999999999',
} as const;

export const LOGIN_INCORRETO = {
  email: 'naoexiste.tcc@teste.com',
  senha: 'senhaerrada',
} as const;

export const CONTATO = {
  nome: 'Thiago TCC',
  email: 'contato@teste-tcc.com',
  assunto: 'Teste TCC',
  mensagem: 'Mensagem de teste do experimento',
  arquivo: 'data/arquivo-contato.txt',
} as const;

export const BUSCA_PRODUTO = 'Top';
export const COMENTARIO_PEDIDO = 'Pedido de teste do TCC';

export const CARTAO = {
  nome: 'Thiago Lima',
  numero: '4111111111111111',
  cvc: '123',
  mes: '12',
  ano: '2030',
} as const;

/** Usuário novo com e-mail único (carimbo de data/hora + sufixo aleatório). */
export function criarUsuario() {
  const unico = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return { ...USUARIO_FIXO, email: `thiago.tcc+${unico}@teste-tcc.com` };
}

export type Usuario = ReturnType<typeof criarUsuario>;
