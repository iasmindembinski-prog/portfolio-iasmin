(() => {
// Sacola de Encomenda: tudo fica só na memória da página (nada é salvo).

// ───── Dados: edite aqui nomes, fotos e opções ─────
const lista = (t) => t.split(",");
const LINHAS = ["Autoral com Flores", "Glam", "Romance", "Imperial"]; // mesma ordem dos filtros
const CORES = lista("Branco,Salmão,Rosa claro,Rosa pink,Azul bebê,Azul royal,Lilás,Amarelo,Verde água,Vinho,Marsala,Terracota,Dourado");
const METAIS = lista("Champanhe,Rosé,Prata,Vermelho,Azul,Verde,Roxo");
const LETRAS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ&"].map((l) => "Letra " + l);
// cada linha: [nome, foto, opções, categoria na mensagem]
const JANELAS = {
  modelo: { titulo: "Materiais da cuia", sub: "A cuia de madeira tem várias cores: consulte a disponibilidade no pedido.", linhas: [
    ["Madeira", "modelo-madeira", ["Cor a consultar"], "Modelo"],
    ["Porongo Natural", "modelo-porongo-natural", [], "Modelo"],
    ["Porongo Vermelho", "modelo-porongo-vermelho", [], "Modelo"],
    ["Porongo Preto", "modelo-porongo-preto", [], "Modelo"]] },
  bocal: { titulo: "Personalizar: Bocal e base", sub: "Selecione os pigmentos e folhas de metal e suas quantidades", linhas: [
    ["Pigmentos perolados", "mini/perolado", lista("Dourado,Branco,Rosa,Azul,Laranja,Preto,Bronze"), "Bocal e base"],
    ["Pigmentos metálicos", "mini/metalico", lista("Rosé,Dourado,Bronze,Azul,Preto,Laranja,Branco"), "Bocal e base"],
    ["Folhas de ouro", "mini/ouro", ["Champanhe", "Rosé"], "Bocal e base"],
    ["Folhas metálicas", "mini/prata", METAIS.slice(2), "Bocal e base"],
    ["Acabamento de brilho", "mini/brilho", lista("Alto brilho,Perolado,Translúcido,Marmorizado"), "Bocal e base"]] },
  flores: { titulo: "Personalizar: Flores secas hortênsias", sub: "Escolha as cores ou envie a sua flor", linhas: [
    ["Hortênsias", "mini/hortensia", CORES, "Flor Seca"],
    ["Eternizar minha flor", "buque-e-cuia", [], "Flor Seca"]] },
  classicos: { titulo: "Personalizar: Acessórios clássicos", sub: "Selecione os modelos, cores e quantidades. Para outra letra, escolha, adicione e repita.", linhas: [
    ["Borboletas coloridas", "mini/borboleta", lista("Rosa Pink,Laranja,Verde,Roxo,Preto,Vermelho,Prata,Dourado,Amarelo,Branco"), "Acessório"],
    ["Corações esmaltados", "mini/coracao", lista("Vinho,Dourado,Laranja,Rosa,Preto,Roxo,Branco,Grafite"), "Acessório"],
    ["Letras A–Z e & com strass", "mini/letra", LETRAS, "Acessório"],
    ["Flores delicadas", "mini/florzinha", lista("Lilás,Rosa,Branco,Vinho,Roxo"), "Acessório"]] },
  especiais: { titulo: "Personalizar: Símbolos, pets e strass", sub: "Selecione os modelos, cores e quantidades desejados", linhas: [
    ["Coração de strass", "mini/cstrass", ["Pérola e dourado"], "Símbolo"],
    ["Borboleta de strass", "mini/bstrass", ["Dourado e strass"], "Símbolo"],
    ["Patinhas", "mini/patinha", ["Preto e dourado", "Branco e dourado"], "Símbolo"],
    ["Cão", "mini/cao", ["Branco e dourado"], "Símbolo"],
    ["Gato", "mini/gato", ["Branco e dourado"], "Símbolo"],
    ["Nossa Senhora", "mini/nsra", ["Azul e ouro"], "Símbolo"],
    ["Olho grego", "mini/olho", ["Azul e dourado"], "Símbolo"],
    ["Chatons de strass", "mini/chaton", lista("Mix colorido,Cristal,Rosa,Azul,Verde,Vermelho,Preto"), "Símbolo"]] },
};
const BLOCOS = [["Flores secas hortênsias", "hortensias", "flores"], ["Acessórios clássicos", "acessorios", "classicos"], ["Símbolos, pets e strass", "simbolos-pets-strass", "especiais"]];

// ───── Sacola ─────
const bag = [];
const $id = (id) => document.getElementById(id);
const minimo = (category) => (category === "Atacado" ? 15 : 1);
function toast(msg) {
  const t = $id("bag-toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(window.__bagToastTimer);
  window.__bagToastTimer = setTimeout(() => t.classList.remove("on"), 2200);
}
function renderBag() {
  const total = bag.reduce((sum, item) => sum + item.qty, 0);
  $id("bag-count").textContent = total;
  $id("bag-count").hidden = !total;
  const botao = (i, d, s, rotulo) => `<button type="button" data-i="${i}" data-d="${d}" aria-label="${rotulo}">${s}</button>`;
  $id("bag-list").innerHTML = bag.length
    ? bag.map((it, i) => `<li><span><small>${it.category}</small>${it.label}</span><div>${botao(i, -1, "−", "Diminuir " + it.label)}<b>${it.qty}</b>${botao(i, 1, "+", "Aumentar " + it.label)}${botao(i, 0, "✕", "Remover " + it.label)}</div></li>`).join("")
    : "<li>Sua sacola está vazia.</li>";
}
function addToBag(category, label, qty = 1) {
  const item = bag.find((i) => i.category === category && i.label === label);
  if (item) item.qty += qty;
  else bag.push({ category, label, qty: Math.max(qty, minimo(category)) });
  renderBag();
  toast(`${label} adicionado à sacola!`);
}
function updateBagQty(index, delta) {
  if (!bag[index]) return;
  bag[index].qty += delta;
  if (bag[index].qty < minimo(bag[index].category)) bag.splice(index, 1);
  renderBag();
}
function removeFromBag(index) { bag.splice(index, 1); renderBag(); }
function clearBag() { bag.length = 0; renderBag(); }
function sendBagToWhatsApp() {
  if (bag.length === 0) return toast("Adicione pelo menos 1 item antes de enviar.");
  const obs = $id("bag-obs").value.trim();
  const msg = `Olá, TG Ateliê! Montei minha *Sacola de Encomenda* pelo site:\n\n${bag.map((i) => `*${i.qty}x* ${i.category}: ${i.label}`).join("\n")}\n\n*Observações:* ${obs || "nenhuma"}\n\nPoderia me confirmar valores e prazo de produção?`;
  window.open(`https://wa.me/5555999021675?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
}
function gaveta(abrir) {
  const d = $id("bag-drawer");
  d.classList.toggle("translate-x-full", !abrir);
  d.classList.toggle("translate-x-0", abrir);
  d.inert = !abrir;
  $id("bag-overlay").hidden = !abrir;
  (abrir ? $id("bag-close") : $id("sac")).focus();
}

// ───── Janelas de personalização ─────
const janela = $id("janela");
const cuia = '<svg aria-hidden="true"><use href="#cu"/></svg>';
const topo = '<div class="pontos"><i></i><i></i><i></i><button type="button" data-fechar aria-label="Fechar janela">✕</button></div>';
function abrir(nome) {
  if (nome === "linha") return $id("colecoes").scrollIntoView();
  if (nome === "acessorios") {
    janela.className = "larga";
    janela.innerHTML = `${topo}<div class="miolo"><h3 id="jt">${cuia}Acessórios</h3><p>Flores, clássicos ou especiais (no celular, deslize para o lado).</p><div class="blocos">${BLOCOS.map(([t, img, a]) => `<article><h4>${cuia}${t}</h4><img src="img/${img}.webp" alt="${t}"><button type="button" class="btn p" data-abrir="${a}">Ver opções / Escolher</button></article>`).join("")}</div></div>`;
  } else {
    const j = JANELAS[nome];
    janela.className = "";
    janela.innerHTML = `${topo}<div class="miolo"><h3 id="jt">${cuia}${j.titulo}</h3><p>${j.sub}</p>${j.linhas
      .map(([n, foto, ops], k) => `<div class="linha" data-k="${k}"><img src="img/${foto}.webp" alt=""><span>${n}</span>${ops.length ? `<select aria-label="Opção de ${n}">${ops.map((o) => `<option>${o}</option>`).join("")}</select>` : "<em></em>"}<div><button type="button" data-q="-1" aria-label="Diminuir ${n}">−</button><output>0</output><button type="button" data-q="1" aria-label="Aumentar ${n}">+</button></div></div>`)
      .join("")}</div><div class="rodape-j"><span id="sel">0 itens selecionados</span><button type="button" class="btn p" data-somar="${nome}" disabled>Adicionar selecionados à sacola</button></div>`;
  }
  if (!janela.open) janela.showModal();
}
janela.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (e.target === janela || b?.hasAttribute("data-fechar")) return janela.close();
  if (!b) return;
  if (b.dataset.q) {
    const out = b.parentElement.querySelector("output");
    out.value = Math.max(0, +out.value + +b.dataset.q);
    const n = [...janela.querySelectorAll("output")].reduce((s, o) => s + +o.value, 0);
    $id("sel").textContent = `${n} ${n === 1 ? "item selecionado" : "itens selecionados"}`;
    janela.querySelector("[data-somar]").disabled = !n;
  }
  if (b.dataset.somar) {
    janela.querySelectorAll(".linha").forEach((l) => {
      const qty = +l.querySelector("output").value;
      if (!qty) return;
      const [n, , , cat] = JANELAS[b.dataset.somar].linhas[l.dataset.k];
      const op = l.querySelector("select")?.value;
      addToBag(cat, op ? (op.startsWith("Letra ") ? `${op} com strass` : `${n} (${op})`) : n, qty);
    });
    janela.close();
    toast("Itens adicionados à sacola!");
  }
});
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-abrir]");
  if (a) abrir(a.dataset.abrir);
});

// ───── Botões nas coleções e no atacado ─────
function botaoAdd(category, label, qty) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "btn add";
  b.textContent = "Adicionar à sacola";
  b.onclick = () => addToBag(category, label(), qty);
  return b;
}
const caixa = $id("col");
const naColecao = () => {
  const pedir = caixa.querySelector("[data-l]");
  if (pedir && !caixa.querySelector(".add")) pedir.after(botaoAdd("Linha", () => LINHAS[+pedir.dataset.l], 1));
};
new MutationObserver(naColecao).observe(caixa, { childList: true, subtree: true });
naColecao();
document.querySelectorAll(".mods article > div").forEach((d) => d.append(botaoAdd("Atacado", () => d.querySelector("h3").textContent, 15)));

$id("sac").onclick = () => gaveta(true);
$id("bag-close").onclick = $id("bag-overlay").onclick = () => gaveta(false);
$id("bag-send").onclick = sendBagToWhatsApp;
$id("bag-clear").onclick = clearBag;
$id("bag-list").onclick = (e) => {
  const b = e.target.closest("[data-i]");
  if (!b) return;
  +b.dataset.d ? updateBagQty(+b.dataset.i, +b.dataset.d) : removeFromBag(+b.dataset.i);
};

// ───── Menu de três traços (celular) ─────
const ham = $id("ham"), menu = $id("menu");
const abrirMenu = (v) => { menu.classList.toggle("aberto", v); ham.setAttribute("aria-expanded", v); };
ham.onclick = () => abrirMenu(!menu.classList.contains("aberto"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#ham") && (e.target.closest("#menu a") || !e.target.closest("#menu"))) abrirMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  abrirMenu(false);
  if (!$id("bag-overlay").hidden) gaveta(false);
});
renderBag();
})();
