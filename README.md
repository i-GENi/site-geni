# Site do Instituto GENi

Site institucional do Instituto GENi, na versão da nova fase (centralidade da raça). Ele é feito em Next.js e lê o conteúdo do mesmo Sanity que o site anterior usava, no projeto `hjh36ahh` com o dataset `production`. Notícias, projetos, pesquisas, equipe e KPIs continuam no mesmo lugar e são editados da mesma forma descrita no manual da meji.

A novidade é o documento **Textos institucionais**, no Studio. Ele guarda o título da home, a missão, a visão, os objetivos, os marcos, as parcerias, os eixos de atuação, o texto do Apoie e os contatos. Se um campo ficar vazio, o site usa o texto padrão do arquivo `src/content/institucional.ts`.

## Como colocar no ar

São quatro etapas. Só a primeira depende de alguém com acesso técnico, e as outras são feitas em telas do próprio navegador.

### 1. Guardar o código no GitHub

1. Crie uma conta no GitHub para o GENi (github.com), ou use uma conta de vocês.
2. Crie um repositório privado, por exemplo `site-geni`.
3. Envie o conteúdo desta pasta para o repositório: em "Add file → Upload files", arraste todos os arquivos e pastas, **menos** `node_modules`, `.next` e `out`, se existirem.

Se a conta do GitHub estiver conectada ao Claude, o Claude pode fazer esse envio.

### 2. Publicar na Vercel

1. Entre em vercel.com com a conta do GitHub e clique em "Add New → Project".
2. Escolha o repositório `site-geni` e clique em "Deploy". As configurações padrão servem.
3. Em alguns minutos aparece um endereço do tipo `site-geni.vercel.app`. Esse endereço já é o site novo funcionando, com o conteúdo real do Sanity.

Variáveis opcionais (em Settings → Environment Variables): `NEXT_PUBLIC_SITE_URL=https://www.institutogeni.org.br`.

### 3. Liberar o Studio no Sanity

O Studio novo fica em `/studio` (por exemplo, `https://www.institutogeni.org.br/studio`). Para ele funcionar, o Sanity precisa reconhecer o endereço:

1. Em sanity.io/manage, abra o projeto `instituto-geni` e vá em **API → CORS origins → Add CORS origin**.
2. Adicione o endereço da Vercel (`https://site-geni.vercel.app`) e depois o domínio definitivo (`https://www.institutogeni.org.br`), marcando **Allow credentials** nos dois.

### 4. Apontar o domínio

1. Na Vercel, abra o projeto e vá em **Settings → Domains**, depois adicione `institutogeni.org.br` e `www.institutogeni.org.br`.
2. A Vercel mostra os registros de DNS que precisam ser criados: um registro A e um CNAME.
3. No registro.br, entre com a conta titular do domínio e troque os registros de DNS pelos que a Vercel indicou. A troca pode levar algumas horas para valer.

Quando o domínio passar a apontar para a Vercel, o site antigo da meji sai do ar sozinho.

## Pendências de governança

- **Projeto Sanity na organização da meji.** Peçam à meji para transferir o projeto `hjh36ahh` para uma organização do GENi (sanity.io/manage → Settings → Transfer project). Enquanto isso não acontecer, confirmem que vocês têm papel de Administrator no projeto.
- **Imagens antigas.** A biblioteca de mídia do Sanity ainda guarda fotos de pessoas que não fazem mais parte da equipe. Elas não aparecem no site, mas continuam acessíveis por link direto. Para removê-las, use o Studio (Media) ou peçam ao Claude.

## Para quem for mexer no código

```bash
npm install
npm run dev            # http://localhost:3000 (lê o Sanity ao vivo)
SNAPSHOT=1 npm run build   # gera versão estática em /out a partir de data/snapshot.json
```

Estrutura:

- `src/lib/data.ts` busca o conteúdo no Sanity. Se o Sanity estiver fora do ar, o código usa `data/snapshot.json`.
- `src/content/institucional.ts` guarda os textos padrão; `src/content/ui.ts` guarda menus e rótulos.
- `src/views/pages.tsx` tem as páginas e `src/components/` tem as peças reutilizáveis.
- `src/app/globals.css` reúne cores, tipografia e layout, seguindo o adendo ao manual de marca (preto como fundo, vermelho e ouro como voz).
- `sanity/schemaTypes.ts` tem os esquemas do Studio, com os mesmos nomes de campos do site anterior.
- `public/marca/` tem os logos, símbolos, grafismos e faixas oficiais.

O conteúdo é atualizado automaticamente a cada 60 segundos depois de publicado no Studio.
