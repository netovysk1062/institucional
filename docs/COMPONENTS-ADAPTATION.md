# Adaptação dos componentes e transições

Os arquivos exportados têm dependências do Framer, valores de canvas e dados fictícios de demonstração. A implementação abaixo preserva as interações adequadas para o site institucional e usa o conteúdo e os ativos reais da Traders Automatizados.

| Referência | Adaptação React |
|---|---|
| Lanyard | Cartão de identidade visual da empresa na página Empresa. Usa o logotipo oficial, balanço elástico na entrada e inclinação com deslocamento ao mover o ponteiro; não usa o perfil fictício, imagens remotas ou WebGL do exemplo. |
| WorkGrid | Grade de projetos com o conteúdo atual de FiboMat, CycleFX PRO, TAPF e HUB do Parceiro, entrada em cascata, parallax discreto nas artes e visualização alternativa em mapa. As ilustrações SVG permanecem locais. |
| WorkCanvas | Mapa espacial opcional dos quatro produtos. O usuário pode arrastá-lo com o mouse, usar as setas quando a região está focada e rolar horizontalmente em telas pequenas. |
| SmoothScroll | Não intercepta a roda do mouse nem substitui a rolagem do navegador. Âncoras usam rolagem nativa e respeitam prefers-reduced-motion. |
| transicoes.json | Durações e ritmos foram tratados como referência e remapeados para a cortina de navegação, entrada de todas as páginas, reveals de seção e feedback de interação. IDs de camadas do Framer não são usados. |

## Regras de movimento

- useGSAP() escopa os alvos e limpa animações e ScrollTriggers no ciclo de vida do React.
- A sequência inicial acontece no hero ou no título de cada página interna; entradas de seção acontecem uma vez quando os elementos entram na área visível.
- O mapa só se move dentro da própria região. A rolagem vertical do site continua com o navegador.
- Movimento de inclinação e reveals não são iniciados para prefers-reduced-motion: reduce.
- Animações usam principalmente transform e opacity; conteúdo e controles permanecem disponíveis no HTML estático.
- O build calcula os hashes das páginas HTML exportadas e os atualiza na política CSP do Render.

## Skills aplicadas

- frontend-design: plano visual baseado na identidade institucional existente, hierarquia tipográfica e uso contido de movimento.
- vercel-react-best-practices: componentes separados por função, conteúdo renderizado estaticamente e dependências de interação isoladas.
- gsap-core, gsap-react, gsap-timeline, gsap-scrolltrigger e gsap-performance: escopo e limpeza de animações, sequência do hero, reveals pontuais e animações leves.
