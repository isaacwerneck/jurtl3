---
estado: referência inicial e parâmetros em revisão
---

# Ficha técnica do Cavaleiro

Classe-base de dano físico à distância. A espada dispara ondas no básico e no pesado. A build pode combinar duelo, mobilidade e proteção.

[Árvore e desbloqueios](arvore.md) · [Catálogo de nós](nos.md) · [Habilidades e melhorias](habilidades.md)

## Referência no nível 1

| Força | Inteligência | Agilidade | Vitalidade | Destreza | Vida | Mana |
| --- | --- | --- | --- | --- | --- | --- |
| 7 | 2 | 4 | 5 | 2 | 90 | 40 |

A referência usa arma de raridade Ruim, proficiência inicial de 0% e dano antes de crítico e mitigação. O nível e o equipamento entram no cálculo compartilhado. [Referência aprovada](../../producao/balanceamento-inicial.md#ataques-de-nível-1) · [Escala percentual](../../mecanicas/dano-e-defesas.md#escala-percentual)

| Ação | Coeficiente da referência | Dano | Ciclo | Mana |
| --- | --- | --- | --- | --- |
| Básico | 90% | 10,89 | 0,55 s | 0 |
| Pesado carregado | 220% | 26,62 | 1,00 s | 10 |

## Arma inicial e renascimento

A espada de uma mão é a arma inicial e o item primário que volta no renascimento. O básico emite uma onda curta na direção da mira. O pesado carrega uma onda maior. Mesmo de perto, o dano do ataque vem da onda. Espadas de duas mãos e escudos ficam para o catálogo. O item recebido ao renascer segue a [regra de morte](../../mecanicas/morte-e-retorno.md#item-primário-no-renascimento).

## Parâmetros para testar

| Parâmetro | Valor inicial proposto |
| --- | --- |
| Deslocamento a pé | 4 u/s antes de Agilidade e bônus |
| Regeneração de mana de referência | 1,25 mana/s com 2 s desde o último gasto |
| Alcance e velocidade do básico | 7 u e 14 u/s |
| Alcance e velocidade do pesado | 9 u e 13 u/s |
| Preparação do pesado | 0,50 s, incluída no ciclo |
| Alvos da arma inicial | A onda básica para no primeiro inimigo. A pesada atinge até dois inimigos. As duas param em obstáculos sólidos. |

**u** é a unidade de distância da especificação. O ajuste do mapa e as curvas de Agilidade, durabilidade de projéteis e raridade entram no protótipo de combate e no catálogo. As ativas usam o valor da arma compatível como referência. A carta de cada habilidade informa alvo, alcance, restrições, preparo e tempo de ação.

## Perfis de build para comparar

- **Duelo e pressão.** Guarda e Réplica, Estocada com Ponta Focada e Desafio com Duelo. Comparar dano por alvo e disponibilidade da réplica.
- **Proteção em grupo.** Guarda Firme, Chamado da Guarda e uma opção de mobilidade. Medir absorção e tempo em que inimigos desviam a atenção do aliado. Para testar Desafio e Giro juntos, considerar que suas cadeias usam duas ativas anteriores e o limite de três impede aprender as quatro na mesma build.

[Sistema de classes](../sistema-de-classes.md) · [Personagens](../personagens.md)
