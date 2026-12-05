---
estado: em definição
versao-docs: v1.6.0
data-decisoes: 2026-12-05
---

# Arte

Registre a direção visual. Se a proposta usar pixel art, descreva como os sprites vão manter consistência no jogo.

## Fluxo de criação de arte (docs v1.3.0, 2026-12-05, MVP)

- Ferramenta: **Aseprite** — o Isaac já tem. Editor padrão de pixel art e animação; exporta a folha de sprites pronta para o Phaser.
- Ordem de criação de um personagem:
  1. Concept do personagem.
  2. Folha de referência em todas as posições e ângulos.
  3. Pixel art no Aseprite, a partir do concept e da folha de referência.
  4. Frames gerados por IA, importados no Aseprite para animar.
  5. Modelo 3D no meio é opcional — só depois, para personagens principais, se fizer falta.
- A identidade visual fica para destrinchar depois, na hora de criar.

## Personalização (docs v1.4.0, 2026-12-05, MVP)

Cosmético — não muda dano nem defesa, só a aparência. Skin de personagem por parte (cima: cabelo e chapéu; meio: camisa e casaco; baixo: calça, bota e tênis), mais 2 slots personalizáveis mais difíceis de conseguir (ex.: asas e auréola). Papel de embrulho aplica uma textura a qualquer item equipável — do anel ao chapéu, da armadura e do capacete à arma. [Taxonomia de itens](../itens/taxonomia-de-itens.md#personalização)

## O que registrar

- Estilo e referências
- Escala, paleta e silhueta
- Sprites, animação e tilesets

## Notas da seção

- [Referências visuais para a direção de arte](referencias-visuais.md)

[Voltar ao índice](../indice.md)

## Ordem de trabalho (docs v1.6.0, 2026-12-05)

Primeiro fecham-se **mecânicas, inimigos, itens, balanceamento e biomas** — tudo do jogo definido. **Depois** vem a direção de arte (identidade visual e sonora), e só depois da arte se pensa em implementação. Sem protótipo nem MVP por enquanto.
