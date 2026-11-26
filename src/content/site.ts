/** Textos fixos da LP (não editáveis no admin). Tom: direto, espartano, sem floreio. */

export const SITE = {
  brand: 'Kratos BJJ',
  place: 'Votorantim · SP',
  seoTitle: 'Kratos BJJ | Jiu-jitsu em Votorantim',
  seoDescription:
    'Academia de jiu-jitsu em Votorantim sob o Professor Rodrigo. Turmas infantil, adulto, feminino e nogi. Abertura em janeiro de 2027 — entre na comunidade no WhatsApp.',
  openingEyebrow: 'Abertura · janeiro 2027 · Votorantim/SP',
  heroTitle: 'Kratos BJJ',
  heroLead:
    'Jiu-jitsu com método e exigência em Votorantim. Do primeiro dia no tatame à evolução contínua — Infantil, Adulto, Feminino e Nogi com o Professor Rodrigo.',
  heroCtaLabel: 'Entrar na comunidade',
  heroSecondaryLabel: 'Instagram',
  vipEyebrow: 'Turma fundadora',
  vipTitle: 'Quem chega primeiro, treina com condição de fundador',
  vipTitleLine1: 'Chegou cedo.',
  vipTitleLine2: 'Treina como fundador.',
  vipBody:
    'Vagas limitadas antes da inauguração em janeiro de 2027. Condição especial no plano semestral — depois, o valor regular.',
  vipPrice: '99',
  vipPricePrefix: 'R$',
  vipPriceSuffix: '/mês',
  vipPriceNote: 'Plano semestral · enquanto houver vaga',
  vipPerks: [
    {
      icon: 'calendar',
      title: 'Antes da abertura',
      body: 'Garanta a vaga agora e acompanhe cada passo até o tatame abrir.'
    },
    {
      icon: 'badge',
      title: 'Condição de fundador',
      body: 'Preço de quem ajuda a levantar a academia — não é promoção eterna.'
    },
    {
      icon: 'users',
      title: 'Turma inicial',
      body: 'Grupo menor, contato direto com o professor e ritmo de quem começa junto.'
    }
  ],
  vipCtaLabel: 'Quero ser fundador',
  vipCtaHint: 'Fale no WhatsApp e reserve sua vaga',
  vipCtaMessage:
    'Olá! Quero ser aluno fundador da Kratos BJJ (R$ 99/mês no plano semestral).',
  pricingEyebrow: '( 04 ) Preços',
  pricingTitleLine1: 'Um tatame.',
  pricingTitleLine2: 'Três formas de pagar.',
  pricingIntro:
    'As turmas (Infantil, Adulto, Feminino e Nogi) seguem os mesmos planos. Fundador é condição à parte, só enquanto houver vaga.',
  pricingNote:
    'Valores em reais. Mesmo acesso às turmas em qualquer plano regular — muda só o período de pagamento.',
  pricingPlans: [
    {
      id: 'fundador',
      name: 'Fundador',
      badge: 'Exclusivo',
      price: '99',
      pricePrefix: 'R$',
      priceSuffix: '/mês',
      period: 'Semestral · vagas limitadas',
      featured: true,
      features: [
        'Condição pré-inauguração',
        'Mesmas turmas da grade',
        'Vaga na comunidade WhatsApp'
      ],
      cta: 'Quero ser fundador',
      ctaMessage:
        'Olá! Quero ser aluno fundador da Kratos BJJ (R$ 99/mês no plano semestral).'
    },
    {
      id: 'mensal',
      name: 'Mensal',
      badge: 'Regular',
      price: '100',
      pricePrefix: 'R$',
      priceSuffix: '/mês',
      period: 'Pagamento mês a mês',
      featured: false,
      features: [
        'Infantil, Adulto, Feminino e Nogi',
        'Flexibilidade de renovação',
        'Sem fidelidade longa'
      ],
      cta: 'Quero o mensal',
      ctaMessage:
        'Olá! Tenho interesse no plano Mensal da Kratos BJJ (R$ 100/mês).'
    },
    {
      id: 'trimestral',
      name: 'Trimestral',
      badge: 'Regular',
      price: '129',
      pricePrefix: 'R$',
      priceSuffix: '',
      period: 'Valor do plano · 3 meses',
      featured: false,
      features: [
        'Infantil, Adulto, Feminino e Nogi',
        'Mesmo acesso em todas as turmas',
        'Pagamento único do trimestre'
      ],
      cta: 'Quero o trimestral',
      ctaMessage:
        'Olá! Tenho interesse no plano Trimestral da Kratos BJJ (R$ 129).'
    },
    {
      id: 'semestral',
      name: 'Semestral',
      badge: 'Regular',
      price: '149',
      pricePrefix: 'R$',
      priceSuffix: '',
      period: 'Valor do plano · 6 meses',
      featured: false,
      features: [
        'Infantil, Adulto, Feminino e Nogi',
        'Mesmo acesso em todas as turmas',
        'Pagamento único do semestre'
      ],
      cta: 'Quero o semestral',
      ctaMessage:
        'Olá! Tenho interesse no plano Semestral da Kratos BJJ (R$ 149).'
    }
  ],
  benefitsTitle: 'Por que o tatame muda o jogo',
  benefitsTitleLine1: 'Por que o tatame',
  benefitsTitleLine2: 'muda o jogo',
  benefitsIntro:
    'Jiu-jitsu com critério: defesa real, rotina e corpo preparado — do zero ao avançado, no ritmo certo.',
  benefits: [
    {
      n: '01',
      icon: 'shield',
      eng: 'Confidence',
      title: 'Segurança de verdade',
      body: 'Técnica que funciona sob pressão. Você se defende sem precisar brigar — e sabe disso.'
    },
    {
      n: '02',
      icon: 'list',
      eng: 'Discipline',
      title: 'Rotina que sobra',
      body: 'Horário, saudação, respeito ao parceiro. O que vale no tatame organiza o resto da semana.'
    },
    {
      n: '03',
      icon: 'flame',
      eng: 'Strength',
      title: 'Corpo e presença',
      body: 'Condicionamento, coordenação e foco. Intensidade sob medida — adulto, feminino, nogi ou infantil.'
    }
  ],
  coachRole: 'Faixa-preta · Fundador',
  coachTitle: 'Professor Rodrigo',
  coachLead:
    'À frente da Kratos BJJ desde a concepção da academia: método claro, exigência justa e respeito inegociável no tatame.',
  coachHighlights: [
    {
      icon: 'award',
      title: 'Faixa-preta',
      body: 'Referência técnica e postura de fundador no comando da Kratos BJJ.'
    },
    {
      icon: 'target',
      title: 'Método na aula',
      body: 'Objetivo por sessão, progressão visível e correção direta no tatame.'
    },
    {
      icon: 'users',
      title: 'Todas as turmas',
      body: 'Infantil, Adulto, Feminino e Nogi — intensidade alinhada a cada nível.'
    },
    {
      icon: 'shield',
      title: 'Tatame seguro',
      body: 'Respeito entre alunos, controle de risco e ambiente para evoluir sem medo.'
    }
  ],
  coachQuote:
    'Técnica limpa, ritmo honesto e respeito ao parceiro. O resto é treino.',
  coachInstagramLabel: 'Ver no Instagram',
  locationEyebrow: '( 05 ) Local',
  locationTitle: 'Tatame em Votorantim',
  locationBody:
    'Av. São João, 1325 — Bela Vista, Votorantim/SP · 2º andar. Fácil de chegar; o restante é compromisso com o treino.',
  locationPlace: 'Av. São João, 1325 — Bela Vista',
  locationDetail: 'Votorantim/SP · 2º andar',
  locationMapsLabel: 'Ver no Google Maps',
  faqTitle: 'Perguntas frequentes',
  faq: [
    {
      q: 'Nunca treinei. Posso começar?',
      a: 'Sim. Recebemos iniciantes. O ritmo e a intensidade acompanham o seu nível desde a primeira aula.'
    },
    {
      q: 'Preciso de kimono no primeiro dia?',
      a: 'Não obrigatoriamente. Há um período de adaptação; na conversa inicial orientamos o que levar e quando investir no kimono.'
    },
    {
      q: 'Tem turma infantil?',
      a: 'Sim. A grade traz Infantil e as demais turmas. Idade e horário: confirme no WhatsApp antes de ir.'
    },
    {
      q: 'A academia já está aberta?',
      a: 'A inauguração está marcada para janeiro de 2027. Até lá, a comunidade no WhatsApp concentra avisos, vagas de fundador e próximos passos.'
    },
    {
      q: 'Quanto custa?',
      a: 'Fundador: R$ 99/mês no semestral, enquanto houver vaga. Demais alunos: R$ 100 mensal, R$ 129 trimestral ou R$ 149 semestral — o mesmo valor para qualquer turma (Infantil, Adulto, Feminino ou Nogi).'
    },
    {
      q: 'Mulheres podem treinar?',
      a: 'Sim. Há turma Feminino e também espaço nas demais. O tatame é para quem quer evoluir — o nível define a intensidade, não o gênero.'
    },
    {
      q: 'Posso experimentar uma aula?',
      a: 'Sim. Chame no WhatsApp, marque um horário e conheça o professor e o espaço sem compromisso.'
    }
  ],
  galleryTitle: 'Quem comanda o tatame',
  scheduleDoubtsLabel: 'Dúvidas sobre horários',
  scheduleEmpty: 'Grade em definição — em breve os horários aparecem aqui.',
  footerNote:
    'Kratos BJJ · Av. São João, 1325 — Bela Vista, Votorantim · Inauguração janeiro 2027',
  stickyCta: 'WhatsApp'
} as const
