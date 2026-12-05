---
estado: em definição
versao-docs: v1.6.0
data-decisoes: 2026-12-05
---

# Tese de balanceamento geral

Consolidação (docs v1.6.0, 2026-12-05) de como as peças já aprovadas se encaixam. Esta nota **não cria número novo**: ela junta os números que moram nas notas de cada sistema, mostra as contas que eles implicam e aponta onde ainda falta número. Valores marcados como iniciais são para playtest.

**Objetivo de ritmo:** gameplay média para lenta. Portal de ~40 minutos, meta do chefe em ~30 minutos focados com ~10 de folga, e nível ~30–35 (talvez 40) em 10–12 horas de jogo.

## 1. DPS igual entre classes de ataque

- Âncora nível 1: básico de arma Ruim ≈ **20 DPS por alvo** (Mago 19,36; Cavaleiro 19,80). Rotação de 8 s: Mago 21,48 DPS, Cavaleiro 21,63 DPS — diferença de ~0,7%. Números em [Balanceamento inicial](balanceamento-inicial.md).
- Regra: **mesmo DPS base e mesmo DPS máximo** (nível máximo, melhores itens) para todas as classes de ataque; muda o estilo e a distribuição. Janela curta de **8 s**, sustentada de **30 s**, margem de equivalência **±10%**. Suporte/tanque/cura têm DPS menor, pós-MVP. [Dano e defesas](../mecanicas/dano-e-defesas.md)
- Consequência: nenhum item do catálogo futuro pode quebrar o teto — item melhor muda *como* o dano sai (área, ritmo, efeito), e o orçamento total continua o mesmo entre classes comparáveis. É isso que o catálogo (1 item por categoria, todas as raridades) precisa respeitar ao ser gerado.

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
- Escala: **+15% de HP e dano por nível do mundo acima do 1**. Para o tempo de matar não explodir, o DPS do jogador precisa crescer em ritmo parecido via nível, atributo e item — essa curva de crescimento do jogador **ainda não tem número** (ver §8).

## 3. Spawn e meta do chefe no portal de 40 minutos

- Spawn constante em anel fora da visão, grupos de 3–12, conjuntos de 15–25 com chance de 25%/40%/55% (perto/meio/longe), miniboss no conjunto 15%/30%/50%, masmorra ao matar conjunto 35%. [Encontros e masmorras](../fases/encontros-e-masmorras.md)
- Meta: **75 pontos por jogador** (T1=1, T2=2, T3=3, miniboss=10, conjunto=15, chefe de masmorra=25; dentro da masmorra, metade, exceto o chefe).
- Conta de sanidade: um jogador solo matando tier 1 a cada ~3 s de combate, com deslocamento e grupos maiores no caminho, acumula pontos numa ordem de grandeza compatível com fechar 75 em ~30 minutos focados — principalmente porque conjuntos (15 pontos) e minibosses (10) aceleram a meta quando aparecem, e a chance deles sobe com a distância. O gargalo desenhado é o risco de ir longe, não a falta de bicho.
- O que falta calibrar: teto de bichos ativos por player e o tempo de respawn da região limpa. Sem esses dois, a conta acima é ordem de grandeza, não garantia.

## 4. Loot: raridade sobe com risco, não com sorte solta

- Base por tier × nível do mundo (×1 a ×3) × distância (×1 a ×2). [Tabela de loot](../itens/tabela-de-loot.md)
- Exemplo do desenho: Incomum de tier 1 vai de 5% (perto, mundo baixo) a 20% (longe, mundo 25). O primeiro item Incomum — a primeira vitória — é alcançável no primeiro miniboss (tier 3: 40% Incomum na base), sem depender de sorte rara.
- Mítico e Único ficam fora da tabela base, para fontes especiais ainda não definidas.

## 5. XP e curva de nível

- Fórmula: **XP individual = XP base × (dano / vida máxima)**, só acima do mínimo (5%/10%/15%); passivo de party de 0,5% por jogador. [Recompensas](../itens/recompensas-de-combate.md)
- Curva alvo: **1–10 rápido, 10–25 médio, 25–40 lento**, chegando a ~30–35 em 10–12 horas. Isso dá, em média, ~20 minutos por nível no trecho médio e bem mais no trecho lento — compatível com portais de 40 minutos rendendo poucos níveis no começo e fração de nível depois.
- **Falta o número que liga os dois:** o XP base de cada bicho e o XP exigido por nível. Sem eles, a curva é intenção, não conta fechada. É o próximo número a definir, junto com o catálogo.

## 6. Poções, regeneração e armadura

- Poção de vida Ruim cura 20 HP = **25% da vida do Mago nível 1**; Normal, 50 HP = 62%. Mana Ruim restaura 15 = 25% da mana do Mago (60) e 37% da do Cavaleiro (40). [Taxonomia de itens](../itens/taxonomia-de-itens.md)
- Como a regeneração é zero em combate e volta após 5 s sem dano, a poção é a única cura dentro da luta — e 25% por poção Ruim significa que ela salva de um erro, não sustenta uma luta inteira. O craft básico (3 essências) mantém a poção Ruim acessível sem virar recurso infinito, porque essência também é material de outras coisas.
- Armadura: padrão único de velocidade/defesa por peso, sem penalidade de mana. **Faltam os percentuais** de velocidade e defesa de leve/médio/pesado — sem eles, não dá para conferir se o pesado compensa a perda de velocidade de ataque no DPS sustentado de 30 s.

## 7. Economia: o que já fecha e o que não fecha

- Fecha: venda a 50%, loja rotativa de 12 em 12 horas com composição garantida, pacotes fixos, troca de tudo item por item, moeda intransferível e que não se perde na morte.
- Não fecha: **preços, custo do item de portal e valor dos materiais**. A decisão foi definir depois do catálogo, em 3 faixas — então hoje não existe conta de "quantas expedições pagam um baú", que é justamente o primeiro objetivo do jogador. Esse é o buraco econômico principal.

## 8. Onde ainda falta número (sem inventar)

1. **Catálogo gerado** (1 item por categoria, todas as raridades) — atributos por raridade e o teto de DPS máximo.
2. **Preços da loja, custo do item de portal e valor de materiais** — depois do catálogo, em 3 faixas.
3. **XP base por bicho e XP por nível** — para a curva 30–40 em 10–12 h virar conta.
4. **Crescimento do DPS/HP do jogador por nível** — para acompanhar os +15% por nível do mundo dos inimigos.
5. **Percentuais de armadura** (velocidade e defesa por peso) e os degraus restantes da tabela de poções.
6. **Teto de bichos ativos por player** e tempo de respawn da região limpa.
7. **Chance de raridade maior na compra** — mecânica aprovada, probabilidades a aprofundar.

[Roadmap](roadmap.md) · [Decisões em aberto](decisoes-em-aberto.md) · [Balanceamento inicial](balanceamento-inicial.md)
