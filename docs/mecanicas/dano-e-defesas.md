---
estado: em definição
---

# Tipos de dano e defesas

- **Dano físico, ligado à Força.** A onda da espada do Cavaleiro é o exemplo inicial.
- **Dano mágico, ligado à Inteligência.** O projétil da varinha do Mago é o exemplo inicial. A relação entre efeitos elementais e dano mágico será definida no catálogo.
- **Crítico (docs v1.1.0, 2026-12-05, MVP).** Dano base de **1,5×**, chance de **5% + 1% por ponto de Destreza**. A proteção própria contra crítico reduz o dano extra recebido, não a chance de sofrer o crítico. **Fechado em docs v2.1.0** (pergunta reaproveitada): a proteção entra dentro do teto total de bônus/redução, sem virar fonte separada de defesa.
- **Perfis de defesa.** Armaduras de jogadores e inimigos podem proteger mais contra dano físico, mágico ou crítico. Inimigos podem ter resistências ou suscetibilidades próprias e atacar com os tipos de dano do jogo.

As proteções respondem ao tipo do golpe recebido. Uma onda física e um projétil mágico podem ter resultados diferentes contra o mesmo alvo por causa do perfil de defesa dele.

## Escala percentual

Todo dano começa numa referência calculada para o nível atual do personagem ou inimigo. Arma e raridade, coeficiente do ataque, atributo relevante e bônus de proficiência entram como fatores percentuais. Os valores de dano do nível 1 são resultados dessa conta para a referência aprovada, e cada ação conserva seu percentual quando sobe de nível.

**Modelo de empilhamento proposto.** Multiplicar a referência do nível pelo fator do equipamento e pelo coeficiente da ação. Somar o bônus percentual de Força ou Inteligência ao de proficiência da família relevante, antes de aplicar esse fator ao ataque. Por exemplo, um bônus de **21% de Força** e **15% de proficiência em espada de duas mãos** formam um fator de **1,36** para aquele ataque físico. A proficiência só entra quando corresponde à família usada. As curvas por nível, raridade e proficiência ainda estão em definição.

Nas fichas de classe, **100% do básico** significa o dano regular de um acerto básico da arma compatível, com o nível, o equipamento, o atributo e a proficiência já considerados. Uma habilidade que causa 185% usa esse dano como referência uma vez. Crítico e defesa do alvo entram depois.

## Regeneração fora de combate

**Decisão docs v1.1.0 (2026-12-05, MVP).** A regeneração só acontece fora de combate.

- Começa após **5 s sem causar nem receber dano**. Qualquer dano reinicia o contador.
- Em combate, a regeneração é **zero**. Poções continuam valendo em combate.
- Tudo é em **% do máximo**, então o tempo para encher não muda com o nível, mesmo quando vida e mana dobram. Vitalidade aumenta a vida máxima e, junto, a vida regenerada por segundo.

| Recurso | Mago | Cavaleiro |
| --- | --- | --- |
| Vida | 1%/s do máximo (nível 1: 0,8 HP/s, cheio em 100 s) | 1,5%/s do máximo (nível 1: 1,35 HP/s, cheio em ~67 s) |
| Mana | 3%/s do máximo (nível 1: 1,8 mana/s, cheio em ~33 s) | 1,5%/s do máximo (nível 1: 0,6 mana/s, cheio em ~67 s) |

Em combate a mana é finita: a rotação de 8 s gasta 60% da mana do Mago e 80% da do Cavaleiro. Um Orbe Arcano ou pesado do Mago (12 mana) volta em ~6,7 s fora de combate; um pesado do Cavaleiro (10 mana) em ~16,7 s e um Giro de Ondas (12 mana) em ~20 s.

**Risco anotado:** a mana do Cavaleiro fora de combate pode parecer travada entre encontros. Se for o caso, o primeiro ajuste é subir a regeneração de mana dele para 2%/s (cheio em 50 s), não mexer nos custos das habilidades.

## Referência para o restante do catálogo

O ataque básico da arma inicial de raridade Ruim fica perto de **20 DPS por alvo no nível 1**, antes de resistências e críticos. Os valores aprovados de referência são 19,36 para a varinha e 19,80 para a espada. [Balanceamento inicial](../producao/balanceamento-inicial.md)

Depois de definir o funcionamento de dano, resistência e crítico, documentar o ganho de poder por nível, raridade e tipo de item. As fichas de inimigos poderão então receber nível, vida, defesas e dano por ataque. As fórmulas e os valores desses perfis seguem em aberto.

## Regra de DPS entre classes

**Meta de balanceamento.** Builds com investimento ofensivo equivalente devem alcançar DPS **efetivo** por alvo equivalente sob risco comparável (docs v1.7.0). Cada classe distribui seu dano entre ataques básicos, pesados, combos, habilidades e efeitos do equipamento. A equivalência vale para o conjunto da rotação.

**Cálculo.** O DPS total é a soma do dano aplicado durante a janela, dividida pela duração inteira da janela em segundos. Conte cada acerto e pulso de dano no momento em que ele ocorre, com crítico e mitigação conforme o cenário. Inclua no relógio a carga, a execução, a recuperação e as pausas da rotação. Respeite os custos, as recargas e a regeneração de recurso. Se a janela terminar durante um efeito, conte os pulsos que já acertaram.

**Condições comparáveis.** Use personagens do mesmo nível, com orçamento de equipamento e de pontos ofensivos equivalente, contra o mesmo perfil de alvo. Fixe as mesmas regras de acerto, crítico, defesa e disponibilidade de alvo. Comece com a mesma condição relativa de recurso, como reserva cheia para ambos, e aplique a regra de regeneração definida para cada classe. As diferenças de reserva e de tempo em alcance fazem parte do resultado.

**Resultados a registrar.** Calcule a janela curta de explosão e o DPS sustentado em janelas próprias, com duração igual para todas as classes em cada cenário. Registre o dano por alvo e o total em área, informando quantos alvos foram atingidos. Registre também o valor de defesa e controle para interpretar builds que investem nesses papéis.

Janelas e margem foram fechadas em docs v1.6.0 (ver fim desta nota); as curvas por nível continuam em definição. Os valores de Mago e Cavaleiro são a primeira aplicação da regra. [DPS total por rotação](../producao/balanceamento-inicial.md#dps-total-por-rotação) · [Regeneração fora de combate](#regeneração-fora-de-combate)

[Voltar a Mecânicas](mecanicas.md)

## Janelas, margem e DPS efetivo sob risco (docs v1.6.0; revisado em docs v1.7.0, 2026-12-05)

- **Janela curta de 8 s** (rotação completa) e **janela sustentada de 30 s** (básico e habilidades), iguais para todas as classes em cada cenário.
- **Margem de equivalência: ±10%.** Se uma classe de ataque der mais de 10% de DPS que outra em condições comparáveis, está desbalanceada e se ajusta.
- **DPS efetivo igual sob risco (docs v1.7.0, substitui a igualdade literal da v1.6.0):** classes de ataque miram o mesmo DPS base e o mesmo DPS máximo **efetivo** — ponderado por alcance, exposição e tempo real em alcance. Quem ataca de longe e seguro não iguala, em DPS de planilha, quem fica perto apanhando; a compensação vem de uptime, defesa, controle e utilidade. O detalhamento dinâmico dessa ponderação fica para a calibragem.
- Classes de **suporte, tanque, efeito de grupo e cura têm DPS menor** de propósito; ficam para depois do MVP, com a mecânica anotada para aprofundar.
- A consolidação com HP/dano dos inimigos, loot, spawn, XP, poções, armadura e curva de nível está na [tese de balanceamento geral](../producao/balanceamento-geral.md).

## Teto total de bônus (docs v1.8.0; árvore incluída em docs v1.9.0, 2026-12-05)

Raça, item, encantamento **e árvore** somam dentro de **um teto total único**: bônus de raça é pequeno e de utilidade, encantamento entra no orçamento do item e acessório empilhado (anéis, amuleto, cinto, costas, armadura) não decide o DPS sozinho. Passou do teto, quebra o DPS efetivo igual sob risco — é o que a calibragem confere sempre. O valor do teto sai junto com o catálogo, sem número inventado aqui.

**Atualização docs v2.0.0 (2026-12-05).** Teto de redução total de 50% somando armadura + raça + encantamento; encantamento elemental só no básico e um por item, com a bolsa de runas mandando no elemento; sorte aumenta a chance de raridade maior no loot com teto pequeno. Números na [taxonomia de itens](../itens/taxonomia-de-itens.md#rodada-docs-v200-2026-12-05).
