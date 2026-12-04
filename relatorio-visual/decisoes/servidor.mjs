import { createServer } from "node:http";
import { readFile, realpath } from "node:fs/promises";
import { isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { criarArmazenamento } from "./armazenamento.mjs";
import { criarVoz } from "./voz.mjs";

const raizProjeto = fileURLToPath(new URL("../../", import.meta.url));
const catalogo = JSON.parse(await readFile(new URL("./catalogo.json", import.meta.url), "utf8"));
const tipos = { html: "text/html", css: "text/css", js: "text/javascript", md: "text/plain" };
const editor = ["index.html", "central.css", "central.js", "microfone.js", "captura.js"];
const arvore = ["index.html", "estilos.css", "dados.js", "simulador.js", "interface.js"];

function json(resposta, status, valor) {
  resposta.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  resposta.end(JSON.stringify(valor));
}

async function corpo(req, limite) {
  const partes = [];
  let tamanho = 0;
  for await (const parte of req.iterator({ destroyOnReturn: false })) {
    tamanho += parte.length;
    if (tamanho > limite) throw Object.assign(new Error("A entrada ultrapassa o limite."), { status: 413 });
    partes.push(parte);
  }
  return Buffer.concat(partes);
}

export async function criarServidor({ raiz = raizProjeto, perguntas = catalogo, voz = criarVoz() } = {}) {
  const base = await realpath(raiz);
  const notas = await criarArmazenamento(base, perguntas);
  const arquivos = new Map([
    ["/decisoes/", "relatorio-visual/decisoes/index.html"],
    ...editor.map(nome => ["/decisoes/" + nome, "relatorio-visual/decisoes/" + nome]),
    ...arvore.map(nome => ["/relatorio-visual/" + nome, "relatorio-visual/" + nome]),
    ...perguntas.map(pergunta => ["/" + pergunta.fonte, pergunta.fonte]),
  ]);
  const servidor = createServer({ requestTimeout: 35000 }, async (req, res) => {
    try {
      const host = "127.0.0.1:" + servidor.address().port;
      if (req.headers.host !== host || (req.method !== "GET" && req.headers.origin !== "http://" + host)) {
        return json(res, 403, { erro: "Abra a Central no endereço local informado pelo servidor." });
      }
      const rota = new URL(req.url, "http://" + host).pathname;
      if (req.method === "GET" && rota === "/api/central") {
        return json(res, 200, { perguntas, respostas: await notas.lerTudo() });
      }
      if (req.method === "GET" && rota === "/api/voz") return json(res, 200, voz.estado());
      const pergunta = rota.match(/^\/api\/respostas\/([a-z0-9-]+)$/);
      if (req.method === "PUT" && pergunta) {
        if (!req.headers["content-type"]?.startsWith("application/json")) return json(res, 415, { erro: "Envie a resposta em JSON." });
        const dados = await corpo(req, 100000);
        let entrada;
        try {
          entrada = JSON.parse(dados.toString("utf8"));
        } catch {
          return json(res, 400, { erro: "A resposta enviada não é JSON válido." });
        }
        if (!entrada || typeof entrada !== "object") return json(res, 400, { erro: "Resposta inválida." });
        return json(res, 200, await notas.gravar(pergunta[1], entrada.texto, entrada.revisao));
      }
      if (req.method === "POST" && rota === "/api/voz") {
        if (req.headers["content-type"] !== "audio/wav") return json(res, 415, { erro: "Envie áudio no formato WAV." });
        const audio = await corpo(req, 224044);
        return json(res, 200, { texto: await voz.transcrever(audio) });
      }
      if (req.method === "GET" && (rota === "/" || rota === "/decisoes")) {
        res.writeHead(302, { Location: "/decisoes/" }).end();
        return;
      }
      const arquivo = arquivos.get(rota);
      if (req.method !== "GET" || !arquivo) return json(res, 404, { erro: "Página indisponível." });
      const caminho = await realpath(join(base, arquivo));
      const trecho = relative(base, caminho);
      if (trecho.startsWith("..") || isAbsolute(trecho)) return json(res, 403, { erro: "Arquivo fora do projeto." });
      const conteudo = await readFile(caminho);
      const mime = tipos[arquivo.split(".").at(-1)];
      const headers = { "Content-Type": mime + "; charset=utf-8", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" };
      if (arquivo.startsWith("relatorio-visual/decisoes/")) headers["Content-Security-Policy"] = "default-src 'self'; object-src 'none'; frame-ancestors 'none'";
      res.writeHead(200, headers).end(conteudo);
    } catch (erro) {
      if (!erro.status) console.error("Central:", erro.message);
      json(res, erro.status ?? (erro.code === "ENOENT" ? 404 : 500), {
        erro: erro.status ? erro.message : "Não foi possível concluir a operação no projeto.",
        atual: erro.atual,
      });
    }
  });
  servidor.on("close", () => voz.fechar());
  return servidor;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const voz = criarVoz();
  const servidor = await criarServidor({ voz });
  const porta = Number(process.env.JURTL3_CENTRAL_PORTA ?? 8177);
  servidor.on("error", erro => { console.error(erro.message); process.exitCode = 1; });
  servidor.listen(porta, "127.0.0.1", () => {
    console.log("Central de decisões: http://127.0.0.1:" + servidor.address().port + "/decisoes/");
    voz.preparar().then(pronto => console.log(pronto ? "Ditado local pronto." : voz.estado().mensagem));
  });
  for (const sinal of ["SIGINT", "SIGTERM"]) process.on(sinal, () => {
    voz.fechar();
    servidor.close();
  });
}
