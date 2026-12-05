---
estado: aprovado
versao-docs: v1.6.0
data-decisoes: 2026-12-04
---

# Controles e combate

| Entrada | Ação |
| --- | --- |
| WASD | Mover o personagem. |
| Mouse | Mirar. |
| Clique esquerdo | Executar o ataque básico da arma em uso. |
| Clique direito | Executar o ataque pesado da arma em uso. |
| 1 a 9 | Acionar as habilidades e itens equipados. |
| X | Acionar a habilidade de movimentação equipada. |
| Q e E | Girar a câmera. A câmera tem zoom ajustável. |
| Clique em item utilizável no inventário | Usar o item pelo inventário, que fica visível no canto da tela. |

> **Decisão docs v1.0.0 (2026-12-04, MVP):** todas as habilidades adquiridas podem ficar equipadas juntas, nos slots de 1 a 9. Há um mini-inventário para ver as habilidades, equipá-las e equipar itens nos slots de 1 a 9. A habilidade de movimentação é a exceção: só uma pode ficar equipada por vez, no X, e pode ser trocada.

**Atalhos de poção propostos.** H para vida, J para mana e G para buff. A seleção de poção quando houver mais de uma opção ainda precisa de regra.

## Ataques, armas e combos

O ataque básico e o pesado variam com a arma. Combos podem ser desbloqueados na árvore e encadear os dois, como **básico → básico → pesado**. Cada arma pode ter sequências e resultados próprios. Alguns itens podem oferecer uma habilidade adicional com um comando dedicado a definir. Veja as [famílias propostas](../armas/armas-e-equipamentos.md#famílias-de-armas).

## Ataque pesado e balanceamento

O pesado sempre tem tempo de carga, gasta mana e causa mais dano por golpe que o básico da mesma arma. O jogador procura uma abertura para carregar e decide se vale gastar mana naquele momento.

O maior dano por golpe e, no caso da onda do Cavaleiro, a área dão valor ao gasto de mana. O tempo de carga e a repetição do pesado entram na comparação da rotação inteira. [Regra de DPS](dano-e-defesas.md#regra-de-dps-entre-classes) · [Referência numérica](../producao/balanceamento-inicial.md)

## Esquiva e recursos

A esquiva comum vem do posicionamento com WASD. A proposta dá a cada classe duas ou três habilidades de movimentação para escolher uma, como teleporte ou aumento de velocidade para o Mago. No Cavaleiro, as três opções entram — Arrancada Curta, Passo Lateral e Avanço em Guarda — e só uma fica equipada por vez.

Os pesados e as habilidades usam mana. O Mago tem uma reserva maior que a do Cavaleiro. Custos e recargas das habilidades e de movimentação estão fechados no [balanceamento inicial](../producao/balanceamento-inicial.md#custos-e-recargas-das-habilidades--docs-v110-2026-12-05-mvp). A regeneração de vida e mana só acontece fora de combate. [Regeneração](../mecanicas/dano-e-defesas.md#regeneração-fora-de-combate) · [Sistema de classes](../personagens/sistema-de-classes.md)

[Voltar a Mecânicas](mecanicas.md)
