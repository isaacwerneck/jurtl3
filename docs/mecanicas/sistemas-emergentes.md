---
estado: aprovado
versao-docs: v1.6.0
data-decisoes: 2026-12-05
---

# Sistemas emergentes do Jurtl3 — elementos, superfícies e status

**Status:** aprovado pelo Isaac para o MVP, na noite de 2026-12-04 (00:08 de 2026-12-05, horário de Brasília).
**Docs:** v1.2.0 (2026-12-05) — aprovado para o MVP.
**Origem:** reel do Leonardo Moreira sobre comportamento emergente (Dwarf Fortress, gatos bêbados) → princípio anotado → mapa de sistemas → pesquisa profunda em Dwarf Fortress e Zelda: Breath of the Wild / Tears of the Kingdom. A página com simulador é uma referência externa, fora deste repositório.
**O que este documento é:** a base de mecânica/sistema a ser implementada no MVP, exatamente com as fórmulas e técnicas da pesquisa. Não é GDD final fechado: os números são valores iniciais para playtest, a serem polidos depois.
**O que não é:** não substitui os GDDs já aprovados (Mago, Cavaleiro, combate, morte, progressão). Não contradiz nenhuma decisão de MVP: morte derruba itens e perde 20% do XP, moeda NÃO se perde na morte, árvores com mesmo nº de nós por trecho, todas as habilidades equipáveis juntas nos slots 1–9, movimentação só uma equipada por vez, no X.

**Nota de compatibilidade (docs v1.2.0).** Os números das Tabelas 1–4 são propostas para playtest. Onde este documento dá um efeito base para uma habilidade já aprovada em ficha (por exemplo, a Guarda do Cavaleiro ou os cooldowns de dash/teleporte), valem os números da ficha aprovada — [Cavaleiro](../personagens/cavaleiro.md), [Mago](../personagens/mago.md), [Dano, defesas e DPS](dano-e-defesas.md). Este documento define as *interações* entre elementos, superfícies, status e habilidades, não os custos/recargas das habilidades.

## 1. Princípio

Não programar cada cenário à mão. Definir regras simples por sistema e deixar o resultado surgir da interação entre eles.

Regra prática: antes de scriptar um evento, perguntar "isso já sai das regras que a gente tem?" Se sim, deixar emergir. Se não, decidir se vale criar a regra ou deixar de fora.

Dois modelos de referência, com lições opostas e complementares:

- **Dwarf Fortress — emergência por profundidade de simulação.** Um modelo genérico (materiais com propriedades numéricas, tiles com nível de líquido e temperatura, criaturas como árvore de partes do corpo, síndromes como efeitos temporizados ligados a materiais) rodando em todo lugar, sem script por evento. O caso dos gatos bêbados, explicado pelo próprio Tarn Adams à PC Gamer: taverna derruba álcool no chão → qualquer líquido cobre os pés de quem passa → gatos se lambem para se limpar e ingerem o que estava nas patas → a dose da síndrome é escalada pelo tamanho do corpo, e para um gato uma dose inteira era um caneco. Ninguém escreveu código de "gato bêbado". Quatro sistemas escritos em épocas diferentes se encontraram. Lição para o Jurtl3: **não copiar a profundidade** (temperatura por material, pressão de fluido, ingestão/fisiologia). Copiar só a ideia de estado interno da IA (ver §6).
- **Zelda: Breath of the Wild / Tears of the Kingdom — emergência por simplicidade.** O "motor de química" da Nintendo, apresentado na GDC 2017, tem só 3 regras e 5 elementos. Lição para o Jurtl3: **copiar esta arquitetura.**

### As 3 regras do Zelda (verificadas, GDC 2017)

- **Elementos** — sem forma sólida constante: fogo, água, gelo, eletricidade, vento.
- **Materiais** — coisas sólidas: árvores, pedras, "até o personagem e as armas".
- **Regra 1:** elementos mudam o estado de materiais.
- **Regra 2:** elementos mudam o estado de outros elementos.
- **Regra 3:** materiais não influenciam o estado de outros materiais diretamente.

A Regra 3 é o freio: toda interação tem que passar por um elemento, o que impede o sistema de virar ruído imprevisível.

### O que NÃO foi verificado

As durações exatas em segundos dos status no Zelda e as taxas de propagação do fogo nunca foram publicadas pela Nintendo. A GDC nomeia as regras, não o modelo de dados. Por isso **todas as durações e números do §4 em diante são propostas nossas para playtest**, marcadas como tal — não são "os números do Zelda".

## 2. Decisões de arquitetura para o Jurtl3

- **4 elementos só:** Fogo, Gelo, Raio, Água. Sem vento, sem óleo como elemento, sem veneno, sem terra (por enquanto). Vento é substituído por dash/teleporte e knockback; óleo é uma *superfície*, não um elemento.
- **3 tipos de coisa, estilo Zelda:** Elementos (transitórios: projétil, zona, efeito de tile), Materiais/Atores (jogador, inimigos, caixas, barris — cada um com tags de propriedade), Superfícies (o tile sob um ator).
- **Um mediador por interação:** um elemento nunca danifica direto o alvo de outro elemento; ele escreve um *estado* (num tile ou num ator), e outras regras leem esse estado. É isso que faz a tabela ser componível.
- **Uma tabela de interação, uma ordem de resolução fixa.** Resolver nesta ordem, a cada tick: (1) superfícies dos tiles atualizam (espalhar/decair), (2) elementos atingem tiles/atores e escrevem estados, (3) status tickam (DoT, timers), (4) IA lê os estados e escolhe comportamento. Ordem fixa evita bugs dependentes de ordem e deixa as cadeias reproduzíveis.

## 3. Modelo de dados (mínimo, proposto)

```text
Tile:
  surface:  stone | grass | wood | water | ice | sand | oil_slick | scorched
  wet:      0..1        # 0 seco, 1 encharcado; decai
  burning:  0..1        # intensidade; 0 = não está queimando
  frozen:   bool        # tile de água/gelo congelado sólido (andável)
  charge:   0..1        # carga elétrica num tile molhado/metálico; decai rápido

Actor (jogador, inimigo, caixa, barril):
  tags:     flammable | conductive | metal | immune_fire | immune_freeze | ...
  status:   none | burning | wet | frozen | shocked | slowed | taunted
            # NO MÁXIMO UM status primário por vez (ver §4) + wet como flag separada
  status_t: segundos restantes
  hp, speed, ... (stats existentes — sem mudança)
  ai_flags: afraid | taunted | alerted | fleeing     # 2–4 booleanos, lição do DF
```

**Por que um status primário só:** a regra do Zelda de que dano elemental "não acumula enquanto o inimigo está sob o efeito de um status similar" é o dispositivo anti-degeneração. Um slot só força *sequenciamento* (congelar → quebrar → queimar) em vez de empilhar tudo de uma vez, e deixa a UI trivial (um ícone + timer).

**Tile vs ator:** um tile guarda *estado de superfície* (wet/burning/frozen/charge); um ator guarda *estado de corpo* (burning/wet/frozen/shocked/slowed). Um ator parado num tile herda o estado do tile uma vez por tick (com checagem, não continuamente, para evitar loops de re-trigger).

## 4. Tabelas de regras (propostas — valores iniciais para playtest)

### Tabela 1 — Elemento × Elemento (quando dois elementos se encontram no mesmo tile/ator)

|  | Fogo | Gelo | Raio | Água |
|---|---|---|---|---|
| **Fogo** | — | Fogo derrete Gelo (tile/ator) → Água (molhado) | — | **Água apaga Fogo**; tile vira Molhado, ator perde Queimando |
| **Gelo** | Derretido por Fogo → Molhado | — | Gelo *não* é condutor, a não ser Molhado | **Gelo congela Água** → Congelado (andável); congela ator Molhado → Congelado |
| **Raio** | — | — | — | **Raio + Água/Molhado → Chocado em área**: todos os atores Molhados/condutores nos tiles molhados conectados sofrem choque |
| **Água** | Apaga Fogo | Congela para Gelo | Conduz Raio | — |

### Tabela 2 — Elemento × Superfície (tile)

| Superfície | Fogo | Gelo | Raio | Água |
|---|---|---|---|---|
| **Grama (seca)** | Incendeia; **espalha 1 tile / 0,5 s** para grama seca adjacente; grama queimando dá DoT a atores sobre ela; fogo morre após 4 s, deixando Queimado (não reacende) | — | — | Vira Molhada; não incendeia enquanto Molhada |
| **Madeira (piso, caixa, barril)** | Incendeia; queima 6 s, depois é destruída (caixa dropa loot / barril explode — ver Tabela 4) | — | — | Madeira molhada não incendeia |
| **Água (rasa)** | Apagado no contato | Congela → gelo andável por 8 s, depois derrete | **Conduz**: carga espalha para todos os tiles de água conectados por 1 s; atores na água ficam Chocados | — |
| **Gelo (água congelada)** | Derrete → Água | — | Conduz só se Molhado por cima | Derrete → Água |
| **Pedra** | — (sem espalhar) | — | — | Vira Molhada (escorregadia: +10% velocidade de movimento, −controle — proposta) |
| **Mancha de óleo** | Incendeia na hora; queima forte (2× DoT) por 3 s, depois Queimado; fogo espalha *através* do óleo a 2 tiles / 0,5 s | — | — | Lava o óleo → Pedra Molhada (óleo removido) |
| **Areia** | — | — | — | Absorve água: Molhado some em 1 s (sem condução) |
| **Queimado** | Não reacende (aceiro) | — | — | Vira Molhado, depois Pedra |

### Tabela 3 — Elemento × Status do ator (durações propostas — ajustar no playtest)

| Status atual → | Atingido por Fogo | Atingido por Gelo | Atingido por Raio | Atingido por Água |
|---|---|---|---|---|
| **Normal** | **Queimando 3 s**, 4 HP/s, sem lentidão; espalha para ator Inflamável adjacente no contato (0,5 s) | **Congelado 2 s** (não move/não age; próximo golpe dá 2× — emprestado do 3× do Zelda, reduzido para 2× num RPG mais rápido) | **Chocado 1,5 s** (stun; derruba guarda / interrompe cast; atores metálicos/condutores tomam +50%) | **Molhado 5 s** (sem dano; habilita condução e congelamento) |
| **Queimando** | Renova para 3 s | **Apagado → Molhado 3 s** (vapor, sem dano) | Chocado *substitui* Queimando (1,5 s) | **Apagado → Molhado 5 s** |
| **Molhado** | Seca → Normal (vapor), sem Queimando | **Congelado 2,5 s** (molhado congela *mais tempo* — recompensa pelo setup) | **Chocado 2 s + área**: choque pula para outros atores Molhados num raio de 2 tiles | Renova Molhado 5 s |
| **Congelado** | **Quebra**: derrete → Molhado, e o golpe dá 2× | Renova Congelado (máx. 3 s) | **Chocado 1,5 s** (ator congelado conduz; gelo quebra → Molhado) | — (continua Congelado) |
| **Chocado** | Queimando *depois* que o choque acaba (sem empilhar — um status por vez) | Congelado *depois* que o choque acaba | Renova Chocado (máx. 2 s) | Renova Molhado por baixo; choque persiste |
| **Lento** (da zona de lentidão) | Queimando (lento persiste como flag separada, não status primário) | Congelado substitui Lento | Chocado substitui Lento | Molhado (lento persiste) |

**Princípios da Tabela 3 — só 4, é isso que o jogador precisa aprender:** (a) opostos se cancelam (fogo ↔ gelo/água); (b) molhado *amplifica* o próximo elemento (congelar mais tempo, choque em área); (c) congelado *amplifica* o próximo golpe físico (2×); (d) sem empilhar o mesmo status — só renovar, com teto.

### Tabela 4 — Habilidades × Elementos / Superfícies / IA

Habilidades do escopo fixo: **explosão em área, zona de lentidão, guarda/taunt, giro, dash/teleporte (X)**, nos slots 1–9. Cada habilidade é *agnóstica a elemento* por padrão e ganha um elemento do elemento equipado / arma / bioma do jogador — lição do Fuse do TOTK: um novo portador multiplica os elementos antigos.

| Habilidade | Efeito base (proposta) | + Fogo | + Gelo | + Raio | + Água | Reação da IA |
|---|---|---|---|---|---|---|
| **Explosão em área** (slot, ex. 1–3) | Dano em área, knockback, destrói caixas/barris | Deixa **chão Queimando** (grama/madeira) por 3 s; detona manchas de óleo e barris explosivos (cadeia: barril → barril) | Deixa **chão Congelado** (água → gelo andável; atores Congelados 1 s) | Deixa **Carga** em tiles molhados/metálicos (1 s); choca atores Molhados na área | Deixa **chão Molhado** (5 s); apaga chão Queimando | Inimigos com *medo* do centro da explosão fogem 2 s se HP < 30%; senão ficam *alertas* e convergem |
| **Zona de lentidão** (slot) | Zona de 3 tiles de raio, 4 s: atores dentro movem/atacam 50% mais devagar | Zona também **Queima** (DoT, mas duração da zona −1 s — o fogo consome ela) | Zona também **Congela** atores que ficam 1,5 s (aí a zona acaba) | Zona **Choca** atores Molhados ao entrar (uma vez por ator) | Zona vira **chão Molhado** (sem lentidão, mas habilita combos de congelar/chocar) | Inimigos *evitam* entrar numa zona de lentidão visível se tiverem ataque à distância; inimigos corpo a corpo contornam se houver rota alternativa (tratar a zona como tile de custo alto no pathfinding) |
| **Guarda / Taunt** (Cavaleiro, slot) | Guarda: bloqueia dano frontal 2 s, −50% dano; Taunt: inimigos num raio de 4 tiles miram o Cavaleiro por 3 s | Guardar um ator Queimando *espalha* Queimando para o atacante no bloqueio (retaliação) | Guarda *bloqueia* Congelamento (gelo quebra no escudo); Taunt em bioma de gelo atrai inimigos congelados para quebrar no escudo | Guarda **conduz**: bloquear um ataque de Raio choca *os dois* lados, a não ser que o Cavaleiro esteja isolado (escudo não metálico) — trade-off deliberado | Guarda lava Queimando (se o Cavaleiro estiver Molhado, a guarda também apaga ele mesmo) | Inimigos **provocados** ignoram o Mago, vão para o Cavaleiro e atacam *só* ele; taunt passa por cima de `medo` (coragem), mas não de `congelado/chocado` (não pode agir) |
| **Giro** (Cavaleiro / Mago corpo a corpo, slot) | Dano 360° ao redor do jogador, knockback | Giro *espalha* Queimando do jogador para os inimigos atingidos; giro pela grama incendeia ela | Giro *quebra* inimigos Congelados (2×, consome Congelado) | Giro *desvia* Raio para inimigos Molhados num raio de 1 tile de um inimigo atingido | Giro *respinga* Molhado nos inimigos atingidos (aplica Molhado 3 s) | Inimigos atingidos pelo giro sofrem knockback e ficam *alertas*; inimigos com HP baixo atingidos pelo giro ficam com *medo* e fogem |
| **Dash / Teleporte (X)** | Dash curto (Cavaleiro) / blink (Mago) com i-frames 0,2 s, cooldown 3 s | Dash *através* do fogo deixa rastro Queimando (1 s); dash *para fora* do fogo apaga o jogador | Dash *sobre* água congelada é seguro (sem escorregar); dash *para dentro* de um ator Congelado quebra ele | Dash *através* de um tile Carregado choca quem dá o dash, a não ser que seja depois que a carga decai (telegraph: tile pisca) | Dash *através* da água deixa rastro Molhado; dash *para fora* da água seca o jogador | Dash *quebra* o alvo do Taunt por 1 s (inimigos perdem o rastro — "pra onde foi?"); teleporte atrás de um inimigo deixa ele *alerta* (ele vira) em vez de backstab grátis |

**Assimetria de classe (proposta):** habilidades do Mago *aplicam* elementos à distância (explosão, zona de lentidão são portadoras elementais); habilidades do Cavaleiro *exploram* elementos no corpo a corpo (guarda/taunt/giro convertem um estado existente em dano ou controle). Nenhuma classe deve conseguir fazer a cadeia inteira sozinha — o Mago prepara Molhado/Congelado, o Cavaleiro quebra/provoca dentro disso (jogador solo ainda consegue com dois slots, mas custa dois cooldowns). É o dispositivo anti-estratégia-dominante: o combo mais forte (Molhado → Choque em área, Molhado → Congelar → Quebrar) sempre custa *duas* ações e um setup legível.

## 5. Biomas — superfícies como dial de dificuldade (proposta)

Biomas procedurais (via portais do hub) devem diferir *só* na mistura padrão de superfícies e no elemento ambiente, não em regras novas:

| Bioma | Superfícies padrão | Regra ambiente | Estratégia dominante (contrabalançada) | Contrapeso presente no bioma |
|---|---|---|---|---|
| **Brasa / fogo** | Grama seca, madeira, queimado, manchas de óleo | Calor ambiente: Queimando dura +1 s; chuva nunca cai | Spam de fogo (queimar tudo) | Inimigos resistentes a fogo; poças de água (Molhado) como aceiros; tiles queimados não reacendem |
| **Geada / gelo** | Água, gelo, neve (como areia: absorve Molhado) | Frio ambiente: atores Molhados viram Congelados após 3 s se não secarem; movimento −10% no gelo | Travar em congelamento (perma-freeze) | Braseiros / tochas como fontes permanentes de calor; inimigos congelados quebram por 2×, então congelar é *setup*, não vitória |
| **Tempestade / raio** | Água, pisos metálicos, pedra | Raio periódico: golpe telegrafado (faíscas 1 s antes) atinge o ator metálico/condutor mais alto num raio | Raio em área via água | Ilhas de pedra seca (sem condução); cobertura de madeira/não metálica; equivalente a desequipar metal = escudo de madeira do Cavaleiro |
| **Pântano / água** | Água rasa, lama (Molhado, lento) | Molhado permanente em terreno baixo | Choque em área (tudo está Molhado) | Bancos de areia (absorvem Molhado, quebram condução); inimigos daqui *não* são condutores (tag anfíbio) |
| **Hub (seguro)** | Pedra, madeira | Sem elemento ambiente; um **pátio de treino** com uma de cada superfície (grama, água, óleo, boneco metálico) e botão de reset | — (experimentar não tem custo de morte) | — |

**Hub como ferramenta de legibilidade:** como a morte no Jurtl3 derruba os itens carregados e custa 20% do XP, experimentar num bioma é *caro*. O pátio de treino do hub, portanto, não é um mimo — é o dispositivo de justiça que deixa o jogador aprender a química sem pagar a penalidade de morte por isso. Colocar a tabela de interação numa parede do hub (no mundo: um bestiário / quadro do alquimista) para as regras serem descobertas *antes* do jogador arriscar uma run.

**Biomas aprovados para o MVP (docs v1.3.0, 2026-12-05):** a lista de biomas e suas superfícies está em [Biomas](../fases/biomas.md) — Campo Inicial (Prado Verde, bioma iniciante), Floresta Negra, Cavernas Cavernosas, Pântano Molhado, Deserto Árido, Brasa e Geada. As regras de ambiente de Brasa, Geada e Pântano desta seção continuam valendo; Tempestade segue como proposta, sem bioma aprovado ainda.

## 6. Anti-dominância, justiça e legibilidade — travas concretas (proposta)

- **Um status primário por ator, só renovar, tetos duros:** Queimando ≤ 4 s, Congelado ≤ 3 s, Chocado ≤ 2 s, Molhado ≤ 6 s, Lento ≤ 4 s.
- **Teto de cadeia:** um tile pode mudar de estado no máximo uma vez por 0,25 s; fogo espalha no máximo 1 tile por 0,5 s; um arco de choque pode pular no máximo duas vezes por cast. Sem loops infinitos (fogo não reacende queimado; choque não recarrega um tile que acabou de descarregar).
- **Imunidades de elite / chefe (padrão Zelda):** elites: duração de Congelado pela metade, Chocado não interrompe; chefes: imunes a Congelado e a Taunt, resistentes a Choque (stun → lentidão breve). Chefes *usam* o elemento: um chefe de fogo se cura enquanto Queimando, um chefe de gelo congela a própria arena — então o melhor elemento do jogador vira um problema naquela luta (balanceamento contextual).
- **Custos:** toda aplicação elemental custa um recurso que o jogador já tem — cooldown de habilidade (slots 1–9), cooldown de dash (X), ou um consumível (frasco de óleo, projétil tipo geleia). Sem elemento grátis e spammável. Os combos mais fortes custam dois cooldowns.
- **Telegraphs:** raio: faíscas + som 1 s antes; propagação de fogo: tile brilha laranja antes de incendiar; água congelada: cristais de gelo visíveis; choque em área: estalo + tile piscando. Uma cadeia letal tem que ser *visível* pelo menos 0,5 s antes de se completar.
- **Interação com a penalidade de morte (proposta — parâmetro da missão):** como a morte derruba os itens carregados + 20% do XP, *não* deixar que uma cadeia ilegível seja a causa da morte. Regra: um ator não pode ir de >50% do HP para morto por uma *única* cadeia elemental sem um telegraph prévio ao qual o jogador pudesse reagir. Se uma cadeia faria isso, limitar o dano dela a 50% do HP e mostrar um aviso ("Sobrecarregado!"). É a trava de "emergência injusta".
- **Feedback:** uma cor + um ícone por elemento, em todo lugar; anel de timer do status no ator; texto flutuante nomeando a *causa* nas três primeiras vezes que um combo acontece por run ("Molhado + Raio = Chocado!"); um som curto por mudança de estado; o quadro do hub (§5).

## 7. O que fica fora do MVP — e o que vem depois

**Fica fora (profundidade do DF — não copiar):**
- Temperaturas por material, transferência por SPEC_HEAT, pontos de fusão/ebulição por material. *No lugar:* um tile está Queimando ou não; um ator está Congelado ou não.
- Simulação de fluido / pressão / profundidade de líquido 0–7 / evaporação. *No lugar:* Molhado é um timer num tile.
- Rastreamento de contaminantes, ingestão, sangue/fluidos corporais, infecção, sabão/limpeza. *No lugar:* Água lava Queimando/Óleo — uma regra só.
- Fisiologia completa (camadas de tecido, órgãos, volume de sangue, doses escaladas por tamanho). *No lugar:* um pool de HP + um slot de status + 2–4 flags de IA.
- Vento como elemento, óleo como elemento, veneno, terra, culinária, crafting por química. *No lugar:* óleo como superfície, vento como knockback/dash.
- Memória / relacionamentos / luto de inimigos (espirais de tantrum). *No lugar:* flags `medo / provocado / alerta` que resetam ao limpar a sala.

**Fica fora (escopo do Zelda — não copiar ainda):**
- Motor de física completo (corpos rígidos estilo Havok, flutuabilidade, construção Magnesis/Ultrahand). *No lugar:* knockback + dash + estados de tile.
- Fuse / crafting que acopla elementos a todo item. *Depois:* um projétil "geleia" que carrega um elemento (o padrão Chuchu Jelly) é a adição mais barata de V2.
- Clima como simulação global. *Depois:* uma regra ambiente por bioma (§5) basta para o MVP.

**Checklist do MVP (entregar isso primeiro):** 4 elementos; 6 superfícies (grama, madeira, água, gelo, pedra, óleo); 5 status (Queimando, Molhado, Congelado, Chocado, Lento) com regra de um slot; Tabelas 1–3 implementadas como uma única tabela de interação orientada a dados (não cadeias de `if` por habilidade); as 5 habilidades da Tabela 4; 2 flags de IA (`medo`, `provocado`) + `alerta`; pátio de treino do hub + quadro no mundo; telegraphs + timers de status + texto flutuante de combo; travas do §6.

**V2 (só depois que a tabela do MVP for divertida):** geleia elemental arremessável; equipamento metálico/condutor (o material do escudo do Cavaleiro importa em tempestades); passarelas de água congelada como travessia; `rancor` inimigo (mira no jogador que matou seu aliado — a menor flag narrativa do DF); um segundo slot de status (para Molhado + Queimando coexistirem como "Vapor" — só se os playtests mostrarem que um slot é limitante demais).

**Expansões futuras, a planejar depois (ideia do Isaac, 2026-12-04):** montarias, novos sistemas de inimigos e outros sistemas em patches. Não entram no MVP, não estão desenhados aqui — este documento de elementos é a base a ser expandida, não o teto.

## 8. Exemplos jogados (proposta — cada um usa só regras do MVP)

1. **Mago, bioma Pântano:** explosão de Água → chão Molhado (5 s) → explosão de Raio no mesmo chão → Choque em área atinge todos os inimigos Molhados (stun 2 s). Custo: dois cooldowns. Contrapeso: inimigos nos bancos de areia não são atingidos.
2. **Cavaleiro, bioma Geada:** atrai inimigos para a água congelada → giro → quebra inimigos Congelados por 2×. Se o Cavaleiro estiver Molhado, ele congela também — então precisa dar dash (X) para fora antes do frio ambiente disparar.
3. **Cavaleiro, bioma Brasa:** guarda/taunt num grupo na grama seca → Mago (co-op) ou giro de fogo do Cavaleiro incendeia a grama → grupo Queima enquanto o Cavaleiro guarda no chão queimado (aceiro). O Cavaleiro também Queima se ficar na grama — posicionamento é a habilidade.
4. **Qualquer classe, bioma Tempestade:** um raio telegrafado está vindo; o jogador larga/joga uma arma metálica (ou fica na pedra) e o raio atinge um grupo Molhado em vez dele — o estado Molhado do inimigo, não um script, faz o trabalho.
5. **Zona de lentidão como armadilha, não botão de vitória:** zona de lentidão num gargalo + mancha de óleo atrás. Inimigos lentos na zona *ainda* não estão queimando; o jogador precisa incendiar o óleo (explosão de fogo) — se incendiar enquanto estiver dentro, queima também. A lentidão é o setup, o óleo é o payoff, a posição do jogador é o risco.
6. **Jogo consciente da penalidade de morte:** jogador com HP baixo no bioma Tempestade dá dash (X) por um tile de água carregado *depois* que o flash decai, em vez de andar por ele — o telegraph, não a sorte, é o que salva a run e os itens carregados.

## 9. Perguntas abertas (honestas, não resolvidas aqui)

1. Durações exatas dos status no Zelda em segundos e taxas de propagação do fogo — não verificadas, Nintendo nunca publicou. As nossas são propostas.
2. Quais slots (1–9) guardam quais habilidades, listas de habilidades do Mago vs Cavaleiro, e se há co-op. O exemplo 3 do §8 assume um jeito de aplicar dois elementos (dois slots, ou co-op); se o jogo for estritamente solo com um slot elemental, o combo Molhado → Choque precisa de um portador arremessável (geleia V2) para ser alcançável.
3. A matriz de interação com cobertura de 50–70% é uma heurística de um capítulo de design, não uma constante verificada.
4. Nenhuma engine foi escolhida para o Jurtl3, então este documento é agnóstico a engine por design. Performance (lição do lag de temperatura do DF) não pode ser quantificada até fixar engine e orçamento de tiles.

## Fontes

- PC Gamer — entrevista com Tarn Adams, gatos bêbados: https://www.pcgamer.com/how-cats-get-drunk-in-dwarf-fortress-and-why-its-creators-havent-figured-out-time-travel-yet/
- DF Wiki — Temperature: https://dwarffortresswiki.org/index.php/Creature_Tokens/SPEC_HEAT
- DF Wiki — Cleaning: https://dwarffortresswiki.org/index.php/Cleaning
- DataField — Ch. 9, estudo de caso Dwarf Fortress: https://datafield.dev/video-game-design/part-02/chapter-09/case-study-02.html
- GDC 2017 — "Breaking Conventions with Breath of the Wild" (resumo): https://gdad.wiki/wiki/sources/source-botw-breaking-conventions-gdc-2017
- Thumbsticks — GDC 2017, motor de química: https://www.thumbsticks.com/gdc-17-breath-of-the-wild-science-lies/
- GameFAQs — BOTW Damage Info (números da comunidade, não oficiais): https://gamefaqs.gamespot.com/wii-u/632936-the-legend-of-zelda-breath-of-the-wild/faqs/75488/damage-info
- Zelda Dungeon Wiki — Chuchu Jelly: https://www.zeldadungeon.net/wiki/Chuchu_Jelly
- DataField — Ch. 9, Key Takeaways: https://datafield.dev/video-game-design/part-02/chapter-09/key-takeaways.html
- Sirlin — Balancing Multiplayer Games, Pt 2 (Yomi Layer 3): https://www.sirlin.net/articles/balancing-multiplayer-games-part-2-viable-options
- Página com simulador (referência externa, fora deste repositório): artefato `Sistemas Emergentes do Jurtl3`.

## 10. Escopo e travas de desempenho (docs v1.6.0, 2026-12-05)

Decisão do Isaac: o sistema de elementos é **tempero, não o centro do jogo**. Poucas classes usam elemento — basicamente o **Mago** (e, no futuro, um druida ou um cavaleiro elemental); também aparece em **inimigos elementais, biomas elementais** (fogo, água, gelo) **e bosses**. Se todo mundo tiver elemento, tira a graça.

Travas para não pesar com muita gente jogando em vários biomas ao mesmo tempo:

- A simulação roda **só em volta do player / do que ele enxerga**, nunca no bioma inteiro.
- Superfície só nasce num **raio pequeno**, dura **poucos segundos** e **espalha no máximo 1 vez** — fogo não consome a floresta inteira: pega num pedaço e para, mesmo com grama do lado.
- **Teto de tiles ativos por portal** (valor a calibrar no playtest).
- Se pesar no teste, corta-se o escopo sem dó — a decisão de manter é condicional ao desempenho.
