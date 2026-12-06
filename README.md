# Jurtl3

**Versão da documentação: docs v2.4.0 (2026-12-06) — pré-alfa, só documentação, projeto pausado.**
**Versão do jogo: nenhuma ainda.** Veja o [versionamento](docs/producao/versionamento.md).

Jurtl3 é um RPG de ação online com visão de cima e pixel art 2D. Você cria um personagem, escolhe como evoluir sua classe e parte do hub para biomas procedurais compartilhados. Quanto mais se afasta da entrada, mais perigosos ficam os encontros. Dá para seguir sozinho, encontrar outros jogadores no caminho ou entrar com eles numa masmorra descoberta durante a expedição.

Você mira e ataca à distância enquanto se move para desviar dos projéteis. De volta ao hub, o equipamento encontrado pode virar uma melhoria para a build, uma reserva para se reequipar, uma venda à loja ou uma troca por outro item. A casa do jogador é um lugar para guardar itens, personalizar e receber visitas.

## O que orienta o design

- **Progressão com escolhas.** Mago e Cavaleiro são as primeiras classes. Cada uma usa a mesma estrutura de evolução, com habilidades e melhorias próprias. [Sistema de classes](docs/personagens/sistema-de-classes.md)
- **Risco nas expedições.** Portais levam a biomas temporários com encontros e masmorras. Na regra base, morrer derruba mochila e inventário (equipados ficam) e custa 20% do XP total. [Expedições](docs/fases/expedicoes-em-biomas.md) · [Morte e retorno](docs/mecanicas/morte-e-retorno.md)
- **DPS efetivo equivalente sob risco.** Builds ofensivas comparáveis têm a mesma meta de DPS efetivo por alvo ao longo de uma rotação, ponderada por alcance, exposição e tempo em alcance. Cada classe pode distribuir esse dano de um jeito entre arma, habilidades e outros efeitos. [Regra de DPS](docs/mecanicas/dano-e-defesas.md#regra-de-dps-entre-classes)
- **Emergência, não script.** Regras simples por sistema (elementos, superfícies, status) se cruzam e o resultado emerge da interação, em vez de cada cenário ser programado à mão. [Sistemas emergentes](docs/mecanicas/sistemas-emergentes.md)

## Documentação

O projeto está **pausado** desde 2026-12-06, sem cancelamento definitivo: Isaac pretende voltar depois, aprender/fazer as pixel arts ele mesmo no tempo livre e sem pressão, focando agora em outros projetos prioritários. O ponto exato de retomada está em [Pausa e retomada](docs/producao/pausa-e-retomada.md). A documentação reúne as regras já definidas, as propostas em discussão e o que falta fechar antes do planejamento técnico.

| Documento | O que você encontra |
| --- | --- |
| [Contexto do jogo](context.md) | Conceito, ciclo principal e decisões que orientam o design. |
| [Índice](docs/indice.md) | Mecânicas, fases, inimigos, armas, itens, mundo, história, personagens, arte e áudio. |
| [Roadmap de design](docs/producao/roadmap.md) | Progresso por pilar e marcos da documentação. |
| [Pausa e retomada](docs/producao/pausa-e-retomada.md) | Estado da pausa, o que não foi aprovado e por onde retomar. |
| [Decisões em aberto](docs/producao/decisoes-em-aberto.md) | Próximas questões e os sistemas que dependem delas. |
| [Tese de balanceamento geral](docs/producao/balanceamento-geral.md) | Como DPS, inimigos, loot, spawn, XP, poções, armadura e curva de nível se encaixam. |
| [Versionamento](docs/producao/versionamento.md) | Versão da documentação, versão do jogo e como versionar. |
| [Visualizador da árvore](relatorio-visual/index.html) | Simulação de build do Mago e do Cavaleiro (baixar nível ali é só planejamento). |
| [Orientações do repositório](AGENTS.md) | Como registrar decisões e manter as notas em sincronia. |

### Abrir no Obsidian

Clone ou baixe o repositório. No Obsidian, escolha **Abrir pasta como cofre** e selecione a pasta que contém este README. Comece pelo [índice](docs/indice.md). Os links relativos também permitem navegar pelo GitHub.

**Atualização docs v2.4.0 (2026-12-06).** Fechamento para pausa, sem mecânica nem número novo: referência visual das screenshots registrada por princípios (escala pequena, muita área visível, leitura por forma/cor, chão de baixo contraste, mapa irregular cercado por vazio/preto, HUD escura separada e cor como informação, sem copiar sprites, paleta ou UI); primeira leva só Mago, Cavaleiro e Slime, com todas as silhuetas isoladas descartadas e nenhuma aprovada; método pivotado para explorar o Mago colorido pequeno e extrair a silhueta só para conferir em preto; última variante do Mago interessante, mas meio “gordinha”, com ajuste aceito registrado; `pixelfx` registrada só como referência/protótipo recolorido de efeitos, sem Patch, sem scripts e sem arte final crua. Roadmap mantido em 89% (31/35), sem inflar.

**Atualização docs v2.3.0 (2026-12-05).** Book técnico de arte e som fechado e organizado sem redundância: sprite pequeno tipo Realm (tile/personagem 16, elite 32, boss por escala, projétil 8, contorno de 1px), paleta saturada da imagem de referência, chão quieto, animação na fórmula do Realm, HUD Realm/League, telegraph visual e sonoro, cena-teste e stylesheets mínimas. Roadmap recontado em 89% (31/35), sem inflar.

**Atualização docs v2.2.0 (2026-12-05).** Auditoria de organização antes de arte e som: textos velhos que diziam "pendente" para preço, poção, material, encantamento e ataques do Prado corrigidos para apontar o fechamento da v2.0.0/v2.1.0, sem decisão nova e sem reabrir o que estava fechado. Roadmap mantido em 86% (30/35), sem inflar.

**Atualização docs v2.1.0 (2026-12-05).** Arte e som ficam para o final; teto de 200 bichos vivos por portal (calibragem de playtest); poção de retorno, papel de embrulho e passivos confirmados; as 4 perguntas reaproveitadas da Central fechadas (portal de iniciante fixo, saída de masmorra em grupo de 60 s, defesa contra crítico e revisão fina de habilidades). Roadmap recontado e mantido em 86% (30/35), sem inflar.

**Atualização docs v2.0.0 (2026-12-05).** Catálogo com multiplicadores e preços, armadura e poções com números, XP exato e crescimento, encantamentos subdivididos com chance por raridade, 11 anéis, amuletos únicos, botas sem pulo, raças detalhadas e passada mob a mob do Prado. Floresta Negra e gelo ficam para depois do MVP; o MVP fica só com o Prado. Roadmap recontado em 86% (30/35), sem inflar.
