---
estado: em definição
versao-docs: v1.9.0
data-decisoes: 2026-12-05
---

# Catálogo de nós do Cavaleiro

Os **15 passivos** da árvore enxuta (docs v1.9.0), distribuídos entre dano, velocidade, defesa e utilidade. Benefícios são valores iniciais de proposta para playtest e entram no teto total único raça + item + encantamento + árvore. Regeneração de passivo, quando houver, só fora de combate. [Árvore](arvore.md) · [Sistema de classes](../sistema-de-classes.md)

| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `raiz-poder` | Dano físico | 1 | 1 | — | +3% de dano físico |
| `raiz-guarda` | Defesa física | 1 | 1 | — | −3% de dano físico recebido |
| `p0-base` | Dano físico focado | 1 | 1 | `raiz-poder` | +3% de dano das ondas |
| `p0-esq` | Onda reforçada | 1 | 1 | `p0-base` | +4% de dano da onda do básico |
| `p0-dir` | Golpe preciso | 1 | 1 | `p0-base` | +3 pontos percentuais de chance crítica no básico |
| `p0-a` | Pressão de duelo | 20 | 2 | `p0-esq` | +5% de dano físico de ações de alvo único |
| `p1-base` | Passo de combate | 1 | 1 | `raiz-poder` | +3% de velocidade de movimento |
| `p1-esq` | Mobilidade de combate | 10 | 1 | `p1-base` | −6% de recarga da ativa de movimento equipada |
| `p1-dir` | Fôlego de batalha | 10 | 1 | `p1-base` | +4% de vida máxima |
| `p2-base` | Vida máxima | 1 | 1 | `raiz-guarda` | +4% de vida máxima |
| `p2-esq` | Defesa física reforçada | 10 | 1 | `p2-base` | −4% de dano físico recebido |
| `p2-dir` | Guarda pessoal | 10 | 1 | `p2-base` | −4% de dano recebido enquanto estiver abaixo de 35% de vida |
| `p3-base` | Pressão em área | 1 | 1 | `raiz-guarda` | +3% de dano físico de ações em área ou perfurantes |
| `p3-esq` | Controle de grupos | 10 | 1 | `p3-base` | +5% de duração das provocações do Cavaleiro |
| `p3-dir` | Onda precisa | 10 | 1 | `p3-base` | +3 pontos percentuais de chance crítica nos acertos diretos das ondas |

[Árvore](arvore.md) · [Ficha técnica](ficha.md)
