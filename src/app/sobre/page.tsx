const values = [
  {
    title: "Excelência operacional",
    description:
      "Automatizamos cobranças, contratos, faturação e processos críticos com segurança, rastreabilidade e conformidade.",
  },
  {
    title: "Inteligência para decisão",
    description:
      "Transformamos dados dispersos em indicadores claros, permitindo decisões estratégicas com confiança.",
  },
  {
    title: "Evolução contínua",
    description:
      "Desenvolvido com foco em performance e escalabilidade, o WiseOffice evolui constantemente para acompanhar empresas ambiciosas.",
  },
];

export default function SobrePage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              Sobre
            </p>
            <h1 className="text-4xl font-semibold text-dark">
              A infraestrutura digital para empresas que pensam grande.
            </h1>
            <p className="text-lg text-muted">
              O WiseOffice é uma plataforma portuguesa de gestão empresarial
              criada para empresas que valorizam estrutura, controlo e
              crescimento sustentável.
            </p>
            <p className="text-muted">
              Mais do que um software, somos uma camada estratégica de
              organização: centralizamos CRM, financeiro, tarefas, documentos,
              faturação e automações numa única base integrada. Eliminamos a
              fragmentação entre sistemas, reduzimos ruído operacional e
              devolvemos às equipas aquilo que realmente importa: foco e
              previsibilidade.
            </p>
          </div>
          <div className="rounded-3xl border border-dark/10 bg-surface p-6 shadow-sm">
            <p className="text-sm font-semibold text-dark">A nossa visão</p>
            <p className="mt-3 text-sm text-muted">
              Acreditamos que empresas organizadas crescem melhor. O WiseOffice
              foi desenhado para servir como o sistema operativo da empresa
              moderna, conectando pessoas, processos e dados de forma
              inteligente e escalável. Não criamos apenas funcionalidades.
              Criamos clareza operacional.
            </p>
            <div className="mt-6 rounded-2xl bg-background p-4">
              <p className="text-xs font-semibold text-muted">
                Presença em Portugal e expansão internacional
              </p>
              <p className="mt-2 text-2xl font-semibold text-dark">
                Empresas que crescem com clareza operacional
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-dark/10 bg-background p-6"
              >
                <h3 className="text-lg font-semibold text-dark">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
