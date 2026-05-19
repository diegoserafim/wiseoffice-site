const terms = [
  {
    title: "1. Quem somos",
    content:
      "O WiseOffice é operado por WISE OFFICE, LDA, NIF 519183851, com sede em Rua Diogo Dias 96, 2870-272 - Montijo, Portugal. Contato: info@wiseoffice.biz",
  },
  {
    title: "2. Objeto",
    content:
      "O WiseOffice é uma plataforma de gestão empresarial que inclui funcionalidades administrativas, financeiras, operacionais e integrações com serviços de terceiros.",
  },
  {
    title: "3. Cadastro e acesso",
    content: "Você é responsável por:",
    bullets: [
      "Fornecer dados corretos e atualizados.",
      "Manter a confidencialidade das credenciais de acesso.",
      "Não compartilhar acesso de forma indevida.",
    ],
  },
  {
    title: "4. Uso permitido",
    content:
      "Você concorda em usar o WiseOffice apenas para fins legais e legítimos, sem violar direitos de terceiros ou regras aplicáveis.",
  },
  {
    title: "5. Planos, cobranças e cancelamento",
    content:
      "Condições comerciais, valores, renovação e cancelamento seguem o plano contratado e as informações comerciais vigentes no momento da contratação.",
  },
  {
    title: "6. Propriedade intelectual",
    content:
      "Software, marcas, layout, conteúdo técnico e documentação do WiseOffice são protegidos por direitos de propriedade intelectual.",
  },
  {
    title: "7. Limitação de responsabilidade",
    content:
      "O WiseOffice será prestado com esforços razoáveis de segurança e disponibilidade, mas pode sofrer indisponibilidades por manutenção, falhas técnicas ou dependência de terceiros.",
  },
  {
    title: "8. Suspensão e encerramento",
    content:
      "Podemos suspender ou encerrar acesso em caso de violação destes Termos, uso fraudulento, determinação legal ou risco de segurança.",
  },
  {
    title: "9. Serviços de terceiros",
    content:
      "O WiseOffice pode se integrar com serviços externos (ex.: Google). O uso desses serviços também depende dos termos e políticas dos respectivos provedores.",
  },
  {
    title: "10. Seção específica: Integração com Google Calendar",
    content: "Quando você conecta sua conta Google Calendar ao WiseOffice:",
    bullets: [
      "O WiseOffice pode listar seus calendários para você escolher onde sincronizar.",
      "O WiseOffice pode criar, atualizar e remover eventos conforme ações realizadas por você na plataforma.",
      "O WiseOffice pode acessar dados básicos de perfil (como e-mail) para vincular tecnicamente a integração.",
      "O acesso é concedido por consentimento no fluxo oficial do Google (OAuth) e pode ser revogado a qualquer momento.",
      "A revogação pode ser feita no WiseOffice ou na sua conta Google em \"Apps conectados\".",
      "O uso dos dados da API Google é limitado às finalidades da funcionalidade contratada.",
    ],
  },
  {
    title: "11. Alterações destes Termos",
    content:
      "Podemos atualizar estes Termos periodicamente. A versão vigente será sempre publicada no site.",
  },
  {
    title: "12. Lei aplicável e foro",
    content:
      "Estes Termos são regidos pela legislação de [País aplicável]. Fica eleito o foro de [Cidade/Comarca], salvo disposição legal em contrário.",
  },
];

export default function TermosPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Termos
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-dark">
          Termos de Serviço do WiseOffice
        </h1>
        <p className="mt-4 text-lg text-muted">
          Ao utilizar o WiseOffice, você concorda com estes Termos de Serviço.
        </p>

        <div className="mt-10 space-y-6">
          {terms.map((term) => (
            <div
              key={term.title}
              className="rounded-2xl border border-dark/10 bg-surface p-6"
            >
              <h2 className="text-lg font-semibold text-dark">
                {term.title}
              </h2>
              {term.content ? (
                <p className="mt-2 text-sm text-muted">{term.content}</p>
              ) : null}
              {term.bullets ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {term.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">
          Última atualização: 16 de março de 2026.
        </p>
      </section>
    </div>
  );
}
