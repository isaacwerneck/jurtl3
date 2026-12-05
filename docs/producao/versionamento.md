# Versionamento do Jurtl3

Versão atual da documentação: **docs v1.0.0** (2026-12-04)
Versão atual do jogo: **pré-alfa — só documentação, sem jogo jogável ainda**

## Duas versões separadas

O projeto tem duas linhas de versão, para não misturar o que foi decidido no papel com o que já dá para jogar:

- **Documentação — `docs vX.Y.Z`**: o que está decidido e registrado nos markdowns.
- **Jogo — `jogo vX.Y.Z-estágio`**: o que já existe como build jogável, com estágio `alpha`, `beta` ou `release`.

## Versão da documentação — SemVer

Formato `docs vMAJOR.MINOR.PATCH`, seguindo o SemVer:

- **MAJOR (X)**: muda o conceito do jogo, o ciclo principal ou uma regra que quebra decisões anteriores. Ex.: `docs v2.0.0`.
- **MINOR (Y)**: uma decisão ou um marco fechado, uma seção nova ou uma classe aprovada. Ex.: `docs v1.1.0`.
- **PATCH (Z)**: correção, clarificação ou ajuste de texto sem mudar a decisão. Ex.: `docs v1.1.1`.

Exemplos de evolução: `docs v1.0.0` → `docs v1.1.0` → `docs v1.1.1` → `docs v1.1.2` → `docs v1.2.0`.

Cada commit versionado traz um resumo do que mudou, os arquivos alterados e a nova versão no topo da mensagem.

## Versão do jogo — estágios

Formato `jogo vX.Y.Z-estágio`:

- **Pré-alfa**: só documentação. É onde o projeto está agora. Não há versão de jogo.
- **Alfa**: primeiro protótipo jogável. Começa em `jogo v0.1.0-alpha`, e a primeira alfa completa é `jogo v1.0.0-alpha`.
- **Beta**: jogo jogável com os sistemas principais, em teste. Primeira beta: `jogo v1.0.0-beta`.
- **Release / público**: primeira versão para o público: `jogo v1.0.0`.

A versão do jogo só avança quando há uma build. Decisão no papel não sobe a versão do jogo.

## Histórico

| Versão da documentação | Data | O que fechou |
| --- | --- | --- |
| docs v1.0.0 | 2026-12-04 | Primeira versão versionada. Cavaleiro aprovado para o MVP: 4 habilidades e melhorias, Guarda e Réplica abrindo a árvore, movimentação com as 3 opções (só 1 equipada, no X), nós da árvore mistos, ordem do Mago após o Orbe livre para embaralhar, árvores com o mesmo número de nós por trecho em todas as classes, todas as habilidades equipáveis juntas nos slots 1–9 com mini-inventário. |
