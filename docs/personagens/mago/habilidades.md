---
estado: aprovado
versao-docs: v1.9.0
data-decisoes: 2026-12-05
---

# Habilidades do Mago

As 4 habilidades de combate e as opções de movimento do MVP, com custos e recargas aprovados (docs v1.1.0, conferidos na v1.9.0). Todas as de combate podem ser aprendidas e equipadas nos slots 1–9; movimento aprende as opções e equipa **uma por vez**, podendo ir no **X**. Cada melhoria custa 2 pontos e as duas de uma ativa se excluem. Especialização de habilidade fica fora do MVP, como proposta pós-MVP. [Árvore](arvore.md)

## Orbe Arcano

Explode no impacto e causa 250% do básico em dano mágico a cada alvo na área.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c1` | Orbe Arcano | 2 | 2 | 12 | 8 s |
| `c1-0` | Expansão | 4 | 2 | — | — |
| `c1-1` | Eco Arcano | 4 | 2 | — | — |

- **Expansão.** Aumenta o raio em 30%.
- **Eco Arcano.** Uma segunda explosão após uma pausa causa 80% do básico em dano mágico para quem estiver na área.

## Barreira Arcana

Proteção pessoal que absorve até 20% da vida máxima durante 3 s.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c2` | Barreira Arcana | 15 | 2 | 10 | 12 s |
| `c2-0` | Barreira Densa | 17 | 2 | — | — |
| `c2-1` | Barreira Ágil | 17 | 2 | — | — |

- **Barreira Densa.** Absorve até 30% da vida máxima.
- **Barreira Ágil.** Reduz a recarga da habilidade em 25%.

## Selo de Contenção

Área por 3 s que reduz em 25% o movimento de inimigos dentro dela.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c3` | Selo de Contenção | 25 | 2 | 8 | 10 s |
| `c3-0` | Selo Amplo | 27 | 2 | — | — |
| `c3-1` | Selo Firme | 27 | 2 | — | — |

- **Selo Amplo.** Aumenta o raio em 30%.
- **Selo Firme.** A redução de movimento sobe para 40%.

## Marca Arcana

Projéteis básicos do próprio Mago ganham +25% de dano contra o alvo marcado por 4 s.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `c4` | Marca Arcana | 35 | 2 | 8 | 12 s |
| `c4-0` | Marca Duradoura | 37 | 2 | — | — |
| `c4-1` | Marca Precisa | 37 | 2 | — | — |

- **Marca Duradoura.** A duração sobe para 6 s.
- **Marca Precisa.** O bônus dos primeiros dois projéteis sobe para +45% durante a marca.

## Teleporte

Reposiciona o próprio Mago. Só uma ativa de movimento fica equipada por vez, podendo ir no X.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `m1` | Teleporte | 5 | 2 | 6 | 6 s |
| `m1-0` | Salto Longo | 7 | 2 | — | — |
| `m1-1` | Salto Ágil | 7 | 2 | — | — |

- **Salto Longo.** +20% de distância do Teleporte.
- **Salto Ágil.** −15% de recarga do Teleporte.

## Magia de velocidade

Aumenta a velocidade do Mago ou de um aliado conforme a mira, por 3 s. Só uma ativa de movimento fica equipada por vez, podendo ir no X.

| ID | Nó | Nível | Pontos | Mana | Recarga |
| --- | --- | --- | --- | --- | --- |
| `m2` | Magia de velocidade | 5 | 2 | 6 | 8 s |
| `m2-0` | Ritmo Duradouro | 7 | 2 | — | — |
| `m2-1` | Ritmo Intenso | 7 | 2 | — | — |

- **Ritmo Duradouro.** +25% de duração da Magia de velocidade.
- **Ritmo Intenso.** O bônus de movimento sobe para +35%.

[Árvore](arvore.md) · [Passivos](nos.md) · [Ficha técnica](ficha.md)
