"use strict";

function criarSimulador(nos, nivelInicial = 1) {
  const porId = new Map(nos.map(no => [no.id, no]));
  const compras = new Set();
  const limites = { combate: 4, movimento: 3 };
  let nivel = nivelInicial;

  function totalGasto() {
    return [...compras].reduce((total, id) => total + porId.get(id).custo, 0);
  }

  function contarGrupo(grupo) {
    return [...compras].filter(id => porId.get(id).grupo === grupo).length;
  }

  function status(id) {
    const no = porId.get(id);
    if (!no) return { estado: "bloqueado", motivo: "Nó desconhecido." };
    if (compras.has(id)) return { estado: "adquirido", motivo: "Aprendido nesta build.", caminhoAberto: true };
    if (nivel < no.nivel) return { estado: "bloqueado", motivo: `Requer nível ${no.nivel}.` };
    if (no.depende && !compras.has(no.depende)) {
      return { estado: "bloqueado", motivo: "Requer o nó anterior.", depende: no.depende };
    }
    if (no.passivos && [...compras].filter(id => porId.get(id).tipo === "passivo").length < no.passivos) {
      return { estado: "bloqueado", motivo: `Requer ${no.passivos} passivos comprados no trecho.` };
    }
    if (no.grupo && contarGrupo(no.grupo) >= (limites[no.grupo] ?? 1)) {
      const motivo = no.tipo === "combate" ? "Limite de quatro habilidades de combate."
        : no.tipo === "movimento" ? "Limite de opções de movimento aprendidas (equipa uma por vez, no X)."
          : "A outra melhoria desta habilidade já foi aprendida.";
      return { estado: "excluido", motivo };
    }
    if (nivel - totalGasto() < no.custo) {
      return { estado: "bloqueado", motivo: `Requer ${no.custo} ${no.custo === 1 ? "ponto livre" : "pontos livres"}.`, caminhoAberto: true };
    }
    return { estado: "disponivel", motivo: "Disponível para aprender.", caminhoAberto: true };
  }

  function removerRamo(id) {
    if (!compras.delete(id)) return [];
    const removidos = [id];
    for (const no of nos) {
      if (no.depende === id) removidos.push(...removerRamo(no.id));
    }
    return removidos;
  }

  return {
    status,
    resumo() {
      const gastos = totalGasto();
      return {
        nivel, gastos, livres: nivel - gastos, combate: contarGrupo("combate"),
        movimento: contarGrupo("movimento"),
        passivos: [...compras].filter(id => porId.get(id).tipo === "passivo").length,
      };
    },
    comprar(id) {
      const atual = status(id);
      if (atual.estado !== "disponivel") return { ...atual, comprou: false };
      compras.add(id);
      return { comprou: true };
    },
    remover(id) {
      return removerRamo(id);
    },
    ajustarNivel(delta) {
      if (delta !== 1 && delta !== -1) throw new Error("Altere um nível por vez.");
      nivel = Math.max(1, Math.min(40, nivel + delta));
      const removidos = [];
      for (const id of compras) {
        if (porId.get(id).nivel > nivel) removidos.push(...removerRamo(id));
      }
      while (totalGasto() > nivel) {
        removidos.push(...removerRamo([...compras].at(-1)));
      }
      return removidos;
    },
    reiniciar() {
      const removidos = [...compras];
      compras.clear();
      return removidos;
    },
  };
}

function validarCatalogo(nos, classes) {
  const porId = new Map(nos.map(no => [no.id, no]));
  const minimo = { passivo: 15, combate: 4, movimento: 3, melhoria: 14 };
  const grupos = new Map();
  if (nos.length !== porId.size) throw new Error("Há IDs repetidos na árvore.");
  for (const no of nos) {
    if (!no.id || !Object.hasOwn(minimo, no.tipo) || ![1, 2].includes(no.custo) ||
        !Number.isInteger(no.nivel) || no.nivel < 1 || no.nivel > 40 ||
        !Number.isFinite(no.x) || !Number.isFinite(no.y)) {
      throw new Error(`Posição inválida: ${no.id}.`);
    }
    const visitados = new Set([no.id]);
    for (let atual = no; atual.depende;) {
      const pai = porId.get(atual.depende);
      if (!pai || visitados.has(pai.id) || pai.nivel > atual.nivel || pai.y <= atual.y) {
        throw new Error(`Dependência inválida em ${no.id}.`);
      }
      visitados.add(pai.id);
      atual = pai;
    }
    const pai = porId.get(no.depende);
    const grupoValido = no.tipo === "passivo" ? !no.grupo && (!pai || pai.tipo === "passivo")
      : no.tipo === "melhoria" ? pai && ["combate", "movimento"].includes(pai.tipo) && no.grupo === pai.id
        : no.grupo === no.tipo && (no.id === "c1" || (pai && ["passivo", "combate"].includes(pai.tipo)));
    if (!grupoValido) throw new Error(`Grupo inválido em ${no.id}.`);
    if (no.grupo) grupos.set(no.grupo, (grupos.get(no.grupo) ?? 0) + 1);
    for (const classe of classes) {
      if (no.classes && !no.classes.includes(classe)) continue;
      const conteudo = conteudoDoNo(classe, no);
      if (!conteudo.nome || !conteudo.efeito || !conteudo.estado || !conteudo.fontes.length) {
        throw new Error(`Dados incompletos em ${no.id} para ${classe}.`);
      }
    }
  }
  if (nos.filter(no => !no.depende && no.tipo === "passivo" && no.raiz).length !== 2 ||
      nos.some(no => !no.depende && !no.raiz && no.id !== "c1")) throw new Error("A árvore deve partir de dois talentos iniciais.");
  for (const [tipo, quantidade] of Object.entries(minimo)) {
    if (nos.filter(no => no.tipo === tipo).length !== quantidade) {
      throw new Error(`Quantidade inválida para o tipo ${tipo}.`);
    }
  }
  for (const no of nos.filter(no => ["combate", "movimento"].includes(no.tipo))) {
    if (grupos.get(no.id) !== 2) throw new Error(`Faltam opções de melhoria em ${no.id}.`);
  }
}
