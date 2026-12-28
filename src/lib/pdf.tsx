// PDF do mapa completo (servidor). Mesma convenção e mesmos textos da leitura no celular.
import { PRODUTO_V2, produtoDaArea } from './v2';
import path from 'path';
import type { ReactNode } from 'react';
import { type Styles, Document, Font, Page, Path, Circle, Line, Svg, Text, View, StyleSheet, renderToBuffer } from '@react-pdf/renderer';
import { mapaCompleto, nomeIdeal } from '@/lib/leitura';
import { compatibilidade, decodificarPar, TIPOS } from '@/lib/compatibilidade';
import { sequencias, triangulo, TABELA, type Conta } from '@/lib/numerologia';
import { num } from '@/lib/numeros';
import { gen, type Respostas } from '@/lib/quiz';
import { calendarioDetalhado, DIA_PESSOAL, diasDoAno, MES_PESSOAL, resumoDias, type CategoriaDia } from '@/lib/calendario';
import { especialista, marca } from '@/config/oferta';

const fontes = path.join(process.cwd(), 'assets', 'fontes');
Font.register({ family: 'Serif', fonts: [{ src: path.join(fontes, 'serif.woff') }, { src: path.join(fontes, 'serif-italic.woff'), fontStyle: 'italic' }] });
Font.register({
  family: 'Sans',
  fonts: [
    { src: path.join(fontes, 'sans-400.woff') },
    { src: path.join(fontes, 'sans-500.woff'), fontWeight: 500 },
    { src: path.join(fontes, 'sans-700.woff'), fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback((w) => [w]);

const K = {
  ameixa: '#30243B',
  ouro: '#D9B678',
  ouroClaro: '#F2DDAE',
  ouroEsc: '#B48F4E',
  marfim: '#F8F2E6',
  papel: '#FBF7EF',
  areia: '#F1E9DA',
  malva: '#E7DEEA',
  lilas: '#EFE7F1',
  uva: '#66586A',
  linha: '#E0D4BF',
  alerta: '#8E1F35',
  alertaFundo: '#FBEFF1',
  alertaBorda: '#D9A3AE',
  verde: '#3E6B55',
  verdeFundo: '#EAF2EC',
};

const s = StyleSheet.create({
  pagina: { backgroundColor: K.marfim, color: K.ameixa, fontFamily: 'Sans', fontSize: 10, lineHeight: 1.55, paddingTop: 44, paddingBottom: 56, paddingHorizontal: 44 },
  escura: { backgroundColor: K.ameixa, color: K.marfim, fontFamily: 'Sans', fontSize: 10, lineHeight: 1.55, padding: 0 },
  rotulo: { fontSize: 7.5, fontWeight: 700, letterSpacing: 2.2, color: K.ouroEsc, textTransform: 'uppercase' },
  h1: { fontFamily: 'Serif', fontSize: 25, lineHeight: 1.15, color: K.ameixa, marginTop: 3 },
  h2: { fontFamily: 'Serif', fontSize: 15, lineHeight: 1.25, color: K.ameixa, marginTop: 14, marginBottom: 3 },
  p: { marginTop: 6 },
  leve: { color: K.uva },
  caixa: { backgroundColor: K.lilas, borderRadius: 10, padding: 11, marginTop: 9 },
  conta: { backgroundColor: K.areia, borderRadius: 10, padding: 10, marginTop: 10 },
  rodape: { position: 'absolute', bottom: 24, left: 44, right: 44, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7.5, color: K.uva },
  chip: { fontSize: 8, fontWeight: 700, borderRadius: 9, paddingHorizontal: 8, paddingVertical: 2.5, marginRight: 5, marginTop: 5 },
});

const maiuscula = (t: string) => (t ? t[0].toUpperCase() + t.slice(1) : t);

/** **negrito** e *itálico* */
function Rico({ t, style }: { t: string; style?: Styles[string] }) {
  const partes = t.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return (
    <Text style={[s.p, style || {}]}>
      {partes.map((x, i) =>
        x.startsWith('**') ? (
          <Text key={i} style={{ fontWeight: 700 }}>{x.slice(2, -2)}</Text>
        ) : x.startsWith('*') && x.length > 2 ? (
          <Text key={i} style={{ fontFamily: 'Serif', fontStyle: 'italic' }}>{x.slice(1, -1)}</Text>
        ) : (
          x
        ),
      )}
    </Text>
  );
}

function Selo({ size = 60 }: { size?: number }) {
  const casas = [[62, 78], [100, 78], [138, 78], [81, 111], [119, 111], [100, 144]];
  return (
    <Svg viewBox="0 0 200 200" width={size} height={size}>
      <Circle cx="100" cy="100" r="95" fill={K.ameixa} stroke={K.ouro} strokeWidth={4} />
      <Path d="M102.5 34.0 A66 66 0 1 0 150.6 142.4 A60 60 0 1 1 102.5 34.0 Z" fill={K.ouro} />
      <Path d="M150 42 l2.6 9.4 9.4 2.6 -9.4 2.6 -2.6 9.4 -2.6 -9.4 -9.4 -2.6 9.4 -2.6z" fill={K.ouroClaro} />
      <Path d="M62 78 L138 78 L100 144 Z M100 78 L81 111 L119 111 Z" fill="none" stroke={K.ouro} strokeWidth={2} />
      {casas.map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r="11" fill={K.ouroClaro} stroke={K.ouro} strokeWidth={2} />
      ))}
    </Svg>
  );
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Mandala decorativa (anéis, raios e hexagrama). */
function Mandala({ size, cor = K.ouro, op = 0.35 }: { size: number; cor?: string; op?: number }) {
  const raios = Array.from({ length: 36 }, (_, i) => (i * Math.PI) / 18);
  return (
    <Svg viewBox="0 0 400 400" width={size} height={size}>
      <Circle cx="200" cy="200" r="190" fill="none" stroke={cor} strokeWidth={1} strokeOpacity={op} />
      <Circle cx="200" cy="200" r="168" fill="none" stroke={cor} strokeWidth={0.6} strokeOpacity={op} strokeDasharray="2 5" />
      <Circle cx="200" cy="200" r="120" fill="none" stroke={cor} strokeWidth={0.8} strokeOpacity={op} />
      {raios.map((a, i) => (
        <Line key={i} x1={r2(200 + Math.cos(a) * 172)} y1={r2(200 + Math.sin(a) * 172)} x2={r2(200 + Math.cos(a) * (i % 3 ? 180 : 188))} y2={r2(200 + Math.sin(a) * (i % 3 ? 180 : 188))} stroke={cor} strokeWidth={0.8} strokeOpacity={op} />
      ))}
      <Path d="M200 80 L304 260 L96 260 Z M200 320 L96 140 L304 140 Z" fill="none" stroke={cor} strokeWidth={0.8} strokeOpacity={op} />
    </Svg>
  );
}

function Ornamento({ cor = K.ouro }: { cor?: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 8 }}>
      <View style={{ width: 50, height: 0.6, backgroundColor: cor }} />
      <Svg viewBox="0 0 20 20" width={9} height={9} style={{ marginHorizontal: 6 }}>
        <Path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill={cor} />
      </Svg>
      <View style={{ width: 50, height: 0.6, backgroundColor: cor }} />
    </View>
  );
}

function ContaPdf({ c, titulo = 'A conta' }: { c: Conta; titulo?: string }) {
  return (
    <View style={s.conta} wrap={false}>
      <Text style={s.rotulo}>{titulo}</Text>
      <Text style={{ marginTop: 4, fontSize: 9.2 }}>{c.partes.map((p) => (p.rotulo === String(p.valor) ? p.rotulo : `${p.rotulo}=${p.valor}`)).join('  +  ')}</Text>
      <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1.2, marginTop: 4 }}>= {c.passos.join('  ›  ')}</Text>
    </View>
  );
}

function Rodape({ nome, produto = marca.produto }: { nome: string; produto?: string }) {
  return (
    <View style={s.rodape} fixed>
      <Text>{marca.nome} · {produto}</Text>
      <Text render={({ pageNumber }) => `${nome} · ${pageNumber}`} />
    </View>
  );
}

function Numero({ n, size = 46, claro = false }: { n: number | string; size?: number; claro?: boolean }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: claro ? K.ouroClaro : K.ameixa, borderWidth: 1, borderColor: K.ouro, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: 'Serif', fontSize: size * 0.5, lineHeight: 1, color: claro ? K.ameixa : K.ouroClaro }}>{n}</Text>
    </View>
  );
}

/** Cabeçalho de capítulo: rótulo, título e subtítulo. */
function Cabeca({ rotulo, titulo, sub, numero }: { rotulo: string; titulo: string; sub?: string; numero?: number }) {
  return (
    <View wrap={false} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
      {numero !== undefined && (
        <View style={{ marginRight: 14 }}>
          <Numero n={numero} size={54} />
        </View>
      )}
      <View style={{ flex: 1 }}>
        <Text style={s.rotulo}>{rotulo}</Text>
        <Text style={s.h1}>{titulo}</Text>
        {sub ? <Text style={{ fontSize: 9.5, color: K.uva, marginTop: 1 }}>{sub}</Text> : null}
      </View>
    </View>
  );
}

/** Página escura de abertura de parte (Bônus, Complementos). */
function Abertura({ rotulo, titulo, texto, nome, children }: { rotulo: string; titulo: string; texto: string; nome: string; children?: ReactNode }) {
  return (
    <Page size="A4" style={s.escura}>
      <View style={{ position: 'absolute', top: 220, left: 98 }}>
        <Mandala size={400} op={0.2} />
      </View>
      <View style={{ flex: 1, margin: 22, borderWidth: 1, borderColor: K.ouro, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 54 }}>
        <Selo size={70} />
        <Text style={{ marginTop: 22, fontSize: 9, letterSpacing: 4, color: K.ouro, fontWeight: 700 }}>{rotulo.toUpperCase()}</Text>
        <Text style={{ marginTop: 10, fontFamily: 'Serif', fontSize: 34, lineHeight: 1.15, textAlign: 'center', color: K.marfim }}>{titulo}</Text>
        <Ornamento />
        <Text style={{ fontSize: 11.5, lineHeight: 1.6, textAlign: 'center', color: K.malva }}>{texto}</Text>
        {children}
        <Text style={{ marginTop: 26, fontFamily: 'Serif', fontStyle: 'italic', fontSize: 13, color: K.ouroClaro }}>{nome}</Text>
      </View>
    </Page>
  );
}

type CorCartao = 'lilas' | 'areia' | 'alerta' | 'verde' | 'escuro';
function Cartao({ titulo, cor = 'lilas', children, style }: { titulo: string; cor?: CorCartao; children: ReactNode; style?: Styles[string] }) {
  const fundo = { lilas: K.lilas, areia: K.areia, alerta: K.alertaFundo, verde: K.verdeFundo, escuro: K.ameixa }[cor];
  const tit = { lilas: K.ouroEsc, areia: K.ouroEsc, alerta: K.alerta, verde: K.verde, escuro: K.ouro }[cor];
  return (
    <View wrap={false} style={[{ backgroundColor: fundo, borderRadius: 10, padding: 10, borderWidth: cor === 'alerta' ? 0.8 : 0, borderColor: K.alertaBorda }, style || {}]}>
      <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: tit, textTransform: 'uppercase' }}>{titulo}</Text>
      <View style={{ marginTop: 3, color: cor === 'escuro' ? K.marfim : K.ameixa, fontSize: 9.6, lineHeight: 1.5 }}>{children}</View>
    </View>
  );
}

function Linhas({ n = 3, alto = 20 }: { n?: number; alto?: number }) {
  return (
    <View>
      {Array.from({ length: n }, (_, k) => (
        <View key={k} style={{ borderBottomWidth: 0.6, borderBottomColor: K.uva, height: alto }} />
      ))}
    </View>
  );
}

function Caixinha({ size = 11 }: { size?: number }) {
  return <View style={{ width: size, height: size, borderWidth: 1, borderColor: K.ouroEsc, borderRadius: 2 }} />;
}

/** Roda do mapa: Caminho no centro e as outras posições ao redor. */
function Roda({ itens, centro }: { itens: { rotulo: string; n: number; tema: string }[]; centro: { rotulo: string; n: number; tema: string } }) {
  const W = 290;
  const R = 108;
  const pos = itens.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / itens.length;
    return { x: r2(W / 2 + Math.cos(a) * R), y: r2(W / 2 + Math.sin(a) * R) };
  });
  return (
    <View style={{ width: W, height: W, alignSelf: 'center', marginTop: 6 }}>
      <View style={{ position: 'absolute', top: 0, left: 0 }}>
        <Svg viewBox={`0 0 ${W} ${W}`} width={W} height={W}>
          <Circle cx={W / 2} cy={W / 2} r={R} fill="none" stroke={K.ouro} strokeWidth={0.8} strokeDasharray="3 4" />
          <Circle cx={W / 2} cy={W / 2} r={R + 34} fill="none" stroke={K.ouro} strokeWidth={0.4} strokeOpacity={0.6} />
          {pos.map((p, i) => (
            <Line key={i} x1={W / 2} y1={W / 2} x2={p.x} y2={p.y} stroke={K.ouro} strokeWidth={0.5} strokeOpacity={0.6} />
          ))}
          <Path d={pos.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ') + ' Z'} fill="none" stroke={K.ouro} strokeWidth={0.6} strokeOpacity={0.7} />
        </Svg>
      </View>
      <View style={{ position: 'absolute', left: W / 2 - 48, top: W / 2 - 48, width: 96, height: 96, borderRadius: 48, backgroundColor: K.ameixa, borderWidth: 2, borderColor: K.ouro, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontFamily: 'Serif', fontSize: 40, lineHeight: 1, color: K.ouroClaro }}>{centro.n}</Text>
        <Text style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 1.2, color: K.ouro, marginTop: 3 }}>{centro.rotulo.toUpperCase()}</Text>
        <Text style={{ fontSize: 7, color: K.malva }}>{centro.tema}</Text>
      </View>
      {itens.map((x, i) => (
        <View key={x.rotulo} style={{ position: 'absolute', left: pos[i].x - 40, top: pos[i].y - 19, width: 80, alignItems: 'center' }}>
          <Numero n={x.n} size={38} claro />
          <Text style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 0.8, marginTop: 3, textAlign: 'center', backgroundColor: K.marfim }}>{x.rotulo.toUpperCase()}</Text>
          <Text style={{ fontSize: 7, color: K.uva, textAlign: 'center', backgroundColor: K.marfim }}>{x.tema}</Text>
        </View>
      ))}
    </View>
  );
}

const COR_CAT: Record<CategoriaDia, { fundo: string; texto: string; borda: string }> = {
  ouro: { fundo: K.ouro, texto: K.ameixa, borda: K.ouroEsc },
  inicio: { fundo: '#D8CBE3', texto: K.ameixa, borda: '#B7A3C9' },
  base: { fundo: '#E4D6BC', texto: K.ameixa, borda: '#CBB892' },
  soltar: { fundo: '#F1C9D1', texto: K.alerta, borda: K.alertaBorda },
  pausa: { fundo: '#E3E1E6', texto: K.uva, borda: '#C9C5CF' },
  mostrar: { fundo: K.papel, texto: K.ameixa, borda: K.linha },
  parceria: { fundo: K.papel, texto: K.ameixa, borda: K.linha },
  movimento: { fundo: K.papel, texto: K.ameixa, borda: K.linha },
  cuidado: { fundo: K.papel, texto: K.ameixa, borda: K.linha },
};
const LEGENDA: { cat: CategoriaDia; n: number }[] = [
  { cat: 'ouro', n: 8 },
  { cat: 'inicio', n: 1 },
  { cat: 'base', n: 4 },
  { cat: 'soltar', n: 9 },
  { cat: 'pausa', n: 7 },
];
const SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

/** v = 2: produto da V2 (Meu Mapa Numerológico Completo). */
export type OpcoesPdf = { par?: string; v?: 2 };

export async function pdfDoMapa(r: Respostas, bumps: string[] = [], op: OpcoesPdf = {}): Promise<Buffer> {
  // As fontes da marca não têm a seta →: no PDF ela vira ›.
  const mc = JSON.parse(JSON.stringify(mapaCompleto(r)).replace(/→/g, '›')) as ReturnType<typeof mapaCompleto>;
  const G = (t: string) => gen(t, r.genero).replace(/→/g, '›');
  const tri = triangulo(r.nome);
  const seqs = sequencias(tri.linhas);
  const data = `${String(mc.data.dia).padStart(2, '0')}/${String(mc.data.mes).padStart(2, '0')}/${mc.data.ano}`;
  const nCasas = tri.linhas[0]?.length || 1;
  const cel = Math.min(26, Math.floor(490 / nCasas) - 2, Math.floor(560 / nCasas) - 2);
  const [C, E, M, P, A] = mc.resumo;
  const nome = mc.primeiro;
  const temCal = bumps.includes('calendario');
  const temDias = bumps.includes('dias-de-ouro');
  const temCompat = bumps.includes('compatibilidade');
  const parDec = temCompat ? decodificarPar(op.par) : null;
  const comp = parDec ? compatibilidade({ nome: r.nome, data: { dia: r.dia, mes: r.mes, ano: r.ano } }, parDec.pessoa, parDec.tipo, mc.anoRef) : null;
  const cal = calendarioDetalhado(mc.data, mc.anoRef);
  const dias = diasDoAno(mc.data, mc.anoRef);
  const rd = resumoDias(dias);
  const ni = nomeIdeal(r);
  const viradasMes = new Map(mc.bussola.viradas.map((v) => [v.mes, v.titulo]));

  const fichas = [
    { cap: mc.capitulos[1], rot: 'caminho', fonte: 'Vem da sua data de nascimento. É o tema da sua trajetória: o que a vida vai pedir de você de novo e de novo.' },
    { cap: mc.capitulos[2], rot: 'expressao', fonte: 'Vem de todas as letras do nome completo. Mostra os seus talentos e o seu jeito de agir no mundo.' },
    { cap: mc.capitulos[3], rot: 'motivacao', fonte: 'Vem das vogais do nome. É o que move você por dentro, aquilo que você quer de verdade.' },
    { cap: mc.capitulos[4], rot: 'personalidade', fonte: 'Vem das consoantes do nome. É a primeira impressão que você passa, a sua "embalagem".' },
  ];

  const integrada = mc.capitulos[6].paragrafos.map((p) => {
    const m = /^\*\*([^*]+)\*\*\s*(.*)$/.exec(p);
    return m ? { titulo: m[1].replace(/[.:]$/, ''), texto: m[2] } : { titulo: '', texto: p };
  });
  const intro = integrada.filter((x) => !x.titulo);
  const blocos = integrada.filter((x) => x.titulo);

  const sumario: [string, string, string][] = [
    ['1', 'Seu mapa em uma página', 'os números principais numa roda'],
    ['2', 'Seus bloqueios e as chaves', `os ${mc.bloqueios.length} pontos que travam a sua prosperidade`],
    ['3', 'O que falta no seu nome', 'a grade de 1 a 9 e as suas lições'],
    ['4–7', 'Caminho, Expressão, Motivação, Personalidade', 'uma ficha para cada número'],
    ['8', `Ano Pessoal ${mc.anoRef}`, 'o tema do seu ano'],
    ['9', 'Maturidade e Dia de nascimento', 'o que amadurece e um talento imediato'],
    ['10', 'Seus ciclos de vida', 'Pináculos e Desafios'],
    ['11', 'Triângulo do nome completo', 'a figura que as suas letras formam'],
    ['12', 'Leitura integrada', 'como tudo se conecta'],
    ['13', 'Seu Nome Ideal', `a forma do seu nome que vibra no ${ni.alvo}`],
    ['14', 'Seu plano de destrave', '4 semanas, um bloqueio por vez'],
    ['B1', 'Ritual das 7 Chaves', '7 práticas de 5 minutos'],
    ['B2', `Bússola do Ano Pessoal ${mc.anoRef}`, 'os seus meses de virada'],
    ['B3', 'Carta do Meu Nome', 'para recortar e guardar'],
  ];
  if (temCal) sumario.push(['+', `Meu Calendário Numerológico ${mc.anoRef}`, 'o seu ano mês a mês']);
  if (temDias) sumario.push(['+', `Meus Dias de Ouro ${mc.anoRef}`, 'os 365 dias do seu ano']);
  if (temCompat) sumario.push(['+', 'Meu Mapa de Compatibilidade', comp ? `${comp.a.primeiro} e ${comp.b.primeiro}` : 'o seu mapa cruzado com o de outra pessoa']);

  const doc = (
    <Document title={`${(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} · ${mc.nome}`} author={marca.nome}>
      {/* ============ Capa ============ */}
      <Page size="A4" style={s.escura}>
        <View style={{ position: 'absolute', top: 170, left: 48 }}>
          <Mandala size={500} op={0.22} />
        </View>
        <View style={{ flex: 1, margin: 22, borderWidth: 1, borderColor: K.ouro, borderRadius: 18, alignItems: 'center', paddingTop: 64, paddingHorizontal: 40 }}>
          <Selo size={88} />
          <Text style={{ marginTop: 14, fontSize: 9, letterSpacing: 4, color: K.ouro, fontWeight: 700 }}>CASA DOS NÚMEROS</Text>
          <Text style={{ marginTop: 74, fontFamily: 'Serif', fontSize: 140, lineHeight: 1, color: K.ouroClaro }}>{C.numero}</Text>
          <Text style={{ fontSize: 8, letterSpacing: 3, color: K.malva, marginTop: 8 }}>CAMINHO DE VIDA</Text>
          <View style={{ flexDirection: 'row', marginTop: 18 }}>
            {[E, M, P, A].map((x) => (
              <View key={x.rotulo} style={{ alignItems: 'center', marginHorizontal: 10 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 20, lineHeight: 1, color: K.ouro }}>{x.numero}</Text>
                <Text style={{ fontSize: 6, letterSpacing: 1.2, color: K.malva, marginTop: 3 }}>{x.rotulo.toUpperCase()}</Text>
              </View>
            ))}
          </View>
          <Text style={{ marginTop: 50, fontFamily: 'Serif', fontSize: 30, textAlign: 'center', lineHeight: 1.15 }}>Meu Mapa Numerológico</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 30, lineHeight: 1.15, color: K.ouro, textAlign: 'center' }}>{r.area === 'amor' || r.area === 'familia' ? 'Completo' : 'da Prosperidade'}</Text>
          <Ornamento />
          <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 18, color: K.ouroClaro }}>{mc.nome}</Text>
          <Text style={{ fontSize: 10, color: K.malva, marginTop: 4 }}>{data} · Edição {mc.anoRef}</Text>
        </View>
      </Page>

      {/* ============ Boas-vindas e sumário ============ */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Antes de começar</Text>
        <Text style={s.h1}>{nome}, este mapa é só seu</Text>
        <Text style={[s.p, { fontSize: 10.5 }]}>
          Tudo o que está aqui foi calculado a partir de duas coisas que ninguém tem igual a você: o seu nome completo de nascimento e a sua data. Cada número vem com a conta, para você conferir. A leitura mostra o seu potencial, os bloqueios que travam a sua prosperidade e, para cada bloqueio, a chave que trabalha aquele ponto.
        </Text>
        <View style={s.caixa}>
          <Text style={s.rotulo}>Como usar este mapa</Text>
          {[
            'Leia com calma, um capítulo por vez. Não precisa ser de uma vez só.',
            'Marque com caneta o que fizer sentido. O que incomodar, marque também: costuma ser onde está a virada.',
            'Comece pelas chaves dos seus bloqueios e pelo Ritual das 7 Chaves (5 minutos por dia).',
            'Volte ao mapa no começo de cada mês: os seus ciclos mudam e a leitura ganha novas camadas.',
          ].map((t, i) => (
            <View key={i} style={{ flexDirection: 'row', marginTop: 4 }}>
              <Text style={{ color: K.ouroEsc, fontWeight: 700, width: 14 }}>{i + 1}.</Text>
              <Text style={{ flex: 1 }}>{t}</Text>
            </View>
          ))}
        </View>

        <Text style={s.h2}>O que tem neste mapa</Text>
        {sumario.map(([n, t, d]) => (
          <View key={t} style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 0.5, borderBottomColor: K.linha, paddingVertical: 3 }}>
            <Text style={{ width: 30, fontFamily: 'Serif', fontSize: 12, lineHeight: 1.2, color: K.ouroEsc }}>{n}</Text>
            <Text style={{ fontWeight: 700, fontSize: 9.6 }}>{t}</Text>
            <Text style={{ flex: 1, fontSize: 8.8, color: K.uva, textAlign: 'right' }}>{d}</Text>
          </View>
        ))}

        <View style={{ marginTop: 14, flexDirection: 'row', alignItems: 'center', backgroundColor: K.ameixa, borderRadius: 12, padding: 12 }}>
          <Selo size={38} />
          <View style={{ marginLeft: 12, flex: 1 }}>
            <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11, lineHeight: 1.4, color: K.ouroClaro }}>“Bloqueio de nome não é para sempre. É um padrão, e padrão dá para mudar.”</Text>
            <Text style={{ fontSize: 8, color: K.malva, marginTop: 3 }}>{especialista.nome} · {especialista.funcao}</Text>
          </View>
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 1. Mapa em uma página ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 1" titulo="Seu mapa em uma página" sub="Cada posição é calculada de um jeito e fala de uma parte de você." />
        <Roda centro={{ rotulo: 'Caminho', n: C.numero, tema: C.tema }} itens={[E, M, A, P].map((x) => ({ rotulo: x.rotulo, n: x.numero, tema: x.tema }))} />
        <Rico t={mc.capitulos[0].paragrafos[0]} style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1.35, marginTop: 4, textAlign: 'center' }} />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 6 }}>
          {mc.resumo.map((x) => (
            <View key={x.rotulo} style={{ width: '49%', flexDirection: 'row', alignItems: 'center', backgroundColor: K.lilas, borderRadius: 9, padding: 6, marginTop: 5 }}>
              <Numero n={x.numero} size={26} />
              <View style={{ marginLeft: 7, flex: 1 }}>
                <Text style={{ fontSize: 8.5, fontWeight: 700 }}>
                  {x.rotulo} · <Text style={{ fontWeight: 400 }}>{x.tema}</Text>
                </Text>
                <Text style={{ fontSize: 7.5, color: K.uva }}>{x.fonte === 'data' ? 'vem da data de nascimento' : x.fonte === `${mc.anoRef}` ? `vem de dia + mês + ${mc.anoRef}` : x.fonte === 'nome completo' ? 'vem do nome completo' : `vem das ${x.fonte}`}</Text>
              </View>
            </View>
          ))}
          {[
            { rotulo: 'Maturidade', x: mc.extras.maturidade, f: 'vem de Caminho + Expressão' },
            { rotulo: 'Dia de nascimento', x: mc.extras.dia, f: 'vem do dia em que você nasceu' },
          ].map(({ rotulo, x, f }) => (
            <View key={rotulo} style={{ width: '49%', flexDirection: 'row', alignItems: 'center', backgroundColor: K.areia, borderRadius: 9, padding: 6, marginTop: 5 }}>
              <Numero n={x.numero} size={26} />
              <View style={{ marginLeft: 7, flex: 1 }}>
                <Text style={{ fontSize: 8.5, fontWeight: 700 }}>
                  {rotulo} · <Text style={{ fontWeight: 400 }}>{x.titulo}</Text>
                </Text>
                <Text style={{ fontSize: 7.5, color: K.uva }}>{f}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 9 }}>
          <Cartao titulo="Seu potencial principal" cor="verde" style={{ width: '49%' }}>
            <Text>{maiuscula(G(num(C.numero).facilidade))}.</Text>
          </Cartao>
          <Cartao titulo="Seu ponto de atenção" cor="alerta" style={{ width: '49%' }}>
            <Text>{G(num(C.numero).atencao)}</Text>
          </Cartao>
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 2. Bloqueios ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 2" titulo={`Os seus ${mc.bloqueios.length} bloqueios e as chaves`} sub="Cada bloqueio vem de um ponto calculado do seu mapa. A chave é a prática que trabalha aquele ponto." />
        {mc.bloqueios.map((b, i) => (
          <View key={b.titulo} wrap={false} style={{ marginTop: 9, borderRadius: 10, borderWidth: 1, borderColor: K.alertaBorda, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: K.alertaFundo }}>
              <View style={{ minWidth: 40, height: 34, borderRadius: 8, backgroundColor: K.alerta, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1, color: '#FFFFFF' }}>{b.marca}</Text>
              </View>
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: K.alerta, textTransform: 'uppercase' }}>Bloqueio {i + 1} · {b.origem}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 14, lineHeight: 1.2, color: K.ameixa, marginTop: 2 }}>{b.titulo}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 7, fontSize: 9.3, lineHeight: 1.45 }}>
              <View style={{ flex: 1, paddingRight: 8 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.4, color: K.alerta }}>O QUE ACONTECE</Text>
                <Text style={{ marginTop: 2 }}>{b.texto}</Text>
                <Text style={{ marginTop: 3, fontWeight: 500 }}>{b.sintoma}</Text>
              </View>
              <View style={{ width: '46%', backgroundColor: K.lilas, borderRadius: 8, padding: 7 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.4, color: K.ouroEsc }}>A CHAVE · {b.chave.nome.toUpperCase()}</Text>
                <Text style={{ marginTop: 2 }}>{b.chave.pratica}</Text>
              </View>
            </View>
          </View>
        ))}
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 3. O que falta no nome ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 3" titulo="O que falta no seu nome" sub="Cada letra vale um número de 1 a 9. O que aparece muito é força natural. O que não aparece é uma lição." />
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <View style={{ width: 168 }}>
            {[[3, 6, 9], [2, 5, 8], [1, 4, 7]].map((linha) => (
              <View key={linha.join()} style={{ flexDirection: 'row' }}>
                {linha.map((n) => {
                  const q = mc.grade.contagem[n];
                  return (
                    <View key={n} style={{ width: 52, height: 52, margin: 2, borderRadius: 10, borderWidth: 1, borderColor: q ? K.ouro : K.alertaBorda, backgroundColor: q ? K.papel : K.alertaFundo, alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontFamily: 'Serif', fontSize: 20, lineHeight: 1, color: q ? K.ameixa : K.alerta }}>{q ? String(n).repeat(Math.min(q, 4)) : n}</Text>
                      <Text style={{ fontSize: 7, lineHeight: 1, marginTop: 5, color: q ? K.uva : K.alerta, fontWeight: 700 }}>{q ? `${q}×` : 'FALTA'}</Text>
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
          <View style={{ flex: 1, marginLeft: 16 }}>
            <Text style={s.rotulo}>Planos de expressão</Text>
            {mc.grade.planos.map((pl) => (
              <View key={pl.nome} style={{ marginTop: 7 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: 700, fontSize: 9.5 }}>{pl.nome}</Text>
                  <Text style={{ fontSize: 9, color: pl.nome === mc.grade.planoFraco ? K.alerta : K.uva }}>{pl.pct}%</Text>
                </View>
                <View style={{ height: 6, borderRadius: 3, backgroundColor: '#E8DFD0', marginTop: 2 }}>
                  <View style={{ height: 6, borderRadius: 3, width: `${Math.max(3, pl.pct)}%`, backgroundColor: pl.nome === mc.grade.planoFraco ? K.alerta : K.ouro }} />
                </View>
              </View>
            ))}
            <Text style={{ marginTop: 9, fontSize: 9 }}>
              <Text style={{ fontWeight: 700 }}>Mais forte: {mc.grade.planoForte}</Text> ({mc.grade.planos.find((x) => x.nome === mc.grade.planoForte)?.forte}). <Text style={{ fontWeight: 700, color: K.alerta }}>Mais fraco: {mc.grade.planoFraco}</Text> (dificuldade para {mc.grade.planos.find((x) => x.nome === mc.grade.planoFraco)?.fraco}).
            </Text>
          </View>
        </View>
        <Text style={s.h2}>{mc.grade.ausentes.length ? `Suas ${mc.grade.ausentes.length === 1 ? 'lição' : `${mc.grade.ausentes.length} lições`} de nome` : 'Seu nome tem todos os números'}</Text>
        {mc.grade.ausentes.length ? (
          mc.grade.licoes.map((l) => (
            <View key={l.n} wrap={false} style={{ flexDirection: 'row', alignItems: 'flex-start', marginTop: 5, borderRadius: 10, borderWidth: 1, borderColor: K.alertaBorda, backgroundColor: K.alertaFundo, padding: 7, fontSize: 9.2, lineHeight: 1.4 }}>
              <View style={{ width: 28, height: 28, borderRadius: 7, backgroundColor: K.alerta, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1, color: '#FFFFFF' }}>{l.n}</Text>
              </View>
              <View style={{ marginLeft: 9, flex: 1 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 12 }}>Falta o {l.n} · {l.titulo}</Text>
                <Text style={{ marginTop: 1 }}>{l.texto}</Text>
                <Text style={{ marginTop: 2, color: K.uva }}>
                  <Text style={{ fontWeight: 700, color: K.ameixa }}>Na sua vida: </Text>
                  {l.sintoma}
                </Text>
                <Text style={{ marginTop: 2 }}>
                  <Text style={{ fontWeight: 700, color: K.ouroEsc }}>Para desenvolver ({l.chave.nome}): </Text>
                  {l.chave.pratica}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <Text style={s.p}>Nenhum número falta no seu nome. A atenção vai para o excesso: o {mc.grade.dominante} aparece {mc.grade.contagem[mc.grade.dominante]} vezes e tende a dominar as suas escolhas.</Text>
        )}
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 4–7. Fichas dos números ============ */}
      {fichas.map(({ cap, rot, fonte }, i) => {
        const N = num(cap.numero!);
        return (
          <Page key={cap.id} size="A4" style={s.pagina}>
            <View style={{ backgroundColor: K.ameixa, borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 84, height: 84, borderRadius: 42, borderWidth: 1.5, borderColor: K.ouro, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 48, lineHeight: 1, color: K.ouroClaro }}>{cap.numero}</Text>
              </View>
              <View style={{ marginLeft: 16, flex: 1 }}>
                <Text style={[s.rotulo, { color: K.ouro }]}>Capítulo {i + 4}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 25, lineHeight: 1.15, color: K.marfim, marginTop: 2 }}>{cap.titulo}</Text>
                <Text style={{ fontSize: 9, color: K.malva, marginTop: 2 }}>{fonte}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 2 }}>
                  {[N.tema, ...N.palavras].map((w) => (
                    <Text key={w} style={[s.chip, { backgroundColor: '#4A3A56', color: K.ouroClaro }]}>{w}</Text>
                  ))}
                </View>
              </View>
            </View>
            {cap.conta && <ContaPdf c={cap.conta} titulo="De onde vem o seu número" />}
            {cap.paragrafos.slice(0, -1).map((p, k) => (
              <Rico key={k} t={p} />
            ))}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <Cartao titulo="Sua luz" cor="verde" style={{ width: '49%' }}>
                <Text>Uma facilidade para {G(N.facilidade)}. Pode aparecer quando {G(N.cena)}.</Text>
              </Cartao>
              <Cartao titulo="Seu lado difícil" cor="alerta" style={{ width: '49%' }}>
                <Text>{G(N.atencao)}</Text>
              </Cartao>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 7 }}>
              <Cartao titulo="No dinheiro" cor="areia" style={{ width: '49%' }}>
                <Text>{G(N.area.dinheiro)}</Text>
              </Cartao>
              <Cartao titulo={rot === 'motivacao' ? 'O que move você' : rot === 'personalidade' ? 'O que os outros veem' : 'Antes de agir, pergunte'} cor="lilas" style={{ width: '49%' }}>
                <Text>{rot === 'motivacao' ? `${maiuscula(G(N.porDentro))}.` : rot === 'personalidade' ? `${maiuscula(G(N.porFora))}.` : G(N.perguntaAtencao)}</Text>
              </Cartao>
            </View>
            <View wrap={false} style={{ marginTop: 10, borderLeftWidth: 2, borderLeftColor: K.ouro, paddingLeft: 10 }}>
              <Text style={s.rotulo}>Pergunta para guardar</Text>
              <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 13, lineHeight: 1.35, marginTop: 2 }}>“{G(N.pergunta)}”</Text>
              <Rico t={cap.paragrafos.at(-1)!} style={{ color: K.uva, fontSize: 9.3 }} />
              <View style={{ marginTop: 4 }}>
                <Linhas n={2} alto={18} />
              </View>
            </View>
            <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
          </Page>
        );
      })}

      {/* ============ 8. Ano Pessoal ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 8" titulo={`Ano Pessoal ${mc.anoRef}`} sub={mc.capitulos[5].subtitulo} numero={A.numero} />
        {mc.capitulos[5].conta && <ContaPdf c={mc.capitulos[5].conta} />}
        <Text style={s.h2}>O ciclo de 9 anos</Text>
        <Text style={s.leve}>A cada ano você avança uma casa num ciclo de nove. Saber em que casa está mostra o que o ano favorece.</Text>
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => {
            const on = n === A.numero;
            return (
              <View key={n} style={{ flex: 1, marginHorizontal: 1.5, alignItems: 'center', paddingVertical: 6, borderRadius: 8, backgroundColor: on ? K.ameixa : K.lilas }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 16, lineHeight: 1, color: on ? K.ouroClaro : K.ameixa }}>{n}</Text>
                <Text style={{ fontSize: 5.8, marginTop: 3, color: on ? K.ouro : K.uva, textAlign: 'center' }}>{['plantar', 'cultivar', 'mostrar', 'construir', 'mudar', 'cuidar', 'entender', 'colher', 'soltar'][n - 1]}</Text>
              </View>
            );
          })}
        </View>
        {mc.capitulos[5].paragrafos.map((p, k) => (
          <Rico key={k} t={p} />
        ))}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
          <Cartao titulo={`O que pode travar o seu ${mc.anoRef}`} cor="alerta" style={{ width: '49%' }}>
            <Text>{mc.bussola.armadilha}</Text>
          </Cartao>
          <Cartao titulo="Por onde começar" cor="verde" style={{ width: '49%' }}>
            <Text>{mc.bussola.foco.replace(/\*\*/g, '')}</Text>
          </Cartao>
        </View>
        <Text style={s.h2}>Três perguntas para o seu ano</Text>
        {(mc.capitulos[5].lista || []).map((p, k) => (
          <View key={p} wrap={false} style={{ marginTop: 6 }}>
            <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11.5 }}>{k + 1}. {p}</Text>
            <Linhas n={1} alto={18} />
          </View>
        ))}
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 9. Maturidade e Dia + 10. Ciclos ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 9" titulo="Maturidade e Dia de nascimento" sub="Um mostra o que amadurece em você com o tempo; o outro, um talento que você já pode usar hoje." />
        {[
          { r: 'Número de Maturidade', x: mc.extras.maturidade, q: 'Começa a pesar mais por volta dos 35 a 40 anos e cresce até o fim da vida.' },
          { r: 'Dia de nascimento', x: mc.extras.dia, q: 'É um talento de fábrica: está disponível desde sempre, só precisa ser usado de propósito.' },
        ].map(({ r: rot, x, q }) => (
          <View key={rot} wrap={false} style={{ flexDirection: 'row', marginTop: 9, backgroundColor: K.areia, borderRadius: 12, padding: 11 }}>
            <Numero n={x.numero} size={48} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={s.rotulo}>{rot} · {x.conta}</Text>
              <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1.2, marginTop: 2 }}>{x.titulo}</Text>
              <Text style={{ marginTop: 3 }}>{x.texto}</Text>
              <Text style={{ marginTop: 3, fontSize: 8.8, color: K.uva }}>{q}</Text>
            </View>
          </View>
        ))}

        <View style={{ marginTop: 18 }}>
          <Cabeca rotulo="Capítulo 10" titulo="Seus ciclos de vida" sub="Quatro grandes períodos calculados pela sua data: o Pináculo (o que a vida pede) e o Desafio (o que testa você)." />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          {mc.ciclos.periodos.map((p, i) => (
            <View key={i} style={{ width: '24%', borderRadius: 10, borderWidth: p.atual ? 1.6 : 0.8, borderColor: p.atual ? K.ouroEsc : p.ausente ? K.alertaBorda : K.linha, backgroundColor: p.atual ? '#F6ECD7' : p.ausente ? K.alertaFundo : K.papel, padding: 8, alignItems: 'center' }}>
              <Text style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 1.2, color: p.atual ? K.ouroEsc : K.uva }}>{p.atual ? 'VOCÊ ESTÁ AQUI' : `${i + 1}º PERÍODO`}</Text>
              <Text style={{ fontFamily: 'Serif', fontSize: 26, lineHeight: 1, color: p.ausente ? K.alerta : K.ameixa, marginTop: 6, marginBottom: 5 }}>{p.n}</Text>
              <Text style={{ fontSize: 7.5, color: K.uva }}>{p.ate === null ? `${p.de}+ anos` : `${p.de} a ${p.ate} anos`}</Text>
              <Text style={{ fontSize: 7.5, color: K.uva }}>{p.anoAte === null ? `desde ${p.anoDe}` : `${p.anoDe}–${p.anoAte}`}</Text>
              <Text style={{ fontSize: 7, marginTop: 4 }}>Desafio {p.desafio.n}</Text>
            </View>
          ))}
        </View>
        {(() => {
          const at = mc.ciclos.periodos.find((p) => p.atual)!;
          return (
            <>
              <Text style={s.h2}>Você está na {mc.ciclos.fase.nome}</Text>
              <Text>{mc.ciclos.fase.texto}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <Cartao titulo={`O que este período pede · Pináculo ${at.n}`} cor="lilas" style={{ width: '49%' }}>
                  <Text>{maiuscula(at.pede)}.</Text>
                </Cartao>
                <Cartao titulo={`O seu desafio agora · Desafio ${at.desafio.n}`} cor="areia" style={{ width: '49%' }}>
                  <Text>{maiuscula(at.desafio.texto)}.</Text>
                </Cartao>
              </View>
              {mc.ciclos.liga.texto ? (
                <Cartao titulo={mc.ciclos.liga.forte ? 'Atenção' : 'Ligação com o seu bloqueio'} cor={mc.ciclos.liga.forte ? 'alerta' : 'lilas'} style={{ marginTop: 7 }}>
                  <Text>{mc.ciclos.liga.texto}</Text>
                </Cartao>
              ) : null}
            </>
          );
        })()}
        <Text style={[s.h2, { marginTop: 16 }]}>Os quatro períodos da sua vida</Text>
        {mc.ciclos.periodos.map((p, i) => (
          <View key={i} wrap={false} style={{ marginTop: 7, borderLeftWidth: 3, borderLeftColor: p.atual ? K.ouro : p.ausente ? K.alertaBorda : K.linha, paddingLeft: 10 }}>
            <Text style={{ fontWeight: 700 }}>
              {i + 1}º período · {p.ate === null ? `a partir dos ${p.de} anos (${p.anoDe} em diante)` : `dos ${p.de} aos ${p.ate} anos (${p.anoDe}–${p.anoAte})`}
              {p.atual ? '   ← você está aqui' : ''}
            </Text>
            <Text style={{ marginTop: 1 }}>
              <Text style={{ color: K.ouroEsc, fontWeight: 700 }}>Pináculo {p.n}: </Text>
              {p.pede}.
            </Text>
            <Text style={{ marginTop: 1, color: K.uva }}>
              <Text style={{ fontWeight: 700 }}>Desafio {p.desafio.n}: </Text>
              {p.desafio.texto}.
            </Text>
          </View>
        ))}
        {mc.ciclos.proximo ? <Text style={[s.p, { fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11 }]}>{mc.ciclos.proximo}</Text> : null}
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 11. Triângulo ============ */}
      <Page size="A4" style={s.pagina}>
        <View>
          <Cabeca rotulo="Capítulo 11" titulo="Triângulo do nome completo" sub="Cada casa da linha de baixo é a soma das duas de cima, reduzida a um algarismo (por exemplo, 9 + 5 = 14 › 5)." />
        </View>
        <View style={{ alignItems: 'center', marginTop: 14 }}>
          <View style={{ flexDirection: 'row' }}>
            {tri.letras.map((l, i) => (
              <Text key={i} style={{ width: cel + 2, textAlign: 'center', fontSize: Math.max(6, cel * 0.42), color: K.ouroEsc, fontFamily: 'Serif' }}>{l}</Text>
            ))}
          </View>
          {tri.linhas.map((linha, li) => (
            <View key={li} style={{ flexDirection: 'row', marginTop: 1 }}>
              {linha.map((v, i) => {
                const emSeq = seqs.some((q) => q.linha === li && i >= q.inicio && i < q.inicio + q.tamanho);
                return (
                  <View key={i} style={{ width: cel, height: cel, margin: 1, borderRadius: cel / 2, borderWidth: emSeq ? 1 : 0.6, borderColor: emSeq ? K.alerta : K.ouro, backgroundColor: li === tri.linhas.length - 1 ? K.ouro : emSeq ? K.alertaFundo : li === 0 ? K.lilas : K.papel, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={{ fontSize: Math.max(5.5, cel * 0.45), lineHeight: 1, fontFamily: 'Serif', color: emSeq ? K.alerta : K.ameixa }}>{v}</Text>
                  </View>
                );
              })}
            </View>
          ))}
        </View>
        <Text style={[s.p, { textAlign: 'center' }]}>
          A ponta do seu triângulo é o <Text style={{ fontWeight: 700 }}>{tri.linhas.at(-1)?.[0]}</Text>, depois de {tri.linhas.length} linhas.
        </Text>
        {seqs.length > 0 && (
          <Cartao titulo="Sequências em vermelho" cor="alerta" style={{ marginTop: 6 }}>
            <Text>
              No seu triângulo, {seqs.slice(0, 4).map((q) => `o ${q.numero} aparece ${q.tamanho} vezes seguidas (linha ${q.linha + 1})`).join('; ')}. Na tradição do triângulo, repetições seguidas são lidas como um tema que pede atenção: observe se o assunto desse número aparece como excesso ou como bloqueio na sua rotina.
            </Text>
          </Cartao>
        )}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          <Cartao titulo="Como ler" cor="lilas" style={{ width: '49%' }}>
            <Text>A primeira linha são as letras do seu nome. Cada linha seguinte nasce da soma das duas casas de cima. A ponta resume o nome inteiro.</Text>
          </Cartao>
          <Cartao titulo="A ponta do seu triângulo" cor="areia" style={{ width: '49%' }}>
            <Text>{num(tri.linhas.at(-1)?.[0] || 1).tema}: {G(num(tri.linhas.at(-1)?.[0] || 1).facilidade)}.</Text>
          </Cartao>
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 12. Leitura integrada ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 12" titulo="Leitura integrada" sub="Os números não trabalham sozinhos. Aqui está como eles se encontram na sua vida." />
        <View style={[s.caixa, { backgroundColor: K.ameixa }]}>
          {intro.map((x, k) => (
            <Rico key={k} t={x.texto} style={{ color: K.marfim, marginTop: k ? 5 : 0 }} />
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {blocos.map((b, k) => {
            const larga = b.texto.length > 240 || /Aplicação|primeira chave/i.test(b.titulo);
            const cor: CorCartao = /Tens/i.test(b.titulo) ? 'alerta' : /Aplicação|chave/i.test(b.titulo) ? 'verde' : k % 2 ? 'areia' : 'lilas';
            return (
              <Cartao key={b.titulo} titulo={b.titulo} cor={cor} style={{ width: larga ? '100%' : '49%', marginTop: 7 }}>
                <Rico t={b.texto} style={{ marginTop: 0 }} />
              </Cartao>
            );
          })}
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 13. Nome Ideal ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 13" titulo="Seu Nome Ideal" sub={gen("Você não precisa ir ao cartório. Mas pode escolher a forma do seu nome com que assina, se apresenta e é chamad{o|a}, e essa forma também vibra.", r.genero)} />
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <View style={{ width: 120, backgroundColor: K.ameixa, borderRadius: 12, padding: 12, alignItems: 'center' }}>
            <Text style={[s.rotulo, { color: K.ouro, textAlign: 'center' }]}>Número ideal</Text>
            <Text style={{ fontFamily: 'Serif', fontSize: 46, color: K.ouroClaro, lineHeight: 1.1, marginTop: 4 }}>{ni.alvo}</Text>
            <Text style={{ fontSize: 9, color: K.marfim, textAlign: 'center' }}>{ni.alvoTema}</Text>
          </View>
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Cartao titulo={`Por que o ${ni.alvo}`} cor="lilas" style={{ marginTop: 0 }}>
              <Text>{ni.porque}</Text>
            </Cartao>
            <Cartao titulo="Seus dois primeiros nomes" cor={ni.atual.base === ni.alvo ? 'verde' : 'alerta'} style={{ marginTop: 7 }}>
              <Text><Text style={{ fontFamily: 'Serif', fontSize: 13 }}>{ni.atual.nome}</Text>  ›  {ni.atual.numero}. {ni.atual.base === ni.alvo ? `Já vibra no ${ni.alvo}: use com intenção.` : `Repete o ${ni.atual.numero}, e o ${ni.alvo} fica de fora.`}</Text>
            </Cartao>
          </View>
        </View>
        <View wrap={false} style={{ marginTop: 12, borderRadius: 14, borderWidth: 2, borderColor: K.ouro, backgroundColor: K.papel, padding: 12, alignItems: 'center' }}>
          <Text style={s.rotulo}>O seu Nome Ideal</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 24, lineHeight: 1.3, marginTop: 6 }}>{ni.recomendado.nome}  ·  {ni.recomendado.numero}</Text>
          <Text style={{ fontSize: 9.3, textAlign: 'center', marginTop: 6, color: K.uva }}>
            {ni.recomendado.origem === 'forma' ? `Uma forma do seu próprio nome que já vibra no ${ni.alvo}.` : ni.recomendado.origem === 'ajuste' ? `Uma forma do seu nome com um ajuste na escrita (${ni.recomendado.como}). Foi o que Anitta fez ao acrescentar um T.` : `A forma mais harmônica com o seu Caminho ${ni.caminho}. Traga o ${ni.alvo} pela prática das chaves.`}
          </Text>
        </View>
        <Text style={[s.rotulo, { marginTop: 14 }]}>As formas do seu nome</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          {ni.formas.slice(0, 6).map((f) => (
            <View key={f.nome} style={{ width: '49%', marginTop: 6, flexDirection: 'row', alignItems: 'center', backgroundColor: f.base === ni.alvo ? K.areia : K.lilas, borderRadius: 9, padding: 7 }}>
              <Text style={{ width: 24, fontFamily: 'Serif', fontSize: 15, color: f.base === ni.alvo ? K.ouroEsc : K.ameixa }}>{f.numero}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 10, fontWeight: 700 }}>{f.nome}</Text>
                {f.motivos.length > 0 && <Text style={{ fontSize: 7.5, color: K.uva }}>{f.motivos.join(' · ')}</Text>}
              </View>
            </View>
          ))}
        </View>
        {ni.ajustes.length > 0 && (
          <Cartao titulo={`Ajustes na escrita que levam ao ${ni.alvo}`} cor="areia" style={{ marginTop: 10 }}>
            {ni.ajustes.map((a) => (
              <Text key={a.para} style={{ marginTop: 2 }}>{a.de}  ›  <Text style={{ fontWeight: 700 }}>{a.para}</Text> ({a.numero}) · {a.como}</Text>
            ))}
          </Cartao>
        )}
        <View style={{ flexDirection: 'row', marginTop: 8 }}>
          <Cartao titulo="Apelido ou nome profissional" cor="lilas" style={{ flex: 1, marginRight: 6, marginTop: 0 }}>
            <Text>Prefira um nome com as letras que carregam o {ni.alvo}: <Text style={{ fontWeight: 700 }}>{ni.letrasAlvo.join(', ')}</Text>.</Text>
          </Cartao>
          <Cartao titulo="Onde usar" cor="verde" style={{ flex: 1.4, marginTop: 0 }}>
            {ni.usos.map((u) => <Text key={u}>• {u}</Text>)}
          </Cartao>
        </View>
        <Text style={{ marginTop: 8, fontSize: 8.5, color: K.uva }}>Use por 21 dias seguidos e anote o que muda na forma como as pessoas te respondem. Documentos e cartório continuam com o seu nome de registro.</Text>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ 14. Plano de destrave ============ */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Capítulo 14" titulo="Seu plano de destrave" sub="Quatro semanas, um bloqueio por vez. Marque cada dia em que praticar a chave." />
        {[0, 1, 2, 3].map((i) => {
          const b = mc.bloqueios[i];
          return (
            <View key={i} wrap={false} style={{ marginTop: 9, borderRadius: 12, borderWidth: 1, borderColor: K.linha, backgroundColor: K.papel, padding: 10 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ backgroundColor: K.ameixa, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 }}>
                  <Text style={{ fontSize: 8, fontWeight: 700, color: K.ouroClaro, letterSpacing: 1 }}>SEMANA {i + 1}</Text>
                </View>
                <Text style={{ marginLeft: 10, fontFamily: 'Serif', fontSize: 13, lineHeight: 1.2, flex: 1 }}>{b ? b.titulo : 'Revisão: a chave que mais funcionou'}</Text>
                <Text style={{ fontSize: 8, color: K.ouroEsc, fontWeight: 700 }}>{b ? `Chave: ${b.chave.nome}` : 'Escolha a sua'}</Text>
              </View>
              <Text style={{ marginTop: 5, fontSize: 9.3 }}>{b ? b.chave.pratica : 'Repita, nesta semana, a chave que trouxe mais resultado nas semanas anteriores. Anote o que mudou desde o primeiro dia.'}</Text>
              <View style={{ flexDirection: 'row', marginTop: 7, alignItems: 'flex-end' }}>
                {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d) => (
                  <View key={d} style={{ alignItems: 'center', marginRight: 12 }}>
                    <Caixinha size={13} />
                    <Text style={{ fontSize: 6.5, color: K.uva, marginTop: 2 }}>{d}</Text>
                  </View>
                ))}
                <View style={{ flex: 1, marginLeft: 6 }}>
                  <Text style={{ fontSize: 7, color: K.uva }}>O que eu percebi:</Text>
                  <Linhas n={1} alto={14} />
                </View>
              </View>
            </View>
          );
        })}
        <Cartao titulo="Ao fim das 4 semanas" cor="escuro" style={{ marginTop: 12 }}>
          <Text>Releia a situação que mais pesava quando você começou esta leitura. Escreva em uma frase o que está diferente. Pequenas mudanças repetidas são o que muda um padrão.</Text>
        </Cartao>
        <View style={{ marginTop: 6 }}>
          <Linhas n={2} alto={20} />
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ BÔNUS ============ */}
      <Abertura rotulo="Bônus" titulo="Os seus 3 bônus" nome={mc.nome} texto="O Ritual das 7 Chaves, a Bússola do seu Ano Pessoal e a Carta do seu Nome. Todos calculados pelo seu mapa, para você praticar o que leu.">
        <View style={{ marginTop: 18, width: '100%' }}>
          {[
            ['1', 'Ritual das 7 Chaves', '7 práticas de 5 minutos'],
            ['2', `Bússola do Ano Pessoal ${mc.anoRef}`, 'meses de virada e foco do ano'],
            ['3', 'Carta do Meu Nome', 'o seu número para guardar'],
          ].map(([n, t, d]) => (
            <View key={n} style={{ flexDirection: 'row', alignItems: 'center', borderTopWidth: 0.5, borderTopColor: '#5A4A66', paddingVertical: 7 }}>
              <Text style={{ width: 26, fontFamily: 'Serif', fontSize: 16, lineHeight: 1, color: K.ouro }}>{n}</Text>
              <Text style={{ fontFamily: 'Serif', fontSize: 13, color: K.marfim }}>{t}</Text>
              <Text style={{ flex: 1, textAlign: 'right', fontSize: 8.5, color: K.malva }}>{d}</Text>
            </View>
          ))}
        </View>
      </Abertura>

      {/* Bônus 1 */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Bônus 1" titulo="Ritual das 7 Chaves do Meu Mapa" sub="Cinco minutos por dia, sete dias. Cada dia trabalha uma posição do seu mapa." />
        <View style={{ flexDirection: 'row', marginTop: 6, marginBottom: 2 }}>
          {['Escolha um horário fixo', 'Leia a prática do dia', 'Faça e anote em 1 linha', 'Marque o quadrado'].map((t, i) => (
            <View key={t} style={{ flex: 1, marginRight: i < 3 ? 5 : 0, backgroundColor: K.lilas, borderRadius: 8, padding: 6, alignItems: 'center' }}>
              <Text style={{ fontFamily: 'Serif', fontSize: 14, lineHeight: 1, color: K.ouroEsc }}>{i + 1}</Text>
              <Text style={{ fontSize: 7.5, textAlign: 'center', marginTop: 2 }}>{t}</Text>
            </View>
          ))}
        </View>
        {mc.chaves.map((c) => (
          <View key={c.dia} wrap={false} style={{ flexDirection: 'row', marginTop: 7, backgroundColor: K.papel, borderWidth: 0.6, borderColor: K.linha, borderRadius: 10, padding: 8 }}>
            <View style={{ alignItems: 'center', width: 38 }}>
              <Numero n={c.dia} size={28} />
              <View style={{ marginTop: 6 }}>
                <Caixinha size={12} />
              </View>
            </View>
            <View style={{ flex: 1, marginLeft: 6 }}>
              <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.4, color: K.ouroEsc }}>DIA {c.dia}</Text>
              <Text style={{ fontFamily: 'Serif', fontSize: 12, lineHeight: 1.2 }}>{c.titulo}</Text>
              <Text style={{ marginTop: 2, fontSize: 9.2, lineHeight: 1.45 }}>{c.texto}</Text>
              <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', color: K.uva, marginTop: 2, fontSize: 9.5 }}>“{c.pergunta}”</Text>
              <Linhas n={2} alto={16} />
            </View>
          </View>
        ))}
        <View wrap={false} style={{ marginTop: 12, backgroundColor: K.ameixa, borderRadius: 12, padding: 12 }}>
          <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: K.ouro }}>DEPOIS DOS 7 DIAS</Text>
          <Text style={{ color: K.marfim, marginTop: 3 }}>Releia as suas anotações. Qual dia mexeu mais com você? Essa é a posição do mapa que pede mais atenção agora. Repita a prática desse dia uma vez por semana durante o próximo mês.</Text>
          {['O dia que mais mexeu comigo foi…', 'O que eu percebi que repito sem notar:', 'Uma coisa que vou fazer diferente:'].map((t) => (
            <View key={t} style={{ marginTop: 8 }}>
              <Text style={{ fontSize: 8.5, color: K.ouroClaro }}>{t}</Text>
              <View style={{ borderBottomWidth: 0.6, borderBottomColor: K.malva, height: 16 }} />
            </View>
          ))}
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* Bônus 2 */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Bônus 2" titulo={`Bússola do Ano Pessoal ${mc.bussola.ano}`} sub={`O seu ano é ${A.numero}: ${mc.bussola.tema.toLowerCase()}.`} numero={A.numero} />
        <Text style={s.h2}>O seu {mc.bussola.ano} mês a mês</Text>
        <View style={{ flexDirection: 'row', marginTop: 4 }}>
          {mc.calendario.map((m) => {
            const v = viradasMes.get(m.mes);
            return (
              <View key={m.mes} style={{ flex: 1, marginHorizontal: 1, alignItems: 'center', borderRadius: 7, paddingVertical: 5, backgroundColor: v ? (m.numero === 8 ? K.ouro : m.numero === 9 ? '#F1C9D1' : '#D8CBE3') : K.lilas }}>
                <Text style={{ fontSize: 6.5, fontWeight: 700, color: K.uva }}>{m.mes.slice(0, 3).toUpperCase()}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1, marginTop: 3, color: K.ameixa }}>{m.numero}</Text>
              </View>
            );
          })}
        </View>
        <Text style={{ fontSize: 8, color: K.uva, marginTop: 4 }}>Em destaque, os seus meses de virada: dourado = colher e negociar (8), lilás = começar (1), rosa = soltar (9).</Text>
        {mc.bussola.texto.map((t, i) => (
          <Text key={i} style={s.p}>{t}</Text>
        ))}
        <Text style={s.h2}>Seus 3 meses de virada em {mc.bussola.ano}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {mc.bussola.viradas.map((v) => (
            <Cartao key={v.titulo} titulo={v.mes} cor={/colher/.test(v.titulo) ? 'areia' : /soltar/.test(v.titulo) ? 'alerta' : 'lilas'} style={{ width: '32.3%' }}>
              <Text style={{ fontWeight: 700 }}>{v.titulo}</Text>
              <Text style={{ fontSize: 8.8, marginTop: 2 }}>{v.texto}</Text>
            </Cartao>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          <Cartao titulo={`O que pode travar o seu ${mc.bussola.ano}`} cor="alerta" style={{ width: '49%' }}>
            <Text>{mc.bussola.armadilha}</Text>
          </Cartao>
          <Cartao titulo="O seu foco em janeiro" cor="verde" style={{ width: '49%' }}>
            <Text>{mc.bussola.foco.replace(/\*\*/g, '')}</Text>
          </Cartao>
        </View>
        <Text style={s.h2}>Três perguntas para os próximos 30 dias</Text>
        {mc.bussola.perguntas.map((p, i) => (
          <Text key={p} style={{ marginTop: 3 }}>{i + 1}. {p}</Text>
        ))}
        <Text style={s.h2}>Minha prioridade para {mc.bussola.ano}</Text>
        <Linhas n={3} alto={20} />
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* Bônus 3 */}
      <Page size="A4" style={s.pagina}>
        <Cabeca rotulo="Bônus 3" titulo="Carta do Meu Nome" sub="O número das suas vogais (Motivação) mostra o que move você por dentro. Recorte, guarde onde você vê todo dia e leia a pergunta antes de uma decisão importante." />
        <View style={{ alignSelf: 'center', marginTop: 22, borderWidth: 1, borderStyle: 'dashed', borderColor: K.uva, borderRadius: 22, padding: 10 }}>
          <View style={{ width: 270, backgroundColor: K.ameixa, borderRadius: 16, borderWidth: 1, borderColor: K.ouro, paddingVertical: 24, paddingHorizontal: 20, alignItems: 'center', overflow: 'hidden' }}>
            <View style={{ position: 'absolute', top: 40, left: -15 }}>
              <Mandala size={300} op={0.2} />
            </View>
            <Text style={{ fontSize: 7, letterSpacing: 2.5, color: K.ouro, fontWeight: 700 }}>CARTA DO MEU NOME</Text>
            <Text style={{ fontFamily: 'Serif', fontSize: 18, color: K.marfim, marginTop: 8 }}>{mc.carta.nome}</Text>
            <Text style={{ fontFamily: 'Serif', fontSize: 96, color: K.ouroClaro, lineHeight: 1, marginVertical: 8 }}>{mc.carta.numero}</Text>
            <Text style={{ fontSize: 7, letterSpacing: 2, color: K.malva, fontWeight: 700 }}>
              {mc.carta.posicao.toUpperCase()} · {num(mc.carta.numero).tema.toUpperCase()}
            </Text>
            <Ornamento />
            <Text style={{ fontSize: 10, color: K.marfim, textAlign: 'center' }}>{maiuscula(mc.carta.potencial)}.</Text>
            <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 12, lineHeight: 1.35, color: K.ouroClaro, textAlign: 'center', marginTop: 10 }}>{mc.carta.pergunta}</Text>
          </View>
        </View>
        <Text style={{ fontSize: 8, color: K.uva, textAlign: 'center', marginTop: 6 }}>recorte na linha tracejada</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
          <Cartao titulo="Como usar a carta" cor="lilas" style={{ width: '49%' }}>
            <Text>Antes de uma conversa difícil, de dizer um preço ou de tomar uma decisão de dinheiro, leia a pergunta da carta e responda com sinceridade.</Text>
          </Cartao>
          <Cartao titulo="Também no celular" cor="areia" style={{ width: '49%' }}>
            <Text>No seu mapa online há uma versão da carta para salvar como imagem e usar de papel de parede.</Text>
          </Cartao>
        </View>
        <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
      </Page>

      {/* ============ COMPLEMENTO: Calendário ============ */}
      {temCal && (
        <Abertura rotulo="Complemento" titulo={`Meu Calendário Numerológico ${mc.anoRef}`} nome={mc.nome} texto={`Cada mês do seu ano tem um número, calculado pelo seu Ano Pessoal (${A.numero}). Ele mostra o que o mês favorece, o que evitar e o que fazer com o dinheiro.`}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', marginTop: 20, width: 330 }}>
            {cal.map((m) => (
              <View key={m.mes} style={{ width: 50, alignItems: 'center', margin: 2, paddingVertical: 5, borderRadius: 8, borderWidth: 0.6, borderColor: m.numero === 8 ? K.ouro : '#5A4A66', backgroundColor: m.numero === 8 ? '#4A3A2A' : K.ameixa }}>
                <Text style={{ fontSize: 6.5, color: K.malva }}>{m.nome.slice(0, 3).toUpperCase()}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 16, lineHeight: 1, color: K.ouroClaro, marginTop: 3 }}>{m.numero}</Text>
              </View>
            ))}
          </View>
        </Abertura>
      )}
      {temCal &&
        [0, 4, 8].map((ini) => (
          <Page key={`cal${ini}`} size="A4" style={s.pagina}>
            <Text style={s.rotulo}>Meu Calendário Numerológico {mc.anoRef}</Text>
            <Text style={[s.h2, { marginTop: 2 }]}>
              {cal[ini].nome} a {cal[ini + 3].nome}
            </Text>
            {cal.slice(ini, ini + 4).map((m) => (
              <View key={m.mes} wrap={false} style={{ marginTop: 8, borderRadius: 12, borderWidth: m.numero === 8 ? 1.4 : 0.7, borderColor: m.numero === 8 ? K.ouroEsc : K.linha, backgroundColor: K.papel, padding: 9, flexDirection: 'row' }}>
                <View style={{ width: 72, alignItems: 'center', borderRightWidth: 0.6, borderRightColor: K.linha, paddingRight: 8 }}>
                  <Text style={{ fontFamily: 'Serif', fontSize: 12, lineHeight: 1.2 }}>{m.nome}</Text>
                  <View style={{ marginTop: 4 }}>
                    <Numero n={m.numero} size={36} />
                  </View>
                  <Text style={{ fontSize: 6.5, color: K.uva, marginTop: 4, textAlign: 'center' }}>{m.conta.replace(/→/g, '›')}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.4, color: K.ouroEsc }}>{m.tema.nome.toUpperCase()}</Text>
                  <Text style={{ fontSize: 9.2, marginTop: 1 }}>{m.tema.foco}</Text>
                  <View style={{ flexDirection: 'row', marginTop: 4 }}>
                    <View style={{ flex: 1, paddingRight: 6 }}>
                      <Text style={{ fontSize: 7, fontWeight: 700, color: K.verde }}>FAÇA</Text>
                      {m.tema.fazer.map((f) => (
                        <Text key={f} style={{ fontSize: 8.6, lineHeight: 1.4 }}>• {f}</Text>
                      ))}
                    </View>
                    <View style={{ width: '44%' }}>
                      <Text style={{ fontSize: 7, fontWeight: 700, color: K.alerta }}>EVITE</Text>
                      <Text style={{ fontSize: 8.6, lineHeight: 1.4 }}>{m.tema.evitar}</Text>
                      <Text style={{ fontSize: 7, fontWeight: 700, color: K.ouroEsc, marginTop: 3 }}>DINHEIRO</Text>
                      <Text style={{ fontSize: 8.6, lineHeight: 1.4 }}>{m.tema.dinheiro}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 4 }}>
                    <Text style={{ fontSize: 7.5, color: K.uva, marginRight: 6 }}>Minha intenção:</Text>
                    <View style={{ flex: 1 }}>
                      <Linhas n={1} alto={12} />
                    </View>
                  </View>
                </View>
              </View>
            ))}
            <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
          </Page>
        ))}

      {/* ============ COMPLEMENTO: Dias de Ouro ============ */}
      {temDias && (
        <Abertura rotulo="Complemento" titulo={`Meus Dias de Ouro ${mc.anoRef}`} nome={mc.nome} texto="Cada dia do ano tem um número pessoal, calculado pela sua data de nascimento. Aqui estão os 365 dias do seu ano, com os dias certos para cobrar, começar, organizar e encerrar.">
          <View style={{ flexDirection: 'row', marginTop: 20 }}>
            {(
              [
                ['Dias de Ouro', rd.ouro],
                ['de começar', rd.inicio],
                ['de organizar', rd.base],
                ['de soltar', rd.soltar],
              ] as [string, number][]
            ).map(([t, n]) => (
              <View key={t} style={{ alignItems: 'center', marginHorizontal: 9 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 26, lineHeight: 1, color: K.ouroClaro }}>{n}</Text>
                <Text style={{ fontSize: 7, color: K.malva, marginTop: 3 }}>{t}</Text>
              </View>
            ))}
          </View>
        </Abertura>
      )}
      {temDias && (
        <Page size="A4" style={s.pagina}>
          <Cabeca rotulo={`Meus Dias de Ouro ${mc.anoRef}`} titulo="Como usar os seus dias" sub="Dia Pessoal = Mês Pessoal + dia do calendário, reduzido a um algarismo. Use os dias como bússola, não como prisão." />
          {LEGENDA.map(({ cat, n }) => (
            <View key={cat} wrap={false} style={{ flexDirection: 'row', alignItems: 'center', marginTop: 7 }}>
              <View style={{ width: 30, height: 30, borderRadius: 7, backgroundColor: COR_CAT[cat].fundo, borderWidth: 0.8, borderColor: COR_CAT[cat].borda, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1, color: COR_CAT[cat].texto }}>{n}</Text>
              </View>
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ fontWeight: 700 }}>{DIA_PESSOAL[n].nome}</Text>
                <Text style={{ fontSize: 9, color: K.uva }}>{DIA_PESSOAL[n].uso}</Text>
              </View>
            </View>
          ))}
          <Text style={{ fontSize: 8.8, color: K.uva, marginTop: 8 }}>Os outros dias também têm uso: 2 (parceria), 3 (mostrar o seu trabalho), 5 (movimento) e 6 (cuidar da casa). Nos calendários eles aparecem sem cor.</Text>
          <View style={{ marginTop: 12, backgroundColor: K.ameixa, borderRadius: 12, padding: 12 }}>
            <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: K.ouro }}>SEUS DIAS DE OURO DUPLOS EM {mc.anoRef}</Text>
            <Text style={{ color: K.malva, fontSize: 9, marginTop: 2 }}>Dia de Ouro dentro de um mês de colher (8) ou de começar (1): os dias mais fortes do seu ano para dinheiro.</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
              {rd.duplos.map((d) => (
                <View key={`${d.mes}-${d.dia}`} style={{ backgroundColor: K.ouro, borderRadius: 7, paddingHorizontal: 7, paddingVertical: 3, marginRight: 5, marginTop: 5 }}>
                  <Text style={{ fontSize: 9, fontWeight: 700, color: K.ameixa }}>
                    {String(d.dia).padStart(2, '0')}/{String(d.mes).padStart(2, '0')}
                  </Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={s.h2}>Regras de ouro</Text>
          {[
            'Marque cobranças, propostas e pedidos de aumento para um Dia de Ouro (8).',
            'Comece hábitos, projetos e reservas num dia 1.',
            'Pague contas, faça o orçamento e organize papéis num dia 4.',
            'Quite dívidas, cancele assinaturas e encerre o que pesa num dia 9.',
            'Num dia 7, estude e planeje: evite assinar e gastar alto.',
          ].map((t) => (
            <View key={t} style={{ flexDirection: 'row', marginTop: 5 }}>
              <Caixinha size={10} />
              <Text style={{ marginLeft: 7, flex: 1 }}>{t}</Text>
            </View>
          ))}
          <Cartao titulo="Quando não der para esperar" cor="lilas" style={{ marginTop: 12 }}>
            <Text>Nem tudo pode esperar o dia ideal, e tudo bem. Nesses casos, use o dia para preparar (anotar o valor, ensaiar a conversa) e faça a parte decisiva no próximo dia favorável.</Text>
          </Cartao>
          <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
        </Page>
      )}
      {temDias &&
        [0, 4, 8].map((ini) => (
          <Page key={`dias${ini}`} size="A4" style={s.pagina}>
            <Text style={s.rotulo}>
              Meus Dias de Ouro {mc.anoRef} · {dias[ini].nome} a {dias[ini + 3].nome}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
              {dias.slice(ini, ini + 4).map((m) => {
                const celulas = [...Array.from({ length: m.inicioSemana }, () => null), ...m.dias];
                const ouros = m.dias.filter((x) => x.cat === 'ouro').map((x) => x.dia);
                return (
                  <View key={m.mes} wrap={false} style={{ width: '49%', marginTop: 10, borderRadius: 12, borderWidth: 0.7, borderColor: K.linha, backgroundColor: K.papel, padding: 8 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Text style={{ fontFamily: 'Serif', fontSize: 14, lineHeight: 1.2 }}>{m.nome}</Text>
                      <Text style={{ fontSize: 6.8, color: K.ouroEsc, fontWeight: 700 }}>
                        MÊS {m.numeroMes} · {MES_PESSOAL[m.numeroMes].nome.toUpperCase()}
                      </Text>
                    </View>
                    <View style={{ flexDirection: 'row', marginTop: 5 }}>
                      {SEMANA.map((d, k) => (
                        <Text key={k} style={{ width: '14.28%', textAlign: 'center', fontSize: 6.5, color: K.uva, fontWeight: 700 }}>{d}</Text>
                      ))}
                    </View>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 2 }}>
                      {celulas.map((c, k) => (
                        <View key={k} style={{ width: '14.28%', padding: 1.2 }}>
                          {c ? (
                            <View style={{ height: 25, borderRadius: 5, backgroundColor: COR_CAT[c.cat].fundo, borderWidth: c.duplo ? 1.4 : 0.5, borderColor: c.duplo ? K.ameixa : COR_CAT[c.cat].borda, alignItems: 'center', justifyContent: 'center' }}>
                              <Text style={{ fontSize: 8.5, lineHeight: 1, fontWeight: 700, color: COR_CAT[c.cat].texto }}>{c.dia}</Text>
                              <Text style={{ fontSize: 5.5, lineHeight: 1, marginTop: 2, color: COR_CAT[c.cat].texto }}>{c.duplo ? '8 duplo' : c.numero}</Text>
                            </View>
                          ) : (
                            <View style={{ height: 25 }} />
                          )}
                        </View>
                      ))}
                    </View>
                    <Text style={{ fontSize: 7.5, marginTop: 4 }}>
                      <Text style={{ fontWeight: 700, color: K.ouroEsc }}>Dias de Ouro: </Text>
                      {ouros.join(', ')}
                    </Text>
                  </View>
                );
              })}
            </View>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
              {LEGENDA.map(({ cat, n }) => (
                <View key={cat} style={{ flexDirection: 'row', alignItems: 'center', marginRight: 10, marginTop: 3 }}>
                  <View style={{ width: 10, height: 10, borderRadius: 2, backgroundColor: COR_CAT[cat].fundo, borderWidth: 0.5, borderColor: COR_CAT[cat].borda }} />
                  <Text style={{ fontSize: 7.5, marginLeft: 3 }}>{n} · {DIA_PESSOAL[n].nome}</Text>
                </View>
              ))}
              <Text style={{ fontSize: 7.5, marginTop: 3 }}>Borda escura = Dia de Ouro duplo</Text>
            </View>
            <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
          </Page>
        ))}

      {/* ============ COMPLEMENTO: Mapa de Compatibilidade ============ */}
      {temCompat && (
        <Page size="A4" style={s.pagina}>
          <Cabeca rotulo="Complemento" titulo="Meu Mapa de Compatibilidade" sub="O seu mapa cruzado com o de quem importa." />
          {comp ? (
            <>
              <View wrap={false} style={{ marginTop: 10, backgroundColor: K.ameixa, borderRadius: 12, padding: 12, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ alignItems: 'center', width: 70 }}>
                  <Numero n={comp.a.caminho} size={40} claro />
                  <Text style={{ color: K.marfim, fontSize: 9, marginTop: 3 }}>{comp.a.primeiro}</Text>
                </View>
                <Text style={{ color: K.ouro, fontSize: 18, marginHorizontal: 4 }}>&amp;</Text>
                <View style={{ alignItems: 'center', width: 70 }}>
                  <Numero n={comp.b.caminho} size={40} claro />
                  <Text style={{ color: K.marfim, fontSize: 9, marginTop: 3 }}>{comp.b.primeiro}</Text>
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={{ color: K.ouro, fontSize: 7.5, fontWeight: 700, letterSpacing: 1.6 }}>{TIPOS[comp.tipo].rotulo.toUpperCase()} · SINTONIA</Text>
                  <Text style={{ color: K.marfim, fontFamily: 'Serif', fontSize: 22, lineHeight: 1.1 }}>{comp.sintonia}%</Text>
                  <View style={{ height: 6, backgroundColor: '#4a3b56', borderRadius: 3, marginTop: 3 }}>
                    <View style={{ height: 6, width: `${comp.sintonia}%`, backgroundColor: K.ouro, borderRadius: 3 }} />
                  </View>
                  <Text style={{ color: K.ouroClaro, fontSize: 9, marginTop: 3 }}>{comp.sintoniaRotulo}</Text>
                </View>
              </View>
              <View wrap={false} style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center' }}>
                <Numero n={comp.relacao.n} size={34} />
                <View style={{ flex: 1, marginLeft: 8 }}>
                  <Text style={{ fontFamily: 'Serif', fontSize: 13 }}>{comp.relacao.nome}</Text>
                  <Text style={{ fontSize: 8.5, color: K.uva }}>Número da relação: {comp.a.caminho} + {comp.b.caminho}, os dois Caminhos de Vida</Text>
                </View>
              </View>
              <Text style={{ marginTop: 5 }}>{comp.relacao.texto}</Text>
              <View style={{ flexDirection: 'row', marginTop: 6 }}>
                <Cartao titulo="O risco desta relação" cor="alerta" style={{ flex: 1 }}><Text>{comp.relacao.risco.charAt(0).toUpperCase() + comp.relacao.risco.slice(1)}.</Text></Cartao>
                <Cartao titulo="Juntos no dinheiro" cor="areia" style={{ flex: 1, marginLeft: 6 }}><Text>O dinheiro de vocês {comp.relacao.dinheiro}.</Text></Cartao>
              </View>
              <Text style={s.h2}>Onde vocês se encontram</Text>
              {comp.encontros.map((e) => (
                <View key={e.posicao} wrap={false} style={{ marginTop: 5, borderRadius: 9, borderWidth: 0.8, borderColor: e.tipo === 'desafio' ? K.alertaBorda : e.tipo === 'harmonia' ? '#9CC7AE' : K.ouro, backgroundColor: K.papel, padding: 8 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 7.5, fontWeight: 700, letterSpacing: 1.4, color: K.uva, flex: 1 }}>{e.posicao.toUpperCase()} · {e.a} × {e.b}</Text>
                    <Text style={{ fontSize: 7.5, fontWeight: 700, color: e.tipo === 'desafio' ? K.alerta : e.tipo === 'harmonia' ? K.verde : K.ouroEsc }}>{{ espelho: 'ESPELHO', harmonia: 'HARMONIA', desafio: 'DESAFIO' }[e.tipo]}</Text>
                  </View>
                  <Text style={{ fontFamily: 'Serif', fontSize: 11.5, marginTop: 2 }}>{e.titulo}</Text>
                  <Text style={{ marginTop: 2 }}>{e.texto}</Text>
                </View>
              ))}
              <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
            </>
          ) : (
            <>
              <Cartao titulo="Faça a sua compatibilidade" cor="lilas" style={{ marginTop: 10 }}>
                <Text>Abra o seu mapa online, vá até “Meu Mapa de Compatibilidade”, escolha quem é a pessoa para você (amor, família, trabalho ou amizade) e coloque o nome completo e a data de nascimento dela. O resultado aparece na hora e você pode baixar o seu PDF já com a compatibilidade preenchida. Dá para comparar com quantas pessoas quiser.</Text>
              </Cartao>
              <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
            </>
          )}
        </Page>
      )}
      {temCompat && comp && (
        <Page size="A4" style={s.pagina}>
          <Cabeca rotulo="Compatibilidade" titulo={`${comp.a.primeiro} e ${comp.b.primeiro}`} sub="Trocas, bloqueios e o que fazer juntos." />
          {(comp.bTrazParaA.length > 0 || comp.aTrazParaB.length > 0) && <Text style={s.h2}>O que um traz para o outro</Text>}
          {comp.bTrazParaA.map((x) => (
            <View key={`b${x.n}`} wrap={false} style={{ flexDirection: 'row', marginTop: 5, alignItems: 'flex-start' }}>
              <Numero n={x.n} size={24} claro />
              <Text style={{ flex: 1, marginLeft: 7 }}><Text style={{ fontWeight: 700 }}>{comp.b.primeiro} tem o {x.n} que falta no seu nome</Text> ({x.titulo}). {x.texto.replace('essa pessoa', comp.b.primeiro)}</Text>
            </View>
          ))}
          {comp.aTrazParaB.map((x) => (
            <View key={`a${x.n}`} wrap={false} style={{ flexDirection: 'row', marginTop: 5, alignItems: 'flex-start' }}>
              <Numero n={x.n} size={24} />
              <Text style={{ flex: 1, marginLeft: 7 }}><Text style={{ fontWeight: 700 }}>Você tem o {x.n} que falta em {comp.b.primeiro}</Text> ({x.titulo}). {x.texto.replace('essa pessoa', comp.b.primeiro)}</Text>
            </View>
          ))}
          {comp.emComum.length > 0 && (
            <Cartao titulo="Bloqueio em comum" cor="alerta" style={{ marginTop: 9 }}>
              {comp.emComum.map((x) => (
                <Text key={x.n} style={{ marginTop: 2 }}><Text style={{ fontWeight: 700 }}>Falta o {x.n} nos dois nomes ({x.titulo}).</Text> {x.texto}</Text>
              ))}
            </Cartao>
          )}
          <Cartao titulo={`${comp.ano.ref} de vocês · ${comp.a.primeiro}: Ano ${comp.a.ano} · ${comp.b.primeiro}: Ano ${comp.b.ano}`} cor="lilas" style={{ marginTop: 9 }}>
            <Text>{comp.ano.texto}</Text>
          </Cartao>
          <Text style={s.h2}>Para fortalecer esta relação</Text>
          {comp.praticas.map((p, i) => (
            <View key={i} wrap={false} style={{ flexDirection: 'row', marginTop: 5 }}>
              <Text style={{ width: 16, fontFamily: 'Serif', fontSize: 12, color: K.ouroEsc }}>{i + 1}</Text>
              <Text style={{ flex: 1 }}>{p}</Text>
            </View>
          ))}
          <Text style={s.h2}>Para conversar juntos</Text>
          {['O que cada um de nós mais precisa do outro hoje?', 'Em que assunto a gente sempre trava?', 'Qual plano nós queremos realizar juntos em 2027?'].map((q) => (
            <View key={q} wrap={false} style={{ marginTop: 5 }}>
              <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11 }}>{q}</Text>
              <Linhas n={1} alto={16} />
            </View>
          ))}
          <Rodape nome={nome} produto={(op.v === 2 ? PRODUTO_V2 : produtoDaArea(r.area, marca.produto))} />
        </Page>
      )}

      {/* ============ Contracapa ============ */}
      <Page size="A4" style={s.escura}>
        <View style={{ flex: 1, margin: 22, borderWidth: 1, borderColor: K.ouro, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 60 }}>
          <Selo size={64} />
          <Text style={{ marginTop: 20, fontFamily: 'Serif', fontSize: 22, lineHeight: 1.3, textAlign: 'center', color: K.marfim }}>{nome}, o seu nome não é uma condenação.</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 22, lineHeight: 1.3, textAlign: 'center', color: K.ouro }}>É um mapa. E agora você sabe ler.</Text>
          <Ornamento />
          <Text style={{ fontSize: 10, color: K.malva, textAlign: 'center' }}>Volte a este material no início de cada mês. A numerologia é apresentada aqui como ferramenta simbólica de autoconhecimento e não substitui orientação profissional financeira, médica ou psicológica.</Text>
          <Text style={{ marginTop: 18, fontSize: 9, letterSpacing: 3, color: K.ouro, fontWeight: 700 }}>CASA DOS NÚMEROS</Text>
        </View>
      </Page>
    </Document>
  );
  return renderToBuffer(doc);
}
