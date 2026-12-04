import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const script = nome => readFileSync(new URL(nome, import.meta.url), "utf8");
const { nos, criar, conteudo } = runInNewContext(`
  ${script("dados.js")}
  ${script("simulador.js")}
  validarCatalogo(topologia, Object.keys(fichas));
  ({ nos: topologia, criar: nivel => criarSimulador(topologia, nivel), conteudo: conteudoDoNo });
`);

function comprar(build, ...ids) {
  for (const id of ids) assert.equal(build.comprar(id).comprou, true, id);
}

test("só há duas raízes no nível 1 e comprar uma ilumina seus dois filhos", () => {
  const build = criar(1);
  const disponiveis = nos.filter(no => build.status(no.id).estado === "disponivel").map(no => no.id);
  assert.equal(disponiveis.join(","), "raiz-poder,raiz-guarda");
  comprar(build, "raiz-poder");
  for (const id of ["p0-base", "p1-base"]) {
    assert.equal(build.status(id).caminhoAberto, true);
    assert.equal(build.comprar(id).comprou, false);
  }
  assert.equal(build.status("p2-base").depende, "raiz-guarda");
  build.ajustarNivel(1);
  comprar(build, "p0-base");
  assert.equal(build.status("p0-esq").caminhoAberto, true);
  assert.equal(build.status("p0-dir").caminhoAberto, true);
});

test("a primeira ativa exige raiz, nível 3 e dois pontos livres", () => {
  const build = criar(2);
  comprar(build, "raiz-poder");
  assert.equal(build.comprar("c1").comprou, false);
  build.ajustarNivel(1);
  comprar(build, "c1");
  assert.equal(build.comprar("c1").comprou, false);
  assert.equal(build.resumo().livres, 0);
});

test("é possível gastar 50 pontos respeitando os caminhos e limites da build", () => {
  const build = criar(50);
  assert.equal(build.status("c4").depende, "c2");
  comprar(build, "raiz-poder", "raiz-guarda", "p1-base", "p2-base", "p3-base",
    "c1", "c2", "c3", "m1", "c1-0", "c2-0", "c3-0", "m1-0");
  assert.equal(build.resumo().livres, 29);
  for (const id of ["c4", "m2", "c1-1"]) assert.equal(build.status(id).estado, "excluido");
  for (const no of nos.filter(no => no.tipo === "passivo")) build.comprar(no.id);
  assert.equal(build.resumo().livres, 0);
});

test("reembolsar uma raiz remove dependentes em vários ramos e preserva a outra raiz", () => {
  const build = criar(50);
  comprar(build, "raiz-poder", "raiz-guarda", "p0-base", "p0-esq", "p1-base", "c1", "c3", "c3-0");
  const removidos = new Set(build.remover("raiz-poder"));
  assert.deepEqual(removidos, new Set(["raiz-poder", "p0-base", "p0-esq", "p1-base", "c1", "c3", "c3-0"]));
  assert.equal(build.resumo().gastos, 1);
  assert.equal(build.status("raiz-guarda").estado, "adquirido");
});

test("reembolsar uma ativa de movimento abre sua alternativa", () => {
  const build = criar(10);
  comprar(build, "raiz-poder", "raiz-guarda", "p1-base", "p3-base", "m1", "m1-1");
  assert.equal(Array.from(build.remover("m1")).join(","), "m1,m1-1");
  assert.equal(build.resumo().livres, 6);
  comprar(build, "m2");
});

test("baixar nível desfaz a melhoria e depois a ativa sem retirar o pai elegível", () => {
  const build = criar(37);
  comprar(build, "raiz-guarda", "p2-base", "c2", "c4", "c4-0");
  assert.equal(Array.from(build.ajustarNivel(-1)).join(","), "c4-0");
  build.ajustarNivel(-1);
  assert.equal(Array.from(build.ajustarNivel(-1)).join(","), "c4");
  assert.equal(build.status("c2").estado, "adquirido");
});

test("baixar orçamento devolve a última compra por inteiro", () => {
  const build = criar(11);
  comprar(build, "raiz-poder", "raiz-guarda", "p0-base", "p1-base", "p2-base", "p3-base", "p0-esq", "p1-esq", "p2-esq", "p0-b");
  assert.equal(Array.from(build.ajustarNivel(-1)).join(","), "p0-b");
  assert.equal(build.resumo().gastos, 9);
  assert.equal(build.resumo().livres, 1);
});

test("os caminhos passivos alcançam todo o orçamento em cada nível", () => {
  for (let nivel = 1; nivel <= 50; nivel++) {
    function somas(pai) {
      let totais = new Set([0]);
      for (const no of nos.filter(item => item.tipo === "passivo" && item.depende === pai && item.nivel <= nivel)) {
        const filho = [0, ...[...somas(no.id)].map(custo => custo + no.custo)];
        totais = new Set([...totais].flatMap(a => filho.map(b => a + b)));
      }
      return totais;
    }
    assert.ok(somas(undefined).has(nivel), `nível ${nivel}`);
  }
});

test("o nível respeita os limites e reiniciar uma build mantém a outra", () => {
  const mago = criar(1);
  const cavaleiro = criar(50);
  mago.ajustarNivel(-1);
  cavaleiro.ajustarNivel(1);
  comprar(mago, "raiz-poder");
  comprar(cavaleiro, "raiz-guarda");
  cavaleiro.reiniciar();
  assert.equal(mago.resumo().livres, 0);
  assert.equal(cavaleiro.resumo().livres, 50);
});

test("os passivos e as ativas no visualizador correspondem às fichas", () => {
  const crase = String.fromCharCode(96);
  function linhasDaFicha(caminho) {
    return new Map(script(caminho).split("\n")
      .filter(linha => linha.startsWith("| " + crase))
      .map(linha => {
        const [id, ...colunas] = linha.split("|").slice(1, -1).map(celula => celula.trim());
        return [id.replaceAll(crase, ""), colunas];
      }));
  }

  for (const classe of ["mago", "cavaleiro"]) {
    const pasta = "../docs/personagens/" + classe + "/";
    const passivos = linhasDaFicha(pasta + "nos.md");
    const habilidades = linhasDaFicha(pasta + "habilidades.md");
    assert.equal(passivos.size, 45);
    assert.equal(habilidades.size, 30);
    for (const no of nos) {
      const colunas = (no.tipo === "passivo" ? passivos : habilidades).get(no.id);
      assert.ok(colunas, classe + " " + no.id);
      const ficha = conteudo(classe, no);
      assert.deepEqual(colunas.slice(0, 3), [ficha.nome, String(no.nivel), String(no.custo)]);
      if (no.tipo === "passivo" || no.tipo === "melhoria") {
        assert.equal(colunas[3].replaceAll(crase, ""), no.depende ?? "—");
        assert.equal(colunas[4], ficha.efeito);
      } else {
        assert.equal(colunas[3], ficha.mana);
        assert.equal(colunas[4] + " s", ficha.recarga);
        assert.ok(habilidades.has(no.id + "-e1"));
        assert.ok(habilidades.has(no.id + "-e2"));
      }
    }
  }
});
