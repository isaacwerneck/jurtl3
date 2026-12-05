---
estado: aprovado-mvp
versao-docs: v1.0.0
data-decisoes: 2026-12-04
---

# Cavaleiro

Classe-base que usa a espada para disparar ondas de dano físico. As escolhas na árvore podem puxar a build para duelista, protetor ou híbrido. O Cavaleiro começa com uma espada de uma mão de raridade **Ruim** e a recebe novamente ao renascer, com um pequeno ajuste de dano pelo nível restante.

> **Decisão docs v1.0.0 (2026-12-04, MVP):** as quatro habilidades e melhorias abaixo estão aprovadas como estão, para concluir o MVP o mais rápido possível. Depois haverá reconstrução e rework de tudo.

## Espada de uma mão

- **Básico.** Emite uma onda curta na direção da mira.
- **Pesado.** Golpe carregado que gasta mana e emite uma onda maior, cobrindo mais área e causando mais dano por golpe.

Todo o dano do ataque vem da onda, inclusive quando o inimigo estiver próximo do Cavaleiro. A animação da espada sinaliza o disparo. A carga, o dano e a mana seguem a [regra do pesado](../mecanicas/controles-e-combate.md#ataque-pesado-e-balanceamento).

## Quatro habilidades e melhorias aprovadas

Os coeficientes abaixo usam o dano regular de uma onda básica como referência e escalam junto com nível, arma, Força e proficiência. Cada habilidade tem duas melhorias alternativas. A escolha de uma exclui a outra naquela build. [Escala percentual](../mecanicas/dano-e-defesas.md#escala-percentual)

| Habilidade | Ação base | Melhoria A | Melhoria B | Mana / recarga |
| --- | --- | --- | --- | --- |
| **Guarda e Réplica** | Abre uma guarda de 1 s que reduz em 40% o primeiro dano recebido. Quando a guarda reduz um golpe, a próxima onda básica usada em até 3 s ganha **+55% de dano**. | **Guarda Firme.** A redução sobe para 55%. | **Réplica Forte.** O bônus da próxima onda sobe para **+110%**. | 8 / 7 s |
| **Estocada Perfurante** | Dispara uma onda estreita que atravessa até três inimigos. Cada acerto causa **185% do básico** em dano físico. | **Ponta Focada.** Causa **240% do básico** e para no primeiro alvo. | **Linha Longa.** Mantém **185% do básico** e atravessa até quatro alvos. | 10 / 5 s |
| **Desafio** | Envia um chamado na direção da mira. Até três alvos passam a priorizar o Cavaleiro por 2 s. Funciona em inimigos comuns, minibosses e chefes. | **Duelo.** Prioriza um alvo e concede **+35% de dano** às próximas duas ondas básicas contra ele durante o efeito. | **Chamado da Guarda.** Até quatro alvos priorizam o Cavaleiro por 3 s. | 8 / 10 s |
| **Giro de Ondas** | O Cavaleiro gira por **2 s**, emitindo ondas em volta dele. Cada alvo na área pode receber quatro pulsos de **100% do básico** em dano físico. O Cavaleiro pode se mover durante o giro. O giro ocupa a janela de ataque. | **Giro Amplo.** Aumenta o raio em 25%. | **Giro Cerrado.** Cada pulso causa **115% do básico**, com raio 20% menor. | 12 / 8 s |

**Primeiro desbloqueio aprovado: Guarda e Réplica.** Réplica Forte, Ponta Focada e Duelo dão opções de duelista. Guarda Firme e Chamado da Guarda ajudam a proteger o grupo e permitem assumir a atenção de um chefe. Giro Amplo favorece grupos dispersos. Giro Cerrado concentra dano onde o Cavaleiro consegue manter os inimigos na área.

## Opções de movimentação

O jogador escolhe uma opção para equipar. As três propostas entram: Arrancada Curta, Passo Lateral e Avanço em Guarda. **Só uma pode ficar equipada por vez**, podendo ir no X e ser trocada.

| Opção | Como funciona | Quando usar |
| --- | --- | --- |
| **Arrancada curta** | Um dash rápido na direção escolhida. É o deslocamento mais longo das três opções. | Abrir distância de uma horda ou alcançar outra posição para atirar. |
| **Passo lateral** | Um deslocamento menor, para a esquerda ou direita em relação à mira. Você continua olhando e mirando para o mesmo lugar. | Sair da linha de um disparo reto sem perder a mira no inimigo. |
| **Avanço em guarda** | Um avanço curto e mais lento para frente, com redução de dano durante o movimento. A postura usa a arma equipada. | Atravessar um trecho sob pressão ou recuperar terreno enquanto aceita parte do dano. |

Distâncias, custos e recargas de movimento poderão ser definidos após escolher quais opções entram — as três já entraram, então esses números ficam para o balanceamento do MVP.

## Progressão e referência de dano

O Cavaleiro começa com os dois ataques da arma e adquire habilidades, combos e melhorias pela árvore. A quantidade de nós entre habilidades segue a mesma estrutura do Mago. Vida, dano com espadas de uma ou duas mãos e defesa com escudo são exemplos de nós específicos da classe.

A referência aprovada de nível 1 usa 90 de vida, 40 de mana e 7 de Força. Nessa condição, a espada causa 10,89 no básico e 26,62 no pesado antes de mitigação. O DPS do conjunto inclui as ondas da arma e o tempo ocupado pelo Giro de Ondas. [Balanceamento das duas classes](../producao/balanceamento-inicial.md#dps-total-por-rotação)

[Decisões do Cavaleiro](../producao/perguntas-cavaleiro.md)

[Sistema de classes](sistema-de-classes.md) · [Voltar a Personagens](personagens.md)
