/* =========================================================
   PROTOCOL: SOVEREIGN — CINEMA AUDIO & "ACCEPT" SYSTEM GATE
   Unlocks 100% Chrome/Android Autoplay on Launch + Jinwoo ARISE
   ========================================================= */
const CINEMA_AUDIO = {
  db: null,
  customUrls: { heartbeat: null, arise: null },
  primed: {},
  activeEls: [],
  audioUnlocked: false,
  waitingAccept: false,
  origRunIntro: null,
  keyHandler: null,
  reverbBuf: null,
  noiseBuf: null,
  distCurve: null,

  init() {
    this.injectGateStyles();
    this.openDB().then(() => this.loadSavedClips());
    this.injectGearControls();
    this.hookEngine();
  },

  injectGateStyles() {
    if (document.getElementById("cinemaGateCss")) return;
    const st = document.createElement("style");
    st.id = "cinemaGateCss";
    st.textContent = `
      #awakeningOverlay.gate-locked {
        background: radial-gradient(circle at 50% 50%, #071328 0%, #02040a 76%) !important;
      }
      .gate-btn-row {
        display: flex; gap: 12px; justify-content: center; margin-top: 16px; flex-wrap: wrap;
      }
      .gate-btn-accept {
        padding: 11px 28px !important; font-size: 0.82rem !important; font-weight: 800 !important;
        letter-spacing: 2.2px !important; border: 1.5px solid #00e5ff !important;
        background: linear-gradient(135deg, rgba(0,229,255,0.28), rgba(157,92,255,0.32)) !important;
        color: #ffffff !important; box-shadow: 0 0 24px rgba(0,229,255,0.55) !important;
        animation: pulseAccept 1.6s ease-in-out infinite;
      }
      .gate-btn-accept:hover {
        background: #00e5ff !important; color: #02040a !important;
        box-shadow: 0 0 38px rgba(0,229,255,0.9) !important; transform: scale(1.04);
      }
      .gate-btn-decline {
        padding: 11px 22px !important; font-size: 0.78rem !important; letter-spacing: 2px !important;
        border: 1.5px solid rgba(255,46,91,0.75) !important; background: rgba(255,46,91,0.12) !important;
        color: #ff8da3 !important;
      }
      .gate-hint {
        font-family: var(--f-mono); font-size: 0.64rem; color: var(--muted);
        margin-top: 11px; letter-spacing: 1.2px;
      }
      @keyframes pulseAccept {
        0%, 100% { box-shadow: 0 0 18px rgba(0,229,255,0.45); }
        50%      { box-shadow: 0 0 34px rgba(0,229,255,0.88), 0 0 16px rgba(157,92,255,0.6); }
      }
      @keyframes boxShake {
        0%,100% { transform: translateX(0); }
        20% { transform: translateX(-10px); }
        40% { transform: translateX(10px); }
        60% { transform: translateX(-7px); }
        80% { transform: translateX(7px); }
      }
      .qual-shake { animation: boxShake 0.42s ease !important; }
    `;
    document.head.appendChild(st);
  },

  /* -------------------------------------------------------
     INDEXEDDB STORAGE (Remembers Uploaded MP3s Permanently)
     ------------------------------------------------------- */
  openDB() {
    return new Promise(res => {
      try {
        const req = indexedDB.open("sovereign_audio_v1", 1);
        req.onupgradeneeded = e => e.target.result.createObjectStore("clips");
        req.onsuccess = e => { this.db = e.target.result; res(); };
        req.onerror = () => res();
      } catch { res(); }
    });
  },
  saveClip(key, blob) {
    if (!this.db) return;
    this.db.transaction("clips", "readwrite").objectStore("clips").put(blob, key);
  },
  loadSavedClips() {
    if (!this.db) return;
    ["heartbeat", "arise"].forEach(k => {
      const req = this.db.transaction("clips", "readonly").objectStore("clips").get(k);
      req.onsuccess = () => {
        if (req.result) {
          if (this.customUrls[k]) URL.revokeObjectURL(this.customUrls[k]);
          this.customUrls[k] = URL.createObjectURL(req.result);
          this.primed[k] = null;
          this.updateAudioBadges();
        }
      };
    });
  },
  clearClip(key) {
    if (this.customUrls[key]) { URL.revokeObjectURL(this.customUrls[key]); this.customUrls[key] = null; }
    this.primed[key] = null;
    if (this.db) this.db.transaction("clips", "readwrite").objectStore("clips").delete(key);
    this.updateAudioBadges();
    if (typeof APP !== "undefined") APP.toast(`Cleared custom ${key} audio`);
  },

  injectGearControls() {
    const gear = document.getElementById("gearDrawer");
    if (!gear || document.getElementById("cinemaAudioBlock")) return;
    gear.insertAdjacentHTML("beforeend", `
      <div class="gear-block" id="cinemaAudioBlock">
        <label class="lbl">🔊 ANIME INTRO AUDIO (HEARTBEAT + JINWOO ARISE)</label>
        <div class="hint" style="margin-bottom:6px">
          Auto-loads <code>heartbeat.mp3</code> &amp; <code>arise.mp3</code> from your folder, or upload custom MP3s below:
        </div>
        <div class="row" style="margin-bottom:6px">
          <button class="btn-crimson sm" style="flex:1" onclick="document.getElementById('upHbFile').click()">
            ♥ HEARTBEAT: <span id="hbTag">AUTO/SYNTH</span>
          </button>
          <button class="sm" onclick="CINEMA_AUDIO.clearClip('heartbeat')">✕</button>
          <input type="file" id="upHbFile" accept="audio/*" style="display:none" onchange="CINEMA_AUDIO.handleUpload('heartbeat', event)" />
        </div>
        <div class="row" style="margin-bottom:7px">
          <button class="btn-violet sm" style="flex:1" onclick="document.getElementById('upAriseFile').click()">
            ⚡ ARISE VOICE: <span id="arTag">AUTO/SYNTH</span>
          </button>
          <button class="sm" onclick="CINEMA_AUDIO.clearClip('arise')">✕</button>
          <input type="file" id="upAriseFile" accept="audio/*" style="display:none" onchange="CINEMA_AUDIO.handleUpload('arise', event)" />
        </div>
        <div class="row" style="margin:0">
          <button class="btn-cyan sm" style="flex:1" onclick="CINEMA_AUDIO.playPhase('heartbeat')">TEST BASS</button>
          <button class="btn-gold sm" style="flex:1" onclick="CINEMA_AUDIO.playPhase('arise')">TEST ARISE</button>
        </div>
      </div>
    `);
  },

  handleUpload(key, ev) {
    const file = ev.target.files?.[0];
    if (!file) return;
    if (this.customUrls[key]) URL.revokeObjectURL(this.customUrls[key]);
    this.customUrls[key] = URL.createObjectURL(file);
    this.primed[key] = null;
    this.saveClip(key, file);
    this.updateAudioBadges();
    if (typeof APP !== "undefined") APP.toast(`Loaded ${key.toUpperCase()} MP3!`);
    ev.target.value = "";
  },

  updateAudioBadges() {
    const hb = document.getElementById("hbTag"), ar = document.getElementById("arTag");
    if (hb) hb.textContent = this.customUrls.heartbeat ? "CUSTOM MP3 ✓" : "AUTO/SYNTH";
    if (ar) ar.textContent = this.customUrls.arise ? "JINWOO MP3 ✓" : "AUTO/SYNTH";
  },

  stopAll() {
    this.activeEls.forEach(a => { try { a.pause(); a.currentTime = 0; } catch {} });
    this.activeEls = [];
  },

  /* Pre-unlock delayed 'arise' audio inside the user click gesture (critical for Android & Chrome) */
  primeDelayedArise() {
    try {
      const a = new Audio(this.customUrls.arise || "./arise.mp3");
      a.preload = "auto";
      a.muted = true;
      a.volume = 0;
      a._failed = false;
      a.addEventListener("error", () => { a._failed = true; });
      const p = a.play();
      if (p && p.then) {
        p.then(() => { a.pause(); a.currentTime = 0; a.muted = false; a.volume = 1; })
         .catch(() => { a.muted = false; a.volume = 1; });
      } else {
        a.muted = false; a.volume = 1;
      }
      this.primed.arise = a;
    } catch {}
  },

  playClip(key, volume = 1.0, onFailFallback = null) {
    let audio = null;
    if (key === "arise" && this.primed.arise && !this.primed.arise._failed) {
      audio = this.primed.arise;
      audio.muted = false;
      audio.currentTime = 0;
    } else {
      audio = new Audio(this.customUrls[key] || `./${key}.mp3`);
    }
    audio.volume = volume;
    this.activeEls.push(audio);
    let fellBack = false;
    const fail = () => { if (fellBack) return; fellBack = true; if (onFailFallback) onFailFallback(); };
    audio.addEventListener("error", fail);
    const p = audio.play();
    if (p && p.catch) p.catch(fail);
  },

  /* -------------------------------------------------------
     SOLO LEVELING ACCEPTANCE GATE (UNLOCKS 100% AUDIO ON LOAD)
     ------------------------------------------------------- */
  showAcceptGate() {
    this.waitingAccept = true;
    ENGINE3D.introActive = false;

    const ov = document.getElementById("awakeningOverlay");
    const qb = document.getElementById("qualBox");
    if (!ov || !qb) return;

    ov.style.display = "flex";
    ov.classList.remove("fade-out");
    ov.classList.add("gate-locked");
    qb.classList.remove("hide");
    qb.classList.add("crimson");

    document.getElementById("qualTag").textContent = "[ ! ] NOTIFICATION";
    document.getElementById("qualHeadline").textContent = "YOU HAVE ACQUIRED THE QUALIFICATIONS TO BE A PLAYER. WILL YOU ACCEPT?";
    document.getElementById("awakeningLog").textContent = "ACCEPT TO SYNCHRONIZE AUDIO & INITIATE AWAKENING";
    document.getElementById("awakeningFill").style.width = "0%";

    document.getElementById("acceptGateBtns")?.remove();
    qb.insertAdjacentHTML("beforeend", `
      <div id="acceptGateBtns">
        <div class="gate-btn-row">
          <button class="gate-btn-accept" onclick="CINEMA_AUDIO.acceptAwakening()">[ YES // ACCEPT ]</button>
          <button class="gate-btn-decline" id="gateDeclineBtn" onclick="CINEMA_AUDIO.declineAwakening()">[ NO ]</button>
        </div>
        <div class="gate-hint">PRESS ENTER OR CLICK ACCEPT FOR FULL SOUND</div>
      </div>
    `);

    if (this.keyHandler) window.removeEventListener("keydown", this.keyHandler);
    this.keyHandler = e => {
      if (this.waitingAccept && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        this.acceptAwakening();
      }
    };
    window.addEventListener("keydown", this.keyHandler);
  },

  declineAwakening() {
    if (typeof SFX !== "undefined") { SFX.ensure(); SFX.ctx?.resume?.(); SFX.play("alert"); }
    const qb = document.getElementById("qualBox");
    if (qb) {
      qb.classList.remove("qual-shake"); void qb.offsetWidth; qb.classList.add("qual-shake");
    }
    document.getElementById("qualTag").textContent = "[ ! ] FATAL WARNING";
    document.getElementById("qualHeadline").textContent = "YOUR HEART WILL STOP IN 0.02 SECONDS IF YOU REFUSE. WILL YOU ACCEPT?";
    document.getElementById("awakeningLog").textContent = "REFUSAL DENIED // PRESS ACCEPT TO SURVIVE";
    document.getElementById("gateDeclineBtn")?.remove();
  },

  acceptAwakening() {
    this.audioUnlocked = true;
    this.waitingAccept = false;
    if (this.keyHandler) { window.removeEventListener("keydown", this.keyHandler); this.keyHandler = null; }
    document.getElementById("acceptGateBtns")?.remove();
    document.getElementById("awakeningOverlay")?.classList.remove("gate-locked");

    if (typeof SFX !== "undefined") { SFX.ensure(); SFX.ctx?.resume?.(); }
    this.primeDelayedArise();

    if (this.origRunIntro) this.origRunIntro.call(ENGINE3D);
  },

  /* -------------------------------------------------------
     STUDIO-GRADE ANIME TRAILER SUB-BASS & BRAAAM SYNTH
     ------------------------------------------------------- */
  prepDSP(ctx) {
    if (!this.distCurve) {
      const n = 2048, c = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        c[i] = ((3 + 18) * x * 20 * (Math.PI / 180)) / (Math.PI + 18 * Math.abs(x));
      }
      this.distCurve = c;
    }
    if (!this.reverbBuf) {
      const len = Math.floor(ctx.sampleRate * 2.2), buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8);
      }
      this.reverbBuf = buf;
    }
    if (!this.noiseBuf) {
      const len = Math.floor(ctx.sampleRate * 2.5), buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noiseBuf = buf;
    }
  },

  synthAnimeHeartbeat(ctx) {
    const t = ctx.currentTime;
    const conv = ctx.createConvolver(); conv.buffer = this.reverbBuf;
    const wet = ctx.createGain(); wet.gain.value = 0.42;
    conv.connect(wet); wet.connect(ctx.destination);

    const thump = (delay, peakFreq, endFreq, vol) => {
      const osc = ctx.createOscillator(), sat = ctx.createWaveShaper();
      const lpf = ctx.createBiquadFilter(), g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(peakFreq, t + delay);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + delay + 0.16);
      sat.curve = this.distCurve;
      lpf.type = "lowpass"; lpf.frequency.setValueAtTime(145, t + delay);
      g.gain.setValueAtTime(0.0001, t + delay);
      g.gain.linearRampToValueAtTime(vol, t + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + delay + 0.34);
      osc.connect(sat); sat.connect(lpf); lpf.connect(g);
      g.connect(ctx.destination); g.connect(conv);
      osc.start(t + delay); osc.stop(t + delay + 0.38);
    };

    const drone = ctx.createOscillator(), dg = ctx.createGain();
    drone.type = "sawtooth"; drone.frequency.setValueAtTime(36, t);
    const dlpf = ctx.createBiquadFilter(); dlpf.type = "lowpass"; dlpf.frequency.value = 95;
    dg.gain.setValueAtTime(0.001, t); dg.gain.linearRampToValueAtTime(0.14, t + 0.6); dg.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
    drone.connect(dlpf); dlpf.connect(dg); dg.connect(ctx.destination);
    drone.start(t); drone.stop(t + 2.45);

    thump(0.00, 105, 32, 0.72); thump(0.24, 82, 28, 0.55);
    thump(0.86, 112, 30, 0.85); thump(1.08, 86, 27, 0.65);
  },

  synthImplode(ctx) {
    const t = ctx.currentTime;
    const n = ctx.createBufferSource(); n.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 2.4;
    bp.frequency.setValueAtTime(120, t); bp.frequency.exponentialRampToValueAtTime(2200, t + 1.65);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, t); ng.gain.exponentialRampToValueAtTime(0.24, t + 1.6);
    ng.gain.linearRampToValueAtTime(0.0001, t + 1.72);
    n.connect(bp); bp.connect(ng); ng.connect(ctx.destination);
    n.start(t); n.stop(t + 1.75);

    const sub = ctx.createOscillator(), sg = ctx.createGain();
    sub.type = "sawtooth"; sub.frequency.setValueAtTime(42, t); sub.frequency.exponentialRampToValueAtTime(98, t + 1.65);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(110, t); lp.frequency.exponentialRampToValueAtTime(520, t + 1.65);
    sg.gain.setValueAtTime(0.01, t); sg.gain.linearRampToValueAtTime(0.18, t + 1.6); sg.gain.linearRampToValueAtTime(0.0001, t + 1.72);
    sub.connect(lp); lp.connect(sg); sg.connect(ctx.destination);
    sub.start(t); sub.stop(t + 1.75);
  },

  synthAriseBoom(ctx, underVoice = false) {
    const t = ctx.currentTime;
    const scale = underVoice ? 0.58 : 1.0;
    const conv = ctx.createConvolver(); conv.buffer = this.reverbBuf;
    const wet = ctx.createGain(); wet.gain.value = 0.55 * scale;
    conv.connect(wet); wet.connect(ctx.destination);

    const sub = ctx.createOscillator(), sg = ctx.createGain();
    sub.type = "sine"; sub.frequency.setValueAtTime(98, t); sub.frequency.exponentialRampToValueAtTime(24, t + 1.45);
    sg.gain.setValueAtTime(0.001, t); sg.gain.linearRampToValueAtTime(0.95 * scale, t + 0.015); sg.gain.exponentialRampToValueAtTime(0.0001, t + 1.85);
    sub.connect(sg); sg.connect(ctx.destination); sg.connect(conv);
    sub.start(t); sub.stop(t + 1.9);

    [55, 55.4, 110, 82.4].forEach((freq, idx) => {
      const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(freq, t);
      f.type = "lowpass"; f.frequency.setValueAtTime(980, t); f.frequency.exponentialRampToValueAtTime(160, t + 1.7);
      g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime((idx < 2 ? 0.13 : 0.07) * scale, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.95);
      o.connect(f); f.connect(g); g.connect(ctx.destination); g.connect(conv);
      o.start(t); o.stop(t + 2.0);
    });

    const n = ctx.createBufferSource(); n.buffer = this.noiseBuf;
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1400;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.32 * scale, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    n.connect(hp); hp.connect(ng); ng.connect(conv);
    n.start(t); n.stop(t + 0.5);
  },

  playPhase(phase) {
    if (typeof APP !== "undefined" && !APP.state?.sfxOn) return;
    try {
      if (typeof SFX !== "undefined") { SFX.ensure(); SFX.ctx?.resume?.(); }
      const ctx = typeof SFX !== "undefined" ? SFX.ctx : null;
      if (ctx) this.prepDSP(ctx);

      if (phase === "heartbeat") {
        this.stopAll();
        this.playClip("heartbeat", 0.95, () => { if (ctx) this.synthAnimeHeartbeat(ctx); });
      } else if (phase === "implode") {
        if (ctx) this.synthImplode(ctx);
      } else if (phase === "arise") {
        this.stopAll();
        if (ctx) this.synthAriseBoom(ctx, true);
        this.playClip("arise", 1.0, () => { if (ctx) this.synthAriseBoom(ctx, false); });
      }
    } catch {}
  },

  hookEngine() {
    if (typeof ENGINE3D === "undefined") return;
    ENGINE3D.playCinemaSFX = phase => this.playPhase(phase);

    this.origRunIntro = ENGINE3D.runIntroSequence.bind(ENGINE3D);
    ENGINE3D.runIntroSequence = () => {
      if (!this.audioUnlocked) {
        this.showAcceptGate();
        return;
      }
      this.origRunIntro();
    };

    const origReplay = ENGINE3D.replayIntro.bind(ENGINE3D);
    ENGINE3D.replayIntro = () => {
      this.audioUnlocked = true;
      this.waitingAccept = false;
      document.getElementById("acceptGateBtns")?.remove();
      document.getElementById("awakeningOverlay")?.classList.remove("gate-locked");
      if (typeof SFX !== "undefined") { SFX.ensure(); SFX.ctx?.resume?.(); }
      this.primeDelayedArise();
      origReplay();
    };

    const origSkip = ENGINE3D.skipIntro.bind(ENGINE3D);
    ENGINE3D.skipIntro = () => {
      this.stopAll();
      if (this.waitingAccept) {
        this.waitingAccept = false;
        if (this.keyHandler) { window.removeEventListener("keydown", this.keyHandler); this.keyHandler = null; }
        document.getElementById("acceptGateBtns")?.remove();
        document.getElementById("awakeningOverlay")?.classList.remove("gate-locked");
        ENGINE3D.introActive = true; // Allow origSkip() to cleanly close overlay
      }
      origSkip();
    };

    // Fallback if cinema_audio.js was placed after app.js in index.html
    if (ENGINE3D.introActive && !this.audioUnlocked) {
      this.showAcceptGate();
    }
  }
};

CINEMA_AUDIO.init();