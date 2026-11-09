# TCC — Automação E2E com Playwright (Automation Exercise)

## Contexto
Experimento acadêmico que compara execução manual e automatizada de 10 casos
de teste de https://automationexercise.com. Os passos estão em
docs/casos-de-teste.md (casos marcados com ⭐) e devem ser seguidos
LITERALMENTE: mesmos passos, mesma ordem, mesmas verificações. O tempo de
execução é medido, então nada de passos extras.

## Stack
- Playwright Test + TypeScript, só Chromium, modo headed.
- Page Object Model em pages/, fixtures em fixtures/, dados em data/.
- Um arquivo por caso em tests/, nome tcXX-nome-curto.spec.ts, um único
  test por arquivo, título começando com "TCXX".
- Ambiente do pesquisador: Windows (PowerShell).

## Regras de código (obrigatórias)
- Cada passo do caso vira um test.step com número e texto original, ex.:
  test.step('3. Verify that home page is visible successfully', ...).
- Todo passo "Verify" vira pelo menos um expect web-first
  (toBeVisible, toHaveText, toHaveURL, toHaveCount...).
- Locators: prefira getByRole, getByText, getByPlaceholder, getByLabel ou os
  atributos data-qa do site. Sem XPath e sem posição frágil (nth-child).
- Page objects têm locators e métodos de ação; os expect ficam no spec.
- PROIBIDO: page.waitForTimeout, sleeps, test.only, retries, try/catch que
  esconda falha, { force: true } sem comentário explicando o motivo.
- Nenhum atalho que o caso não tem (login por API, ir direto por URL).
  Exceções permitidas: bloqueio de anúncios (fixture) e dados únicos.
- Passo ambíguo: não decida sozinho; pergunte ao pesquisador e registre a
  decisão em docs/interpretacoes.md (a execução manual segue o mesmo arquivo).
- Credenciais só por process.env (.env). Nunca no código.
- NUNCA clicar em "Delete Account" logado na conta fixa (CONTA_FIXA_*).

## MCP do Playwright
- Antes de escrever um caso, percorra os passos no site real pelo MCP para
  descobrir os elementos e o comportamento (pop-ups, modais, alertas).
- O MCP serve para explorar; o teste final é sempre código Playwright Test.
- Feche o navegador do MCP ao terminar a exploração.

## Comandos
- Um caso: npx playwright test tests/tcXX
- Suíte: npx playwright test
- Tipos: npx tsc --noEmit
