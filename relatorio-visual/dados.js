"use strict";

const fontes = {
  sistema: ["Sistema de classes", "../docs/personagens/sistema-de-classes.md"],
  mago: ["Habilidades do Mago", "../docs/personagens/mago/habilidades.md"],
  cavaleiro: ["Habilidades do Cavaleiro", "../docs/personagens/cavaleiro/habilidades.md"],
  nos: {
    mago: ["Catálogo de nós do Mago", "../docs/personagens/mago/nos.md"],
    cavaleiro: ["Catálogo de nós do Cavaleiro", "../docs/personagens/cavaleiro/nos.md"],
  },
  rodada: ["Revisão das duas classes", "../docs/producao/rodada-2-combate-e-classes.md"],
  balanceamento: ["Balanceamento inicial", "../docs/producao/balanceamento-inicial.md#dps-total-por-rotação"],
};

const mapa = { largura: 1800, altura: 1470, base: 1270 };

const rotas = [
  { nome: "Poder", x: 235, cor: "poder" },
  { nome: "Mobilidade", x: 625, cor: "movimento" },
  { nome: "Proteção", x: 1175, cor: "protecao" },
  { nome: "Especialização", x: 1565, cor: "especializacao" },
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
  passivo(rota, "esq", id("base"), 1, 1, x - 100, 955, 1);
  passivo(rota, "dir", id("base"), 1, 1, x + 100, 955, 2);
  passivo(rota, "a", id("esq"), 10, 1, x - 145, 765, 3);
  passivo(rota, "b", id("esq"), 10, 2, x - 38, 765, 4);
  passivo(rota, "c", id("dir"), 10, 1, x + 112, 765, 5);
  passivo(rota, "a2", id("a"), 20, 1, x - 145, 535, 6);
  passivo(rota, "b2", id("b"), 20, 1, x - 38, 535, 7);
  passivo(rota, "c2", id("c"), 20, 2, x + 112, 535, 8);
  passivo(rota, "a3", id("a2"), 30, rota < 2 ? 2 : 1, x - 145, 295, 9);
  if (rota < 3) passivo(rota, "c3", id("c2"), 40, 1, x + 112, 255, 10);
}

const ativas = [
  { id: "c1", tipo: "combate", nivel: 3, melhora: 5, x: 430, y: 1040, depende: "raiz-poder", rota: 0 },
  { id: "m1", tipo: "movimento", nivel: 5, melhora: 7, x: 650, y: 875, depende: "p1-base", rota: 1 },
  { id: "m2", tipo: "movimento", nivel: 5, melhora: 7, x: 1595, y: 875, depende: "p3-base", rota: 3 },
  { id: "c2", tipo: "combate", nivel: 15, melhora: 17, x: 1360, y: 915, depende: "p2-base", rota: 2 },
  { id: "c3", tipo: "combate", nivel: 25, melhora: 27, x: 430, y: 620, depende: "c1", rota: 0 },
  { id: "c4", tipo: "combate", nivel: 35, melhora: 37, x: 1360, y: 595, depende: "c2", rota: 2 },
];

for (const ativa of ativas) {
  topologia.push({ ...ativa, custo: 2, grupo: ativa.tipo });
  for (const lado of [0, 1]) {
    topologia.push({
      id: `${ativa.id}-${lado}`, tipo: "melhoria", custo: 2, nivel: ativa.melhora, rota: ativa.rota,
      depende: ativa.id, grupo: ativa.id, x: ativa.x + (lado ? 54 : -54), y: ativa.y - 87,
    });
  }
}

const talentos = {
  mago: {
    raizes: [
      ["Dano mágico", "+3% de dano mágico"],
      ["Mana máxima", "+5% de mana máxima"],
    ],
    rotas: [
      [
        ["Dano de varinha", "+3% de dano com varinha"],
        ["Projéteis de varinha reforçados", "+5% de dano do básico de varinha"],
        ["Foco de conjuração", "−4% de carga do pesado de varinha"],
        ["Alcance arcano", "+6% de alcance do básico e do pesado de varinha"],
        ["Pressão arcana", "+6% de dano mágico nos 3 s após acertar um pesado de varinha"],
        ["Mana ao atacar", "Recupera 2% da mana máxima ao acertar um pesado de varinha, uma vez por conjuração e no máximo uma vez a cada 5 s"],
        ["Potência de área", "+4% de dano mágico de ataques em área"],
        ["Conjuração precisa", "+3 pontos percentuais de chance crítica do básico e do pesado de varinha"],
        ["Reserva ofensiva", "+8% de mana máxima"],
        ["Impacto arcano", "+6% de dano do pesado de varinha"],
        ["Fluxo de conjuração", "−6% de carga do pesado de varinha"],
      ],
      [
        ["Regeneração de mana", "+8% de regeneração de mana"],
        ["Impulso arcano", "+3% de velocidade de movimento"],
        ["Fôlego de conjuração", "+4% de mana máxima"],
        ["Passagem veloz", "+4% de velocidade de movimento fora de combate"],
        ["Mobilidade de combate", "−6% de recarga da ativa de movimento equipada"],
        ["Recuperação em movimento", "+8% de regeneração de mana enquanto se move"],
        ["Passagem segura", "−4% de dano físico recebido nos 2 s após usar a ativa de movimento"],
        ["Ritmo de combate", "−4% de recuperação do básico de varinha"],
        ["Reflexos arcanos", "+6% de velocidade de movimento nos 2 s após usar a ativa de movimento"],
        ["Salto preciso", "+6% de distância do Teleporte. Com Magia de velocidade, +6% de duração"],
        ["Travessia arcana", "−5% de custo de mana da ativa de movimento equipada"],
      ],
      [
        ["Vida máxima", "+4% de vida máxima"],
        ["Defesa mágica", "−4% de dano mágico recebido"],
        ["Reserva maior de mana", "+4% de mana máxima"],
        ["Barreira pessoal", "+6% de capacidade de absorção de barreiras próprias"],
        ["Defesa em área", "−5% de dano mágico recebido de golpes em área"],
        ["Reserva defensiva", "+6% de regeneração de mana enquanto estiver abaixo de 50% de vida"],
        ["Barreira reforçada", "+4% de duração das barreiras próprias"],
        ["Resistência arcana", "−4% de dano mágico recebido"],
        ["Proteção sustentada", "−6% de dano mágico recebido enquanto uma barreira própria estiver ativa"],
        ["Guarda de emergência", "−4% de dano recebido enquanto estiver abaixo de 35% de vida"],
        ["Reserva profunda", "+5% de mana máxima"],
      ],
      [
        ["Mana máxima", "+4% de mana máxima"],
        ["Foco de área", "+3% de raio de efeitos mágicos circulares"],
        ["Foco em alvo único", "+3% de dano mágico de ações de alvo único"],
        ["Controle prolongado", "+5% de duração das lentidões que o Mago aplica"],
        ["Área ampliada", "+6% de raio de efeitos mágicos circulares"],
        ["Marca persistente", "+3% de duração de efeitos que amplificam o dano dos próprios ataques"],
        ["Pressão de controle", "+4% de dano mágico contra alvos sob lentidão"],
        ["Magia concentrada", "+4% de dano mágico de ações de alvo único"],
        ["Precisão arcana", "+3 pontos percentuais de chance crítica em golpes mágicos diretos"],
        ["Domínio de área", "+5% de raio de efeitos mágicos circulares"],
      ],
    ],
  },
  cavaleiro: {
    raizes: [
      ["Dano físico", "+3% de dano físico"],
      ["Defesa física", "−3% de dano físico recebido"],
    ],
    rotas: [
      [
        ["Dano de espada", "+3% de dano com espadas"],
        ["Onda da espada reforçada", "+4% de dano da onda do básico da espada"],
        ["Golpe preciso", "+3 pontos percentuais de chance crítica no básico da espada"],
        ["Espada de uma mão", "+4% de dano com espada de uma mão"],
        ["Pressão de duelo", "+5% de dano físico de ações de alvo único"],
        ["Espada de duas mãos", "+5% de dano com espada de duas mãos"],
        ["Onda longa", "+6% de alcance da onda do básico"],
        ["Duelo prolongado", "+4% de dano físico de ações de alvo único"],
        ["Golpe amplo", "+6% de largura da onda do pesado"],
        ["Maestria de uma mão", "+6% de dano com espada de uma mão"],
        ["Maestria de duas mãos", "+5% de dano com espada de duas mãos"],
      ],
      [
        ["Passo de combate", "+3% de velocidade de movimento"],
        ["Fôlego de batalha", "+4% de vida máxima"],
        ["Posicionamento", "−4% de recuperação do básico da espada"],
        ["Arranque veloz", "+5% de distância da Arrancada Curta ou do Passo Lateral"],
        ["Mobilidade com espada", "−6% de recarga da ativa de movimento equipada"],
        ["Recuperação em movimento", "+8% de regeneração de mana enquanto se move"],
        ["Passagem segura", "−4% de dano recebido nos 2 s após usar a ativa de movimento"],
        ["Ataque em deslocamento", "+4% de dano da primeira onda básica que acertar nos 2 s após usar a ativa de movimento"],
        ["Reflexos", "+6% de velocidade de movimento nos 2 s após usar a ativa de movimento"],
        ["Mobilidade sustentada", "−6% de custo de mana da ativa de movimento equipada"],
        ["Retirada rápida", "+5% de velocidade de movimento fora de combate"],
      ],
      [
        ["Vida máxima", "+4% de vida máxima"],
        ["Defesa física reforçada", "−4% de dano físico recebido"],
        ["Defesa física", "−3% de dano físico recebido"],
        ["Absorção com escudo", "−4% de dano físico recebido com escudo equipado"],
        ["Guarda pessoal", "−4% de dano recebido enquanto estiver abaixo de 35% de vida"],
        ["Guarda de aliados", "−4% de dano físico recebido enquanto um inimigo sob seu Desafio estiver priorizando você"],
        ["Escudo reforçado", "−4% de dano físico recebido com escudo equipado"],
        ["Resistência física", "+4% de vida máxima"],
        ["Proteção sustentada", "−6% de dano físico recebido nos 2 s após sofrer um acerto com escudo equipado"],
        ["Escudo de emergência", "−4% de dano recebido com escudo equipado enquanto estiver abaixo de 35% de vida"],
        ["Guarda de grupo", "−4% de dano físico recebido quando houver aliado vivo a até 4 u"],
      ],
      [
        ["Vida máxima", "+4% de vida máxima"],
        ["Pressão em área", "+3% de dano físico de ações em área ou perfurantes"],
        ["Foco em alvo único", "+3% de dano físico de ações de alvo único"],
        ["Controle de grupos", "+5% de duração das provocações do Cavaleiro"],
        ["Ondas em cadeia", "+6% de alcance das ondas que podem atravessar alvos"],
        ["Pressão contínua", "Recupera 2% da mana máxima ao acertar um pesado da espada, uma vez por golpe e no máximo uma vez a cada 5 s"],
        ["Presença em combate", "−4% de dano recebido nos 2 s após aplicar provocação com sucesso"],
        ["Pressão concentrada", "+4% de dano físico de ações de alvo único"],
        ["Onda precisa", "+3 pontos percentuais de chance crítica nos acertos diretos das ondas da espada"],
        ["Domínio de área", "+5% de raio de efeitos físicos circulares"],
      ],
    ],
  },
};

const fichas = {
  mago: {
    nome: "Mago", icone: "✧", papel: "Projéteis, proteção e controle",
    ativas: {
      c1: ["Orbe Arcano", "Projétil a 14 u/s com alcance de 12 u. Ao tocar o primeiro alvo ou o terreno, explode no ponto de contato. Raio de 2 u e 250% do básico em dano mágico por alvo. Se chegar ao fim do alcance, explode ali.", "✺", "12", "8 s", [
        ["Expansão", "Aumenta o raio em 30%."],
        ["Eco Arcano", "Uma segunda explosão no mesmo ponto, 0,40 s depois, causa 80% do básico em dano mágico por alvo."],
      ]],
      c2: ["Barreira Arcana", "Proteção pessoal por 3 s, com capacidade de 20% da vida máxima ao conjurar. Absorve dano físico e mágico após mitigação. Reaplicar substitui a barreira anterior.", "⬡", "10", "12 s", [
        ["Barreira Densa", "Eleva a capacidade para 30% da vida máxima."],
        ["Barreira Ágil", "Reduz a recarga em 25%."],
      ]],
      c3: ["Selo de Contenção", "Cria uma área de raio 2,2 u num ponto mirado a até 8 u, com linha de visão. Por 3 s, inimigos dentro dela têm movimento reduzido em 25%. A lentidão termina ao sair da área.", "⌾", "11", "11 s", [
        ["Selo Amplo", "Aumenta o raio em 30%."],
        ["Selo Firme", "Eleva a lentidão para 40%."],
      ]],
      c4: ["Marca Arcana", "Aplica uma marca de 4 s a um inimigo mirado a até 9 u, com linha de visão. Básicos do próprio Mago ganham +25% de dano contra esse alvo. Um alvo marcado por Mago. Reaplicar reinicia a duração.", "✦", "9", "10 s", [
        ["Marca Duradoura", "A duração sobe para 6 s."],
        ["Marca Precisa", "Os dois primeiros básicos que acertarem o alvo ganham +45% de dano no lugar de +25%."],
      ]],
      m1: ["Teleporte", "Reposiciona o Mago até 5 u na direção da mira. Para no último espaço válido antes de uma barreira sólida. Pode atravessar zonas de chão entre origem e destino. A chegada fica exposta a efeitos locais.", "↯", "9", "9 s", [
        ["Salto Longo", "+20% de distância do Teleporte."],
        ["Salto Ágil", "−15% de recarga do Teleporte."],
      ]],
      m2: ["Magia de velocidade", "Dá +25% de velocidade de movimento por 2,5 s. Aplica ao aliado vivo sob a mira com linha de visão até 8 u. Sem alvo válido, aplica ao próprio Mago. Reaplicar renova o efeito.", "»", "8", "10 s", [
        ["Ritmo Duradouro", "+25% de duração da Magia de velocidade."],
        ["Ritmo Intenso", "O bônus de movimento sobe para +35%."],
      ]],
    },
  },
  cavaleiro: {
    nome: "Cavaleiro", icone: "◇", papel: "Ondas de espada, defesa e pressão",
    ativas: {
      c1: ["Guarda e Réplica", "Abre uma guarda por 1 s que reduz em 40% o primeiro golpe com dano recebido. A próxima onda básica emitida em até 3 s após reduzir um golpe ganha +55% de dano. A onda consome a réplica ao ser emitida, inclusive se errar.", "⬟", "8", "7 s", [
        ["Guarda Firme", "Eleva a redução do primeiro golpe para 55%."],
        ["Réplica Forte", "Eleva o bônus de dano da onda para +110%."],
      ]],
      c2: ["Estocada Perfurante", "Emite uma onda estreita com alcance de 9 u, largura de 0,8 u e velocidade de 16 u/s. Atravessa até três inimigos e causa 185% do básico em dano físico a cada um. Cada inimigo recebe no máximo um acerto por onda.", "➶", "10", "5 s", [
        ["Ponta Focada", "Causa 240% do básico e para no primeiro alvo."],
        ["Linha Longa", "Mantém 185% do básico e atravessa até quatro alvos."],
      ]],
      c3: ["Desafio", "Provoca os três inimigos elegíveis mais próximos num cone de 60° e alcance de 7 u. Priorizam o Cavaleiro por 2 s. Funciona em comuns, minibosses e chefes nas ações que admitem escolha de alvo. Uma ação já iniciada conserva seu alvo. Com provocações concorrentes, vale a mais recente até expirar.", "✷", "8", "10 s", [
        ["Duelo", "Provoca um alvo. As duas primeiras ondas básicas que acertarem esse alvo durante o efeito ganham +35% de dano."],
        ["Chamado da Guarda", "Provoca até quatro alvos por 3 s."],
      ]],
      c4: ["Giro de Ondas", "Emite quatro pulsos de dano físico num raio de 2,2 u, aos 0,5, 1,0, 1,5 e 2,0 s. Cada pulso causa 100% do básico por alvo que estiver na área. O Cavaleiro pode andar e ocupa a janela de ação por 2 s.", "⟳", "12", "8 s", [
        ["Giro Amplo", "+25% de raio do Giro."],
        ["Giro Cerrado", "Cada pulso causa 115% do básico e o raio fica 20% menor."],
      ]],
      m1: ["Arrancada Curta", "Avança 4,5 u na direção de movimento, ou da mira quando não houver direção de movimento. Para no último ponto livre diante de sólidos. A mira continua sob controle do jogador. O Cavaleiro continua sujeito a golpes durante o deslocamento.", "»", "7", "8 s", [
        ["Arrancada Longa", "+20% de distância da Arrancada."],
        ["Arrancada Ágil", "−15% de recarga da Arrancada."],
      ]],
      m2: ["Passo Lateral", "Desloca 2,5 u perpendicularmente à mira, para o lado escolhido pela direção de movimento. Em caso de empate ou ausência de entrada, usa a direita. Mantém a mira, para diante de sólidos e permite receber golpes durante o trajeto.", "↔", "6", "7 s", [
        ["Passo Amplo", "+20% de distância do Passo Lateral."],
        ["Passo Ágil", "−15% de recarga do Passo Lateral."],
      ]],
    },
  },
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
      estado: "Proposta para revisão",
      fontes: [fontes.nos[classe], fontes.sistema],
    };
  }
  if (no.tipo === "melhoria") {
    const [nome, efeito] = ficha.ativas[no.depende][5][Number(no.id.at(-1))];
    return {
      nome, efeito, icone: no.id.endsWith("0") ? "Ⅰ" : "Ⅱ", estado: "Proposta para revisão",
      fontes: [fontes[classe]],
    };
  }
  const [nome, efeito, icone, mana, recarga] = ficha.ativas[no.id];
  return {
    nome, efeito, icone, mana, recarga, estado: "Proposta para revisão",
    fontes: classe === "mago" && no.id === "c1"
      ? [fontes.mago, fontes.balanceamento, fontes.rodada]
      : [fontes[classe], fontes.rodada],
  };
}
