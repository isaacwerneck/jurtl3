# Jurtl3

Jurtl3 é um RPG de ação online com visão de cima e pixel art 2D. Você cria um personagem, escolhe como evoluir sua classe e parte do hub para biomas procedurais compartilhados. Quanto mais se afasta da entrada, mais perigosos ficam os encontros. Dá para seguir sozinho, encontrar outros jogadores no caminho ou entrar com eles numa masmorra descoberta durante a expedição.

Você mira e ataca à distância enquanto se move para desviar dos projéteis. De volta ao hub, o equipamento encontrado pode virar uma melhoria para a build, uma reserva para se reequipar, uma venda à loja ou uma troca por outro item. A casa do jogador é um lugar para guardar itens, personalizar e receber visitas.

## O que orienta o design

- **Progressão com escolhas.** Mago e Cavaleiro são as primeiras classes. Cada uma usa a mesma estrutura de evolução, com habilidades e melhorias próprias. [Sistema de classes](docs/personagens/sistema-de-classes.md)
- **Risco nas expedições.** Portais levam a biomas temporários com encontros e masmorras. Na regra base, morrer derruba os itens carregados e custa 20% do XP total. [Expedições](docs/fases/expedicoes-em-biomas.md) · [Morte e retorno](docs/mecanicas/morte-e-retorno.md)
- **Dano total equivalente entre classes.** Builds ofensivas comparáveis têm a mesma meta de DPS por alvo ao longo de uma rotação. Cada classe pode distribuir esse dano de um jeito entre arma, habilidades e outros efeitos. [Regra de DPS](docs/mecanicas/dano-e-defesas.md#regra-de-dps-entre-classes)

## Relatório visual de árvores

Abra [relatorio-visual/index.html](relatorio-visual/index.html) direto no navegador. O visualizador funciona offline e abre no Mago. Alterne para o Cavaleiro, ajuste o nível de 1 a 50 e arraste o fundo ou use a roda para explorar. Comece em um dos dois talentos da base e suba pelos caminhos que ele libera. Clique com o botão esquerdo para comprar um nó e com o direito para devolver os pontos. Pelo teclado ou toque, inspecione o nó e use **Comprar** ou **Remover** no painel.

As builds ficam na sessão aberta. O painel indica os valores em revisão e os efeitos a definir. As regras, os requisitos e os casos de aceite estão no [plano do visualizador](docs/producao/plano-relatorio-visual.md).

## Central de decisões

A [Central](http://127.0.0.1:8177/decisoes/) reúne as pendências do roadmap e grava respostas na nota Markdown responsável. No Windows x64 com Node.js 24, execute a partir da raiz do projeto.

```powershell
node relatorio-visual/decisoes/preparar-voz.mjs small
node relatorio-visual/decisoes/servidor.mjs
```

A preparação do Whisper precisa de internet para baixar o binário e o modelo. Depois, o ditado funciona por um serviço na própria máquina. Para testar com o modelo mais leve, prepare `base`, defina `$env:JURTL3_VOZ_PERFIL = "base"` no terminal e reinicie o servidor. O editor de texto funciona mesmo sem preparar o modelo. O diagnóstico do equipamento está em `node relatorio-visual/decisoes/diagnostico.mjs`.

[Plano](docs/producao/plano-central-de-decisoes.md) · [Requisitos e testes](docs/producao/requisitos-central-de-decisoes.md)

## Documentação

O projeto está na fase de design. A documentação reúne as regras já definidas, as propostas em discussão e o que falta fechar antes do planejamento técnico.

| Documento | O que você encontra |
| --- | --- |
| [Contexto do jogo](context.md) | Conceito, ciclo principal e decisões que orientam o design. |
| [Índice](docs/indice.md) | Mecânicas, fases, inimigos, armas, itens, mundo, história, personagens, arte e áudio. |
| [Roadmap de design](docs/producao/roadmap.md) | Progresso por pilar e marcos da documentação. |
| [Decisões em aberto](docs/producao/decisoes-em-aberto.md) | Próximas questões e os sistemas que dependem delas. |
| [Orientações do repositório](AGENTS.md) | Como registrar decisões e manter as notas em sincronia. |

### Abrir no Obsidian

Clone ou baixe o repositório. No Obsidian, escolha **Abrir pasta como cofre** e selecione a pasta que contém este README. Comece pelo [índice](docs/indice.md). Os links relativos também permitem navegar pelo GitHub.
