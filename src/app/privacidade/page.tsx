const sections = [
  {
    title: "1. Controlador e contato",
    content:
      "Controlador: WISE OFFICE, LDA Contato de privacidade: info@wiseoffice.biz Endereço: Rua Diogo Dias 96, 2870-272 - Montijo, Portugal",
  },
  {
    title: "2. Dados que podemos tratar",
    content: "Dependendo do uso da plataforma, podemos tratar:",
    bullets: [
      "Dados de identificação e contato.",
      "Dados de conta e autenticação.",
      "Dados operacionais inseridos por você no sistema.",
      "Logs técnicos e dados de segurança.",
      "Dados de integrações autorizadas por você (incluindo Google Calendar, quando ativado).",
    ],
  },
  {
    title: "3. Finalidades",
    content: "Tratamos dados para:",
    bullets: [
      "Operar e fornecer o WiseOffice.",
      "Suporte, segurança, auditoria e prevenção de fraude.",
      "Cumprimento de obrigações legais.",
      "Melhorias de produto e estabilidade da plataforma.",
    ],
  },
  {
    title: "4. Bases legais",
    content: "Tratamos dados com base em:",
    bullets: [
      "Execução de contrato.",
      "Cumprimento de obrigação legal.",
      "Interesse legítimo (segurança, prevenção a abuso e operação).",
      "Consentimento, quando aplicável.",
    ],
  },
  {
    title: "5. Compartilhamento",
    content: "Não vendemos dados pessoais. Podemos compartilhar dados com:",
    bullets: [
      "Prestadores de infraestrutura e tecnologia.",
      "Parceiros de integração ativados por você.",
      "Autoridades públicas, quando exigido por lei.",
    ],
  },
  {
    title: "6. Retenção",
    content:
      "Mantemos dados apenas pelo tempo necessário para cumprir as finalidades desta Política, obrigações legais e defesa de direitos.",
  },
  {
    title: "7. Segurança",
    content:
      "Adotamos medidas técnicas e organizacionais para proteção contra acesso não autorizado, perda, alteração e uso indevido.",
  },
  {
    title: "8. Seus direitos",
    content: "Você pode solicitar, conforme lei aplicável:",
    bullets: [
      "Acesso aos dados.",
      "Correção de dados.",
      "Eliminação, oposição ou limitação.",
      "Portabilidade, quando aplicável.",
      "Solicitações: info@wiseoffice.biz",
    ],
  },
  {
    title: "9. Cookies e dados técnicos",
    content:
      "Podemos utilizar cookies e tecnologias similares para autenticação, segurança, preferências e análise de desempenho.",
  },
  {
    title: "10. Seção específica: Privacidade na Integração Google Calendar",
    content: "Se você conectar o Google Calendar:",
    bullets: [
      "O WiseOffice trata apenas os dados necessários para listar calendários e gerir eventos vinculados à sua operação.",
      "Tokens de acesso/renovação são usados para manter a integração ativa e segura.",
      "Você pode desconectar a integração a qualquer momento no WiseOffice e/ou no Google.",
      "Após revogação, o WiseOffice deixa de executar ações no Google Calendar em seu nome.",
      "O uso de dados recebidos de APIs Google segue a Google API Services User Data Policy, incluindo o princípio de uso limitado para as finalidades declaradas.",
    ],
  },
  {
    title: "11. Transferências internacionais",
    content:
      "Quando houver transferência internacional de dados, adotaremos mecanismos adequados conforme a legislação aplicável.",
  },
  {
    title: "12. Alterações desta Política",
    content:
      "Podemos atualizar esta Política periodicamente. A versão vigente ficará publicada no site.",
  },
  {
    title: "13. Contato e reclamações",
    content:
      "Dúvidas sobre privacidade: info@wiseoffice.biz Você também pode contatar a autoridade de proteção de dados competente.",
  },
];

export default function PrivacidadePage() {
  return (
    <div className="bg-background">
      <section className="mx-auto w-full max-w-4xl px-6 py-20">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Privacidade
        </p>
        <h1 className="mt-3 text-4xl font-semibold text-dark">
          Política de Privacidade do WiseOffice
        </h1>
        <p className="mt-4 text-lg text-muted">
          Esta Política explica como tratamos dados pessoais no WiseOffice.
        </p>

        <div className="mt-10 space-y-6">
          {sections.map((section) => (
            <div
              key={section.title}
              className="rounded-2xl border border-dark/10 bg-surface p-6"
            >
              <h2 className="text-lg font-semibold text-dark">
                {section.title}
              </h2>
              {section.content ? (
                <p className="mt-2 text-sm text-muted">{section.content}</p>
              ) : null}
              {section.bullets ? (
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">
                  {section.bullets.map((bullet) => (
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
