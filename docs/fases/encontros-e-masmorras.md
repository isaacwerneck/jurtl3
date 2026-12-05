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
4. **Saída em grupo (docs v1.3.0, confirmada em docs v2.1.0 — pergunta reaproveitada fechada).** Quando o boss cai, a saída abre por **60 segundos**. Quem não sair volta ao hub sozinho quando o tempo acaba, sem perder nada além do que já tinha.

## Destino da saída

- **Bioma ativo.** Ao usar a porta de saída dentro dos 60 segundos, o jogador volta ao ponto exato do bioma em que entrou na masmorra. Se os 60 segundos acabarem com o jogador ainda dentro, ele volta ao hub sozinho (docs v1.3.0, 2026-12-05 — esta regra substitui a anterior, que devolvia ao ponto do bioma também no fim da contagem).
- **Bioma encerrado.** Se a expedição acabar enquanto o jogador estiver na masmorra, a masmorra encerra junto e ele volta direto ao hub, mesmo se ainda estiver no meio do encontro. O [encerramento do bioma](expedicoes-em-biomas.md#duração-e-acesso) tem prioridade sobre a contagem de 60 segundos.

[Voltar a Fases e mapas](fases.md)

## Spawn por zona e conjuntos-setpiece (docs v1.7.0, 2026-12-05 — valores iniciais para playtest)

Substitui o spawn constante em anel em volta do player (v1.6.0) pelo modelo do Realm of the Mad God, aprovado pelo Isaac: **população por zona + conjunto com respawn em outro lugar**. Densidade e tier sobem com a distância do spawn/centro; a recompensa é ancorada na geografia, não farmável parado no mesmo ponto.

- **População por zona (densidade detalhada em docs v1.8.0):** perto do spawn grupo pequeno de **3–6 bichos**, quase só tier 1; meio do mapa **6–12**, tier 1 e 2; longe **12–25**, tier 2 e 3 aparecendo. Grupo normal segue de 3–12 na faixa perto/meio, tiers misturados. Tier dentro do grupo: perto T1 80% / T2 20% / T3 0%; meio 60/35/5; longe 40/45/15. A quantidade total sobe com a distância e com o nível do bioma — tier 1 continua aparecendo bastante, entram mais tier 2 e tier 3 junto (não é troca).
- **Conjunto como setpiece:** identidade e lugar reconhecíveis — acampamento de goblin, ninho de besouro, clareira de elfo, toca de lobo, poça de slime. **15–25 bichos do mesmo tipo**, construção em volta em **60%** dos casos. Marca no minimapa ao aproximar ou ao virar evento.
- **Chance de conjunto** (por encontro que nasce na zona): perto 25%, meio 40%, longe 55%. O nível do mundo não define conjunto — só a distância.
- **Miniboss dentro do conjunto:** perto 15%, meio 30%, longe 50%.
- **Respawn:** conjunto limpo respawna **em outro lugar**, nunca no mesmo ponto na hora. Região limpa fica um tempo sem repovoar para aquele jogador; para outro, pode.
- **Masmorra:** matar o conjunto pode abrir masmorra do mesmo tipo em **35%** dos casos.
- **Teto de bichos ativos (docs v2.1.0):** **200 bichos vivos por portal**, como calibragem inicial de playtest (ajusta no teste), para não faltar alvo em grupo nem pesar no servidor. Substitui a leitura anterior de teto só por zona sem número fechado.
- Nota: miniboss no conjunto é probabilístico, conforme a tabela acima — não é todo conjunto que tem miniboss.

## Boss de evento, fases e telegraph (docs v1.7.0)

- **Boss de evento** nasce num marco da barra de progresso coletiva (ver [Expedições](expedicoes-em-biomas.md)) ou num conjunto, marca no minimapa para todos e, ao morrer, **destrava masmorra rara ou portal**.
- **Fases por % de HP:** miniboss tem **3 fases** (muda em 66% e 33% de HP); boss tem **6 fases**. Cada fase muda o padrão de ataque — shotgun, radial, espiral, dash e afins.
- **Teto de adds vivos:** miniboss até **6**, boss até **12**. Morreu um add, pode nascer outro, sem passar do teto.
- **Telegraph:** ataque forte sempre avisa antes — sombra no chão mostrando onde vai bater, ou som. Dá tempo de sair da área.
- O ataque de cada bicho e de cada boss (formato, sombra, velocidade, padrão, dano) será detalhado depois, **bicho por bicho**, definindo e revisando tudo de cada um (docs v1.8.0).

## Padrões de ataque e esqueleto por família (docs v1.8.0, 2026-12-05)

Inspiração: Undertale, Deltarune, The Binding of Isaac, Enter the Gungeon, Mario e afins. **18 padrões aprovados**, com tempos, velocidades e tamanhos variados:

- Reto (mira no player) · Leque (3–5 projéteis em arco) · Radial (círculo para todo lado) · Espiral (girando) · Ricochete (bate na parede e volta) · Divide (um projétil vira vários) · Persegue (curva atrás do player) · Chuva (cai do céu com sombra no chão) · Onda no chão (avança em linha) · Pulo com sombra (cai onde o player estava)
- Lento e grande (projétil enorme devagar) · Rápido e pequeno (rajada veloz) · Carregado (segura e solta forte) · Atrasado (para no ar e depois acelera) · Zigue-zague · Bumerangue (vai e volta) · Mina no chão (explode depois) · Raio em linha (aviso fino e depois dano)

**Esqueleto por família + modificador por variação:** cada família tem um ataque base e a variação muda um detalhe (ex.: aranha base joga teia, venenosa joga teia com veneno, mãe bota ovo) — variedade sem desenhar 147 ataques únicos. Quem fica com qual padrão e o dano de cada um ficam para a passada bicho por bicho. Regra de orçamento a respeitar nessa passada: padrão denso (radial, espiral, chuva) pede dano por projétil menor, senão vira bullet hell contra 80–90 HP.

**HP de miniboss/boss escala com o nº de jogadores** (docs v1.8.0): sem escala, boss feito para ~3,5 min solo cairia em menos de 1 min com 5 jogadores. A curva de escala é calibragem de playtest.
