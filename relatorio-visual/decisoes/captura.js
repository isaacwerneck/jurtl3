class Captura extends AudioWorkletProcessor {
  constructor() {
    super();
    this.amostras = new Float32Array(Math.ceil(sampleRate / 10));
    this.tamanho = 0;
    this.port.onmessage = () => {
      this.enviar();
      this.port.postMessage("fim");
    };
  }

  enviar() {
    if (!this.tamanho) return;
    const trecho = this.amostras.slice(0, this.tamanho);
    this.port.postMessage(trecho, [trecho.buffer]);
    this.tamanho = 0;
  }

  process(entradas) {
    const canal = entradas[0]?.[0];
    if (!canal) return true;
    for (const amostra of canal) {
      this.amostras[this.tamanho++] = amostra;
      if (this.tamanho === this.amostras.length) this.enviar();
    }
    return true;
  }
}

registerProcessor("captura-central", Captura);
