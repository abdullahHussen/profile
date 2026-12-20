/**
 * ============================================================================
 *  MAIN APP RENDERER & INTERACTION LOGIC
 * ============================================================================
 *  Reads all content from window.PORTFOLIO_DATA (js/data.js) so every text,
 *  link, project, skill, and certificate is easy to update in one place.
 * ============================================================================
 */

(function () {
  const ICONS = {
    phone: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
    whatsapp: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.49 15l-1.29 4.7 4.82-1.26A9.9 9.9 0 1 0 12.04 2Zm5.78 14.07c-.24.67-1.39 1.29-1.92 1.37-.5.07-1.13.1-1.82-.11a16.4 16.4 0 0 1-1.64-.61 12.6 12.6 0 0 1-4.82-4.26c-.36-.49-1.15-1.53-1.15-2.92s.72-2.06.98-2.34c.26-.28.56-.35.75-.35h.54c.17 0 .4-.07.63.48.24.57.82 1.99.89 2.13.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.3.36-.42.49-.14.14-.29.29-.12.57.16.28.73 1.21 1.57 1.96 1.08.96 1.99 1.26 2.27 1.4.28.14.45.12.61-.07.17-.19.7-.82.89-1.1.19-.28.38-.23.63-.14.26.09 1.63.77 1.91.91.28.14.47.21.54.33.07.12.07.68-.17 1.35Z"/></svg>`,
    email: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    facebook: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z"/></svg>`,
    linkedin: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    github: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.97 3.22 9.19 7.69 10.68.56.1.77-.24.77-.54v-1.9c-3.13.68-3.79-1.51-3.79-1.51-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.94.1-.73.39-1.22.71-1.5-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.15a10.7 10.7 0 0 1 5.65 0c2.15-1.45 3.1-1.15 3.1-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.13 5.55.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54a11.26 11.26 0 0 0 7.68-10.68C23.25 5.48 18.27.5 12 .5Z"/></svg>`,
    arrow: `<svg class="icon contact-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    ext: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/></svg>`,
    award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    download: `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`,
  };

  let state = {
    lang: "ar",
    theme: "light",
  };

  let toastTimer = null;
  let lastFocusedBeforeModal = null;

  function safeStorageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2200);
  }

  function copyText(value) {
    const copyMsg = window.PORTFOLIO_DATA[state.lang].contact.copiedLabel;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(value)
        .then(() => showToast(copyMsg))
        .catch(() => fallbackCopy(value, copyMsg));
    } else {
      fallbackCopy(value, copyMsg);
    }
  }

  function fallbackCopy(value, msg) {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(msg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function getContactHref(key) {
    const c = window.PORTFOLIO_DATA.contact;
    switch (key) {
      case "phone":
        return { href: c.phoneTel, external: false };
      case "whatsapp":
        return { href: c.whatsapp, external: true };
      case "email":
        return { href: `mailto:${c.email}`, external: false };
      case "facebook":
        return { href: c.facebook, external: true };
      case "linkedin":
        return { href: c.linkedin, external: true };
      case "github":
        return { href: c.github, external: true };
      default:
        return { href: "#", external: false };
    }
  }

  function renderNav() {
    const d = window.PORTFOLIO_DATA[state.lang].nav;
    const items = [
      { id: "about", label: d.about },
      { id: "experience", label: d.experience },
      { id: "projects", label: d.projects },
      { id: "skills", label: d.skills },
      { id: "certificates", label: d.certificates },
      { id: "contact", label: d.contact },
    ];

    const navHtml = items
      .map((i) => `<a href="#${i.id}" data-nav-link="${i.id}">${escapeHtml(i.label)}</a>`)
      .join("");

    const desktopNav = document.getElementById("desktopNav");
    const mobileNav = document.getElementById("mobileNav");
    if (desktopNav) desktopNav.innerHTML = navHtml;
    if (mobileNav) mobileNav.innerHTML = navHtml;

    const drawerFooter = document.getElementById("mobileDrawerContact");
    if (drawerFooter) {
      const c = window.PORTFOLIO_DATA.contact;
      drawerFooter.innerHTML = `
        <a href="${c.phoneTel}" class="btn btn-primary btn-sm" style="flex:1">${ICONS.phone}<span>${escapeHtml(c.phoneDisplay)}</span></a>
        <a href="${c.whatsapp}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="flex:1">${ICONS.whatsapp}<span>WhatsApp</span></a>
      `;
    }

    // Close mobile menu when clicking a nav link
    if (mobileNav) {
      mobileNav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => closeMobileMenu());
      });
    }
  }

  function renderHero() {
    const d = window.PORTFOLIO_DATA[state.lang];
    const c = window.PORTFOLIO_DATA.contact;

    document.getElementById("brandName").textContent = d.hero.firstName;
    document.getElementById("heroStatus").textContent = d.hero.status;
    document.getElementById("heroGreeting").textContent = d.hero.greeting;
    document.getElementById("heroName").textContent = d.hero.firstName;
    document.getElementById("heroRole").textContent = d.hero.role;
    document.getElementById("heroSummary").textContent = d.hero.summary;

    const callBtn = document.getElementById("heroCallBtn");
    callBtn.href = c.phoneTel;
    document.getElementById("heroCallText").textContent = d.hero.ctaCall;

    const cvBtn = document.getElementById("heroCvBtn");
    cvBtn.href = window.PORTFOLIO_DATA.assets.cvPdf;
    document.getElementById("heroCvText").textContent = d.hero.ctaCv;

    document.getElementById("heroVoiceText").textContent = d.hero.ctaVoice;

    const profileImg = document.getElementById("profileImage");
    profileImg.src = window.PORTFOLIO_DATA.assets.profilePhoto;
    profileImg.alt = d.hero.fullName;

    document.getElementById("portraitCaptionTitle").textContent = d.hero.captionTitle;
    document.getElementById("portraitCaptionMeta").textContent = d.hero.captionMeta;

    const socialOrder = [
      { key: "phone", label: "Phone: " + c.phoneDisplay },
      { key: "whatsapp", label: "WhatsApp" },
      { key: "email", label: "Email: " + c.email },
      { key: "facebook", label: "Facebook" },
      { key: "linkedin", label: "LinkedIn" },
      { key: "github", label: "GitHub" },
    ];

    document.getElementById("heroSocialRow").innerHTML = socialOrder
      .map((item) => {
        const link = getContactHref(item.key);
        const targetAttrs = link.external
          ? `target="_blank" rel="noopener noreferrer"`
          : "";
        return `<a href="${escapeHtml(link.href)}" ${targetAttrs} class="social-chip" data-brand="${item.key}" aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}">${ICONS[item.key]}</a>`;
      })
      .join("");

    document.getElementById("statsStrip").innerHTML = d.stats
      .map(
        (s) => `
          <div class="stat-cell">
            <span class="stat-value">${escapeHtml(s.value)}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>
        `
      )
      .join("");
  }

  function renderAbout() {
    const a = window.PORTFOLIO_DATA[state.lang].about;
    document.getElementById("aboutIndex").textContent = a.index;
    document.getElementById("aboutLabel").textContent = a.label;
    document.getElementById("aboutHeading").textContent = a.heading;
    document.getElementById("aboutParagraphs").innerHTML = a.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("aboutMetaCards").innerHTML = `
      <div class="info-card">
        <span class="info-card-eyebrow">${escapeHtml(a.educationTitle)}</span>
        <h3 class="info-card-title">${escapeHtml(a.educationSchool)}</h3>
        <span class="info-card-meta">${escapeHtml(a.educationPeriod)}</span>
        <p class="info-card-note">${escapeHtml(a.educationNote)}</p>
      </div>
      <div class="info-card">
        <span class="info-card-eyebrow">${escapeHtml(a.focusLabel)}</span>
        <h3 class="info-card-title">${escapeHtml(a.focusValue)}</h3>
        <span class="info-card-meta">${escapeHtml(a.locationLabel)}: ${escapeHtml(a.locationValue)}</span>
      </div>
    `;
  }

  function renderExperience() {
    const e = window.PORTFOLIO_DATA[state.lang].experience;
    document.getElementById("experienceIndex").textContent = e.index;
    document.getElementById("experienceLabel").textContent = e.label;
    document.getElementById("experienceHeading").textContent = e.heading;

    document.getElementById("experienceList").innerHTML = e.items
      .map(
        (item) => `
          <article class="exp-card reveal">
            <div class="exp-top">
              <div>
                <h3 class="exp-role">${escapeHtml(item.role)}</h3>
                <div class="exp-company">
                  <span>${escapeHtml(item.company)}</span>
                  <span class="exp-sep">·</span>
                  <span class="exp-location">${escapeHtml(item.location)}</span>
                </div>
              </div>
              <span class="exp-period">${escapeHtml(item.period)}</span>
            </div>
            <p class="exp-summary">${escapeHtml(item.summary)}</p>
            <ul class="exp-highlights">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div class="exp-footer">
              <span class="exp-issued">${escapeHtml(item.issued)}</span>
              ${
                item.certificateId
                  ? `<button type="button" class="btn btn-secondary btn-sm" data-open-cert="${escapeHtml(item.certificateId)}">${escapeHtml(item.viewCertLabel)}</button>`
                  : ""
              }
            </div>
          </article>
        `
      )
      .join("");
  }

  function buildPhoneWireframe(theme) {
    const barClass =
      theme === "news" ? "accent" : theme === "event" ? "warm" : "green";
    return `
      <div class="phone-mock" aria-hidden="true">
        <div class="phone-notch"></div>
        <div class="mock-bar ${barClass}"></div>
        <div class="mock-bar" style="width:86%"></div>
        <div class="mock-card">
          <div class="mock-bar" style="width:70%"></div>
          <div class="mock-bar" style="width:94%"></div>
          <div class="mock-bar" style="width:48%"></div>
        </div>
      </div>
    `;
  }

  function renderProjects() {
    const p = window.PORTFOLIO_DATA[state.lang].projects;
    document.getElementById("projectsIndex").textContent = p.index;
    document.getElementById("projectsLabel").textContent = p.label;
    document.getElementById("projectsHeading").textContent = p.heading;
    document.getElementById("projectsSubheading").textContent = p.subheading;
    document.getElementById("projectsGithubText").textContent = p.githubCta;
    document.getElementById("projectsGithubCta").href = window.PORTFOLIO_DATA.contact.github;

    document.getElementById("projectsGrid").innerHTML = p.items
      .map(
        (item) => `
          <article class="project-card reveal">
            <div class="project-visual" data-theme="${escapeHtml(item.theme)}">
              <span class="project-visual-num">${escapeHtml(item.number)}</span>
              ${buildPhoneWireframe(item.theme)}
            </div>
            <div class="project-body">
              <span class="project-type">${escapeHtml(item.type)}</span>
              <h3 class="project-title">${escapeHtml(item.title)}</h3>
              <p class="project-desc">${escapeHtml(item.description)}</p>
              <ul class="project-highlights">
                ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
              <div class="tag-list">
                ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
            <div class="project-footer">
              <a href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
                <span>GitHub</span>
                ${ICONS.ext}
              </a>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderSkills() {
    const s = window.PORTFOLIO_DATA[state.lang].skills;
    document.getElementById("skillsIndex").textContent = s.index;
    document.getElementById("skillsLabel").textContent = s.label;
    document.getElementById("skillsHeading").textContent = s.heading;

    document.getElementById("skillsGrid").innerHTML = s.groups
      .map(
        (g) => `
          <div class="skill-group reveal">
            <h3 class="skill-group-title">${escapeHtml(g.title)}</h3>
            <div class="skill-chips">
              ${g.items.map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderCertificates() {
    const c = window.PORTFOLIO_DATA[state.lang].certificates;
    document.getElementById("certificatesIndex").textContent = c.index;
    document.getElementById("certificatesLabel").textContent = c.label;
    document.getElementById("certificatesHeading").textContent = c.heading;

    document.getElementById("certificatesList").innerHTML = c.items
      .map((item) => {
        const thumb = item.image
          ? `
              <button type="button" class="cert-thumb-btn" data-open-cert="${escapeHtml(item.id)}" aria-label="${escapeHtml(c.viewImage)}: ${escapeHtml(item.title)}">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
                <span class="cert-thumb-overlay">${escapeHtml(c.viewImage)}</span>
              </button>
            `
          : `
              <div class="cert-placeholder" aria-hidden="true">
                ${ICONS.award}
                <span>${escapeHtml(item.issuer)}</span>
              </div>
            `;

        const breakdownHtml = item.breakdown
          ? `
              <div class="cert-table-wrap">
                <table class="cert-table">
                  <tbody>
                    ${item.breakdown
                      .map(
                        (row) => `
                          <tr>
                            <td>${escapeHtml(row.course)}</td>
                            <td>${row.hours} ${escapeHtml(c.hoursUnit)}</td>
                          </tr>
                        `
                      )
                      .join("")}
                    <tr>
                      <td>${escapeHtml(c.totalLabel)}</td>
                      <td>${item.totalHours} ${escapeHtml(c.hoursUnit)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            `
          : "";

        return `
          <article class="cert-card reveal">
            ${thumb}
            <div>
              <div class="cert-top">
                <span class="cert-issuer">${escapeHtml(item.issuer)}</span>
                <span class="cert-badge">${escapeHtml(item.badge)}</span>
              </div>
              <h3 class="cert-title">${escapeHtml(item.title)}</h3>
              <span class="cert-date">${escapeHtml(item.date)} · ${escapeHtml(item.issued)}</span>
              <p class="cert-desc">${escapeHtml(item.description)}</p>
              ${breakdownHtml}
              <p class="cert-signer">${escapeHtml(item.signer)}</p>
              <div class="cert-actions">
                ${
                  item.image
                    ? `<button type="button" class="btn btn-secondary btn-sm" data-open-cert="${escapeHtml(item.id)}">${escapeHtml(c.viewImage)}</button>`
                    : ""
                }
                ${
                  item.pdf
                    ? `<a href="${escapeHtml(item.pdf)}" target="_blank" rel="noopener noreferrer" download class="btn btn-ghost btn-sm">${ICONS.download}<span>${escapeHtml(c.downloadPdf)}</span></a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderContact() {
    const c = window.PORTFOLIO_DATA[state.lang].contact;
    document.getElementById("contactIndex").textContent = c.index;
    document.getElementById("contactLabel").textContent = c.label;
    document.getElementById("contactHeading").textContent = c.heading;
    document.getElementById("contactSubheading").textContent = c.subheading;

    document.getElementById("contactGrid").innerHTML = c.cards
      .map((card) => {
        const link = getContactHref(card.key);
        const targetAttrs = link.external
          ? `target="_blank" rel="noopener noreferrer"`
          : "";
        const isArValue = card.key === "facebook" && state.lang === "ar";
        const copyBtn = card.copyable
          ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(card.copyable)}">${escapeHtml(c.copyLabel)}</button>`
          : ICONS.arrow;

        return `
          <div class="contact-card reveal" data-key="${escapeHtml(card.key)}">
            <a href="${escapeHtml(link.href)}" ${targetAttrs} class="contact-card-link">
              <div class="contact-icon-wrap">${ICONS[card.key]}</div>
              <div class="contact-text">
                <span class="contact-label">${escapeHtml(card.label)}</span>
                <span class="contact-value ${isArValue ? "is-ar-text" : ""}">${escapeHtml(card.value)}</span>
                <span class="contact-hint">${escapeHtml(card.hint)}</span>
              </div>
            </a>
            ${copyBtn}
          </div>
        `;
      })
      .join("");
  }

  function renderFooter() {
    const f = window.PORTFOLIO_DATA[state.lang].footer;
    const year = new Date().getFullYear();
    document.getElementById("footerRights").textContent = `© ${year} ${f.rights}`;
    document.getElementById("footerNote").textContent = f.note;
    document.getElementById("backToTopText").textContent = f.backToTop;
  }

  function renderAll() {
    const d = window.PORTFOLIO_DATA[state.lang];
    document.documentElement.setAttribute("lang", state.lang);
    document.documentElement.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
    document.title = d.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", d.meta.description);

    const langBtnText = document.getElementById("langToggleText");
    if (langBtnText) langBtnText.textContent = state.lang === "ar" ? "EN" : "AR";

    renderNav();
    renderHero();
    renderAbout();
    renderExperience();
    renderProjects();
    renderSkills();
    renderCertificates();
    renderContact();
    renderFooter();

    // Bind dynamic handlers for certificate lightbox & copy buttons
    bindDynamicActions();

    // Re-observe newly rendered reveal elements
    if (window.MotionController) {
      window.MotionController.observeReveals();
    }
  }

  function openCertModal(certId) {
    const certs = window.PORTFOLIO_DATA[state.lang].certificates;
    const item = certs.items.find((x) => x.id === certId);
    if (!item || !item.image) return;

    const modal = document.getElementById("certModal");
    const dialog = document.getElementById("certModalDialog");
    document.getElementById("certModalIssuer").textContent = item.issuer;
    document.getElementById("certModalTitle").textContent = item.title;
    const img = document.getElementById("certModalImg");
    img.src = item.image;
    img.alt = item.title;
    document.getElementById("certModalMeta").textContent = `${item.date} · ${item.signer}`;

    const footer = document.getElementById("certModalFooter");
    footer.innerHTML = item.pdf
      ? `<a href="${escapeHtml(item.pdf)}" target="_blank" rel="noopener noreferrer" download class="btn btn-primary btn-sm">${ICONS.download}<span>${escapeHtml(certs.downloadPdf)}</span></a>`
      : `<a href="${escapeHtml(item.image)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${ICONS.ext}<span>${escapeHtml(certs.viewImage)}</span></a>`;

    lastFocusedBeforeModal = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (window.MotionController) {
      window.MotionController.animateModalOpen(dialog);
    }

    document.getElementById("certModalClose").focus();
  }

  function closeCertModal() {
    const modal = document.getElementById("certModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  function bindDynamicActions() {
    document.querySelectorAll("[data-open-cert]").forEach((btn) => {
      btn.addEventListener("click", () => openCertModal(btn.dataset.openCert));
    });

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        copyText(btn.dataset.copy);
      });
    });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0F1115" : "#F7F6F2");
    }
    safeStorageSet("portfolio_theme", theme);
  }

  function toggleMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
  }

  function closeMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;
    btn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  }

  function initActiveNavSpy() {
    const sectionIds = ["about", "experience", "projects", "skills", "certificates", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll("[data-nav-link]").forEach((a) => {
              a.classList.toggle("is-active", a.dataset.navLink === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((s) => obs.observe(s));
  }

  function init() {
    const savedLang = safeStorageGet("portfolio_lang");
    const savedTheme = safeStorageGet("portfolio_theme");

    state.lang =
      savedLang === "en" || savedLang === "ar"
        ? savedLang
        : window.PORTFOLIO_DATA.defaultLang || "ar";

    state.theme =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme
        : window.PORTFOLIO_DATA.defaultTheme || "light";

    applyTheme(state.theme);
    renderAll();

    // Language switch
    document.getElementById("langToggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      safeStorageSet("portfolio_lang", state.lang);
      renderAll();
      if (window.VoiceNarrator) {
        window.VoiceNarrator.setLanguage(state.lang);
      }
    });

    // Theme switch
    document.getElementById("themeToggle").addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    // Mobile drawer
    document.getElementById("mobileMenuBtn").addEventListener("click", toggleMobileMenu);

    // Modal close events
    document.getElementById("certModalClose").addEventListener("click", closeCertModal);
    document.getElementById("certModal").addEventListener("click", (e) => {
      if (e.target.id === "certModal") closeCertModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCertModal();
        closeMobileMenu();
      }
    });

    initActiveNavSpy();

    if (window.MotionController) {
      window.MotionController.init();
    }

    if (window.VoiceNarrator) {
      window.VoiceNarrator.init(state.lang);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
