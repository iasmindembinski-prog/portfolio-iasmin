/* Diagnóstico "Não sabe o que pedir?": perguntas e opções em 5 idiomas.
   Textos: T. Regras da sugestão: recomenda(). Nada é guardado: a mensagem só é montada e aberta no WhatsApp. */
(() => {
  const caixa = document.getElementById('descobrir');
  if (!caixa) return;

  const NICHO = ['local', 'viagem', 'estetica', 'atelie', 'ong', 'b2b', 'outro'];
  const META = ['bio', 'inst', 'cat', 'leads', 'loja', 'bil', 'din', 'red', 'port'];
  const FREQ = ['rara', 'mensal', 'diaria'];
  const TOTAL = 6;

  const T = {
    pt: {
      passo: (a, b) => `Etapa ${a} de ${b}`, volta: 'Voltar', prox: 'Próximo', ver: 'Ver diagnóstico completo', refaz: 'Refazer diagnóstico',
      q: [
        ['Qual é o nicho ou tipo do seu negócio?', 'Escolha a opção que melhor representa o seu projeto hoje.'],
        ['Quais são os objetivos do seu site?', 'Pode marcar mais de uma opção. É ideal para projetos híbridos, como institucional com catálogo.'],
        ['Com que frequência você muda preços, catálogo ou conteúdo?', 'Isso define a melhor forma de manter o site atualizado sem dor de cabeça.'],
        ['Identificação e prazo', 'Nome e Instagram são opcionais e ajudam a personalizar o orçamento.'],
        ['Briefing criativo do pedido (opcional)', 'Conte o que você imagina para o visual do site. Pode preencher só o que já tiver definido.'],
        ['Revisão rápida antes do resultado', 'Confira suas escolhas. Se estiver tudo certo, veja o diagnóstico.']
      ],
      nicho: ['Negócio local / Comércio / Loja', 'Agência de viagens / Turismo / Pousada', 'Estética / Clínica / Profissional autônomo', 'Ateliê / Artesanato / Sob encomenda', 'ONG / Projeto social / Associação', 'Empresa B2B / Escritório / Serviços', 'Outro'],
      meta: ['Organizar links do Instagram (link na bio)', 'Apresentar a empresa e passar credibilidade (institucional)', 'Mostrar catálogo de produtos, serviços ou roteiros, com botão para o WhatsApp', 'Captar contatos e orçamentos com formulário ou botão direto', 'Vender com carrinho, pagamento no site e frete automático (e-commerce)', 'Versão bilíngue (PT/EN ou outro idioma) para turistas ou público internacional', 'Ter área de membros, login ou sistema próprio (dinâmico)', 'Renovar um site que já existe (redesign)', 'Mostrar meus trabalhos e projetos (portfólio)'],
      curta: ['Link na bio', 'Site institucional', 'Catálogo com WhatsApp', 'Captação de contatos e orçamentos', 'E-commerce com carrinho, pagamento e frete', 'Versão bilíngue', 'Área de membros, login ou sistema próprio', 'Redesign de site existente', 'Portfólio de trabalhos'],
      freq: ['Rara, poucas vezes ao ano', 'Mensal ou por temporada (pacotes de viagem, promoções, coleções)', 'Semanal ou diária, com estoque vivo'],
      nome: ['Nome da pessoa ou empresa (opcional)', 'Ex.: Agência Sol & Mar / Maria Silva'], rede: ['Instagram ou site atual (opcional)', 'Ex.: @suaempresa ou seusite.com.br'],
      prazo: 'Para quando você precisa?',
      ideia: ['Conte sobre o site, o que você quer e o que tem em mente', 'Objetivo, público, seções desejadas ou ideias principais'],
      cor: ['Cores da marca', 'Ex.: preto, off-white e amarelo-claro'], estilo: 'Estilo visual (escolha um ou mais)', estilos: ['Minimalista', 'Editorial', 'Sofisticado', 'Colorido', 'Alto contraste', 'Acolhedor', 'Moderno'],
      fonte: ['Fontes / tipografia desejada', 'Ex.: serifada editorial, moderna sem serifa ou nome da fonte'], ref: ['Links de sites ou imagens de referência', 'Sites, Pinterest, Google Drive ou Instagram'], dica: 'Você também pode anexar imagens e prints direto na conversa do WhatsApp.',
      rot: { nicho: 'Nicho', meta: 'Objetivos', freq: 'Atualização', id: 'Projeto', prazo: 'Prazo', brief: 'Briefing criativo', ideia: 'Ideia', cor: 'Cores', estilo: 'Estilo', fonte: 'Fontes', ref: 'Referências', sol: 'Solução recomendada', plano: 'Plano sugerido' },
      s: { din: 'Sistema web / Área de membros', eco: 'E-commerce completo', hib: 'Site institucional + catálogo editável', cat: 'Catálogo digital editável', red: 'Redesign de site existente', port: 'Portfólio', bio: 'Página de bio / Mini-site', inst: 'Site institucional', land: 'Landing page de conversão', catw: 'Catálogo com WhatsApp', bil: 'Versão bilíngue' },
      d: { din: 'Como o projeto envolve login, área de membros ou regras próprias, ele precisa de um sistema com banco de dados.', eco: 'Para vender com carrinho, pagamento, frete e estoque vivo, uso a Nuvemshop. Ela é profissional e evita construir tudo do zero, mas a plataforma pode cobrar mensalidade própria.', cat: 'Ideal para quem atualiza preços, pacotes ou coleções todo mês ou por temporada. O site continua rápido e você edita por uma planilha simples.', red: 'Renovo o visual, a versão de celular, a acessibilidade e o caminho até o contato do seu site atual.', bio: 'Uma página rápida para organizar seus principais links do Instagram com a cara da sua marca.', mix: 'Seu projeto combina mais de uma frente em um só site, fácil de navegar.', std: 'Uma página rápida e leve para apresentar sua marca e levar o cliente direto ao contato.' },
      plano: 'Plano recomendado', entra: 'O que entra na sua estrutura', exemplo: 'Veja um caso parecido:', fim: 'Envie o diagnóstico no WhatsApp para alinharmos prazo, conteúdo e valor.', priv: 'Nenhum dado é guardado. A mensagem só é montada e aberta no seu WhatsApp.',
      pede: 'Enviar pelo WhatsApp', leva: 'Levar para o formulário', titulo: 'Diagnóstico de site ideal'
    },
    en: {
      passo: (a, b) => `Step ${a} of ${b}`, volta: 'Back', prox: 'Next', ver: 'See the full diagnosis', refaz: 'Start over',
      q: [
        ['What is your niche or type of business?', 'Pick the option that best describes your project today.'],
        ['What are the goals of your site?', 'You can pick more than one. It works well for mixed projects, such as a company site with a catalog.'],
        ['How often do you change prices, catalog or content?', 'This tells us the best way to keep your site up to date without a headache.'],
        ['Your details and deadline', 'Name and Instagram are optional and help me tailor the quote.'],
        ['Creative brief (optional)', 'Tell me how you picture the look of the site. Fill in only what you already know.'],
        ['Quick review before the result', 'Check your choices. If all is well, see the diagnosis.']
      ],
      nicho: ['Local business / Shop / Store', 'Travel agency / Tourism / Inn', 'Beauty / Clinic / Self-employed professional', 'Studio / Crafts / Made to order', 'NGO / Social project / Association', 'B2B company / Office / Services', 'Other'],
      meta: ['Organize my Instagram links (link in bio)', 'Present the company and build credibility', 'Show a catalog of products, services or tours, with a WhatsApp button', 'Get leads and quote requests with a form or a direct button', 'Sell with a cart, on-site payment and automatic shipping (e-commerce)', 'Bilingual version (PT/EN or another language) for tourists or an international audience', 'Have a members area, login or custom system', 'Renew a site that already exists (redesign)', 'Show my work and projects (portfolio)'],
      curta: ['Link in bio', 'Company website', 'Catalog with WhatsApp', 'Leads and quote requests', 'E-commerce with cart, payment and shipping', 'Bilingual version', 'Members area, login or custom system', 'Redesign of an existing site', 'Work portfolio'],
      freq: ['Rarely, a few times a year', 'Monthly or by season (travel packages, offers, collections)', 'Weekly or daily, with live stock'],
      nome: ['Your name or company (optional)', 'E.g. Sun & Sea Travel / Maria Silva'], rede: ['Instagram or current site (optional)', 'E.g. @yourcompany or yoursite.com'],
      prazo: 'When do you need it?',
      ideia: ['Tell me about the site, what you want and what you have in mind', 'Goal, audience, sections or main ideas'],
      cor: ['Brand colors', 'E.g. black, off-white and light yellow'], estilo: 'Visual style (pick one or more)', estilos: ['Minimalist', 'Editorial', 'Sophisticated', 'Colorful', 'High contrast', 'Cozy', 'Modern'],
      fonte: ['Fonts you would like', 'E.g. editorial serif, modern sans serif or a font name'], ref: ['Links to sites or images you like', 'Sites, Pinterest, Google Drive or Instagram'], dica: 'You can also attach images and screenshots in the WhatsApp chat.',
      rot: { nicho: 'Niche', meta: 'Goals', freq: 'Updates', id: 'Project', prazo: 'Deadline', brief: 'Creative brief', ideia: 'Idea', cor: 'Colors', estilo: 'Style', fonte: 'Fonts', ref: 'References', sol: 'Recommended solution', plano: 'Suggested plan' },
      s: { din: 'Web system / Members area', eco: 'Full e-commerce', hib: 'Company website + editable catalog', cat: 'Editable digital catalog', red: 'Redesign of an existing site', port: 'Portfolio', bio: 'Link-in-bio page / Mini-site', inst: 'Company website', land: 'Conversion landing page', catw: 'Catalog with WhatsApp', bil: 'Bilingual version' },
      d: { din: 'Because the project involves login, a members area or its own rules, it needs a system with a database.', eco: 'To sell with a cart, payment, shipping and live stock, I use a ready-made store platform such as Nuvemshop. It is professional and avoids building everything from scratch, but the platform may charge its own monthly fee.', cat: 'Ideal if you update prices, packages or collections every month or season. The site stays fast and you edit it through a simple spreadsheet.', red: 'I renew the look, the mobile version, the accessibility and the path to contact of your current site.', bio: 'A fast page to organize your main Instagram links with your brand’s look.', mix: 'Your project brings more than one goal together in a single site that is easy to navigate.', std: 'A fast, light page to present your brand and lead customers straight to contact.' },
      plano: 'Recommended plan', entra: 'What goes into your site', exemplo: 'See a similar case:', fim: 'Send the diagnosis on WhatsApp so we can agree on deadline, content and price.', priv: 'No data is stored. The message is only assembled and opened in your WhatsApp.',
      pede: 'Send via WhatsApp', leva: 'Take it to the form', titulo: 'Ideal website diagnosis'
    },
    es: {
      passo: (a, b) => `Etapa ${a} de ${b}`, volta: 'Volver', prox: 'Siguiente', ver: 'Ver el diagnóstico completo', refaz: 'Empezar de nuevo',
      q: [
        ['¿Cuál es el rubro o tipo de tu negocio?', 'Elige la opción que mejor representa tu proyecto hoy.'],
        ['¿Cuáles son los objetivos de tu sitio?', 'Puedes marcar más de una opción. Es ideal para proyectos mixtos, como institucional con catálogo.'],
        ['¿Con qué frecuencia cambias precios, catálogo o contenido?', 'Esto define la mejor forma de mantener el sitio al día sin dolores de cabeza.'],
        ['Identificación y plazo', 'Nombre e Instagram son opcionales y ayudan a personalizar el presupuesto.'],
        ['Briefing creativo (opcional)', 'Cuéntame cómo imaginas el aspecto del sitio. Completa solo lo que ya tengas definido.'],
        ['Revisión rápida antes del resultado', 'Revisa tus elecciones. Si está todo bien, mira el diagnóstico.']
      ],
      nicho: ['Negocio local / Comercio / Tienda', 'Agencia de viajes / Turismo / Posada', 'Estética / Clínica / Profesional independiente', 'Taller / Artesanía / Por encargo', 'ONG / Proyecto social / Asociación', 'Empresa B2B / Oficina / Servicios', 'Otro'],
      meta: ['Organizar los enlaces de Instagram (link en la bio)', 'Presentar la empresa y dar credibilidad (institucional)', 'Mostrar un catálogo de productos, servicios o recorridos, con botón a WhatsApp', 'Captar contactos y presupuestos con formulario o botón directo', 'Vender con carrito, pago en el sitio y envío automático (e-commerce)', 'Versión bilingüe (PT/EN u otro idioma) para turistas o público internacional', 'Tener área de miembros, login o sistema propio (dinámico)', 'Renovar un sitio que ya existe (rediseño)', 'Mostrar mis trabajos y proyectos (portafolio)'],
      curta: ['Link en la bio', 'Sitio institucional', 'Catálogo con WhatsApp', 'Captación de contactos y presupuestos', 'E-commerce con carrito, pago y envío', 'Versión bilingüe', 'Área de miembros, login o sistema propio', 'Rediseño de un sitio existente', 'Portafolio de trabajos'],
      freq: ['Rara vez, pocas veces al año', 'Mensual o por temporada (paquetes de viaje, promociones, colecciones)', 'Semanal o diaria, con stock en vivo'],
      nome: ['Nombre de la persona o empresa (opcional)', 'Ej.: Agencia Sol & Mar / María Silva'], rede: ['Instagram o sitio actual (opcional)', 'Ej.: @tuempresa o tusitio.com'],
      prazo: '¿Para cuándo lo necesitas?',
      ideia: ['Cuéntame sobre el sitio, qué quieres y qué tienes en mente', 'Objetivo, público, secciones o ideas principales'],
      cor: ['Colores de la marca', 'Ej.: negro, blanco roto y amarillo claro'], estilo: 'Estilo visual (elige uno o más)', estilos: ['Minimalista', 'Editorial', 'Sofisticado', 'Colorido', 'Alto contraste', 'Acogedor', 'Moderno'],
      fonte: ['Fuentes / tipografía deseada', 'Ej.: serif editorial, moderna sin serif o nombre de la fuente'], ref: ['Enlaces de sitios o imágenes de referencia', 'Sitios, Pinterest, Google Drive o Instagram'], dica: 'También puedes adjuntar imágenes y capturas en la conversación de WhatsApp.',
      rot: { nicho: 'Rubro', meta: 'Objetivos', freq: 'Actualización', id: 'Proyecto', prazo: 'Plazo', brief: 'Briefing creativo', ideia: 'Idea', cor: 'Colores', estilo: 'Estilo', fonte: 'Fuentes', ref: 'Referencias', sol: 'Solución recomendada', plano: 'Plan sugerido' },
      s: { din: 'Sistema web / Área de miembros', eco: 'E-commerce completo', hib: 'Sitio institucional + catálogo editable', cat: 'Catálogo digital editable', red: 'Rediseño de un sitio existente', port: 'Portafolio', bio: 'Página de bio / Mini-sitio', inst: 'Sitio institucional', land: 'Landing page de conversión', catw: 'Catálogo con WhatsApp', bil: 'Versión bilingüe' },
      d: { din: 'Como el proyecto incluye login, área de miembros o reglas propias, necesita un sistema con base de datos.', eco: 'Para vender con carrito, pago, envío y stock en vivo, uso una plataforma de tienda lista, como Nuvemshop (Tiendanube). Es profesional y evita construir todo desde cero, pero la plataforma puede cobrar su propia mensualidad.', cat: 'Ideal para quien actualiza precios, paquetes o colecciones cada mes o por temporada. El sitio sigue rápido y lo editas con una planilla sencilla.', red: 'Renuevo el aspecto, la versión para celular, la accesibilidad y el camino al contacto de tu sitio actual.', bio: 'Una página rápida para organizar tus principales enlaces de Instagram con la cara de tu marca.', mix: 'Tu proyecto combina más de un objetivo en un solo sitio, fácil de recorrer.', std: 'Una página rápida y liviana para presentar tu marca y llevar al cliente directo al contacto.' },
      plano: 'Plan recomendado', entra: 'Lo que incluye tu estructura', exemplo: 'Mira un caso parecido:', fim: 'Envía el diagnóstico por WhatsApp para acordar plazo, contenido y valor.', priv: 'No se guarda ningún dato. El mensaje solo se arma y se abre en tu WhatsApp.',
      pede: 'Enviar por WhatsApp', leva: 'Llevar al formulario', titulo: 'Diagnóstico de sitio ideal'
    },
    fr: {
      passo: (a, b) => `Étape ${a} sur ${b}`, volta: 'Retour', prox: 'Suivant', ver: 'Voir le diagnostic complet', refaz: 'Recommencer',
      q: [
        ['Quel est votre secteur ou type d’activité ?', 'Choisissez l’option qui décrit le mieux votre projet aujourd’hui.'],
        ['Quels sont les objectifs de votre site ?', 'Vous pouvez en choisir plusieurs. C’est idéal pour les projets mixtes, comme un site vitrine avec catalogue.'],
        ['À quelle fréquence changez-vous les prix, le catalogue ou le contenu ?', 'Cela permet de choisir la meilleure façon de garder votre site à jour sans tracas.'],
        ['Vos coordonnées et votre délai', 'Le nom et l’Instagram sont facultatifs et aident à personnaliser le devis.'],
        ['Brief créatif (facultatif)', 'Dites-moi comment vous imaginez le style du site. Remplissez seulement ce qui est déjà défini.'],
        ['Vérification rapide avant le résultat', 'Relisez vos choix. Si tout est bon, découvrez le diagnostic.']
      ],
      nicho: ['Commerce local / Boutique / Magasin', 'Agence de voyages / Tourisme / Maison d’hôtes', 'Esthétique / Clinique / Indépendant', 'Atelier / Artisanat / Sur commande', 'ONG / Projet social / Association', 'Entreprise B2B / Bureau / Services', 'Autre'],
      meta: ['Organiser mes liens Instagram (lien en bio)', 'Présenter l’entreprise et inspirer confiance (site vitrine)', 'Montrer un catalogue de produits, services ou circuits, avec bouton WhatsApp', 'Obtenir des contacts et des demandes de devis par formulaire ou bouton direct', 'Vendre avec panier, paiement en ligne et livraison automatique (e-commerce)', 'Version bilingue (PT/EN ou autre langue) pour touristes ou public international', 'Avoir un espace membres, une connexion ou un système propre (dynamique)', 'Rénover un site existant (refonte)', 'Montrer mes travaux et mes projets (portfolio)'],
      curta: ['Lien en bio', 'Site vitrine', 'Catalogue avec WhatsApp', 'Contacts et demandes de devis', 'E-commerce avec panier, paiement et livraison', 'Version bilingue', 'Espace membres, connexion ou système propre', 'Refonte d’un site existant', 'Portfolio de travaux'],
      freq: ['Rarement, quelques fois par an', 'Chaque mois ou par saison (séjours, promotions, collections)', 'Chaque semaine ou chaque jour, avec un stock en direct'],
      nome: ['Votre nom ou votre entreprise (facultatif)', 'Ex. : Agence Soleil & Mer / Marie Dupont'], rede: ['Instagram ou site actuel (facultatif)', 'Ex. : @votreentreprise ou votresite.fr'],
      prazo: 'Pour quand en avez-vous besoin ?',
      ideia: ['Parlez-moi du site, de ce que vous voulez et de vos idées', 'Objectif, public, sections souhaitées ou idées principales'],
      cor: ['Couleurs de la marque', 'Ex. : noir, blanc cassé et jaune clair'], estilo: 'Style visuel (un ou plusieurs)', estilos: ['Minimaliste', 'Éditorial', 'Sophistiqué', 'Coloré', 'Contraste élevé', 'Chaleureux', 'Moderne'],
      fonte: ['Typographie souhaitée', 'Ex. : serif éditoriale, sans serif moderne ou nom de la police'], ref: ['Liens vers des sites ou images de référence', 'Sites, Pinterest, Google Drive ou Instagram'], dica: 'Vous pouvez aussi joindre des images dans la conversation WhatsApp.',
      rot: { nicho: 'Secteur', meta: 'Objectifs', freq: 'Mise à jour', id: 'Projet', prazo: 'Délai', brief: 'Brief créatif', ideia: 'Idée', cor: 'Couleurs', estilo: 'Style', fonte: 'Typographie', ref: 'Références', sol: 'Solution recommandée', plano: 'Formule suggérée' },
      s: { din: 'Système web / Espace membres', eco: 'E-commerce complet', hib: 'Site vitrine + catalogue modifiable', cat: 'Catalogue numérique modifiable', red: 'Refonte d’un site existant', port: 'Portfolio', bio: 'Page de bio / Mini-site', inst: 'Site vitrine', land: 'Landing page de conversion', catw: 'Catalogue avec WhatsApp', bil: 'Version bilingue' },
      d: { din: 'Comme le projet demande une connexion, un espace membres ou des règles propres, il lui faut un système avec base de données.', eco: 'Pour vendre avec panier, paiement, livraison et stock en direct, j’utilise une plateforme de boutique prête à l’emploi, comme Nuvemshop. Elle est professionnelle et évite de tout construire de zéro, mais elle peut facturer son propre abonnement.', cat: 'Idéal si vous mettez à jour prix, séjours ou collections chaque mois ou chaque saison. Le site reste rapide et vous le modifiez avec un simple tableur.', red: 'Je rénove le style, la version mobile, l’accessibilité et le chemin vers le contact de votre site actuel.', bio: 'Une page rapide pour organiser vos principaux liens Instagram, au style de votre marque.', mix: 'Votre projet réunit plusieurs objectifs dans un seul site, facile à parcourir.', std: 'Une page rapide et légère pour présenter votre marque et mener le client droit au contact.' },
      plano: 'Formule recommandée', entra: 'Ce que comprend votre site', exemplo: 'Voir un projet proche :', fim: 'Envoyez le diagnostic sur WhatsApp pour convenir du délai, du contenu et du prix.', priv: 'Aucune donnée n’est conservée. Le message est seulement préparé puis ouvert dans votre WhatsApp.',
      pede: 'Envoyer par WhatsApp', leva: 'Reporter dans le formulaire', titulo: 'Diagnostic du site idéal'
    },
    it: {
      passo: (a, b) => `Passo ${a} di ${b}`, volta: 'Indietro', prox: 'Avanti', ver: 'Vedi la diagnosi completa', refaz: 'Ricomincia',
      q: [
        ['Qual è il settore o il tipo della tua attività?', 'Scegli l’opzione che descrive meglio il tuo progetto oggi.'],
        ['Quali sono gli obiettivi del tuo sito?', 'Puoi sceglierne più di uno. È ideale per i progetti misti, come un sito istituzionale con catalogo.'],
        ['Quanto spesso cambi prezzi, catalogo o contenuti?', 'Serve a capire il modo migliore per tenere il sito aggiornato senza pensieri.'],
        ['I tuoi dati e i tempi', 'Nome e Instagram sono facoltativi e aiutano a personalizzare il preventivo.'],
        ['Brief creativo (facoltativo)', 'Raccontami come immagini lo stile del sito. Compila solo quello che hai già deciso.'],
        ['Controllo veloce prima del risultato', 'Controlla le tue scelte. Se va tutto bene, guarda la diagnosi.']
      ],
      nicho: ['Attività locale / Commercio / Negozio', 'Agenzia di viaggi / Turismo / Locanda', 'Estetica / Clinica / Libero professionista', 'Laboratorio / Artigianato / Su ordinazione', 'ONG / Progetto sociale / Associazione', 'Azienda B2B / Ufficio / Servizi', 'Altro'],
      meta: ['Organizzare i link di Instagram (link in bio)', 'Presentare l’azienda e dare credibilità (istituzionale)', 'Mostrare un catalogo di prodotti, servizi o itinerari, con pulsante WhatsApp', 'Raccogliere contatti e preventivi con modulo o pulsante diretto', 'Vendere con carrello, pagamento sul sito e spedizione automatica (e-commerce)', 'Versione bilingue (PT/EN o altra lingua) per turisti o pubblico internazionale', 'Avere un’area riservata, login o un sistema proprio (dinamico)', 'Rinnovare un sito che esiste già (redesign)', 'Mostrare i miei lavori e progetti (portfolio)'],
      curta: ['Link in bio', 'Sito istituzionale', 'Catalogo con WhatsApp', 'Raccolta di contatti e preventivi', 'E-commerce con carrello, pagamento e spedizione', 'Versione bilingue', 'Area riservata, login o sistema proprio', 'Redesign di un sito esistente', 'Portfolio dei lavori'],
      freq: ['Raramente, poche volte l’anno', 'Ogni mese o per stagione (pacchetti viaggio, promozioni, collezioni)', 'Ogni settimana o ogni giorno, con magazzino aggiornato'],
      nome: ['Nome della persona o dell’azienda (facoltativo)', 'Es.: Agenzia Sole & Mare / Maria Rossi'], rede: ['Instagram o sito attuale (facoltativo)', 'Es.: @tuaazienda o tuosito.it'],
      prazo: 'Per quando ti serve?',
      ideia: ['Raccontami del sito, cosa vuoi e cosa hai in mente', 'Obiettivo, pubblico, sezioni desiderate o idee principali'],
      cor: ['Colori del marchio', 'Es.: nero, bianco sporco e giallo chiaro'], estilo: 'Stile visivo (scegline uno o più)', estilos: ['Minimalista', 'Editoriale', 'Sofisticato', 'Colorato', 'Alto contrasto', 'Accogliente', 'Moderno'],
      fonte: ['Caratteri desiderati', 'Es.: con grazie editoriale, moderno senza grazie o nome del font'], ref: ['Link a siti o immagini di riferimento', 'Siti, Pinterest, Google Drive o Instagram'], dica: 'Puoi anche allegare immagini e schermate nella chat di WhatsApp.',
      rot: { nicho: 'Settore', meta: 'Obiettivi', freq: 'Aggiornamento', id: 'Progetto', prazo: 'Tempi', brief: 'Brief creativo', ideia: 'Idea', cor: 'Colori', estilo: 'Stile', fonte: 'Caratteri', ref: 'Riferimenti', sol: 'Soluzione consigliata', plano: 'Piano suggerito' },
      s: { din: 'Sistema web / Area riservata', eco: 'E-commerce completo', hib: 'Sito istituzionale + catalogo modificabile', cat: 'Catalogo digitale modificabile', red: 'Redesign di un sito esistente', port: 'Portfolio', bio: 'Pagina bio / Mini-sito', inst: 'Sito istituzionale', land: 'Landing page di conversione', catw: 'Catalogo con WhatsApp', bil: 'Versione bilingue' },
      d: { din: 'Poiché il progetto prevede login, area riservata o regole proprie, serve un sistema con database.', eco: 'Per vendere con carrello, pagamento, spedizione e magazzino aggiornato uso una piattaforma di negozio pronta, come Nuvemshop. È professionale ed evita di costruire tutto da zero, ma la piattaforma può avere un canone proprio.', cat: 'Ideale se aggiorni prezzi, pacchetti o collezioni ogni mese o stagione. Il sito resta veloce e lo modifichi con un semplice foglio di calcolo.', red: 'Rinnovo l’aspetto, la versione mobile, l’accessibilità e il percorso verso il contatto del tuo sito attuale.', bio: 'Una pagina veloce per organizzare i tuoi link principali di Instagram con il volto del tuo marchio.', mix: 'Il tuo progetto unisce più obiettivi in un solo sito, facile da navigare.', std: 'Una pagina veloce e leggera per presentare il tuo marchio e portare il cliente direttamente al contatto.' },
      plano: 'Piano consigliato', entra: 'Cosa comprende il tuo sito', exemplo: 'Guarda un progetto simile:', fim: 'Invia la diagnosi su WhatsApp per definire tempi, contenuti e prezzo.', priv: 'Nessun dato viene salvato. Il messaggio viene solo preparato e aperto nel tuo WhatsApp.',
      pede: 'Invia su WhatsApp', leva: 'Porta nel modulo', titulo: 'Diagnosi del sito ideale'
    }
  }[L];

  // mesmos nomes do formulário de contato, que o dicionário do index traduz
  const PLANO = { bio: 'Bio personalizada', land: 'Landing page', inst: 'Site institucional', port: 'Portfólio', loja: 'Loja virtual ou sistema próprio', red: 'Redesign' };
  const nome = x => tr(x) || x;
  const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dois = L === 'fr' ? '\u00a0:' : ':';
  const prazos = [...document.getElementById('prazo').options].map(o => o.textContent.trim());
  const rotUrg = document.querySelector('label[for=urgente]').textContent.trim(), exUrg = document.getElementById('urgente').placeholder;

  const tela = caixa.querySelector('.dq');
  const zero = () => ({ nicho: -1, meta: [], freq: -1, nome: '', rede: '', prazo: 0, urg: '', ideia: '', cor: '', estilo: [], fonte: '', ref: '' });
  let r = zero(), n = 0;

  function recomenda() {
    const tem = k => r.meta.includes(META.indexOf(k)), so = r.meta.length === 1, f = FREQ[r.freq], S = T.s;
    const loja = tem('loja') || (tem('cat') && f === 'diaria');
    let sol, desc, arq = 'Estático puro', hosp = 'Cloudflare Pages ou Netlify', stack = 'HTML, Tailwind CSS e JavaScript';
    if (tem('din')) { sol = S.din; desc = T.d.din; arq = 'Dinâmico'; hosp = 'VPS, Railway ou Render'; stack += ' + PHP ou Python'; }
    else if (loja) { sol = S.eco; desc = T.d.eco; arq = hosp = 'Nuvemshop'; stack = 'Nuvemshop com HTML/CSS/JS/Twig'; }
    else if (tem('cat') && f === 'mensal') { sol = tem('inst') ? S.hib : S.cat; desc = T.d.cat; arq = 'Estático + Google Sheets/JSON'; stack += ' + Google Sheets/JSON'; }
    else if (tem('red') && so) { sol = S.red; desc = T.d.red; }
    else if (tem('bio') && so) { sol = S.bio; desc = T.d.bio; }
    else {
      const p = [tem('inst') ? S.inst : tem('port') ? S.port : tem('leads') ? S.land : tem('bio') ? S.bio : '', tem('cat') && S.catw, tem('bil') && S.bil, tem('red') && S.red].filter(Boolean);
      sol = p.join(' + ') || S.inst; desc = p.length > 1 ? T.d.mix : T.d.std;
    }
    if (NICHO[r.nicho] === 'ong' && arq.startsWith('Estático')) hosp = 'Vercel (Hobby) ou GitHub Pages (sem fins lucrativos)';
    const plano = tem('din') || loja ? 'loja' : tem('red') ? 'red' : tem('inst') ? 'inst' : tem('port') ? 'port' : tem('bio') && so ? 'bio' : 'land';
    const id = { viagem: 'tessaro', estetica: 'espacob', atelie: 'tgatelie' }[NICHO[r.nicho]] || (tem('cat') ? 'tgatelie' : '');
    return { sol, desc, plano, caso: P.findIndex(p => p.id === id), ficha: `Arquitetura: ${arq}\nHospedagem: ${hosp}\nStack: ${stack}` };
  }

  const prazoTxt = () => prazos[r.prazo] + (r.prazo === prazos.length - 1 && r.urg.trim() ? ` (${r.urg.trim()})` : '');
  const linhas = () => {
    const R = T.rot, id = [r.nome.trim(), r.rede.trim()].filter(Boolean).join(' | ');
    return [[R.nicho, T.nicho[r.nicho]], [R.meta, r.meta.map(i => T.curta[i]).join('\n')], [R.freq, T.freq[r.freq]], id && [R.id, id], [R.prazo, prazoTxt()]].filter(Boolean);
  };
  const brief = () => {
    const R = T.rot;
    return [[R.ideia, r.ideia], [R.cor, r.cor], [R.estilo, r.estilo.map(i => T.estilos[i]).join(', ')], [R.fonte, r.fonte], [R.ref, r.ref]].filter(x => x[1].trim());
  };

  const botoes = (lista, on, classe = '') => `<div class="dq-op ${classe}" role="group" aria-label="${esc(T.q[n][0])}">${lista.map((o, i) => `<button type="button" data-i="${i}" aria-pressed="${on(i)}">${o}</button>`).join('')}</div>`;
  const campo = (k, [rot, ex], area) => `<label class="dq-campo"><span>${rot}</span>${area ? `<textarea data-k="${k}" rows="3" maxlength="1500" placeholder="${esc(ex)}">${esc(r[k])}</textarea>` : `<input data-k="${k}" type="text" maxlength="200" placeholder="${esc(ex)}" value="${esc(r[k])}">`}</label>`;
  const ficha = L => `<dl class="dq-rev">${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;

  function etapa(focar) {
    const [titulo, dica] = T.q[n];
    const corpo = [
      () => botoes(T.nicho, i => r.nicho === i),
      () => botoes(T.meta, i => r.meta.includes(i), 'varias'),
      () => botoes(T.freq, i => r.freq === i),
      () => campo('nome', T.nome) + campo('rede', T.rede) + `<label class="dq-campo"><span>${T.prazo}</span><select data-k="prazo">${prazos.map((p, i) => `<option value="${i}" ${i === r.prazo ? 'selected' : ''}>${p}</option>`).join('')}</select></label><div class="dq-urg" ${r.prazo === prazos.length - 1 ? '' : 'hidden'}>${campo('urg', [rotUrg, exUrg])}</div>`,
      () => campo('ideia', T.ideia, 1) + campo('cor', T.cor) + `<p class="dq-rot">${T.estilo}</p>` + botoes(T.estilos, i => r.estilo.includes(i), 'chips') + campo('fonte', T.fonte) + campo('ref', T.ref, 1) + `<p class="dq-dica">${T.dica}</p>`,
      () => ficha(linhas()) + (brief().length ? `<p class="dq-junto">${T.rot.brief}</p>` + ficha(brief()) : '')
    ][n]();
    const falta = n === 1 && !r.meta.length;
    tela.innerHTML = `
      <div class="dq-barra" aria-hidden="true"><i style="width:${(n + 1) / TOTAL * 100}%"></i></div>
      <p class="dq-passo">${T.passo(n + 1, TOTAL)}</p>
      <h4 class="hd" tabindex="-1">${titulo}</h4>
      <p class="dq-dica">${dica}</p>
      ${corpo}
      <div class="dq-pe">${n ? `<button type="button" class="dq-volta">${T.volta}</button>` : ''}${n === 0 || n === 2 ? (r[n ? 'freq' : 'nicho'] >= 0 ? `<button type="button" class="dq-ver">${T.prox}</button>` : '') : `<button type="button" class="dq-ver" ${falta ? 'disabled' : ''}>${n === TOTAL - 1 ? T.ver : T.prox}</button>`}</div>`;
    if (focar) foca();
  }
  function foca() {
    tela.querySelector('h4').focus({ preventScroll: true });
    const y = tela.getBoundingClientRect().top;
    if (y < 90 || y > innerHeight * .6) scrollBy({ top: y - 130, behavior: reduce ? 'auto' : 'smooth' });
  }

  function resultado() {
    const c = recomenda(), b = brief(), R = T.rot, linha = ([a, x]) => `*${a}${dois}* ${x.replace(/\n/g, ', ')}`;
    const zap = [`*${T.titulo}*`, ...linhas().map(linha), '', linha([R.sol, c.sol]), linha([R.plano, nome(PLANO[c.plano])]),
      ...(b.length ? ['', `*${R.brief}*`, ...b.map(([a, x]) => `${a}${dois} ${x.trim()}`)] : []), '', '*Ficha técnica (Iasmin)*', c.ficha].join('\n');
    tela.innerHTML = `
      <p class="dq-passo">${R.sol}</p>
      <h4 class="hd dq-nome" tabindex="-1">${c.sol}</h4>
      <p class="dq-pq">${c.desc}</p>
      <p class="dq-plano"><span>${T.plano}</span><strong>${nome(PLANO[c.plano])}</strong></p>
      <p class="dq-junto">${T.entra}</p>
      <ul class="dq-ex">${r.meta.map(i => `<li>${T.curta[i]}</li>`).join('')}</ul>
      ${c.caso >= 0 ? `<p class="dq-caso">${T.exemplo} <button type="button" class="open-case" data-idx="${c.caso}">${P[c.caso].n}</button></p>` : ''}
      <p class="dq-pq">${T.fim}</p>
      <div class="dq-pe">
        <a class="dq-ver" href="https://wa.me/${WA}?text=${encodeURIComponent(zap)}" target="_blank" rel="noopener">${T.pede}</a>
        <button type="button" class="dq-leva">${T.leva}</button>
        <button type="button" class="dq-volta" data-refaz>${T.refaz}</button>
      </div>
      <p class="dq-dica">${T.priv}</p>`;
    tela.querySelector('.dq-leva').onclick = () => {
      const g = id => document.getElementById(id), s = g('need');
      s.selectedIndex = Object.keys(PLANO).indexOf(c.plano);
      const extras = [r.meta.includes(2) && 'Catálogo com sacola', r.meta.includes(5) && 'Outros idiomas'];
      caixas.forEach(x => { x.checked = extras.includes(x.value); });
      pedidos();
      g('prazo').selectedIndex = r.prazo; g('prazo').onchange(); g('urgente').value = r.urg; g('site').value = r.rede;
      g('msg').value = [r.nome.trim(), `${T.rot.sol}${dois} ${c.sol}`, ...b.map(([a, x]) => `${a}${dois} ${x.trim()}`)].filter(Boolean).join('\n');
      g('waForm').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      s.focus({ preventScroll: true });
    };
    foca();
  }

  tela.addEventListener('input', e => {
    const k = e.target.dataset.k; if (!k) return;
    r[k] = k === 'prazo' ? +e.target.value : e.target.value;
    if (k === 'prazo') tela.querySelector('.dq-urg').hidden = r.prazo !== prazos.length - 1;
  });
  tela.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.classList.contains('open-case')) return abreCaso(+b.dataset.idx);
    if (b.dataset.i !== undefined) {
      const i = +b.dataset.i;
      if (n === 0 || n === 2) { r[n ? 'freq' : 'nicho'] = i; n++; return etapa(true); }
      const k = n === 1 ? 'meta' : 'estilo', on = !r[k].includes(i);
      r[k] = on ? [...r[k], i].sort((a, c) => a - c) : r[k].filter(x => x !== i);
      b.setAttribute('aria-pressed', on);
      if (n === 1) tela.querySelector('.dq-ver').disabled = !r.meta.length;
    } else if (b.classList.contains('dq-ver')) { n < TOTAL - 1 ? (n++, etapa(true)) : resultado(); }
    else if ('refaz' in b.dataset) { r = zero(); n = 0; etapa(true); }
    else if (b.classList.contains('dq-volta')) { n--; etapa(true); }
  });
  etapa(false);
})();
