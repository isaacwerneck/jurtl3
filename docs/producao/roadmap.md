# Roadmap de design

O roadmap acompanha a **definição da documentação de design**. Cada critério vale 1 ponto quando definido, meio ponto quando há uma direção ou rascunho e zero quando está em aberto. Os percentuais são a leitura da última medição. O progresso geral soma os pontos dos critérios.

## Situação atual

**73% de definição geral**, com 25,5 pontos em 35 critérios. A coluna de critérios traz as contagens na ordem **definidos / parciais / em aberto**.

Medição atualizada em docs v1.5.0 (2026-12-05): fichas resumidas de todos os inimigos do Campo Inicial fechadas e tabela de loot padronizada (tier × nível do mundo × distância do spawn). Nenhum critério muda de faixa nesta versão — o catálogo de itens gerados continua em aberto no pilar de Itens e recompensas — então a medição geral segue **73% (25,5/35)**.

| Pilar | Critérios | Progresso | Próxima decisão que faz avançar |
| --- | --- | --- | --- |
| [Primeira sessão](primeiros-dez-minutos.md) | 4/1/0 | **90%** | Detalhar o percurso da primeira expedição no Campo Inicial |
| [Combate, classes e progressão](../personagens/classes-e-personalizacao.md) | 3/2/0 | **80%** | Calibrar pesado com carga e mana, DPS e combos |
| [Biomas, masmorras e cooperação](../fases/expedicoes-em-biomas.md) | 4/1/0 | **90%** | Inimigos e drops dos outros biomas, bioma por bioma (Campo Inicial fechado em docs v1.5.0) |
| [Morte e persistência](../mecanicas/morte-e-retorno.md) | 4/1/0 | **90%** | Proteções de morte e escala do item básico por nível |
| [Itens e recompensas](../itens/recompensas-de-combate.md) | 3/1/1 | **70%** | Gerar os itens (primeiro catálogo), com preços e custo do item de portal; tabela de padrões de poções e preços (a de loot foi fechada em docs v1.5.0) |
| [Hub, economia e social](../mundo/hub-e-vida-social.md) | 1/3/1 | **50%** | Preços e primeiro estoque da loja quando os itens forem gerados |
| [Arte, mundo e áudio](../arte/referencias-visuais.md) | 1/2/2 | **40%** | Identidade visual a destrinchar na hora de criar (docs v1.3.0) |

## Marcos de documentação

| Marco | Situação | Entrega que fecha a etapa |
| --- | --- | --- |
| 1. Ciclo principal | Concluído na primeira rodada | Um percurso documentado do portal inicial até o destino do primeiro drop, com um caminho de retorno após a morte. [Exemplo de percurso](percurso.md#exemplo-de-percurso) |
| 2. Combate e progressão | Em andamento | Fichas de Mago e Cavaleiro, habilidades, movimentação e estrutura compartilhada da árvore. [Rodada 2](rodada-2-combate-e-classes.md) |
| 3. Dano, loot e equipamentos | Após o marco 2 | Tipos de dano e defesa, escala de armas e inimigos, recompensas por contribuição e catálogo inicial. |
| 4. Biomas, hub e apresentação | Após o marco 3 | Regras de acesso, encontros e portais, fluxo do hub, comércio, casas, direção visual e sonora. |

Planejamento técnico, prototipagem e implementação ficam para a etapa seguinte, depois de fechar as definições do jogo.

## Critérios usados na medição

| Pilar | Definidos | Parciais | Em aberto |
| --- | --- | --- | --- |
| Primeira sessão | Fluxo de criação e visita ao hub · Primeira expedição por portal público · Volta ao hub com item repetido e referência de preço · Oferta de portal elegível para iniciantes quando a média do servidor estiver alta (portal de iniciante fixo, docs v1.1.0; Campo Inicial e primeira vitória, docs v1.3.0) | Percurso de jogo e conteúdo inicial em definição | — |
| Combate, classes e progressão | Comandos de movimento, mira, básico, pesado e habilidades · Esquiva por posicionamento e escolha de movimentação por classe · Pontos e atributos definidos, com custos e pré-requisitos da árvore fechados (docs v1.3.0) | Pesado com carga e mana, com DPS, tempos e combos a calibrar · Itens iniciais e ataques das duas fichas definidos, com habilidades do Cavaleiro a fechar | — |
| Biomas, masmorras e cooperação | Rotação pública, portal por item e teto de entrada · Dificuldade por distância e encontros temáticos · Duração, fim da instância e destino do retorno · Regra completa de liberação de mundos e entrada em grupo (nível individual ou média da party, docs v1.1.0; XP de party, docs v1.3.0) | Meta coletiva, geração dos encontros e gatilho dos 60 segundos em grupo | — |
| Morte e persistência | Perda de itens e XP no bioma e na masmorra · Histórico e reversão de pontos por nível · Renascimento com item básico da classe e bônus pelo nível restante · Destino da moeda na morte e duração do saque público (docs v1.1.0) | Proteções de morte e escala do item básico por nível | — |
| Itens e recompensas | Saque público, saque individual e condições de XP · Tipo, raridade, conjuntos e equivalentes dos ataques inimigos · Famílias, efeitos e fontes previstas para equipamentos — taxonomia fechada em docs v1.4.0 (arma primária, armadura com pesos, acessórios, consumíveis, materiais, especiais, craftáveis e personalização); tabela de loot padronizada em docs v1.5.0 | Cálculo de contribuição por dano | Primeiro catálogo com itens e tabela de drops de um encontro (a tabela de loot padronizada foi fechada em docs v1.5.0; falta o catálogo de itens gerados) |
| Hub, economia e social | Valor oficial, venda à loja e troca entre jogadores só por itens | Áreas e fluxo de retorno no hub · Casa, armazenamento e visitas · Interações sociais, comércio e regras de troca | Layout, preços e primeiro estoque da loja |
| Arte, mundo e áudio | Direção de sprites em pixel art 2D e referência principal | Escala de leitura com câmera, zoom e rotação · Cena de referência, tema e paleta do primeiro bioma | Premissa do mundo e personagens do primeiro trecho · Direção sonora para combate, loot e ambientes |

[Pauta de decisões em aberto](decisoes-em-aberto.md) · [Percurso de jogo](percurso.md) · [Voltar à produção](producao.md)
