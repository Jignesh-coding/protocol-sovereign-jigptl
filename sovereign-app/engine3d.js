/* =========================================================
   PROTOCOL: SOVEREIGN v8.1 — "ARISE" CINEMA & GLSL 3D ENGINE
   6.8s Double Dungeon Awakening • Sharp Crystalline GLSL Core
   Zero-Bleed Plasma Glass • Unobstructed 3D Orbit • AI Failover
   ========================================================= */
const ENGINE3D = {
  scene: null, camera: null, renderer: null,
  coreGroup: null, shaderMat: null, outerCage: null, innerHeart: null, runePlane: null,
  gyro1: null, gyro2: null, gyro3: null, floorGrid: null,
  vortexPoints: null, vortexBase: null, warpStars: null, warpGates: [],
  portals3D: [], lightningLines: [], shockwave: null, shockwave2: null, riftMesh: null,
  rafId: null, clock: 0, mx: 0, my: 0, shake: 0,
  introActive: true, introStart: 0, introStage: 0,
  hoverOrbit: false, warping: false, fxLite: false, fallback2d: false,
  portalNodes: [], tetherSvg: null,

  /* -------------------------------------------------------
     1. INJECT ZERO-BLEED v8.1 HOLOGRAPHIC CSS & ARISE HUD
     ------------------------------------------------------- */
  injectOverhaulUI() {
    document.getElementById("sovV8Style")?.remove();
    const style = document.createElement("style");
    style.id = "sovV8Style";
    style.textContent = `
      @property --ha { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
      @keyframes haSpin { to { --ha: 360deg; } }
      @keyframes v8Unfold {
        0%   { opacity: 0; transform: scaleX(0.06) scaleY(0.94); filter: brightness(2.2) blur(4px); }
        50%  { opacity: 1; transform: scaleX(1.01) scaleY(1); filter: brightness(1.25); }
        100% { opacity: 1; transform: scaleX(1) scaleY(1); filter: brightness(1); }
      }
      @keyframes v8Flash { 0% { opacity: 0.96; } 100% { opacity: 0; } }
      @keyframes v8Ripple { 0% { transform: translate(-50%,-50%) scale(0.15); opacity: 0.9; } 100% { transform: translate(-50%,-50%) scale(3); opacity: 0; } }
      @keyframes glitchJitter {
        0%, 100% { transform: translate(0,0); text-shadow: -2px 0 #00e5ff, 2px 0 #ff2e5b; }
        25% { transform: translate(-2px,1px); text-shadow: 3px 0 #ff2e5b, -3px 0 #00e5ff; }
        50% { transform: translate(2px,-1px); text-shadow: -3px 0 #9d5cff, 3px 0 #00e5ff; }
        75% { transform: translate(-1px,-1px); text-shadow: 2px 0 #00e5ff, -2px 0 #ff2e5b; }
      }
      @keyframes ariseBoom {
        0%   { opacity: 0; transform: scale(2.4); letter-spacing: 38px; filter: blur(14px) brightness(3); }
        22%  { opacity: 1; transform: scale(1.0); letter-spacing: 22px; filter: blur(0) brightness(1.5); }
        75%  { opacity: 1; transform: scale(1.06); letter-spacing: 26px; filter: blur(0) brightness(1.2); }
        100% { opacity: 0; transform: scale(1.25); letter-spacing: 42px; filter: blur(8px); }
      }

      body { padding: 62px 14px 16px !important; overflow-x: hidden; }
      .top-hud {
        width: calc(100vw - 24px) !important; max-width: none !important; top: 8px !important;
        background: rgba(3, 9, 22, 0.78) !important; border-radius: 5px !important;
        border: 1px solid rgba(0, 229, 255, 0.45) !important;
        box-shadow: 0 0 28px rgba(0, 229, 255, 0.16), inset 0 0 18px rgba(157, 92, 255, 0.12) !important;
      }
      .view-stage { max-width: none !important; width: 100% !important; }
      .view-stage.active { animation: v8Unfold 0.44s cubic-bezier(0.16,1,0.3,1) !important; }

      /* Full-Bleed Zero-Empty-Space 3-Column Cockpit */
      #view-hub .hub-grid {
        display: grid !important;
        grid-template-columns: 345px 1fr 370px !important;
        gap: 14px !important;
        min-height: calc(100vh - 82px) !important;
        align-items: stretch !important;
      }
      .hub-left-stack { display: flex; flex-direction: column; gap: 12px; height: 100%; }
      .hub-left-stack .glass-card:last-child { flex: 1; display: flex; flex-direction: column; }
      #vaultCard { height: 100%; display: flex; flex-direction: column; }
      #vaultCard .quest-scroll { flex: 1; max-height: none !important; min-height: 180px; }

      .hub-center-spacer {
        position: relative !important; min-height: calc(100vh - 90px) !important;
        display: flex !important; flex-direction: column !important;
        justify-content: space-between !important; align-items: center !important;
        pointer-events: none;
      }
      .center-top-telemetry {
        pointer-events: auto; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; justify-content: center;
        padding: 6px 14px; border-radius: 4px;
        background: rgba(4, 12, 28, 0.68); backdrop-filter: blur(12px);
        border: 1px solid rgba(0, 229, 255, 0.34);
        font-family: var(--f-mono); font-size: 0.67rem; letter-spacing: 1.2px; color: var(--cyan);
      }
      .center-bottom-dock {
        pointer-events: auto; width: min(560px, 100%);
        display: flex; flex-direction: column; gap: 8px; align-items: center;
      }
      .quick-ai-bar {
        width: 100%; display: flex; gap: 7px; padding: 8px;
        background: rgba(5, 13, 30, 0.78); backdrop-filter: blur(18px);
        border: 1px solid rgba(0, 229, 255, 0.45);
        clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
        box-shadow: 0 0 26px rgba(0, 229, 255, 0.2), inset 0 0 16px rgba(157, 92, 255, 0.14);
      }

      /* ZERO-BLEED Chamfered Solo Leveling Glass + Masked Racing Plasma Border */
      .glass-card, .nexus-chamber {
        position: relative !important;
        background: linear-gradient(155deg, rgba(6, 13, 30, 0.76), rgba(11, 8, 28, 0.72)) !important;
        background-image: linear-gradient(155deg, rgba(6, 13, 30, 0.76), rgba(11, 8, 28, 0.72)) !important;
        border: 1px solid rgba(0, 229, 255, 0.26) !important;
        border-radius: 4px !important;
        backdrop-filter: blur(16px) saturate(135%) !important;
        clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px);
        box-shadow: 0 10px 34px rgba(0, 0, 0, 0.65), inset 0 0 24px rgba(0, 229, 255, 0.06) !important;
        animation: none !important;
      }
      .glass-card::before, .nexus-chamber::before {
        content: "";
        position: absolute; inset: 0; padding: 1.5px; pointer-events: none; z-index: 5;
        background: conic-gradient(from var(--ha), rgba(0,229,255,0.9), rgba(157,92,255,0.2), rgba(255,46,91,0.85), rgba(0,229,255,0.18), rgba(0,229,255,0.9));
        -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        -webkit-mask-composite: xor;
        mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        mask-composite: exclude;
        animation: haSpin 7s linear infinite;
      }
      .glass-card.crimson-lock {
        background: linear-gradient(155deg, rgba(32, 6, 16, 0.84), rgba(14, 5, 18, 0.8)) !important;
      }
      .glass-card.crimson-lock::before {
        background: conic-gradient(from var(--ha), #ff2e5b, rgba(255,46,91,0.15), #f5b700, #ff2e5b);
      }

      /* True 3D-Projected Unobstructed Orbiting Portal Nodes (Desktop) */
      @media (min-width: 1121px) {
        .portal-hud-ring {
          position: fixed !important; inset: 0 !important;
          display: block !important; pointer-events: none !important;
          z-index: 45; margin: 0 !important;
        }
        .portal-hud-ring .portal-node {
          position: fixed !important; left: 0; top: 0; width: 168px !important;
          pointer-events: auto !important; transform-origin: center center;
          background: linear-gradient(135deg, rgba(5, 15, 36, 0.82), rgba(18, 9, 40, 0.78)) !important;
          backdrop-filter: blur(12px);
          clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
          box-shadow: 0 0 20px rgba(0, 229, 255, 0.22);
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s !important;
        }
        .portal-hud-ring .portal-node:hover {
          background: rgba(8, 28, 60, 0.95) !important;
          box-shadow: 0 0 34px rgba(0, 229, 255, 0.68) !important;
          z-index: 120 !important;
        }
        #portalTetherSvg { position: fixed; inset: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: 30; }
      }
      @media (max-width: 1120px) {
        #view-hub .hub-grid { grid-template-columns: 1fr !important; min-height: auto !important; }
        .hub-center-spacer { min-height: 220px !important; }
        #portalTetherSvg { display: none; }
      }

      /* NEW 6.8s DOUBLE DUNGEON // ARISE AWAKENING OVERLAY */
      #awakeningOverlay {
        background: radial-gradient(circle at 50% 50%, rgba(4, 10, 26, 0.12), rgba(2, 4, 10, 0.78) 82%) !important;
      }
      .qual-box {
        position: relative; width: min(560px, 90vw); padding: 18px 24px; text-align: center;
        background: rgba(4, 10, 26, 0.86); backdrop-filter: blur(16px);
        border: 1.5px solid var(--cyan);
        clip-path: polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px);
        box-shadow: 0 0 42px rgba(0, 229, 255, 0.4), inset 0 0 24px rgba(255, 46, 91, 0.18);
        transition: opacity 0.4s ease, transform 0.4s ease;
      }
      .qual-box.crimson { border-color: var(--red); box-shadow: 0 0 50px rgba(255, 46, 91, 0.55); }
      .qual-box.hide { opacity: 0; transform: scale(0.85); pointer-events: none; }
      .qual-alert {
        display: inline-block; font-family: var(--f-mono); font-size: 0.72rem; font-weight: 800; letter-spacing: 3px;
        color: #ff6b8b; border: 1px solid var(--red); background: rgba(255, 46, 91, 0.14);
        padding: 3px 11px; margin-bottom: 10px;
      }
      .qual-headline {
        font-family: var(--f-disp); font-size: clamp(1.02rem, 2.8vw, 1.48rem); font-weight: 800; letter-spacing: 2px;
        color: #fff; line-height: 1.4; animation: glitchJitter 2.4s infinite;
      }
      .qual-sub { font-family: var(--f-mono); font-size: 0.74rem; color: var(--cyan); margin: 10px 0 12px; letter-spacing: 1.4px; }
      .arise-flare {
        position: fixed; inset: 0; display: none; align-items: center; justify-content: center; pointer-events: none; z-index: 4050;
        font-family: var(--f-disp); font-size: clamp(3rem, 11vw, 7.2rem); font-weight: 900;
        background: linear-gradient(180deg, #ffffff 15%, #00e5ff 55%, #9d5cff 100%);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        filter: drop-shadow(0 0 28px rgba(0, 229, 255, 0.9)) drop-shadow(0 0 60px rgba(157, 92, 255, 0.85));
      }
      .arise-flare.fire { display: flex; animation: ariseBoom 1.7s cubic-bezier(0.16, 1, 0.3, 1) forwards; }

      .flash-burst {
        position: fixed; inset: 0; z-index: 4100; pointer-events: none;
        background: radial-gradient(circle, rgba(255,255,255,0.96), rgba(0,229,255,0.6) 40%, rgba(157,92,255,0.3) 70%, transparent 90%);
        animation: v8Flash 0.78s ease-out forwards;
      }
      .holo-ripple {
        position: fixed; width: 32px; height: 32px; border-radius: 50%;
        border: 1.5px solid var(--cyan); box-shadow: 0 0 14px var(--cyan);
        pointer-events: none; z-index: 9999; animation: v8Ripple 0.55s ease-out forwards;
      }
      .intel-mini-row {
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
        padding: 6px 8px; border-radius: 5px; background: rgba(4, 10, 24, 0.84);
        border-left: 2.5px solid var(--cyan); font-size: 0.74rem; margin-bottom: 5px;
      }
      .intel-mini-row.warn { border-left-color: var(--red); color: #ffb3c1; }
      .intel-mini-row.gold { border-left-color: var(--gold); color: #ffe07d; }
    `;
    document.head.appendChild(style);

    // Upgrade Awakening Overlay HTML to Double Dungeon // ARISE Cinema
    const ov = document.getElementById("awakeningOverlay");
    if (ov) {
      ov.innerHTML = `
        <div class="qual-box crimson" id="qualBox">
          <div class="qual-alert" id="qualTag">[ ! ] SYSTEM NOTIFICATION</div>
          <div class="qual-headline" id="qualHeadline">YOU HAVE ACQUIRED THE QUALIFICATIONS TO BE A PLAYER.</div>
          <div class="qual-sub" id="awakeningLog">INITIALIZING HEARTBEAT SYNC // ABYSSAL RIFT DETECTED...</div>
          <div class="awakening-bar"><div class="awakening-fill" id="awakeningFill"></div></div>
        </div>
        <div class="arise-flare" id="ariseFlare">ARISE</div>
        <button class="skip-intro-btn" onclick="ENGINE3D.skipIntro()">SKIP AWAKENING ⏭</button>
      `;
    }

    // Add Replay Intro button to top HUD
    const hudRight = document.querySelector(".hud-right");
    if (hudRight && !document.getElementById("replayIntroBtn")) {
      hudRight.insertAdjacentHTML("afterbegin",
        `<button class="hud-icon-btn" id="replayIntroBtn" onclick="ENGINE3D.replayIntro()" title="Replay 6.8s ARISE Cinema (with Sound)">▶ INTRO</button>`
      );
    }

    // Left Monolith + Tactical Radar Card
    const hubGrid = document.querySelector("#view-hub .hub-grid");
    if (hubGrid && !document.getElementById("tacticalIntelCard")) {
      const leftCard = hubGrid.children[0];
      const leftStack = document.createElement("div");
      leftStack.className = "hub-left-stack";
      hubGrid.insertBefore(leftStack, leftCard);
      leftStack.appendChild(leftCard);

      const intel = document.createElement("section");
      intel.className = "glass-card violet";
      intel.id = "tacticalIntelCard";
      intel.innerHTML = `
        <div class="panel-hdr">
          <span>◈ TACTICAL RADAR &amp; UPCOMING</span>
          <span id="intelPatrolBadge" style="color:#ffe07d">LIVE</span>
        </div>
        <div id="intelEventsBox" style="margin-bottom:8px"></div>
        <div class="lbl" style="margin-bottom:5px">RECENT SYSTEM AUDIT</div>
        <div class="log-stream" id="hubMiniLogs" style="flex:1;max-height:175px"></div>
      `;
      leftStack.appendChild(intel);
    }

    // Center Telemetry Strip & Floating Command Bar
    const center = document.querySelector(".hub-center-spacer");
    if (center && !document.getElementById("centerTopTele")) {
      const dirBox = document.getElementById("hubDirectiveBox");
      center.innerHTML = `
        <div class="center-top-telemetry" id="centerTopTele">
          <span>MONARCH SINGULARITY // ACTIVE</span>
          <span style="color:var(--muted)">|</span>
          <span style="color:#ffe07d">HOVER PORTALS TO LOCK ORBIT</span>
        </div>
        <div class="center-bottom-dock" id="centerBottomDock">
          <div class="quick-ai-bar">
            <input type="text" id="hubQuickAsk" placeholder="Command Morpheus × Beru (JEE doubt, workout, diet, exam date)..."
              onkeydown="if(event.key==='Enter')ENGINE3D.quickAskAI()" />
            <button class="btn-cyan" onclick="ENGINE3D.quickAskAI()">⚡ ASK AI</button>
            <button class="btn-gold" onclick="ENGINE3D.warpTo('arena')">📝 MOCK</button>
          </div>
        </div>
      `;
      if (dirBox) document.getElementById("centerBottomDock").prepend(dirBox);
    }

    // SVG Laser Tether Layer
    if (!document.getElementById("portalTetherSvg")) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "portalTetherSvg";
      svg.innerHTML = Array.from({ length: 5 }, (_, i) =>
        `<line id="pTeth_${i}" stroke="rgba(0,229,255,0.28)" stroke-width="1.2" stroke-dasharray="4 6" />`
      ).join("");
      document.body.appendChild(svg);
      this.tetherSvg = svg;
    }

    this.portalNodes = Array.from(document.querySelectorAll(".portal-hud-ring .portal-node"));
    this.portalNodes.forEach(n => {
      n.addEventListener("mouseenter", () => { this.hoverOrbit = true; });
      n.addEventListener("mouseleave", () => { this.hoverOrbit = false; });
    });

    document.addEventListener("click", e => {
      if (this.fxLite) return;
      const r = document.createElement("div");
      r.className = "holo-ripple"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
      document.body.appendChild(r); setTimeout(() => r.remove(), 560);
    });
  },

  quickAskAI() {
    const inp = document.getElementById("hubQuickAsk");
    const q = inp?.value.trim();
    if (!q) { this.warpTo("nexus"); return; }
    inp.value = "";
    APP.navigate("nexus");
    const ci = document.getElementById("chatInput");
    if (ci) { ci.value = q; NEXUS.send(false); }
  },

  /* -------------------------------------------------------
     2. SYNTHESIZED CINEMA AUDIO (HEARTBEAT, SWELL, ARISE BOOM)
     ------------------------------------------------------- */
  playCinemaSFX(phase) {
    if (!APP?.state?.sfxOn || typeof SFX === "undefined") return;
    try {
      SFX.ensure();
      const ctx = SFX.ctx; if (!ctx || ctx.state !== "running") return;
      const t = ctx.currentTime;
      const osc = (type, f1, f2, dur, vol, delay = 0) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(f1, t + delay);
        if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + delay + dur);
        g.gain.setValueAtTime(0.0001, t + delay);
        g.gain.exponentialRampToValueAtTime(vol, t + delay + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, t + delay + dur);
        o.connect(g); g.connect(ctx.destination);
        o.start(t + delay); o.stop(t + delay + dur + 0.04);
      };
      if (phase === "heartbeat") {
        osc("sine", 68, 34, 0.22, 0.16, 0);
        osc("sine", 56, 30, 0.26, 0.12, 0.24);
        osc("sine", 68, 34, 0.22, 0.18, 0.85);
        osc("sine", 56, 30, 0.28, 0.14, 1.09);
      } else if (phase === "implode") {
        osc("sawtooth", 55, 220, 1.65, 0.055, 0);
        osc("triangle", 110, 440, 1.65, 0.045, 0.1);
      } else if (phase === "arise") {
        osc("sine", 140, 28, 1.35, 0.26, 0);        // Deep sub-bass drop
        osc("sawtooth", 92, 46, 0.85, 0.08, 0.02);  // Monarch roar
        osc("triangle", 523.25, 1046.5, 0.9, 0.07, 0.06); // Crystalline harmonic
        osc("sine", 783.99, 1567.98, 1.1, 0.055, 0.12);
      }
    } catch {}
  },

  /* -------------------------------------------------------
     3. SYNC INTEL CARD, ARCANE VOICE CORE & AI AUTO-FAILOVER
     ------------------------------------------------------- */
  patchAppAndAI() {
    if (typeof APP !== "undefined" && !APP._v8Patched) {
      APP._v8Patched = true;
      const origRender = APP.render.bind(APP);
      APP.render = function () {
        origRender();
        const evBox = document.getElementById("intelEventsBox");
        if (evBox) {
          const st = APP.state, today = new Date(); today.setHours(0, 0, 0, 0);
          const evHtml = st.events.slice(0, 3).map(ev => {
            const d = Math.ceil((new Date(ev.date) - today) / 86400000);
            return `<div class="intel-mini-row ${d <= 7 && ev.type === "exam" ? "warn" : "gold"}">
              <span>${ev.type === "holiday" ? "☀" : "🎯"} ${UTIL.esc(ev.title)}</span>
              <strong>${d === 0 ? "TODAY" : d > 0 ? `IN ${d}D` : `${Math.abs(d)}D AGO`}</strong></div>`;
          }).join("");
          const sh = Object.values(st.shadows);
          const due = sh.filter(s => Date.now() >= s.nextPatrol).length;
          const b = APP.computeBMI(st.profile.h, st.profile.w);
          evBox.innerHTML = evHtml ||
            `<div class="intel-mini-row gold"><span>👤 Shadow Army: ${sh.length} Extracted</span><strong>${due} Patrols Due</strong></div>
             <div class="intel-mini-row"><span>💪 Bulk Target</span><strong>${b ? `${b.kcal} kcal • ${b.prot}g P` : "Set BMI"}</strong></div>`;
          const pBadge = document.getElementById("intelPatrolBadge");
          if (pBadge) pBadge.textContent = `${st.shards.length} SHARDS • ${sh.length} SHADOWS`;
        }
        const mLog = document.getElementById("hubMiniLogs");
        if (mLog) {
          mLog.innerHTML = APP.state.logs.slice(0, 8).map(l =>
            `<div class="log-row ${l.t === "v" ? "v" : l.t === "r" ? "r" : ""}">[${UTIL.esc(l.time)}] ${UTIL.esc(l.msg)}</div>`
          ).join("");
        }
      };
      APP.render();
    }

    // Upgrade AI Nexus Voice Core to Arcane Multi-Ring Reactor
    if (typeof NEXUS !== "undefined" && !NEXUS._v8Core) {
      NEXUS._v8Core = true;
      NEXUS.startVoiceCore = function () {
        if (this.raf) return;
        const c = document.getElementById("voiceCoreCanvas"); if (!c) return;
        const ctx = c.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2);
        c.width = 190 * dpr; c.height = 190 * dpr; ctx.scale(dpr, dpr);
        const draw = () => {
          if (APP.curView !== "nexus") { this.raf = null; return; }
          const cx = 95, cy = 95; ctx.clearRect(0, 0, 190, 190);
          this.angle += this.coreMode === "thinking" ? 0.065 : this.coreMode === "listening" ? 0.03 : 0.015;
          const pal = {
            standby:   { c1: "0,229,255",  c2: "157,92,255", c3: "255,46,91" },
            listening: { c1: "0,230,118",  c2: "0,229,255",  c3: "157,92,255" },
            thinking:  { c1: "157,92,255", c2: "245,183,0",  c3: "255,46,91" },
            speaking:  { c1: "245,183,0",  c2: "0,229,255",  c3: "255,46,91" }
          }[this.coreMode] || { c1: "0,229,255", c2: "157,92,255", c3: "255,46,91" };

          ctx.save(); ctx.translate(cx, cy); ctx.rotate(this.angle * 0.45);
          for (let i = 0; i < 48; i++) {
            const a = (i / 48) * Math.PI * 2, len = i % 4 === 0 ? 7 : 3;
            ctx.beginPath(); ctx.moveTo(Math.cos(a) * 86, Math.sin(a) * 86); ctx.lineTo(Math.cos(a) * (86 - len), Math.sin(a) * (86 - len));
            ctx.strokeStyle = i % 4 === 0 ? `rgba(${pal.c1},0.88)` : `rgba(${pal.c2},0.35)`; ctx.lineWidth = i % 4 === 0 ? 1.7 : 1; ctx.stroke();
          }
          ctx.restore();

          ctx.save(); ctx.translate(cx, cy); ctx.rotate(-this.angle * 1.3);
          for (let i = 0; i < 4; i++) {
            ctx.beginPath(); ctx.arc(0, 0, 72, i * (Math.PI / 2) + 0.25, (i + 1) * (Math.PI / 2) - 0.25);
            ctx.strokeStyle = i % 2 === 0 ? `rgba(${pal.c1},0.92)` : `rgba(${pal.c3},0.85)`; ctx.lineWidth = 2.2; ctx.stroke();
          }
          ctx.restore();

          if (this.coreMode === "listening" && this.analyser && this.freqData) this.analyser.getByteFrequencyData(this.freqData);
          let avg = 0;
          for (let i = 0; i < 48; i++) {
            const th = (i / 48) * Math.PI * 2;
            const amp = (this.coreMode === "listening" && this.freqData)
              ? (this.freqData[i % this.freqData.length] / 255) * 24
              : (Math.sin(this.angle * 5 + i * 0.48) * 0.5 + 0.5) * (this.coreMode === "standby" ? 8 : 19) + 3;
            avg += amp;
            ctx.beginPath(); ctx.moveTo(cx + Math.cos(th) * 38, cy + Math.sin(th) * 38); ctx.lineTo(cx + Math.cos(th) * (38 + amp), cy + Math.sin(th) * (38 + amp));
            ctx.strokeStyle = i % 3 === 0 ? `rgba(${pal.c3},0.85)` : i % 2 === 0 ? `rgba(${pal.c1},0.95)` : `rgba(${pal.c2},0.85)`;
            ctx.lineWidth = 1.9; ctx.lineCap = "round"; ctx.stroke();
          }

          const r = 22 + (avg / 48) * 0.5;
          const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r);
          g.addColorStop(0, "#ffffff"); g.addColorStop(0.42, `rgba(${pal.c1},0.92)`); g.addColorStop(0.8, `rgba(${pal.c2},0.55)`); g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
          this.raf = requestAnimationFrame(draw);
        };
        this.raf = requestAnimationFrame(draw);
      };
    }

    // Gemini Auto-Retry + Multi-Model Failover
    if (typeof AI !== "undefined" && !AI._v8Failover) {
      AI._v8Failover = true;
      const CHAIN = ["gemini-4-hydrogen", "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-2.5-flash"];
      const wait = ms => new Promise(r => setTimeout(r, ms));
      AI.call = async function (promptText, imgObj = null, opts = {}) {
        if (!APP.state.apiKey) throw new Error("Open ⚙ System Core (top-right) and save your Gemini API key first.");
        const primary = APP.state.model || "gemini-4-hydrogen";
        const level = APP.state.thinkingLevel === "LOW" ? "LOW" : "MEDIUM";
        const queue = [primary, ...CHAIN.filter(m => m !== primary)];
        let lastErr = "Gemini API unavailable.";

        for (let i = 0; i < queue.length; i++) {
          const model = queue[i];
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(APP.state.apiKey)}`;
          const parts = [{ text: promptText }];
          if (imgObj?.data && imgObj?.mimeType) parts.push({ inlineData: { mimeType: imgObj.mimeType, data: imgObj.data } });

          for (let att = 0; att < 2; att++) {
            const genCfg = { temperature: opts.temperature ?? 0.35 };
            if (!opts.rawText) genCfg.responseMimeType = "application/json";
            if (model.includes("gemini-4") || model.includes("gemini-3")) genCfg.thinkingConfig = { thinkingLevel: level };
            const body = { contents: [{ role: "user", parts }], generationConfig: genCfg };
            if (opts.useSearch) body.tools = [{ google_search: {} }];

            let res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
            let data = await res.json().catch(() => ({}));
            if (!res.ok && opts.useSearch && res.status !== 503 && res.status !== 429) {
              delete body.tools;
              res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
              data = await res.json().catch(() => ({})); opts._searchFallback = true;
            }
            if (!res.ok && genCfg.thinkingConfig && res.status !== 503 && res.status !== 429) {
              delete body.generationConfig.thinkingConfig;
              res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
              data = await res.json().catch(() => ({}));
            }
            if (res.ok) {
              const cand = data?.candidates?.[0] || {};
              const txt = cand?.content?.parts?.map(p => p.text || "").join("") || "";
              if (!txt) { lastErr = `Empty response from ${model}`; break; }
              if (!APP.state.aiOk) { APP.state.aiOk = true; STORE.save(APP.state); document.getElementById("aiDot")?.classList.add("online"); }
              if (i > 0) APP.toast(`${primary} busy → switched to ${model}`);
              if (opts.rawText) {
                const sources = (cand?.groundingMetadata?.groundingChunks || []).map(c => c.web).filter(w => w?.uri).map(w => ({ title: w.title || w.uri, uri: w.uri }));
                return { text: txt, sources, usedLiveSearch: Boolean(opts.useSearch && !opts._searchFallback && sources.length) };
              }
              return AI.parseJSON(txt);
            }
            const msg = data?.error?.message || `HTTP ${res.status}`;
            lastErr = `Gemini API Error (${model}): ${msg}`;
            const busy = res.status === 503 || res.status === 429 || /high demand|overloaded|unavailable/i.test(msg);
            if (busy && att === 0) { APP.toast(`${model} busy — retrying...`); await wait(1200); continue; }
            if (busy) { if (i + 1 < queue.length) APP.toast(`${model} busy → trying ${queue[i + 1]}...`); break; }
            if (res.status === 401 || res.status === 403) throw new Error(lastErr);
            break;
          }
        }
        throw new Error(lastErr);
      };
    }
  },

  /* -------------------------------------------------------
     4. PROCEDURAL HOLOGRAPHIC TEXTURES
     ------------------------------------------------------- */
  makeGlowTex(c0, c1, c2) {
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256;
    const x = cv.getContext("2d"), g = x.createRadialGradient(128, 128, 2, 128, 128, 126);
    g.addColorStop(0, c0); g.addColorStop(0.3, c1); g.addColorStop(0.68, c2); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(cv);
  },

  makeRuneCircleTex(colHex = "#00e5ff", accentHex = "#9d5cff") {
    const cv = document.createElement("canvas"); cv.width = 512; cv.height = 512;
    const x = cv.getContext("2d"), cx = 256, cy = 256;
    x.shadowBlur = 18; x.shadowColor = colHex;
    [240, 224, 185, 130].forEach((r, idx) => {
      x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2);
      x.strokeStyle = idx % 2 === 0 ? colHex : accentHex;
      x.lineWidth = idx === 0 ? 3.5 : 1.8;
      if (idx === 1) x.setLineDash([12, 10]); else x.setLineDash([]);
      x.stroke();
    });
    x.setLineDash([]);
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, len = i % 6 === 0 ? 20 : 8;
      x.beginPath(); x.moveTo(cx + Math.cos(a) * 224, cy + Math.sin(a) * 224);
      x.lineTo(cx + Math.cos(a) * (224 - len), cy + Math.sin(a) * (224 - len));
      x.strokeStyle = i % 6 === 0 ? "#ffffff" : colHex; x.lineWidth = i % 6 === 0 ? 2.5 : 1.2; x.stroke();
    }
    [0, Math.PI / 6].forEach((off, idx) => {
      x.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = off + (i / 6) * Math.PI * 2;
        const px = cx + Math.cos(a) * 182, py = cy + Math.sin(a) * 182;
        i === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.closePath(); x.strokeStyle = idx === 0 ? colHex : accentHex; x.lineWidth = 2; x.stroke();
    });
    return new THREE.CanvasTexture(cv);
  },

  makePortalVortexTex(hex) {
    const cv = document.createElement("canvas"); cv.width = 256; cv.height = 256;
    const x = cv.getContext("2d"), cx = 128, cy = 128;
    const g = x.createRadialGradient(cx, cy, 4, cx, cy, 120);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.28, hex); g.addColorStop(0.68, hex + "44"); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = "#ffffff"; x.lineWidth = 2.2;
    for (let arm = 0; arm < 4; arm++) {
      x.beginPath();
      for (let t = 0; t < 24; t++) {
        const a = arm * (Math.PI / 2) + t * 0.24, r = 10 + t * 4.2;
        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
        t === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
      }
      x.stroke();
    }
    return new THREE.CanvasTexture(cv);
  },

  /* -------------------------------------------------------
     5. BUILD THREE.JS SCENE (SHARP CRYSTALLINE GLSL CORE)
     ------------------------------------------------------- */
  init() {
    this.injectOverhaulUI();
    this.patchAppAndAI();
    this.fxLite = APP?.state?.fxMode === "lite";
    this.syncFXButton();

    window.addEventListener("mousemove", e => {
      this.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      this.my = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    if (typeof THREE === "undefined") { this.fallback2d = true; this.runIntroSequence(); return; }

    const canvas = document.getElementById("webglStage");
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x02040a, 0.025);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 200);
    this.camera.position.set(0, 0, 48);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    this.buildCrystallineCore();
    this.buildArcaneArena();
    this.buildShadowVortex();
    this.buildHyperspaceWarp();
    this.build3DPortals();
    this.buildLightning();

    window.addEventListener("resize", () => {
      if (!this.camera || !this.renderer) return;
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    if (!this.fxLite) this.animate();
    this.runIntroSequence();
  },

  buildCrystallineCore() {
    this.coreGroup = new THREE.Group();

    // SHARP FACETED CRYSTALLINE VEIN SHADER (No Polka Dots!)
    this.shaderMat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      transparent: true,
      vertexShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vPos;
        void main() {
          vPos = position;
          float breath = 1.0 + 0.025 * sin(uTime * 2.4);
          vec4 mv = modelViewMatrix * vec4(position * breath, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vPos;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

          // Razor-sharp oblique crystal energy fracture ridges (not dots!)
          float w1 = sin(vPos.x * 4.2 + vPos.y * 3.1 - uTime * 2.0 + sin(vPos.z * 3.5));
          float w2 = sin(vPos.y * 5.0 - vPos.z * 3.8 + uTime * 1.6 + cos(vPos.x * 2.8));
          float ridge1 = pow(1.0 - abs(w1), 11.0);
          float ridge2 = pow(1.0 - abs(w2), 13.0);

          vec3 obsidian = vec3(0.015, 0.035, 0.11);
          vec3 cyan = vec3(0.0, 0.94, 1.0);
          vec3 violet = vec3(0.62, 0.30, 1.0);
          vec3 crimson = vec3(1.0, 0.16, 0.38);

          vec3 rim = mix(cyan, violet, 0.5 + 0.5 * sin(uTime * 1.2 + vPos.y));
          vec3 col = obsidian + rim * fresnel * 1.95 + cyan * ridge1 * 1.25 + crimson * ridge2 * 0.95;
          gl_FragColor = vec4(col, 0.86);
        }
      `
    });

    // Faceted Non-Indexed Icosahedron for Sharp Crystal Geometry
    const crystalGeo = new THREE.IcosahedronGeometry(1.7, 0);
    const crystalMesh = new THREE.Mesh(crystalGeo, this.shaderMat);
    this.coreGroup.add(crystalMesh);

    // Inner Pulsing Crimson-Violet Energy Heart Visible Through Crystal
    this.innerHeart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.82, 0),
      new THREE.MeshBasicMaterial({ color: 0xff2e5b, wireframe: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    this.coreGroup.add(this.innerHeart);

    // Razor-Sharp Cyan Outer Wireframe Cage
    this.outerCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.12, 0),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, wireframe: true, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending })
    );
    this.coreGroup.add(this.outerCage);

    // Volumetric Halo Glow
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: this.makeGlowTex("rgba(255,255,255,0.88)", "rgba(0,229,255,0.48)", "rgba(157,92,255,0.18)"),
      blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
    }));
    halo.scale.set(9.2, 9.2, 1);
    this.coreGroup.add(halo);

    // 3 Gyroscopic Mana Rings
    const mkRing = (r, tube, col) => new THREE.Mesh(
      new THREE.TorusGeometry(r, tube, 10, 96),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.74, blending: THREE.AdditiveBlending })
    );
    this.gyro1 = mkRing(2.8, 0.028, 0x00e5ff); this.gyro1.rotation.x = Math.PI / 2.6;
    this.gyro2 = mkRing(3.4, 0.022, 0x9d5cff); this.gyro2.rotation.y = Math.PI / 3;
    this.gyro3 = mkRing(4.0, 0.018, 0xff2e5b); this.gyro3.rotation.x = Math.PI / 4;
    this.coreGroup.add(this.gyro1, this.gyro2, this.gyro3);

    // Dual Detonation Shockwaves (Horizontal + Vertical)
    this.shockwave = new THREE.Mesh(
      new THREE.TorusGeometry(1.1, 0.09, 12, 90),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })
    );
    this.shockwave2 = new THREE.Mesh(
      new THREE.TorusGeometry(1.1, 0.07, 12, 90),
      new THREE.MeshBasicMaterial({ color: 0xff2e5b, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    this.shockwave2.rotation.x = Math.PI / 2;
    this.shockwave.visible = false; this.shockwave2.visible = false;
    this.coreGroup.add(this.shockwave, this.shockwave2);

    this.scene.add(this.coreGroup);
  },

  buildArcaneArena() {
    this.runePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(11.8, 11.8),
      new THREE.MeshBasicMaterial({ map: this.makeRuneCircleTex("#00e5ff", "#9d5cff"), transparent: true, opacity: 0.62, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    this.runePlane.rotation.x = -Math.PI / 2;
    this.runePlane.position.y = -3.65;
    this.scene.add(this.runePlane);

    this.floorGrid = new THREE.GridHelper(92, 46, 0x00e5ff, 0x1a103d);
    this.floorGrid.position.set(0, -4.65, -8);
    this.floorGrid.material.transparent = true;
    this.floorGrid.material.opacity = 0.34;
    this.scene.add(this.floorGrid);

    // 3D Crimson Dimensional Rift Plane (Tears Open in Act 1)
    this.riftMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.18, 22),
      new THREE.MeshBasicMaterial({ color: 0xff2e5b, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    this.riftMesh.position.set(0, 0, 26);
    this.scene.add(this.riftMesh);
  },

  buildShadowVortex() {
    const count = window.innerWidth < 768 ? 440 : 1200;
    const pos = new Float32Array(count * 3), cols = new Float32Array(count * 3);
    this.vortexBase = new Float32Array(count * 3);
    const palette = [new THREE.Color(0x00e5ff), new THREE.Color(0x9d5cff), new THREE.Color(0xff2e5b)];
    for (let i = 0; i < count; i++) {
      const arm = i % 3;
      const dist = 2.8 + Math.random() * 14.5;
      const ang = arm * (Math.PI * 2 / 3) + dist * 0.52 + (Math.random() - 0.5) * 0.7;
      const x = Math.cos(ang) * dist, y = (Math.random() - 0.5) * (1.8 + dist * 0.14), z = Math.sin(ang) * dist;
      pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
      this.vortexBase[i * 3] = x; this.vortexBase[i * 3 + 1] = y; this.vortexBase[i * 3 + 2] = z;
      const c = palette[arm]; cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    this.vortexPoints = new THREE.Points(geo, new THREE.PointsMaterial({
      size: 0.24, map: this.makeGlowTex("#ffffff", "rgba(0,229,255,0.8)", "rgba(0,0,0,0)"),
      vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    this.vortexPoints.rotation.x = 0.32;
    this.scene.add(this.vortexPoints);
  },

  buildHyperspaceWarp() {
    const count = 750, pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, r = 2.6 + Math.random() * 19;
      pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r; pos[i * 3 + 2] = -65 + Math.random() * 120;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.warpStars = new THREE.Points(geo, new THREE.PointsMaterial({
      color: 0x99f6ff, size: 0.22, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending
    }));
    this.scene.add(this.warpStars);

    const gateTex = this.makeRuneCircleTex("#00e5ff", "#ff2e5b");
    [36, 25, 14].forEach((z, idx) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(13.5 - idx * 1.5, 13.5 - idx * 1.5),
        new THREE.MeshBasicMaterial({ map: gateTex, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      m.position.z = z;
      this.warpGates.push(m);
      this.scene.add(m);
    });
  },

  build3DPortals() {
    const defs = [
      { id: "syllabus", hex: "#00e5ff", a: 0.2 },
      { id: "vessel",   hex: "#00e676", a: 1.45 },
      { id: "arena",    hex: "#ff2e5b", a: 2.7 },
      { id: "nexus",    hex: "#f5b700", a: 3.95 },
      { id: "shadow",   hex: "#9d5cff", a: 5.2 }
    ];
    defs.forEach(d => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.makePortalVortexTex(d.hex), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false
      }));
      sp.scale.set(2.2, 2.2, 1); sp.userData = d;
      this.portals3D.push(sp); this.scene.add(sp);
    });
  },

  buildLightning() {
    for (let i = 0; i < 6; i++) {
      const geo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 10 }, () => new THREE.Vector3()));
      const col = i % 3 === 0 ? 0x00e5ff : i % 3 === 1 ? 0xff2e5b : 0x9d5cff;
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending }));
      this.lightningLines.push(line); this.coreGroup.add(line);
    }
  },

  updateLightning(forceAll = false) {
    this.lightningLines.forEach((line, idx) => {
      const show = forceAll || Math.sin(this.clock * 12 + idx * 2.7) > 0.3;
      line.visible = show; if (!show) return;
      const pos = line.geometry.attributes.position.array, ang = this.clock * 1.6 + idx * 1.05;
      for (let j = 0; j < 10; j++) {
        const f = j / 9, r = 1.6 + f * (forceAll ? 3.8 : 2.4);
        const jit = (j === 0 || j === 9) ? 0 : (Math.random() - 0.5) * (forceAll ? 0.85 : 0.48);
        pos[j * 3] = Math.cos(ang + f * 0.5) * r + jit;
        pos[j * 3 + 1] = Math.sin(ang * 1.4 + f) * r * 0.55 + jit;
        pos[j * 3 + 2] = Math.sin(ang + f * 0.5) * r + jit;
      }
      line.geometry.attributes.position.needsUpdate = true;
    });
  },

  /* -------------------------------------------------------
     6. 6.8-SECOND "DOUBLE DUNGEON → ARISE" CHOREOGRAPHY
     ------------------------------------------------------- */
  runIntroSequence() {
    this.introActive = true;
    this.introStart = performance.now();
    this.introStage = 0;
    this.shake = 0;

    const ov = document.getElementById("awakeningOverlay");
    const qb = document.getElementById("qualBox");
    const af = document.getElementById("ariseFlare");
    if (ov) { ov.style.display = "flex"; ov.classList.remove("fade-out"); }
    if (qb) { qb.classList.remove("hide"); qb.classList.add("crimson"); }
    if (af) af.classList.remove("fire");
    document.getElementById("qualTag").textContent = "[ ! ] SYSTEM NOTIFICATION";
    document.getElementById("qualHeadline").textContent = "YOU HAVE ACQUIRED THE QUALIFICATIONS TO BE A PLAYER.";
    document.getElementById("awakeningLog").textContent = "HEARTBEAT SYNCED // SPLITTING DIMENSIONAL RIFT...";
    document.getElementById("awakeningFill").style.width = "14%";

    if (this.coreGroup) this.coreGroup.scale.set(0.01, 0.01, 0.01);
    this.portals3D.forEach(p => { p.visible = false; });
    this.warpGates.forEach((g, i) => { g.visible = true; g.material.opacity = 0.85; g.position.z = 36 - i * 11; });
    if (this.riftMesh) { this.riftMesh.visible = true; this.riftMesh.material.opacity = 0; this.riftMesh.scale.set(1, 0.01, 1); }
    if (this.camera) { this.camera.position.set(0, 0, 48); this.camera.lookAt(0, 0, 0); }

    this.playCinemaSFX("heartbeat");
  },

  triggerAriseExplosion() {
    this.shake = 0.65;
    if (this.shockwave) { this.shockwave.visible = true; this.shockwave.scale.set(1, 1, 1); this.shockwave.material.opacity = 1; }
    if (this.shockwave2) { this.shockwave2.visible = true; this.shockwave2.scale.set(1, 1, 1); this.shockwave2.material.opacity = 1; }
    const fl = document.createElement("div"); fl.className = "flash-burst";
    document.body.appendChild(fl); setTimeout(() => fl.remove(), 800);
    document.getElementById("qualBox")?.classList.add("hide");
    const af = document.getElementById("ariseFlare");
    if (af) { af.classList.remove("fire"); void af.offsetWidth; af.classList.add("fire"); }
    this.playCinemaSFX("arise");
  },

  replayIntro() {
    if (APP.curView !== "hub") APP.navigate("hub");
    this.runIntroSequence();
  },

  skipIntro() {
    if (!this.introActive) return;
    this.introActive = false;
    this.shake = 0;
    this.warpGates.forEach(g => { g.visible = false; });
    if (this.riftMesh) this.riftMesh.visible = false;
    if (this.coreGroup) this.coreGroup.scale.set(1, 1, 1);
    this.resetVortexPositions();
    if (this.camera) { this.camera.position.set(0, 0.45, 13.0); this.camera.fov = 60; this.camera.rotation.z = 0; this.camera.updateProjectionMatrix(); }
    const ov = document.getElementById("awakeningOverlay");
    if (ov) {
      ov.classList.add("fade-out");
      setTimeout(() => { ov.style.display = "none"; if (APP && !APP.state.onboarded) APP.openOnboarding(); }, 650);
    }
  },

  resetVortexPositions() {
    if (!this.vortexPoints || !this.vortexBase) return;
    const arr = this.vortexPoints.geometry.attributes.position.array;
    for (let i = 0; i < arr.length; i++) arr[i] = this.vortexBase[i];
    this.vortexPoints.geometry.attributes.position.needsUpdate = true;
  },

  warpTo(viewName) {
    if (typeof SFX !== "undefined") SFX.play("chime");
    if (this.fxLite || this.fallback2d || !this.camera) { APP.navigate(viewName); return; }
    this.warping = true;
    setTimeout(() => {
      APP.navigate(viewName); this.warping = false;
      this.camera.fov = 60; this.camera.updateProjectionMatrix();
    }, 320);
  },

  /* -------------------------------------------------------
     7. 60 FPS RENDER LOOP + 4-ACT CINEMA + UNOBSTRUCTED ORBIT
     ------------------------------------------------------- */
  animate() {
    if (this.fxLite || !this.renderer) { this.rafId = null; return; }
    this.rafId = requestAnimationFrame(() => this.animate());
    if (document.hidden) return;

    this.clock += 0.016;
    if (this.shaderMat) this.shaderMat.uniforms.uTime.value = this.clock;

    // 4-ACT 6.8s OPENING CINEMA TIMELINE
    let forceStorm = false;
    if (this.introActive) {
      const sec = (performance.now() - this.introStart) / 1000;
      const fill = document.getElementById("awakeningFill");

      if (sec < 1.5) {
        // ACT 1: Abyssal Heartbeat & Crimson Rift Tear
        const p = sec / 1.5;
        if (this.riftMesh) { this.riftMesh.material.opacity = Math.min(1, p * 1.4); this.riftMesh.scale.set(1 + p * 3.2, Math.max(0.02, p), 1); }
        this.camera.position.set(Math.sin(sec * 28) * 0.08, Math.cos(sec * 24) * 0.08, 48 - p * 4);
        this.camera.lookAt(0, 0, 0);
        if (fill) fill.style.width = `${Math.round(14 + p * 22)}%`;
      } else if (sec < 3.4) {
        // ACT 2: Hyperspace Spiral + Gravitational Shadow Implosion
        if (this.introStage < 1) {
          this.introStage = 1;
          document.getElementById("qualBox")?.classList.remove("crimson");
          document.getElementById("qualTag").textContent = "[ PROTOCOL // GRAVITY COLLAPSE ]";
          document.getElementById("qualHeadline").textContent = "BREACHING SOVEREIGN SINGULARITY...";
          document.getElementById("awakeningLog").textContent = "CONVERGING 1,200 MANA SHARDS INTO MONARCH CORE";
          this.playCinemaSFX("implode");
        }
        const p = (sec - 1.5) / 1.9, ease = p * p * (3 - 2 * p);
        if (this.riftMesh) this.riftMesh.material.opacity = Math.max(0, 1 - p * 2.2);
        this.camera.position.set(Math.sin(p * 4.5) * 1.6 * (1 - p), Math.cos(p * 4.5) * 0.9 * (1 - p), 44 - ease * 35);
        this.camera.rotation.z = (1 - ease) * 0.65;
        this.camera.fov = 62 + ease * 28; this.camera.updateProjectionMatrix();
        this.warpGates.forEach((g, i) => { g.rotation.z += 0.065 * (i % 2 === 0 ? 1 : -1); if (this.camera.position.z < g.position.z + 1) g.material.opacity *= 0.84; });
        // Suck vortex particles violently inward toward singularity!
        const impl = Math.max(0.06, 1 - ease * 0.94);
        const arr = this.vortexPoints.geometry.attributes.position.array;
        for (let i = 0; i < arr.length; i++) arr[i] = this.vortexBase[i] * impl;
        this.vortexPoints.geometry.attributes.position.needsUpdate = true;
        this.vortexPoints.rotation.y += 0.055;
        this.coreGroup.scale.setScalar(0.05 + ease * 0.35);
        if (fill) fill.style.width = `${Math.round(36 + p * 44)}%`;
      } else if (sec < 4.7) {
        // ACT 3: "A R I S E" — Singularity Detonation, Lightning Storm & Shockwave
        if (this.introStage < 2) {
          this.introStage = 2;
          this.warpGates.forEach(g => { g.visible = false; });
          this.triggerAriseExplosion();
        }
        forceStorm = true;
        const p = (sec - 3.4) / 1.3, boom = 1 - Math.pow(1 - p, 4);
        this.coreGroup.scale.setScalar(0.4 + boom * 0.72);
        // Explode vortex particles back outward into full galaxy!
        const exp = 0.08 + boom * 0.96;
        const arr = this.vortexPoints.geometry.attributes.position.array;
        for (let i = 0; i < arr.length; i++) arr[i] = this.vortexBase[i] * exp;
        this.vortexPoints.geometry.attributes.position.needsUpdate = true;
        this.camera.fov = 90 - boom * 30; this.camera.updateProjectionMatrix();
        this.camera.position.set(0, 0.2, 9 + boom * 2.5);
        this.camera.rotation.z *= 0.85;
        if (fill) fill.style.width = "100%";
      } else if (sec < 6.7) {
        // ACT 4: Heroic Orbital Camera Sweep & Constellation Ignition
        const p = (sec - 4.7) / 2.0, ease = 1 - Math.pow(1 - p, 3);
        const sweepAng = (1 - ease) * 1.15;
        this.coreGroup.scale.setScalar(1.0);
        this.camera.position.set(Math.sin(sweepAng) * 10.5, -2.1 * (1 - ease) + 0.45, Math.cos(sweepAng) * 11.5 + ease * 1.5);
        this.camera.lookAt(0, -0.1, 0);
        this.portals3D.forEach((pr, idx) => { pr.visible = p > idx * 0.14; });
      } else {
        this.skipIntro();
      }

      if (this.shake > 0.01) {
        this.camera.position.x += (Math.random() - 0.5) * this.shake;
        this.camera.position.y += (Math.random() - 0.5) * this.shake;
        this.shake *= 0.9;
      }
    }

    // Hyperspace Star Rush
    if (this.warpStars) {
      const sp = (this.introActive && this.introStage === 1) ? 2.6 : (this.warping ? 2.2 : 0.08);
      const arr = this.warpStars.geometry.attributes.position.array;
      for (let i = 2; i < arr.length; i += 3) { arr[i] += sp; if (arr[i] > 52) arr[i] = -65; }
      this.warpStars.geometry.attributes.position.needsUpdate = true;
    }

    // Core, Inner Heart, Gyroscopes, Arcane Floor & Shockwaves
    if (this.coreGroup) {
      this.coreGroup.position.y = Math.sin(this.clock * 1.4) * 0.22;
      this.outerCage.rotation.y -= 0.009; this.outerCage.rotation.x += 0.005;
      if (this.innerHeart) { this.innerHeart.rotation.y += 0.024; this.innerHeart.rotation.z -= 0.016; }
      this.gyro1.rotation.z += 0.016;
      this.gyro2.rotation.x += 0.012; this.gyro2.rotation.z -= 0.009;
      this.gyro3.rotation.y += 0.018;
      [this.shockwave, this.shockwave2].forEach(sw => {
        if (sw && sw.visible) {
          sw.scale.multiplyScalar(1.075); sw.material.opacity *= 0.92;
          if (sw.material.opacity < 0.02) sw.visible = false;
        }
      });
      this.updateLightning(forceStorm);
    }
    if (this.runePlane) this.runePlane.rotation.z += 0.006;
    if (this.vortexPoints && !this.introActive) this.vortexPoints.rotation.y += 0.0038;
    if (this.floorGrid) this.floorGrid.position.z = ((this.clock * 1.6) % 2) - 8;

    // 3D Orbiting Vortex Portals + Unobstructed Constellation Ring Projection
    const isHub = typeof APP === "undefined" || APP.curView === "hub";
    const desktopProj = isHub && !this.introActive && window.innerWidth >= 1121;
    if (this.tetherSvg) this.tetherSvg.style.display = desktopProj ? "block" : "none";

    const orbitSpeed = this.hoverOrbit ? 0.015 : 0.2;
    this.orbitAngle = (this.orbitAngle || 0) + 0.016 * orbitSpeed;
    const cxScr = window.innerWidth * 0.5, cyScr = window.innerHeight * 0.49;

    this.portals3D.forEach((p, idx) => {
      const a = p.userData.a + this.orbitAngle;
      // Wider 3D elliptical orbit framing the crystal cleanly
      const x = Math.cos(a) * 5.6;
      const z = Math.sin(a) * 3.1;
      const y = Math.sin(a) * 2.45 + Math.cos(this.clock * 1.1 + idx) * 0.18;
      p.position.set(x, y, z);
      p.material.rotation += 0.025;
      if (!this.introActive) p.visible = isHub;

      const node = this.portalNodes[idx];
      const line = document.getElementById("pTeth_" + idx);
      if (desktopProj && node) {
        const v = p.position.clone().project(this.camera);
        let sx = (v.x * 0.5 + 0.5) * window.innerWidth;
        let sy = (-v.y * 0.5 + 0.5) * window.innerHeight;

        // Center Exclusion Halo: push portal cards radially clear of the Monarch Crystal!
        const dx = sx - cxScr, dy = sy - cyScr;
        const dist = Math.hypot(dx, dy) || 1;
        const minClear = Math.min(235, window.innerWidth * 0.145);
        if (dist < minClear) {
          sx = cxScr + (dx / dist) * minClear;
          sy = cyScr + (dy / dist) * minClear;
        }
        // Keep cleanly inside open center arena between Left & Right Monoliths
        sx = Math.max(445, Math.min(window.innerWidth - 470, sx));
        sy = Math.max(122, Math.min(window.innerHeight - 148, sy));

        const depth = (z + 3.1) / 6.2;
        const sc = 0.8 + depth * 0.24;
        node.style.transform = `translate3d(${(sx - 84).toFixed(1)}px, ${(sy - 30).toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        node.style.opacity = (0.64 + depth * 0.36).toFixed(2);
        node.style.zIndex = String(Math.round(25 + depth * 55));
        if (line) { line.setAttribute("x1", cxScr); line.setAttribute("y1", cyScr); line.setAttribute("x2", sx); line.setAttribute("y2", sy); }
      } else if (node && window.innerWidth < 1121) {
        node.style.transform = ""; node.style.opacity = "1";
      }
    });

    // Camera Warp Zoom or Cursor Parallax
    if (this.warping) {
      this.camera.position.z = Math.max(2.5, this.camera.position.z - 0.65);
      this.camera.fov = Math.min(98, this.camera.fov + 2.2);
      this.camera.updateProjectionMatrix();
    } else if (!this.introActive) {
      this.camera.position.x += (this.mx * 1.75 - this.camera.position.x) * 0.055;
      this.camera.position.y += (-this.my * 1.05 + 0.45 - this.camera.position.y) * 0.055;
      this.camera.position.z += (13.0 - this.camera.position.z) * 0.06;
      this.camera.lookAt(0, -0.1, 0);
    }

    this.renderer.render(this.scene, this.camera);
  },

  syncFXButton() {
    document.body.classList.toggle("fx-lite", this.fxLite);
    const btn = document.getElementById("fxHudBtn");
    if (btn) btn.textContent = this.fxLite ? "FX: LITE" : "FX: ULTRA";
  },

  toggleFX() {
    this.fxLite = !this.fxLite;
    if (APP?.state) { APP.state.fxMode = this.fxLite ? "lite" : "ultra"; STORE.save(APP.state); }
    this.syncFXButton();
    if (!this.fxLite && !this.rafId && this.renderer) this.animate();
    if (APP) APP.toast(`3D Engine: ${this.fxLite ? "LITE" : "ULTRA (GLSL WebGL)"}`);
  }
};