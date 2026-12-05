---
estado: aprovado
---

# Recompensas e saquinhos de loot

## Contribuição de dano

A vida máxima do inimigo é a referência para medir o percentual de dano de cada jogador. **Decisão docs v1.1.0 (2026-12-05, MVP):** o mínimo exigido é **5% da vida máxima** para inimigo normal, **10%** para miniboss e **15%** para boss. A mesma regra se aplica a inimigos comuns e chefes.

Atingir o mínimo dá direito ao **XP do inimigo e ao saque individual**. A fórmula foi fechada em docs v1.6.0 e os valores de XP base em docs v1.8.0 (ver fim desta nota).

**Contribuições pequenas (docs v1.3.0, 2026-12-05, MVP).** Quem deu menos que o mínimo não ganha XP nem loot daquele inimigo, mas ganha **1 ponto de participação**, que conta para a meta do chefe se o grupo matar o boss.

## Saque público e individual

- **Saquinho público (docs v1.3.0, 2026-12-05, MVP).** Tem o melhor drop do encontro: **1 item**, e qualquer jogador pode pegá-lo. O loot caído fica no chão até o portal encerrar (docs v1.1.0, 2026-12-05).
- **Saquinho individual (docs v1.3.0; limiar revisado em docs v1.7.0).** Cada jogador que passou do limiar de contribuição recebe o próprio, com **pelo menos 1 item**, e **só o dono vê e recolhe**. Acima do limiar, dano extra **não aumenta** a chance — ninguém rouba loot só dando mais dano. O saquinho desaparece quando é recolhido.

Um saque individual pode ter mais de um item e combinar equipamento, poções, cosméticos e outras categorias. Os inimigos e chefes terão tabelas próprias. A quantidade de itens além do mínimo e as probabilidades serão detalhadas quando esses encontros forem criados.

## Tabela de loot (docs v1.5.0, 2026-12-05, MVP)

A raridade do drop segue o padrão único da [tabela de loot](tabela-de-loot.md) — base por tier, multiplicador por nível do mundo e por distância do spawn. Os números moram só lá.

## XP em party e com outros jogadores (docs v1.3.0, 2026-12-05, MVP)

- O XP é compartilhado em **todos os tipos de bicho**, inclusive bosses e minibosses — mesmo com quem **não está na mesma party** batendo no mesmo bicho.
- A party serve para **puxar os amigos e irem todos juntos**.
- **XP passivo: 0,5% por jogador.** Mesmo parado, o jogador ganha 0,5% — só como uma motivaçãozinha. Pode haver itens que melhoram esse bônus.
- A sugestão de subir o bônus para 5% por jogador foi recusada: o valor fica pequeno de propósito.
- O XP passivo de 0,5% não quebra a regra do mínimo de dano: o XP e o loot de verdade continuam exigindo 5% (normal), 10% (miniboss) e 15% (boss) da vida máxima.

## Identificação e desejo pelo drop

Os itens têm tipo e raridade. Quando pertencerem a um conjunto, exibem essa informação também. Um item azul raro do conjunto dos piratas é um exemplo de classificação. As armas e itens usados por inimigos e seus ataques terão equivalentes jogáveis, para que ver um poder em combate ajude o jogador a decidir o que quer buscar ou trocar. [Armas e equipamentos](../armas/armas-e-equipamentos.md)

[Voltar a Itens](itens.md) · [Expedições em biomas](../fases/expedicoes-em-biomas.md)

## Fórmula de XP por contribuição (docs v1.6.0, 2026-12-05)

**XP individual = XP base do bicho × (dano causado / vida máxima)**, contando só quem passou do mínimo já decidido (5% normal, 10% miniboss, 15% boss). O XP passivo de party (0,5% por jogador, docs v1.3.0) continua como está. O XP base por tier foi fechado em docs v1.8.0 (ver abaixo).

## Loot do boss e item único de fonte específica (docs v1.7.0)

- Quem deu **≥15%** do dano no boss entra no sorteio do **loot pessoal** (bag que só ele vê); acima do limiar a chance não sobe.
- Cai também **1 bag pública com o melhor drop**, que qualquer jogador pode pegar, mesmo quem não bateu.
- **Item único de fonte específica:** cada boss tem 3 tipos de item só dele, com raridades, mais 2 texturas próprias e ~3 cosméticos (docs v1.8.0; detalhe na [taxonomia](taxonomia-de-itens.md)). Quais itens e de onde: lista por boss no catálogo.

## XP base e curva de nível (docs v1.8.0, 2026-12-05 — valores iniciais para playtest)

- **XP base por tier:** tier 1 = **10**, tier 2 = **30**, miniboss = **150**, boss = **1000** (subiu de uma sugestão de 500 a pedido do Isaac, para o boss também valer XP: quem deu 15% ganha 150; solo ganha tudo).
- XP individual continua **base × (dano / vida máxima)**, só acima do mínimo. O XP base **escala moderado com nível do mundo e distância** — a escala exata é calibragem de playtest, sem número inventado aqui.
- **Curva de nível suave:** cada nível pede **+5% a +8%** de XP a mais que o anterior, para fechar nível ~30–40 em 10–12 horas. A sugestão anterior de +20%/nível foi descartada na revisão de balanceamento: com o XP base acima, ela levaria dezenas de horas. O XP exigido exato por nível sai dessa faixa na calibragem.
