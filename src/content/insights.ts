export type InsightLocale = "pt" | "en";

export type InsightSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: {
    heading: string;
    paragraphs: string[];
  }[];
};

export type Insight = {
  slug: string;
  locale: InsightLocale;
  title: string;
  shortTitle: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readingTime: string;
  coverImage: string;
  coverAlt: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords?: string[];
  ctaTitle?: string;
  ctaDescription?: string;
  sections: InsightSection[];
};

export const insightLocales: Record<
  InsightLocale,
  {
    pathPrefix: string;
    label: string;
    insightsPath: string;
    eyebrow: string;
    heroTitle: string;
    heroDescription: string;
    backToInsights: string;
    emptyTitle: string;
    emptyDescription: string;
    latestLabel: string;
    allLabel: string;
    readArticle: string;
    minutesLabel: string;
    ctaTitle: string;
    ctaDescription: string;
    ctaPrimary: string;
    ctaSecondary: string;
  }
> = {
  pt: {
    pathPrefix: "",
    label: "Português",
    insightsPath: "/insights",
    eyebrow: "WiseOffice Insights",
    heroTitle: "Estratégia prática para operações mais inteligentes.",
    heroDescription:
      "Conteúdos consultivos e técnicos sobre automação, gestão, faturação, produtividade e crescimento operacional.",
    backToInsights: "Voltar aos Insights",
    emptyTitle: "Novos insights em preparação",
    emptyDescription:
      "Estamos a preparar novos conteúdos sobre automação, gestão e operações.",
    latestLabel: "Insight em destaque",
    allLabel: "Todos os insights",
    readArticle: "Ler artigo",
    minutesLabel: "Tempo de leitura",
    ctaTitle: "Quer automatizar a gestão financeira do seu negócio?",
    ctaDescription:
      "O WiseOffice ajuda a ligar processos, clientes, faturação e recebimentos num fluxo operacional mais simples.",
    ctaPrimary: "Falar com um especialista",
    ctaSecondary: "Ver funcionalidades",
  },
  en: {
    pathPrefix: "/en",
    label: "English",
    insightsPath: "/en/insights",
    eyebrow: "WiseOffice Insights",
    heroTitle: "Practical strategy for smarter operations.",
    heroDescription:
      "Consultative and technical content on automation, management, billing, productivity and operational growth.",
    backToInsights: "Back to Insights",
    emptyTitle: "New insights are in progress",
    emptyDescription:
      "We are preparing new content on automation, management and operations.",
    latestLabel: "Featured insight",
    allLabel: "All insights",
    readArticle: "Read article",
    minutesLabel: "Reading time",
    ctaTitle: "Want to automate your financial operations?",
    ctaDescription:
      "WiseOffice connects processes, clients, billing and receivables in a simpler operational flow.",
    ctaPrimary: "Talk to a specialist",
    ctaSecondary: "View features",
  },
};

export const insights: Insight[] = [
  {
    locale: "pt",
    slug: "stripe-connect-automatizar-pagamentos-cobrancas-recebimentos",
    title:
      "Stripe Connect: Como Automatizar Pagamentos, Cobranças e Recebimentos no Seu Negócio",
    shortTitle: "Stripe Connect",
    excerpt:
      "Descubra como o Stripe Connect integrado ao WiseOffice permite automatizar pagamentos, cobranças, faturação e gestão financeira.",
    category: "Pagamentos e Automação",
    tags: ["Stripe Connect", "Pagamentos", "Cobranças", "Faturação"],
    date: "2026-06-06",
    readingTime: "8 min",
    coverImage: "/insights/stripe-connect-cover.webp",
    coverAlt:
      "Dashboard financeiro com cartão bancário e fluxo de automação entre Stripe Connect e WiseOffice",
    metaTitle:
      "Stripe Connect: Automatize Pagamentos, Cobranças e Recebimentos | WiseOffice",
    metaDescription:
      "Descubra como o Stripe Connect integrado ao WiseOffice permite automatizar pagamentos, cobranças, faturação e gestão financeira, reduzindo trabalho manual e acelerando o crescimento do seu negócio.",
    sections: [
      {
        heading: "Receber pagamentos não deveria ser um trabalho manual",
        paragraphs: [
          "Muitos empresários ainda gastam horas por mês a verificar transferências bancárias, enviar lembretes de pagamento, confirmar recebimentos e emitir documentos manualmente.",
          "Enquanto isso, os seus clientes esperam uma experiência simples, rápida e profissional para efetuar pagamentos.",
          "A boa notícia é que hoje existem soluções que permitem automatizar praticamente todo este processo. Uma das mais poderosas é o Stripe Connect, tecnologia utilizada por milhares de empresas em todo o mundo e integrada diretamente no WiseOffice.",
          "Se ainda não conhece o Stripe ou o Stripe Connect, este artigo vai mostrar porque esta pode ser uma das decisões mais importantes para modernizar a gestão financeira do seu negócio.",
        ],
      },
      {
        heading: "O que é o Stripe?",
        paragraphs: [
          "O Stripe é uma das maiores plataformas de pagamentos online do mundo.",
          "Empresas de todos os tamanhos utilizam o Stripe para receber pagamentos através de cartões de crédito e débito, débitos diretos SEPA, transferências bancárias, carteiras digitais, pagamentos recorrentes e links de pagamento.",
          "Gigantes tecnológicos, startups e milhares de pequenas empresas utilizam diariamente esta plataforma devido à sua segurança, fiabilidade e facilidade de integração.",
          "Mas o verdadeiro poder surge quando combinamos o Stripe com o Stripe Connect.",
        ],
      },
      {
        heading: "O que é o Stripe Connect?",
        paragraphs: [
          "O Stripe Connect é uma solução avançada que permite integrar a sua conta Stripe diretamente com sistemas de gestão, como o WiseOffice.",
          "Na prática, significa que o WiseOffice consegue comunicar automaticamente com a sua conta Stripe para criar clientes, gerar links de pagamento, emitir cobranças, receber notificações de pagamento, atualizar estados financeiros e automatizar processos administrativos.",
          "Tudo isto sem necessidade de verificações manuais.",
        ],
      },
      {
        heading: "Como funciona no WiseOffice?",
        subsections: [
          {
            heading: "Passo 1 - Criar uma conta Stripe",
            paragraphs: ["A criação da conta Stripe é rápida e totalmente online."],
          },
          {
            heading: "Passo 2 - Ligar a conta ao WiseOffice",
            paragraphs: [
              "Através do Stripe Connect, basta autorizar a ligação entre as duas plataformas.",
            ],
          },
          {
            heading: "Passo 3 - Começar a automatizar",
            paragraphs: [
              "A partir desse momento, o WiseOffice passa a comunicar diretamente com o Stripe e pode executar diversas tarefas automaticamente.",
              "A configuração técnica mais complexa fica do nosso lado. Você apenas utiliza o sistema.",
            ],
          },
        ],
      },
      {
        heading: "Exemplo prático: o impacto da automação no dia a dia",
        paragraphs: [
          "Imagine uma empresa de serviços com 100 clientes ativos.",
          "Todos os meses, alguém da equipa precisa emitir cobranças, verificar transferências bancárias, confirmar pagamentos, enviar lembretes aos clientes em atraso e atualizar manualmente o sistema financeiro.",
          "À medida que o negócio cresce, este processo torna-se cada vez mais demorado e propenso a erros.",
          "Agora imagine o mesmo cenário utilizando o Stripe Connect integrado ao WiseOffice.",
          "O cliente recebe automaticamente um pedido de pagamento por e-mail, através de um link seguro. Após efetuar o pagamento, o Stripe comunica diretamente com o WiseOffice, que atualiza automaticamente a informação financeira correspondente.",
          "Sem necessidade de procurar comprovativos. Sem necessidade de confirmar transferências manualmente. Sem necessidade de atualizar folhas de cálculo.",
        ],
        bullets: [
          "Menos trabalho administrativo",
          "Menos erros operacionais",
          "Menos pagamentos esquecidos",
          "Mais controlo financeiro",
          "Mais tempo para se concentrar nos clientes e no crescimento do negócio",
        ],
      },
      {
        heading: "Principais vantagens para empresas de serviços",
        paragraphs: [
          "O Stripe Connect é especialmente útil para coworkings, escritórios de advocacia, gabinetes de contabilidade, consultores, agências, empresas de prestação de serviços, negócios com avenças mensais e empresas com faturação recorrente.",
        ],
        subsections: [
          {
            heading: "1. Receber pagamentos mais rapidamente",
            paragraphs: [
              "Quanto mais simples for o pagamento, maior a probabilidade de receber dentro do prazo.",
              "Os clientes podem pagar através de um link enviado por e-mail, sem necessidade de trocar IBANs, comprovativos ou mensagens.",
            ],
          },
          {
            heading: "2. Reduzir cobranças manuais",
            paragraphs: [
              "Muitas empresas ainda perdem tempo a confirmar pagamentos, procurar transferências, enviar lembretes e atualizar folhas de cálculo.",
              "Com a integração, grande parte deste trabalho desaparece.",
            ],
          },
          {
            heading: "3. Atualização automática dos pagamentos",
            paragraphs: [
              "Quando um cliente efetua o pagamento, o WiseOffice pode identificar automaticamente a operação e atualizar o estado financeiro correspondente.",
              "Isto reduz erros humanos e melhora o controlo financeiro.",
            ],
          },
          {
            heading: "4. Melhor experiência para o cliente",
            paragraphs: [
              "Os seus clientes recebem uma experiência semelhante à utilizada pelas maiores empresas digitais do mundo.",
              "Pagamentos rápidos, simples e seguros aumentam a confiança e profissionalismo da sua empresa.",
            ],
          },
          {
            heading: "5. Menos atrasos e incumprimentos",
            paragraphs: [
              "Quando o processo de pagamento é simples, os clientes tendem a pagar mais rapidamente.",
              "Além disso, é possível automatizar comunicações e lembretes, reduzindo significativamente o número de pagamentos em atraso.",
            ],
          },
          {
            heading: "6. Escalabilidade",
            paragraphs: [
              "Gerir 10 clientes é relativamente simples. Gerir 100, 500 ou 1.000 clientes exige automação.",
              "O Stripe Connect permite que o seu negócio cresça sem aumentar proporcionalmente o trabalho administrativo.",
            ],
          },
        ],
      },
      {
        heading: "Segurança e conformidade",
        paragraphs: [
          "Uma preocupação comum é a segurança dos pagamentos.",
          "O Stripe é reconhecido mundialmente pelos seus elevados padrões de segurança e conformidade.",
          "Os dados sensíveis de pagamento são tratados pela infraestrutura do Stripe, reduzindo riscos operacionais e aumentando a confiança dos clientes.",
        ],
      },
      {
        heading: "Mais do que pagamentos: uma gestão verdadeiramente integrada",
        paragraphs: [
          "O verdadeiro benefício não está apenas em receber pagamentos online.",
          "Quando o Stripe Connect é integrado ao WiseOffice, os processos financeiros passam a fazer parte de um ecossistema único, onde clientes, contratos, faturação, cobranças e recebimentos trabalham de forma integrada.",
          "Isto significa menos sistemas separados, menos trabalho manual e uma visão mais clara da saúde financeira do negócio.",
          "Em vez de gastar tempo com tarefas administrativas repetitivas, a sua equipa pode concentrar-se no que realmente importa: atender melhor os clientes e fazer o negócio crescer.",
        ],
      },
      {
        heading: "Porque integramos o Stripe Connect no WiseOffice?",
        paragraphs: [
          "No WiseOffice acreditamos que o software de gestão deve fazer mais do que armazenar informação. Deve eliminar tarefas repetitivas.",
          "A integração com o Stripe Connect foi criada precisamente com esse objetivo: menos trabalho administrativo, menos cobranças manuais, menos erros, mais automação, mais controlo financeiro e mais tempo para focar no crescimento do negócio.",
          "Tudo isto utilizando uma plataforma de pagamentos reconhecida internacionalmente.",
        ],
      },
      {
        heading: "O futuro da gestão financeira é automatizado",
        paragraphs: [
          "Empresas que continuam dependentes de processos manuais acabam por perder tempo, produtividade e oportunidades de crescimento.",
          "A automatização financeira já não é uma vantagem competitiva exclusiva das grandes empresas.",
          "Hoje, qualquer negócio pode beneficiar das mesmas tecnologias utilizadas por organizações globais.",
          "Com o WiseOffice e o Stripe Connect, a implementação é simples, rápida e acessível.",
          "O resultado é uma gestão financeira mais eficiente, profissional e preparada para crescer.",
        ],
      },
    ],
  },
  {
    locale: "pt",
    slug: "reduzir-inadimplencia-receber-mais-rapido",
    title: "Como Reduzir a Inadimplência e Melhorar o Fluxo de Caixa do Seu Negócio",
    shortTitle: "Reduzir inadimplência",
    excerpt:
      "Estratégias práticas para reduzir atrasos, automatizar cobranças, melhorar o fluxo de caixa e receber pagamentos mais rapidamente.",
    category: "Gestão Financeira",
    tags: [
      "Inadimplência",
      "Cobrança automática",
      "Fluxo de caixa",
      "Pagamentos recorrentes",
    ],
    date: "2026-06-06",
    readingTime: "7 min",
    coverImage: "/insights/reduzir-inadimplencia-cover.webp",
    coverAlt:
      "Dashboard financeiro com faturas, cobranças automáticas, pagamentos recorrentes e indicadores de fluxo de caixa",
    metaTitle:
      "Como Reduzir a Inadimplência e Receber Mais Rápido no Seu Negócio",
    metaDescription:
      "Descubra estratégias práticas para reduzir a inadimplência, automatizar cobranças, melhorar o fluxo de caixa e receber pagamentos mais rapidamente.",
    metaKeywords: [
      "reduzir inadimplência",
      "cobrança automática",
      "gestão financeira",
      "fluxo de caixa",
      "faturação automática",
      "pagamentos recorrentes",
      "cobrança de clientes",
      "automação financeira",
      "WiseOffice",
    ],
    ctaTitle: "Quer automatizar faturação, cobranças e pagamentos recorrentes?",
    ctaDescription:
      "Conheça o WiseOffice e descubra como reduzir tarefas administrativas, melhorar o controlo financeiro e diminuir a inadimplência através de processos inteligentes e automatizados.",
    sections: [
      {
        heading: "A inadimplência não é apenas um problema financeiro",
        paragraphs: [
          "Quando um cliente atrasa um pagamento, o impacto vai muito além do valor da fatura em aberto. Atrasos afetam o fluxo de caixa, dificultam o planeamento financeiro, atrasam investimentos e podem até comprometer a capacidade de cumprir obrigações com fornecedores, colaboradores e impostos.",
          "O problema é que muitos empresários acreditam que a inadimplência é algo inevitável. Na prática, uma grande parte dos atrasos acontece por falhas de processo, falta de automatização ou ausência de acompanhamento.",
          "A boa notícia é que existem formas simples e eficazes de reduzir significativamente os atrasos nos pagamentos.",
        ],
      },
      {
        heading: "1. Facilite ao máximo o pagamento",
        paragraphs: [
          "Quanto mais difícil for pagar, maior a probabilidade de atraso.",
          "Muitas empresas ainda dependem de transferências bancárias manuais, envio de comprovativos ou processos burocráticos que geram atrito para o cliente.",
          "O ideal é disponibilizar métodos de pagamento simples e acessíveis, como:",
        ],
        bullets: [
          "Cartão de crédito e débito",
          "Débito direto SEPA",
          "Referências de pagamento",
          "MB Way",
          "Transferência bancária",
          "Links de pagamento online",
        ],
      },
      {
        heading: "2. Automatize o envio de faturas",
        paragraphs: [
          "Um erro comum é acreditar que a emissão da fatura é suficiente.",
          "Na realidade, muitas faturas ficam esquecidas numa caixa de e-mail movimentada ou simplesmente não chegam à pessoa responsável pelo pagamento.",
          "A automatização permite:",
        ],
        bullets: [
          "Enviar a fatura imediatamente após a emissão",
          "Confirmar que o documento foi entregue",
          "Reenviar automaticamente em caso de atraso",
          "Manter um histórico de todas as comunicações",
        ],
      },
      {
        heading: "3. Envie lembretes antes do vencimento",
        paragraphs: [
          "Uma das estratégias mais eficazes para reduzir atrasos é lembrar o cliente antes da data de vencimento.",
          "Muitas vezes o atraso não acontece por falta de capacidade financeira, mas simplesmente por esquecimento.",
          "Uma boa prática é enviar lembretes 7 dias antes do vencimento, 3 dias antes do vencimento e no próprio dia do vencimento.",
          "Estes lembretes devem ser profissionais, amigáveis e automáticos.",
        ],
      },
      {
        heading: "4. Tenha um processo de cobrança estruturado",
        paragraphs: [
          "Quando um pagamento atrasa, muitas empresas não sabem exatamente o que fazer.",
          "Algumas ignoram o problema durante semanas. Outras fazem cobranças excessivamente agressivas logo nos primeiros dias.",
          "O ideal é definir um fluxo claro:",
        ],
        subsections: [
          {
            heading: "Até 7 dias de atraso",
            paragraphs: ["Envio de lembrete amigável."],
          },
          {
            heading: "Entre 8 e 15 dias",
            paragraphs: [
              "Novo contacto reforçando a necessidade de regularização.",
            ],
          },
          {
            heading: "Entre 16 e 30 dias",
            paragraphs: [
              "Contacto mais direto e eventual suspensão de benefícios ou serviços não essenciais.",
            ],
          },
          {
            heading: "Acima de 30 dias",
            paragraphs: [
              "Avaliação de medidas administrativas ou jurídicas, quando aplicável.",
            ],
          },
        ],
      },
      {
        heading: "5. Utilize pagamentos recorrentes",
        paragraphs: [
          "Negócios que trabalham com mensalidades, avenças, assinaturas ou serviços recorrentes podem reduzir drasticamente a inadimplência através da cobrança automática.",
          "Quando o pagamento é processado automaticamente na data acordada, o cliente não precisa lembrar-se de pagar, a empresa recebe de forma previsível e o risco de atraso diminui significativamente.",
          "É uma das estratégias mais utilizadas por empresas SaaS, coworkings, consultorias, ginásios e serviços por subscrição.",
        ],
      },
      {
        heading: "6. Acompanhe indicadores financeiros",
        paragraphs: [
          "Não é possível melhorar aquilo que não é medido.",
          "Alguns indicadores importantes incluem:",
        ],
        bullets: [
          "Valor total em atraso",
          "Percentagem de clientes inadimplentes",
          "Tempo médio de recebimento",
          "Taxa de recuperação de cobranças",
          "Clientes com histórico recorrente de atraso",
        ],
      },
      {
        heading: "7. A tecnologia pode fazer grande parte do trabalho",
        paragraphs: [
          "Empresas modernas estão a substituir processos manuais por sistemas que automatizam faturação, cobranças e acompanhamento financeiro.",
          "Ao centralizar informações num único sistema, torna-se possível emitir faturas automaticamente, enviar notificações por e-mail, acompanhar pagamentos em tempo real, reduzir tarefas administrativas e melhorar a previsibilidade financeira.",
          "O resultado é menos tempo gasto com cobranças e mais foco no crescimento do negócio.",
        ],
      },
      {
        heading: "Exemplo prático",
        paragraphs: [
          "Imagine uma empresa que possui 100 clientes e uma mensalidade média de 100 EUR.",
          "Se apenas 10% dos clientes atrasarem o pagamento durante um mês, já existem 1.000 EUR fora do caixa previsto.",
          "Agora imagine que esse valor se acumula durante vários meses.",
          "Com lembretes automáticos, pagamentos recorrentes e um processo de cobrança estruturado, é possível reduzir significativamente esses atrasos e melhorar a saúde financeira da empresa sem aumentar vendas nem captar novos clientes.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Reduzir a inadimplência não depende apenas de cobrar melhor. Depende de criar processos mais eficientes, automatizar tarefas e facilitar a vida do cliente.",
          "Empresas que investem em organização financeira conseguem receber mais rápido, prever receitas com maior precisão e dedicar menos tempo a tarefas administrativas.",
          "Em muitos casos, a melhoria do fluxo de caixa acontece sem aumentar preços ou conquistar novos clientes. Basta receber de forma mais eficiente aquilo que já foi vendido.",
          "Porque vender é importante. Mas receber é essencial.",
        ],
      },
    ],
  },
  {
    locale: "pt",
    slug: "assinaturas-recorrentes-modelo-de-negocio",
    title: "Assinaturas Recorrentes: O Modelo de Negócio que Mais Cresce no Mundo",
    shortTitle: "Assinaturas recorrentes",
    excerpt:
      "Entenda como receitas recorrentes, cobranças automáticas e faturação recorrente criam previsibilidade e crescimento sustentável para negócios de serviços.",
    category: "Modelos de Negócio",
    tags: [
      "Assinaturas recorrentes",
      "Receita recorrente",
      "MRR",
      "Faturação automática",
    ],
    date: "2026-06-06",
    readingTime: "7 min",
    coverImage: "/insights/assinaturas-recorrentes-cover.webp",
    coverAlt:
      "Empresários a analisar um painel financeiro com gráfico de crescimento MRR, pagamentos automáticos e assinaturas recorrentes",
    metaTitle:
      "Assinaturas Recorrentes: O Modelo de Negócio que Mais Cresce em 2026",
    metaDescription:
      "Descubra como as assinaturas recorrentes aumentam a previsibilidade financeira, reduzem a inadimplência e impulsionam o crescimento sustentável dos negócios de serviços.",
    metaKeywords: [
      "assinaturas recorrentes",
      "receita recorrente",
      "MRR",
      "modelo de subscrição",
      "faturação recorrente",
      "pagamentos automáticos",
      "gestão de assinaturas",
      "crescimento sustentável",
      "WiseOffice",
    ],
    sections: [
      {
        heading: "Por que cada vez mais empresas estão abandonando a faturação tradicional",
        paragraphs: [
          "Imagine gerir o seu negócio sabendo exatamente quanto irá faturar no próximo mês.",
          "Sem depender de vendas pontuais. Sem correr atrás de pagamentos. Sem começar cada mês do zero.",
          "Parece um cenário distante para muitos empresários, mas é exatamente isso que o modelo de assinaturas recorrentes proporciona.",
          "Nos últimos anos, empresas de todos os tamanhos passaram a adotar modelos de subscrição para criar receitas previsíveis, automatizar cobranças e aumentar o valor de cada cliente ao longo do tempo.",
          "O que antes parecia uma estratégia exclusiva de gigantes como Netflix, Spotify ou Microsoft tornou-se acessível para qualquer empresa de serviços.",
        ],
      },
      {
        heading: "O que são assinaturas recorrentes?",
        paragraphs: [
          "Uma assinatura recorrente é um modelo em que o cliente paga automaticamente um valor periódico para continuar a utilizar um produto ou serviço.",
          "Esse pagamento pode ser mensal, trimestral, semestral ou anual.",
          "Ao invés de vender apenas uma vez, a empresa estabelece uma relação contínua com o cliente.",
          "Alguns exemplos de negócios que podem utilizar este modelo incluem:",
        ],
        bullets: [
          "Escritórios virtuais",
          "Coworkings",
          "Consultorias",
          "Contabilistas",
          "Advogados em regime de avença",
          "Agências de marketing",
          "Empresas de manutenção",
          "Serviços de tecnologia",
          "Plataformas SaaS",
        ],
      },
      {
        heading: "Porque este modelo cresce tanto?",
        paragraphs: [
          "A principal razão é simples: previsibilidade.",
          "Num modelo tradicional, cada mês começa praticamente do zero. É necessário vender novamente para gerar faturação.",
          "Num modelo recorrente, parte da receita já está garantida antes mesmo do mês começar.",
        ],
        subsections: [
          {
            heading: "Melhor planeamento financeiro",
            paragraphs: [
              "Com receitas previsíveis, torna-se mais fácil contratar colaboradores, investir em marketing, adquirir equipamentos e expandir operações.",
            ],
          },
          {
            heading: "Redução da inadimplência",
            paragraphs: [
              "Quando os pagamentos são automatizados, os esquecimentos diminuem drasticamente.",
              "O cliente não precisa lembrar-se de efetuar transferências ou solicitar referências de pagamento.",
            ],
          },
          {
            heading: "Maior retenção de clientes",
            paragraphs: [
              "Clientes que permanecem durante meses ou anos tendem a gerar muito mais valor do que clientes ocasionais.",
              "Por isso, muitas empresas descobrem que é mais rentável manter clientes satisfeitos do que procurar novos clientes constantemente.",
            ],
          },
          {
            heading: "Crescimento sustentável",
            paragraphs: [
              "A cada novo cliente conquistado, a receita recorrente aumenta.",
              "Com o tempo, cria-se um efeito acumulativo extremamente poderoso.",
            ],
          },
        ],
      },
      {
        heading: "O poder do Lifetime Value (LTV)",
        paragraphs: [
          "Muitos empresários concentram-se apenas no valor da primeira venda.",
          "Mas o verdadeiro valor está na duração da relação com o cliente.",
          "Vamos imaginar um serviço de 50 EUR por mês. Se um cliente permanecer durante 1 mês, gera 50 EUR. Em 12 meses, gera 600 EUR. Em 24 meses, gera 1.200 EUR. Em 36 meses, gera 1.800 EUR.",
          "O mesmo cliente pode valer dezenas de vezes mais do que aparenta inicialmente.",
          "É por isso que empresas modernas investem tanto na retenção e satisfação dos seus clientes.",
        ],
      },
      {
        heading: "O problema das cobranças manuais",
        paragraphs: [
          "Apesar das vantagens do modelo recorrente, muitas empresas ainda enfrentam desafios operacionais.",
          "É comum encontrar processos como:",
        ],
        bullets: [
          "Criar faturas manualmente todos os meses",
          "Enviar e-mails individualmente",
          "Confirmar pagamentos um a um",
          "Cobrar clientes em atraso manualmente",
          "Atualizar folhas de cálculo",
        ],
      },
      {
        heading: "A automação muda completamente o jogo",
        paragraphs: [
          "A verdadeira força das assinaturas recorrentes surge quando todo o processo é automatizado.",
          "O cliente subscreve uma única vez.",
          "A partir daí, as cobranças são geradas automaticamente, os pagamentos são processados automaticamente, as faturas são emitidas automaticamente, os recibos são enviados automaticamente e o estado financeiro é atualizado automaticamente.",
          "O resultado é uma operação mais eficiente e profissional.",
        ],
      },
      {
        heading: "Exemplo prático",
        paragraphs: [
          "Imagine um coworking com 50 clientes em planos mensais.",
          "Sem automação, todos os meses seria necessário emitir 50 faturas, enviar 50 e-mails, confirmar 50 pagamentos e fazer cobranças de atrasos.",
          "Com um sistema integrado de faturação recorrente, esse trabalho passa a acontecer automaticamente.",
          "O gestor deixa de perder horas em tarefas administrativas e pode concentrar-se no crescimento do negócio e no atendimento aos clientes.",
        ],
      },
      {
        heading: "Como o WiseOffice ajuda",
        paragraphs: [
          "O WiseOffice foi desenvolvido para simplificar a gestão de negócios baseados em serviços.",
          "Com a integração ao Stripe Connect, é possível criar uma experiência moderna de faturação e cobrança recorrente.",
          "Entre as funcionalidades disponíveis:",
        ],
        bullets: [
          "Cobranças recorrentes automáticas",
          "Gestão de assinaturas",
          "Emissão automática de documentos",
          "Controlo financeiro centralizado",
          "Acompanhamento de pagamentos",
          "Redução da inadimplência",
          "Menos trabalho administrativo",
        ],
      },
      {
        heading: "Tudo isto sem necessidade de conhecimentos técnicos avançados",
        paragraphs: [
          "A configuração inicial é simples e a infraestrutura necessária para automatizar os pagamentos já está preparada.",
        ],
      },
      {
        heading: "O futuro pertence aos negócios recorrentes",
        paragraphs: [
          "Independentemente do setor, a tendência é clara.",
          "Empresas que conseguem transformar clientes ocasionais em clientes recorrentes criam negócios mais previsíveis, mais estáveis e mais valiosos.",
          "A questão já não é se o modelo de assinaturas funciona.",
          "A questão é quantas oportunidades a sua empresa está a perder por ainda depender de processos manuais e faturação pontual.",
          "Se o seu negócio presta serviços de forma contínua, provavelmente já tem tudo o que precisa para começar a implementar um modelo recorrente.",
          "E quanto mais cedo começar, mais rapidamente irá beneficiar da previsibilidade financeira que tantas empresas procuram.",
        ],
      },
    ],
  },
  {
    locale: "pt",
    slug: "centralizar-operacao-unico-sistema-produtividade",
    title: "Porque Centralizar a Operação Num Único Sistema Pode Transformar o Seu Negócio",
    shortTitle: "Centralizar operação",
    excerpt:
      "Veja como centralizar clientes, tarefas, documentos, faturação e processos num único sistema reduz erros e aumenta a produtividade empresarial.",
    category: "Gestão Empresarial",
    tags: [
      "Gestão empresarial",
      "Automação de processos",
      "Produtividade",
      "Transformação digital",
    ],
    date: "2026-06-06",
    readingTime: "6 min",
    coverImage: "/insights/centralizar-operacao-cover.webp",
    coverAlt:
      "Equipa a analisar um painel centralizado com clientes, tarefas, documentos, faturação e automação de processos",
    metaTitle:
      "Centralizar a Operação Num Único Sistema: Mais Produtividade e Menos Erros",
    metaDescription:
      "Descubra como centralizar clientes, tarefas, documentos, faturação e processos num único sistema pode aumentar a produtividade e impulsionar o crescimento da sua empresa.",
    metaKeywords: [
      "centralizar operação da empresa",
      "gestão empresarial",
      "automação de processos",
      "produtividade empresarial",
      "software de gestão",
      "transformação digital",
      "WiseOffice",
    ],
    sections: [
      {
        heading: "Uma operação dispersa começa por parecer funcional",
        paragraphs: [
          "Em muitas empresas, a operação diária está espalhada por diversas ferramentas: folhas de cálculo, e-mails, aplicações de faturação, agendas, softwares de CRM, grupos de WhatsApp e documentos armazenados em diferentes locais.",
          "À primeira vista, esta abordagem parece funcionar. No entanto, à medida que o negócio cresce, a falta de integração entre os processos começa a gerar perdas de tempo, erros operacionais e dificuldades de gestão.",
          "A centralização da operação num único sistema é uma das decisões que mais impacto pode ter na produtividade, controlo e crescimento sustentável de uma empresa.",
        ],
      },
      {
        heading: "O problema das ferramentas dispersas",
        paragraphs: [
          "É comum encontrar empresas que utilizam várias ferramentas separadas para tarefas que fazem parte da mesma operação.",
          "O resultado é previsível:",
        ],
        bullets: [
          "Excel para controlar clientes",
          "E-mail para enviar propostas",
          "WhatsApp para acompanhar pedidos",
          "Um software separado para faturação",
          "Outra plataforma para tarefas da equipa",
          "Pastas partilhadas para documentos",
        ],
      },
      {
        heading: "Quando cada pessoa trabalha com uma versão diferente da realidade",
        paragraphs: [
          "Quando os processos estão separados, a informação começa a duplicar-se e a desatualizar-se.",
          "A empresa passa a depender de confirmações manuais, mensagens soltas e conhecimento individual para perceber o que realmente está a acontecer.",
        ],
        bullets: [
          "Informação duplicada",
          "Dados desatualizados",
          "Processos manuais repetitivos",
          "Falta de visibilidade sobre o negócio",
          "Dependência excessiva de pessoas específicas",
        ],
      },
      {
        heading: "O custo invisível da desorganização",
        paragraphs: [
          "Muitas vezes o empresário não percebe quanto tempo está a perder.",
          "Alguns exemplos frequentes incluem procurar documentos em diferentes locais, confirmar se uma fatura foi paga, verificar o estado de uma tarefa, reenviar informações já fornecidas anteriormente e atualizar manualmente várias plataformas com os mesmos dados.",
          "Quando estas pequenas tarefas são somadas ao longo de semanas e meses, representam dezenas ou até centenas de horas perdidas por ano.",
          "Além disso, o risco de erro aumenta significativamente.",
        ],
      },
      {
        heading: "Mais controlo e menos dependência de pessoas",
        paragraphs: [
          "Uma operação centralizada permite que toda a informação relevante fique disponível num único local.",
          "Isso significa que qualquer colaborador autorizado consegue acompanhar um cliente, o histórico de comunicações fica registado, as tarefas são rastreáveis, os documentos permanecem organizados e os processos tornam-se mais consistentes.",
          "A empresa deixa de depender exclusivamente da memória ou do conhecimento de uma única pessoa.",
        ],
      },
      {
        heading: "Melhor experiência para os clientes",
        paragraphs: [
          "Os clientes também sentem a diferença.",
          "Quando a equipa tem acesso rápido à informação, consegue responder mais rapidamente, evitar pedidos repetidos de documentos, acompanhar processos com maior eficiência e transmitir uma imagem mais profissional.",
          "Uma operação organizada gera confiança e melhora a perceção de qualidade do serviço prestado.",
        ],
      },
      {
        heading: "Automação: o próximo passo",
        paragraphs: [
          "A verdadeira vantagem surge quando a centralização permite automatizar processos.",
          "Em vez de gastar tempo com tarefas administrativas repetitivas, a equipa pode dedicar-se a atividades que realmente geram valor.",
        ],
        bullets: [
          "Criação automática de tarefas",
          "Envio de notificações",
          "Geração de propostas e contratos",
          "Emissão de faturas",
          "Cobranças recorrentes",
          "Controlo de pagamentos",
          "Alertas de vencimento",
        ],
      },
      {
        heading: "Um exemplo prático",
        paragraphs: [
          "Imagine uma empresa de prestação de serviços.",
          "Um novo cliente entra em contacto.",
          "Num sistema centralizado, é possível registar o cliente, criar uma oportunidade comercial, gerar uma proposta, converter a proposta em contrato, criar automaticamente as tarefas da equipa, emitir as faturas, acompanhar os pagamentos e manter todo o histórico organizado.",
          "Tudo sem necessidade de alternar entre múltiplas plataformas.",
          "O resultado é uma operação mais rápida, mais profissional e muito menos sujeita a falhas.",
        ],
      },
      {
        heading: "Crescer sem aumentar a complexidade",
        paragraphs: [
          "Muitas empresas conseguem crescer em número de clientes, mas não conseguem crescer em organização.",
          "A consequência é que os processos tornam-se cada vez mais difíceis de gerir.",
          "Ao centralizar a operação, a empresa cria uma base sólida para escalar sem aumentar proporcionalmente a carga administrativa.",
        ],
      },
      {
        heading: "Conclusão",
        paragraphs: [
          "Centralizar a operação num único sistema não é apenas uma questão de organização. É uma estratégia para aumentar a produtividade, reduzir erros, melhorar a experiência do cliente e preparar o negócio para crescer.",
          "Num mercado cada vez mais competitivo, as empresas que conseguem integrar processos, informação e automação numa única plataforma ganham uma vantagem significativa.",
          "Menos tempo a gerir ferramentas. Mais tempo a fazer crescer o negócio.",
        ],
      },
    ],
  },
  {
    locale: "pt",
    slug: "atender-clientes-internacionais-processos-multilingues",
    title: "Como atender clientes internacionais com processos multilíngues",
    shortTitle: "Processos multilíngues",
    excerpt:
      "Descubra como documentos multilíngues, automação documental e assinatura eletrónica ajudam empresas a atender clientes internacionais com eficiência.",
    category: "Internacionalização",
    tags: [
      "Processos multilíngues",
      "Assinatura eletrónica",
      "Automação documental",
      "Clientes internacionais",
    ],
    date: "2026-06-06",
    readingTime: "6 min",
    coverImage: "/insights/processos-multilingues-cover.webp",
    coverAlt:
      "Equipa a trabalhar num portátil com documentos digitais, bandeiras internacionais e automação de comunicação global",
    metaTitle: "Como atender clientes internacionais com processos multilíngues",
    metaDescription:
      "Descubra como processos multilíngues, automação documental e assinatura eletrónica ajudam empresas a atender clientes internacionais com mais eficiência e profissionalismo.",
    metaKeywords: [
      "processos multilíngues",
      "clientes internacionais",
      "automação documental",
      "assinatura eletrónica",
      "documentos multilíngues",
      "internacionalização empresarial",
      "tradução automática",
      "gestão documental",
      "WiseOffice",
    ],
    sections: [
      {
        heading: "O mundo ficou global. Os processos da sua empresa também precisam ficar.",
        paragraphs: [
          "Hoje, uma pequena empresa em Portugal pode atender clientes em Londres, Madrid, Paris, São Paulo ou Dubai sem abrir um único escritório fora do país. A internet eliminou fronteiras comerciais, mas criou um novo desafio: como oferecer uma experiência profissional para clientes que falam diferentes idiomas?",
          "Muitas empresas conseguem captar clientes internacionais, mas acabam perdendo eficiência quando os processos internos continuam dependentes de traduções manuais, documentos em apenas um idioma e comunicações improvisadas.",
          "O resultado costuma ser conhecido: mais tempo gasto, maior risco de erros, atrasos na operação e uma experiência menos profissional para o cliente.",
          "A boa notícia é que a tecnologia permite resolver esse problema de forma simples e escalável.",
        ],
      },
      {
        heading: "O problema não é falar outro idioma",
        paragraphs: [
          "Contratar alguém que fale inglês ou espanhol já não é suficiente.",
          "O verdadeiro desafio está nos processos.",
          "Imagine uma empresa que precisa:",
        ],
        bullets: [
          "Enviar propostas em diferentes idiomas",
          "Criar contratos adaptados ao idioma do cliente",
          "Trocar mensagens e e-mails internacionais",
          "Gerir documentação recebida em línguas diferentes",
          "Manter registos consistentes para toda a equipa",
        ],
      },
      {
        heading: "Padronização é essencial para escalar",
        paragraphs: [
          "Se cada etapa depender de traduções manuais ou ferramentas separadas, a produtividade diminui rapidamente.",
          "Além disso, quando cada colaborador utiliza métodos diferentes, a empresa perde padronização e controlo.",
        ],
      },
      {
        heading: "A experiência do cliente internacional começa no primeiro contacto",
        paragraphs: [
          "Um potencial cliente sente imediatamente a diferença entre uma empresa preparada para o mercado global e outra que ainda opera localmente.",
          "Receber uma proposta no seu idioma transmite profissionalismo, confiança, credibilidade e facilidade de comunicação.",
          "Muitas vezes, esse detalhe pode ser determinante na decisão de contratação.",
          "Empresas que investem numa experiência multilíngue tendem a reduzir atritos durante o processo comercial e aumentar as taxas de conversão.",
        ],
      },
      {
        heading: "Documentos multilíngues aumentam a eficiência operacional",
        paragraphs: [
          "Quando contratos, propostas, procurações, formulários e outros documentos podem ser gerados em diferentes idiomas, a empresa ganha velocidade.",
          "Em vez de recriar documentos ou contratar traduções para cada novo cliente, passa a existir um processo padronizado e automatizado.",
          "Os benefícios são claros:",
        ],
        bullets: [
          "Menos trabalho administrativo",
          "Menos erros de tradução",
          "Maior rapidez na resposta ao cliente",
          "Melhor organização documental",
          "Escalabilidade para novos mercados",
        ],
      },
      {
        heading: "A automação é o verdadeiro diferencial",
        paragraphs: [
          "O maior ganho não está apenas na tradução.",
          "O verdadeiro valor surge quando tradução, documentos e processos trabalham em conjunto.",
          "Imagine um fluxo onde o cliente escolhe o idioma preferencial, a proposta é gerada automaticamente nesse idioma, o contrato é criado com os mesmos dados, a assinatura eletrónica é enviada automaticamente e toda a documentação fica centralizada no mesmo sistema.",
          "O que antes podia consumir horas de trabalho passa a acontecer em poucos minutos.",
        ],
      },
      {
        heading: "Um exemplo prático",
        paragraphs: [
          "Imagine um consultor empresarial em Portugal que recebe um cliente de Espanha.",
          "Sem um processo estruturado, ele provavelmente terá de traduzir a proposta manualmente, adaptar o contrato, rever textos, confirmar termos jurídicos e enviar documentos separadamente.",
          "Agora imagine o mesmo cenário com processos multilíngues automatizados.",
          "O cliente recebe a proposta em espanhol, aprova digitalmente, recebe o contrato no mesmo idioma e toda a documentação fica organizada automaticamente.",
          "A experiência torna-se mais profissional para o cliente e muito mais eficiente para a empresa.",
        ],
      },
      {
        heading: "Crescer internacionalmente sem aumentar a complexidade",
        paragraphs: [
          "Muitas empresas acreditam que internacionalizar significa criar equipas maiores e estruturas mais complexas.",
          "Na realidade, a tecnologia permite escalar operações internacionais mantendo equipas enxutas.",
          "Quando os processos estão preparados para múltiplos idiomas, a empresa consegue atender clientes de diferentes países, reduzir custos operacionais, padronizar procedimentos, melhorar a experiência do cliente e aumentar a produtividade da equipa.",
          "A internacionalização deixa de ser um projeto complexo e passa a ser uma evolução natural do negócio.",
        ],
      },
      {
        heading: "O futuro pertence às empresas preparadas para operar sem fronteiras",
        paragraphs: [
          "Os clientes já não escolhem fornecedores apenas pela localização geográfica.",
          "Eles procuram rapidez, profissionalismo, facilidade de comunicação e uma experiência simples.",
          "Empresas que conseguem entregar tudo isso em diferentes idiomas possuem uma vantagem competitiva significativa.",
          "Por isso, investir em processos multilíngues não é apenas uma questão de conveniência. É uma estratégia de crescimento.",
          "Quanto mais cedo uma empresa estiver preparada para comunicar, documentar e automatizar operações em vários idiomas, maior será a sua capacidade de conquistar clientes em qualquer parte do mundo.",
        ],
      },
      {
        heading: "Como o WiseOffice pode ajudar",
        paragraphs: [
          "O WiseOffice foi desenvolvido para simplificar a gestão de empresas de serviços através da centralização e automação de processos.",
          "Com recursos como geração de documentos, automação de contratos, assinatura eletrónica, gestão documental e integração com tradução automática, torna-se possível criar uma operação preparada para atender clientes nacionais e internacionais de forma eficiente, organizada e profissional.",
          "Porque crescer além das fronteiras não deveria significar aumentar a complexidade do seu negócio.",
        ],
      },
    ],
  },
  {
    locale: "en",
    slug: "stripe-connect-automate-payments-billing-receivables",
    title:
      "Stripe Connect: How to Automate Payments, Billing and Receivables in Your Business",
    shortTitle: "Stripe Connect",
    excerpt:
      "See how Stripe Connect integrated with WiseOffice helps automate payments, billing, invoicing and financial operations.",
    category: "Payments and Automation",
    tags: ["Stripe Connect", "Payments", "Billing", "Invoicing"],
    date: "2026-06-06",
    readingTime: "8 min",
    coverImage: "/insights/stripe-connect-cover.webp",
    coverAlt:
      "Financial dashboard with a bank card and automation flow between Stripe Connect and WiseOffice",
    metaTitle:
      "Stripe Connect: Automate Payments, Billing and Receivables | WiseOffice",
    metaDescription:
      "Discover how Stripe Connect integrated with WiseOffice helps automate payments, billing, invoicing and financial management, reducing manual work and accelerating business growth.",
    sections: [
      {
        heading: "Receiving payments should not be manual work",
        paragraphs: [
          "Many business owners still spend hours every month checking bank transfers, sending payment reminders, confirming receipts and issuing documents manually.",
          "At the same time, clients expect a simple, fast and professional payment experience.",
          "Today, there are solutions that can automate most of this process. One of the most powerful is Stripe Connect, a technology used by thousands of companies worldwide and integrated directly with WiseOffice.",
          "If you are not yet familiar with Stripe or Stripe Connect, this article explains why it can be an important step in modernising your financial operations.",
        ],
      },
      {
        heading: "What is Stripe?",
        paragraphs: [
          "Stripe is one of the largest online payment platforms in the world.",
          "Companies of different sizes use Stripe to receive payments through credit and debit cards, SEPA direct debit, bank transfers, digital wallets, recurring payments and payment links.",
          "Technology companies, startups and small businesses use the platform every day because of its security, reliability and integration capabilities.",
          "The real value appears when Stripe is combined with Stripe Connect.",
        ],
      },
      {
        heading: "What is Stripe Connect?",
        paragraphs: [
          "Stripe Connect is an advanced solution that allows your Stripe account to connect directly with management systems such as WiseOffice.",
          "In practice, WiseOffice can communicate automatically with your Stripe account to create clients, generate payment links, issue charges, receive payment notifications, update financial statuses and automate administrative processes.",
          "All of this happens without manual verification.",
        ],
      },
      {
        heading: "How does it work in WiseOffice?",
        subsections: [
          {
            heading: "Step 1 - Create a Stripe account",
            paragraphs: [
              "Creating a Stripe account is fast and fully online.",
            ],
          },
          {
            heading: "Step 2 - Connect the account to WiseOffice",
            paragraphs: [
              "Through Stripe Connect, you only need to authorise the connection between the two platforms.",
            ],
          },
          {
            heading: "Step 3 - Start automating",
            paragraphs: [
              "From that moment, WiseOffice can communicate directly with Stripe and execute several tasks automatically.",
              "The more complex technical configuration stays on our side. You simply use the system.",
            ],
          },
        ],
      },
      {
        heading: "A practical example: the impact of automation",
        paragraphs: [
          "Imagine a service company with 100 active clients.",
          "Every month, someone in the team needs to issue charges, check bank transfers, confirm payments, send reminders to late clients and manually update financial records.",
          "As the business grows, this process becomes increasingly time-consuming and more exposed to errors.",
          "Now imagine the same scenario using Stripe Connect integrated with WiseOffice.",
          "The client automatically receives a secure payment request by email. After the payment is completed, Stripe communicates directly with WiseOffice, which updates the corresponding financial information.",
          "There is no need to search for proofs of payment, manually confirm transfers or update spreadsheets.",
        ],
        bullets: [
          "Less administrative work",
          "Fewer operational errors",
          "Fewer forgotten payments",
          "More financial control",
          "More time to focus on clients and business growth",
        ],
      },
      {
        heading: "Key benefits for service businesses",
        paragraphs: [
          "Stripe Connect is especially useful for coworking spaces, law firms, accounting offices, consultants, agencies, service companies, businesses with monthly retainers and organisations with recurring billing.",
        ],
        subsections: [
          {
            heading: "1. Receive payments faster",
            paragraphs: [
              "The simpler the payment process, the more likely clients are to pay on time.",
              "Clients can pay through a link sent by email, without exchanging IBANs, proofs of payment or extra messages.",
            ],
          },
          {
            heading: "2. Reduce manual collections",
            paragraphs: [
              "Many companies still spend time confirming payments, searching for transfers, sending reminders and updating spreadsheets.",
              "With the integration, much of this work disappears.",
            ],
          },
          {
            heading: "3. Update payment status automatically",
            paragraphs: [
              "When a client completes a payment, WiseOffice can identify the operation and update the related financial status automatically.",
              "This reduces human error and improves financial control.",
            ],
          },
          {
            heading: "4. Improve the client experience",
            paragraphs: [
              "Your clients receive an experience similar to the one provided by leading digital companies.",
              "Fast, simple and secure payments increase trust and professionalism.",
            ],
          },
          {
            heading: "5. Reduce delays and missed payments",
            paragraphs: [
              "When the payment process is simple, clients tend to pay faster.",
              "Automated communications and reminders can also significantly reduce late payments.",
            ],
          },
          {
            heading: "6. Scale without proportional admin work",
            paragraphs: [
              "Managing 10 clients is relatively simple. Managing 100, 500 or 1,000 clients requires automation.",
              "Stripe Connect allows the business to grow without increasing administrative work at the same pace.",
            ],
          },
        ],
      },
      {
        heading: "Security and compliance",
        paragraphs: [
          "Security is a common concern when dealing with payments.",
          "Stripe is globally recognised for its strong security and compliance standards.",
          "Sensitive payment data is handled by Stripe infrastructure, reducing operational risk and increasing client trust.",
        ],
      },
      {
        heading: "More than payments: truly integrated management",
        paragraphs: [
          "The real benefit is not only receiving payments online.",
          "When Stripe Connect is integrated with WiseOffice, financial processes become part of a single ecosystem where clients, contracts, invoicing, billing and receivables work together.",
          "This means fewer disconnected systems, less manual work and a clearer view of the financial health of the business.",
          "Instead of spending time on repetitive administrative tasks, your team can focus on serving clients better and growing the business.",
        ],
      },
      {
        heading: "Why we integrated Stripe Connect into WiseOffice",
        paragraphs: [
          "At WiseOffice, we believe management software should do more than store information. It should remove repetitive work.",
          "The Stripe Connect integration was created with that goal: less administrative work, fewer manual collections, fewer errors, more automation, more financial control and more time to focus on business growth.",
          "All of this uses a payment platform recognised internationally.",
        ],
      },
      {
        heading: "The future of financial management is automated",
        paragraphs: [
          "Companies that remain dependent on manual processes lose time, productivity and growth opportunities.",
          "Financial automation is no longer a competitive advantage available only to large organisations.",
          "Today, any business can benefit from the same technologies used by global companies.",
          "With WiseOffice and Stripe Connect, implementation is simple, fast and accessible.",
          "The result is a more efficient, professional and scalable financial operation.",
        ],
      },
    ],
  },
];

export function getInsights(locale: InsightLocale) {
  return insights.filter((insight) => insight.locale === locale);
}

export function getInsight(locale: InsightLocale, slug: string) {
  return insights.find(
    (insight) => insight.locale === locale && insight.slug === slug,
  );
}

export function getInsightHref(insight: Insight) {
  const locale = insightLocales[insight.locale];
  return `${locale.insightsPath}/${insight.slug}`;
}
