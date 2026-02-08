
/* Minimal SPA for exam prep */
const $ = (sel) => document.querySelector(sel);

const state = {
  mode: "mc",           // mc | essay | task
  moduleId: "Modul1",
  deck: [],
  idx: 0,
  correct: 0,
  wrong: 0,
  revealed: false,
};

function moduleTitle(id){
  return (MODULES.find(m => m.id === id) || {}).title || id;
}

function setActiveTab(mode){
  state.mode = mode;
  const tabs = [
    {id:"#tabMc", mode:"mc"},
    {id:"#tabEssay", mode:"essay"},
    {id:"#tabTask", mode:"task"},
  ];
  for(const t of tabs){
    const el = $(t.id);
    const active = t.mode === mode;
    el.classList.toggle("active", active);
    el.setAttribute("aria-selected", active ? "true" : "false");
  }
  $("#typeBadge").textContent = mode === "mc" ? "Pitalice" : (mode === "essay" ? "Eseji" : "Zadaci");
  buildDeck();
  render();
}

function shuffle(arr){
  for (let i = arr.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeck(){
  const count = Math.max(3, Math.min(25, Number($("#countInput").value || 10)));
  const pool = QUESTION_BANK[state.mode].filter(q => q.module === state.moduleId);

  // For MC: enforce A/B/C only (3 choices). If any question has more, slice.
  const normalized = pool.map(q => {
    if(state.mode !== "mc") return q;
    const choices = q.choices.slice(0,3);
    let answer = q.answer;
    if(answer > 2){
      // if answer was outside, clamp (shouldn't happen)
      answer = 0;
    }
    return {...q, choices, answer};
  });

  const chosen = shuffle([...normalized]).slice(0, state.mode === "mc" ? count : Math.min(count, normalized.length));
  state.deck = chosen;
  state.idx = 0;
  state.revealed = false;

  // Reset scoring only for MC
  if(state.mode === "mc"){
    state.correct = 0;
    state.wrong = 0;
  }
  updateBadges();
}

function updateBadges(){
  $("#moduleBadge").textContent = moduleTitle(state.moduleId);
  $("#correctBadge").textContent = String(state.correct);
  $("#wrongBadge").textContent = String(state.wrong);
  $("#totalBadge").textContent = String(state.deck.length);

  const done = state.mode === "mc" ? (state.correct + state.wrong) : state.idx;
  const total = state.deck.length || 1;
  const pct = Math.round((done / total) * 100);
  $("#progressBar").style.width = `${pct}%`;
  $("#progressText").textContent = state.deck.length
    ? `Napredak: ${done}/${total} (${pct}%)`
    : "Odaberite modul i kliknite 'Kreni'.";
}

function render(){
  const stage = $("#stage");
  stage.innerHTML = "";

  if(!state.deck.length){
    stage.innerHTML = `
      <p class="question">Nema pitanja za ovaj odabir.</p>
      <p class="small">Promijenite modul ili tip pitanja.</p>
    `;
    updateBadges();
    return;
  }

  const q = state.deck[state.idx];
  if(!q){
    // End state
    if(state.mode === "mc"){
      const total = state.correct + state.wrong;
      const pct = total ? Math.round((state.correct/total)*100) : 0;
      stage.innerHTML = `
        <p class="question">Gotovo! 🎉</p>
        <div class="row">
          <span class="badge"><span>Točno:</span> <b>${state.correct}</b></span>
          <span class="badge"><span>Netočno:</span> <b>${state.wrong}</b></span>
          <span class="badge"><span>Postotak:</span> <b>${pct}%</b></span>
        </div>
        <div class="hr"></div>
        <button class="primary" id="restartBtn">Ponovi (shuffle)</button>
      `;
      $("#restartBtn").addEventListener("click", () => { buildDeck(); render(); });
    } else {
      stage.innerHTML = `
        <p class="question">Pregledano sve u ovom modulu.</p>
        <button class="primary" id="restartBtn">Kreni ispočetka</button>
      `;
      $("#restartBtn").addEventListener("click", () => { state.idx = 0; render(); });
    }
    updateBadges();
    return;
  }

  if(state.mode === "mc") renderMc(q, stage);
  if(state.mode === "essay") renderEssay(q, stage);
  if(state.mode === "task") renderTask(q, stage);

  updateBadges();
}

function renderMc(q, stage){
  const number = state.idx + 1;
  stage.innerHTML = `
    <div class="row">
      <span class="badge"><span>Pitanje:</span> <b>${number}/${state.deck.length}</b></span>
      <span class="badge"><span>Tip:</span> <b>A/B/C</b></span>
    </div>

    <div class="hr"></div>

    <p class="question">${escapeHtml(q.prompt)}</p>

    <div class="choices" role="list">
      ${q.choices.map((c, i) => `
        <button class="choice" data-i="${i}" role="listitem">
          <b>${String.fromCharCode(65+i)}.</b> ${escapeHtml(c)}
        </button>
      `).join("")}
    </div>

    <div id="feedback" class="expl" aria-live="polite"></div>

    <div class="hr"></div>

    <div class="row">
      <button id="nextBtn" class="primary" disabled>Dalje</button>
      <button id="showBtn" class="ghost">Prikaži točno</button>
    </div>
  `;

  const feedback = $("#feedback");
  const nextBtn = $("#nextBtn");

  const buttons = [...document.querySelectorAll(".choice")];
  buttons.forEach(btn => {
    btn.addEventListener("click", () => onAnswer(Number(btn.dataset.i)));
  });

  $("#showBtn").addEventListener("click", () => {
    reveal(q, null);
    nextBtn.disabled = false;
  });

  function onAnswer(i){
    if(state.revealed) return;
    const correct = i === q.answer;
    if(correct) state.correct++;
    else state.wrong++;
    reveal(q, i);
    nextBtn.disabled = false;
  }

  function reveal(q, picked){
    state.revealed = true;
    buttons.forEach((btn, i) => {
      btn.disabled = true;
      if(i === q.answer) btn.classList.add("correct");
      if(picked !== null && i === picked && i !== q.answer) btn.classList.add("wrong");
    });

    const ok = picked === q.answer;
    const msg = picked === null
      ? `Točan odgovor je <b>${String.fromCharCode(65+q.answer)}</b>.`
      : (ok ? `✅ Točno!` : `❌ Netočno. Točan je <b>${String.fromCharCode(65+q.answer)}</b>.`);

    feedback.innerHTML = `${msg}<br><span class="small">${escapeHtml(q.explanation || "")}</span>`;
    updateBadges();
  }

  nextBtn.addEventListener("click", () => {
    state.idx++;
    state.revealed = false;
    render();
  });
}

function renderEssay(q, stage){
  const number = state.idx + 1;
  stage.innerHTML = `
    <div class="row">
      <span class="badge"><span>Esej:</span> <b>${number}/${state.deck.length}</b></span>
      <span class="badge"><span>Samoprovjera</span></span>
    </div>

    <div class="hr"></div>

    <p class="question">${escapeHtml(q.prompt)}</p>
    <textarea id="essayInput" placeholder="Upišite svoj odgovor (ovo se ne boduje automatski)…"></textarea>

    <div class="hr"></div>

    <details>
      <summary>Prikaži ključne točke i primjer odgovora</summary>
      <div class="small" style="margin-top:8px">Ključne točke:</div>
      <ul>
        ${(q.keypoints || []).map(k => `<li>${escapeHtml(k)}</li>`).join("")}
      </ul>
      <div class="small" style="margin-top:10px">Primjer odgovora:</div>
      <div class="expl">${escapeHtml(q.sampleAnswer || "")}</div>
    </details>

    <div class="hr"></div>

    <div class="row">
      <button id="prevBtn" class="ghost" ${state.idx===0?"disabled":""}>Natrag</button>
      <button id="nextBtn" class="primary">${state.idx === state.deck.length-1 ? "Završi" : "Dalje"}</button>
    </div>
  `;

  $("#prevBtn").addEventListener("click", () => { state.idx--; render(); });
  $("#nextBtn").addEventListener("click", () => { state.idx++; render(); });
}

function renderTask(q, stage){
  const number = state.idx + 1;
  stage.innerHTML = `
    <div class="row">
      <span class="badge"><span>Zadatak:</span> <b>${number}/${state.deck.length}</b></span>
      <span class="badge"><span>Za doma</span></span>
    </div>

    <div class="hr"></div>

    <p class="question">${escapeHtml(q.prompt)}</p>

    <details open>
      <summary>Hintovi</summary>
      <ul>
        ${(q.hints || []).map(h => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
    </details>

    <div class="hr"></div>

    <div class="row">
      <button id="prevBtn" class="ghost" ${state.idx===0?"disabled":""}>Natrag</button>
      <button id="nextBtn" class="primary">${state.idx === state.deck.length-1 ? "Završi" : "Dalje"}</button>
    </div>
  `;

  $("#prevBtn").addEventListener("click", () => { state.idx--; render(); });
  $("#nextBtn").addEventListener("click", () => { state.idx++; render(); });
}

function escapeHtml(s){
  return String(s ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function wire(){
  // module select
  const sel = $("#moduleSelect");
  sel.innerHTML = MODULES.map(m => `<option value="${m.id}">${m.id} — ${escapeHtml(m.title)}</option>`).join("");
  sel.value = state.moduleId;
  sel.addEventListener("change", () => {
    state.moduleId = sel.value;
    $("#moduleBadge").textContent = moduleTitle(state.moduleId);
    buildDeck();
    render();
  });

  $("#startBtn").addEventListener("click", () => { buildDeck(); render(); });
  $("#resetBtn").addEventListener("click", () => {
    state.correct = 0; state.wrong = 0; state.idx = 0; state.revealed = false;
    buildDeck(); render();
  });

  $("#tabMc").addEventListener("click", () => setActiveTab("mc"));
  $("#tabEssay").addEventListener("click", () => setActiveTab("essay"));
  $("#tabTask").addEventListener("click", () => setActiveTab("task"));

  // keyboard shortcuts for MC
  window.addEventListener("keydown", (e) => {
    if(state.mode !== "mc") return;
    const key = e.key.toLowerCase();
    const map = {a:0,b:1,c:2};
    if(!(key in map)) return;
    const btn = document.querySelector(`.choice[data-i="${map[key]}"]`);
    if(btn && !btn.disabled) btn.click();
  });

  // init
  $("#moduleBadge").textContent = moduleTitle(state.moduleId);
  $("#typeBadge").textContent = "Pitalice";
  buildDeck();
  render();
}

wire();
