# Traders Automatizados — versão React

Site institucional da Traders Automatizados em React e Next.js com exportação estática. Esta versão está preparada para substituir a implementação Astro no repositório `netovysk1062/institucional`.

## Executar localmente

Requer Node.js 20.9 ou superior e npm.

    npm ci
    npm run dev

O site fica disponível em http://localhost:5177/.

## Conferir e gerar a versão estática

    npm run check
    npm run build
    npm run preview

O build gera HTML para cada rota em dist/. O preview local usa http://localhost:5178/.

## Rotas reproduzidas

| Rota | Conteúdo |
|---|---|
| / | Apresentação institucional, empresa, ecossistema, engenharia e contato |
| /empresa/ | História e frentes da empresa |
| /ecossistema/ | Marcas, produtos e plataformas |
| /projetos/ | FiboMat, CycleFX PRO, plataforma TAPF e HUB do Parceiro |
| /engenharia/ | Capacidades e etapas de desenvolvimento |
| /contato/ | Canais empresariais, comerciais e institucionais |
| 404.html | Página para endereços inexistentes |

Os links externos, e-mails, nomes de produto, textos e metadados acompanham a versão Astro. A identidade visual usa os mesmos logotipo, favicon, fontes, cores e ilustrações locais. O conteúdo da versão pública permanece sem a referência removida anteriormente.

## Animação e adaptação dos componentes

Os componentes da pasta Componenetes foram exportados do Framer e dependem do runtime e do editor dessa plataforma. Esta versão React adapta as ideias compatíveis ao contexto institucional e não importa APIs de Framer.

Consulte [docs/COMPONENTS-ADAPTATION.md](docs/COMPONENTS-ADAPTATION.md) para saber o que foi aproveitado de cada exemplo e como as transições foram reconstruídas.

Veja [docs/MOTION-MAP.md](docs/MOTION-MAP.md) para localizar cada animação, saber onde ela aparece e como acioná-la no preview.

Se o navegador usar a preferência de movimento reduzido, clique no botão de reprodução do cabeçalho para ativar as animações nesta sessão. A escolha é lembrada pelo navegador.

## Arquitetura

- Next.js App Router com React 19 e geração estática.
- O build gera um arquivo HTML por rota, com SEO e conteúdo disponíveis no HTML inicial.
- Tailwind CSS 4 processa as classes utilitárias e os tokens existentes.
- GSAP 3 e @gsap/react coordenam a entrada do hero, os reveals de seção e a inclinação sutil do cartão de marca.
- Páginas institucionais sem dependência de servidor ou API.
- prefers-reduced-motion, foco de teclado, rótulos semânticos e tema claro/escuro são preservados.

## Publicação

`npm run build` gera o diretório `dist/`, compatível com hospedagem estática, e atualiza os hashes de scripts inline exportados na política CSP de `render.yaml`. O blueprint conserva o nome do serviço, o repositório, a branch `main` e o deploy automático desligado. A atualização remota e a publicação exigem etapas separadas.
