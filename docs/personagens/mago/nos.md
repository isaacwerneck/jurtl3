---
estado: em definição
versao-docs: v1.9.0
data-decisoes: 2026-12-05
---

# Catálogo de nós do Mago

Os **15 passivos** da árvore enxuta (docs v1.9.0), distribuídos entre dano, velocidade, defesa e utilidade. Benefícios são valores iniciais de proposta para playtest e entram no teto total único raça + item + encantamento + árvore. Regeneração de passivo, quando houver, só fora de combate. [Árvore](arvore.md) · [Sistema de classes](../sistema-de-classes.md)

| ID | Nó | Nível | Pontos | Pré-requisito | Benefício proposto |
| --- | --- | --- | --- | --- | --- |
| `raiz-poder` | Dano mágico | 1 | 1 | — | +3% de dano mágico |
| `raiz-guarda` | Mana máxima | 1 | 1 | — | +5% de mana máxima |
| `p0-base` | Dano mágico focado | 1 | 1 | `raiz-poder` | +3% de dano mágico |
| `p0-esq` | Projéteis reforçados | 1 | 1 | `p0-base` | +5% de dano do básico |
| `p0-dir` | Foco de conjuração | 1 | 1 | `p0-base` | −4% de carga do pesado |
| `p0-a` | Potência de área | 20 | 2 | `p0-esq` | +4% de dano mágico de ataques em área |
| `p1-base` | Impulso arcano | 1 | 1 | `raiz-poder` | +3% de velocidade de movimento |
| `p1-esq` | Mobilidade de combate | 10 | 1 | `p1-base` | −6% de recarga da ativa de movimento equipada |
| `p1-dir` | Fôlego de conjuração | 10 | 1 | `p1-base` | +4% de mana máxima |
| `p2-base` | Vida máxima | 1 | 1 | `raiz-guarda` | +4% de vida máxima |
| `p2-esq` | Defesa mágica | 10 | 1 | `p2-base` | −4% de dano mágico recebido |
| `p2-dir` | Barreira pessoal | 10 | 1 | `p2-base` | +6% de capacidade de absorção de barreiras próprias |
| `p3-base` | Foco de área | 1 | 1 | `raiz-guarda` | +3% de raio de efeitos mágicos circulares |
| `p3-esq` | Controle prolongado | 10 | 1 | `p3-base` | +5% de duração das lentidões que o Mago aplica |
| `p3-dir` | Precisão arcana | 10 | 1 | `p3-base` | +3 pontos percentuais de chance crítica em golpes mágicos diretos |

[Árvore](arvore.md) · [Ficha técnica](ficha.md)
