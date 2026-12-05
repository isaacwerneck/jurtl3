---
estado: aprovado
versao-docs: v1.7.0
data-decisoes: 2026-12-05
---

# Tabela de loot — padrão de distribuição

Padrão aprovado em docs v1.5.0 (2026-12-05, MVP). A raridade do drop **não é aleatória por inimigo**: ela depende da força do bicho, do nível do mundo e da distância do jogador ao spawn naquela run. O padrão é **o mesmo para todos os biomas** — só mudam o tier do bicho e a tabela de materiais de cada inimigo. Valores iniciais para playtest, a polir depois.

## Princípio

- Um slime não dropa sempre itens Normais, nem nunca dropa um item raro: o que decide é a dificuldade daquele encontro.
- Quanto mais forte o bicho, mais chance de item raro.
- O nível do mundo dita o nível dos bichos; a distância do spawn dita o quanto aquele bicho está "longe do seguro".
- A tabela existe para **poupar trabalho**: com ela, a distribuição de loot de qualquer bioma segue o mesmo modelo, sem faltar nada e sem dois bichos darem a mesma coisa enquanto nenhum dá outra.

## Base por tier do bicho

| Tier | Ruim | Normal | Incomum | Raro | Épico | Lendário |
| --- | --- | --- | --- | --- | --- | --- |
| Tier 1 | 70% | 25% | 5% | — | — | — |
| Tier 2 | 50% | 35% | 13% | 2% | — | — |
| Tier 3 (miniboss) | — | 40% | 40% | 18% | 2% | — |
| Boss | — | — | 40% | 40% | 18% | 2% |

Raridades do projeto (8): Ruim, Normal, Incomum, Raro, Épico, Lendário, Mítico, Único. Mítico e Único não entram na tabela base — são reservados para fontes especiais. Desde a v1.7.0, item único de fonte específica (só de um boss/masmorra, chance baixa) é a forma aprovada dessa reserva; a lista fica para o catálogo.

## Multiplicador por nível do mundo

O multiplicador incide sobre a chance de raridade maior:

| Nível do mundo | Multiplicador |
| --- | --- |
| 1 a 10 | ×1 |
| 11 a 20 | ×1,5 |
| 21 a 30 | ×2 |
| 31+ | ×3 |

## Multiplicador por distância do spawn

| Distância do spawn | Multiplicador |
| --- | --- |
| Perto | ×1 |
| Meio | ×1,5 |
| Longe | ×2 |

## Exemplo

Slime tier 1, mundo 5, perto do spawn: 5% de chance de Incomum. O mesmo slime, mundo 25, longe do spawn: 5% × 2 × 2 = 20% de chance de Incomum.

## O que a tabela não cobre (ainda)

- **Poção, material e preço fechados em docs v2.0.0** (poção em % do máximo, valores de material, preços e portal) — números na [taxonomia](taxonomia-de-itens.md#rodada-docs-v200-2026-12-05). Chance de queda de cada material segue na pauta.
- **Itens por inimigo** — cada bicho tem sua tabela de materiais em [Inimigos do Campo Inicial](../fases/inimigos-do-campo-inicial.md); os outros biomas entram bioma por bioma.

[Voltar a Itens](itens.md) · [Recompensas e saquinhos de loot](recompensas-de-combate.md) · [Inimigos do Campo Inicial](../fases/inimigos-do-campo-inicial.md)

## Atualização docs v1.6.0 (2026-12-05)

- Poções: valores fixos da v1.6.0 substituídos em docs v1.8.0 por % do máximo com cooldown — ver [taxonomia de itens](taxonomia-de-itens.md). Receitas básicas de craft seguem lá. Quanto vale cada material e a chance de queda de cada material continuam em aberto.
- O catálogo inicial será **1 item por categoria, em todas as raridades**; preços e custo do item de portal vêm depois dele, em 3 faixas.
