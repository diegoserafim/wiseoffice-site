import Link from "next/link";

const modules = [
  {
    title: "Leitura inteligente de documentos (OCR)",
    description:
      "Converta documentos digitalizados e imagens em texto editável. Extraia informações com precisão e agilize contratos, cadastros e comunicações.",
  },
  {
    title: "Traduções inteligentes",
    description:
      "Traduza contratos e templates para vários idiomas com controlo de versões e alertas de atualização automática.",
  },
  {
    title: "CRM inteligente",
    description:
      "Organize leads, propostas e clientes em um único lugar. Acompanhe negociações, status e histórico para vender melhor e não perder oportunidades.",
  },
  {
    title: "Relatórios executivos",
    description:
      "Dashboards com indicadores de produtividade, risco e qualidade para decisões rápidas.",
  },
  {
    title: "Integração com Google Calendar",
    description:
      "Sincronize prazos, reuniões e tarefas críticas para manter equipas alinhadas.",
  },
  {
    title: "Integração com Autentique",
    description:
      "Assinaturas digitais seguras com validade jurídica e rastreabilidade total.",
  },
];

const useCases = [
  "Gestão de projetos e portefólio",
  "Conformidade e auditoria interna",
  "Operações partilhadas (backoffice)",
  "Gestão de contratos e fornecedores",
];

export default function ProdutoPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Produto
            </p>
            <h1 className="text-4xl font-semibold text-dark">
              Tudo o que precisa para gerir equipas e processos críticos.
            </h1>
            <p className="text-lg text-muted">
              O WiseOffice combina automação, colaboração e inteligência de
              dados para dar visibilidade total ao ciclo operacional da sua
              empresa.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/precos"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark"
              >
                Ver planos
              </Link>
              <Link
                href="/contato"
                className="rounded-full border border-dark/15 bg-white px-6 py-3 text-sm font-semibold text-dark"
              >
                Agendar demonstração
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-dark/10 bg-surface p-6 shadow-lg">
            <p className="text-sm font-semibold text-dark">Suite WiseOffice</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {useCases.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          {modules.map((module) => (
            <div
              key={module.title}
              className="rounded-2xl border border-dark/10 bg-surface p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-dark">
                {module.title}
              </h3>
              <p className="mt-2 text-sm text-muted">
                {module.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-dark/10 bg-surface p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                Suporte e adoção
              </p>
              <h2 className="text-2xl font-semibold text-dark">
                Capacite a equipa com a WiseOffice Academy
              </h2>
              <p className="text-sm text-muted">
                Aceda a guias práticos, materiais de onboarding e boas práticas
                para acelerar a adoção da plataforma em toda a operação.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/academy"
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark"
              >
                Ver Academy
              </Link>
              <a
                href="https://docs.wiseoffice.biz/central-de-ajuda"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-dark/15 bg-white px-5 py-2 text-sm font-semibold text-dark"
              >
                Central de Ajuda
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold text-dark">
                Visibilidade total, sem esforço.
              </h2>
              <p className="text-muted">
                Configure dashboards por departamento, partilhe indicadores com
                a direção e acompanhe riscos críticos em tempo real. Tudo com
                permissões ajustadas à sua estrutura.
              </p>
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark"
              >
                Falar com um especialista
              </Link>
            </div>
            <div className="rounded-3xl border border-dark/10 bg-background p-6">
              <div className="space-y-4 text-sm text-muted">
                <div className="rounded-2xl border border-dark/10 bg-surface p-4">
                  <p className="text-xs text-muted">Alertas críticos</p>
                  <p className="text-lg font-semibold text-dark">
                    12 riscos mitigados este mês
                  </p>
                </div>
                <div className="rounded-2xl border border-dark/10 bg-surface p-4">
                  <p className="text-xs text-muted">Fluxos concluídos</p>
                  <p className="text-lg font-semibold text-dark">
                    342 aprovações com SLA
                  </p>
                </div>
                <div className="rounded-2xl border border-dark/10 bg-surface p-4">
                  <p className="text-xs text-muted">Equipa</p>
                  <p className="text-lg font-semibold text-dark">
                    6 áreas alinhadas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
