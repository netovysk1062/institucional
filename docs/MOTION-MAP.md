# Onde estão as animações

Abra o preview em http://localhost:5178/ ou rode `npm run dev` e acesse http://localhost:5177/. Para ver a entrada novamente, recarregue a página. Para ver a transição de rota, use os links internos do cabeçalho. O botão redondo no cabeçalho inicia ou pausa a rolagem automática lenta; rolar manualmente também a pausa. A preferência de animações fica nas opções visuais do seletor de tema.

| Local | Gatilho | Movimento | Implementação |
|---|---|---|---|
| Todas as páginas | Carregamento e link interno | Cortina azul em escala vertical, com entrada e saída de página | `src/motion/MotionScene.tsx`, `.page-wipe` em `src/styles/react-enhancements.css` |
| Todas as páginas | Clique no botão redondo do cabeçalho | Rolagem automática lenta, com pausa por novo clique ou interação manual e parada ao fim da página | `src/components/Header.tsx` |
| Home | Carregamento | Eyebrow, linhas do título, resumo, ações e diagrama entram em sequência | `src/motion/MotionScene.tsx` |
| Home | Rolagem no hero | No desktop, texto e diagrama se deslocam em ritmos diferentes; no mobile, resumo e ações permanecem visíveis e o diagrama tem um movimento discreto | `src/motion/MotionScene.tsx` |
| Home, após o hero | Rolagem pela cena escura | A seção fica fixada; MERCADOS, EMPRESAS e PLATAFORMAS trocam de lugar com escala e rotação do núcleo visual. A barra inferior acompanha o progresso | `src/app/page.tsx`, `src/motion/MotionScene.tsx`, `src/styles/react-enhancements.css` |
| Home, A Empresa | Rolagem pelos três princípios | Título fixo no desktop, números 01–03 e barra de progresso sincronizados com a rolagem; cada frente desliza lateralmente no desktop e verticalmente no mobile ao chegar à área visível. Com movimento reduzido, as frentes ficam visíveis e o indicador animado é ocultado | `src/app/page.tsx`, `src/motion/MotionScene.tsx`, `src/styles/react-enhancements.css` |
| Home, ecossistema | Rolagem nos dois sentidos | Título e descrição chegam de lados opostos; cada arte aparece com máscara vertical e deslocamento, enquanto seu texto chega do outro lado. Tudo recua ao subir | `src/motion/MotionScene.tsx` |
| Home, engenharia e contato | Rolagem nos dois sentidos | Introdução e capacidades chegam de lados opostos; chamada final e ações repetem o movimento. As posições retornam ao subir | `src/app/page.tsx`, `src/motion/MotionScene.tsx` |
| Rodapé | Rolagem nos dois sentidos | Marca pequena, navegação e links sobem com escala discreta; a assinatura tipográfica gigante foi removida | `src/components/Footer.tsx`, `src/motion/MotionScene.tsx` |
| Páginas internas | Carregamento | Título e descrição entram em tempos diferentes | `src/motion/MotionScene.tsx` |
| Seções das páginas | Rolagem nos dois sentidos | Cabeçalhos e blocos sobem e surgem ao entrar na área visível; o progresso recua ao subir | `src/motion/MotionScene.tsx` |
| Empresa | Rolagem até o cartão e movimento do ponteiro | Cartão balança ao aparecer e acompanha o ponteiro com inclinação e deslocamento | `src/components/LanyardBadge.tsx` |
| Projetos | Rolagem nos dois sentidos ou troca entre Grade e Mapa | Os cards entram em cascata reversível; artes da grade têm deslocamento leve ao rolar | `src/components/WorkGrid.tsx` |
| Projetos | Arrastar ou usar as setas | Mapa pode ser percorrido dentro da sua área | `src/components/WorkGrid.tsx` |

Os valores de duração e aceleração foram adaptados de `Atualizados/Trasiçoes/transicoes.json`. Os exemplos em `Atualizados/Componenetes` dependem de APIs do Framer e contêm imagens e textos de demonstração; por isso a implementação React usa os dados e ativos institucionais. O exemplo `SmoothScroll_1.tsx` foi adaptado para rolagem nativa suave de âncoras, preservando a rolagem do navegador e o movimento reduzido.

Os projetos MORAE e Forge Event em `C:\Meus Sites` serviram como referências adicionais de profundidade, objeto central e tipografia grande. Nenhum ativo ou código proprietário dessas páginas foi copiado para o site.
