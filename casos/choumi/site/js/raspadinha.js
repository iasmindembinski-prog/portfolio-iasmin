/* Cupom de raspar. Troque o código em index.html (id="codigo"). */
{
  const $ = (id) => document.getElementById(id);
  const bil = $('bilhete'),
    fo = $('folha'),
    c = fo.getContext('2d', { willReadFrequently: true }),
    fa = $('farelo'),
    f = fa.getContext('2d'),
    moeda = $('moeda');
  const calmo = matchMedia('(prefers-reduced-motion:reduce)');
  let W = 0,
    H = 0,
    d = 1,
    ant = null,
    aberto = false,
    mexeu = false,
    conta = 0,
    graos = [],
    roda = false;

  function folha() {
    // papel dourado com letras e instrução
    if (aberto || mexeu) return;
    W = fo.clientWidth;
    H = fo.clientHeight;
    if (!W) return;
    d = Math.min(devicePixelRatio || 1, 2);
    fo.width = W * d;
    fo.height = H * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    const g = c.createLinearGradient(0, 0, W, H);
    [
      ['#E9B949', 0],
      ['#FBE7A1', 0.28],
      ['#D99A2B', 0.5],
      ['#F9DE8C', 0.72],
      ['#C98A22', 1],
    ].forEach(([k, p]) => g.addColorStop(p, k));
    c.fillStyle = g;
    c.fillRect(0, 0, W, H);
    c.save();
    c.translate(W / 2, H / 2);
    c.rotate(-0.28);
    c.fillStyle = '#8B262622';
    c.font = '700 26px DynaPuff,system-ui';
    c.textAlign = 'center';
    for (let y = -H; y < H; y += 40)
      for (let x = -W; x < W; x += 128) c.fillText('choumi', x + ((y / 40) % 2 ? 64 : 0), y);
    c.restore();
    for (let i = 0; i < (W * H) / 90; i++) {
      c.fillStyle = i % 2 ? '#ffffff40' : '#7a4a0826';
      c.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
    }
  }
  function risca(x, y) {
    const a = ant || [x, y];
    c.globalCompositeOperation = 'destination-out';
    c.lineCap = c.lineJoin = 'round';
    c.lineWidth = Math.max(40, W * 0.115);
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(x + 0.01, y);
    c.stroke();
    c.globalCompositeOperation = 'source-over';
    const v = Math.hypot(x - a[0], y - a[1]);
    ant = [x, y];
    if (!calmo.matches) for (let i = 0; i < Math.min(7, v / 4); i++) solta(x, y, 1);
    if (++conta % 6 === 0 && raspado() > 0.5) abre();
  }
  function raspado() {
    // quanto da parte central já saiu
    const x0 = (W * 0.12 * d) | 0,
      y0 = (H * 0.2 * d) | 0,
      w = (W * 0.76 * d) | 0,
      h = (H * 0.6 * d) | 0,
      q = c.getImageData(x0, y0, w, h).data;
    let n = 0,
      t = 0;
    for (let i = 3; i < q.length; i += 4 * 37) {
      t++;
      if (q[i] < 90) n++;
    }
    return n / t;
  }
  /* farelos dourados ao raspar e confete ao abrir */
  function solta(x, y, k, festa) {
    graos.push({
      x: x + W * 0.1,
      y: y + H * 0.2,
      vx: (Math.random() - 0.5) * (festa ? 620 : 150),
      vy: festa ? -Math.random() * 560 - 80 : -Math.random() * 110,
      r: Math.random() * 6,
      t: festa ? 5 + Math.random() * 7 : 2 + Math.random() * 4,
      cor: festa
        ? ['#F7A1B4', '#8B2626', '#F3EFEA', '#4FA04A', '#E9B949'][(Math.random() * 5) | 0]
        : ['#E9B949', '#C98A22', '#FBE7A1'][(Math.random() * 3) | 0],
    });
    if (!roda) {
      roda = true;
      tempo = performance.now();
      fa.width = fa.clientWidth;
      fa.height = fa.clientHeight;
      requestAnimationFrame(cai);
    }
  }
  let tempo = 0;
  function cai(t) {
    const s = Math.min(0.04, (t - tempo) / 1000);
    tempo = t;
    f.clearRect(0, 0, fa.width, fa.height);
    graos = graos.filter((q) => q.y < fa.height + 10);
    for (const q of graos) {
      q.vy += 900 * s;
      q.x += q.vx * s;
      q.y += q.vy * s;
      q.r += 7 * s;
      f.save();
      f.translate(q.x, q.y);
      f.rotate(q.r);
      f.fillStyle = q.cor;
      f.fillRect(-q.t / 2, -q.t / 3, q.t, q.t * 0.66 * Math.abs(Math.cos(q.r)) + 0.8);
      f.restore();
    }
    if (graos.length) requestAnimationFrame(cai);
    else roda = false;
  }
  function abre() {
    if (aberto) return;
    aberto = true;
    bil.classList.add('aberto', 'mexeu');
    $('raspa-dica').textContent = 'Achou! São 10% de desconto na Prozis. Copie o código e use na sua compra.';
    $('raspa-ver').hidden = true;
    $('raspa-st').textContent = 'Código revelado: ' + $('codigo').textContent;
    if (!calmo.matches) for (let i = 0; i < 90; i++) solta(W / 2 + (Math.random() - 0.5) * W * 0.5, H * 0.5, 1, true);
  }
  const pos = (e) => [e.offsetX, e.offsetY],
    leva = ([x, y]) => {
      moeda.style.transform = `translate(${x - 38}px,${y - 38}px) rotate(${Math.sin(x / 16) * 16}deg)`;
    };
  let desce = false;
  fo.addEventListener('pointerdown', (e) => {
    if (aberto) return;
    mexeu = desce = true;
    bil.classList.add('mexeu');
    moeda.classList.add('segue');
    fo.setPointerCapture(e.pointerId);
    ant = null;
    leva(pos(e));
    risca(...pos(e));
  });
  fo.addEventListener('pointermove', (e) => {
    if (!desce || aberto) return;
    for (const q of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) risca(...pos(q));
    leva(pos(e));
  });
  for (const n of ['pointerup', 'pointercancel'])
    fo.addEventListener(n, () => {
      desce = false;
      ant = null;
      moeda.classList.remove('segue');
      if (!aberto && raspado() > 0.38) abre();
    });
  $('raspa-ver').addEventListener('click', () => {
    abre();
    $('copiar').focus({ preventScroll: true });
  });
  $('copiar').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('codigo').textContent);
      b.textContent = 'Copiado';
    } catch {
      getSelection().selectAllChildren($('codigo'));
      b.textContent = 'Selecionado: copie';
    }
    setTimeout(() => (b.textContent = 'Copiar código'), 2500);
  });
  folha();
  addEventListener('resize', folha);
  document.fonts?.load('700 30px DynaPuff').then(folha, () => {});
}
