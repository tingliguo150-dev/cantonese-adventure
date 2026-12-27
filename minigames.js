// Tone Dojo (六聲道場) & Particle Vibe Lab (語氣助詞實驗室) Mini-Games
// Connected to the Adaptive Spaced-Repetition Engine

const MiniGames = (() => {
  let toneMode = "listen"; // "listen" | "speak" | "adaptive" | "missing"
  let toneScore = 0;
  let toneCombo = 0;
  let currentToneRound = null;
  let toneAnswered = false;

  let particleScore = 0;
  let particleCombo = 0;
  let particleIdx = 0;
  let particleAnswered = false;

  let helpers = null;

  function init(appHelpers) {
    helpers = appHelpers;

    document.querySelectorAll("[data-tone-mode]").forEach(btn => {
      btn.addEventListener("click", () => {
        setToneMode(btn.dataset.toneMode);
      });
    });

    document.getElementById("btn-tone-play").addEventListener("click", () => {
      if (currentToneRound) CantoAudio.speak(currentToneRound.target.zh, 0.92);
    });

    document.getElementById("btn-tone-slow").addEventListener("click", () => {
      if (currentToneRound) CantoAudio.speak(currentToneRound.target.zh, 0.65);
    });

    document.getElementById("btn-tone-mic").addEventListener("click", handleToneSpeak);
    document.getElementById("btn-tone-next").addEventListener("click", nextToneRound);

    document.getElementById("btn-particle-listen").addEventListener("click", () => {
      const sc = CANTONESE_DATA.particleScenarios[particleIdx];
      CantoAudio.speak(sc.baseZh, 0.9);
    });

    document.getElementById("btn-particle-next").addEventListener("click", () => {
      particleIdx = (particleIdx + 1) % CANTONESE_DATA.particleScenarios.length;
      renderParticleRound();
    });

    document.getElementById("btn-particle-speak-result").addEventListener("click", handleParticleSpeak);

    nextToneRound();
    renderParticleRound();
  }

  function setToneMode(mode) {
    toneMode = mode;
    document.querySelectorAll("[data-tone-mode]").forEach(b => {
      b.classList.toggle("active", b.dataset.toneMode === mode);
    });
    nextToneRound();
  }

  function startMissingDrill() {
    setToneMode("missing");
  }

  function startAdaptiveDrill() {
    setToneMode("adaptive");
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
        const pick = queue[0];
        const m = (pick.jp || "").match(/[1-6]/);
        const toneNum = m ? parseInt(m[0], 10) : 1;
        return {
          familyLabel: `🎯 Adaptive Review (${pick.reason})`,
          target: {
            zh: pick.zh,
            jp: pick.jp,
            en: pick.en,
            tone: toneNum,
            contour: toneContourText(toneNum)
          },
          choices: [],
          isSpeakRound: true,
          isAdaptive: true
        };
      }
    }

    if (toneMode === "missing") {
      const missing = helpers.getMissingBasics();
      if (missing.length > 0) {
        const pick = missing[Math.floor(Math.random() * missing.length)];
        const m = (pick.jp || "").match(/[1-6]/);
        const toneNum = m ? parseInt(m[0], 10) : 1;
        return {
          familyLabel: "From Your Missing Basics Notebook 📓",
          target: {
            zh: pick.zh,
            jp: pick.jp,
            en: pick.en,
            tone: toneNum,
            contour: toneContourText(toneNum)
          },
          choices: [],
          isSpeakRound: true,
          isMissingSpeak: true
        };
      }
    }

    const family = CANTONESE_DATA.toneFamilies[Math.floor(Math.random() * CANTONESE_DATA.toneFamilies.length)];
    const target = family.items[Math.floor(Math.random() * family.items.length)];
    return {
      familyLabel: family.family,
      target,
      choices: family.items,
      isSpeakRound: toneMode === "speak"
    };
  }

  function nextToneRound() {
    toneAnswered = false;
    currentToneRound = buildToneRound();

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
    choicesEl.innerHTML = "";

    familyEl.textContent = currentToneRound.familyLabel;

    if (!currentToneRound.isSpeakRound) {
      targetEl.textContent = "👂 Listen & Match";
      hintEl.textContent = "Play the Cantonese audio, then pick the matching tone & character!";
      contourEl.textContent = "Pitch hint unlocks after you answer (or listen slow to hear the glide)";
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
        finishToneSpeakSuccess("Great self-practice! Scheduled for spaced review.");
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
      feedbackEl.className = "mg-feedback good";
      feedbackEl.innerHTML = `<strong>Spot on!</strong> ${currentToneRound.target.zh} (${helpers.formatJyutping(currentToneRound.target.jp)}) = "${currentToneRound.target.en}".`;
      helpers.addXP(10);
      helpers.recordMiniGameWin();
      helpers.recordAdaptiveResult(currentToneRound.target, true);
    } else {
      cardEl.classList.add("wrong");
      toneCombo = 0;
      feedbackEl.className = "mg-feedback bad";
      feedbackEl.innerHTML = `<strong>Saved to your Adaptive Review!</strong> That was <strong>${currentToneRound.target.zh}</strong> (${helpers.formatJyutping(currentToneRound.target.jp)} · ${currentToneRound.target.en}).`;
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

        if (best.score >= 0.5) {
          finishToneSpeakSuccess(`Heard "${best.text}" — awesome Cantonese tone!`);
        } else {
          helpers.recordAdaptiveResult(currentToneRound.target, false);
          feedbackEl.className = "mg-feedback bad";
          feedbackEl.innerHTML = `Heard <strong>"${best.text}"</strong>. Listen slow once and try the pitch contour: ${currentToneRound.target.contour}`;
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

  function finishToneSpeakSuccess(msg) {
    toneScore += 15;
    toneCombo += 1;
    document.getElementById("tone-score").textContent = toneScore;
    document.getElementById("tone-combo").textContent = toneCombo;

    if (currentToneRound.isMissingSpeak) {
      helpers.markBasicPracticed(currentToneRound.target.zh);
    }
    helpers.recordAdaptiveResult(currentToneRound.target, true);
    helpers.addXP(15);
    helpers.recordMiniGameWin();

    const feedbackEl = document.getElementById("tone-feedback");
    feedbackEl.className = "mg-feedback good";
    feedbackEl.textContent = msg + " (+15 XP)";
    feedbackEl.classList.remove("hidden");
    document.getElementById("btn-tone-next").classList.remove("hidden");
  }

  // --- PARTICLE VIBE LAB ---
  function renderParticleRound() {
    particleAnswered = false;
    const sc = CANTONESE_DATA.particleScenarios[particleIdx];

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

    CantoAudio.speak(fullZh, 0.9);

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
      feedbackEl.className = "mg-feedback good";
      feedbackEl.innerHTML = `<strong>Natural Cantonese!</strong> ${sc.explanation} (+15 XP)`;
      helpers.addXP(15);
      helpers.recordMiniGameWin();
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
    const sc = CANTONESE_DATA.particleScenarios[particleIdx];
    const fullZh = sc.baseZh + sc.answer;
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
        const bestScore = Math.max(...transcripts.map(t => CantoAudio.scorePronunciation(fullZh, t)));
        if (bestScore >= 0.45) {
          feedbackEl.className = "mg-feedback good";
          feedbackEl.innerHTML = `🎉 Great pronunciation! Heard "${transcripts[0]}". (+10 Bonus XP)`;
          helpers.addXP(10);
        } else {
          feedbackEl.className = "mg-feedback bad";
          feedbackEl.innerHTML = `Heard "${transcripts[0]}". Try stretching the final particle <strong>${sc.answer}</strong> smoothly!`;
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
