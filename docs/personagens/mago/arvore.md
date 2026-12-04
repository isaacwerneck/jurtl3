---
estado: estrutura aprovada, especializações em revisão
---

# Árvore do Mago

As duas raízes são **Dano mágico** e **Mana máxima**. Cada uma custa 1 ponto. O primeiro investimento abre dois caminhos, e é possível comprar a outra raiz depois para misturar os ramos.

| Caminho | Primeira compra | Especialidade |
| --- | --- | --- |
| Poder | Dano de varinha | Varinha, dano e preparo. |
| Mobilidade | Regeneração de mana | Mana, deslocamento e Teleporte. |
| Proteção | Vida máxima | Vida, barreiras e defesa mágica. |
| Especialização | Mana máxima | Área, foco e controle ou aceleração de aliado. |

O [catálogo](nos.md) lista os 45 passivos com ID, pré-requisito, nível, custo e benefício. O [visualizador](../../../relatorio-visual/index.html) mostra o caminho que cada compra abre e os valores propostos dos passivos.

## Habilidades no caminho

| ID | Habilidade | Nível | Pontos | Pré-requisito |
| --- | --- | --- | --- | --- |
| `c1` | Orbe Arcano | 3 | 2 | `raiz-poder` |
| `c2` | Barreira Arcana | 15 | 2 | `p2-base` |
| `c3` | Selo de Contenção | 25 | 2 | `c1` |
| `c4` | Marca Arcana | 35 | 2 | `c2` |
| `m1` | Teleporte | 5 | 2 | `p1-base` |
| `m2` | Magia de velocidade | 5 | 2 | `p3-base` |

Cada ativa tem duas melhorias exclusivas de 2 pontos. As [especificações](habilidades.md) também propõem um ramal com **Especialização I → Especialização II** para cada ativa. O primeiro nó reforça um aspecto da habilidade, e o segundo exige o primeiro e uma das melhorias escolhidas. Exemplos desta classe são reduzir o preparo do Orbe, acelerar seu projétil ou favorecer a duração do Selo.

Na proposta, até **12 dos 50 pontos** podem ser gastos nesses ramais. Isso permite completar até duas especializações, com espaço para um primeiro nó adicional. A árvore do visualizador já simula os passivos, as habilidades e as melhorias exclusivas. O ramal de especialização está especificado para revisão.

[Ficha técnica](ficha.md) · [Progressão compartilhada](../sistema-de-classes.md#especialização-de-habilidades)
