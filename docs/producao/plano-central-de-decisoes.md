---
estado: primeira versão em validação
---

# Plano de engenharia da Central de decisões

A Central de decisões será uma página do relatório visual do Jurtl3 dedicada a responder, por texto ou voz, às pendências de design que estão nas notas Markdown. O relatório continua abrindo pela [árvore local](../../relatorio-visual/index.html). Para revisar o projeto, o autor abre **Decisões** e percorre as áreas e subdivisões do roadmap.

O plano foi aprovado e a implementação começou pelo [levantamento de requisitos](requisitos-central-de-decisoes.md) e pelo caminho de captura local e gravação em Markdown.

## Escopo e fluxo de revisão

1. Abrir **Decisões** pelo relatório visual. A tela lista as áreas com contagem de perguntas respondidas. Cada área expande para mostrar subdivisões e suas perguntas.
2. Abrir uma pergunta para ler o enunciado, consultar o trecho ou a nota de origem e acessar seu campo de resposta. A resposta pode ser digitada, ditada ou editada nos dois modos.
3. O texto é salvo automaticamente após uma pausa na digitação. Ao parar o ditado, os trechos finais entram na mesma fila de gravação. A pergunta informa **Salvando**, **Salvo no Markdown** ou **Falha ao salvar**, conforme o resultado real.
4. Ao revisitar a pergunta, a Central lê a resposta do Markdown. Uma resposta preenchida indica material pronto para revisão. A incorporação ao texto de design acontece numa rodada editorial posterior, com o enunciado, a resposta e a nota de origem disponíveis para análise.

A árvore continuará abrindo em modo de arquivo local. Para gravar respostas no projeto, a Central será aberta pelo servidor local do relatório. Se o autor acessar a Central por arquivo ou por um servidor estático sem a API, a página explica como abrir a versão com gravação.

## Mapa de fontes e navegação

A taxonomia da interface acompanha os sete pilares do [roadmap](roadmap.md). Os nomes curtos ajudam na navegação, como **Builds** e **Mapa**. Cada pergunta terá uma área principal e, quando tratar de mais de um sistema, referências cruzadas que levam à mesma resposta.

| Área na Central | Subdivisões iniciais | Notas de origem |
| --- | --- | --- |
| Primeira sessão | Criação e tutorial · primeira expedição · acesso inicial | [Primeiros dez minutos](primeiros-dez-minutos.md), [percurso](percurso.md) e [questões de portal](perguntas-sobre-biomas-e-hub.md) |
| Builds e combate | Árvore compartilhada · Mago · Cavaleiro · dano e defesas · balanceamento | [Rodada de combate e classes](rodada-2-combate-e-classes.md), [sistema de classes](../personagens/sistema-de-classes.md), [Mago](../personagens/mago.md), [Cavaleiro](../personagens/cavaleiro.md) e [dano e defesas](../mecanicas/dano-e-defesas.md) |
| Mapa e cooperação | Mundos e acesso · biomas e portais · encontros e masmorras · grupos | [Progressão do mapa](../fases/progressao-do-mapa.md), [entrada em mundos](../fases/acesso-a-mundos-e-masmorras.md), [expedições](../fases/expedicoes-em-biomas.md) e [encontros](../fases/encontros-e-masmorras.md) |
| Morte e persistência | Perdas e saque público · proteções · renascimento e nível | [Morte e retorno](../mecanicas/morte-e-retorno.md) e [pauta de decisões](decisoes-em-aberto.md) |
| Itens e recompensas | Arma primária · armaduras e acessórios · raridades · contribuição · inimigos e drops | [Armas](../armas/armas-e-equipamentos.md), [raridades](../itens/raridades-e-compatibilidade.md), [recompensas](../itens/recompensas-de-combate.md) e [inimigos](../inimigos/inimigos.md) |
| Hub, economia e social | Layout e trajetos · preços e loja · casa e estoque · troca e convivência | [Hub](../mundo/hub-e-vida-social.md), [casa](../mundo/casa-do-jogador.md), [economia](../itens/economia-e-itens.md) e [rodada de biomas e hub](perguntas-sobre-biomas-e-hub.md) |
| Arte, mundo e áudio | Primeira região · personagens e história · arte e leitura · direção sonora | [Arte](../arte/referencias-visuais.md), [mundo](../mundo/mundo.md), [história](../historia/historia.md) e [áudio](../audio/audio.md) |

### Como as perguntas entram no site

Na próxima etapa, inventariar as notas ligadas aos pilares e reconciliá-las com a [pauta de decisões](decisoes-em-aberto.md), as rodadas de perguntas e o [contexto](../../context.md). A inclusão deve ser conferida contra as notas responsáveis atuais. Uma decisão originalmente aberta pode já estar aprovada numa revisão posterior. Títulos de navegação e listas que indicam o que poderá ser documentado ajudam a localizar fontes, mas cada pergunta exibida precisa de uma pendência identificável.

- **Pergunta explícita.** Registrar o enunciado original e um link direto à seção. Em **Mapa → Grupos**, a pergunta original é “Como amigos de níveis muito diferentes escolhem um bioma em que ambos atendam ao teto de entrada?” [Rodada de biomas e hub](perguntas-sobre-biomas-e-hub.md)
- **Pendência em prosa ou tabela.** Preservar o trecho de origem e formular uma pergunta concreta quando a nota já diz o que falta decidir. Em **Builds → Dano e defesas**, a pendência vira “A proteção contra crítico deve diminuir a chance, o dano extra ou ambos?” [Dano e defesas](../mecanicas/dano-e-defesas.md)
- **Repetições e perguntas compostas.** Consolidar repetições na pergunta da nota responsável, com links das demais origens. Dividir perguntas compostas se suas respostas puderem ser revisadas de forma independente. Uma linha sobre portal elegível e sobre custo de abertura, por exemplo, pode gerar duas perguntas vinculadas à mesma nota.
- **Cobertura e atualização.** O inventário terá uma marca por pendência identificada mostrando se entrou, foi consolidada, já está resolvida ou precisa de conferência. A revisão de cobertura será por pilar e fonte. O total sai depois dessa triagem. IDs permanentes preservam respostas quando mudar o título ou a subdivisão. Uma mudança de sentido no enunciado pede revisão editorial. Uma pergunta arquivada conserva o histórico da resposta.

## Arquitetura recomendada

Usar **HTML, CSS e JavaScript** para a página de Decisões e um **servidor Node.js local** para servir o relatório e ler ou gravar respostas. O servidor opera em loopback. A página de Decisões terá código próprio e um link para voltar à árvore. O servidor não precisa carregar a lógica do simulador para gravar uma resposta. A integração é navegação no mesmo site, servida pela mesma origem quando o servidor local está em uso.

| Componente | Papel |
| --- | --- |
| Catálogo de perguntas | Um índice JSON pequeno, versionável, com ID, área, subdivisão, enunciado, proveniência e nota Markdown responsável. É o mapa de navegação e destino. |
| Página de Decisões | Renderiza áreas e subdivisões, pesquisa e filtros, editor e ditado. Mostra progresso de escrita e erros por pergunta. |
| Serviço local | Resolve o ID para o destino previsto, lê o estado persistido e grava o bloco de resposta com verificação de revisão. Serve páginas e recursos pela mesma origem. |
| Markdown do projeto | É a fonte da resposta persistida. Cada nota responsável recebe uma seção **Respostas da Central** quando houver uma resposta para registrar. |
| Rascunho no navegador | Protege texto ainda sem confirmação de gravação. Fica associado ao projeto e ao ID da pergunta e pode ser descartado após a confirmação do arquivo. A Central só marca a resposta como salva quando recebe a confirmação da gravação no Markdown. |

O catálogo contém perguntas e referências. As respostas ficam no Markdown, disponíveis no Obsidian, no editor e para a leitura posterior do assistente. O navegador guarda apenas rascunhos pendentes como recuperação. Isso permite abrir a nota responsável sem depender de exportar ou consultar um banco. JSON isolado guardaria as respostas, mas exigiria sincronização para chegar ao resultado pedido em Markdown. SQLite passa a fazer sentido se houver necessidade real de vários autores, pesquisa de alto volume ou histórico consultável, além do escopo pessoal atual.

### Como a resposta chega à nota

O autor escreve ou dita. A interface consolida o texto em edição, aguarda uma pausa curta e envia o ID, o conteúdo e a última revisão lida. O servidor mapeia esse ID para a nota cadastrada. O bloco identifica a pergunta por ID estável e mostra enunciado, resposta e atualização. Uma edição atualiza esse bloco e preserva os trechos de regras, tabelas e respostas vizinhas.

Antes de confirmar **Salvo no Markdown**, a gravação usa um arquivo temporário no mesmo diretório, verifica a revisão da resposta e preserva mudanças independentes ao mesclar o trecho mais recente. Gravações simultâneas na mesma nota são serializadas. Se o mesmo bloco mudou em outra aba ou no Obsidian, a Central apresenta o texto salvo e o rascunho lado a lado para conciliação. Se o destino mudou, foi removido ou o bloco está malformado, o texto continua como rascunho e a Central explica a falha. A substituição de arquivos, a recuperação e o tratamento de arquivos ocupados precisam ser conferidos no Windows. [Sistema de arquivos do Node.js](https://nodejs.org/api/fs.html)

O serviço aceita gravações pela origem local prevista, com destinos limitados a IDs conhecidos e notas dentro do diretório do projeto. Texto da resposta chega à interface como texto e os limites dos blocos no Markdown são protegidos de coincidências com o conteúdo digitado. O projeto guarda as respostas para revisão. Aplicar uma resposta como regra oficial continua sendo uma ação editorial.

### Ditado em português do Brasil

O navegador captura áudio por microfone e a própria máquina transcreve usando **whisper.cpp** e Whisper multilíngue. A sessão pertence à pergunta em que começou. Pausas e o limite de duração encerram trechos curtos, que seguem ao modelo em ordem. Trechos concluídos aparecem no editor, inclusive durante uma resposta falada longa. O aplicativo envia áudio apenas ao serviço local e grava apenas texto no projeto. Quando o microfone ou o modelo estiver indisponível, a edição digitada continua acessível. [Requisitos e escolha do motor](requisitos-central-de-decisoes.md#escolha-de-transcrição)

## Interface proposta

- **Navegação principal.** Entradas **Árvore** e **Decisões**. Dentro de Decisões, áreas recolhíveis com subtópicos. Em telas largas, o índice pode ficar à esquerda e a pergunta ocupando o espaço de leitura. Em telas estreitas, área e pergunta empilham.
- **Cartão da pergunta.** Enunciado, nota de origem, editor multilinha, botão de microfone, indicador de gravação e estado de salvamento. Controles com nome e foco visível, operáveis por teclado. O contador de respondidas só considera texto persistido e preenchido. Uma resposta salva continua editável.
- **Melhoria proposta para a primeira versão.** Pesquisa por pergunta ou tema e filtros **Pendentes** e **Respondidas**, com atalho **Próxima pendente** dentro da área. Isso facilita continuar em outra sessão.
- **Melhoria para uma rodada posterior.** Uma visão de revisão com respostas agrupadas por pilar, fontes e questões relacionadas. Útil para a conversa em que as respostas serão sintetizadas nas regras do jogo.

## Etapas após a aprovação

| Etapa | Trabalho e resultado esperado |
| --- | --- |
| Levantamento | Inventariar pendências, confirmar notas responsáveis e consolidar duplicatas. Derivar requisitos funcionais, não funcionais e critérios de aceitação rastreáveis. |
| Projeto de software | Definir o esquema do catálogo, a revisão dos blocos Markdown, os estados do editor e os casos de falha. Preparar um esboço de navegação com perguntas reais. |
| Prova técnica | Em cópias de teste, gravar e reabrir um bloco preservando o restante da nota. Confirmar voz em pt-BR, permissões e alternativa de teclado no navegador utilizado. |
| Construção incremental | Entregar o caminho texto → autosave → Markdown → reabertura. Em seguida integrar voz, recuperação de rascunho e conflitos, e preencher a cobertura de todos os pilares. |
| Verificação | Testar extração de perguntas em lista, tabela e prosa, deduplicação, IDs estáveis, gravação concorrente e falhas. Conferir no navegador as duas páginas e usar uma nota de teste para validar a leitura posterior do Markdown. |
| Entrega e manutenção | Documentar como iniciar o servidor local, atualizar o catálogo, resolver conflitos e recuperar respostas pendentes. Revisar as fontes quando um pilar avançar para manter as perguntas atuais. |

## Riscos que orientam a verificação

| Condição | Evidência buscada antes de concluir |
| --- | --- |
| Uma pergunta aparece em várias notas ou uma pauta antiga contradiz uma ficha atual | Uma pergunta ativa, com links para todas as origens e decisão de inclusão registrada. Perguntas já resolvidas saem da fila de pendências. |
| Ditado termina por silêncio, falha ou é interrompido ao trocar de pergunta | Cada trecho definitivo é inserido uma vez na pergunta correta. Texto digitado permanece. Estado da escuta e do salvamento ficam visíveis. |
| Usuário fecha a página, servidor cai ou arquivo está ocupado | O rascunho reaparece. O site só indica sucesso após o Markdown ser gravado. |
| Duas abas escrevem na mesma nota, ou a nota é editada no Obsidian | Respostas de perguntas diferentes convivem. Uma edição concorrente da mesma resposta pede conciliação. O texto editorial fora do bloco é preservado. |
| Uma resposta é editada depois ou deixa de ser uma pendência | A edição aparece no site e no Markdown. Perguntas arquivadas preservam seu texto e origem. |
| Abre-se a árvore como arquivo local | A visualização e o simulador continuam funcionais no modo em que já são usados. |

As respostas ficam na nota responsável. O ditado usa apenas o motor local escolhido. A Central entrega a resposta persistida para a revisão editorial posterior.
