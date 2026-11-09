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

## I-13 — "Verify all the products related to search are visible" (TC09, passo 8)
Decisão (2026-11-09): com a busca "Top" (BUSCA_PRODUTO), a lista tem exatamente 14
produtos e os 14 nomes estão visíveis: Blue Top, Winter Top, Summer White Top, Madame
Top For Women, Fancy Green Top, Sleeves Printed Top - White, Half Sleeves Top Schiffli
Detailing - Pink, Frozen Tops For Kids, Full Sleeves Top Cherry - Pink, Printed Off
Shoulder Top - White, Sleeves Top and Short - Blue & Pink, Little Girls Mr. Panda Shirt,
Colour Blocked Shirt – Sky Blue, Lace Top For Women. (Os dois "Shirt" entram porque a
busca do site também olha a categoria "Tops & Shirts".)

## I-14 — Passos 5 e 7 do TC09
Decisão (2026-11-09): passo 5 como a I-09 (URL `/products` e título "All Products");
passo 7: título "Searched Products" visível e URL `https://automationexercise.com/products?search=Top`.

## I-15 — "First/second product" (TC12, passos 5 e 7)
Decisão (2026-11-09): primeiro e segundo card da lista de ALL PRODUCTS (hoje "Blue Top"
e "Men Tshirt"). Passa o mouse no card e clica em "Add to cart".

## I-16 — "Verify both products are added to Cart" (TC12, passo 9)
Decisão (2026-11-09): o carrinho tem exatamente 2 linhas, e as linhas são "Blue Top"
e "Men Tshirt", nessa ordem.

## I-17 — "Verify their prices, quantity and total price" (TC12, passo 10)
Decisão (2026-11-09): para cada uma das duas linhas: preço lido da tela; quantidade = 1;
total = preço × quantidade (calculado a partir do preço lido). Hoje: Rs. 500 / 1 / Rs. 500
e Rs. 400 / 1 / Rs. 400.

## I-18 — "Click 'View Product' for any product on home page" (TC13, passo 4)
Decisão (2026-11-09): o primeiro produto da lista "Features Items" da home (hoje
"Blue Top", `/product_details/1`).

## I-19 — "Verify product detail is opened" (TC13, passo 5)
Decisão (2026-11-09, aplicada por analogia à I-11; confirmar): a URL é
`https://automationexercise.com/product_details/1`.

## I-20 — "Increase quantity to 4" e passo 9 (TC13, passos 6 e 9)
Decisão (2026-11-09): no passo 6, definir 4 no campo "Quantity" (substituir o 1 inicial).
No passo 9, o carrinho tem a linha "Blue Top" com quantidade 4.
Atenção (manual também): começar com o carrinho vazio. O carrinho fica na sessão do
navegador e produtos de execuções anteriores somam à quantidade (visto na exploração:
5 em vez de 4). O Playwright usa um contexto limpo a cada teste.

## I-21 — "Add products to cart" (TC17, passo 4)
Decisão (2026-11-09): os dois primeiros produtos da home ("Blue Top" e "Men Tshirt"),
cada um com hover no card e "Add to cart"; clicar "Continue Shopping" depois de cada um.

## I-22 — "Verify that cart page is displayed" (TC17, passo 6)
Decisão (2026-11-09): a URL é `https://automationexercise.com/view_cart` E as duas
linhas, "Blue Top" e "Men Tshirt", estão visíveis.

## I-23 — "Click 'X' button corresponding to particular product" e passo 8 (TC17, passos 7 e 8)
Decisão (2026-11-09): remover o primeiro produto do carrinho ("Blue Top"). No passo 8,
o carrinho tem exatamente 1 linha, "Men Tshirt", e nenhuma linha com "Blue Top".

## I-24 — Passos 4 a 7 do TC06
Decisão (2026-11-09): passo 4 = link "Contact us" do menu; passo 5 = título "GET IN TOUCH"
visível (sem verificar URL); passo 6 = dados de `CONTATO` (nome, e-mail, assunto,
mensagem); passo 7 = anexar o arquivo `CONTATO.arquivo` (data/arquivo-contato.txt).

## I-25 — "Click OK button" (TC06, passo 9)
Decisão (2026-11-09): o "OK" é o diálogo nativo do navegador ("Press OK to proceed!") que
abre ao clicar em Submit. Só se aceita o diálogo; não se verifica a mensagem dele.
Manual: clicar em OK no diálogo.

## I-26 — "Click 'Home' button and verify that landed to home page successfully" (TC06, passo 11)
Decisão (2026-11-09): clicar no botão verde "Home" da mensagem de sucesso (não o link do
menu). A home está visível como na I-01: URL `https://automationexercise.com/` E o título
"Full-Fledged practice website for Automation Engineers" visível.

## I-03 — "Navigate to url 'http://automationexercise.com'" (passo 2, todos os casos)
Decisão (2026-11-09): usar a URL literal do caso, `http://automationexercise.com`
(o site redireciona para https). Sem `baseURL`.
