---
estado: implementado
---

# Plano de implementação do relatório visual de árvores

O relatório visual do Jurtl3 permite explorar, comparar e testar as árvores de Mago e Cavaleiro até o nível 50. Ao abrir a página, o Mago aparece no nível 1, com a primeira faixa em foco e um ponto disponível. O objetivo é revisar a estrutura, a legibilidade e as escolhas de build a partir dos documentos do projeto. A versão local está em [relatorio-visual/index.html](../../relatorio-visual/index.html).

## Arquitetura e conteúdo

| Arquivo futuro | Responsabilidade |
| --- | --- |
| `relatorio-visual/index.html` | Estrutura da tela, controles de classe, nível e câmera, árvore, painel lateral e mensagens de estado. Abre direto no navegador. |
| `relatorio-visual/estilos.css` | Layout responsivo, aparência dos nós e ligações, estados de foco e compra e transições. |
| `relatorio-visual/dados.js` | Topologia compartilhada, dados de Mago e Cavaleiro, referências de origem e estado editorial de cada efeito. |
| `relatorio-visual/simulador.js` | Regras de nível, saldo, requisitos, compra, reembolso e desfazimento em cascata. Centraliza as regras usadas por todos os controles. |
| `relatorio-visual/interface.js` | Renderização, seleção, painel, busca, câmera, entrada de mouse, teclado e toque e retorno visual das ações. |

HTML, CSS, JavaScript e SVG locais são suficientes. O HTML carrega os scripts tradicionais com `defer` em ordem de dependência. Dados e interface ficam disponíveis ao abrir o HTML pelo gerenciador de arquivos, inclusive sem rede. Os nós serão botões HTML. As ligações serão traçadas em SVG e compartilharão a mesma transformação de posição e zoom. A posição visual tem configuração própria e o simulador lê apenas IDs, custos e relações.

### Fonte e modelo dos dados

- A estrutura vem do [sistema de classes](../personagens/sistema-de-classes.md). Cada posição tem ID estável, tipo, custo, nível mínimo, posição na árvore, pré-requisitos e grupo de exclusividade quando houver.
- As [fichas de Mago](../personagens/mago.md) e [Cavaleiro](../personagens/cavaleiro.md) fornecem nomes, descrições e números já registrados. A [revisão das duas classes](rodada-2-combate-e-classes.md) fornece a ordem proposta e as ideias de melhorias de movimento. O [balanceamento inicial](balanceamento-inicial.md#dps-total-por-rotação) complementa os dados de rotação, como a proposta de custo e recarga do Orbe Arcano. O catálogo visual usa uma transcrição rastreável dessas notas. Quando uma nota mudar, atualizar o catálogo na mesma mudança.
- Cada efeito carrega a referência da nota e o estado de decisão **Aprovado**, **Proposta para revisão** ou **A definir**. Usar **Aprovado** quando a fonte registrar aprovação explícita daquele dado. Textos e números das fichas em rascunho aparecem como proposta. Campos numéricos em aberto aparecem como **A definir**.
- Os passivos estão distribuídos pelas duas raízes e por quatro caminhos. O painel exibe os benefícios numéricos propostos, transcritos dos catálogos de cada classe. A simulação verifica compra, requisitos e saldo. O cálculo de combate e os ramais de especialização pertencem à etapa de revisão das fichas.
- As duas classes entram com quatro habilidades de combate, duas opções de movimento e dois espaços de melhoria por ativa. Arrancada Curta e Passo Lateral são as duas opções propostas para o Cavaleiro. O Avanço em Guarda aparece na ficha como candidato em revisão, sem posição comprável no recorte inicial. Ataques da arma podem constar na ficha da classe como referência.
- Na inicialização, validar IDs exclusivos, dependências existentes, ausência de ciclos, custos e níveis válidos, posições preenchidas ou marcadas como pendentes e grupos de exclusividade coerentes. Problemas no catálogo produzem uma mensagem legível e impedem simulações com regras incompletas.

## Tela e interações

- **Cabeçalho.** Alternador Mago / Cavaleiro, nível com setas de menos e mais, pontos disponíveis e total gasto. A troca mantém a posição e o zoom da câmera e limpa seleções que não se aplicam à classe de destino. Cada classe mantém seu próprio nível e suas compras enquanto a página estiver aberta. Na primeira visita a cada classe, ela começa no nível 1.
- **Árvore.** Duas raízes na base. Os ramos crescem de baixo para cima, com caminhos de Poder, Mobilidade, Proteção e Especialização. Passivos são quadrados, e ativas são quadrados maiores com brilho discreto. As conexões indicam dependências reais. A linha muda de cor quando o caminho abre, mesmo sem saldo para comprar o nó naquele momento. Cada ativa tem um controle separado que expande suas duas melhorias exclusivas acima dela. Quando uma melhoria foi aprendida, o ramal recolhido conserva um indicador.
- **Câmera.** Arrastar pelo fundo desloca a árvore. A roda sobre a árvore faz zoom centrado no cursor, dentro de limites. Botões de aproximação, afastamento, enquadramento da árvore inteira e retorno ao início dão alternativas ao gesto. No toque, arrastar pelo fundo move a árvore e os botões controlam o zoom. Arrastar, usar a roda e acionar o expansor preservam o saldo.
- **Inspeção.** Mouse sobre o nó ou foco de teclado abre uma prévia curta. O painel lateral recolhível lista a árvore e mostra a ficha fixada, com tipo, efeito ou bônus, custo em pontos, nível mínimo, mana, recarga e pré-requisitos quando aplicáveis, bloqueio atual, alternativas e fonte. A busca por nome ou termo do efeito e os filtros de tipo localizam nós. Selecionar pela lista centraliza e inspeciona o nó e abre o ramal se o resultado for uma melhoria recolhida. O foco permanece no resultado para permitir continuar navegando a lista. Ao recolher um ramal ou painel que contém o foco, devolvê-lo ao controle que abre essa região. Em tela estreita, a ficha vira um painel inferior com rolagem independente da árvore e acesso aos controles de câmera.
- **Compra.** Clique esquerdo sobre um nó seleciona e tenta comprar. Se permitido, debita o custo integral, anima a cor da conexão com seu pré-requisito ou o pequeno traço sob uma raiz e aplica um breve crescimento ao quadrado sem mover os vizinhos. Se a compra estiver bloqueada, a seleção mostra o motivo no painel, com saldo intacto. O clique primário do mouse é o atalho de compra. O Tab percorre os controles. Enter, Espaço e toque sobre o nó apenas abrem a ficha. Os botões **Comprar** e **Remover** executam as mesmas regras no painel. Cada gesto de toque dispara só uma ação de inspeção, inclusive quando o navegador gera um clique após o toque.
- **Reembolso.** Clique direito sobre um nó comprado reembolsa a compra e desfaz seus dependentes. O menu de contexto é suprimido apenas no clique direito sobre nós da árvore. O painel mostra o total devolvido e os nós removidos. A cor e o realce retornam ao estado calculado. Ligações de nós sem relação com a remoção preservam o estado.
- **Estados visuais.** Forma, ícone ou texto identificam o tipo e os estados disponível, adquirido, bloqueado e alternativo excluído. Pendência de conteúdo é um estado editorial que pode coexistir com qualquer estado da simulação. A seleção, o foco de teclado e a aquisição têm tratamentos distintos.

## Regras da simulação

A tela mostra o nível, os pontos aplicados e os pontos disponíveis, todos derivados do mesmo estado da classe. O orçamento total é igual ao nível atual, de **1 a 50**. Os pontos disponíveis são o orçamento menos a soma dos nós comprados. O estado guarda o conjunto de compras e sua ordem. Saldo e elegibilidade são recalculados após cada operação.

| Tipo | Regras de compra |
| --- | --- |
| Passivo | Duas raízes de 1 ponto no nível 1, com dois ramos saindo de cada raiz. Nós acima da base exigem pai aprendido, nível e saldo. Ao todo, são 45 passivos de 1 ou 2 pontos. |
| Habilidade de combate | Quatro posições de 2 pontos nos níveis 3, 15, 25 e 35, com limite de três. As duas primeiras são alcançadas por caminhos distintos. A terceira exige a primeira e a quarta exige a segunda. |
| Habilidade de movimento | Duas opções de 2 pontos no nível 5. Uma exige o início de Mobilidade e a outra o início de Especialização. Só uma pode ser comprada. |
| Melhoria | Duas alternativas de 2 pontos por ativa, com limite de uma. Exige a habilidade correspondente. Níveis mínimos de combate 5, 17, 27 e 37. Movimento no nível 7. |

- **Subir nível.** Adiciona um ponto por nível. A seta é desabilitada no limite e cada interação altera um nível. Um nó adquirido só debita pontos uma vez.
- **Baixar nível.** Primeiro remover compras que ficaram abaixo do nível exigido e os respectivos dependentes. Se o total restante exceder o novo orçamento, desfazer compras da mais recente para a mais antiga até caber, removendo seus dependentes. Exibir as compras afetadas e o novo saldo. Subir de volta libera as opções correspondentes para uma nova compra.
- **Remover nó.** Usuário pode retirar qualquer compra na simulação. Remover todo o conjunto de dependentes numa única operação e reembolsar cada nó uma vez. Retirar uma melhoria mantém a habilidade comprada e libera a opção alternativa de melhoria. Retirar a habilidade libera a vaga do grupo correspondente.
- **Reiniciar build.** Controle para limpar as compras da classe atual, mantendo seu nível e devolvendo o orçamento completo. Essas são regras da ferramenta de planejamento. A perda de XP, a origem dos pontos por nível e o item de reset do jogo seguem a nota do [sistema de classes](../personagens/sistema-de-classes.md#reset-e-perda-de-nível).

## Sequência de implementação

1. **Catálogo e topologia.** Mapear raízes, ramos, pré-requisitos e posições ativas, preencher as duas classes, registrar propostas e conferir as regras por posição.
2. **Simulador.** Implementar operações sobre o estado, incluindo bloqueios, limites, reembolso, redução do nível e troca de classe. Verificar os exemplos numéricos antes de conectar animações.
3. **Árvore e inspeção.** Montar a tela inicial, câmera, quadrados, linhas, expansão e painel. Ligar seleção, busca e filtros à posição do nó.
4. **Interação e acabamento.** Conectar compra por clique esquerdo, remoção por clique direito e ações equivalentes no painel. Ajustar realces, animações, foco e telas estreitas.
5. **Verificação final.** Abrir a página diretamente no navegador, usar os casos de aceite abaixo e conferir conteúdo e links com as notas. Após o aceite da primeira versão, considerar comparação lado a lado, criação de outras páginas do relatório e exportação de builds.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Abrir o relatório local diretamente na árvore do Mago, no nível 1, com as duas raízes em foco e 1 ponto disponível. |
| RF-02 | Alternar entre Mago e Cavaleiro na mesma câmera, preservando o estado independente de cada classe enquanto a página estiver aberta. |
| RF-03 | Renderizar os quatro caminhos ascendentes e seus 45 nós passivos, as quatro habilidades de combate, as duas de movimento e duas melhorias por ativa em cada classe. Usar quadrados para passivos e quadrados maiores com brilho para ativas. Identificar espaços pendentes e efeitos em revisão. |
| RF-04 | Permitir arrastar pelo fundo, aproximar por roda ou botões, afastar, enquadrar a árvore inteira e retornar à posição inicial. |
| RF-05 | Exibir prévia por mouse e foco. Permitir inspeção sem gastar pontos pela lista, pelo teclado e por toque. |
| RF-06 | Abrir e recolher o painel lateral, pesquisar por nome ou efeito, filtrar por tipo e centralizar a árvore no nó selecionado na lista. |
| RF-07 | Expandir e recolher as melhorias de uma ativa por controle próprio e indicar escolhas mutuamente exclusivas. |
| RF-08 | Ajustar nível pelas setas de 1 a 50 e atualizar imediatamente os pontos totais, gastos e disponíveis. |
| RF-09 | Comprar com clique esquerdo ou botão do painel, aplicar custo e validar nível, saldo, dependências e exclusividade. Explicar o motivo de um bloqueio. |
| RF-10 | Remover por clique direito ou botão do painel, reembolsar as dependências removidas e recalcular o estado visual e o saldo. |
| RF-11 | Reavaliar compras ao baixar o nível conforme a ordem definida, comunicar as remoções e preservar saldo não negativo. |
| RF-12 | Realçar aquisição e remoção do nó e das conexões afetadas, com efeito visual discreto e retorno equivalente em modo de movimento reduzido. |
| RF-13 | Mostrar resumo do investimento e oferecer reinício da build da classe atual. |
| RF-14 | Exibir o título e o caminho relativo da nota nos detalhes do nó, com link local para a origem. |

| RF-15 | Manter arrasto responsivo e zoom contínuo centrado no cursor, com microanimações na compra, remoção, expansão e no painel. As mudanças de estado continuam legíveis quando o usuário prefere movimento reduzido. |

| RF-16 | No nível 1, oferecer duas raízes. Comprar uma abre seus primeiros ramos, com pelo menos duas rotas imediatas. Cada conexão de progressão corresponde a um pré-requisito e o simulador impede pular um nó obrigatório. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 · Portabilidade | Executar a partir de `index.html` em arquivo local, sem instalar dependências, sem servidor e sem requisições de rede. Verificar no Chrome e no Edge de desktop. |
| RNF-02 · Acessibilidade | Controles e leitura disponíveis com teclado e toque, foco visível, nomes acessíveis, ordem lógica de foco e estados distinguíveis sem depender de cor ou animação. Controles por teclado ou pelo painel oferecem alternativas às ações de mouse. |
| RNF-03 · Movimento | Respeitar a preferência de movimento reduzido. No modo padrão, usar transições curtas no traçado, cor e escala. Preservar legibilidade e interação durante o efeito. |
| RNF-04 · Desempenho | Ao arrastar ou ampliar, atualizar a transformação da árvore sem remontar seus nós ou recalcular o simulador. Uma compra atualiza apenas os estados relevantes. Consolidar os eventos da câmera em uma atualização por quadro com `requestAnimationFrame`. O zoom interpola posição e escala pelo tempo disponível no quadro e o arrasto acompanha o ponteiro diretamente. Verificar uso contínuo de câmera e compras no recorte completo. |
| RNF-05 · Responsividade | Manter controles, árvore e painel utilizáveis em desktop e em largura de 360 px. Ajustar o painel para largura estreita, com rolagem própria onde necessário. |
| RNF-06 · Consistência | Manter uma única topologia para ambas as classes e uma única regra para cada ação, independentemente de mouse, teclado ou toque. A animação representa um estado já calculado. |
| RNF-07 · Manutenção | Vincular os dados exibidos às notas, distinguir números de propostas e manter texto do catálogo separado da lógica. Inserir descrições como texto, preservando a leitura mesmo com caracteres especiais. |
| RNF-08 · Falhas legíveis | Catálogo inválido ou incompleto gera mensagem com o ponto a corrigir. Ações bloqueadas indicam a condição aplicável sem gastar saldo nem alterar compras. |

## Casos de aceite

| Cenário | Resultado esperado |
| --- | --- |
| Abrir a página local sem rede, alternar duas vezes de classe e usar **Voltar ao início** | Início no Mago e nível 1. Cada classe mantém suas compras e seu nível. A troca preserva a câmera, e o comando recoloca as duas raízes em foco. |
| Comprar a raiz de dano no nível 1 e subir para o nível 3 sem gastar pontos adicionais | Os dois ramos de passivos se acendem. No nível 3, a primeira ativa fica comprável com os 2 pontos guardados. |
| Gastar 16 pontos em três habilidades de combate, um movimento e quatro melhorias no nível 50 | Sobram 34 pontos para passivos. Uma quarta habilidade de combate, um segundo movimento ou uma segunda melhoria da mesma ativa são bloqueados. |
| Comprar nós de dois ramos ligados à mesma raiz, depois remover essa raiz | Os dois ramos são reembolsados em cascata. A outra raiz preserva as compras sob ela. |
| Remover uma ativa com melhoria e depois comprar outra opção do mesmo grupo | A ativa e a melhoria são reembolsadas. Os requisitos da nova compra são avaliados sobre o saldo e o estado atualizados. |
| Cair do nível 37 para o 36 com uma melhoria da quarta posição, e depois de 35 para 34 com a quarta habilidade | Primeiro sai a melhoria. No segundo degrau sai a habilidade. Se houver gasto acima do novo teto, a ordem reversa de compra resolve o excedente. |
| Gastar 11 pontos em passivos de nível 10 ou inferior, comprando por último um nó especial, e baixar do nível 11 para o 10 | Como todos os nós ainda atendem ao requisito de nível, só a última compra é removida. A devolução é de 2 pontos. O total gasto cai para 9 e o saldo fica em 1. |
| Inspecionar e comprar o talento inicial Dano mágico do Mago | A ficha mostra +3% de dano mágico como proposta e aponta para o catálogo. A compra consome 1 ponto e abre o caminho. O simulador representa a alocação da build. |
| Conferir Orbe Arcano, Guarda e Réplica e uma melhoria de movimento | As duas ativas mostram efeito e valores das fontes. O Orbe exibe 12 mana e 8 s como proposta de balanceamento. A melhoria de movimento exibe sua proposta e deixa valores em aberto como **A definir**. |
| Comprar uma raiz e um nó dependente, depois remover a raiz | A raiz anima seu traço e a compra seguinte realça a conexão com ela. Remover a raiz desfaz as compras daquele caminho e apaga seu realce. |
| Arrastar e ampliar repetidamente, expandir um ramal e comprar/remover um nó | O arrasto acompanha o ponteiro, o zoom transita em torno do cursor e as microanimações mantêm nós e linhas alinhados. O saldo responde no momento da compra ou remoção. |
| Clicar num nó já adquirido, arrastar no fundo e selecionar pela busca | A compra não é duplicada. Arrastar e buscar preservam o saldo. Buscar uma melhoria mostra sua posição junto à habilidade. |
| Usar apenas teclado e depois toque em largura de 360 px, com movimento reduzido ativado | Dá para inspecionar, comprar, remover, navegar e ler o motivo dos bloqueios. Um toque no nó apenas inspeciona, recolher uma região devolve o foco ao controle de abertura e os estados ficam claros com animações reduzidas. |
| Conferir os totais da build no nível 50 com 16 pontos em ativas e melhorias | Pré-requisitos e demais passivos completam os 34 pontos restantes. O saldo termina em zero. |
