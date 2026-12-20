/**
 * ============================================================================
 *  BILINGUAL VOICE NARRATOR ENGINE (Mobile-Hardened)
 * ============================================================================
 *  Stage 1: Plays a warm welcome message (supports optional recorded MP3 audio
 *           in assets/audio/, or falls back seamlessly to natural browser TTS).
 *  Stage 2: Automatically reads the page section by section in the active
 *           language (Arabic or English), splitting long paragraphs into short
 *           chunks so Android Chrome & iOS Safari never cut off mid-sentence.
 *
 *  Mobile fixes included:
 *  - Persistent utterance reference (prevents mobile GC dropping onend)
 *  - Sentence chunking (~130 chars max) to avoid the 15s TTS cutoff bug
 *  - Safe cancel/speak delay (no back-to-back cancel->speak race condition)
 *  - Session unlock tracking (never falsely stops after welcome plays)
 *  - Chunk-based pause/resume (works reliably on iOS Safari & Android Chrome)
 *  - Smart gentle scrolling (never yanks the user back to the top of Hero)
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
  const MAX_CHUNK_LEN = 135;

  let currentLang = "ar";
  let rateIndex = 1; // 1.0x
  let isActive = false;
  let isPaused = false;
  let phase = "idle"; // "idle" | "welcome" | "reading" | "done"
  let sectionIdx = 0;
  let currentChunks = [];
  let chunkIdx = 0;
  let activeAudio = null;
  let activeUtterance = null; // Kept in module scope to prevent mobile GC
  let pendingTimer = null;
  let guardTimer = null;
  let voicesCache = [];
  let userDismissedPrompt = false;
  let sessionUnlocked = false;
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

  function clearTimers() {
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    if (guardTimer) {
      clearTimeout(guardTimer);
      guardTimer = null;
    }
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

    const matching = voices.filter(
      (v) => v.lang && v.lang.toLowerCase().startsWith(lang)
    );
    if (!matching.length) return null;

    const qualityBoost = (name) => {
      const n = (name || "").toLowerCase();
      let score = 0;
      if (n.includes("natural") || n.includes("neural")) score += 40;
      if (
        n.includes("online") ||
        n.includes("enhanced") ||
        n.includes("premium")
      )
        score += 25;
      if (n.includes("google") || n.includes("microsoft") || n.includes("siri"))
        score += 18;
      if (
        /(salma|shakir|hamed|zariyah|maged|laila|tarik|naayf|aria|jenny|guy|samantha|ava|daniel)/.test(
          n
        )
      ) {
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

  /**
   * Splits long text into natural short chunks (sentences/clauses) so mobile
   * browsers (Android Chrome & iOS Safari) never hit the ~15s TTS limit.
   */
  function splitIntoChunks(text) {
    const clean = String(text || "").replace(/\s+/g, " ").trim();
    if (!clean) return [];

    // Split on Arabic & Latin sentence terminators first
    const sentences = clean.split(/(?<=[.!?؟])\s+/);
    const chunks = [];

    for (const sentence of sentences) {
      if (sentence.length <= MAX_CHUNK_LEN) {
        chunks.push(sentence);
        continue;
      }

      // Split long sentences on commas / semicolons / Arabic comma
      const parts = sentence.split(/(?<=[,،;؛:])\s+/);
      let buf = "";
      for (const part of parts) {
        if (!buf) {
          buf = part;
        } else if (buf.length + 1 + part.length <= MAX_CHUNK_LEN) {
          buf += " " + part;
        } else {
          chunks.push(buf);
          buf = part;
        }

        // If a single clause is still too long, split safely by words
        while (buf.length > MAX_CHUNK_LEN) {
          const cut = buf.lastIndexOf(" ", MAX_CHUNK_LEN);
          const idx = cut > 40 ? cut : MAX_CHUNK_LEN;
          chunks.push(buf.slice(0, idx).trim());
          buf = buf.slice(idx).trim();
        }
      }
      if (buf) chunks.push(buf);
    }

    return chunks.filter(Boolean);
  }

  function clearHighlights() {
    document
      .querySelectorAll("section[data-voice-section].is-speaking")
      .forEach((sec) => sec.classList.remove("is-speaking"));
  }

  function highlightSection(sectionKey) {
    clearHighlights();
    const el = document.querySelector(
      `section[data-voice-section="${sectionKey}"]`
    );
    if (!el) return;

    el.classList.add("is-speaking");

    // On "hero", never yank the user back to the top — only highlight it.
    if (sectionKey === "hero") return;

    const rect = el.getBoundingClientRect();
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    const isComfortableInView = rect.top >= 40 && rect.top < viewH * 0.65;
    if (!isComfortableInView) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function buildSectionScript(sectionKey) {
    const d = window.PORTFOLIO_DATA[currentLang];
    const isAr = currentLang === "ar";

    switch (sectionKey) {
      case "hero":
        return `${d.hero.fullName}. ${d.hero.role}. ${d.hero.summary}`;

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

  function cancelSpeechSafely() {
    activeUtterance = null;
    if (!hasSpeechApi()) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {}
  }

  /**
   * Speaks a single short chunk safely on desktop AND mobile browsers.
   * Does NOT call cancel() between sequential chunks to prevent the
   * Android Chrome / iOS Safari cancel->speak race condition.
   */
  function speakChunk(text, token, isFirstOfSession, onDone, onBlocked) {
    if (token !== runToken || isPaused) return;
    if (!hasSpeechApi()) {
      if (els.statusText) els.statusText.textContent = getUi().statusUnsupported;
      pendingTimer = setTimeout(() => stop(), 2200);
      return;
    }

    // Wake up paused synthesis queues on Chromium/WebKit without breaking iOS
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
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

    // Hold strong reference to prevent Android/iOS garbage collection mid-speech
    activeUtterance = utter;

    let finished = false;
    let started = false;

    const finishOnce = () => {
      if (finished) return;
      finished = true;
      clearTimeout(guardTimer);
      guardTimer = null;
      if (activeUtterance === utter) activeUtterance = null;
      if (token !== runToken || isPaused) return;
      if (typeof onDone === "function") onDone();
    };

    // Only apply autoplay-block detection before the session has unlocked.
    // Once unlocked (user tapped Play or first utterance started), give mobile
    // TTS engines plenty of time to transition between Arabic/English chunks.
    if (!sessionUnlocked && isFirstOfSession) {
      guardTimer = setTimeout(() => {
        if (token === runToken && !started && !sessionUnlocked) {
          finished = true;
          cancelSpeechSafely();
          if (typeof onBlocked === "function") onBlocked();
        }
      }, 2400);
    }

    utter.onstart = () => {
      if (token !== runToken) return;
      started = true;
      sessionUnlocked = true;
      clearTimeout(guardTimer);
      guardTimer = null;
      if (els.dock && els.dock.hidden && isActive) {
        els.dock.hidden = false;
        if (window.MotionController) {
          window.MotionController.animatePopupIn(els.dock);
        }
      }
      updateUi();
    };

    utter.onend = () => {
      finishOnce();
    };

    utter.onerror = (evt) => {
      clearTimeout(guardTimer);
      guardTimer = null;
      if (token !== runToken || isPaused) return;
      const err = evt && evt.error;
      if (err === "not-allowed" && !sessionUnlocked) {
        finished = true;
        if (typeof onBlocked === "function") onBlocked();
        return;
      }
      // On canceled/interrupted caused by our own stop/skip, do nothing
      if (err === "canceled" || err === "interrupted") {
        finished = true;
        return;
      }
      // Any other transient mobile TTS hiccup: advance gracefully to next chunk
      finishOnce();
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (e) {
      clearTimeout(guardTimer);
      guardTimer = null;
      if (!sessionUnlocked && typeof onBlocked === "function") {
        onBlocked();
      } else {
        finishOnce();
      }
    }
  }

  function playCurrentChunkQueue(token, onAllDone, onBlocked, isFirstOfSession) {
    if (token !== runToken || isPaused) return;

    if (chunkIdx >= currentChunks.length) {
      if (typeof onAllDone === "function") onAllDone();
      return;
    }

    const text = currentChunks[chunkIdx];
    speakChunk(
      text,
      token,
      isFirstOfSession && chunkIdx === 0,
      () => {
        if (token !== runToken || isPaused) return;
        chunkIdx++;
        // Small breathing pause prevents mobile speech queue dropouts
        pendingTimer = setTimeout(() => {
          playCurrentChunkQueue(token, onAllDone, onBlocked, false);
        }, 140);
      },
      onBlocked
    );
  }

  function readSection(token) {
    if (token !== runToken || isPaused) return;

    if (sectionIdx >= SECTION_ORDER.length) {
      phase = "done";
      clearHighlights();
      updateUi();
      pendingTimer = setTimeout(() => {
        if (token === runToken) stop();
      }, 2400);
      return;
    }

    phase = "reading";
    const key = SECTION_ORDER[sectionIdx];
    highlightSection(key);
    updateUi();

    const script = buildSectionScript(key);
    currentChunks = splitIntoChunks(script);
    chunkIdx = 0;

    if (!currentChunks.length) {
      sectionIdx++;
      readSection(token);
      return;
    }

    playCurrentChunkQueue(
      token,
      () => {
        if (token !== runToken || isPaused) return;
        sectionIdx++;
        pendingTimer = setTimeout(() => {
          readSection(token);
        }, 260);
      },
      () => {
        stop(true);
        showPrompt();
      },
      false
    );
  }

  function startWelcome(token, isAutoAttempt) {
    phase = "welcome";
    sectionIdx = 0;
    currentChunks = splitIntoChunks(getUi().welcomeScript);
    chunkIdx = 0;
    updateUi();

    const proceedToPage = () => {
      if (token !== runToken || isPaused) return;
      sectionIdx = 0;
      pendingTimer = setTimeout(() => {
        readSection(token);
      }, 320);
    };

    const customWelcome =
      window.PORTFOLIO_DATA.voice.customAudio &&
      window.PORTFOLIO_DATA.voice.customAudio[currentLang] &&
      window.PORTFOLIO_DATA.voice.customAudio[currentLang].welcome;

    if (customWelcome) {
      const audio = new Audio(customWelcome);
      audio.playbackRate = RATES[rateIndex];
      activeAudio = audio;
      audio.onended = () => {
        activeAudio = null;
        sessionUnlocked = true;
        proceedToPage();
      };
      audio.onerror = () => {
        activeAudio = null;
        playCurrentChunkQueue(
          token,
          proceedToPage,
          () => {
            stop(true);
            showPrompt();
          },
          isAutoAttempt
        );
      };
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            sessionUnlocked = true;
            if (els.dock && els.dock.hidden && isActive) {
              els.dock.hidden = false;
            }
          })
          .catch(() => {
            activeAudio = null;
            stop(true);
            showPrompt();
          });
      }
      return;
    }

    playCurrentChunkQueue(
      token,
      proceedToPage,
      () => {
        stop(true);
        showPrompt();
      },
      isAutoAttempt
    );
  }

  function start(options = {}) {
    const { isAutoAttempt = false, fromUserGesture = false } = options;
    if (fromUserGesture) {
      sessionUnlocked = true;
    }

    const wasBusy =
      hasSpeechApi() &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending);

    stop(true);
    hidePrompt();

    const token = ++runToken;
    isActive = true;
    isPaused = false;

    if (!isAutoAttempt && els.dock) {
      els.dock.hidden = false;
      if (window.MotionController) {
        window.MotionController.animatePopupIn(els.dock);
      }
    }
    updateUi();

    // Call synchronously on user tap when nothing was playing so iOS Safari
    // preserves the user-gesture unlock for speechSynthesis.
    if (wasBusy) {
      pendingTimer = setTimeout(() => {
        startWelcome(token, isAutoAttempt);
      }, 180);
    } else {
      startWelcome(token, isAutoAttempt);
    }
  }

  function resumeCurrentPosition() {
    const token = ++runToken;
    isPaused = false;
    updateUi();

    const proceedToPage = () => {
      if (token !== runToken || isPaused) return;
      sectionIdx = 0;
      pendingTimer = setTimeout(() => readSection(token), 280);
    };

    if (phase === "welcome") {
      playCurrentChunkQueue(token, proceedToPage, () => stop(true), false);
    } else if (phase === "reading") {
      playCurrentChunkQueue(
        token,
        () => {
          if (token !== runToken || isPaused) return;
          sectionIdx++;
          pendingTimer = setTimeout(() => readSection(token), 260);
        },
        () => stop(true),
        false
      );
    }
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
      // Mobile-safe resume: re-speak current sentence chunk cleanly
      pendingTimer = setTimeout(() => {
        resumeCurrentPosition();
      }, 120);
    } else {
      // Mobile-safe pause: cancel active queue cleanly & remember chunkIdx
      isPaused = true;
      runToken++;
      clearTimers();
      cancelSpeechSafely();
      updateUi();
    }
  }

  function skipNext() {
    if (!isActive) return;
    runToken++;
    clearTimers();
    stopAudio();
    cancelSpeechSafely();

    const token = ++runToken;
    isPaused = false;
    if (phase === "welcome") {
      sectionIdx = 0;
    } else {
      sectionIdx++;
    }
    pendingTimer = setTimeout(() => {
      readSection(token);
    }, 180);
  }

  function cycleRate() {
    rateIndex = (rateIndex + 1) % RATES.length;
    if (activeAudio) {
      activeAudio.playbackRate = RATES[rateIndex];
    }
    updateUi();

    if (isActive && !isPaused && !activeAudio) {
      runToken++;
      clearTimers();
      cancelSpeechSafely();
      pendingTimer = setTimeout(() => {
        resumeCurrentPosition();
      }, 180);
    }
  }

  function stop(silent = false) {
    runToken++;
    clearTimers();
    stopAudio();
    cancelSpeechSafely();
    isActive = false;
    isPaused = false;
    phase = "idle";
    currentChunks = [];
    chunkIdx = 0;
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
      start({ isAutoAttempt: false, fromUserGesture: true });
    }
  }

  function init(initialLang) {
    currentLang = initialLang || "ar";
    cacheElements();
    loadVoices();

    if (
      hasSpeechApi() &&
      typeof window.speechSynthesis.onvoiceschanged !== "undefined"
    ) {
      window.speechSynthesis.onvoiceschanged = () => {
        voicesCache = window.speechSynthesis.getVoices() || [];
      };
    }

    if (els.headerBtn) {
      els.headerBtn.addEventListener("click", () => {
        if (isActive) stop();
        else start({ isAutoAttempt: false, fromUserGesture: true });
      });
    }

    if (els.heroBtn) {
      els.heroBtn.addEventListener("click", () =>
        start({ isAutoAttempt: false, fromUserGesture: true })
      );
    }

    if (els.promptPlay) {
      els.promptPlay.addEventListener("click", () =>
        start({ isAutoAttempt: false, fromUserGesture: true })
      );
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

    // Stop cleanly when leaving page
    window.addEventListener("pagehide", () => stop(true));
    window.addEventListener("beforeunload", () => stop(true));

    updateUi();

    if (window.PORTFOLIO_DATA.voice.autoAttemptOnLoad) {
      pendingTimer = setTimeout(() => {
        if (isActive || userDismissedPrompt) return;
        start({ isAutoAttempt: true, fromUserGesture: false });
      }, 850);
    } else {
      pendingTimer = setTimeout(showPrompt, 600);
    }
  }

  return {
    init,
    setLanguage,
    start,
    stop,
  };
})();
