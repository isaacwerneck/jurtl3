"use strict";

// Árvore enxuta e genealógica (docs v1.9.0): 15 passivos por classe em quatro
// caminhos opcionais (dano, velocidade, defesa, utilidade). Dados reconciliados
// com docs/personagens/<classe>/nos.md e habilidades.md. Baixar o nível aqui é
// só planejamento de build: não simula perda de XP, trava de habilidade nem reset.

const fontes = {
  sistema: ["Sistema de classes", "../docs/personagens/sistema-de-classes.md"],
  mago: ["Habilidades do Mago", "../docs/personagens/mago/habilidades.md"],
  cavaleiro: ["Habilidades do Cavaleiro", "../docs/personagens/cavaleiro/habilidades.md"],
  nos: {
    mago: ["Catálogo de nós do Mago", "../docs/personagens/mago/nos.md"],
    cavaleiro: ["Catálogo de nós do Cavaleiro", "../docs/personagens/cavaleiro/nos.md"],
  },
  balanceamento: ["Tese de balanceamento geral", "../docs/producao/balanceamento-geral.md"],
};

const mapa = { largura: 1800, altura: 1470, base: 1270 };

const rotas = [
  { nome: "Poder", x: 235, cor: "poder" },
  { nome: "Mobilidade", x: 625, cor: "movimento" },
  { nome: "Proteção", x: 1175, cor: "protecao" },
  { nome: "Utilidade", x: 1565, cor: "especializacao" },
];

const topologia = [
  { id: "raiz-poder", tipo: "passivo", nivel: 1, custo: 1, x: 670, y: mapa.base, rota: 0, raiz: true },
  { id: "raiz-guarda", tipo: "passivo", nivel: 1, custo: 1, x: 1130, y: mapa.base, rota: 2, raiz: true },
];

function passivo(rota, sufixo, pai, nivel, custo, x, y, efeito) {
  topologia.push({ id: `p${rota}-${sufixo}`, tipo: "passivo", depende: pai, nivel, custo, x, y, rota, efeito });
}

for (const [rota, { x }] of rotas.entries()) {
  const id = sufixo => `p${rota}-${sufixo}`;
  passivo(rota, "base", rota < 2 ? "raiz-poder" : "raiz-guarda", 1, 1, x, 1100, 0);
  passivo(rota, "esq", id("base"), rota === 0 ? 1 : 10, 1, x - 100, 900, 1);
  passivo(rota, "dir", id("base"), rota === 0 ? 1 : 10, 1, x + 100, 900, 2);
}
passivo(0, "a", "p0-esq", 20, 2, rotas[0].x - 145, 700, 3);

// Trechos obrigatórios 1/3/2/4 remapeados: passivosComprados é a quantidade de
// passivos exigida antes de cada habilidade de combate (a 1ª é o próprio nó).
const ativas = [
  { id: "c1", tipo: "combate", nivel: 2, melhora: 4, x: 430, y: 1040, rota: 0, passivos: 0 },
  { id: "m1", tipo: "movimento", nivel: 5, melhora: 7, x: 650, y: 760, depende: "p1-base", rota: 1 },
  { id: "m2", tipo: "movimento", nivel: 5, melhora: 7, x: 1595, y: 760, depende: "p3-base", rota: 3 },
  { id: "m3", tipo: "movimento", nivel: 5, melhora: 7, x: 860, y: 760, depende: "p1-base", rota: 1, classes: ["cavaleiro"] },
  { id: "c2", tipo: "combate", nivel: 15, melhora: 17, x: 1360, y: 760, depende: "p2-base", rota: 2, passivos: 3 },
  { id: "c3", tipo: "combate", nivel: 25, melhora: 27, x: 430, y: 560, depende: "c1", rota: 0, passivos: 5 },
  { id: "c4", tipo: "combate", nivel: 35, melhora: 37, x: 1360, y: 520, depende: "c2", rota: 2, passivos: 9 },
];

for (const ativa of ativas) {
  topologia.push({ ...ativa, custo: 2, grupo: ativa.tipo });
  for (const lado of [0, 1]) {
    topologia.push({
      id: `${ativa.id}-${lado}`, tipo: "melhoria", custo: 2, nivel: ativa.melhora, rota: ativa.rota,
      depende: ativa.id, grupo: ativa.id, x: ativa.x + (lado ? 54 : -54), y: ativa.y - 87,
      ...(ativa.classes ? { classes: ativa.classes } : {}),
    });
  }
}

const talentos = {
  "mago": {
    "raizes": [
      [
        "Dano mágico",
        "+3% de dano mágico"
      ],
      [
        "Mana máxima",
        "+5% de mana máxima"
      ]
    ],
    "rotas": [
      [
        [
          "Dano mágico focado",
          "+3% de dano mágico"
        ],
        [
          "Projéteis reforçados",
          "+5% de dano do básico"
        ],
        [
          "Foco de conjuração",
          "−4% de carga do pesado"
        ],
        [
          "Potência de área",
          "+4% de dano mágico de ataques em área"
        ]
      ],
      [
        [
          "Impulso arcano",
          "+3% de velocidade de movimento"
        ],
        [
          "Mobilidade de combate",
          "−6% de recarga da ativa de movimento equipada"
        ],
        [
          "Fôlego de conjuração",
          "+4% de mana máxima"
        ]
      ],
      [
        [
          "Vida máxima",
          "+4% de vida máxima"
        ],
        [
          "Defesa mágica",
          "−4% de dano mágico recebido"
        ],
        [
          "Barreira pessoal",
          "+6% de capacidade de absorção de barreiras próprias"
        ]
      ],
      [
        [
          "Foco de área",
          "+3% de raio de efeitos mágicos circulares"
        ],
        [
          "Controle prolongado",
          "+5% de duração das lentidões que o Mago aplica"
        ],
        [
          "Precisão arcana",
          "+3 pontos percentuais de chance crítica em golpes mágicos diretos"
        ]
      ]
    ]
  },
  "cavaleiro": {
    "raizes": [
      [
        "Dano físico",
        "+3% de dano físico"
      ],
      [
        "Defesa física",
        "−3% de dano físico recebido"
      ]
    ],
    "rotas": [
      [
        [
          "Dano físico focado",
          "+3% de dano das ondas"
        ],
        [
          "Onda reforçada",
          "+4% de dano da onda do básico"
        ],
        [
          "Golpe preciso",
          "+3 pontos percentuais de chance crítica no básico"
        ],
        [
          "Pressão de duelo",
          "+5% de dano físico de ações de alvo único"
        ]
      ],
      [
        [
          "Passo de combate",
          "+3% de velocidade de movimento"
        ],
        [
          "Mobilidade de combate",
          "−6% de recarga da ativa de movimento equipada"
        ],
        [
          "Fôlego de batalha",
          "+4% de vida máxima"
        ]
      ],
      [
        [
          "Vida máxima",
          "+4% de vida máxima"
        ],
        [
          "Defesa física reforçada",
          "−4% de dano físico recebido"
        ],
        [
          "Guarda pessoal",
          "−4% de dano recebido enquanto estiver abaixo de 35% de vida"
        ]
      ],
      [
        [
          "Pressão em área",
          "+3% de dano físico de ações em área ou perfurantes"
        ],
        [
          "Controle de grupos",
          "+5% de duração das provocações do Cavaleiro"
        ],
        [
          "Onda precisa",
          "+3 pontos percentuais de chance crítica nos acertos diretos das ondas"
        ]
      ]
    ]
  }
};

const fichas = {
  "mago": {
    "nome": "Mago",
    "icone": "✧",
    "papel": "Projéteis, proteção e controle",
    "ativas": {
      "c1": [
        "Orbe Arcano",
        "Explode no impacto e causa 250% do básico em dano mágico a cada alvo na área.",
        "✺",
        "12",
        "8 s",
        [
          [
            "Expansão",
            "Aumenta o raio em 30%."
          ],
          [
            "Eco Arcano",
            "Uma segunda explosão após uma pausa causa 80% do básico em dano mágico para quem estiver na área."
          ]
        ]
      ],
      "c2": [
        "Barreira Arcana",
        "Proteção pessoal que absorve até 20% da vida máxima durante 3 s.",
        "⬡",
        "10",
        "12 s",
        [
          [
            "Barreira Densa",
            "Absorve até 30% da vida máxima."
          ],
          [
            "Barreira Ágil",
            "Reduz a recarga da habilidade em 25%."
          ]
        ]
      ],
      "c3": [
        "Selo de Contenção",
        "Área por 3 s que reduz em 25% o movimento de inimigos dentro dela.",
        "⌾",
        "8",
        "10 s",
        [
          [
            "Selo Amplo",
            "Aumenta o raio em 30%."
          ],
          [
            "Selo Firme",
            "A redução de movimento sobe para 40%."
          ]
        ]
      ],
      "c4": [
        "Marca Arcana",
        "Projéteis básicos do próprio Mago ganham +25% de dano contra o alvo marcado por 4 s.",
        "✦",
        "8",
        "12 s",
        [
          [
            "Marca Duradoura",
            "A duração sobe para 6 s."
          ],
          [
            "Marca Precisa",
            "O bônus dos primeiros dois projéteis sobe para +45% durante a marca."
          ]
        ]
      ],
      "m1": [
        "Teleporte",
        "Reposiciona o próprio Mago. Só uma ativa de movimento fica equipada por vez, podendo ir no X.",
        "↯",
        "6",
        "6 s",
        [
          [
            "Salto Longo",
            "+20% de distância do Teleporte."
          ],
          [
            "Salto Ágil",
            "−15% de recarga do Teleporte."
          ]
        ]
      ],
      "m2": [
        "Magia de velocidade",
        "Aumenta a velocidade do Mago ou de um aliado conforme a mira, por 3 s. Só uma ativa de movimento fica equipada por vez, podendo ir no X.",
        "»",
        "6",
        "8 s",
        [
          [
            "Ritmo Duradouro",
            "+25% de duração da Magia de velocidade."
          ],
          [
            "Ritmo Intenso",
            "O bônus de movimento sobe para +35%."
          ]
        ]
      ]
    }
  },
  "cavaleiro": {
    "nome": "Cavaleiro",
    "icone": "◇",
    "papel": "Ondas de espada, defesa e pressão",
    "ativas": {
      "c1": [
        "Guarda e Réplica",
        "Guarda de 1 s que reduz em 40% o primeiro dano recebido; a próxima onda básica em até 3 s ganha +55% de dano.",
        "✺",
        "8",
        "7 s",
        [
          [
            "Guarda Firme",
            "A redução sobe para 55%."
          ],
          [
            "Réplica Forte",
            "O bônus da próxima onda sobe para +110%."
          ]
        ]
      ],
      "c2": [
        "Estocada Perfurante",
        "Onda estreita que atravessa até três inimigos, com 185% do básico em dano físico a cada um.",
        "⬡",
        "10",
        "5 s",
        [
          [
            "Ponta Focada",
            "Causa 240% do básico e para no primeiro alvo."
          ],
          [
            "Linha Longa",
            "Mantém 185% do básico e atravessa até quatro alvos."
          ]
        ]
      ],
      "c3": [
        "Desafio",
        "Até três alvos passam a priorizar o Cavaleiro por 2 s. Funciona em comuns, minibosses e chefes.",
        "⌾",
        "8",
        "10 s",
        [
          [
            "Duelo",
            "Prioriza um alvo e concede +35% de dano às próximas duas ondas básicas contra ele durante o efeito."
          ],
          [
            "Chamado da Guarda",
            "Até quatro alvos priorizam o Cavaleiro por 3 s."
          ]
        ]
      ],
      "c4": [
        "Giro de Ondas",
        "Gira por 2 s emitindo ondas em volta; cada alvo na área pode receber quatro pulsos de 100% do básico. Pode se mover durante o giro.",
        "✦",
        "12",
        "8 s",
        [
          [
            "Giro Amplo",
            "Aumenta o raio em 25%."
          ],
          [
            "Giro Cerrado",
            "Cada pulso causa 115% do básico, com raio 20% menor."
          ]
        ]
      ],
      "m1": [
        "Arrancada Curta",
        "Dash rápido na direção escolhida, o deslocamento mais longo das opções. Só uma ativa de movimento fica equipada por vez, podendo ir no X.",
        "↯",
        "6",
        "6 s",
        [
          [
            "Arrancada Longa",
            "+20% de distância da Arrancada."
          ],
          [
            "Arrancada Ágil",
            "−15% de recarga da Arrancada."
          ]
        ]
      ],
      "m2": [
        "Passo Lateral",
        "Deslocamento menor para o lado, mantendo a mira. Só uma ativa de movimento fica equipada por vez, podendo ir no X.",
        "»",
        "4",
        "5 s",
        [
          [
            "Passo Amplo",
            "+20% de distância do Passo Lateral."
          ],
          [
            "Passo Ágil",
            "−15% de recarga do Passo Lateral."
          ]
        ]
      ],
      "m3": [
        "Avanço em Guarda",
        "Avanço curto e mais lento para frente, com redução de dano durante o movimento. Só uma ativa de movimento fica equipada por vez, podendo ir no X.",
        "◇",
        "6",
        "8 s",
        [
          [
            "Avanço Longo",
            "+20% de distância do Avanço em Guarda."
          ],
          [
            "Avanço Ágil",
            "−15% de recarga do Avanço em Guarda."
          ]
        ]
      ]
    }
  }
};

const tipos = { passivo: "Passivo", combate: "Ativa de combate", movimento: "Ativa de movimento", melhoria: "Melhoria" };

function conteudoDoNo(classe, no) {
  const ficha = fichas[classe];
  if (no.tipo === "passivo") {
    const classeTalentos = talentos[classe];
    const [nome, efeito] = no.raiz
      ? classeTalentos.raizes[Number(no.id === "raiz-guarda")]
      : classeTalentos.rotas[no.rota][no.efeito];
    return {
      nome, efeito,
      icone: ["✦", "↯", "✚", "◇"][no.rota],
      estado: "Proposta para playtest",
      fontes: [fontes.nos[classe], fontes.sistema],
    };
  }
  if (no.tipo === "melhoria") {
    const [nome, efeito] = ficha.ativas[no.depende][5][Number(no.id.at(-1))];
    return {
      nome, efeito, icone: no.id.endsWith("0") ? "Ⅰ" : "Ⅱ", estado: "Aprovado no MVP",
      fontes: [fontes[classe]],
    };
  }
  const [nome, efeito, icone, mana, recarga] = ficha.ativas[no.id];
  return {
    nome, efeito, icone, mana, recarga, estado: "Aprovado no MVP",
    fontes: [fontes[classe], fontes.balanceamento],
  };
}
