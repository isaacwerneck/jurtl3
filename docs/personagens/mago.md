---
estado: rascunho
versao-docs: v1.1.0
data-decisoes: 2026-12-05
---

# Mago

Classe-base de magia à distância. A varinha simples de raridade **Ruim** é o item inicial e o item primário que volta no renascimento, com um pequeno ajuste de dano pelo nível restante. O jogador pode encontrar outras varinhas, cajados, livros e opções de magia com as mãos. Os itens posteriores podem variar dano e oferecer elementos, efeitos especiais ou encantamentos.

## Varinha simples

- **Básico escolhido.** Dispara um projétil com dano mágico básico.
- **Pesado escolhido.** Um disparo carregado com preparação visível, mais dano por tiro e custo de mana. Varinhas posteriores podem mudar o pesado ou acrescentar propriedades especiais.
- **Base de balanceamento.** A ficha usa 80 de vida, 60 de mana e 7 de Inteligência. Com ela, a varinha causa 9,68 no básico e 25,41 no pesado antes de críticos e mitigação. Os valores e tempos estão no [balanceamento inicial](../producao/balanceamento-inicial.md).

## Habilidades da árvore

Os coeficientes ofensivos usam o dano regular de um projétil básico da arma compatível. O resultado acompanha nível, arma, Inteligência e proficiência. As escolhas abaixo criam builds da classe-base. As subclasses terão ramificações e habilidades próprias depois. [Escala de dano](../mecanicas/dano-e-defesas.md#escala-percentual)

| Habilidade | Papel e efeito | Melhoria A | Melhoria B | Mana / recarga |
| --- | --- | --- | --- | --- |
| Orbe Arcano | Dispara uma esfera que explode no impacto e causa **250% do básico** em dano mágico a cada alvo na área. | **Expansão.** Aumenta o raio em 30%. | **Eco Arcano.** Gera uma segunda explosão após uma pausa, com **80% do básico** em dano mágico para quem estiver na área. | 12 / 8 s |
| Barreira Arcana | Cria uma proteção pessoal que absorve até **20% da vida máxima** durante 3 s. | **Barreira Densa.** Absorve até 30% da vida máxima. | **Barreira Ágil.** Reduz a recarga da habilidade em 25%. | 10 / 12 s |
| Selo de Contenção | Cria por 3 s uma área que reduz em 25% o movimento de inimigos dentro dela. | **Selo Amplo.** Aumenta o raio em 30%. | **Selo Firme.** A redução de movimento sobe para 40%. | 8 / 10 s |
| Marca Arcana | Os projéteis básicos do próprio Mago ganham **+25% de dano** contra o alvo marcado por 4 s. | **Marca Duradoura.** A duração sobe para 6 s. | **Marca Precisa.** O bônus dos primeiros dois projéteis sobe para **+45%** durante a marca. | 8 / 12 s |

O Mago começa com o básico e o pesado da arma. **Orbe Arcano** é a primeira habilidade-base a desbloquear, com a meta perto do nível 2 e custo indicativo de 2 pontos. O voo e a explosão devem ter animações legíveis e marcantes. A explosão dá dano em área e tem um custo relevante em mana. Uma primeira melhoria pode custar mais 2 pontos. As próximas habilidades aparecem como metas perto dos níveis 15, 25 e 35.

> **Decisão docs v1.0.0 (2026-12-04, MVP):** a ordem das três habilidades restantes — Barreira Arcana, Selo de Contenção e Marca Arcana — pode embaralhar, tanto faz. O importante é que as ramificações e os mapas das árvores de habilidade dos dois, Mago e Cavaleiro, tenham o mesmo número de nós por trecho em todas as classes. [Regras de evolução](sistema-de-classes.md)
>
> **Decisão docs v1.1.0 (2026-12-05, MVP):** custos e recargas fechados — Orbe Arcano 12 mana / 8 s, Barreira Arcana 10 / 12 s, Selo de Contenção 8 / 10 s, Marca Arcana 8 / 12 s. [Balanceamento inicial](../producao/balanceamento-inicial.md#custos-e-recargas-das-habilidades--docs-v110-2026-12-05-mvp)

Os caminhos do Mago podem incluir nós pequenos de mana, dano mágico, absorção de dano mágico, fogo, gelo e ganhos menores de vida. A classe usa mana e tem uma reserva maior que a do Cavaleiro.

## Opções de movimentação

- **Teleporte.** Reposicionar o próprio Mago. **6 mana / 6 s.**
- **Magia de velocidade.** Aumentar a velocidade do Mago ou de um aliado conforme a mira ao conjurar. **6 mana / 8 s, duração 3 s.**

Essas são duas opções para a escolha de movimentação do Mago. Alcance exato e a regra de alvo ficam para detalhar na ficha de habilidade e para o playtest. Só uma pode ficar equipada por vez, podendo ir no X e ser trocada.

## Builds dentro da classe-base

- **Pressão ofensiva.** Eco Arcano aumenta o dano potencial da área. Marca Precisa recompensa acertar a sequência de básicos no alvo importante.
- **Controle de grupos.** Selo Firme segura inimigos na área da explosão. Expansão do Orbe ajuda a pegar um grupo mais espalhado.
- **Defesa e controle.** Barreira Densa dá margem para sobreviver à pressão. Selo Amplo cobre mais espaço para recuar ou reposicionar.

O [orçamento de DPS](../producao/balanceamento-inicial.md#dps-total-por-rotação) usa o Orbe base com um custo proposto de 12 mana, recarga de 8 s e uma ocupação de 0,75 s. As demais habilidades e as melhorias entram nas comparações quando seus custos e tempos estiverem definidos.

Ficam para calibrar a força das melhorias e a disponibilidade de habilidades. Mudanças de build seguem a [regra de reset](sistema-de-classes.md#reset-e-perda-de-nível).

[Sistema de classes](sistema-de-classes.md) · [Rodada 2](../producao/rodada-2-combate-e-classes.md)
