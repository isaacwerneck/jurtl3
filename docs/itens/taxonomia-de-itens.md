---
estado: proposta
versao-docs: v1.5.0
data-decisoes: 2026-12-05
---

# Taxonomia de itens

Tipos de item aprovados em docs v1.4.0 (2026-12-05, MVP). A taxonomia foi definida **antes de distribuir os drops**: sem a lista de itens fechada, a distribuição por inimigo seria feita no escuro — faltaria coisa, ou dois bichos dariam a mesma coisa e nenhum daria outra. **Balanceamento é a chave**: os números (preços, quanto cura, chances) ficam para uma tabela de padrões a definir depois.

Raridades (8, já definidas no projeto): Ruim, Normal, Incomum, Raro, Épico, Lendário, Mítico, Único.

## Arma primária

- **Mago:** cajado, varinha e livro de magia.
- **Cavaleiro:** espada de uma mão, espada de duas mãos e escudo.
- **Mecânica de duas mãos — a definir.** Todos os players e classes conseguem usar itens nas duas mãos; como isso funciona (o que combina com o quê, o que ganha e o que perde) fica para definir depois.

## Armadura

Cabeça, peito e parte de baixo para todas as classes, em **3 pesos** cada: leve, médio e pesado. Tudo é conjunto de armadura.

- **Leve:** mais mobilidade — armadura de malha, armadura de couro e afins.
- **Médio:** balanceado.
- **Pesado:** para quem não liga muito para velocidade e quer mais tankar — mais defesa, menos velocidade.
- **Para o Mago, o peso também pesa na mana:** leve ajuda a regen de mana, pesado ajuda a defesa e atrapalha a mana.
- **Balanceamento de peso e velocidade por classe fica para depois.**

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
- **Anel:** até **10 anéis, um em cada dedo**. No perfil de equipáveis há um menuzinho com a mão, onde se coloca o anel em cada dedo. Os anéis serão criados depois — a ideia é fazer anel para caramba.
- **Amuleto / cordão:** no pescoço.
- **Cinto:** não confirmado.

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
- Elixir
- Bomba
- Poção de XP — mais rara

## Material de craft

- Essência (ex.: essência verde — material básico Ruim, vende por pouquíssimo, útil para coisas básicas)
- Carapaça
- Pele
- Madeira
- Minério
- Material de upgrade — a definir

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
- **Chance de raridade maior na compra — mecânica a aprofundar depois.** Ao comprar na loja, há uma chance aleatória de vir uma raridade maior do que a comprada (ex.: comprou uma poção Ruim, pode vir Normal ou Incomum).
- Preços dos itens e custo do item de portal continuam pendentes — dependem da geração dos itens. Venda na loja: 50% do preço de compra (docs v1.3.0). [Economia e destino dos itens](economia-e-itens.md)

## Personalização

Cosmético — não muda dano nem defesa, só a aparência.

- **Skin de personagem, por parte:**
  - Cima: cabelo, chapéu.
  - Meio: camisa, casaco.
  - Baixo: calça, bota, tênis.
- **2 slots personalizáveis mais difíceis de conseguir** (ex.: asas, auréola e outros a inventar).
- **Papel de embrulho:** aplica uma textura a **qualquer item equipável** — do anel ao chapéu, da armadura e do capacete à arma. Vários papéis a criar depois; vendidos em pacotes ou dropados.
- **Item de casa:** móvel e objeto.
- **Casa NÃO fica no hub.** No hub você dropa o portal e entra em outro mundinho / sala — lá é a tua casa e você personaliza tudo lá. **Não há decoração no hub**: os personagens e as pessoas não adicionam nada lá. [Casa do jogador](../mundo/casa-do-jogador.md)

[Voltar a Itens](itens.md) · [Economia e destino dos itens](economia-e-itens.md) · [Inimigos do Campo Inicial](../fases/inimigos-do-campo-inicial.md) · [Tabela de loot](tabela-de-loot.md)
