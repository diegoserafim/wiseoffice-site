const plans = [
  {
    name: "WiseOffice Pro",
    price: "27.90€/mês",
    description: "Para equipas pequenas que precisam de produtividade imediata.",
    ctaLabel: "Contratar agora",
    ctaHref: "https://app.wiseoffice.biz/criar-conta",
    ctaDisabled: false,
    features: [
      { label: "3 utilizadores", included: true },
      { label: "5 GB de armazenamento na nuvem", included: true },
      { label: "30 OCRs/digitalizações por mês", included: true },
      { label: "60.000 caracteres de tradução por mês", included: true },
      { label: "Integração com WhatsApp no sistema", included: false },
      { label: "Suporte via WhatsApp", included: false },
      {
        label:
          "Stripe Connect (automatize cobrança e faturação com seus clientes)",
        included: false,
      },
    ],
  },
  {
    name: "WiseOffice Business",
    price: "34.90€/mês",
    description: "Para equipas em crescimento com mais volume operacional.",
    ctaLabel: "Contratar agora",
    ctaHref: "https://app.wiseoffice.biz/criar-conta",
    ctaDisabled: false,
    features: [
      { label: "5 utilizadores", included: true },
      { label: "10 GB de armazenamento na nuvem", included: true },
      { label: "50 OCRs/digitalizações por mês", included: true },
      { label: "120.000 caracteres de tradução por mês", included: true },
      { label: "Integração com WhatsApp no sistema", included: true },
      { label: "Suporte via WhatsApp", included: true },
      {
        label:
          "Stripe Connect (automatize cobrança e faturação com seus clientes)",
        included: false,
      },
    ],
  },
  {
    name: "WiseOffice Premium",
    price: "49.90€/mês",
    description: "Para equipas com necessidades avançadas e suporte dedicado.",
    ctaLabel: "Contratar agora",
    ctaHref: "https://app.wiseoffice.biz/criar-conta",
    ctaDisabled: false,
    features: [
      { label: "10 utilizadores", included: true },
      { label: "20 GB de armazenamento na nuvem", included: true },
      { label: "100 OCRs/digitalizações por mês", included: true },
      {
        label: "120.000 caracteres traduzidos/mês (Google Translate)",
        included: true,
      },
      {
        label: "100 páginas para extração automática de texto/mês",
        included: true,
      },
      { label: "Integração com WhatsApp no sistema", included: true },
      { label: "Suporte via WhatsApp", included: true },
      {
        label:
          "Stripe Connect (automatize cobrança e faturação com seus clientes)",
        included: true,
      },
    ],
  },
];

const faqs = [
  {
    question: "Existe período de teste?",
    answer:
      "Sim. Oferecemos uma demonstração guiada e acesso de avaliação para validar o impacto na sua operação.",
  },
  {
    question: "O WiseOffice é adequado para equipas híbridas?",
    answer:
      "Totalmente. A plataforma foi criada para equipas distribuídas, com permissões granulares e notificações em tempo real.",
  },
  {
    question: "Podem ajudar na migração de dados?",
    answer:
      "A nossa equipa acompanha a migração e configuração inicial, garantindo continuidade operacional.",
  },
];

export default function PrecosPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="space-y-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Preços
          </p>
          <h1 className="text-4xl font-semibold text-dark">
            Planos flexíveis para equipas B2B em crescimento.
          </h1>
          <p className="text-lg text-muted">
            Escolha o plano que se adapta à dimensão da sua operação e evolua
            com apoio dedicado.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-dark/10 bg-surface p-6 shadow-sm ${
                index === 1 ? "ring-1 ring-dark/10" : ""
              }`}
            >
              {index === 1 ? (
                <span className="pointer-events-none absolute right-[-55px] top-4 rotate-45 bg-primary px-12 py-1 text-xs font-semibold text-dark shadow-sm">
                  Mais vendido
                </span>
              ) : null}
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-dark">
                  {plan.name}
                </h2>
                <p className="text-3xl font-semibold text-dark">
                  {plan.price}
                </p>
                <p className="text-sm text-muted">{plan.description}</p>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-muted">
                {plan.features.map((feature) => (
                  <li
                    key={feature.label}
                    className={`flex items-start gap-3 ${
                      feature.included
                        ? "text-muted"
                        : "text-muted/70 line-through"
                    }`}
                  >
                    <span
                      className={`mt-1 inline-flex h-2 w-2 rounded-full ${
                        feature.included ? "bg-primary" : "bg-dark/30"
                      }`}
                    />
                    {feature.label}
                  </li>
                ))}
              </ul>
              {plan.ctaDisabled ? (
                <button
                  type="button"
                  disabled
                  className="mt-8 inline-flex cursor-not-allowed items-center justify-center rounded-full bg-dark/20 px-5 py-2 text-sm font-semibold text-dark/60"
                >
                  {plan.ctaLabel}
                </button>
              ) : (
                <a
                  href={plan.ctaHref}
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold ${
                    index === 1
                      ? "bg-dark text-light"
                      : "bg-primary text-dark"
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid gap-6 lg:grid-cols-3">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-dark/10 bg-background p-5"
              >
                <p className="text-sm font-semibold text-dark">
                  {faq.question}
                </p>
                <p className="mt-2 text-sm text-muted">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
