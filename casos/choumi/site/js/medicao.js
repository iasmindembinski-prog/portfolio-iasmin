/* Medição de visitas. Com os dois campos vazios, nada é carregado e nenhum aviso aparece.
   Preencha quando tiver os códigos e libere os endereços em _headers (veja o GUIA.md). O aviso surge depois da primeira interação e as tags só entram com o "Aceitar".
   Antes de preencher, atualize confidentialite.html: hoje ela diz que o site não mede as visitas. */
{
  const META_PIXEL_ID = ''; // [PENDENTE] só números
  const GA_ID = ''; // [PENDENTE] G-XXXXXXX
  const CHAVE = 'choumi-cookies',
    PRAZO = 180 * 864e5; // pergunta de novo depois de 6 meses
  if (META_PIXEL_ID || GA_ID) {
    let ligado = false;
    const le = () => {
      try {
        const g = JSON.parse(localStorage.getItem(CHAVE));
        return g && Date.now() - g[1] < PRAZO ? g[0] : null;
      } catch {
        return null;
      }
    };
    const traz = (u) => {
      const s = document.createElement('script');
      s.async = true;
      s.src = u;
      document.head.append(s);
    };
    const liga = () => {
      if (ligado) return;
      ligado = true;
      if (GA_ID) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
          dataLayer.push(arguments);
        };
        gtag('js', new Date());
        gtag('config', GA_ID);
        traz('https://www.googletagmanager.com/gtag/js?id=' + GA_ID);
      }
      if (META_PIXEL_ID) {
        const f = (window.fbq = function () {
          f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
        });
        window._fbq = f;
        f.push = f;
        f.loaded = true;
        f.version = '2.0';
        f.queue = [];
        traz('https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', META_PIXEL_ID);
        fbq('track', 'PageView');
      }
    };
    const guarda = (v) => {
      try {
        localStorage.setItem(CHAVE, JSON.stringify([v, Date.now()]));
      } catch {}
    };
    const pergunta = () => {
      if (document.querySelector('.aviso')) return;
      const a = document.createElement('section');
      a.className = 'aviso';
      a.setAttribute('aria-label', 'Escolha de cookies');
      a.innerHTML =
        '<p>Posso medir as visitas para melhorar o site? Só com o seu sim.</p><div><button type="button" data-v="nao">Recusar</button><button type="button" data-v="sim">Aceitar</button></div>';
      a.addEventListener('click', (e) => {
        const v = e.target.dataset.v;
        if (!v) return;
        guarda(v);
        a.remove();
        if (v === 'sim') liga();
        else if (ligado) location.reload();
      }); // recusou depois de aceitar: recarrega sem as tags
      document.body.append(a);
    };
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'ck';
    b.textContent = 'Cookies';
    b.addEventListener('click', pergunta);
    document.querySelector('.pe .nota').append(' ', b);
    if (le() === 'sim') liga();
    else if (!le()) {
      const um = () => {
        for (const n of ['scroll', 'pointerdown', 'keydown']) removeEventListener(n, um);
        pergunta();
      };
      for (const n of ['scroll', 'pointerdown', 'keydown']) addEventListener(n, um, { passive: true });
    }
    addEventListener('click', (e) => {
      if (ligado && e.target.closest?.('#zap,a[href*="ig.me"],a[href^="tel:"]')) {
        window.fbq?.('track', 'Contact');
        window.gtag?.('event', 'contato');
      }
    });
  }
}
