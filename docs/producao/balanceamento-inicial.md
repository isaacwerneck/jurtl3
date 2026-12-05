---
estado: aprovado
---

# Balanceamento inicial das classes

Esta base serve para comparar [Mago](../personagens/mago.md) e [Cavaleiro](../personagens/cavaleiro.md) no nível 1 com as armas iniciais de raridade Ruim. Cada classe tem 20 pontos base, distribuídos de forma diferente. Os pontos ganhos ao subir de nível seguem o [sistema de evolução](../personagens/sistema-de-classes.md).

| Classe | Força | Inteligência | Agilidade | Vitalidade | Destreza | Total base | Vida | Mana |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mago | 2 | 7 | 4 | 4 | 3 | 20 | 80 | 60 |
| Cavaleiro | 7 | 2 | 4 | 5 | 2 | 20 | 90 | 40 |

A referência de vida é `40 + 10 × Vitalidade`. A reserva de mana é própria de cada classe. A referência de dano do nível 1 é 10, com fator de equipamento 100% para as duas armas iniciais. Na base aprovada, 7 pontos de Inteligência ou de Força dão **+21%** ao dano do respectivo tipo. Os valores da tabela incluem esse bônus e usam proficiência inicial de 0% apenas como referência da conta. A [escala percentual](../mecanicas/dano-e-defesas.md#escala-percentual) também considera o nível atual, a arma e seus bônus de família.

## Ataques de nível 1

O ciclo inteiro inclui carga, execução e recuperação. Nesta referência, o básico tem custo zero e os pesados gastam mana. O DPS abaixo considera um alvo e acertos regulares.

| Classe e ataque | Coeficiente sobre a referência do nível | Dano regular de nível 1 | Ciclo | Mana por uso | DPS enquanto repete |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mago, básico | 80% | 9,68 | 0,50 s | 0 | 19,36 |
| Mago, pesado | 210% | 25,41 | 0,95 s | 12 | 26,75 |
| Cavaleiro, básico | 90% | 10,89 | 0,55 s | 0 | 19,80 |
| Cavaleiro, pesado | 220% | 26,62 | 1,00 s | 10 | 26,62 |

O DPS do pesado descreve o trecho em que há mana para repetir o ataque. Em uma janela de 10 segundos, com mana cheia, regeneração pausada e todos os golpes acertando, o cenário fica assim. Só contam ataques cujo ciclo completo cabe na janela.

| Classe | Só básicos | Pesados até acabar a mana, seguidos de básicos | Ganho na janela |
| --- | --- | --- | ---: |
| Mago | 20 básicos, 19,36 DPS | 5 pesados + 10 básicos, 22,39 DPS | 15,6% |
| Cavaleiro | 18 básicos, 19,60 DPS | 4 pesados + 10 básicos, 21,54 DPS | 9,9% |

## DPS total por rotação

O orçamento compara o dano dos básicos, dos pesados e da habilidade na **mesma janela de 8 s**. Ações ocupam tempo e compartilham a reserva de mana. Os números aplicam os valores aprovados de nível 1 como escala de referência para os coeficientes. Orbe e Giro entram na rotação somente depois de desbloqueados. A conta usa um alvo, acertos regulares, mana inicial cheia, regeneração pausada e uma execução da habilidade base, com todos os ciclos dentro da janela.

| Classe | Básicos e pesados | Habilidade base | Tempo ocupado | Mana total | Dano total | DPS total |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Mago | 10 básicos e 2 pesados | Orbe de **250% do básico**, ocupa 0,75 s e custa 12 mana | 7,65 s | 36 | 171,82 | **21,48** |
| Cavaleiro | 7 básicos e 2 pesados | Giro de **4 × 100% do básico**, ocupa 2 s e custa 12 mana | 7,85 s | 32 | 173,03 | **21,63** |

A diferença desse cenário é de cerca de **0,7% por alvo**. O Mago concentra dano numa explosão. O Cavaleiro precisa manter o alvo na área para acertar os quatro pulsos. A comparação usa uma janela curta. As próximas rotações devem aplicar também as condições de DPS sustentado da [regra de DPS entre classes](../mecanicas/dano-e-defesas.md#regra-de-dps-entre-classes).

## Custos, recargas, crítico e regeneração — donos dos números

Para não duplicar número em dois lugares: custos e recargas das habilidades e da movimentação moram nas fichas de [Mago](../personagens/mago.md) e [Cavaleiro](../personagens/cavaleiro.md); crítico e regeneração moram em [Dano e defesas](../mecanicas/dano-e-defesas.md). Esta nota guarda só a comparação de DPS do nível 1. A consolidação do jogo inteiro está na [tese de balanceamento geral](balanceamento-geral.md).

## Âncora do catálogo

O básico de uma arma Ruim no nível 1 fica perto de **20 DPS por alvo**. As curvas de equipamentos por raridade e de inimigos por nível partem dessa referência depois de definir [tipos de dano e defesas](../mecanicas/dano-e-defesas.md). O Cavaleiro calcula seus ataques pelo acerto da onda da espada.

[Voltar à produção](producao.md) · [Perguntas do Cavaleiro](perguntas-cavaleiro.md)
