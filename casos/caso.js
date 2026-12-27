/* ==========================================================
   PÁGINA DE CASO + SITE VIVO NA JANELA
   A janela mostra o site de verdade (um iframe), e não fotos. Ele desce sozinho.
   Usa P, L, $, $$ e reduce, que estão no index.html.

   PARA DAR UM SITE VIVO A OUTRO PROJETO
   1. Coloque a pasta do site em casos/nome/site/ e uma foto da abertura em casos/nome/capa.webp.
   2. Copie casos/choumi/site/js/vitrine.js para lá e chame no fim do index.html desse site:
      <script src="js/vitrine.js"></script>
   3. No projeto, na lista P do index.html, coloque: tela:{pasta:'casos/nome/',host:'endereco.com'}
   4. Se quiser o passeio e o celular, copie o bloco "choumi" de CASOS e ponha o mesmo id no projeto.
   ========================================================== */
{
const l = L;                                    // idioma atual: pt, en ou es
const fala = v => v && typeof v === 'object' ? (v[l] || v.pt) : v;

const T = {
  pt:{volta:'Voltar aos projetos',de:'de',desafio:'O desafio',solucao:'A solução',situacao:'Situação',tipo:'Tipo',feito:'Feito com',idiomas:'Idiomas',tour:'Um passeio pelo site',cel:'No celular',prox:'Próximo projeto',fim:'O seu pode ser o próximo.',fimT:'Conte o que o seu negócio faz. Eu respondo com uma ideia e um valor.',conversar:'Vamos conversar',visitar:'Visitar o site',falar:'Falar sobre este projeto',rolar:'Rolar o site',pausar:'Pausar',nova:'abre em outra aba',mexer:'Mexer no site',vivo:'Site funcionando'},
  en:{volta:'Back to projects',de:'of',desafio:'The challenge',solucao:'The solution',situacao:'Status',tipo:'Type',feito:'Built with',idiomas:'Languages',tour:'A walk through the site',cel:'On the phone',prox:'Next project',fim:'Yours could be next.',fimT:'Tell me what your business does. I will reply with an idea and a price.',conversar:"Let's talk",visitar:'Visit the site',falar:'Ask about this project',rolar:'Scroll the site',pausar:'Pause',nova:'opens in a new tab',mexer:'Try the site',vivo:'Live site'},
  es:{volta:'Volver a los proyectos',de:'de',desafio:'El desafío',solucao:'La solución',situacao:'Estado',tipo:'Tipo',feito:'Hecho con',idiomas:'Idiomas',tour:'Un paseo por el sitio',cel:'En el celular',prox:'Próximo proyecto',fim:'El tuyo puede ser el próximo.',fimT:'Cuéntame qué hace tu negocio. Respondo con una idea y un precio.',conversar:'Hablemos',visitar:'Visitar el sitio',falar:'Hablar sobre este proyecto',rolar:'Recorrer el sitio',pausar:'Pausar',nova:'se abre en otra pestaña',mexer:'Usar el sitio',vivo:'Sitio funcionando'}
}[l];

const CASOS = {
  choumi:{
    curto:'Choumi',
    idiomas:{pt:'Francês, português e inglês',en:'French, Portuguese and English',es:'Francés, portugués e inglés'},
    desafio:{
      pt:'A Choumi cozinha, indica o Thermomix TM7 e faz parceria com marcas. São três assuntos para três públicos, e ela não mostra o rosto.',
      en:'Choumi cooks, recommends the Thermomix TM7 and partners with brands. Three subjects for three audiences, and she never shows her face.',
      es:'Choumi cocina, recomienda el Thermomix TM7 y colabora con marcas. Son tres temas para tres públicos, y ella no muestra el rostro.'},
    solucao:{
      pt:'Cada assunto ganhou o seu bloco: primeiro a comida, depois ela, depois o TM7 e, por fim, as marcas. Quem chega só pela receita não esbarra em proposta comercial.',
      en:'Each subject got its own block: food first, then her, then the TM7 and finally the brands. Someone who came for a recipe never trips over a business pitch.',
      es:'Cada tema tiene su propio bloque: primero la comida, después ella, después el TM7 y, al final, las marcas. Quien llega por una receta no tropieza con una propuesta comercial.'},
    tour:[
      {sel:'#inicio',h:{pt:'A comida chega primeiro',en:'Food comes first',es:'La comida llega primero'},
       p:{pt:'O nome ocupa a tela e o prato gira sozinho. Dá para girar com o dedo também, e a cor da página muda junto com a receita.',en:'Her name fills the screen and the plate spins on its own. You can spin it with a finger too, and the page changes color with each recipe.',es:'El nombre ocupa la pantalla y el plato gira solo. También se puede girar con el dedo, y el color de la página cambia con cada receta.'}},
      {sel:'#receitas',h:{pt:'Receitas que dá para filtrar',en:'Recipes you can filter',es:'Recetas que se pueden filtrar'},
       p:{pt:'Carnes, massas, peixes ou doces. Tocar na foto mostra o que vai no prato e um truque de cozinha.',en:'Meat, pasta, fish or sweets. Tapping a photo shows what is on the plate and a kitchen tip.',es:'Carnes, pastas, pescados o dulces. Al tocar la foto aparece lo que lleva el plato y un truco de cocina.'}},
      {sel:'#sobre',h:{pt:'Ela aparece sem mostrar o rosto',en:'She is there without showing her face',es:'Ella aparece sin mostrar el rostro'},
       p:{pt:'A ilustração do perfil, o café e o gato contam quem ela é. As fotos se espalham como numa bancada de verdade.',en:'The profile illustration, the coffee and the cat tell you who she is. The photos lie scattered as if on a real countertop.',es:'La ilustración del perfil, el café y el gato cuentan quién es. Las fotos quedan esparcidas como sobre una mesada de verdad.'}},
      {sel:'#cena',anda:9000,h:{pt:'O TM7 se monta em 3D',en:'The TM7 builds itself in 3D',es:'El TM7 se arma en 3D'},
       p:{pt:'A rolagem encaixa peça por peça numa cozinha de azulejos, que muda de cor a cada etapa. No fim, anoitece e o jantar está pronto.',en:'Scrolling clicks each part into place in a tiled kitchen that changes color at every stage. At the end, night falls and dinner is ready.',es:'El desplazamiento encaja pieza por pieza en una cocina de azulejos que cambia de color en cada etapa. Al final anochece y la cena está lista.'}},
      {sel:'#cupom',h:{pt:'O cupom é de raspar',en:'The coupon is a scratch card',es:'El cupón se raspa'},
       p:{pt:'O código fica escondido embaixo do dourado. Quem não quer ou não consegue raspar tem um botão que mostra tudo.',en:'The code hides under the gold. Anyone who would rather not scratch, or cannot, has a button that reveals it.',es:'El código está escondido bajo el dorado. Quien no quiere o no puede raspar tiene un botón que lo muestra.'}},
      {sel:'#marcas',h:{pt:'A marca monta a própria proposta',en:'Brands write their own brief',es:'La marca arma su propia propuesta'},
       p:{pt:'Ela escolhe o formato, escreve o produto e vê a comanda se preencher ao lado. No fim, sai um e-mail pronto para enviar.',en:'They pick a format, type the product and watch the order slip fill in beside it. The result is an email ready to send.',es:'Elige el formato, escribe el producto y ve cómo la comanda se completa al lado. Al final sale un correo listo para enviar.'}}
    ],
    cel:{
      p:{pt:'O menu vira uma mesa posta, e cada prato leva a uma parte da página. O cupom se raspa com o dedo, como tem que ser.',en:'The menu becomes a laid table, and each plate leads to a part of the page. The coupon is scratched with a finger, as it should be.',es:'El menú se vuelve una mesa servida, y cada plato lleva a una parte de la página. El cupón se raspa con el dedo, como debe ser.'}}
  },

  espacob:{
    curto:'Espaço B',
    idiomas:{pt:'Português',en:'Portuguese',es:'Portugués'},
    desafio:{
      pt:'Quem procura um estúdio de sobrancelhas e cílios tem medo de ficar artificial, de doer e de não saber quem vai atender. Tudo isso antes de mandar a primeira mensagem.',
      en:'People looking for a brow and lash studio worry about looking fake, about pain and about who will treat them. All of that before sending the first message.',
      es:'Quien busca un estudio de cejas y pestañas teme quedar artificial, que duela y no saber quién la va a atender. Todo eso antes de enviar el primer mensaje.'},
    solucao:{
      pt:'A página conversa antes de vender. Ela pergunta o que incomoda, mostra o atendimento passo a passo, apresenta a equipe e só então pede o horário.',
      en:'The page talks before it sells. It asks what bothers you, shows the visit step by step, introduces the team and only then asks for a time.',
      es:'La página conversa antes de vender. Pregunta qué incomoda, muestra la atención paso a paso, presenta al equipo y recién entonces pide el horario.'},
    tour:[
      {sel:'#top',h:{pt:'O estúdio logo de cara',en:'The studio, right away',es:'El estudio de entrada'},
       p:{pt:'A logo brilha na abertura e a foto mostra quem atende e onde. Os horários e o botão de agendar já ficam à vista.',en:'The logo glows on opening and the photo shows who treats you and where. Opening hours and the booking button are already in sight.',es:'El logo brilla al abrir y la foto muestra quién atiende y dónde. Los horarios y el botón para reservar ya quedan a la vista.'}},
      {sel:'#check',h:{pt:'Um diagnóstico em frases',en:'A diagnosis made of phrases',es:'Un diagnóstico en frases'},
       p:{pt:'A pessoa toca nas frases que já passaram pela cabeça dela. A barra enche e o site sugere o próximo passo.',en:'You tap the phrases that have crossed your mind. The bar fills up and the site suggests the next step.',es:'La persona toca las frases que ya se le pasaron por la cabeza. La barra se llena y el sitio sugiere el próximo paso.'}},
      {sel:'#proc',anda:9000,h:{pt:'A mão acompanha a rolagem',en:'The hand follows the scroll',es:'La mano acompaña el desplazamiento'},
       p:{pt:'São seis passos, do primeiro contato ao cuidado em casa. A mão muda de gesto e a trilha rosa acende a cada número.',en:'Six steps, from first contact to care at home. The hand changes gesture and the pink trail lights up at each number.',es:'Son seis pasos, del primer contacto al cuidado en casa. La mano cambia de gesto y el camino rosa se enciende en cada número.'}},
      {sel:'#equipe',anda:9000,h:{pt:'A equipe pendurada no varal',en:'The team on a clothesline',es:'El equipo colgado de una cuerda'},
       p:{pt:'As fotos balançam presas por clipes. A página se aproxima de cada profissional, conta a história dela e volta para o grupo.',en:'The photos sway from their clips. The page moves in on each professional, tells her story and returns to the group.',es:'Las fotos se balancean sujetas con clips. La página se acerca a cada profesional, cuenta su historia y vuelve al grupo.'}},
      {sel:'#agendar',h:{pt:'O pedido de horário sai pronto',en:'The booking request writes itself',es:'La reserva sale lista'},
       p:{pt:'Serviço, dia e horário em poucos toques. O WhatsApp abre com a mensagem escrita, e a equipe só confirma.',en:'Service, day and time in a few taps. WhatsApp opens with the message written, and the team just confirms.',es:'Servicio, día y horario en pocos toques. WhatsApp se abre con el mensaje escrito y el equipo solo confirma.'}}
    ],
    cel:{
      p:{pt:'A foto ocupa o topo e o texto entra por cima dela. O passo a passo e o varal foram redesenhados para caber na mão.',en:'The photo fills the top and the text comes in over it. The step by step and the clothesline were redesigned to fit in your hand.',es:'La foto ocupa la parte de arriba y el texto entra por encima. El paso a paso y la cuerda se rediseñaron para caber en la mano.'}}
  },

  tgatelie:{
    curto:'TG Ateliê',
    idiomas:{pt:'Português e inglês',en:'Portuguese and English',es:'Portugués e inglés'},
    desafio:{pt:'Cada cuia sai de um jeito: linha, modelo, cor da resina, folha de ouro, flor, pingente. Explicar tudo isso no WhatsApp, cliente por cliente, toma o tempo de quem faz as peças à mão.',en:'Every gourd turns out different: line, model, resin color, gold leaf, flower, charm. Explaining all of it on WhatsApp, customer by customer, eats the time of someone who makes each piece by hand.',es:'Cada mate sale distinto: línea, modelo, color de la resina, hoja de oro, flor, dije. Explicar todo eso por WhatsApp, cliente por cliente, le quita tiempo a quien hace las piezas a mano.'},
    solucao:{pt:'A página mostra as opções com foto e deixa a pessoa montar a cuia dela. O que ela escolhe vai para uma sacola, e a conversa já começa com o pedido escrito.',en:'The page shows the options with photos and lets people put their own gourd together. What they choose goes into a bag, and the conversation starts with the order already written.',es:'La página muestra las opciones con fotos y deja que cada persona arme su mate. Lo que elige va a una bolsa, y la conversación empieza con el pedido ya escrito.'},
    tour:[
      {sel:'main',h:{pt:'A cuia ocupa a cena',en:'The gourd takes the stage',es:'El mate ocupa la escena'},
       p:{pt:'As quatro linhas se revezam na abertura, cada uma com a sua placa de flores. Um anel dourado mostra quanto falta para a próxima.',en:'The four lines take turns in the opening, each with its own flower plaque. A golden ring shows how long until the next one.',es:'Las cuatro líneas se turnan en la apertura, cada una con su placa de flores. Un anillo dorado muestra cuánto falta para la próxima.'}},
      {sel:'#colecoes',h:{pt:'Quatro linhas para comparar',en:'Four lines to compare',es:'Cuatro líneas para comparar'},
       p:{pt:'Flores Naturais, Glam, Romance e Imperial. Um toque troca a cuia, a história da linha e a ocasião em que ela combina.',en:'Flores Naturais, Glam, Romance and Imperial. One tap changes the gourd, the story of the line and the occasion it suits.',es:'Flores Naturais, Glam, Romance e Imperial. Un toque cambia el mate, la historia de la línea y la ocasión con la que combina.'}},
      {sel:'#personalize',h:{pt:'O passo a passo tem forma de cuia',en:'The steps are shaped like gourds',es:'El paso a paso tiene forma de mate'},
       p:{pt:'São quatro escolhas, da linha aos acessórios. Cada uma abre uma janela com fotos, e a sacola guarda tudo.',en:'Four choices, from the line to the accessories. Each one opens a window with photos, and the bag keeps everything.',es:'Son cuatro elecciones, de la línea a los accesorios. Cada una abre una ventana con fotos, y la bolsa lo guarda todo.'}},
      {sel:'#afetivas',h:{pt:'Antes, a flor. Depois, a cuia',en:'First a flower, then a gourd',es:'Antes, la flor. Después, el mate'},
       p:{pt:'Arrastando a linha do meio, dá para ver a flor virar parte da resina. É a explicação mais curta para um trabalho delicado.',en:'Drag the line in the middle and watch the flower become part of the resin. It is the shortest way to explain delicate work.',es:'Al arrastrar la línea del medio se ve cómo la flor pasa a ser parte de la resina. Es la explicación más corta para un trabajo delicado.'}},
      {sel:'#pedido',h:{pt:'O pedido vai escrito',en:'The order arrives written',es:'El pedido llega escrito'},
       p:{pt:'Nome, linha, quantidade e detalhes. A página monta a mensagem, abre o WhatsApp e não guarda nenhum dado.',en:'Name, line, quantity and details. The page writes the message, opens WhatsApp and stores no data.',es:'Nombre, línea, cantidad y detalles. La página arma el mensaje, abre WhatsApp y no guarda ningún dato.'}}
    ],
    cel:{
      p:{pt:'A abertura fica centralizada e a sacola não sai do canto da tela. As janelas de opções passam com o dedo, uma foto por vez.',en:'The opening is centered and the bag never leaves the corner of the screen. The option windows are swiped with a finger, one photo at a time.',es:'La apertura queda centrada y la bolsa no se mueve de la esquina de la pantalla. Las ventanas de opciones se pasan con el dedo, una foto a la vez.'}}
  },

  tessaro:{
    curto:'Tessaro',
    es:1,   // o site também fala espanhol
    idiomas:{pt:'Português, inglês e espanhol',en:'Portuguese, English and Spanish',es:'Portugués, inglés y español'},
    desafio:{pt:'Uma cabana para dois na mata de Caxias do Sul. No Airbnb, ela aparece com o mesmo espaço e a mesma moldura de qualquer outro anúncio, e o silêncio de lá não cabe numa lista.',en:'A cabin for two in the woods of Caxias do Sul. On Airbnb it gets the same space and the same frame as any other listing, and the quiet of the place does not fit in a list.',es:'Una cabaña para dos en el bosque de Caxias do Sul. En Airbnb tiene el mismo espacio y el mismo marco que cualquier otro anuncio, y el silencio del lugar no cabe en una lista.'},
    solucao:{pt:'O site faz a pessoa sentir o lugar antes de ver a data. O celular se cala, a cabana acende, o riacho corre na foto. A reserva vem depois, no Airbnb ou direto com a Tania.',en:'The site lets people feel the place before they look at dates. The phone goes quiet, the cabin lights up, the creek runs inside the photo. Booking comes later, on Airbnb or directly with Tania.',es:'El sitio hace sentir el lugar antes de mirar fechas. El celular se calla, la cabaña se enciende, el arroyo corre dentro de la foto. La reserva viene después, en Airbnb o directo con Tania.'},
    tour:[
      {sel:'#topo',h:{pt:'O mundo chama, e a pessoa silencia',en:'The world calls, and you silence it',es:'El mundo llama, y uno lo silencia'},
       p:{pt:'Avisos de trabalho, trânsito e banco se empilham sobre a tela. Uma chave cala tudo, e a cabana aparece com o som da mata.',en:'Notifications from work, traffic and the bank pile up on the screen. One switch silences them all, and the cabin appears with the sound of the forest.',es:'Avisos del trabajo, del tránsito y del banco se apilan en la pantalla. Una llave calla todo, y la cabaña aparece con el sonido del bosque.'}},
      {sel:'#conforto',h:{pt:'O conforto vem em fotos grandes',en:'Comfort comes in large photos',es:'El confort llega en fotos grandes'},
       p:{pt:'Cama, banheira com vista e cozinha. Cada foto abre em tela cheia, e a lista do que está incluso fica logo abaixo.',en:'Bed, bathtub with a view and kitchen. Each photo opens full screen, and the list of what is included sits right below.',es:'Cama, bañera con vista y cocina. Cada foto se abre en pantalla completa, y la lista de lo incluido queda justo debajo.'}},
      {sel:'#arvore',h:{pt:'As avaliações nascem no galho',en:'Reviews grow on the branch',es:'Las reseñas nacen en la rama'},
       p:{pt:'Cada folha traz a frase de um hóspede e balança como se ventasse. Tocar nela aproxima o texto para ler com calma.',en:'Each leaf carries a guest’s words and sways as if in the wind. Tapping it brings the text closer for a calm read.',es:'Cada hoja trae la frase de un huésped y se mece como con el viento. Al tocarla, el texto se acerca para leer con calma.'}},
      {sel:'#dia',h:{pt:'Um dia inteiro para espiar',en:'A whole day to peek at',es:'Un día entero para espiar'},
       p:{pt:'Do café das 8h à fogueira das 19h. A cachoeira e o fogo se movem dentro das próprias fotos.',en:'From breakfast at 8 to the bonfire at 7 in the evening. The waterfall and the fire move inside the photos themselves.',es:'Del desayuno de las 8 a la fogata de las 19. La cascada y el fuego se mueven dentro de las propias fotos.'}},
      {sel:'#regiao',h:{pt:'O mapa é de quem mora ali',en:'The map comes from someone who lives there',es:'El mapa es de quien vive allí'},
       p:{pt:'Padaria, vinícolas e cervejaria que a Tania indica. Um toque desenha o trajeto a partir da cabana e diz o tempo de carro.',en:'The bakery, wineries and brewery Tania recommends. One tap draws the route from the cabin and gives the drive time.',es:'La panadería, las bodegas y la cervecería que recomienda Tania. Un toque dibuja el camino desde la cabaña y dice el tiempo en auto.'}},
      {sel:'#reservar',h:{pt:'Dois caminhos para reservar',en:'Two ways to book',es:'Dos caminos para reservar'},
       p:{pt:'A pessoa marca os dias e escolhe: ver o valor no Airbnb ou falar com a Tania, com as datas já escritas na mensagem.',en:'You pick the days and choose: see the price on Airbnb or talk to Tania, with the dates already in the message.',es:'La persona marca los días y elige: ver el precio en Airbnb o hablar con Tania, con las fechas ya escritas en el mensaje.'}}
    ],
    cel:{
      p:{pt:'Os avisos cobrem a tela como num celular de verdade, e a chave fica na altura do polegar. O dia na cabana passa para o lado, foto por foto.',en:'The notifications cover the screen like on a real phone, and the switch sits within reach of your thumb. The day at the cabin swipes sideways, photo by photo.',es:'Los avisos cubren la pantalla como en un celular de verdad, y la llave queda a la altura del pulgar. El día en la cabaña pasa hacia el costado, foto por foto.'}}
  }
};

const pag = $('#casePage'), miolo = $('#cpMiolo');

/* ---------- site vivo na janela ---------- */
const nomeProj = p => (CASOS[p.id] && CASOS[p.id].curto) || p.n;
const PLAY = '<svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg><svg class="pausa" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
// tipo: pc (1440 x 900) ou cel (390 x 844)
const janela = (p, tipo, controles) => {
  const cel = tipo === 'cel';
  return `<div class="viva ${cel ? 'cel' : 'pc'}" data-w="${cel ? 390 : 1440}" data-h="${cel ? 844 : 900}" data-src="${p.tela.pasta}site/index.html" data-nome="${nomeProj(p)}"${CASOS[p.id]?.es ? ' data-es="1"' : ''}>
    ${cel ? '' : `<div class="viva-topo"><i></i><i></i><i></i><span>${p.tela.host}</span>${controles ? `<button type="button" class="viva-mexe">${T.mexer}</button>` : ''}<button type="button" class="viva-bt" aria-label="${T.rolar}: ${nomeProj(p)}">${PLAY}</button></div>`}
    <div class="viva-tela">${cel ? '' : `<img src="${p.tela.pasta}capa.webp" alt="" width="1100" height="688">`}</div>
    ${cel ? `<div class="viva-pe"><button type="button" class="viva-mexe">${T.mexer}</button><button type="button" class="viva-bt" aria-label="${T.rolar}: ${nomeProj(p)}">${PLAY}</button></div>` : ''}
  </div>`;
};

const vivas = new Set();
addEventListener('message', e => { for (const v of vivas) if (v.fr && e.source === v.fr.contentWindow && e.data) v.ouve(e.data.vitrine); });

/* auto: 'mouse' (roda ao passar o mouse), 'vista' (roda quando aparece) ou '' (só obedece) */
function ligaViva(el, auto, raiz) {
  const tela = el.querySelector('.viva-tela'), bt = el.querySelector('.viva-bt'), mexe = el.querySelector('.viva-mexe');
  const W = +el.dataset.w, H = +el.dataset.h;
  const v = { el, fr: null, pronta: false, toca: false, travada: false, fila: null, vista: false };
  const manda = m => { if (v.pronta) v.fr.contentWindow.postMessage(m, '*'); else v.fila = m; };
  const cabe = () => { if (v.fr) v.fr.style.transform = `scale(${tela.clientWidth / W})`; };
  const marca = on => {
    v.toca = on; el.classList.toggle('toca', on);
    if (bt) bt.setAttribute('aria-label', `${on ? T.pausar : T.rolar}: ${el.dataset.nome}`);
  };
  v.monta = () => {
    if (v.fr) return;
    const f = v.fr = document.createElement('iframe');
    f.name = `vitrine-${l === 'es' && !el.dataset.es ? 'en' : l}-${Math.random().toString(36).slice(2)}`;   // o site lê o idioma daqui
    f.title = `${T.vivo}: ${el.dataset.nome}`; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
    f.style.width = W + 'px'; f.style.height = H + 'px';
    f.src = el.dataset.src; tela.append(f); cabe();
  };
  v.solta = () => { if (!v.fr) return; v.fr.remove(); v.fr = null; v.pronta = false; v.fila = null; el.classList.remove('pronta'); v.livre(false); marca(false); };
  v.ouve = m => {
    if (m === 'pronto') { v.pronta = true; el.classList.add('pronta'); if (v.fila) { const f = v.fila; v.fila = null; manda(f); } }
    if (m === 'assumiu') marca(false);
  };
  v.vai = () => { v.monta(); if (!v.toca) { marca(true); manda({ vitrine: 'toca', vel: W > 500 ? 800 : 480 }); } };
  v.para = topo => { if (v.toca || topo) { marca(false); manda({ vitrine: topo ? 'topo' : 'para' }); } };
  v.ir = o => { v.monta(); manda({ vitrine: 'ir', seco: reduce, ...o }); };
  v.livre = on => {
    el.classList.toggle('livre', on);
    if (v.fr) { manda({ vitrine: 'livre', on }); on ? (v.fr.removeAttribute('aria-hidden'), v.fr.tabIndex = 0) : (v.fr.setAttribute('aria-hidden', 'true'), v.fr.tabIndex = -1); }
  };
  bt?.addEventListener('click', e => { e.stopPropagation(); if (v.toca) { v.travada = true; v.para(); } else { v.travada = false; v.livre(false); v.vai(); } });
  const assume = e => { e.stopPropagation(); if (!v.pronta) return; v.travada = true; v.para(); v.livre(true); v.fr.focus({ preventScroll: true }); };
  if (mexe) { mexe.addEventListener('click', assume); tela.addEventListener('click', assume); }

  const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (auto === 'mouse' && mouse && !reduce) {
    const area = el.closest('.proj-card') || el;
    area.addEventListener('mouseenter', () => v.vai());
    area.addEventListener('mouseleave', () => v.para(true));
  }
  // monta um pouco antes de aparecer e desmonta ao sair, para não pesar
  const perto = new IntersectionObserver(es => { const e = es.at(-1); e.isIntersecting ? v.coberta?.() || v.monta() : v.solta(); }, { root: raiz || null, rootMargin: '350px 0px' });
  const vista = new IntersectionObserver(es => { const e = es.at(-1);
    v.vista = e.intersectionRatio > .5;
    if (reduce || v.travada || v.coberta?.()) return;
    if (auto === 'vista' || (auto === 'mouse' && !mouse)) v.vista ? v.vai() : v.para();
  }, { root: raiz || null, threshold: [0, .55] });
  const ro = new ResizeObserver(cabe);
  perto.observe(el); vista.observe(tela); ro.observe(tela);
  v.fim = () => { perto.disconnect(); vista.disconnect(); ro.disconnect(); v.solta(); vivas.delete(v); };
  vivas.add(v); return v;
}

// cartões da página principal
const daCapa = [];
$$('#projList article').forEach((a, i) => {
  const p = P[i]; if (!p.tela) return;
  const velho = a.querySelector('.proj-browser'); if (!velho) return;
  velho.outerHTML = janela(p, 'pc');
  a.classList.add('tem-viva'); if (i % 2) a.classList.add('inv');
  const v = ligaViva(a.querySelector('.viva'), 'mouse');
  v.coberta = () => pag.classList.contains('open');
  daCapa.push(v);
  a.querySelector('.viva-tela').addEventListener('click', () => a.querySelector('.open-case').click());
});

/* ---------- página de caso ---------- */
let atual = 0, volta = null, limpa = [];
const escura = c => /^#[0-5]/.test(c);
const capa = p => p.capa || { cor: p.previewBg, sobre: escura(p.previewBg) ? '#FAF9F7' : '#1A1A1D', dest: escura(p.previewBg) ? '#FAF9F7' : '#1A1A1D' };
const traduz = s => (typeof tr === 'function' && tr(s)) || s;

function desenha(idx) {
  atual = ((idx % P.length) + P.length) % P.length;
  const p = P[atual], c = CASOS[p.id], prox = P[(atual + 1) % P.length], k = capa(p), kp = capa(prox);
  const titulo = nomeProj(p), site = /^https?:/.test(p.ctaUrl), url = site ? p.ctaUrl.replace('{l}', l === 'pt' ? 'pt' : 'en') : '#contato';
  const linha = (a, b) => b ? `<div><dt>${a}</dt><dd>${b}</dd></div>` : '';
  limpa.forEach(f => f()); limpa = [];

  miolo.innerHTML = `
  <section class="cp-abre" style="--cor:${k.cor};--sobre:${k.sobre};--dest:${k.dest}">
    <div class="cp-in">
      <div class="cp-linha"><button id="cpBack" type="button"><span aria-hidden="true">←</span> ${T.volta}</button>
        <span class="cp-onde">${atual + 1} ${T.de} ${P.length}</span></div>
      <div class="cp-cab">
        <h2 id="cpTitle" tabindex="-1" class="${titulo.length > 9 ? 'longo' : ''}">${titulo}</h2>
        <div><p id="cpLead">${traduz(p.t)}</p>
          <div class="cp-bts"><a class="cp-bt" href="${url}" ${site ? `target="_blank" rel="noopener" aria-label="${T.visitar} (${T.nova})"` : 'data-contato'}>${site ? T.visitar : T.falar}</a></div></div>
      </div>
      ${p.tela ? `<div class="cp-vitrine">${janela(p, 'pc', true)}</div>` : '<div class="cp-vazio"></div>'}
    </div>
  </section>

  <section ${p.tela ? 'style="padding-top:clamp(3rem,9vw,8rem)"' : ''}><div class="cp-in cp-brief">
    <div class="cp-texto">
      <h3>${T.desafio}</h3><p>${fala(c?.desafio) || p.challenge}</p>
      <h3>${T.solucao}</h3><p>${fala(c?.solucao) || p.solution}</p>
    </div>
    <dl class="cp-fatos">
      ${linha(T.situacao, traduz(p.status))}
      ${linha(T.tipo, traduz(p.meta.split(' · ')[0].toLowerCase().replace(/^./, x => x.toUpperCase())))}
      ${linha(T.idiomas, fala(c?.idiomas))}
      ${linha(T.feito, p.stack.replace(' e ', { pt: ' e ', en: ' and ', es: ' y ' }[l]))}
    </dl>
  </div></section>

  ${c?.tour ? `<section class="cp-tour"><div class="cp-in">
    <h3 class="g">${T.tour}</h3>
    <div class="cp-tour-in">
      <div class="cp-palco">${janela(p, 'pc')}</div>
      <ol class="cp-paradas">${c.tour.map((s, i) => `<li class="${i ? '' : 'on'}"><h4>${fala(s.h)}</h4><p>${fala(s.p)}</p></li>`).join('')}</ol>
    </div></div></section>` : ''}

  ${c?.cel ? `<section class="cp-cel" style="--cor:${k.celCor || '#EFECE8'}"><div class="cp-in cp-cel-in">
    <div><h3 class="g">${T.cel}</h3><p class="t">${fala(c.cel.p)}</p></div>
    ${janela(p, 'cel')}
  </div></section>` : ''}

  <section class="cp-fim"><div class="cp-in"><div><h3>${T.fim}</h3><p>${T.fimT}</p></div>
    <a class="cp-bt" href="#contato" data-contato>${T.conversar}</a></div></section>
  <button id="cpNext" type="button" style="--pcor:${kp.cor};--psobre:${kp.sobre}"><span class="cp-in" style="display:block"><small>${T.prox}</small><strong>${nomeProj(prox)}</strong></span></button>`;

  $('#cpBack').onclick = fechaCaso;
  $('#cpNext').onclick = () => abreCaso(atual + 1);
  miolo.querySelectorAll('[data-contato]').forEach(a => a.onclick = e => {
    e.preventDefault(); esconde(true); history.replaceState(null, '', '#contato'); $('#contato').scrollIntoView();
  });
  document.body.style.overflow = 'hidden';
  pag.classList.add('open'); pag.scrollTop = 0;
  daCapa.forEach(v => v.solta());
  for (const [sel, auto] of [['.cp-vitrine .viva', 'vista'], ['.cp-cel .viva', 'vista']]) {
    const e = miolo.querySelector(sel); if (e) { const v = ligaViva(e, auto, pag); limpa.push(v.fim); }
  }
  if (c?.tour) passeio(c.tour);
  $('#cpTitle').focus({ preventScroll: true });
}

function passeio(paradas) {
  const palco = miolo.querySelector('.cp-palco'), lis = [...miolo.querySelectorAll('.cp-paradas li')];
  const v = ligaViva(palco.querySelector('.viva'), '', pag);
  let n = -1, espera = 0;
  const ve = () => {
    // no computador o texto do meio manda; no celular, o que está logo abaixo da janela presa
    const linha = innerWidth >= 900 ? innerHeight * .52 : Math.min(innerHeight * .72, palco.getBoundingClientRect().bottom + 130);
    let novo = 0; lis.forEach((li, i) => { if (li.getBoundingClientRect().top <= linha) novo = i; });
    if (novo === n) return;
    n = novo; lis.forEach((li, i) => li.classList.toggle('on', i === n));
    clearTimeout(espera);
    // só vai quando a pessoa parou nesse texto, para o site não correr atrás de cada um
    espera = setTimeout(() => { if (v.fr) v.ir({ sel: paradas[n].sel, cena: !!paradas[n].anda, anda: reduce ? 0 : paradas[n].anda }); }, 140);
  };
  // a janela pode ser montada depois do texto já estar numa parada
  const ouve = v.ouve; v.ouve = m => { ouve(m); if (m === 'pronto') { if (n > 0) v.ir({ sel: paradas[n].sel, cena: !!paradas[n].anda, anda: reduce ? 0 : paradas[n].anda }); else comeca(); } };
  // a primeira parada só começa quando a janela já está à vista (na Tessaro, é aí que o celular toca)
  let visto = false, comecou = false;
  const comeca = () => { if (visto && !comecou && n === 0 && v.pronta) { comecou = true; v.ir({ sel: paradas[0].sel }); } };
  const olha = new IntersectionObserver(es => { visto = es.at(-1).isIntersecting; comeca(); }, { root: pag, threshold: .6 });
  olha.observe(palco.querySelector('.viva'));
  pag.addEventListener('scroll', ve, { passive: true });
  limpa.push(() => { pag.removeEventListener('scroll', ve); clearTimeout(espera); olha.disconnect(); v.fim(); }); ve();
}

function esconde(semFoco) {
  if (!pag.classList.contains('open')) return;
  limpa.forEach(f => f()); limpa = [];
  pag.classList.remove('open'); document.body.style.overflow = '';
  daCapa.forEach(v => { const r = v.el.getBoundingClientRect(); if (r.bottom > -350 && r.top < innerHeight + 350) v.monta(); });
  if (volta && !semFoco) volta.focus({ preventScroll: true });
  volta = null;
}
function abreCaso(idx) {
  const n = ((idx % P.length) + P.length) % P.length;
  desenha(n);
  if (location.hash !== `#caso/${n}`) history.pushState({ caso: n }, '', `#caso/${n}`);
}
function fechaCaso() {
  // "Voltar" fecha o caso de uma vez, mesmo depois de passar por vários projetos
  esconde(); history.replaceState(null, '', location.pathname + location.search);
}
function pelaBarra() { const m = location.hash.match(/^#caso\/(\d+)$/); if (m) desenha(+m[1]); else esconde(); }

$$('.open-case').forEach(b => b.addEventListener('click', () => { volta = b; setTimeout(() => abreCaso(+b.dataset.idx), 160); }));
addEventListener('popstate', pelaBarra);
addEventListener('hashchange', pelaBarra);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && pag.classList.contains('open')) fechaCaso(); });
$$('header a[href^="#"]').forEach(a => a.addEventListener('click', () => esconde(true)));
pelaBarra();
}
