/* Avental que borda as marcas, etapas do acompanhamento e globo do choumiclub */
{
  const $ = (id) => document.getElementById(id),
    calmo = matchMedia('(prefers-reduced-motion:reduce)');

  /* ---------- AVENTAL: a ordem é a mesma dos <article> em index.html ---------- */
  const AVENTAL = ['Sweet Chef', 'Prozis', 'sua marca aqui'],
    SEGUNDOS = 5;
  const t = $('bordado'),
    av = $('avental'),
    fichas = [...$('fichas-m').children];
  $('abas').innerHTML = AVENTAL.map(
    (n, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n[0].toUpperCase() + n.slice(1)}</button>`,
  ).join('');
  const abas = [...$('abas').children];
  let k = 0,
    vez = 0,
    sozinho = true,
    visivel = false,
    relogio = 0;
  function cabe() {
    t.setAttribute('font-size', 62);
    const l = t.getComputedTextLength();
    if (l) t.setAttribute('font-size', Math.min(62, (62 * 166) / l).toFixed(1));
  }
  function veste(i) {
    k = i;
    const v = ++vez;
    abas.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    fichas.forEach((f, j) => f.classList.toggle('on', j === i));
    const poe = () => {
      if (v !== vez) return;
      t.textContent = tr(AVENTAL[i]);
      cabe();
      t.setAttribute('class', calmo.matches ? '' : 'borda');
    };
    if (calmo.matches) return poe();
    t.setAttribute('class', '');
    void t.getBoundingClientRect();
    t.setAttribute('class', 'desfaz');
    setTimeout(poe, 450);
  }
  function agenda() {
    clearInterval(relogio);
    $('abas').classList.remove('conta');
    if (sozinho && visivel && !calmo.matches) {
      void $('abas').offsetWidth;
      $('abas').classList.add('conta');
      relogio = setInterval(() => {
        if (!document.hidden) veste((k + 1) % AVENTAL.length);
      }, SEGUNDOS * 1000);
    }
  }
  $('abas').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      sozinho = false;
      agenda();
      veste(+b.dataset.i);
    }
  });
  av.addEventListener('click', () => {
    agenda();
    av.classList.remove('puxa');
    void av.getBoundingClientRect();
    av.classList.add('puxa');
    setTimeout(() => av.classList.remove('puxa'), 900);
    veste((k + 1) % AVENTAL.length);
  });
  // escolheu uma marca (ou entrou no cartão dela): para de trocar
  $('fichas-m').addEventListener('focusin', () => {
    sozinho = false;
    agenda();
  });
  new IntersectionObserver(
    ([e]) => {
      visivel = e.isIntersecting;
      agenda();
    },
    { threshold: 0.12 },
  ).observe(document.querySelector('.veste'));
  fichas[0].classList.add('on');
  cabe();
  addEventListener('idioma', () => {
    t.textContent = tr(AVENTAL[k]);
    cabe();
  });
  document.fonts?.load('400 40px Caprasimo').then(cabe, () => {});

  /* ---------- ETAPAS: acendem conforme a rolagem ---------- */
  const lis = [...document.querySelectorAll('#passos li')],
    fio = $('fio');
  let etapa = -1,
    pedido = 0;
  function passos() {
    pedido = 0;
    const r = fio.getBoundingClientRect(),
      y = innerHeight * 0.62;
    if (r.bottom < -300 || r.top > innerHeight + 300) return;
    fio.style.setProperty('--p', Math.max(0, Math.min(100, ((y - r.top) / r.height) * 100)).toFixed(1) + '%');
    let a = 0;
    lis.forEach((l, i) => {
      const f = l.getBoundingClientRect().top + 30 < y;
      l.classList.toggle('foi', f);
      if (f) a = i;
    });
    if (a !== etapa) {
      etapa = a;
      const p = $('pratao-ic');
      p.innerHTML = lis[a].querySelector('.ic').innerHTML;
      $('pratao-n').textContent = a + 1;
      p.classList.remove('troca');
      void p.offsetWidth;
      p.classList.add('troca');
    }
  }
  addEventListener('scroll', () => (pedido ||= requestAnimationFrame(passos)), { passive: true });
  addEventListener('resize', passos);
  passos();

  /* ---------- GLOBO DE ESPELHOS ---------- */
  let g = '';
  for (let l = 0; l < 9; l++) {
    const y0 = 32 + l * 12.5,
      m = (y0 + 6 - 88) / 56,
      meia = Math.sqrt(Math.max(0.02, 1 - m * m)) * 56;
    for (let i = 0; i < 9; i++) {
      const x = (a) => 60 + Math.sin((a / 9 - 0.5) * Math.PI) * meia,
        x0 = x(i),
        w = x(i + 1) - x0;
      g += `<rect x="${x0.toFixed(1)}" y="${y0}" width="${Math.max(1, w - 1.2).toFixed(1)}" height="11.300" fill="hsl(${[340, 48, 280, 20][(i * 3 + l * 5) % 4]} 60% ${45 + ((i * 7 + l * 11) % 6) * 8}%)"><animate attributeName="opacity" values="1;.35;1" dur="${(1.4 + ((i * 5 + l * 3) % 7) * 0.35).toFixed(2)}s" begin="-${((i + l) % 5) * 0.4}s" repeatCount="${calmo.matches ? 1 : 'indefinite'}"/></rect>`;
    }
  }
  $('espelhos').innerHTML = `<rect width="120" height="150" fill="#3b1c3f"/>${g}`;

  /* ---------- RODAPÉ: um brilho passa pelo nome e deixa outra cor ---------- */
  const CORES = ['#F7A1B4', '#F5D76E', '#8FE0AE', '#F6A868', '#D8485A'],
    PASSA = 1.7,
    PAUSA = 1.1;
  const pontos = [...$('brilho').children],
    faisca = $('faisca');
  let cor = 0,
    tempo = 0,
    ult = 0,
    nome = false;
  function lustra(ms) {
    if (!nome || calmo.matches) {
      ult = 0;
      return;
    }
    tempo += ult ? Math.min(0.05, (ms - ult) / 1000) : 0;
    ult = ms;
    if (tempo > PASSA + PAUSA) {
      tempo = 0;
      cor = (cor + 1) % CORES.length;
    }
    const u = Math.min(1, tempo / PASSA),
      o = -0.16 + 1.32 * (u * u * (3 - 2 * u)),
      nova = CORES[(cor + 1) % CORES.length];
    [
      [o - 0.13, nova],
      [o - 0.025, '#fff'],
      [o + 0.025, '#fff'],
      [o + 0.1, CORES[cor]],
    ].forEach(([p, c], i) => {
      pontos[i].setAttribute('offset', Math.max(0, Math.min(1, p)).toFixed(3));
      pontos[i].setAttribute('stop-color', c);
    });
    // antes de entrar e depois de sair, a cor fica cheia
    if (o + 0.1 <= 0) pontos.forEach((p) => p.setAttribute('stop-color', CORES[cor]));
    else if (o - 0.13 >= 1) pontos.forEach((p) => p.setAttribute('stop-color', nova));
    const s = u < 1 ? Math.sin(u * Math.PI) * (0.75 + 0.25 * Math.sin(ms / 55)) : 0;
    faisca.setAttribute('opacity', s > 0.05 ? 1 : 0);
    faisca.setAttribute(
      'transform',
      `translate(${(30 + o * 940).toFixed(0)} ${(34 + Math.sin(u * 9) * 12).toFixed(0)}) rotate(${(u * 180).toFixed(0)}) scale(${s.toFixed(2)})`,
    );
    requestAnimationFrame(lustra);
  }
  new IntersectionObserver(([e]) => {
    nome = e.isIntersecting;
    if (nome && !ult) requestAnimationFrame(lustra);
  }).observe(document.querySelector('.insta'));
}
