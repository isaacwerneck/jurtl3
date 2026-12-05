---
estado: proposta
---

# Recompensas e saquinhos de loot

## Contribuição de dano

A vida máxima do inimigo é a referência para medir o percentual de dano de cada jogador. **Decisão docs v1.1.0 (2026-12-05, MVP):** o mínimo exigido é **5% da vida máxima** para inimigo normal, **10%** para miniboss e **15%** para boss. A mesma regra se aplica a inimigos comuns e chefes.

Atingir o mínimo dá direito ao **XP do inimigo e ao saque individual**. A fórmula, os valores de recompensa e o tratamento de contribuições muito pequenas serão estudados durante o balanceamento.

**Contribuições pequenas (docs v1.3.0, 2026-12-05, MVP).** Quem deu menos que o mínimo não ganha XP nem loot daquele inimigo, mas ganha **1 ponto de participação**, que conta para a meta do chefe se o grupo matar o boss.

## Saque público e individual

- **Saquinho público (docs v1.3.0, 2026-12-05, MVP).** Tem o melhor drop do encontro: **1 item**, e qualquer jogador pode pegá-lo. O loot caído fica no chão até o portal encerrar (docs v1.1.0, 2026-12-05).
- **Saquinho individual (docs v1.3.0, 2026-12-05, MVP).** Cada jogador elegível recebe o próprio, com **pelo menos 1 item**. Somente o destinatário pode recolher esse saque. O saquinho desaparece quando é recolhido.

Um saque individual pode ter mais de um item e combinar equipamento, poções, cosméticos e outras categorias. Os inimigos e chefes terão tabelas próprias. A quantidade de itens além do mínimo e as probabilidades serão detalhadas quando esses encontros forem criados.

## Tabela de loot (docs v1.5.0, 2026-12-05, MVP)

A raridade do drop segue um padrão único para todos os biomas: base por tier do bicho (Tier 1 Ruim 70% / Normal 25% / Incomum 5%; Tier 2 Ruim 50% / Normal 35% / Incomum 13% / Raro 2%; Tier 3 miniboss Normal 40% / Incomum 40% / Raro 18% / Épico 2%; Boss Incomum 40% / Raro 40% / Épico 18% / Lendário 2%), multiplicada pelo nível do mundo (1–10 ×1, 11–20 ×1,5, 21–30 ×2, 31+ ×3) e pela distância do spawn (perto ×1, meio ×1,5, longe ×2). Valores iniciais para playtest. [Tabela de loot](tabela-de-loot.md)

## XP em party e com outros jogadores (docs v1.3.0, 2026-12-05, MVP)

- O XP é compartilhado em **todos os tipos de bicho**, inclusive bosses e minibosses — mesmo com quem **não está na mesma party** batendo no mesmo bicho.
- A party serve para **puxar os amigos e irem todos juntos**.
- **XP passivo: 0,5% por jogador.** Mesmo parado, o jogador ganha 0,5% — só como uma motivaçãozinha. Pode haver itens que melhoram esse bônus.
- A sugestão de subir o bônus para 5% por jogador foi recusada: o valor fica pequeno de propósito.
- O XP passivo de 0,5% não quebra a regra do mínimo de dano: o XP e o loot de verdade continuam exigindo 5% (normal), 10% (miniboss) e 15% (boss) da vida máxima.

## Identificação e desejo pelo drop

Os itens têm tipo e raridade. Quando pertencerem a um conjunto, exibem essa informação também. Um item azul raro do conjunto dos piratas é um exemplo de classificação. As armas e itens usados por inimigos e seus ataques terão equivalentes jogáveis, para que ver um poder em combate ajude o jogador a decidir o que quer buscar ou trocar. [Armas e equipamentos](../armas/armas-e-equipamentos.md)

[Voltar a Itens](itens.md) · [Expedições em biomas](../fases/expedicoes-em-biomas.md)
