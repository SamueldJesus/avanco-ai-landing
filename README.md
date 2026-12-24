# Avanço AI

Landing page em português brasileiro. O visitante pode acompanhar uma conversa de demonstração, testar quatro segmentos e solicitar um diagnóstico pelo WhatsApp.

## Executar

Use Node.js 22 ou 24 e npm. Na raiz do projeto, rode os comandos abaixo e abra [localhost na porta 3000](http://localhost:3000).

```sh
npm ci
npm run dev
```

Para verificar os tipos, compilar e iniciar a versão de produção, pare o servidor de desenvolvimento e rode os comandos a seguir.

```sh
npm run typecheck
npm run build
npm start
```

O comando `npm run format` aplica o Prettier aos arquivos de código.

## Publicação

A Vercel publica a branch `main` deste repositório em [www.avancoai.com.br](https://www.avancoai.com.br/). O projeto `landing-n8n-agency` usa a configuração do Next.js em [vercel.json](vercel.json). As demais branches geram prévias. A versão anterior, voltada às clínicas odontológicas, está preservada na branch `backup/odontologia-b79af67`.

## Contatos

Edite [src/config.ts](src/config.ts) e gere um novo build.

- `WHATSAPP_COMERCIAL` mantém o número oficial da página anterior, +55 71 99646-3942. Use apenas dígitos, incluindo DDI e DDD.
- `EMAIL_COMERCIAL` controla a exibição do link de e-mail no rodapé. O link fica oculto até haver um endereço válido.
- `MENSAGEM_WHATSAPP` já contém a mensagem solicitada. Todos os links de contato usam a mesma configuração.
- O domínio canônico e os metadados estão no objeto `site`. Em uma mudança de domínio, atualize também `public/robots.txt` e `public/sitemap.xml`.

As conversas e os dados operacionais são exemplos locais. Não há coleta de informações, envio automático de mensagens ou conexão com uma agenda real.

## Onde editar

- [src/content.ts](src/content.ts) reúne a oferta, os textos principais, os cenários, o FAQ e as mensagens.
- [src/app/page.tsx](src/app/page.tsx) organiza as seções. O Next.js gera a página estática, a imagem Open Graph e o ícone.
- [src/components/Mockup.tsx](src/components/Mockup.tsx) coordena a conversa, a pausa e as notificações com GSAP. O primeiro quadro mostra o resultado antes do ciclo completo.
- [src/lib/device.ts](src/lib/device.ts) desenha a moldura do celular em Three.js e atualiza os ângulos com o ponteiro. Em telas pequenas, sem WebGL ou com movimento reduzido, o aparelho é composto por HTML e CSS.
- [src/components/Motion.tsx](src/components/Motion.tsx) usa ScrollTrigger com rolagem nativa. [Segments.tsx](src/components/Segments.tsx) controla as abas e [Solutions.tsx](src/components/Solutions.tsx) contém a simulação de controle humano.
- [src/app/globals.css](src/app/globals.css) concentra a paleta e a tipografia. O mockup e as seções têm folhas próprias. Manrope e DM Sans são servidas localmente pelo Next.js a partir do Fontsource.

## Skills de projeto

O ambiente de trabalho contém as skills em `.agents/skills/`. Elas orientam a implementação e a revisão. A execução da página independe delas. O pacote de código inclui `skills-lock.json`, sem as cópias de terceiros nem os hooks do agente. Para restaurar as skills em uma nova pasta do projeto, use `npx skills install` e `npx impeccable@4.13.20 install --providers=codex --scope=project`. Para descoberta automática, inicie uma nova sessão do Codex na raiz. A automação de revisão é opcional e precisa ser aprovada em `/hooks`.

A direção de arte de Frontend Design e Taste orientou a hierarquia, a marca e a composição responsiva. A sequência do mockup e as trajetórias seguem os guias GSAP e Three.js. O menu, as abas, o FAQ e as respostas ao toque seguem as orientações de Emil Kowalski. A revisão Impeccable levou a ajustes de legibilidade, espaçamento e profundidade.
