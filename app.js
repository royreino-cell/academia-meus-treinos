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

/* ---------- corpo: persona clicável + dicas ---------- */
let bodyView = "frente", selectedMuscle = "peito", bodyMsg = "";
function muscleShape(m, inner) {
  const sel = m === selectedMuscle ? " sel" : "";
  return `<g class="muscle${sel}" data-muscle="${m}" role="button" aria-label="${esc(MUSCLES[m].nome)}"><title>${esc(MUSCLES[m].nome)}</title>${inner}</g>`;
}
const ell = (cx, cy, rx, ry, rot) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${cx} ${cy})"` : ""}/>`;
function bodySVG(view) {
  const skin = "#c98a5a", skinD = "#a96f43";
  const base = `
    <circle cx="100" cy="30" r="19" fill="${skin}"/>
    <rect x="91" y="44" width="18" height="16" rx="6" fill="${skinD}"/>
    <path d="M58 66 Q100 50 142 66 L134 178 Q100 194 66 178 Z" fill="${skin}"/>
    <path d="M60 74 L38 150 L30 196" fill="none" stroke="${skin}" stroke-width="27" stroke-linecap="round"/>
    <path d="M140 74 L162 150 L170 196" fill="none" stroke="${skin}" stroke-width="27" stroke-linecap="round"/>
    <circle cx="29" cy="204" r="11" fill="${skin}"/><circle cx="171" cy="204" r="11" fill="${skin}"/>
    <path d="M80 186 L76 282 L74 372" fill="none" stroke="${skin}" stroke-width="36" stroke-linecap="round"/>
    <path d="M120 186 L124 282 L126 372" fill="none" stroke="${skin}" stroke-width="36" stroke-linecap="round"/>
    <ellipse cx="70" cy="388" rx="16" ry="8" fill="${skinD}"/><ellipse cx="130" cy="388" rx="16" ry="8" fill="${skinD}"/>
    <path d="M62 168 L138 168 L136 214 Q118 224 100 214 Q82 224 64 214 Z" fill="#14532d"/>`;
  let muscles = "", face = "";
  if (view === "frente") {
    face = `<circle cx="93" cy="28" r="2.4" fill="#26221f"/><circle cx="107" cy="28" r="2.4" fill="#26221f"/>
      <path d="M93 38 Q100 43 107 38" fill="none" stroke="#26221f" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M81 24 Q100 6 119 24 L119 16 Q100 2 81 16 Z" fill="#33302c"/>`;
    muscles =
      muscleShape("ombros", ell(57,76,21,17,-20) + ell(143,76,21,17,20)) +
      muscleShape("peito", `<path d="M64 82 Q84 72 99 84 L99 112 Q78 118 65 104 Z"/><path d="M136 82 Q116 72 101 84 L101 112 Q122 118 135 104 Z"/>`) +
      muscleShape("biceps", ell(45,116,14,27,14) + ell(155,116,14,27,-14)) +
      muscleShape("antebraco", ell(35,168,12,26,8) + ell(165,168,12,26,-8)) +
      muscleShape("abdomen", `<rect x="83" y="116" width="34" height="54" rx="10"/><path class="detail" d="M100 118 L100 168 M84 134 L116 134 M84 151 L116 151"/>`) +
      muscleShape("abdutores", ell(63,196,11,24,10) + ell(137,196,11,24,-10)) +
      muscleShape("quadriceps", ell(77,242,20,46,3) + ell(123,242,20,46,-3)) +
      muscleShape("adutores", ell(94,232,9,34,-4) + ell(106,232,9,34,4)) +
      muscleShape("panturrilhas", ell(75,332,15,38,2) + ell(125,332,15,38,-2));
  } else {
    face = `<path d="M81 30 Q82 8 100 8 Q118 8 119 30 Q110 20 100 20 Q90 20 81 30 Z" fill="#33302c"/>`;
    muscles =
      muscleShape("trapezio", `<path d="M100 56 L136 78 L122 104 L100 92 L78 104 L64 78 Z"/>`) +
      muscleShape("ombros", ell(57,76,21,17,-20) + ell(143,76,21,17,20)) +
      muscleShape("costas", `<path d="M66 92 Q88 86 98 104 L96 158 Q74 150 66 122 Z"/><path d="M134 92 Q112 86 102 104 L104 158 Q126 150 134 122 Z"/>`) +
      muscleShape("triceps", ell(45,116,14,27,14) + ell(155,116,14,27,-14)) +
      muscleShape("antebraco", ell(35,168,12,26,8) + ell(165,168,12,26,-8)) +
      muscleShape("lombar", `<rect x="82" y="146" width="36" height="30" rx="9"/>`) +
      muscleShape("gluteos", ell(81,196,21,19,-8) + ell(119,196,21,19,8)) +
      muscleShape("posteriores", ell(77,250,20,44,3) + ell(123,250,20,44,-3)) +
      muscleShape("panturrilhas", ell(75,332,16,40,2) + ell(125,332,16,40,-2));
  }
  return `<svg class="body-svg" viewBox="0 0 200 402" role="img" aria-label="Corpo humano de ${view}. Toque em um músculo.">${base}${muscles}${face}</svg>`;
}
function renderBody() {
  const m = MUSCLES[selectedMuscle];
  const suggestions = [...m.aparelhos, ...m.livres];
  $("#bodyArea").innerHTML = `
    <h2>Toque no músculo 💪</h2>
    <p class="hint">Escolha frente ou costas e toque na região do corpo para ver aparelhos, exercícios e dicas.</p>
    <div class="segmented">
      <button data-view="frente" class="${bodyView==="frente"?"sel":""}">Frente</button>
      <button data-view="costas" class="${bodyView==="costas"?"sel":""}">Costas</button>
    </div>
    <div class="card body-card">${bodySVG(bodyView)}
      <div class="muscle-name">${esc(m.nome)}</div>
    </div>
    <div class="row wrap chips">${MUSCLE_ORDER.map((k) =>
      `<button class="chip small ${k===selectedMuscle?"sel":""}" data-chip="${k}">${esc(MUSCLES[k].nome.split(" (")[0])}</button>`).join("")}</div>
    <div class="card tip">
      <h3>${esc(m.nome)} — como fortalecer</h3>
      <p><b>🏋️ Aparelhos:</b> ${m.aparelhos.map(esc).join(" · ")}</p>
      <p><b>🤸 Livres:</b> ${m.livres.map(esc).join(" · ")}</p>
      <p><b>🔁 Séries:</b> ${esc(m.series)}</p>
      <p><b>✅ Dica:</b> ${esc(m.dica)}</p>
      <p><b>⚠️ Erro comum:</b> ${esc(m.erro)}</p>
      <label>Exercício para adicionar
        <select id="bodyExSel">${suggestions.map((n) => `<option>${esc(n)}</option>`).join("")}</select></label>
      <label>Adicionar ao treino
        <select id="bodyTplSel">${db.templates.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join("")}</select></label>
      <button id="bodyAddBtn" class="primary big" ${db.templates.length ? "" : "disabled"}>+ Adicionar ao meu plano</button>
      ${bodyMsg ? `<p class="ok">${esc(bodyMsg)}</p>` : ""}
    </div>`;
  document.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => { bodyView = b.dataset.view; bodyMsg = ""; renderBody(); });
  const pick = (k) => { selectedMuscle = k; bodyView = MUSCLES[k].view; bodyMsg = ""; renderBody();
    document.querySelector(".body-card")?.scrollIntoView({ behavior: "smooth", block: "center" }); };
  document.querySelectorAll("[data-muscle]").forEach((g) => g.addEventListener("click", () => pick(g.dataset.muscle)));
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
