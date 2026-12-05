"use strict";

const $ = id => document.getElementById(id);
const viewport = $("viewport");
const mundo = $("mundo");
const painel = $("painel");
const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)");
const porId = new Map(topologia.map(no => [no.id, no]));
const elementos = new Map();
const itensDaLista = new Map();
const builds = Object.fromEntries(Object.keys(fichas).map(classe => [classe, criarSimulador(topologia.filter(no => !no.classes || no.classes.includes(classe)))]));
const ramais = new Set();
const estados = { adquirido: "Aprendido", bloqueado: "Bloqueado", excluido: "Excluído", disponivel: "Disponível" };
let classeAtual = "mago";
let selecionado = null;
let origemDaFicha = null;
let prazoDaMensagem;

function el(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

function mensagem(texto) {
  clearTimeout(prazoDaMensagem);
  $("mensagem").textContent = texto;
  prazoDaMensagem = setTimeout(() => { $("mensagem").textContent = ""; }, 4200);
}

function mostrarPainel(aberto) {
  if (!aberto && painel.contains(document.activeElement)) $("painel-toggle").focus();
  if (!aberto) esconderPrevia();
  painel.hidden = !aberto;
  $("layout").classList.toggle("painel-fechado", !aberto);
  $("painel-toggle").setAttribute("aria-expanded", aberto);
}

function fichaDo(id) {
  return conteudoDoNo(classeAtual, porId.get(id));
}

function motivoDo(status) {
  return status.depende ? `Requer ${fichaDo(status.depende).nome}.` : status.motivo;
}

function desenharRotas() {
  mundo.style.width = `${mapa.largura}px`;
  mundo.style.height = `${mapa.altura}px`;
  $("linhas").setAttribute("width", mapa.largura);
  $("linhas").setAttribute("height", mapa.altura);
  for (const rota of rotas) {
    const titulo = el("span", `titulo-rota rota-${rota.cor}`, rota.nome);
    titulo.style.left = `${rota.x}px`;
    titulo.style.top = "1169px";
    $("rotas").append(titulo);
  }
  const base = el("span", "titulo-base", "Talentos iniciais");
  base.style.left = `${mapa.largura / 2}px`;
  base.style.top = `${mapa.base + 74}px`;
  $("rotas").append(base);
}

function desenharConexao(no) {
  const linha = document.createElementNS("http://www.w3.org/2000/svg", "path");
  const pai = porId.get(no.depende);
  const rota = rotas[no.rota].cor;
  linha.setAttribute("class", `conexao rota-${rota}`);
  const origemX = pai?.x ?? no.x;
  const origemY = pai?.y ?? no.y + 39;
  const meio = (origemY + no.y) / 2;
  if (!pai) linha.classList.add("raiz");
  linha.setAttribute("d", `M ${origemX} ${origemY} C ${origemX} ${meio} ${no.x} ${meio} ${no.x} ${no.y}`);
  $("linhas").append(linha);
  return linha;
}

function esconderPrevia() {
  const previa = $("previsao");
  if (previa.hidden) return;
  previa.hidden = true;
  const alvo = viewport.querySelector('[aria-describedby="previsao"]');
  if (alvo) alvo.removeAttribute("aria-describedby");
}

function mostrarPrevia(id, botao) {
  if (arrasto) return;
  esconderPrevia();
  const ficha = fichaDo(id);
  const no = porId.get(id);
  const caixa = $("previsao");
  caixa.replaceChildren(
    el("strong", "", ficha.nome),
    el("span", "", `${tipos[no.tipo]} · ${no.custo} pt · nível ${no.nivel}`),
    el("span", "", ficha.efeito),
  );
  caixa.hidden = false;
  botao.setAttribute("aria-describedby", "previsao");
  const mapa = viewport.getBoundingClientRect();
  const alvo = botao.getBoundingClientRect();
  const x = Math.max(8, Math.min(alvo.right - mapa.left + 12, mapa.width - caixa.offsetWidth - 8));
  const y = Math.max(8, Math.min(alvo.top - mapa.top - 5, mapa.height - caixa.offsetHeight - 8));
  caixa.style.left = `${x}px`;
  caixa.style.top = `${y}px`;
}

function alternarRamal(id, aberto = !ramais.has(id)) {
  if (aberto) ramais.add(id);
  else ramais.delete(id);
  const pai = elementos.get(id);
  const filhos = topologia.filter(no => no.depende === id && no.tipo === "melhoria");
  if (!aberto && filhos.some(no => elementos.get(no.id).botao === document.activeElement)) pai.expansor.focus();
  esconderPrevia();
  for (const filho of filhos) {
    const { grupo, linha } = elementos.get(filho.id);
    grupo.hidden = !aberto;
    linha.style.display = aberto ? "" : "none";
    grupo.classList.toggle("ramal-abrindo", aberto);
  }
  pai.expansor.setAttribute("aria-expanded", aberto);
  atualizarExpansor(id);
}

function atualizarExpansor(id) {
  const expansor = elementos.get(id).expansor;
  if (!expansor) return;
  const aprendido = [0, 1].some(lado => builds[classeAtual].status(`${id}-${lado}`).estado === "adquirido");
  expansor.textContent = ramais.has(id) ? "−" : aprendido ? "✓" : "+";
  expansor.setAttribute("aria-label", `${ramais.has(id) ? "Recolher" : "Expandir"} melhorias: ${fichaDo(id).nome}${aprendido ? ", uma aprendida" : ""}`);
}

function desenharNos() {
  for (const no of topologia) {
    const tipo = no.tipo === "passivo" || no.tipo === "melhoria" ? no.tipo : "ativo";
    const grupo = el("div", `grupo-no ${tipo} rota-${rotas[no.rota].cor}`);
    grupo.classList.toggle("raiz", Boolean(no.raiz));
    grupo.style.left = `${no.x}px`;
    grupo.style.top = `${no.y}px`;
    const botao = el("button", "no");
    const icone = el("span", "icone-no");
    const custo = el("span", "custo", String(no.custo));
    const estado = el("span", "estado-no");
    const rotulo = el("span", "rotulo-no");
    for (const decoracao of [icone, custo, estado, rotulo]) decoracao.setAttribute("aria-hidden", "true");
    botao.append(icone, custo, estado);
    grupo.append(botao, rotulo);
    let expansor;
    if (["combate", "movimento"].includes(no.tipo)) {
      expansor = el("button", "expandir", "+");
      expansor.setAttribute("aria-expanded", "false");
      expansor.addEventListener("click", () => alternarRamal(no.id));
      grupo.append(expansor);
    }
    const linha = desenharConexao(no);
    if (no.tipo === "melhoria") {
      grupo.hidden = true;
      linha.style.display = "none";
    }
    botao.addEventListener("pointerenter", evento => {
      if (evento.pointerType === "mouse") mostrarPrevia(no.id, botao);
    });
    botao.addEventListener("pointerleave", esconderPrevia);
    botao.addEventListener("focus", () => {
      if (!botao.matches(":focus-visible")) return;
      const mapa = viewport.getBoundingClientRect();
      const alvo = botao.getBoundingClientRect();
      if (alvo.left < mapa.left || alvo.right > mapa.right ||
          alvo.top < mapa.top + 54 || alvo.bottom > mapa.bottom - 48) {
        centralizar(no, false, true);
        requestAnimationFrame(() => {
          if (document.activeElement === botao) mostrarPrevia(no.id, botao);
        });
      } else mostrarPrevia(no.id, botao);
    });
    botao.addEventListener("blur", esconderPrevia);
    let ultimoPonteiro = "";
    botao.addEventListener("pointerdown", evento => { ultimoPonteiro = evento.pointerType; });
    botao.addEventListener("click", evento => {
      const compraComMouse = evento.detail > 0 && (evento.pointerType || ultimoPonteiro) === "mouse";
      selecionar(no.id, botao);
      if (compraComMouse) comprar(no.id);
    });
    botao.addEventListener("contextmenu", evento => {
      if (evento.button !== 2 || (evento.pointerType && evento.pointerType !== "mouse")) return;
      evento.preventDefault();
      selecionar(no.id, botao);
      remover(no.id);
    });
    $("nos").append(grupo);
    elementos.set(no.id, { grupo, botao, icone, estado, rotulo, expansor, linha });
  }
}

function atualizarClasse() {
  const ficha = fichas[classeAtual];
  document.body.dataset.classe = classeAtual;
  $("classe-titulo").textContent = ficha.nome;
  $("classe-icone").textContent = ficha.icone;
  $("classe-papel").textContent = ficha.papel;
  for (const botao of document.querySelectorAll(".classes button")) {
    botao.setAttribute("aria-pressed", botao.dataset.classe === classeAtual);
  }
  for (const no of topologia) {
    const visual = elementos.get(no.id);
    const visivel = !no.classes || no.classes.includes(classeAtual);
    visual.grupo.hidden = !visivel || (no.tipo === "melhoria" && !ramais.has(no.depende));
    visual.linha.style.display = visivel && (no.tipo !== "melhoria" || ramais.has(no.depende)) ? "" : "none";
    if (!visivel) continue;
    const dados = fichaDo(no.id);
    visual.icone.textContent = dados.icone;
    visual.rotulo.textContent = dados.estado === "Efeito a definir" ? "A definir" : dados.nome;
    visual.grupo.classList.toggle("pendente", dados.estado === "Efeito a definir");
  }
  atualizarLista();
  atualizarEstado();
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

function atualizarLista() {
  const busca = normalizar($("busca").value);
  const tipo = $("filtro").value;
  const lista = $("lista");
  lista.replaceChildren();
  itensDaLista.clear();
  for (const no of topologia) {
    if (no.classes && !no.classes.includes(classeAtual)) continue;
    const ficha = fichaDo(no.id);
    const mostrar = tipo === "todos" || tipo === no.tipo ||
      (tipo === "ativas" && ["combate", "movimento"].includes(no.tipo));
    if (!mostrar || !normalizar(`${ficha.nome} ${ficha.efeito}`).includes(busca)) continue;
    const item = el("li");
    const botao = el("button");
    const icone = el("span", "lista-icone", ficha.icone);
    icone.setAttribute("aria-hidden", "true");
    const corpo = el("span");
    const meta = el("span", "lista-meta");
    corpo.append(el("span", "lista-nome", ficha.nome), meta);
    botao.append(icone, corpo);
    botao.addEventListener("click", () => {
      selecionar(no.id, botao);
      if (no.tipo === "melhoria" && !ramais.has(no.depende)) alternarRamal(no.depende, true);
      centralizar(no, true);
    });
    item.append(botao);
    lista.append(item);
    itensDaLista.set(no.id, { botao, meta });
  }
  if (!itensDaLista.size) lista.append(el("li", "lista-vazia", "Nenhum nó corresponde à busca e ao filtro."));
  atualizarListaEstado();
}

function atualizarListaEstado() {
  for (const [id, item] of itensDaLista) {
    const no = porId.get(id);
    const { estado } = builds[classeAtual].status(id);
    item.botao.setAttribute("aria-pressed", id === selecionado);
    item.meta.textContent = `Nível ${no.nivel} · ${no.custo} pt · ${estados[estado]}`;
  }
}

function atualizarEstado() {
  const build = builds[classeAtual];
  const resumo = build.resumo();
  $("nivel").textContent = resumo.nivel;
  $("livres").textContent = resumo.livres;
  $("gastos").textContent = `${resumo.gastos} de ${resumo.nivel} ${resumo.gastos === 1 ? "aplicado" : "aplicados"}`;
  $("baixar").disabled = resumo.nivel <= 1;
  $("subir").disabled = resumo.nivel >= 40;
  $("resumo-combate").textContent = `${resumo.combate}/4`;
  $("resumo-movimento").textContent = `${resumo.movimento} aprendida(s), 1 equipada`;
  $("resumo-passivos").textContent = resumo.passivos;
  $("reiniciar").disabled = resumo.gastos === 0;
  for (const no of topologia) {
    if (no.classes && !no.classes.includes(classeAtual)) continue;
    const visual = elementos.get(no.id);
    const { estado, caminhoAberto } = build.status(no.id);
    visual.botao.dataset.estado = estado;
    visual.grupo.classList.toggle("caminho-aberto", Boolean(caminhoAberto));
    visual.linha.classList.toggle("caminho-aberto", Boolean(caminhoAberto));
    visual.botao.setAttribute("aria-pressed", no.id === selecionado);
    visual.botao.setAttribute("aria-label", `${fichaDo(no.id).nome}, ${tipos[no.tipo]}, ${no.custo} pt, ${estados[estado]}`);
    visual.estado.textContent = { adquirido: "✓", bloqueado: "·", excluido: "×", disponivel: "" }[estado];
    visual.linha.classList.toggle("adquirido", estado === "adquirido");
    atualizarExpansor(no.id);
  }
  atualizarListaEstado();
  atualizarFicha();
}

function selecionar(id, origem) {
  esconderPrevia();
  selecionado = id;
  origemDaFicha = origem;
  mostrarPainel(true);
  atualizarEstado();
}

function atualizarFicha() {
  $("ficha").hidden = !selecionado;
  if (!selecionado) return;
  const id = selecionado;
  const no = porId.get(id);
  const ficha = fichaDo(id);
  const status = builds[classeAtual].status(id);
  $("ficha-titulo").textContent = ficha.nome;
  $("ficha-tipo").textContent = `${tipos[no.tipo]} · ${ficha.estado}`;
  $("ficha-efeito").textContent = ficha.efeito;
  $("ficha-condicao").textContent = motivoDo(status);
  const dados = [["Nível mínimo", no.nivel], ["Custo", `${no.custo} pt`], ["Caminho", rotas[no.rota].nome]];
  if (no.depende) dados.push(["Requisito", fichaDo(no.depende).nome]);
  if (no.grupo) dados.push(["Limite", no.tipo === "combate" ? "4 na build" : no.tipo === "movimento" ? "aprende as opções, equipa 1 no X" : "1 alternativa"]);
  if (["combate", "movimento"].includes(no.tipo)) {
    dados.push(["Mana", ficha.mana ?? "A definir"], ["Recarga", ficha.recarga ?? "A definir"]);
    dados.push(["Melhorias", `${fichaDo(`${id}-0`).nome} ou ${fichaDo(`${id}-1`).nome}`]);
  }
  $("ficha-dados").replaceChildren(...dados.map(([chave, valor]) => {
    const item = el("div");
    item.append(el("dt", "", chave), el("dd", "", String(valor)));
    return item;
  }));
  const referencias = [...new Map([...ficha.fontes, fontes.sistema].map(fonte => [fonte[1], fonte])).values()];
  $("ficha-fontes").replaceChildren(...referencias.map(([titulo, caminho]) => {
    const link = el("a", "", titulo);
    link.href = caminho;
    link.title = caminho;
    return link;
  }));
  $("comprar").disabled = status.estado !== "disponivel";
  $("remover").disabled = status.estado !== "adquirido";
}

function animar(elemento, classe) {
  elemento.classList.remove(classe);
  if (movimentoReduzido.matches) return;
  requestAnimationFrame(() => requestAnimationFrame(() => elemento.classList.add(classe)));
}

function comprar(id) {
  const resultado = builds[classeAtual].comprar(id);
  if (!resultado.comprou) {
    mensagem(motivoDo(resultado));
    return;
  }
  atualizarEstado();
  const visual = elementos.get(id);
  animar(visual.botao, "pulso");
  animar(visual.linha, "pulso");
  mensagem(`${fichaDo(id).nome} aprendido · −${porId.get(id).custo} pt`);
}

function anunciarRemocoes(removidos, mensagemInicial = "") {
  atualizarEstado();
  if (!removidos.length) return;
  const devolvidos = removidos.reduce((total, id) => {
    const visual = elementos.get(id);
    visual.linha.classList.remove("pulso");
    visual.botao.classList.remove("pulso");
    animar(visual.botao, "retorno");
    return total + porId.get(id).custo;
  }, 0);
  const nomes = removidos.slice(0, 3).map(id => fichaDo(id).nome).join(", ");
  const extras = removidos.length > 3 ? ` e mais ${removidos.length - 3}` : "";
  mensagem(`${mensagemInicial}${nomes}${extras} · ${devolvidos} pt reembolsados`);
}

function remover(id) {
  const removidos = builds[classeAtual].remover(id);
  if (!removidos.length) {
    mensagem("Este nó ainda não foi aprendido.");
    return;
  }
  anunciarRemocoes(removidos);
}

const camera = { x: 0, y: 0, escala: 1 };
let destino = { ...camera };
let quadro = 0;
let tempoAnterior = 0;
let arrasto = null;

function limitar(valor, min, max) {
  return Math.min(max, Math.max(min, valor));
}

function desenharCamera(tempo) {
  const passos = tempoAnterior ? Math.min(40, tempo - tempoAnterior) : 16;
  tempoAnterior = tempo;
  const direto = arrasto || movimentoReduzido.matches;
  const fator = direto ? 1 : 1 - Math.exp(-passos / 50);
  let pendente = false;
  for (const chave of ["x", "y", "escala"]) {
    const diferenca = destino[chave] - camera[chave];
    const tolerancia = chave === "escala" ? .0008 : .25;
    if (Math.abs(diferenca) <= tolerancia || direto) camera[chave] = destino[chave];
    else {
      camera[chave] += diferenca * fator;
      pendente = true;
    }
  }
  mundo.style.transform = `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.escala})`;
  const porcentagem = `${Math.round(camera.escala * 100)}%`;
  if ($("zoom").textContent !== porcentagem) $("zoom").textContent = porcentagem;
  quadro = pendente ? requestAnimationFrame(desenharCamera) : 0;
  if (!quadro) tempoAnterior = 0;
}

function moverCamera(x, y, escala = destino.escala, imediato = false) {
  esconderPrevia();
  const margem = Math.min(100, viewport.clientWidth / 3);
  destino = {
    x: limitar(x, margem - mapa.largura * escala, viewport.clientWidth - margem),
    y: limitar(y, 70 - mapa.altura * escala, viewport.clientHeight - 70),
    escala,
  };
  if (imediato) Object.assign(camera, destino);
  if (!quadro) quadro = requestAnimationFrame(desenharCamera);
}

function alterarZoom(fator, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
  const escala = limitar(destino.escala * fator, .15, 2.2);
  const proporcao = escala / destino.escala;
  moverCamera(x - (x - destino.x) * proporcao, y - (y - destino.y) * proporcao, escala);
}

function inicio(imediato = false) {
  const escala = limitar(Math.min((viewport.clientWidth - 24) / 1130, (viewport.clientHeight - 90) / 415), .38, 1.18);
  const centro = viewport.clientWidth < 600 ? 840 : mapa.largura / 2;
  const espacoBase = viewport.clientWidth < 600 ? 105 : 178;
  moverCamera(viewport.clientWidth / 2 - centro * escala, viewport.clientHeight - espacoBase - mapa.base * escala, escala, imediato);
}

function enquadrar() {
  const escala = limitar(Math.min((viewport.clientWidth - 20) / mapa.largura, (viewport.clientHeight - 110) / 1190), .15, 1.12);
  moverCamera((viewport.clientWidth - mapa.largura * escala) / 2, 54 - 220 * escala, escala);
}

function centralizar(no, ampliar = false, imediato = false) {
  const escalaMinima = viewport.clientWidth < 600 ? .72 : .86;
  const escala = ampliar ? Math.max(escalaMinima, destino.escala) : destino.escala;
  moverCamera(viewport.clientWidth / 2 - no.x * escala, viewport.clientHeight / 2 - no.y * escala, escala, imediato);
}

function configurarCamera() {
  viewport.addEventListener("pointerdown", evento => {
    if (evento.button !== 0 || evento.target.closest("button, .legenda, .camera, #instrucoes")) return;
    moverCamera(camera.x, camera.y, camera.escala, true);
    arrasto = { id: evento.pointerId, x: evento.clientX, y: evento.clientY, baseX: camera.x, baseY: camera.y };
    viewport.setPointerCapture(evento.pointerId);
    viewport.classList.add("arrastando");
  });
  viewport.addEventListener("pointermove", evento => {
    if (arrasto?.id !== evento.pointerId) return;
    moverCamera(arrasto.baseX + evento.clientX - arrasto.x, arrasto.baseY + evento.clientY - arrasto.y, camera.escala);
  });
  for (const tipo of ["pointerup", "pointercancel", "lostpointercapture"]) {
    viewport.addEventListener(tipo, evento => {
      if (arrasto?.id !== evento.pointerId) return;
      Object.assign(camera, destino);
      arrasto = null;
      viewport.classList.remove("arrastando");
    });
  }
  viewport.addEventListener("wheel", evento => {
    if (evento.target.closest(".mapa-topo, .mapa-base")) return;
    evento.preventDefault();
    const retangulo = viewport.getBoundingClientRect();
    const unidade = [1, 16, viewport.clientHeight][evento.deltaMode] ?? 1;
    alterarZoom(Math.exp(-limitar(evento.deltaY * unidade, -150, 150) * .0024),
      evento.clientX - retangulo.left, evento.clientY - retangulo.top);
  }, { passive: false });
  viewport.addEventListener("keydown", evento => {
    if (evento.target !== viewport) return;
    const passos = { ArrowLeft: [65, 0], ArrowRight: [-65, 0], ArrowUp: [0, 65], ArrowDown: [0, -65] };
    const passo = passos[evento.key];
    if (!passo) return;
    evento.preventDefault();
    moverCamera(destino.x + passo[0], destino.y + passo[1]);
  });
  $("afastar").addEventListener("click", () => alterarZoom(1 / 1.23));
  $("aproximar").addEventListener("click", () => alterarZoom(1.23));
  $("inicio").addEventListener("click", () => inicio());
  $("enquadrar").addEventListener("click", enquadrar);
}

function configurarControles() {
  for (const botao of document.querySelectorAll(".classes button")) {
    botao.addEventListener("click", () => {
      if (classeAtual === botao.dataset.classe) return;
      esconderPrevia();
      classeAtual = botao.dataset.classe;
      selecionado = null;
      origemDaFicha = null;
      clearTimeout(prazoDaMensagem);
      $("mensagem").textContent = "";
      atualizarClasse();
    });
  }
  $("painel-toggle").addEventListener("click", () => mostrarPainel(painel.hidden));
  $("ficha-fechar").addEventListener("click", () => {
    selecionado = null;
    atualizarEstado();
    if (origemDaFicha?.isConnected && origemDaFicha.getClientRects().length) origemDaFicha.focus();
    else $("busca").focus();
  });
  $("busca").addEventListener("input", atualizarLista);
  $("filtro").addEventListener("change", atualizarLista);
  $("comprar").addEventListener("click", () => {
    comprar(selecionado);
    if (!$("remover").disabled) $("remover").focus();
  });
  $("remover").addEventListener("click", () => {
    remover(selecionado);
    if (!$("comprar").disabled) $("comprar").focus();
    else $("ficha-fechar").focus();
  });
  $("reiniciar").addEventListener("click", () => {
    anunciarRemocoes(builds[classeAtual].reiniciar(), "Build reiniciada. ");
    $("busca").focus();
  });
  for (const [id, delta] of [["baixar", -1], ["subir", 1]]) {
    $(id).addEventListener("click", () => {
      const removidos = builds[classeAtual].ajustarNivel(delta);
      anunciarRemocoes(removidos, `Nível ${builds[classeAtual].resumo().nivel}. `);
      if ($(id).disabled) $(delta > 0 ? "baixar" : "subir").focus();
    });
  }
  document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") esconderPrevia();
  });
}

try {
  validarCatalogo(topologia, Object.keys(fichas));
  desenharRotas();
  desenharNos();
  configurarControles();
  configurarCamera();
  atualizarClasse();
  $("layout").hidden = false;
  mostrarPainel(false);
  inicio(true);
} catch (erro) {
  $("erro").textContent = `Não foi possível abrir o catálogo da árvore. ${erro.message}`;
  $("erro").hidden = false;
  console.error(erro);
}
