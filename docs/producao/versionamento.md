# Versionamento do Jurtl3

Versão atual da documentação: **docs v1.8.0** (2026-12-05)
Versão atual do jogo: **pré-alfa — só documentação, sem jogo jogável ainda**

## Duas versões separadas

O projeto tem duas linhas de versão, para não misturar o que foi decidido no papel com o que já dá para jogar:

- **Documentação — `docs vX.Y.Z`**: o que está decidido e registrado nos markdowns.
- **Jogo — `jogo vX.Y.Z-estágio`**: o que já existe como build jogável, com estágio `alpha`, `beta` ou `release`.

## Versão da documentação — SemVer

Formato `docs vMAJOR.MINOR.PATCH`, seguindo o SemVer:

- **MAJOR (X)**: muda o conceito do jogo, o ciclo principal ou uma regra que quebra decisões anteriores. Ex.: `docs v2.0.0`.
- **MINOR (Y)**: uma decisão ou um marco fechado, uma seção nova ou uma classe aprovada. Ex.: `docs v1.1.0`.
- **PATCH (Z)**: correção, clarificação ou ajuste de texto sem mudar a decisão. Ex.: `docs v1.1.1`.

Exemplos de evolução: `docs v1.0.0` → `docs v1.1.0` → `docs v1.1.1` → `docs v1.1.2` → `docs v1.2.0`.

Cada commit versionado traz um resumo do que mudou, os arquivos alterados e a nova versão no topo da mensagem.

## Versão do jogo — estágios

Formato `jogo vX.Y.Z-estágio`:

- **Pré-alfa**: só documentação. É onde o projeto está agora. Não há versão de jogo.
- **Alfa**: primeiro protótipo jogável. Começa em `jogo v0.1.0-alpha`, e a primeira alfa completa é `jogo v1.0.0-alpha`.
- **Beta**: jogo jogável com os sistemas principais, em teste. Primeira beta: `jogo v1.0.0-beta`.
- **Release / público**: primeira versão para o público: `jogo v1.0.0`.

A versão do jogo só avança quando há uma build. Decisão no papel não sobe a versão do jogo.

## Histórico

| Versão da documentação | Data | O que fechou |
| --- | --- | --- |
| docs v1.8.0 | 2026-12-05 | Rodada de decisões revisada e balanceada: catálogo inicial por categoria gerado por fórmula de raridade (item único de boss à mão), encantamentos ativo/passivo dentro do orçamento do item com chance de vir, XP base por tier (boss 1000) e curva suave +5–8%/nível, poção em % do máximo com cooldown, densidade por zona com números, 18 padrões de ataque com esqueleto por família + modificador (depois bicho por bicho), Floresta Negra e gelo com 38/10/1 igual ao Prado (147 bichos nos 3 biomas), 5 raças com buff/debuff pequeno por classe dentro de teto total, loja avulsa só de base com raridade maior 10%/2% e venda sobre preço pago, pacotes ofensivo/defensivo gambling por classe + poções/cosméticos/mobília/personalização (nem todos no MVP), aljava e estandarte fechados (estandarte aumenta regeneração base fora de combate, sem autocura em combate), 3 itens únicos por boss + texturas/cosméticos, cinto confirmado, HP de miniboss/boss escala com nº de jogadores. Roadmap recontado e mantido em 81% (28,5/35), sem inflar. |
| docs v1.7.1 | 2026-12-05 | Mecânica de encantamentos entra como trabalho futuro no roadmap e na pauta de decisões em aberto (itens podem vir com encantamentos, vários tipos, ativos e passivos). Roadmap mantido em 81% (28,5/35). |
| docs v1.7.0 | 2026-12-05 | Pesquisa do Realm of the Mad God (wiki, documentos oficiais, fórum e gameplay) revisada contra a tese de balanceamento, sem quebrar os números-âncora. Adaptado: loot pessoal por limiar de contribuição sem escalada de chance, barra de progresso coletiva com marcos e minimapa que revela para todos, conjunto como setpiece com respawn em outro lugar, boss de evento com fases por %HP/teto de adds/telegraph, item único de fonte específica e poção de retorno (começa com 3, fora de combate, 6 s, dano forte cancela). Reconsiderado: DPS igual vira DPS efetivo sob risco, spawn constante em anel vira população por zona, morte derruba só mochila/inventário e mantém equipados (sem arma básica), meta do chefe conta qualquer atividade, loja de 12 h é catch-up/cosmético e loot do boss definido. Roadmap recontado e mantido em 81% (28,5/35), sem inflar. |
| docs v1.6.0 | 2026-12-05 | Segunda passada de leitura de todos os arquivos + arrumação (status único no frontmatter: aprovado/em definição/ideia/rascunho; um dono por número; perguntas respondidas marcadas; decisoes-em-aberto como índice puro; stubs de seção mantidos após confirmar que são índices de navegação) misturada com as decisões das Listas A e B aprovadas pelo Isaac: catálogo inicial (1 item por categoria, todas as raridades), preços após o catálogo, fórmula de XP, poções e craft básico, duas mãos (cajado é duas mãos), armadura padrão único sem penalidade de mana, roleta mínima (4 raças, spin de classe só Mago/Cavaleiro), MVP com 3 biomas, spawn blindado com porcentagens, perder nível tranca o mundo sem perder progresso, arte depois das mecânicas, DPS igual entre classes de ataque (janelas 8 s/30 s, margem ±10%), anéis 5 numa mão, troca de tudo, loja rotativa de 12 em 12 horas, sistemas emergentes como tempero com travas de desempenho, hub quadrado, slots cosméticos separados, casa detalhada com portal grátis, história genérica anotada, números de inimigo por tier, curva de nível média-lenta (30–40 em 10–12 h) e sem protótipo/MVP por enquanto. Nova tese de balanceamento geral consolidando DPS, inimigos, loot, spawn, XP, poções, armadura e curva. Roadmap recontado: 81% (28,5/35). |
| docs v1.5.0 | 2026-12-05 | Tabela de loot padronizada para todos os biomas (base por tier, multiplicador por nível do mundo e por distância do spawn); fichas resumidas de todos os inimigos do Campo Inicial (slimes, goblins, elfos, lobos, besouros, 2 minibosses por família e Árvore Gigante com 4 variações elementais); flecha não é consumível — ataque básico infinito; itens de costas por classe (aljava do Arqueiro, bolsa de runas do Mago, estandarte de guerra do Cavaleiro) ditando recarga, velocidade de ataque e tipo do tiro. Roadmap segue 73% (25,5/35) — o catálogo de itens gerados continua em aberto. |
| docs v1.4.0 | 2026-12-05 | Miniboss de masmorra fechado (só acima do nível 10, no máximo 2 — 70% nenhuma, 25% com 1, 5% com 2); inimigos do Campo Inicial com lista de nomes aprovada e sistema de variações de inimigos; slimes de Grama e de Orvalho destrinchados (parcial) e essência verde como material básico Ruim; taxonomia de itens fechada (arma primária, armadura com pesos, acessórios, consumíveis, materiais, especiais, craftáveis e personalização), loja detalhada com chance de raridade maior na compra, criação de personagem com spin de raça e classe (3 spins para cada, item de spin só por drop ou pacote) e casa fora do hub, em outro mundinho por portal. Roadmap recontado: 73% (25,5/35). |
| docs v1.3.0 | 2026-12-05 | Bioma iniciante Campo Inicial (Prado Verde) e primeira vitória; 6 biomas aprovados (Floresta Negra, Cavernas Cavernosas, Pântano Molhado, Deserto Árido, Brasa, Geada); pré-requisitos da árvore e trava por perda de nível; saquinhos de loot; desenho da loja com venda a 50% e 5 pacotes; vasos e baús da masmorra; saída da masmorra em grupo (60 s, volta ao hub); contribuições pequenas; XP de party com passivo de 0,5% por jogador; tecnologia fechada — PC primeiro, Phaser 4 + Colyseus + Node/TypeScript + MongoDB, tudo gratuito, Aseprite para arte, construção 100% com IA. Preços e catálogo de itens pendentes — dependem da geração dos itens. Roadmap recontado: 71% (25/35). |
| docs v1.2.0 | 2026-12-05 | Sistemas emergentes aprovados para o MVP: 4 elementos (Fogo, Gelo, Raio, Água), superfícies, status com um primário por vez, tabelas de interação elemento×elemento / elemento×superfície / elemento×status / habilidades×elementos, biomas como dial de dificuldade e travas anti-dominância; números são valores iniciais para playtest. Desenho de masmorra definido para o MVP: progresso linear, bichos espalhados, boss final com recompensas e loot, vasos no caminho com chance de drop básico, vida, mana, pouco dinheiro, bicho ou armadilha, e talvez baús e miniboss (a definir do que depende). Derrotas dentro de masmorra contam metade dos pontos para a meta do chefe (normal 1→0,5, miniboss 10→5; chefe de masmorra continua 25). |
| docs v1.1.0 | 2026-12-05 | Números do Marco 2 fechados para o MVP: custos e recargas das habilidades do Mago, custos e recargas de movimentação das duas classes, nós obrigatórios por trecho 1, 3, 2, 4 com 1 ponto de árvore na criação, crítico base 1,5× com 5% + 1% por Destreza (proteção reduz o dano extra), regeneração só fora de combate. Perguntas 7–10 respondidas: portal de iniciante fixo com mais portais conforme os players ficam online, liberação de mundo por nível individual ou média da party, loot até o portal encerrar e moeda que não se perde na morte, contribuição mínima 5%/10%/15%, portal de ~40 min e meta do chefe de 75 pontos por jogador. |
| docs v1.0.0 | 2026-12-04 | Primeira versão versionada. Cavaleiro aprovado para o MVP: 4 habilidades e melhorias, Guarda e Réplica abrindo a árvore, movimentação com as 3 opções (só 1 equipada, no X), nós da árvore mistos, ordem do Mago após o Orbe livre para embaralhar, árvores com o mesmo número de nós por trecho em todas as classes, todas as habilidades equipáveis juntas nos slots 1–9 com mini-inventário. |
