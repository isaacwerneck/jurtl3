import { createHash, randomUUID } from "node:crypto";
import { readFile, realpath, rename, rm, writeFile } from "node:fs/promises";
import { dirname, isAbsolute, join, relative } from "node:path";

const titulo = "## Respostas da Central";
const revisao = texto => createHash("sha256").update(texto).digest("hex");

function bloco(nota, id) {
  const inicio = "<!-- central:" + id + " -->";
  const fim = "<!-- /central:" + id + " -->";
  const linhas = nota.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const indices = linha => linhas.flatMap((valor, i) => valor.trimEnd() === linha ? [i] : []);
  const a = indices(inicio), b = indices(fim);
  if (!a.length && !b.length) return null;
  if (a.length !== 1 || b.length !== 1 || a[0] + 2 > b[0]) {
    throw new Error("O bloco de resposta está malformado.");
  }
  const corpo = linhas.slice(a[0] + 2, b[0]).map(linha => linha.replace(/\r?\n$/, ""));
  if (corpo.some(linha => linha !== ">" && !linha.startsWith("> "))) {
    throw new Error("O texto da resposta precisa estar no bloco de citação.");
  }
  return {
    texto: corpo.map(linha => linha.slice(2)).join("\n"),
    inicio: linhas.slice(0, a[0]).join("").length,
    comprimento: linhas.slice(a[0], b[0] + 1).join("").replace(/\r?\n$/, "").length,
  };
}

export function estadoResposta(nota, id) {
  const texto = bloco(nota, id)?.texto ?? "";
  return { texto, revisao: revisao(texto) };
}

export function atualizarNota(nota, pergunta, entrada) {
  const texto = entrada.replace(/\r\n?/g, "\n");
  const atual = bloco(nota, pergunta.id);
  if (texto === (atual?.texto ?? "")) return nota;
  const eol = nota.includes("\r\n") ? "\r\n" : "\n";
  const blocoNovo = [
    "<!-- central:" + pergunta.id + " -->",
    "### " + pergunta.pergunta,
    ...texto.split("\n").map(linha => linha ? "> " + linha : ">"),
    "<!-- /central:" + pergunta.id + " -->",
  ].join(eol);
  if (atual) return nota.slice(0, atual.inicio) + blocoNovo + nota.slice(atual.inicio + atual.comprimento);
  const separador = nota.endsWith(eol + eol) ? "" : nota.endsWith(eol) ? eol : eol + eol;
  const secao = nota.split(/\r?\n/).includes(titulo) ? "" : titulo + eol + eol;
  return nota + separador + secao + blocoNovo + eol;
}

export async function criarArmazenamento(raiz, perguntas) {
  const base = await realpath(raiz);
  const porId = new Map(perguntas.map(item => [item.id, item]));
  if (porId.size !== perguntas.length || perguntas.some(item =>
    !/^[a-z0-9-]+$/.test(item.id) || !/^docs\/[a-z0-9/-]+\.md$/.test(item.fonte) ||
    /[\r\n]/.test(item.pergunta))) throw new Error("Catálogo de perguntas inválido.");
  let fila = Promise.resolve();

  async function caminho(pergunta) {
    const destino = await realpath(join(base, pergunta.fonte));
    const trecho = relative(base, destino);
    if (trecho.startsWith("..") || isAbsolute(trecho)) throw new Error("Destino fora do projeto.");
    return destino;
  }

  async function lerTudo() {
    const porFonte = new Map();
    const estados = {};
    for (const pergunta of perguntas) {
      try {
        if (!porFonte.has(pergunta.fonte)) {
          porFonte.set(pergunta.fonte, readFile(await caminho(pergunta), "utf8"));
        }
        estados[pergunta.id] = estadoResposta(await porFonte.get(pergunta.fonte), pergunta.id);
      } catch (erro) {
        console.error("Leitura de", pergunta.fonte, erro.message);
        estados[pergunta.id] = { ...estadoResposta("", pergunta.id), indisponivel: true };
      }
    }
    return estados;
  }

  async function gravar(id, texto, versao) {
    const pergunta = porId.get(id);
    if (!pergunta) throw Object.assign(new Error("Pergunta desconhecida."), { status: 404 });
    if (typeof texto !== "string" || texto.length > 20000 || typeof versao !== "string") {
      throw Object.assign(new Error("Resposta inválida ou acima de 20 mil caracteres."), { status: 400 });
    }
    const operacao = fila.then(async () => {
      const arquivo = await caminho(pergunta);
      for (let tentativa = 0; tentativa < 3; tentativa++) {
        const nota = await readFile(arquivo, "utf8");
        const atual = estadoResposta(nota, id);
        if (atual.revisao !== versao) throw Object.assign(new Error("A resposta mudou desde a abertura."),
          { status: 409, atual });
        const nova = atualizarNota(nota, pergunta, texto);
        if (nova === nota) return atual;
        const temporario = join(dirname(arquivo), ".central-" + randomUUID() + ".tmp");
        try {
          await writeFile(temporario, nova, { flag: "wx", flush: true });
          if (await readFile(arquivo, "utf8") !== nota) continue;
          await rename(temporario, arquivo);
          return estadoResposta(nova, id);
        } finally {
          await rm(temporario, { force: true });
        }
      }
      const atual = estadoResposta(await readFile(arquivo, "utf8"), id);
      throw Object.assign(new Error("A nota mudou durante a gravação."), { status: 409, atual });
    });
    fila = operacao.catch(() => undefined);
    return operacao;
  }
  return { lerTudo, gravar };
}
