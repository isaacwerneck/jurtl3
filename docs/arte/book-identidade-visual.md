---
estado: aprovado
versao-docs: v2.4.0
data-decisoes: 2026-12-06
---

# Book de identidade visual e sonora

Manual técnico de arte e som do Jurtl3 (docs v2.4.0, 2026-12-06; regras-base fechadas em docs v2.3.0). É a fonte única das regras abaixo: [Arte](arte.md), [Referências visuais](referencias-visuais.md) e [Áudio](../audio/audio.md) apontam para cá em vez de repetir os valores. Referência de formato: Realm of the Mad God e a imagem de sprites enviada pelo Isaac (personagens icônicos por cor e formato, animação simples) — inspiração de leitura, sem copiar sprite, paleta ou UI.

## Norte

Pixel art top-down legível sob pressão: jogo vivo e colorido por fora, perigoso quando enche de projétil. Saturação é orçamento hierárquico — o chão gasta pouca cor, o personagem gasta média e só o perigo/feedback crítico gasta o máximo. Quando uma escolha visual for ambígua, escolhe-se a leitura.

## Tamanhos e escala

- Tile: **16×16**. Personagem e inimigo comum: canvas **16×16** (sprite pequeno, tipo Realm). Elite: **32**. Item: 16. Projétil: **8**.
- Boss: sprite base pequeno **ampliado por escala** (técnica do Realm), podendo também aumentar os pixels do desenho quando a silhueta pedir — sem desenhar boss gigante do zero por padrão.
- Escala inteira, sem mixel; pivô nos pés; sombra elíptica nos pés marca a posição/hitbox legível.

## Contorno, forma e silhueta

- **Contorno escuro de 1px** em todo sprite (gerado no pipeline, truque do Realm), para ler no meio dos projéteis.
- Silhueta distinta por família e por classe, reconhecível em miniatura e numa cor só, antes do sombreamento: redondo para slime, angular para goblin, fino para elfo; Mago e Cavaleiro distinguíveis num relance, inimigo diferente de aliado.
- Detalhe focal único por sprite pequeno; detalhe menor que 2px vira ruído e sai.

## Referência de escala e leitura (screenshots, 2026-12-06)

Isaac reforçou com screenshots que quer o Jurtl3 parecido com a referência em **escala, leitura e sensação**, não em cópia de asset: personagens/inimigos pequenos com muita área visível; identificação por forma e cor; chão de baixo contraste recuando; mapa irregular cercado por vazio/preto; props esparsos e icônicos; HUD escura separada do mundo, com minimapa, HP/MP, equipamentos e inventário em grade; cor como informação (loot saturado, HP verde, MP azul, raridade/números coloridos). No Prado, o chão claro/vivo recua por valor e saturação controlada, sem copiar o piso escuro da referência. Silhuetas, paleta, ícones, molduras e layout continuam próprios.

## Estado da primeira leva e método atual

- Primeira leva fechada em **só Mago, Cavaleiro e Slime**.
- Todas as tentativas de **silhueta isolada** foram descartadas por Isaac; **nenhuma silhueta está aprovada**.
- O método pivotou para explorar primeiro o **Mago colorido e pequeno** e extrair a silhueta depois só para conferir em preto. A cor dessa exploração **não** vira decisão final antes da conferência de leitura.
- A última variante colorida do Mago foi achada interessante, mas meio “gordinha”. Ajuste aceito para quando retomar: manter a ideia e a cabeça grande, estreitar aba do chapéu e manto em cerca de 2px, subir um pouco o chapéu, estreitar a base do manto, criar separação leve cabeça-corpo e manter o cajado sem ficar grudado no corpo.
- Cavaleiro e Slime não avançaram para aprovação nesta rodada; não tratar rascunho descartado como direção.

## Cor e paleta

- Paleta inspirada na imagem de referência: cor forte, saturada, com **cor-dona por personagem/família** e mudanças de tom dentro da mesma família.
- **Saturada** como regra; pastel leve só em áreas tranquilas, para contraste com o combate.
- Paleta do Prado: verde vivo, terra, madeira e pedra clara. Vocabulário semântico reservado e proibido no cenário: vermelho = perigo, ouro = recompensa, azul = mana.
- Valor antes de matiz: o chão é mais quieto (menos saturado e com pouco detalhe) que os atores; perigo tem o maior contraste. Nenhuma informação só por cor — forma e som redundantes (backup para daltônico).

## Ambiente

- Chão com **poucos detalhes**: campos grandes, detalhe raro em clusters, para personagem, loot e projétil lerem contra ele.
- Gramática de colisão legível: o que bloqueia tem altura/contorno, decorativo é plano, perigo tem padrão próprio.
- Clima: Prado claro e vivo na exploração, contraste alto no combate, hub acolhedor.

## Personagem, ângulos e animação

- Corpo em **3 ângulos** (frente, lado, costas); **arma separada girando** para a mira.
- Animação simples e fluida na fórmula do Realm: **andar em 4 quadros**, **ataque em 3–4 quadros** com preparação legível e execução rápida; passo sincronizado à velocidade para o pé não deslizar.
- Skin/personalização não pode apagar silhueta, cor-dona e arma da classe. Personalização em si: ver [Arte](arte.md#personalização).

## Projéteis, efeitos e telegraph

- Projétil inimigo diferente do aliado **por forma**, não só por cor.
- Efeito **variando** de tamanho conforme a importância mecânica: contido no comum, grande só no que precisa impressionar sem tampar a tela.
- Telegraph: a **sombra desenha a área real do dano** no chão, a forma muda por tipo de perigo e o som avisa antes (ver Som).
- Efeitos de elemento podem usar a skill local `pixelfx` apenas como **protótipo/referência recolorida** para a paleta do Jurtl3, nunca como arte final crua; sem a parte do Patch, sem scripts instalados e sem fonte fora da licença. Procedência e limites em [Pesquisa de skills](../referencias/skills.md).

## UI/HUD

- HUD simples inspirado em Realm of the Mad God e League of Legends: placa com fundo, contraste alto, ícone que lê pela silhueta, slots 1–9 legíveis.
- **Cor própria para diferenciar** números na tela (dano, cura, crítico), buffs, debuffs e descrições de itens; teto/agregação de números de dano e nome opcional em combate, para não poluir.

## Som

- Música: **o Isaac faz**. Direção: leve no Prado, em camadas conforme o estado (exploração/combate).
- Efeitos e telegraph sonoro: sons **diferentinhos por perigo**, em quantidade certa, com **textura agradável** e volume **discreto** — avisa sem cansar; sinal crítico com prioridade para não se perder na parede de ruído.

## Cena-teste e stylesheets

- **Cena-teste de aceite:** tela cheia no pior caso (muita gente, muitos inimigos e projéteis, HUD ligado) — todo asset novo só entra se continuar legível nela.
- **Stylesheet de cada coisa mínima** antes de produzir em série: personagem, inimigo, item, projétil, tile e ícone, cada um com canvas, pivô, paleta, contorno e quadros no padrão deste book.

## Mapa de ações

1. Book fechado (este documento).
2. **Pausa registrada em 2026-12-06** — ver [Pausa e retomada](../producao/pausa-e-retomada.md).
3. Ao retomar, sem pressão: ajustar a variante colorida do Mago pelo ajuste aceito acima e conferir a silhueta extraída em preto; só então Cavaleiro e Slime.
4. Folha de referência e stylesheets mínimas dos aprovados.
5. Cena-teste de leitura e ajuste.
6. Produção dos assets no fluxo do Aseprite (ver [Arte](arte.md#fluxo-de-criação-de-arte)).

[Voltar a Arte](arte.md) · [Áudio](../audio/audio.md) · [Índice](../indice.md)
