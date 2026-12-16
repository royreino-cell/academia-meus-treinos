"use strict";
const KEY = "academia-meus-treinos-v1";

/* ---------- catálogo: músculos, aparelhos e dicas ---------- */
const MUSCLES = {
  peito:{nome:"Peito",view:"frente",aparelhos:["Supino máquina","Peck deck (voador)","Crossover","Supino inclinado máquina"],livres:["Supino reto com barra","Supino com halteres","Flexão de braço"],series:"3–4 séries de 8–12 repetições",dica:"Junte as escápulas, peito aberto e empurre sem tirar os ombros do banco.",erro:"Descer a barra até o pescoço ou deixar os cotovelos muito abertos."},
  ombros:{nome:"Ombros",view:"frente",aparelhos:["Desenvolvimento máquina","Elevação lateral máquina","Crucifixo inverso (peck deck invertido)"],livres:["Desenvolvimento com halteres","Elevação lateral","Elevação frontal"],series:"3 séries de 10–15 repetições",dica:"Suba até a altura dos ombros, cotovelos levemente flexionados e sem balançar o tronco.",erro:"Usar peso demais e roubar com as costas e as pernas."},
  biceps:{nome:"Bíceps",view:"frente",aparelhos:["Rosca máquina","Rosca no cabo (polia baixa)","Banco Scott máquina"],livres:["Rosca direta","Rosca martelo","Rosca alternada com halteres"],series:"3 séries de 10–12 repetições",dica:"Cotovelos colados ao corpo e desça devagar, esticando bem o braço.",erro:"Balançar o corpo para levantar o peso."},
  triceps:{nome:"Tríceps",view:"costas",aparelhos:["Tríceps pulley (corda)","Tríceps máquina","Mergulho assistido"],livres:["Tríceps testa","Tríceps francês","Mergulho entre bancos"],series:"3 séries de 10–12 repetições",dica:"Cotovelos parados ao lado do corpo; só o antebraço se mexe.",erro:"Abrir os cotovelos e empurrar com os ombros."},
  antebraco:{nome:"Antebraço",view:"frente",aparelhos:["Rosca no cabo com pegada invertida"],livres:["Rosca inversa","Rosca de punho","Segurar halteres pesados (farmer walk)"],series:"2–3 séries de 12–15 repetições",dica:"Movimento curto e controlado, sem dobrar o cotovelo junto.",erro:"Usar impulso e deixar o punho cair no fim da série."},
  abdomen:{nome:"Abdômen",view:"frente",aparelhos:["Abdominal máquina","Abdominal no cabo (polia alta)","Cadeira romana"],livres:["Abdominal supra","Prancha","Elevação de pernas"],series:"3 séries de 12–20 repetições ou 30–45s de prancha",dica:"Expire ao contrair e enrole o tronco, sem puxar o pescoço com as mãos.",erro:"Fazer rápido demais usando o impulso das pernas."},
  costas:{nome:"Costas / dorsais",view:"costas",aparelhos:["Puxada alta","Remada máquina","Remada baixa no cabo","Pulldown máquina"],livres:["Barra fixa","Remada curvada","Remada unilateral com halter"],series:"3–4 séries de 8–12 repetições",dica:"Puxe com os cotovelos para trás e aperte as escápulas no final.",erro:"Puxar só com os braços e arredondar as costas."},
  trapezio:{nome:"Trapézio",view:"costas",aparelhos:["Encolhimento no smith","Remada alta no cabo"],livres:["Encolhimento com halteres","Remada alta com barra"],series:"3 séries de 12–15 repetições",dica:"Suba os ombros em direção às orelhas e segure 1 segundo no topo.",erro:"Girar os ombros em círculo durante o movimento."},
  lombar:{nome:"Lombar",view:"costas",aparelhos:["Banco extensor (hiperextensão)","Máquina de extensão lombar"],livres:["Levantamento terra","Stiff","Superman no solo"],series:"2–3 séries de 10–15 repetições, carga leve a moderada",dica:"Coluna neutra o tempo todo; o movimento vem do quadril, não de dobrar as costas.",erro:"Arredondar a lombar com carga pesada. Se doer, pare e procure orientação."},
  gluteos:{nome:"Glúteos",view:"costas",aparelhos:["Elevação pélvica máquina","Glúteo no cabo (coice)","Cadeira abdutora","Leg press com pés altos"],livres:["Elevação pélvica","Agachamento livre","Afundo","Stiff"],series:"3–4 séries de 10–12 repetições",dica:"Aperte o glúteo no topo por 1 segundo e empurre pelo calcanhar.",erro:"Arquear a lombar para terminar o movimento."},
  quadriceps:{nome:"Quadríceps (frente da coxa)",view:"frente",aparelhos:["Leg press","Cadeira extensora","Hack machine","Agachamento no smith"],livres:["Agachamento livre","Afundo","Agachamento búlgaro"],series:"3–4 séries de 8–12 repetições",dica:"Joelhos na direção dos pés e desça até onde mantém o tronco firme.",erro:"Deixar os joelhos caírem para dentro."},
  posteriores:{nome:"Posteriores de coxa",view:"costas",aparelhos:["Mesa flexora","Cadeira flexora","Flexora em pé"],livres:["Stiff","Levantamento terra romeno","Elevação pélvica"],series:"3 séries de 10–12 repetições",dica:"Quadril para trás, joelhos quase esticados e costas retas no stiff.",erro:"Dobrar demais os joelhos e transformar em agachamento."},
  panturrilhas:{nome:"Panturrilhas",view:"costas",aparelhos:["Panturrilha máquina em pé","Panturrilha sentado","Panturrilha no leg press"],livres:["Panturrilha em pé","Panturrilha unilateral no degrau"],series:"4 séries de 12–20 repetições",dica:"Desça bem o calcanhar, suba na ponta do pé e segure 1 segundo.",erro:"Fazer rápido, quicando, sem amplitude."},
  adutores:{nome:"Adutores (parte interna da coxa)",view:"frente",aparelhos:["Cadeira adutora","Adutor no cabo"],livres:["Agachamento sumô","Afundo lateral"],series:"2–3 séries de 12–15 repetições",dica:"Movimento controlado, sem fechar as pernas com impulso.",erro:"Usar carga alta demais e sentir a virilha pinçar."},
  abdutores:{nome:"Abdutores (parte externa do quadril)",view:"frente",aparelhos:["Cadeira abdutora","Abdução no cabo"],livres:["Elevação lateral de perna","Caminhada lateral com elástico"],series:"2–3 séries de 12–15 repetições",dica:"Tronco firme, sem inclinar para o lado ao abrir a perna.",erro:"Girar o pé para fora e roubar com o tronco."}
};
const MUSCLE_ORDER = Object.keys(MUSCLES);
const CATALOG = {};
for (const k of MUSCLE_ORDER) CATALOG[k] = [...MUSCLES[k].aparelhos, ...MUSCLES[k].livres];
const LIBRARY = [...new Set(MUSCLE_ORDER.flatMap((k) => CATALOG[k]).concat(
  ["Supino reto","Supino inclinado","Crucifixo","Remada baixa","Barra fixa","Levantamento terra","Agachamento livre","Desenvolvimento","Mergulho","Prancha"]))];

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const ex = (name, sets, reps) => ({ id: uid(), name, sets, reps, weight: 0 });
function seed() {
  return {
    templates: [
      { id: uid(), name: "Treino A — Peito, ombros e tríceps", exercises: [ex("Supino máquina",4,10),ex("Peck deck (voador)",3,12),ex("Desenvolvimento máquina",3,10),ex("Elevação lateral",3,12),ex("Tríceps pulley (corda)",3,12)] },
      { id: uid(), name: "Treino B — Costas e bíceps", exercises: [ex("Puxada alta",4,10),ex("Remada máquina",3,10),ex("Remada baixa no cabo",3,12),ex("Rosca direta",3,10),ex("Rosca martelo",3,12)] },
      { id: uid(), name: "Treino C — Pernas e abdômen", exercises: [ex("Leg press",4,10),ex("Cadeira extensora",3,12),ex("Mesa flexora",3,12),ex("Panturrilha máquina em pé",4,15),ex("Abdominal máquina",3,15)] }
    ],
    sessions: [], bodyWeights: [], customExercises: [], rest: 90, active: null
  };
}
let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { db = seed(); }
if (!db.templates) db = seed();
const save = () => localStorage.setItem(KEY, JSON.stringify(db));
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtKg = (n) => (Number(n) || 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 });
const allExercises = () => [...new Set([...LIBRARY, ...db.customExercises])].sort((a,b)=>a.localeCompare(b,"pt-BR"));
const clampWeight = (n) => Math.max(0, Math.round((Number(n) || 0) * 2) / 2);
const sliderMax = (w) => Math.max(200, Math.ceil((Number(w) || 0) / 50) * 50);

function lastWeight(name) {
  for (let i = db.sessions.length - 1; i >= 0; i--) {
    const e = db.sessions[i].exercises.find((x) => x.name === name);
    if (e) { const done = e.sets.filter((s) => s.done && s.weight > 0); if (done.length) return Math.max(...done.map((s) => s.weight)); }
  }
  return 0;
}
function records() {
  const map = {};
  for (const s of db.sessions) for (const e of s.exercises) for (const st of e.sets) {
    if (!st.done) continue;
    const r = map[e.name] || (map[e.name] = { name: e.name, max: 0, volume: 0, times: 0, last: 0, lastDate: "" });
    r.max = Math.max(r.max, st.weight || 0); r.volume += (st.weight || 0) * (st.reps || 0);
    r.last = st.weight || r.last; r.lastDate = s.date;
  }
  for (const s of db.sessions) for (const e of s.exercises) if (map[e.name]) map[e.name].times++;
  return Object.values(map).sort((a,b)=>b.max-a.max);
}

/* ---------- navegação ---------- */
document.querySelectorAll("nav button").forEach((b) => b.addEventListener("click", () => showTab(b.dataset.tab)));
function showTab(name) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.id === "tab-" + name));
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  render();
}

/* ---------- corpo: imagem clicável + dicas (6 grupos) ---------- */
const BODY_IMG = "data:image/jpeg;base64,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";
const GROUPS = {
  peito:{nome:"Peito",aparelhos:["Supino máquina","Peck deck (voador)","Crossover","Supino inclinado máquina"],livres:["Supino reto com barra","Supino com halteres","Flexão de braço"],series:"3–4 séries de 8–12 repetições",dica:"Junte as escápulas, peito aberto e empurre sem tirar os ombros do banco.",erro:"Descer a barra até o pescoço ou deixar os cotovelos muito abertos.",
    zonas:[[33,19,34,11]]},
  costas:{nome:"Costas",aparelhos:["Puxada alta","Remada máquina","Remada baixa no cabo","Encolhimento no smith"],livres:["Barra fixa","Remada curvada","Remada unilateral com halter","Encolhimento com halteres"],series:"3–4 séries de 8–12 repetições",dica:"Puxe com os cotovelos para trás e aperte as escápulas no final. A foto é de frente, então selecione Costas pelo botão abaixo.",erro:"Puxar só com os braços e arredondar as costas.",
    zonas:[]},
  ombros:{nome:"Ombros",aparelhos:["Desenvolvimento máquina","Elevação lateral máquina","Crucifixo inverso (peck deck invertido)"],livres:["Desenvolvimento com halteres","Elevação lateral","Elevação frontal"],series:"3 séries de 10–15 repetições",dica:"Suba até a altura dos ombros, cotovelos levemente flexionados e sem balançar o tronco.",erro:"Usar peso demais e roubar com as costas e as pernas.",
    zonas:[[24,18,15,10],[61,18,15,10]]},
  bracos:{nome:"Bíceps e tríceps",aparelhos:["Rosca máquina","Rosca no cabo (polia baixa)","Tríceps pulley (corda)","Tríceps máquina"],livres:["Rosca direta","Rosca martelo","Tríceps testa","Mergulho entre bancos"],series:"3 séries de 10–12 repetições de cada",dica:"Bíceps: cotovelos colados ao corpo e desça devagar. Tríceps: cotovelos parados, só o antebraço se mexe.",erro:"Balançar o corpo na rosca ou abrir os cotovelos no tríceps.",
    zonas:[[20,27,13,18],[67,27,13,18]]},
  pernas:{nome:"Pernas e Panturrilhas",aparelhos:["Leg press","Cadeira extensora","Mesa flexora","Elevação pélvica máquina","Panturrilha máquina em pé"],livres:["Agachamento livre","Afundo","Stiff","Panturrilha em pé"],series:"3–4 séries de 8–12 repetições; panturrilha 4×12–20",dica:"Joelhos na direção dos pés, empurre pelo calcanhar e aperte o glúteo no topo. Na panturrilha, desça bem o calcanhar e segure 1 segundo em cima.",erro:"Deixar os joelhos caírem para dentro ou fazer a panturrilha quicando, sem amplitude.",
    zonas:[[31,45,17,31],[52,45,17,31],[33,76,14,16],[53,76,14,16]]},
  abdomen:{nome:"Abdômen e lombar",aparelhos:["Abdominal máquina","Abdominal no cabo (polia alta)","Banco extensor (hiperextensão)"],livres:["Abdominal supra","Prancha","Elevação de pernas","Superman no solo"],series:"Abdômen 3×12–20 ou prancha 30–45s; lombar 2–3×10–15 com carga leve",dica:"Expire ao contrair e enrole o tronco, sem puxar o pescoço. Na lombar, coluna neutra: o movimento vem do quadril. A lombar não aparece na foto de frente, selecione pelo botão abaixo.",erro:"Fazer rápido demais com impulso ou arredondar a lombar com carga pesada. Se doer, pare e procure orientação.",
    zonas:[[40,30,20,15]]}
};
const GROUP_ORDER = Object.keys(GROUPS);
let selectedGroup = "peito", bodyMsg = "";
function bodyFigure() {
  const zones = GROUP_ORDER.flatMap((k) => GROUPS[k].zonas.map(([x,y,w,h]) =>
    `<button type="button" class="hotspot${k===selectedGroup?" sel":""}" data-group="${k}" aria-label="${esc(GROUPS[k].nome)}"
      style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button>`)).join("");
  return `<div class="body-figure"><img src="${BODY_IMG}" alt="Persona anatômica de frente. Toque em um músculo ou use os botões dos grupos.">${zones}</div>`;
}
function renderBody() {
  const g = GROUPS[selectedGroup];
  const suggestions = [...g.aparelhos, ...g.livres];
  $("#bodyArea").innerHTML = `
    <h2>Toque no músculo 💪</h2>
    <p class="hint">Toque na região do corpo ou em um dos 6 botões. Costas e lombar não aparecem na foto de frente, então use o botão delas.</p>
    <div class="card body-card">${bodyFigure()}
      <div class="muscle-name">${esc(g.nome)}</div>
    </div>
    <div class="group-grid">${GROUP_ORDER.map((k) =>
      `<button class="chip group-chip ${k===selectedGroup?"sel":""}" data-chip="${k}">${esc(GROUPS[k].nome)}</button>`).join("")}</div>
    <div class="card tip">
      <h3>${esc(g.nome)} — como fortalecer</h3>
      <p><b>🏋️ Aparelhos:</b> ${g.aparelhos.map(esc).join(" · ")}</p>
      <p><b>🤸 Livres:</b> ${g.livres.map(esc).join(" · ")}</p>
      <p><b>🔁 Séries:</b> ${esc(g.series)}</p>
      <p><b>✅ Dica:</b> ${esc(g.dica)}</p>
      <p><b>⚠️ Erro comum:</b> ${esc(g.erro)}</p>
      <label>Exercício para adicionar
        <select id="bodyExSel">${suggestions.map((n) => `<option>${esc(n)}</option>`).join("")}</select></label>
      <label>Adicionar ao treino
        <select id="bodyTplSel">${db.templates.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></label>
      <button id="bodyAddBtn" class="primary big" ${db.templates.length ? "" : "disabled"}>+ Adicionar ao meu plano</button>
      ${bodyMsg ? `<p class="ok">${esc(bodyMsg)}</p>` : ""}
    </div>`;
  const pick = (k) => { selectedGroup = k; bodyMsg = ""; renderBody(); };
  document.querySelectorAll("[data-group]").forEach((b) => b.onclick = () => pick(b.dataset.group));
  document.querySelectorAll("[data-chip]").forEach((b) => b.onclick = () => pick(b.dataset.chip));
  const addBtn = $("#bodyAddBtn");
  if (addBtn) addBtn.onclick = () => {
    const t = db.templates.find((x) => x.id === $("#bodyTplSel").value); if (!t) return;
    const name = $("#bodyExSel").value;
    t.exercises.push(ex(name, 3, 10)); save();
    bodyMsg = `✓ ${name} adicionado ao ${t.name}. Edite séries e reps em Início.`;
    renderBody();
  };
}

/* ---------- início / plano de 3 treinos ---------- */
let editingId = null, editorGroup = "peito";
function renderTemplates() {
  if (editingId && db.templates.some((t) => t.id === editingId)) return renderEditor(editingId);
  editingId = null;
  $("#templateList").innerHTML = db.templates.map((t) => `
    <div class="card">
      <div class="tpl-head"><span class="tpl-name">${esc(t.name)}</span>
      <span><button class="small" data-edit="${t.id}">Editar</button>
      <button class="small danger" data-del-tpl="${t.id}">Excluir</button></span></div>
      ${t.exercises.map((e) => `<div class="ex-row"><span>${esc(e.name)}</span><span class="hint">${e.sets}×${e.reps}${lastWeight(e.name) ? " · última vez " + fmtKg(lastWeight(e.name)) + " kg" : ""}</span></div>`).join("") || '<p class="hint">Sem exercícios ainda. Toque em Editar e escolha os aparelhos.</p>'}
      <button class="primary big" data-start="${t.id}">▶ Iniciar treino</button>
    </div>`).join("") || '<p class="hint">Nenhum treino. Crie o primeiro.</p>';
  const b = $("#activeBanner");
  if (db.active) { b.classList.remove("hidden"); b.innerHTML = `<b>Treino em andamento:</b> ${esc(db.active.name)} <button class="primary small" id="resumeBtn">Continuar</button>`;
    $("#resumeBtn").onclick = () => showTab("treinar"); }
  else b.classList.add("hidden");
  document.querySelectorAll("[data-start]").forEach((x) => x.onclick = () => startWorkout(x.dataset.start));
  document.querySelectorAll("[data-edit]").forEach((x) => x.onclick = () => { editingId = x.dataset.edit; renderTemplates(); });
  document.querySelectorAll("[data-del-tpl]").forEach((x) => x.onclick = () => {
    if (confirm("Excluir este treino? O histórico continua.")) { db.templates = db.templates.filter((t) => t.id !== x.dataset.delTpl); save(); render(); }
  });
}
$("#btnNewTemplate").onclick = () => {
  const name = prompt("Nome do treino:", "Meu treino"); if (!name) return;
  const t = { id: uid(), name, exercises: [] }; db.templates.push(t); save(); editingId = t.id; renderTemplates();
};
function renderEditor(id) {
  const t = db.templates.find((x) => x.id === id); if (!t) return;
  const groupExercises = [...new Set([...(CATALOG[editorGroup] || []), ...db.customExercises])];
  $("#templateList").innerHTML = `<div class="card">
    <label>Nome do treino<input id="tplName" value="${esc(t.name)}"></label>
    <h3>Exercícios do treino</h3>
    <div id="tplExercises">${t.exercises.map((e, i) => `
      <div class="edit-row">
        <div class="edit-name">${i+1}. ${esc(e.name)}</div>
        <div class="row">
          <label class="mini">Séries<input type="number" inputmode="numeric" min="1" value="${e.sets}" data-sets="${i}"></label>
          <label class="mini">Reps<input type="number" inputmode="numeric" min="1" value="${e.reps}" data-reps="${i}"></label>
          <button class="small" data-up="${i}" aria-label="Subir" ${i===0?"disabled":""}>↑</button>
          <button class="small" data-down="${i}" aria-label="Descer" ${i===t.exercises.length-1?"disabled":""}>↓</button>
          <button class="small danger" data-rm-ex="${i}" aria-label="Remover">✕</button>
        </div>
      </div>`).join("") || '<p class="hint">Nenhum exercício. Escolha um grupo muscular abaixo e adicione os aparelhos.</p>'}</div>
    <h3>Adicionar aparelho / exercício</h3>
    <p class="hint">1) Toque no grupo muscular &nbsp; 2) Escolha o aparelho &nbsp; 3) Adicione</p>
    <div class="row wrap chips">${MUSCLE_ORDER.map((k) =>
      `<button class="chip small ${k===editorGroup?"sel":""}" data-group="${k}">${esc(MUSCLES[k].nome.split(" (")[0])}</button>`).join("")}</div>
    <select id="addExSel" aria-label="Aparelho ou exercício">${groupExercises.map((n) => `<option>${esc(n)}</option>`).join("")}</select>
    <button id="addExBtn" class="primary big">+ Adicionar ao treino</button>
    <div class="row"><input id="customEx" placeholder="Outro exercício (digite o nome)">
    <button id="customExBtn">Adicionar</button></div>
    <button id="tplDone" class="primary big">✓ Pronto, salvar plano</button></div>`;
  $("#tplName").onchange = (e) => { t.name = e.target.value.trim() || t.name; save(); };
  document.querySelectorAll("[data-sets]").forEach((i) => i.onchange = () => { t.exercises[+i.dataset.sets].sets = Math.max(1, +i.value || 1); save(); });
  document.querySelectorAll("[data-reps]").forEach((i) => i.onchange = () => { t.exercises[+i.dataset.reps].reps = Math.max(1, +i.value || 1); save(); });
  document.querySelectorAll("[data-rm-ex]").forEach((b) => b.onclick = () => { t.exercises.splice(+b.dataset.rmEx, 1); save(); renderEditor(id); });
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= t.exercises.length) return;
    [t.exercises[i], t.exercises[j]] = [t.exercises[j], t.exercises[i]]; save(); renderEditor(id); };
  document.querySelectorAll("[data-up]").forEach((b) => b.onclick = () => move(+b.dataset.up, -1));
  document.querySelectorAll("[data-down]").forEach((b) => b.onclick = () => move(+b.dataset.down, 1));
  document.querySelectorAll("[data-group]").forEach((b) => b.onclick = () => { editorGroup = b.dataset.group; renderEditor(id); });
  $("#addExBtn").onclick = () => { t.exercises.push(ex($("#addExSel").value, 3, 10)); save(); renderEditor(id); };
  $("#customExBtn").onclick = () => { const n = $("#customEx").value.trim(); if (!n) return;
    if (!allExercises().includes(n)) db.customExercises.push(n);
    t.exercises.push(ex(n, 3, 10)); save(); renderEditor(id); };
  $("#tplDone").onclick = () => { editingId = null; render(); };
}

/* ---------- treino ---------- */
function startWorkout(tplId) {
  const t = db.templates.find((x) => x.id === tplId); if (!t) return;
  if (db.active && !confirm("Já há um treino em andamento. Substituir?")) return;
  db.active = { id: uid(), name: t.name, date: new Date().toISOString().slice(0,10), startedAt: Date.now(),
    exercises: t.exercises.map((e) => ({ name: e.name, sets: Array.from({length: e.sets}, () => ({ weight: lastWeight(e.name), reps: e.reps, done: false })) })) };
  save(); showTab("treinar");
}
function renderWorkout() {
  const a = db.active, area = $("#workoutArea");
  if (!a) { area.innerHTML = '<p class="hint">Nenhum treino em andamento. Vá em Início e toque em “Iniciar treino”.</p>'; return; }
  area.innerHTML = `<h2>${esc(a.name)}</h2>
    <p class="hint">Arraste a barra para escolher o peso de cada série. Use − / + para ajuste fino de 2,5 kg.</p>` +
    a.exercises.map((e, ei) => `
    <div class="card"><div class="tpl-head"><span class="tpl-name">${esc(e.name)}</span>
    <span class="hint">${lastWeight(e.name) ? "última vez " + fmtKg(lastWeight(e.name)) + " kg" : ""}</span></div>
    ${e.sets.map((s, si) => `<div class="set-block ${s.done ? "done" : ""}">
      <div class="set-top">
        <span class="hint set-num">${si+1}ª</span>
        <span class="weight-box"><input type="number" inputmode="decimal" step="0.5" min="0" value="${s.weight}" data-weight data-e="${ei}" data-s="${si}" aria-label="Peso em kg"><span class="unit">kg</span></span>
        <span class="stepper reps"><button data-r="-" data-e="${ei}" data-s="${si}" aria-label="Menos repetições">−</button>
        <input type="number" inputmode="numeric" min="0" value="${s.reps}" data-reps-in data-e="${ei}" data-s="${si}" aria-label="Repetições">
        <button data-r="+" data-e="${ei}" data-s="${si}" aria-label="Mais repetições">+</button></span>
        <button class="check ${s.done ? "done" : ""}" data-check data-e="${ei}" data-s="${si}" aria-label="Concluir série">${s.done ? "✓" : "○"}</button>
      </div>
      <div class="slider-row">
        <button class="fine" data-w="-" data-e="${ei}" data-s="${si}" aria-label="Diminuir 2,5 kg">−</button>
        <input type="range" class="weight-slider" min="0" max="${sliderMax(s.weight)}" step="2.5" value="${Math.min(s.weight, sliderMax(s.weight))}"
          data-slider data-e="${ei}" data-s="${si}" aria-label="Barra de peso da série ${si+1}">
        <button class="fine" data-w="+" data-e="${ei}" data-s="${si}" aria-label="Aumentar 2,5 kg">+</button>
      </div>
      <div class="slider-scale"><span>0</span><span>50</span><span>100</span><span>150</span><span>${sliderMax(s.weight)} kg</span></div>
    </div>`).join("")}
    <button class="small" data-add-set="${ei}">+ série</button></div>`).join("") +
    `<div class="row"><button id="cancelWorkout" class="danger">Cancelar</button>
     <button id="finishWorkout" class="primary" style="flex:1">Finalizar treino</button></div>`;
  const set = (el) => a.exercises[+el.dataset.e].sets[+el.dataset.s];
  const syncWeight = (el, value) => {
    const s = set(el); s.weight = clampWeight(value); save();
    const block = el.closest(".set-block");
    const input = block.querySelector("[data-weight]"), slider = block.querySelector("[data-slider]");
    if (input !== el) input.value = s.weight;
    if (slider !== el) { slider.max = sliderMax(s.weight); slider.value = Math.min(s.weight, sliderMax(s.weight)); }
  };
  document.querySelectorAll("[data-slider]").forEach((i) => {
    i.addEventListener("input", () => syncWeight(i, i.value));
    i.addEventListener("change", () => { syncWeight(i, i.value); renderWorkout(); });
  });
  document.querySelectorAll("[data-w]").forEach((b) => b.onclick = () => { syncWeight(b, set(b).weight + (b.dataset.w === "+" ? 2.5 : -2.5)); renderWorkout(); });
  document.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => { const s = set(b); s.reps = Math.max(0, s.reps + (b.dataset.r === "+" ? 1 : -1)); save(); renderWorkout(); });
  document.querySelectorAll("[data-weight]").forEach((i) => i.onchange = () => { syncWeight(i, parseFloat(String(i.value).replace(",",".")) || 0); renderWorkout(); });
  document.querySelectorAll("[data-reps-in]").forEach((i) => i.onchange = () => { set(i).reps = Math.max(0, parseInt(i.value) || 0); save(); });
  document.querySelectorAll("[data-check]").forEach((b) => b.onclick = () => {
    const s = set(b); s.done = !s.done; save(); renderWorkout();
    if (s.done) startTimer(db.rest);
  });
  document.querySelectorAll("[data-add-set]").forEach((b) => b.onclick = () => {
    const e = a.exercises[+b.dataset.addSet]; const last = e.sets[e.sets.length-1] || {weight:0,reps:10};
    e.sets.push({ weight: last.weight, reps: last.reps, done: false }); save(); renderWorkout();
  });
  $("#cancelWorkout").onclick = () => { if (confirm("Cancelar o treino em andamento?")) { db.active = null; save(); showTab("inicio"); } };
  $("#finishWorkout").onclick = () => {
    const doneSets = a.exercises.flatMap((e) => e.sets).filter((s) => s.done);
    if (!doneSets.length && !confirm("Nenhuma série concluída. Finalizar mesmo assim?")) return;
    const volume = doneSets.reduce((v,s) => v + s.weight * s.reps, 0);
    db.sessions.push({ ...a, finishedAt: Date.now(), volume });
    db.active = null; save();
    alert(`Treino salvo! ${doneSets.length} séries · volume ${fmtKg(volume)} kg`);
    showTab("historico");
  };
}

/* ---------- timer ---------- */
let timerInt = null, timerLeft = 0, timerPaused = false;
function beep() {
  try { const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [0, .25, .5].forEach((d) => { const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(.25, ctx.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d + .2);
      o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + .22); });
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}
function drawTimer() { $("#timerCount").textContent = Math.floor(timerLeft/60) + ":" + String(timerLeft%60).padStart(2,"0"); }
function startTimer(sec) {
  timerLeft = sec; timerPaused = false; $("#timerPause").textContent = "Pausar";
  $("#timer").classList.remove("hidden"); drawTimer();
  clearInterval(timerInt);
  timerInt = setInterval(() => { if (timerPaused) return; timerLeft--; drawTimer();
    if (timerLeft <= 0) { stopTimer(); beep(); } }, 1000);
}
function stopTimer() { clearInterval(timerInt); $("#timer").classList.add("hidden"); }
$("#timerSkip").onclick = stopTimer;
$("#timerPlus").onclick = () => { timerLeft += 15; drawTimer(); };
$("#timerPause").onclick = (e) => { timerPaused = !timerPaused; e.target.textContent = timerPaused ? "Continuar" : "Pausar"; };
document.querySelectorAll("[data-rest]").forEach((b) => b.onclick = () => { db.rest = +b.dataset.rest; save(); startTimer(db.rest); });

/* ---------- histórico / evolução ---------- */
function renderHistory() {
  $("#historyList").innerHTML = [...db.sessions].reverse().map((s) => `
    <div class="card"><div class="tpl-head"><span class="tpl-name">${esc(s.name)}</span>
    <span class="hint">${s.date.split("-").reverse().join("/")}</span></div>
    <div class="hint">Volume ${fmtKg(s.volume || 0)} kg</div>
    ${s.exercises.map((e) => `<div class="ex-row"><span>${esc(e.name)}</span>
      <span class="hint">${e.sets.filter((x)=>x.done).map((x)=>fmtKg(x.weight)+"×"+x.reps).join(" · ") || "—"}</span></div>`).join("")}
    <button class="small danger" data-del-session="${s.id}">Excluir</button></div>`).join("")
    || '<p class="hint">Nenhum treino ainda. Seu histórico aparece aqui.</p>';
  document.querySelectorAll("[data-del-session]").forEach((b) => b.onclick = () => {
    if (confirm("Excluir este treino do histórico?")) { db.sessions = db.sessions.filter((s) => s.id !== b.dataset.delSession); save(); render(); }
  });
}
function renderEvolution() {
  const recs = records(), maxVol = Math.max(1, ...recs.map((r) => r.volume));
  $("#recordsList").innerHTML = recs.map((r) => `<div class="card">
    <div class="tpl-head"><span class="tpl-name">${esc(r.name)}</span><b>${fmtKg(r.max)} kg</b></div>
    <div class="hint">Última vez ${fmtKg(r.last)} kg · ${r.times} treino(s) · volume total ${fmtKg(r.volume)} kg</div>
    <div class="bar"><i style="width:${Math.round(r.volume/maxVol*100)}%"></i></div></div>`).join("")
    || '<p class="hint">Conclua um treino para ver seus recordes.</p>';
  const bw = db.bodyWeights[db.bodyWeights.length - 1];
  $("#bodyWeightInfo").textContent = bw ? `Último registro: ${fmtKg(bw.kg)} kg em ${bw.date.split("-").reverse().join("/")}` : "Nenhum registro ainda.";
}
$("#btnBodyWeight").onclick = () => {
  const kg = parseFloat(String($("#bodyWeight").value).replace(",","."));
  if (!(kg > 0)) return alert("Informe um peso válido.");
  db.bodyWeights.push({ date: new Date().toISOString().slice(0,10), kg }); save(); $("#bodyWeight").value = ""; render();
};

/* ---------- mais: descanso, exercícios, backup ---------- */
function renderMore() {
  $("#restOptions").innerHTML = [30,60,90,120].map((s) =>
    `<button class="chip ${db.rest===s?"sel":""}" data-rest-opt="${s}">${s<60?s+"s":(s/60).toLocaleString("pt-BR")+"min"}</button>`).join("");
  document.querySelectorAll("[data-rest-opt]").forEach((b) => b.onclick = () => { db.rest = +b.dataset.restOpt; save(); renderMore(); });
  const q = ($("#exerciseSearch").value || "").toLowerCase();
  $("#exerciseList").innerHTML = allExercises().filter((n) => n.toLowerCase().includes(q))
    .map((n) => `<div>${esc(n)}${lastWeight(n) ? ` <span class="hint">· última vez ${fmtKg(lastWeight(n))} kg</span>` : ""}</div>`).join("");
}
$("#exerciseSearch").oninput = renderMore;
$("#btnNewExercise").onclick = () => {
  const name = $("#newExercise").value.trim(); if (!name) return;
  if (!allExercises().includes(name)) db.customExercises.push(name);
  save(); $("#newExercise").value = ""; renderMore();
};
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$("#btnExportJson").onclick = () => download("meus-treinos-backup.json", JSON.stringify(db, null, 2), "application/json");
$("#btnExportCsv").onclick = () => {
  const rows = [["data","treino","exercicio","serie","peso_kg","repeticoes","concluida"]];
  for (const s of db.sessions) for (const e of s.exercises) e.sets.forEach((st,i) =>
    rows.push([s.date, s.name, e.name, i+1, String(st.weight).replace(".",","), st.reps, st.done ? "sim" : "nao"]));
  download("meus-treinos.csv", "\uFEFF" + rows.map((r) => r.join(";")).join("\n"), "text/csv");
};
$("#importFile").onchange = (e) => {
  const f = e.target.files[0]; if (!f) return;
  f.text().then((txt) => {
    const data = JSON.parse(txt);
    if (!data || !Array.isArray(data.templates) || !Array.isArray(data.sessions)) throw new Error("formato");
    if (!confirm("Importar e substituir os dados atuais?")) return;
    db = { ...seed(), ...data }; editingId = null; save(); render(); alert("Backup importado.");
  }).catch(() => alert("Arquivo inválido."));
};

/* ---------- instalar / offline ---------- */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; $("#btnInstall").classList.remove("hidden"); });
$("#btnInstall").onclick = async () => { if (installPrompt) { installPrompt.prompt(); installPrompt = null; $("#btnInstall").classList.add("hidden"); } };
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js").catch(() => {});

function render() { renderTemplates(); renderBody(); renderWorkout(); renderHistory(); renderEvolution(); renderMore(); }
save(); render();
