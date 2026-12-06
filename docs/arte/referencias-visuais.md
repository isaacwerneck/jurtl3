---
estado: aprovado
versao-docs: v2.4.0
data-decisoes: 2026-12-06
---

# Referências visuais para a direção de arte

Observações sobre as duas imagens enviadas pelo autor durante o brainstorm. A direção parte do que funciona visualmente nessas referências para desenvolver personagens, cenários e efeitos próprios.

| Referência | O que aparece na imagem | O que vale testar no jogo |
| --- | --- | --- |
| Imagem 1, sprites sobre preto | Silhuetas distintas, poses abertas e blocos de cor saturada. O arco, o chapéu e as armas projetam formas reconhecíveis para fora do corpo. Algumas criaturas são reconhecíveis pelo contorno inteiro, como as serpentes e o inimigo azul com mandíbula aberta. | Reconhecer classe e tipo de inimigo no tamanho real da câmera. Conferir quanto do contraste observado depende do fundo preto. |
| Imagem 2, personagens sobre o tabuleiro | Cabeças proporcionalmente grandes, poses compactas, expressões legíveis e contornos escuros. As figuras continuam distintas sobre um campo verde com textura e pequenos detalhes. | Observar quais proporções favorecem rostos, roupas e acessórios e quanto detalhe o cenário aguenta sem esconder personagem, loot ou ameaça. |

## Screenshots de referência (2026-12-06)

Duas screenshots enviadas por Isaac reforçam o alvo de escala e leitura: personagem pequeno no centro da ação, muita área visível, mapa irregular cercado por vazio/preto, chão de baixo contraste, props esparsos, loot/itens saturados e HUD escura separada do mundo com minimapa, HP/MP, equipamentos e inventário em grade. A adaptação ao Jurtl3 pega esses princípios e cria silhuetas, paleta, ícones, molduras e layout próprios; não copia sprites, paleta, fontes ou UI da referência. A regra consolidada mora no [book](book-identidade-visual.md#referência-de-escala-e-leitura-screenshots-2026-12-06).

## Direção escolhida para os personagens

A primeira imagem é a referência principal. O alvo é uma pixel art de leitura claramente 2D, com proporções e presença na tela próximas da referência, silhuetas próprias por personagem e cores distintas com mudanças de tom dentro da mesma família. A segunda imagem fica como referência complementar de formas e cores. O tamanho fechou no [book](book-identidade-visual.md#tamanhos-e-escala): tile e personagem em 16, sprite pequeno tipo Realm.

Para a movimentação, o fechado no [book](book-identidade-visual.md#personagem-ângulos-e-animação) é andar em 4 quadros e ataque em 3–4, com preparação legível e execução rápida, na fórmula de fluidez do Realm. As imagens são estáticas; a direção de animação veio da preferência do autor.

## Câmera e controles

A visão é top-down, com movimento em WASD, zoom ajustável e rotação em Q/E. O teste deve incluir uma visão aberta para antecipar projéteis e uma mais próxima para ver personagens e equipamentos. O intervalo de zoom, os passos de rotação e o comportamento do WASD com a câmera girada ficam para o teste de controles.

## Primeira hipótese de arte

Usar como base as proporções, silhuetas e cores da primeira imagem e testar a leitura dessas formas no bioma de iniciante, com cenário colorido e movimentado. A paleta fechou no [book](book-identidade-visual.md#cor-e-paleta): saturada, cor-dona por personagem, pastel leve só em área tranquila e chão quieto com poucos detalhes. Projétil inimigo se distingue do aliado por forma, não só por cor.

## Cena de referência

**Estudo proposto.** Montar uma cena original com um personagem, dois inimigos de silhuetas diferentes, um saque e um disparo no trecho inicial de um bioma colorido. Um pequeno conjunto temático pode aparecer ao fundo como destino opcional, com forma e silhueta reconhecíveis à distância. O tema do primeiro bioma está definido em docs v1.3.0 (2026-12-05): Prado Verde, o Campo Inicial; a paleta fechou no book (docs v2.3.0; estado da exploração em docs v2.4.0). A cena de referência virou a cena-teste de aceite do book.

Na escala da câmera escolhida, conferir se é fácil localizar o próprio personagem, reconhecer os inimigos e enxergar o disparo. Depois, testar se a antecipação do ataque é perceptível em movimento e se o ponto de interesse se destaca sem disputar atenção com o combate.

[Voltar a Arte](arte.md) · [Perguntas da proposta](../producao/perguntas-da-proposta.md)
