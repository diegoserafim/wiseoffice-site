export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/351910285578"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-dark shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary/90"
      aria-label="Falar com a equipa WiseOffice no WhatsApp"
    >
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-dark/15 text-base">
        WA
      </span>
      Fale connosco
    </a>
  );
}
