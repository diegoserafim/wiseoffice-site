import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="text-lg font-semibold text-light">WiseOffice</p>
            <p className="text-sm text-muted">
              Software de gestão para equipas que precisam de visibilidade, rigor e
              decisões rápidas. Tudo num único espaço de trabalho.
            </p>
          </div>
          <div className="space-y-2 text-sm text-light">
            <p className="font-semibold text-light">Contacto direto</p>
            <a
              href="https://wa.me/351910285578"
              className="block transition hover:text-light"
            >
              WhatsApp +351 910 285 578
            </a>
            <p className="text-xs text-light/70">Dias úteis, 09:00-18:00 (WET)</p>
          </div>
          <div className="space-y-2 text-sm text-light">
            <p className="font-semibold text-light">Redes sociais</p>
            <a
              href="https://www.youtube.com/@wiseoffice"
              target="_blank"
              rel="noreferrer"
              className="block transition hover:text-light"
            >
              YouTube
            </a>
            <a
              href="https://www.instagram.com/wise.office/"
              target="_blank"
              rel="noreferrer"
              className="block transition hover:text-light"
            >
              Instagram
            </a>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-light md:flex-row md:items-center md:justify-between">
          <p>© 2026 WiseOffice. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/academy" className="transition hover:text-light">
              WiseOffice Academy
            </Link>
            <Link href="/insights" className="transition hover:text-light">
              Insights
            </Link>
            <a
              href="https://docs.wiseoffice.biz/central-de-ajuda"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-light"
            >
              Central de Ajuda
            </a>
            <Link href="/faq" className="transition hover:text-light">
              FAQ
            </Link>
            <Link href="/privacidade" className="transition hover:text-light">
              Privacidade
            </Link>
            <Link href="/eliminar-conta" className="transition hover:text-light">
              Eliminar conta
            </Link>
            <Link href="/termos" className="transition hover:text-light">
              Termos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
