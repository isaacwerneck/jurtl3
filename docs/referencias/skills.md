# Pesquisa de skills e referências

Pesquisa de 3 de dezembro de 2026. Quatro skills externas foram aprovadas e instaladas no Codex. A candidata de pixel art segue em avaliação. As referências de leitura podem ser usadas na elaboração do jogo desde já.

## Skill para encontrar skills

A Vercel mantém a `find-skills`. Ela ajuda a procurar skills por tarefa no catálogo `skills.sh` e a identificar repositórios e instruções de instalação. A busca desta rodada foi feita diretamente nas fontes públicas. [Vercel Labs no GitHub](https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md)

## Skills pesquisadas

| Skill | Uso no projeto | Observação |
| --- | --- | --- |
| `find-skills` | Descobrir ferramentas quando surgir uma necessidade nova. | O fluxo de busca sugerido usa a CLI da Vercel via Node.js e `npx`. [Fonte](https://github.com/vercel-labs/skills/blob/main/skills/find-skills/SKILL.md) |
| `obsidian-markdown` | Editar propriedades, links, diagramas e outros recursos das notas. | Catálogo oficial do Obsidian. A pasta da skill é `plugins/obsidian/skills/obsidian-markdown`. O vault atual usa links Markdown relativos para facilitar a leitura no GitHub. [Fonte](https://github.com/obsidianmd/obsidian-skills#skills) |
| `level-design` | Esboçar rotas, orientar o jogador, distribuir encontros e planejar playtests. | As orientações são independentes de engine. A skill inclui verificadores opcionais que exigem Python 3.8 ou superior. [Fonte](https://github.com/Scouten2/LevelDesignSkill) |
| `doc-coauthoring` | Transformar as mensagens com a ideia em proposta, fichas e especificações revisáveis. | O fluxo cobre coleta de contexto, revisão em etapas e leitura crítica. [Fonte](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md) |
| `pixel-art-fundamentals` | Revisar escala, silhueta, contraste, sombreamento e leitura de sprites no tamanho real. | Candidata para quando o estilo for confirmado. O arquivo vincula guias irmãos de paleta, animação e tilesets. A origem e a licença específicas precisam ser confirmadas antes da instalação. [Fonte](https://github.com/ProkStudio/skills/blob/main/skills/game/2d/pixel-art-fundamentals/SKILL.md) |

## Balanceamento de RPG

**RPG Progression and Combat** é a referência para comparar resultados por nível, definir métricas de combate e validar modificadores ao equipar ou remover uma fonte. A leitura orienta a revisão de balanceamento do Jurtl3 (ver [tese de balanceamento geral](../producao/balanceamento-geral.md)). A skill está registrada como candidata a instalação. [Fonte no GitHub](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/main/skills/genres/rpg/SKILL.md)

## Revisões instaladas

- `find-skills` instalada na revisão [`48b26c69`](https://github.com/vercel-labs/skills/commit/48b26c69ffee94fe2208b77230204f5200d76a80).
- `obsidian-markdown` instalada na revisão [`9c9560a8`](https://github.com/obsidianmd/obsidian-skills/commit/9c9560a870fd490b0e1a847f2c8401a50e2d931d).
- `level-design` instalada na revisão [`4f1e0ca6`](https://github.com/Scouten2/LevelDesignSkill/commit/4f1e0ca6420619bc9d5ba7a10bfffe2b5c69ae76).
- `doc-coauthoring` instalada na revisão [`6e83444f`](https://github.com/anthropics/skills/commit/6e83444ffacecd38b93d1be8381967de84a427f6).

As quatro skills ficam na pasta de skills do Codex. Os verificadores opcionais de level design podem ser avaliados quando houver um mapa para testar.

## O que já temos

- **Game design e GDD.** A skill local `game-design` cobre ciclo principal, progressão e balanceamento. A alternativa da Daniela Petruzalek detalha entrevistas e especificações para jogos 2D, caso esse recorte faça sentido depois da proposta. [Game Design and Interactive GDD Co-Creation](https://github.com/danicat/skills/blob/main/game-dev/game-design/SKILL.md)
- **Arte de jogo.** A skill local `game-art` cobre estilo visual, assets e animação. A candidata de pixel art complementa esse material com formas de revisar o sprite na resolução do jogo.
- **Programação.** Ponytail e `code-review-checklist` já cobrem implementação e revisão. O livro de Robert Nystrom fica como referência para entender quando padrões como comando, estado e componentes resolvem problemas que aparecem no código de jogo. [Game Programming Patterns](https://github.com/munificent/game-programming-patterns)

## Técnicas para usar no vault

- **Ciclo de jogo.** No contexto, escreva o que o jogador faz, o que muda, como ele percebe a resposta e o que pode decidir em seguida. Use uma rodada curta de playtest para descobrir onde o ciclo perde clareza. [Guia de game design e GDD](https://github.com/danicat/skills/blob/main/game-dev/game-design/SKILL.md)
- **Fases.** Marque o início, o objetivo, o caminho principal e as decisões do jogador. Teste o percurso com um esboço jogável simples antes de investir nos detalhes da arte. [The Level Design Book — Blockout](https://book.leveldesignbook.com/process/blockout)
- **Pixel art.** Registre o tamanho dos sprites, a densidade de pixels e a paleta. Confira se a silhueta e o contraste funcionam no tamanho em que o jogador vai enxergar o sprite. [Pixel Art Fundamentals](https://github.com/ProkStudio/skills/blob/main/skills/game/2d/pixel-art-fundamentals/SKILL.md)
- **Documentação.** Mantenha a proposta no contexto e dê uma nota própria a cada regra ou elemento que ganhe detalhes. Conecte as notas com links e use os modelos para começar com os campos de que precisa. [Links internos no Obsidian](https://obsidian.md/help/links) · [Coautoria de documentos](https://github.com/anthropics/skills/blob/main/skills/doc-coauthoring/SKILL.md)

## Skills locais registradas depois da pesquisa inicial (docs v2.4.0)

- **`direcao-arte-jurtl3`** (local, criada em 2026-12-06): skill operacional da direção de arte do projeto. Guarda o estado de cada decisão (combinado, direção para testar ou em aberto), roteia para o [book](../arte/book-identidade-visual.md), monta brief/ficha curta e aplica os critérios de aceite. Não substitui o book nem transforma exploração em aprovação.
- **`pixelfx`** (local, adaptada em 2026-12-06 pelo método seguro): fonte `patch-gg/pixelfx` (MIT), lida só no `SKILL.md`, sem clone, sem instalador e sem scripts copiados. A parte de publicação na plataforma Patch foi removida de propósito e a fonte fora da licença MIT não entra. Uso no Jurtl3: apenas protótipo/referência recolorida para efeitos de elemento, nunca arte final crua; qualquer código da biblioteca só com aprovação explícita futura.

[Voltar ao índice](../indice.md)
