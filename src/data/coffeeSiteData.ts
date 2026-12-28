export const SITE_BRAND = {
  name: 'Coffee Líria',
  logo: '/assets/aistudio/coofee_9ae475ca.jpg',
  city: 'Benguela',
  country: 'Angola',
  coverage: 'Benguela · Lobito · Luanda · Huambo',
  tagline:
    'Café artesanal servido com rigor, identidade própria e atendimento dedicado — pronto para casamentos, empresas e grandes eventos em Angola.',
  serviceAreaTitle: 'Base em Benguela, presença em todo o país',
  serviceAreaDesc:
    'Atendemos Benguela com pronta resposta e levamos a nossa estrutura para eventos no Lobito, Luanda, Huambo e outras províncias.',
  copyright: '© 2026 Coffee Líria · Benguela, Angola',
  phoneDisplay: '927 332 893',
  whatsappNumber: '244927332893',
  email: 'coffeeliria855@gmail.com',
  instagramHandle: '@coffeelíria',
  instagramUrl: 'https://www.instagram.com/coffeeliria/',
};

export const IMAGES = {
  logo: '/assets/aistudio/coofee_9ae475ca.jpg',
  heroMug: '/assets/aistudio/625161117_18077108315076308_2715634024458556421_n_3a884801.webp',
  pacote50Flyer: '/assets/aistudio/358011914_17880293429902048_6828640634829241540_n_83cf8a53.jpg',
  pacote100Flyer: '/assets/aistudio/358041081_17880293447902048_5582188433918943039_n_3d351ae7.jpg',
  jarsAndBooklet: '/assets/aistudio/464274108_17944164956902048_6290797196836999631_n_539bc22d.webp',
  floralCup: '/assets/aistudio/662580745_18458568154097244_5415175431084838018_n_f630743c.webp',
  bomDiaCup: '/assets/aistudio/621261836_18033344672569220_5160159924340016690_n_eb5ccc06.webp',
  espressoBokeh: '/assets/aistudio/466386900_8268726426589595_5081247825702085496_n_4a47a1da.jpg',
  thermalAndJar: '/assets/aistudio/623790155_18060051233654417_2974642614030267665_n_dede3aae.webp',
  eventAngolaQueCanta: '/assets/aistudio/461114565_17940424520902048_5126957190122950209_n_e623ccca.webp',
  eventSigaLuanda: '/assets/aistudio/461605210_17941085309902048_5882087231792188537_n_b1593945.webp',
  eventSigaHuambo: '/assets/aistudio/458991369_17938356479902048_5078830904394451908_n_4b70a9d6.webp',
  eventRestrito: '/assets/aistudio/459306202_17938640525902048_2196539803204923154_n_dafa947e.webp',
  eventReggaeLobito: '/assets/aistudio/466799705_17972321939797570_5064490131876081557_n_197d8f95.jpg',
};

export const MARQUEE_ITEMS = [
  'Cafés expressos',
  'Cafés gelados',
  'Cafés normais',
  'Cafés cremosos',
  'Chás',
  'Cappuccinos',
  'Cafés com cheirinho',
  'Afogados',
  'Biscoitos inclusos',
  'Potes de café cremoso',
];

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    num: '01',
    title: 'Escolha o pacote',
    description:
      'Selecione o Pacote 50 Pessoas, o Pacote 100 Pessoas ou peça uma proposta à medida para o seu evento.',
  },
  {
    num: '02',
    title: 'Confirme os detalhes',
    description:
      'Envie a data, o local e o horário pelo formulário ou direto no WhatsApp da Coffee Líria.',
  },
  {
    num: '03',
    title: 'Nós servimos com rigor',
    description:
      'Chegamos antecipadamente com equipa uniformizada, café fresco, loiça personalizada e biscoitos incluídos.',
  },
];

export interface PackageLine {
  qty: string;
  label: string;
}

export interface PackageItem {
  id: string;
  guestsMeta: string;
  title: string;
  totalNote: string;
  subtitle: string;
  items: PackageLine[];
  obs: string;
  popular?: boolean;
  flyerImage?: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'pacote-50',
    guestsMeta: '50 pessoas · 100 bebidas inclusas',
    title: 'Pacote 50 Pessoas',
    totalNote: 'Ideal para reuniões, chás e celebrações íntimas',
    subtitle: 'Seleção completa com bebidas quentes, geladas e biscoitos de acompanhamento.',
    items: [
      { qty: '30', label: 'Cafés expressos' },
      { qty: '15', label: 'Cafés gelados' },
      { qty: '15', label: 'Cafés normais' },
      { qty: '15', label: 'Cafés cremosos' },
      { qty: '15', label: 'Chás' },
      { qty: '10', label: 'Cappuccinos' },
    ],
    obs: 'OBS: Incluindo alguns biscoitos',
    flyerImage: IMAGES.pacote50Flyer,
  },
  {
    id: 'pacote-100',
    guestsMeta: '100 pessoas · 170 bebidas inclusas',
    title: 'Pacote 100 Pessoas',
    totalNote: 'O pacote mais requisitado para casamentos e empresas',
    subtitle: 'Menu alargado com cafés com cheirinho e afogados para surpreender os convidados.',
    items: [
      { qty: '60', label: 'Cafés expressos' },
      { qty: '20', label: 'Cafés gelados' },
      { qty: '20', label: 'Cafés normais' },
      { qty: '20', label: 'Cafés cremosos' },
      { qty: '20', label: 'Chás' },
      { qty: '10', label: 'Cappuccinos' },
      { qty: '10', label: 'Cafés com cheirinho' },
      { qty: '10', label: 'Afogados' },
    ],
    obs: 'OBS: Incluindo alguns biscoitos',
    popular: true,
    flyerImage: IMAGES.pacote100Flyer,
  },
  {
    id: 'pacote-festivais',
    guestsMeta: '150–500+ pessoas · Sob medida',
    title: 'Eventos & Festivais',
    totalNote: 'Para concertos, exposições, feiras e eventos corporativos',
    subtitle: 'Operação preparada para grande público, como já realizámos em Benguela, Lobito, Luanda e Huambo.',
    items: [
      { qty: '100+', label: 'Volume ajustado ao público estimado' },
      { qty: '2+', label: 'Equipa reforçada de baristas Coffee Líria' },
      { qty: '✓', label: 'Presença como expositor oficial do evento' },
      { qty: '✓', label: 'Loiça e embalagens com marca Coffee Líria' },
      { qty: '✓', label: 'Menu completo quente, gelado e especial' },
    ],
    obs: 'Orçamento personalizado conforme cidade e duração',
  },
  {
    id: 'potes-cremosos',
    guestsMeta: 'Pronta entrega & encomendas',
    title: 'Potes de Café Cremoso',
    totalNote: 'Sabor Coffee Líria para empresas, brindes ou casa',
    subtitle: 'O nosso creme de café artesanal em frascos selados com a marca — pronto a misturar com leite ou água quente.',
    items: [
      { qty: '✓', label: 'Preparo artesanal com grãos selecionados' },
      { qty: '✓', label: 'Ideal para ofertas corporativas e mesas de brunch' },
      { qty: '✓', label: 'Embalagem selada de excelente apresentação' },
      { qty: '✓', label: 'Encomendas unitárias ou em quantidade' },
    ],
    obs: 'Consulte disponibilidade para entregas em Benguela',
    flyerImage: IMAGES.thermalAndJar,
  },
];

export interface BenefitItem {
  title: string;
  description: string;
}

export const WHY_BOOK_DIRECT: BenefitItem[] = [
  {
    title: 'Orçamento Rápido no WhatsApp',
    description:
      'Fala diretamente com a nossa equipa em Benguela pelo 927 332 893, sem intermediários.',
  },
  {
    title: 'Quantidades Transparentes',
    description:
      'Sabe exatamente quantas bebidas cada pacote inclui — com biscoitos já contemplados.',
  },
  {
    title: 'Marca com Credibilidade',
    description:
      'Presença comprovada em grandes festivais e espetáculos em Benguela, Lobito, Luanda e Huambo.',
  },
  {
    title: 'Apresentação Impecável',
    description:
      'Equipa uniformizada, crachás, chávenas, pacotes de açúcar e frascos com a identidade Coffee Líria.',
  },
  {
    title: 'Flexibilidade para Cada Evento',
    description:
      'Adaptamos quantidades, horários e sabores especiais (como afogados e café com cheirinho) ao seu público.',
  },
];

export interface PartnershipItem {
  id: string;
  eventTitle: string;
  city: string;
  date: string;
  role: string;
  highlights: string;
  image: string;
  alt: string;
}

export const PAST_PARTNERSHIPS: PartnershipItem[] = [
  {
    id: 'angola-que-canta',
    eventTitle: 'Angola que Canta — Paulo Flores ao Vivo',
    city: 'Benguela',
    date: '28 de Setembro',
    role: 'Expositor Oficial',
    highlights: 'Convidados Yuri da Cunha & Prodígio · Check-In.ao',
    image: IMAGES.eventAngolaQueCanta,
    alt: 'Cartaz oficial de expositor Coffee Líria no espetáculo Angola que Canta com Paulo Flores em Benguela',
  },
  {
    id: 'siga-la-luna-luanda',
    eventTitle: 'Siga la Luna — Edição Luanda',
    city: 'Luanda',
    date: '12 de Outubro',
    role: 'Expositor Oficial',
    highlights: 'Parceria com Tigra, Heetch, PagaSó, Beevok, Protteja Seguros e 3XU',
    image: IMAGES.eventSigaLuanda,
    alt: 'Cartaz oficial de expositor Coffee Líria no evento Siga la Luna em Luanda',
  },
  {
    id: 'siga-la-luna-huambo',
    eventTitle: 'Siga la Luna — Edição Huambo',
    city: 'Huambo',
    date: 'Temporada Nacional',
    role: 'Expositor Oficial',
    highlights: 'Tigra, Xyami Shopping, Angola que Canta, PagaSó e Protteja Seguros',
    image: IMAGES.eventSigaHuambo,
    alt: 'Cartaz oficial de expositor Coffee Líria no evento Siga la Luna no Huambo',
  },
  {
    id: 'restrito-especial',
    eventTitle: 'Restrito — Especial Edition',
    city: 'Morena Beach',
    date: '16 de Setembro',
    role: 'Parceiro Oficial',
    highlights: 'Team Restrito, Água Chela, Cuca, Golden Bet, SFLife e Moov Publicidade',
    image: IMAGES.eventRestrito,
    alt: 'Cartaz oficial da parceria Coffee Líria no evento Restrito Especial Edition no Morena Beach',
  },
  {
    id: 'reggae-night-lobito',
    eventTitle: 'ZB Music Reggae Night',
    city: 'Lobito · Restinga',
    date: '29 de Novembro',
    role: 'Expositor Oficial',
    highlights: 'Palma Real, Soares da Costa · Powered by 3XU, Kraken e M.C.A.T',
    image: IMAGES.eventReggaeLobito,
    alt: 'Cartaz oficial de expositor Coffee Líria no ZB Music Reggae Night no Lobito',
  },
];

export const PARTNER_BRANDS = [
  'Tigra',
  'Angola que Canta',
  'Xyami Shopping',
  'Cuca',
  'Água Chela',
  'Check-In.ao',
  'Heetch',
  'PagaSó',
  'Protteja Seguros',
  'Beevok',
  '3XU',
  'Morena Beach',
  'Team Restrito',
  'ZB Music',
  'SFLife Rent-a-Car',
  'Moov Publicidade',
];

export interface EventTypeRow {
  num: string;
  slug: string;
  title: string;
  description: string;
}

export const EVENTS_WE_SERVE: EventTypeRow[] = [
  {
    num: '01',
    slug: 'casamentos',
    title: 'Casamentos',
    description:
      'Recepção acolhedora, cappuccinos após o jantar e café com cheirinho para animar a pista.',
  },
  {
    num: '02',
    slug: 'corporativo',
    title: 'Eventos Corporativos',
    description:
      'Reuniões, formações, inaugurações de escritórios e recepção de parceiros.',
  },
  {
    num: '03',
    slug: 'festivais-espetaculos',
    title: 'Festivais & Espetáculos',
    description:
      'Operação de expositor já comprovada em grandes palcos em Benguela, Lobito, Luanda e Huambo.',
  },
  {
    num: '04',
    slug: 'conferencias-feiras',
    title: 'Feiras & Conferências',
    description:
      'Ponto de encontro elegante para networking com serviço ágil e apresentação de marca.',
  },
  {
    num: '05',
    slug: 'aniversarios',
    title: 'Aniversários & Festas Privadas',
    description:
      'Pacote 50 ou 100 pessoas adaptado à sua sala, quintal ou salão de festas.',
  },
  {
    num: '06',
    slug: 'valorizacao-equipas',
    title: 'Valorização de Equipas',
    description:
      'Um momento especial no local de trabalho com cafés cremosos, chás e biscoitos.',
  },
  {
    num: '07',
    slug: 'lancamentos',
    title: 'Lançamentos & Lojas',
    description:
      'Experiência sensorial para atrair e fidelizar clientes em aberturas e ativações de marca.',
  },
  {
    num: '08',
    slug: 'producoes',
    title: 'Produções & Bastidores',
    description:
      'Energia e qualidade para equipas de vídeo, fotografia, rádio e organização de eventos.',
  },
  {
    num: '09',
    slug: 'chas-brunch',
    title: 'Chás, Noivados & Brunches',
    description:
      'Combinação delicada de cappuccinos, latte art, cafés gelados e chás selecionados.',
  },
  {
    num: '10',
    slug: 'brindes-potes',
    title: 'Ofertas & Potes Cremosos',
    description:
      'Frascos de café cremoso Coffee Líria para presentes empresariais e encomendas especiais.',
  },
];

export const WHY_HOSTS_CHOOSE_US: BenefitItem[] = [
  {
    title: 'Equipa própria e fardada',
    description: 'Atendimento profissional com aventais, crachás e simpatia em cada xícara.',
  },
  {
    title: 'Cardápio variado',
    description: 'Do espresso intenso ao café gelado, cremoso, cappuccino, chá, cheirinho e afogado.',
  },
  {
    title: 'Biscoitos incluídos',
    description: 'Os pacotes de 50 e 100 pessoas já chegam prontos com acompanhamentos.',
  },
  {
    title: 'Identidade visual marcante',
    description: 'Chávenas, açúcar em saqueta e potes selados que valorizam o seu evento.',
  },
  {
    title: 'Experiência comprovada',
    description: 'Parcerias em eventos de referência junto a grandes marcas e artistas em Angola.',
  },
  {
    title: 'Contacto fácil e rápido',
    description: 'Reserve em poucos minutos por WhatsApp (927 332 893) ou pelo formulário abaixo.',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'espresso-graos',
    src: IMAGES.heroMug,
    alt: 'Chávena Coffee Líria com espresso cremoso, grãos torrados e saqueta de açúcar',
    caption: 'Espresso cremoso com chávena e açúcar personalizados Coffee Líria',
  },
  {
    id: 'latte-floral',
    src: IMAGES.floralCup,
    alt: 'Latte art floral em chávena Coffee Líria',
    caption: 'Arte em chocolate e creme na nossa chávena oficial',
  },
  {
    id: 'potes-livrinho',
    src: IMAGES.jarsAndBooklet,
    alt: 'Dois potes de café cremoso Coffee Líria, chávena, saqueta de açúcar e livrinho da marca',
    caption: 'Potes de café cremoso artesanal e identidade visual completa',
  },
  {
    id: 'bom-dia',
    src: IMAGES.bomDiaCup,
    alt: 'Cappuccino com mensagem Bom Dia escrita na espuma',
    caption: 'Detalhes de carinho que marcam a experiência do cliente',
  },
  {
    id: 'copo-pote',
    src: IMAGES.thermalAndJar,
    alt: 'Copo térmico preto e pote selado de café cremoso Coffee Líria',
    caption: 'Linha para viagem e potes cremosos sob encomenda',
  },
  {
    id: 'espresso-bokeh',
    src: IMAGES.espressoBokeh,
    alt: 'Espresso servido com calda em chávena Coffee Líria rodeada por grãos',
    caption: 'Preparo cuidado, textura aveludada e aroma marcante',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pacotes-inclui',
    question: 'O que vem incluído nos pacotes de 50 e 100 pessoas?',
    answer:
      'O Pacote 50 Pessoas inclui 100 bebidas (30 expressos, 15 gelados, 15 normais, 15 cremosos, 15 chás e 10 cappuccinos) mais alguns biscoitos. O Pacote 100 Pessoas inclui 170 bebidas (60 expressos, 20 gelados, 20 normais, 20 cremosos, 20 chás, 10 cappuccinos, 10 cafés com cheirinho e 10 afogados) mais biscoitos.',
  },
  {
    id: 'cidades',
    question: 'Em que cidades a Coffee Líria atende?',
    answer:
      'A nossa base fica em Benguela, mas já participámos como expositor e parceiro em eventos no Lobito (Restinga), Luanda e Huambo. Informe a sua localização para confirmarmos logística e disponibilidade.',
  },
  {
    id: 'como-reservar',
    question: 'Como faço para reservar uma data ou saber o valor?',
    answer:
      'É muito simples: preencha o formulário abaixo ou clique no botão de WhatsApp (927 332 893). Envie a data, cidade, número de convidados e o pacote desejado para receber um orçamento rápido e claro.',
  },
  {
    id: 'personalizacao',
    question: 'É possível ajustar as bebidas para o perfil do meu evento?',
    answer:
      'Sim. Podemos adaptar as quantidades entre opções quentes, geladas, chás, cappuccinos, cafés com cheirinho e afogados conforme o horário e o estilo do seu evento.',
  },
  {
    id: 'potes',
    question: 'Posso encomendar apenas os potes de café cremoso?',
    answer:
      'Sim! Os potes de café cremoso Coffee Líria podem ser encomendados para consumo em casa, lembranças de eventos ou presentes empresariais através do nosso WhatsApp ou e-mail.',
  },
];

export const FOOTER_LINKS = [
  { label: 'Pacotes', href: '#pacotes' },
  { label: 'Parcerias', href: '#parcerias' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Pedir orçamento', href: '#orcamento' },
];
