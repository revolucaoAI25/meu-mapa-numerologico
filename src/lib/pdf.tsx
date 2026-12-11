// PDF do mapa completo (servidor). Mesma convenção e mesmos textos da leitura no celular.
import path from 'path';
import { type Styles, Document, Font, Page, Path, Circle, Svg, Text, View, StyleSheet, renderToBuffer } from '@react-pdf/renderer';
import { mapaCompleto } from '@/lib/leitura';
import { sequencias, triangulo, type Conta } from '@/lib/numerologia';
import type { Respostas } from '@/lib/quiz';
import { marca } from '@/config/oferta';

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

const K = { ameixa: '#30243B', noite: '#1B1323', ouro: '#D9B678', ouroEsc: '#B48F4E', marfim: '#F8F2E6', malva: '#E7DEEA', uva: '#66586A', alerta: '#8E1F35', alertaFundo: '#FBEFF1', alertaBorda: '#D9A3AE' };

const s = StyleSheet.create({
  pagina: { backgroundColor: K.marfim, color: K.ameixa, fontFamily: 'Sans', fontSize: 10, lineHeight: 1.55, paddingTop: 46, paddingBottom: 56, paddingHorizontal: 46 },
  capa: { backgroundColor: K.ameixa, color: K.marfim, fontFamily: 'Sans', padding: 0 },
  rotulo: { fontSize: 7.5, fontWeight: 700, letterSpacing: 2.2, color: K.ouroEsc, textTransform: 'uppercase' },
  h1: { fontFamily: 'Serif', fontSize: 26, lineHeight: 1.15, color: K.ameixa, marginTop: 4 },
  h2: { fontFamily: 'Serif', fontSize: 15, color: K.ameixa, marginTop: 14, marginBottom: 4 },
  p: { marginTop: 7 },
  caixa: { backgroundColor: '#EFE7F1', borderRadius: 10, padding: 12, marginTop: 10 },
  conta: { backgroundColor: '#F1E9DA', borderRadius: 10, padding: 10, marginTop: 12 },
  rodape: { position: 'absolute', bottom: 24, left: 46, right: 46, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7.5, color: K.uva },
});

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
      <Path d="M150 42 l2.6 9.4 9.4 2.6 -9.4 2.6 -2.6 9.4 -2.6 -9.4 -9.4 -2.6 9.4 -2.6z" fill="#F2DDAE" />
      <Path d="M62 78 L138 78 L100 144 Z M100 78 L81 111 L119 111 Z" fill="none" stroke={K.ouro} strokeWidth={2} />
      {casas.map(([x, y], i) => (
        <Circle key={i} cx={x} cy={y} r="11" fill="#F2DDAE" stroke={K.ouro} strokeWidth={2} />
      ))}
    </Svg>
  );
}

function ContaPdf({ c }: { c: Conta }) {
  return (
    <View style={s.conta}>
      <Text style={s.rotulo}>A conta</Text>
      <Text style={{ marginTop: 4, fontSize: 9.5 }}>{c.partes.map((p) => (p.rotulo === String(p.valor) ? p.rotulo : `${p.rotulo}=${p.valor}`)).join('  +  ')}</Text>
      <Text style={{ fontFamily: 'Serif', fontSize: 15, marginTop: 4 }}>= {c.passos.join('  ›  ')}</Text>
    </View>
  );
}

function Rodape({ nome }: { nome: string }) {
  return (
    <View style={s.rodape} fixed>
      <Text>{marca.nome} · {marca.produto}</Text>
      <Text render={({ pageNumber }) => `${nome} · ${pageNumber}`} />
    </View>
  );
}

function Numero({ n, size = 46 }: { n: number; size?: number }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: K.ameixa, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontFamily: 'Serif', fontSize: size * 0.5, lineHeight: 1, color: '#F2DDAE' }}>{n}</Text>
    </View>
  );
}

export async function pdfDoMapa(r: Respostas, bumps: string[] = []): Promise<Buffer> {
  // As fontes da marca não têm a seta →: no PDF ela vira ›.
  const mc = JSON.parse(JSON.stringify(mapaCompleto(r)).replace(/→/g, '›')) as ReturnType<typeof mapaCompleto>;
  const tri = triangulo(r.nome);
  const seqs = sequencias(tri.linhas);
  const data = `${String(mc.data.dia).padStart(2, '0')}/${String(mc.data.mes).padStart(2, '0')}/${mc.data.ano}`;
  const nCasas = tri.linhas[0]?.length || 1;
  const cel = Math.min(22, Math.floor(500 / nCasas) - 2);

  const doc = (
    <Document title={`${marca.produto} · ${mc.nome}`} author={marca.nome}>
      {/* Capa */}
      <Page size="A4" style={s.capa}>
        <View style={{ flex: 1, margin: 22, borderWidth: 1, borderColor: K.ouro, borderRadius: 18, alignItems: 'center', paddingTop: 70, paddingHorizontal: 40 }}>
          <Selo size={92} />
          <Text style={{ marginTop: 14, fontSize: 9, letterSpacing: 4, color: K.ouro, fontWeight: 700 }}>CASA DOS NÚMEROS</Text>
          <Text style={{ marginTop: 70, fontFamily: 'Serif', fontSize: 130, color: '#F2DDAE', lineHeight: 1 }}>{mc.resumo[0].numero}</Text>
          <Text style={{ fontSize: 8, letterSpacing: 3, color: K.malva, marginTop: 6 }}>CAMINHO DE VIDA</Text>
          <Text style={{ marginTop: 60, fontFamily: 'Serif', fontSize: 30, textAlign: 'center', lineHeight: 1.15 }}>Meu Mapa Numerológico</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 30, color: K.ouro, textAlign: 'center' }}>da Prosperidade</Text>
          <View style={{ width: 60, height: 1, backgroundColor: K.ouro, marginVertical: 18 }} />
          <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 18, color: '#F2DDAE' }}>{mc.nome}</Text>
          <Text style={{ fontSize: 10, color: K.malva, marginTop: 4 }}>{data}</Text>
        </View>
      </Page>

      {/* Mapa em uma página */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 1</Text>
        <Text style={s.h1}>Seu mapa em uma página</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 }}>
          {mc.resumo.map((x) => (
            <View key={x.rotulo} style={{ width: '19%', alignItems: 'center', backgroundColor: '#EFE7F1', borderRadius: 10, paddingVertical: 10 }}>
              <Numero n={x.numero} size={40} />
              <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, marginTop: 6, textTransform: 'uppercase', textAlign: 'center' }}>{x.rotulo}</Text>
              <Text style={{ fontSize: 7.5, color: K.uva, textAlign: 'center', marginTop: 2, paddingHorizontal: 3 }}>{x.tema}</Text>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
          {[
            { r: 'Maturidade', x: mc.extras.maturidade },
            { r: 'Dia de nascimento', x: mc.extras.dia },
          ].map(({ r: rot, x }) => (
            <View key={rot} style={{ width: '49%', flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1E9DA', borderRadius: 10, padding: 8 }}>
              <Numero n={x.numero} size={30} />
              <View style={{ marginLeft: 8, flex: 1 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>{rot}</Text>
                <Text style={{ fontSize: 8, color: K.uva }}>{x.titulo}</Text>
              </View>
            </View>
          ))}
        </View>
        {mc.capitulos[0].paragrafos.map((p, i) => (
          <Rico key={i} t={p} style={i === 0 ? { fontFamily: 'Serif', fontSize: 16, lineHeight: 1.35, marginTop: 18 } : {}} />
        ))}
        <View style={[s.caixa, { marginTop: 16 }]}>
          <Text style={s.rotulo}>Neste mapa</Text>
          {[
            'Seus bloqueios e as chaves',
            'O que falta no seu nome (grade 1 a 9)',
            'Caminho de Vida, Expressão, Motivação, Personalidade e Ano Pessoal',
            'Maturidade e Dia de nascimento',
            'Seus ciclos de vida: Pináculos e Desafios',
            'Triângulo do nome completo e Leitura integrada',
            'Bônus: Ritual das 7 Chaves, Bússola do Ano Pessoal e Carta do Meu Nome',
          ].map((t, i) => (
            <Text key={t} style={{ marginTop: 3, fontSize: 9.5 }}>
              <Text style={{ color: K.ouroEsc, fontWeight: 700 }}>{i + 1}.</Text> {t}
            </Text>
          ))}
        </View>
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Bloqueios e chaves */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Seus bloqueios</Text>
        <Text style={s.h1}>Os seus {mc.bloqueios.length} bloqueios e as chaves</Text>
        <Text style={[s.p, { color: K.uva }]}>Cada bloqueio vem de um ponto calculado do seu mapa. Ao lado de cada um está a chave: a prática que trabalha aquele ponto.</Text>
        {mc.bloqueios.map((b, i) => (
          <View key={b.titulo} wrap={false} style={{ marginTop: 10, borderRadius: 10, borderWidth: 1, borderColor: '#D9A3AE', overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: '#FBEFF1' }}>
              <View style={{ minWidth: 40, height: 34, borderRadius: 8, backgroundColor: '#8E1F35', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, lineHeight: 1, color: '#FFFFFF' }}>{b.marca}</Text>
              </View>
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: '#8E1F35', textTransform: 'uppercase' }}>Bloqueio {i + 1} · {b.origem}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 14, color: K.ameixa, marginTop: 2 }}>{b.titulo}</Text>
              </View>
            </View>
            <View style={{ paddingHorizontal: 10, paddingVertical: 6, fontSize: 9.4, lineHeight: 1.45 }}>
              <Text>{b.texto} {b.sintoma}</Text>
              <View style={{ marginTop: 6, backgroundColor: '#EFE7F1', borderRadius: 8, padding: 7 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: K.ouroEsc, textTransform: 'uppercase' }}>A chave · {b.chave.nome}</Text>
                <Text style={{ marginTop: 3 }}>{b.chave.pratica}</Text>
              </View>
            </View>
          </View>
        ))}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* O que falta no nome */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 2</Text>
        <Text style={s.h1}>O que falta no seu nome</Text>
        <Text style={s.p}>Cada letra do seu nome completo vale um número de 1 a 9. A grade abaixo mostra quantas vezes cada número aparece. O que aparece muito é força natural. O que não aparece é uma lição: uma energia que você precisa aprender a usar, porque ela não veio pronta.</Text>
        <View style={{ flexDirection: 'row', marginTop: 14 }}>
          <View style={{ width: 168 }}>
            {[[3, 6, 9], [2, 5, 8], [1, 4, 7]].map((linha) => (
              <View key={linha.join()} style={{ flexDirection: 'row' }}>
                {linha.map((n) => {
                  const q = mc.grade.contagem[n];
                  return (
                    <View key={n} style={{ width: 52, height: 52, margin: 2, borderRadius: 10, borderWidth: 1, borderColor: q ? K.ouro : K.alertaBorda, backgroundColor: q ? '#FBF7EF' : K.alertaFundo, alignItems: 'center', justifyContent: 'center' }}>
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
              <View key={pl.nome} style={{ marginTop: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontWeight: 700, fontSize: 9.5 }}>{pl.nome}</Text>
                  <Text style={{ fontSize: 9, color: pl.nome === mc.grade.planoFraco ? K.alerta : K.uva }}>{pl.pct}%</Text>
                </View>
                <View style={{ height: 6, borderRadius: 3, backgroundColor: '#E8DFD0', marginTop: 2 }}>
                  <View style={{ height: 6, borderRadius: 3, width: `${Math.max(3, pl.pct)}%`, backgroundColor: pl.nome === mc.grade.planoFraco ? K.alerta : K.ouro }} />
                </View>
              </View>
            ))}
            <Text style={{ marginTop: 10, fontSize: 9 }}>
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
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Capítulos numéricos, em fluxo contínuo */}
      <Page size="A4" style={s.pagina}>
        {mc.capitulos.slice(1, 6).map((c, i) => (
          <View key={c.id} style={{ marginBottom: 22 }}>
            <View wrap={false} minPresenceAhead={140}>
              <Text style={s.rotulo}>Capítulo {i + 3}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
                {c.numero !== undefined && <Numero n={c.numero} size={52} />}
                <View style={{ marginLeft: 14, flex: 1 }}>
                  <Text style={s.h1}>{c.titulo}</Text>
                  <Text style={{ fontSize: 9, color: K.uva }}>{c.subtitulo}</Text>
                </View>
              </View>
              {c.conta && <ContaPdf c={c.conta} />}
            </View>
            {c.paragrafos.map((p, k) => (
              <Rico key={k} t={p} />
            ))}
            {c.lista?.map((p) => (
              <View key={p} style={s.caixa} wrap={false}>
                <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11 }}>{p}</Text>
              </View>
            ))}
          </View>
        ))}

        <View wrap={false}>
          <Text style={s.rotulo}>Capítulo 8</Text>
          <Text style={s.h1}>Maturidade e Dia de nascimento</Text>
          <Text style={s.p}>Dois números que completam o seu retrato: um mostra o que amadurece em você com o tempo, o outro um talento que você já pode usar hoje.</Text>
          {[
            { r: 'Número de Maturidade', x: mc.extras.maturidade },
            { r: 'Dia de nascimento', x: mc.extras.dia },
          ].map(({ r: rot, x }) => (
            <View key={rot} style={{ flexDirection: 'row', marginTop: 10, backgroundColor: '#F1E9DA', borderRadius: 12, padding: 12 }}>
              <Numero n={x.numero} size={46} />
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text style={s.rotulo}>{rot} · {x.conta}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 14, marginTop: 2 }}>{x.titulo}</Text>
                <Text style={{ marginTop: 3 }}>{x.texto}</Text>
              </View>
            </View>
          ))}
        </View>
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Ciclos de vida */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 9</Text>
        <Text style={s.h1}>Seus ciclos de vida</Text>
        <Text style={s.p}>A numerologia divide a vida em quatro grandes períodos, calculados pela sua data. Cada um é regido por um Pináculo (o que a vida pede) e por um Desafio (o que testa você). Saber em qual você está explica por que certos temas pesam mais agora.</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
          {mc.ciclos.periodos.map((p, i) => (
            <View key={i} style={{ width: '24%', borderRadius: 10, borderWidth: p.atual ? 1.6 : 0.8, borderColor: p.atual ? K.ouroEsc : p.ausente ? K.alertaBorda : '#E0D4BF', backgroundColor: p.atual ? '#F6ECD7' : p.ausente ? K.alertaFundo : '#FBF7EF', padding: 8, alignItems: 'center' }}>
              <Text style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 1.2, color: p.atual ? K.ouroEsc : K.uva }}>{p.atual ? 'VOCÊ ESTÁ AQUI' : `${i + 1}º PERÍODO`}</Text>
              <Text style={{ fontFamily: 'Serif', fontSize: 26, lineHeight: 1, color: p.ausente ? K.alerta : K.ameixa, marginTop: 6, marginBottom: 5 }}>{p.n}</Text>
              <Text style={{ fontSize: 7.5, color: K.uva }}>{p.ate === null ? `${p.de}+ anos` : `${p.de} a ${p.ate} anos`}</Text>
              <Text style={{ fontSize: 7.5, color: K.uva }}>{p.anoAte === null ? `desde ${p.anoDe}` : `${p.anoDe}–${p.anoAte}`}</Text>
              <Text style={{ fontSize: 7, marginTop: 4, color: K.ameixa }}>Desafio {p.desafio.n}</Text>
            </View>
          ))}
        </View>
        {(() => {
          const at = mc.ciclos.periodos.find((p) => p.atual)!;
          return (
            <>
              <Text style={s.h2}>Você está na {mc.ciclos.fase.nome}</Text>
              <Text>{mc.ciclos.fase.texto}</Text>
              <View style={s.caixa}>
                <Text style={s.rotulo}>O que este período pede · Pináculo {at.n}</Text>
                <Text style={{ marginTop: 3 }}>{at.pede.replace(/^./, (c) => c.toUpperCase())}.</Text>
              </View>
              <View style={[s.caixa, { backgroundColor: '#F1E9DA' }]}>
                <Text style={s.rotulo}>O seu desafio agora · Desafio {at.desafio.n}</Text>
                <Text style={{ marginTop: 3 }}>{at.desafio.texto.replace(/^./, (c) => c.toUpperCase())}.</Text>
              </View>
              {mc.ciclos.liga.texto ? (
                <View style={{ marginTop: 10, borderRadius: 10, borderWidth: 1, borderColor: mc.ciclos.liga.forte ? K.alertaBorda : '#E0D4BF', backgroundColor: mc.ciclos.liga.forte ? K.alertaFundo : '#FBF7EF', padding: 11 }}>
                  <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: mc.ciclos.liga.forte ? K.alerta : K.ouroEsc }}>{mc.ciclos.liga.forte ? 'ATENÇÃO' : 'LIGAÇÃO COM O SEU BLOQUEIO'}</Text>
                  <Text style={{ marginTop: 3 }}>{mc.ciclos.liga.texto}</Text>
                </View>
              ) : null}
              <Text style={s.h2}>Os quatro períodos da sua vida</Text>
              {mc.ciclos.periodos.map((p, i) => (
                <Text key={i} style={{ marginTop: 4 }}>
                  <Text style={{ fontWeight: 700 }}>{i + 1}º · {p.ate === null ? `a partir dos ${p.de} anos` : `dos ${p.de} aos ${p.ate} anos`} · Pináculo {p.n}:</Text> {p.pede}. <Text style={{ color: K.uva }}>Desafio {p.desafio.n}: {p.desafio.texto}.</Text>
                </Text>
              ))}
              {mc.ciclos.proximo ? <Text style={[s.p, { fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11 }]}>{mc.ciclos.proximo}</Text> : null}
            </>
          );
        })()}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Triângulo */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 10</Text>
        <Text style={s.h1}>Triângulo do nome completo</Text>
        <Text style={s.p}>Cada letra recebe o seu valor na tabela pitagórica (A=1 … I=9, J=1 …). Cada casa da linha de baixo é a soma das duas casas de cima, reduzida a um algarismo (por exemplo, 9 + 5 = 14 › 5).</Text>
        <View style={{ alignItems: 'center', marginTop: 16 }}>
          <View style={{ flexDirection: 'row' }}>
            {tri.letras.map((l, i) => (
              <Text key={i} style={{ width: cel + 2, textAlign: 'center', fontSize: Math.max(6, cel * 0.42), color: K.ouroEsc, fontFamily: 'Serif' }}>{l}</Text>
            ))}
          </View>
          {tri.linhas.map((linha, li) => (
            <View key={li} style={{ flexDirection: 'row', marginTop: 1 }}>
              {linha.map((v, i) => (
                <View key={i} style={{ width: cel, height: cel, margin: 1, borderRadius: cel / 2, borderWidth: 0.6, borderColor: K.ouro, backgroundColor: li === tri.linhas.length - 1 ? K.ouro : li === 0 ? '#EFE7F1' : '#FBF7EF', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: Math.max(5.5, cel * 0.45), fontFamily: 'Serif', color: K.ameixa }}>{v}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
        <Text style={[s.p, { marginTop: 14 }]}>A ponta do seu triângulo é o {tri.linhas.at(-1)?.[0]}, depois de {tri.linhas.length} linhas.</Text>
        {seqs.length > 0 && (
          <View style={s.caixa}>
            <Text>
              No seu triângulo, {seqs.slice(0, 3).map((q) => `o ${q.numero} aparece ${q.tamanho} vezes seguidas (linha ${q.linha + 1})`).join('; ')}. Na tradição do triângulo, repetições seguidas são lidas como um tema que pede atenção: observe se o assunto desse número aparece como excesso ou como bloqueio na sua rotina.
            </Text>
          </View>
        )}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Leitura integrada */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 11</Text>
        <Text style={s.h1}>Leitura integrada</Text>
        {mc.capitulos[6].paragrafos.map((p, k) => (
          <Rico key={k} t={p} />
        ))}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* 7 chaves */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Bônus 1</Text>
        <Text style={s.h1}>Ritual das 7 Chaves do Meu Mapa</Text>
        <Text style={s.p}>Uma prática de cerca de cinco minutos por dia. Marque o quadrado quando fizer.</Text>
        {mc.chaves.map((c) => (
          <View key={c.dia} wrap={false} style={{ flexDirection: 'row', marginTop: 8, borderBottomWidth: 0.5, borderBottomColor: '#E0D4BF', paddingBottom: 6 }}>
            <View style={{ width: 12, height: 12, borderWidth: 1, borderColor: K.ouroEsc, borderRadius: 2, marginTop: 3, marginRight: 10 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: 'Serif', fontSize: 12.5 }}>Dia {c.dia} · {c.titulo}</Text>
              <Text style={{ marginTop: 2 }}>{c.texto}</Text>
              <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', color: K.uva, marginTop: 2 }}>“{c.pergunta}”</Text>
            </View>
          </View>
        ))}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Bússola + carta */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Bônus 2</Text>
        <Text style={s.h1}>Bússola do Ano Pessoal {mc.bussola.ano}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 10 }}>
          <Numero n={mc.resumo[4].numero} size={50} />
          <Text style={{ marginLeft: 12, fontFamily: 'Serif', fontSize: 14, flex: 1 }}>{mc.bussola.tema}</Text>
        </View>
        {mc.bussola.texto.map((t, i) => (
          <Text key={i} style={s.p}>{t}</Text>
        ))}
        {mc.bussola.foco ? <Text style={s.p}>{mc.bussola.foco.replace(/\*\*/g, '')}</Text> : null}
        <Text style={s.h2}>Seus 3 meses de virada em {mc.bussola.ano}</Text>
        {mc.bussola.viradas.map((v) => (
          <Text key={v.titulo} style={{ marginTop: 4 }}>
            <Text style={{ fontWeight: 700 }}>{v.mes} · {v.titulo}.</Text> {v.texto}
          </Text>
        ))}
        <Text style={s.h2}>O que pode travar o seu {mc.bussola.ano}</Text>
        <Text style={{ marginTop: 2 }}>{mc.bussola.armadilha}</Text>
        <Text style={[s.h2]}>Três perguntas para os próximos 30 dias</Text>
        {mc.bussola.perguntas.map((p, i) => (
          <Text key={p} style={{ marginTop: 4 }}>{i + 1}. {p}</Text>
        ))}
        <Text style={s.h2}>Minha prioridade</Text>
        {[0, 1, 2].map((k) => (
          <View key={k} style={{ borderBottomWidth: 0.6, borderBottomColor: K.uva, height: 22 }} />
        ))}

        <Rodape nome={mc.primeiro} />
      </Page>

      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Bônus 3</Text>
        <Text style={s.h1}>Carta do Meu Nome</Text>
        <Text style={s.p}>O número das suas vogais (Motivação) mostra o que move você por dentro. Guarde esta carta onde você vê todos os dias e leia a pergunta antes de uma decisão importante. A versão para o celular está no seu mapa online.</Text>
        <View style={{ alignSelf: 'center', width: 260, marginTop: 30, backgroundColor: K.ameixa, borderRadius: 16, borderWidth: 1, borderColor: K.ouro, padding: 16, alignItems: 'center' }}>
          <Text style={{ fontSize: 7, letterSpacing: 2.5, color: K.ouro, fontWeight: 700 }}>CARTA DO MEU NOME</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 16, color: K.marfim, marginTop: 6 }}>{mc.carta.nome}</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 80, color: '#F2DDAE', lineHeight: 1, marginVertical: 6 }}>{mc.carta.numero}</Text>
          <Text style={{ fontSize: 7, letterSpacing: 2, color: K.malva, fontWeight: 700 }}>{mc.carta.posicao.toUpperCase()}</Text>
          <Text style={{ fontSize: 9, color: K.marfim, textAlign: 'center', marginTop: 8 }}>{mc.carta.potencial[0].toUpperCase() + mc.carta.potencial.slice(1)}.</Text>
          <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 10, color: '#F2DDAE', textAlign: 'center', marginTop: 8 }}>{mc.carta.pergunta}</Text>
        </View>
        <Rodape nome={mc.primeiro} />
      </Page>

      {bumps.includes('calendario') && (
        <Page size="A4" style={s.pagina}>
          <Text style={s.rotulo}>Complemento</Text>
          <Text style={s.h1}>Meu Calendário Numerológico {mc.anoRef}</Text>
          <Text style={s.p}>Mês Pessoal = Ano Pessoal + número do mês, reduzido a um algarismo. Use cada mês como tema de reflexão e escreva uma intenção.</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 10 }}>
            {mc.calendario.map((m) => (
              <View key={`${m.mes}${m.ano}`} wrap={false} style={{ width: '48.5%', backgroundColor: '#EFE7F1', borderRadius: 10, padding: 9, marginTop: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: 'Serif', fontSize: 12 }}>{m.mes} {m.ano}</Text>
                  <Text style={{ fontFamily: 'Serif', fontSize: 16, color: K.ouroEsc }}>{m.numero}</Text>
                </View>
                <Text style={{ fontSize: 8.5 }}>{m.tema}</Text>
                <Text style={{ fontSize: 8.5, fontFamily: 'Serif', fontStyle: 'italic', color: K.uva, marginTop: 2 }}>{m.pergunta}</Text>
                <View style={{ borderBottomWidth: 0.5, borderBottomColor: K.uva, height: 14 }} />
              </View>
            ))}
          </View>
          <Rodape nome={mc.primeiro} />
        </Page>
      )}
    </Document>
  );
  return renderToBuffer(doc);
}
