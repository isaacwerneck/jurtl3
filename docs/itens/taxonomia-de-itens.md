---
estado: aprovado
versao-docs: v2.0.0
data-decisoes: 2026-12-05
---

# Taxonomia de itens

Tipos de item aprovados em docs v1.4.0 (2026-12-05, MVP). A taxonomia foi definida **antes de distribuir os drops**: sem a lista de itens fechada, a distribuição por inimigo seria feita no escuro — faltaria coisa, ou dois bichos dariam a mesma coisa e nenhum daria outra. **Balanceamento é a chave**: os números (preços, quanto cura, chances) ficam para uma tabela de padrões a definir depois.

Raridades (8, já definidas no projeto): Ruim, Normal, Incomum, Raro, Épico, Lendário, Mítico, Único.

## Arma primária

- **Mago:** cajado, varinha e livro de magia.
- **Cavaleiro:** espada de uma mão, espada de duas mãos e escudo.
- **Mecânica de duas mãos — definida em docs v1.6.0** (ver seção no fim desta nota).

## Armadura

Cabeça, peito e parte de baixo para todas as classes, em **3 pesos** cada: leve, médio e pesado. Tudo é conjunto de armadura.

- **Leve:** mais mobilidade — armadura de malha, armadura de couro e afins.
- **Médio:** balanceado.
- **Pesado:** para quem não liga muito para velocidade e quer mais tankar — mais defesa, menos velocidade.
- **Peso sem penalidade de mana (docs v1.6.0):** o padrão de velocidade/defesa por peso é o mesmo para todas as classes (ver seção no fim desta nota).

Exemplos aprovados:

| Classe | Cabeça | Peito | Parte de baixo |
| --- | --- | --- | --- |
| Cavaleiro leve | Capacete de couro | Armadura de couro | Calça de couro |
| Cavaleiro médio | Capacete de malha | Armadura de malha | Calça de malha |
| Cavaleiro pesado | Elmo de aço | Armadura de placas | Greva de placas |
| Mago leve | Capuz | Túnica leve | Calça de tecido |
| Mago médio | Chapéu de mago | Túnica | Calça de mago |
| Mago pesado | Chapéu de bruxo | Manto pesado | Manto longo |

## Acessórios

- **Bota:** várias botas diferentes, com habilidades diferentes.
- **Item de costas:** mochila, aljava e afins — mesmo que a classe não use flecha, pode usar mochila, por exemplo. Cada classe tem um item de costas próprio que dita como o ataque básico funciona — ver abaixo.
- **Flecha NÃO é item consumível (docs v1.5.0, 2026-12-05, MVP).** O ataque básico de todas as classes é infinito e nunca gasta nada — senão a classe de arqueiro seria uma merda, tendo que gastar flecha o tempo todo.
- **Anel:** **5 anéis, numa mão só, por enquanto** (docs v1.6.0); os 10, um em cada dedo, ficam para depois. No perfil de equipáveis há um menuzinho com a mão. Os anéis serão criados depois.
- **Amuleto / cordão:** no pescoço.
- **Cinto:** acessório na cintura, confirmado em docs v1.8.0; dá atributo como anel e amuleto, dentro do teto total de acessórios (ver balanceamento).

## Itens de costas por classe (docs v1.5.0, 2026-12-05, MVP)

Um por classe, todos no slot de costas. O item dita a velocidade de recarga, a velocidade de ataque e o tipo do tiro do ataque básico — e, em alguns casos, do ataque pesado também. É o mesmo padrão para Mago e Cavaleiro, com os equivalentes de cada um, para ficar balanceado e funcional.

- **Arqueiro — aljava:** dita velocidade de recarga das flechas, velocidade de ataque e o tipo do tiro. Variações a criar, ex.: flecha explosiva, flecha venenosa, flecha que dá lentidão e flecha que solta espinhos em volta, dá dano em área e atravessa os bichos.
- **Mago — bolsa de runas:** dita velocidade de recarga e o dano elemental das magias (Fogo, Gelo, Raio, Água).
- **Cavaleiro — estandarte de guerra:** 4 tipos a inventar, ex.: atordoamento e knockback, balanceados para ficar funcional.

## Consumíveis

Inspiração: Terraria, Minecraft, Skyrim e outros jogos. Todas com raridades.

- Poção de vida
- Poção de mana
- Poção de velocidade de movimento
- Poção de velocidade de ataque
- Elixir — buff temporário (dano, defesa ou velocidade por um tempo); diferente de poção, que age na hora (docs v1.8.0).
- Bomba
- Poção de XP — mais rara
- Poção de retorno — volta ao hub fora de combate (docs v1.7.0; regra em [Morte e retorno](../mecanicas/morte-e-retorno.md))

## Material de craft

- Essência (ex.: essência verde — material básico Ruim, vende por pouquíssimo, útil para coisas básicas)
- Carapaça
- Pele
- Madeira
- Minério
- Material de upgrade — dropa de boss e miniboss (docs v1.8.0), usado para melhorar item de raridade; nome, chance e custo ficam para o catálogo.

## Itens especiais

- Item de portal
- Reset de atributo
- Reset de árvore
- Item de trocar nome de usuário
- Item de spin — dá mais roletadas de raça e classe na criação de personagem. **Não pode ser comprado: só dropa ou vem em pacotinho.** [Criação de personagem](../personagens/criacao-de-personagem.md)

## Itens craftáveis

Tipos, sem lista fechada ainda:

- Arma
- Armadura
- Acessório
- Poção

## Loja — detalhada (docs v1.4.0, 2026-12-05, MVP)

- **Poção:** poção de vida e de mana em Ruim, Normal e Incomum; poção de velocidade de movimento e de ataque só a partir de Incomum; **poção de XP não vende na loja, só dropa**.
- **Item avulso:** arma básica Ruim e Normal, armadura básica Ruim e Normal, material básico de craft e item de portal (preço fechado na v2.0.0, ver fim desta nota).
- **Pacotes por classe — item de pacote só sai no pacote, não vende avulso:**
  - Mago Ofensivo: cajado ou varinha, túnica leve, anel de dano.
  - Mago Defensivo: livro, manto, amuleto de defesa.
  - Cavaleiro Ofensivo: espada, armadura média, anel de dano.
  - Cavaleiro Defensivo: espada e escudo, armadura pesada, amuleto de defesa.
- **Pacote de poções:** poção de vida, poção de mana e poção de velocidade, em quantidade maior e mais barato que comprar uma por uma.
- **Chance de raridade maior na compra (docs v1.8.0):** 10% de vir uma raridade acima e 2% de vir duas acima. A venda é sempre sobre o **preço pago**, nunca sobre a raridade que veio — sem arbitragem comprar-revender.
- Preços e custo do item de portal fechados em docs v2.0.0 (ver fim desta nota). Venda na loja: 50% do preço de compra (docs v1.3.0). [Economia e destino dos itens](economia-e-itens.md)

## Personalização

Cosmético — não muda dano nem defesa, só a aparência.

- **Skin de personagem, por parte:**
  - Cima: cabelo, chapéu.
  - Meio: camisa, casaco.
  - Baixo: calça, bota, tênis.
- **2 slots cosméticos difíceis, separados do slot de costas** (docs v1.6.0): asa, auréola e outros a inventar — só visual raro, sem atributo.
- **Papel de embrulho:** aplica uma textura a **qualquer item equipável** — do anel ao chapéu, da armadura e do capacete à arma. Vários papéis a criar depois; vendidos em pacotes ou dropados.
- **Item de casa:** móvel e objeto.
- **Casa NÃO fica no hub.** No hub você dropa o portal e entra em outro mundinho / sala — lá é a tua casa e você personaliza tudo lá. **Não há decoração no hub**: os personagens e as pessoas não adicionam nada lá. [Casa do jogador](../mundo/casa-do-jogador.md)

[Voltar a Itens](itens.md) · [Economia e destino dos itens](economia-e-itens.md) · [Inimigos do Campo Inicial](../fases/inimigos-do-campo-inicial.md) · [Tabela de loot](tabela-de-loot.md)

## Decisões docs v1.6.0 (2026-12-05)

- **Catálogo inicial:** gerar **1 item para cada categoria que existe, em todas as raridades**, e balancear a partir daí. Atributos por fórmula e preços fechados em docs v2.0.0 (ver fim desta nota).
- **Duas mãos:** espada de duas mãos dá **+30% de dano**, sem escudo e sem bloqueio; uma mão + escudo mantém o dano normal com bloqueio. O **cajado do Mago é item de duas mãos**.
- **Armadura — padrão único para todas as classes, sem penalidade de mana** (substitui a regra anterior de peso pesando na mana do Mago): pesado perde velocidade de movimento e de ataque e ganha defesa; leve ganha velocidade e perde defesa; médio é o equilíbrio. Quem diferencia é a build e o item, não a classe. Os percentuais exatos de velocidade/defesa por peso ainda faltam.
- **Anéis:** equipagem de **5 numa mão só, por enquanto**; 11 tipos fechados na v2.0.0 (ver fim desta nota), duas mãos depois.
- **Personalização:** **1 slot de costas para equipável** (mochila, aljava, bolsa de runas, estandarte) **+ 2 slots cosméticos difíceis separados** (asa, auréola — só visual raro). Cosmético não compete com poder no mesmo slot.
- **Poções (docs v1.6.0, valores fixos):** vida Ruim 20 HP, vida Normal 50 HP, mana Ruim 15 — **substituídos em docs v1.8.0** pela poção em % do máximo (ver fim desta nota).
- **Craft (receitas básicas, na mesa de craft da casa):** poção de vida Ruim = 3 essências verdes; poção de mana Ruim = 3 essências de orvalho; poção de velocidade de movimento = 3 essências amarelas + 1 pele; poção de XP = o craft mais difícil do jogo (essências de todas as cores + item raro de boss).

## Item único de fonte específica (docs v1.7.0)

Alguns itens só existem numa fonte — um boss ou uma masmorra específica — e não dropam de qualquer bicho nem vendem na loja. A lista de quais itens e de onde fica para o catálogo.

## Catálogo inicial, encantamentos e pacotes (docs v1.8.0, 2026-12-05)

- **Composição do catálogo inicial:** 1 item por categoria, em todas as raridades — Mago: cajado, varinha, livro; Cavaleiro: espada de uma mão, espada de duas mãos, escudo; armadura leve/média/pesada por classe em cabeça, peito e parte de baixo; acessórios: algumas botas, aljava e equivalente do Cavaleiro nas costas, 11 anéis, 3 amuletos (mais cinto, acima); consumíveis: vida, mana, velocidade de movimento, velocidade de ataque, elixir, bomba, XP e retorno.
- **Geração por fórmula:** item comum é gerado por **base × multiplicador de raridade** (nome e atributo derivados), porque ~50 tipos × 8 raridades não fecham à mão. Só o item único de boss é feito à mão. Atributos por raridade e preços fechados em docs v2.0.0 (ver fim desta nota).
- **Encantamentos:** item pode vir com encantamento **ativo** (o jogador usa) ou **passivo** (funciona sozinho), de vários tipos, com força pela raridade e **% de chance de vir ou não** (fechada na v2.0.0: 5–75% por raridade). O encantamento entra **dentro do orçamento do item**, não soma por cima — senão vira power creep e quebra o DPS efetivo igual. Tipos de encantamento ficam para desenvolver depois, para dar variedade ao catálogo.
- **Poção em % do máximo (substitui os valores fixos da v1.6.0):** vida Ruim cura **15% da vida máxima**, Normal **30%**, Incomum **50%**; mana igual, em % da mana máxima. **Cooldown de uso** (sugestão inicial de playtest: 10 s) para não virar spam. Em % ela não fica obsoleta quando a vida cresce com o nível. Degraus acima de Incomum fechados em docs v2.0.0 (Raro 65%, Épico 80%, Lendário 100%).
- **Aljava (variações fechadas):** explosiva, venenosa, de lentidão e de espinhos (dano em área que atravessa). **Estandarte de guerra (4 tipos fechados):** atordoamento, empurrão (knockback), dano e **aumento da regeneração base** — regeneração só fora de combate, como a regra geral; **não é autocura em combate**. Balancear o aumento para não quebrar o tempo de recuperação entre lutas.
- **Loja avulsa só com item de base:** item forte só em masmorra/boss. Pacotes abaixo são a exceção controlada.
- **Pacotes ofensivo/defensivo por classe (gambling):** Mago/Cavaleiro ofensivo e defensivo continuam, no estilo "dinheiro sobrando, compro uns pacotes" — item básico de equipamento da classe, raridade aleatória e difícil de vir forte, **item de boss nunca vem**. Alguns itens específicos só vêm em pacote, para motivar a compra. Não é o caminho eficiente de equipar.
- **Outros pacotes:** kit de poções; cosméticos de textura por classe e mista; mobília por cômodo, papel de parede e chão; itens equipáveis de personalização do boneco. **Nem todos entram no MVP.** Taxas de drop, quantidades e conteúdo fino de cada pacote ficam para definir depois.
- **Item único de boss:** cada boss tem **3 tipos de item só dele**, com raridades (ex.: boss de gelo com colete que defende dano de gelo, varinha de gelo e escudo de gelo), mais **2 texturas próprias e ~3 cosméticos**; alguns bosses com 1 a menos, dependendo. A lista por boss fica para o catálogo.
- **Papel de embrulho (confirmado em docs v2.1.0):** só visual, sem atributo — aplica textura a qualquer equipável, vindo de drop ou pacote (já estava acima; reforçado aqui para não virar fonte de poder).

## Rodada docs v2.0.0 (2026-12-05)

### Armadura e poções
- Leve: defesa −10%, movimento +10%, ataque +6%. Média: referência zero (0% nos três, sobre a defesa base da raridade). Pesada: defesa +20%, movimento −12%, ataque −8%.
- Defesa do conjunto por raridade: Ruim 4%, Normal 7%, Incomum 11%, Raro 16%, Épico 22%, Lendário 29%, Mítico 37%; Único feito à mão, fora da escada. Teto de redução total: 50%, somando armadura + raça + encantamento.
- Poção acima de Incomum: Raro 65%, Épico 80%, Lendário 100% do máximo; Mítico/Único não existe. Cooldown 10 s em todos os degraus. Acima de Incomum só drop/craft; a loja para no Incomum.

### Catálogo, preços e materiais
- Multiplicador de atributo por raridade: Ruim ×1,0; Normal ×1,45; Incomum ×2,1; Raro ×3,0; Épico ×4,3; Lendário ×6,2; Mítico ×9,0; Único à mão.
- Preço base (Ruim): arma 100, peça de armadura 80, acessório 150, poção de vida/mana Ruim 10, Normal 25, Incomum 60, bomba Ruim 30 moedas. Faixa barata ×0,5, faixa cara ×2.
- Multiplicador de preço por raridade: Ruim ×1, Normal ×2,5, Incomum ×6, Raro ×15, Épico ×40, Lendário ×100, Mítico ×250; Único não vende na loja.
- Item de portal: 50 moedas (faixa barata 25, cara 100).
- Materiais: essência 1, madeira 3, pele 4, carapaça 5, minério 8, material de upgrade 120 moedas.
- Pacote: item básico com raridade aleatória; item de boss nunca; item específico só de pacote para motivar a compra.

### Encantamentos
- Variados e subdivididos por tipo de item (arma, armadura, acessório) e por classe (Mago, Cavaleiro), em ativo e passivo. Chance de vir e valor sobem com a raridade, sem empatar com habilidade nem outro item e dentro do teto total.
- Chance de vir encantado: Ruim 5%, Normal 10%, Incomum 20%, Raro 30%, Épico 45%, Lendário 65%, Mítico 75%.
- Elemental só no ataque básico, um por item. A bolsa de runas manda no elemento; encantamento elemental só aumenta o dano daquele elemento, não troca. Habilidade mantém o elemento dela.
- Passivos incluem dano, crítico, perfuração, velocidade, defesa, vida, mana, regeneração, percepção menor dos inimigos e vampirismo em arma (cura pequena parte do dano, dentro do teto total).
- Ativos-modelo: cordão cura % da vida no botão, bota dá velocidade, amuleto cura em área, anel recupera mana, arma explode.

### Anéis, amuletos, botas e costas
- 11 tipos de anel: dano físico, dano mágico, defesa física, defesa mágica, vida, mana, velocidade de ataque, velocidade de movimento, crítico, sorte e elemento. Sorte aumenta a chance de raridade maior no loot, com teto pequeno. Equipagem segue 5 numa mão por enquanto.
- 3 amuletos únicos: Segundo fôlego (sobrevive a golpe fatal com 1 de vida, cooldown longo), Eco (repete a última habilidade com dano menor) e Âncora (marca um lugar e volta para ele no botão).
- Botas: sem pulo no jogo; mini dash no lugar, mais velocidade, resistência a terreno e bota que congela a água embaixo para andar sobre ela sem nadar.
- Costas: aljava (Arqueiro futuro), bolsa de runas (Mago) e estandarte (Cavaleiro), ditando recarga, velocidade e tipo do ataque básico conforme o padrão já fechado.
