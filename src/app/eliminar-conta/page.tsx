import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Eliminar conta",
  description:
    "Como solicitar a eliminação da conta WiseOffice, dados eliminados, dados retidos por obrigação legal e prazos aplicáveis.",
};

const portugueseSections = [
  {
    title: "Como solicitar a eliminação da conta",
    content:
      "Pode solicitar a eliminação da sua conta WiseOffice enviando um e-mail para info@wiseoffice.biz a partir do endereço associado à conta. Inclua o nome da empresa, o e-mail da conta e uma indicação clara de que pretende eliminar a conta e os dados associados.",
  },
  {
    title: "Quais dados são eliminados",
    content:
      "Quando o pedido for confirmado, eliminamos ou anonimizamos os dados pessoais e operacionais associados à conta, incluindo perfil de utilizador, credenciais de acesso, preferências, documentos, ficheiros, imagens, anexos, tarefas, propostas, contratos, mensagens, dados de clientes registados na plataforma e dados técnicos que deixem de ser necessários para a prestação do serviço.",
  },
  {
    title: "Dados que podem ser mantidos por obrigação legal",
    content:
      "Alguns dados podem ter de ser mantidos pelo período exigido por lei ou necessário para defesa de direitos, auditoria, segurança, prevenção de fraude, cumprimento fiscal e contabilístico. Isto pode incluir dados de faturação, recibos, histórico de pagamentos, contratos comerciais, registos contabilísticos, logs de segurança e comunicações necessárias para comprovar pedidos ou obrigações legais.",
  },
  {
    title: "Prazo para conclusão",
    content:
      "A eliminação é normalmente concluída em até 30 dias após a confirmação do pedido e validação da titularidade da conta. Se houver obrigação legal de retenção, esses dados serão isolados e mantidos apenas pelo prazo legal aplicável.",
  },
];

const englishSections = [
  {
    title: "How to request account deletion",
    content:
      "You can request deletion of your WiseOffice account by sending an email to info@wiseoffice.biz from the email address linked to the account. Please include the company name, the account email address, and a clear statement that you want to delete the account and associated data.",
  },
  {
    title: "Which data is deleted",
    content:
      "Once the request is confirmed, we delete or anonymize personal and operational data associated with the account, including user profile, access credentials, preferences, documents, files, images, attachments, tasks, proposals, contracts, messages, customer data registered in the platform, and technical data that is no longer required to provide the service.",
  },
  {
    title: "Data that may be retained due to legal obligations",
    content:
      "Some data may need to be retained for the period required by law or as necessary for legal claims, audit, security, fraud prevention, tax and accounting compliance. This may include billing data, receipts, payment history, commercial contracts, accounting records, security logs, and communications needed to evidence requests or legal obligations.",
  },
  {
    title: "Completion timeframe",
    content:
      "Deletion is normally completed within 30 days after the request is confirmed and account ownership is validated. If a legal retention obligation applies, the relevant data will be isolated and kept only for the legally required period.",
  },
];

function LanguageSection({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: typeof portugueseSections;
}) {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-dark">{title}</h2>
        <p className="mt-3 text-base text-muted">{intro}</p>
      </div>
      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-dark/10 bg-surface p-6"
          >
            <h3 className="text-lg font-semibold text-dark">
              {section.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function EliminarContaPage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Conta e dados
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-dark">
          Eliminação de conta WiseOffice
        </h1>
        <p className="mt-4 text-lg text-muted">
          Informações para utilizadores que pretendem solicitar a eliminação da
          conta WiseOffice e dos dados associados.
        </p>

        <div className="mt-10 rounded-2xl border border-dark/10 bg-surface p-6">
          <p className="text-sm font-semibold text-dark">Contacto</p>
          <p className="mt-2 text-sm text-muted">
            Para pedidos de eliminação de conta ou dúvidas sobre privacidade,
            contacte{" "}
            <a
              href="mailto:info@wiseoffice.biz"
              className="font-semibold text-dark underline decoration-dark/30 underline-offset-4"
            >
              info@wiseoffice.biz
            </a>
            .
          </p>
        </div>

        <div className="mt-12 space-y-14">
          <LanguageSection
            eyebrow="Português"
            title="Como funciona o pedido de eliminação"
            intro="Esta secção resume o processo, o tipo de dados abrangido e os limites de retenção aplicáveis."
            sections={portugueseSections}
          />

          <LanguageSection
            eyebrow="English"
            title="How account deletion works"
            intro="This section summarizes the process, the data covered, and the applicable retention limits."
            sections={englishSections}
          />
        </div>

        <p className="mt-10 text-xs text-muted">
          Última atualização: 6 de julho de 2026.
        </p>
      </section>
    </div>
  );
}
