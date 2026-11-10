---
title: Roteiro da execução manual
subtitle: TCC — Automação E2E com Playwright (Automation Exercise)
---

**Instrumento do experimento.** Este roteiro é consultado livremente em **todas** as rodadas manuais (familiarização e oficiais). Ele traduz os passos de `docs/casos-de-teste.md` com as decisões de `docs/interpretacoes.md`, para que a execução manual faça exatamente o mesmo que os scripts.

## Regras gerais

- **Ordem dos casos:** TC01 → TC03 → TC04 → TC06 → TC08 → TC09 → TC12 → TC13 → TC14 → TC17.
- **Navegador:** `node scripts\navegador-manual.mjs`. ENTER no terminal abre uma janela limpa (passo 1, *Launch browser*). Feche a janela ao terminar cada caso.
- **Início do tempo:** clique **Iniciar** no Diário e, em seguida, digite `automationexercise.com` + Enter (passo 2).
- **Fim do tempo:** clique **Parar** logo após concluir o passo marcado com ⏹ (inclusive o clique final, quando o passo tiver um, como o Continue do TC01 e do TC14).
- **Passo 3 (todos os casos):** conferir a URL `https://automationexercise.com/` e o título **"Full-Fledged practice website for Automation Engineers"** na tela.
- **E-mail novo:** TC01 e TC14 usam um e-mail novo da ficha de dados a cada execução. Risque após usar.
- **Erro corrigido na hora** (digitou errado e apagou) faz parte do tempo. **Caso que não pôde ser concluído** → a rodada é descartada e repetida, com registro em Ocorrências.

\newpage

## TC01 — Register User

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Signup / Login** no menu | |
| 5 | | **"New User Signup!"** |
| 6 | Name: `Thiago TCC` · Email: **e-mail novo do TC01** | |
| 7 | Clique **Signup** | |
| 8 | | **"ENTER ACCOUNT INFORMATION"** |
| 9 | Title: **Mr** · Password: `Tcc@2026` · Date of birth: **10 / May / 1995** (Name e Email já vêm preenchidos: não mexa) | |
| 10 | Marque **Sign up for our newsletter!** | |
| 11 | Marque **Receive special offers from our partners!** | |
| 12 | First name `Thiago` · Last name `Lima` · Company `FeMASS` · Address `Rua Teste 100` · Address 2 `Apto 1` · Country **India** · State `Rio de Janeiro` · City `Macae` · Zipcode `27930000` · Mobile `22999999999` | |
| 13 | Clique **Create Account** | |
| 14 | | **"ACCOUNT CREATED!"** |
| 15 | Clique **Continue** | |
| 16 | | **"Logged in as Thiago TCC"** no cabeçalho |
| 17 | Clique **Delete Account** | |
| 18 | Clique **Continue** depois de conferir ⏹ | **"ACCOUNT DELETED!"** |

## TC03 — Login User with incorrect email and password

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Signup / Login** | |
| 5 | | **"Login to your account"** |
| 6 | Email `naoexiste.tcc@teste.com` · Password `senhaerrada` | |
| 7 | Clique **Login** | |
| 8 | ⏹ | **"Your email or password is incorrect!"** |

## TC04 — Logout User

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Signup / Login** | |
| 5 | | **"Login to your account"** |
| 6 | E-mail e senha da **conta fixa** (nunca exclua esta conta) | |
| 7 | Clique **Login** | |
| 8 | | **"Logged in as** *nome da conta fixa***"** no cabeçalho |
| 9 | Clique **Logout** | |
| 10 | ⏹ | URL `https://automationexercise.com/login` + **"Login to your account"** |

\newpage

## TC06 — Contact Us Form

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Contact us** no menu | |
| 5 | | **"GET IN TOUCH"** |
| 6 | Name `Thiago TCC` · Email `contato@teste-tcc.com` · Subject `Teste TCC` · Message `Mensagem de teste do experimento` | |
| 7 | **Escolher arquivo** → `Desktop\TCC\tcc-playwright\data\arquivo-contato.txt` | |
| 8 | Clique **Submit** | |
| 9 | Clique **OK** no diálogo do navegador ("Press OK to proceed!") | |
| 10 | | **"Success! Your details have been submitted successfully."** |
| 11 | Clique o botão verde **Home** da mensagem (não o do menu) ⏹ | URL raiz + "Full-Fledged practice…" |

## TC08 — Verify All Products and product detail page

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Products** no menu | |
| 5 | | URL `…/products` + **"All Products"** |
| 6 | | Primeiro produto da lista visível |
| 7 | Clique **View Product** do primeiro produto | |
| 8 | | URL `…/product_details/1` |
| 9 | ⏹ | **Blue Top** · **Category: Women > Tops** · **Rs. 500** · **Availability: In Stock** · **Condition: New** · **Brand: Polo** |

## TC09 — Search Product

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Products** no menu | |
| 5 | | URL `…/products` + **"All Products"** |
| 6 | Digite `Top` na busca e clique na **lupa** | |
| 7 | | URL `…/products?search=Top` + **"Searched Products"** |
| 8 | ⏹ | **14 produtos**, nesta ordem: Blue Top · Winter Top · Summer White Top · Madame Top For Women · Fancy Green Top · Sleeves Printed Top - White · Half Sleeves Top Schiffli Detailing - Pink · Frozen Tops For Kids · Full Sleeves Top Cherry - Pink · Printed Off Shoulder Top - White · Sleeves Top and Short - Blue & Pink · Little Girls Mr. Panda Shirt · Colour Blocked Shirt – Sky Blue · Lace Top For Women |

\newpage

## TC12 — Add Products in Cart

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Clique **Products** no menu | |
| 5 | Passe o mouse no **1º produto** (Blue Top) e clique **Add to cart** que aparece sobre o card | |
| 6 | Clique **Continue Shopping** | |
| 7 | Passe o mouse no **2º produto** (Men Tshirt) e clique **Add to cart** sobre o card | |
| 8 | Clique **View Cart** | |
| 9 | | **2 linhas**, nesta ordem: **Blue Top** e **Men Tshirt** |
| 10 | ⏹ | Blue Top: **Rs. 500 / 1 / Rs. 500** · Men Tshirt: **Rs. 400 / 1 / Rs. 400** (preço / quantidade / total) |

## TC13 — Verify Product quantity in Cart

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Na home, clique **View Product** do **1º produto** de "Features Items" (Blue Top) | |
| 5 | | URL `…/product_details/1` + nome **Blue Top** |
| 6 | No campo **Quantity**, troque 1 por **4** | |
| 7 | Clique **Add to cart** | |
| 8 | Clique **View Cart** | |
| 9 | ⏹ | **1 linha**, **Blue Top**, quantidade **4** |

## TC14 — Place Order: Register while Checkout

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Na home: mouse no **1º produto** → **Add to cart** → **Continue Shopping**; mouse no **2º produto** → **Add to cart** → **Continue Shopping** | |
| 5 | Clique **Cart** no menu | |
| 6 | | URL `…/view_cart` + linhas **Blue Top** e **Men Tshirt** |
| 7 | Clique **Proceed To Checkout** | |
| 8 | Clique **Register / Login** na janelinha | |
| 9 | Name `Thiago TCC` · Email **e-mail novo do TC14** → **Signup** · depois os mesmos dados do TC01, passos 9 a 12 (Mr, senha, nascimento, **os dois checkboxes**, endereço) → **Create Account** | |
| 10 | Clique **Continue** depois de conferir | **"ACCOUNT CREATED!"** |
| 11 | | **"Logged in as Thiago TCC"** |
| 12 | Clique **Cart** no menu | |
| 13 | Clique **Proceed To Checkout** | |
| 14 | | **"Address Details"** e **"Review Your Order"** · endereços de entrega e cobrança: *Mr. Thiago Lima · FeMASS · Rua Teste 100 · Apto 1 · Macae Rio de Janeiro 27930000 · India · 22999999999* · **Blue Top**, **Men Tshirt**, **Total Amount Rs. 900** |
| 15 | Comentário `Pedido de teste do TCC` → **Place Order** | |
| 16 | Name on Card `Thiago Lima` · Card Number `4111111111111111` · CVC `123` · Expiration `12` / `2030` | |
| 17 | Clique **Pay and Confirm Order** | |
| 18 | | URL `…/payment_done/900` + **"ORDER PLACED!"** + **"Congratulations! Your order has been confirmed!"** (a mensagem "Your order has been placed successfully!" some rápido: não espere por ela) |
| 19 | Clique **Delete Account** | |
| 20 | Clique **Continue** depois de conferir ⏹ | **"ACCOUNT DELETED!"** |

## TC17 — Remove Products From Cart

| # | Faça | Confira |
|---|---|---|
| 1–3 | Janela limpa, iniciar, URL, home | URL raiz + "Full-Fledged practice…" |
| 4 | Na home: mouse no **1º produto** → **Add to cart** → **Continue Shopping**; mouse no **2º produto** → **Add to cart** → **Continue Shopping** | |
| 5 | Clique **Cart** no menu | |
| 6 | | URL `…/view_cart` + linhas **Blue Top** e **Men Tshirt** |
| 7 | Clique o **X** da linha **Blue Top** | |
| 8 | ⏹ | Só **1 linha**: **Men Tshirt** · Blue Top não aparece mais |
