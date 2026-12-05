---
estado: aprovado
---

# Morte, perdas e retorno

## Regra base no bioma e na masmorra

1. Ao morrer, o personagem derruba **100% dos itens que carrega**, incluindo equipamento e inventário, no local da morte. Qualquer jogador pode recolher o saque. A representação pode ser um saquinho ou uma lápide.
2. Ele perde **20% do XP total acumulado no momento da morte**. Por exemplo, um personagem com 10.000 XP fica com 8.000 XP.
3. O nível passa a corresponder ao XP restante. Se cair de nível, perde os pontos, habilidades e demais vantagens que os níveis perdidos concederam. Os pontos distribuídos são retirados do atributo ou da habilidade em que foram aplicados.
4. O mesmo personagem volta ao hub com a progressão restante e recebe o item primário básico da classe. Os itens deixados na [casa](../mundo/casa-do-jogador.md) ficam disponíveis para se reequipar.

**Moeda na morte (docs v1.1.0, 2026-12-05, MVP).** A moeda **não** se perde na morte — fica com o jogador. A morte já derruba 100% dos itens carregados e tira 20% do XP total.

**Duração do saque (docs v1.1.0, 2026-12-05, MVP).** O loot caído fica no chão até o portal encerrar. Qualquer jogador pode recolher o saque enquanto o bioma estiver ativo; ao encerrar, o que ficou no chão some junto com a instância.

## Item primário no renascimento

Cada classe tem um item primário básico que o personagem recebe em todo renascimento. Ele tem dano base e um pequeno bônus de acordo com o nível restante. Se o personagem morrer no nível 30 e voltar no 25, recebe o item básico com o bônus calculado para o nível 25. O valor desse bônus fica para o balanceamento.

O item de recuperação tem raridade **Ruim** e oferece os ataques básico e pesado da classe. É uma [varinha simples](../personagens/mago.md) para o Mago e uma [espada de uma mão](../personagens/cavaleiro.md) para o Cavaleiro. [Escala de raridades](../itens/raridades-e-compatibilidade.md)

## Pontos concedidos por nível

Cada ponto fica associado ao nível que o concedeu e, depois de aplicado, ao atributo ou à habilidade que o recebeu. Se o personagem perde três níveis, o jogo consulta o histórico desses níveis e retira de cada destino os pontos concedidos por eles. Por exemplo, se os três níveis deram pontos que o jogador colocou em força e agilidade, a perda recai sobre força e agilidade nas mesmas quantidades. O vínculo com o nível de origem vale mesmo quando o ponto é gasto mais tarde.

## Proteções propostas

| Proteção | Efeito proposto |
| --- | --- |
| Item equipado de perda parcial | Perder apenas 50% dos itens carregados ao morrer. |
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

Ao cair de nível e ficar abaixo do exigido, **o mundo tranca de novo, mas o progresso fica salvo** — ao recuperar o nível, o mundo reabre sem refazer o caminho. O item primário básico de renascimento **escala com o nível atual** do personagem (arma Ruim daquele nível, não sempre nível 1); o valor exato do bônus segue no balanceamento.
