// PASTE YOUR FIREBASE WEB CONFIG FROM CONSOLE.FIREBASE.GOOGLE.COM HERE:
const FIREBASE_CONFIG = {
 apiKey: "AIzaSyCY2FX8jXfnbNRrerr9VTVwb4Ms51uBD-g",
  authDomain: "protocol-sovereign.firebaseapp.com",
  projectId: "protocol-sovereign",
  storageBucket: "protocol-sovereign.firebasestorage.app",
  messagingSenderId: "1083916793398",
  appId: "1:1083916793398:web:6f8c6b861e2c393ebeca97",
  measurementId: "G-NDCSQ42F7V"
};

const CLOUD_AUTH = {
  ready: false,
  auth: null,
  db: null,
  user: null,
  unsubSnap: null,
  pushTimer: null,
  suppressPush: false,
  mode: "signin", // "signin" | "signup"
  deviceId: "dev_" + Math.random().toString(36).slice(2, 10),
  LAST_UID_KEY: "sovereign_last_uid",

  init() {
    this.injectUI();
    this.wrapStoreSave();

    const configured = FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith("PASTE_");
    if (!configured || typeof firebase === "undefined") {
      this.updateHud("GUEST", false);
      return;
    }

    try {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      this.auth = firebase.auth();
      this.db = firebase.firestore();
      this.ready = true;
      this.auth.onAuthStateChanged(u => this.onAuthChanged(u));
    } catch (e) {
      console.error("Firebase init failed:", e);
      this.updateHud("OFFLINE", false);
    }
  },

  injectUI() {
    if (document.getElementById("authHudBtn")) return;

    const st = document.createElement("style");
    st.id = "cloudAuthCss";
    st.textContent = `
      .auth-hud-btn {
        border-color: rgba(0, 229, 255, 0.55) !important;
        color: #eaf4ff !important;
        display: inline-flex; align-items: center; gap: 6px;
      }
      .auth-hud-btn.signed-in {
        border-color: var(--green) !important;
        background: var(--green-d) !important;
        color: #80ffb8 !important;
      }
      .auth-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-bottom: 12px; }
      .google-btn {
        width: 100%; padding: 10px 14px !important; font-size: 0.76rem !important;
        background: linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(157, 92, 255, 0.22)) !important;
        border: 1.5px solid var(--cyan) !important; color: #fff !important;
        display: flex; align-items: center; justify-content: center; gap: 9px; margin-bottom: 11px;
      }
      .auth-divider {
        display: flex; align-items: center; gap: 10px; margin: 10px 0;
        font-family: var(--f-mono); font-size: 0.64rem; color: var(--muted);
      }
      .auth-divider::before, .auth-divider::after {
        content: ""; flex: 1; height: 1px; background: rgba(0, 229, 255, 0.22);
      }
      .acct-profile-box {
        padding: 13px; border-radius: 8px; margin-bottom: 12px;
        background: linear-gradient(145deg, rgba(6, 22, 34, 0.9), rgba(16, 10, 36, 0.88));
        border: 1px solid rgba(0, 230, 118, 0.45);
      }
      .acct-row {
        display: flex; justify-content: space-between; gap: 8px;
        font-family: var(--f-mono); font-size: 0.72rem; margin-bottom: 5px;
      }
      .sync-pill-live {
        display: inline-block; padding: 2px 8px; border-radius: 4px;
        font-family: var(--f-mono); font-size: 0.64rem;
        background: var(--green-d); border: 1px solid var(--green); color: #80ffb8;
      }
    `;
    document.head.appendChild(st);

    const hudRight = document.querySelector(".hud-right");
    if (hudRight) {
      hudRight.insertAdjacentHTML("afterbegin",
        `<button class="hud-icon-btn auth-hud-btn" id="authHudBtn" onclick="CLOUD_AUTH.openModal()" title="Hunter Account & Worldwide Cloud Sync">👤 SIGN IN</button>`
      );
    }

    const gear = document.getElementById("gearDrawer");
    if (gear) {
      gear.insertAdjacentHTML("afterbegin", `
        <div class="gear-block" id="gearAccountBlock">
          <label class="lbl">☁️ WORLDWIDE HUNTER ACCOUNT</label>
          <div class="hint" id="gearAcctText" style="margin-bottom:6px">Not signed in — records are stored on this device only.</div>
          <button class="btn-cyan sm full" onclick="document.getElementById('gearDrawer').classList.remove('open');CLOUD_AUTH.openModal()">OPEN ACCOUNT PORTAL</button>
        </div>
      `);
    }

    document.body.insertAdjacentHTML("beforeend", `
      <div class="modal-bg" id="authModal">
        <div class="glass-card modal-card" style="max-width:460px">
          <div class="panel-hdr">
            <span>◈ SOVEREIGN IDENTITY PORTAL</span>
            <button class="btn-crimson sm" onclick="CLOUD_AUTH.closeModal()">✕</button>
          </div>

          <div id="authSignedOutView">
            <div class="hint" id="authConfigNotice">Sign in to sync your JEE syllabus, Time Vault, workouts, skincare &amp; Shadow Army across any device worldwide.</div>
            <button class="google-btn" id="googleSignInBtn" onclick="CLOUD_AUTH.signInGoogle()">
              <span>🌐</span><span>CONTINUE WITH GOOGLE</span>
            </button>
            <div class="auth-divider">OR USE EMAIL &amp; PASSWORD</div>

            <div class="auth-tabs">
              <button class="tab-pill active" id="authTabIn" onclick="CLOUD_AUTH.setMode('signin')">SIGN IN</button>
              <button class="tab-pill" id="authTabUp" onclick="CLOUD_AUTH.setMode('signup')">CREATE ACCOUNT</button>
            </div>

            <div id="authNameWrap" style="display:none;margin-bottom:8px">
              <label class="lbl">HUNTER DISPLAY NAME</label>
              <input type="text" id="authNameInp" placeholder="e.g. Jinwoo / Your Name" />
            </div>
            <div style="margin-bottom:8px">
              <label class="lbl">EMAIL ADDRESS</label>
              <input type="email" id="authEmailInp" placeholder="hunter@example.com" />
            </div>
            <div style="margin-bottom:10px">
              <label class="lbl">PASSWORD (MIN 6 CHARS)</label>
              <input type="password" id="authPassInp" placeholder="••••••••" onkeydown="if(event.key==='Enter')CLOUD_AUTH.submitEmail()" />
            </div>

            <button class="btn-violet full" id="authSubmitBtn" onclick="CLOUD_AUTH.submitEmail()">SIGN IN TO SYSTEM</button>
            <div class="row" style="justify-content:space-between;margin-top:9px;margin-bottom:0">
              <button class="sm" onclick="CLOUD_AUTH.resetPassword()">FORGOT PASSWORD?</button>
              <span class="hint" style="margin:0">API keys stay private on-device</span>
            </div>
          </div>

          <div id="authSignedInView" style="display:none">
            <div class="acct-profile-box">
              <div class="acct-row"><span style="color:var(--muted)">HUNTER</span><strong id="acctNameLbl" style="color:#fff">--</strong></div>
              <div class="acct-row"><span style="color:var(--muted)">EMAIL</span><strong id="acctEmailLbl" style="color:var(--cyan)">--</strong></div>
              <div class="acct-row" style="margin-bottom:0"><span style="color:var(--muted)">CLOUD STATUS</span><span class="sync-pill-live" id="acctSyncBadge">LIVE SYNCED</span></div>
            </div>
            <div class="hint">Every change to your syllabus, Time Vault, workouts, and Shadow Army auto-syncs privately to your account. Your Gemini API key remains local-only for security.</div>
            <div class="row" style="margin-bottom:0">
              <button class="btn-cyan" style="flex:1" onclick="CLOUD_AUTH.pushNow(true)">☁️ SYNC NOW</button>
              <button class="btn-crimson" style="flex:1" onclick="CLOUD_AUTH.signOut()">SIGN OUT</button>
            </div>
          </div>

          <div class="err" id="authErr"></div>
        </div>
      </div>
    `);
  },

  openModal() {
    document.getElementById("authErr").textContent = "";
    const notice = document.getElementById("authConfigNotice");
    if (notice && !this.ready) {
      notice.innerHTML = `<span style="color:#ffe07d">⚠ Firebase not configured yet:</span> Paste your free <code>FIREBASE_CONFIG</code> keys at the top of <code>cloud_auth.js</code> to activate worldwide accounts.`;
    }
    this.syncModalView();
    document.getElementById("authModal").classList.add("open");
    if (typeof SFX !== "undefined") SFX.play("tick");
  },

  closeModal() {
    document.getElementById("authModal")?.classList.remove("open");
  },

  setMode(m) {
    this.mode = m;
    document.getElementById("authTabIn").classList.toggle("active", m === "signin");
    document.getElementById("authTabUp").classList.toggle("active", m === "signup");
    document.getElementById("authNameWrap").style.display = m === "signup" ? "block" : "none";
    document.getElementById("authSubmitBtn").textContent = m === "signup" ? "CREATE HUNTER ACCOUNT" : "SIGN IN TO SYSTEM";
    document.getElementById("authErr").textContent = "";
  },

  syncModalView() {
    const signedIn = Boolean(this.user);
    document.getElementById("authSignedOutView").style.display = signedIn ? "none" : "block";
    document.getElementById("authSignedInView").style.display = signedIn ? "block" : "none";
    if (signedIn) {
      document.getElementById("acctNameLbl").textContent = this.user.displayName || APP.state.profile.name || "Hunter";
      document.getElementById("acctEmailLbl").textContent = this.user.email || this.user.uid;
    }
  },

  updateHud(label, isOnline) {
    const btn = document.getElementById("authHudBtn");
    if (btn) {
      btn.classList.toggle("signed-in", isOnline);
      btn.textContent = isOnline ? `☁️ ${label}` : "👤 SIGN IN";
    }
    const gTxt = document.getElementById("gearAcctText");
    if (gTxt) {
      gTxt.textContent = isOnline
        ? `Signed in as ${this.user?.email || label} • Real-time cloud sync ON.`
        : "Guest mode — sign in to sync your records across PC & phone worldwide.";
    }
  },

  setSyncBadge(txt) {
    const b = document.getElementById("acctSyncBadge");
    if (b) b.textContent = txt;
  },

  async signInGoogle() {
    const err = document.getElementById("authErr"); err.textContent = "";
    if (!this.ready) { err.textContent = "Paste your Firebase config in cloud_auth.js first."; return; }
    if (location.protocol === "file:") { err.textContent = "Google Sign-In requires your live https:// Netlify link (not file://)."; return; }
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      await this.auth.signInWithPopup(provider);
      this.closeModal();
      if (typeof SFX !== "undefined") SFX.play("level");
    } catch (e) {
      err.textContent = e.message || "Google sign-in failed.";
    }
  },

  async submitEmail() {
    const err = document.getElementById("authErr"); err.textContent = "";
    if (!this.ready) { err.textContent = "Paste your Firebase config in cloud_auth.js first."; return; }
    const email = document.getElementById("authEmailInp").value.trim();
    const pass = document.getElementById("authPassInp").value;
    const name = document.getElementById("authNameInp").value.trim();
    if (!email || pass.length < 6) { err.textContent = "Enter a valid email and password (min 6 chars)."; return; }

    const btn = document.getElementById("authSubmitBtn");
    btn.disabled = true;
    try {
      if (this.mode === "signup") {
        const cred = await this.auth.createUserWithEmailAndPassword(email, pass);
        if (name && cred.user) await cred.user.updateProfile({ displayName: name });
        APP.toast("Hunter Account Created!");
      } else {
        await this.auth.signInWithEmailAndPassword(email, pass);
        APP.toast("Signed In Successfully!");
      }
      this.closeModal();
      if (typeof SFX !== "undefined") SFX.play("level");
    } catch (e) {
      err.textContent = e.message || "Authentication failed.";
    } finally {
      btn.disabled = false;
    }
  },

  async resetPassword() {
    const err = document.getElementById("authErr"); err.textContent = "";
    if (!this.ready) { err.textContent = "Configure Firebase in cloud_auth.js first."; return; }
    const email = document.getElementById("authEmailInp").value.trim();
    if (!email) { err.textContent = "Type your email address above first, then click Forgot Password."; return; }
    try {
      await this.auth.sendPasswordResetEmail(email);
      APP.toast("Password reset email sent!");
    } catch (e) {
      err.textContent = e.message || "Could not send reset email.";
    }
  },

  async signOut() {
    if (!this.auth) return;
    if (this.unsubSnap) { this.unsubSnap(); this.unsubSnap = null; }
    if (this.pushTimer) { clearTimeout(this.pushTimer); this.pushTimer = null; }
    const keepKey = APP.state.apiKey || "";
    await this.auth.signOut();

    this.suppressPush = true;
    const fresh = STORE.defaultState();
    fresh.profile.name = "Hunter";
    fresh.apiKey = keepKey;
    APP.state = fresh;
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(fresh));
    localStorage.removeItem(this.LAST_UID_KEY);
    this.suppressPush = false;

    APP.render();
    this.closeModal();
    APP.toast("Signed Out — Workspace Cleared");
  },

  sanitizeForCloud(st) {
    const copy = JSON.parse(JSON.stringify(st));
    delete copy.apiKey;
    copy.aiOk = false;
    return copy;
  },

  mergeCloudIntoLocal(cloudState) {
    const base = STORE.defaultState();
    const keepKey = APP.state?.apiKey || "";
    const keepAiOk = Boolean(APP.state?.aiOk && keepKey);
    const m = { ...base, ...cloudState, apiKey: keepKey, aiOk: keepAiOk };
    m.profile = { ...base.profile, ...(cloudState.profile || {}) };
    m.skin = { ...base.skin, ...(cloudState.skin || {}) };
    m.tests = {
      "11": { ...base.tests["11"], ...(cloudState.tests?.["11"] || {}) },
      "12": { ...base.tests["12"], ...(cloudState.tests?.["12"] || {}) }
    };
    m.buffs = (cloudState.buffs?.date === UTIL.todayKey()) ? { ...base.buffs, ...cloudState.buffs } : base.buffs;
    const freshSyl = STORE.makeBlankSyl();
    ["11", "12"].forEach(c => Object.keys(freshSyl[c]).forEach(id => {
      if (cloudState.syl?.[c]?.[id]) freshSyl[c][id] = { ...freshSyl[c][id], ...cloudState.syl[c][id] };
    }));
    m.syl = freshSyl;
    return m;
  },

  onAuthChanged(user) {
    if (this.unsubSnap) { this.unsubSnap(); this.unsubSnap = null; }
    this.user = user || null;

    if (!user) {
      this.updateHud("SIGN IN", false);
      this.syncModalView();
      return;
    }

    const shortName = (user.displayName || user.email?.split("@")[0] || "HUNTER").slice(0, 14).toUpperCase();
    this.updateHud(shortName, true);
    this.syncModalView();
    this.setSyncBadge("CONNECTING...");

    const docRef = this.db.collection("hunters").doc(user.uid);
    const prevUid = localStorage.getItem(this.LAST_UID_KEY);
    let initialHandled = false;

    this.unsubSnap = docRef.onSnapshot(async snap => {
      if (snap.exists) {
        const data = snap.data() || {};
        if (data.deviceId === this.deviceId && initialHandled) {
          this.setSyncBadge("LIVE SYNCED ✓");
          return;
        }
        initialHandled = true;
        this.suppressPush = true;
        APP.state = this.mergeCloudIntoLocal(data.state || {});
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(APP.state));
        localStorage.setItem(this.LAST_UID_KEY, user.uid);
        this.suppressPush = false;
        APP.render();
        this.setSyncBadge("LIVE SYNCED ✓");
        APP.toast(`☁️ Cloud Records Synced (${shortName})`);
      } else if (!initialHandled) {
        initialHandled = true;
        const switchedUser = prevUid && prevUid !== user.uid;
        if (switchedUser || !APP.state.onboarded) {
          const keepKey = APP.state.apiKey || "";
          const fresh = STORE.defaultState();
          fresh.profile.name = user.displayName || user.email?.split("@")[0] || "Hunter";
          fresh.apiKey = keepKey;
          APP.state = fresh;
        } else if (!APP.state.profile.name || APP.state.profile.name === "Hunter") {
          APP.state.profile.name = user.displayName || user.email?.split("@")[0] || "Hunter";
        }
        localStorage.setItem(this.LAST_UID_KEY, user.uid);
        localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(APP.state));
        await this.pushNow(false);
        APP.render();
        if (!APP.state.onboarded && !ENGINE3D?.introActive) APP.openOnboarding();
      }
    }, err => {
      console.error("Firestore sync error:", err);
      this.setSyncBadge("SYNC ERROR");
      APP.toast("Cloud sync blocked — check Firestore rules.");
    });
  },

  wrapStoreSave() {
    if (typeof STORE === "undefined" || STORE._cloudWrapped) return;
    STORE._cloudWrapped = true;
    const origSave = STORE.save.bind(STORE);
    STORE.save = st => {
      origSave(st);
      if (this.ready && this.user && !this.suppressPush) {
        this.schedulePush();
      }
    };
  },

  schedulePush() {
    this.setSyncBadge("SAVING...");
    if (this.pushTimer) clearTimeout(this.pushTimer);
    this.pushTimer = setTimeout(() => this.pushNow(false), 1100);
  },

  async pushNow(showToast = false) {
    if (!this.ready || !this.user) return;
    try {
      this.setSyncBadge("SYNCING...");
      const payload = {
        email: this.user.email || "",
        updatedAt: Date.now(),
        deviceId: this.deviceId,
        state: this.sanitizeForCloud(APP.state)
      };
      await this.db.collection("hunters").doc(this.user.uid).set(payload, { merge: true });
      this.setSyncBadge("LIVE SYNCED ✓");
      if (showToast) APP.toast("☁️ Synced to Cloud!");
    } catch (e) {
      console.error("Cloud push failed:", e);
      this.setSyncBadge("RETRY NEEDED");
      if (showToast) APP.toast("Cloud sync failed: " + (e.message || "Check connection"));
    }
  }
};

CLOUD_AUTH.init();