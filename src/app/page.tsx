import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Centralização total",
    description:
      "Processos, documentos e tarefas num único espaço, com histórico auditável e permissões granulares.",
  },
  {
    title: "Fluxos configuráveis",
    description:
      "Aprovações, alertas e SLAs ajustáveis por equipa, sem depender de desenvolvimento adicional.",
  },
  {
    title: "Indicadores em tempo real",
    description:
      "Dashboards para direção e operações, com métricas de produtividade e compliance.",
  },
];

const metrics = [
  {
    title: "📄 Contratos inteligentes",
    description: "Crie, edite e gere contratos em minutos.",
  },
  {
    title: "📊 Financeiro em tempo real",
    description: "Receitas, custos e status sempre claros.",
  },
  {
    title: "🤝 CRM organizado",
    description: "Leads e oportunidades sob controlo.",
  },
];

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#eef4c6,_transparent_60%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 text-xs font-semibold text-muted shadow-sm">
                Plataforma SaaS para equipas B2B exigentes
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-dark md:text-5xl">
                Simplifique a gestão do seu negócio.
                <br />
                <span className="text-3xl font-medium text-muted md:text-4xl">
                  Menos caos. Mais controle
                </span>
              </h1>
              <p className="text-lg text-muted">
                Automatize fluxos de trabalho, mantenha a equipa alinhada e tome
                decisões com dados fiáveis — tudo numa solução segura e fácil de
                configurar.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/precos"
                  className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark transition hover:bg-primary/90"
                >
                  Ver planos
                </a>
                <a
                  href="https://youtu.be/qCKK6p70H-E"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-dark/15 bg-white px-6 py-3 text-sm font-semibold text-dark transition hover:border-dark/30"
                >
                  Ver demonstração
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {metrics.map((metric) => (
                  <div
                    key={metric.title}
                    className="rounded-2xl border border-dark/10 bg-surface px-4 py-3 shadow-sm"
                  >
                    <p className="text-base font-semibold text-dark">
                      <span className="mr-2 text-lg leading-none">
                        {metric.title.split(" ")[0]}
                      </span>
                      {metric.title.split(" ").slice(1).join(" ")}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {metric.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start justify-center">
                <Image
                  src="/hero-wiseoffice.png"
                  alt="Pessoa a meditar no meio do escritório, simbolizando controlo em meio ao caos"
                  width={720}
                  height={520}
                  className="h-auto w-full max-w-[520px] object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-10">
        <div className="rounded-3xl border border-dark/10 bg-surface px-6 py-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Prova social
          </p>
          <h2 className="mt-3 text-2xl font-semibold text-dark">
            Equipas que confiam no WiseOffice
          </h2>
          <div className="mt-6 grid items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center justify-center rounded-2xl bg-background px-6 py-4">
              <Image
                src="/logo-anastacia-amaral.svg"
                alt="Anastacia Amaral"
                width={180}
                height={40}
                className="h-12 w-auto max-w-[200px] object-contain opacity-90"
              />
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-background px-6 py-4">
              <Image
                src="/logo-cowork-montijo.svg"
                alt="Cowork Montijo"
                width={180}
                height={40}
                className="h-12 w-auto max-w-[200px] object-contain opacity-90"
              />
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-background px-6 py-4">
              <Image
                src="/logo-mariana-tozoni.svg"
                alt="Mariana Tozoni Advocacia"
                width={180}
                height={40}
                className="h-12 w-auto max-w-[200px] object-contain opacity-90"
              />
            </div>
            <div className="flex items-center justify-center rounded-2xl bg-background px-6 py-4 text-sm font-semibold text-muted">
              Torne-se parceiro
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold text-dark">
              A plataforma que liga estratégia e execução.
            </h2>
            <p className="text-muted">
              O WiseOffice foi criado para equipas que precisam de rigor
              operacional sem perder agilidade. Com módulos flexíveis, pode
              começar com o essencial e evoluir à medida que a sua empresa
              cresce.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-dark">
                Gestão de processos
              </span>
              <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-dark">
                Colaboração segura
              </span>
              <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-dark">
                Reporting executivo
              </span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-dark/10 bg-surface p-5 shadow-sm"
              >
                <h3 className="text-lg font-semibold text-dark">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 text-dark">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-4">
              <h2 className="text-3xl font-semibold">
                Tudo o que a sua operação precisa, num só sistema.
              </h2>
              <p className="text-muted">
                O WiseOffice centraliza processos, contratos, CRM e financeiro numa única plataforma.
Sem dependências externas, sem integrações complexas - a sua equipa trabalha com mais controlo, clareza e velocidade desde o primeiro dia.
              </p>
              <Link
                href="/produto"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark"
              >
                Explorar funcionalidades
              </Link>
            </div>
            <div className="grid gap-4 rounded-3xl border border-dark/10 bg-background p-6 text-sm text-muted">
              <div className="flex items-center justify-between">
                <span>Módulos Ativos</span>
                <span className="font-semibold text-dark">CRM, Contratos, Financeiro, Automação</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Tempo médio de onboarding</span>
                <span className="font-semibold text-dark">2-3 semanas</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Acompanhamento</span>
                <span className="font-semibold text-dark">Gestor dedicado</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Segurança</span>
                <span className="font-semibold text-dark">Controlo de acessos e histórico auditável</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16">
        <div className="rounded-3xl border border-dark/10 bg-surface p-8">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                Enablement
              </p>
              <h2 className="text-2xl font-semibold text-dark">
                WiseOffice Academy e Central de Ajuda
              </h2>
              <p className="text-sm text-muted">
                Conteúdos práticos para onboarding, adoção de funcionalidades e
                evolução contínua da equipa, com acesso imediato à base de
                conhecimento oficial.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/academy"
                className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark transition hover:bg-primary/90"
              >
                Explorar Academy
              </Link>
              <a
                href="https://docs.wiseoffice.biz/central-de-ajuda"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-dark/15 bg-white px-5 py-2 text-sm font-semibold text-dark transition hover:border-dark/30"
              >
                Abrir Central de Ajuda
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
