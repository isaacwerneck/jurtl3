# Roadmap de design

O roadmap acompanha a **definição da documentação de design**. Cada critério vale 1 ponto quando definido, meio ponto quando há uma direção ou rascunho e zero quando está em aberto. Os percentuais são a leitura da última medição. O progresso geral soma os pontos dos critérios.

## Situação atual

**89% de definição geral**, com 31 pontos em 35 critérios. A coluna de critérios traz as contagens na ordem **definidos / parciais / em aberto**.

Medição mantida em docs v2.4.0 (2026-12-06): fechamento para pausa, sem mecânica nem número novo; referência de escala/leitura das screenshots e estado real da primeira leva registrados, sem aprovar silhueta nem fechar critério parcial. **Recontagem v2.4.0: 89% mantidos (31/35), sem inflar.** Medição anterior em docs v2.3.0 (2026-12-05): book técnico de arte e som fechado (sprite pequeno tipo Realm, tile/personagem 16, contorno de 1px, paleta saturada da imagem de referência, chão quieto, animação na fórmula do Realm, HUD Realm/League, telegraph visual e sonoro, cena-teste e stylesheets mínimas). **Recontagem v2.3.0: 89% (31/35), sem inflar** — só o pilar de arte anda (50%→70%: escala de leitura fecha como definido; cena/paleta e direção sonora seguem parciais porque cores exatas, timbres e rascunhos ainda vão ser testados; premissa segue parcial). Medição anterior em docs v2.2.0 (2026-12-05): auditoria de organização antes de arte e som, sem decisão nova; **recontagem v2.2.0: 86% mantidos (30/35), sem inflar** — os parciais restantes são arte/som (final), calibragem de playtest e itens pós-MVP da pauta. Medição anterior em docs v2.1.0 (2026-12-05): arte e som para o final, teto de 200 vivos por portal, poção de retorno, papel de embrulho e passivos confirmados e as 4 perguntas reaproveitadas fechadas. **Recontagem v2.1.0: 86% mantidos (30/35), sem inflar** — a rodada confirma e fecha perguntas de regra já contadas nos critérios definidos e não fecha nenhum parcial restante (percurso fino, calibragem de combos/pesado, proteções de morte, fluxo social e arte seguem parciais). Medição anterior em docs v2.0.0 (2026-12-05): catálogo com multiplicadores/preços, XP exato, crescimento, armadura/poções, encantamentos, anéis/amuletos/botas/costas, raças e passada mob a mob do Prado fechados; Floresta Negra e gelo saíram do MVP (só Prado), então o parcial de fichas dos outros biomas deixa de ser critério do MVP. **Recontagem v2.0.0: 86% (30/35), sem inflar** — Biomas e Itens fecham o parcial (90%→100%), Hub fecha preços (70%→80%); Primeira sessão e Combate seguem 90% (percurso fino e calibragem), Morte 90% e Arte 50%. Medição anterior em docs v1.9.0 (2026-12-05), após a integração do branch do Codex como enxerto (fichas separadas, árvore enxuta genealógica com 15 passivos/classe, simulador sem Central). **Recontagem v1.9.0: 81% mantidos (28,5/35), sem inflar** — o enxerto refina critérios já definidos (combate/classes) e não fecha nenhum parcial restante: catálogo gerado, XP exato, fichas dos outros biomas, preços e arte seguem como estavam. Medição anterior em docs v1.8.0, após a rodada de catálogo/XP/poção/biomas/raças e a revisão de balanceamento. **Recontagem v1.8.0: 81% mantidos (28,5/35), sem inflar** — a rodada fecha formato e números de direção (XP base e faixa da curva, poção em %, densidade, listas dos 3 biomas, 5 raças, pacotes), mas nenhum critério parcial fecha por inteiro: catálogo ainda não gerado, XP exato por nível e crescimento do jogador faltam, fichas/drops/ataques da Floresta Negra e do gelo faltam, preços faltam e arte segue depois das mecânicas. Histórico: em docs v1.7.1 entrou encantamentos como trabalho futuro (desenvolvido na v1.8.0 como regra, tipos ainda em aberto). **Recontagem v1.7.0: 81% mantidos (28,5/35), sem inflar** — as decisões do Realm (loot por limiar, barra coletiva com minimapa, conjunto-setpiece, boss de evento com fases/telegraph, item único de fonte específica, poção de retorno, DPS efetivo sob risco, spawn por zona, morte com equipados e loja catch-up) refinam critérios que já estavam definidos e não fecham nenhum critério parcial restante: catálogo, XP base, inimigos dos outros biomas do MVP, proteções de morte, preços e arte continuam parciais/em aberto como estavam. Justificativa histórica da recontagem anterior (73% → 81%, v1.6.0):

- **Combate 80% → 90%:** as habilidades do Cavaleiro já estavam fechadas desde a v1.0.0 (o critério parcial estava defasado) e a v1.6.0 fechou janelas de DPS, margem de equivalência, DPS igual entre classes de ataque, duas mãos e o padrão único de armadura. Resta parcial a calibragem fina de combos e pesado.
- **Itens 70% → 90%:** a fórmula de XP por contribuição fechou o critério parcial; o critério em aberto do catálogo virou parcial (o formato do catálogo está definido — 1 item por categoria, todas as raridades — mas os itens ainda não foram gerados).
- **Hub 50% → 70%:** layout quadrado do hub e casa detalhada fecharam dois critérios; seguem parciais o fluxo social fino, os preços e o estoque (composição definida, preços após o catálogo).
- **Arte 40% → 50%:** a premissa genérica foi anotada, saindo de em aberto para parcial; identidade visual e direção sonora seguem para depois das mecânicas.
- Primeira sessão, Biomas e Morte seguem em 90%: a v1.6.0 detalhou fluxo, spawn e escala do item básico, mas os critérios parciais restantes (conteúdo inicial fino, inimigos dos outros biomas do MVP e proteções de morte) continuam parciais — sem inflar a conta.

| Pilar | Critérios | Progresso | Próxima decisão que faz avançar |
| --- | --- | --- | --- |
| [Primeira sessão](primeiros-dez-minutos.md) | 4/1/0 | **90%** | Percurso fino da primeira sessão |
| [Combate, classes e progressão](../personagens/classes-e-personalizacao.md) | 4/1/0 | **90%** | Calibrar combos, pesado e passivos da árvore enxuta |
| [Biomas, masmorras e cooperação](../fases/expedicoes-em-biomas.md) | 5/0/0 | **100%** | MVP só Prado; Floresta Negra e gelo pós-MVP |
| [Morte e persistência](../mecanicas/morte-e-retorno.md) | 4/1/0 | **90%** | Proteções de morte além da base nova (equipados ficam, mochila cai, poção de retorno) |
| [Itens e recompensas](../itens/recompensas-de-combate.md) | 5/0/0 | **100%** | Calibragem fina de valores em playtest |
| [Hub, economia e social](../mundo/hub-e-vida-social.md) | 3/2/0 | **80%** | Fluxo social fino; maquinários da casa pós-MVP |
| [Arte, mundo e áudio](../arte/book-identidade-visual.md) | 2/3/0 | **70%** | Pausado: retomar pelo ajuste do Mago e conferência em preto; depois stylesheets e cena-teste |

## Marcos de documentação

Os marcos são temas, não sequência — o marco 3 andou antes de o 2 fechar de vez, e isso é o estado real do projeto.

| Marco | Situação | Entrega que fecha a etapa |
| --- | --- | --- |
| 1. Ciclo principal | Concluído | Percurso do portal inicial ao destino do primeiro drop, com retorno após a morte. [Exemplo de percurso](percurso.md#exemplo-de-percurso) |
| 2. Combate e progressão | Quase fechado | Fichas, habilidades, movimentação, árvore, DPS efetivo sob risco e curva de nível definidos; falta calibragem fina. [Rodada 2](rodada-2-combate-e-classes.md) |
| 3. Dano, loot e equipamentos | Quase fechado | Catálogo, preços, XP, poção e encantamentos com números fechados; falta calibragem fina. [Tese de balanceamento](balanceamento-geral.md) |
| 4. Biomas, hub e apresentação | Pausado | Hub e casa definidos, MVP só com o Prado e passada mob a mob fechada; Floresta Negra e gelo pós-MVP; book de arte e som fechado (v2.3.0), estado da exploração registrado (v2.4.0), faltam aprovação de rascunhos, stylesheets e cena-teste. |

Arte e som ficaram para o final e o book fechou em docs v2.3.0, depois de mecânicas, inimigos, itens, balanceamento e biomas. Em docs v2.4.0 o projeto foi pausado sem cancelamento definitivo; protótipo, MVP e implementação só depois da retomada, dos rascunhos aprovados e da cena-teste. Ver [Pausa e retomada](pausa-e-retomada.md).

## Critérios usados na medição

| Pilar | Definidos | Parciais | Em aberto |
| --- | --- | --- | --- |
| Primeira sessão | Fluxo de criação e visita ao hub · Primeira expedição por portal público · Volta ao hub com item repetido e referência de preço · Portal de iniciante fixo e primeira vitória · XP exato por nível (v2.0.0) | Percurso fino | — |
| Combate, classes e progressão | Comandos e habilidades equipadas · Movimentação por classe · Pontos, árvore e pré-requisitos · DPS efetivo sob risco, janelas e margem, duas mãos, armadura com percentuais e crescimento por nível (v1.6.0–v2.0.0) | Calibragem de combos e pesado | — |
| Biomas, masmorras e cooperação | Portais e teto de entrada · Dificuldade por distância e conjuntos · Duração e retorno · Liberação de mundos, spawn por zona com densidade, conjunto-setpiece, barra coletiva/minimapa e masmorra · MVP só Prado com passada mob a mob (v2.0.0) | — | — |
| Morte e persistência | Perda de itens e XP · Histórico de pontos · Morte com equipados retidos, mochila no chão e poção de retorno (v1.7.0) · Moeda e duração do saque | Proteções de morte | — |
| Itens e recompensas | Saques por limiar e condições de XP · XP base e exato · Taxonomia, tabela de loot, item único de boss e craft básico · Loja de base, pacotes e troca de tudo · Catálogo com multiplicadores, preços e encantamentos (v2.0.0) | — | — |
| Hub, economia e social | Valor oficial, venda e troca item por item · Layout quadrado do hub e casa detalhada · Preços e custo do portal (v2.0.0) | Fluxo social fino · Maquinários da casa (pós-MVP) | — |
| Arte, mundo e áudio | Direção de sprites em pixel art 2D e referência principal · Escala de leitura com câmera (tamanhos e contorno do book, v2.3.0) | Cena e paleta do primeiro bioma (regra fechada, cores exatas no teste) · Premissa genérica anotada (v1.6.0) · Direção sonora (regra fechada, timbres no teste) | — |

[Pauta de decisões em aberto](decisoes-em-aberto.md) · [Tese de balanceamento geral](balanceamento-geral.md) · [Voltar à produção](producao.md)
