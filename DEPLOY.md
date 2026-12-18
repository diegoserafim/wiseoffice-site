# Publicação do WiseOffice

Mesmo fluxo do Cowork Montijo: hospedagem cPanel por FTPS.

1. Alteração em branch própria, com PR para `main`.
2. CI (`.github/workflows/ci.yml`) roda lint, build e conferência do export em cada PR.
3. Push na `main` publica automaticamente em **staging** (`deploy-staging.yml`).
4. **Produção** (`deploy-production.yml`) é manual: informe o SHA exato de um commit que já passou em staging. Antes de substituir, guarda cópia dos arquivos atuais (30 dias) e confere as páginas públicas.

## Segredos e variáveis (GitHub, não no repositório)
- Ambiente `staging`: `CPANEL_STAGING_FTP_USERNAME`, `CPANEL_STAGING_FTP_PASSWORD`.
- Ambiente `production`: `CPANEL_PROD_FTP_USERNAME`, `CPANEL_PROD_FTP_PASSWORD`.
- Repositório: `CPANEL_FTP_HOST`, `CPANEL_FTP_PORT`.
- Variáveis opcionais: `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_PROJECT_ID`, `GOOGLE_SITE_VERIFICATION`.

Sem esses segredos, os workflows de deploy falham de propósito. Nada é publicado.
