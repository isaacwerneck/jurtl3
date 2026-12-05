---
estado: em revisão
versao-docs: v1.2.0
data-decisoes: 2026-12-05
---

# Pauta de decisões em aberto

O [roadmap](roadmap.md) acompanha o design por pilar. O [percurso de jogo](percurso.md) reúne o fluxo já definido na primeira rodada.

## Etapa atual

- **Cavaleiro — fechado para o MVP em docs v1.0.0 (2026-12-04).** 4 habilidades e melhorias aprovadas, Guarda e Réplica abre a árvore, movimentação com as 3 opções (só 1 equipada, no X). [Perguntas do Cavaleiro](perguntas-cavaleiro.md)
- **Mago — custos e recargas fechados em docs v1.1.0 (2026-12-05).** Orbe 12/8 s, Barreira 10/12 s, Selo 8/10 s, Marca 8/12 s; Teleporte 6/6 s, Magia de velocidade 6/8 s por 3 s. Ordem após o Orbe livre para embaralhar (docs v1.0.0). [Ficha do Mago](../personagens/mago.md)
- **Árvore compartilhada — custos fechados em docs v1.1.0 (2026-12-05).** 1 ponto de árvore na criação, +1 por nível; habilidade 2 pontos, melhoria 2 pontos; nós obrigatórios por trecho 1, 3, 2, 4. Falta fechar os pré-requisitos de cada nó e como aplicar a perda de níveis aos desbloqueios. [Sistema de classes](../personagens/sistema-de-classes.md)
- **Balanceamento — crítico e regeneração fechados em docs v1.1.0 (2026-12-05).** Crítico base 1,5×, 5% + 1% por Destreza, proteção reduz o dano extra; regeneração só fora de combate, após 5 s sem dano. Falta definir duração das janelas de referência, margem de equivalência e curvas por nível. [Dano, defesas e DPS](../mecanicas/dano-e-defesas.md)
- **Biomas, portais e chefe — perguntas 7–10 fechadas em docs v1.1.0 (2026-12-05).** Portal de iniciante fixo, liberação de mundo por nível ou média da party, loot até o portal encerrar, moeda que não se perde na morte, contribuição mínima 5%/10%/15%, portal de ~40 min, meta do chefe de 75 pontos por jogador. [Expedições](../fases/expedicoes-em-biomas.md)
- **Sistemas emergentes — fechados para o MVP em docs v1.2.0 (2026-12-05).** 4 elementos (Fogo, Gelo, Raio, Água), superfícies, status com um primário por vez, tabelas de interação e travas anti-dominância. Números são valores iniciais para playtest. [Sistemas emergentes](../mecanicas/sistemas-emergentes.md)
- **Desenho da masmorra — fechado para o MVP em docs v1.2.0 (2026-12-05).** Progresso linear, bichos espalhados, boss final com recompensas e loot, vasos no caminho com chance de drop básico, vida, mana, pouco dinheiro, bicho ou armadilha, e talvez baús e miniboss (a definir do que depende). Derrotas dentro de masmorra contam metade dos pontos para a meta do chefe (chefe de masmorra continua valendo 25). [Encontros e masmorras](../fases/encontros-e-masmorras.md)

## Pendências que afetam vários sistemas

| Ponto | Decisão pendente |
| --- | --- |
| Acesso a mundos | **Resolvido em docs v1.1.0:** nível individual ou média da party libera o mundo; biomas entram no sorteio só depois. Falta decidir o que ocorre quando o personagem perde o nível exigido. |
| Portais públicos | **Resolvido em docs v1.1.0:** portal de iniciante fixo (nível 1–25), fora da rotação da média, com reposição imediata se fechar cedo; mais portais conforme os players ficam online. |
| Morte e recuperação | **Resolvido em docs v1.1.0:** moeda não se perde na morte; saque fica no chão até o portal encerrar. Falta fechar a escala de dano das armas iniciais acima do nível 1 e os efeitos de proteção. |
| XP e saque | **Resolvido em docs v1.1.0:** contribuição mínima de 5% (normal), 10% (miniboss), 15% (boss) da vida máxima. Falta fechar o destino de contribuições pequenas e a composição dos saquinhos públicos e individuais. |
| Relógios e chefe de bioma | **Resolvido em docs v1.1.0:** meta de 75 pontos por jogador; chefe de masmorra vale 25 e conjunto temático vale 15. **Resolvido em docs v1.2.0:** derrotas dentro de masmorra contam metade dos pontos para a meta (normal 1→0,5, miniboss 10→5; chefe de masmorra continua 25). Falta definir o gatilho dos 60 segundos de saída em grupo. |
| Desenho da masmorra | **Resolvido em docs v1.2.0:** progresso linear, bichos espalhados, boss final com recompensas e loot, vasos no caminho com chance de drop básico, vida, mana, pouco dinheiro, bicho ou armadilha; talvez baús e miniboss (a definir do que depende). Falta fechar as probabilidades e quantidades dos vasos. |
| Comércio | Definir os preços da loja, os itens elegíveis para troca e o custo do item de portal. |

## Depois das classes

1. **Dano e catálogo.** Definir as curvas de equipamentos e inimigos. Especificar armas, armaduras, acessórios, encantamentos, consumíveis, cosméticos, montarias e suas fontes. [Itens](../itens/itens.md) · [Armas](../armas/armas-e-equipamentos.md)
2. **Biomas e encontros.** Fechar a rotação pública, o sorteio dos portais de jogador, a progressão entre mundos e os encontros temáticos. O desenho da masmorra foi definido em docs v1.2.0. [Perguntas sobre biomas e hub](perguntas-sobre-biomas-e-hub.md)
3. **Hub e economia.** Definir a organização das áreas, as ofertas entre jogadores, as casas, os preços e o estoque da loja. [Hub](../mundo/hub-e-vida-social.md) · [Casa](../mundo/casa-do-jogador.md) · [Economia](../itens/economia-e-itens.md)
4. **Mundo e apresentação.** Fechar premissa, personagens, escala dos sprites, paleta, câmera e direção sonora. [História](../historia/historia.md) · [Arte](../arte/referencias-visuais.md) · [Áudio](../audio/audio.md)

[Voltar à produção](producao.md) · [Índice do jogo](../indice.md) · [Versionamento](versionamento.md)
