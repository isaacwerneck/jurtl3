# Instruções do projeto

Estas instruções se aplicam ao repositório inteiro.

## Contexto e decisões

- Leia o [context.md](context.md) e os arquivos envolvidos antes de alterar código ou documentação. Use as regras de jogo registradas no contexto como referência.
- Quando uma escolha for reversível e de baixo impacto, avance e registre a premissa se ela afetar a implementação. Consulte o responsável pelo projeto antes de adotar uma engine, uma stack ou uma biblioteca nova, ou de assumir uma decisão de produto que mude o conceito do jogo.
- Ao confirmar ou alterar uma regra de jogo, atualize a nota responsável. Atualize o contexto quando a mudança afetar o conceito ou o ciclo principal.
- Use o [índice do jogo](docs/indice.md) para localizar a seção de cada nota. Mantenha uma nota principal por assunto, use links Markdown relativos entre notas e adicione a nova nota ao índice da seção.

## Implementação

- Aplique a skill Ponytail ao escrever código. Prefira a menor mudança que cumpre o objetivo, com nomes claros, funções focadas e reaproveitamento da lógica existente.
- Preserve o comportamento usado por outros fluxos, salvo quando a tarefa exigir a mudança. Valide entradas externas, trate falhas com mensagens úteis e mantenha credenciais fora do repositório.
- Use lean-ctx para leitura, busca e comandos quando disponível. Consulte a skill técnica que corresponda à plataforma e à tarefa depois que a tecnologia for definida.

## Verificação e documentação

- Ao mudar uma regra de jogo, verifique o fluxo normal e os casos de borda afetados. Considere atualizar os testes da regra. Se a interação depender de controles, feedback ou ritmo, verifique também em uma sessão jogável.
- Use Flake8 para alterações em Python e Norminette para alterações em C. Para outras linguagens, procure um comando de lint válido para o projeto e, na ausência dele, verifique os diagnósticos do VS Code.
- Rode os testes existentes antes de commit, push ou abertura de pull request. Informe quais verificações foram executadas e as pendências relevantes.
- Documente cada feature ou correção na seção pertinente do arquivo Markdown existente mais adequado. Atualize o README quando mudar o comportamento ou o modo de executar o projeto. Ao entregar a alteração, explique o fluxo e como a mudança funciona.
- Mantenha commits atômicos e mensagens concisas. Inclua arquivos gerados somente quando solicitados.
