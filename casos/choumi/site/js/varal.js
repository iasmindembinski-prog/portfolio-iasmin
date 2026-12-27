/* Varal de avaliações: anda sozinho, para ao toque, e as setas passam um cartão */
{
  const $ = (id) => document.getElementById(id);
  /* [título, trecho, mês, foto e descrição da foto (opcional)]. Só mensagens reais, sem nome de cliente. As traduções estão em idiomas.js */
  const CARTAS = [
    [
      'Entrega rápida',
      'Recebi o TM7, muito obrigada! […] Foi super rápido, estou muito contente.',
      'agosto',
      'cliente-varoma',
      'TM7 com o Varoma montado na cozinha de uma cliente',
    ],
    [
      'Tarde entre amigas',
      'Fiquei tão contente de ter ido! O clima estava ótimo, parecia uma tarde entre amigas. Muito obrigada pela acolhida e pela paciência com todas as minhas perguntas.',
      'novembro',
    ],
    [
      'Ratatouille de geladeira',
      'Fiz a ratatouille, tinha um monte de abobrinha e berinjela começando a estragar. Deu para fazer uma boa porção e congelar.',
      'setembro',
    ],
    [
      'Acompanhamento no ponto',
      'A oficina foi mais que completa, você soube responder a todas as minhas perguntas […] o acompanhamento que você dá às suas clientes é simplesmente perfeito.',
      'outubro',
    ],
    [
      'Caixa aberta em família',
      'Minha mãe recebeu o Thermomix dela, abrimos a caixa juntas esta tarde e ela está muito contente! Muito obrigada.',
      'setembro',
      'cliente-mae',
      'TM7 ligando pela primeira vez na casa de uma cliente',
    ],
    [
      'Provar antes de decidir',
      'Eu hesitava há muito tempo sobre o Thermomix, mas testar eu mesma me ajudou muito a me imaginar com ele.',
      'novembro',
    ],
    [
      'Escolha sem arrependimento',
      'Estou muito contente de ter escolhido você como conselheira, não me arrependo nem um pouco da minha escolha!',
      'setembro',
    ],
    [
      'Mesa cheia',
      'Achei que faríamos duas ou três receitas, não esperava cozinhar tanta coisa com o TM7! […] Foi uma delícia do começo ao fim.',
      'novembro',
    ],
    [
      'Chegou voando',
      'A velocidade com que chegou aqui em casa!',
      'setembro',
      'cliente-vitesse',
      'TM7 recém-chegado, com os acessórios ainda na bancada',
    ],
    [
      'Todos os modos',
      'Sinceramente, a oficina foi ótima. Graças a você pude descobrir todos os modos, os acessórios. Você é super gentil, atenciosa e explica muito bem.',
      'outubro',
    ],
    [
      'Tudo em um',
      'É meu primeiro apartamento, não tenho o espaço que tinha na casa dos meus pais para os meus 7 ou 8 aparelhos […] então aqui, tudo em um, magnífico.',
      'setembro',
    ],
    ['Do zero', 'Foi muito claro e, sinceramente, aprendi muito, eu que nunca tinha usado um TM7 antes.', 'setembro'],
    [
      'Explicação sem grumos',
      'Muito detalhado e super fluido, você domina o assunto, não se perde em mil direções, então é agradável.',
      'outubro',
    ],
    [
      'Para mãe e filha',
      'Você dedicou tempo para nos apresentar cada função do TM7 com muito carinho e atenção, estou muito feliz com a minha compra.',
      'setembro',
    ],
  ];
  const v = $('varal'),
    calmo = matchMedia('(prefers-reduced-motion:reduce)'),
    COR = ['#8B2626', '#2E7D57', '#C2571B', '#B8860B'];
  const carta = ([t, q, m, f, d], i, copia) =>
    `<li class="pendura${f ? ' com-foto' : ''}"${copia ? ' aria-hidden="true"' : ''} style="--k:${COR[i % 4]};--g:${[-2, 1.4, -1, 2.2, -1.7][i % 5]}deg;--a:${-((i * 0.7) % 4)}s"><article class="ficha-r"><i class="pregador" aria-hidden="true"></i><header><small>Receita</small><h3>${t}</h3></header>${f ? `<button class="foto-c" type="button" data-f="${f}"${copia ? ' tabindex="-1"' : ''} aria-label="Ver a foto maior"><img src="img/${f}.webp" width="144" height="183" alt="${d}" loading="lazy" draggable="false"></button>` : ''}<h4>Modo de preparo</h4><blockquote>${q}</blockquote><footer><span>Trecho traduzido do francês</span><b>${m}</b></footer></article></li>`;
  v.innerHTML = CARTAS.map((c, i) => carta(c, i)).join('') + CARTAS.map((c, i) => carta(c, i, 1)).join('');
  const passo = () => v.children[1].offsetLeft - v.children[0].offsetLeft,
    meia = () => passo() * CARTAS.length;
  let x = 0,
    visivel = false,
    solto = true,
    espera = 0,
    antes = 0,
    alvo = null,
    meu = 0;
  function anda(t) {
    if (!visivel) {
      antes = 0;
      return;
    }
    requestAnimationFrame(anda);
    const dt = antes ? Math.min(0.05, (t - antes) / 1000) : 0;
    antes = t;
    if (Math.abs(v.scrollLeft - meu) > 2) {
      x = v.scrollLeft;
      alvo = null;
      espera = t + 3500;
    } // a pessoa rolou com o dedo
    if (alvo !== null) {
      x += (alvo - x) * (1 - Math.exp(-dt * 7));
      if (Math.abs(alvo - x) < 0.6) {
        x = alvo;
        alvo = null;
      }
    } else if (solto && t > espera && !calmo.matches) x += 34 * dt;
    const M = meia();
    if (x >= M) {
      x -= M;
      if (alvo !== null) alvo -= M;
    } else if (x < 0) {
      x += M;
      if (alvo !== null) alvo += M;
    }
    v.scrollLeft = x;
    meu = v.scrollLeft;
  }
  const vai = (d) => {
    const p = passo();
    espera = performance.now() + 6000;
    alvo = (Math.round((alvo ?? x) / p) + d) * p;
  };
  $('v-antes').addEventListener('click', () => vai(-1));
  $('v-depois').addEventListener('click', () => vai(1));
  $('v-pausa').addEventListener('click', (e) => {
    solto = !solto;
    espera = 0;
    e.currentTarget.classList.toggle('parado', !solto);
    e.currentTarget.setAttribute('aria-label', solto ? 'Pausar o varal' : 'Continuar o varal');
  });
  v.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) {
      e.preventDefault();
      vai(d);
    }
  });
  v.addEventListener('pointerdown', () => (espera = Infinity));
  for (const n of ['pointerup', 'pointercancel', 'touchend'])
    addEventListener(n, () => {
      if (espera === Infinity) espera = performance.now() + 3000;
    });
  v.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') espera = Infinity;
  });
  v.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') espera = performance.now() + 600;
  });
  new IntersectionObserver(([e]) => {
    const era = visivel;
    visivel = e.isIntersecting;
    if (visivel && !era) requestAnimationFrame(anda);
  }).observe(v);

  /* foto da cliente em tamanho grande */
  const zoom = $('zoom');
  v.addEventListener('click', (e) => {
    const b = e.target.closest('.foto-c');
    if (!b) return;
    const i = zoom.querySelector('img'),
      o = b.firstElementChild;
    i.src = o.src;
    i.alt = o.alt;
    zoom.showModal();
  });
  zoom.addEventListener('click', () => zoom.close());

  /* ---------- WHATSAPP: confira o número (com o código do país, só dígitos) ---------- */
  const ZAP = '33681524004';
  const zap = () =>
    ($('zap').href =
      `https://wa.me/${ZAP}?text=${encodeURIComponent(tr('Oi, Choumi! Vim pelo seu site e quero saber mais sobre o TM7.'))}`);
  zap();
  addEventListener('idioma', zap);
  const fala = () => {
    if (scrollY < innerHeight * 0.9) return;
    removeEventListener('scroll', fala);
    $('zap').classList.add('fala');
    setTimeout(() => $('zap').classList.remove('fala'), 6000);
  }; // o balão aparece uma vez, depois da abertura
  addEventListener('scroll', fala, { passive: true });

  /* ---------- MENU DO CELULAR: a mesa posta ---------- */
  const m = $('mesa-menu'),
    fecha = () => {
      if (!m.open || m.classList.contains('sai')) return;
      m.classList.add('sai');
      setTimeout(
        () => {
          m.close();
          m.classList.remove('sai');
        },
        calmo.matches ? 0 : 240,
      );
    };
  $('abre-menu').addEventListener('click', () => {
    m.showModal();
    $('abre-menu').setAttribute('aria-expanded', 'true');
  });
  m.addEventListener('close', () => $('abre-menu').setAttribute('aria-expanded', 'false'));
  m.addEventListener('cancel', (e) => {
    e.preventDefault();
    fecha();
  });
  m.addEventListener('click', (e) => {
    if (e.target === m || e.target.closest('.m-fecha')) fecha();
    else if (e.target.closest('a')) {
      m.close();
    }
  });
  matchMedia('(min-width:1080px)').addEventListener('change', (e) => e.matches && m.open && m.close());
}
