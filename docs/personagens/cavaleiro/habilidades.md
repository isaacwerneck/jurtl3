---
estado: habilidades-base aprovadas, parâmetros e especializações em revisão
---

# Habilidades do Cavaleiro

A seleção das seis habilidades é a base aprovada desta versão. As melhorias existentes foram preservadas como escolhas. Medidas de alcance, tempos ainda em aberto, parâmetros de movimento, melhorias numéricas de movimento e todos os nós de especialização são propostas de teste. Consulte a [árvore](arvore.md) para os pré-requisitos de compra das ativas e o [sistema de classes](../sistema-de-classes.md#especialização-de-habilidades) para o orçamento e as regras de uso.

| ID | Ativa | Nível | Pontos | Mana | Recarga (s) | Preparo / ação (s) |
| --- | --- | --- | --- | --- | --- | --- |
| `c1` | Guarda e Réplica | 3 | 2 | 8 | 7 | 0 / 0,30 |
| `c2` | Estocada Perfurante | 15 | 2 | 10 | 5 | 0,20 / 0,50 |
| `c3` | Desafio | 25 | 2 | 8 | 10 | 0,15 / 0,35 |
| `c4` | Giro de Ondas | 35 | 2 | 12 | 8 | 0 / 2 |
| `m1` | Arrancada Curta | 5 | 2 | 7 | 8 | 0 / 0,25 |
| `m2` | Passo Lateral | 5 | 2 | 6 | 7 | 0 / 0,20 |

## Guarda e Réplica

Abre uma guarda por 1 s que reduz em 40% o primeiro golpe com dano recebido. A próxima onda básica emitida em até 3 s após reduzir um golpe ganha +55% de dano. A onda consome a réplica ao ser emitida, inclusive se errar.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c1-0` | Guarda Firme | 5 | 2 | `c1` | Eleva a redução do primeiro golpe para 55%. |
| `c1-1` | Réplica Forte | 5 | 2 | `c1` | Eleva o bônus de dano da onda para +110%. |
| `c1-e1` | Guarda paciente | 5 | 2 | `c1` | +12% de duração da janela de guarda. |
| `c1-e2` | Guarda eficiente | 13 | 3 | `c1-e1` e uma das duas melhorias | −10% de recarga da Guarda e Réplica. |

## Estocada Perfurante

Emite uma onda estreita com alcance de 9 u, largura de 0,8 u e velocidade de 16 u/s. Atravessa até três inimigos e causa 185% do básico em dano físico a cada um. Cada inimigo recebe no máximo um acerto por onda.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c2-0` | Ponta Focada | 17 | 2 | `c2` | Causa 240% do básico e para no primeiro alvo. |
| `c2-1` | Linha Longa | 17 | 2 | `c2` | Mantém 185% do básico e atravessa até quatro alvos. |
| `c2-e1` | Estocada pronta | 17 | 2 | `c2` | −10% de preparo da Estocada. |
| `c2-e2` | Onda veloz | 25 | 3 | `c2-e1` e uma das duas melhorias | +15% de velocidade da onda da Estocada. |

## Desafio

Provoca os três inimigos elegíveis mais próximos num cone de 60° e alcance de 7 u. Priorizam o Cavaleiro por 2 s. Funciona em comuns, minibosses e chefes nas ações que admitem escolha de alvo. Uma ação já iniciada conserva seu alvo. Com provocações concorrentes, vale a mais recente até expirar.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c3-0` | Duelo | 27 | 2 | `c3` | Provoca um alvo. As duas primeiras ondas básicas que acertarem esse alvo durante o efeito ganham +35% de dano. |
| `c3-1` | Chamado da Guarda | 27 | 2 | `c3` | Provoca até quatro alvos por 3 s. |
| `c3-e1` | Voz ampla | 27 | 2 | `c3` | +10% de largura angular do cone do Desafio. |
| `c3-e2` | Voz frequente | 35 | 3 | `c3-e1` e uma das duas melhorias | −10% de recarga do Desafio. |

## Giro de Ondas

Emite quatro pulsos de dano físico num raio de 2,2 u, aos 0,5, 1,0, 1,5 e 2,0 s. Cada pulso causa 100% do básico por alvo que estiver na área. O Cavaleiro pode andar e ocupa a janela de ação por 2 s.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `c4-0` | Giro Amplo | 37 | 2 | `c4` | +25% de raio do Giro. |
| `c4-1` | Giro Cerrado | 37 | 2 | `c4` | Cada pulso causa 115% do básico e o raio fica 20% menor. |
| `c4-e1` | Giro móvel | 37 | 2 | `c4` | +8% de velocidade de movimento enquanto o Giro estiver ativo. |
| `c4-e2` | Giro eficiente | 45 | 3 | `c4-e1` e uma das duas melhorias | −10% de mana do Giro de Ondas. |

## Arrancada Curta

Avança 4,5 u na direção de movimento, ou da mira quando não houver direção de movimento. Para no último ponto livre diante de sólidos. A mira continua sob controle do jogador. O Cavaleiro continua sujeito a golpes durante o deslocamento.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `m1-0` | Arrancada Longa | 7 | 2 | `m1` | +20% de distância da Arrancada. |
| `m1-1` | Arrancada Ágil | 7 | 2 | `m1` | −15% de recarga da Arrancada. |
| `m1-e1` | Arrancada veloz | 7 | 2 | `m1` | −10% de duração do deslocamento com a mesma distância. |
| `m1-e2` | Arrancada eficiente | 15 | 3 | `m1-e1` e uma das duas melhorias | −12% de mana da Arrancada. |

## Passo Lateral

Desloca 2,5 u perpendicularmente à mira, para o lado escolhido pela direção de movimento. Em caso de empate ou ausência de entrada, usa a direita. Mantém a mira, para diante de sólidos e permite receber golpes durante o trajeto.

| ID | Nó | Nível | Pontos | Requisito | Benefício |
| --- | --- | --- | --- | --- | --- |
| `m2-0` | Passo Amplo | 7 | 2 | `m2` | +20% de distância do Passo Lateral. |
| `m2-1` | Passo Ágil | 7 | 2 | `m2` | −15% de recarga do Passo Lateral. |
| `m2-e1` | Passo veloz | 7 | 2 | `m2` | −10% de duração do deslocamento com a mesma distância. |
| `m2-e2` | Passo eficiente | 15 | 3 | `m2-e1` e uma das duas melhorias | −12% de mana do Passo Lateral. |

**Candidato para uma revisão futura.** Avanço em Guarda propõe um avanço mais lento com mitigação durante o trajeto. O recorte atual usa Arrancada Curta e Passo Lateral.

[Árvore](arvore.md) · [Passivos](nos.md) · [Ficha técnica](ficha.md)
