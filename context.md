# Contexto do Jurtl3

Este documento reúne a proposta e as regras que orientam o projeto. As fichas e regras detalhadas ficam no [índice do jogo](docs/indice.md).

## Conceito

| Campo | Proposta atual |
| --- | --- |
| Nome do projeto | Jurtl3 |
| Ideia em uma frase | Um RPG de ação online em que você cria um personagem do seu jeito, explora regiões cada vez mais desafiadoras e usa o que encontra para evoluir, negociar e construir um lugar seu no mundo. |
| Papel e objetivo do jogador | Montar um personagem que combine com seu estilo, avançar com outros jogadores ou seguir sua própria rota e decidir o que fazer com as recompensas de cada expedição. |
| Experiência que o jogo deve oferecer | Criar um personagem com o seu estilo, sentir que está ficando mais forte a cada trecho e encontrar surpresas pelo caminho. Veja as [sensações a preservar](docs/referencias/sensacoes-a-preservar.md). |
| Gênero, perspectiva e plataforma | RPG de ação online em 2D, top-down, com movimento em WASD, zoom ajustável e rotação da câmera em Q/E. PC primeiro (docs v1.3.0, 2026-12-05). |
| Referências e aspectos de interesse | [Realm of the Mad God](docs/referencias/realm-of-the-mad-god.md) é a referência inicial para variedade de escolhas, progressão perceptível durante a exploração e cooperação espontânea. |
| Direção visual e sonora | Pixel art 2D pequena e legível sob pressão, com silhuetas distintas, cor-dona por personagem/família, chão de baixo contraste e HUD escura separada do mundo. Regras fechadas no [book](docs/arte/book-identidade-visual.md); screenshots de referência entram só por princípios de escala/leitura, sem copiar sprites, paleta ou UI. |

## Ciclo de jogo

**Ciclo proposto.** Escolher como jogar → abrir ou encontrar um portal na área de biomas do hub → explorar, lutar e ganhar XP, dinheiro e drops → escolher se entra numa masmorra ou contribui para o confronto final do bioma → voltar ao hub e dar um destino ao que trouxe → preparar a próxima saída.

O retorno ao hub faz parte da expedição. Um equipamento que sobrou pode virar uma troca ou dinheiro para uma mochila, outra arma, um cosmético ou uma melhoria na casa. Assim a masmorra pode ajudar com objetivos diferentes mesmo quando o drop principal vem abaixo do esperado.

**Primeira sessão.** O jogador cria a conta e o personagem, compara classes, ramificações, atributos e habilidades, passa pelo hub e pode sair para lutar quando quiser. A primeira sensação de progresso vem de derrotar inimigos, encontrar um item para equipar e ganhar um nível ou uma habilidade cedo. [Primeiros dez minutos](docs/producao/primeiros-dez-minutos.md)

## Regras e progressão

**Direção do brainstorm.** A moeda mencionada na proposta é dinheiro do jogo, obtido no combate e na venda de itens. A progressão tem uma rota principal entre mundos com bloqueios por nível e abre caminhos, masmorras e destinos opcionais ao longo do percurso. Depois do hub, a primeira área de combate é o Campo Inicial (Prado Verde), bioma de iniciante com vida, cor e movimento, que coloca o jogador para atacar e esquivar logo cedo.

**Decisões em aberto.** A [pauta de decisões](docs/producao/decisoes-em-aberto.md) reúne as pontas soltas e a ordem sugerida para fechar a primeira saída, o conteúdo e o hub.

**Expedições em biomas.** O iniciante usa um portal público. O servidor renova a rotação a cada hora em torno do nível médio dos jogadores. Também é possível abrir um portal com um item. O teto inicial de entrada é um bioma até 25 níveis acima do personagem. A distância da entrada aumenta o risco e uma meta coletiva libera o chefe final. Cada expedição dura ~40 minutos ou até a derrota do chefe (docs v1.1.0, 2026-12-05 — antes era 1 hora). O combate oferece saque público, com XP e saque individual condicionados ao mínimo de dano. [Expedições](docs/fases/expedicoes-em-biomas.md) · [Recompensas](docs/itens/recompensas-de-combate.md)

**Combate.** Todas as classes atacam à distância. WASD move, o mouse mira, o clique esquerdo usa o ataque básico e o direito usa o pesado, que exige carga e gasta mana. As teclas de 1 a 9 acionam habilidades desbloqueadas. Dano físico, mágico e a proteção contra críticos orientam os perfis de armas, armaduras e inimigos. [Controles](docs/mecanicas/controles-e-combate.md) · [Tipos de dano e defesas](docs/mecanicas/dano-e-defesas.md)

**Classes.** Mago e Cavaleiro são as primeiras classes-base. Cada nível concede três pontos de atributo e um de árvore. A quantidade de nós por trecho da árvore é igual entre classes. Os nós, as quatro habilidades e as escolhas de melhoria variam. A redistribuição usa itens separados para atributos e árvore. As duas classes usam mana e escolhem uma habilidade de movimentação. [Sistema de classes](docs/personagens/sistema-de-classes.md) · [Mago](docs/personagens/mago.md) · [Cavaleiro](docs/personagens/cavaleiro.md)

**Desvios e retorno.** Conforme se afasta da entrada, o jogador encontra mais conjuntos temáticos, com inimigos mais fortes e potencial de loot melhor. Completar um conjunto pode abrir uma masmorra do mesmo tema. No hub, o jogador vê o valor oficial e a raridade de um item repetido e decide se quer vendê-lo ou oferecê-lo numa troca por outro item. A moeda é intransferível. [Encontros e masmorras](docs/fases/encontros-e-masmorras.md) · [Economia e itens](docs/itens/economia-e-itens.md)

**Morte no bioma e na masmorra.** Pela regra base, o personagem derruba mochila e inventário, perde 20% do XP total e volta ao hub **com os itens equipados** — não há arma básica de renascimento (docs v1.7.0). Ao cair de nível, perde os pontos e benefícios dos níveis perdidos, com a habilidade do trecho travando até recuperar o nível, sem perder o ponto. Os itens guardados na casa ficam disponíveis para se reequipar. [Morte, perdas e retorno](docs/mecanicas/morte-e-retorno.md)

**Balanceamento entre classes.** Builds com investimento ofensivo equivalente têm como meta o mesmo **DPS efetivo sob risco comparável** por alvo (docs v1.7.0) — alcance, exposição e tempo em alcance entram na conta. O dano pode ser distribuído de maneiras diferentes entre ataques e habilidades. [Regra de DPS](docs/mecanicas/dano-e-defesas.md#regra-de-dps-entre-classes)

## Decisões técnicas

**Decisão docs v1.3.0 (2026-12-05, MVP):** PC primeiro, Phaser 4 + Colyseus + Node/TypeScript + MongoDB, tudo gratuito e open source; arte no Aseprite; construção 100% com IA, pedacinho por pedacinho. [Tecnologia](docs/tecnologia/tecnologia.md)

**Atualização docs v1.6.0 (2026-12-05).** MVP com 3 biomas (Prado Verde, Floresta Negra e um de gelo); spawn blindado com porcentagens por distância; números de inimigo por tier; DPS igual entre classes de ataque na época, com janelas e margem fechadas (depois refinado para DPS efetivo sob risco na v1.7.0); gameplay média para lenta (nível ~30–40 em 10–12 horas); loja rotativa, troca de tudo, hub quadrado e casa detalhada com portal grátis; sistemas emergentes como tempero, com travas de desempenho. Arte depois de fechar as mecânicas; sem protótipo nem implementação por enquanto. Consolidação em [tese de balanceamento geral](docs/producao/balanceamento-geral.md) e pauta em [decisões em aberto](docs/producao/decisoes-em-aberto.md).

**Atualização docs v1.9.0 (2026-12-05).** Integração do trabalho do branch do Codex como enxerto sobre o main, sem merge direto: fichas separadas de Mago e Cavaleiro, árvore enxuta e genealógica com 15 passivos por classe em caminhos opcionais de dano, velocidade, defesa e utilidade, primeira habilidade no nível 2, trechos 1/3/2/4 remapeados, especialização de habilidade fora do MVP como proposta, teto total único raça + item + encantamento + árvore, simulador da árvore sem a Central de Decisões (excluída — as perguntas que ainda valem foram para a pauta) e sem voz. Criação com spin de raça/classe, ritmo de 10–12 horas até ~30–40, 4 habilidades no MVP e depois pelo menos 10, suporte/tanque/cura pós-MVP seguem valendo. Roadmap recontado e mantido em 81% (28,5/35), sem inflar.

**Atualização docs v2.0.0 (2026-12-05).** Substitui o escopo de 3 biomas no MVP: Floresta Negra e gelo ficam para depois do MVP e o MVP fica só com o Prado (Campo Inicial), com passada mob a mob aprovada. Catálogo, preços, XP exato, crescimento, armadura, poções, encantamentos, anéis, amuletos, botas, costas, raças e pacotes fechados nos documentos de cada sistema. Roadmap 86% (30/35).

**Atualização docs v2.2.0 (2026-12-05).** Auditoria de organização antes de arte e som, sem decisão nova: contradições de texto velho corrigidas nos documentos de cada sistema. Roadmap mantido em 86% (30/35).

**Atualização docs v2.4.0 (2026-12-06).** Projeto pausado por Isaac, sem cancelamento definitivo: pixel art está difícil e consumindo muito token/tempo agora; ele pretende voltar depois, aprender/fazer as pixel arts ele mesmo no tempo livre e sem pressão, focando neste momento em outros projetos prioritários. Nenhuma silhueta da primeira leva (Mago, Cavaleiro e Slime) foi aprovada. Ponto exato de retomada em [Pausa e retomada](docs/producao/pausa-e-retomada.md). Roadmap mantido em 89% (31/35).
