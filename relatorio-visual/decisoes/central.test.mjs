import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, unlink, rmdir, access } from "node:fs/promises";
import { once } from "node:events";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { atualizarNota, estadoResposta } from "./armazenamento.mjs";
import { criarServidor } from "./servidor.mjs";
import { codificarWav, juntarTrechoDitado } from "./microfone.js";
import { wavValido } from "./voz.mjs";

const perguntas = [
  { id: "a", pergunta: "Pergunta A?", fonte: "docs/nota.md" },
  { id: "b", pergunta: "Pergunta B?", fonte: "docs/nota.md" },
];

test("o bloco respeita CRLF, mantém a nota e isola marcas digitadas", () => {
  const nota = "# Nota\r\n\r\nRegra antiga.\r\n";
  const texto = "Resposta\n\n<!-- /central:a -->\n> citação";
  const nova = atualizarNota(nota, perguntas[0], texto);
  assert.ok(nova.startsWith(nota));
  assert.equal(estadoResposta(nova, "a").texto, texto);
  assert.equal(atualizarNota(nova, perguntas[0], texto), nova);
  const alterada = atualizarNota(atualizarNota(nova, perguntas[1], "B"), perguntas[0], "A");
  assert.equal(estadoResposta(alterada, "a").texto, "A");
  assert.equal(estadoResposta(alterada, "b").texto, "B");
  assert.equal(alterada.split("## Respostas da Central").length, 2);
  assert.doesNotMatch(alterada.replaceAll("\r\n", ""), /\n/);
});

test("a API grava em paralelo, detecta resposta desatualizada e limita origens", async t => {
  const raiz = await mkdtemp(join(tmpdir(), "jurtl3-central-"));
  const docs = join(raiz, "docs");
  const caminho = join(docs, "nota.md");
  await mkdir(docs);
  await writeFile(caminho, "# Nota\n");
  const servidor = await criarServidor({ raiz, perguntas, voz: { fechar() {} } });
  t.after(async () => {
    await new Promise(resolver => servidor.close(resolver));
    await unlink(caminho);
    await rmdir(docs);
    await rmdir(raiz);
  });
  servidor.listen(0, "127.0.0.1");
  await once(servidor, "listening");
  const base = "http://127.0.0.1:" + servidor.address().port;
  const gravar = (id, texto, revisao, origin = base) => fetch(base + "/api/respostas/" + id, {
    method: "PUT", headers: { origin, "Content-Type": "application/json" },
    body: JSON.stringify({ texto, revisao }),
  });
  const { respostas } = await fetch(base + "/api/central").then(r => r.json());
  const inicial = respostas.a.revisao;
  const paralelas = await Promise.all([gravar("a", "Primeira", inicial), gravar("b", "Segunda", inicial)]);
  assert.deepEqual(paralelas.map(r => r.status), [200, 200]);
  const conflito = await gravar("a", "Velha", inicial);
  assert.equal(conflito.status, 409);
  assert.equal((await conflito.json()).atual.texto, "Primeira");
  assert.equal((await gravar("a", "Externa", inicial, "https://externa.example")).status, 403);
  assert.equal((await gravar("desconhecida", "", inicial)).status, 404);
  const nota = await readFile(caminho, "utf8");
  assert.equal(estadoResposta(nota, "a").texto, "Primeira");
  assert.equal(estadoResposta(nota, "b").texto, "Segunda");
});

test("o ditado corrige pontos artificiais em continuações da mesma sessão", () => {
  assert.equal(juntarTrechoDitado("Tenho que matar bichos.", "e coletar itens.", true), "Tenho que matar bichos e coletar itens.");
  assert.equal(juntarTrechoDitado("Escolher uma classe.", "E entrar no bioma.", true, true), "Escolher uma classe e entrar no bioma.");
  assert.equal(juntarTrechoDitado("Capuz ou escudo.", "Ou os dois.", true), "Capuz ou escudo. Ou os dois.");
  assert.equal(juntarTrechoDitado("Ele entrou.", "E aí começou a batalha.", true, true), "Ele entrou. E aí começou a batalha.");
  assert.equal(juntarTrechoDitado("Ele entrou?", "E abriu o mapa?", true, true), "Ele entrou? E abriu o mapa?");
  assert.equal(juntarTrechoDitado("Ele hesitou...", "e entrou.", true, true), "Ele hesitou... e entrou.");
  assert.equal(juntarTrechoDitado("Traga itens etc.", "e deixe o resto.", true, true), "Traga itens etc. e deixe o resto.");
  assert.equal(juntarTrechoDitado("Trecho digitado.", "e editado depois.", false, true), "Trecho digitado. e editado depois.");
});

test("o codificador produz WAV mono a 16 kHz dentro do contrato do motor", () => {
  const wav = Buffer.from(codificarWav([new Float32Array(48000).fill(.25)], 48000));
  assert.equal(wav.length, 32044);
  assert.ok(wavValido(wav));
  assert.equal(wav.readInt16LE(44), 8191);
  wav.writeUInt16LE(2, 22);
  assert.equal(wavValido(wav), false);
});

test("o catálogo cobre sete pilares e todas as fontes existem no projeto", async () => {
  const catalogo = JSON.parse(await readFile(new URL("./catalogo.json", import.meta.url), "utf8"));
  assert.equal(new Set(catalogo.map(p => p.area)).size, 7);
  assert.equal(new Set(catalogo.map(p => p.id)).size, catalogo.length);
  for (const fonte of new Set(catalogo.map(p => p.fonte))) await access(new URL("../../" + fonte, import.meta.url));
});
