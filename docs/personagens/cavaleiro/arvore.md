---
estado: estrutura aprovada, especializações em revisão
---

# Árvore do Cavaleiro

As duas raízes são **Dano físico** e **Defesa física**. Cada uma custa 1 ponto. O primeiro investimento abre dois caminhos, e é possível comprar a outra raiz depois para misturar os ramos.

| Caminho | Primeira compra | Especialidade |
| --- | --- | --- |
| Poder | Dano de espada | Espadas de uma ou duas mãos, ondas e duelo. |
| Mobilidade | Passo de combate | Deslocamento, janelas após o movimento e Arrancada Curta. |
| Proteção | Vida máxima | Vida, defesa física e escudos. |
| Especialização | Vida máxima | Duelo, área, provocações e Passo Lateral. |

O [catálogo](nos.md) lista os 45 passivos com ID, pré-requisito, nível, custo e benefício. O [visualizador](../../../relatorio-visual/index.html) mostra o caminho que cada compra abre e os valores propostos dos passivos.

## Habilidades no caminho

| ID | Habilidade | Nível | Pontos | Pré-requisito |
| --- | --- | --- | --- | --- |
| `c1` | Guarda e Réplica | 3 | 2 | `raiz-poder` |
| `c2` | Estocada Perfurante | 15 | 2 | `p2-base` |
| `c3` | Desafio | 25 | 2 | `c1` |
| `c4` | Giro de Ondas | 35 | 2 | `c2` |
| `m1` | Arrancada Curta | 5 | 2 | `p1-base` |
| `m2` | Passo Lateral | 5 | 2 | `p3-base` |

Cada ativa tem duas melhorias exclusivas de 2 pontos. As [especificações](habilidades.md) também propõem um ramal com **Especialização I → Especialização II** para cada ativa. O primeiro nó reforça um aspecto da habilidade, e o segundo exige o primeiro e uma das melhorias escolhidas. Exemplos desta classe são alongar a guarda, acelerar a onda da Estocada ou reduzir o custo do Giro.

Na proposta, até **12 dos 50 pontos** podem ser gastos nesses ramais. Isso permite completar até duas especializações, com espaço para um primeiro nó adicional. A árvore do visualizador já simula os passivos, as habilidades e as melhorias exclusivas. O ramal de especialização está especificado para revisão.

[Ficha técnica](ficha.md) · [Progressão compartilhada](../sistema-de-classes.md#especialização-de-habilidades)
