# Roadmap de design

O roadmap acompanha a **definição do design**. Cada critério vale 1 ponto quando definido, meio ponto quando há uma direção ou rascunho e zero quando está em aberto. O percentual geral divide a soma dos pontos pelo número de critérios.

## Ponto de retomada

O [ciclo principal](percurso.md) já está documentado. O personagem sai do hub por um portal, explora um bioma com risco crescente, pode descobrir uma masmorra e volta para usar, guardar, vender ou trocar o saque. Na regra base, morrer derruba os itens carregados e custa 20% do XP total.

A rodada atual é de **combate, classes e progressão**. Mago e Cavaleiro já têm armas iniciais, ataques básicos e pesados e uma estrutura comum de evolução. A [regra de DPS](../mecanicas/dano-e-defesas.md#regra-de-dps-entre-classes) compara o dano total por alvo de builds com investimento ofensivo equivalente. A margem de equivalência e as janelas de referência ainda precisam ser definidas.

### Por onde continuar

| Frente | Primeira decisão | O que ela libera |
| --- | --- | --- |
| **1. Árvore compartilhada** | Aprovar a proposta até o nível 50, com 50 pontos, duas raízes, caminhos ramificados e limites de escolha. | Usar a mesma estrutura para preencher os nós, as habilidades e as melhorias das duas classes. [Sistema de classes](../personagens/sistema-de-classes.md#pontos-e-caminhos-da-árvore) |
| **2. Mago e Cavaleiro** | Revisar a ordem, as quatro habilidades de combate, as duas opções de movimento e as melhorias de cada classe. | Aprovar os efeitos e montar rotações comparáveis nos mesmos níveis. [Rodada 2](rodada-2-combate-e-classes.md#primeira-revisão-das-habilidades) |
| **3. Dano e defesa** | Decidir se a defesa contra crítico reduz a chance, o dano extra ou ambos. | Fechar o cálculo do golpe e, depois, calibrar a escala por nível, proficiência e raridade. [Dano e defesas](../mecanicas/dano-e-defesas.md) |
| **4. Portais e grupos** | Decidir como manter um portal público acessível para iniciantes quando o nível médio do servidor sobe. | Fechar reposição, sorteio, liberação de mundos e entrada com amigos. [Perguntas sobre biomas e hub](perguntas-sobre-biomas-e-hub.md) |

A sequência segue **revisão de Mago e Cavaleiro → catálogo de itens e raridades → inimigos e encontros → fontes e tabelas de drop**. As regras de dano e defesa entram nas comparações de classe e nas fichas do catálogo. A oferta de portais pode ser decidida em paralelo. A [pauta de decisões](decisoes-em-aberto.md) reúne também as pendências de morte, saque, comércio e hub.

## Situação atual

**61% de definição geral**, com 21,5 pontos em 35 critérios. A revisão da pauta conserva a pontuação, pois nenhum critério mudou de estado. A coluna de critérios traz as contagens na ordem **definidos / parciais / em aberto**.

| Pilar | Critérios | Progresso | Próxima decisão que faz avançar |
| --- | --- | --- | --- |
| [Primeira sessão](primeiros-dez-minutos.md) | 3/1/1 | **70%** | Oferta de portal elegível para iniciantes quando a média do servidor estiver alta |
| [Combate, classes e progressão](../personagens/classes-e-personalizacao.md) | 2/3/0 | **70%** | Aprovar a proposta de árvore e revisar habilidades e movimentos das duas classes |
| [Biomas, masmorras e cooperação](../fases/expedicoes-em-biomas.md) | 3/1/1 | **70%** | Regra completa de liberação de mundos e entrada em grupo |
| [Morte e persistência](../mecanicas/morte-e-retorno.md) | 3/1/1 | **70%** | Destino da moeda na morte e duração do saque público |
| [Itens e recompensas](../itens/recompensas-de-combate.md) | 2/2/1 | **60%** | Fechar defesa contra crítico, escala por raridade e mínimo de contribuição para XP e saque |
| [Hub, economia e social](../mundo/hub-e-vida-social.md) | 1/3/1 | **50%** | Layout, preços e primeiro estoque da loja |
| [Arte, mundo e áudio](../arte/referencias-visuais.md) | 1/2/2 | **40%** | Premissa do mundo e personagens do primeiro trecho |

## Marcos de documentação

| Marco | Situação | Entrega que fecha a etapa |
| --- | --- | --- |
| 1. Ciclo principal | Concluído na primeira rodada | Um percurso documentado do portal inicial até o destino do primeiro drop, com um caminho de retorno após a morte. [Exemplo de percurso](percurso.md#exemplo-de-percurso) |
| 2. Combate e progressão | Em andamento | Fichas de Mago e Cavaleiro com habilidades e movimentação definidas. Árvore compartilhada com saldo inicial, custos, ordem e regras de equipamento e perda de níveis. [Rodada 2](rodada-2-combate-e-classes.md) |
| 3. Dano, loot e equipamentos | Base de DPS documentada | Cálculo de dano e defesa, faixas de DPS, escala de armas e inimigos, contribuição para XP e saque e catálogo inicial. |
| 4. Biomas, hub e apresentação | Após o marco 3 | Regras de acesso, encontros e portais, fluxo do hub, comércio, casas, direção visual e sonora. |

Planejamento técnico, prototipagem e implementação ficam para a etapa seguinte, depois de fechar as definições do jogo.

## Critérios usados na medição

| Pilar | Definidos | Parciais | Em aberto |
| --- | --- | --- | --- |
| Primeira sessão | Fluxo de criação e visita ao hub · Primeira expedição por portal público · Volta ao hub com item repetido e referência de preço | Percurso de jogo e conteúdo inicial em definição | Oferta de portal elegível para iniciantes quando a média do servidor estiver alta |
| Combate, classes e progressão | Comandos de movimento, mira, básico, pesado e habilidades · Esquiva por posicionamento e escolha de movimentação por classe | Pesado com carga e mana, com DPS, tempos e combos a calibrar · Pontos e atributos definidos, com custos e dependências da árvore a fechar · Itens iniciais e ataques das duas fichas definidos, com habilidades do Cavaleiro a fechar | — |
| Biomas, masmorras e cooperação | Rotação pública, portal por item e teto de entrada · Dificuldade por distância e encontros temáticos · Duração, fim da instância e destino do retorno | Meta coletiva, geração dos encontros e gatilho dos 60 segundos em grupo | Regra completa de liberação de mundos e entrada em grupo |
| Morte e persistência | Perda de itens e XP no bioma e na masmorra · Histórico e reversão de pontos por nível · Renascimento com item básico da classe e bônus pelo nível restante | Proteções de morte e escala do item básico por nível | Destino da moeda na morte e duração do saque público |
| Itens e recompensas | Saque público, saque individual e condições de XP · Tipo, raridade, conjuntos e equivalentes dos ataques inimigos | Cálculo de contribuição por dano · Famílias, efeitos e fontes previstas para equipamentos | Primeiro catálogo com itens e tabela de drops de um encontro |
| Hub, economia e social | Valor oficial, venda à loja e troca entre jogadores só por itens | Áreas e fluxo de retorno no hub · Casa, armazenamento e visitas · Interações sociais, comércio e regras de troca | Layout, preços e primeiro estoque da loja |
| Arte, mundo e áudio | Direção de sprites em pixel art 2D e referência principal | Escala de leitura com câmera, zoom e rotação · Cena de referência, tema e paleta do primeiro bioma | Premissa do mundo e personagens do primeiro trecho · Direção sonora para combate, loot e ambientes |

[Pauta de decisões em aberto](decisoes-em-aberto.md) · [Percurso de jogo](percurso.md) · [Voltar à produção](producao.md)
