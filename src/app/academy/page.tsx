import Link from "next/link";

export default function AcademyPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              WiseOffice Academy
            </p>
            <h1 className="text-4xl font-semibold text-dark">
              Conhecimento prático para acelerar resultados com o WiseOffice.
            </h1>
            <p className="text-lg text-muted">
              A Academy reúne guias, tutoriais e materiais de apoio para que a sua
              equipa implemente processos com mais clareza, autonomia e
              consistência operacional.
            </p>
            <p className="text-muted">
              Ideal para onboarding, capacitação contínua e adoção estruturada da
              plataforma em todas as áreas do negócio.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://docs.wiseoffice.biz/central-de-ajuda"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark transition hover:bg-primary/90"
              >
                Aceder à Central de Ajuda
              </a>
              <Link
                href="/contato"
                className="rounded-full border border-dark/15 bg-white px-6 py-3 text-sm font-semibold text-dark transition hover:border-dark/30"
              >
                Falar com a equipa
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-dark/10 bg-surface p-6 shadow-sm">
            <p className="text-sm font-semibold text-dark">O que encontra na Academy</p>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary" />
                Guias passo a passo por módulo e fluxo.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary" />
                Boas práticas para operação, controlo e compliance.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-primary" />
                Conteúdo atualizado para novas funcionalidades.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
