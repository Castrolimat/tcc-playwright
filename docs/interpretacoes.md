# Interpretações de passos ambíguos

Decisões do pesquisador. A execução manual segue exatamente as mesmas regras.

## I-01 — "Verify that home page is visible successfully" (passo 3, todos os casos)
Decisão (2026-11-09): a home está visível quando a URL é a raiz do site
(`https://automationexercise.com/`) E o título (heading) "Full-Fledged practice
website for Automation Engineers" está visível.
Manual: conferir a URL e ver esse texto na tela.

## I-02 — "Launch browser" (passo 1, todos os casos)
Decisão (2026-11-09): sem ação nem verificação própria; o navegador é aberto pelo
Playwright. No código, o passo existe como `test.step` vazio, apenas para manter a
numeração. Manual: abrir o navegador.

## I-04 — "Enter correct email address and password" (TC04, passo 6)
Decisão (2026-11-09): usar a conta fixa do `.env` (CONTA_FIXA_EMAIL / CONTA_FIXA_SENHA).
Nunca clicar em "Delete Account" nessa conta.

## I-05 — "Verify that 'Logged in as username' is visible" (TC04, passo 8)
Decisão (2026-11-09): visível o texto "Logged in as " seguido de CONTA_FIXA_NOME,
no cabeçalho.

## I-06 — "Verify that user is navigated to login page" (TC04, passo 10)
Decisão (2026-11-09): a URL é `https://automationexercise.com/login` E o texto
"Login to your account" está visível.

## I-03 — "Navigate to url 'http://automationexercise.com'" (passo 2, todos os casos)
Decisão (2026-11-09): usar a URL literal do caso, `http://automationexercise.com`
(o site redireciona para https). Sem `baseURL`.
