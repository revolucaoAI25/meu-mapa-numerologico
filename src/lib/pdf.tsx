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

const K = { ameixa: '#30243B', noite: '#1B1323', ouro: '#D9B678', ouroEsc: '#B48F4E', marfim: '#F8F2E6', malva: '#E7DEEA', uva: '#66586A' };

const s = StyleSheet.create({
  pagina: { backgroundColor: K.marfim, color: K.ameixa, fontFamily: 'Sans', fontSize: 10.5, lineHeight: 1.6, paddingTop: 48, paddingBottom: 56, paddingHorizontal: 46 },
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
      <Text style={{ fontFamily: 'Serif', fontSize: size * 0.5, color: '#F2DDAE', marginTop: -size * 0.02 }}>{n}</Text>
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
        {mc.capitulos[0].paragrafos.map((p, i) => (
          <Rico key={i} t={p} style={i === 0 ? { fontFamily: 'Serif', fontSize: 16, lineHeight: 1.35, marginTop: 18 } : {}} />
        ))}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Bloqueios e chaves */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Seus bloqueios</Text>
        <Text style={s.h1}>Os seus {mc.bloqueios.length} bloqueios e as chaves</Text>
        {mc.bloqueios.map((b, i) => (
          <View key={b.titulo} wrap={false} style={{ marginTop: 14, borderRadius: 10, borderWidth: 1, borderColor: '#D9A3AE', overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: '#FBEFF1' }}>
              <View style={{ minWidth: 40, height: 34, borderRadius: 8, backgroundColor: '#8E1F35', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 5 }}>
                <Text style={{ fontFamily: 'Serif', fontSize: 15, color: '#FFFFFF' }}>{b.marca}</Text>
              </View>
              <View style={{ marginLeft: 10, flex: 1 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: '#8E1F35', textTransform: 'uppercase' }}>Bloqueio {i + 1} · {b.origem}</Text>
                <Text style={{ fontFamily: 'Serif', fontSize: 14, color: K.ameixa, marginTop: 2 }}>{b.titulo}</Text>
              </View>
            </View>
            <View style={{ paddingHorizontal: 10, paddingVertical: 8 }}>
              <Text>{b.texto} {b.sintoma}</Text>
              <View style={{ marginTop: 8, backgroundColor: '#EFE7F1', borderRadius: 8, padding: 8 }}>
                <Text style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1.6, color: K.ouroEsc, textTransform: 'uppercase' }}>A chave · {b.chave.nome}</Text>
                <Text style={{ marginTop: 3 }}>{b.chave.pratica}</Text>
              </View>
            </View>
          </View>
        ))}
        <Rodape nome={mc.primeiro} />
      </Page>

      {/* Capítulos numéricos */}
      {mc.capitulos.slice(1, 6).map((c, i) => (
        <Page key={c.id} size="A4" style={s.pagina}>
          <Text style={s.rotulo}>Capítulo {i + 2}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 6 }}>
            {c.numero !== undefined && <Numero n={c.numero} size={56} />}
            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={s.h1}>{c.titulo}</Text>
              <Text style={{ fontSize: 9.5, color: K.uva }}>{c.subtitulo}</Text>
            </View>
          </View>
          {c.conta && <ContaPdf c={c.conta} />}
          {c.paragrafos.map((p, k) => (
            <Rico key={k} t={p} />
          ))}
          {c.lista?.map((p) => (
            <View key={p} style={s.caixa}>
              <Text style={{ fontFamily: 'Serif', fontStyle: 'italic', fontSize: 11 }}>{p}</Text>
            </View>
          ))}
          <Rodape nome={mc.primeiro} />
        </Page>
      ))}

      {/* Triângulo */}
      <Page size="A4" style={s.pagina}>
        <Text style={s.rotulo}>Capítulo 7</Text>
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
        <Text style={s.rotulo}>Capítulo 8</Text>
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
          <View key={c.dia} wrap={false} style={{ flexDirection: 'row', marginTop: 10, borderBottomWidth: 0.5, borderBottomColor: '#E0D4BF', paddingBottom: 8 }}>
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

        <Text style={[s.rotulo, { marginTop: 26 }]}>Bônus 3</Text>
        <Text style={s.h2}>Carta do Meu Nome</Text>
        <View style={{ alignSelf: 'center', width: 210, marginTop: 6, backgroundColor: K.ameixa, borderRadius: 16, borderWidth: 1, borderColor: K.ouro, padding: 16, alignItems: 'center' }}>
          <Text style={{ fontSize: 7, letterSpacing: 2.5, color: K.ouro, fontWeight: 700 }}>CARTA DO MEU NOME</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 16, color: K.marfim, marginTop: 6 }}>{mc.carta.nome}</Text>
          <Text style={{ fontFamily: 'Serif', fontSize: 50, color: '#F2DDAE', lineHeight: 1.1 }}>{mc.carta.numero}</Text>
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
