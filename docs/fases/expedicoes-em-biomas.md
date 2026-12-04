---
estado: brainstorm
---

# Expedições procedurais e portais

A [área de biomas do hub](../mundo/hub-e-vida-social.md) concentra dois caminhos para sair em expedição. O jogador pode abrir um portal por iniciativa própria ou usar um portal público aberto pelo servidor.

## Portal aberto por um jogador

1. O jogador compra com moeda do jogo um item de preço acessível, com custo suficiente para a compra ser uma escolha.
2. O item abre um portal. O destino é sorteado entre tipos de bioma com probabilidades diferentes. A raridade faz parte do sorteio.
3. O nível de quem abriu define o nível de referência da expedição. O mapa do bioma é gerado proceduralmente.
4. O tipo de bioma muda os inimigos, o loot e as masmorras que podem aparecer. As probabilidades e o momento em que o destino é revelado ficam em aberto.

## Portal público aberto pelo servidor

A primeira expedição começa por um portal público disponível na ala de biomas. A cada hora, o servidor recalcula a média de nível dos jogadores presentes e renova a rotação, com destinos sorteados em faixas abaixo, próximas e acima da média. Os portais abertos pelos jogadores coexistem com os públicos.

**Exemplo do brainstorm.** Com 100 jogadores e média de nível 40, o servidor poderia abrir três biomas aleatórios com níveis de referência 20, 40 e 60. Quantidade de pessoas, número de portais e faixas são valores de exemplo.

## Duração e acesso

O relógio da expedição começa quando o bioma abre. A instância encerra após uma hora, mesmo que a meta coletiva ou o chefe ainda estejam pendentes. Se o chefe final for derrotado antes, a instância encerra naquele momento.

Enquanto o bioma estiver ativo, quem atender ao limite de nível pode entrar e sair a qualquer momento. Para portais públicos ou abertos por jogadores, o nível de referência do bioma pode ficar até **25 níveis acima** do personagem, inclusive. Um jogador nível 25 entra num bioma nível 50. Um bioma nível 51 ultrapassa o limite. Os 25 níveis são o valor inicial para balancear.

A rotação pública é a agenda de geração de portais. A duração de cada expedição começa quando ela abre. Fica em aberto como garantir um portal elegível para iniciantes em servidores com média alta e se um portal público encerrado cedo é reposto antes da próxima rotação.

Ao encerrar, o bioma envia os jogadores ao hub e fecha as masmorras abertas a partir dele. Se alguém estiver dentro de uma dessas masmorras, também vai direto para o hub. [Destino da saída da masmorra](encontros-e-masmorras.md#destino-da-saída)

## Dentro do bioma

- **Entrada e risco.** A região perto do ponto de entrada começa numa faixa de dificuldade em torno do nível de referência. Mais longe, os inimigos ficam mais fortes e aparecem regiões de risco.
- **Encontros temáticos.** Conforme aumenta a distância do centro, surgem mais conjuntos com inimigos mais fortes. Eles podem ter baús e abrir portais para masmorras do mesmo tema. [Encontros e masmorras](encontros-e-masmorras.md)
- **Exemplo de escala.** Uma expedição aberta por um personagem de nível 50 poderia ter inimigos de nível 40 a 60 perto da entrada e chegar a 70 ou 80 nos pontos mais difíceis. Os números descrevem a curva desejada e ficam sujeitos a teste.
- **Meta coletiva e chefe.** Os jogadores avançam uma meta grande de inimigos derrotados. Quando a meta é atingida, aparece o chefe final do bioma. O risco cresce com a distância, enquanto o avanço até o chefe depende do objetivo coletivo.

## Loot por contribuição

O mínimo de dano dá acesso ao XP e ao saquinho individual. A vida máxima do inimigo, o número de jogadores que o atingiram e os níveis entram no cálculo. O saque também tem um saquinho público. [Recompensas e saquinhos de loot](../itens/recompensas-de-combate.md)

As masmorras que surgem dentro do bioma são desvios da expedição. Fica em aberto se as derrotas dentro delas também contam para a meta do chefe final.

[Voltar a Fases e mapas](fases.md) · [Perguntas para a próxima rodada](../producao/perguntas-sobre-biomas-e-hub.md)
