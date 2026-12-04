---
estado: habilidades-base aprovadas, parâmetros e especializações em revisão
---

# Habilidades do Mago

A seleção das seis habilidades é a base aprovada desta versão. As melhorias existentes foram preservadas como escolhas. Medidas de alcance, tempos ainda em aberto, parâmetros de movimento, melhorias numéricas de movimento e todos os nós de especialização são propostas de teste. Consulte a [árvore](arvore.md) para os pré-requisitos de compra das ativas e o [sistema de classes](../sistema-de-classes.md#especialização-de-habilidades) para o orçamento e as regras de uso.

| ID | Ativa | Nível | Pontos | Mana | Recarga (s) | Preparo / ação (s) |
| --- | --- | --- | --- | --- | --- | --- |
| `c1` | Orbe Arcano | 3 | 2 | 12 | 8 | 0,35 / 0,75 |
| `c2` | Barreira Arcana | 15 | 2 | 10 | 12 | 0,15 / 0,35 |
| `c3` | Selo de Contenção | 25 | 2 | 11 | 11 | 0,25 / 0,55 |
| `c4` | Marca Arcana | 35 | 2 | 9 | 10 | 0,15 / 0,35 |
| `m1` | Teleporte | 5 | 2 | 9 | 9 | 0,10 / 0,25 |
| `m2` | Magia de velocidade | 5 | 2 | 8 | 10 | 0,10 / 0,30 |

## Orbe Arcano

Projétil a 14 u/s com alcance de 12 u. Ao tocar o primeiro alvo ou o terreno, explode no ponto de contato. Raio de 2 u e 250% do básico em dano mágico por alvo. Se chegar ao fim do alcance, explode ali.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c1-0` | Expansão | 5 | 2 | `c1` | Aumenta o raio em 30%. |
| `c1-1` | Eco Arcano | 5 | 2 | `c1` | Uma segunda explosão no mesmo ponto, 0,40 s depois, causa 80% do básico em dano mágico por alvo. |
| `c1-e1` | Conjuração do Orbe | 5 | 2 | `c1` | −8% de preparo do Orbe. |
| `c1-e2` | Órbita rápida | 13 | 3 | `c1-e1` e uma das duas melhorias | +15% de velocidade do projétil do Orbe. |

## Barreira Arcana

Proteção pessoal por 3 s, com capacidade de 20% da vida máxima ao conjurar. Absorve dano físico e mágico após mitigação. Reaplicar substitui a barreira anterior.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c2-0` | Barreira Densa | 17 | 2 | `c2` | Eleva a capacidade para 30% da vida máxima. |
| `c2-1` | Barreira Ágil | 17 | 2 | `c2` | Reduz a recarga em 25%. |
| `c2-e1` | Véu persistente | 17 | 2 | `c2` | +10% de duração da Barreira. |
| `c2-e2` | Véu eficiente | 25 | 3 | `c2-e1` e uma das duas melhorias | −10% de mana da Barreira. |

## Selo de Contenção

Cria uma área de raio 2,2 u num ponto mirado a até 8 u, com linha de visão. Por 3 s, inimigos dentro dela têm movimento reduzido em 25%. A lentidão termina ao sair da área.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c3-0` | Selo Amplo | 27 | 2 | `c3` | Aumenta o raio em 30%. |
| `c3-1` | Selo Firme | 27 | 2 | `c3` | Eleva a lentidão para 40%. |
| `c3-e1` | Traçado rápido | 27 | 2 | `c3` | −10% de preparo do Selo. |
| `c3-e2` | Inscrição duradoura | 35 | 3 | `c3-e1` e uma das duas melhorias | +12% de duração da área do Selo. |

## Marca Arcana

Aplica uma marca de 4 s a um inimigo mirado a até 9 u, com linha de visão. Básicos do próprio Mago ganham +25% de dano contra esse alvo. Um alvo marcado por Mago. Reaplicar reinicia a duração.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c4-0` | Marca Duradoura | 37 | 2 | `c4` | A duração sobe para 6 s. |
| `c4-1` | Marca Precisa | 37 | 2 | `c4` | Os dois primeiros básicos que acertarem o alvo ganham +45% de dano no lugar de +25%. |
| `c4-e1` | Marca distante | 37 | 2 | `c4` | +10% de alcance de aplicação da Marca. |
| `c4-e2` | Marca eficiente | 45 | 3 | `c4-e1` e uma das duas melhorias | −12% de recarga da Marca. |

## Teleporte

Reposiciona o Mago até 5 u na direção da mira. Para no último espaço válido antes de uma barreira sólida. Pode atravessar zonas de chão entre origem e destino. A chegada fica exposta a efeitos locais.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `m1-0` | Salto Longo | 7 | 2 | `m1` | +20% de distância do Teleporte. |
| `m1-1` | Salto Ágil | 7 | 2 | `m1` | −15% de recarga do Teleporte. |
| `m1-e1` | Salto focado | 7 | 2 | `m1` | −10% de preparo do Teleporte. |
| `m1-e2` | Salto eficiente | 15 | 3 | `m1-e1` e uma das duas melhorias | −12% de mana do Teleporte. |

## Magia de velocidade

Dá +25% de velocidade de movimento por 2,5 s. Aplica ao aliado vivo sob a mira com linha de visão até 8 u. Sem alvo válido, aplica ao próprio Mago. Reaplicar renova o efeito.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `m2-0` | Ritmo Duradouro | 7 | 2 | `m2` | +25% de duração da Magia de velocidade. |
| `m2-1` | Ritmo Intenso | 7 | 2 | `m2` | O bônus de movimento sobe para +35%. |
| `m2-e1` | Ritmo distante | 7 | 2 | `m2` | +10% de alcance ao mirar um aliado. |
| `m2-e2` | Ritmo frequente | 15 | 3 | `m2-e1` e uma das duas melhorias | −10% de recarga da Magia de velocidade. |

[Árvore](arvore.md) · [Passivos](nos.md) · [Ficha técnica](ficha.md)
