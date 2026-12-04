---
estado: em definição
---

# Tipos de dano e defesas

- **Dano físico, ligado à Força.** A onda da espada do Cavaleiro é o exemplo inicial.
- **Dano mágico, ligado à Inteligência.** O projétil da varinha do Mago é o exemplo inicial. A relação entre efeitos elementais e dano mágico será definida no catálogo.
- **Crítico.** A Destreza influencia a chance e o dano crítico. Haverá uma proteção própria contra crítico. Fica em aberto se ela diminui a chance de sofrer o crítico, o dano extra recebido ou ambos.
- **Perfis de defesa.** Armaduras de jogadores e inimigos podem proteger mais contra dano físico, mágico ou crítico. Inimigos podem ter resistências ou suscetibilidades próprias e atacar com os tipos de dano do jogo.

As proteções respondem ao tipo do golpe recebido. Uma onda física e um projétil mágico podem ter resultados diferentes contra o mesmo alvo por causa do perfil de defesa dele.

## Escala percentual

Todo dano começa numa referência calculada para o nível atual do personagem ou inimigo. Arma e raridade, coeficiente do ataque, atributo relevante e bônus de proficiência entram como fatores percentuais. Os valores de dano do nível 1 são resultados dessa conta para a referência aprovada, e cada ação conserva seu percentual quando sobe de nível.

**Modelo de empilhamento proposto.** Multiplicar a referência do nível pelo fator do equipamento e pelo coeficiente da ação. Somar o bônus percentual de Força ou Inteligência ao de proficiência da família relevante, antes de aplicar esse fator ao ataque. Por exemplo, um bônus de **21% de Força** e **15% de proficiência em espada de duas mãos** formam um fator de **1,36** para aquele ataque físico. A proficiência só entra quando corresponde à família usada. As curvas por nível, raridade e proficiência ainda estão em definição.

Nas fichas de classe, **100% do básico** significa o dano regular de um acerto básico da arma compatível, com o nível, o equipamento, o atributo e a proficiência já considerados. Uma habilidade que causa 185% usa esse dano como referência uma vez. Crítico e defesa do alvo entram depois.

## Referência para o restante do catálogo

O ataque básico da arma inicial de raridade Ruim fica perto de **20 DPS por alvo no nível 1**, antes de resistências e críticos. Os valores aprovados de referência são 19,36 para a varinha e 19,80 para a espada. [Balanceamento inicial](../producao/balanceamento-inicial.md)

Depois de definir o funcionamento de dano, resistência e crítico, documentar o ganho de poder por nível, raridade e tipo de item. As fichas de inimigos poderão então receber nível, vida, defesas e dano por ataque. As fórmulas e os valores desses perfis seguem em aberto.

## Regra de DPS entre classes

**Meta de balanceamento.** Builds com investimento ofensivo equivalente devem alcançar DPS total por alvo equivalente. Cada classe distribui seu dano entre ataques básicos, pesados, combos, habilidades e efeitos do equipamento. A equivalência vale para o conjunto da rotação.

**Cálculo.** O DPS total é a soma do dano aplicado durante a janela, dividida pela duração inteira da janela em segundos. Conte cada acerto e pulso de dano no momento em que ele ocorre, com crítico e mitigação conforme o cenário. Inclua no relógio a carga, a execução, a recuperação e as pausas da rotação. Respeite os custos, as recargas e a regeneração de recurso. Se a janela terminar durante um efeito, conte os pulsos que já acertaram.

**Condições comparáveis.** Use personagens do mesmo nível, com orçamento de equipamento e de pontos ofensivos equivalente, contra o mesmo perfil de alvo. Fixe as mesmas regras de acerto, crítico, defesa e disponibilidade de alvo. Comece com a mesma condição relativa de recurso, como reserva cheia para ambos, e aplique a regra de regeneração definida para cada classe. As diferenças de reserva e de tempo em alcance fazem parte do resultado.

**Resultados a registrar.** Calcule a janela curta de explosão e o DPS sustentado em janelas próprias, com duração igual para todas as classes em cada cenário. Registre o dano por alvo e o total em área, informando quantos alvos foram atingidos. Registre também o valor de defesa e controle para interpretar builds que investem nesses papéis.

A margem numérica de equivalência, as durações de referência para o catálogo e as curvas por nível continuam em definição. Os valores de Mago e Cavaleiro são a primeira aplicação da regra. [DPS total por rotação](../producao/balanceamento-inicial.md#dps-total-por-rotação)

[Voltar a Mecânicas](mecanicas.md)
