// Main Game Engine — Yum Cha Chronicles (飲茶街日記)
// Features: Interactive HK RPG Map, NPC Mimic/Shadowing, Adaptive Spaced-Repetition Engine

(function () {
  const STORAGE_KEY = "yumChaChronicles_v2";
  const SYNC_CODE_KEY = "yumChaSyncPasscode_v1";
  const DAILY_GOAL_SECONDS = 20 * 60;
  const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30];

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function normalizeQuests(q) {
    return {
      date: todayKey(),
      chatsDone: Number(q && q.chatsDone) || 0,
      jyutpingWords: Number(q && q.jyutpingWords) || 0,
      setsDone: Number(q && q.setsDone) || 0
    };
  }

  // Ensures daily quests & 20-min timer reset cleanly on a new day (both locally & after cloud sync)
  function ensureTodayState(s) {
    const today = todayKey();
    if (s.lastDate !== today) {
      s.lastDate = today;
      s.dailySeconds = 0;
      s.practicedToday = false;
      s.quests = normalizeQuests({});
    } else {
      s.dailySeconds = Number(s.dailySeconds) || 0;
      s.quests = normalizeQuests(s.quests);
    }
    return s;
  }

  function markPracticedToday() {
    if (!state.practicedToday) {
      state.practicedToday = true;
      state.streak = (Number(state.streak) || 0) + 1;
      saveState();
      updateHUD();
    }
  }

  function loadState() {
    const fallback = {
      xp: 0,
      streak: 0,
      practicedToday: false,
      lastDate: todayKey(),
      dailySeconds: 0,
      hearts: { teahouse: 1, market: 1, cafe: 1, street: 1, tst_promenade: 1, harbour: 1, shop: 1, peak_tram: 1, lantau_buddha: 1, stanley_market: 1, saikung_pier: 1 },
      completedLocations: [],
      completedChapters: [],
      wishlistDistricts: [],
      missingBasics: [],
      adaptiveMemory: {}, // keyed by zh: { zh, jp, en, misses, streak, nextReviewAt }
      quests: normalizeQuests({}),
      showEnglish: true,
      showTones: true
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("yumChaChronicles_v1");
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      const merged = {
        ...fallback,
        ...parsed,
        hearts: { ...fallback.hearts, ...(parsed.hearts || {}) },
        completedLocations: parsed.completedLocations || [],
        completedChapters: parsed.completedChapters || [],
        wishlistDistricts: parsed.wishlistDistricts || [],
        adaptiveMemory: parsed.adaptiveMemory || {}
      };
      return ensureTodayState(merged);
    } catch {
      return fallback;
    }
  }

  let state = loadState();
  let mapMode = "day"; // "day" | "night"
  let selectedDistrictId = null; // null = show all
  let activeJpCat = "tones";
  let activeLocation = null;
  let activeChapter = 1; // 1 or 2
  let currentNodeId = null;
  let selectedReply = null;
  let bestReplyScore = 0;
  let modalWordKey = null;

  let syncPasscode = localStorage.getItem(SYNC_CODE_KEY) || "";
  let syncSaveTimer = null;

  function saveState(skipCloud = false) {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!skipCloud && syncPasscode) {
      scheduleCloudPush();
    }
  }

  function updateSyncButtonUI(statusText, isActive) {
    const btn = document.getElementById("btn-cloud-sync");
    if (!btn) return;
    btn.textContent = statusText;
    btn.classList.toggle("active", Boolean(isActive));
  }

  function scheduleCloudPush() {
    clearTimeout(syncSaveTimer);
    updateSyncButtonUI("☁️ Saving...", true);
    syncSaveTimer = setTimeout(() => {
      pushToCloud(true);
    }, 1500);
  }

  async function pushToCloud(silent = true, keepalive = false) {
    if (!syncPasscode) return false;
    try {
      const res = await fetch(`/api/progress?key=${encodeURIComponent(syncPasscode)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
        keepalive
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        updateSyncButtonUI("☁️ Synced", true);
        return true;
      }
      updateSyncButtonUI("☁️ Local", false);
      if (!silent) showToast(data.error || "Cloud sync unavailable on this host.");
      return false;
    } catch {
      updateSyncButtonUI("☁️ Local", false);
      return false;
    }
  }

  async function pullAndMergeFromCloud(showMessages = false) {
    if (!syncPasscode) return false;
    updateSyncButtonUI("☁️ Syncing...", true);
    try {
      const res = await fetch(`/api/progress?key=${encodeURIComponent(syncPasscode)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        updateSyncButtonUI("☁️ Local", false);
        if (showMessages) {
          const st = document.getElementById("sync-modal-status");
          st.className = "mic-feedback try-again";
          st.textContent = data.error || "Cloud sync works once deployed on Vercel with Upstash Redis linked.";
          st.classList.remove("hidden");
        }
        return false;
      }

      const cloud = data.state;
      if (cloud && typeof cloud === "object") {
        // Smart merge: keep whichever is newer or has more XP, and union completed spots & wishlist!
        const cloudNewer = (cloud.updatedAt || 0) > (state.updatedAt || 0) || (cloud.xp || 0) > (state.xp || 0);
        const mergedCompleted = [...new Set([...(state.completedLocations || []), ...(cloud.completedLocations || [])])];
        const mergedChapters = [...new Set([...(state.completedChapters || []), ...(cloud.completedChapters || [])])];
        const mergedWishlist = [...new Set([...(state.wishlistDistricts || []), ...(cloud.wishlistDistricts || [])])];

        // Merge missingBasics by zh
        const basicsMap = new Map();
        [...(cloud.missingBasics || []), ...(state.missingBasics || [])].forEach(b => {
          if (b && b.zh) basicsMap.set(b.zh, b);
        });

        const base = cloudNewer ? { ...state, ...cloud } : { ...cloud, ...state };
        state = ensureTodayState({
          ...base,
          xp: Math.max(state.xp || 0, cloud.xp || 0),
          streak: Math.max(state.streak || 0, cloud.streak || 0),
          completedLocations: mergedCompleted,
          completedChapters: mergedChapters,
          wishlistDistricts: mergedWishlist,
          missingBasics: Array.from(basicsMap.values()),
          adaptiveMemory: { ...(cloud.adaptiveMemory || {}), ...(state.adaptiveMemory || {}) }
        });
        saveState(true);
        updateHUD();
        renderHongKongMap();
        renderLocations();
        renderNotebook();
      }

      // Push merged result back so all devices stay identical
      await pushToCloud(true);
      updateSyncButtonUI("☁️ Synced", true);
      if (showMessages) {
        const st = document.getElementById("sync-modal-status");
        st.className = "mic-feedback good";
        st.textContent = `✅ Connected & synced with passcode "${syncPasscode}"!`;
        st.classList.remove("hidden");
        showToast("☁️ Cloud Sync connected across your devices!");
      }
      return true;
    } catch {
      updateSyncButtonUI("☁️ Local", false);
      if (showMessages) {
        const st = document.getElementById("sync-modal-status");
        st.className = "mic-feedback try-again";
        st.textContent = "Cloud sync requires opening your Vercel link (with Upstash Redis linked). Local saving still works!";
        st.classList.remove("hidden");
      }
      return false;
    }
  }

  function formatJyutping(jpStr) {
    if (!jpStr) return "";
    return jpStr.replace(/([a-zA-Z]+)([1-6])/g, (_, syl, tone) => {
      return `<span class="tone-text-${tone}">${syl}${tone}</span>`;
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Greedy longest-match tokenizer: EVERY word in basicsDict is clickable,
  // AND any remaining Chinese character is also clickable to hear & catch!
  const SORTED_DICT_KEYS = Object.keys(CANTONESE_DATA.basicsDict).sort((a, b) => b.length - a.length);

  function renderCatchableChinese(zhText) {
    let out = "";
    let i = 0;
    while (i < zhText.length) {
      let matched = null;
      for (let k = 0; k < SORTED_DICT_KEYS.length; k++) {
        const key = SORTED_DICT_KEYS[k];
        if (zhText.startsWith(key, i)) {
          matched = key;
          break;
        }
      }
      if (matched) {
        const isCaught = state.missingBasics.some(b => b.zh === matched);
        const cls = isCaught ? "catchable-word caught" : "catchable-word";
        const safe = escapeHtml(matched);
        out += `<span class="${cls}" data-word="${safe}" title="Tap for pronunciation, meaning & Catch">${safe}</span>`;
        i += matched.length;
      } else {
        const ch = zhText[i];
        if (/[\u4e00-\u9fff]/.test(ch)) {
          const safe = escapeHtml(ch);
          out += `<span class="catchable-char" data-word="${safe}" title="Tap to hear pronunciation">${safe}</span>`;
        } else {
          out += escapeHtml(ch);
        }
        i += 1;
      }
    }
    return out;
  }

  function myVoiceBtnHtml() {
    if (!CantoAudio.hasMyVoice()) return "";
    return `<button type="button" class="my-voice-btn" title="Play back your own voice recording">🎧 Hear My Voice</button>`;
  }

  function compareBtnHtml(targetZh, targetJp, heardText) {
    const cleanT = (targetZh || "").replace(/[\s，。！？、,.!?]/g, "");
    const cleanH = (heardText || "").replace(/[\s，。！？、,.!?]/g, "");
    if (!cleanH || cleanT === cleanH) return "";
    return `<button type="button" class="cmp-trigger-btn" data-cmp-t="${escapeHtml(cleanT)}" data-cmp-jp="${escapeHtml(targetJp || "")}" data-cmp-h="${escapeHtml(cleanH)}" title="See the difference between what you aimed for and what was heard">❓ Why?</button>`;
  }

  let cmpState = { targetZh: "", heardZh: "" };

  function openCompareModal(targetZh, targetJp, heardZh) {
    const info = CantoAudio.compareCantonese(targetZh, targetJp, heardZh);
    cmpState = { targetZh: info.targetZh, heardZh: info.heardZh };

    // Highlight exact mismatched characters inside both Target and Heard cards!
    const targetHtml = (info.aligned || [])
      .filter(p => p.tCh)
      .map(p => p.tCh === p.hCh
        ? escapeHtml(p.tCh)
        : `<span class="diff-hi-target">${escapeHtml(p.tCh)}</span>`)
      .join("");

    const heardHtml = (info.aligned || [])
      .filter(p => p.hCh)
      .map(p => p.tCh === p.hCh
        ? escapeHtml(p.hCh)
        : `<span class="diff-hi-heard">${escapeHtml(p.hCh)}</span>`)
      .join("");

    const tEl = document.getElementById("cmp-target-zh");
    const hEl = document.getElementById("cmp-heard-zh");
    tEl.innerHTML = targetHtml || escapeHtml(info.targetZh || "?");
    hEl.innerHTML = heardHtml || escapeHtml(info.heardZh || "?");
    // Shrink font slightly for long sentences so they fit nicely on mobile
    const isLong = (info.targetZh || "").length > 6;
    tEl.style.fontSize = isLong ? "1.25rem" : "2rem";
    hEl.style.fontSize = isLong ? "1.25rem" : "2rem";

    document.getElementById("cmp-target-jp").innerHTML = info.targetJp ? formatJyutping(info.targetJp) : "<em>(tap 🔊)</em>";
    document.getElementById("cmp-heard-jp").innerHTML = info.heardJp ? formatJyutping(info.heardJp) : "<em>(tap 🔊)</em>";
    document.getElementById("cmp-explanation").textContent = info.explanation;

    // Render clickable per-word diff breakdown with targeted 0.5x & 🎤 practice!
    const diffsEl = document.getElementById("cmp-diffs-list");
    if (!info.diffs || info.diffs.length === 0) {
      diffsEl.innerHTML = "";
    } else {
      diffsEl.innerHTML = info.diffs
        .map((d, idx) => {
          const canPracticeTarget = d.tCh && !d.tCh.startsWith("(");
          const canHearHeard = d.hCh && !d.hCh.startsWith("(");
          return `
            <div class="cmp-diff-row ${d.kind === "homophone" ? "homophone" : ""}" data-diff-idx="${idx}">
              <div class="cmp-diff-head">
                <div class="cmp-diff-pair">
                  ${escapeHtml(d.tCh)} ${d.tJp ? `<span style="font-weight:600; font-size:0.9rem;">(${formatJyutping(d.tJp)})</span>` : ""}
                  <span style="color:var(--ink-muted); margin:0 4px;">vs</span>
                  ${escapeHtml(d.hCh)} ${d.hJp ? `<span style="font-weight:600; font-size:0.9rem;">(${formatJyutping(d.hJp)})</span>` : ""}
                </div>
                <span class="cmp-diff-badge">${escapeHtml(d.badge)}</span>
              </div>
              <p class="cmp-diff-detail">${escapeHtml(d.detail)}</p>
              <div class="cmp-diff-actions">
                ${canPracticeTarget ? `<button type="button" class="mini-audio-btn" data-diffs-say="${escapeHtml(d.tCh)}" data-rate="0.5">🐌 Hear "${escapeHtml(d.tCh)}" (0.5x)</button>` : ""}
                ${canHearHeard ? `<button type="button" class="mini-audio-btn" data-diffs-say="${escapeHtml(d.hCh)}" data-rate="0.5">🐌 Hear "${escapeHtml(d.hCh)}" (0.5x)</button>` : ""}
                ${canPracticeTarget && d.kind !== "homophone" ? `<button type="button" class="mini-audio-btn" data-diffs-mic="${escapeHtml(d.tCh)}" data-diffs-jp="${escapeHtml(d.tJp)}">🎤 Practice "${escapeHtml(d.tCh)}"</button>` : ""}
              </div>
              <div class="cmp-drill-status hidden"></div>
            </div>
          `;
        })
        .join("");

      diffsEl.querySelectorAll("[data-diffs-say]").forEach(btn => {
        btn.addEventListener("click", () => CantoAudio.speak(btn.dataset.diffsSay, parseFloat(btn.dataset.rate)));
      });

      diffsEl.querySelectorAll("[data-diffs-mic]").forEach(btn => {
        btn.addEventListener("click", () => {
          const row = btn.closest(".cmp-diff-row");
          const statusEl = row.querySelector(".cmp-drill-status");
          const tZh = btn.dataset.diffsMic;
          const tJp = btn.dataset.diffsJp;

          CantoAudio.listenCantonese({
            onStart: () => {
              btn.textContent = "⏹️ Listening...";
              statusEl.textContent = `🎙️ Say just "${tZh}" (${tJp})...`;
              statusEl.classList.remove("hidden");
            },
            onInterim: (live) => {
              statusEl.textContent = `🎙️ Hearing: "${live}"...`;
            },
            onResult: (transcripts) => {
              const best = transcripts.reduce((top, tr) => {
                const s = CantoAudio.scorePronunciation(tZh, tr);
                return s > top.score ? { text: tr, score: s } : top;
              }, { text: transcripts[0] || "", score: 0 });
              const voiceBtn = myVoiceBtnHtml();
              if (best.score >= 0.95) {
                statusEl.innerHTML = `🌟 Nailed "${escapeHtml(tZh)}"! Heard "${escapeHtml(best.text)}" (+10 XP) ${voiceBtn}`;
                addXP(10);
              } else {
                statusEl.innerHTML = `Heard "${escapeHtml(best.text)}". Tap 🐌 0.5x on both and try "${escapeHtml(tZh)}" again! ${voiceBtn}`;
              }
            },
            onError: (msg) => {
              statusEl.textContent = msg;
              statusEl.classList.remove("hidden");
            },
            onEnd: () => {
              btn.textContent = `🎤 Practice "${tZh}"`;
            }
          });
        });
      });
    }

    document.getElementById("compare-modal").classList.remove("hidden");
  }

  // Delegate clicks on any ❓ Why? or 🎧 Hear My Voice button anywhere in the app
  document.addEventListener("click", (e) => {
    const voiceBtn = e.target.closest(".my-voice-btn");
    if (voiceBtn) {
      const ok = CantoAudio.playMyVoice();
      if (!ok) showToast("Record your voice first to play it back!");
      return;
    }
    const btn = e.target.closest(".cmp-trigger-btn");
    if (!btn) return;
    openCompareModal(btn.dataset.cmpT, btn.dataset.cmpJp, btn.dataset.cmpH);
  });

  function closeCompareModal() {
    document.getElementById("compare-modal").classList.add("hidden");
  }
  document.getElementById("compare-modal-close").addEventListener("click", closeCompareModal);
  document.querySelector("#compare-modal .modal-backdrop").addEventListener("click", closeCompareModal);
  document.getElementById("cmp-target-play").addEventListener("click", () => CantoAudio.speak(cmpState.targetZh, 0.95));
  document.getElementById("cmp-target-slow").addEventListener("click", () => CantoAudio.speak(cmpState.targetZh, 0.5));
  document.getElementById("cmp-heard-play").addEventListener("click", () => CantoAudio.speak(cmpState.heardZh, 0.95));
  document.getElementById("cmp-heard-slow").addEventListener("click", () => CantoAudio.speak(cmpState.heardZh, 0.5));

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add("hidden"), 2800);
  }

  // --- ADAPTIVE SPACED-REPETITION ENGINE ---
  function recordAdaptiveResult(item, wasCorrect) {
    if (!item || !item.zh) return;
    const now = Date.now();
    const existing = state.adaptiveMemory[item.zh] || {
      zh: item.zh,
      jp: item.jp || "",
      en: item.en || "",
      misses: 0,
      streak: 0,
      nextReviewAt: now
    };

    if (wasCorrect) {
      existing.streak = (existing.streak || 0) + 1;
      const days = REVIEW_INTERVALS_DAYS[Math.min(existing.streak - 1, REVIEW_INTERVALS_DAYS.length - 1)];
      existing.nextReviewAt = now + days * 24 * 60 * 60 * 1000;
    } else {
      existing.misses = (existing.misses || 0) + 1;
      existing.streak = 0;
      // Due immediately & again tomorrow!
      existing.nextReviewAt = now;
    }

    state.adaptiveMemory[item.zh] = existing;
    saveState();
    updateAdaptiveBanner();
  }

  function getAdaptiveQueue() {
    const now = Date.now();
    const queue = [];

    // 1. Due spaced-repetition items & past misses
    Object.values(state.adaptiveMemory).forEach(rec => {
      if (rec.nextReviewAt <= now || rec.misses > rec.streak) {
        const reason = rec.misses > 0
          ? `Missed ${rec.misses}× before`
          : "Due for spaced review";
        queue.push({ ...rec, reason, priority: (rec.misses * 3) + (rec.nextReviewAt <= now ? 5 : 0) });
      }
    });

    // 2. Unmastered Missing Basics caught in chats
    state.missingBasics.forEach(b => {
      if (!b.mastered && !queue.some(q => q.zh === b.zh)) {
        queue.push({
          zh: b.zh,
          jp: b.jp,
          en: b.en,
          reason: "Caught as Missing Basic",
          priority: 4
        });
      }
    });

    return queue.sort((a, b) => b.priority - a.priority);
  }

  function updateAdaptiveBanner() {
    const queue = getAdaptiveQueue();
    const summaryEl = document.getElementById("adaptive-summary");
    if (!summaryEl) return;

    if (queue.length === 0) {
      summaryEl.textContent =
        "Catch words in chats or play Tone/Particle mini-games — your personal spaced-repetition review (1d → 3d → 7d → 14d) builds automatically!";
    } else {
      const preview = queue.slice(0, 3).map(q => q.zh).join(" · ");
      summaryEl.textContent =
        `${queue.length} item${queue.length === 1 ? "" : "s"} ready for you today (${preview}). Auto-prioritizes your past misses & due reviews!`;
    }
  }

  // --- HUD & DAILY TIMER ---
  function updateHUD() {
    document.getElementById("xp-count").textContent = state.xp;
    document.getElementById("streak-count").textContent = `${state.streak} day${state.streak === 1 ? "" : "s"}`;
    document.getElementById("notebook-badge").textContent = state.missingBasics.length;

    const mins = Math.floor(state.dailySeconds / 60);
    const pct = Math.min(100, Math.round((state.dailySeconds / DAILY_GOAL_SECONDS) * 100));
    document.getElementById("daily-ring-path").setAttribute("stroke-dasharray", `${pct}, 100`);
    document.getElementById("daily-minutes-label").textContent = `${mins}m`;
    document.getElementById("daily-goal-sub").textContent = `${mins} / 20 min`;

    document.body.classList.toggle("hide-english", !state.showEnglish);
    document.body.classList.toggle("hide-tones", !state.showTones);

    const enBtn = document.getElementById("btn-toggle-english");
    enBtn.classList.toggle("active", state.showEnglish);
    enBtn.textContent = state.showEnglish ? "EN: ON" : "EN: OFF";

    const toneBtn = document.getElementById("btn-toggle-tones");
    toneBtn.classList.toggle("active", state.showTones);
    toneBtn.textContent = state.showTones ? "Tones: ON" : "Tones: OFF";

    renderDailyQuests();
    updateAdaptiveBanner();
  }

  function renderDailyQuests() {
    const list = document.getElementById("daily-quests-list");
    const mins = Math.floor((Number(state.dailySeconds) || 0) / 60);
    const q = normalizeQuests(state.quests);
    const quests = [
      { label: "Complete 1 HK street chat", progress: `${Math.min(q.chatsDone, 1)}/1`, done: q.chatsDone >= 1 },
      { label: "Practice 5 Jyutping words", progress: `${Math.min(q.jyutpingWords, 5)}/5`, done: q.jyutpingWords >= 5 },
      { label: "Finish 1 Tone or Particle set", progress: `${Math.min(q.setsDone, 1)}/1`, done: q.setsDone >= 1 },
      { label: "Play 20 minutes today", progress: `${Math.min(mins, 20)}/20m`, done: mins >= 20 }
    ];

    list.innerHTML = quests
      .map(q => `
        <li class="quest-item ${q.done ? "done" : ""}">
          <span>${q.done ? "✅" : "⬜"} ${q.label}</span>
          <strong>${q.progress}</strong>
        </li>
      `)
      .join("");
  }

  setInterval(() => {
    if (!document.hidden) {
      ensureTodayState(state);
      state.dailySeconds += 1;
      if (state.dailySeconds >= 60 && !state.practicedToday) {
        markPracticedToday();
      }
      if (state.dailySeconds % 10 === 0) {
        saveState();
        updateHUD();
      }
    }
  }, 1000);

  // --- NAVIGATION ---
  function switchView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));

    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add("active");

    const tab = document.querySelector(`.nav-tab[data-view="${viewName}"]`);
    if (tab) tab.classList.add("active");

    if (viewName === "notebook") renderNotebook();
    if (viewName === "jyutping") renderJyutpingChart(activeJpCat);
    if (viewName === "map") {
      renderHongKongMap();
      renderLocations();
    }
  }

  // --- INTERACTIVE HONG KONG TRAVEL & RPG MAP (DAYTIME 3-TIER + NIGHT MODE) ---
  function getDayCompletedCount() {
    const dayIds = new Set(CANTONESE_DATA.locations.map(l => l.id));
    return (state.completedLocations || []).filter(id => dayIds.has(id)).length;
  }

  function isNightModeUnlocked() {
    return getDayCompletedCount() >= 9;
  }

  function isDistrictUnlocked(d) {
    if (mapMode === "night") return isNightModeUnlocked();
    return getDayCompletedCount() >= (d.requiredChats || 0);
  }

  function isLocationUnlocked(loc) {
    if (loc.isNight) return isNightModeUnlocked();
    const dist = CANTONESE_DATA.districts.find(d => d.id === loc.districtId);
    return dist ? isDistrictUnlocked(dist) : true;
  }

  function getActiveDistricts() {
    if (mapMode === "night" && typeof HK_EXPANSION !== "undefined") {
      return HK_EXPANSION.nightDistricts;
    }
    return CANTONESE_DATA.districts;
  }

  function getActiveLocations() {
    if (mapMode === "night" && typeof HK_EXPANSION !== "undefined") {
      return HK_EXPANSION.nightLocations;
    }
    return CANTONESE_DATA.locations;
  }

  function renderHongKongMap() {
    const mapCanvas = document.getElementById("hk-map-canvas");
    const pinsContainer = document.getElementById("hk-district-pins");
    const cultureBar = document.getElementById("district-culture-bar");
    const tierPill = document.getElementById("tier-progress-pill");
    const dayDone = getDayCompletedCount();

    if (mapCanvas) mapCanvas.classList.toggle("night-mode", mapMode === "night");
    const dayBtn = document.getElementById("btn-map-day");
    const nightBtn = document.getElementById("btn-map-night");
    if (dayBtn) dayBtn.classList.toggle("active-set", mapMode === "day");
    if (nightBtn) {
      nightBtn.classList.toggle("active-set", mapMode === "night");
      nightBtn.textContent = isNightModeUnlocked()
        ? "🌙 Night Mode (Unlocked!)"
        : `🌙 Night Mode (${dayDone}/9)`;
    }

    if (tierPill) {
      if (mapMode === "night") {
        tierPill.textContent = isNightModeUnlocked()
          ? "🌙 Hong Kong Night Mode Unlocked! Explore 4 after-dark spots!"
          : `🌙 Previewing Night Mode · Complete ${Math.max(0, 9 - dayDone)} more Daytime spot${9 - dayDone === 1 ? "" : "s"} to unlock night chats!`;
      } else if (dayDone < 3) {
        tierPill.textContent = `Tier 1 (Kowloon) · ${dayDone}/3 places to unlock Tier 2 (HK Island)`;
      } else if (dayDone < 6) {
        tierPill.textContent = `Tier 2 (HK Island) · ${dayDone}/6 places to unlock Tier 3 (Islands)`;
      } else if (dayDone < 9) {
        tierPill.textContent = `Tier 3 (Islands) · ${dayDone}/9 places to unlock 🌙 Night Mode HK!`;
      } else {
        tierPill.textContent = `🌟 Daytime Complete! Ch. 2 & 🌙 Night Mode HK Unlocked!`;
      }
    }

    const districts = getActiveDistricts();

    pinsContainer.innerHTML = districts
      .map(d => {
        const unlocked = isDistrictUnlocked(d);
        const isSel = selectedDistrictId === d.id;
        const isWish = (state.wishlistDistricts || []).includes(d.id);
        return `
          <button class="district-pin ${isSel ? "selected" : ""} ${unlocked ? "" : "locked"} ${isWish ? "wishlisted" : ""}"
                  style="left:${d.x}%; top:${d.y}%;"
                  data-district="${d.id}">
            ${isWish ? "⭐" : unlocked ? (mapMode === "night" ? "🏮" : "📍") : "🔒"} ${d.nameZh}
            <small>${d.nameEn}</small>
          </button>
        `;
      })
      .join("");

    pinsContainer.querySelectorAll("[data-district]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.district;
        selectedDistrictId = selectedDistrictId === id ? null : id;
        const dist = districts.find(x => x.id === id);
        if (dist) CantoAudio.speak(dist.nameZh, 0.9);
        renderHongKongMap();
        renderLocations();
      });
    });

    const activeDist = districts.find(d => d.id === selectedDistrictId);
    if (activeDist) {
      const unlocked = isDistrictUnlocked(activeDist);
      const isWish = (state.wishlistDistricts || []).includes(activeDist.id);
      const needMore = mapMode === "night"
        ? Math.max(0, 9 - dayDone)
        : Math.max(0, (activeDist.requiredChats || 0) - dayDone);

      cultureBar.innerHTML = `
        <div class="travel-guide-top">
          <div>
            <strong>${mapMode === "night" ? "🌙" : "🏮"} ${activeDist.nameZh} (${formatJyutping(activeDist.nameJp)}) · ${activeDist.nameEn}</strong>
            <span style="color:var(--ink-muted); font-size:0.82rem;"> · ${activeDist.region}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btn-hear-district" class="mini-audio-btn">🔊 Hear Name</button>
            <button id="btn-wishlist-district" class="mini-audio-btn">
              ${isWish ? "⭐ On My HK Trip List" : "☆ Add to My HK Trip List"}
            </button>
          </div>
        </div>
        <div class="travel-guide-grid">
          <div class="travel-guide-item"><strong>✨ Neighborhood Vibe</strong>${activeDist.vibe}</div>
          <div class="travel-guide-item"><strong>📸 Must-See Spots</strong>${activeDist.mustSee}</div>
          <div class="travel-guide-item"><strong>🚇 Getting There</strong>${activeDist.transit}</div>
          <div class="travel-guide-item"><strong>🍜 Must-Try Local Food</strong>${formatJyutping(activeDist.localFood)}</div>
        </div>
        ${
          unlocked
            ? ""
            : `<div style="margin-top:8px; font-size:0.82rem; color:#7c4d00;">🔒 <strong>RPG Lock:</strong> Complete ${needMore} more Daytime spot${needMore === 1 ? "" : "s"} to unlock ${activeDist.nameEn}'s Cantonese conversation! (You can still explore &amp; bookmark it anytime.)</div>`
        }
      `;

      document.getElementById("btn-hear-district").addEventListener("click", () => {
        CantoAudio.speak(activeDist.nameZh, 0.88);
      });
      document.getElementById("btn-wishlist-district").addEventListener("click", () => {
        const idx = state.wishlistDistricts.indexOf(activeDist.id);
        if (idx === -1) {
          state.wishlistDistricts.push(activeDist.id);
          showToast(`⭐ Added ${activeDist.nameZh} (${activeDist.nameEn}) to your HK Trip Wishlist!`);
        } else {
          state.wishlistDistricts.splice(idx, 1);
        }
        saveState();
        renderHongKongMap();
      });
    } else {
      const allDists = [...CANTONESE_DATA.districts, ...((typeof HK_EXPANSION !== "undefined" && HK_EXPANSION.nightDistricts) || [])];
      const wishNames = (state.wishlistDistricts || [])
        .map(id => allDists.find(d => d.id === id))
        .filter(Boolean)
        .map(d => `${d.nameZh} (${d.nameEn})`)
        .join(" · ");

      cultureBar.innerHTML = mapMode === "night"
        ? `<strong>🌙 Hong Kong Night Mode (香港夜景):</strong> Tour Temple Street Night Market, fiery Dai Pai Dong street woks, midnight dessert shops, and Red Taxis! Click any glowing pin above to explore.`
        : `<strong>🗺️ Explore Hong Kong's 9 Iconic Districts:</strong> Finish Ch. 1 at any spot to unlock its <strong>✨ Chapter 2</strong> episode, and complete 9 Daytime spots to unlock <strong>🌙 Night Mode HK</strong>!`;
      if (wishNames) {
        cultureBar.innerHTML += `<div style="margin-top:6px;"><strong>⭐ Your HK Trip Wishlist:</strong> ${wishNames}</div>`;
      }
    }
  }

  function renderLocations() {
    const grid = document.getElementById("locations-grid");
    const locationsPool = getActiveLocations();
    const districtsPool = getActiveDistricts();
    const filtered = selectedDistrictId
      ? locationsPool.filter(l => l.districtId === selectedDistrictId)
      : locationsPool;
    const dayDone = getDayCompletedCount();

    grid.innerHTML = filtered
      .map(loc => {
        const unlocked = isLocationUnlocked(loc);
        const completed = (state.completedLocations || []).includes(loc.id);
        const ch2Data = !loc.isNight && typeof HK_EXPANSION !== "undefined" && HK_EXPANSION.chapter2Scenes[loc.id];
        const ch2Completed = (state.completedChapters || []).includes(`${loc.id}:2`);
        const h = state.hearts[loc.id] || 1;
        const heartsStr = "❤️".repeat(Math.min(h, 5)) + "🤍".repeat(Math.max(0, 5 - h));
        const dist = districtsPool.find(d => d.id === loc.districtId);
        const req = loc.isNight ? 9 : (dist ? dist.requiredChats : 0);

        let actionHtml = "";
        if (!unlocked) {
          actionHtml = `<button class="action-btn secondary" disabled>🔒 Finish ${Math.max(0, req - dayDone)} more Daytime spot${req - dayDone === 1 ? "" : "s"}</button>`;
        } else if (ch2Data && completed) {
          actionHtml = `
            <div class="chapter-btn-row">
              <button class="action-btn secondary" data-open-loc="${loc.id}" data-ch="1">Ch. 1</button>
              <button class="action-btn primary ch2-btn" data-open-loc="${loc.id}" data-ch="2">${ch2Completed ? "✅ Ch. 2" : "✨ Ch. 2 →"}</button>
            </div>
          `;
        } else {
          actionHtml = `<button class="action-btn primary" data-open-loc="${loc.id}" data-ch="1">${completed ? "Chat Again →" : "Enter &amp; Chat →"}</button>`;
        }

        return `
          <div class="location-card ${unlocked ? "" : "locked-card"}">
            <div>
              <div class="loc-top">
                <div>
                  <h3 class="loc-title">${completed ? "✅ " : ""}${loc.name} <span style="font-size:0.8rem; font-weight:500;">${formatJyutping(loc.nameJp)}</span></h3>
                  <p class="loc-sub">${dist ? dist.nameZh + " · " : ""}${loc.enName} · ${loc.npcName}</p>
                </div>
                <div class="loc-emoji">${unlocked ? loc.emoji : "🔒"}</div>
              </div>
              <p class="loc-desc" style="margin-top: 10px;">${loc.desc}</p>
              ${ch2Data && completed ? `<p class="loc-sub" style="margin-top:6px; color:#b45309; font-weight:600;">✨ Unlocked: ${ch2Data.title}</p>` : ""}
            </div>
            <div>
              <div class="loc-tags" style="margin-bottom: 12px;">
                ${loc.tags.map(t => `<span class="loc-tag">${t}</span>`).join("")}
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                <span title="Friendship with ${loc.npcName}">${heartsStr}</span>
                ${actionHtml}
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-loc]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ch = parseInt(btn.dataset.ch || "1", 10);
        startLocationScene(btn.dataset.openLoc, ch);
      });
    });
  }

  // --- CONVERSATION ENGINE ---
  function getActiveSceneArray() {
    if (!activeLocation) return [];
    if (activeChapter === 2 && typeof HK_EXPANSION !== "undefined" && HK_EXPANSION.chapter2Scenes[activeLocation.id]) {
      return HK_EXPANSION.chapter2Scenes[activeLocation.id].scene;
    }
    return activeLocation.scene;
  }

  function startLocationScene(locId, chapter = 1) {
    const allLocs = [
      ...CANTONESE_DATA.locations,
      ...((typeof HK_EXPANSION !== "undefined" && HK_EXPANSION.nightLocations) || [])
    ];
    activeLocation = allLocs.find(l => l.id === locId) || CANTONESE_DATA.locations[0];
    activeChapter = chapter;
    const sceneArr = getActiveSceneArray();
    currentNodeId = sceneArr[0].id;
    selectedReply = null;

    const ch2Info = activeChapter === 2 && typeof HK_EXPANSION !== "undefined" && HK_EXPANSION.chapter2Scenes[activeLocation.id];
    document.getElementById("npc-avatar").textContent = activeLocation.emoji;
    document.getElementById("npc-name").textContent = activeLocation.npcName;
    document.getElementById("scene-subtitle").textContent = ch2Info
      ? `${activeLocation.name} · ${ch2Info.title}`
      : `${activeLocation.name} · ${activeLocation.enName}`;
    updateHeartsDisplay();

    document.getElementById("chat-log").innerHTML = "";
    switchView("dialogue");
    playSceneNode(currentNodeId);
  }

  function updateHeartsDisplay() {
    if (!activeLocation) return;
    const h = state.hearts[activeLocation.id] || 1;
    document.getElementById("npc-hearts").textContent =
      "❤️".repeat(Math.min(h, 5)) + "🤍".repeat(Math.max(0, 5 - h));
  }

  function playSceneNode(nodeId) {
    const node = getActiveSceneArray().find(n => n.id === nodeId);
    if (!node) return;
    currentNodeId = nodeId;
    selectedReply = null;

    appendChatBubble({
      who: "npc",
      speaker: activeLocation.npcName,
      zh: node.npcZh,
      jp: node.npcJp,
      en: node.npcEn,
      tokens: node.tokens
    });

    CantoAudio.speak(node.npcZh, 0.92);
    renderReplyOptions(node.replies);
  }

  function appendChatBubble({ who, speaker, zh, jp, en, tokens }) {
    const log = document.getElementById("chat-log");
    const div = document.createElement("div");
    div.className = `chat-bubble ${who}`;
    div.innerHTML = `
      <div class="bubble-speaker">
        <span>${escapeHtml(speaker)}</span>
      </div>
      <div class="bubble-zh">${renderCatchableChinese(zh, tokens)}</div>
      <div class="bubble-jp">${formatJyutping(jp)}</div>
      <div class="bubble-en en-text">${escapeHtml(en)}</div>
      <div class="bubble-audio-btns">
        <button class="mini-audio-btn" data-say="${escapeHtml(zh)}" data-rate="0.95">🔊 1.0x</button>
        <button class="mini-audio-btn" data-say="${escapeHtml(zh)}" data-rate="0.75">🐢 0.75x</button>
        <button class="mini-audio-btn" data-say="${escapeHtml(zh)}" data-rate="0.5">🐌 0.5x</button>
        ${who === "npc" ? `<button class="mini-audio-btn mimic-btn" data-mimic="${escapeHtml(zh)}" data-mimic-jp="${escapeHtml(jp)}" data-mimic-en="${escapeHtml(en)}">🎤 Mimic / Shadow</button>` : ""}
      </div>
      <div class="bubble-mimic-result hidden"></div>
    `;

    div.querySelectorAll(".mini-audio-btn[data-say]").forEach(btn => {
      btn.addEventListener("click", () => {
        CantoAudio.speak(btn.dataset.say, parseFloat(btn.dataset.rate));
      });
    });

    // NEW: Mimic / Shadow the NPC's question or line!
    const mimicBtn = div.querySelector(".mimic-btn");
    if (mimicBtn) {
      const resultEl = div.querySelector(".bubble-mimic-result");
      mimicBtn.addEventListener("click", () => {
        const targetZh = mimicBtn.dataset.mimic;
        const targetJp = mimicBtn.dataset.mimicJp;
        const targetEn = mimicBtn.dataset.mimicEn;

        CantoAudio.listenCantonese({
          onStart: () => {
            mimicBtn.textContent = "⏹️ Listening... (tap to stop)";
            resultEl.className = "bubble-mimic-result";
            resultEl.textContent = "🎙️ Repeat the local's line out loud...";
            resultEl.classList.remove("hidden");
          },
          onInterim: (liveText) => {
            resultEl.textContent = `🎙️ Hearing: "${liveText}"...`;
          },
          onResult: (transcripts) => {
            const best = transcripts.reduce((top, tr) => {
              const s = CantoAudio.scorePronunciation(targetZh, tr);
              return s > top.score ? { text: tr, score: s } : top;
            }, { text: transcripts[0] || "", score: 0 });

            const pct = Math.round(best.score * 100);
            const cmpBtn = compareBtnHtml(targetZh, targetJp, best.text);
            const voiceBtn = myVoiceBtnHtml();
            if (best.score >= 0.95) {
              resultEl.className = "bubble-mimic-result good";
              resultEl.innerHTML = `<span class="perfect-badge">🌟 100% PERFECT!</span> Heard "${escapeHtml(best.text)}" (+25 XP Perfect Bonus!) ${voiceBtn} ${cmpBtn}`;
              addXP(25);
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, true);
            } else if (best.score >= 0.4) {
              resultEl.className = "bubble-mimic-result good";
              resultEl.innerHTML = `✨ ${pct}% Match! Heard "${escapeHtml(best.text)}" (+12 XP) ${voiceBtn} ${cmpBtn}`;
              addXP(12);
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, true);
            } else {
              resultEl.className = "bubble-mimic-result";
              resultEl.innerHTML = `Heard "${escapeHtml(best.text)}" (${pct}%). Tap 🐌 0.5x and mimic the rhythm once more! ${voiceBtn} ${cmpBtn}`;
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, false);
            }
          },
          onError: (msg) => {
            resultEl.className = "bubble-mimic-result";
            resultEl.textContent = msg;
            resultEl.classList.remove("hidden");
          },
          onEnd: () => {
            mimicBtn.textContent = "🎤 Mimic / Shadow";
          }
        });
      });
    }

    div.querySelectorAll(".catchable-word, .catchable-char").forEach(wordEl => {
      wordEl.addEventListener("click", () => openWordModal(wordEl.dataset.word));
    });

    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  function renderReplyOptions(replies) {
    const container = document.getElementById("reply-options");
    const speakStage = document.getElementById("speak-stage");
    const feedback = document.getElementById("mic-feedback");

    speakStage.classList.add("hidden");
    feedback.classList.add("hidden");
    container.innerHTML = "";
    document.getElementById("speech-status").textContent = "Select a reply below, listen, then tap 🎤 Speak Cantonese!";

    replies.forEach((rep, idx) => {
      const btn = document.createElement("button");
      btn.className = "reply-card";
      btn.innerHTML = `
        <div class="rc-zh">${escapeHtml(rep.zh)}</div>
        <div class="rc-jp">${formatJyutping(rep.jp)}</div>
        <div class="rc-en en-text">${escapeHtml(rep.en)}</div>
      `;
      btn.addEventListener("click", () => selectReply(rep, btn));
      container.appendChild(btn);

      if (replies.length === 1 && idx === 0) selectReply(rep, btn);
    });
  }

  function selectReply(reply, cardEl) {
    selectedReply = reply;
    bestReplyScore = 0;
    document.querySelectorAll(".reply-card").forEach(c => c.classList.remove("selected"));
    cardEl.classList.add("selected");

    document.getElementById("selected-phrase-zh").innerHTML = renderCatchableChinese(reply.zh);
    document.getElementById("selected-phrase-zh").querySelectorAll(".catchable-word, .catchable-char").forEach(w => {
      w.addEventListener("click", () => openWordModal(w.dataset.word));
    });
    document.getElementById("selected-phrase-jp").innerHTML = formatJyutping(reply.jp);
    document.getElementById("selected-phrase-en").innerHTML = `<span class="en-text">${escapeHtml(reply.en)}</span>`;

    document.getElementById("speak-stage").classList.remove("hidden");
    document.getElementById("mic-feedback").classList.add("hidden");
    document.getElementById("btn-continue-dialogue").classList.add("hidden");
    document.getElementById("btn-mic-speak").textContent = "🎤 Speak Cantonese";
    document.getElementById("speech-status").textContent = "Listen, tap 🎤 to speak & retry as many times as you like, then click Next Dialogue →!";
  }

  function completeSelectedReply(bonusMsg) {
    if (!selectedReply) return;
    const reply = selectedReply;

    appendChatBubble({
      who: "player",
      speaker: "You (你)",
      zh: reply.zh,
      jp: reply.jp,
      en: reply.en,
      tokens: reply.tokens
    });

    addXP(20);

    if (reply.next === "END") {
      state.hearts[activeLocation.id] = Math.min(5, (state.hearts[activeLocation.id] || 1) + 1);
      state.quests.chatsDone += 1;
      const prevDayDone = getDayCompletedCount();
      if (activeChapter === 2) {
        const key = `${activeLocation.id}:2`;
        if (!state.completedChapters.includes(key)) state.completedChapters.push(key);
      } else if (!state.completedLocations.includes(activeLocation.id)) {
        state.completedLocations.push(activeLocation.id);
      }
      const newDayDone = getDayCompletedCount();
      if (prevDayDone < 3 && newDayDone >= 3) {
        showToast("🎉 Tier 2 Unlocked! Cross Victoria Harbour to Central, Causeway Bay & The Peak!");
      } else if (prevDayDone < 6 && newDayDone >= 6) {
        showToast("🎉 Tier 3 Unlocked! Explore Lantau Island, Stanley & Sai Kung!");
      } else if (prevDayDone < 9 && newDayDone >= 9) {
        showToast("🌙 Hong Kong Night Mode Unlocked! Explore Temple Street, Dai Pai Dong & Red Taxis!");
      }
      saveState();
      updateHeartsDisplay();
      updateHUD();

      document.getElementById("speak-stage").classList.add("hidden");
      document.getElementById("reply-options").innerHTML = `
        <div class="mg-feedback good" style="grid-column: 1 / -1; margin: 0;">
          <strong>🎉 Scene Complete!</strong> ${activeLocation.npcName} loved chatting with you! (+1 ❤️ &amp; +30 Bonus XP)<br/>
          <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
            <button id="btn-scene-map" class="action-btn primary">🗺️ Back to Hong Kong Map</button>
            <button id="btn-scene-particles" class="action-btn secondary">✨ Practice Particles</button>
            <button id="btn-scene-replay" class="action-btn secondary">↻ Replay Scene</button>
          </div>
        </div>
      `;
      addXP(30);
      document.getElementById("btn-scene-map").addEventListener("click", () => switchView("map"));
      document.getElementById("btn-scene-particles").addEventListener("click", () => switchView("particles"));
      document.getElementById("btn-scene-replay").addEventListener("click", () => startLocationScene(activeLocation.id, activeChapter));
    } else {
      if (bonusMsg) showToast(bonusMsg);
      setTimeout(() => playSceneNode(reply.next), 450);
    }
  }

  // --- WORD INSPECTOR & MISSING BASICS ---
  function getWordInfo(wordKey) {
    return CANTONESE_DATA.basicsDict[wordKey] || {
      zh: wordKey,
      jp: "",
      en: "Tap Listen to hear this character in Cantonese, or catch it to add your own note!",
      type: "Character",
      note: "Part of the sentence — click Listen / Slow to hear how it sounds in HK Cantonese."
    };
  }

  function openWordModal(wordKey) {
    const info = getWordInfo(wordKey);
    modalWordKey = wordKey;

    document.getElementById("modal-type-badge").textContent = info.type || "Basic";
    document.getElementById("modal-zh").textContent = info.zh;
    document.getElementById("modal-jp").innerHTML = info.jp ? formatJyutping(info.jp) : "<em>(Tap Listen to hear)</em>";
    document.getElementById("modal-en").textContent = info.en;
    document.getElementById("modal-note").textContent = info.note || "";
    document.getElementById("modal-mic-feedback").classList.add("hidden");

    const already = state.missingBasics.some(b => b.zh === info.zh);
    const catchBtn = document.getElementById("modal-catch-btn");
    catchBtn.textContent = already ? "✅ Saved in Missing Basics" : "📌 Catch as Missing Basic (+10 XP)";
    catchBtn.disabled = already;

    document.getElementById("word-modal").classList.remove("hidden");
    CantoAudio.speak(info.zh, 0.88);
  }

  function catchBasic(item) {
    if (state.missingBasics.some(b => b.zh === item.zh)) return;
    state.missingBasics.unshift({
      zh: item.zh,
      jp: item.jp,
      en: item.en,
      type: item.type || "Custom Basic",
      note: item.note || "",
      practiced: 0,
      mastered: false
    });
    state.quests.basicsCaught += 1;
    // Also queue it in the Adaptive Engine so it resurfaces tomorrow!
    recordAdaptiveResult(item, false);
    addXP(10);
    saveState();
    updateHUD();
    showToast(`📌 Caught "${item.zh}" into Missing Basics! (+10 XP)`);

    document.querySelectorAll(`.catchable-word[data-word="${item.zh}"]`).forEach(el => {
      el.classList.add("caught");
    });
  }

  function renderNotebook() {
    const grid = document.getElementById("notebook-list");
    if (!state.missingBasics.length) {
      grid.innerHTML = `
        <div class="basic-card" style="grid-column: 1 / -1; text-align:center; padding: 32px;">
          <h3>No Missing Basics Caught Yet!</h3>
          <p style="color: var(--ink-muted);">
            Start a conversation on the <strong>Hong Kong Map</strong> and tap any underlined Cantonese word or particle you're unsure about — or click <strong>+ Add My Own Basic</strong> to log something from your daily study plan!
          </p>
        </div>
      `;
      return;
    }

    grid.innerHTML = state.missingBasics
      .map((item, idx) => `
        <div class="basic-card">
          <div class="basic-card-top">
            <div>
              <div style="font-size:1.5rem; font-weight:800;">${escapeHtml(item.zh)}</div>
              <div style="font-size:0.95rem;">${formatJyutping(item.jp)}</div>
            </div>
            <span class="basic-status ${item.mastered ? "mastered" : ""}">
              ${item.mastered ? "🌟 Mastered" : `Practiced ${item.practiced || 0}×`}
            </span>
          </div>
          <div style="font-weight:600; font-size:0.92rem;">${escapeHtml(item.en)}</div>
          ${item.note ? `<div style="font-size:0.82rem; color:var(--ink-muted);">${escapeHtml(item.note)}</div>` : ""}
          <div class="basic-card-actions">
            <button class="mini-audio-btn" data-nb-say="${escapeHtml(item.zh)}" data-rate="0.95">🔊 1.0x</button>
            <button class="mini-audio-btn" data-nb-say="${escapeHtml(item.zh)}" data-rate="0.75">🐢 0.75x</button>
            <button class="mini-audio-btn" data-nb-say="${escapeHtml(item.zh)}" data-rate="0.5">🐌 0.5x</button>
            <button class="mini-audio-btn" data-nb-master="${idx}">
              ${item.mastered ? "↺ Unmark" : "✓ Mastered"}
            </button>
            <button class="mini-audio-btn" data-nb-del="${idx}" title="Remove">🗑</button>
          </div>
        </div>
      `)
      .join("");

    grid.querySelectorAll("[data-nb-say]").forEach(btn => {
      btn.addEventListener("click", () => CantoAudio.speak(btn.dataset.nbSay, parseFloat(btn.dataset.rate)));
    });
    grid.querySelectorAll("[data-nb-master]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.nbMaster, 10);
        state.missingBasics[i].mastered = !state.missingBasics[i].mastered;
        saveState();
        renderNotebook();
      });
    });
    grid.querySelectorAll("[data-nb-del]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = parseInt(btn.dataset.nbDel, 10);
        state.missingBasics.splice(i, 1);
        saveState();
        updateHUD();
        renderNotebook();
      });
    });
  }

  function addXP(amount) {
    state.xp += amount;
    if (!state.practicedToday && amount > 0) {
      state.practicedToday = true;
      state.streak = (Number(state.streak) || 0) + 1;
    }
    saveState();
    updateHUD();
  }

  // --- EVENT WIRING ---
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const view = tab.dataset.view;
      if (view === "dialogue" && !activeLocation) {
        startLocationScene("teahouse");
      } else {
        switchView(view);
      }
    });
  });

  document.getElementById("btn-toggle-english").addEventListener("click", () => {
    state.showEnglish = !state.showEnglish;
    saveState();
    updateHUD();
  });

  document.getElementById("btn-toggle-tones").addEventListener("click", () => {
    state.showTones = !state.showTones;
    saveState();
    updateHUD();
  });

  document.getElementById("btn-show-all-districts").addEventListener("click", () => {
    selectedDistrictId = null;
    renderHongKongMap();
    renderLocations();
  });

  document.getElementById("btn-map-day").addEventListener("click", () => {
    mapMode = "day";
    selectedDistrictId = null;
    renderHongKongMap();
    renderLocations();
  });

  document.getElementById("btn-map-night").addEventListener("click", () => {
    mapMode = "night";
    selectedDistrictId = null;
    renderHongKongMap();
    renderLocations();
  });

  document.getElementById("btn-start-adaptive").addEventListener("click", () => {
    switchView("tones");
    MiniGames.startAdaptiveDrill();
  });

  document.getElementById("btn-back-map").addEventListener("click", () => switchView("map"));
  document.getElementById("btn-restart-scene").addEventListener("click", () => {
    if (activeLocation) startLocationScene(activeLocation.id, activeChapter);
  });

  document.getElementById("btn-listen-normal").addEventListener("click", () => {
    if (selectedReply) CantoAudio.speak(selectedReply.zh, 0.95);
  });

  document.getElementById("btn-listen-slow").addEventListener("click", () => {
    if (selectedReply) CantoAudio.speak(selectedReply.zh, 0.75);
  });

  document.getElementById("btn-listen-ultraslow").addEventListener("click", () => {
    if (selectedReply) CantoAudio.speak(selectedReply.zh, 0.5);
  });

  document.getElementById("btn-skip-mic").addEventListener("click", () => {
    completeSelectedReply("Nice speaking practice! (+20 XP)");
  });

  document.getElementById("btn-continue-dialogue").addEventListener("click", () => {
    if (!selectedReply) return;
    if (bestReplyScore >= 0.95) {
      addXP(15); // +15 Perfect Bonus on top of completeSelectedReply's +20 = +35 XP
      completeSelectedReply("🌟 100% Perfect Cantonese! (+35 XP)");
    } else {
      completeSelectedReply(`✨ ${Math.round(bestReplyScore * 100)}% pronunciation! (+20 XP)`);
    }
  });

  document.getElementById("btn-mic-speak").addEventListener("click", () => {
    if (!selectedReply) return;
    const micBtn = document.getElementById("btn-mic-speak");
    const continueBtn = document.getElementById("btn-continue-dialogue");
    const fb = document.getElementById("mic-feedback");

    CantoAudio.listenCantonese({
      onStart: () => {
        micBtn.classList.add("listening");
        micBtn.textContent = "⏹️ Listening... (tap to stop)";
        fb.className = "mic-feedback good";
        fb.textContent = "🎙️ Speak now — finishes automatically when you pause...";
        fb.classList.remove("hidden");
      },
      onInterim: (liveText) => {
        fb.textContent = `🎙️ Hearing: "${liveText}"...`;
      },
      onResult: (transcripts) => {
        const best = transcripts.reduce((top, tr) => {
          const s = CantoAudio.scorePronunciation(selectedReply.zh, tr);
          return s > top.score ? { text: tr, score: s } : top;
        }, { text: transcripts[0] || "", score: 0 });

        const pct = Math.round(best.score * 100);
        const cmpBtn = compareBtnHtml(selectedReply.zh, selectedReply.jp, best.text);
        const voiceBtn = myVoiceBtnHtml();
        if (best.score > bestReplyScore) bestReplyScore = best.score;

        if (best.score >= 0.95) {
          fb.className = "mic-feedback good";
          fb.innerHTML = `<span class="perfect-badge">🌟 100% PERFECT!</span> Heard: <strong>"${escapeHtml(best.text)}"</strong> ${voiceBtn} ${cmpBtn} — Ready for +35 XP! Tap <strong>Next Dialogue →</strong> when you're ready.`;
          fb.classList.remove("hidden");
          continueBtn.classList.remove("hidden");
          recordAdaptiveResult(selectedReply, true);
        } else if (best.score >= 0.4) {
          fb.className = "mic-feedback good";
          fb.innerHTML = `✨ <strong>${pct}% Match!</strong> Heard: <strong>"${escapeHtml(best.text)}"</strong> ${voiceBtn} ${cmpBtn}. Tap <strong>🎤 Speak Again</strong> to try for 100% (+35 XP), or tap <strong>Next Dialogue →</strong> to continue!`;
          fb.classList.remove("hidden");
          continueBtn.classList.remove("hidden");
          recordAdaptiveResult(selectedReply, true);
        } else {
          fb.className = "mic-feedback try-again";
          fb.innerHTML = `Heard: <strong>"${escapeHtml(best.text)}"</strong> (${pct}%) ${voiceBtn} ${cmpBtn}. Listen at 🐌 0.5x and tap <strong>🎤 Speak Again</strong> — or click <em>Skip mic →</em>!`;
          fb.classList.remove("hidden");
          recordAdaptiveResult(selectedReply, false);
        }
      },
      onError: (msg) => {
        fb.className = "mic-feedback try-again";
        fb.textContent = msg;
        fb.classList.remove("hidden");
      },
      onEnd: () => {
        micBtn.classList.remove("listening");
        micBtn.textContent = bestReplyScore > 0 ? "🎤 Speak Again" : "🎤 Speak Cantonese";
      }
    });
  });

  // Word Inspector Modal Controls
  function closeWordModal() {
    document.getElementById("word-modal").classList.add("hidden");
  }
  document.getElementById("modal-close").addEventListener("click", closeWordModal);
  document.querySelector("#word-modal .modal-backdrop").addEventListener("click", closeWordModal);

  document.getElementById("modal-play-normal").addEventListener("click", () => {
    if (modalWordKey) CantoAudio.speak(modalWordKey, 0.95);
  });

  document.getElementById("modal-play-slow").addEventListener("click", () => {
    if (modalWordKey) CantoAudio.speak(modalWordKey, 0.75);
  });

  document.getElementById("modal-play-ultraslow").addEventListener("click", () => {
    if (modalWordKey) CantoAudio.speak(modalWordKey, 0.5);
  });

  document.getElementById("modal-speak-test").addEventListener("click", () => {
    if (!modalWordKey) return;
    const info = getWordInfo(modalWordKey);
    const btn = document.getElementById("modal-speak-test");
    const fb = document.getElementById("modal-mic-feedback");
    CantoAudio.listenCantonese({
      onStart: () => {
        btn.textContent = "⏹️ Listening...";
        fb.className = "mic-feedback good";
        fb.textContent = "🎙️ Say it out loud...";
        fb.classList.remove("hidden");
      },
      onInterim: (liveText) => {
        fb.textContent = `🎙️ Hearing: "${liveText}"...`;
      },
      onResult: (transcripts) => {
        const bestScore = Math.max(...transcripts.map(t => CantoAudio.scorePronunciation(info.zh, t)));
        const pct = Math.round(bestScore * 100);
        const voiceBtn = myVoiceBtnHtml();
        const cmpBtn = compareBtnHtml(info.zh, info.jp, transcripts[0]);
        if (bestScore >= 0.95) {
          fb.className = "mic-feedback good";
          fb.innerHTML = `<span class="perfect-badge">🌟 100% PERFECT!</span> Heard "${escapeHtml(transcripts[0])}". (+15 Perfect Bonus XP!) ${voiceBtn} ${cmpBtn}`;
          addXP(15);
        } else if (bestScore >= 0.45) {
          fb.className = "mic-feedback good";
          fb.innerHTML = `✨ ${pct}% Match! Heard "${escapeHtml(transcripts[0])}". (+5 XP) ${voiceBtn} ${cmpBtn}`;
          addXP(5);
        } else {
          fb.className = "mic-feedback try-again";
          fb.innerHTML = `Heard "${escapeHtml(transcripts[0])}" (${pct}%). Try 🐌 0.5x and match the tone! ${voiceBtn} ${cmpBtn}`;
        }
        fb.classList.remove("hidden");
      },
      onError: (msg) => {
        fb.className = "mic-feedback try-again";
        fb.textContent = msg;
        fb.classList.remove("hidden");
      },
      onEnd: () => { btn.textContent = "🎤 Try Saying It"; }
    });
  });

  document.getElementById("modal-catch-btn").addEventListener("click", () => {
    if (!modalWordKey) return;
    const info = getWordInfo(modalWordKey);
    catchBasic(info);
    const btn = document.getElementById("modal-catch-btn");
    btn.textContent = "✅ Saved in Missing Basics";
    btn.disabled = true;
  });

  // Custom Basic Modal
  function closeCustomModal() {
    document.getElementById("custom-modal").classList.add("hidden");
  }
  document.getElementById("btn-add-custom-basic").addEventListener("click", () => {
    document.getElementById("custom-modal").classList.remove("hidden");
  });
  document.getElementById("custom-modal-close").addEventListener("click", closeCustomModal);
  document.querySelector("#custom-modal .modal-backdrop").addEventListener("click", closeCustomModal);

  document.getElementById("custom-basic-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const zh = document.getElementById("custom-zh").value.trim();
    const jp = document.getElementById("custom-jp").value.trim();
    const en = document.getElementById("custom-en").value.trim();
    const note = document.getElementById("custom-note").value.trim();
    if (!zh || !jp || !en) return;

    catchBasic({ zh, jp, en, note, type: "My Daily Plan" });
    e.target.reset();
    closeCustomModal();
    renderNotebook();
  });

  document.getElementById("btn-drill-missing").addEventListener("click", () => {
    if (!state.missingBasics.length) {
      showToast("Catch a few Missing Basics in a conversation (or add your own) first!");
      return;
    }
    switchView("tones");
    MiniGames.startMissingDrill();
  });

  // One-tap Copy / Export Progress (for sharing with AI or backing up across devices)
  document.getElementById("btn-export-progress").addEventListener("click", async () => {
    const weakSpots = getAdaptiveQueue()
      .slice(0, 12)
      .map(w => `${w.zh} (${w.jp || "?"}) — ${w.reason}`);
    const summary = [
      "=== Yum Cha Chronicles Progress ===",
      `XP: ${state.xp} | Streak: ${state.streak}d | Today: ${Math.floor(state.dailySeconds / 60)} min`,
      `Completed HK Spots (${(state.completedLocations || []).length}): ${(state.completedLocations || []).join(", ") || "none yet"}`,
      `HK Trip Wishlist: ${(state.wishlistDistricts || []).join(", ") || "none yet"}`,
      `Missing Basics (${state.missingBasics.length}): ${state.missingBasics.map(b => `${b.zh} (${b.jp})`).join(", ") || "none yet"}`,
      `Top Weak Spots: ${weakSpots.join(" | ") || "none yet"}`,
      "---RAW_JSON---",
      JSON.stringify(state)
    ].join("\n");

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summary);
        showToast("📤 Progress copied! Paste it into our chat anytime.");
        return;
      }
    } catch {
      // Fallback below for iOS Safari if clipboard API requires manual copy
    }
    window.prompt("Copy your progress text below:", summary);
  });

  // Restore / Import Progress from a previously copied export
  document.getElementById("btn-import-progress").addEventListener("click", () => {
    const raw = window.prompt("Paste your exported progress text (or RAW JSON) here:");
    if (!raw) return;
    try {
      const jsonPart = raw.includes("---RAW_JSON---")
        ? raw.split("---RAW_JSON---")[1].trim()
        : raw.trim();
      const imported = JSON.parse(jsonPart);
      if (typeof imported !== "object" || imported === null) throw new Error("Invalid");
      state = ensureTodayState({ ...state, ...imported });
      saveState();
      updateHUD();
      renderHongKongMap();
      renderLocations();
      renderNotebook();
      showToast("📥 Progress restored!");
    } catch {
      showToast("Couldn't read that progress text—make sure you pasted the full export!");
    }
  });

  // --- COMPREHENSIVE JYUTPING SOUND CHART ---
  let jpSetOffset = 0;

  function pickWordsForCard(words, maxCount = 3) {
    if (!words || words.length <= maxCount) return words || [];
    // Rotate cleanly through the pool based on jpSetOffset so each shuffle gives a fresh non-overlapping set!
    const start = (jpSetOffset * maxCount) % words.length;
    const picked = [];
    for (let i = 0; i < maxCount; i++) {
      picked.push(words[(start + i) % words.length]);
    }
    return picked;
  }

  function renderJyutpingChart(cat) {
    activeJpCat = cat || "tones";
    const grid = document.getElementById("jyutping-grid");
    if (!grid || typeof JYUTPING_CHART === "undefined") return;

    const items = JYUTPING_CHART[activeJpCat] || [];
    grid.innerHTML = items
      .map((entry, idx) => {
        const displayWords = pickWordsForCard(entry.words, 3);
        return `
        <div class="jp-sound-card" data-jp-card="${idx}">
          <div class="jp-card-head">
            <span class="jp-code-badge">${escapeHtml(entry.code)}</span>
            ${entry.contour ? `<span class="jp-contour">${escapeHtml(entry.contour)}</span>` : ""}
          </div>
          <p class="jp-tip">${escapeHtml(entry.tip)}</p>
          <div class="jp-word-list">
            ${displayWords
              .map(w => `
                <div class="jp-word-row">
                  <div class="jp-word-main">
                    <span class="jp-word-zh">${escapeHtml(w.zh)}</span>
                    <span class="jp-word-jp">${formatJyutping(w.jp)}</span>
                    <span class="jp-word-en en-text">${escapeHtml(w.en)}</span>
                  </div>
                  <div class="jp-word-btns">
                    <button class="mini-audio-btn" data-jpsay="${escapeHtml(w.zh)}" data-rate="0.95" title="1.0x">🔊</button>
                    <button class="mini-audio-btn" data-jpsay="${escapeHtml(w.zh)}" data-rate="0.75" title="0.75x Slow">🐢</button>
                    <button class="mini-audio-btn" data-jpsay="${escapeHtml(w.zh)}" data-rate="0.5" title="0.5x Ultra-Slow">🐌</button>
                    <button class="mini-audio-btn" data-jpmic="${escapeHtml(w.zh)}" data-jpjp="${escapeHtml(w.jp)}" data-jpen="${escapeHtml(w.en)}" title="Practice speaking">🎤</button>
                    <button class="mini-audio-btn" data-jpcatch="${escapeHtml(w.zh)}" data-jpjp="${escapeHtml(w.jp)}" data-jpen="${escapeHtml(w.en)}" data-jpcode="${escapeHtml(entry.code)}" title="Save to Missing Basics">📌</button>
                  </div>
                </div>
              `)
              .join("")}
          </div>
          <div class="jp-mic-status hidden"></div>
        </div>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-jpsay]").forEach(btn => {
      btn.addEventListener("click", () => {
        CantoAudio.speak(btn.dataset.jpsay, parseFloat(btn.dataset.rate));
        state.quests.jyutpingWords = (state.quests.jyutpingWords || 0) + 1;
        saveState();
        updateHUD();
      });
    });

    grid.querySelectorAll("[data-jpcatch]").forEach(btn => {
      btn.addEventListener("click", () => {
        catchBasic({
          zh: btn.dataset.jpcatch,
          jp: btn.dataset.jpjp,
          en: btn.dataset.jpen,
          type: `Jyutping: ${btn.dataset.jpcode}`,
          note: `From Jyutping Sound Chart (${btn.dataset.jpcode})`
        });
      });
    });

    grid.querySelectorAll("[data-jpmic]").forEach(btn => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".jp-sound-card");
        const statusEl = card.querySelector(".jp-mic-status");
        const targetZh = btn.dataset.jpmic;
        const targetJp = btn.dataset.jpjp;
        const targetEn = btn.dataset.jpen;

        CantoAudio.listenCantonese({
          onStart: () => {
            btn.textContent = "⏹️";
            statusEl.className = "jp-mic-status";
            statusEl.textContent = `🎙️ Say "${targetZh}" (${targetJp})...`;
            statusEl.classList.remove("hidden");
          },
          onInterim: (liveText) => {
            statusEl.textContent = `🎙️ Hearing: "${liveText}"...`;
          },
          onResult: (transcripts) => {
            const best = transcripts.reduce((top, tr) => {
              const s = CantoAudio.scorePronunciation(targetZh, tr);
              return s > top.score ? { text: tr, score: s } : top;
            }, { text: transcripts[0] || "", score: 0 });

            const pct = Math.round(best.score * 100);
            const cmpBtn = compareBtnHtml(targetZh, targetJp, best.text);
            const voiceBtn = myVoiceBtnHtml();
            if (best.score >= 0.95) {
              statusEl.className = "jp-mic-status good";
              statusEl.innerHTML = `<span class="perfect-badge">🌟 100% PERFECT!</span> Heard "${escapeHtml(best.text)}" (+20 XP Perfect Bonus!) ${voiceBtn} ${cmpBtn}`;
              addXP(20);
              state.quests.jyutpingWords = (state.quests.jyutpingWords || 0) + 1;
              saveState();
              updateHUD();
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, true);
            } else if (best.score >= 0.45) {
              statusEl.className = "jp-mic-status good";
              statusEl.innerHTML = `✨ ${pct}% Match! Heard "${escapeHtml(best.text)}" (+8 XP) ${voiceBtn} ${cmpBtn}`;
              addXP(8);
              state.quests.jyutpingWords = (state.quests.jyutpingWords || 0) + 1;
              saveState();
              updateHUD();
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, true);
            } else {
              statusEl.className = "jp-mic-status";
              statusEl.innerHTML = `Heard "${escapeHtml(best.text)}" (${pct}%) ${voiceBtn} ${cmpBtn} — tap 🐌 0.5x and try "${escapeHtml(targetZh)}" again!`;
              recordAdaptiveResult({ zh: targetZh, jp: targetJp, en: targetEn }, false);
            }
          },
          onError: (msg) => {
            statusEl.className = "jp-mic-status";
            statusEl.textContent = msg;
            statusEl.classList.remove("hidden");
          },
          onEnd: () => {
            btn.textContent = "🎤";
          }
        });
      });
    });
  }

  document.querySelectorAll("[data-jp-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-jp-cat]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderJyutpingChart(btn.dataset.jpCat);
    });
  });

  document.getElementById("btn-jp-shuffle").addEventListener("click", () => {
    jpSetOffset += 1;
    renderJyutpingChart(activeJpCat);
    showToast(`🔀 Swapped in Set ${(jpSetOffset % 3) + 1} — fresh practice words!`);
  });

  MiniGames.init({
    formatJyutping,
    compareBtnHtml,
    myVoiceBtnHtml,
    addXP,
    getMissingBasics: () => state.missingBasics,
    getAdaptiveQueue,
    recordAdaptiveResult,
    markBasicPracticed: (zh) => {
      const item = state.missingBasics.find(b => b.zh === zh);
      if (item) {
        item.practiced = (item.practiced || 0) + 1;
        if (item.practiced >= 3) item.mastered = true;
        saveState();
      }
    },
    recordSetCompleted: () => {
      state.quests.setsDone = (state.quests.setsDone || 0) + 1;
      saveState();
      updateHUD();
    },
    goToMap: () => switchView("map")
  });

  // Cloud Sync Modal Wiring
  function closeSyncModal() {
    document.getElementById("sync-modal").classList.add("hidden");
  }
  document.getElementById("btn-cloud-sync").addEventListener("click", () => {
    document.getElementById("sync-passcode-input").value = syncPasscode;
    document.getElementById("btn-sync-disconnect").classList.toggle("hidden", !syncPasscode);
    document.getElementById("sync-modal-status").classList.add("hidden");
    document.getElementById("sync-modal").classList.remove("hidden");
  });
  document.getElementById("sync-modal-close").addEventListener("click", closeSyncModal);
  document.querySelector("#sync-modal .modal-backdrop").addEventListener("click", closeSyncModal);

  document.getElementById("sync-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const code = document.getElementById("sync-passcode-input").value.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    if (code.length < 3) {
      showToast("Use at least 3 letters or numbers for your sync passcode.");
      return;
    }
    syncPasscode = code;
    localStorage.setItem(SYNC_CODE_KEY, syncPasscode);
    document.getElementById("btn-sync-disconnect").classList.remove("hidden");
    await pullAndMergeFromCloud(true);
  });

  document.getElementById("btn-sync-disconnect").addEventListener("click", () => {
    syncPasscode = "";
    localStorage.removeItem(SYNC_CODE_KEY);
    updateSyncButtonUI("☁️ Sync", false);
    closeSyncModal();
    showToast("Disconnected cloud sync (local progress kept).");
  });

  renderHongKongMap();
  renderLocations();
  updateHUD();
  if (syncPasscode) {
    pullAndMergeFromCloud(false);
  }

  // Auto-sync seamlessly when switching between Mac, iPhone, and iPad!
  let lastAutoPullAt = Date.now();
  document.addEventListener("visibilitychange", () => {
    if (!syncPasscode) return;
    if (document.hidden) {
      // Flush latest progress immediately before backgrounding/closing
      clearTimeout(syncSaveTimer);
      pushToCloud(true, true);
    } else if (Date.now() - lastAutoPullAt > 8000) {
      // Pull fresh progress automatically when returning to the app on another device
      lastAutoPullAt = Date.now();
      pullAndMergeFromCloud(false);
    }
  });
})();
