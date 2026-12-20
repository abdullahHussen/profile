/**
 * ============================================================================
 *  BILINGUAL VOICE NARRATOR ENGINE
 * ============================================================================
 *  Stage 1: Plays a warm welcome message (supports optional recorded MP3 audio
 *           in assets/audio/, or falls back seamlessly to natural browser TTS).
 *  Stage 2: Automatically reads the page section by section in the active
 *           language (Arabic or English), highlighting and scrolling gently.
 *
 *  Handles modern browser autoplay policies cleanly: tries immediately on
 *  load when enabled, and if blocked shows a friendly one-tap prompt.
 * ============================================================================
 */

window.VoiceNarrator = (function () {
  const SECTION_ORDER = [
    "hero",
    "about",
    "experience",
    "projects",
    "skills",
    "certificates",
    "contact",
  ];

  const RATES = [0.9, 1.0, 1.15];

  let currentLang = "ar";
  let rateIndex = 1; // 1.0x
  let isActive = false;
  let isPaused = false;
  let phase = "idle"; // "idle" | "welcome" | "reading" | "done"
  let sectionIdx = 0;
  let activeAudio = null;
  let voicesCache = [];
  let userDismissedPrompt = false;
  let runToken = 0; // Cancels stale async callbacks cleanly

  const els = {};

  function cacheElements() {
    els.prompt = document.getElementById("voicePrompt");
    els.promptTitle = document.getElementById("voicePromptTitle");
    els.promptSubtitle = document.getElementById("voicePromptSubtitle");
    els.promptPlay = document.getElementById("voicePromptPlay");
    els.promptDismiss = document.getElementById("voicePromptDismiss");

    els.dock = document.getElementById("voiceDock");
    els.statusText = document.getElementById("voiceStatusText");
    els.playPauseBtn = document.getElementById("voicePlayPauseBtn");
    els.nextBtn = document.getElementById("voiceNextBtn");
    els.rateBtn = document.getElementById("voiceRateBtn");
    els.stopBtn = document.getElementById("voiceStopBtn");

    els.headerBtn = document.getElementById("headerVoiceBtn");
    els.headerLabel = document.getElementById("headerVoiceLabel");
    els.heroBtn = document.getElementById("heroVoiceBtn");
  }

  function getUi() {
    return window.PORTFOLIO_DATA[currentLang].voiceUi;
  }

  function hasSpeechApi() {
    return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  function loadVoices() {
    if (!hasSpeechApi()) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) voicesCache = list;
    return voicesCache;
  }

  /**
   * Scores installed voices to prefer neural / natural / enhanced voices
   * matching the active language.
   */
  function pickBestVoice(lang) {
    const voices = loadVoices();
    if (!voices.length) return null;

    const preferred =
      (window.PORTFOLIO_DATA.voice.preferredLangTags &&
        window.PORTFOLIO_DATA.voice.preferredLangTags[lang]) ||
      (lang === "ar" ? ["ar-EG", "ar-SA", "ar"] : ["en-US", "en-GB", "en"]);

    const matching = voices.filter((v) =>
      v.lang && v.lang.toLowerCase().startsWith(lang)
    );
    if (!matching.length) return null;

    const qualityBoost = (name) => {
      const n = (name || "").toLowerCase();
      let score = 0;
      if (n.includes("natural") || n.includes("neural")) score += 40;
      if (n.includes("online") || n.includes("enhanced") || n.includes("premium"))
        score += 25;
      if (n.includes("google") || n.includes("microsoft") || n.includes("siri"))
        score += 18;
      // High-quality known Arabic/English voices
      if (/(salma|shakir|hamed|zariyah|maged|laila|tarik|naayf|aria|jenny|guy|samantha|ava|daniel)/.test(n)) {
        score += 15;
      }
      return score;
    };

    matching.sort((a, b) => {
      const aTag = preferred.findIndex(
        (t) => a.lang.toLowerCase() === t.toLowerCase()
      );
      const bTag = preferred.findIndex(
        (t) => b.lang.toLowerCase() === t.toLowerCase()
      );
      const aPref = aTag === -1 ? 0 : (preferred.length - aTag) * 10;
      const bPref = bTag === -1 ? 0 : (preferred.length - bTag) * 10;
      return bPref + qualityBoost(b.name) - (aPref + qualityBoost(a.name));
    });

    return matching[0];
  }

  function clearHighlights() {
    document
      .querySelectorAll("section[data-voice-section].is-speaking")
      .forEach((sec) => sec.classList.remove("is-speaking"));
  }

  function highlightSection(sectionKey) {
    clearHighlights();
    const el = document.querySelector(`section[data-voice-section="${sectionKey}"]`);
    if (el) {
      el.classList.add("is-speaking");
      // Smoothly bring the active section into view (skip hero if already near top)
      if (sectionKey !== "hero" || window.scrollY > 180) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function buildSectionScript(sectionKey) {
    const d = window.PORTFOLIO_DATA[currentLang];
    const isAr = currentLang === "ar";

    switch (sectionKey) {
      case "hero":
        return isAr
          ? `${d.hero.fullName}. ${d.hero.role}. ${d.hero.summary}`
          : `${d.hero.fullName}. ${d.hero.role}. ${d.hero.summary}`;

      case "about":
        return [
          d.about.heading,
          ...d.about.paragraphs,
          `${d.about.educationTitle}: ${d.about.educationSchool}, ${d.about.educationPeriod}.`,
        ].join(" ");

      case "experience": {
        const expText = d.experience.items
          .map(
            (item) =>
              `${item.role} ${isAr ? "في" : "at"} ${item.company}, ${item.period}. ${item.summary}`
          )
          .join(" ");
        return `${d.experience.heading}. ${expText}`;
      }

      case "projects": {
        const projText = d.projects.items
          .map((p) => `${p.title}. ${p.description}`)
          .join(" ");
        return `${d.projects.heading}. ${projText}`;
      }

      case "skills": {
        const skillsText = d.skills.groups
          .map((g) => `${g.title}: ${g.items.join(", ")}.`)
          .join(" ");
        return `${d.skills.heading}. ${skillsText}`;
      }

      case "certificates": {
        const certText = d.certificates.items
          .map((c) => `${c.title}, ${c.issuer}, ${c.date}.`)
          .join(" ");
        return `${d.certificates.heading}. ${certText}`;
      }

      case "contact":
        return isAr
          ? `${d.contact.heading} يمكنك التواصل مباشرة عبر الاتصال بالرقم ${window.PORTFOLIO_DATA.contact.phoneDisplay.split("").join(" ")} أو عبر البريد الإلكتروني أو واتساب وفيسبوك ولينكد إن وجيت هب.`
          : `${d.contact.heading} You can call me directly on ${window.PORTFOLIO_DATA.contact.phoneDisplay}, or reach me via WhatsApp, Email, Facebook, LinkedIn, and GitHub.`;

      default:
        return "";
    }
  }

  function updateUi() {
    const ui = getUi();
    if (els.promptTitle) els.promptTitle.textContent = ui.promptTitle;
    if (els.promptSubtitle) els.promptSubtitle.textContent = ui.promptSubtitle;
    if (els.promptPlay) els.promptPlay.textContent = ui.promptPlay;
    if (els.rateBtn) els.rateBtn.textContent = `${RATES[rateIndex]}x`;

    if (els.headerBtn) {
      els.headerBtn.classList.toggle("is-playing", isActive && !isPaused);
    }
    if (els.headerLabel) {
      els.headerLabel.textContent = isActive
        ? window.PORTFOLIO_DATA[currentLang].nav.stop
        : window.PORTFOLIO_DATA[currentLang].nav.listen;
    }

    if (els.dock) {
      els.dock.hidden = !isActive;
      els.dock.classList.toggle("is-paused", isPaused);
    }

    if (els.statusText) {
      if (isPaused) {
        els.statusText.textContent = ui.statusPaused;
      } else if (phase === "welcome") {
        els.statusText.textContent = ui.statusWelcome;
      } else if (phase === "reading") {
        const key = SECTION_ORDER[sectionIdx];
        const name = (ui.sectionNames && ui.sectionNames[key]) || key;
        els.statusText.textContent = `${ui.statusReadingPrefix} ${name}`;
      } else if (phase === "done") {
        els.statusText.textContent = ui.statusDone;
      }
    }
  }

  function showPrompt() {
    if (userDismissedPrompt || isActive || !els.prompt) return;
    els.prompt.hidden = false;
    if (window.MotionController) {
      window.MotionController.animatePopupIn(els.prompt);
    }
  }

  function hidePrompt() {
    if (els.prompt) els.prompt.hidden = true;
  }

  function stopAudio() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (e) {}
      activeAudio = null;
    }
  }

  function speakText(text, token, onDone, onBlocked) {
    if (!hasSpeechApi()) {
      if (els.statusText) els.statusText.textContent = getUi().statusUnsupported;
      setTimeout(() => stop(), 2200);
      return;
    }

    try {
      window.speechSynthesis.cancel();
    } catch (e) {}

    const utter = new SpeechSynthesisUtterance(text);
    const voice = pickBestVoice(currentLang);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = currentLang === "ar" ? "ar-EG" : "en-US";
    }
    utter.rate = RATES[rateIndex];
    utter.pitch = 1.0;

    let started = false;
    let guardTimer = setTimeout(() => {
      if (token === runToken && !started) {
        // Likely blocked by browser autoplay policy
        if (typeof onBlocked === "function") onBlocked();
      }
    }, 900);

    utter.onstart = () => {
      if (token !== runToken) return;
      started = true;
      clearTimeout(guardTimer);
    };

    utter.onend = () => {
      clearTimeout(guardTimer);
      if (token !== runToken) return;
      if (typeof onDone === "function") onDone();
    };

    utter.onerror = (evt) => {
      clearTimeout(guardTimer);
      if (token !== runToken) return;
      if (evt && (evt.error === "not-allowed" || evt.error === "audio-busy")) {
        if (typeof onBlocked === "function") onBlocked();
      } else if (typeof onDone === "function") {
        onDone();
      }
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (e) {
      clearTimeout(guardTimer);
      if (typeof onBlocked === "function") onBlocked();
    }
  }

  function readNextSection(token) {
    if (token !== runToken) return;
    if (sectionIdx >= SECTION_ORDER.length) {
      phase = "done";
      clearHighlights();
      updateUi();
      setTimeout(() => {
        if (token === runToken) stop();
      }, 2400);
      return;
    }

    phase = "reading";
    const key = SECTION_ORDER[sectionIdx];
    highlightSection(key);
    updateUi();

    const script = buildSectionScript(key);
    if (!script.trim()) {
      sectionIdx++;
      readNextSection(token);
      return;
    }

    speakText(
      script,
      token,
      () => {
        sectionIdx++;
        readNextSection(token);
      },
      () => {
        stop(true);
        showPrompt();
      }
    );
  }

  function start(options = {}) {
    const { isAutoAttempt = false } = options;
    stop(true);
    hidePrompt();

    const token = ++runToken;
    isActive = true;
    isPaused = false;
    phase = "welcome";
    sectionIdx = 0;

    if (!isAutoAttempt) {
      if (els.dock) {
        els.dock.hidden = false;
        if (window.MotionController) {
          window.MotionController.animatePopupIn(els.dock);
        }
      }
    }
    updateUi();

    const customWelcome =
      window.PORTFOLIO_DATA.voice.customAudio &&
      window.PORTFOLIO_DATA.voice.customAudio[currentLang] &&
      window.PORTFOLIO_DATA.voice.customAudio[currentLang].welcome;

    const proceedToPage = () => {
      if (token !== runToken) return;
      sectionIdx = 0;
      readNextSection(token);
    };

    // If user configured a real recorded welcome MP3, play it first!
    if (customWelcome) {
      const audio = new Audio(customWelcome);
      audio.playbackRate = RATES[rateIndex];
      activeAudio = audio;
      audio.onended = () => {
        activeAudio = null;
        proceedToPage();
      };
      audio.onerror = () => {
        activeAudio = null;
        // Fallback seamlessly to TTS welcome if audio file missing
        speakText(
          getUi().welcomeScript,
          token,
          proceedToPage,
          () => {
            stop(true);
            showPrompt();
          }
        );
      };
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          activeAudio = null;
          stop(true);
          showPrompt();
        });
      }
      return;
    }

    // Standard path: natural Web Speech API welcome -> page reading
    speakText(
      getUi().welcomeScript,
      token,
      proceedToPage,
      () => {
        stop(true);
        showPrompt();
      }
    );
  }

  function togglePause() {
    if (!isActive) return;

    if (activeAudio) {
      if (isPaused) {
        activeAudio.play().catch(() => {});
        isPaused = false;
      } else {
        activeAudio.pause();
        isPaused = true;
      }
      updateUi();
      return;
    }

    if (!hasSpeechApi()) return;

    if (isPaused) {
      window.speechSynthesis.resume();
      isPaused = false;
    } else {
      window.speechSynthesis.pause();
      isPaused = true;
    }
    updateUi();
  }

  function skipNext() {
    if (!isActive) return;
    stopAudio();
    if (hasSpeechApi()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    const token = ++runToken;
    isPaused = false;
    if (phase === "welcome") {
      sectionIdx = 0;
    } else {
      sectionIdx++;
    }
    readNextSection(token);
  }

  function cycleRate() {
    rateIndex = (rateIndex + 1) % RATES.length;
    if (activeAudio) {
      activeAudio.playbackRate = RATES[rateIndex];
    }
    updateUi();
    // If actively speaking via TTS, restart current chunk smoothly at new rate
    if (isActive && !isPaused && !activeAudio) {
      const token = ++runToken;
      if (phase === "welcome") {
        speakText(
          getUi().welcomeScript,
          token,
          () => {
            sectionIdx = 0;
            readNextSection(token);
          },
          () => stop(true)
        );
      } else if (phase === "reading") {
        readNextSection(token);
      }
    }
  }

  function stop(silent = false) {
    runToken++;
    stopAudio();
    if (hasSpeechApi()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    isActive = false;
    isPaused = false;
    phase = "idle";
    clearHighlights();
    if (!silent) {
      updateUi();
    } else if (els.dock) {
      els.dock.hidden = true;
      if (els.headerBtn) els.headerBtn.classList.remove("is-playing");
      if (els.headerLabel) {
        els.headerLabel.textContent = window.PORTFOLIO_DATA[currentLang].nav.listen;
      }
    }
  }

  function setLanguage(lang) {
    const wasActive = isActive;
    currentLang = lang;
    stop(true);
    updateUi();
    if (wasActive) {
      start({ isAutoAttempt: false });
    }
  }

  function init(initialLang) {
    currentLang = initialLang || "ar";
    cacheElements();
    loadVoices();

    if (hasSpeechApi() && typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = () => {
        voicesCache = window.speechSynthesis.getVoices() || [];
      };
    }

    if (els.headerBtn) {
      els.headerBtn.addEventListener("click", () => {
        if (isActive) stop();
        else start({ isAutoAttempt: false });
      });
    }

    if (els.heroBtn) {
      els.heroBtn.addEventListener("click", () => start({ isAutoAttempt: false }));
    }

    if (els.promptPlay) {
      els.promptPlay.addEventListener("click", () => start({ isAutoAttempt: false }));
    }

    if (els.promptDismiss) {
      els.promptDismiss.addEventListener("click", () => {
        userDismissedPrompt = true;
        hidePrompt();
      });
    }

    if (els.playPauseBtn) {
      els.playPauseBtn.addEventListener("click", togglePause);
    }

    if (els.nextBtn) {
      els.nextBtn.addEventListener("click", skipNext);
    }

    if (els.rateBtn) {
      els.rateBtn.addEventListener("click", cycleRate);
    }

    if (els.stopBtn) {
      els.stopBtn.addEventListener("click", () => stop());
    }

    // Stop cleanly when navigating away
    window.addEventListener("beforeunload", () => stop(true));

    updateUi();

    // Gently attempt auto welcome on load (if browser allows autoplay).
    // On Chrome / Safari / mobile where autoplay is blocked, show the sleek
    // one-tap prompt cleanly without jarring errors.
    if (window.PORTFOLIO_DATA.voice.autoAttemptOnLoad) {
      setTimeout(() => {
        if (isActive || userDismissedPrompt) return;
        start({ isAutoAttempt: true });
      }, 850);
    } else {
      setTimeout(showPrompt, 600);
    }
  }

  return {
    init,
    setLanguage,
    start,
    stop,
  };
})();
