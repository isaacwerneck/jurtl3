import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { access, readdir } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { dirname, join } from "node:path";
import { setTimeout as pausa } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const runtime = fileURLToPath(new URL("./.voz/", import.meta.url));
const porta = 8189;

export function wavValido(audio) {
  return audio.length >= 44 + 3200 && audio.length <= 44 + 224000 &&
    audio.toString("ascii", 0, 4) === "RIFF" && audio.toString("ascii", 8, 16) === "WAVEfmt " &&
    audio.toString("ascii", 36, 40) === "data" && audio.readUInt32LE(4) === audio.length - 8 &&
    audio.readUInt32LE(16) === 16 && audio.readUInt16LE(20) === 1 && audio.readUInt16LE(22) === 1 &&
    audio.readUInt32LE(24) === 16000 && audio.readUInt32LE(28) === 32000 &&
    audio.readUInt16LE(32) === 2 && audio.readUInt16LE(34) === 16 &&
    audio.readUInt32LE(40) === audio.length - 44 && audio.length % 2 === 0;
}

export function criarVoz() {
  const prefixo = "/jurtle-" + randomUUID();
  const endereco = "http://127.0.0.1:" + porta + prefixo;
  const perfil = process.env.JURTL3_VOZ_PERFIL === "base" ? "base" : "small";
  const modelo = join(runtime, "ggml-" + perfil + "-q5_1.bin");
  let processo = null, inicializacao = null, ocupado = false;
  let mensagem = "Preparando o modelo local.";

  async function iniciar() {
    try {
      await access(modelo);
      const bin = join(runtime, "bin");
      const arquivos = await readdir(bin, { recursive: true });
      const achado = arquivos.find(nome => /(^|[\\/])whisper-server\.exe$/i.test(nome));
      if (!achado) throw new Error("Whisper não preparado.");
      const caminho = join(bin, achado);
      const threads = String(Math.max(1, Math.min(availableParallelism() - 1, 6)));
      processo = spawn(caminho, ["--host", "127.0.0.1", "--port", String(porta),
        "--request-path", prefixo, "-m", modelo, "-l", "pt", "-t", threads,
        "--no-gpu", "--no-fallback", "--no-timestamps", "--audio-ctx", "384", "-bo", "1", "-bs", "1"],
      { cwd: dirname(caminho), windowsHide: true, stdio: ["ignore", "ignore", "pipe"] });
      let falha;
      processo.stderr.on("data", bloco => { falha = String(bloco).trim().slice(-200); });
      processo.once("error", erro => { falha = erro.message; processo = null; });
      processo.once("exit", () => { processo = null; mensagem = "O motor de voz foi interrompido."; });
      for (let i = 0; i < 75; i++) {
        if (!processo) throw new Error(falha || "whisper-server encerrou.");
        if (await fetch(endereco + "/health", { signal: AbortSignal.timeout(500) })
          .then(resposta => resposta.ok, () => false)) {
          mensagem = "";
          return true;
        }
        await pausa(200);
      }
      throw new Error("Tempo excedido ao iniciar o Whisper.");
    } catch (erro) {
      processo?.kill();
      mensagem = erro.code === "ENOENT"
        ? "Modelo local não instalado. Execute preparar-voz.mjs."
        : "Não foi possível iniciar o Whisper local.";
      console.error("Voz:", erro.message);
      return false;
    }
  }

  return {
    preparar() { return inicializacao ??= iniciar(); },
    estado() { return { pronto: Boolean(processo && !mensagem), mensagem, perfil }; },
    async transcrever(audio, idioma = "pt") {
      if (!wavValido(audio)) throw Object.assign(new Error("Áudio inválido. Esperado WAV PCM mono de 16 kHz."), { status: 400 });
      if (!processo || mensagem) throw Object.assign(new Error(mensagem || "Whisper indisponível."), { status: 503 });
      if (ocupado) throw Object.assign(new Error("Ainda há um trecho sendo transcrito."), { status: 429 });
      ocupado = true;
      try {
        const form = new FormData();
        form.set("file", new Blob([audio], { type: "audio/wav" }), "trecho.wav");
        form.set("response_format", "json");
        form.set("language", idioma);
        form.set("temperature", "0");
        const resposta = await fetch(endereco + "/inference", { method: "POST", body: form, signal: AbortSignal.timeout(30000) });
        if (!resposta.ok) throw new Error("Whisper retornou HTTP " + resposta.status);
        const resultado = await resposta.json();
        if (typeof resultado.text !== "string") throw new Error("Whisper retornou um resultado inválido.");
        return resultado.text.trim();
      } finally {
        ocupado = false;
      }
    },
    fechar() { processo?.kill(); },
  };
}
