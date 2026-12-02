/* =========================================================
   PROTOCOL: SOVEREIGN v9.0 — AAA GAME UI OVERHAUL
   Dungeon Gate Atlas • Interactive Cyber-Anatomy Scanner
   Red Gate Boss Cards + Hex Radar • Neural Command Bridge
   Dynamic Per-Room 3D Monarch Lighting
   ========================================================= */
(function () {
  if (typeof APP === "undefined") return;

  let sylViewMode = "cards"; // "cards" (AAA Gate Atlas) | "list" (Compact)

  /* -------------------------------------------------------
     1. INJECT AAA GAME UI STYLESHEET
     ------------------------------------------------------- */
  document.getElementById("sovV82Css")?.remove();
  document.getElementById("sovV9Css")?.remove();
  const st = document.createElement("style");
  st.id = "sovV9Css";
  st.textContent = `
    @keyframes redGatePulse {
      0%, 100% { box-shadow: 0 0 16px rgba(255,46,91,0.22), inset 0 0 18px rgba(255,46,91,0.1); }
      50%      { box-shadow: 0 0 28px rgba(255,46,91,0.52), inset 0 0 26px rgba(255,46,91,0.2); }
    }
    @keyframes scanBeam {
      0%   { transform: translateY(-10px); opacity: 0; }
      15%  { opacity: 0.85; }
      85%  { opacity: 0.85; }
      100% { transform: translateY(310px); opacity: 0; }
    }

    /* Hide ugly default browser number spinners */
    input[type=number]::-webkit-inner-spin-button,
    input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }

    /* =====================================================
       ROOM 1: JEE WARFRONT — DUNGEON GATE ATLAS
       ===================================================== */
    .warfront-telemetry {
      display: grid; grid-template-columns: repeat(3, 1fr) 230px; gap: 12px;
      margin-bottom: 12px;
    }
    @media (max-width: 980px) { .warfront-telemetry { grid-template-columns: 1fr 1fr; } }
    @media (max-width: 600px) { .warfront-telemetry { grid-template-columns: 1fr; } }
    .subj-reactor {
      display: flex; align-items: center; gap: 13px; padding: 12px 14px;
      background: linear-gradient(135deg, rgba(6,16,38,0.88), rgba(14,10,34,0.84));
      border: 1px solid rgba(0,229,255,0.28);
      clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
    }
    .subj-reactor.chem { border-color: rgba(157,92,255,0.4); }
    .subj-reactor.math { border-color: rgba(245,183,0,0.4); }
    .subj-reactor.sum  { border-color: rgba(255,46,91,0.45); background: linear-gradient(135deg, rgba(28,8,22,0.86), rgba(8,14,34,0.86)); }
    .reactor-ring { width: 58px; height: 58px; flex: 0 0 58px; position: relative; }
    .reactor-ring svg { width: 58px; height: 58px; transform: rotate(-90deg); }
    .reactor-pct {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      font-family: var(--f-disp); font-size: 0.72rem; font-weight: 800; color: #fff;
    }
    .reactor-meta strong { display: block; font-family: var(--f-disp); font-size: 0.8rem; letter-spacing: 1.4px; color: #fff; }
    .reactor-meta span { display: block; font-family: var(--f-mono); font-size: 0.67rem; color: var(--muted); margin-top: 2px; }

    /* Gate Atlas Card Grid */
    .gate-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 8px;
    }
    @media (max-width: 1180px) { .gate-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 740px)  { .gate-grid { grid-template-columns: 1fr; } }

    .gate-card {
      position: relative; padding: 13px 14px;
      background: linear-gradient(150deg, rgba(7,16,36,0.9), rgba(14,10,32,0.86));
      border: 1px solid rgba(0,229,255,0.28);
      border-top: 3px solid var(--cyan);
      clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
      transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .gate-card:hover {
      transform: translateY(-3px);
      border-color: var(--cyan);
      box-shadow: 0 10px 28px rgba(0,229,255,0.2);
    }
    .gate-card.done {
      border-color: rgba(0,230,118,0.45); border-top-color: var(--green);
      background: linear-gradient(150deg, rgba(4,24,22,0.88), rgba(8,14,32,0.88));
    }
    .gate-card.partial {
      border-color: rgba(245,183,0,0.45); border-top-color: var(--gold);
    }
    .gate-card.red-gate {
      border-color: rgba(255,46,91,0.68); border-top-color: var(--red);
      background: linear-gradient(150deg, rgba(34,7,18,0.9), rgba(12,10,28,0.9));
      animation: redGatePulse 2.6s infinite;
    }
    .gate-top { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 7px; }
    .gate-rank {
      font-family: var(--f-mono); font-size: 0.6rem; font-weight: 700; letter-spacing: 1px;
      padding: 2px 7px; border-radius: 3px; border: 1px solid rgba(0,229,255,0.4); color: var(--cyan);
    }
    .gate-card.red-gate .gate-rank { border-color: var(--red); background: var(--red-d); color: #ff8da3; }
    .gate-card.done .gate-rank { border-color: var(--green); background: var(--green-d); color: #80ffb8; }
    .gate-card.partial .gate-rank { border-color: var(--gold); background: var(--gold-d); color: #ffe07d; }

    .gate-title {
      font-family: var(--f-ui); font-size: 0.9rem; font-weight: 700; color: #fff;
      line-height: 1.32; min-height: 38px; margin-bottom: 6px; cursor: pointer;
    }
    .gate-title:hover { color: var(--cyan); }
    .gate-fear-bar {
      font-family: var(--f-mono); font-size: 0.66rem; color: #ff9eb0;
      background: rgba(255,46,91,0.14); border-left: 2px solid var(--red);
      padding: 4px 7px; margin-bottom: 8px; border-radius: 2px;
    }
    .gate-steppers {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 9px;
    }
    .step-box {
      background: rgba(3,8,20,0.88); border: 1px solid rgba(0,229,255,0.2);
      border-radius: 5px; padding: 5px 4px; text-align: center;
    }
    .step-box small { display: block; font-family: var(--f-mono); font-size: 0.56rem; color: var(--muted); margin-bottom: 3px; }
    .step-ctrl { display: flex; align-items: center; justify-content: space-between; gap: 2px; }
    .step-ctrl button {
      padding: 1px 6px !important; font-size: 0.72rem !important; min-width: 22px;
      border-color: rgba(0,229,255,0.3) !important; background: rgba(0,229,255,0.08) !important;
    }
    .step-ctrl strong { font-family: var(--f-mono); font-size: 0.82rem; color: #fff; }
    .gate-foot { display: flex; gap: 6px; align-items: center; justify-content: space-between; }

    /* Compact list hover fix */
    .chap-btn:hover, .chap-btn:focus {
      background: linear-gradient(90deg, rgba(0,229,255,0.14), transparent) !important;
      color: #fff !important; box-shadow: none !important; padding-left: 6px !important;
    }
    .chap-btn::after { display: none !important; }

    /* =====================================================
       ROOM 2: VESSEL FORGE — INTERACTIVE CYBER-ANATOMY
       ===================================================== */
    .vessel-aaa-shell {
      display: grid; grid-template-columns: 330px 1fr; gap: 14px; align-items: start;
    }
    @media (max-width: 1040px) { .vessel-aaa-shell { grid-template-columns: 1fr; } }
    .anatomy-panel {
      position: sticky; top: 72px; padding: 14px;
      background: linear-gradient(165deg, rgba(5,16,32,0.92), rgba(10,12,30,0.9));
      border: 1px solid rgba(0,230,118,0.42);
      clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
      text-align: center;
    }
    .anatomy-stage {
      position: relative; width: 240px; height: 320px; margin: 4px auto 10px;
      background: radial-gradient(circle at 50% 48%, rgba(0,230,118,0.12), transparent 68%);
      overflow: hidden; border-radius: 8px;
    }
    .anatomy-scanline {
      position: absolute; left: 10px; right: 10px; height: 2px;
      background: linear-gradient(90deg, transparent, #00e676, #00e5ff, transparent);
      box-shadow: 0 0 14px #00e676; pointer-events: none;
      animation: scanBeam 3.6s linear infinite;
    }
    .anatomy-svg { width: 100%; height: 100%; filter: drop-shadow(0 0 10px rgba(0,229,255,0.35)); }
    .m-zone {
      cursor: pointer; transition: all 0.22s ease; stroke-width: 1.5;
    }
    .m-zone:hover { filter: brightness(1.45); stroke: #ffffff !important; }
    .m-zone.sel { stroke: #ffffff !important; stroke-width: 2.3 !important; filter: drop-shadow(0 0 10px #00e5ff); }
    .anatomy-legend {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-top: 6px;
    }
    .al-chip {
      padding: 5px 4px !important; font-size: 0.6rem !important; text-align: center;
      border-color: rgba(0,229,255,0.28) !important;
    }
    .al-chip.active {
      border-color: var(--green) !important; background: var(--green-d) !important; color: #80ffb8 !important;
    }

    /* Vessel RPG Power Exercise Cards */
    #exerciseGrid.grid-2 {
      display: grid !important; grid-template-columns: repeat(2, 1fr) !important; gap: 11px !important;
    }
    @media (max-width: 720px) { #exerciseGrid.grid-2 { grid-template-columns: 1fr !important; } }
    .ex-power-card {
      padding: 13px; position: relative;
      background: linear-gradient(145deg, rgba(7,16,36,0.9), rgba(14,11,34,0.86));
      border: 1px solid rgba(0,229,255,0.26); border-left: 3.5px solid var(--muted);
      clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%);
      transition: transform 0.18s ease, box-shadow 0.2s ease, border-color 0.2s ease;
    }
    .ex-power-card:hover { transform: translateY(-2px); border-color: var(--cyan); box-shadow: 0 8px 24px rgba(0,229,255,0.16); }
    .ex-power-card.t-c { border-left-color: var(--cyan); }
    .ex-power-card.t-b { border-left-color: var(--green); }
    .ex-power-card.t-a { border-left-color: var(--violet); }
    .ex-power-card.t-s { border-left-color: var(--gold); box-shadow: inset 0 0 22px rgba(245,183,0,0.1); }
    .ex-big-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 8px 0 6px; }
    .ex-big-num { font-family: var(--f-disp); font-size: 1.55rem; font-weight: 900; color: #fff; line-height: 1; }
    .ex-big-num small { font-family: var(--f-mono); font-size: 0.62rem; color: var(--muted); margin-left: 4px; font-weight: 500; }
    .ex-step-btns { display: flex; gap: 4px; }
    .ex-step-btns button { padding: 4px 8px !important; font-size: 0.68rem !important; }
    .ex-prog-track { width: 100%; height: 5px; border-radius: 99px; background: rgba(255,255,255,0.08); overflow: hidden; }
    .ex-prog-fill { height: 100%; border-radius: 99px; transition: width 0.3s ease; }

    /* =====================================================
       ROOM 3: LOCKDOWN ARENA — RED GATE BOSS SELECTOR & RADAR
       ===================================================== */
    #view-arena > .glass-card {
      min-height: calc(100vh - 84px) !important;
      display: flex !important; flex-direction: column !important;
    }
    #view-arena .grid-2 { flex: 1 !important; align-items: stretch !important; }
    #view-arena .sub-box { display: flex; flex-direction: column; height: 100%; }

    .boss-gate-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin: 8px 0 11px;
    }
    @media (max-width: 640px) { .boss-gate-grid { grid-template-columns: 1fr; } }
    .boss-gate-card {
      text-align: left; padding: 11px 12px; cursor: pointer; text-transform: none; letter-spacing: 0;
      background: linear-gradient(145deg, rgba(10,16,36,0.92), rgba(20,9,32,0.88));
      border: 1px solid rgba(0,229,255,0.3);
      clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
      transition: all 0.2s ease;
    }
    .boss-gate-card:hover { transform: translateY(-2px); border-color: var(--cyan); background: rgba(14,28,58,0.95); color: #fff; }
    .boss-gate-card.active {
      border-color: var(--gold) !important;
      background: linear-gradient(145deg, rgba(44,24,6,0.85), rgba(28,8,24,0.88)) !important;
      box-shadow: 0 0 24px rgba(245,183,0,0.32), inset 0 0 16px rgba(245,183,0,0.14);
    }
    .boss-gate-card.s-rank.active {
      border-color: var(--red) !important;
      background: linear-gradient(145deg, rgba(52,6,18,0.92), rgba(22,6,26,0.9)) !important;
      box-shadow: 0 0 28px rgba(255,46,91,0.45), inset 0 0 18px rgba(255,46,91,0.2);
    }
    .bg-rank { font-family: var(--f-mono); font-size: 0.6rem; letter-spacing: 1.4px; color: var(--cyan); display: block; margin-bottom: 3px; }
    .boss-gate-card.s-rank .bg-rank { color: #ff6b8b; }
    .boss-gate-card strong { display: block; font-family: var(--f-disp); font-size: 0.8rem; letter-spacing: 1px; color: #fff; margin-bottom: 3px; }
    .boss-gate-card small { display: block; font-family: var(--f-mono); font-size: 0.65rem; color: var(--muted); }

    .chip-row { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 9px; }
    .tac-chip { padding: 5px 10px !important; font-size: 0.65rem !important; background: rgba(7,15,34,0.88) !important; border-color: rgba(132,162,192,0.3) !important; color: var(--muted) !important; }
    .tac-chip.active { border-color: var(--cyan) !important; background: var(--cyan-d) !important; color: #fff !important; box-shadow: 0 0 12px rgba(0,229,255,0.28); }
    .tac-chip.gold.active { border-color: var(--gold) !important; background: var(--gold-d) !important; color: #ffe07d !important; }

    .radar-wrap {
      display: flex; align-items: center; justify-content: center; gap: 14px; flex-wrap: wrap;
      padding: 10px; margin-bottom: 10px; border-radius: 8px;
      background: radial-gradient(circle at 50% 50%, rgba(157,92,255,0.14), rgba(4,9,22,0.88) 72%);
      border: 1px solid rgba(157,92,255,0.32);
    }
    #arenaRadarCanvas { width: 250px; height: 220px; display: block; }

    /* =====================================================
       ROOM 4: AI VOICE NEXUS — NEURAL COMMAND BRIDGE
       ===================================================== */
    #view-nexus .nexus-chamber {
      min-height: calc(100vh - 82px) !important;
      display: flex !important; flex-direction: column !important;
    }
    #view-nexus .nexus-grid {
      flex: 1 !important; min-height: calc(100vh - 142px) !important;
      grid-template-columns: 320px 1fr !important;
    }
    @media (max-width: 880px) { #view-nexus .nexus-grid { grid-template-columns: 1fr !important; min-height: auto !important; } }
    #view-nexus .nx-left {
      justify-content: flex-start !important; gap: 11px !important; padding: 16px !important;
    }
    .nx-dossier {
      width: 100%; padding: 10px; border-radius: 6px;
      background: rgba(4,10,24,0.82); border: 1px solid rgba(0,229,255,0.24);
      font-family: var(--f-mono); font-size: 0.67rem; display: flex; flex-direction: column; gap: 5px;
    }
    .nx-dossier div { display: flex; justify-content: space-between; color: var(--muted); }
    .nx-dossier strong { color: #fff; }
    #view-nexus .chat-feed {
      flex: 1 1 auto !important; min-height: 360px !important; max-height: calc(100vh - 305px) !important;
      padding: 16px !important;
    }
    .nx-cmd-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px;
    }
    @media (max-width: 720px) { .nx-cmd-grid { grid-template-columns: 1fr; } }
    .nx-cmd-card {
      text-align: left; padding: 13px 14px; text-transform: none; letter-spacing: 0;
      background: linear-gradient(145deg, rgba(8,18,40,0.86), rgba(20,10,42,0.84));
      border: 1px solid rgba(0,229,255,0.34);
      clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
    }
    .nx-cmd-card:hover { transform: translateY(-2px); border-color: var(--cyan); background: rgba(12,28,60,0.95); color: #fff; }
    .nx-cmd-card span { display: block; font-family: var(--f-mono); font-size: 0.61rem; color: var(--cyan); letter-spacing: 1.2px; margin-bottom: 4px; }
    .nx-cmd-card strong { display: block; font-family: var(--f-disp); font-size: 0.8rem; color: #fff; margin-bottom: 4px; }
    .nx-cmd-card small { display: block; font-family: var(--f-ui); font-size: 0.74rem; color: var(--muted); line-height: 1.38; }

    /* Shadow Extraction Chamber Cards */
    .marshal-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 11px; margin: 10px 0 12px; }
    @media (max-width: 820px) { .marshal-grid { grid-template-columns: 1fr; } }
    .marshal-slot {
      padding: 14px; background: linear-gradient(145deg, rgba(16,10,38,0.92), rgba(6,13,30,0.9));
      border: 1px solid rgba(157,92,255,0.52);
      clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
    }
    .marshal-slot strong { display: block; font-family: var(--f-disp); font-size: 0.8rem; letter-spacing: 1.4px; color: #e9d5ff; margin-bottom: 4px; }
    .marshal-slot small { display: block; font-family: var(--f-mono); font-size: 0.65rem; color: var(--cyan); margin-bottom: 6px; }
    .marshal-slot p { font-size: 0.76rem; color: var(--muted); line-height: 1.45; }
  `;
  document.head.appendChild(st);

  /* -------------------------------------------------------
     2. DYNAMIC PER-ROOM 3D MONARCH LIGHTING SHIFT
     ------------------------------------------------------- */
  const ROOM_THEMES = {
    hub:      { cage: 0x00e5ff, g1: 0x00e5ff, g2: 0x9d5cff, g3: 0xff2e5b },
    syllabus: { cage: 0x00c8ff, g1: 0x00e5ff, g2: 0x3b82f6, g3: 0x9d5cff },
    vessel:   { cage: 0x00e676, g1: 0x00e676, g2: 0x00e5ff, g3: 0xf5b700 },
    arena:    { cage: 0xff2e5b, g1: 0xff2e5b, g2: 0xf5b700, g3: 0xff0044 },
    nexus:    { cage: 0x9d5cff, g1: 0x9d5cff, g2: 0x00e5ff, g3: 0xd946ef }
  };

  function apply3DRoomTheme(view) {
    if (typeof ENGINE3D === "undefined") return;
    const th = ROOM_THEMES[view] || ROOM_THEMES.hub;
    if (ENGINE3D.outerCage?.material?.color) ENGINE3D.outerCage.material.color.setHex(th.cage);
    if (ENGINE3D.gyro1?.material?.color) ENGINE3D.gyro1.material.color.setHex(th.g1);
    if (ENGINE3D.gyro2?.material?.color) ENGINE3D.gyro2.material.color.setHex(th.g2);
    if (ENGINE3D.gyro3?.material?.color) ENGINE3D.gyro3.material.color.setHex(th.g3);
  }

  const origNav = APP.navigate.bind(APP);
  APP.navigate = function (view, subTab) {
    origNav(view, subTab);
    apply3DRoomTheme(view);
    if (view === "arena") { buildArenaBossUI(); drawArenaRadar(); }
    if (view === "nexus") updateNexusDossier();
  };

  /* -------------------------------------------------------
     3. ROOM 1 — JEE WARFRONT: DUNGEON GATE ATLAS + REACTORS
     ------------------------------------------------------- */
  window._sovToggleSylMode = function () {
    sylViewMode = sylViewMode === "cards" ? "list" : "cards";
    APP.renderSyllabus();
    if (typeof SFX !== "undefined") SFX.play("tick");
  };

  window._sovBumpQ = function (cls, id, field, delta) {
    const d = APP.state.syl[cls]?.[id]; if (!d) return;
    d[field] = Math.max(0, (d[field] || 0) + delta);
    STORE.save(APP.state);
    APP.renderSyllabus();
    if (typeof SFX !== "undefined") SFX.play("tick");
  };

  APP.updateReadiness = function () {
    const box = document.getElementById("morpheusReadiness");
    if (!box) return;
    const c = APP.curSylCls, all = DATA.SYLLABUS[c];
    let totDone = 0, totQs = 0, totFears = 0, totRem = 0;
    all.forEach(ch => {
      const d = APP.state.syl[c][ch.id];
      if (d.status === "done") totDone++;
      if (d.fear) totFears++;
      totQs += (d.advQ || 0) + (d.mainsQ || 0) + (d.normQ || 0);
      totRem += (d.rem || 0);
    });

    const ring = (pct, col) => {
      const circ = 138.2, off = circ - (circ * pct) / 100;
      return `<div class="reactor-ring">
        <svg viewBox="0 0 56 56">
          <circle cx="28" cy="28" r="22" fill="none" stroke="rgba(255,255,255,0.09)" stroke-width="5"/>
          <circle cx="28" cy="28" r="22" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${off.toFixed(1)}"/>
        </svg>
        <div class="reactor-pct">${pct}%</div>
      </div>`;
    };

    const subjs = [
      { name: "Physics",   cls: "",     col: "#00e5ff" },
      { name: "Chemistry", cls: "chem", col: "#9d5cff" },
      { name: "Maths",     cls: "math", col: "#f5b700" }
    ];
    const cards = subjs.map(s => {
      const chs = all.filter(x => x.s === s.name);
      const done = chs.filter(x => APP.state.syl[c][x.id]?.status === "done").length;
      const part = chs.filter(x => APP.state.syl[c][x.id]?.status === "partial").length;
      const qs = chs.reduce((a, x) => a + (APP.state.syl[c][x.id]?.advQ||0) + (APP.state.syl[c][x.id]?.mainsQ||0) + (APP.state.syl[c][x.id]?.normQ||0), 0);
      const pct = Math.round(((done + part * 0.45) / Math.max(1, chs.length)) * 100);
      return `<div class="subj-reactor ${s.cls}">
        ${ring(pct, s.col)}
        <div class="reactor-meta">
          <strong style="color:${s.col}">${s.name.toUpperCase()}</strong>
          <span>${done}/${chs.length} Gates Cleared</span>
          <span>${qs} Qs Solved</span>
        </div>
      </div>`;
    }).join("");

    box.style.background = "transparent";
    box.style.border = "none";
    box.style.padding = "0";
    box.innerHTML = `<div class="warfront-telemetry" style="width:100%">
      ${cards}
      <div class="subj-reactor sum">
        <div class="reactor-meta" style="width:100%">
          <strong style="color:#ff8da3">CLASS ${c}TH INTEL</strong>
          <span>Cleared: <b style="color:var(--green)">${totDone}/${all.length}</b> • Qs: <b style="color:var(--cyan)">${totQs}</b></span>
          <span>Red Gates (Fears): <b style="color:var(--red)">${totFears}</b> • Left: <b style="color:#ffe07d">${totRem}</b></span>
          <button class="btn-cyan sm" style="margin-top:6px;width:100%" onclick="_sovToggleSylMode()">
            VIEW: ${sylViewMode === "cards" ? "◈ GATE CARDS (SWITCH LIST)" : "☰ LIST (SWITCH CARDS)"}
          </button>
        </div>
      </div>
    </div>`;
  };

  const origRenderSyl = APP.renderSyllabus.bind(APP);
  APP.renderSyllabus = function () {
    const hdr = document.querySelector("#sylDirectoryPane .syl-cols-hdr");
    if (sylViewMode === "list") {
      if (hdr) hdr.style.display = "";
      origRenderSyl();
      return;
    }
    if (hdr) hdr.style.display = "none";
    const c = APP.curSylCls;
    document.getElementById("sylStageTitle").textContent = `DUNGEON GATE ATLAS // CLASS ${c}TH JEE`;
    document.getElementById("mockLedgerTitle").textContent = `MOCK TESTS SOLVED (CLASS ${c}TH)`;

    const list = DATA.SYLLABUS[c].filter(ch => APP.curSylFilter === "ALL" || ch.s === APP.curSylFilter);
    const container = document.getElementById("sylRowsContainer");
    container.innerHTML = `<div class="gate-grid">${list.map(ch => {
      const d = APP.state.syl[c][ch.id];
      const isRed = Boolean(d.fear && d.fear.trim().length > 0 && d.status !== "done");
      const cardCls = isRed ? "red-gate" : d.status;
      const rankLbl = isRed ? "⚠ RED GATE // FEAR" : d.status === "done" ? "✓ GATE CLEARED" : d.status === "partial" ? "◐ ACTIVE RAID" : "◇ UNEXPLORED";
      const sCls = ch.s === "Chemistry" ? "chem" : ch.s === "Maths" ? "math" : "";
      const tot = (d.advQ || 0) + (d.mainsQ || 0) + (d.normQ || 0);
      return `<div class="gate-card ${cardCls}">
        <div class="gate-top">
          <span class="subj-tag ${sCls}">${ch.s.toUpperCase()}</span>
          <span class="gate-rank">${rankLbl}</span>
        </div>
        <div class="gate-title" onclick="document.getElementById('gcd_${ch.id}').classList.toggle('open')">
          ${UTIL.esc(ch.n)}
        </div>
        ${d.fear ? `<div class="gate-fear-bar">FEAR: ${UTIL.esc(d.fear)}</div>` : ""}
        <div class="gate-steppers">
          <div class="step-box"><small>ADV Qs</small><div class="step-ctrl">
            <button onclick="_sovBumpQ('${c}','${ch.id}','advQ',-1)">-</button>
            <strong>${d.advQ||0}</strong>
            <button onclick="_sovBumpQ('${c}','${ch.id}','advQ',1)">+</button>
          </div></div>
          <div class="step-box"><small>MAINS Qs</small><div class="step-ctrl">
            <button onclick="_sovBumpQ('${c}','${ch.id}','mainsQ',-1)">-</button>
            <strong>${d.mainsQ||0}</strong>
            <button onclick="_sovBumpQ('${c}','${ch.id}','mainsQ',1)">+</button>
          </div></div>
          <div class="step-box"><small>NORM Qs</small><div class="step-ctrl">
            <button onclick="_sovBumpQ('${c}','${ch.id}','normQ',-1)">-</button>
            <strong>${d.normQ||0}</strong>
            <button onclick="_sovBumpQ('${c}','${ch.id}','normQ',1)">+</button>
          </div></div>
        </div>
        <div class="gate-foot">
          <button class="sm" onclick="document.getElementById('gcd_${ch.id}').classList.toggle('open')">⚙ STATUS &amp; FEAR</button>
          <button class="${isRed ? "btn-crimson" : "btn-violet"} sm" onclick="APP.loadQuestFromChat('jee_main','${UTIL.esc(ch.n + " - " + ch.s).replace(/'/g,"\\'")}')">⚔ DEPLOY (${tot} Qs)</button>
        </div>
        <div class="chap-drawer" id="gcd_${ch.id}">
          <div class="st-group">
            <button class="st-btn ${d.status==="done"?"on-done":""}" onclick="APP.setChapStatus('${c}','${ch.id}','done')">✓ Done</button>
            <button class="st-btn ${d.status==="partial"?"on-partial":""}" onclick="APP.setChapStatus('${c}','${ch.id}','partial')">◐ Partial</button>
            <button class="st-btn ${d.status==="none"?"on-none":""}" onclick="APP.setChapStatus('${c}','${ch.id}','none')">○ None</button>
          </div>
          <label class="lbl" style="color:#ff8da3">FEAR / TOUGH AREA</label>
          <input type="text" value="${UTIL.esc(d.fear)}" placeholder="Type tough concept..." style="margin-bottom:6px" onchange="APP.updateChap('${c}','${ch.id}','fear',this.value);APP.renderSyllabus()" />
          <label class="lbl" style="color:#ffe07d">QUESTIONS REMAINING</label>
          <input type="number" min="0" value="${d.rem||0}" onchange="APP.updateChap('${c}','${ch.id}','rem',this.value)" />
        </div>
      </div>`;
    }).join("")}</div>`;

    document.getElementById("tAdv").value = APP.state.tests[c].adv || 0;
    document.getElementById("tMajor").value = APP.state.tests[c].major || 0;
    document.getElementById("tNorm").value = APP.state.tests[c].norm || 0;
    APP.updateReadiness();
  };

  // Shadow Army Chamber Blueprint
  const origShadows = APP.renderShadows.bind(APP);
  APP.renderShadows = function () {
    origShadows();
    const pane = document.getElementById("shadowArmyPane");
    if (!pane || Object.keys(APP.state.shadows).length > 0) return;
    const doneChaps = DATA.SYLLABUS[APP.curSylCls]
      .filter(ch => APP.state.syl[APP.curSylCls][ch.id]?.status === "done" && !APP.state.syl[APP.curSylCls][ch.id]?.fear)
      .slice(0, 4);
    const quickBtns = doneChaps.length
      ? doneChaps.map(ch =>
          `<button class="btn-violet sm" onclick="APP.loadQuestFromChat('calibration','${UTIL.esc(ch.n + " - " + ch.s).replace(/'/g, "\\'")}')">⚔ EXTRACT: ${UTIL.esc(ch.n)}</button>`
        ).join("")
      : `<button class="btn-violet sm" onclick="APP.setSylFilter('ALL', document.querySelector('#sylFilterTabs .tab-pill'))">CLEAR A GATE FIRST TO EXTRACT SHADOWS</button>`;
    pane.innerHTML = `
      <div class="lbl" style="color:#d8b4fe;margin-bottom:4px">[ SHADOW EXTRACTION CHAMBER // 0 SOLDIERS ARISEN ]</div>
      <div class="hint">Score <strong>85%+</strong> on Beru's 5-Q Audit on a Cleared Gate with 0 Fears to command <strong>"ARISE"</strong> and unlock spaced-repetition patrols:</div>
      <div class="marshal-grid">
        <div class="marshal-slot"><strong>STAGE 1 // IGRIS PATROL</strong><small>DAY +7 RECALL CHECK</small><p>Tests formula speed and classic traps one week after mastery so knowledge stays razor sharp.</p></div>
        <div class="marshal-slot"><strong>STAGE 2 // IRON GUARD</strong><small>DAY +21 RETENTION DRILL</small><p>Deep long-term retention raid testing multi-concept JEE Main &amp; Advanced twists.</p></div>
        <div class="marshal-slot"><strong>STAGE 3 // BERU SEAL</strong><small>DAY +45 SOVEREIGN LOCK</small><p>Commander-level exam-day certification locking the chapter permanently into your Shadow Army.</p></div>
      </div>
      <div class="lbl" style="color:#ffe07d;margin-bottom:6px">ELIGIBLE CLEARED GATES READY FOR EXTRACTION:</div>
      <div class="row" style="margin:0">${quickBtns}</div>
    `;
  };

  /* -------------------------------------------------------
     4. ROOM 2 — VESSEL FORGE: INTERACTIVE CYBER-ANATOMY SCANNER
     ------------------------------------------------------- */
  function getMuscleTier(cat) {
    const exs = DATA.EXERCISES.filter(e => e.c === cat);
    let best = 0;
    exs.forEach(e => {
      const v = Number(APP.state.sets[e.id] || 0);
      const norm = e.u === "sec" ? v / 75 : v / 35;
      if (norm > best) best = norm;
    });
    if (best <= 0) return { fill: "rgba(30,60,110,0.42)", stroke: "#3b82f6", lbl: "UNRANKED" };
    if (best >= 1) return { fill: "rgba(245,183,0,0.68)", stroke: "#ffe07d", lbl: "S-RANK" };
    if (best >= 0.62) return { fill: "rgba(157,92,255,0.65)", stroke: "#d8b4fe", lbl: "A-RANK" };
    if (best >= 0.34) return { fill: "rgba(0,230,118,0.6)", stroke: "#80ffb8", lbl: "B-RANK" };
    return { fill: "rgba(0,229,255,0.55)", stroke: "#00e5ff", lbl: "C-RANK" };
  }

  window._sovSelectMuscle = function (cat) {
    APP.curExCat = cat;
    document.querySelectorAll("#exFilterTabs .tab-pill").forEach(b => {
      const txt = b.textContent.toUpperCase();
      const match = (cat === "ALL" && txt.startsWith("ALL")) || txt.includes(cat.split(" ")[0].toUpperCase());
      b.classList.toggle("active", match);
    });
    APP.renderExercises(cat);
    if (typeof SFX !== "undefined") SFX.play("tick");
  };

  window._sovBumpRep = function (id, delta) {
    APP.state.sets[id] = Math.max(0, Number(APP.state.sets[id] || 0) + delta);
    STORE.save(APP.state);
    APP.renderExercises(APP.curExCat);
    if (typeof SFX !== "undefined") SFX.play("tick");
  };

  function ensureVesselShell() {
    const wp = document.getElementById("vesselWorkPane");
    const grid = document.getElementById("exerciseGrid");
    if (!wp || !grid || document.getElementById("vesselAaaShell")) return;
    const shell = document.createElement("div");
    shell.id = "vesselAaaShell";
    shell.className = "vessel-aaa-shell";
    shell.innerHTML = `<div class="anatomy-panel" id="anatomyScannerPanel"></div>`;
    wp.insertBefore(shell, grid);
    shell.appendChild(grid);
  }

  function renderAnatomyScanner() {
    const panel = document.getElementById("anatomyScannerPanel");
    if (!panel) return;
    const cChest = getMuscleTier("Chest & Push");
    const cShld  = getMuscleTier("Shoulders");
    const cBack  = getMuscleTier("Back & Pull");
    const cCore  = getMuscleTier("Core & Abs");
    const cGrip  = getMuscleTier("Gripper & Forearms");
    const cLegs  = getMuscleTier("Legs & Mass");
    const sel = APP.curExCat;

    panel.innerHTML = `
      <div class="lbl" style="color:#80ffb8;letter-spacing:1.5px">◈ HUNTER ANATOMY SCANNER</div>
      <div class="hint" style="margin-bottom:4px">Tap any glowing muscle group to isolate drills</div>
      <div class="anatomy-stage">
        <div class="anatomy-scanline"></div>
        <svg class="anatomy-svg" viewBox="0 0 220 310">
          <!-- Holographic Head & Neck -->
          <circle cx="110" cy="30" r="17" fill="rgba(0,229,255,0.12)" stroke="#00e5ff" stroke-width="1.4"/>
          <rect x="103" y="47" width="14" height="12" rx="3" fill="rgba(0,229,255,0.14)" stroke="#00e5ff" stroke-width="1"/>
          <!-- SHOULDERS -->
          <path class="m-zone ${sel==="Shoulders"?"sel":""}" onclick="_sovSelectMuscle('Shoulders')"
            d="M72,62 Q86,54 96,64 L90,88 L64,84 Z M148,62 Q134,54 124,64 L130,88 L156,84 Z"
            fill="${cShld.fill}" stroke="${cShld.stroke}"><title>Shoulders (${cShld.lbl})</title></path>
          <!-- CHEST -->
          <path class="m-zone ${sel==="Chest & Push"?"sel":""}" onclick="_sovSelectMuscle('Chest & Push')"
            d="M84,66 L109,66 L109,102 Q90,104 82,92 Z M111,66 L136,66 L138,92 Q130,104 111,102 Z"
            fill="${cChest.fill}" stroke="${cChest.stroke}"><title>Chest & Push (${cChest.lbl})</title></path>
          <!-- BACK / LATS WINGS -->
          <path class="m-zone ${sel==="Back & Pull"?"sel":""}" onclick="_sovSelectMuscle('Back & Pull')"
            d="M74,88 L83,96 L88,128 L77,118 Z M146,88 L137,96 L132,128 L143,118 Z"
            fill="${cBack.fill}" stroke="${cBack.stroke}"><title>Back & Pull (${cBack.lbl})</title></path>
          <!-- CORE & ABS -->
          <path class="m-zone ${sel==="Core & Abs"?"sel":""}" onclick="_sovSelectMuscle('Core & Abs')"
            d="M91,105 L129,105 L125,162 L95,162 Z"
            fill="${cCore.fill}" stroke="${cCore.stroke}"><title>Core & Abs (${cCore.lbl})</title></path>
          <!-- FOREARMS & HAND GRIPPER -->
          <path class="m-zone ${sel==="Gripper & Forearms"?"sel":""}" onclick="_sovSelectMuscle('Gripper & Forearms')"
            d="M64,87 L74,90 L67,158 L54,154 Z M156,87 L146,90 L153,158 L166,154 Z"
            fill="${cGrip.fill}" stroke="${cGrip.stroke}"><title>Gripper & Forearms (${cGrip.lbl})</title></path>
          <!-- LEGS & MASS -->
          <path class="m-zone ${sel==="Legs & Mass"?"sel":""}" onclick="_sovSelectMuscle('Legs & Mass')"
            d="M84,167 L107,167 L103,286 L82,286 Z M113,167 L136,167 L138,286 L117,286 Z"
            fill="${cLegs.fill}" stroke="${cLegs.stroke}"><title>Legs & Mass (${cLegs.lbl})</title></path>
        </svg>
      </div>
      <div class="anatomy-legend">
        <button class="al-chip ${sel==="ALL"?"active":""}" onclick="_sovSelectMuscle('ALL')">ALL (26)</button>
        <button class="al-chip ${sel==="Chest & Push"?"active":""}" onclick="_sovSelectMuscle('Chest & Push')">CHEST<br/>${cChest.lbl}</button>
        <button class="al-chip ${sel==="Back & Pull"?"active":""}" onclick="_sovSelectMuscle('Back & Pull')">BACK<br/>${cBack.lbl}</button>
        <button class="al-chip ${sel==="Shoulders"?"active":""}" onclick="_sovSelectMuscle('Shoulders')">SHLDR<br/>${cShld.lbl}</button>
        <button class="al-chip ${sel==="Core & Abs"?"active":""}" onclick="_sovSelectMuscle('Core & Abs')">CORE<br/>${cCore.lbl}</button>
        <button class="al-chip ${sel==="Gripper & Forearms"?"active":""}" onclick="_sovSelectMuscle('Gripper & Forearms')">GRIP<br/>${cGrip.lbl}</button>
        <button class="al-chip ${sel==="Legs & Mass"?"active":""}" style="grid-column:span 3" onclick="_sovSelectMuscle('Legs & Mass')">LEGS &amp; MASS — ${cLegs.lbl}</button>
      </div>
    `;
  }

  APP.renderExercises = function (cat, btn) {
    APP.curExCat = cat;
    ensureVesselShell();
    if (btn) {
      document.querySelectorAll("#exFilterTabs .tab-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    const list = DATA.EXERCISES.filter(e => cat === "ALL" || e.c === cat);
    document.getElementById("exerciseGrid").innerHTML = list.map(e => {
      const val = Number(APP.state.sets[e.id] || 0);
      const isSec = e.u === "sec";
      const sMax = isSec ? 75 : 35, aMin = isSec ? 50 : 22, bMin = isSec ? 30 : 12;
      const tier = val <= 0 ? { lbl: "UNRANKED", cls: "", col: "#84a2c0", next: bMin }
        : val >= sMax ? { lbl: "S-RANK", cls: "t-s", col: "#f5b700", next: sMax }
        : val >= aMin ? { lbl: "A-RANK", cls: "t-a", col: "#9d5cff", next: sMax }
        : val >= bMin ? { lbl: "B-RANK", cls: "t-b", col: "#00e676", next: aMin }
        : { lbl: "C-RANK", cls: "t-c", col: "#00e5ff", next: bMin };
      const pct = Math.min(100, Math.round((val / sMax) * 100));
      return `<div class="ex-power-card ${tier.cls}">
        <div class="row" style="justify-content:space-between;margin-bottom:4px">
          <strong style="font-size:0.86rem;color:#fff">${UTIL.esc(e.n)}</strong>
          <span class="subj-tag chem" style="margin:0;border-color:${tier.col};color:${tier.col}">${tier.lbl}</span>
        </div>
        <div class="hint" style="margin-bottom:4px">${UTIL.esc(e.t)}</div>
        <div class="ex-big-row">
          <div class="ex-big-num">${val}<small>${e.u.toUpperCase()} MAX</small></div>
          <div class="ex-step-btns">
            <button onclick="_sovBumpRep('${e.id}',-1)">-1</button>
            <button class="btn-cyan" onclick="_sovBumpRep('${e.id}',1)">+1</button>
            <button class="btn-green" onclick="_sovBumpRep('${e.id}',5)">+5</button>
          </div>
        </div>
        <div class="ex-prog-track"><div class="ex-prog-fill" style="width:${pct}%;background:${tier.col}"></div></div>
      </div>`;
    }).join("");
    renderAnatomyScanner();
  };

  /* -------------------------------------------------------
     5. ROOM 3 — LOCKDOWN ARENA: RED GATE BOSS CARDS + HEX RADAR
     ------------------------------------------------------- */
  window._sovPickBoss = function (val) {
    const sel = document.getElementById("mkPattern");
    if (sel) sel.value = val;
    document.querySelectorAll(".boss-gate-card").forEach(c => c.classList.toggle("active", c.dataset.pat === val));
    if (typeof SFX !== "undefined") SFX.play("tick");
  };
  window._sovPickSubj = function (val) {
    const sel = document.getElementById("mkSubj");
    if (sel) sel.value = val;
    document.querySelectorAll("[data-mksubj]").forEach(c => c.classList.toggle("active", c.dataset.mksubj === val));
    if (typeof SFX !== "undefined") SFX.play("tick");
  };
  window._sovPickCls = function (val) {
    const sel = document.getElementById("mkClass");
    if (sel) sel.value = val;
    document.querySelectorAll("[data-mkcls]").forEach(c => c.classList.toggle("active", c.dataset.mkcls === val));
    if (typeof SFX !== "undefined") SFX.play("tick");
  };

  function buildArenaBossUI() {
    const setup = document.getElementById("mockSetupPane");
    if (setup && !document.getElementById("bossGateSelector")) {
      const pSel = document.getElementById("mkPattern");
      const sSel = document.getElementById("mkSubj");
      const cSel = document.getElementById("mkClass");
      if (pSel) pSel.style.display = "none";
      if (sSel?.parentElement) sSel.parentElement.style.display = "none";

      const curP = pSel?.value || "mini";
      const curS = sSel?.value || "Mixed PCM";
      const curC = cSel?.value || "11";

      const box = document.createElement("div");
      box.id = "bossGateSelector";
      box.innerHTML = `
        <div class="boss-gate-grid">
          <button type="button" class="boss-gate-card ${curP==="mini"?"active":""}" data-pat="mini" onclick="_sovPickBoss('mini')">
            <span class="bg-rank">C-RANK // SPEED GATE</span>
            <strong>MINI JEE MAIN SPRINT</strong>
            <small>10 Qs • 25m Timer • +15m Vault</small>
          </button>
          <button type="button" class="boss-gate-card ${curP==="main"?"active":""}" data-pat="main" onclick="_sovPickBoss('main')">
            <span class="bg-rank">A-RANK // MAJOR RAID</span>
            <strong>MAJOR JEE MAIN MOCK</strong>
            <small>15 Qs • 45m Timer • +25m Vault</small>
          </button>
          <button type="button" class="boss-gate-card s-rank ${curP==="adv"?"active":""}" data-pat="adv" onclick="_sovPickBoss('adv')">
            <span class="bg-rank">S-RANK // CRIMSON RED GATE</span>
            <strong>JEE ADVANCED PAPER</strong>
            <small>10 Hard Qs • 45m • +35m Vault</small>
          </button>
          <button type="button" class="boss-gate-card ${curP==="boards"?"active":""}" data-pat="boards" onclick="_sovPickBoss('boards')">
            <span class="bg-rank">CROWN // CBSE TRIAL</span>
            <strong>CLASS 12 BOARDS MOCK</strong>
            <small>10 Qs • 30m Timer • +15m Vault</small>
          </button>
        </div>
        <label class="lbl">SUBJECT TARGET &amp; STANDARD</label>
        <div class="chip-row">
          ${["Mixed PCM","Physics","Chemistry","Maths"].map(s =>
            `<button type="button" class="tac-chip ${curS===s?"active":""}" data-mksubj="${s}" onclick="_sovPickSubj('${s}')">${s.toUpperCase()}</button>`
          ).join("")}
          <button type="button" class="tac-chip gold ${curC==="11"?"active":""}" data-mkcls="11" onclick="_sovPickCls('11')">CLASS 11</button>
          <button type="button" class="tac-chip gold ${curC==="12"?"active":""}" data-mkcls="12" onclick="_sovPickCls('12')">CLASS 12</button>
        </div>
      `;
      const customInp = document.getElementById("mkCustomTopics");
      if (customInp) setup.insertBefore(box, customInp);
      const genBtn = document.getElementById("genMockBtn");
      if (genBtn) genBtn.textContent = "⚔ BREACH BOSS GATE & LAUNCH TIMED MOCK";
    }

    const mList = document.getElementById("arenaMasteryList");
    if (mList && !document.getElementById("arenaRadarWrap")) {
      const rw = document.createElement("div");
      rw.id = "arenaRadarWrap";
      rw.className = "radar-wrap";
      rw.innerHTML = `<canvas id="arenaRadarCanvas"></canvas>`;
      mList.parentElement.insertBefore(rw, mList);
    }
  }

  function drawArenaRadar() {
    const cv = document.getElementById("arenaRadarCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 250, H = 220;
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    // Compute live 6-axis hunter scores (0.18 .. 1.0)
    const c = APP.curSylCls;
    const subjPct = s => {
      const chs = DATA.SYLLABUS[c].filter(x => x.s === s);
      const done = chs.filter(x => APP.state.syl[c][x.id]?.status === "done").length;
      return Math.max(0.18, Math.min(1, 0.18 + (done / Math.max(1, chs.length)) * 0.82));
    };
    const vals = [
      { lbl: "PHYSICS", v: subjPct("Physics") },
      { lbl: "CHEM",    v: subjPct("Chemistry") },
      { lbl: "MATHS",   v: subjPct("Maths") },
      { lbl: "STRENGTH", v: Math.max(0.2, Math.min(1, Object.values(APP.state.sets).reduce((a,b)=>a+b,0) / 180)) },
      { lbl: "DISCIPLINE", v: Math.max(0.18, Math.min(1, 1 - APP.state.strikes * 0.14)) },
      { lbl: "SHADOWS", v: Math.max(0.18, Math.min(1, 0.18 + Object.keys(APP.state.shadows).length * 0.15)) }
    ];

    const cx = W / 2, cy = H / 2 + 4, R = 74;
    // Concentric Hex Grid
    [0.33, 0.66, 1.0].forEach(scale => {
      ctx.beginPath();
      vals.forEach((_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
        const x = cx + Math.cos(a) * R * scale, y = cy + Math.sin(a) * R * scale;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.strokeStyle = scale === 1 ? "rgba(0,229,255,0.42)" : "rgba(157,92,255,0.22)";
      ctx.lineWidth = 1; ctx.stroke();
    });

    // Spokes + Labels
    ctx.font = "700 9px JetBrains Mono, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    vals.forEach((item, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
      ctx.strokeStyle = "rgba(0,229,255,0.18)"; ctx.stroke();
      ctx.fillStyle = "#eaf4ff";
      ctx.fillText(item.lbl, cx + Math.cos(a) * (R + 22), cy + Math.sin(a) * (R + 16));
    });

    // Glowing Hunter Polygon
    ctx.beginPath();
    vals.forEach((item, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
      const x = cx + Math.cos(a) * R * item.v, y = cy + Math.sin(a) * R * item.v;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = "rgba(255,46,91,0.28)";
    ctx.strokeStyle = "#00e5ff";
    ctx.lineWidth = 2.2;
    ctx.fill(); ctx.stroke();

    // Glowing Vertex Nodes
    vals.forEach((item, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 6;
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R * item.v, cy + Math.sin(a) * R * item.v, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff"; ctx.fill();
    });
  }

  /* -------------------------------------------------------
     6. ROOM 4 — AI VOICE NEXUS: NEURAL COMMAND BRIDGE
     ------------------------------------------------------- */
  function updateNexusDossier() {
    const left = document.querySelector("#view-nexus .nx-left");
    if (!left) return;
    let dos = document.getElementById("nxLiveDossier");
    if (!dos) {
      dos = document.createElement("div");
      dos.id = "nxLiveDossier";
      dos.className = "nx-dossier";
      const quick = document.getElementById("nxQuickList");
      if (quick) left.insertBefore(dos, quick); else left.appendChild(dos);
    }
    const b = APP.computeBMI(APP.state.profile.h, APP.state.profile.w);
    const fears = DATA.SYLLABUS[APP.curSylCls].filter(ch => APP.state.syl[APP.curSylCls][ch.id]?.fear).length;
    dos.innerHTML = `
      <div><span>HUNTER RANK</span><strong style="color:var(--cyan)">${APP.getRank(APP.state.level)} LV.${APP.state.level}</strong></div>
      <div><span>RED GATES (FEARS)</span><strong style="color:#ff8da3">${fears} ACTIVE</strong></div>
      <div><span>BULK METRICS</span><strong style="color:#80ffb8">${b ? `BMI ${b.bmi} • ${b.kcal} kcal` : "UNSET"}</strong></div>
      <div><span>ACTIVE QUESTS</span><strong style="color:#ffe07d">${APP.state.quests.length} DEPLOYED</strong></div>
    `;
  }

  if (typeof NEXUS !== "undefined") {
    const origNxRender = NEXUS.render.bind(NEXUS);
    NEXUS.render = function () {
      origNxRender();
      updateNexusDossier();
      const feed = document.getElementById("chatFeed");
      if (feed && APP.state.chatLog.length === 0) {
        feed.innerHTML = `
          <div class="c-msg ai" style="max-width:100%">
            <div class="lbl">[MORPHEUS × BERU // NEURAL LINK ACTIVE]</div>
            Your live JEE Syllabus, Fears, Workouts, Pintola Bulk Metrics, and Skincare state are synchronized. Select a Tactical Protocol below or speak via Mic:
          </div>
          <div class="nx-cmd-grid">
            <button class="nx-cmd-card" onclick="document.getElementById('chatInput').value='Attack my hardest JEE chapter Fear right now with a sharp concept breakdown + 2 practice traps';NEXUS.send(false)">
              <span>PROTOCOL 01 // JEE WARFRONT</span>
              <strong>⚔ DESTROY A RED GATE FEAR</strong>
              <small>Target your logged Fear chapters with concise formulas, traps &amp; YouTube links.</small>
            </button>
            <button class="nx-cmd-card" onclick="document.getElementById('chatInput').value='Build my complete schedule for today combining JEE study, no-equip + Hand Gripper workout, Pintola PB/Oats bulk fuel, and skincare';NEXUS.send(false)">
              <span>PROTOCOL 02 // FULL DAY OPS</span>
              <strong>⚡ SOVEREIGN BATTLE PLAN</strong>
              <small>Auto-balanced schedule tuned to your current energy state and upcoming exams.</small>
            </button>
            <button class="nx-cmd-card" onclick="document.getElementById('chatInput').value='Design today\\'s high-intensity no-equipment + Hand Gripper bulk workout based on my logged 1-set max reps';NEXUS.send(false)">
              <span>PROTOCOL 03 // VESSEL FORGE</span>
              <strong>💪 GRIPPER &amp; HYPERTROPHY DRILL</strong>
              <small>Progressive overload sets using only bodyweight + Hand Gripper + Pintola fuel.</small>
            </button>
            <button class="nx-cmd-card" onclick="document.getElementById('chatInput').value='Audit my skincare routine and give me a high-calorie Pintola High Protein Peanut Butter + Protein Oats smoothie recipe for my BMI';NEXUS.send(false)">
              <span>PROTOCOL 04 // ALCHEMY</span>
              <strong>🔥 BULK FUEL &amp; SKIN AUDIT</strong>
              <small>Calorie-surplus Indian bulk shake + AM/PM skincare tweaks synced to your profile.</small>
            </button>
          </div>
        `;
      }
    };
  }

  // Initialize active view right away
  apply3DRoomTheme(APP.curView);
  if (APP.curView === "syllabus") { APP.renderSyllabus(); APP.renderShadows(); }
  if (APP.curView === "vessel") APP.renderExercises(APP.curExCat);
  if (APP.curView === "arena") { buildArenaBossUI(); drawArenaRadar(); }
  if (APP.curView === "nexus") NEXUS.render();
})();