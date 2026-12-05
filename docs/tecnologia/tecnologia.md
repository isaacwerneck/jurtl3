---
estado: aprovado
versao-docs: v1.6.0
data-decisoes: 2026-12-05
---

# Tecnologia

**Decisão docs v1.3.0 (2026-12-05, MVP, pergunta 8 — fecha a rodada): PC primeiro, Phaser 4 + Colyseus + Node/TypeScript + MongoDB.** Tudo gratuito e open source — orçamento zero para ferramentas.

## A stack aprovada

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Plataforma | PC primeiro | O jogo vai ser executável para computador primeiro; desenvolvimento e testes acontecem no navegador |
| Cliente (jogo) | Phaser 4 | Framework 2D para navegador, em TypeScript: pixel art, tilemap, câmera com zoom e rotação |
| Servidor multiplayer | Colyseus (Node/TypeScript) | Salas autoritativas, sincronização de estado, matchmaking e reconexão; mesma linguagem do cliente |
| Linguagem | TypeScript (strict) | A linguagem que o Isaac já domina; o compilador pega a maior parte dos erros da IA antes de rodar |
| Persistência | MongoDB | Já é o stack dele |
| Arte | Aseprite (ele já tem) | Editor padrão de pixel art e animação; exporta a folha de sprites pronta para o Phaser |

Versões de referência da pesquisa (dez/2026 — travar antes de começar, sem deixar a IA atualizar sozinha): Phaser 4.2.1, Colyseus 0.18.x, Node 22, TypeScript strict.

## Por que essa rota

A pesquisa que embasou a decisão comparou Godot, Unity, JS/TS direto e engine própria pelos critérios do Isaac: (1) onde há mais conteúdo para a IA aprender, (2) menos margem de erro da IA e (3) que dê certo de verdade via IA. TypeScript/JavaScript é o maior corpus de treino que existe; cliente e servidor ficam na mesma linguagem que ele domina; e o jogo roda no navegador — testar multiplayer é abrir 2 abas. Publicar o MVP é um link; empacotar para PC depois é Electron/Tauri, sem reescrever o jogo.

**Segunda opção registrada:** Godot 4.7 + Colyseus em TS — melhor 2D nativo e editor visual, mas GDScript é pouco representado no treino da IA, que mistura API de Godot 3 com Godot 4.

**O que evitar:** engine própria como rota principal — sem docs para a IA consultar, netcode e editor são meses de trabalho cada, com estimativa de 6 a 18 meses só de engine. O meio-termo que vale é uma "mini-engine": a camada de sistemas do Jurtl3 por cima do Phaser, não reconstruir renderer e netcode. E não usar o netcode nativo da engine por padrão — o servidor é o Colyseus, decidido antes do primeiro código.

A pesquisa completa que embasou a decisão (tabela comparativa, MCPs verificados e fontes) fica guardada com o material de produção, fora deste repo.

## Plano de trabalho (docs v1.3.0, 2026-12-05, MVP)

- O jogo vai ser executável para computador primeiro.
- O repositório Git é o local para guardar tudo — a Kiss mexe por aqui, o Isaac testa no computador dele quando aprovar.
- A Kiss testa o jogo rodando no site, para ela mesma, e manda prints para ele na hora dos testes; ele não precisa jogar pelo site no celular.
- Construção 100% com IA (Kiss, AntiGravity e outras), pedacinho por pedacinho, testando no navegador: primeiro movimento, mira e ataque; depois portal e bioma; depois hub, inimigos etc.
- Uma tarefa por vez, um teste por entrega — nunca "faz o jogo inteiro" de uma vez.

## Fluxo de criação de arte (docs v1.3.0, 2026-12-05, MVP)

1. Concept do personagem — desenho gerado a partir da ideia.
2. Folha de referência em todas as posições e ângulos.
3. Pixel art no Aseprite, a partir do concept e da folha de referência.
4. Frames gerados por IA, importados no Aseprite para animar.
5. Modelo 3D no meio é opcional — só depois, para personagens principais, se fizer falta.

A identidade visual fica para destrinchar depois, na hora de criar.

[Voltar ao índice](../indice.md)

## Sem implementação por enquanto (docs v1.6.0, 2026-12-05)

A stack está decidida, mas **não se trabalha em protótipo nem MVP agora**. Primeiro definem-se mecânicas, porcentagens, balanceamento, inimigos, itens e taxas de drop; depois vem a arte do jogo; só então a implementação do MVP.
