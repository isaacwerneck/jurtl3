---
estado: aberta
---

# Rodada 2 — Combate, classes e progressão

A primeira rodada fechou o percurso entre hub, bioma, recompensa e retorno. Nesta rodada, o alvo é documentar **as duas classes, suas habilidades e a estrutura compartilhada da árvore**.

## Respostas registradas

- Atributos e árvore têm saldos separados. São três pontos de atributo e um de árvore por nível. As escolhas ficam fixas até usar o item de reset daquele saldo.
- A primeira versão da árvore vai até o nível 50 e o teto planejado do personagem é 100. O [padrão compartilhado](../personagens/sistema-de-classes.md#pontos-e-caminhos-da-árvore) propõe posições, custos e requisitos iguais para as classes.
- Força, Inteligência, Agilidade, Vitalidade e Destreza são os atributos iniciais. Mago e Cavaleiro têm valores base próprios. A Vitalidade aumenta a vida máxima e a Destreza aumenta chance e dano crítico.
- O Mago segue com as quatro habilidades da ficha e pesado carregado na varinha. Mago e Cavaleiro usam mana, com uma reserva maior para o Mago.
- A esquiva comum é pelo posicionamento. Cada classe escolhe uma habilidade de movimentação entre duas ou três opções. [Sistema de classes](../personagens/sistema-de-classes.md) · [Ficha do Mago](../personagens/mago.md)
- O Mago começa com a varinha simples. O Cavaleiro começa com espada de uma mão e pesado carregado de onda maior. As duas armas iniciais são de raridade Ruim. O pesado sempre exige carga e mana. O equilíbrio é medido pelo DPS em uma janela real de combate.
- As duas classes começam com os ataques da arma. O primeiro desbloqueio do Mago é Orbe Arcano. Combos também podem ser comprados na árvore, e encantamentos de equipamentos compatíveis podem acrescentar efeitos ativos ou passivos à build.
- Todas as classes atacam à distância. O Cavaleiro causa dano pela onda da espada e muda de papel conforme as melhorias escolhidas. Os trechos da árvore têm o mesmo número de nós entre classes, com efeitos específicos em cada ficha.
- As escolhas também diferenciam builds dentro do Mago. As subclasses ganham ramificações próprias depois. Dano, bônus e melhorias escalam em percentuais por nível, atributo e proficiência. O [DPS total](balanceamento-inicial.md#dps-total-por-rotação) compara a soma de básicos, pesados e habilidades.

## Para quando retomarmos

- A árvore ramificada e as seleções de habilidades abaixo estão aprovadas como base do primeiro recorte. O [Mago](../personagens/mago.md) e o [Cavaleiro](../personagens/cavaleiro.md) têm ficha técnica, árvore, catálogo passivo e habilidades em notas próprias.
- A próxima revisão compara os benefícios propostos, as melhorias e as especializações com investimento ofensivo equivalente. Medir a rotação, a mana gasta e a frequência com que a habilidade aplica seu efeito completo. [Cenários de balanceamento](balanceamento-inicial.md#cenários-para-rever-os-números-da-árvore)

## Primeira revisão das habilidades

A seleção e a ordem abaixo formam a base atual. Cada linha indica o ponto a revisar nos efeitos ou parâmetros da habilidade.

| Posição | [Mago](../personagens/mago.md) | [Cavaleiro](../personagens/cavaleiro.md) |
| --- | --- | --- |
| Nível 3 | **Orbe Arcano.** Ensina a atingir grupos cedo. Comparar a área maior de Expansão com a chance de acertar a segunda explosão de Eco Arcano. | **Guarda e Réplica.** Ensina a ler o golpe e responder com a onda básica. Verificar se Guarda Firme e Réplica Forte têm usos claros sem incentivar o jogador a tomar dano evitável. |
| Nível 15 | **Barreira Arcana.** Abre uma opção defensiva cedo. Comparar absorção por uso com a frequência de uso da recarga menor. | **Estocada Perfurante.** Abre uma opção de dano em linha. Comparar Ponta Focada contra um alvo com Linha Longa contra grupos alinhados. |
| Nível 25 | **Selo de Contenção.** Dá controle de espaço. Diferenciar a área maior do Selo Amplo da desaceleração mais forte do Selo Firme. | **Desafio.** Abre uma opção de proteção em grupo. Verificar quais ações de chefes podem mudar de alvo e se Duelo e Chamado da Guarda atendem bem ao jogo solo e em grupo. |
| Nível 35 | **Marca Arcana.** Recompensa acertar projéteis básicos sucessivos no alvo marcado. Comparar a janela longa com o bônus concentrado nos dois primeiros básicos. | **Giro de Ondas.** Dá dano em volta do Cavaleiro enquanto ocupa sua janela de ataque. Comparar Giro Amplo com Giro Cerrado em alvos que entram e saem da área. |
| Nível 5 · movimento | **Teleporte** ou **Magia de velocidade**. Para o Teleporte, testar alcance maior ou recarga menor. Para a Magia de velocidade, testar duração maior ou bônus de velocidade mais forte. Verificar o uso em aliados. | **Arrancada Curta** ou **Passo Lateral**. Para a Arrancada, testar alcance maior ou recarga menor. Para o Passo, testar deslocamento lateral maior ou recarga menor. Avaliar Avanço em Guarda como alternativa na escolha do segundo movimento. |

As melhorias de movimentação da tabela são ideias para revisão. Os valores, as recargas e os custos de mana continuam em aberto. A análise de dano deve incluir a primeira habilidade de cada classe quando ficar disponível. A rotação que usa Giro de Ondas pertence a um estágio posterior nessa ordem.

[Roadmap de design](roadmap.md) · [Voltar à produção](producao.md)
