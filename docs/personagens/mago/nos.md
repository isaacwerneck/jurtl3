---
estado: proposta de balanceamento
---

# Catálogo de nós do Mago

Os 45 passivos abaixo correspondem às posições do visualizador. Os benefícios são valores iniciais para teste. As melhorias exclusivas e os 12 nós de especialização de habilidades estão em [Habilidades](habilidades.md). As regras de acúmulo ficam no [sistema compartilhado](../sistema-de-classes.md#aplicação-dos-bônus-da-árvore).

## Raízes
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `raiz-poder` | Dano mágico | 1 | 1 | — | +3% de dano mágico |
| `raiz-guarda` | Mana máxima | 1 | 1 | — | +5% de mana máxima |

## Poder
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p0-base` | Dano de varinha | 1 | 1 | `raiz-poder` | +3% de dano com varinha |
| `p0-esq` | Projéteis de varinha reforçados | 1 | 1 | `p0-base` | +5% de dano do básico de varinha |
| `p0-dir` | Foco de conjuração | 1 | 1 | `p0-base` | −4% de carga do pesado de varinha |
| `p0-a` | Alcance arcano | 10 | 1 | `p0-esq` | +6% de alcance do básico e do pesado de varinha |
| `p0-b` | Pressão arcana | 10 | 2 | `p0-esq` | +6% de dano mágico nos 3 s após acertar um pesado de varinha |
| `p0-c` | Mana ao atacar | 10 | 1 | `p0-dir` | Recupera 2% da mana máxima ao acertar um pesado de varinha, uma vez por conjuração e no máximo uma vez a cada 5 s |
| `p0-a2` | Potência de área | 20 | 1 | `p0-a` | +4% de dano mágico de ataques em área |
| `p0-b2` | Conjuração precisa | 20 | 1 | `p0-b` | +3 pontos percentuais de chance crítica do básico e do pesado de varinha |
| `p0-c2` | Reserva ofensiva | 20 | 2 | `p0-c` | +8% de mana máxima |
| `p0-a3` | Impacto arcano | 30 | 2 | `p0-a2` | +6% de dano do pesado de varinha |
| `p0-c3` | Fluxo de conjuração | 40 | 1 | `p0-c2` | −6% de carga do pesado de varinha |

## Mobilidade
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p1-base` | Regeneração de mana | 1 | 1 | `raiz-poder` | +8% de regeneração de mana |
| `p1-esq` | Impulso arcano | 1 | 1 | `p1-base` | +3% de velocidade de movimento |
| `p1-dir` | Fôlego de conjuração | 1 | 1 | `p1-base` | +4% de mana máxima |
| `p1-a` | Passagem veloz | 10 | 1 | `p1-esq` | +4% de velocidade de movimento fora de combate |
| `p1-b` | Mobilidade de combate | 10 | 2 | `p1-esq` | −6% de recarga da ativa de movimento equipada |
| `p1-c` | Recuperação em movimento | 10 | 1 | `p1-dir` | +8% de regeneração de mana enquanto se move |
| `p1-a2` | Passagem segura | 20 | 1 | `p1-a` | −4% de dano físico recebido nos 2 s após usar a ativa de movimento |
| `p1-b2` | Ritmo de combate | 20 | 1 | `p1-b` | −4% de recuperação do básico de varinha |
| `p1-c2` | Reflexos arcanos | 20 | 2 | `p1-c` | +6% de velocidade de movimento nos 2 s após usar a ativa de movimento |
| `p1-a3` | Salto preciso | 30 | 2 | `p1-a2` | +6% de distância do Teleporte. Com Magia de velocidade, +6% de duração |
| `p1-c3` | Travessia arcana | 40 | 1 | `p1-c2` | −5% de custo de mana da ativa de movimento equipada |

## Proteção
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p2-base` | Vida máxima | 1 | 1 | `raiz-guarda` | +4% de vida máxima |
| `p2-esq` | Defesa mágica | 1 | 1 | `p2-base` | −4% de dano mágico recebido |
| `p2-dir` | Reserva maior de mana | 1 | 1 | `p2-base` | +4% de mana máxima |
| `p2-a` | Barreira pessoal | 10 | 1 | `p2-esq` | +6% de capacidade de absorção de barreiras próprias |
| `p2-b` | Defesa em área | 10 | 2 | `p2-esq` | −5% de dano mágico recebido de golpes em área |
| `p2-c` | Reserva defensiva | 10 | 1 | `p2-dir` | +6% de regeneração de mana enquanto estiver abaixo de 50% de vida |
| `p2-a2` | Barreira reforçada | 20 | 1 | `p2-a` | +4% de duração das barreiras próprias |
| `p2-b2` | Resistência arcana | 20 | 1 | `p2-b` | −4% de dano mágico recebido |
| `p2-c2` | Proteção sustentada | 20 | 2 | `p2-c` | −6% de dano mágico recebido enquanto uma barreira própria estiver ativa |
| `p2-a3` | Guarda de emergência | 30 | 1 | `p2-a2` | −4% de dano recebido enquanto estiver abaixo de 35% de vida |
| `p2-c3` | Reserva profunda | 40 | 1 | `p2-c2` | +5% de mana máxima |

## Especialização
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p3-base` | Mana máxima | 1 | 1 | `raiz-guarda` | +4% de mana máxima |
| `p3-esq` | Foco de área | 1 | 1 | `p3-base` | +3% de raio de efeitos mágicos circulares |
| `p3-dir` | Foco em alvo único | 1 | 1 | `p3-base` | +3% de dano mágico de ações de alvo único |
| `p3-a` | Controle prolongado | 10 | 1 | `p3-esq` | +5% de duração das lentidões que o Mago aplica |
| `p3-b` | Área ampliada | 10 | 2 | `p3-esq` | +6% de raio de efeitos mágicos circulares |
| `p3-c` | Marca persistente | 10 | 1 | `p3-dir` | +3% de duração de efeitos que amplificam o dano dos próprios ataques |
| `p3-a2` | Pressão de controle | 20 | 1 | `p3-a` | +4% de dano mágico contra alvos sob lentidão |
| `p3-b2` | Magia concentrada | 20 | 1 | `p3-b` | +4% de dano mágico de ações de alvo único |
| `p3-c2` | Precisão arcana | 20 | 2 | `p3-c` | +3 pontos percentuais de chance crítica em golpes mágicos diretos |
| `p3-a3` | Domínio de área | 30 | 1 | `p3-a2` | +5% de raio de efeitos mágicos circulares |

[Árvore](arvore.md) · [Ficha técnica](ficha.md)
