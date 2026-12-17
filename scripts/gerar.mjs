// Gera as imagens do perfil (assets/*.svg), em versão escura e clara.
// Uso: GH_TOKEN=... node scripts/gerar.mjs
// Sem dependências: só Node 20+.
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';

const LOGIN = 'lucasbsilva-dev';
const FONTE = "'Segoe UI', -apple-system, 'Helvetica Neue', Arial, sans-serif";
const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

const TEMAS = {
  escuro: {
    fundo: '#0d1117', cartao: '#111823', borda: '#263040', texto: '#e6edf3', suave: '#8b98a8',
    destaque: '#2dd4bf', destaque2: '#f5b041', grade: '#1b2431',
    niveis: ['#1c2633', '#115e59', '#0f8f84', '#2dd4bf', '#99f6e4'],
  },
  claro: {
    fundo: '#ffffff', cartao: '#f6f8fa', borda: '#d0d7de', texto: '#1f2328', suave: '#59636e',
    destaque: '#0d9488', destaque2: '#b7791f', grade: '#e7ebef',
    niveis: ['#dfe4ea', '#a7f3e7', '#34d3bf', '#0f9b8e', '#115e59'],
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const milhar = (n) => n.toLocaleString('pt-BR');
const dataBr = (iso) => iso.split('-').reverse().join('/');

function escurecer(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v * f));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
}

async function contribuicoes() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  if (!token) throw new Error('Defina GH_TOKEN.');
  const query = `query($login:String!){user(login:$login){contributionsCollection{
    contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}}}`;
  const r = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'perfil' },
    body: JSON.stringify({ query, variables: { login: LOGIN } }),
  });
  const j = await r.json();
  if (!j.data?.user) throw new Error('Resposta inesperada da API do GitHub.');
  return j.data.user.contributionsCollection.contributionCalendar;
}

// ---------- Faixa do topo ----------
// Animada só com CSS dentro do SVG (o GitHub mostra o SVG como imagem, sem script).
function banner(t) {
  const W = 1200, H = 300;
  const chip = { x: 860, y: 105, l: 90 };
  const cx = chip.x + chip.l / 2, cy = chip.y + chip.l / 2;
  const entradas = [
    { nome: 'WhatsApp', y: 92 },
    { nome: 'Instagram', y: 150 },
    { nome: 'Site', y: 208 },
  ];
  // Linhas de entrada: do canal até um pino do chip.
  const linhasEntrada = entradas.map((e, i) => {
    const py = chip.y + 22 + i * 23;
    const meio = 790 + i * 12;
    return `M 742 ${e.y} H ${meio} V ${py} H ${chip.x}`;
  });
  // Linhas de saída: do chip até as colunas do funil.
  const colunas = [
    { x: 1000, nome: 'Novo' },
    { x: 1062, nome: 'Contato' },
    { x: 1124, nome: 'Ganho' },
  ];
  const linhasSaida = [
    `M ${chip.x + chip.l} ${cy - 18} H 975 V 92 H 1000`,
    `M ${chip.x + chip.l} ${cy + 18} H 975 V 210 H 1000`,
  ];
  // Trilhas de fundo, como num circuito.
  const trilhas = [
    'M 640 40 H 700 V 70 H 760', 'M 640 262 H 720 V 236 H 820', 'M 905 20 V 70',
    'M 905 280 V 236', 'M 1180 40 H 1150 V 60', 'M 1180 262 H 1120',
  ];
  const linha = (d, i, cls, atraso) =>
    `<path d="${d}" class="${cls}" style="animation-delay:${atraso}s"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lucas Barbosa, desenvolvedor back-end em Recife, criador do ASCEN Painel">
  <style>
    .trilha{fill:none;stroke:${t.grade};stroke-width:2}
    .base{fill:none;stroke:${t.borda};stroke-width:2}
    .energia{fill:none;stroke:${t.destaque};stroke-width:2.6;stroke-linecap:round;stroke-dasharray:18 420;stroke-dashoffset:438;animation:corre 2.8s linear infinite}
    .energia2{fill:none;stroke:${t.destaque2};stroke-width:2.6;stroke-linecap:round;stroke-dasharray:14 300;stroke-dashoffset:314;animation:corre2 2.8s linear infinite}
    .faisca{fill:none;stroke:${t.destaque};stroke-width:1.6;opacity:.5;stroke-dasharray:6 160;animation:corre3 4.5s linear infinite}
    @keyframes corre{to{stroke-dashoffset:0}}
    @keyframes corre2{to{stroke-dashoffset:0}}
    @keyframes corre3{from{stroke-dashoffset:166}to{stroke-dashoffset:0}}
    .halo{fill:${t.destaque};opacity:.10;transform-origin:${cx}px ${cy}px;animation:pulsa 2.8s ease-in-out infinite}
    @keyframes pulsa{0%,100%{opacity:.06;transform:scale(1)}50%{opacity:.22;transform:scale(1.18)}}
    .nucleo{animation:brilho 2.8s ease-in-out infinite}
    @keyframes brilho{0%,100%{fill:${t.destaque}}50%{fill:${t.destaque2}}}
    .lead{animation:anda 7s cubic-bezier(.65,0,.35,1) infinite}
    @keyframes anda{0%,12%{transform:translate(0,0)}30%,45%{transform:translate(62px,0)}63%,100%{transform:translate(124px,0)}}
    .lead-fundo{animation:ganha 7s linear infinite}
    @keyframes ganha{0%,60%{fill:${t.fundo};stroke:${t.borda}}66%,100%{fill:${t.destaque};stroke:${t.destaque}}}
    .ponto{animation:pisca 2.8s ease-in-out infinite}
    @keyframes pisca{0%,100%{opacity:.35}50%{opacity:1}}
    .digitando circle{animation:pula 1.2s ease-in-out infinite}
    .digitando circle:nth-child(2){animation-delay:.15s}
    .digitando circle:nth-child(3){animation-delay:.3s}
    @keyframes pula{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-3px)}}
    @media (prefers-reduced-motion: reduce){*{animation:none!important}}
  </style>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.cartao}" stroke="${t.borda}"/>
  ${trilhas.map((d) => `<path d="${d}" class="trilha"/>`).join('')}
  ${trilhas.map((d, i) => linha(d, i, 'faisca', i * 0.7)).join('')}

  <text x="56" y="78" font-family="${FONTE}" font-size="17" fill="${t.destaque}" font-weight="600">@${LOGIN}</text>
  <circle cx="232" cy="72" r="3.5" fill="${t.destaque2}" class="ponto"/>
  <text x="246" y="78" font-family="${FONTE}" font-size="14" fill="${t.suave}" letter-spacing="2" font-weight="600">RECIFE, PE</text>
  <text x="54" y="148" font-family="${FONTE}" font-size="58" font-weight="700" fill="${t.texto}">Lucas Barbosa</text>
  <text x="56" y="192" font-family="${FONTE}" font-size="23" fill="${t.suave}">Back-end Java · criador do ASCEN Painel</text>
  <rect x="56" y="222" width="64" height="5" rx="2.5" fill="${t.destaque}"/>
  <rect x="128" y="222" width="28" height="5" rx="2.5" fill="${t.destaque2}"/>

  ${linhasEntrada.map((d) => `<path d="${d}" class="base"/>`).join('')}
  ${linhasSaida.map((d) => `<path d="${d}" class="base"/>`).join('')}
  ${linhasEntrada.map((d, i) => linha(d, i, 'energia', i * 0.45)).join('')}
  ${linhasSaida.map((d, i) => linha(d, i, 'energia2', 1.2 + i * 0.5)).join('')}

  ${entradas.map((e, i) => `<rect x="650" y="${e.y - 15}" width="92" height="30" rx="15" fill="${t.fundo}" stroke="${t.borda}"/>
  <circle cx="666" cy="${e.y}" r="4" fill="${i === 2 ? t.destaque2 : t.destaque}" class="ponto" style="animation-delay:${i * 0.45}s"/>
  <text x="676" y="${e.y + 5}" font-family="${FONTE}" font-size="13" fill="${t.texto}">${e.nome}</text>`).join('\n  ')}

  <rect x="${chip.x - 14}" y="${chip.y - 14}" width="${chip.l + 28}" height="${chip.l + 28}" rx="22" class="halo"/>
  ${[0, 1, 2, 3].map((i) => {
    const p = chip.y + 18 + i * 18;
    const q = chip.x + 18 + i * 18;
    return `<rect x="${chip.x - 7}" y="${p}" width="7" height="4" fill="${t.suave}"/><rect x="${chip.x + chip.l}" y="${p}" width="7" height="4" fill="${t.suave}"/>` +
      `<rect x="${q}" y="${chip.y - 7}" width="4" height="7" fill="${t.suave}"/><rect x="${q}" y="${chip.y + chip.l}" width="4" height="7" fill="${t.suave}"/>`;
  }).join('')}
  <rect x="${chip.x}" y="${chip.y}" width="${chip.l}" height="${chip.l}" rx="14" fill="${t.fundo}" stroke="${t.destaque}" stroke-width="2"/>
  <rect x="${chip.x + 12}" y="${chip.y + 12}" width="${chip.l - 24}" height="${chip.l - 24}" rx="9" fill="none" stroke="${t.borda}"/>
  <text x="${cx}" y="${cy + 2}" text-anchor="middle" font-family="${FONTE}" font-size="17" font-weight="800" letter-spacing="1.5" fill="${t.texto}">ASCEN</text>
  <rect x="${cx - 16}" y="${cy + 12}" width="32" height="4" rx="2" class="nucleo"/>

  ${colunas.map((c) => `<text x="${c.x + 25}" y="62" text-anchor="middle" font-family="${FONTE}" font-size="11" fill="${t.suave}">${c.nome}</text>
  <rect x="${c.x - 4}" y="70" width="58" height="160" rx="9" fill="none" stroke="${t.grade}"/>`).join('\n  ')}
  <rect x="1000" y="160" width="50" height="34" rx="7" fill="${t.fundo}" stroke="${t.borda}"/>
  <rect x="1062" y="122" width="50" height="34" rx="7" fill="${t.fundo}" stroke="${t.borda}"/>
  <rect x="1124" y="122" width="50" height="34" rx="7" fill="${t.destaque}" opacity=".35"/>
  <g class="lead">
    <rect x="1000" y="78" width="50" height="34" rx="7" class="lead-fundo" stroke-width="1"/>
    <rect x="1008" y="87" width="28" height="5" rx="2.5" fill="${t.suave}"/>
    <g class="digitando" fill="${t.suave}"><circle cx="1011" cy="101" r="2"/><circle cx="1018" cy="101" r="2"/><circle cx="1025" cy="101" r="2"/></g>
  </g>
</svg>`;
}

// ---------- Gráfico 3D das contribuições ----------
function grafico3d(t, cal) {
  const primeira = cal.weeks.findIndex((w) => w.contributionDays.some((d) => d.contributionCount > 0));
  const semanas = cal.weeks.slice(Math.max(0, Math.min(primeira - 2, cal.weeks.length - 16)));
  const dias = semanas.flatMap((w) => w.contributionDays);
  const max = Math.max(1, ...dias.map((d) => d.contributionCount));
  const W = 1000, H = 470;
  const n = semanas.length;
  const k = Math.min(2.6, 820 / (n * 13.4 + 7.4 * 5.6));
  const A = [13.4 * k, -3.0 * k]; // passo de uma semana
  const B = [5.6 * k, 4.4 * k]; // passo de um dia
  const ox = (W - k * (n * 13.4 + 7.4 * 5.6)) / 2, oy = 392 - 7.4 * B[1];
  const altura = (c) => (c ? 4 + (Math.log1p(c) / Math.log1p(max)) * 118 : 1.5);
  const nivel = (c) => {
    if (!c) return 0;
    const f = Math.log1p(c) / Math.log1p(max);
    return f < 0.3 ? 1 : f < 0.55 ? 2 : f < 0.8 ? 3 : 4;
  };
  const pt = (w, d, h = 0) => [ox + w * A[0] + d * B[0], oy + w * A[1] + d * B[1] - h];
  const P = (pts) => pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');

  const formas = [];
  for (let w = semanas.length - 1; w >= 0; w--) {
    semanas[w].contributionDays.forEach((dia) => {
      const d = new Date(dia.date + 'T12:00:00Z').getUTCDay();
      const h = altura(dia.contributionCount);
      const cor = t.niveis[nivel(dia.contributionCount)];
      const g = 0.86; // folga entre as colunas
      const a0 = pt(w, d), a1 = pt(w + g, d), a2 = pt(w + g, d + g), a3 = pt(w, d + g);
      const sobe = (p) => [p[0], p[1] - h];
      formas.push({
        ordem: -w * 10 + d,
        svg: `<polygon points="${P([a0, a3, sobe(a3), sobe(a0)])}" fill="${escurecer(cor, 0.62)}"/>` +
          `<polygon points="${P([a3, a2, sobe(a2), sobe(a3)])}" fill="${escurecer(cor, 0.8)}"/>` +
          `<polygon points="${P([sobe(a0), sobe(a1), sobe(a2), sobe(a3)])}" fill="${cor}"${dia.contributionCount ? ` class="topo" style="animation-delay:${(w * 0.11).toFixed(2)}s"` : ''}><title>${dataBr(dia.date)}: ${dia.contributionCount}</title></polygon>`,
      });
    });
  }
  formas.sort((x, y) => x.ordem - y.ordem);

  // Base da área do gráfico.
  const b0 = pt(0, 0), b1 = pt(semanas.length, 0), b2 = pt(semanas.length, 7.4), b3 = pt(0, 7.4);
  const base = `<polygon points="${P([b0, b1, b2, b3])}" fill="${t.grade}"/>` +
    `<polygon points="${P([b3, b2, [b2[0], b2[1] + 9], [b3[0], b3[1] + 9]])}" fill="${escurecer(t.grade, 0.8)}"/>`;

  // Meses na borda da frente.
  let ultimo = -1;
  const rotulos = [];
  semanas.forEach((s, w) => {
    const m = new Date(s.contributionDays[0].date + 'T12:00:00Z').getUTCMonth();
    if (m !== ultimo && w > 0 && w < semanas.length - 1) {
      const [x, y] = pt(w, 7.4);
      rotulos.push(`<text x="${x.toFixed(1)}" y="${(y + 26).toFixed(1)}" font-family="${FONTE}" font-size="12" fill="${t.suave}">${MESES[m]}</text>`);
    }
    ultimo = m;
  });

  const inicio = dias[0].date, fim = dias[dias.length - 1].date;
  const legenda = t.niveis.map((c, i) => `<rect x="${812 + i * 20}" y="430" width="14" height="14" rx="3" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${milhar(cal.totalContributions)} contribuições nos últimos 12 meses, até ${dataBr(fim)}">
  <style>
    .topo{animation:onda 5s ease-in-out infinite}
    @keyframes onda{0%,30%,100%{filter:none}12%{filter:brightness(1.5)}}
    @media (prefers-reduced-motion: reduce){*{animation:none!important}}
  </style>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.cartao}" stroke="${t.borda}"/>
  <text x="44" y="78" font-family="${FONTE}" font-size="50" font-weight="700" fill="${t.texto}">${milhar(cal.totalContributions)}</text>
  <text x="46" y="108" font-family="${FONTE}" font-size="19" fill="${t.destaque}">contribuições nos últimos 12 meses</text>
  <text x="46" y="132" font-family="${FONTE}" font-size="14" fill="${t.suave}">quase todas em repositórios privados · gráfico desde ${dataBr(inicio)}</text>
  ${base}
  ${formas.map((f) => f.svg).join('')}
  ${rotulos.join('')}
  <text x="44" y="442" font-family="${FONTE}" font-size="13" fill="${t.suave}">Contribuições por dia · altura em escala logarítmica</text>
  <text x="768" y="442" font-family="${FONTE}" font-size="12" fill="${t.suave}">Menos</text>
  ${legenda}
  <text x="918" y="442" font-family="${FONTE}" font-size="12" fill="${t.suave}">Mais</text>
</svg>`;
}

// ---------- Cartão do CRM: números e linha do tempo ----------
function cartaoCrm(t, n) {
  const W = 1000, H = 330;
  const numeros = [
    [n.prs, 'pull requests', 'revisados e mesclados'],
    [n.testes, 'classes de teste', 'Java, com Postgres real'],
    [n.e2e, 'fluxos ponta a ponta', 'Playwright, PC e celular'],
    [n.migracoes, 'migrações', 'sem parar a produção'],
  ];
  const marcos = [
    ['16/10', 'primeiro commit'],
    ['28/10', 'no ar, com backup'],
    ['18/11', 'empresa verificada na Meta'],
    ['16/12', 'app aprovado pela Meta'],
  ];
  const col = (W - 88) / 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="ASCEN Painel: ${n.prs} pull requests, ${n.testes} classes de teste">
  <style>
    .fluxo{animation:anda 1.2s linear infinite}
    @keyframes anda{to{stroke-dashoffset:-18}}
    .pulso{stroke-dasharray:60 2000;stroke-dashoffset:60;animation:viaja 3.6s cubic-bezier(.5,0,.5,1) infinite}
    @keyframes viaja{to{stroke-dashoffset:-860}}
    .anel{fill:none;stroke:${t.destaque2};stroke-width:2;transform-origin:${W - 80}px 252px;animation:anel 2.4s ease-out infinite}
    @keyframes anel{0%{transform:scale(1);opacity:.9}100%{transform:scale(2.6);opacity:0}}
    @media (prefers-reduced-motion: reduce){*{animation:none!important}}
  </style>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${t.cartao}" stroke="${t.borda}"/>
  <circle cx="${W - 80}" cy="252" r="9" class="anel"/>
  ${numeros.map(([v, a, b], i) => {
    const x = 44 + i * col;
    return `${i ? `<line x1="${x - 18}" y1="40" x2="${x - 18}" y2="140" stroke="${t.borda}"/>` : ''}
  <text x="${x}" y="88" font-family="${FONTE}" font-size="44" font-weight="700" fill="${t.texto}">${milhar(v)}</text>
  <text x="${x}" y="116" font-family="${FONTE}" font-size="16" fill="${t.destaque}">${a}</text>
  <text x="${x}" y="137" font-family="${FONTE}" font-size="13" fill="${t.suave}">${b}</text>`;
  }).join('\n  ')}
  <text x="44" y="200" font-family="${FONTE}" font-size="15" font-weight="600" fill="${t.texto}">Do primeiro commit à aprovação da Meta em 2 meses</text>
  <line x1="60" y1="252" x2="${W - 80}" y2="252" stroke="${t.borda}" stroke-width="3"/>
  <line x1="60" y1="252" x2="${W - 80}" y2="252" stroke="${t.destaque}" stroke-width="3" stroke-dasharray="2 7" class="fluxo"/>
  <line x1="60" y1="252" x2="${W - 80}" y2="252" stroke="${t.destaque}" stroke-width="4" stroke-linecap="round" class="pulso"/>
  ${marcos.map(([d, txt], i) => {
    const x = 60 + i * ((W - 140) / 3);
    const ultimo = i === marcos.length - 1;
    return `<circle cx="${x}" cy="252" r="${ultimo ? 9 : 7}" fill="${ultimo ? t.destaque2 : t.destaque}" stroke="${t.cartao}" stroke-width="3"/>
  <text x="${x}" y="236" text-anchor="${i === 0 ? 'start' : ultimo ? 'end' : 'middle'}" font-family="${FONTE}" font-size="14" font-weight="700" fill="${t.texto}">${d}</text>
  <text x="${x}" y="284" text-anchor="${i === 0 ? 'start' : ultimo ? 'end' : 'middle'}" font-family="${FONTE}" font-size="13" fill="${t.suave}">${esc(txt)}</text>`;
  }).join('\n  ')}
</svg>`;
}

// Números do CRM (repositório privado): atualizados à mão.
const CRM = { prs: 130, testes: 198, e2e: 45, migracoes: 113 };

const cal = await contribuicoes();
mkdirSync('assets', { recursive: true });

// Sem a opção "Private contributions" ligada no perfil, o token do Actions só vê as públicas.
// Nesse caso, o gráfico fica como está, em vez de cair de mil para vinte.
const salvo = existsSync('assets/atividade-escuro.svg') ? readFileSync('assets/atividade-escuro.svg', 'utf8') : '';
const anterior = Number((salvo.match(/aria-label="([\d.]+) contribuições/)?.[1] || '0').replace(/\./g, ''));
const manterGrafico = anterior > 0 && cal.totalContributions < anterior * 0.5;
if (manterGrafico) console.log(`O total caiu de ${anterior} para ${cal.totalContributions}: o gráfico não foi trocado.`);

for (const [nome, t] of Object.entries(TEMAS)) {
  writeFileSync(`assets/topo-${nome}.svg`, banner(t));
  if (!manterGrafico) writeFileSync(`assets/atividade-${nome}.svg`, grafico3d(t, cal));
  writeFileSync(`assets/crm-${nome}.svg`, cartaoCrm(t, CRM));
}
console.log(`Imagens geradas: ${milhar(cal.totalContributions)} contribuições.`);
