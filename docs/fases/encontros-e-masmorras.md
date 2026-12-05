---
estado: proposta
---

# Encontros temáticos e masmorras

## Do centro ao desvio

O ponto central de entrada é a referência para a distância. A geração procedural usa essa distância e o nível do [bioma](expedicoes-em-biomas.md) para decidir a dificuldade dos inimigos dispersos e dos encontros. Mais longe do centro, os conjuntos tendem a aparecer com maior frequência, trazer inimigos mais fortes e oferecer loot melhor.

Um conjunto ocupa um espaço pequeno e reúne cenário e inimigos do mesmo tema. Todo conjunto tem ao menos um miniboss ou um chefe. Pode reunir os dois ou ter vários minibosses. Alguns conjuntos também podem ter baús. Os temas disponíveis dependem do bioma. Navio pirata, elfos, goblins, cavernas e vampiros são exemplos a desenvolver.

**Pontos para a meta do chefe (docs v1.1.0, 2026-12-05, MVP).** Completar um conjunto temático vale **15 pontos** e derrotar o chefe de uma masmorra vale **25 pontos** para a meta do chefe final do bioma. A meta total é de 75 pontos por jogador. [Expedições e portais](expedicoes-em-biomas.md)

**Derrotas dentro da masmorra valem metade (docs v1.2.0, 2026-12-05, MVP).** Para a meta do chefe, derrotar inimigos dentro de uma masmorra conta **metade dos pontos** do valor no bioma: inimigo normal tier 1 vale 0,5, tier 2 vale 1, tier 3 vale 1,5; miniboss vale 5. O chefe de masmorra continua valendo **25 pontos**.

## Desenho da masmorra (docs v1.2.0, 2026-12-05, MVP)

A masmorra é um espaço com **progresso linear**: o grupo avança por um caminho, com bichos espalhados pelo caminho, e no final encontra um **boss**, com recompensas e loot.

No decorrer do caminho até o boss há **vasos**, cada um com chance de soltar um destes resultados:

- drop básico;
- vida;
- mana;
- pouco dinheiro;
- bicho (um inimigo que sai do vaso);
- armadilha.

Também pode haver **alguns baús e um miniboss** no caminho, dependendo — do que depende ainda está a definir. As probabilidades e quantidades dos vasos ainda não estão definidas.

## Da descoberta ao retorno

1. Durante a exploração, o jogador encontra um conjunto, como um navio ocupado por piratas.
2. Ao concluir o encontro, há uma chance de o chefe ou miniboss deixar uma entrada para uma masmorra do mesmo tema.
3. Dentro da masmorra, o grupo enfrenta os inimigos e o chefe final. A sequência proposta é derrotar o chefe, pegar o loot e liberar a porta de saída.
4. A partir da liberação da saída, a masmorra tem **60 segundos** até encerrar. Quem ainda estiver dentro é retirado ao final da contagem.

## Destino da saída

- **Bioma ativo.** Ao usar a porta de saída ou quando a contagem da masmorra acaba, o jogador volta ao ponto exato do bioma em que entrou na masmorra.
- **Bioma encerrado.** Se a expedição acabar enquanto o jogador estiver na masmorra, a masmorra encerra junto e ele volta direto ao hub, mesmo se ainda estiver no meio do encontro. O [encerramento do bioma](expedicoes-em-biomas.md#duração-e-acesso) tem prioridade sobre a contagem de 60 segundos.

Fica em aberto qual evento inicia a contagem de saída em grupo se os jogadores pegarem o loot em momentos diferentes.

[Voltar a Fases e mapas](fases.md)
