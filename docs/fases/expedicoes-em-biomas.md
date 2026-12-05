---
estado: aprovado
---

# Expedições procedurais e portais

A [área de biomas do hub](../mundo/hub-e-vida-social.md) concentra dois caminhos para sair em expedição. O jogador pode abrir um portal por iniciativa própria ou usar um portal público aberto pelo servidor. Os biomas aprovados para o MVP estão em [Biomas](biomas.md).

## Portal aberto por um jogador

1. O jogador compra com moeda do jogo um item de preço acessível, com custo suficiente para a compra ser uma escolha.
2. O item abre um portal. O destino é sorteado entre tipos de bioma com probabilidades diferentes. A raridade faz parte do sorteio.
3. O nível de quem abriu define o nível de referência da expedição. O mapa do bioma é gerado proceduralmente.
4. O tipo de bioma muda os inimigos, o loot e as masmorras que podem aparecer. As probabilidades e o momento em que o destino é revelado ficam em aberto.

## Portal público aberto pelo servidor

A primeira expedição começa por um portal público disponível na ala de biomas. A cada hora, o servidor recalcula a média de nível dos jogadores presentes e renova a rotação, com destinos sorteados em faixas abaixo, próximas e acima da média. Os portais abertos pelos jogadores coexistem com os públicos.

**Exemplo do brainstorm.** Com 100 jogadores e média de nível 40, o servidor poderia abrir três biomas aleatórios com níveis de referência 20, 40 e 60. Quantidade de pessoas, número de portais e faixas são valores de exemplo.

**Portal de iniciante fixo (docs v1.1.0, confirmado em docs v2.1.0 — pergunta reaproveitada fechada).** Sempre há pelo menos um portal público de iniciante, de nível 1 a 25, fora da rotação da média do servidor — mesmo quando a média está alta. Se ele fechar cedo, renasce na hora; os outros só na próxima rotação. Mais portais vão sendo adicionados conforme os players ficam online. O destino do portal de iniciante é o **Campo Inicial (Prado Verde)**, o bioma iniciante. [Biomas](biomas.md)

## Liberação de mundos (docs v1.1.0, 2026-12-05, MVP)

Um mundo é liberado pelo **nível individual** do personagem **ou** pela **média de nível da party**. Os biomas daquele mundo só entram no sorteio depois do desbloqueio. Em grupo, vale a média de nível de todos os membros da party.

## Duração e acesso

O relógio da expedição começa quando o bioma abre. A instância encerra após **~40 minutos**, mesmo que a meta coletiva ou o chefe ainda estejam pendentes. Se o chefe final for derrotado antes, a instância encerra naquele momento. *(Mudança docs v1.1.0, 2026-12-05: antes era 1 hora.)*

Enquanto o bioma estiver ativo, quem atender ao limite de nível pode entrar e sair a qualquer momento. Para portais públicos ou abertos por jogadores, o nível de referência do bioma pode ficar até **25 níveis acima** do personagem, inclusive. Um jogador nível 25 entra num bioma nível 50. Um bioma nível 51 ultrapassa o limite. Os 25 níveis são o valor inicial para balancear.

A rotação pública é a agenda de geração de portais. A duração de cada expedição começa quando ela abre. O portal de iniciante fixo e sua reposição imediata estão definidos acima.

Ao encerrar, o bioma envia os jogadores ao hub e fecha as masmorras abertas a partir dele. Se alguém estiver dentro de uma dessas masmorras, também vai direto para o hub. [Destino da saída da masmorra](encontros-e-masmorras.md#destino-da-saída)

## Dentro do bioma

- **Entrada e risco.** A região perto do ponto de entrada começa numa faixa de dificuldade em torno do nível de referência. Mais longe, os inimigos ficam mais fortes e aparecem regiões de risco.
- **Encontros temáticos.** Conforme aumenta a distância do centro, surgem mais conjuntos com inimigos mais fortes. Eles podem ter baús e abrir portais para masmorras do mesmo tema. [Encontros e masmorras](encontros-e-masmorras.md)
- **Exemplo de escala.** Uma expedição aberta por um personagem de nível 50 poderia ter inimigos de nível 40 a 60 perto da entrada e chegar a 70 ou 80 nos pontos mais difíceis. Os números descrevem a curva desejada e ficam sujeitos a teste.
- **Meta coletiva e chefe (docs v1.1.0, 2026-12-05, MVP).** Os jogadores avançam uma meta de pontos para chamar o chefe final do bioma. A meta é de **75 pontos por jogador** presente na expedição — 1 jogador: 75, 5 jogadores: 375, 10 jogadores: 750. Os pontos variam por inimigo: inimigo normal tier 1 vale 1, tier 2 vale 2, tier 3 vale 3; miniboss vale 10; conjunto temático completo vale 15; chefe de masmorra vale 25. A meta é difícil de propósito: jogando focado por uns 30 minutos o grupo consegue, sobrando ~10 minutos de folga para exploração e loot dentro dos ~40 minutos do portal. A meta e a dificuldade geral também sobem com o nível do portal, com drops mais valiosos. O mapa é procedural **com limite** e população por zona (docs v1.7.0). O risco cresce com a distância, enquanto o avanço até o chefe depende do objetivo coletivo.
- **Derrotas dentro da masmorra valem metade (docs v1.2.0, 2026-12-05, MVP).** Para a meta do chefe, derrotar inimigos dentro de uma masmorra conta **metade dos pontos** do valor no bioma: inimigo normal tier 1 vale 0,5, tier 2 vale 1, tier 3 vale 1,5; miniboss vale 5. O chefe de masmorra continua valendo **25 pontos**.

## Loot por contribuição

O mínimo de dano dá acesso ao XP e ao saquinho individual. A vida máxima do inimigo é a referência para medir o percentual de dano de cada jogador. **Decisão docs v1.1.0 (2026-12-05, MVP):** para ter direito a XP e loot, é preciso ter causado pelo menos **5% da vida máxima** de um inimigo normal, **10%** de um miniboss e **15%** de um boss. O saque caído fica no chão até o portal encerrar. O saque também tem um saquinho público. [Recompensas e saquinhos de loot](../itens/recompensas-de-combate.md)

As masmorras que surgem dentro do bioma são desvios da expedição. O chefe da masmorra conta 25 pontos para a meta do chefe final, e as derrotas comuns dentro da masmorra contam metade dos pontos (ver acima).

[Voltar a Fases e mapas](fases.md) · [Perguntas para a próxima rodada](../producao/perguntas-sobre-biomas-e-hub.md)

## Barra de progresso coletiva e minimapa (docs v1.7.0, 2026-12-05)

- A meta de 75 pontos por jogador vira uma **barra de progresso coletiva visível**: enche com **qualquer atividade** (bicho normal, conjunto, masmorra — valores acima), sem alvo específico obrigatório.
- **Marcos:** em **25%, 50% e 75%** nasce evento ou miniboss; em **100%** libera o boss final do bioma.
- **Minimapa:** começa **preto para todo mundo**; conforme os jogadores exploram, a área revelada desbloqueia **para todos**. Evento, miniboss forte e boss final **pintam a área no minimapa e aparecem para todos**, mesmo em área ainda não revelada.
- **Loot por limiar:** acima do mínimo de contribuição (5%/10%/15%), a chance do loot pessoal **não sobe** com dano extra (docs v1.7.0).
