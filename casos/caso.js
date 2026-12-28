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
const l = L;                                    // idioma atual: pt, en, es, fr ou it
const fala = v => v && typeof v === 'object' ? (v[l] || v.pt) : v;

const T = {
  pt:{volta:'Voltar aos projetos',de:'de',desafio:'O desafio',solucao:'A solução',situacao:'Situação',tipo:'Tipo',feito:'Feito com',idiomas:'Idiomas',tour:'Um passeio pelo site',cel:'No celular',prox:'Próximo projeto',fim:'O seu pode ser o próximo.',fimT:'Conte o que o seu negócio faz. Eu respondo com uma ideia e um valor.',conversar:'Vamos conversar',visitar:'Visitar o site',falar:'Falar sobre este projeto',rolar:'Rolar o site',pausar:'Pausar',nova:'abre em outra aba',mexer:'Mexer no site',vivo:'Site funcionando'},
  en:{volta:'Back to projects',de:'of',desafio:'The challenge',solucao:'The solution',situacao:'Status',tipo:'Type',feito:'Built with',idiomas:'Languages',tour:'A walk through the site',cel:'On the phone',prox:'Next project',fim:'Yours could be next.',fimT:'Tell me what your business does. I will reply with an idea and a price.',conversar:"Let's talk",visitar:'Visit the site',falar:'Ask about this project',rolar:'Scroll the site',pausar:'Pause',nova:'opens in a new tab',mexer:'Try the site',vivo:'Live site'},
  es:{volta:'Volver a los proyectos',de:'de',desafio:'El desafío',solucao:'La solución',situacao:'Estado',tipo:'Tipo',feito:'Hecho con',idiomas:'Idiomas',tour:'Un paseo por el sitio',cel:'En el celular',prox:'Próximo proyecto',fim:'El tuyo puede ser el próximo.',fimT:'Cuéntame qué hace tu negocio. Respondo con una idea y un precio.',conversar:'Hablemos',visitar:'Visitar el sitio',falar:'Hablar sobre este proyecto',rolar:'Recorrer el sitio',pausar:'Pausar',nova:'se abre en otra pestaña',mexer:'Usar el sitio',vivo:'Sitio funcionando'},
  fr:{volta:'Retour aux projets',de:'sur',desafio:'Le défi',solucao:'La solution',situacao:'Statut',tipo:'Type',feito:'Réalisé avec',idiomas:'Langues',tour:'Une visite du site',cel:'Sur mobile',prox:'Projet suivant',fim:'Le vôtre peut être le prochain.',fimT:'Dites-moi ce que fait votre entreprise. Je vous réponds avec une idée et un prix.',conversar:'Discutons-en',visitar:'Visiter le site',falar:'Parler de ce projet',rolar:'Faire défiler le site',pausar:'Pause',nova:'s’ouvre dans un nouvel onglet',mexer:'Essayer le site',vivo:'Site en fonctionnement'},
  it:{volta:'Torna ai progetti',de:'di',desafio:'La sfida',solucao:'La soluzione',situacao:'Stato',tipo:'Tipo',feito:'Realizzato con',idiomas:'Lingue',tour:'Un giro nel sito',cel:'Sul cellulare',prox:'Prossimo progetto',fim:'Il tuo può essere il prossimo.',fimT:'Raccontami cosa fa la tua attività. Ti rispondo con un’idea e un prezzo.',conversar:'Parliamone',visitar:'Visita il sito',falar:'Parla di questo progetto',rolar:'Scorri il sito',pausar:'Pausa',nova:'si apre in un’altra scheda',mexer:'Prova il sito',vivo:'Sito funzionante'}
}[l];

const CASOS = {
  choumi:{
    curto:'Choumi',
    fala:'pt en fr',
    idiomas:{pt:'Francês, português e inglês',en:'French, Portuguese and English',es:'Francés, portugués e inglés',fr:'Français, portugais et anglais',it:'Francese, portoghese e inglese'},
    desafio:{
      pt:'A Choumi cozinha, indica o Thermomix TM7 e faz parceria com marcas. São três assuntos para três públicos, e ela não mostra o rosto.',
      en:'Choumi cooks, recommends the Thermomix TM7 and partners with brands. Three subjects for three audiences, and she never shows her face.',
      es:'Choumi cocina, recomienda el Thermomix TM7 y colabora con marcas. Son tres temas para tres públicos, y ella no muestra el rostro.',fr:'Choumi cuisine, conseille le Thermomix TM7 et collabore avec des marques. Trois sujets pour trois publics, et elle ne montre pas son visage.',it:'Choumi cucina, consiglia il Thermomix TM7 e collabora con i marchi. Tre temi per tre pubblici, e lei non mostra il volto.'},
    solucao:{
      pt:'Cada assunto ganhou o seu bloco: primeiro a comida, depois ela, depois o TM7 e, por fim, as marcas. Quem chega só pela receita não esbarra em proposta comercial.',
      en:'Each subject got its own block: food first, then her, then the TM7 and finally the brands. Someone who came for a recipe never trips over a business pitch.',
      es:'Cada tema tiene su propio bloque: primero la comida, después ella, después el TM7 y, al final, las marcas. Quien llega por una receta no tropieza con una propuesta comercial.',fr:'Chaque sujet a son propre espace : la cuisine d’abord, puis elle, puis le TM7 et enfin les marques. Qui vient pour une recette ne tombe pas sur une offre commerciale.',it:'Ogni tema ha il suo spazio: prima il cibo, poi lei, poi il TM7 e infine i marchi. Chi arriva per una ricetta non inciampa in una proposta commerciale.'},
    tour:[
      {sel:'#inicio',h:{pt:'A comida chega primeiro',en:'Food comes first',es:'La comida llega primero',fr:'La cuisine arrive en premier',it:'Il cibo arriva per primo'},
       p:{pt:'O nome ocupa a tela e o prato gira sozinho. Dá para girar com o dedo também, e a cor da página muda junto com a receita.',en:'Her name fills the screen and the plate spins on its own. You can spin it with a finger too, and the page changes color with each recipe.',es:'El nombre ocupa la pantalla y el plato gira solo. También se puede girar con el dedo, y el color de la página cambia con cada receta.',fr:'Son nom remplit l’écran et l’assiette tourne toute seule. On peut aussi la faire tourner du doigt, et la page change de couleur à chaque recette.',it:'Il nome riempie lo schermo e il piatto gira da solo. Si può girare anche con il dito, e la pagina cambia colore a ogni ricetta.'}},
      {sel:'#receitas',h:{pt:'Receitas que dá para filtrar',en:'Recipes you can filter',es:'Recetas que se pueden filtrar',fr:'Des recettes à filtrer',it:'Ricette da filtrare'},
       p:{pt:'Carnes, massas, peixes ou doces. Tocar na foto mostra o que vai no prato e um truque de cozinha.',en:'Meat, pasta, fish or sweets. Tapping a photo shows what is on the plate and a kitchen tip.',es:'Carnes, pastas, pescados o dulces. Al tocar la foto aparece lo que lleva el plato y un truco de cocina.',fr:'Viandes, pâtes, poissons ou desserts. Toucher la photo montre ce qu’il y a dans l’assiette et une astuce de cuisine.',it:'Carni, pasta, pesce o dolci. Toccando la foto si vede cosa c’è nel piatto e un trucco di cucina.'}},
      {sel:'#sobre',h:{pt:'Ela aparece sem mostrar o rosto',en:'She is there without showing her face',es:'Ella aparece sin mostrar el rostro',fr:'Elle est là sans montrer son visage',it:'C’è, senza mostrare il volto'},
       p:{pt:'A ilustração do perfil, o café e o gato contam quem ela é. As fotos se espalham como numa bancada de verdade.',en:'The profile illustration, the coffee and the cat tell you who she is. The photos lie scattered as if on a real countertop.',es:'La ilustración del perfil, el café y el gato cuentan quién es. Las fotos quedan esparcidas como sobre una mesada de verdad.',fr:'L’illustration du profil, le café et le chat racontent qui elle est. Les photos s’éparpillent comme sur un vrai plan de travail.',it:'L’illustrazione del profilo, il caffè e il gatto raccontano chi è. Le foto sono sparse come su un vero piano da cucina.'}},
      {sel:'#cena',anda:9000,h:{pt:'O TM7 se monta em 3D',en:'The TM7 builds itself in 3D',es:'El TM7 se arma en 3D',fr:'Le TM7 s’assemble en 3D',it:'Il TM7 si monta in 3D'},
       p:{pt:'A rolagem encaixa peça por peça numa cozinha de azulejos, que muda de cor a cada etapa. No fim, anoitece e o jantar está pronto.',en:'Scrolling clicks each part into place in a tiled kitchen that changes color at every stage. At the end, night falls and dinner is ready.',es:'El desplazamiento encaja pieza por pieza en una cocina de azulejos que cambia de color en cada etapa. Al final anochece y la cena está lista.',fr:'Le défilement emboîte chaque pièce dans une cuisine carrelée qui change de couleur à chaque étape. À la fin, la nuit tombe et le dîner est prêt.',it:'Lo scorrimento incastra pezzo dopo pezzo in una cucina di piastrelle che cambia colore a ogni fase. Alla fine scende la notte e la cena è pronta.'}},
      {sel:'#cupom',h:{pt:'O cupom é de raspar',en:'The coupon is a scratch card',es:'El cupón se raspa',fr:'Le code promo se gratte',it:'Il coupon si gratta'},
       p:{pt:'O código fica escondido embaixo do dourado. Quem não quer ou não consegue raspar tem um botão que mostra tudo.',en:'The code hides under the gold. Anyone who would rather not scratch, or cannot, has a button that reveals it.',es:'El código está escondido bajo el dorado. Quien no quiere o no puede raspar tiene un botón que lo muestra.',fr:'Le code se cache sous la couche dorée. Si l’on ne veut pas ou ne peut pas gratter, un bouton le révèle.',it:'Il codice è nascosto sotto l’oro. Chi non vuole o non può grattare ha un pulsante che lo mostra.'}},
      {sel:'#marcas',h:{pt:'A marca monta a própria proposta',en:'Brands write their own brief',es:'La marca arma su propia propuesta',fr:'La marque prépare sa propre demande',it:'Il marchio scrive la sua proposta'},
       p:{pt:'Ela escolhe o formato, escreve o produto e vê a comanda se preencher ao lado. No fim, sai um e-mail pronto para enviar.',en:'They pick a format, type the product and watch the order slip fill in beside it. The result is an email ready to send.',es:'Elige el formato, escribe el producto y ve cómo la comanda se completa al lado. Al final sale un correo listo para enviar.',fr:'Elle choisit le format, écrit le produit et voit le bon de commande se remplir à côté. À la fin, un e-mail est prêt à envoyer.',it:'Sceglie il formato, scrive il prodotto e vede la comanda compilarsi accanto. Alla fine c’è un’e-mail pronta da inviare.'}}
    ],
    cel:{
      p:{pt:'O menu vira uma mesa posta, e cada prato leva a uma parte da página. O cupom se raspa com o dedo, como tem que ser.',en:'The menu becomes a laid table, and each plate leads to a part of the page. The coupon is scratched with a finger, as it should be.',es:'El menú se vuelve una mesa servida, y cada plato lleva a una parte de la página. El cupón se raspa con el dedo, como debe ser.',fr:'Le menu devient une table dressée, et chaque assiette mène à une partie de la page. Le code se gratte du doigt, comme il se doit.',it:'Il menù diventa una tavola apparecchiata, e ogni piatto porta a una parte della pagina. Il coupon si gratta con il dito, come dev’essere.'}}
  },

  espacob:{
    curto:'Espaço B',
    idiomas:{pt:'Português',en:'Portuguese',es:'Portugués',fr:'Portugais',it:'Portoghese'},
    desafio:{
      pt:'Quem procura um estúdio de sobrancelhas e cílios tem medo de ficar artificial, de doer e de não saber quem vai atender. Tudo isso antes de mandar a primeira mensagem.',
      en:'People looking for a brow and lash studio worry about looking fake, about pain and about who will treat them. All of that before sending the first message.',
      es:'Quien busca un estudio de cejas y pestañas teme quedar artificial, que duela y no saber quién la va a atender. Todo eso antes de enviar el primer mensaje.',fr:'Qui cherche un studio de sourcils et de cils craint un résultat artificiel, la douleur et de ne pas savoir qui va s’en occuper. Tout cela avant même le premier message.',it:'Chi cerca uno studio di sopracciglia e ciglia teme un effetto finto, il dolore e di non sapere chi se ne occuperà. Tutto questo prima ancora del primo messaggio.'},
    solucao:{
      pt:'A página conversa antes de vender. Ela pergunta o que incomoda, mostra o atendimento passo a passo, apresenta a equipe e só então pede o horário.',
      en:'The page talks before it sells. It asks what bothers you, shows the visit step by step, introduces the team and only then asks for a time.',
      es:'La página conversa antes de vender. Pregunta qué incomoda, muestra la atención paso a paso, presenta al equipo y recién entonces pide el horario.',fr:'La page discute avant de vendre. Elle demande ce qui gêne, montre la séance étape par étape, présente l’équipe et ne propose un rendez-vous qu’ensuite.',it:'La pagina parla prima di vendere. Chiede cosa non va, mostra il trattamento passo dopo passo, presenta il team e solo allora propone l’appuntamento.'},
    tour:[
      {sel:'#top',h:{pt:'O estúdio logo de cara',en:'The studio, right away',es:'El estudio de entrada',fr:'Le studio, d’entrée',it:'Lo studio, subito'},
       p:{pt:'A logo brilha na abertura e a foto mostra quem atende e onde. Os horários e o botão de agendar já ficam à vista.',en:'The logo glows on opening and the photo shows who treats you and where. Opening hours and the booking button are already in sight.',es:'El logo brilla al abrir y la foto muestra quién atiende y dónde. Los horarios y el botón para reservar ya quedan a la vista.',fr:'Le logo brille à l’ouverture et la photo montre qui reçoit et où. Les horaires et le bouton de rendez-vous sont déjà visibles.',it:'Il logo brilla in apertura e la foto mostra chi ti accoglie e dove. Gli orari e il pulsante per prenotare sono già in vista.'}},
      {sel:'#check',h:{pt:'Um diagnóstico em frases',en:'A diagnosis made of phrases',es:'Un diagnóstico en frases',fr:'Un diagnostic en phrases',it:'Una diagnosi fatta di frasi'},
       p:{pt:'A pessoa toca nas frases que já passaram pela cabeça dela. A barra enche e o site sugere o próximo passo.',en:'You tap the phrases that have crossed your mind. The bar fills up and the site suggests the next step.',es:'La persona toca las frases que ya se le pasaron por la cabeza. La barra se llena y el sitio sugiere el próximo paso.',fr:'On touche les phrases qui nous ont déjà traversé l’esprit. La barre se remplit et le site suggère la prochaine étape.',it:'Si toccano le frasi che ci sono già passate per la testa. La barra si riempie e il sito suggerisce il passo successivo.'}},
      {sel:'#proc',anda:9000,h:{pt:'A mão acompanha a rolagem',en:'The hand follows the scroll',es:'La mano acompaña el desplazamiento',fr:'La main suit le défilement',it:'La mano segue lo scorrimento'},
       p:{pt:'São seis passos, do primeiro contato ao cuidado em casa. A mão muda de gesto e a trilha rosa acende a cada número.',en:'Six steps, from first contact to care at home. The hand changes gesture and the pink trail lights up at each number.',es:'Son seis pasos, del primer contacto al cuidado en casa. La mano cambia de gesto y el camino rosa se enciende en cada número.',fr:'Six étapes, du premier contact aux soins à la maison. La main change de geste et le chemin rose s’allume à chaque numéro.',it:'Sei passi, dal primo contatto alla cura a casa. La mano cambia gesto e il percorso rosa si accende a ogni numero.'}},
      {sel:'#equipe',anda:9000,h:{pt:'A equipe pendurada no varal',en:'The team on a clothesline',es:'El equipo colgado de una cuerda',fr:'L’équipe sur une corde à linge',it:'Il team appeso a un filo'},
       p:{pt:'As fotos balançam presas por clipes. A página se aproxima de cada profissional, conta a história dela e volta para o grupo.',en:'The photos sway from their clips. The page moves in on each professional, tells her story and returns to the group.',es:'Las fotos se balancean sujetas con clips. La página se acerca a cada profesional, cuenta su historia y vuelve al grupo.',fr:'Les photos se balancent, tenues par des pinces. La page s’approche de chaque professionnelle, raconte son histoire et revient au groupe.',it:'Le foto dondolano appese alle mollette. La pagina si avvicina a ogni professionista, racconta la sua storia e torna al gruppo.'}},
      {sel:'#agendar',h:{pt:'O pedido de horário sai pronto',en:'The booking request writes itself',es:'La reserva sale lista',fr:'La demande de rendez-vous s’écrit seule',it:'La richiesta esce già pronta'},
       p:{pt:'Serviço, dia e horário em poucos toques. O WhatsApp abre com a mensagem escrita, e a equipe só confirma.',en:'Service, day and time in a few taps. WhatsApp opens with the message written, and the team just confirms.',es:'Servicio, día y horario en pocos toques. WhatsApp se abre con el mensaje escrito y el equipo solo confirma.',fr:'Prestation, jour et heure en quelques touches. WhatsApp s’ouvre avec le message écrit, et l’équipe n’a plus qu’à confirmer.',it:'Servizio, giorno e orario in pochi tocchi. WhatsApp si apre con il messaggio scritto e il team deve solo confermare.'}}
    ],
    cel:{
      p:{pt:'A foto ocupa o topo e o texto entra por cima dela. O passo a passo e o varal foram redesenhados para caber na mão.',en:'The photo fills the top and the text comes in over it. The step by step and the clothesline were redesigned to fit in your hand.',es:'La foto ocupa la parte de arriba y el texto entra por encima. El paso a paso y la cuerda se rediseñaron para caber en la mano.',fr:'La photo occupe le haut et le texte arrive par-dessus. Les étapes et la corde à linge ont été redessinées pour tenir dans la main.',it:'La foto occupa la parte alta e il testo entra sopra. I passi e il filo sono stati ridisegnati per stare in una mano.'}}
  },

  tgatelie:{
    curto:'TG Ateliê',
    idiomas:{pt:'Português e inglês',en:'Portuguese and English',es:'Portugués e inglés',fr:'Portugais et anglais',it:'Portoghese e inglese'},
    desafio:{pt:'Cada cuia sai de um jeito: linha, modelo, cor da resina, folha de ouro, flor, pingente. Explicar tudo isso no WhatsApp, cliente por cliente, toma o tempo de quem faz as peças à mão.',en:'Every gourd turns out different: line, model, resin color, gold leaf, flower, charm. Explaining all of it on WhatsApp, customer by customer, eats the time of someone who makes each piece by hand.',es:'Cada mate sale distinto: línea, modelo, color de la resina, hoja de oro, flor, dije. Explicar todo eso por WhatsApp, cliente por cliente, le quita tiempo a quien hace las piezas a mano.',fr:'Chaque calebasse est différente : ligne, modèle, couleur de la résine, feuille d’or, fleur, pendentif. Tout expliquer sur WhatsApp, client par client, prend du temps à celle qui fabrique les pièces à la main.',it:'Ogni tazza da mate è diversa: linea, modello, colore della resina, foglia d’oro, fiore, ciondolo. Spiegare tutto su WhatsApp, cliente per cliente, ruba tempo a chi fa i pezzi a mano.'},
    solucao:{pt:'A página mostra as opções com foto e deixa a pessoa montar a cuia dela. O que ela escolhe vai para uma sacola, e a conversa já começa com o pedido escrito.',en:'The page shows the options with photos and lets people put their own gourd together. What they choose goes into a bag, and the conversation starts with the order already written.',es:'La página muestra las opciones con fotos y deja que cada persona arme su mate. Lo que elige va a una bolsa, y la conversación empieza con el pedido ya escrito.',fr:'La page montre les options en photo et laisse chacun composer sa calebasse. Les choix vont dans un panier, et la conversation commence avec la commande déjà écrite.',it:'La pagina mostra le opzioni con le foto e lascia comporre la propria tazza. Le scelte vanno in un carrello, e la conversazione inizia con l’ordine già scritto.'},
    tour:[
      {sel:'main',h:{pt:'A cuia ocupa a cena',en:'The gourd takes the stage',es:'El mate ocupa la escena',fr:'La calebasse entre en scène',it:'La tazza entra in scena'},
       p:{pt:'As quatro linhas se revezam na abertura, cada uma com a sua placa de flores. Um anel dourado mostra quanto falta para a próxima.',en:'The four lines take turns in the opening, each with its own flower plaque. A golden ring shows how long until the next one.',es:'Las cuatro líneas se turnan en la apertura, cada una con su placa de flores. Un anillo dorado muestra cuánto falta para la próxima.',fr:'Les quatre lignes se relaient à l’ouverture, chacune avec sa plaque de fleurs. Un anneau doré indique le temps restant avant la suivante.',it:'Le quattro linee si alternano in apertura, ognuna con la sua targa di fiori. Un anello dorato mostra quanto manca alla prossima.'}},
      {sel:'#colecoes',h:{pt:'Quatro linhas para comparar',en:'Four lines to compare',es:'Cuatro líneas para comparar',fr:'Quatre lignes à comparer',it:'Quattro linee da confrontare'},
       p:{pt:'Flores Naturais, Glam, Romance e Imperial. Um toque troca a cuia, a história da linha e a ocasião em que ela combina.',en:'Flores Naturais, Glam, Romance and Imperial. One tap changes the gourd, the story of the line and the occasion it suits.',es:'Flores Naturais, Glam, Romance e Imperial. Un toque cambia el mate, la historia de la línea y la ocasión con la que combina.',fr:'Flores Naturais, Glam, Romance et Imperial. Une touche change la calebasse, l’histoire de la ligne et l’occasion qui lui va.',it:'Flores Naturais, Glam, Romance e Imperial. Un tocco cambia la tazza, la storia della linea e l’occasione giusta.'}},
      {sel:'#personalize',h:{pt:'O passo a passo tem forma de cuia',en:'The steps are shaped like gourds',es:'El paso a paso tiene forma de mate',fr:'Des étapes en forme de calebasse',it:'I passi hanno la forma di una tazza'},
       p:{pt:'São quatro escolhas, da linha aos acessórios. Cada uma abre uma janela com fotos, e a sacola guarda tudo.',en:'Four choices, from the line to the accessories. Each one opens a window with photos, and the bag keeps everything.',es:'Son cuatro elecciones, de la línea a los accesorios. Cada una abre una ventana con fotos, y la bolsa lo guarda todo.',fr:'Quatre choix, de la ligne aux accessoires. Chacun ouvre une fenêtre avec des photos, et le panier garde tout.',it:'Quattro scelte, dalla linea agli accessori. Ognuna apre una finestra con le foto, e il carrello conserva tutto.'}},
      {sel:'#afetivas',h:{pt:'Antes, a flor. Depois, a cuia',en:'First a flower, then a gourd',es:'Antes, la flor. Después, el mate',fr:'D’abord la fleur, puis la calebasse',it:'Prima il fiore, poi la tazza'},
       p:{pt:'Arrastando a linha do meio, dá para ver a flor virar parte da resina. É a explicação mais curta para um trabalho delicado.',en:'Drag the line in the middle and watch the flower become part of the resin. It is the shortest way to explain delicate work.',es:'Al arrastrar la línea del medio se ve cómo la flor pasa a ser parte de la resina. Es la explicación más corta para un trabajo delicado.',fr:'En faisant glisser la ligne du milieu, on voit la fleur entrer dans la résine. C’est l’explication la plus courte d’un travail délicat.',it:'Trascinando la linea al centro si vede il fiore entrare nella resina. È la spiegazione più breve di un lavoro delicato.'}},
      {sel:'#pedido',h:{pt:'O pedido vai escrito',en:'The order arrives written',es:'El pedido llega escrito',fr:'La commande arrive écrite',it:'L’ordine arriva scritto'},
       p:{pt:'Nome, linha, quantidade e detalhes. A página monta a mensagem, abre o WhatsApp e não guarda nenhum dado.',en:'Name, line, quantity and details. The page writes the message, opens WhatsApp and stores no data.',es:'Nombre, línea, cantidad y detalles. La página arma el mensaje, abre WhatsApp y no guarda ningún dato.',fr:'Nom, ligne, quantité et détails. La page rédige le message, ouvre WhatsApp et ne conserve aucune donnée.',it:'Nome, linea, quantità e dettagli. La pagina prepara il messaggio, apre WhatsApp e non salva alcun dato.'}}
    ],
    cel:{
      p:{pt:'A abertura fica centralizada e a sacola não sai do canto da tela. As janelas de opções passam com o dedo, uma foto por vez.',en:'The opening is centered and the bag never leaves the corner of the screen. The option windows are swiped with a finger, one photo at a time.',es:'La apertura queda centrada y la bolsa no se mueve de la esquina de la pantalla. Las ventanas de opciones se pasan con el dedo, una foto a la vez.',fr:'L’ouverture est centrée et le panier reste au coin de l’écran. Les fenêtres d’options défilent du doigt, une photo à la fois.',it:'L’apertura è centrata e il carrello resta nell’angolo dello schermo. Le finestre delle opzioni si sfogliano con il dito, una foto alla volta.'}}
  },

  tessaro:{
    curto:'Tessaro',
    fala:'pt en es',   // idiomas do site; sem esta linha, vale português e inglês
    idiomas:{pt:'Português, inglês e espanhol',en:'Portuguese, English and Spanish',es:'Portugués, inglés y español',fr:'Portugais, anglais et espagnol',it:'Portoghese, inglese e spagnolo'},
    desafio:{pt:'Uma cabana para dois na mata de Caxias do Sul. No Airbnb, ela aparece com o mesmo espaço e a mesma moldura de qualquer outro anúncio, e o silêncio de lá não cabe numa lista.',en:'A cabin for two in the woods of Caxias do Sul. On Airbnb it gets the same space and the same frame as any other listing, and the quiet of the place does not fit in a list.',es:'Una cabaña para dos en el bosque de Caxias do Sul. En Airbnb tiene el mismo espacio y el mismo marco que cualquier otro anuncio, y el silencio del lugar no cabe en una lista.',fr:'Une cabane pour deux dans la forêt de Caxias do Sul. Sur Airbnb, elle a la même place et le même cadre que n’importe quelle annonce, et le silence du lieu ne tient pas dans une liste.',it:'Una casetta per due nel bosco di Caxias do Sul. Su Airbnb ha lo stesso spazio e la stessa cornice di qualsiasi annuncio, e il silenzio del posto non sta in un elenco.'},
    solucao:{pt:'O site faz a pessoa sentir o lugar antes de ver a data. O celular se cala, a cabana acende, o riacho corre na foto. A reserva vem depois, no Airbnb ou direto com a Tania.',en:'The site lets people feel the place before they look at dates. The phone goes quiet, the cabin lights up, the creek runs inside the photo. Booking comes later, on Airbnb or directly with Tania.',es:'El sitio hace sentir el lugar antes de mirar fechas. El celular se calla, la cabaña se enciende, el arroyo corre dentro de la foto. La reserva viene después, en Airbnb o directo con Tania.',fr:'Le site fait ressentir le lieu avant de regarder les dates. Le téléphone se tait, la cabane s’allume, le ruisseau coule dans la photo. La réservation vient après, sur Airbnb ou directement avec Tania.',it:'Il sito fa sentire il luogo prima di guardare le date. Il telefono tace, la casetta si accende, il ruscello scorre nella foto. La prenotazione viene dopo, su Airbnb o direttamente con Tania.'},
    tour:[
      {sel:'#topo',h:{pt:'O mundo chama, e a pessoa silencia',en:'The world calls, and you silence it',es:'El mundo llama, y uno lo silencia',fr:'Le monde appelle, on le met en silencieux',it:'Il mondo chiama, e tu lo silenzi'},
       p:{pt:'Avisos de trabalho, trânsito e banco se empilham sobre a tela. Uma chave cala tudo, e a cabana aparece com o som da mata.',en:'Notifications from work, traffic and the bank pile up on the screen. One switch silences them all, and the cabin appears with the sound of the forest.',es:'Avisos del trabajo, del tránsito y del banco se apilan en la pantalla. Una llave calla todo, y la cabaña aparece con el sonido del bosque.',fr:'Les alertes du travail, du trafic et de la banque s’empilent sur l’écran. Un interrupteur les fait taire, et la cabane apparaît avec le son de la forêt.',it:'Gli avvisi di lavoro, traffico e banca si accumulano sullo schermo. Un interruttore zittisce tutto, e la casetta appare con il suono del bosco.'}},
      {sel:'#conforto',h:{pt:'O conforto vem em fotos grandes',en:'Comfort comes in large photos',es:'El confort llega en fotos grandes',fr:'Le confort en grandes photos',it:'Il comfort in grandi foto'},
       p:{pt:'Cama, banheira com vista e cozinha. Cada foto abre em tela cheia, e a lista do que está incluso fica logo abaixo.',en:'Bed, bathtub with a view and kitchen. Each photo opens full screen, and the list of what is included sits right below.',es:'Cama, bañera con vista y cocina. Cada foto se abre en pantalla completa, y la lista de lo incluido queda justo debajo.',fr:'Lit, baignoire avec vue et cuisine. Chaque photo s’ouvre en plein écran, et la liste de ce qui est inclus se trouve juste en dessous.',it:'Letto, vasca con vista e cucina. Ogni foto si apre a tutto schermo, e l’elenco di ciò che è incluso è subito sotto.'}},
      {sel:'#arvore',h:{pt:'As avaliações nascem no galho',en:'Reviews grow on the branch',es:'Las reseñas nacen en la rama',fr:'Les avis poussent sur la branche',it:'Le recensioni nascono sul ramo'},
       p:{pt:'Cada folha traz a frase de um hóspede e balança como se ventasse. Tocar nela aproxima o texto para ler com calma.',en:'Each leaf carries a guest’s words and sways as if in the wind. Tapping it brings the text closer for a calm read.',es:'Cada hoja trae la frase de un huésped y se mece como con el viento. Al tocarla, el texto se acerca para leer con calma.',fr:'Chaque feuille porte les mots d’un hôte de passage et se balance comme au vent. La toucher rapproche le texte pour le lire tranquillement.',it:'Ogni foglia porta le parole di un ospite e oscilla come al vento. Toccandola, il testo si avvicina per leggerlo con calma.'}},
      {sel:'#dia',h:{pt:'Um dia inteiro para espiar',en:'A whole day to peek at',es:'Un día entero para espiar',fr:'Une journée entière à découvrir',it:'Un giorno intero da sbirciare'},
       p:{pt:'Do café das 8h à fogueira das 19h. A cachoeira e o fogo se movem dentro das próprias fotos.',en:'From breakfast at 8 to the bonfire at 7 in the evening. The waterfall and the fire move inside the photos themselves.',es:'Del desayuno de las 8 a la fogata de las 19. La cascada y el fuego se mueven dentro de las propias fotos.',fr:'Du petit déjeuner de 8 h au feu de camp de 19 h. La cascade et le feu bougent à l’intérieur même des photos.',it:'Dalla colazione delle 8 al falò delle 19. La cascata e il fuoco si muovono dentro le foto stesse.'}},
      {sel:'#regiao',h:{pt:'O mapa é de quem mora ali',en:'The map comes from someone who lives there',es:'El mapa es de quien vive allí',fr:'La carte vient de quelqu’un du coin',it:'La mappa è di chi vive lì'},
       p:{pt:'Padaria, vinícolas e cervejaria que a Tania indica. Um toque desenha o trajeto a partir da cabana e diz o tempo de carro.',en:'The bakery, wineries and brewery Tania recommends. One tap draws the route from the cabin and gives the drive time.',es:'La panadería, las bodegas y la cervecería que recomienda Tania. Un toque dibuja el camino desde la cabaña y dice el tiempo en auto.',fr:'La boulangerie, les domaines viticoles et la brasserie que Tania recommande. Une touche trace le trajet depuis la cabane et donne le temps en voiture.',it:'Il panificio, le cantine e il birrificio che consiglia Tania. Un tocco disegna il percorso dalla casetta e dice quanto ci vuole in auto.'}},
      {sel:'#reservar',h:{pt:'Dois caminhos para reservar',en:'Two ways to book',es:'Dos caminos para reservar',fr:'Deux chemins pour réserver',it:'Due strade per prenotare'},
       p:{pt:'A pessoa marca os dias e escolhe: ver o valor no Airbnb ou falar com a Tania, com as datas já escritas na mensagem.',en:'You pick the days and choose: see the price on Airbnb or talk to Tania, with the dates already in the message.',es:'La persona marca los días y elige: ver el precio en Airbnb o hablar con Tania, con las fechas ya escritas en el mensaje.',fr:'On choisit ses jours, puis : voir le prix sur Airbnb ou parler à Tania, avec les dates déjà écrites dans le message.',it:'Si scelgono i giorni e poi: vedere il prezzo su Airbnb o parlare con Tania, con le date già scritte nel messaggio.'}}
    ],
    cel:{
      p:{pt:'Os avisos cobrem a tela como num celular de verdade, e a chave fica na altura do polegar. O dia na cabana passa para o lado, foto por foto.',en:'The notifications cover the screen like on a real phone, and the switch sits within reach of your thumb. The day at the cabin swipes sideways, photo by photo.',es:'Los avisos cubren la pantalla como en un celular de verdad, y la llave queda a la altura del pulgar. El día en la cabaña pasa hacia el costado, foto por foto.',fr:'Les alertes couvrent l’écran comme sur un vrai téléphone, et l’interrupteur est à portée du pouce. La journée à la cabane défile sur le côté, photo par photo.',it:'Gli avvisi coprono lo schermo come su un vero telefono, e l’interruttore è a portata di pollice. La giornata nella casetta scorre di lato, foto dopo foto.'}}
  }
};

const pag = $('#casePage'), miolo = $('#cpMiolo');

/* ---------- site vivo na janela ---------- */
const nomeProj = p => (CASOS[p.id] && CASOS[p.id].curto) || p.n;
const PLAY = '<svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg><svg class="pausa" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
// tipo: pc (1440 x 900) ou cel (390 x 844)
const janela = (p, tipo, controles) => {
  const cel = tipo === 'cel';
  return `<div class="viva ${cel ? 'cel' : 'pc'}" data-w="${cel ? 390 : 1440}" data-h="${cel ? 844 : 900}" data-src="${p.tela.pasta}site/index.html" data-nome="${nomeProj(p)}" data-fala="${CASOS[p.id]?.fala || 'pt en'}">
    ${cel ? '' : `<div class="viva-topo"><i></i><i></i><i></i><span>${p.tela.host}</span>${controles ? `<button type="button" class="viva-mexe">${T.mexer}</button>` : ''}<button type="button" class="viva-bt" aria-label="${T.rolar}: ${nomeProj(p)}">${PLAY}</button></div>`}
    <div class="viva-tela">${cel ? '' : `<img src="${p.tela.pasta}capa.webp" srcset="${p.tela.pasta}capa-m.webp 640w, ${p.tela.pasta}capa.webp 1100w" sizes="(min-width:768px) 650px, 80vw" loading="lazy" alt="" width="1100" height="688">`}</div>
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
    f.name = `vitrine-${el.dataset.fala.split(' ').includes(l) ? l : 'en'}-${Math.random().toString(36).slice(2)}`;   // o site lê o idioma daqui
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
      ${linha(T.feito, p.stack.replace(' e ', { pt: ' e ', en: ' and ', es: ' y ', fr: ' et ', it: ' e ' }[l]))}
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
