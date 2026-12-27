(() => {
  // Vídeos dos bastidores: coloque os arquivos na pasta "video" e escreva os caminhos aqui.
  // Exemplo: const VIDEOS = ["video/reel1.mp4", "video/reel2.mp4", "video/reel3.mp4"];
  const VIDEOS = ["", "", ""];
  document.querySelectorAll("[data-reel]").forEach((cartao, i) => {
    if (!VIDEOS[i]) return;
    const v = document.createElement("video");
    Object.assign(v, { src: VIDEOS[i], controls: true, playsInline: true, preload: "metadata", poster: cartao.querySelector("img").src });
    cartao.replaceChildren(v);
  });

  // Antes e depois
  document.querySelectorAll(".ad-slider").forEach((s) => {
    s.querySelector("input").addEventListener("input", (e) => s.style.setProperty("--p", e.target.value + "%"));
  });

  // Galeria das coleções: clicar abre a foto; clicar de novo aproxima
  const luz = document.createElement("dialog");
  luz.id = "luz";
  luz.setAttribute("aria-label", "Foto ampliada");
  luz.innerHTML =
    '<button type="button" data-f="0" aria-label="Fechar foto">✕</button><button type="button" data-f="-1" aria-label="Foto anterior">←</button><div class="palco"><img alt=""></div><button type="button" data-f="1" aria-label="Próxima foto">→</button><p>Toque na foto para aproximar</p>';
  document.body.append(luz);
  const img = luz.querySelector("img"), palco = luz.querySelector(".palco");
  let fotos = [], atual = 0;
  const mostrar = (n) => {
    atual = (n + fotos.length) % fotos.length;
    img.src = fotos[atual];
    img.alt = "Foto " + (atual + 1) + " de " + fotos.length;
    palco.classList.remove("zoom");
  };
  const col = document.getElementById("col");
  col.addEventListener("click", (e) => {
    const alvo = e.target.closest("img");
    if (!alvo) return;
    fotos = [...new Set([...col.querySelectorAll("img")].map((i) => i.src))];
    mostrar(fotos.indexOf(alvo.src));
    luz.showModal();
  });
  const mira = (e) => {
    const r = palco.getBoundingClientRect();
    img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  };
  palco.addEventListener("click", (e) => { mira(e); palco.classList.toggle("zoom"); });
  palco.addEventListener("pointermove", (e) => palco.classList.contains("zoom") && mira(e));
  luz.addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (e.target === luz || b?.dataset.f === "0") return luz.close();
    if (b) mostrar(atual + +b.dataset.f);
  });
})();
