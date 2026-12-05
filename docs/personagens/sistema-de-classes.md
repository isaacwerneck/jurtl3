---
estado: aprovado
versao-docs: v1.6.0
data-decisoes: 2026-12-05
---

# Sistema de classes e evolução

## Classes-base

O jogador começa com uma classe-base. As duas primeiras são **Mago** e **Cavaleiro**, cada um com árvore própria. Futuras especializações podem partir da classe-base. Necromante, Mago Elemental e Mago de Controle são exemplos de especialização do Mago.

**Criação com spin (docs v1.4.0, 2026-12-05, MVP).** Na criação do personagem, a raça e a classe são sorteadas numa roleta aleatória, cada uma com bônus / buffs e debuffs; o jogador começa com 3 spins para cada. O item de spin dá mais roletadas e não pode ser comprado — só dropa ou vem em pacotinho. As listas de raças e classes da roleta ficam para definir depois. [Criação de personagem](criacao-de-personagem.md)

Cada classe tem seus próprios valores base, uma árvore de habilidades e opções de movimentação. O avanço concede dois saldos separados. A arma equipada continua definindo o ataque básico e o pesado.

## Pontos e caminhos da árvore

- **3 pontos de atributo por nível ganho.** Podem ser distribuídos entre os atributos. Os valores base continuam próprios de cada classe.
- **1 ponto de árvore por nível, mais 1 ponto de árvore na criação.** O personagem começa com 1 ponto de árvore. Pode pagar nós passivos, habilidades ativas, combos ou melhorias. Um caminho pode passar por nós pequenos antes de chegar a uma habilidade. Capacidade de inventário, mana, velocidade e dano de uma família de armas são exemplos de nós menores.
- **Custos da árvore (docs v1.1.0, 2026-12-05, MVP).** Uma habilidade custa **2 pontos** e uma melhoria custa **2 pontos**. Cada nó obrigatório custa **1 ponto**.
- **Nós obrigatórios por trecho (docs v1.1.0, 2026-12-05, MVP).** Trechos mistos, mesma quantidade em todas as classes: **1, 3, 2, 4** — 10 nós obrigatórios no total até completar a primeira árvore. Com 1 ponto na criação e +1 por nível, a primeira habilidade (2 pontos) chega no nível 2 e sobram pontos para nós opcionais até o nível 40.
- **Nós específicos por classe.** O Mago pode ter mana, dano mágico, absorção de dano mágico, dano de fogo ou gelo e ganhos menores de vida. O Cavaleiro pode ter vida, dano com espada longa ou de uma mão e defesa com escudo.
- **Escolhas dentro das habilidades.** Uma habilidade pode abrir caminhos de melhoria alternativos. Algumas escolhas se excluem e dão origem a builds diferentes.
- **Estrutura compartilhada.** Todas as classes têm a mesma quantidade de nós até a primeira habilidade e a mesma quantidade em cada trecho correspondente entre habilidades. Um trecho pode ter tamanho diferente de outro. Os efeitos dos nós e as habilidades variam por classe. **Decisão docs v1.0.0 (2026-12-04): os números de nós por trecho ficam mistos — a quantidade é a mesma em todas as classes, trecho a trecho, e os conteúdos dos nós variam por classe. Decisão docs v1.1.0 (2026-12-05): os trechos têm 1, 3, 2 e 4 nós obrigatórios.**
- **Pré-requisitos dos nós (docs v1.3.0, 2026-12-05, MVP).** Cada nó pede só o nó anterior e o nível do trecho, sem item.
- **Perda de nível e trava da habilidade (docs v1.3.0, 2026-12-05, MVP).** Se o personagem perder nível e cair abaixo do nível do trecho, a habilidade **trava até recuperar o nível, sem perder o ponto**.

## Equipando habilidades

**Decisão docs v1.0.0 (2026-12-04, MVP):** todas as habilidades adquiridas podem ficar equipadas juntas, nos slots de **1 a 9**. Há um mini-inventário para ver as habilidades, equipá-las e equipar itens nos slots de 1 a 9.

A habilidade de movimentação é a exceção: **só uma pode ficar equipada por vez**, podendo ir no **X** e ser trocada.

## Ritmo inicial até o nível 40

| Nível de referência | Marco |
| --- | --- |
| 1 | Classe-base com básico e pesado do item inicial. [Varinha do Mago](mago.md) · [Espada do Cavaleiro](cavaleiro.md) |
| Por volta do 2 | Primeira habilidade desbloqueada na árvore. A do Mago é Orbe Arcano, com custo inicial de referência de 2 pontos. A do Cavaleiro é Guarda e Réplica, aprovada em docs v1.0.0. |
| Por volta do 4 ou 5 | Primeira melhoria relevante. No exemplo do Orbe, a habilidade e a melhoria custam 2 pontos cada. Um nó menor no caminho pode aumentar o custo total. |
| Por volta do 15 | Segunda habilidade disponível para adquirir. |
| Por volta do 25 | Terceira habilidade disponível para adquirir. |
| Por volta do 35 | Quarta habilidade disponível para adquirir. |
| 40 | Referência para completar a primeira árvore de classe. |

Os níveis são alvos de ritmo. O desbloqueio depende dos pontos disponíveis, dos requisitos de nível e do caminho escolhido. O personagem começa com 1 ponto de árvore, então uma habilidade de 2 pontos é comprável no nível 2; se houver um nó obrigatório pago antes, o caminho custa mais.

## Reset e perda de nível

A alocação é fixa até usar um item de reset. Há um item para devolver os pontos de atributo e outro para devolver os pontos investidos na árvore. Eles podem ser encontrados ou comprados e cada um afeta seu próprio saldo.

Ao cair de nível, perde-se o que foi concedido pelos níveis perdidos. O histórico de aplicação identifica o destino dos pontos para desfazer as alocações correspondentes. Ao refazer os pontos de atributo ou da árvore, continua valendo o saldo concedido pelos níveis atuais do personagem. **Exceção (docs v1.3.0, 2026-12-05, MVP):** a habilidade de um trecho cujo nível foi perdido não perde o ponto investido — ela trava até o nível ser recuperado. [Pré-requisitos e trava acima](#pontos-e-caminhos-da-árvore) [Morte e retorno](../mecanicas/morte-e-retorno.md)

## Atributos compartilhados

| Atributo | Efeito |
| --- | --- |
| Força | Dano físico geral, incluindo ondas de armas físicas. |
| Inteligência | Dano mágico de armas e habilidades ofensivas. |
| Agilidade | Velocidade de ataque e de movimento. Os dois efeitos podem ser calibrados separadamente. |
| Vitalidade | Vida máxima. |
| Destreza | Chance de crítico e dano crítico. Dá espaço para classes voltadas a críticos, como o futuro Ladrão. |

Mana é um recurso das duas classes-base. O Mago tem mais mana que o Cavaleiro. Classes futuras podem dar outro nome ao recurso, como energia. A esquiva comum vem do posicionamento. Cada classe pode oferecer duas ou três habilidades de movimentação para o jogador escolher uma.

## Padrão para cada ficha

Para cada classe, especificar papel no encontro, atributos base, mana, item primário de renascimento, básico e pesado, opções de movimento e árvore. Para cada nó, registrar custo, nível, efeito e dependências. Nas escolhas exclusivas, registrar quais opções competem entre si.

Os valores base, custos finais, cargas de mana e efeito por ponto serão calibrados nas fichas.

[Ficha do Mago](mago.md) · [Rodada 2](../producao/rodada-2-combate-e-classes.md)

## Ritmo de progressão e habilidades (docs v1.6.0, 2026-12-05)

- Gameplay **média para lenta**: em **10–12 horas** de jogo, o personagem chega a cerca do **nível 30–35, talvez 40**.
- Curva: **níveis 1–10 rápido** (aprender), **10–25 médio**, **25–40 lento** (farmando item e baú no caminho). Se fica divertido assim, só o playtest diz.
- O MVP tem **4 habilidades por classe**; depois, a intenção é **pelo menos 10 habilidades por classe**, com mais biomas e mais itens.
- Classes de suporte/tanque/cura (DPS menor) ficam para depois do MVP — ver [Dano e defesas](../mecanicas/dano-e-defesas.md).
