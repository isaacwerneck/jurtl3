---
estado: aprovado
versao-docs: v1.9.0
data-decisoes: 2026-12-05
---

# Habilidades do Cavaleiro

As 4 habilidades de combate e as opções de movimento do MVP, com custos e recargas aprovados (docs v1.1.0, conferidos na v1.9.0). Todas as de combate podem ser aprendidas e equipadas nos slots 1–9; movimento aprende as opções e equipa **uma por vez**, podendo ir no **X**. Cada melhoria custa 2 pontos e as duas de uma ativa se excluem. Especialização de habilidade fica fora do MVP, como proposta pós-MVP. [Árvore](arvore.md)

## Guarda e Réplica

Guarda de 1 s que reduz em 40% o primeiro dano recebido; a próxima onda básica em até 3 s ganha +55% de dano.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c1` | Guarda e Réplica | 2 | 2 | 8 | 7 s |
| `c1-0` | Guarda Firme | 4 | 2 | — | — |
| `c1-1` | Réplica Forte | 4 | 2 | — | — |

- **Guarda Firme.** A redução sobe para 55%.
- **Réplica Forte.** O bônus da próxima onda sobe para +110%.

## Estocada Perfurante

Onda estreita que atravessa até três inimigos, com 185% do básico em dano físico a cada um.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c2` | Estocada Perfurante | 15 | 2 | 10 | 5 s |
| `c2-0` | Ponta Focada | 17 | 2 | — | — |
| `c2-1` | Linha Longa | 17 | 2 | — | — |

- **Ponta Focada.** Causa 240% do básico e para no primeiro alvo.
- **Linha Longa.** Mantém 185% do básico e atravessa até quatro alvos.

## Desafio

Até três alvos passam a priorizar o Cavaleiro por 2 s. Funciona em comuns, minibosses e chefes.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c3` | Desafio | 25 | 2 | 8 | 10 s |
| `c3-0` | Duelo | 27 | 2 | — | — |
| `c3-1` | Chamado da Guarda | 27 | 2 | — | — |

- **Duelo.** Prioriza um alvo e concede +35% de dano às próximas duas ondas básicas contra ele durante o efeito.
- **Chamado da Guarda.** Até quatro alvos priorizam o Cavaleiro por 3 s.

## Giro de Ondas

Gira por 2 s emitindo ondas em volta; cada alvo na área pode receber quatro pulsos de 100% do básico. Pode se mover durante o giro.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c4` | Giro de Ondas | 35 | 2 | 12 | 8 s |
| `c4-0` | Giro Amplo | 37 | 2 | — | — |
| `c4-1` | Giro Cerrado | 37 | 2 | — | — |

- **Giro Amplo.** Aumenta o raio em 25%.
- **Giro Cerrado.** Cada pulso causa 115% do básico, com raio 20% menor.

## Arrancada Curta

Dash rápido na direção escolhida, o deslocamento mais longo das opções. Só uma ativa de movimento fica equipada por vez, podendo ir no X.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `m1` | Arrancada Curta | 5 | 2 | 6 | 6 s |
| `m1-0` | Arrancada Longa | 7 | 2 | — | — |
| `m1-1` | Arrancada Ágil | 7 | 2 | — | — |

- **Arrancada Longa.** +20% de distância da Arrancada.
- **Arrancada Ágil.** −15% de recarga da Arrancada.

## Passo Lateral

Deslocamento menor para o lado, mantendo a mira. Só uma ativa de movimento fica equipada por vez, podendo ir no X.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `m2` | Passo Lateral | 5 | 2 | 4 | 5 s |
| `m2-0` | Passo Amplo | 7 | 2 | — | — |
| `m2-1` | Passo Ágil | 7 | 2 | — | — |

- **Passo Amplo.** +20% de distância do Passo Lateral.
- **Passo Ágil.** −15% de recarga do Passo Lateral.

## Avanço em Guarda

Avanço curto e mais lento para frente, com redução de dano durante o movimento. Só uma ativa de movimento fica equipada por vez, podendo ir no X.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `m3` | Avanço em Guarda | 5 | 2 | 6 | 8 s |
| `m3-0` | Avanço Longo | 7 | 2 | — | — |
| `m3-1` | Avanço Ágil | 7 | 2 | — | — |

- **Avanço Longo.** +20% de distância do Avanço em Guarda.
- **Avanço Ágil.** −15% de recarga do Avanço em Guarda.

[Árvore](arvore.md) · [Passivos](nos.md) · [Ficha técnica](ficha.md)
