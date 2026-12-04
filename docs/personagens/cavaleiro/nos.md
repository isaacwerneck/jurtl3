---
estado: proposta de balanceamento
---

# Catálogo de nós do Cavaleiro

Os 45 passivos abaixo correspondem às posições do visualizador. Os benefícios são valores iniciais para teste. As melhorias exclusivas e os 12 nós de especialização de habilidades estão em [Habilidades](habilidades.md). As regras de acúmulo ficam no [sistema compartilhado](../sistema-de-classes.md#aplicação-dos-bônus-da-árvore).

## Raízes
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `raiz-poder` | Dano físico | 1 | 1 | — | +3% de dano físico |
| `raiz-guarda` | Defesa física | 1 | 1 | — | −3% de dano físico recebido |

## Poder
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p0-base` | Dano de espada | 1 | 1 | `raiz-poder` | +3% de dano com espadas |
| `p0-esq` | Onda da espada reforçada | 1 | 1 | `p0-base` | +4% de dano da onda do básico da espada |
| `p0-dir` | Golpe preciso | 1 | 1 | `p0-base` | +3 pontos percentuais de chance crítica no básico da espada |
| `p0-a` | Espada de uma mão | 10 | 1 | `p0-esq` | +4% de dano com espada de uma mão |
| `p0-b` | Pressão de duelo | 10 | 2 | `p0-esq` | +5% de dano físico de ações de alvo único |
| `p0-c` | Espada de duas mãos | 10 | 1 | `p0-dir` | +5% de dano com espada de duas mãos |
| `p0-a2` | Onda longa | 20 | 1 | `p0-a` | +6% de alcance da onda do básico |
| `p0-b2` | Duelo prolongado | 20 | 1 | `p0-b` | +4% de dano físico de ações de alvo único |
| `p0-c2` | Golpe amplo | 20 | 2 | `p0-c` | +6% de largura da onda do pesado |
| `p0-a3` | Maestria de uma mão | 30 | 2 | `p0-a2` | +6% de dano com espada de uma mão |
| `p0-c3` | Maestria de duas mãos | 40 | 1 | `p0-c2` | +5% de dano com espada de duas mãos |

## Mobilidade
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p1-base` | Passo de combate | 1 | 1 | `raiz-poder` | +3% de velocidade de movimento |
| `p1-esq` | Fôlego de batalha | 1 | 1 | `p1-base` | +4% de vida máxima |
| `p1-dir` | Posicionamento | 1 | 1 | `p1-base` | −4% de recuperação do básico da espada |
| `p1-a` | Arranque veloz | 10 | 1 | `p1-esq` | +5% de distância da Arrancada Curta ou do Passo Lateral |
| `p1-b` | Mobilidade com espada | 10 | 2 | `p1-esq` | −6% de recarga da ativa de movimento equipada |
| `p1-c` | Recuperação em movimento | 10 | 1 | `p1-dir` | +8% de regeneração de mana enquanto se move |
| `p1-a2` | Passagem segura | 20 | 1 | `p1-a` | −4% de dano recebido nos 2 s após usar a ativa de movimento |
| `p1-b2` | Ataque em deslocamento | 20 | 1 | `p1-b` | +4% de dano da primeira onda básica que acertar nos 2 s após usar a ativa de movimento |
| `p1-c2` | Reflexos | 20 | 2 | `p1-c` | +6% de velocidade de movimento nos 2 s após usar a ativa de movimento |
| `p1-a3` | Mobilidade sustentada | 30 | 2 | `p1-a2` | −6% de custo de mana da ativa de movimento equipada |
| `p1-c3` | Retirada rápida | 40 | 1 | `p1-c2` | +5% de velocidade de movimento fora de combate |

## Proteção
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p2-base` | Vida máxima | 1 | 1 | `raiz-guarda` | +4% de vida máxima |
| `p2-esq` | Defesa física reforçada | 1 | 1 | `p2-base` | −4% de dano físico recebido |
| `p2-dir` | Defesa física | 1 | 1 | `p2-base` | −3% de dano físico recebido |
| `p2-a` | Absorção com escudo | 10 | 1 | `p2-esq` | −4% de dano físico recebido com escudo equipado |
| `p2-b` | Guarda pessoal | 10 | 2 | `p2-esq` | −4% de dano recebido enquanto estiver abaixo de 35% de vida |
| `p2-c` | Guarda de aliados | 10 | 1 | `p2-dir` | −4% de dano físico recebido enquanto um inimigo sob seu Desafio estiver priorizando você |
| `p2-a2` | Escudo reforçado | 20 | 1 | `p2-a` | −4% de dano físico recebido com escudo equipado |
| `p2-b2` | Resistência física | 20 | 1 | `p2-b` | +4% de vida máxima |
| `p2-c2` | Proteção sustentada | 20 | 2 | `p2-c` | −6% de dano físico recebido nos 2 s após sofrer um acerto com escudo equipado |
| `p2-a3` | Escudo de emergência | 30 | 1 | `p2-a2` | −4% de dano recebido com escudo equipado enquanto estiver abaixo de 35% de vida |
| `p2-c3` | Guarda de grupo | 40 | 1 | `p2-c2` | −4% de dano físico recebido quando houver aliado vivo a até 4 u |

## Especialização
| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `p3-base` | Vida máxima | 1 | 1 | `raiz-guarda` | +4% de vida máxima |
| `p3-esq` | Pressão em área | 1 | 1 | `p3-base` | +3% de dano físico de ações em área ou perfurantes |
| `p3-dir` | Foco em alvo único | 1 | 1 | `p3-base` | +3% de dano físico de ações de alvo único |
| `p3-a` | Controle de grupos | 10 | 1 | `p3-esq` | +5% de duração das provocações do Cavaleiro |
| `p3-b` | Ondas em cadeia | 10 | 2 | `p3-esq` | +6% de alcance das ondas que podem atravessar alvos |
| `p3-c` | Pressão contínua | 10 | 1 | `p3-dir` | Recupera 2% da mana máxima ao acertar um pesado da espada, uma vez por golpe e no máximo uma vez a cada 5 s |
| `p3-a2` | Presença em combate | 20 | 1 | `p3-a` | −4% de dano recebido nos 2 s após aplicar provocação com sucesso |
| `p3-b2` | Pressão concentrada | 20 | 1 | `p3-b` | +4% de dano físico de ações de alvo único |
| `p3-c2` | Onda precisa | 20 | 2 | `p3-c` | +3 pontos percentuais de chance crítica nos acertos diretos das ondas da espada |
| `p3-a3` | Domínio de área | 30 | 1 | `p3-a2` | +5% de raio de efeitos físicos circulares |

[Árvore](arvore.md) · [Ficha técnica](ficha.md)
