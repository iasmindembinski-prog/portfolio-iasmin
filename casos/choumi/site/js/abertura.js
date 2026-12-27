/* Abertura: prato giratório, cores, chuva de temperos.
   Troca a cada TEMPO segundos, ao tocar na comida ou no botão. Com o dedo dá para girar e lançar. */
{
  const $ = (id) => document.getElementById(id),
    TEMPO = 10;
  const HERO = [
    // vapor:0 para pratos frios · cor: do que voa do prato
    { img: 'prato', nome: 'frango crocante', fundo: '#3A3D42', letra: '#F7A1B4', cheio: 1, vapor: 1 },
    { img: 'prato-polenta', nome: 'carne & polenta', fundo: '#7A1C1C', letra: '#F5D76E', vapor: 1 },
    { img: 'prato-massa', nome: 'massa & ovo pochê', fundo: '#7A4310', letra: '#F3EFEA', vapor: 1 },
    { img: 'prato-batata', nome: 'batatas recheadas', fundo: '#1F5136', letra: '#F5D76E', vapor: 1 },
    { img: 'prato-milkshake', nome: 'milkshake de brownie', fundo: '#4A2818', letra: '#F7A1B4', vapor: 0 },
  ];
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  const hero = document.querySelector('.hero'),
    nome = document.querySelector('.nome text'),
    mesa = $('mesa'),
    disco = $('disco'),
    im = $('prato-img'),
    onda = $('onda'),
    legenda = $('arco-t');
  const guarda = () =>
    setTimeout(
      () =>
        HERO.slice(1).forEach((p) => {
          new Image().src = `img/${p.img}.webp`;
        }),
      1200,
    ); // os outros pratos vêm depois que a página abriu
  if (document.readyState === 'complete') guarda();
  else addEventListener('load', guarda);
  let n = 0,
    ang = 0,
    vel = 0,
    espera = 0,
    salto = -1,
    pega = null,
    ocupado = false,
    parado = false;

  function reinicia(e, c) {
    e.classList.remove(c);
    void e.offsetWidth;
    e.classList.add(c);
  }
  function trocar(sentido = 1) {
    if (ocupado) return;
    ocupado = true;
    espera = 0;
    n = (n + 1) % HERO.length;
    const p = HERO[n],
      leve = calmo.matches;
    const mostra = () => {
      im.src = `img/${p.img}.webp`;
      disco.classList.toggle('cheio', !!p.cheio);
      $('prato-nome').textContent = p.nome;
      $('fumaca').style.opacity = p.vapor;
      if (!leve) reinicia(legenda, 'entra');
    };
    if (leve) {
      mostra();
      hero.style.backgroundColor = p.fundo;
      nome.style.fill = p.letra;
      ocupado = false;
      return;
    }
    vel = 1250 * sentido;
    salto = 0;
    reinicia(mesa, 'pula');
    const h = hero.getBoundingClientRect(),
      m = mesa.getBoundingClientRect(),
      x = m.left - h.left + m.width / 2,
      y = m.top - h.top + m.height / 2;
    explode(x, y, m.width * 0.3);
    setTimeout(() => {
      // no auge do giro: muda o prato e a cor se espalha a partir dele
      mostra();
      nome.style.fill = p.letra;
      onda.style.background = p.fundo;
      const a = onda.animate(
        [
          { clipPath: `circle(${m.width * 0.3}px at ${x}px ${y}px)` },
          { clipPath: `circle(${Math.hypot(h.width, h.height)}px at ${x}px ${y}px)` },
        ],
        { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)' },
      );
      a.onfinish = a.oncancel = () => {
        hero.style.backgroundColor = p.fundo;
        onda.style.background = 'none';
      };
      setTimeout(() => (ocupado = false), 760);
    }, 240);
  }
  $('gira').addEventListener('click', () => trocar());
  $('para').addEventListener('click', (e) => {
    parado = !parado;
    espera = 0;
    e.currentTarget.classList.toggle('parado', parado);
    e.currentTarget.setAttribute('aria-label', parado ? 'Continuar o giro' : 'Pausar o giro');
  });

  /* girar com o dedo; um toque curto troca o prato */
  const graus = (e) => {
    const r = mesa.getBoundingClientRect();
    return (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
  };
  disco.addEventListener('pointerdown', (e) => {
    pega = { g: graus(e), t: e.timeStamp, total: 0 };
    disco.setPointerCapture(e.pointerId);
    vel = 0;
  });
  disco.addEventListener('pointermove', (e) => {
    if (!pega) return;
    const g = graus(e);
    let d = g - pega.g;
    d = ((d + 540) % 360) - 180;
    ang += d;
    pega.total += Math.abs(d);
    vel = vel * 0.6 + (d / Math.max(0.008, (e.timeStamp - pega.t) / 1000)) * 0.4;
    pega.g = g;
    pega.t = e.timeStamp;
    espera = 0;
  });
  disco.addEventListener('pointerup', () => {
    if (!pega) return;
    const curto = pega.total < 6;
    pega = null;
    if (curto) trocar();
    else if (Math.abs(vel) > 520) trocar(Math.sign(vel));
  });
  disco.addEventListener('pointercancel', () => (pega = null));

  /* temperos: chuva leve o tempo todo e explosão na troca */
  const tela = $('chuva'),
    c = tela.getContext('2d'),
    sorte = (a, b) => a + Math.random() * (b - a);
  const novo = () => ({ r: sorte(0, 6), g: sorte(-1.6, 1.6), t: sorte(0.7, 1.7), tipo: (Math.random() * 4) | 0 });
  const chuva = Array.from({ length: 30 }, () => ({
    ...novo(),
    x: Math.random(),
    y: Math.random(),
    v: sorte(0.05, 0.15),
  }));
  let voa = [],
    antes = 0,
    naTela = false;
  function explode(x, y, raio) {
    for (let i = 0; i < 46; i++) {
      const a = sorte(0, Math.PI * 2),
        f = sorte(260, 720);
      voa.push({
        ...novo(),
        x: x + Math.cos(a) * raio,
        y: y + Math.sin(a) * raio,
        vx: Math.cos(a) * f,
        vy: Math.sin(a) * f - 260,
        g: sorte(-9, 9),
        t: sorte(0.8, 2),
      });
    }
  }
  function grao(q, x, y) {
    c.save();
    c.translate(x, y);
    c.rotate(q.r);
    c.scale(q.t, q.t * (0.35 + 0.65 * Math.abs(Math.cos(q.r * 1.7))));
    if (q.tipo === 3) {
      c.fillStyle = '#D5342B';
      c.beginPath();
      c.moveTo(-6, -3);
      c.lineTo(3, -5);
      c.lineTo(6, 2);
      c.lineTo(-2, 5);
      c.fill();
    } else if (q.tipo === 2) {
      c.fillStyle = '#F5D76E';
      c.beginPath();
      c.arc(0, 0, 3, 0, 7);
      c.fill();
    } else {
      c.fillStyle = '#4FA04A';
      c.fillRect(-8, -3, 16, 6);
      c.fillStyle = '#8CCB72';
      c.fillRect(-8, -3, 16, 2);
    }
    c.restore();
  }
  function quadro(t) {
    if (!naTela || calmo.matches) {
      antes = 0;
      return;
    }
    const dt = antes ? Math.min(0.05, (t - antes) / 1000) : 0;
    antes = t;
    // giro: lento sempre, rápido na troca, com atrito
    if (!pega) {
      ang += (vel + (parado ? 0 : 7)) * dt;
      vel *= Math.exp(-dt * 2.5);
    }
    disco.style.transform = `rotate(${(ang + scrollY * 0.09).toFixed(2)}deg)`;
    im.style.filter = Math.abs(vel) > 500 ? `blur(${Math.min(5, (Math.abs(vel) - 500) / 170).toFixed(1)}px)` : '';
    // relógio dos 10 segundos, desenhado em volta do botão
    if (!pega && !parado && scrollY < innerHeight * 0.6) {
      espera += dt;
      if (espera >= TEMPO) trocar();
    }
    $('tempo').style.strokeDasharray = `${Math.min(100, (espera / TEMPO) * 100).toFixed(1)} 100`;
    // as letras do nome fazem onda
    if (salto >= 0) {
      salto += dt;
      const alt = [0, 1, 2, 3, 4, 5].map((i) => {
        const u = (salto - 0.1 - i * 0.07) / 0.55;
        return u > 0 && u < 1 ? -Math.sin(u * Math.PI) * 42 : 0;
      });
      nome.setAttribute('dy', alt.map((v, i) => (v - (alt[i - 1] || 0)).toFixed(1)).join(' '));
      if (salto > 1.2) {
        salto = -1;
        nome.removeAttribute('dy');
      }
    }
    const W = tela.clientWidth,
      H = tela.clientHeight,
      d = Math.min(devicePixelRatio || 1, 2);
    if (tela.width !== Math.round(W * d) || tela.height !== Math.round(H * d)) {
      tela.width = Math.round(W * d);
      tela.height = Math.round(H * d);
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, W, H);
    for (const q of chuva) {
      q.y += q.v * dt;
      q.r += q.g * dt;
      if (q.y > 1.05) {
        q.y = -0.05;
        q.x = Math.random();
      }
      grao(q, q.x * W + Math.sin(q.r) * 14, q.y * H);
    }
    voa = voa.filter((q) => q.y < H + 20);
    for (const q of voa) {
      q.vy += 1100 * dt;
      q.vx *= 0.99;
      q.x += q.vx * dt;
      q.y += q.vy * dt;
      q.r += q.g * dt;
      grao(q, q.x, q.y);
    }
    requestAnimationFrame(quadro);
  }
  const anda = () => {
    if (naTela && !antes) requestAnimationFrame(quadro);
  };
  new IntersectionObserver(([e]) => {
    naTela = e.isIntersecting;
    anda();
  }).observe(hero);
  calmo.addEventListener('change', anda);
}
