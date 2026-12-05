---
estado: aprovado
---

# Morte, perdas e retorno

## Regra base no bioma e na masmorra

1. Ao morrer, o personagem derruba **mochila e inventário** no local da morte; **os itens equipados ficam com ele** (docs v1.7.0 — substitui a regra de derrubar 100% incluindo equipamento). Qualquer jogador pode recolher o saque caído. A representação pode ser um saquinho ou uma lápide. Itens no baú da casa estão sempre seguros.
2. Ele perde **20% do XP total acumulado no momento da morte**. Por exemplo, um personagem com 10.000 XP fica com 8.000 XP.
3. O nível passa a corresponder ao XP restante. Se cair de nível, perde os pontos, habilidades e demais vantagens que os níveis perdidos concederam. Os pontos distribuídos são retirados do atributo ou da habilidade em que foram aplicados.
4. O mesmo personagem volta ao hub com a progressão restante e **com os itens equipados** — não há arma básica de renascimento (docs v1.7.0). Os itens deixados na [casa](../mundo/casa-do-jogador.md) ficam disponíveis.

**Moeda na morte (docs v1.1.0, 2026-12-05, MVP).** A moeda **não** se perde na morte — fica com o jogador. A morte já derruba mochila e inventário e tira 20% do XP total.

**Duração do saque (docs v1.1.0, 2026-12-05, MVP).** O loot caído fica no chão até o portal encerrar. Qualquer jogador pode recolher o saque enquanto o bioma estiver ativo; ao encerrar, o que ficou no chão some junto com a instância.

## Equipados no renascimento (docs v1.7.0)

O personagem renasce no hub com os itens que estavam equipados. Não recebe item primário básico de renascimento — essa regra foi substituída na v1.7.0, junto com o fim do drop de 100%. O que cai é mochila e inventário; o baú da casa é storage seguro.

**Poção de retorno (docs v1.7.0, confirmada em docs v2.1.0).** Saída de emergência: todo mundo começa com **3**; pode ser comprada ou craftada (craft meio chatinho, mas vale mais a pena que comprar — receita e preço a definir no catálogo). Só pode tomar **fora de combate**; volta ao hub em **6 segundos**; se tomar dano forte, o efeito cancela na hora.

## Pontos concedidos por nível

Cada ponto fica associado ao nível que o concedeu e, depois de aplicado, ao atributo ou à habilidade que o recebeu. Se o personagem perde três níveis, o jogo consulta o histórico desses níveis e retira de cada destino os pontos concedidos por eles. Por exemplo, se os três níveis deram pontos que o jogador colocou em força e agilidade, a perda recai sobre força e agilidade nas mesmas quantidades. O vínculo com o nível de origem vale mesmo quando o ponto é gasto mais tarde.

## Proteções propostas

| Proteção | Efeito proposto |
| --- | --- |
| Proteção de mochila | Reduzir ou impedir a queda de parte da mochila/inventário (equipados já ficam, docs v1.7.0). |
| Encantamento de preservação | O item encantado permanece com o jogador após a morte. A ideia é permitir até dois itens com esse encantamento por inventário. |
| Item equipado de proteção de XP | Reduzir a perda de 20% para 10% do XP total. |
| Totem de reviver | Impedir que uma morte se concretize. |
| Item raro de proteção do inventário | Impedir que os itens carregados caiam no chão naquela morte. |

Encantamentos, acessórios como colares e anéis e possíveis perks entram na discussão futura do catálogo. A definição de quais proteções pertencem a cada categoria fica para a etapa de itens, cosméticos e acessórios.

## Detalhes para definir

- Quais habilidades dependem do nível atual.
- Como escolher os itens perdidos na perda parcial, como as proteções se combinam e se alguma delas é consumida ao ativar.

[Voltar a Mecânicas](mecanicas.md) · [Classes e atributos](../personagens/classes-e-personalizacao.md)

## Perder nível de mundo (docs v1.6.0, 2026-12-05)

Ao cair de nível e ficar abaixo do exigido, **o mundo tranca de novo, mas o progresso fica salvo** — ao recuperar o nível, o mundo reabre sem refazer o caminho. Desde a v1.7.0 não há item básico de renascimento: os equipados ficam com o personagem.
