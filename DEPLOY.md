# Publicação do WiseOffice

Fluxo (proposta, espelhando o do Cowork Montijo):

1. Alteração em branch própria, com PR para `main`.
2. CI (`.github/workflows/ci.yml`) roda lint e build em cada PR.
3. Ao juntar à `main`, o site é gerado e publicado em **staging** (a definir).
4. Produção só recebe uma versão que já passou em staging, por ação manual, com autorização explícita do Diego.

Pendente antes de ativar o deploy:
- Onde o site é hospedado (cPanel/FTPS como no Cowork, ou outro).
- Segredos e variáveis de ambiente no GitHub (nunca no repositório).
