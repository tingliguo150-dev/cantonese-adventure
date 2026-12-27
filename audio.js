// Cantonese Audio (Web Speech TTS zh-HK) & Live-Caption Microphone Pronunciation Helper

const CantoAudio = (() => {
  let cachedVoice = null;
  let activeRecognition = null;

  function findCantoneseVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const exactHK = voices.find(v =>
      v.lang && (v.lang.toLowerCase() === "zh-hk" || v.lang.toLowerCase() === "yue-hk" || v.lang.toLowerCase().startsWith("yue"))
    );
    if (exactHK) return exactHK;

    const nameMatch = voices.find(v =>
      /cantonese|hong kong|sin-?ji|sinji/i.test(v.name)
    );
    if (nameMatch) return nameMatch;

    return voices.find(v => v.lang && v.lang.toLowerCase().startsWith("zh")) || null;
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoice = findCantoneseVoice();
    };
  }

  function speak(text, rate = 0.95) {
    if (!("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-HK";
    utter.rate = rate;
    utter.pitch = 1.0;

    if (!cachedVoice) cachedVoice = findCantoneseVoice();
    if (cachedVoice) utter.voice = cachedVoice;

    window.speechSynthesis.speak(utter);
    return true;
  }

  function normalizeCanto(str) {
    return (str || "")
      .replace(/[\s，。！？、,.!?「」『』()（）\-~…]/g, "")
      .trim();
  }

  function scorePronunciation(targetZh, spokenText) {
    const target = normalizeCanto(targetZh);
    const spoken = normalizeCanto(spokenText);
    if (!target || !spoken) return 0;
    if (spoken.includes(target) || target.includes(spoken)) return 1.0;

    let matches = 0;
    const spokenChars = [...spoken];
    const targetChars = [...target];
    targetChars.forEach(ch => {
      const idx = spokenChars.indexOf(ch);
      if (idx !== -1) {
        matches++;
        spokenChars.splice(idx, 1);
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
    // If already listening, tapping again stops & finalizes immediately!
    if (activeRecognition) {
      stopListening();
      return null;
    }

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) {
        onError("Microphone speech recognition isn't supported in this browser (try Chrome or Safari on Mac). You can still listen & click 'I said it aloud →'!");
      }
      if (onEnd) onEnd();
      return null;
    }

    const recognition = new SpeechRec();
    recognition.lang = "zh-HK";
    recognition.interimResults = true; // Live captions as you speak!
    recognition.maxAlternatives = 3;

    let finalTranscripts = [];
    let lastInterim = "";

    recognition.onstart = () => {
      activeRecognition = recognition;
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
        msg = "Microphone access was blocked. Allow mic access in your browser, or use 'I said it aloud →'.";
      } else if (event.error === "no-speech") {
        msg = "No speech detected — tap the mic button and speak right away!";
      } else if (event.error === "aborted") {
        msg = "";
      }
      if (msg && onError) onError(msg);
    };

    recognition.onend = () => {
      activeRecognition = null;
      if (finalTranscripts.length > 0) {
        if (onResult) onResult(finalTranscripts);
      } else if (lastInterim) {
        if (onResult) onResult([lastInterim]);
      }
      if (onEnd) onEnd();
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
    scorePronunciation
  };
})();
