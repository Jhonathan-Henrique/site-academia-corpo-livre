// A barra de supino do hero, feita de partículas (canvas 2D, sem imagem). As partículas começam juntas numa
// bolinha escura, se abrem do centro para fora num redemoinho e montam a barra com as anilhas; depois ficam vivas,
// tremulando de leve, e desviam do mouse. O desenho da barra é próprio (retângulos arredondados, abaixo), em tons
// de grafite para seguir o fundo escuro, com poucos brilhos no limão da marca.
// Só anima enquanto aparece na tela. Com prefers-reduced-motion, a barra aparece montada e parada.

// o desenho, num espaço de 320 × 100: barra, presilha e três anilhas de cada lado (espelhadas)
const LARGURA = 320, ALTURA = 100;
const LADO = [
  // [x0, x1, y0, y1, raio, preenchimento, borda]
  [0, 10, 44, 56, 3, '#3c3c40', '#77776f'],      // ponta da barra
  [9, 22, 22, 78, 5, '#232326', '#66665f'],      // anilha pequena
  [20, 34, 12, 88, 6, '#28282b', '#6e6e66'],     // anilha média
  [32, 49, 0, 100, 7, '#2d2d31', '#7a7a72'],     // anilha grande
  [48, 57, 37, 63, 3, '#38383c', '#808078'],     // presilha
];
const BARRA = [56, 264, 45, 55, 4, '#414146', '#8c8c84'];

const easeSai = (t) => 1 - Math.pow(1 - t, 3);
const limita = (v, a, b) => Math.min(b, Math.max(a, v));

function retangulo(ctx, x0, x1, y0, y1, r) {
  ctx.beginPath();
  ctx.roundRect(x0, y0, x1 - x0, y1 - y0, r);
}

// desenha a barra num canvas fora da tela e devolve os pontos (posição no desenho e cor) de onde as partículas pousam
function amostrar(quantas) {
  const escala = 4;
  const c = document.createElement('canvas');
  c.width = LARGURA * escala; c.height = ALTURA * escala;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.scale(escala, escala);
  const pecas = [...LADO, ...LADO.map(([x0, x1, ...resto]) => [LARGURA - x1, LARGURA - x0, ...resto]), BARRA];
  // a barra por baixo das anilhas
  for (const [x0, x1, y0, y1, r, cheio, borda] of [BARRA, ...pecas.filter((p) => p !== BARRA)]) {
    retangulo(ctx, x0, x1, y0, y1, r);
    ctx.fillStyle = cheio; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = borda; ctx.stroke();
  }
  // o brilho de cima da barra e o miolo escuro das anilhas grandes
  ctx.fillStyle = '#9a9a92'; ctx.fillRect(BARRA[0], BARRA[2] + 1.6, BARRA[1] - BARRA[0], 1.4);
  for (const x of [40.5, LARGURA - 40.5]) { ctx.fillStyle = '#1b1b1d'; ctx.fillRect(x - 3, 40, 6, 20); }

  const { data } = ctx.getImageData(0, 0, c.width, c.height);
  let area = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) area++;
  const passo = Math.max(1, Math.sqrt(area / quantas));
  const pontos = [];
  for (let y = passo / 2; y < c.height; y += passo) {
    for (let x = passo / 2; x < c.width; x += passo) {
      const jx = x + (Math.random() - 0.5) * passo * 0.6, jy = y + (Math.random() - 0.5) * passo * 0.6;
      const i = (Math.floor(limita(jy, 0, c.height - 1)) * c.width + Math.floor(limita(jx, 0, c.width - 1))) * 4;
      if (data[i + 3] < 128) continue;
      let cor = `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`;
      const clara = data[i] > 100;
      if (clara && Math.random() < 0.07) cor = '#c5f82b';           // poucos brilhos no limão, só nas bordas
      pontos.push({ x: jx / escala, y: jy / escala, cor, clara });
    }
  }
  return { pontos, passo: passo / escala };
}

export function supino({ reduzido = false } = {}) {
  const caixa = document.querySelector('.hero__supino');
  const canvas = caixa?.querySelector('canvas');
  if (!canvas) return { comecar() {} };
  const ctx = canvas.getContext('2d');
  const celular = matchMedia('(max-width: 760px)').matches;
  const { pontos, passo } = amostrar(celular ? 900 : 1400);

  const parts = pontos.map((p) => {
    const ang = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 7;
    const deCentro = Math.abs(p.x - LARGURA / 2) / (LARGURA / 2);   // 0 no meio, 1 nas pontas
    return {
      ...p,
      ox: Math.cos(ang) * r, oy: Math.sin(ang) * r,             // posição na bolinha inicial (px, em volta do centro)
      atraso: 0.25 + deCentro * 0.85 + Math.random() * 0.25,    // se abre do meio para as pontas
      dura: 0.95 + Math.random() * 0.45,
      curva: (Math.random() < 0.5 ? -1 : 1) * (14 + Math.random() * 30), // o redemoinho do caminho
      fase: Math.random() * Math.PI * 2,
      dx: 0, dy: 0, vx: 0, vy: 0,                               // o desvio do mouse, com mola
    };
  });

  let w = 0, h = 0, dpr = 1, esc = 1, ox = 0, oy = 0;
  function medir() {
    const r = caixa.getBoundingClientRect();   // a caixa dá o tamanho (o canvas não, senão ele cresce sozinho)
    dpr = Math.min(2, devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    // a barra ocupa a largura (com folga nas pontas) e fica no meio da altura
    esc = Math.min((w * 0.94) / LARGURA, (h * 0.8) / ALTURA);
    ox = (w - LARGURA * esc) / 2; oy = (h - ALTURA * esc) / 2;
    if (!rodando) desenhar(performance.now());
  }

  let inicio = null, rodando = false, visivel = false, mouse = null;
  const tamanho = () => Math.max(1.3, passo * esc * 0.62);

  function desenhar(agora) {
    const t = inicio === null ? 0 : (agora - inicio) / 1000;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const s = tamanho(), cx = w / 2, cy = h / 2;
    let andando = false;
    for (const p of parts) {
      const tx = ox + p.x * esc, ty = oy + p.y * esc;
      let x, y, alfa, pr = 1;
      if (reduzido) { x = tx; y = ty; alfa = 1; }
      else {
        pr = limita((t - p.atraso) / p.dura, 0, 1);
        if (pr < 1) andando = true;
        const e = easeSai(pr);
        // da bolinha até o lugar, com o caminho curvado (perpendicular ao trajeto) que some na chegada
        const bx = cx + p.ox, by = cy + p.oy + (inicio === null ? 0 : Math.sin(t * 9 + p.fase) * 0.6 * (1 - e));
        const vx = tx - bx, vy = ty - by, len = Math.hypot(vx, vy) || 1;
        const curva = Math.sin(Math.PI * e) * p.curva;
        x = bx + vx * e + (-vy / len) * curva;
        y = by + vy * e + (vx / len) * curva;
        // montada: treme de leve e desvia do mouse
        if (pr >= 1) {
          x += Math.sin(t * 1.3 + p.fase) * 0.35; y += Math.cos(t * 1.1 + p.fase) * 0.35;
          if (mouse) {
            const mx = tx - mouse.x, my = ty - mouse.y, d = Math.hypot(mx, my), raio = 56;
            if (d < raio) { const f = (1 - d / raio) * 1.6; p.vx += (mx / (d || 1)) * f; p.vy += (my / (d || 1)) * f; }
          }
          p.vx = (p.vx - p.dx * 0.08) * 0.86; p.vy = (p.vy - p.dy * 0.08) * 0.86;
          p.dx += p.vx; p.dy += p.vy;
          x += p.dx; y += p.dy;
        }
        alfa = 0.35 + 0.65 * e;
      }
      ctx.globalAlpha = alfa;
      ctx.fillStyle = pr < 0.6 ? '#3a3a3e' : p.cor;   // escura até perto de chegar; aí ganha a cor do desenho
      ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
    ctx.globalAlpha = 1;
    return andando;
  }

  function quadro(agora) {
    if (!visivel) { rodando = false; return; }
    desenhar(agora);
    requestAnimationFrame(quadro);
  }
  function ligar() {
    if (rodando || reduzido || inicio === null) return;
    rodando = true;
    requestAnimationFrame(quadro);
  }

  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) ligar(); }).observe(caixa);
  new ResizeObserver(medir).observe(caixa);
  medir();

  if (!reduzido && matchMedia('(hover: hover)').matches) {
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    canvas.parentElement.addEventListener('pointerleave', () => { mouse = null; });
  }

  return {
    // chamado depois da abertura do hero: a bolinha aparece e, logo em seguida, se abre
    comecar(atraso = 900) {
      if (reduzido) { inicio = 0; desenhar(0); return; }
      setTimeout(() => { inicio = performance.now(); ligar(); }, atraso);
    },
  };
}
