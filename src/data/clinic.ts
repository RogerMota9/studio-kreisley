export const CLINIC_INFO = {
  name: 'Studio Kreisley Sobrancelhas',
  segment: 'Clínica de estética',
  cityState: 'Maracanaú, CE',
  address: 'Rua Capitão Valdemar de Lima, 106, Maracanaú, CE, 61900-025',
  shortAddress: 'Rua Capitão Valdemar de Lima, 106 · Maracanaú, CE · 61900-025',
  phoneDisplay: '(85) 98848-1646',
  phoneHref: 'tel:+5585988481646',
  whatsappUrl: 'https://wa.me/5585988481646',
  email: 'kreisleymoreira1@gmail.com',
  emailHref: 'mailto:kreisleymoreira1@gmail.com',
  facebookUrl: 'https://www.facebook.com/1009806529132379',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Studio%20Kreisley%20Sobrancelhas%2C%20Rua%20Capit%C3%A3o%20Valdemar%20de%20Lima%2C%20106%2C%20Maracana%C3%BA%2C%2061900-025&output=embed',
  mapsExternalUrl:
    'https://maps.google.com/maps?q=Studio%20Kreisley%20Sobrancelhas%2C%20Rua%20Capit%C3%A3o%20Valdemar%20de%20Lima%2C%20106%2C%20Maracana%C3%BA%2C%2061900-025',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return CLINIC_INFO.whatsappUrl;
  return `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export const HERO_IMAGE = '/src/assets/images/hero_brow_studio_1797254787052.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_studio_interior_1797254788408.jpg';

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Design de sobrancelhas',
    subtitle: 'Mapeamento e harmonia do olhar',
    description:
      'Modelagem personalizada respeitando a simetria e o formato natural do rosto para valorizar a expressão do seu olhar.',
    image: '/src/assets/images/service_brow_design_1797254787588.jpg',
    imageAlt: 'Alinhamento e design de sobrancelhas com escovinha em clínica de estética',
    whatsappMessage:
      'Olá! Gostaria de saber mais e agendar um horário para Design de sobrancelhas no Studio Kreisley Sobrancelhas.',
  },
  {
    number: '02',
    title: 'Tratamentos faciais',
    subtitle: 'Limpeza, hidratação e viço',
    description:
      'Procedimentos dedicados para limpar, hidratar e revitalizar a pele do rosto com conforto e cuidado especializado.',
    image: '/src/assets/images/service_facial_care_1797254788166.jpg',
    imageAlt: 'Atendimento de tratamento facial hidratante em clínica de estética',
    whatsappMessage:
      'Olá! Gostaria de informações sobre Tratamentos faciais no Studio Kreisley Sobrancelhas.',
  },
  {
    number: '03',
    title: 'Cuidados com a pele',
    subtitle: 'Protocolos personalizados',
    description:
      'Acompanhamento e cuidados estéticos pensados para manter a pele saudável, equilibrada e bem cuidada no dia a dia.',
    image: '/src/assets/images/service_laser_skin_1797254788531.jpg',
    imageAlt: 'Séruns faciais e instrumentos de cuidado com sobrancelhas e pele sobre pedra natural',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação para Cuidados com a pele no Studio Kreisley Sobrancelhas.',
  },
  {
    number: '04',
    title: 'Estética facial e remoção de pelos',
    subtitle: 'Suavização e acabamento preciso',
    description:
      'Procedimentos estéticos voltados para suavizar linhas de expressão, cuidar da textura da pele e remover pelos indesejados com praticidade.',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Estética facial e remoção de pelos no Studio Kreisley Sobrancelhas.',
  },
];

export const MARQUEE_ITEMS = [
  'Design de sobrancelhas',
  'Tratamentos faciais',
  'Cuidados com a pele',
  'Remoção de pelos',
  'Atendimento personalizado',
  'Maracanaú, CE',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Agendamento',
    description:
      'Entre em contato pelo WhatsApp, telefone ou e-mail para escolher o melhor horário para você.',
  },
  {
    number: '02',
    title: 'Avaliação',
    description:
      'Análise cuidadosa das linhas do rosto e das necessidades da sua pele para definir o melhor procedimento.',
  },
  {
    number: '03',
    title: 'Tratamento',
    description:
      'Realização do atendimento escolhido com atenção aos detalhes, conforto e cuidado em cada etapa.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Atendimento personalizado',
    description:
      'Cada cliente recebe atenção dedicada para atender às suas características e preferências.',
  },
  {
    number: '02',
    title: 'Cuidado estético dedicado',
    description:
      'Procedimentos conduzidos com técnica e foco em resultados naturais e harmoniosos.',
  },
  {
    number: '03',
    title: 'Ambiente aconchegante',
    description:
      'Espaço confortável e acolhedor em Maracanaú para que você se sinta à vontade durante toda a visita.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como falar com Studio Kreisley Sobrancelhas?',
    answer:
      'Você pode entrar em contato pelo WhatsApp, pelo telefone (85) 98848-1646 ou pelo e-mail kreisleymoreira1@gmail.com. Respondemos o mais rápido possível.',
  },
  {
    question: 'Onde fica Studio Kreisley Sobrancelhas?',
    answer:
      'Estamos localizados na Rua Capitão Valdemar de Lima, 106, Maracanaú, CE, CEP 61900-025.',
  },
  {
    question: 'Vocês atendem em Maracanaú?',
    answer:
      'Sim. Nosso espaço de atendimento fica em Maracanaú, CE. Entre em contato para confirmar horários disponíveis.',
  },
  {
    question: 'Como tirar dúvidas ou agendar um atendimento?',
    answer:
      'Basta enviar uma mensagem pelo WhatsApp ou ligar para o número (85) 98848-1646 informando qual procedimento você deseja realizar.',
  },
];
