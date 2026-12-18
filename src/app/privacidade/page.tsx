const sections = [
  {
    title: "1. Responsável pelo tratamento e contacto",
    content:
      "Responsável pelo tratamento: WISE OFFICE, LDA. Contacto de privacidade: info@wiseoffice.biz. Endereço: Rua Diogo Dias 96, 2870-272 - Montijo, Portugal.",
  },
  {
    title: "2. Dados que podemos tratar",
    content:
      "Dependendo da utilização do website, sistema web, aplicações móveis, módulos, serviços e integrações contratados ou ativados, podemos tratar:",
    bullets: [
      "Dados de identificação e contacto do utilizador.",
      "Dados de acesso, conta e autenticação.",
      "Dados de clientes registados na plataforma.",
      "Documentos, ficheiros, imagens e anexos submetidos ou geridos pelo utilizador.",
      "Dados financeiros, de faturação, cobrança e pagamento, quando aplicável.",
      "Histórico de serviços, tarefas, propostas, contratos, atendimentos, mensagens e comunicações.",
      "Dados técnicos do dispositivo, navegador, sistema operativo, endereço IP, identificadores técnicos, logs de acesso, dados de segurança e desempenho.",
      "Dados de integrações autorizadas pelo utilizador ou pelo cliente, incluindo Google Calendar, quando ativado.",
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
      "Execução das funcionalidades, módulos e integrações contratados ou utilizados pelo cliente.",
    ],
  },
  {
    title: "4. Bases legais",
    content: "Tratamos dados com base em:",
    bullets: [
      "Execução de contrato.",
      "Cumprimento de obrigação legal.",
      "Interesse legítimo, nomeadamente para segurança, prevenção de abuso, suporte e operação.",
      "Consentimento, quando aplicável.",
    ],
  },
  {
    title: "5. Partilha com terceiros e integrações",
    content:
      "Não vendemos dados pessoais. Podemos partilhar dados com prestadores e parceiros tecnológicos apenas na medida necessária para executar as funcionalidades contratadas, ativadas ou utilizadas pelo cliente.",
    bullets: [
      "AWS, para infraestrutura, armazenamento, alojamento, segurança e processamento técnico.",
      "Google Calendar, Google Drive, Dropbox, Google Vision OCR e Google Translate, quando as respetivas funcionalidades forem utilizadas.",
      "Stripe, para funcionalidades de pagamento, cobrança, subscrição ou faturação, quando aplicável.",
      "Twilio/WhatsApp, para comunicações operacionais, notificações ou atendimentos, quando utilizado.",
      "Autentique e KeyInvoice, para assinatura, documentação, faturação ou processos relacionados, quando aplicável.",
      "Serviços de e-mail/transacionais, para envio de mensagens operacionais, notificações, convites, alertas e comunicações da conta.",
      "Autoridades públicas, quando exigido por lei.",
    ],
  },
  {
    title: "6. Aplicações Móveis",
    content:
      "As aplicações móveis WiseOffice para iOS e Android podem solicitar permissões do dispositivo para disponibilizar funcionalidades específicas. Nenhuma permissão será utilizada para finalidade diferente das descritas nesta Política.",
    bullets: [
      "Câmara: para captura de documentos, anexos, leitura de imagens e funcionalidades relacionadas com OCR.",
      "Galeria, Fotos ou Arquivos: para seleção e envio de documentos, ficheiros ou imagens pelo utilizador.",
      "Notificações push: para avisos relacionados com conta, tarefas, atendimentos, mensagens, cobranças, lembretes e outras comunicações operacionais.",
      "Armazenamento local/cache: apenas para funcionamento técnico, autenticação, desempenho, segurança e melhoria da experiência do utilizador.",
    ],
  },
  {
    title: "7. Retenção",
    content:
      "Mantemos dados apenas pelo tempo necessário para cumprir as finalidades desta Política, as obrigações legais aplicáveis, a execução dos serviços contratados e a defesa de direitos.",
  },
  {
    title: "8. Segurança",
    content:
      "Adotamos medidas técnicas e organizacionais para proteção contra acesso não autorizado, perda, alteração e uso indevido.",
  },
  {
    title: "9. Direitos dos titulares dos dados",
    content:
      "Nos termos do RGPD e da legislação aplicável, o titular dos dados pode solicitar:",
    bullets: [
      "Acesso aos seus dados pessoais.",
      "Retificação de dados incompletos, incorretos ou desatualizados.",
      "Apagamento dos dados, quando aplicável.",
      "Limitação do tratamento.",
      "Oposição ao tratamento, quando aplicável.",
      "Portabilidade dos dados, quando aplicável.",
      "Retirada de consentimento, quando o tratamento se basear em consentimento.",
      "Apresentação de reclamação junto da autoridade de controlo competente.",
      "Pedidos relacionados com privacidade: info@wiseoffice.biz.",
    ],
  },
  {
    title: "10. Cookies e dados técnicos",
    content:
      "Podemos utilizar cookies e tecnologias similares para autenticação, segurança, preferências e análise de desempenho.",
  },
  {
    title: "11. Secção específica: Privacidade na Integração Google Calendar",
    content: "Se o utilizador ou cliente ligar o Google Calendar:",
    bullets: [
      "O WiseOffice trata apenas os dados necessários para listar calendários e gerir eventos vinculados à sua operação.",
      "Tokens de acesso/renovação são usados para manter a integração ativa e segura.",
      "A integração pode ser desligada a qualquer momento no WiseOffice e/ou no Google.",
      "Após revogação, o WiseOffice deixa de executar ações no Google Calendar em seu nome.",
      "O uso de dados recebidos de APIs Google segue a Google API Services User Data Policy, incluindo o princípio de uso limitado para as finalidades declaradas.",
    ],
  },
  {
    title: "12. Transferências internacionais",
    content:
      "Quando haja transferência internacional de dados, adotaremos mecanismos adequados conforme a legislação aplicável.",
  },
  {
    title: "13. Alterações desta Política",
    content:
      "Podemos atualizar esta Política periodicamente. A versão vigente ficará publicada no site.",
  },
  {
    title: "14. Contacto e reclamações",
    content:
      "Dúvidas sobre privacidade e pedidos de exercício de direitos podem ser enviados para info@wiseoffice.biz. Também pode contactar a autoridade de controlo competente em matéria de proteção de dados.",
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
          Esta Política de Privacidade aplica-se ao website do WiseOffice, ao
          sistema web, às aplicações móveis para iOS e Android e a todos os
          serviços, módulos e integrações disponibilizados pela plataforma
          WiseOffice.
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
          Última atualização: 2 de julho de 2026.
        </p>
      </section>
    </div>
  );
}
