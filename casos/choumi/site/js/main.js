{
  const $ = (id) => document.getElementById(id);

  const semMov = matchMedia('(prefers-reduced-motion:reduce)');

  /* ---------- RECEITAS: edite, acrescente ou apague linhas aqui ---------- */
  const PRATOS = [
    {
      img: 'polenta',
      tipo: 'carnes',
      nome: 'Carne com polenta cremosa',
      alt: 'Carne fatiada com molho sobre polenta cremosa e brotos verdes',
      ing: ['Carne fatiada', 'Polenta cremosa', 'Molho para carne', 'Brotos de ervilha'],
      dica: 'Faça a polenta por último. Ela engrossa rápido fora do fogo.',
    },
    {
      img: 'frango',
      tipo: 'carnes',
      nome: 'Frango crocante com batatas',
      alt: 'Tigela com frango empanado glaceado, batatas com ervas e molho branco',
      ing: ['Tiras de frango empanadas', 'Molho glaceado', 'Batatas com ervas', 'Molho branco cremoso', 'Cebolinha'],
      dica: 'Passe o frango no molho só na hora de servir. A casquinha continua crocante.',
    },
    {
      img: 'steak',
      tipo: 'carnes',
      views: '3,4 mi',
      nome: 'Steak com molho de chalota',
      alt: 'Steak fatiado com batatinhas laminadas e creme de ervas',
      ing: ['Steak fatiado', 'Molho de chalota', 'Batatinhas douradas', 'Creme de ervas'],
      dica: 'Deixe a carne descansar alguns minutos antes de fatiar, para manter o suco.',
    },
    {
      img: 'salmao',
      tipo: 'mar',
      views: '640 mil',
      nome: 'Salmão crispy com mel e alho',
      alt: 'Tigela com salmão glaceado, milho, abobrinha e arroz',
      ing: ['Salmão em cubos', 'Molho de mel e alho', 'Arroz branco', 'Milho grelhado', 'Abobrinha', 'Limão'],
      dica: 'Seque bem o salmão com papel antes de dourar.',
    },
    {
      img: 'massa',
      largo: 1,
      tipo: 'massas',
      nome: 'Massa cremosa com ovo pochê',
      alt: 'Tigela de massa cremosa com ovo pochê e flocos de pimenta',
      ing: ['Massa curta', 'Molho cremoso com ervas', 'Frango em pedaços', 'Ovo pochê', 'Óleo e flocos de pimenta'],
      dica: 'Guarde um pouco da água do cozimento para soltar o molho no final.',
    },
    {
      img: 'rolls',
      tipo: 'doces',
      views: '1,4 mi',
      nome: 'Cinnamon rolls',
      alt: 'Assadeira de cinnamon rolls ao lado de uma tigela de creme',
      ing: ['Massa fermentada', 'Recheio de canela', 'Creme de cobertura', 'Biscoito speculoos'],
      dica: 'Corte os rolinhos com um fio, sem amassar a massa.',
    },
    {
      img: 'camarao',
      tipo: 'massas mar',
      views: '189 mil',
      nome: 'Massa com camarão',
      alt: 'Travessa de massa com camarões, salsinha e limão',
      ing: ['Massa', 'Camarões', 'Molho de tomate', 'Salsinha', 'Limão'],
      dica: 'Junte o camarão por último. Ele cozinha em poucos minutos.',
    },
    {
      img: 'batata',
      largo: 1,
      tipo: 'carnes',
      nome: 'Batatas recheadas',
      alt: 'Batatas recheadas com carne desfiada, queijo derretido e molho branco',
      ing: [
        'Batatas assadas inteiras',
        'Carne desfiada',
        'Queijo derretido',
        'Molho branco',
        'Cebolinha e pimenta',
        'Molho de tomate com coentro',
      ],
      dica: 'Fure as batatas antes de assar, para o vapor sair.',
    },
    {
      img: 'cannelloni',
      tipo: 'massas carnes',
      views: '171 mil',
      nome: 'Cannelloni de frango',
      alt: 'Cannelloni gratinado com salada de tomate',
      ing: ['Cannelloni', 'Recheio de frango', 'Béchamel feito no TM7', 'Queijo gratinado', 'Salada verde com tomate'],
      dica: 'Espere 10 minutos depois do forno. O recheio firma e o corte sai limpo.',
    },
    {
      img: 'pastilla',
      tipo: 'mar',
      views: '118 mil',
      nome: 'Pastilla marroquina',
      alt: 'Pastilla dourada de frutos do mar sobre folhas de alface',
      ing: ['Massa fina e folhada', 'Frutos do mar', 'Limão e limão-siciliano', 'Folhas verdes', 'Flores para decorar'],
      dica: 'Mantenha as folhas de massa cobertas com um pano úmido enquanto monta.',
    },
    {
      img: 'milkshake',
      largo: 1,
      tipo: 'doces',
      nome: 'Milkshake de brownie',
      alt: 'Três copos de milkshake cobertos com brownie, chantilly e caramelo',
      ing: ['Milkshake cremoso', 'Brownie', 'Chantilly', 'Calda de caramelo', 'Nozes-pecã'],
      dica: 'Gele os copos antes. O milkshake demora mais para derreter.',
    },
    {
      img: 'carrot',
      tipo: 'doces',
      views: '194 mil',
      nome: 'Carrot cake no vapor',
      alt: 'Bolo de cenoura com cobertura, nozes-pecã e pistache',
      ing: ['Bolo de cenoura', 'Cobertura cremosa', 'Nozes-pecã', 'Pistache', 'Calda'],
      dica: 'Só cubra o bolo depois de frio.',
    },
    {
      img: 'fatiado',
      tipo: 'carnes',
      views: '496 mil',
      nome: 'Carne com molho de cogumelos',
      alt: 'Carne fatiada ao lado de uma frigideira de molho de cogumelos',
      ing: ['Carne fatiada', 'Molho cremoso de cogumelos', 'Cebolinha', 'Flor de sal'],
      dica: 'Doure os cogumelos sem encher demais a frigideira.',
    },
  ];
  const FILTROS = [
    ['todos', 'Todas'],
    ['carnes', 'Carnes'],
    ['massas', 'Massas'],
    ['mar', 'Peixes e mar'],
    ['doces', 'Doces'],
  ];

  $('grade').innerHTML = PRATOS.map(
    (p, i) => `<button class="card${p.largo ? ' largo' : ''}" type="button" data-i="${i}">
  <img src="img/${p.img}.webp" alt="${p.alt}" width="355" height="444" loading="lazy" decoding="async"><span>${p.nome}${p.views ? `<small>${p.views} de visualizações</small>` : ''}</span></button>`,
  ).join('');
  const cards = [...document.querySelectorAll('.card')];

  const caixa = document.querySelector('.filtros');
  caixa.innerHTML = FILTROS.map(
    ([k, n], i) => `<button type="button" data-f="${k}" aria-pressed="${!i}">${n}</button>`,
  ).join('');
  caixa.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    for (const x of caixa.children) x.setAttribute('aria-pressed', x === b);
    let n = 0;
    cards.forEach((c, i) => {
      const v = b.dataset.f === 'todos' || PRATOS[i].tipo.split(' ').includes(b.dataset.f);
      c.hidden = !v;
      c.style.display = v ? '' : 'none';
      n += v;
    });
    $('contagem').textContent = n + ' receitas';
  });

  document.querySelectorAll('[data-ir]').forEach((b) =>
    b.addEventListener('click', () => {
      caixa.querySelector(`[data-f=${b.dataset.ir}]`).click();
      $('receitas').scrollIntoView();
    }),
  );

  /* ---------- MURAL ---------- */
  const MURAL = [
    ['bast-tm7', 'Mise en place com o TM7', '101 mil'],
    ['reel-steakfrites', 'Steak com fritas e cogumelos', '72,2 mil'],
    ['reel-redvelvet', 'Red velvet com framboesa', '32,2 mil'],
    ['reel-cesar', 'Salada de massa César', '49 mil'],
    ['bast-bolo', 'Bolo decorado', '36,8 mil'],
    ['reel-crevettes', 'Camarões na frigideira', '50,1 mil'],
    ['reel-cannelloni', 'Cannelloni gratinado', '108 mil'],
    ['bast-abacaxi', 'Abacaxi recheado em preparo', '38,7 mil'],
  ];
  $('mural').innerHTML = MURAL.map(
    ([i, n, v]) =>
      `<figure><img src="img/${i}.webp" alt="" width="330" height="440" loading="lazy"><figcaption>${n}<br>${v} visualizações</figcaption></figure>`,
  ).join('');

  /* ---------- BOTÃO FIXO: só aparece no bloco do TM7 ---------- */
  const vis = new Set();
  const olho = new IntersectionObserver(
    (es) => {
      for (const e of es) e.isIntersecting ? vis.add(e.target) : vis.delete(e.target);
      $('fixo').classList.toggle('on', vis.size > 0);
    },
    { rootMargin: '-90px 0px -45% 0px' },
  );
  document.querySelectorAll('.oferta,.suivi,.faq').forEach((x) => olho.observe(x));

  /* ---------- JANELA DA RECEITA ---------- */
  const jan = $('janela');
  $('grade').addEventListener('click', (e) => {
    const c = e.target.closest('.card');
    if (!c) return;
    const p = PRATOS[c.dataset.i];
    $('j-img').src = `img/${p.img}.webp`;
    $('j-img').alt = p.alt;
    $('j-nome').textContent = p.nome;
    $('j-views').textContent = p.views ? p.views + ' de visualizações no Instagram' : '';
    $('j-ing').innerHTML = p.ing.map((x) => `<li>${x}</li>`).join('');
    $('j-dica').textContent = p.dica;
    jan.showModal();
    jan.scrollTop = 0;
  });
  jan.addEventListener('click', (e) => {
    if (e.target === jan || e.target.closest('.fechar')) jan.close();
  });

  /* ---------- PEÇAS DO PACK ---------- */
  const PECAS = [
    // imagem, nome, texto, cor do cartão
    [
      'base',
      'La base TM7',
      'Tela tátil de 10 polegadas, balança integrada e mais de 20 modos, no manual ou na cozinha guiada.',
      '#F7A1B4',
    ],
    ['bol', 'Le bol', 'Sova, mistura, pica, refoga e cozinha todo tipo de preparo.', '#F5D76E'],
    [
      'varoma',
      'Le Varoma',
      'Cozinha no vapor legumes, carnes e peixes. Também faz pães, bolos e iogurtes, conforme a receita.',
      '#A9D3BA',
    ],
    [
      'panier',
      'Le panier cuisson',
      'Para pequenos cozimentos no vapor: arroz, ovos, batatas, legumes. Serve também de escorredor.',
      '#F6BE98',
    ],
    ['fouet', 'Le fouet papillon', 'Para claras em neve, chantilly, cremes, molhos, sorvetes e purês.', '#F7A1B4'],
    ['spatule', 'La spatule', 'Raspa as laterais, mistura e ajuda a retirar o panier e as massas do bol.', '#F5D76E'],
  ];
  $('pecas').innerHTML = PECAS.map(
    ([k, n, t, c], i) =>
      `<article class="dobra${i ? '' : ' on'}" style="--c:${c};--i:${i}"><img src="img/peca-${k}.webp" alt="" loading="lazy" width="1000" height="1000"><h4><button type="button" aria-expanded="${!i}" aria-controls="dobra-${i}"><span>${n}</span></button></h4><div class="dobra-t" id="dobra-${i}"><b aria-hidden="true">${n}</b><p>${t}</p></div></article>`,
  ).join('');
  {
    // sanfona: presa na tela, abre um cartão por vez conforme a rolagem. Tocar num cartão leva até ele.
    const trilho = $('fichas'),
      dobras = [...$('pecas').children],
      N = dobras.length;
    let atual = 0,
      pede = 0;
    const abre = (i) => {
      if (i === atual) return;
      atual = i;
      dobras.forEach((x, k) => {
        x.classList.toggle('on', k === i);
        x.querySelector('button').setAttribute('aria-expanded', k === i);
      });
    };
    const presa = () => trilho.classList.contains('presa');
    const medida = () => {
      const t = parseFloat(getComputedStyle(trilho.firstElementChild).top) || 0;
      return [
        trilho.getBoundingClientRect().top - t,
        Math.max(1, trilho.offsetHeight - trilho.firstElementChild.offsetHeight),
      ];
    };
    const segue = () => {
      pede = 0;
      if (!presa()) return;
      const [y, c] = medida();
      abre(Math.max(0, Math.min(N - 1, Math.floor((-y / c) * N))));
    };
    const vai = (i) => {
      if (!presa()) return abre(i);
      const [y, c] = medida();
      scrollTo({ top: scrollY + y + (c * (i + 0.5)) / N, behavior: 'smooth' });
    };
    const ajusta = () => {
      trilho.classList.toggle('presa', !semMov.matches && innerHeight >= 520);
      segue();
    };
    dobras.forEach((d, i) => {
      d.addEventListener('click', () => vai(i));
      d.addEventListener('keydown', (e) => {
        const s = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (s) {
          e.preventDefault();
          const n = (i + s + N) % N;
          vai(n);
          dobras[n].querySelector('button').focus({ preventScroll: true });
        }
      });
    });
    addEventListener('scroll', () => (pede ||= requestAnimationFrame(segue)), { passive: true });
    addEventListener('resize', ajusta);
    semMov.addEventListener('change', ajusta);
    ajusta();
  }

  /* ---------- ROLAGEM: mural ---------- */
  const lim = (x, a, b) => Math.min(b, Math.max(a, x));
  let pedido = 0;
  function quadro() {
    pedido = 0;
    if (semMov.matches) return;
    const m = $('mural'),
      mt = m.parentElement.getBoundingClientRect();
    if (mt.top < innerHeight && mt.bottom > 0)
      m.style.transform = `translateX(${-Math.max(0, m.scrollWidth - innerWidth + 40) * lim((innerHeight - mt.top) / (innerHeight + mt.height), 0, 1)}px)`;
  }
  addEventListener('scroll', () => (pedido ||= requestAnimationFrame(quadro)), { passive: true });
  quadro();
}
