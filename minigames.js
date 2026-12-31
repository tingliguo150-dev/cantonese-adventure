// Tone Dojo (六聲道場) & Particle Vibe Lab (語氣助詞實驗室) Mini-Games
// Finite Sets (5 or 10 rounds), 0.75x & 0.5x Speeds, 100% Perfect Pronunciation Bonus

const MiniGames = (() => {
  let toneMode = "listen"; // "listen" | "speak" | "adaptive" | "missing"
  let toneSetSize = 5;
  let toneRoundNum = 0;
  let toneCorrectInSet = 0;
  let toneScore = 0;
  let toneCombo = 0;
  let currentToneRound = null;
  let lastToneZh = "";
  let toneAnswered = false;

  let particleOrder = [];
  let particlePos = 0;
  let particleCorrectInSet = 0;
  let particleScore = 0;
  let particleCombo = 0;
  let particleAnswered = false;

  let helpers = null;

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function init(appHelpers) {
    helpers = appHelpers;

    document.querySelectorAll("[data-tone-mode]").forEach(btn => {
      btn.addEventListener("click", () => setToneMode(btn.dataset.toneMode));
    });

    document.querySelectorAll("[data-tone-set]").forEach(btn => {
      btn.addEventListener("click", () => {
        toneSetSize = parseInt(btn.dataset.toneSet, 10) || 5;
        document.querySelectorAll("[data-tone-set]").forEach(b => {
          b.classList.toggle("active-set", b === btn);
        });
        resetToneSet();
      });
    });

    document.getElementById("btn-tone-play").addEventListener("click", () => {
      if (currentToneRound) CantoAudio.speak(currentToneRound.target.zh, 0.95);
    });
    document.getElementById("btn-tone-slow").addEventListener("click", () => {
      if (currentToneRound) CantoAudio.speak(currentToneRound.target.zh, 0.75);
    });
    document.getElementById("btn-tone-ultraslow").addEventListener("click", () => {
      if (currentToneRound) CantoAudio.speak(currentToneRound.target.zh, 0.5);
    });

    document.getElementById("btn-tone-mic").addEventListener("click", handleToneSpeak);
    document.getElementById("btn-tone-next").addEventListener("click", advanceToneRound);

    // Particle Lab audio (1.0x, 0.75x, 0.5x)
    document.getElementById("btn-particle-listen").addEventListener("click", () => {
      const sc = getCurrentParticleScenario();
      if (sc) CantoAudio.speak(particleAnswered ? sc.baseZh + sc.answer : sc.baseZh, 0.95);
    });
    document.getElementById("btn-particle-slow").addEventListener("click", () => {
      const sc = getCurrentParticleScenario();
      if (sc) CantoAudio.speak(particleAnswered ? sc.baseZh + sc.answer : sc.baseZh, 0.75);
    });
    document.getElementById("btn-particle-ultraslow").addEventListener("click", () => {
      const sc = getCurrentParticleScenario();
      if (sc) CantoAudio.speak(particleAnswered ? sc.baseZh + sc.answer : sc.baseZh, 0.5);
    });

    document.getElementById("btn-particle-next").addEventListener("click", advanceParticleRound);
    document.getElementById("btn-particle-speak-result").addEventListener("click", handleParticleSpeak);

    resetToneSet();
    resetParticleSet();
  }

  function setToneMode(mode) {
    toneMode = mode;
    document.querySelectorAll("[data-tone-mode]").forEach(b => {
      b.classList.toggle("active", b.dataset.toneMode === mode);
    });
    resetToneSet();
  }

  function startMissingDrill() {
    setToneMode("missing");
  }

  function startAdaptiveDrill() {
    setToneMode("adaptive");
  }

  function resetToneSet() {
    toneRoundNum = 1;
    toneCorrectInSet = 0;
    lastToneZh = "";
    renderToneRound();
  }

  function advanceToneRound() {
    if (toneRoundNum >= toneSetSize) {
      showToneSetComplete();
      return;
    }
    toneRoundNum += 1;
    renderToneRound();
  }

  function showToneSetComplete() {
    helpers.addXP(30);
    helpers.recordSetCompleted();

    const choicesEl = document.getElementById("tone-choices");
    const feedbackEl = document.getElementById("tone-feedback");
    const nextBtn = document.getElementById("btn-tone-next");
    const micBtn = document.getElementById("btn-tone-mic");

    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    micBtn.classList.add("hidden");
    document.getElementById("tone-target-display").textContent = "🎉 Set Complete!";
    document.getElementById("tone-meaning-hint").textContent =
      `You practiced ${toneSetSize} rounds (${toneCorrectInSet}/${toneSetSize} spot-on) and earned +30 Bonus XP!`;

    choicesEl.innerHTML = `
      <div class="set-complete-card" style="grid-column: 1 / -1;">
        <h3>Great job! You practiced ${toneSetSize} rounds! 🎵</h3>
        <p>Do you want to practice another set, or head back to explore Hong Kong?</p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button id="btn-tone-more-5" class="action-btn primary">Practice 5 More →</button>
          <button id="btn-tone-more-10" class="action-btn secondary">Try 10-Round Set</button>
          <button id="btn-tone-to-map" class="ghost-btn">🗺️ Back to HK Map</button>
        </div>
      </div>
    `;

    document.getElementById("btn-tone-more-5").addEventListener("click", () => {
      toneSetSize = 5;
      document.querySelectorAll("[data-tone-set]").forEach(b => b.classList.toggle("active-set", b.dataset.toneSet === "5"));
      resetToneSet();
    });
    document.getElementById("btn-tone-more-10").addEventListener("click", () => {
      toneSetSize = 10;
      document.querySelectorAll("[data-tone-set]").forEach(b => b.classList.toggle("active-set", b.dataset.toneSet === "10"));
      resetToneSet();
    });
    document.getElementById("btn-tone-to-map").addEventListener("click", () => helpers.goToMap());
  }

  function toneContourText(t) {
    const map = {
      1: "Tone 1 · High Flat (55) ━━━",
      2: "Tone 2 · High Rising (25) ╱",
      3: "Tone 3 · Mid Flat (33) ───",
      4: "Tone 4 · Low Falling (21) ╲",
      5: "Tone 5 · Low Rising (23) ╱ (low)",
      6: "Tone 6 · Low Flat (22) ___"
    };
    return map[t] || "Listen carefully to each syllable's pitch";
  }

  function buildToneRound() {
    if (toneMode === "adaptive") {
      const queue = helpers.getAdaptiveQueue();
      if (queue.length > 0) {
        const pick = queue.find(q => q.zh !== lastToneZh) || queue[0];
        const m = (pick.jp || "").match(/[1-6]/);
        const toneNum = m ? parseInt(m[0], 10) : 1;
        return {
          familyLabel: `🎯 Adaptive Review (${pick.reason})`,
          target: { zh: pick.zh, jp: pick.jp, en: pick.en, tone: toneNum, contour: toneContourText(toneNum) },
          choices: [],
          isSpeakRound: true,
          isAdaptive: true
        };
      }
    }

    if (toneMode === "missing") {
      const missing = helpers.getMissingBasics();
      if (missing.length > 0) {
        const candidates = missing.filter(x => x.zh !== lastToneZh);
        const pool = candidates.length ? candidates : missing;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const m = (pick.jp || "").match(/[1-6]/);
        const toneNum = m ? parseInt(m[0], 10) : 1;
        return {
          familyLabel: "From Your Missing Basics Notebook 📓",
          target: { zh: pick.zh, jp: pick.jp, en: pick.en, tone: toneNum, contour: toneContourText(toneNum) },
          choices: [],
          isSpeakRound: true,
          isMissingSpeak: true
        };
      }
    }

    // Avoid repeating the exact same target back-to-back
    let family, target;
    for (let tries = 0; tries < 6; tries++) {
      family = CANTONESE_DATA.toneFamilies[Math.floor(Math.random() * CANTONESE_DATA.toneFamilies.length)];
      target = family.items[Math.floor(Math.random() * family.items.length)];
      if (target.zh !== lastToneZh) break;
    }

    return {
      familyLabel: family.family,
      target,
      choices: family.items,
      isSpeakRound: toneMode === "speak"
    };
  }

  function renderToneRound() {
    toneAnswered = false;
    currentToneRound = buildToneRound();
    lastToneZh = currentToneRound.target.zh;

    document.getElementById("tone-round-label").textContent = `${toneRoundNum} / ${toneSetSize}`;

    const familyEl = document.getElementById("tone-family-label");
    const targetEl = document.getElementById("tone-target-display");
    const hintEl = document.getElementById("tone-meaning-hint");
    const contourEl = document.getElementById("pitch-contour-indicator");
    const choicesEl = document.getElementById("tone-choices");
    const feedbackEl = document.getElementById("tone-feedback");
    const nextBtn = document.getElementById("btn-tone-next");
    const micBtn = document.getElementById("btn-tone-mic");

    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    nextBtn.textContent = toneRoundNum >= toneSetSize ? "Finish Set 🎉" : "Next Round →";
    choicesEl.innerHTML = "";

    familyEl.textContent = currentToneRound.familyLabel;

    if (!currentToneRound.isSpeakRound) {
      targetEl.textContent = "👂 Listen & Match";
      hintEl.textContent = "Play the Cantonese audio (1.0x, 0.75x, or 0.5x), then pick the matching tone!";
      contourEl.textContent = "Pitch hint unlocks after you answer";
      micBtn.classList.add("hidden");

      currentToneRound.choices.forEach(item => {
        const card = document.createElement("button");
        card.className = "choice-card";
        card.innerHTML = `
          <div class="choice-zh">${item.zh}</div>
          <div class="choice-jp">${helpers.formatJyutping(item.jp)}</div>
          <div class="choice-sub en-text">${item.en}</div>
        `;
        card.addEventListener("click", () => handleToneChoice(item, card));
        choicesEl.appendChild(card);
      });
    } else {
      targetEl.textContent = currentToneRound.target.zh;
      hintEl.innerHTML = `${helpers.formatJyutping(currentToneRound.target.jp)} <span class="en-text">· ${currentToneRound.target.en}</span>`;
      contourEl.textContent = currentToneRound.target.contour;
      micBtn.classList.remove("hidden");
      micBtn.textContent = "🎤 Speak Now";

      const selfBtn = document.createElement("button");
      selfBtn.className = "choice-card";
      selfBtn.innerHTML = `
        <div class="choice-zh">✅ I Pronounced It</div>
        <div class="choice-sub">Tap if you practiced out loud without mic</div>
      `;
      selfBtn.addEventListener("click", () => {
        finishToneSpeakSuccess("Great self-practice! (+15 XP)", 15);
      });
      choicesEl.appendChild(selfBtn);
    }
  }

  function handleToneChoice(picked, cardEl) {
    if (toneAnswered) return;
    toneAnswered = true;

    const correct = picked.zh === currentToneRound.target.zh;
    const feedbackEl = document.getElementById("tone-feedback");
    const contourEl = document.getElementById("pitch-contour-indicator");

    contourEl.textContent = `Target: ${currentToneRound.target.zh} (${currentToneRound.target.jp}) — ${currentToneRound.target.contour}`;
    document.getElementById("tone-target-display").textContent = currentToneRound.target.zh;

    if (correct) {
      cardEl.classList.add("correct");
      toneScore += 10;
      toneCombo += 1;
      toneCorrectInSet += 1;
      feedbackEl.className = "mg-feedback good";
      feedbackEl.innerHTML = `<strong>Spot on!</strong> ${currentToneRound.target.zh} (${helpers.formatJyutping(currentToneRound.target.jp)}) = "${currentToneRound.target.en}". (+10 XP)`;
      helpers.addXP(10);
      helpers.recordAdaptiveResult(currentToneRound.target, true);
    } else {
      cardEl.classList.add("wrong");
      toneCombo = 0;
      feedbackEl.className = "mg-feedback bad";
      feedbackEl.innerHTML = `<strong>Saved to Adaptive Review!</strong> That was <strong>${currentToneRound.target.zh}</strong> (${helpers.formatJyutping(currentToneRound.target.jp)} · ${currentToneRound.target.en}). Try 🐌 0.5x to hear the pitch!`;
      helpers.recordAdaptiveResult(currentToneRound.target, false);
    }

    document.getElementById("tone-score").textContent = toneScore;
    document.getElementById("tone-combo").textContent = toneCombo;
    feedbackEl.classList.remove("hidden");
    document.getElementById("btn-tone-next").classList.remove("hidden");
  }

  function handleToneSpeak() {
    const micBtn = document.getElementById("btn-tone-mic");
    const feedbackEl = document.getElementById("tone-feedback");

    CantoAudio.listenCantonese({
      onStart: () => {
        micBtn.classList.add("listening");
        micBtn.textContent = "⏹️ Listening... (tap to stop)";
        feedbackEl.className = "mg-feedback good";
        feedbackEl.textContent = "🎙️ Speak now — stops automatically when you pause...";
        feedbackEl.classList.remove("hidden");
      },
      onInterim: (liveText) => {
        feedbackEl.textContent = `🎙️ Hearing: "${liveText}"...`;
      },
      onResult: (transcripts) => {
        const best = transcripts.reduce((top, tr) => {
          const s = CantoAudio.scorePronunciation(currentToneRound.target.zh, tr);
          return s > top.score ? { text: tr, score: s } : top;
        }, { text: transcripts[0] || "", score: 0 });

        const pct = Math.round(best.score * 100);
        const cmpBtn = helpers.compareBtnHtml(currentToneRound.target.zh, currentToneRound.target.jp, best.text);
        const voiceBtn = helpers.myVoiceBtnHtml();
        if (best.score >= 0.95) {
          finishToneSpeakSuccess(`<span class="perfect-badge">🌟 100% PERFECT!</span> Heard "${best.text}" (+30 XP Perfect Bonus!) ${voiceBtn} ${cmpBtn}`, 30);
        } else if (best.score >= 0.5) {
          finishToneSpeakSuccess(`✨ ${pct}% Match! Heard "${best.text}" (+15 XP) ${voiceBtn} ${cmpBtn}`, 15);
        } else {
          helpers.recordAdaptiveResult(currentToneRound.target, false);
          feedbackEl.className = "mg-feedback bad";
          feedbackEl.innerHTML = `Heard <strong>"${best.text}"</strong> (${pct}%) ${voiceBtn} ${cmpBtn}. Try 🐌 0.5x and match: ${currentToneRound.target.contour}`;
          feedbackEl.classList.remove("hidden");
        }
      },
      onError: (msg) => {
        feedbackEl.className = "mg-feedback bad";
        feedbackEl.textContent = msg;
        feedbackEl.classList.remove("hidden");
      },
      onEnd: () => {
        micBtn.classList.remove("listening");
        micBtn.textContent = "🎤 Speak Now";
      }
    });
  }

  function finishToneSpeakSuccess(htmlMsg, xpReward) {
    toneScore += xpReward;
    toneCombo += 1;
    toneCorrectInSet += 1;
    document.getElementById("tone-score").textContent = toneScore;
    document.getElementById("tone-combo").textContent = toneCombo;

    if (currentToneRound.isMissingSpeak) {
      helpers.markBasicPracticed(currentToneRound.target.zh);
    }
    helpers.recordAdaptiveResult(currentToneRound.target, true);
    helpers.addXP(xpReward);

    const feedbackEl = document.getElementById("tone-feedback");
    feedbackEl.className = "mg-feedback good";
    feedbackEl.innerHTML = htmlMsg;
    feedbackEl.classList.remove("hidden");
    document.getElementById("btn-tone-next").classList.remove("hidden");
  }

  // --- PARTICLE VIBE LAB (FINITE SHUFFLED SET) ---
  function resetParticleSet() {
    particleOrder = shuffle(CANTONESE_DATA.particleScenarios.map((_, i) => i));
    particlePos = 0;
    particleCorrectInSet = 0;
    renderParticleRound();
  }

  function getCurrentParticleScenario() {
    const idx = particleOrder[particlePos];
    return CANTONESE_DATA.particleScenarios[idx];
  }

  function advanceParticleRound() {
    if (particlePos + 1 >= particleOrder.length) {
      showParticleSetComplete();
      return;
    }
    particlePos += 1;
    renderParticleRound();
  }

  function showParticleSetComplete() {
    helpers.addXP(30);
    helpers.recordSetCompleted();

    const total = particleOrder.length;
    const choicesEl = document.getElementById("particle-choices");
    const feedbackEl = document.getElementById("particle-feedback");
    const nextBtn = document.getElementById("btn-particle-next");
    const speakBtn = document.getElementById("btn-particle-speak-result");

    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    speakBtn.classList.add("hidden");

    choicesEl.innerHTML = `
      <div class="set-complete-card" style="grid-column: 1 / -1;">
        <h3>🎉 Particle Set Complete! (${particleCorrectInSet}/${total} spot-on)</h3>
        <p>You practiced all ${total} Cantonese sentence-final particles and earned +30 Bonus XP! Want to shuffle and practice again?</p>
        <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button id="btn-part-again" class="action-btn primary">Practice Another Set →</button>
          <button id="btn-part-to-map" class="ghost-btn">🗺️ Back to HK Map</button>
        </div>
      </div>
    `;

    document.getElementById("btn-part-again").addEventListener("click", resetParticleSet);
    document.getElementById("btn-part-to-map").addEventListener("click", () => helpers.goToMap());
  }

  function renderParticleRound() {
    particleAnswered = false;
    const sc = getCurrentParticleScenario();
    const total = particleOrder.length;

    document.getElementById("particle-round-label").textContent = `${particlePos + 1} / ${total}`;
    document.getElementById("particle-vibe-tag").textContent = "🎯 Goal Vibe: " + sc.vibe;
    document.getElementById("particle-situation").textContent = sc.situation;
    document.getElementById("particle-sentence-zh").textContent = sc.baseZh + " [ ___ ]";
    document.getElementById("particle-sentence-jp").innerHTML = helpers.formatJyutping(sc.baseJp) + " <strong>[ ? ]</strong>";
    document.getElementById("particle-sentence-en").innerHTML = `<span class="en-text">${sc.baseEn}</span>`;

    const choicesEl = document.getElementById("particle-choices");
    const feedbackEl = document.getElementById("particle-feedback");
    const nextBtn = document.getElementById("btn-particle-next");
    const speakBtn = document.getElementById("btn-particle-speak-result");

    choicesEl.innerHTML = "";
    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    nextBtn.textContent = particlePos + 1 >= total ? "Finish Set 🎉" : "Next Scenario →";
    speakBtn.classList.add("hidden");

    sc.choices.forEach(ch => {
      const btn = document.createElement("button");
      btn.className = "choice-card";
      btn.innerHTML = `
        <div class="choice-zh">${ch.zh}</div>
        <div class="choice-jp">${helpers.formatJyutping(ch.jp)}</div>
        <div class="choice-sub">${ch.desc}</div>
      `;
      btn.addEventListener("click", () => handleParticleChoice(sc, ch, btn));
      choicesEl.appendChild(btn);
    });
  }

  function handleParticleChoice(sc, picked, btnEl) {
    if (particleAnswered) return;
    particleAnswered = true;

    const correct = picked.zh === sc.answer;
    const fullZh = sc.baseZh + sc.answer;
    const answerChoice = sc.choices.find(c => c.zh === sc.answer);

    document.getElementById("particle-sentence-zh").textContent = fullZh + "！";
    document.getElementById("particle-sentence-jp").innerHTML =
      helpers.formatJyutping(sc.baseJp + " " + (answerChoice ? answerChoice.jp : ""));

    CantoAudio.speak(fullZh, 0.92);

    const adaptiveItem = {
      zh: fullZh,
      jp: `${sc.baseJp} ${answerChoice ? answerChoice.jp : ""}`,
      en: `${sc.vibe} (${sc.answer})`
    };

    const feedbackEl = document.getElementById("particle-feedback");
    if (correct) {
      btnEl.classList.add("correct");
      particleScore += 15;
      particleCombo += 1;
      particleCorrectInSet += 1;
      feedbackEl.className = "mg-feedback good";
      feedbackEl.innerHTML = `<strong>Natural Cantonese!</strong> ${sc.explanation} (+15 XP)`;
      helpers.addXP(15);
      helpers.recordAdaptiveResult(adaptiveItem, true);
    } else {
      btnEl.classList.add("wrong");
      particleCombo = 0;
      feedbackEl.className = "mg-feedback bad";
      feedbackEl.innerHTML = `<strong>Saved to Adaptive Review!</strong> The natural particle here is <strong>${sc.answer} (${answerChoice.jp})</strong>. ${sc.explanation}`;
      helpers.recordAdaptiveResult(adaptiveItem, false);
    }

    document.getElementById("particle-score").textContent = particleScore;
    document.getElementById("particle-combo").textContent = particleCombo;
    feedbackEl.classList.remove("hidden");
    document.getElementById("btn-particle-speak-result").classList.remove("hidden");
    document.getElementById("btn-particle-next").classList.remove("hidden");
  }

  function handleParticleSpeak() {
    const sc = getCurrentParticleScenario();
    const fullZh = sc.baseZh + sc.answer;
    const answerChoice = sc.choices.find(c => c.zh === sc.answer);
    const fullJp = `${sc.baseJp} ${answerChoice ? answerChoice.jp : ""}`.trim();
    const btn = document.getElementById("btn-particle-speak-result");
    const feedbackEl = document.getElementById("particle-feedback");

    CantoAudio.listenCantonese({
      onStart: () => {
        btn.classList.add("listening");
        btn.textContent = "⏹️ Listening... (tap to stop)";
      },
      onInterim: (liveText) => {
        feedbackEl.className = "mg-feedback good";
        feedbackEl.textContent = `🎙️ Hearing: "${liveText}"...`;
      },
      onResult: (transcripts) => {
        const best = transcripts.reduce((top, tr) => {
          const s = CantoAudio.scorePronunciation(fullZh, tr);
          return s > top.score ? { text: tr, score: s } : top;
        }, { text: transcripts[0] || "", score: 0 });
        const pct = Math.round(best.score * 100);
        const voiceBtn = helpers.myVoiceBtnHtml();
        const cmpBtn = helpers.compareBtnHtml(fullZh, fullJp, best.text);
        if (best.score >= 0.95) {
          feedbackEl.className = "mg-feedback good";
          feedbackEl.innerHTML = `<span class="perfect-badge">🌟 100% PERFECT!</span> Heard "${best.text}". (+25 Perfect Bonus XP!) ${voiceBtn} ${cmpBtn}`;
          helpers.addXP(25);
        } else if (best.score >= 0.45) {
          feedbackEl.className = "mg-feedback good";
          feedbackEl.innerHTML = `✨ ${pct}% Match! Heard "${best.text}". (+12 Bonus XP) ${voiceBtn} ${cmpBtn}`;
          helpers.addXP(12);
        } else {
          feedbackEl.className = "mg-feedback bad";
          feedbackEl.innerHTML = `Heard "${best.text}" (${pct}%) ${voiceBtn} ${cmpBtn}. Try 🐌 0.5x and stretch the final particle <strong>${sc.answer}</strong> smoothly!`;
        }
      },
      onError: (msg) => {
        feedbackEl.className = "mg-feedback bad";
        feedbackEl.textContent = msg;
      },
      onEnd: () => {
        btn.classList.remove("listening");
        btn.textContent = "🎤 Say Complete Sentence";
      }
    });
  }

  return {
    init,
    startMissingDrill,
    startAdaptiveDrill
  };
})();
