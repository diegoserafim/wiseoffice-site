import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/produto", label: "Produto" },
  { href: "/precos", label: "Preços" },
  { href: "/insights", label: "Insights" },
  { href: "/sobre", label: "Sobre" },
  { href: "/faq", label: "FAQ" },
  { href: "/contato", label: "Contacto" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-dark/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 items-center">
            <Image
              src="/logo-wiseoffice.svg"
              alt="WiseOffice"
              width={140}
              height={40}
              className="h-8 w-auto md:h-9"
              priority
            />
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-light md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="https://app.wiseoffice.biz"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2 text-sm font-semibold text-dark transition hover:bg-primary/90"
          >
            Entrar
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 bg-dark md:hidden">
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-6 py-3 text-sm font-medium text-light">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
