// Cantonese Audio (Web Speech TTS zh-HK — iOS Safari hardened),
// Live-Caption Mic, Homophone-Aware Scoring & Character-to-Jyutping Lookup

const CantoAudio = (() => {
  let cachedVoice = null;
  let audioUnlocked = false;
  let activeRecognition = null;
  let mediaRecorder = null;
  let mediaStream = null;
  let recordedChunks = [];
  let lastRecordingUrl = null;
  let lastAudioEl = null;

  function pickRecorderMimeType() {
    if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported) return "";
    const candidates = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg"];
    return candidates.find(t => MediaRecorder.isTypeSupported(t)) || "";
  }

  async function startVoiceCapture() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      return;
    }
    try {
      stopVoiceCapture(false);
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      const mimeType = pickRecorderMimeType();
      mediaRecorder = mimeType ? new MediaRecorder(mediaStream, { mimeType }) : new MediaRecorder(mediaStream);
      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      mediaRecorder.onstop = () => {
        if (recordedChunks.length > 0) {
          if (lastRecordingUrl) URL.revokeObjectURL(lastRecordingUrl);
          const blob = new Blob(recordedChunks, { type: mediaRecorder?.mimeType || "audio/webm" });
          lastRecordingUrl = URL.createObjectURL(blob);
        }
        if (mediaStream) {
          mediaStream.getTracks().forEach(t => t.stop());
          mediaStream = null;
        }
      };
      mediaRecorder.start();
    } catch {
      // Never break SpeechRecognition if simultaneous MediaRecorder isn't available
      if (mediaStream) {
        mediaStream.getTracks().forEach(t => t.stop());
        mediaStream = null;
      }
      mediaRecorder = null;
    }
  }

  function stopVoiceCapture(keepBlob = true) {
    if (!keepBlob) recordedChunks = [];
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try {
        mediaRecorder.stop();
      } catch {
        // ignore
      }
    } else if (mediaStream) {
      mediaStream.getTracks().forEach(t => t.stop());
      mediaStream = null;
    }
  }

  function hasMyVoice() {
    return Boolean(lastRecordingUrl);
  }

  function playMyVoice() {
    if (!lastRecordingUrl) return false;
    try {
      if (lastAudioEl) {
        lastAudioEl.pause();
        lastAudioEl.currentTime = 0;
      }
      lastAudioEl = new Audio(lastRecordingUrl);
      lastAudioEl.play();
      return true;
    } catch {
      return false;
    }
  }

  // Common Cantonese character -> Jyutping lookup (for homophone detection & Compare modal)
  const CHAR_JP = {
    // si family
    "詩": "si1", "絲": "si1", "私": "si1", "思": "si1", "師": "si1", "斯": "si1", "施": "si1", "司": "si1", "獅": "si1",
    "史": "si2", "屎": "si2", "使": "si2", "死": "si2", "始": "si2", "駛": "si2",
    "試": "si3", "四": "si3", "肆": "si3", "嗜": "si3",
    "時": "si4", "匙": "si4", "辭": "si4",
    "市": "si5", "柿": "si5",
    "事": "si6", "是": "si6", "示": "si6", "視": "si6", "士": "si6", "氏": "si6", "寺": "si6",
    // fu family
    "夫": "fu1", "膚": "fu1", "呼": "fu1", "敷": "fu1",
    "苦": "fu2", "虎": "fu2", "府": "fu2", "斧": "fu2",
    "富": "fu3", "褲": "fu3", "副": "fu3", "付": "fu3",
    "扶": "fu4", "符": "fu4", "湖": "fu4", "壺": "fu4",
    "婦": "fu5",
    "父": "fu6", "負": "fu6", "附": "fu6",
    // maai family
    "埋": "maai4", "買": "maai5", "賣": "maai6", "邁": "maai6",
    // tong family
    "湯": "tong1", "劏": "tong1", "燙": "tong3", "趟": "tong3", "糖": "tong4", "堂": "tong4", "唐": "tong4", "塘": "tong4",
    // jyu / syu / jyut
    "魚": "jyu4", "如": "jyu4", "余": "jyu4", "娛": "jyu4", "語": "jyu5", "雨": "jyu5",
    "書": "syu1", "輸": "syu1", "舒": "syu1", "薯": "syu4", "樹": "syu6",
    "粵": "jyut6", "月": "jyut6", "越": "jyut6", "閱": "jyut6", "穴": "jyut6",
    "雪": "syut3", "說": "syut3",
    // Everyday vocab & chart words
    "一": "jat1", "壹": "jat1", "日": "jat6", "逸": "jat6",
    "杯": "bui1", "卑": "bui1", "背": "bui3", "倍": "pui5",
    "蝦": "haa1", "哈": "haa1", "下": "haa5", "夏": "haa6",
    "茶": "caa4", "查": "caa4", "搽": "caa4", "差": "caa1",
    "早": "zou2", "棗": "zou2", "祖": "zou2", "做": "zou6", "造": "zou6",
    "晨": "san4", "神": "san4", "臣": "san4", "新": "san1", "身": "san1", "心": "sam1", "深": "sam1",
    "飲": "jam2", "任": "jam6", "音": "jam1", "陰": "jam1",
    "好": "hou2", "號": "hou6", "豪": "hou4",
    "多": "do1", "都": "dou1", "度": "dou6", "到": "dou3",
    "謝": "ze6", "姐": "ze2", "借": "ze3",
    "你": "nei5", "理": "lei5", "李": "lei5", "呢": "ni1",
    "我": "ngo5", "餓": "ngo6", "鵝": "ngo4",
    "佢": "keoi5", "去": "heoi3", "區": "keoi1", "水": "seoi2", "誰": "seoi4", "稅": "seoi3",
    "係": "hai6", "系": "hai6", "喺": "hai2", "海": "hoi2", "開": "hoi1",
    "唔": "m4", "五": "ng5", "吳": "ng4", "誤": "ng6",
    "該": "goi1", "改": "goi2", "蓋": "goi3", "街": "gaai1",
    "位": "wai2", "維": "wai4", "為": "wai4", "胃": "wai6", "喂": "wai3",
    "甜": "tim4", "添": "tim1", "點": "dim2", "店": "dim3", "掂": "dim6",
    "少": "siu2", "小": "siu2", "燒": "siu1", "消": "siu1", "笑": "siu3",
    "要": "jiu3", "腰": "jiu1", "搖": "jiu4",
    "錢": "cin2", "前": "cin4", "千": "cin1", "淺": "cin2",
    "平": "peng4", "瓶": "ping4", "靚": "leng3", "正": "zeng3", "淨": "zeng6",
    "食": "sik6", "識": "sik1", "色": "sik1", "石": "sek6",
    "熱": "jit6", "葉": "jip6", "鐵": "tit3", "直": "zik6", "值": "zik6", "職": "zik1",
    "得": "dak1", "德": "dak1", "百": "baak3", "白": "baak6", "八": "baat3", "十": "sap6", "急": "gap1",
    "普": "pou2", "譜": "pou2", "抱": "pou5", "坐": "co5", "座": "zo6", "錯": "co3",
    "籠": "lung4", "龍": "lung4", "凍": "dung3", "東": "dung1", "冬": "dung1", "動": "dung6",
    "中": "zung1", "鐘": "zung1", "仲": "zung6", "重": "cung5",
    "兩": "loeng5", "涼": "loeng4", "香": "hoeng1", "鄉": "hoeng1", "港": "gong2", "講": "gong2", "廣": "gwong2",
    "相": "soeng2", "想": "soeng2", "上": "soeng5", "影": "jing2", "英": "jing1", "應": "jing1",
    "行": "haang4", "生": "saang1", "明": "ming4", "名": "ming4", "命": "ming6",
    "見": "gin3", "建": "gin3", "件": "gin6", "健": "gin6",
    "門": "mun4", "滿": "mun5", "問": "man6", "蚊": "man1", "文": "man4", "民": "man4",
    "轉": "zyun3", "完": "jyun4", "遠": "jyun5", "院": "jyun2", "原": "jyun4",
    "叔": "suk1", "縮": "suk1", "熟": "suk6", "服": "fuk6", "福": "fuk1",
    "腳": "goek3", "出": "ceot1", "角": "gok3", "覺": "gok3", "學": "hok6",
    "咩": "me1", "呀": "aa3", "啦": "laa3", "喎": "wo3", "㗎": "gaa3", "嘅": "ge3", "嘛": "maa3", "囉": "lo1"
  };

  const TONE_INFO = {
    "1": { name: "Tone 1 · High Flat (55)", contour: "━━━", desc: "High, steady, bright pitch" },
    "2": { name: "Tone 2 · High Rising (25)", contour: "╱", desc: "Rises sharply upward (like asking 'What?!')" },
    "3": { name: "Tone 3 · Mid Flat (33)", contour: "───", desc: "Relaxed, neutral middle pitch" },
    "4": { name: "Tone 4 · Low Falling (21)", contour: "╲", desc: "Starts low and drops gently to the bottom" },
    "5": { name: "Tone 5 · Low Rising (23)", contour: "╱ (low)", desc: "Starts low and lifts gently upward" },
    "6": { name: "Tone 6 · Low Flat (22)", contour: "___", desc: "Steady, low, calm pitch" }
  };

  function getCharJyutping(ch) {
    return CHAR_JP[ch] || null;
  }

  function splitJpSyllable(jp) {
    if (!jp) return null;
    const m = jp.trim().match(/^([a-zA-Z]+)([1-6])$/);
    if (!m) return null;
    return { base: m[1].toLowerCase(), tone: m[2] };
  }

  function compareCantonese(targetZh, targetJp, heardText) {
    const cleanTarget = normalizeCanto(targetZh);
    const cleanHeard = normalizeCanto(heardText);

    const tJp = (targetJp && targetJp.trim()) || (cleanTarget.length === 1 ? getCharJyutping(cleanTarget) : "");
    let hJp = "";
    if (cleanHeard.length === 1) {
      hJp = getCharJyutping(cleanHeard) || "";
    } else if (cleanHeard.length > 1) {
      const parts = [...cleanHeard].map(c => getCharJyutping(c)).filter(Boolean);
      if (parts.length === cleanHeard.length) hJp = parts.join(" ");
    }

    const tSyl = splitJpSyllable(tJp);
    const hSyl = splitJpSyllable(hJp);

    let verdictType = "different";
    let explanation = "";

    if (cleanTarget === cleanHeard) {
      verdictType = "exact";
      explanation = `Exact match! You said "${cleanTarget}" cleanly.`;
    } else if (tJp && hJp && tJp.toLowerCase() === hJp.toLowerCase()) {
      verdictType = "homophone";
      const tInfo = tSyl && TONE_INFO[tSyl.tone] ? TONE_INFO[tSyl.tone].name : "";
      explanation = `Exact homophone! Both "${cleanTarget}" and "${cleanHeard}" are pronounced identically as ${tJp}${tInfo ? ` (${tInfo})` : ""}. Your pronunciation was actually spot-on—speech recognition simply picked a different character with the exact same sound!`;
    } else if (tSyl && hSyl && tSyl.base === hSyl.base && tSyl.tone !== hSyl.tone) {
      verdictType = "tone_diff";
      const ti = TONE_INFO[tSyl.tone];
      const hi = TONE_INFO[hSyl.tone];
      explanation = `Same sound ("${tSyl.base}"), different tone! Target "${cleanTarget}" is ${ti.name} (${ti.desc}), whereas "${cleanHeard}" is ${hi.name} (${hi.desc}). Play both at 0.5x to hear the pitch difference!`;
    } else if (tJp && hJp) {
      verdictType = "sound_diff";
      explanation = `Different sounds: Target "${cleanTarget}" is ${tJp}, while what the mic heard ("${cleanHeard}") is ${hJp}. Tap 🐌 0.5x on both cards above to hear the difference side-by-side!`;
    } else {
      verdictType = "sound_diff";
      explanation = `The mic heard "${cleanHeard}" instead of "${cleanTarget}". Tap 🔊 1.0x and 🐌 0.5x on both cards above to compare how they sound in Cantonese!`;
    }

    return {
      targetZh: cleanTarget,
      targetJp: tJp,
      heardZh: cleanHeard,
      heardJp: hJp,
      verdictType,
      explanation
    };
  }

  function findCantoneseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;

    const localHK = voices.find(v =>
      v.localService && v.lang && (v.lang.toLowerCase() === "zh-hk" || v.lang.toLowerCase() === "yue-hk")
    );
    if (localHK) return localHK;

    const anyHK = voices.find(v =>
      v.lang && (v.lang.toLowerCase() === "zh-hk" || v.lang.toLowerCase() === "yue-hk" || v.lang.toLowerCase().startsWith("yue"))
    );
    if (anyHK) return anyHK;

    const nameMatch = voices.find(v => /cantonese|hong kong|sin-?ji|sinji/i.test(v.name));
    if (nameMatch) return nameMatch;

    return null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoice = findCantoneseVoice();
    };
  }

  function unlockAudioOnce() {
    if (audioUnlocked || !("speechSynthesis" in window)) return;
    audioUnlocked = true;
    try {
      const silent = new SpeechSynthesisUtterance("");
      silent.lang = "zh-HK";
      silent.volume = 0;
      window.speechSynthesis.speak(silent);
    } catch {
      // ignore
    }
  }

  window.addEventListener("touchstart", unlockAudioOnce, { once: true, passive: true });
  window.addEventListener("click", unlockAudioOnce, { once: true, passive: true });

  function speak(text, rate = 0.92) {
    if (!("speechSynthesis" in window) || !text) return false;

    const synth = window.speechSynthesis;

    const doSpeak = () => {
      try {
        if (synth.paused) synth.resume();
      } catch {
        // ignore
      }

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-HK";
      utter.rate = rate;
      utter.pitch = 1.0;
      utter.volume = 1.0;

      if (!cachedVoice) cachedVoice = findCantoneseVoice();
      if (cachedVoice) utter.voice = cachedVoice;

      speak._currentUtter = utter;
      synth.speak(utter);
    };

    if (synth.speaking || synth.pending) {
      synth.cancel();
      setTimeout(doSpeak, 60);
    } else {
      doSpeak();
    }
    return true;
  }

  function normalizeCanto(str) {
    return (str || "")
      .replace(/[\s，。！？、,.!?「」『』()（）\-~…]/g, "")
      .trim();
  }

  // Homophone-aware Cantonese pronunciation scoring (0..1)
  function scorePronunciation(targetZh, spokenText) {
    const target = normalizeCanto(targetZh);
    const spoken = normalizeCanto(spokenText);
    if (!target || !spoken) return 0;
    if (spoken.includes(target) || target.includes(spoken)) return 1.0;

    const spokenChars = [...spoken];
    const targetChars = [...target];
    let matches = 0;

    targetChars.forEach(tCh => {
      // 1. Exact character match
      let idx = spokenChars.indexOf(tCh);
      if (idx !== -1) {
        matches += 1;
        spokenChars.splice(idx, 1);
        return;
      }
      // 2. Exact Cantonese homophone match (e.g., 史 si2 == 屎 si2!)
      const tJp = getCharJyutping(tCh);
      if (tJp) {
        const homoIdx = spokenChars.findIndex(sCh => getCharJyutping(sCh) === tJp);
        if (homoIdx !== -1) {
          matches += 1;
          spokenChars.splice(homoIdx, 1);
        }
      }
    });

    return matches / Math.max(targetChars.length, 1);
  }

  function isListening() {
    return Boolean(activeRecognition);
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch {
        // ignore
      }
    }
  }

  function listenCantonese({ onStart, onInterim, onResult, onError, onEnd }) {
    if (activeRecognition) {
      stopListening();
      return null;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) {
        onError("Microphone speech recognition isn't supported in this browser (try Safari on iPhone or Chrome on Android/Mac). You can still listen & tap 'Skip mic →'!");
      }
      if (onEnd) onEnd();
      return null;
    }

    const recognition = new SpeechRec();
    recognition.lang = "zh-HK";
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    let finalTranscripts = [];
    let lastInterim = "";

    recognition.onstart = () => {
      activeRecognition = recognition;
      startVoiceCapture();
      if (onStart) onStart();
    };

    recognition.onresult = (event) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) {
          for (let j = 0; j < res.length; j++) {
            finalTranscripts.push(res[j].transcript);
          }
        } else {
          interim += res[0].transcript;
        }
      }
      if (interim) {
        lastInterim = interim;
        if (onInterim) onInterim(interim);
      }
    };

    recognition.onerror = (event) => {
      let msg = "Couldn't hear clearly — try speaking a bit closer to the mic!";
      if (event.error === "not-allowed") {
        msg = "Microphone access was blocked. Allow mic access in Safari Settings, or use 'Skip mic →'.";
      } else if (event.error === "no-speech") {
        msg = "No speech detected — tap the mic button and speak right away!";
      } else if (event.error === "aborted") {
        msg = "";
      }
      if (msg && onError) onError(msg);
    };

    recognition.onend = () => {
      activeRecognition = null;
      stopVoiceCapture(true);
      // Small delay so MediaRecorder onstop finishes building the audio blob before UI renders
      setTimeout(() => {
        if (finalTranscripts.length > 0) {
          if (onResult) onResult(finalTranscripts);
        } else if (lastInterim) {
          if (onResult) onResult([lastInterim]);
        }
        if (onEnd) onEnd();
      }, 120);
    };

    try {
      recognition.start();
    } catch {
      activeRecognition = null;
      if (onError) onError("Mic is busy — wait a moment and try again.");
      if (onEnd) onEnd();
    }
    return recognition;
  }

  return {
    speak,
    listenCantonese,
    stopListening,
    isListening,
    scorePronunciation,
    compareCantonese,
    getCharJyutping,
    hasMyVoice,
    playMyVoice
  };
})();
