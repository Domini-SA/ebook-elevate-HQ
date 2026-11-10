# Elevate HQ — site (kit de produtividade e hábitos)

Site de venda do kit da Elevate HQ (ebookelevatehq.com): o ebook **The Ground Floor Method** (12 andares, do sono à
revisão do ano) + o planner **The Daily Pass** (12 semanas, 84 passes). Um andar por dia, 15 minutos. Direção visual
**A — Floor Select** (aprovada em 2026-11-09 no 05/09): âmbar chapado é o prédio, tinta é a cabine, vermelho só acende o
andar sobre a tinta. Mesmo molde e stack do `ebook-studio-HQ` / `motor-page`. Fonte do design: `figma/` (capa, 01–05,
**07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5214
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5215)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera a amostra em PDF (precisa de fpdf2)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Big Shoulders Display** 800/900 em títulos, preço e botões de andar; **Schibsted Grotesk** 400/600 no
corpo e botões; **Martian Mono** 400/700 em placas, nav e diretório). Os pacotes @fontsource desta fonte exportam o CSS
sem extensão: `@import '@fontsource/big-shoulders-display/latin-900'`.

## Telas

| Rota                                     | Fonte no Figma                                     | Estados                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                      | herói 1440/390 do 05 + sitemap 04 + componentes 07 | G herói (cabine com portas) · 2 diretório (12 andares, "pick your floor" com o passo de hoje) · 4 amostra (página do ebook + página do Daily Pass) · 7 para quem é · 10 tarifa (placa de preço, reembolso, aviso legal) · PH FAQ. Desktop: painel de andares fixo. Celular: botão "Floors" e barra fixa com o andar aceso |
| `/checkout`                              | 04 (Checkout 2thx)                                 | inicial · processando · recusado (`?payment=declined`, pedido mantido) · erro de rede · sucesso = `/thanks`                                                                                                                                                                                                               |
| `/thanks`                                | 04                                                 | `?ref=` → "DOORS OPEN. YOU'RE IN." + bilhete · sem `ref` → "No ride on this ticket."                                                                                                                                                                                                                                      |
| `/access`                                | 04                                                 | entrar por e-mail · link enviado · link expirado · biblioteca vazia · biblioteca (ebook + planner) · download falhou                                                                                                                                                                                                      |
| `/terms` `/privacy` `/refund` `/cookies` | 04 + rodapé 07                                     | folha branca                                                                                                                                                                                                                                                                                                              |
| qualquer outra                           | 404 do 04                                          | "WRONG FLOOR." + volta ao saguão, sugestão de endereço, `noindex`                                                                                                                                                                                                                                                         |

URLs de demonstração: `/access?token=demo`, `?token=expired`, `?library=empty`, `?download=fail`,
`/thanks?ref=EL-DEMO`, `/checkout?payment=declined`, `/acess` (404 com sugestão).

## Onde mexer

- Texto: `src/shared/content.ts` (copy, preço, contato, FAQ, legais). Andares: `src/shared/floors.ts`.
- Tokens: `src/styles.css` (`@theme` do 07: cores, fontes, escala, sombras chapadas, motion; utilitários `display`,
  `label`, `text-hero` — o título do herói escala pela coluna com container query).
- Assinaturas: `Floor.tsx` (botão de andar, indicador semicircular, placa Capacity), `Mockups.tsx` (cabine, capa,
  Daily Pass, portas da viagem), `Plates.tsx` (placa de preço, linha do diretório, FAQ), `shell/FloorPanel.tsx`.
- Elevador (andar aceso + viagem com portas): `src/shared/motion/elevator.ts`.

## Motion (tabela do 07)

- **Portas do herói**: abrem uma vez ao carregar (900 ms, easing mecânico, sem mola).
- **Indicador de andar**: a seta gira até o andar da seção visível (400 ms).
- **Andar aceso**: o disco passa de tinta para vermelho em 150 ms quando a seção entra.
- **Entrada de seção**: bloco sobe 16 px; linhas do diretório entram uma a uma a cada 60 ms.
- **Salto pelo painel**: portas fecham sobre a tela, a página pula, portas abrem na seção; o foco vai para o título.
  `pointer-events: none`, a rolagem nunca fica presa; sem JS a âncora funciona.
- **Botão pressionado**: sombra 6/6 vira 2/2 e o botão desce 4 px.
- Reduced-motion: portas já abertas, seta salta, saltos com corte direto. Sem som, sem loop, sem parallax.

## Conteúdo fictício

Marcados `FICTÍCIO` em `content.ts` e `floors.ts` (o 09 deixa em aberto): produto, títulos, lista dos 12 andares e
passos, 96 páginas, preço **US$24**, reembolso de 14 dias, `support@ebookelevatehq.com`, textos legais. A amostra
`public/samples/elevate-hq-sample.pdf` é modelo gerado por script. Autor e credenciais ficam de fora (01/09).

## Pagamento

Dominipay / Stripe Connect, copiado do gta-vi: `POST /api/checkout` com `{ product: 'kit', ref }` (ref `EL-AAMM-NNNN`),
preço em `PRICES` de `server/checkout.mjs` (o teste `floors.test.ts` confere com `PRICE_VALUE`). Testado contra API
falsa local: redirect com US$24, preço adulterado ignorado, produto inválido recusado, 503 sem credenciais.

## Diferenças conscientes em relação ao Figma

- O export não trouxe a página **06 (telas)**: a home segue o herói do 05, o sitemap do 04 e os componentes do 07.
- O 08 fala em Astro; o site segue o molde React dos outros projetos.
- Botões de andar com 56 px no painel do desktop (07: 70 px) para o painel caber em telas de 768 px de altura; o painel
  ganhou placa âmbar própria para continuar legível sobre as seções em tinta.
- Checkout: o formulário de cartão é a página hospedada da 2thx; aqui fica a placa do pedido e o botão único.
