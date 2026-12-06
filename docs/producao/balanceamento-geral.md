---
estado: em definição
versao-docs: v2.2.0
data-decisoes: 2026-12-05
---

# Tese de balanceamento geral

Consolidação (docs v1.6.0; revisada em docs v1.7.0 após a pesquisa do Realm of the Mad God e em docs v1.8.0, 2026-12-05, após a rodada de catálogo/XP/poção/biomas/raças) de como as peças já aprovadas se encaixam. Esta nota **não cria número novo**: ela junta os números que moram nas notas de cada sistema, mostra as contas que eles implicam e aponta onde ainda falta número. Valores marcados como iniciais são para playtest.

**Objetivo de ritmo:** gameplay média para lenta. Portal de ~40 minutos, meta do chefe em ~30 minutos focados com ~10 de folga, e nível ~30–35 (talvez 40) em 10–12 horas de jogo.

## 1. DPS efetivo igual sob risco entre classes de ataque

- Âncora nível 1: básico de arma Ruim ≈ **20 DPS por alvo** (Mago 19,36; Cavaleiro 19,80). Rotação de 8 s: Mago 21,48 DPS, Cavaleiro 21,63 DPS — diferença de ~0,7%. Números em [Balanceamento inicial](balanceamento-inicial.md).
- Regra (v1.7.0, substitui a igualdade literal): **mesmo DPS efetivo base e máximo sob risco comparável** — alcance, exposição e tempo em alcance entram na conta. A âncora de ~20 DPS nível 1 continua valendo como ordem de grandeza; o que muda é que DPS de planilha igual com alcance diferente **não** é mais o critério, porque a classe segura dominaria. A ponderação dinâmica fica para a calibragem, sem número novo aqui. Janela curta de **8 s**, sustentada de **30 s**, margem de equivalência **±10%**. Suporte/tanque/cura têm DPS menor, pós-MVP. [Dano e defesas](../mecanicas/dano-e-defesas.md)
- Consequência: nenhum item do catálogo futuro pode quebrar o teto — item melhor muda *como* o dano sai (área, ritmo, efeito), e o orçamento total continua o mesmo entre classes comparáveis. Catálogo comum gerado por fórmula (base × multiplicador de raridade), item único de boss à mão, encantamento dentro do orçamento do item e bônus de raça pequeno: tudo dentro de **um teto total raça + item + encantamento** (docs v1.8.0).

## 2. HP e dano dos inimigos contra esse DPS

Valores nível 1 em [Inimigos do Campo Inicial](../fases/inimigos-do-campo-inicial.md), com defesa aplicada ao DPS de ~20:

| Tier | HP | Defesa | DPS efetivo | Tempo para matar (solo) | Dano do bicho |
| --- | ---: | ---: | ---: | ---: | ---: |
| Tier 1 | 60 | 0% | ~20 | ~3 s | 6 |
| Tier 2 | 150 | −10% | ~18 | ~8 s | 12 |
| Tier 3 (miniboss) | 600 | −20% | ~16 | ~38 s | 20 |
| Boss | 3000 | −30% | ~14 | ~3,5 min | 30 |

- Leitura: tier 1 é retorno rápido (3 s), tier 2 pede compromisso, miniboss é um evento de ~40 s solo (menos em grupo, que é o desenho — a primeira vitória é um miniboss), e o boss solo é longo de propósito: ele foi feito para grupo e para a meta coletiva, não para farm solo rápido.
- Do outro lado: o jogador nível 1 tem 80 HP (Mago) ou 90 HP (Cavaleiro). Um tier 1 tira 6 por golpe (~7% da vida do Mago), um tier 2 tira 12 (~15%), o boss tira 30 (~38%). Sem regeneração em combate, 3–4 golpes de tier 2 sem poção já colocam o Mago em risco — o risco aparece cedo, como pede a primeira sessão.
- **HP de miniboss/boss escala com o nº de jogadores** (docs v1.8.0) — sem isso, o boss de ~3,5 min solo cai em menos de 1 min com 5 jogadores. Curva de escala é calibragem de playtest.
- Escala: **+15% de HP e dano por nível do mundo acima do 1**. Para o tempo de matar não explodir, o DPS do jogador precisa crescer em ritmo parecido via nível, atributo e item — essa curva de crescimento do jogador **ainda não tem número** (ver §8).

## 3. Spawn e meta do chefe no portal de 40 minutos

- **População por zona + conjunto-setpiece com respawn em outro lugar** (v1.7.0, substitui o spawn constante em anel): grupos de 3–12, conjuntos de 15–25 com chance de 25%/40%/55% (perto/meio/longe), miniboss no conjunto 15%/30%/50%, masmorra ao matar conjunto 35%. [Encontros e masmorras](../fases/encontros-e-masmorras.md)
- Meta: **75 pontos por jogador** (T1=1, T2=2, T3=3, miniboss=10, conjunto=15, chefe de masmorra=25; dentro da masmorra, metade, exceto o chefe).
- Conta de sanidade: os pontos e os tempos de matar **não mudaram** na v1.7.0, então a ordem de grandeza continua — 75 em ~30 minutos focados, com conjuntos (15) e minibosses (10) acelerando. O que muda é a **fonte** dos bichos: sem spawn em anel, a densidade por zona precisa entregar bicho suficiente no caminho; se a zona for rala demais, a meta atrasa por falta de alvo, não por risco. Por isso densidade por zona e teto de ativos viram os dois números a calibrar no playtest, e a barra coletiva com marcos (25/50/75/100%) dá leitura do ritmo sem exigir alvo específico.
- Densidade detalhada em docs v1.8.0: perto 3–6 quase só T1, meio 6–12 T1/T2, longe 12–25 T2/T3, conjunto 15–25; teto de ativos fechado em **200 bichos vivos por portal** (docs v2.1.0, calibragem de playtest). O gargalo da meta é achar bicho, não matar — tempo de respawn segue para calibrar no playtest.

## 4. Loot: raridade sobe com risco, não com sorte solta

- Base por tier × nível do mundo (×1 a ×3) × distância (×1 a ×2). [Tabela de loot](../itens/tabela-de-loot.md)
- Exemplo do desenho: Incomum de tier 1 vai de 5% (perto, mundo baixo) a 20% (longe, mundo 25). O primeiro item Incomum — a primeira vitória — é alcançável no primeiro miniboss (tier 3: 40% Incomum na base), sem depender de sorte rara.
- Mítico e Único ficam fora da tabela base; item único de fonte específica (v1.7.0) é a reserva aprovada. Loot pessoal é por limiar de contribuição e a chance **não sobe** acima dele — em grupo grande, o risco econômico é a garantia de pelo menos 1 item por elegível multiplicar itens; o topo continua probabilístico e a bag pública é 1 só, o que segura a inflação. Se o playtest mostrar inundação, o ajuste é na garantia, não no limiar.

## 5. XP e curva de nível

- Fórmula: **XP individual = XP base × (dano / vida máxima)**, só acima do mínimo (5%/10%/15%); passivo de party de 0,5% por jogador. [Recompensas](../itens/recompensas-de-combate.md)
- **XP base fechado em docs v1.8.0:** T1 10, T2 30, miniboss 150, boss 1000, escalando moderado com nível do mundo/distância. Conta de sanidade: portal focado solo (30 T1 + 15 T2 + 2 minibosses) rende ~1.050 XP antes da escala.
- **Curva suave +5% a +8% por nível** (docs v1.8.0) para fechar ~30–40 em 10–12 horas, mantendo o desenho 1–10 rápido, 10–25 médio, 25–40 lento. A sugestão de +20%/nível foi descartada na revisão: pediria ~98 mil XP acumulados até o nível 30 e levaria dezenas de horas. O XP exigido exato fechou em docs v2.0.0: nível 1→2 pede 100 XP, +6% por nível; a escala por nível do mundo/distância segue calibragem.

## 6. Poções, regeneração e armadura

- **Poção em % do máximo (docs v1.8.0, substitui os valores fixos):** vida Ruim 15%, Normal 30%, Incomum 50% da vida máxima; mana igual em %; cooldown de uso (sugestão inicial 10 s). A revisão pegou os dois extremos: 20/50 HP fixos ficariam obsoletos com o crescimento de HP, e o corte pela metade (10 HP) era menos que um golpe de tier 2 (12) — poção ignorável. Em % com cooldown ela salva de um erro sem virar spam nem sustentar a luta inteira. [Taxonomia de itens](../itens/taxonomia-de-itens.md)
- Como a regeneração é zero em combate e volta após 5 s sem dano, a poção continua a única cura dentro da luta — o estandarte de regeneração (docs v1.8.0) só aumenta a regeneração base fora de combate, sem autocura em combate. O craft básico (3 essências) mantém a poção Ruim acessível sem virar recurso infinito.
- Armadura: padrão único de velocidade/defesa por peso, sem penalidade de mana, com percentuais fechados em docs v2.0.0 (leve/média/pesada e defesa por raridade, teto de redução total de 50%) — números na [taxonomia](../itens/taxonomia-de-itens.md#rodada-docs-v200-2026-12-05).

## 7. Economia: o que já fecha e o que não fecha

- Fecha: venda a 50% **sobre o preço pago** (raridade maior na compra 10%/2% sem arbitragem, docs v1.8.0), loja avulsa só de item de base como catch-up (item forte só de boss/masmorra), pacotes ofensivo/defensivo gambling por classe + poções/cosméticos/mobília/personalização (nem todos no MVP, taxas depois), troca de tudo item por item, moeda intransferível e que não se perde na morte. Morte mais leve (equipados ficam, mochila cai) reduz a destruição de itens da economia — compensado pela queda da mochila, pela perda de 20% de XP e pelo custo da poção de retorno; se o estoque inflar, o ajuste é preço/craft, não voltar ao drop de 100%.
- Fecha também (docs v2.0.0): preços base, multiplicador de preço por raridade, custo do item de portal e valor dos materiais — números na taxonomia. Seguem abertos só taxas/quantidades finas dos pacotes e quais pacotes entram no MVP (pauta).

## 8. Onde ainda falta número (sem inventar) — revisado em docs v2.2.0

1. **Valor do teto total** raça + item + encantamento + árvore (regra fechada, valor em playtest) e ponderação dinâmica do DPS efetivo sob risco.
2. **Taxas e quantidades finas dos pacotes** e quais pacotes entram no MVP.
3. **Escala de XP** por nível do mundo/distância (XP exato por nível fechado na v2.0.0).
4. **Crescimento do DPS/HP do jogador por nível** em calibragem, para acompanhar os +15% por nível do mundo dos inimigos (regra de crescimento fechada na v2.0.0).
5. **Tempo de respawn** e curva de HP de miniboss/boss por nº de jogadores (teto de 200 vivos/portal fechado na v2.1.0).
6. **Lista dos 3 itens/texturas/cosméticos por boss**, chance de queda de cada material, nome/chance do material de upgrade e lista de papéis de embrulho.
7. **Proteções de morte** além da base e receita/preço da poção de retorno.

[Roadmap](roadmap.md) · [Decisões em aberto](decisoes-em-aberto.md) · [Balanceamento inicial](balanceamento-inicial.md)

## 9. Revisão v1.7.0 (Realm of the Mad God) — o que foi conferido

As decisões da pesquisa foram conferidas contra esta tese e **não quebram os números-âncora**: DPS ~20 nível 1, tempos de matar por tier, meta de 75 pontos em portal de ~40 min, loot por risco e curva lenta (nível 30–40 em 10–12 h) continuam como estavam. O que mudou foi regra, não número: DPS virou efetivo sob risco, spawn virou população por zona, morte ficou mais leve (equipados ficam) com poção de retorno como saída custosa, e o loot pessoal ganhou limiar sem escalada de chance. Os riscos novos são de calibragem — densidade por zona, garantia de item por elegível em grupo grande e inflação por morte mais leve — e estão apontados nas seções 3, 4 e 7, sem número inventado.

## 10. Revisão v1.8.0 — o que foi conferido

Veredito da revisão: **na reta no desenho; o risco era tamanho do MVP e dois números (XP e poção), corrigidos nesta versão.** O núcleo não muda (hub → portal → bioma ~40 min, meta coletiva, morte com perda, gameplay média-lenta, DPS efetivo sob risco, mecânicas antes de arte, 3 biomas, Mago/Cavaleiro). O que a rodada adiciona é quantidade — 147 bichos, catálogo em todas as raridades, 18 padrões, encantamentos, 5 raças, itens de boss — e as travas para ela não explodir o trabalho são: esqueleto de ataque por família + modificador (com passada bicho por bicho depois), catálogo por fórmula, encantamento dentro do orçamento, raça dentro do teto total e pacotes nem todos no MVP. Contradições corrigidas no lugar: poção fixa antiga → % com cooldown; pacote só cosmético → ofensivo/defensivo gambling + cosméticos com papéis separados; autocura do estandarte → aumento de regeneração fora de combate; raridade maior na compra sem probabilidade → 10%/2% com venda sobre preço pago; README e versionamento ainda em v1.7.0 → atualizados (com a linha da v1.7.1 que faltava no histórico).

## 11. Revisão v1.9.0 (integração do branch do Codex) — o que foi conferido

Enxerto sobre o main, sem merge direto: os números-âncora não mudam. A árvore enxuta (15 passivos/classe, caminhos genealógicos opcionais de dano/velocidade/defesa/utilidade) cabe no orçamento até a referência de nível 40 porque a especialização de habilidade saiu do MVP e os trechos obrigatórios 1/3/2/4 foram remapeados como quantidade de passivos por trecho, com a primeira habilidade no nível 2 sem raiz paga antes. O **teto total único raça + item + encantamento + árvore** fecha a trava que faltava contra empilhamento de bônus (valor numérico é calibragem de playtest, sem número inventado); passivo de regeneração só fora de combate preserva o invariante de que, em combate, cura só de poção. Custos/recargas das fichas conferem com a v1.8.0 e as divergências antigas do main (arma básica de renascimento, DPS igual literal) foram corrigidas no lugar.

## 12. Revisão v2.0.0 — o que foi conferido

Veredito: **na reta, com escopo do MVP menor e mais seguro.** Floresta Negra e gelo saem do MVP (só Prado), o que corta o maior risco de quantidade sem mudar o núcleo. Armadura leve/média/pesada e defesa por raridade fecham com teto de redução total de 50%; poção acima de Incomum em % com cooldown de 10 s não vira spam nem obsoleta; multiplicadores de atributo/preço e preços base dão conta econômica sem arbitragem (venda sobre preço pago); XP 100 +6%/nível fecha 30–40 em 10–12 h; crescimento só por atributo/item evita ganho escondido; encantamento subdividido, com chance 5–75% por raridade, elemental só no básico e bolsa de runas mandando no elemento, dentro do teto total e sem empatar com habilidade; vampirismo e sorte com teto pequeno; amuletos únicos sem virar obrigatório; botas sem pulo, com mini dash e congelar água. Passada mob a mob do Prado com teto de invocação e dano por padrão. Contradições corrigidas: MVP de 3 biomas → só Prado; 10 anéis → 11 tipos (equipagem 5 numa mão); catálogo/preços/XP/armadura/encantamento em aberto → fechados. Roadmap recontado em 86% (30/35), sem inflar.


## 13. Revisão v2.1.0 — o que foi conferido

Rodada de fechamento sem número-âncora novo: o teto de **200 bichos vivos por portal** é calibragem de playtest e conversa com a densidade por zona (perto 3–6, meio 6–12, longe 12–25, conjunto 15–25) sem faltar alvo para a meta de 75 pontos/jogador nem pesar no servidor; se o playtest mostrar zona vazia ou peso, ajusta-se o teto, não a meta. Poção de retorno (3 iniciais, fora de combate, 6 s, dano forte cancela) mantém a saída custosa sem virar fuga de combate. Papel de embrulho só visual não entra em conta de poder. Passivos (15/classe, dano/defesa/velocidade/utilidade) seguem dentro do teto total único, e a defesa contra crítico reduz só o dano extra dentro desse teto. Portal de iniciante fixo com reposição imediata e saída de masmorra em grupo de 60 s fecham as perguntas reaproveitadas sem mudar ritmo. Arte e som ficam para o final. Roadmap recontado e mantido em 86% (30/35), sem inflar.

## 14. Auditoria v2.2.0 — o que foi conferido

Auditoria de organização antes de arte e som, sem número-âncora novo e sem reabrir decisão fechada: os números-âncora (DPS ~20 nível 1, tempos de matar por tier, meta de 75 em ~40 min, XP 100 +6%/nível, poção em % com cooldown, teto de redução de 50% e teto total único) seguem coerentes entre si. O que a auditoria corrigiu foi texto velho em notas antigas que ainda dizia "pendente" para coisas fechadas na v2.0.0/v2.1.0. O que resta é arte/som (final), calibragem de playtest e itens pós-MVP da pauta — não decisão de design nova.

## 15. Conferência v2.4.0 (fechamento para pausa) — o que foi conferido

Rodada só de organização, referência visual, estado da arte e pausa: **nenhuma mecânica nova, nenhum número novo e nenhuma decisão fechada reaberta**. Os números-âncora seguem coerentes entre si: DPS efetivo sob risco em torno de 20 no nível 1, tempos de matar por tier, meta de 75 pontos por jogador em portal de cerca de 40 min, XP exato 100 +6%/nível, poções em % com cooldown, teto de redução total de 50% e teto total único de bônus. Buff/debuff de raça por classe continua plausível apenas como bônus pequeno dentro do teto total raça + item + encantamento + árvore, sem decidir DPS nem travar classe; o valor do teto e as demais calibragens continuam para playtest, sem número inventado. O projeto não saiu da reta de design; a pausa é de momento e de custo da pixel art, não uma mudança de conceito. Roadmap mantido em 89% (31/35), sem inflar.
