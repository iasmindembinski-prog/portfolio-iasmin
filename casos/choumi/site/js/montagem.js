/* Montagem do TM7 em 3D conforme a rolagem. Cores, câmera e posição das peças de cada etapa estão em K. */
{
  const $ = (id) => document.getElementById(id),
    raiz = document.documentElement;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)),
    mix = (a, b, t) => a + (b - a) * t,
    suave = (x) => x * x * (3 - 2 * x),
    mv = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  const TELA = [
    { src: 'img/polenta.webp', a: 'Bœuf sauce', b: '& polenta', cx: 0.5, cy: 0.48, l: 0.95 },
    { src: 'img/massa.webp', a: 'Pâtes & œuf', b: 'poché', cx: 0.52, cy: 0.47, l: 0.6 },
    { src: 'img/milkshake.webp', a: 'Milkshake', b: 'brownie', cx: 0.32, cy: 0.47, l: 0.55 },
    { src: 'img/batata.webp', a: 'Pommes de', b: 'terre farcies', cx: 0.46, cy: 0.6, l: 0.58 },
    { src: 'img/frango.webp', a: 'Poulet', b: 'crispy', cx: 0.5, cy: 0.5, l: 0.6 },
  ];
  /* y: altura extra de cada peça [bol, fouet, panier, tampa, varoma, bandeja, tampa da varoma]; FORA = fora da tela
   par: azulejo · tinta: letra pintada · veu: fundo do texto · cor/letra: cores do texto */
  const FORA = 24;
  const K = [
    {
      yaw: -0.46,
      pitch: 0.13,
      t: [8.7, 0.3],
      v: 19.2,
      l: 10,
      s: 0.24,
      y: [1.2, 4.6, 6.4, 6.7, 7.5, 8.1, 8.7],
      sp: 0,
      on: 1,
      led: 0.2,
      va: 0,
      L: [-0.8, 0.5, 0.62],
      go: [-3, 0.4],
      uSol: [2.7, 2.1, 1.5],
      uCeu: [0.46, 0.46, 0.5],
      uLuz: [0.64, 0.61, 0.6],
      uLamp: [0, 0, 0],
      par: [0.86, 0.36, 0.43],
      ban: [0.66, 0.6, 0.55],
      arte: 'choumi',
      tinta: [0.5, 0.04, 0.06],
      ar: [0, 11.5, 15, 7.5],
      veu: [244, 176, 190],
      cor: '#2b0d10',
      letra: '#7A1C1C',
    },
    {
      yaw: 0.2,
      pitch: 0.6,
      t: [1.6, 3.3],
      v: 5.4,
      l: 6.7,
      s: 0.34,
      y: [FORA, FORA, FORA, FORA, FORA, FORA, FORA],
      sp: 7,
      on: 1,
      led: 1,
      va: 0,
      L: [-0.72, 0.62, 0.56],
      go: [-1, 1],
      uSol: [2.6, 2.2, 1.6],
      uCeu: [0.46, 0.48, 0.52],
      uLuz: [0.66, 0.65, 0.63],
      uLamp: [0, 0, 0],
      par: [0.9, 0.62, 0.13],
      ban: [0.86, 0.62, 0.22],
      arte: '',
      tinta: [0.55, 0.05, 0.06],
      ar: [0, 8, 13, 6.5],
      veu: [245, 215, 120],
      cor: '#2b0d10',
      letra: '#7A1C1C',
    },
    {
      yaw: -0.42,
      pitch: 0.92,
      t: [4.4, 0.4],
      v: 7.6,
      l: 6.4,
      s: 0.32,
      y: [0, FORA, FORA, FORA, FORA, FORA, FORA],
      sp: 7,
      on: 1,
      led: 1,
      va: 0,
      L: [0.42, 0.74, 0.6],
      go: [1.2, 1],
      uSol: [2.6, 2.15, 1.6],
      uCeu: [0.44, 0.46, 0.49],
      uLuz: [0.62, 0.61, 0.58],
      uLamp: [0, 0, 0],
      par: [0.2, 0.46, 0.3],
      ban: [0.44, 0.66, 0.5],
      arte: '',
      tinta: [0.95, 0.8, 0.3],
      ar: [0, 8, 13, 6.5],
      veu: [188, 222, 199],
      cor: '#0f2417',
      letra: '#14502f',
    },
    {
      yaw: -0.36,
      pitch: 0.2,
      t: [6.6, 0.3],
      v: 13.4,
      l: 8.6,
      s: 0.27,
      y: [0, 3.4, 5.5, FORA, FORA, FORA, FORA],
      sp: 7,
      on: 1,
      led: 1,
      va: 0,
      L: [-0.62, 0.66, 0.62],
      go: [-1.6, 1.6],
      uSol: [2.8, 2.0, 1.3],
      uCeu: [0.44, 0.44, 0.48],
      uLuz: [0.62, 0.6, 0.57],
      uLamp: [0, 0, 0],
      par: [0.9, 0.36, 0.14],
      ban: [0.72, 0.6, 0.5],
      arte: 'hop    hop',
      tinta: [0.99, 0.86, 0.62],
      ar: [0, 8.6, 15, 7.5],
      veu: [246, 190, 152],
      cor: '#2b0d10',
      letra: '#7A1C1C',
    },
    {
      yaw: -0.3,
      pitch: 0.3,
      t: [8.6, 0],
      v: 9.6,
      l: 9.4,
      s: 0.34,
      y: [0, 0, 0, 0, 0, 1.25, 2.85],
      sp: 7,
      on: 1,
      led: 1,
      va: 1,
      L: [-0.4, 0.92, 0.56],
      go: [2.2, 2.4],
      uSol: [2.5, 2.3, 2.1],
      uCeu: [0.48, 0.5, 0.54],
      uLuz: [0.68, 0.68, 0.68],
      uLamp: [0, 0, 0],
      par: [0.12, 0.36, 0.24],
      ban: [0.6, 0.6, 0.52],
      arte: 'miam',
      tinta: [0.97, 0.55, 0.62],
      ar: [0, 9.6, 15, 7.5],
      veu: [168, 208, 184],
      cor: '#0c2316',
      letra: '#14502f',
    },
    {
      yaw: -0.5,
      pitch: 0.12,
      t: [4.9, 0.6],
      v: 12,
      l: 11,
      s: 0.27,
      y: [0, 0, 0, 0, 0, 0, 0],
      sp: 0,
      on: 1,
      led: 1,
      va: 0.75,
      L: [0.9, 0.3, 0.62],
      go: [6, -4],
      uSol: [0, 0, 0],
      uCeu: [0.05, 0.04, 0.055],
      uLuz: [0.2, 0.17, 0.17],
      uLamp: [1.35, 0.9, 0.55],
      par: [0.52, 0.05, 0.06],
      ban: [0.4, 0.24, 0.2],
      arte: 'choumi',
      tinta: [0.98, 0.52, 0.6],
      ar: [0, 9.9, 15, 7.5],
      veu: [52, 12, 14],
      cor: '#ffffff',
      letra: '#F7A1B4',
    },
  ];
  const PECA = ['cp', 'fp', 'pn', 'tc', 'vr', 'vb', 'vt'],
    N = K.length - 1;
  const QUEDA = [
    [0.1, 0.62],
    [0.1, 0.52],
    [0.26, 0.68],
    [0.4, 0.78],
    [0.5, 0.88],
    [0.58, 0.94],
    [0.66, 1],
  ]; // quando cada peça se move entre duas etapas
  const cv = $('tm7'),
    palco = $('palco'),
    sec = $('cena'),
    caps = [...palco.querySelectorAll('.cap')],
    barra = palco.querySelector('.barra');
  let cena = null,
    W = 0,
    H = 0,
    chs = [],
    q = 1,
    arr = 0,
    vel = 0,
    atual = null,
    viva = false,
    preso = false,
    antes = 0,
    lento = 0,
    pega = null,
    arteK = -1;

  /* letra pintada nos azulejos */
  const la = document.createElement('canvas'),
    lc = la.getContext('2d');
  la.width = 1024;
  la.height = 512;
  function letreiro(i) {
    if (i === arteK) return;
    arteK = i;
    lc.fillStyle = '#000';
    lc.fillRect(0, 0, 1024, 512);
    lc.fillStyle = '#fff';
    lc.textAlign = 'center';
    lc.textBaseline = 'middle';
    let t = 330;
    do {
      lc.font = `700 ${t}px DynaPuff,"Arial Rounded MT Bold",system-ui`;
      t -= 8;
    } while (lc.measureText(K[i].arte).width > 960);
    lc.fillText(K[i].arte, 512, 262);
    cena.arte(la);
  }
  function mede() {
    W = palco.clientWidth;
    H = palco.clientHeight;
    chs = caps.map((e) => e.offsetHeight + 40);
    const d = Math.min(devicePixelRatio || 1, 1.75, Math.sqrt((W < 820 ? 1.0e6 : 1.8e6) / (W * H))) * q,
      a = Math.round(W * d),
      b = Math.round(H * d);
    if (cv.width !== a || cv.height !== b) {
      cv.width = a;
      cv.height = b;
    }
  }
  function quadro(pos, t) {
    const i = Math.min(N - 1, Math.floor(pos)),
      r = pos - i,
      a = K[i],
      b = K[i + 1],
      w = suave(lim((r - 0.14) / 0.72)),
      lw = lim(r * 0.7 + w * 0.3),
      m = (k) => mix(a[k], b[k], w),
      luz = (k) => mv(a[k], b[k], lw),
      cel = W < 760;
    const y = { bs: 0 };
    PECA.forEach((p, j) => {
      const A = a.y[j],
        B = b.y[j],
        u = lim((r - QUEDA[j][0]) / (QUEDA[j][1] - QUEDA[j][0]));
      if (B < A) {
        const g =
          u < 0.82 ? 1 - (u / 0.82) ** 2 : (0.012 * Math.sin((Math.PI * (u - 0.82)) / 0.18) * Math.min(A - B, 6)) / 3;
        y[p] = B + (A - B) * g;
      } // cai com peso e assenta
      else y[p] = mix(A, B, u * u);
      if (!calmo.matches && y[p] > 0.5 && y[p] < 12) y[p] += Math.sin(t * 1.1 + j * 1.3) * 0.06;
    });
    const ch = mix(chs[i], chs[i + 1], w),
      livre = H - ch - 20,
      util = cel ? Math.max(0.34, (livre - 10) / H) : 0.88,
      vao = Math.max(m('v') / util, m('l') / (cel ? 0.86 : 0.6) / (W / H));
    const j = pos - i < 0.5 ? i : i + 1;
    letreiro(j);
    const larg = Math.min(
      15,
      ((vao * W) / H) * (1 + (0.4054 * (6.8 + mix(a.t[1], b.t[1], w))) / vao) * (cel ? 0.92 : 0.62),
    ); // a letra cabe na parede visível
    const inc = lim((y.vt - y.vb) / 1.6) * lim((y.vb - y.vr) / 1.2) * lim(1 - Math.abs(pos - 4) * 1.6);
    cena.desenha({
      yaw: m('yaw') + (r < 0.5 ? r : r - 1) * 0.25 + arr,
      pitch: m('pitch'),
      tx: 0,
      ty: mix(a.t[0], b.t[0], w),
      tz: mix(a.t[1], b.t[1], w),
      vao,
      sx: cel ? 0 : m('s'),
      sy: cel ? 1 - (2 * (8 + livre / 2)) / H : -0.02,
      d: y,
      x: { sp: mix(a.sp, b.sp, suave(lim((r - 0.35) / 0.6))) },
      g: { vt: [inc * 0.13, -inc * 0.2], vb: [0, inc * 0.05], fp: [0, 0] },
      on: 1,
      led: m('led'),
      t,
      L: luz('L'),
      go: luz('go'),
      uSol: luz('uSol'),
      uCeu: luz('uCeu'),
      uLuz: luz('uLuz'),
      uLamp: luz('uLamp'),
      uPar: mv(a.par, b.par, w),
      uBan: mv(a.ban, b.ban, w),
      alvoS: 6 + lim(y.cp) * 3,
      raioS: 10.5 + lim(y.cp) * 4,
      folha: 0.8,
      arte: {
        r: [0, K[j].ar[1], larg, larg / 2],
        c: K[j].tinta,
        a: K[j].arte ? lim((0.44 - Math.abs(pos - j)) / 0.16) : 0,
      },
      vapor: calmo.matches ? 0 : m('va') * (i === 4 || i === 3 ? lim(Math.abs(r - 0.5) * 4 - 0.6) : 1),
      vaporEm: [0, pos > 4.5 ? 8.8 : 7.4, 0],
    });
    const st = palco.style;
    st.setProperty('--veu', mv(a.veu, b.veu, w).map(Math.round).join(' '));
    st.setProperty('--cor', K[j].cor);
    st.setProperty('--letra', K[j].letra);
    if (cel) st.setProperty('--ch', ch.toFixed(0) + 'px');
    caps.forEach((e, k) => {
      const o = lim((0.36 - Math.abs(pos - k)) / 0.12);
      e.style.opacity = o;
      e.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      e.style.transform = `translateY(calc(${cel ? 0 : -50}% + ${((1 - o) * (pos < k ? 26 : -26)).toFixed(1)}px))`;
    });
    const n = Math.round((pos / N) * 100);
    $('nivel').style.transform = `scaleY(${n / 100})`;
    $('pct').textContent = n + '%';
    barra.setAttribute('aria-valuenow', n);
  }
  const alvo = () => {
    const base = parseFloat(getComputedStyle(palco).top) || 0;
    return lim(((base - sec.getBoundingClientRect().top) / Math.max(1, (sec.offsetHeight - H) * 0.97)) * N, 0, N);
  };
  function gira(ms) {
    if (!viva || preso || !cena) return;
    requestAnimationFrame(gira);
    const dt = Math.min(100, ms - antes),
      a = alvo();
    antes = ms;
    atual = atual === null ? a : atual + (a - atual) * (1 - Math.exp(-dt / 130));
    if (Math.abs(a - atual) < 1e-4) atual = a;
    if (!pega) {
      arr += vel;
      vel *= 0.93;
      arr *= 0.985;
    }
    if (dt > 32) lento++;
    else lento = Math.max(0, lento - 0.5);
    if (lento > 24 && q > 0.45) {
      q *= 0.82;
      lento = 0;
      mede();
    }
    quadro(atual, (ms / 1000) % 2000);
  }
  function desliga() {
    cena = null;
    raiz.classList.remove('tres');
    caps.forEach((e) => e.removeAttribute('style'));
    palco.removeAttribute('style');
  }
  const temGL = (() => {
    try {
      const g = document.createElement('canvas').getContext('webgl2');
      g?.getExtension('WEBGL_lose_context')?.loseContext();
      return !!g;
    } catch {
      return false;
    }
  })();
  let perto = false;
  function liga() {
    if (cena || calmo.matches || !window.criaTM7 || !temGL) return;
    raiz.classList.add('tres');
    if (!perto) return; // reserva o espaço já; o 3D e as fotos da tela só carregam quando a pessoa se aproxima
    try {
      cena = criaTM7(cv, TELA);
    } catch (e) {
      console.error(e);
    }
    if (!cena) {
      desliga();
      return;
    }
    mede();
    atual = null;
    if (viva) {
      antes = performance.now();
      requestAnimationFrame(gira);
    }
  }
  cv.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    desliga();
  });
  cv.addEventListener('pointerdown', (e) => {
    pega = [e.clientX, arr];
    cv.setPointerCapture(e.pointerId);
    vel = 0;
  });
  cv.addEventListener('pointermove', (e) => {
    if (pega) {
      const n = pega[1] + (e.clientX - pega[0]) * 0.008;
      vel = lim(n - arr, -0.06, 0.06);
      arr = n;
    }
  });
  for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => (pega = null));
  addEventListener('resize', () => cena && mede());
  calmo.addEventListener('change', () => (calmo.matches ? desliga() : liga()));
  document.fonts?.load('700 40px DynaPuff').then(
    () => {
      arteK = -1;
      if (cena) mede();
    },
    () => {},
  );
  document.fonts?.ready.then(() => cena && mede());
  new IntersectionObserver(
    ([x]) => {
      const era = viva;
      viva = x.isIntersecting;
      if (viva && !era && cena) {
        antes = performance.now();
        requestAnimationFrame(gira);
      }
    },
    { rootMargin: '150px' },
  ).observe(sec);
  const chega = new IntersectionObserver(
    ([x]) => {
      if (x.isIntersecting) {
        chega.disconnect();
        perto = true;
        liga();
      }
    },
    { rootMargin: '250% 0px' },
  );
  chega.observe(sec);
  liga();
  window.TM7 = {
    ir(p, t = 1) {
      perto = true;
      liga();
      preso = true;
      mede();
      quadro(p, t);
    },
    solta() {
      preso = false;
      requestAnimationFrame(gira);
    },
  };
}
