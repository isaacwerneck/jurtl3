---
estado: proposta
versao-docs: v1.4.0
data-decisoes: 2026-12-05
---

# Inimigos do Campo Inicial — Prado Verde

Lista de nomes aprovada em docs v1.4.0 (2026-12-05, MVP). Por enquanto é **só a lista de nomes**: dificuldade, comportamento detalhado, drops, raridade dos drops e porcentagens de aparição ficam para destrinchar depois, família por família — primeiro os slimes, que já começaram a ser destrinchados (ver abaixo). O trabalho de destrinchar foi pausado para definir a [taxonomia de itens](../itens/taxonomia-de-itens.md) primeiro: sem a lista de itens fechada, a distribuição de drops seria feita no escuro.

A geração do bioma é procedural e o respawn é constante, então o Campo Inicial precisa de bastante conteúdo — mesmo que parte seja "preencher linguiça". Cada variação tem que ter uma personalidade própria, ainda que rasa, única pelo menos para aquele momento.

## Slimes

- Slime de Grama
- Slime de Orvalho
- Slime de Lama
- Slime Dourado
- Slime Mãe — quando morre, se divide em outros slimes; um pouco mais tanque, maior e mais forte
- Slime Veloz — meio amarelo, mais rápido
- Slime Vermelho — um pouco mais forte
- Slime Prateado — reflete alguns tiros, com porcentagem
- Slime Tanque — versão grande de uma das skins (Grama, Orvalho, Lama ou Dourado)

## Goblins

- Goblin Verde
- Goblin Lanceiro
- Goblin Ladino
- Goblin Xamã
- Goblin Grande — mais alto, dá mais dano, tem um pouco mais de vida, arremessa coisas
- Goblin Gordo — mais tanque, dá um pouco menos de dano, só bate melee
- Goblin Bombardeiro — taca bomba

## Elfos

- Elfo Arqueiro
- Elfo Arqueiro de Veneno
- Elfo Guerreiro
- Elfo Druida
- Elfo Sentinela
- Elfo Maior — dá mais dano
- Elfo Tanque
- Elfo de Armadura

## Lobos

- Lobo Jovem
- Lobo Cinzento
- Lobo Alfa
- Lobo Branco
- Lobo Sombrio
- Lobo Veloz
- Lobo Tanque
- Lobo Caçador

## Besouros

- Besouro de Prado
- Besouro Blindado
- Besouro Voador
- Besouro Tanque
- Besouro Veloz
- Besouro Bombardeiro

## Minibosses — 2 por família

Versões maiores da mesma família, com algumas características próprias:

- Slime Rei
- Slime Rainha
- Goblin Chefe
- Goblin Senhor da Guerra
- Elfo Ancião
- Elfo Rei
- Lobo Alfa Maior
- Lobo Branco Maior
- Besouro Colosso
- Besouro Rei

## Boss do Prado — Árvore Gigante

A Árvore Gigante tem **4 variações elementais aleatórias**:

- Árvore de Fogo
- Árvore de Gelo
- Árvore de Raio
- Árvore de Água

## Sistema de variações de inimigos (docs v1.4.0, 2026-12-05, MVP)

Variação **não é só visual — é modelo de combate**. O padrão abaixo vale para todas as famílias e serve para automatizar a criação de novos bichos depois: cada novo inimigo é uma combinação desses eixos.

- **Visual:** cor, tamanho, hitbox.
- **Movimento:** velocidade, se recua ou avança, salto, dash.
- **Comportamento:** ataca na hora ou espera.
- **Knockback:** sim ou não.
- **Efeito elemental ou encantamento especial.**
- **HP, escudo, resistência, imunidade.**
- **Fase com HP baixo:** muda o comportamento quando a vida cai.
- **Invocação:** chama outros bichos.
- **Cura e roubo de vida.**
- **Ataque em área.**
- **Invisibilidade e camuflagem; voo ou chão.**
- **Projétil:** tipo, efeito aplicado e movimento — reto, espiral, zigue-zague, ricochete ou divide.
- **Melee:** formato do ataque, velocidade, telegraph com sombra antes ou não, telegraph sonoro.

## Slimes destrinchados — parcial (docs v1.4.0, 2026-12-05, MVP)

Só os dois primeiros slimes foram destrinchados; o resto fica para depois da taxonomia de itens.

### Slime de Grama

- Tier 1, fraco.
- Lento, anda em pulinhos, ataca na hora, melee curto.
- Sem knockback, sem efeito elemental, sem telegraph, sem fase.
- Drop: essência verde e poção de vida fraca.

### Slime de Orvalho

- Tier 1, fraco, um pouco mais rápido que o de Grama.
- Anda em pulinhos, ataca na hora, melee curto.
- Deixa rastro molhado no chão, que vira superfície de Água.
- Sem knockback, sem fase.
- Drop: essência de orvalho e poção de vida fraca.

**Essência verde (docs v1.4.0, 2026-12-05, MVP):** material básico de qualidade **Ruim** para craftar alguns itens. Vende por pouquíssimo — item quase sem valor, mas útil para coisas básicas. A poção de vida Ruim cura pouco.

**Balanceamento é a chave.** Os números de drops e poções (quanto cura, quanto vale, com que chance cai) ficam para definir depois, numa **tabela de padrões** para servir de base para todos os inimigos e itens.

[Voltar a Biomas](biomas.md) · [Encontros e masmorras](encontros-e-masmorras.md) · [Taxonomia de itens](../itens/taxonomia-de-itens.md)
