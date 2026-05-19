import type { Metadata } from "next";
import Link from "next/link";

const faqs = [
  {
    question:
      "Como funciona a criptografia dos dados (em trânsito e armazenados)?",
    answer:
      "O WiseOffice utiliza HTTPS/TLS para proteger os dados em trânsito entre navegador, APIs e serviços integrados. Em repouso, os dados são armazenados em infraestrutura AWS com mecanismos de segurança da plataforma.",
  },
  {
    question: "Onde os dados ficam hospedados (país e provedor)?",
    answer:
      "A infraestrutura está na Amazon Web Services (AWS), na região de Londres, Reino Unido, com banco de dados Aurora PostgreSQL e armazenamento de arquivos em Amazon S3.",
  },
  {
    question:
      "Existe controlo de acesso por utilizador com diferentes níveis de permissão?",
    answer:
      "Sim. O sistema usa controlo de acesso por perfis/permissões, permitindo configurar o que cada utilizador pode visualizar e executar.",
  },
  {
    question: "O sistema possui logs/auditoria de acessos e alterações?",
    answer:
      "Sim. O WiseOffice regista acessos e eventos operacionais, permitindo rastreabilidade e suporte a análises de segurança e operação.",
  },
  {
    question: "Como funcionam os backups (frequência e recuperação)?",
    answer:
      "O ambiente utiliza snapshots diários do Aurora PostgreSQL com retenção de 7 dias. Em caso de necessidade, é possível restaurar a base dentro dessa janela de retenção, conforme procedimento operacional.",
  },
  {
    question: "O sistema está adequado à LGPD/RGPD?",
    answer:
      "O WiseOffice adota controlos técnicos de segurança e privacidade compatíveis com boas práticas regulatórias (LGPD/RGPD), com melhoria contínua de governança e processos de conformidade.",
  },
];

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Perguntas frequentes sobre segurança, infraestrutura, permissões, auditoria, backups e conformidade no WiseOffice.",
};

export default function FaqPage() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#e5f6a8,_transparent_58%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-6 py-20">
          <div className="max-w-3xl space-y-5">
            <span className="inline-flex items-center rounded-full border border-dark/10 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wider text-muted shadow-sm">
              FAQ do Sistema
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-dark md:text-5xl">
              Segurança, infraestrutura e conformidade sem zonas cinzentas.
            </h1>
            <p className="text-lg text-muted">
              Respostas diretas às principais questões técnicas e operacionais
              sobre o WiseOffice.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark transition hover:bg-primary/90"
              >
                Falar com especialista
              </Link>
              <a
                href="https://docs.wiseoffice.biz/central-de-ajuda"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-dark/15 bg-white px-6 py-3 text-sm font-semibold text-dark transition hover:border-dark/30"
              >
                Ver documentação
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <div className="grid gap-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-2xl border border-dark/10 bg-surface p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-semibold text-dark marker:content-none">
                <span>{item.question}</span>
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dark/10 bg-background text-lg text-muted transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 pr-2 text-sm leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-dark/10 bg-dark p-8 text-light shadow-xl">
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-primary/25 blur-2xl" />
          <div className="absolute -bottom-14 -left-14 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-light/80">
                Segurança e Compliance
              </p>
              <h2 className="text-2xl font-semibold">
                Precisa de documentação técnica para auditoria interna?
              </h2>
              <p className="text-sm text-light/80">
                A equipa WiseOffice pode apoiar com detalhes operacionais e
                orientações para processos de avaliação técnica.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contato"
                className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark transition hover:bg-primary/90"
              >
                Solicitar apoio técnico
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
