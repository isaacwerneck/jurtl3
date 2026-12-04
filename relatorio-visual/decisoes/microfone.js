export function juntarTrechoDitado(anterior, trecho, mesmaSessao, corteAnterior = false) {
  const proximo = trecho.trim();
  if (!proximo) return anterior;
  const fim = anterior.trimEnd();
  const ligacao = /^(e|ou|nem)\s/i.exec(proximo)?.[1];
  const novaFrase = /^(?:e|ou|nem)\s+(?:aí|agora|então|depois|por fim)(?=\s|[,!? .]|$)/i.test(proximo);
  const abreviacao = /(?:\b(?:sr|sra|dr|dra|etc|ex)|\b[A-Z])\.$/i.test(fim);
  if (mesmaSessao && ligacao && !novaFrase && !abreviacao &&
      (corteAnterior || ligacao === ligacao.toLowerCase()) && /\p{L}\.$/u.test(fim)) {
    return fim.slice(0, -1) + " " + ligacao.toLowerCase() + proximo.slice(ligacao.length);
  }
  return anterior + (anterior && !/\s$/.test(anterior) ? " " : "") + proximo;
}

export function codificarWav(blocos, taxa) {
  const amostras = new Float32Array(blocos.reduce((soma, bloco) => soma + bloco.length, 0));
  let i = 0;
  for (const bloco of blocos) {
    amostras.set(bloco, i);
    i += bloco.length;
  }
  const passo = taxa / 16000;
  const quantidade = Math.floor(amostras.length / passo);
  const buffer = new ArrayBuffer(44 + quantidade * 2);
  const dados = new DataView(buffer);
  function texto(posicao, valor) {
    for (let j = 0; j < valor.length; j++) dados.setUint8(posicao + j, valor.charCodeAt(j));
  }
  texto(0, "RIFF");
  dados.setUint32(4, buffer.byteLength - 8, true);
  texto(8, "WAVEfmt ");
  dados.setUint32(16, 16, true);
  dados.setUint16(20, 1, true);
  dados.setUint16(22, 1, true);
  dados.setUint32(24, 16000, true);
  dados.setUint32(28, 32000, true);
  dados.setUint16(32, 2, true);
  dados.setUint16(34, 16, true);
  texto(36, "data");
  dados.setUint32(40, quantidade * 2, true);
  for (let j = 0; j < quantidade; j++) {
    const de = Math.floor(j * passo);
    const ate = Math.max(de + 1, Math.min(amostras.length, Math.floor((j + 1) * passo)));
    let soma = 0;
    for (let k = de; k < ate; k++) soma += amostras[k];
    const valor = Math.max(-1, Math.min(1, soma / (ate - de)));
    dados.setInt16(44 + j * 2, valor < 0 ? valor * 32768 : valor * 32767, true);
  }
  return buffer;
}

export async function abrirMicrofone({ aoTrecho, aoEstado }) {
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioContext) {
    throw new Error("Este navegador não oferece captura de microfone no endereço atual.");
  }
  const contexto = new AudioContext();
  let midia;
  try {
    await contexto.resume();
    midia = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
    await contexto.audioWorklet.addModule(new URL("./captura.js", import.meta.url));
  } catch (erro) {
    midia?.getTracks().forEach(faixa => faixa.stop());
    await contexto.close();
    if (erro.name === "NotAllowedError") throw new Error("Permissão de microfone negada. Você pode continuar digitando.");
    if (erro.name === "NotFoundError" || erro.name === "NotReadableError") throw new Error("Não foi possível acessar o microfone.");
    throw erro;
  }
  const captura = new AudioWorkletNode(contexto, "captura-central");
  const ganho = contexto.createGain();
  ganho.gain.value = 0;
  contexto.createMediaStreamSource(midia).connect(captura).connect(ganho).connect(contexto.destination);
  let anterior = [], segmento = [], fala = 0, silencio = 0, pendentes = 0, erros = 0;
  let concluir, fila = Promise.resolve(), finalizando = null;
  let corteAnterior = false;
  function enviar(cortado = false) {
    if (fala >= .20) {
      const audio = codificarWav(segmento, contexto.sampleRate);
      pendentes++;
      fila = fila.then(async () => {
        const resposta = await fetch("/api/voz", { method: "POST", headers: { "Content-Type": "audio/wav" }, body: audio });
        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro);
        if (dados.texto) aoTrecho(dados.texto, corteAnterior);
        corteAnterior = Boolean(dados.texto && cortado);
      }).catch(erro => {
        corteAnterior = false;
        erros++;
        aoEstado("Um trecho não pôde ser transcrito. " + erro.message);
      }).finally(() => { pendentes--; });
      if (pendentes >= 5 && !finalizando) {
        aoEstado("A transcrição ficou atrás da fala. Finalizando os trechos já capturados.");
        void parar();
      } else if (!finalizando) aoEstado("Ouvindo · " + pendentes + " em processamento");
    }
    segmento = [];
    anterior = [];
    fala = silencio = 0;
  }

  captura.port.onmessage = ({ data }) => {
    if (data === "fim") return concluir?.();
    const duracao = data.length / contexto.sampleRate;
    const rms = Math.sqrt(data.reduce((soma, valor) => soma + valor * valor, 0) / data.length);
    if (!segmento.length && rms < .013) {
      anterior.push(data);
      if (anterior.length > 2) anterior.shift();
      return;
    }
    if (!segmento.length) segmento = anterior;
    segmento.push(data);
    if (rms >= .013) {
      fala += duracao;
      silencio = 0;
    } else silencio += duracao;
    if (silencio >= .45) enviar();
    else if (segmento.length >= 54) enviar(true);
  };

  function parar() {
    return finalizando ??= (async () => {
      await new Promise(resolver => {
        const timer = setTimeout(resolver, 250);
        concluir = () => { clearTimeout(timer); resolver(); };
        captura.port.postMessage("terminar");
      });
      captura.port.onmessage = null;
      if (segmento.length) enviar();
      midia.getTracks().forEach(faixa => faixa.stop());
      await contexto.close();
      aoEstado("Finalizando trechos…");
      await fila;
      aoEstado(erros ? "Ditado encerrado com " + erros + " trecho(s) não transcrito(s)." : "Ditado encerrado.");
    })();
  }

  return { parar, encerrado: () => finalizando };
}
