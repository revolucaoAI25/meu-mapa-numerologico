-- Casa dos Números · tabelas do painel (rode no SQL Editor do Supabase; pode ser o mesmo projeto do ID Pet).
-- Pedidos vindos do webhook da Kiwify (principal e complementos).
create table if not exists cdn_pedidos (
  pedido text not null,
  tipo text not null,                 -- 'principal' | 'compatibilidade' | 'calendario' | 'dias-de-ouro'
  email text not null,
  nome text,
  produto text,
  valor_centavos integer,
  status text not null,               -- pago | reembolsado | chargeback
  leitura text,                       -- código cdn_… da leitura (nome, data e respostas)
  metodo text,
  utms jsonb,
  email_ok boolean,
  email_erro text,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  primary key (pedido, tipo)
);
create index if not exists cdn_pedidos_email on cdn_pedidos (email);
create index if not exists cdn_pedidos_criado on cdn_pedidos (criado_em desc);

-- Etapas do funil (uma linha por etapa por visitante).
create table if not exists cdn_eventos (
  id bigint generated always as identity primary key,
  sessao text not null,
  evento text not null,
  utm_source text,
  utm_campaign text,
  utm_content text,
  criado_em timestamptz not null default now(),
  unique (sessao, evento)
);
create index if not exists cdn_eventos_criado on cdn_eventos (criado_em desc);

-- Só a service role (servidor) acessa.
alter table cdn_pedidos enable row level security;
alter table cdn_eventos enable row level security;

-- Visitantes únicos por etapa no período (opcionalmente filtrando por campanha ou anúncio).
create or replace function cdn_funil(desde timestamptz, ate timestamptz default now(), campanha text default null, anuncio text default null)
returns table (evento text, sessoes bigint)
language sql stable as $$
  select e.evento, count(distinct e.sessao)
  from cdn_eventos e
  where e.criado_em >= desde and e.criado_em < ate
    and (campanha is null or e.utm_campaign = campanha)
    and (anuncio is null or e.utm_content = anuncio)
  group by e.evento
$$;

-- Campanhas/anúncios com mais visitantes no período (para o filtro do painel).
create or replace function cdn_origens(desde timestamptz, ate timestamptz default now())
returns table (utm_campaign text, utm_content text, sessoes bigint, checkouts bigint)
language sql stable as $$
  select coalesce(e.utm_campaign, '(sem campanha)'), coalesce(e.utm_content, '(sem anúncio)'),
         count(distinct e.sessao) filter (where e.evento = 'abertura'),
         count(distinct e.sessao) filter (where e.evento = 'checkout')
  from cdn_eventos e
  where e.criado_em >= desde and e.criado_em < ate
  group by 1, 2
  order by 3 desc
  limit 30
$$;

-- Limpeza opcional: apaga eventos com mais de 120 dias.
-- delete from cdn_eventos where criado_em < now() - interval '120 days';
