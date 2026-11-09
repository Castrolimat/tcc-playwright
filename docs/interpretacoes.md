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

## I-07 — "Fill details: Title, Name, Email, Password, Date of birth" (TC01, passo 9)
Decisão (2026-11-09): preencher apenas Title (Mr), Password e Date of birth. Name e
Email já chegam preenchidos pelo passo 6 (e o Email é desabilitado): não redigitar
nem mexer neles. Manual: igual.

## I-08 — Dados do TC01 (passos 6, 10, 11, 12, 16, 18)
Decisão (2026-11-09): passo 6 usa nomeCadastro e o e-mail único de `criarUsuario()`;
passos 10 e 11 marcam os dois checkboxes; passo 12 usa os dados de `criarUsuario()`
(país "India"); "username" do passo 16 = nomeCadastro (mesmo formato da I-05); no
passo 18, verificar "ACCOUNT DELETED!" e clicar em Continue, sem verificar nada depois.

## I-09 — "Verify user is navigated to ALL PRODUCTS page successfully" (TC08, passo 5)
Decisão (2026-11-09): a URL é `https://automationexercise.com/products` E o título
"All Products" está visível.

## I-10 — "The products list is visible" (TC08, passo 6)
Decisão (2026-11-09): o primeiro produto da lista está visível na tela (não se confere
a quantidade total de produtos).

## I-11 — "User is landed to product detail page" (TC08, passo 8)
Decisão (2026-11-09): a URL é `https://automationexercise.com/product_details/1`
(o primeiro produto da lista, "first product" = primeiro card de ALL PRODUCTS).

## I-12 — "Verify that detail detail is visible: product name, category, price, availability, condition, brand" (TC08, passo 9)
Decisão (2026-11-09): conferir os seis campos, com os valores do produto "Blue Top":
nome "Blue Top", "Category: Women > Tops", preço "Rs. 500", "Availability: In Stock",
"Condition: New", "Brand: Polo".

## I-03 — "Navigate to url 'http://automationexercise.com'" (passo 2, todos os casos)
Decisão (2026-11-09): usar a URL literal do caso, `http://automationexercise.com`
(o site redireciona para https). Sem `baseURL`.
