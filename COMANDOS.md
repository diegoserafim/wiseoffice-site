# Comandos importantes

Este projeto usa Next.js com exportacao estatica configurada em `next.config.ts`:

```ts
output: "export"
```

Por isso, o build de publicacao gera arquivos estaticos na pasta `out/`.

## Instalar dependencias

Use este comando depois de clonar o projeto ou quando o `package-lock.json` mudar:

```bash
npm ci
```

Para instalar/atualizar dependencias durante desenvolvimento:

```bash
npm install
```

## Rodar em desenvolvimento

Sobe o site localmente com recarregamento automatico:

```bash
npm run dev
```

Depois abra:

```text
http://localhost:3000
```

## Verificar lint

Executa o ESLint:

```bash
npm run lint
```

## Gerar exportacao estatica para publicar

Gera a versao final do site:

```bash
npm run build
```

Com a configuracao atual, o resultado fica em:

```text
out/
```

Essa pasta `out/` e o conteudo que deve ser enviado para o servidor/hospedagem estatica.

## Testar a exportacao estatica localmente

Depois do build, rode um servidor simples apontando para a pasta `out/`:

```bash
npx serve@latest out
```

O terminal vai mostrar uma URL local, normalmente algo como:

```text
http://localhost:3000
```

ou:

```text
http://localhost:3001
```

## Criar um ZIP para publicar

Depois de rodar `npm run build`, crie um arquivo ZIP com o conteudo da pasta `out/`:

```bash
cd out
zip -r ../wiseoffice-site-publicar.zip .
cd ..
```

O arquivo gerado sera:

```text
wiseoffice-site-publicar.zip
```

## Limpar arquivos gerados

Remove os arquivos de build para gerar tudo novamente do zero:

```bash
rm -rf .next out
```

Depois rode novamente:

```bash
npm run build
```

## Variaveis de ambiente

Existe um exemplo em:

```text
.env.example
```

Para desenvolvimento local, use:

```text
.env.local
```

Variavel usada atualmente:

```bash
NEXT_PUBLIC_CONTACT_WEBHOOK_URL=https://gestao.wiseoffice.biz/api/webhooks/site-contact
```

## Observacoes

- `npm run dev` e usado para desenvolver e testar mudancas rapidamente.
- `npm run build` e usado para gerar a versao estatica de publicacao.
- Para testar exatamente o que sera publicado, use `npx serve@latest out` depois do build.
- Como o projeto esta configurado com `output: "export"`, a publicacao deve usar a pasta `out/`.
- O script `npm run start` existe no `package.json`, mas nao e o fluxo principal para este site estatico.
