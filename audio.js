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
    "平": "peng4", "瓶": "ping4", "朋": "pang4", "靚": "leng3", "正": "zeng3", "淨": "zeng6",
    "又": "jau6", "友": "jau5", "有": "jau5", "右": "jau6", "油": "jau4", "遊": "jau4", "由": "jau4",
    "梗": "gang2", "舒": "syu1", "吹": "ceoi1", "風": "fung1", "豐": "fung1", "封": "fung1",
    "嗎": "maa3", "媽": "maa1", "馬": "maa5", "碼": "maa5", "麻": "maa4",
    "個": "go3", "哥": "go1", "歌": "go1", "啲": "di1", "的": "dik1",
    "過": "gwo3", "果": "gwo2", "路": "lou6", "老": "lou5", "站": "zaam6",
    "大": "daai6", "代": "doi6", "佛": "fat6", "鮮": "sin1", "先": "sin1", "線": "sin3",
    "話": "waa2", "華": "waa4", "畫": "waa2", "花": "faa1",
    "呢": "ni1", "邊": "bin1", "便": "bin6", "就": "zau6", "走": "zau2", "酒": "zau2",
    "夠": "gau3", "九": "gau2", "舊": "gau6", "狗": "gau2",
    "晒": "saai3", "細": "sai3", "使": "sai2", "洗": "sai2", "西": "sai1",
    "叫": "giu3", "橋": "kiu4", "飽": "baau2", "包": "baau1", "跑": "paau2",
    "慢": "maan6", "萬": "maan6", "晚": "maan5", "賣": "maai6",
    "奶": "naai5", "拉": "laai1", "來": "loi4", "嚟": "lai4", "麗": "lai6",
    "甜": "tim4", "添": "tim1", "點": "dim2", "店": "dim3", "掂": "dim6",
    "乜": "mat1", "密": "mat6", "物": "mat6", "無": "mou4", "冇": "mou5", "舞": "mou5",
    "題": "tai4", "睇": "tai2", "體": "tai2", "替": "tai3",
    "練": "lin6", "年": "nin4", "廿": "jaa6", "分": "fan1", "粉": "fan2", "份": "fan6",
    "仲": "zung6", "種": "zung2", "基": "gei1", "機": "gei1", "幾": "gei2", "礎": "co2",
    "繼": "gai3", "續": "zuk6", "加": "gaa1", "家": "gaa1", "價": "gaa3",
    "收": "sau1", "手": "sau2", "受": "sau6", "首": "sau2",
    "芒": "mong1", "忙": "mong4", "望": "mong6", "貨": "fo3", "火": "fo2", "科": "fo1",
    "成": "sing4", "城": "sing4", "星": "sing1", "聲": "sing1", "醒": "sing2",
    "搵": "wan2", "雲": "wan4", "溫": "wan1", "緊": "gan2", "近": "kan5", "跟": "gan1",
    "前": "cin4", "面": "min6", "麵": "min6", "左": "zo2", "咗": "zo2", "坐": "co5",
    "歡": "fun1", "迎": "jing4", "光": "gwong1", "臨": "lam4", "隨": "ceoi4",
    "用": "jung6", "容": "jung4", "俾": "bei2", "比": "bei2", "畀": "bei2",
    "景": "ging2", "警": "ging2", "搭": "daap3", "答": "daap3", "天": "tin1", "輪": "leon4",
    "吹": "ceoi1", "取": "ceoi2", "趣": "ceoi3", "去": "heoi3", "許": "heoi2",
    "拜": "baai3", "擺": "baai2", "排": "paai4", "牌": "paai4",
    "企": "kei5", "其": "kei4", "期": "kei4", "奇": "kei4",
    "旅": "leoi5", "幫": "bong1", "邦": "bong1", "纜": "laam6", "藍": "laam4", "男": "naam4",
    "車": "ce1", "且": "ce2", "黃": "wong4", "王": "wong4", "旺": "wong6", "昏": "fan1",
    "攰": "gui6", "貴": "gwai3", "桂": "gwai3", "豆": "dau6", "頭": "tau4", "腐": "fu6",
    "赤": "cek3", "柱": "cyu5", "低": "dai1", "底": "dai2", "弟": "dai6",
    "貢": "gung3", "公": "gung1", "工": "gung1", "宮": "gung1",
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
    const syl = m[1].toLowerCase();
    const tone = m[2];
    // Split Cantonese initial vs final
    const initMatch = syl.match(/^(ng|gw|kw|[bpmfdtnlgkhwzcsj])?(.*)$/);
    return {
      base: syl,
      initial: (initMatch && initMatch[1]) || "",
      final: (initMatch && initMatch[2]) || syl,
      tone
    };
  }

  function diagnosePair(tCh, tJp, hCh, hJp) {
    const tSyl = splitJpSyllable(tJp);
    const hSyl = splitJpSyllable(hJp);

    if (tCh === hCh) {
      return { kind: "match", badge: "✅ Match", detail: "Exact match" };
    }
    if (tJp && hJp && tJp.toLowerCase() === hJp.toLowerCase()) {
      return {
        kind: "homophone",
        badge: "✅ Same Sound!",
        detail: `Exact homophone! Both "${tCh}" and "${hCh}" are pronounced ${tJp}. You nailed this sound — speech recognition just wrote "${hCh}".`
      };
    }
    if (tSyl && hSyl) {
      if (tSyl.base === hSyl.base && tSyl.tone !== hSyl.tone) {
        const ti = TONE_INFO[tSyl.tone];
        const hi = TONE_INFO[hSyl.tone];
        return {
          kind: "tone",
          badge: `🎵 Tone ${tSyl.tone} vs ${hSyl.tone}`,
          detail: `Same sound "${tSyl.base}", different tone: "${tCh}" is ${ti.name} (${ti.desc}), while "${hCh}" is ${hi.name} (${hi.desc}).`
        };
      }
      if (tSyl.initial === hSyl.initial && tSyl.final !== hSyl.final) {
        const toneNote = tSyl.tone === hSyl.tone
          ? `same Tone ${tSyl.tone}`
          : `also Tone ${tSyl.tone} vs Tone ${hSyl.tone}`;
        return {
          kind: "vowel",
          badge: `🗣️ -${tSyl.final} vs -${hSyl.final}`,
          detail: `Different vowel/ending (${toneNote}): "${tCh}" uses "-${tSyl.final}" (${tJp}), while "${hCh}" uses "-${hSyl.final}" (${hJp}). Listen at 0.5x to hear the vowel shape!`
        };
      }
      if (tSyl.initial !== hSyl.initial && tSyl.final === hSyl.final) {
        return {
          kind: "initial",
          badge: `🔤 ${tSyl.initial || "∅"}- vs ${hSyl.initial || "∅"}-`,
          detail: `Different starting consonant: "${tCh}" starts with "${tSyl.initial || "(vowel)"}" (${tJp}), while "${hCh}" starts with "${hSyl.initial || "(vowel)"}" (${hJp}).`
        };
      }
      return {
        kind: "sound",
        badge: `${tJp} vs ${hJp}`,
        detail: `Target "${tCh}" is ${tJp}, while heard "${hCh}" is ${hJp}. Tap 🐌 0.5x on both to hear the contrast!`
      };
    }
    return {
      kind: "sound",
      badge: "Different",
      detail: `Target "${tCh}"${tJp ? ` (${tJp})` : ""} vs heard "${hCh}"${hJp ? ` (${hJp})` : ""}. Tap 🐌 0.5x on both to compare!`
    };
  }

  // Extract ordered Jyutping syllables from a targetJyutping string
  function extractJpSyllables(jpStr) {
    if (!jpStr) return [];
    return jpStr.match(/[a-zA-Z]+[1-6]/g) || [];
  }

  // Align two Chinese strings (LCS / DP) so we pinpoint ONLY the exact mismatched characters!
  function alignChars(targetChars, heardChars) {
    const m = targetChars.length;
    const n = heardChars.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) dp[i][0] = i;
    for (let j = 1; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const same = targetChars[i - 1] === heardChars[j - 1];
        const subCost = same ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j - 1] + subCost,
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1
        );
      }
    }

    const pairs = [];
    let i = m, j = n;
    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (targetChars[i - 1] === heardChars[j - 1] ? 0 : 1)) {
        pairs.push({ tIdx: i - 1, tCh: targetChars[i - 1], hCh: heardChars[j - 1] });
        i--; j--;
      } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
        pairs.push({ tIdx: i - 1, tCh: targetChars[i - 1], hCh: "" });
        i--;
      } else {
        pairs.push({ tIdx: -1, tCh: "", hCh: heardChars[j - 1] });
        j--;
      }
    }
    return pairs.reverse();
  }

  function compareCantonese(targetZh, targetJp, heardText) {
    const cleanTarget = normalizeCanto(targetZh);
    const cleanHeard = normalizeCanto(heardText);
    const tChars = [...cleanTarget];
    const hChars = [...cleanHeard];
    const tSyls = extractJpSyllables(targetJp);

    // Build Jyutping for heard text char-by-char using CHAR_JP
    const hJpList = hChars.map(c => getCharJyutping(c) || "?");
    const hJpFormatted = hJpList.some(x => x !== "?") ? hJpList.join(" ") : "";

    const aligned = alignChars(tChars, hChars);
    const diffs = [];

    aligned.forEach(p => {
      const tJp = p.tIdx >= 0 ? (tSyls[p.tIdx] || getCharJyutping(p.tCh) || "") : "";
      const hJp = p.hCh ? (getCharJyutping(p.hCh) || "") : "";
      if (p.tCh === p.hCh) return;

      if (!p.hCh) {
        diffs.push({
          tCh: p.tCh, tJp, hCh: "(skipped)", hJp: "",
          kind: "missing", badge: "Missed",
          detail: `"${p.tCh}" (${tJp || "?"}) wasn't picked up by the mic — try pronouncing it clearly!`
        });
      } else if (!p.tCh) {
        diffs.push({
          tCh: "(extra)", tJp: "", hCh: p.hCh, hJp,
          kind: "extra", badge: "Extra sound",
          detail: `Mic picked up an extra "${p.hCh}"${hJp ? ` (${hJp})` : ""}.`
        });
      } else {
        const diag = diagnosePair(p.tCh, tJp, p.hCh, hJp);
        diffs.push({ tCh: p.tCh, tJp, hCh: p.hCh, hJp, ...diag });
      }
    });

    const realDiffs = diffs.filter(d => d.kind !== "homophone");
    let explanation = "";
    if (diffs.length === 0) {
      explanation = `Exact match! You said "${cleanTarget}" cleanly.`;
    } else if (realDiffs.length === 0) {
      explanation = `🌟 Every difference was an exact Cantonese homophone! Your pronunciation was 100% spot-on—speech recognition just wrote different characters with the exact same sound.`;
    } else {
      explanation = `Found ${realDiffs.length} spot${realDiffs.length === 1 ? "" : "s"} to tune up below (highlighted in color). Tap any row's 🐌 0.5x or 🎤 Practice button to drill just that difference!`;
    }

    return {
      targetZh: cleanTarget,
      targetJp: targetJp || tChars.map(c => getCharJyutping(c) || "").filter(Boolean).join(" "),
      heardZh: cleanHeard,
      heardJp: hJpFormatted,
      aligned,
      diffs,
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
