# Casa dos Números · Código do Seu Nome

Funil do **Meu Mapa Numerológico da Prosperidade** (R$ 19,90): quiz por toque, prévia gratuita personalizada, oferta, entrega automática (mapa no celular, PDF e Carta em PNG) e webhook da Kiwify.

## Rodar

```bash
npm install
cp .env.example .env.local   # preencha
npm run dev
```

`npm run teste` confere a convenção numerológica com os exemplos do briefing (Marina Silva, Anita/Anitta, Pelé).
`npx tsx scripts/amostras.ts` imprime a prévia de dois perfis diferentes.
`npx tsx scripts/token-teste.ts "cdn_MARINA-SILVA_05041990-f1r010" calendario,nome-de-uso` gera um link de comprador para teste (precisa de `ENTREGA_SECRET`).

## Convenção numerológica (única para quiz, mapa, PDF e bônus)

Código em `src/lib/numerologia.ts`.

- **Tabela pitagórica:** A J S = 1 · B K T = 2 · C L U = 3 · D M V = 4 · E N W = 5 · F O X = 6 · G P Y = 7 · H Q Z = 8 · I R = 9.
- **Acentos e cedilha** são removidos (É = E, Ç = C). Apóstrofos e hífens são ignorados.
- **Y e W** contam como consoantes. Vogais: A E I O U.
- **Números mestres** 11, 22 e 33 são mantidos em Caminho de Vida, Expressão, Motivação e Personalidade (a leitura cita a base: 11 → 2).
- **Caminho de Vida:** soma de todos os algarismos da data (05/04/1990 → 28 → 10 → 1).
- **Expressão:** todas as letras do nome completo de nascimento. **Motivação:** vogais. **Personalidade:** consoantes.
- **Ano Pessoal:** dia + mês de nascimento + ano de referência, reduzido a 1–9. **Mês Pessoal:** Ano Pessoal + número do mês, reduzido a 1–9.
- **Triângulo:** linha 1 = valores das letras; cada casa abaixo = soma das duas de cima, reduzida a um algarismo (9 + 5 = 14 → 5). A prévia usa o primeiro nome; o mapa pago, o nome completo.

Os textos ficam em `src/lib/numeros.ts` (número × posição), `src/lib/quiz.ts` (cenas, consequências, intenções e chaves) e `src/lib/leitura.ts` (montagem da prévia e do mapa completo).

## Como a compra fica ligada à leitura

O botão de compra leva a leitura no link do checkout: `sck=cdn_NOME_ddmmaaaa-<gênero><estado civil><área><cena><consequência><intenção>`. A Kiwify devolve esse valor no webhook (`TrackingParameters`) e o e-mail sai com o link do mapa certo. Sem o código (ex.: compra por outro link), a página do mapa pede nome, data e respostas.

## Páginas

| Caminho | O que é |
|---|---|
| `/` | Quiz, prévia e oferta |
| `/mapa-liberado-r7k2` | Página de obrigado (configure na Kiwify como página de compra aprovada). Usa a leitura salva no aparelho. |
| `/meu-mapa?t=…` | Mapa do comprador (link do e-mail). Mostra os complementos comprados. |
| `/api/pdf` | PDF do mapa (`?t=` token ou `?r=` código) |
| `/api/carta` | Carta do Meu Nome em PNG 1080×1920 |
| `/api/kiwify` | Webhook da Kiwify |
| `/termos`, `/privacidade` | Páginas legais |

## Configurar a Kiwify

1. Produto principal com o preço de R$ 19,90. Coloque o link do checkout em `NEXT_PUBLIC_CHECKOUT`.
2. Order bumps com estes nomes (o webhook reconhece pelo nome): **Meu Nome de Uso** (R$ 9,90), **Meu Calendário Numerológico 2027** (R$ 7,90) e **Meus Dias de Ouro 2027** (R$ 9,90). O nome precisa conter "Nome de Uso", "Calendário" ou "Dias de Ouro".
3. Página de obrigado: `https://SEU-DOMINIO/mapa-liberado-r7k2`.
4. Webhook (Apps → Webhooks, todos os produtos, eventos compra aprovada, reembolso e chargeback): `https://SEU-DOMINIO/api/kiwify`. Copie o token para `KIWIFY_WEBHOOK_TOKEN`.

## Painel (/painel)

Senha em `ADMIN_PASSWORD`. Precisa do Supabase (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) com `supabase/schema.sql` rodado uma vez no SQL Editor. Pode ser o mesmo projeto do ID Pet: as tabelas têm prefixo `cdn_`.

- **Pedidos:** busca por e-mail ou nome, mostra todos os pedidos (principal e complementos), copia o link do mapa (já com os complementos pagos), reenvia o e-mail ou troca o e-mail e reenvia. Os pedidos são gravados pelo webhook da Kiwify a partir do momento em que o Supabase está ligado.
- **Funil:** quantas pessoas chegaram a cada etapa do quiz, quantas saíram em cada uma, vendas, receita e taxa de cada complemento; filtra por período e por anúncio (utm_content). Cada aparelho conta uma vez por etapa.
- **Gerar link:** link manual para quem comprou antes do painel existir.

## Antes de publicar

- **Especialista:** Helena Duarte, com fotos em `public/img/especialista*.jpg`. Para trocar, use `NEXT_PUBLIC_ESPECIALISTA_NOME`, `NEXT_PUBLIC_ESPECIALISTA_FUNCAO` e `NEXT_PUBLIC_ESPECIALISTA_FOTO`, ou edite `src/config/oferta.ts`.
- **Prints de WhatsApp:** imagens em `public/depoimentos/print-1..8.jpg`, listadas em `src/config/oferta.ts` (`prints`). Os atuais são exemplos (`exemplo: true`): troque por prints reais antes de anunciar.
- **Fotos de famosos:** Anitta (Jorge Jaramillo/JJxFile, CC BY-SA 4.0) e Pelé (El Gráfico, 1970, domínio público), ambas do Wikimedia Commons, com crédito embaixo da foto.
- **E-mail:** `RESEND_API_KEY`, `EMAIL_FROM` (domínio verificado no Resend) e `ENTREGA_SECRET` (texto longo e aleatório; não troque depois, ou os links antigos param de abrir).
