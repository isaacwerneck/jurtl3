---
estado: aprovado
---

# Encontros temáticos e masmorras

## Do centro ao desvio

O ponto central de entrada é a referência para a distância. A geração procedural usa essa distância e o nível do [bioma](expedicoes-em-biomas.md) para decidir a dificuldade dos inimigos dispersos e dos encontros. Mais longe do centro, os conjuntos tendem a aparecer com maior frequência, trazer inimigos mais fortes e oferecer loot melhor.

Um conjunto ocupa um espaço pequeno e reúne cenário e inimigos do mesmo tema. O conjunto pode ter miniboss ou chefe, com a chance definida no spawn blindado (docs v1.6.0, fim desta nota). Alguns conjuntos também podem ter baús. Os temas disponíveis dependem do bioma. Navio pirata, elfos, goblins, cavernas e vampiros são exemplos a desenvolver.

**Pontos para a meta do chefe (docs v1.1.0, 2026-12-05, MVP).** Completar um conjunto temático vale **15 pontos** e derrotar o chefe de uma masmorra vale **25 pontos** para a meta do chefe final do bioma. A meta total é de 75 pontos por jogador. [Expedições e portais](expedicoes-em-biomas.md)

**Derrotas dentro da masmorra valem metade (docs v1.2.0, 2026-12-05, MVP).** Para a meta do chefe, derrotar inimigos dentro de uma masmorra conta **metade dos pontos** do valor no bioma: inimigo normal tier 1 vale 0,5, tier 2 vale 1, tier 3 vale 1,5; miniboss vale 5. O chefe de masmorra continua valendo **25 pontos**.

## Desenho da masmorra (docs v1.2.0, 2026-12-05, MVP)

A masmorra é um espaço com **progresso linear**: o grupo avança por um caminho, com bichos espalhados pelo caminho, e no final encontra um **boss**, com recompensas e loot.

No decorrer do caminho até o boss há **vasos**, cada um com chance de soltar um destes resultados (docs v1.3.0, 2026-12-05, MVP):

- drop básico — **40%**;
- vida — **20%**;
- mana — **20%**;
- pouco dinheiro — **10%**;
- bicho (um inimigo que sai do vaso) — **5%**;
- armadilha — **5%**.

Os itens de vasos (e de baús) melhoram com o nível.

Também pode haver **baús** no caminho (docs v1.3.0, 2026-12-05, MVP): só em masmorras **acima do nível 10** — antes disso, nenhum. São de **0 a 3 espalhados no corredor, mais o baú final, no máximo 4 no total**; a quantidade não muda com o nível, e encontrá-los é para ser difícil. O loot do baú do corredor é normalmente só um item mediano do nível, com uma chance bem baixa de um item bom; um item relevante só vem no **baú final**.

Também pode haver **miniboss** no caminho (docs v1.4.0, 2026-12-05, MVP): só em masmorras **acima do nível 10**, no máximo **2 por masmorra** — **70% nenhuma, 25% com 1, 5% com 2**. É difícil ter 1, e mais difícil ainda ter 2.

## Da descoberta ao retorno

1. Durante a exploração, o jogador encontra um conjunto, como um navio ocupado por piratas.
2. Ao concluir o encontro, há uma chance de o chefe ou miniboss deixar uma entrada para uma masmorra do mesmo tema.
3. Dentro da masmorra, o grupo enfrenta os inimigos e o chefe final. A sequência proposta é derrotar o chefe, pegar o loot e liberar a porta de saída.
4. **Saída em grupo (docs v1.3.0, 2026-12-05, MVP).** Quando o boss cai, a saída abre por **60 segundos**. Quem não sair volta ao hub sozinho quando o tempo acaba, sem perder nada além do que já tinha.

## Destino da saída

- **Bioma ativo.** Ao usar a porta de saída dentro dos 60 segundos, o jogador volta ao ponto exato do bioma em que entrou na masmorra. Se os 60 segundos acabarem com o jogador ainda dentro, ele volta ao hub sozinho (docs v1.3.0, 2026-12-05 — esta regra substitui a anterior, que devolvia ao ponto do bioma também no fim da contagem).
- **Bioma encerrado.** Se a expedição acabar enquanto o jogador estiver na masmorra, a masmorra encerra junto e ele volta direto ao hub, mesmo se ainda estiver no meio do encontro. O [encerramento do bioma](expedicoes-em-biomas.md#duração-e-acesso) tem prioridade sobre a contagem de 60 segundos.

[Voltar a Fases e mapas](fases.md)

## Spawn blindado (docs v1.6.0, 2026-12-05 — valores iniciais para playtest)

- Spawn **constante num anel em volta do player, fora do campo de visão** — o jogador nunca fica em paz; à frente sempre há bicho.
- **Teto de bichos ativos por player** (valor a calibrar no playtest, para não pesar no servidor).
- **Grupo normal: 3–12 bichos**, tiers misturados. **Conjunto: 15–25 bichos do mesmo tipo**, às vezes com construção em volta (acampamento, cerca, tocha).
- **Chance de conjunto por grupo que nasce:** perto do spawn 25%, meio 40%, longe 55%. O nível do mundo **não** define conjunto — só a distância.
- **Miniboss dentro do conjunto:** perto 15%, meio 30%, longe 50%.
- **Construção em volta do conjunto:** 60%. **Abrir masmorra ao matar o conjunto:** 35%.
- **Tier dentro do grupo:** perto T1 80% / T2 20% / T3 0%; meio 60/35/5; longe 40/45/15.
- A **quantidade total** de bichos sobe com a distância e com o nível do bioma (multiplicadores de dificuldade): tier 1 continua aparecendo bastante — não é troca, entram mais tier 2 e tier 3 junto.
- **Região limpa** fica um tempo sem respawnar para aquele jogador; para outro jogador, pode spawnar.
- Nota: isto atualiza a regra antiga de que todo conjunto tem miniboss ou chefe — agora o miniboss no conjunto é probabilístico, conforme a tabela acima.
- Task futura anotada: estudar Realm of the Mad God (gameplay e wiki) para padrões de spawn, loot e morte.
