/* Só para o portfólio: rola o site sozinho quando ele está dentro da janelinha.
   O portfólio manda mensagens (toca, para, topo, ir, livre). Aberto direto, este arquivo não faz nada. */
if (window.parent !== window) {
  const raiz = document.documentElement;
  const est = document.createElement('style');
  est.textContent = `html{scroll-behavior:auto!important;scrollbar-width:none}html::-webkit-scrollbar{display:none}
    html:not(.livre) .zap-fala{display:none!important}`;
  document.head.append(est);
  // a abertura desenhada do Tessaro cobriria a janelinha a cada visita
  addEventListener('DOMContentLoaded', () => document.getElementById('entra')?.remove());

  let modo = '', raf = 0, y = 0, v = 0, antes = 0, espera = 0, vel = 600, ini = 0, alvo = 0, t0 = 0, dur = 0, sel = '', cena = false, depois = null;
  const fim = () => raiz.scrollHeight - innerHeight;
  const vai = (n) => scrollTo({ top: n, behavior: 'instant' });
  const suave = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const conta = (m) => parent.postMessage({ vitrine: m }, '*');

  function quadro(agora) {
    raf = 0;
    const dt = Math.min(0.05, (agora - antes) / 1000 || 0.016);
    antes = agora;
    if (modo === 'toca') {
      if (agora < espera) return segue();
      if (y >= fim() - 1) {
        // chegou ao fim: olha um pouco, volta ao começo e desce de novo
        espera = agora + 1600;
        modo = 'espera';
        return segue();
      }
      v += (vel - v) * Math.min(1, dt * 2.2); // arranca devagar, sem tranco
      y = Math.min(fim(), y + v * dt);
      vai(y);
    } else if (modo === 'espera') {
      if (agora >= espera) desliza(0, 1500, () => toca(700));
    } else if (modo === 'freia') {
      v *= Math.pow(0.02, dt);
      y += v * dt;
      vai(y);
      if (v < 8) modo = '';
    } else if (modo === 'desliza') {
      // o alvo pode mudar de lugar enquanto as fotos carregam
      if (sel) alvo = lugar(sel);
      const u = Math.min(1, (agora - t0) / dur);
      y = ini + (alvo - ini) * suave(u);
      vai(y);
      if (u === 1) {
        modo = '';
        const f = depois;
        depois = null;
        f && f();
      }
    }
    if (modo) segue();
  }
  const segue = () => (raf ||= requestAnimationFrame(quadro));
  const lugar = (s) => {
    // seções que prendem na tela (cena) começam coladas no topo; as outras, abaixo do menu
    const e = document.querySelector(s);
    if (!e) return 0;
    const topo = document.querySelector('body > header');
    return Math.max(0, Math.min(fim(), e.getBoundingClientRect().top + scrollY - (cena || !topo ? 0 : topo.offsetHeight)));
  };
  function toca(pausa = 0) {
    y = scrollY;
    v = 0;
    sel = '';
    antes = performance.now();
    espera = antes + pausa;
    modo = 'toca';
    segue();
  }
  function desliza(para, ms, f, s = '') {
    ini = y = scrollY;
    alvo = para;
    sel = s;
    dur = ms;
    depois = f;
    antes = t0 = performance.now();
    modo = 'desliza';
    segue();
  }

  addEventListener('message', (e) => {
    const m = e.data;
    if (e.source !== parent || !m || !m.vitrine) return;
    if (m.vel) vel = m.vel;
    if (m.vitrine === 'toca') toca();
    if (m.vitrine === 'para' && modo) {
      depois = null;
      modo = modo === 'toca' ? 'freia' : '';
      if (modo) segue();
    }
    if (m.vitrine === 'topo') desliza(0, 900);
    if (m.vitrine === 'ir') {
      cena = !!m.cena;
      desliza(lugar(m.sel), m.seco ? 1 : 1300, m.anda ? () => {
        // atravessa a seção devagar (é assim que o TM7 se monta)
        const el = document.querySelector(m.sel);
        ini = scrollY;
        setTimeout(() => modo === '' && desliza(ini + el.offsetHeight - innerHeight, m.anda), 500);
      } : () => window.vitrineChega?.(m.sel), m.sel);
    }
    if (m.vitrine === 'livre') raiz.classList.toggle('livre', !!m.on);
  });
  // a pessoa assumiu o controle: a rolagem automática sai do caminho
  for (const ev of ['wheel', 'touchstart', 'pointerdown', 'keydown'])
    addEventListener(ev, () => { if (modo) { modo = ''; depois = null; conta('assumiu'); } }, { passive: true, capture: true });

  const pronto = () => conta('pronto');
  addEventListener('load', async () => {
    if (document.fonts) await document.fonts.ready;
    // se o site tem uma abertura animada (#intro), espera ela acabar para mostrar a janela
    const intro = document.getElementById('intro');
    if (intro) await Promise.race([Promise.all(intro.getAnimations().map((a) => a.finished)).catch(() => {}), new Promise((ok) => setTimeout(ok, 4000))]);
    pronto();
  });
}
