---
estado: proposta
---

# Sistema de classes e evolução

## Classes-base

O jogador começa com uma classe-base. As duas primeiras são **Mago** e **Cavaleiro**, cada um com árvore própria. Futuras especializações podem partir da classe-base. Necromante, Mago Elemental e Mago de Controle são exemplos de especialização do Mago.

Cada classe tem seus próprios valores base, uma árvore de habilidades e opções de movimentação. O avanço concede dois saldos separados. A arma equipada continua definindo o ataque básico e o pesado.

## Pontos e caminhos da árvore

O teto planejado do personagem é o **nível 100**. O primeiro recorte da árvore vai até o **nível 50**. A proposta concede **1 ponto de árvore já no nível 1** e mais um por nível até o 50, com **50 pontos no total**. O jogador pode guardar pontos. O saldo de atributos segue separado, com três pontos por nível ganho. A expansão da árvore e o uso dos pontos após o nível 50 ficam para a segunda etapa.

A posição, o custo, os requisitos, as ligações e a quantidade de alternativas são iguais em todas as classes. Cada ficha preenche os espaços com seus próprios efeitos, habilidades e melhorias.

### Nós passivos

A árvore cresce de baixo para cima. No nível 1, o Mago escolhe entre **Dano mágico** e **Mana máxima**. O Cavaleiro escolhe entre **Dano físico** e **Defesa física**. Cada raiz custa um ponto. A segunda raiz pode ser comprada mais tarde.

Cada raiz abre dois ramos iniciais. A raiz de dano dá acesso a **Poder** e **Mobilidade**. A outra dá acesso a **Proteção** e **Especialização**. Os quatro ramos voltam a bifurcar. Cada nó acima da base exige a compra do seu pai, indicado na árvore por uma conexão. O nível mínimo e o saldo também precisam ser cumpridos. Os ramos passivos mais altos têm requisitos nos níveis 10, 20, 30 e 40.

São **45 passivos**, com 35 comuns de 1 ponto e 10 especiais de 2. Comprar todos custaria 55 pontos. Os efeitos novos são propostas e os valores numéricos aguardam balanceamento. No Mago, os ramos dão espaço para mana, conjuração, mobilidade e barreiras. No Cavaleiro, incluem ondas de espada, especialização por arma, deslocamento e proteção com escudo. [Árvore interativa](../../relatorio-visual/index.html)

### Habilidades e melhorias

O personagem começa com o básico e o pesado da arma. A árvore tem quatro habilidades de combate, com limite de **três aprendidas entre quatro**, e duas opções de movimento, com **uma aprendida**. Cada habilidade custa 2 pontos. O primeiro desbloqueio ativo usa um ponto na raiz de dano e mais dois na habilidade, a partir do nível 3.

| Posição | Nível mínimo | Pré-requisito | Nível mínimo da melhoria |
| --- | --- | --- | --- |
| 1ª habilidade de combate | 3 | Raiz de dano | 5 |
| 1ª opção de movimento | 5 | Primeiro passivo de Mobilidade | 7 |
| 2ª opção de movimento | 5 | Primeiro passivo de Especialização | 7 |
| 2ª habilidade de combate | 15 | Primeiro passivo de Proteção | 17 |
| 3ª habilidade de combate | 25 | 1ª habilidade de combate | 27 |
| 4ª habilidade de combate | 35 | 2ª habilidade de combate | 37 |

Cada habilidade abre duas melhorias alternativas. Cada uma custa 2 pontos e exige a compra da habilidade. Só uma pode ser aprendida por habilidade. Para compor a build, o jogador pode cruzar ramos comprando as duas raízes.

### Especialização de habilidades

Cada uma das seis ativas de cada classe pode abrir um ramal de dois nós específicos. A **Especialização I** custa 2 pontos, exige a ativa e abre no nível da primeira melhoria. A **Especialização II** custa 3, exige o primeiro nó e uma das duas melhorias exclusivas, e abre oito níveis depois da primeira especialização. As melhorias exclusivas continuam alterando o papel da habilidade. A especialização ajusta preparo, projétil, alcance, duração, recarga, movimento ou mana da ativa.

A proposta limita o investimento a **12 dos 50 pontos** nesses ramais, usando o saldo comum da árvore. Completar dois nós custa 5 pontos. Uma build pode completar no máximo dois ramais e comprar o primeiro nó de um terceiro. Uma configuração com 16 pontos em ativas e melhorias e 12 em especializações tem **22 pontos para passivos**, incluindo raízes e outros pré-requisitos. Remover a ativa desfaz suas melhorias e especializações. Remover a melhoria escolhida desfaz a Especialização II enquanto o requisito estiver sem uma alternativa aprendida.

Os ramais seguem em revisão. Consulte os efeitos na ficha de habilidades do [Mago](mago/habilidades.md) e do [Cavaleiro](cavaleiro/habilidades.md).

### Orçamento no nível 50

Uma build com três habilidades de combate, uma de movimento e quatro melhorias usa **16 pontos** nessas escolhas. Os **34 restantes** cobrem passivos, incluindo raízes e outros pré-requisitos que a build escolheu percorrer. O simulador verifica que é possível alocar os 50 pontos. Ainda ficam pelo menos 11 passivos fora desse exemplo. Mesmo investindo tudo em passivos, pelo menos três ficam de fora, pois completar o catálogo custaria 55 pontos.

Os limites deixam pelo menos uma habilidade de combate e uma de movimento fora de cada build. Cada habilidade aprendida deixa pelo menos uma melhoria de fora. A potência por ponto, os tempos e os custos de mana entram na revisão das fichas. Os combos continuam previstos na progressão, com posição e custo a decidir antes de entrarem neste orçamento.

## Aplicação dos bônus da árvore

As regras abaixo são a proposta comum para testar os bônus listados nas fichas. **u** indica unidade de distância no espaço do jogo.

- **Base e escopo.** O dano de uma habilidade usa o básico de referência da arma compatível, antes dos passivos da árvore. Aplicar o coeficiente da habilidade e depois a soma dos bônus de dano aplicáveis da árvore uma vez. Um bônus exclusivo do básico só afeta o básico. Ataques de alvo único são ações marcadas como tal antes do uso, como projétil que para no primeiro alvo ou habilidade que mira um único inimigo. Um ataque de área ou perfurante conserva sua categoria mesmo se acertar um alvo só.
- **Porcentagens e tetos para teste.** Somar modificadores do mesmo atributo e escopo. A soma de dano da árvore fica limitada a +25% por ação, a de redução de dano recebido a 20%, e a de redução de recarga a 35% contando a melhoria. Redução da árvore e guarda ativa são fatores sucessivos. Um aumento de 3 pontos percentuais de chance crítica sobre 10% resulta em 13%. Arredondar para exibição no fim.
- **Ordem de cálculo.** Uma melhoria que substitui a base, como Barreira Densa, define o novo valor antes dos multiplicadores. Uma melhoria que altera a mesma medida em porcentagem entra na soma com os outros modificadores. Exemplo: raio de 2 u com +30% de Expansão e +3% de um passivo vira 2,66 u. Um bônus de absorção incide sobre a capacidade de barreira, que já considera a vida máxima.
- **Reserva e duração.** Reduções de mana aceitam frações internamente. Elevar vida ou mana máxima preserva o valor atual. Reduzir o máximo limita o valor atual ao novo máximo. Efeitos temporários do mesmo nó renovam o tempo sem acumular cópias. Procs descritos no catálogo valem para acertos posteriores ao gatilho. Fora de combate significa 5 s desde a última ação hostil, dano recebido ou provocado.
- **Execução.** Ação é o intervalo total em que a ativa ocupa o comando de ataque. Preparo é seu trecho anterior à emissão. Mana e recarga começam quando o efeito é emitido. Interrupção antes da emissão cancela a tentativa sem debitar mana. Uma redução do preparo encurta a ação pelo mesmo tempo, preservando a recuperação. Após emitir, efeito, recuperação e recarga seguem suas regras próprias.
- **Dados e dependências.** Registrar a fonte de cada modificador pelo ID do nó ou efeito e recalcular os atributos derivados ao removê-lo. Efeitos dependentes de equipamento deixam de aplicar quando a arma, escudo ou condição fica inválida.

## Reset e perda de nível

A alocação é fixa até usar um item de reset. Há um item para devolver os pontos de atributo e outro para devolver os pontos investidos na árvore. Eles podem ser encontrados ou comprados e cada um afeta seu próprio saldo.

Ao cair de nível, perde-se o que foi concedido pelos níveis perdidos. O histórico identifica de onde veio cada ponto e onde foi gasto. Na regra proposta da árvore, uma compra é desfeita por inteiro se perder parte do custo, o nível mínimo ou um pré-requisito. As compras dependentes também são desfeitas. Pontos dos níveis mantidos voltam ao saldo. Uma habilidade removida sai do equipamento junto com sua melhoria. [Morte e retorno](../mecanicas/morte-e-retorno.md)

## Atributos compartilhados

| Atributo | Efeito |
| --- | --- |
| Força | Dano físico geral, incluindo ondas de armas físicas. |
| Inteligência | Dano mágico de armas e habilidades ofensivas. |
| Agilidade | Velocidade de ataque e de movimento. Os dois efeitos podem ser calibrados separadamente. |
| Vitalidade | Vida máxima. |
| Destreza | Chance de crítico e dano crítico. Dá espaço para classes voltadas a críticos, como o futuro Ladrão. |

Mana é um recurso das duas classes-base. O Mago tem mais mana que o Cavaleiro. Classes futuras podem dar outro nome ao recurso, como energia. A esquiva comum vem do posicionamento. O recorte inicial oferece duas habilidades de movimentação por classe para o jogador escolher uma.

## Padrão para cada ficha

Para cada classe, especificar papel no encontro, atributos base, mana, item primário de renascimento, básico e pesado, opções de movimento e árvore. Para cada nó, registrar custo, nível, efeito e dependências. Nas escolhas exclusivas, registrar quais opções competem entre si.

Para o primeiro recorte, a proposta permite equipar as três habilidades de combate aprendidas e usa um espaço próprio para a de movimentação. A tecla desse espaço fica para a revisão dos controles. Na revisão das fichas, conferir potência e utilidade por ponto, custo de mana e recarga.

[Ficha do Mago](mago.md) · [Rodada 2](../producao/rodada-2-combate-e-classes.md)

## Respostas da Central

<!-- central:limite-especializacao -->
### Aprovamos usar até 12 dos 50 pontos nos ramais de especialização ou ajustamos esse limite e os custos?
>
<!-- /central:limite-especializacao -->
