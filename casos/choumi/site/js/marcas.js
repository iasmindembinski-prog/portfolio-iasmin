/* Proposta de parceria. Edite FORMATOS com o que a Choumi realmente oferece. */
{
  const $ = (id) => document.getElementById(id),
    EMAIL = 'choumicook@gmail.com';
  const FORMATOS = [
    ['Reel de receita', 'um reel de receita'],
    ['Stories', 'uma sequência de stories'],
    ['Receita com o produto', 'uma receita com o nosso produto'],
    ['Cupom', 'um cupom para a comunidade'],
    ['Evento', 'um evento'],
  ];
  const VISTOS = [
    ['steak', 'Steak com molho de chalota', '3,4 mi', 3400],
    ['rolls', 'Cinnamon rolls', '1,4 mi', 1400],
    ['salmao', 'Salmão crispy com mel e alho', '640 mil', 640],
    ['fatiado', 'Carne com molho de cogumelos', '496 mil', 496],
  ];
  $('vistos').innerHTML = VISTOS.map(
    ([i, n, t, v]) =>
      `<li><img src="img/${i}.webp" alt="" width="58" height="58" loading="lazy"><div><span>${n}<b>${t}</b></span><i style="width:${v / 34}%"></i></div></li>`,
  ).join('');
  const sel = new Set([0]);
  $('formatos').innerHTML = FORMATOS.map(
    ([n], i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${n}</button>`,
  ).join('');
  const MODELO = {
    // o texto da comanda em cada idioma
    pt: {
      e: ' e ',
      q: (m) => (m ? `Somos a ${m} e queremos` : 'Queremos') + ' cozinhar uma parceria com você',
      oi: 'Oi, Choumi!',
      dp: ': ',
      pr: 'Produto: ',
      pz: 'Prazo: ',
      fim: 'Pode nos enviar os formatos e os valores?',
      as: 'Proposta de parceria',
    },
    fr: {
      e: ' et ',
      q: (m) => (m ? `Nous sommes ${m} et nous aimerions` : 'Nous aimerions') + ' cuisiner un partenariat avec vous',
      oi: 'Bonjour Choumi !',
      dp: ' : ',
      pr: 'Produit : ',
      pz: 'Délai : ',
      fim: 'Pouvez-vous nous envoyer vos formats et vos tarifs ?',
      as: 'Proposition de partenariat',
    },
    en: {
      e: ' and ',
      q: (m) => (m ? `We are ${m} and we’d` : 'We’d') + ' love to cook up a partnership with you',
      oi: 'Hi Choumi!',
      dp: ': ',
      pr: 'Product: ',
      pz: 'Timing: ',
      fim: 'Could you send us your formats and rates?',
      as: 'Partnership proposal',
    },
  };
  const campos = ['p-marca', 'p-produto', 'p-prazo'];
  function escreve() {
    const L = MODELO[lingua()],
      [m, p, d] = campos.map((i) => $(i).value.trim()),
      f = [...sel].sort().map((i) => tr(FORMATOS[i][1]));
    const lista = f.length < 2 ? f.join('') : f.slice(0, -1).join(', ') + L.e + f.at(-1);
    const t = `${L.oi}\n${L.q(m)}${lista ? L.dp + lista : ''}.${p ? `\n${L.pr}${p}.` : ''}\n${L.pz}${tr(d)}.\n\n${L.fim}`;
    $('comanda').textContent = t;
    $('p-enviar').href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(L.as + (m ? ' | ' + m : ''))}&body=${encodeURIComponent(t)}`;
    try {
      sessionStorage.setItem('choumi-proposta', JSON.stringify([[...sel], ...campos.map((i) => $(i).value)]));
    } catch {}
  }
  try {
    const g = JSON.parse(sessionStorage.getItem('choumi-proposta'));
    if (g) {
      sel.clear();
      g[0].forEach((i) => FORMATOS[i] && sel.add(i));
      campos.forEach((c, i) => {
        $(c).value = g[i + 1];
      });
      for (const b of $('formatos').children) b.setAttribute('aria-pressed', sel.has(+b.dataset.i));
    }
  } catch {}
  $('formatos').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = +b.dataset.i;
    sel.has(i) ? sel.delete(i) : sel.add(i);
    b.setAttribute('aria-pressed', sel.has(i));
    escreve();
  });
  $('proposta').addEventListener('input', escreve);
  $('proposta').addEventListener('submit', (e) => e.preventDefault());
  $('p-copiar').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try {
      await navigator.clipboard.writeText($('comanda').textContent);
      b.textContent = 'Texto copiado';
    } catch {
      getSelection().selectAllChildren($('comanda'));
      b.textContent = 'Selecionado: copie';
    }
    setTimeout(() => (b.textContent = 'Copiar o texto'), 2500);
  });
  escreve();
  addEventListener('idioma', escreve);
}
