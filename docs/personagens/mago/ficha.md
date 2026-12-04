---
estado: referência inicial e parâmetros em revisão
---

# Ficha técnica do Mago

Classe-base de magia à distância. Prioriza mana e alterna projéteis, área, defesa e controle.

[Árvore e desbloqueios](arvore.md) · [Catálogo de nós](nos.md) · [Habilidades e melhorias](habilidades.md)

## Referência no nível 1

| Força | Inteligência | Agilidade | Vitalidade | Destreza | Vida | Mana |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 7 | 4 | 4 | 3 | 80 | 60 |

A referência usa arma de raridade Ruim, proficiência inicial de 0% e dano antes de crítico e mitigação. O nível e o equipamento entram no cálculo compartilhado. [Referência aprovada](../../producao/balanceamento-inicial.md#ataques-de-nível-1) · [Escala percentual](../../mecanicas/dano-e-defesas.md#escala-percentual)

| Ação | Coeficiente da referência | Dano | Ciclo | Mana |
| --- | --- | --- | --- | --- |
| Básico | 80% | 9,68 | 0,50 s | 0 |
| Pesado carregado | 210% | 25,41 | 0,95 s | 12 |

## Arma inicial e renascimento

A varinha simples é a arma inicial e o item primário que volta no renascimento. O básico dispara um projétil mágico. O pesado exige preparação visível e dispara um projétil mais forte. Cajados, livros e magia com as mãos ficam para o catálogo de armas. O item recebido ao renascer segue a [regra de morte](../../mecanicas/morte-e-retorno.md#item-primário-no-renascimento).

## Parâmetros para testar

| Parâmetro | Valor inicial proposto |
| --- | --- |
| Deslocamento a pé | 4 u/s antes de Agilidade e bônus |
| Regeneração de mana de referência | 1,50 mana/s com 2 s desde o último gasto |
| Alcance e velocidade do básico | 10 u e 16 u/s |
| Alcance e velocidade do pesado | 12 u e 14 u/s |
| Preparação do pesado | 0,45 s, incluída no ciclo |
| Alvos da arma inicial | Cada projétil para no primeiro inimigo ou obstáculo. |

**u** é a unidade de distância da especificação. O ajuste do mapa e as curvas de Agilidade, durabilidade de projéteis e raridade entram no protótipo de combate e no catálogo. As ativas usam o valor da arma compatível como referência. A carta de cada habilidade informa alvo, alcance, restrições, preparo e tempo de ação.

## Perfis de build para comparar

- **Área e controle.** Orbe com Expansão ou Eco Arcano, Selo de Contenção e Teleporte. Comparar raio, alvos acertados e mana.
- **Proteção e foco.** Barreira Arcana e Marca Arcana, mais Magia de velocidade. Comparar absorção útil e dano aos alvos marcados.

[Sistema de classes](../sistema-de-classes.md) · [Personagens](../personagens.md)
