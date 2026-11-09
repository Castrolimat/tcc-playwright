# Interpretações de passos ambíguos

Decisões do pesquisador. A execução manual segue exatamente as mesmas regras.

## I-01 — "Verify that home page is visible successfully" (passo 3, todos os casos)
Decisão (2026-11-09): a home está visível quando a URL é a raiz do site
(`https://automationexercise.com/`) E o título (heading) "Full-Fledged practice
website for Automation Engineers" está visível.
Manual: conferir a URL e ver esse texto na tela.
Revisão (2026-11-09): o título se repete nos 3 slides do carrossel e, na troca de slide,
mais de um fica visível. No código, procura-se o título só no slide atual
(`#slider-carousel .item.active`). A execução manual não muda.

## I-02 — "Launch browser" (passo 1, todos os casos)
Decisão (2026-11-09): sem ação nem verificação própria; o navegador é aberto pelo
Playwright. No código, o passo existe como `test.step` vazio, apenas para manter a
numeração. Manual: abrir o navegador.

## I-03 — "Navigate to url 'http://automationexercise.com'" (passo 2, todos os casos)
Decisão (2026-11-09): usar a URL literal do caso, `http://automationexercise.com`
(o site redireciona para https). Sem `baseURL`.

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
Decisão (2026-11-09, revisada em 2026-11-09): conferir valores fixos (preço / quantidade /
total) em cada linha, na ordem do carrinho: "Blue Top" = Rs. 500 / 1 / Rs. 500 e
"Men Tshirt" = Rs. 400 / 1 / Rs. 400. Nada é calculado a partir do preço lido da tela.

## I-18 — "Click 'View Product' for any product on home page" (TC13, passo 4)
Decisão (2026-11-09): o primeiro produto da lista "Features Items" da home (hoje
"Blue Top", `/product_details/1`).

## I-19 — "Verify product detail is opened" (TC13, passo 5)
Decisão (2026-11-09, aplicada por analogia à I-11; proposta pelo Claude sem consulta e confirmada pelo pesquisador em 2026-11-09; revisada em 2026-11-09): a URL é
`https://automationexercise.com/product_details/1` E o nome do produto "Blue Top" está
visível na página de detalhe.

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

## I-27 — "Fill all details in Signup and create account" (TC14, passo 9)
Decisão (2026-11-09, por analogia ao TC01 — I-07 e I-08; proposta pelo Claude sem consulta e confirmada pelo pesquisador em 2026-11-09): mesmos passos 6 a 13
do TC01: nome e e-mail único no Signup; Title (Mr), Password e Date of birth (Name e Email
não são redigitados); os dois checkboxes marcados; endereço e demais dados de
`criarUsuario()`; Create Account.

## I-28 — Passos 4 a 6 e 11 a 13 do TC14
Decisão (2026-11-09): passo 4 como a I-21 (dois primeiros produtos da home, hover e
"Add to cart", "Continue Shopping" depois de cada); passo 6 como a I-22 (URL `/view_cart` e
as duas linhas visíveis); passo 8 = link "Register / Login" do modal que abre ao clicar
em "Proceed To Checkout"; passo 11 = "Logged in as" + nome de cadastro (I-05); passos 12 e
13 = "Cart" do menu e "Proceed To Checkout" (já logado, abre `/checkout` direto).

## I-29 — "Verify Address Details and Review Your Order" (TC14, passo 14)
Decisão (2026-11-09): títulos "Address Details" e "Review Your Order" visíveis; endereço de
entrega ("YOUR DELIVERY ADDRESS") e de cobrança ("YOUR BILLING ADDRESS") contendo
"Mr. Thiago Lima FeMASS Rua Teste 100 Apto 1 Macae Rio de Janeiro 27930000 India 22999999999"
(dados do cadastro); revisão com "Blue Top", "Men Tshirt" e "Total Amount Rs. 900".

## I-30 — Passos 15 a 17 do TC14
Decisão (2026-11-09): passo 15 = texto de COMENTARIO_PEDIDO no campo de comentário e
"Place Order"; passo 16 = dados de CARTAO (nome, número, CVC, mês, ano); passo 17 = botão
"Pay and Confirm Order".

## I-31 — "Verify success message 'Your order has been placed successfully!'" (TC14, passo 18)
Decisão (2026-11-09): esse texto só aparece oculto/instantâneo em /payment. Verificar a tela
final: URL `https://automationexercise.com/payment_done/900`, título "ORDER PLACED!" visível e
texto "Congratulations! Your order has been confirmed!" visível.

## I-32 — Passos 19 e 20 do TC14
Decisão (2026-11-09): "Delete Account" da conta recém-criada (nunca a fixa); verificar
"ACCOUNT DELETED!" visível e clicar em Continue, sem verificar nada depois.

## Decisões técnicas da revisão
Itens da revisão de código que NÃO foram aplicados, e por quê:
- E-mail fixo do TC03: é o mesmo e-mail digitado na execução manual.
- Senha das contas descartáveis no código: é dado de teste, como na ficha impressa da execução manual.
- `results/` versionado: de propósito, é o dado bruto do TCC.
- Sem teardown de contas órfãs: seria um passo que a execução manual não tem.
- Bloqueio de anúncios interceptando todas as requisições: o navegador manual faz o mesmo bloqueio, com custo igual.
- Refatorações de duplicação entre HomePage e ProductsPage: adiadas (só afetam manutenibilidade).
- Regex na URL da home: hipótese ainda a confirmar nas validações. (O carrossel foi resolvido na I-01.)

Ajustes de sincronização aplicados depois das execuções de 2026-11-09 (só no código; a
execução manual não muda, porque a pessoa naturalmente espera a página carregar e vê o botão
antes de clicar):
- Espera pelo `load` antes de clicar em Submit (TC06): o site só liga o `confirm` depois de
  carregar o script do Google Maps; antes disso, o form é enviado sem abrir o diálogo.
- Espera pelo `load` antes do hover em "Add to cart" (TC12, TC14, TC17).
- Rolagem até o card inteiro ficar na tela antes do hover (TC12, TC14, TC17): se o "Add to cart"
  do overlay ficar fora da tela, o clique rola a página, o mouse sai do card e o overlay some.
- Espera pelo `load` antes de clicar na lupa da busca (TC09): a busca é feita por script do
  site; clicado antes, o botão não faz nada.
- Espera pelo `load` antes de clicar no "X" do carrinho (TC17): pelo mesmo motivo, o clique
  antes do carregamento não remove o produto.
- Links "Products" e "Cart" com regex ancorada (`/^\W*Products$/`, `/^\W*Cart$/`) em vez de
  `exact: true`: o nome acessível começa com o glifo do ícone, então o texto exato não casa.
