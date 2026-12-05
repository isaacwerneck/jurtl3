---
estado: aprovado
versao-docs: v1.8.0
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
- **Item avulso:** arma básica Ruim e Normal, armadura básica Ruim e Normal, material básico de craft e item de portal (preço a definir quando os itens forem gerados).
- **Pacotes por classe — item de pacote só sai no pacote, não vende avulso:**
  - Mago Ofensivo: cajado ou varinha, túnica leve, anel de dano.
  - Mago Defensivo: livro, manto, amuleto de defesa.
  - Cavaleiro Ofensivo: espada, armadura média, anel de dano.
  - Cavaleiro Defensivo: espada e escudo, armadura pesada, amuleto de defesa.
- **Pacote de poções:** poção de vida, poção de mana e poção de velocidade, em quantidade maior e mais barato que comprar uma por uma.
- **Chance de raridade maior na compra (docs v1.8.0):** 10% de vir uma raridade acima e 2% de vir duas acima. A venda é sempre sobre o **preço pago**, nunca sobre a raridade que veio — sem arbitragem comprar-revender.
- Preços dos itens e custo do item de portal continuam pendentes — dependem da geração dos itens. Venda na loja: 50% do preço de compra (docs v1.3.0). [Economia e destino dos itens](economia-e-itens.md)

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

- **Catálogo inicial:** gerar **1 item para cada categoria que existe, em todas as raridades**, e balancear a partir daí. Os itens em si (nome, atributos, preço) ainda não foram gerados.
- **Duas mãos:** espada de duas mãos dá **+30% de dano**, sem escudo e sem bloqueio; uma mão + escudo mantém o dano normal com bloqueio. O **cajado do Mago é item de duas mãos**.
- **Armadura — padrão único para todas as classes, sem penalidade de mana** (substitui a regra anterior de peso pesando na mana do Mago): pesado perde velocidade de movimento e de ataque e ganha defesa; leve ganha velocidade e perde defesa; médio é o equilíbrio. Quem diferencia é a build e o item, não a classe. Os percentuais exatos de velocidade/defesa por peso ainda faltam.
- **Anéis:** **5 anéis, numa mão só, por enquanto**; os 10 (duas mãos) ficam para depois.
- **Personalização:** **1 slot de costas para equipável** (mochila, aljava, bolsa de runas, estandarte) **+ 2 slots cosméticos difíceis separados** (asa, auréola — só visual raro). Cosmético não compete com poder no mesmo slot.
- **Poções (docs v1.6.0, valores fixos):** vida Ruim 20 HP, vida Normal 50 HP, mana Ruim 15 — **substituídos em docs v1.8.0** pela poção em % do máximo (ver fim desta nota).
- **Craft (receitas básicas, na mesa de craft da casa):** poção de vida Ruim = 3 essências verdes; poção de mana Ruim = 3 essências de orvalho; poção de velocidade de movimento = 3 essências amarelas + 1 pele; poção de XP = o craft mais difícil do jogo (essências de todas as cores + item raro de boss).

## Item único de fonte específica (docs v1.7.0)

Alguns itens só existem numa fonte — um boss ou uma masmorra específica — e não dropam de qualquer bicho nem vendem na loja. A lista de quais itens e de onde fica para o catálogo.

## Catálogo inicial, encantamentos e pacotes (docs v1.8.0, 2026-12-05)

- **Composição do catálogo inicial:** 1 item por categoria, em todas as raridades — Mago: cajado, varinha, livro; Cavaleiro: espada de uma mão, espada de duas mãos, escudo; armadura leve/média/pesada por classe em cabeça, peito e parte de baixo; acessórios: algumas botas, aljava e equivalente do Cavaleiro nas costas, 10 anéis, 3 amuletos (mais cinto, acima); consumíveis: vida, mana, velocidade de movimento, velocidade de ataque, elixir, bomba, XP e retorno.
- **Geração por fórmula:** item comum é gerado por **base × multiplicador de raridade** (nome e atributo derivados), porque ~50 tipos × 8 raridades não fecham à mão. Só o item único de boss é feito à mão. Atributos por raridade e preços ainda faltam — são o próximo passo do catálogo.
- **Encantamentos:** item pode vir com encantamento **ativo** (o jogador usa) ou **passivo** (funciona sozinho), de vários tipos, com força pela raridade e **% de chance de vir ou não** (probabilidade a definir). O encantamento entra **dentro do orçamento do item**, não soma por cima — senão vira power creep e quebra o DPS efetivo igual. Tipos de encantamento ficam para desenvolver depois, para dar variedade ao catálogo.
- **Poção em % do máximo (substitui os valores fixos da v1.6.0):** vida Ruim cura **15% da vida máxima**, Normal **30%**, Incomum **50%**; mana igual, em % da mana máxima. **Cooldown de uso** (sugestão inicial de playtest: 10 s) para não virar spam. Em % ela não fica obsoleta quando a vida cresce com o nível. Degraus acima de Incomum seguem a mesma escada, a fechar no catálogo.
- **Aljava (variações fechadas):** explosiva, venenosa, de lentidão e de espinhos (dano em área que atravessa). **Estandarte de guerra (4 tipos fechados):** atordoamento, empurrão (knockback), dano e **aumento da regeneração base** — regeneração só fora de combate, como a regra geral; **não é autocura em combate**. Balancear o aumento para não quebrar o tempo de recuperação entre lutas.
- **Loja avulsa só com item de base:** item forte só em masmorra/boss. Pacotes abaixo são a exceção controlada.
- **Pacotes ofensivo/defensivo por classe (gambling):** Mago/Cavaleiro ofensivo e defensivo continuam, no estilo "dinheiro sobrando, compro uns pacotes" — item básico de equipamento da classe, raridade aleatória e difícil de vir forte, **item de boss nunca vem**. Alguns itens específicos só vêm em pacote, para motivar a compra. Não é o caminho eficiente de equipar.
- **Outros pacotes:** kit de poções; cosméticos de textura por classe e mista; mobília por cômodo, papel de parede e chão; itens equipáveis de personalização do boneco. **Nem todos entram no MVP.** Taxas de drop, quantidades e conteúdo fino de cada pacote ficam para definir depois.
- **Item único de boss:** cada boss tem **3 tipos de item só dele**, com raridades (ex.: boss de gelo com colete que defende dano de gelo, varinha de gelo e escudo de gelo), mais **2 texturas próprias e ~3 cosméticos**; alguns bosses com 1 a menos, dependendo. A lista por boss fica para o catálogo.
- **Papel de embrulho:** só visual, sem atributo — aplica textura a qualquer equipável (já estava acima; reforçado aqui para não virar fonte de poder).
