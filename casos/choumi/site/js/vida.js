/* Fotos que se arrastam e carinho no gato */
{
  const $ = (id) => document.getElementById(id);
  let topo = 5;
  for (const f of document.querySelectorAll('.foto')) {
    let ini = null,
      x = 0,
      y = 0;
    f.addEventListener('pointerdown', (e) => {
      ini = [e.clientX - x, e.clientY - y];
      f.setPointerCapture(e.pointerId);
      f.classList.add('pega');
      f.style.zIndex = ++topo;
    });
    f.addEventListener('pointermove', (e) => {
      if (!ini) return;
      const c = f.parentElement,
        lx = c.clientWidth - f.offsetLeft - f.offsetWidth * 0.6,
        ly = c.clientHeight - f.offsetTop - f.offsetHeight * 0.7;
      x = Math.min(lx, Math.max(-f.offsetLeft - f.offsetWidth * 0.4, e.clientX - ini[0]));
      y = Math.min(ly, Math.max(-f.offsetTop - 20, e.clientY - ini[1]));
      f.style.setProperty('--x', x + 'px');
      f.style.setProperty('--y', y + 'px');
    });
    for (const n of ['pointerup', 'pointercancel'])
      f.addEventListener(n, () => {
        ini = null;
        f.classList.remove('pega');
      });
  }
  const s = $('soneca'),
    FRASES = ['prrrr…', 'prrrrrr…', 'Mais um pouquinho.', 'Agora o jantar.'];
  let n = 0,
    ultimo = 0;
  function cora(x, y) {
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    c.setAttribute('viewBox', '0 0 24 24');
    c.setAttribute('class', 'cora');
    c.innerHTML = '<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 7-10 13z"/>';
    c.style.left = x + 'px';
    c.style.top = y + 'px';
    c.style.setProperty('--dx', Math.random() * 90 - 45 + 'px');
    c.style.setProperty('--dr', Math.random() * 60 - 30 + 'deg');
    s.append(c);
    setTimeout(() => c.remove(), 1500);
  }
  function afaga(x, y) {
    const t = performance.now();
    if (t - ultimo < 90) return;
    ultimo = t;
    cora(x, y);
    if (n++ % 9 === 0) $('ronron').textContent = FRASES[Math.min(FRASES.length - 1, (n / 9) | 0)];
  }
  s.addEventListener('pointermove', (e) => {
    if (e.target.id === 'carinho') return;
    const r = s.getBoundingClientRect();
    afaga(e.clientX - r.left, e.clientY - r.top);
  });
  s.addEventListener('click', (e) => {
    const r = s.getBoundingClientRect();
    if (e.target.id === 'carinho') {
      n = Math.ceil(n / 9) * 9;
      for (let i = 0; i < 7; i++)
        setTimeout(() => {
          ultimo = 0;
          afaga(r.width * (0.4 + Math.random() * 0.35), r.height * (0.3 + Math.random() * 0.35));
        }, i * 110);
    } else afaga(e.clientX - r.left, e.clientY - r.top);
  });
}
