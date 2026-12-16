"use strict";
const KEY = "academia-meus-treinos-v1";
const LIBRARY = ["Supino reto","Supino inclinado","Crucifixo","Flexão de braço","Puxada alta","Remada curvada","Remada baixa","Barra fixa","Levantamento terra","Agachamento livre","Leg press","Cadeira extensora","Mesa flexora","Stiff","Panturrilha em pé","Desenvolvimento","Elevação lateral","Elevação frontal","Rosca direta","Rosca martelo","Rosca scott","Tríceps pulley","Tríceps testa","Mergulho","Abdominal supra","Prancha","Elevação pélvica","Afundo","Cadeira abdutora","Cadeira adutora"];
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const ex = (name, sets, reps) => ({ id: uid(), name, sets, reps, weight: 0 });
function seed() {
  return {
    templates: [
      { id: uid(), name: "Treino A — Peito e tríceps", exercises: [ex("Supino reto",4,10),ex("Supino inclinado",3,10),ex("Crucifixo",3,12),ex("Tríceps pulley",3,12),ex("Tríceps testa",3,10)] },
      { id: uid(), name: "Treino B — Costas e bíceps", exercises: [ex("Puxada alta",4,10),ex("Remada curvada",3,10),ex("Remada baixa",3,12),ex("Rosca direta",3,10),ex("Rosca martelo",3,12)] },
      { id: uid(), name: "Treino C — Pernas e ombros", exercises: [ex("Agachamento livre",4,8),ex("Leg press",3,12),ex("Mesa flexora",3,12),ex("Desenvolvimento",3,10),ex("Elevação lateral",3,12),ex("Panturrilha em pé",4,15)] }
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
const allExercises = () => [...LIBRARY, ...db.customExercises].sort((a,b)=>a.localeCompare(b,"pt-BR"));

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

/* ---------- início / modelos ---------- */
function renderTemplates() {
  $("#templateList").innerHTML = db.templates.map((t) => `
    <div class="card">
      <div class="tpl-head"><span class="tpl-name">${esc(t.name)}</span>
      <span><button class="small" data-edit="${t.id}">Editar</button>
      <button class="small danger" data-del-tpl="${t.id}">Excluir</button></span></div>
      ${t.exercises.map((e) => `<div class="ex-row"><span>${esc(e.name)}</span><span class="hint">${e.sets}×${e.reps}${lastWeight(e.name) ? " · última vez " + fmtKg(lastWeight(e.name)) + " kg" : ""}</span></div>`).join("")}
      <button class="primary big" data-start="${t.id}">▶ Iniciar treino</button>
    </div>`).join("") || '<p class="hint">Nenhum treino. Crie o primeiro.</p>';
  const b = $("#activeBanner");
  if (db.active) { b.classList.remove("hidden"); b.innerHTML = `<b>Treino em andamento:</b> ${esc(db.active.name)} <button class="primary small" id="resumeBtn">Continuar</button>`;
    $("#resumeBtn").onclick = () => showTab("treinar"); }
  else b.classList.add("hidden");
  document.querySelectorAll("[data-start]").forEach((x) => x.onclick = () => startWorkout(x.dataset.start));
  document.querySelectorAll("[data-edit]").forEach((x) => x.onclick = () => editTemplate(x.dataset.edit));
  document.querySelectorAll("[data-del-tpl]").forEach((x) => x.onclick = () => {
    if (confirm("Excluir este treino? O histórico continua.")) { db.templates = db.templates.filter((t) => t.id !== x.dataset.delTpl); save(); render(); }
  });
}
$("#btnNewTemplate").onclick = () => {
  const name = prompt("Nome do treino:", "Meu treino"); if (!name) return;
  const t = { id: uid(), name, exercises: [] }; db.templates.push(t); save(); editTemplate(t.id);
};
function editTemplate(id) {
  const t = db.templates.find((x) => x.id === id); if (!t) return;
  const opts = allExercises().map((n) => `<option>${esc(n)}</option>`).join("");
  $("#templateList").innerHTML = `<div class="card">
    <label>Nome<input id="tplName" value="${esc(t.name)}"></label>
    <div id="tplExercises">${t.exercises.map((e, i) => `
      <div class="ex-row"><span>${esc(e.name)}</span><span class="row">
      <input style="width:64px" type="number" min="1" value="${e.sets}" data-sets="${i}" aria-label="Séries">
      <input style="width:64px" type="number" min="1" value="${e.reps}" data-reps="${i}" aria-label="Repetições">
      <button class="small danger" data-rm-ex="${i}">✕</button></span></div>`).join("")}</div>
    <div class="row"><select id="addExSel">${opts}</select><button id="addExBtn" class="primary">Adicionar</button></div>
    <button id="tplDone" class="primary big">Pronto</button></div>`;
  $("#tplName").onchange = (e) => { t.name = e.target.value; save(); };
  document.querySelectorAll("[data-sets]").forEach((i) => i.onchange = () => { t.exercises[+i.dataset.sets].sets = Math.max(1, +i.value || 1); save(); });
  document.querySelectorAll("[data-reps]").forEach((i) => i.onchange = () => { t.exercises[+i.dataset.reps].reps = Math.max(1, +i.value || 1); save(); });
  document.querySelectorAll("[data-rm-ex]").forEach((b) => b.onclick = () => { t.exercises.splice(+b.dataset.rmEx, 1); save(); editTemplate(id); });
  $("#addExBtn").onclick = () => { t.exercises.push(ex($("#addExSel").value, 3, 10)); save(); editTemplate(id); };
  $("#tplDone").onclick = render;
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
  area.innerHTML = `<h2>${esc(a.name)}</h2>` + a.exercises.map((e, ei) => `
    <div class="card"><div class="tpl-head"><span class="tpl-name">${esc(e.name)}</span>
    <span class="hint">${lastWeight(e.name) ? "última vez " + fmtKg(lastWeight(e.name)) + " kg" : ""}</span></div>
    ${e.sets.map((s, si) => `<div class="set-row ${s.done ? "done" : ""}">
      <span class="hint">${si+1}ª</span>
      <span class="stepper"><button data-w="-" data-e="${ei}" data-s="${si}">−</button>
      <input type="number" inputmode="decimal" step="0.5" min="0" value="${s.weight}" data-weight data-e="${ei}" data-s="${si}"><span class="unit">kg</span>
      <button data-w="+" data-e="${ei}" data-s="${si}">+</button></span>
      <span class="stepper"><button data-r="-" data-e="${ei}" data-s="${si}">−</button>
      <input type="number" inputmode="numeric" min="0" value="${s.reps}" data-reps-in data-e="${ei}" data-s="${si}"><span class="unit">reps</span>
      <button data-r="+" data-e="${ei}" data-s="${si}">+</button></span>
      <button class="check ${s.done ? "done" : ""}" data-check data-e="${ei}" data-s="${si}" aria-label="Concluir série">${s.done ? "✓" : "○"}</button>
    </div>`).join("")}
    <button class="small" data-add-set="${ei}">+ série</button></div>`).join("") +
    `<div class="row"><button id="cancelWorkout" class="danger">Cancelar</button>
     <button id="finishWorkout" class="primary" style="flex:1">Finalizar treino</button></div>`;
  const set = (el) => a.exercises[+el.dataset.e].sets[+el.dataset.s];
  document.querySelectorAll("[data-w]").forEach((b) => b.onclick = () => { const s = set(b); s.weight = Math.max(0, +(s.weight + (b.dataset.w === "+" ? 2.5 : -2.5)).toFixed(1)); save(); renderWorkout(); });
  document.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => { const s = set(b); s.reps = Math.max(0, s.reps + (b.dataset.r === "+" ? 1 : -1)); save(); renderWorkout(); });
  document.querySelectorAll("[data-weight]").forEach((i) => i.onchange = () => { set(i).weight = Math.max(0, parseFloat(String(i.value).replace(",",".")) || 0); save(); });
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
    db = { ...seed(), ...data }; save(); render(); alert("Backup importado.");
  }).catch(() => alert("Arquivo inválido."));
};

/* ---------- instalar / offline ---------- */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installPrompt = e; $("#btnInstall").classList.remove("hidden"); });
$("#btnInstall").onclick = async () => { if (installPrompt) { installPrompt.prompt(); installPrompt = null; $("#btnInstall").classList.add("hidden"); } };
if ("serviceWorker" in navigator) navigator.serviceWorker.register("service-worker.js").catch(() => {});

function render() { renderTemplates(); renderWorkout(); renderHistory(); renderEvolution(); renderMore(); }
save(); render();
