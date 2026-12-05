---
estado: em definição
---

# Economia e destino dos itens

Uma expedição pode render XP, dinheiro e itens que o jogador já tem ou que servem melhor a outro estilo de jogo. A proposta é dar utilidade a essas sobras e fazer com que a moeda abra escolhas quando ele voltar.

| O jogador tem | O que pode fazer |
| --- | --- |
| Equipamento ou item útil para si | Equipar, consumir ou guardar para depois, conforme o item. |
| Item em excesso ou que combina com outra pessoa | Vender para ganhar moeda ou negociar com outro jogador. |
| Moeda obtida no combate ou na venda | Comprar uma mochila com mais espaço, buscar equipamentos novos, gastar com personalização da casa ou optar por um pacote de itens aleatórios. |
| Materiais ou itens que ganharão outra utilidade | Avaliar sua participação em um sistema de fabricação de itens mais adiante. |

Os pacotes foram propostos com dinheiro do jogo. Equipamentos mais caros dão uma meta para juntar moeda e criam motivo para negociar. Fica em aberto se alguma aquisição exigirá troca ou se negociar será uma maneira de chegar nela. O [item que abre uma expedição](../fases/expedicoes-em-biomas.md) também entra como gasto em moeda do jogo, com a intenção de ser acessível e ainda ter peso na escolha.

A elegibilidade de troca foi fechada em docs v1.6.0 (tudo, sem exceção — ver fim desta nota); a expansão da mochila segue em aberto.

O jogador pode guardar itens na casa antes de partir. A [regra de morte na masmorra](../mecanicas/morte-e-retorno.md) explica a perda do que ele carrega e as opções de proteção propostas.

Há dois itens de redistribuição que podem ser encontrados ou comprados. Um devolve os pontos de atributo. O outro devolve os pontos investidos na árvore de habilidades. Preço e fontes de obtenção ficam para o catálogo. [Reset e perda de nível](../personagens/sistema-de-classes.md#reset-e-perda-de-nível)

## Loja (docs v1.3.0, 2026-12-05, MVP; detalhada em docs v1.4.0, 2026-12-05)

- **Os itens ainda não foram gerados.** Quando forem gerados, cada item será distribuído para drops, loja, pacotes etc. A [taxonomia de itens](taxonomia-de-itens.md) já está fechada — é ela que os itens gerados vão preencher.
- A loja tem **itens individuais** e **itens que só se conseguem em pacote** — esses só no pacote. Itens individuais às vezes também podem vir no pacote.
- Os itens podem ser **comprados e vendidos**. A venda é a **50% do preço de compra**.
- **Pacotes aprovados (5):** Mago Ofensivo, Mago Defensivo, Cavaleiro Ofensivo, Cavaleiro Defensivo e Poções.
- Os itens individuais da loja são **poções e itens avulsos**.
- **Detalhe da loja (docs v1.4.0):** poção de vida e de mana em Ruim, Normal e Incomum; poção de velocidade de movimento e de ataque só a partir de Incomum; poção de XP não vende na loja, só dropa. Item avulso: arma e armadura básica Ruim e Normal, material básico de craft e item de portal. Pacote Mago Ofensivo: cajado ou varinha, túnica leve, anel de dano; Mago Defensivo: livro, manto, amuleto de defesa; Cavaleiro Ofensivo: espada, armadura média, anel de dano; Cavaleiro Defensivo: espada e escudo, armadura pesada, amuleto de defesa. Pacote de poções: vida, mana e velocidade em quantidade maior, mais barato que comprar uma por uma.
- **Chance de raridade maior na compra (docs v1.8.0):** 10% uma raridade acima, 2% duas acima; venda sempre sobre o preço pago, sem lucro de arbitragem. Detalhe na [taxonomia](taxonomia-de-itens.md).
- **O item de spin NÃO pode ser comprado** — só dropa ou vem em pacotinho. [Criação de personagem](../personagens/criacao-de-personagem.md)
- **Preços e custo do item de portal fechados em docs v2.0.0** — números na [taxonomia](taxonomia-de-itens.md#rodada-docs-v200-2026-12-05).

## Primeiro item repetido

Ao passar o mouse sobre o item, o jogador vê o valor oficial da loja, a raridade e a classificação do item. Pode vendê-lo na loja se quiser moeda ou comparar as ofertas na área de trocas. A procura dos jogadores pode fazer uma troca valer mais do que a venda oficial. Uma wiki do jogo pode servir como consulta opcional.

## Troca entre jogadores

As ofertas são **item por item**. A moeda do jogo é intransferível e circula nas compras e vendas com o comércio do jogo. Um jogador pode comprar um item na loja e oferecer esse item a outra pessoa, se ele for elegível para troca.

As categorias previstas para negociar incluem cosméticos, itens de casa, itens feitos para vender, armas, armaduras e outros equipamentos. O valor mostrado pela loja serve de referência. A equivalência entre as duas ofertas é uma decisão dos jogadores.

[Voltar a Itens](itens.md) · [Hub e trocas](../mundo/hub-e-vida-social.md)

## Loja rotativa e troca (docs v1.6.0, 2026-12-05)

- A loja é um **NPC com menu**, com seções de **casa, pacotes e itens**.
- **Itens avulsos giram de 12 em 12 horas** no servidor; **pacotes são fixos**. Cada rotação garante **2–3 poções, pelo menos 2 armas, 3–4 equipáveis e 2–3 materiais**.
- **Vender qualquer coisa, sempre** (a 50% do preço de compra, docs v1.3.0).
- **Preços e custo do item de portal:** definir depois do catálogo, em 3 faixas (barato, médio, caro) para o Isaac escolher. Sem catálogo, fixar número seria inventar.
- **Troca entre jogadores: tudo, sem exceção** (docs v1.6.0 — substitui a elegibilidade parcial anterior). A moeda continua intransferível: a troca é item por item.

## Loja como catch-up e poção de retorno (docs v1.7.0)

- A loja rotativa de 12 horas é **catch-up e cosmético**: ajuda quem está atrasado com item básico e cosmético, mas **item forte só dropa de boss e masmorra** — a loja não substitui o loot direcionado, senão ninguém precisa farmar.
- **Poção de retorno** pode ser comprada na loja ou craftada (craft meio chatinho, mas vale mais a pena); todo mundo começa com 3. Regra de uso em [Morte e retorno](../mecanicas/morte-e-retorno.md); receita e preço ficam para o catálogo.

## Pacotes e loja de base (docs v1.8.0, 2026-12-05)

Vale a definição de hoje, que resolve o conflito entre "pacote cosmético" e "pacote ofensivo/defensivo": **os dois existem, com papéis diferentes**. Loja avulsa só vende item de base; item forte só dropa de masmorra/boss. Pacote ofensivo/defensivo por classe é gambling com item básico e raridade aleatória (difícil vir forte, item de boss nunca), com alguns itens só de pacote; kit de poções, pacotes cosméticos de textura, de mobília e de personalização completam a lista, nem todos no MVP. Taxas e quantidades ficam para depois. A regra completa mora na [taxonomia de itens](taxonomia-de-itens.md) — aqui fica só o papel econômico: pacote é gasto de moeda sobrando, não substitui farm.

**Atualização docs v2.0.0 (2026-12-05).** Preços fechados na [taxonomia](taxonomia-de-itens.md#rodada-docs-v200-2026-12-05): preço base por categoria, multiplicador de preço por raridade, faixas barata/cara, portal a 50 moedas e valores de materiais. Pacote é item básico com raridade aleatória, item de boss nunca e item específico só de pacote.
