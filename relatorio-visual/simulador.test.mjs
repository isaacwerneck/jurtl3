import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const script = nome => readFileSync(new URL(nome, import.meta.url), "utf8");
const { nos, criar, conteudo } = runInNewContext(`
  ${script("dados.js")}
  ${script("simulador.js")}
  validarCatalogo(topologia, Object.keys(fichas));
  ({ nos: topologia, criar: (nivel, classe = "mago") =>
      criarSimulador(topologia.filter(no => !no.classes || no.classes.includes(classe)), nivel),
     conteudo: conteudoDoNo });
`);

function comprar(build, ...ids) {
  for (const id of ids) assert.equal(build.comprar(id).comprou, true, id);
}

test("arvore enxuta: 15 passivos, 4 combate, movimento por classe", () => {
  assert.equal(nos.filter(no => no.tipo === "passivo").length, 15);
  assert.equal(nos.filter(no => no.tipo === "combate").length, 4);
  assert.equal(nos.filter(no => no.tipo === "movimento" && !no.classes).length, 2);
  assert.equal(nos.filter(no => no.tipo === "movimento" && no.classes?.includes("cavaleiro")).length, 1);
});

test("primeira habilidade no nivel 2, sem raiz paga antes", () => {
  const build = criar(1);
  assert.equal(build.comprar("c1").comprou, false);
  build.ajustarNivel(1);
  comprar(build, "c1");
  assert.equal(build.resumo().livres, 0);
});

test("trechos 1/3/2/4: passivos exigidos antes de cada combate", () => {
  const build = criar(40);
  comprar(build, "c1");
  assert.equal(build.comprar("c2").comprou, false);
  comprar(build, "raiz-guarda", "p2-base", "p2-esq");
  comprar(build, "c2");
  assert.equal(build.comprar("c3").comprou, false);
  comprar(build, "raiz-poder", "p0-base");
  comprar(build, "c3");
  assert.equal(build.comprar("c4").comprou, false);
  comprar(build, "p0-esq", "p0-dir", "p1-base", "p3-base");
  comprar(build, "c4");
  assert.equal(build.resumo().combate, 4);
});

test("movimento: aprende as opcoes, melhoria continua exclusiva", () => {
  const cavaleiro = criar(40, "cavaleiro");
  comprar(cavaleiro, "raiz-poder", "raiz-guarda", "p1-base", "p3-base", "m1", "m2", "m3", "m1-0");
  assert.equal(cavaleiro.resumo().movimento, 3);
  assert.equal(cavaleiro.status("m1-1").estado, "excluido");
  const mago = criar(40, "mago");
  assert.equal(mago.status("m3").estado, "bloqueado");
});

test("nivel de referencia do MVP e 40", () => {
  const build = criar(40);
  build.ajustarNivel(1);
  assert.equal(build.resumo().nivel, 40);
  assert.equal(build.resumo().livres, 40);
});

test("passivos e ativas correspondem as fichas", () => {
  const crase = String.fromCharCode(96);
  function linhas(caminho) {
    return new Map(script(caminho).split("\n")
      .filter(linha => linha.startsWith("| " + crase))
      .map(linha => {
        const [id, ...colunas] = linha.split("|").slice(1, -1).map(c => c.trim());
        return [id.replaceAll(crase, ""), colunas];
      }));
  }
  for (const classe of ["mago", "cavaleiro"]) {
    const pasta = "../docs/personagens/" + classe + "/";
    const passivos = linhas(pasta + "nos.md");
    const habilidades = linhas(pasta + "habilidades.md");
    assert.equal(passivos.size, 15, classe);
    for (const no of nos) {
      if (no.classes && !no.classes.includes(classe)) continue;
      const colunas = (no.tipo === "passivo" ? passivos : habilidades).get(no.id);
      assert.ok(colunas, classe + " " + no.id);
      const ficha = conteudo(classe, no);
      assert.equal(colunas[0], ficha.nome, classe + " " + no.id);
      assert.equal(colunas[1], String(no.nivel));
      assert.equal(colunas[2], String(no.custo));
      if (no.tipo === "passivo") assert.equal(colunas[4], ficha.efeito);
      if (no.tipo === "combate" || no.tipo === "movimento") {
        assert.equal(colunas[3], ficha.mana);
        assert.equal(colunas[4], ficha.recarga);
      }
    }
  }
});
