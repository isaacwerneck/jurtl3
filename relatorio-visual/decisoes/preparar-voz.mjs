import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import { spawn } from "node:child_process";
import { join } from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const pasta = fileURLToPath(new URL("./.voz/", import.meta.url));
const perfil = process.argv[2] ?? "small";
const modelos = {
  small: "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb",
  base: "422f1ae452ade6f30a004d7e5c6a43195e4433bc370bf23fac9cc591f01a8898",
};

async function checksum(caminho) {
  const hash = createHash("sha256");
  try {
    for await (const bloco of createReadStream(caminho)) hash.update(bloco);
    return hash.digest("hex");
  } catch (erro) {
    if (erro.code === "ENOENT") return null;
    throw erro;
  }
}

async function baixar(nome, url, sha256) {
  const destino = join(pasta, nome);
  if (await checksum(destino) === sha256) return destino;
  const temporario = destino + ".parcial";
  console.log("Baixando " + nome + " da fonte oficial…");
  try {
    const resposta = await fetch(url, { signal: AbortSignal.timeout(600_000) });
    if (!resposta.ok || !resposta.body) throw new Error("Download retornou HTTP " + resposta.status);
    await pipeline(Readable.fromWeb(resposta.body), createWriteStream(temporario));
    if (await checksum(temporario) !== sha256) throw new Error("Integridade inválida em " + nome);
    await rename(temporario, destino);
    return destino;
  } finally {
    await rm(temporario, { force: true });
  }
}

async function preparar() {
  if (process.platform !== "win32" || process.arch !== "x64") throw new Error("Este instalador é para Windows x64.");
  if (!Object.hasOwn(modelos, perfil)) throw new Error("Escolha small ou base.");
  await mkdir(pasta, { recursive: true });
  const zip = await baixar("whisper-bin-x64.zip",
    "https://github.com/ggml-org/whisper.cpp/releases/download/v1.8.3/whisper-bin-x64.zip",
    "d824b1e37599f882b396e73f1ee0bfd5d0529f700314c48311dcbd00b803321d");
  const bin = join(pasta, "bin");
  await new Promise((resolver, rejeitar) => {
    const child = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command",
      "Expand-Archive -LiteralPath $env:JURTL3_VOZ_ZIP -DestinationPath $env:JURTL3_VOZ_BIN -Force"],
    { stdio: "inherit", windowsHide: true, env: { ...process.env, JURTL3_VOZ_ZIP: zip, JURTL3_VOZ_BIN: bin } });
    child.once("error", rejeitar);
    child.once("exit", codigo => codigo === 0 ? resolver() : rejeitar(new Error("Não foi possível extrair o Whisper.")));
  });
  const arquivos = await readdir(bin, { recursive: true });
  if (!arquivos.some(nome => /(^|[\\/])whisper-server\.exe$/i.test(nome))) throw new Error("Pacote sem whisper-server.exe.");
  const nome = "ggml-" + perfil + "-q5_1.bin";
  await baixar(nome, "https://huggingface.co/ggerganov/whisper.cpp/resolve/5359861c739e955e79d9a303bcbc70fb988958b1/" + nome, modelos[perfil]);
  console.log("Whisper " + perfil + " preparado. Inicie ou recarregue a Central.");
}

preparar().catch(erro => {
  const causa = erro.cause ? " " + erro.cause.message : "";
  console.error(erro.message + causa);
  process.exitCode = 1;
});
