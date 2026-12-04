import { abrirMicrofone, juntarTrechoDitado } from "./microfone.js";

const $ = id => document.getElementById(id);
const estados = new Map();
const abertos = new Set();
const mensagensVoz = new Map();
let perguntas = [], ativa, filtro = "todas", sessao;
let voz = { pronto: false, mensagem: "Consultando o modelo local…" };
let falhaRascunho = false;

const normalizar = valor => valor.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
const baseRascunho = "jurtl3-central-";
const respondida = id => Boolean(estados.get(id)?.salvo?.texto.trim());

function rascunho(id, estado) {
  try {
    if (estado.texto === estado.salvo.texto) localStorage.removeItem(baseRascunho + id);
    else localStorage.setItem(baseRascunho + id, JSON.stringify({ texto: estado.texto, revisao: estado.salvo.revisao }));
  } catch {
    falhaRascunho = true;
  }
}

function recuperar(id) {
  try {
    const guardado = JSON.parse(localStorage.getItem(baseRascunho + id));
    return typeof guardado?.texto === "string" && typeof guardado?.revisao === "string" ? guardado : null;
  } catch {
    return null;
  }
}

function status() {
  if (!ativa) return;
  const estado = estados.get(ativa.id);
  const erro = estado.erro || (estado.salvo.indisponivel ? "Nota indisponível. Seu texto fica em rascunho." : "");
  $("estado-salvo").textContent = erro || (estado.conflito ? "Revisão necessária."
    : estado.enviando ? "Salvando…"
      : estado.texto !== estado.salvo.texto ? "Rascunho local."
        : estado.salvo.texto.trim() ? "Salvo no Markdown." : "Aguardando resposta.");
  if (falhaRascunho && (erro || estado.texto !== estado.salvo.texto)) {
    $("estado-salvo").textContent += " A recuperação do navegador não está disponível.";
  }
  $("tentar").hidden = !erro || Boolean(estado.conflito) || estado.enviando;
  $("conflito").hidden = !estado.conflito;
  $("texto-conflito").textContent = estado.conflito?.texto || "A versão salva está vazia.";
  $("progresso").textContent = perguntas.filter(p => respondida(p.id)).length + " de " + perguntas.length + " respondidas";
  $("proxima").disabled = !perguntas.some(p => p.id !== ativa.id && !respondida(p.id));
}

async function salvar(id) {
  const estado = estados.get(id);
  clearTimeout(estado.timer);
  if (estado.enviando || estado.conflito || (estado.texto === estado.salvo.texto && !estado.salvo.indisponivel)) return;
  estado.enviando = true;
  estado.erro = "";
  const texto = estado.texto;
  status();
  try {
    const resposta = await fetch("/api/respostas/" + id, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texto, revisao: estado.salvo.revisao }),
    });
    const dados = await resposta.json();
    if (resposta.status === 409 && dados.atual) estado.conflito = dados.atual;
    else if (!resposta.ok) throw new Error(dados.erro);
    else {
      estado.salvo = dados;
      rascunho(id, estado);
      renderizarIndice();
    }
  } catch (erro) {
    estado.erro = "Falha ao salvar. " + erro.message;
  } finally {
    estado.enviando = false;
    status();
  }
  if (!estado.conflito && !estado.erro && texto !== estado.texto) void salvar(id);
}

function atualizarTexto(id, texto) {
  const estado = estados.get(id);
  estado.texto = texto;
  estado.erro = "";
  rascunho(id, estado);
  clearTimeout(estado.timer);
  estado.timer = setTimeout(() => void salvar(id), 650);
  status();
}

function escolher(pergunta, focus = false) {
  if (semelhante(pergunta, ativa)) return;
  if (sessao && sessao.id !== pergunta.id) void encerrar(sessao);
  if (ativa) void salvar(ativa.id);
  ativa = pergunta;
  abertos.add(pergunta.area);
  abertos.add(pergunta.area + "|" + pergunta.topico);
  history.replaceState(null, "", "#" + pergunta.id);
  $("vazio").hidden = true;
  $("pergunta").hidden = false;
  $("trilha").textContent = pergunta.area + " / " + pergunta.topico;
  $("pergunta-titulo").textContent = pergunta.pergunta;
  $("fonte").href = "/" + pergunta.fonte;
  $("resposta").value = estados.get(pergunta.id).texto;
  renderizarIndice();
  status();
  statusVoz();
  if (focus) $("resposta").focus();
}

function semelhante(a, b) {
  return a?.id === b?.id;
}

function detalhes(titulo, chave, classe, abrir, automatico, contador) {
  const grupo = document.createElement("details");
  grupo.className = classe;
  grupo.open = abrir;
  const resumo = document.createElement("summary");
  resumo.append(titulo);
  if (contador) {
    const total = document.createElement("small");
    total.textContent = contador;
    resumo.append(total);
  }
  grupo.append(resumo);
  if (!automatico) grupo.addEventListener("toggle", () => grupo.open ? abertos.add(chave) : abertos.delete(chave));
  return grupo;
}

function renderizarIndice() {
  const busca = normalizar($("busca").value);
  const automatico = Boolean(busca) || filtro !== "todas";
  const encontrou = perguntas.filter(p => {
    if (filtro === "pendentes" && respondida(p.id) || filtro === "respondidas" && !respondida(p.id)) return false;
    return normalizar(p.pergunta + " " + p.topico + " " + p.area).includes(busca);
  });
  const indice = $("indice");
  const focada = document.activeElement?.dataset.pergunta;
  const rolagem = indice.scrollTop;
  indice.replaceChildren();
  if (!encontrou.length) {
    const vazio = document.createElement("p");
    vazio.className = "sem-resultados";
    vazio.textContent = "Nenhuma pergunta nesse filtro.";
    indice.append(vazio);
    return;
  }
  for (const area of new Set(encontrou.map(p => p.area))) {
    const todas = perguntas.filter(p => p.area === area);
    const grupo = detalhes(area, area, "area", abertos.has(area) || automatico, automatico,
      todas.filter(p => respondida(p.id)).length + "/" + todas.length);
    const visiveis = encontrou.filter(p => p.area === area);
    for (const topico of new Set(visiveis.map(p => p.topico))) {
      const chave = area + "|" + topico;
      const parte = detalhes(topico, chave, "topico", abertos.has(chave) || automatico, automatico);
      for (const pergunta of visiveis.filter(p => p.topico === topico)) {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "pergunta-link";
        botao.dataset.pergunta = pergunta.id;
        botao.textContent = (respondida(pergunta.id) ? "✓ " : "") + pergunta.pergunta;
        if (semelhante(pergunta, ativa)) botao.setAttribute("aria-current", "true");
        botao.addEventListener("click", () => escolher(pergunta));
        parte.append(botao);
      }
      grupo.append(parte);
    }
    indice.append(grupo);
  }
  if (focada) indice.querySelector('[data-pergunta="' + focada + '"]')?.focus({ preventScroll: true });
  indice.scrollTop = rolagem;
}

function statusVoz() {
  if (!ativa) return;
  const atual = sessao?.id === ativa.id ? sessao : null;
  const botao = $("microfone");
  botao.disabled = !voz.pronto || Boolean(sessao && (!atual || atual.parando || !atual.captura));
  botao.textContent = atual?.parando ? "Finalizando…" : atual?.captura ? "Parar ditado" : atual ? "Abrindo microfone…" : "Ditado local";
  botao.setAttribute("aria-pressed", Boolean(atual?.captura && !atual.parando));
  $("estado-voz").textContent = mensagensVoz.get(ativa.id) || (voz.pronto ? "" : voz.mensagem);
}

async function encerrar(objeto) {
  objeto.parando = true;
  statusVoz();
  if (!objeto.captura) return;
  try {
    await objeto.captura.parar();
  } catch (erro) {
    mensagensVoz.set(objeto.id, erro.message);
  } finally {
    if (sessao === objeto) sessao = null;
    await salvar(objeto.id);
    statusVoz();
  }
}

async function microfone() {
  if (!ativa) return;
  if (sessao) return encerrar(sessao);
  const objeto = { id: ativa.id, captura: null, parando: false, ultimoTrecho: null };
  sessao = objeto;
  mensagensVoz.set(objeto.id, "Solicitando acesso ao microfone…");
  statusVoz();
  try {
    objeto.captura = await abrirMicrofone({
      aoTrecho(texto, corteAnterior) {
        const estado = estados.get(objeto.id);
        const anterior = estado.texto;
        const total = juntarTrechoDitado(anterior, texto, anterior === objeto.ultimoTrecho, corteAnterior).slice(0, 20000);
        objeto.ultimoTrecho = total;
        if (ativa.id === objeto.id) {
          const editor = $("resposta");
          const noFim = editor.selectionStart === anterior.length && editor.selectionEnd === anterior.length;
          const de = editor.selectionStart, ate = editor.selectionEnd;
          editor.value = total;
          if (!noFim) editor.setSelectionRange(de, ate);
        }
        atualizarTexto(objeto.id, total);
        if (total.length >= 20000 && !objeto.parando) {
          mensagensVoz.set(objeto.id, "Limite de 20 mil caracteres atingido.");
          void encerrar(objeto);
        }
      },
      aoEstado(texto) {
        mensagensVoz.set(objeto.id, texto);
        statusVoz();
        if (texto.startsWith("A transcrição ficou atrás")) void encerrar(objeto);
      },
    });
    if (objeto.parando) return encerrar(objeto);
    mensagensVoz.set(objeto.id, "Ouvindo · transcrição local em português");
  } catch (erro) {
    sessao = null;
    mensagensVoz.set(objeto.id, erro.message);
  }
  statusVoz();
}

async function buscarVoz() {
  try {
    const resposta = await fetch("/api/voz");
    if (!resposta.ok) throw new Error("Modo local indisponível.");
    voz = await resposta.json();
    if (!voz.pronto && voz.mensagem.startsWith("Preparando")) setTimeout(buscarVoz, 1200);
  } catch (erro) {
    voz = { pronto: false, mensagem: erro.message };
  }
  statusVoz();
}

$("resposta").addEventListener("input", evento => atualizarTexto(ativa.id, evento.target.value));
$("resposta").addEventListener("blur", () => { if (ativa) void salvar(ativa.id); });
$("busca").addEventListener("input", renderizarIndice);
for (const botao of document.querySelectorAll("[data-filtro]")) {
  botao.addEventListener("click", () => {
    filtro = botao.dataset.filtro;
    for (const item of document.querySelectorAll("[data-filtro]")) item.setAttribute("aria-pressed", item === botao);
    renderizarIndice();
  });
}
$("microfone").addEventListener("click", microfone);
$("tentar").addEventListener("click", () => salvar(ativa.id));
$("proxima").addEventListener("click", () => {
  const posicao = perguntas.indexOf(ativa);
  const restantes = [...perguntas.slice(posicao + 1), ...perguntas.slice(0, posicao)].filter(p => !respondida(p.id));
  const destino = restantes.find(p => p.area === ativa.area) ?? restantes[0];
  if (destino) escolher(destino, true);
});
$("usar-salva").addEventListener("click", () => {
  const estado = estados.get(ativa.id);
  estado.salvo = estado.conflito;
  estado.conflito = null;
  $("resposta").value = estado.salvo.texto;
  atualizarTexto(ativa.id, estado.salvo.texto);
  renderizarIndice();
});
$("usar-rascunho").addEventListener("click", () => {
  const estado = estados.get(ativa.id);
  estado.salvo = estado.conflito;
  estado.conflito = null;
  rascunho(ativa.id, estado);
  void salvar(ativa.id);
});

try {
  const resposta = await fetch("/api/central");
  if (!resposta.ok) throw new Error("Central indisponível.");
  const dados = await resposta.json();
  perguntas = dados.perguntas;
  for (const pergunta of perguntas) {
    const salvo = dados.respostas[pergunta.id];
    const guardado = recuperar(pergunta.id);
    const texto = guardado?.texto ?? salvo.texto;
    const conflito = guardado && guardado.revisao !== salvo.revisao && texto !== salvo.texto ? salvo : null;
    estados.set(pergunta.id, { salvo, texto, conflito, erro: texto !== salvo.texto && !conflito ? "Rascunho recuperado." : "" });
  }
  const preferida = perguntas.find(p => "#" + p.id === location.hash)
    ?? perguntas.find(p => p.area === "Builds e combate" && !respondida(p.id)) ?? perguntas[0];
  if (preferida) escolher(preferida);
  void buscarVoz();
} catch {
  $("vazio").hidden = true;
  $("erro").textContent = "Para editar as notas, inicie a Central com node relatorio-visual/decisoes/servidor.mjs e abra http://127.0.0.1:8177/decisoes/.";
  $("erro").hidden = false;
}
