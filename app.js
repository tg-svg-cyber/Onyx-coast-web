/**
 * ============================================================================
 *  STUDIO APP.JS — INTERACTIVE HERO STAGE, RETENTION PILLARS & CLIENT INTAKE
 * ============================================================================
 */

(function initStudioSite() {
  const cfg = window.STUDIO_CONFIG;
  if (!cfg) {
    console.error("STUDIO_CONFIG missing! Make sure config.js loads before app.js.");
    return;
  }

  const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  // Safe URL sanitizer for config-driven links (blocks javascript:/data: protocols)
  const safeHref = (rawUrl, fallback = "#") => {
    if (typeof rawUrl !== "string") return fallback;
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.startsWith("//")) return fallback;
    if (trimmed.startsWith("#")) return trimmed;
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (["https:", "http:", "mailto:", "tel:", "sms:"].includes(parsed.protocol)) {
        return trimmed;
      }
    } catch {
      return fallback;
    }
    return fallback;
  };

  // Pure DOM SVG icon builder (zero innerHTML sinks -> Trusted Types compatible)
  const SVG_NS = "http://www.w3.org/2000/svg";
  const ICON_SHAPES = {
    sparkles: [["path", { d: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" }]],
    scissors: [
      ["circle", { cx: "6", cy: "6", r: "3" }],
      ["circle", { cx: "6", cy: "18", r: "3" }],
      ["line", { x1: "20", y1: "4", x2: "8.12", y2: "15.88" }],
      ["line", { x1: "14.47", y1: "14.48", x2: "20", y2: "20" }],
      ["line", { x1: "8.12", y1: "8.12", x2: "12", y2: "12" }],
    ],
    wrench: [["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }]],
    layers: [
      ["polygon", { points: "12 2 2 7 12 12 22 7 12 2" }],
      ["polyline", { points: "2 17 12 22 22 17" }],
      ["polyline", { points: "2 12 12 17 22 12" }],
    ],
    refresh: [
      ["polyline", { points: "23 4 23 10 17 10" }],
      ["path", { d: "M20.49 15a9 9 0 1 1-2.12-9.36L23 10" }],
    ],
    shield: [
      ["path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }],
      ["path", { d: "M9 12l2 2 4-4" }],
    ],
    globe: [
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["line", { x1: "2", y1: "12", x2: "22", y2: "12" }],
      ["path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }],
    ],
    unlock: [
      ["rect", { x: "3", y: "11", width: "18", height: "11", rx: "2", ry: "2" }],
      ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1" }],
    ],
  };

  const createIconSvg = (name, fallbackName = "sparkles") => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("aria-hidden", "true");
    const shapes = ICON_SHAPES[name] || ICON_SHAPES[fallbackName] || ICON_SHAPES.sparkles;
    shapes.forEach(([tag, attrs]) => {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.append(node);
    });
    return svg;
  };

  // --- 1. THEME TOKENS & METADATA ---
  const root = document.documentElement;
  if (cfg.theme) {
    if (cfg.theme.brandColor) root.style.setProperty("--brand", cfg.theme.brandColor);
    if (cfg.theme.brandDark) root.style.setProperty("--brand-dark", cfg.theme.brandDark);
    if (cfg.theme.brandText) root.style.setProperty("--brand-text", cfg.theme.brandText);
    if (cfg.theme.brandSoft) root.style.setProperty("--brand-soft", cfg.theme.brandSoft);
  }

  document.title = `${cfg.studioName} | Custom Websites for Local Service Businesses Nationwide`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", `${cfg.studioName} — ${cfg.tagline}`);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${cfg.studioName} | Custom Websites for Local Service Businesses Nationwide`);

  // --- 2. HEADER, HERO, STATS, FOUNDER & FOOTER ---
  document.getElementById("nav-studio-name").textContent = cfg.studioName;
  document.getElementById("hero-badge").textContent = cfg.hero.badge;
  document.getElementById("hero-headline-lead").textContent = cfg.hero.headlineLead;
  document.getElementById("hero-headline-accent").textContent = cfg.hero.headlineAccent;
  document.getElementById("hero-subheadline").textContent = cfg.hero.subheadline;
  document.getElementById("hero-primary-cta").textContent = cfg.hero.primaryCta;
  document.getElementById("hero-secondary-cta").textContent = cfg.hero.secondaryCta;

  const statsEl = document.getElementById("hero-stats");
  (cfg.hero.stats || []).forEach((s) => {
    const wrap = createEl("div");
    wrap.append(createEl("dt", "", s.label), createEl("dd", "", s.value));
    statsEl.append(wrap);
  });

  document.getElementById("founder-bio").textContent = cfg.founderBio;
  document.getElementById("founder-name").textContent = `${cfg.founderName} (${cfg.founderRole})`;
  const founderCapacityEl = document.getElementById("founder-capacity");
  if (founderCapacityEl && cfg.capacityDisplay) founderCapacityEl.textContent = cfg.capacityDisplay;
  const availabilityNoteEl = document.getElementById("availability-note");
  const availabilityBannerEl = document.getElementById("availability-banner");
  if (availabilityNoteEl && cfg.availabilityNote) {
    availabilityNoteEl.textContent = cfg.availabilityNote;
  } else if (availabilityBannerEl) {
    availabilityBannerEl.hidden = true;
  }
  document.getElementById("founder-location").textContent = cfg.location;
  document.getElementById("contact-response-time").textContent = cfg.responseTime;

  const emailLink = document.getElementById("contact-email-link");
  emailLink.textContent = cfg.email;
  emailLink.href = `mailto:${cfg.email}`;

  const directEmailBtn = document.getElementById("direct-email-btn");
  directEmailBtn.href = `mailto:${cfg.email}?subject=${encodeURIComponent(`Website Inquiry — ${cfg.studioName}`)}`;

  const igLink = document.getElementById("contact-ig-link");
  const directIgBtn = document.getElementById("direct-ig-btn");
  const footerIgLink = document.getElementById("footer-ig-link");
  if (cfg.instagramHandle && cfg.instagramUrl) {
    const safeIgUrl = safeHref(cfg.instagramUrl);
    igLink.textContent = cfg.instagramHandle;
    igLink.href = safeIgUrl;
    directIgBtn.href = safeIgUrl;
    footerIgLink.textContent = `Instagram (${cfg.instagramHandle})`;
    footerIgLink.href = safeIgUrl;
  } else {
    document.getElementById("contact-ig-row").hidden = true;
    directIgBtn.hidden = true;
    footerIgLink.parentElement.hidden = true;
  }

  if (cfg.phoneDisplay && cfg.phoneDigits) {
    const phoneRow = document.getElementById("contact-phone-row");
    const phoneLink = document.getElementById("contact-phone-link");
    phoneLink.textContent = cfg.phoneDisplay;
    phoneLink.href = `tel:+${cfg.phoneDigits}`;
    phoneRow.hidden = false;
  }

  document.getElementById("footer-studio-name").textContent = cfg.studioName;
  document.getElementById("footer-location").textContent = cfg.footerLocation || cfg.location;
  document.getElementById("footer-year").textContent = new Date().getFullYear();
  document.getElementById("footer-copyright").textContent = cfg.studioName;
  document.getElementById("footer-founder").textContent = cfg.founderName;

  // --- 3. INTERACTIVE HERO NICHE TABS & LIVE PHONE MOCKUP ---
  const tablist = document.querySelector(".niche-tablist");
  const tabs = [...document.querySelectorAll('.niche-tablist [role="tab"]')];
  const phoneFrame = document.getElementById("phone-frame");
  const phoneUrl = document.getElementById("phone-url");
  const NICHE_URLS = {
    detailing: "https://cinderandgloss.com",
    barber: "https://crownlinecuts.com",
    parts: "https://palmcoastautoparts.com",
  };

  const activateTab = (targetTab, { moveFocus = false } = {}) => {
    const niche = targetTab.dataset.niche;
    tabs.forEach((tab) => {
      const isSelected = tab === targetTab;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      const panel = document.getElementById(`panel-${tab.dataset.niche}`);
      if (panel) {
        if (isSelected) panel.removeAttribute("hidden");
        else panel.setAttribute("hidden", "until-found");
      }
    });
    if (phoneFrame) phoneFrame.dataset.theme = niche;
    if (phoneUrl && NICHE_URLS[niche]) phoneUrl.textContent = NICHE_URLS[niche];
    if (moveFocus) targetTab.focus();
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab));
  });

  // Accessible ArrowLeft / ArrowRight / Home / End keyboard navigation (selection follows focus)
  if (tablist) {
    tablist.addEventListener("keydown", (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = null;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activateTab(tabs[nextIdx], { moveFocus: true });
      }
    });
  }

  // Sync tab state if browser Find-in-Page reveals a hidden="until-found" panel
  document.querySelectorAll(".phone-panel").forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const tabId = panel.getAttribute("aria-labelledby");
      const matchTab = tabId && document.getElementById(tabId);
      if (matchTab) activateTab(matchTab);
    });
  });

  // Live interactive option chips inside each mini-site preview
  document.querySelectorAll(".mock-chips").forEach((group) => {
    const niche = group.dataset.mockGroup;
    const priceEl = document.getElementById(`mock-price-${niche}`);
    const noteEl = document.getElementById(`mock-note-${niche}`);
    const chips = [...group.querySelectorAll(".mock-chip")];
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        if (priceEl) priceEl.textContent = chip.dataset.price;
        if (noteEl) noteEl.textContent = chip.dataset.note;
      });
    });
  });

  // --- 4. RENDER BEFORE VS. AFTER COMPARISON ---
  if (cfg.comparison) {
    document.getElementById("compare-before-title").textContent = cfg.comparison.beforeTitle;
    document.getElementById("compare-after-title").textContent = cfg.comparison.afterTitle;

    const beforeList = document.getElementById("compare-before-list");
    cfg.comparison.beforePoints.forEach((pt) => {
      const li = createEl("li");
      const m = createEl("span", "compare-marker-bad", "×");
      m.setAttribute("aria-hidden", "true");
      li.append(m, createEl("span", "", pt));
      beforeList.append(li);
    });

    const afterList = document.getElementById("compare-after-list");
    cfg.comparison.afterPoints.forEach((pt) => {
      const li = createEl("li");
      const m = createEl("span", "compare-marker-good", "✓");
      m.setAttribute("aria-hidden", "true");
      li.append(m, createEl("span", "", pt));
      afterList.append(li);
    });
  }

  // --- 5. RENDER INDUSTRIES GRID ---
  const industriesGrid = document.getElementById("industries-grid");
  cfg.industries.forEach((ind) => {
    const card = createEl("article", "industry-card reveal");

    const topRow = createEl("div", "card-top-row");
    const badge = createEl("div", "icon-badge");
    badge.append(createIconSvg(ind.icon, "sparkles"));
    topRow.append(badge, createEl("span", "industry-tag", ind.tag));

    card.append(topRow, createEl("h3", "", ind.title), createEl("p", "", ind.description));

    const ul = createEl("ul", "feature-list");
    ul.setAttribute("role", "list");
    ind.highlights.forEach((h) => {
      const li = createEl("li");
      const check = createEl("span", "feature-check", "✓");
      check.setAttribute("aria-hidden", "true");
      li.append(check, createEl("span", "", h));
      ul.append(li);
    });
    card.append(ul);
    industriesGrid.append(card);
  });

  // --- 6. RENDER FEATURED CREDIBILITY DEMO & ADAPT EXAMPLES ---
  const demo = cfg.featuredDemo;
  const demoImg = document.getElementById("demo-img");
  demoImg.src = demo.image;
  demoImg.alt = demo.imageAlt;
  document.getElementById("demo-badge").textContent = demo.badge;
  document.getElementById("demo-title").textContent = demo.title;
  document.getElementById("demo-subtitle").textContent = demo.subtitle;

  const demoFeaturesEl = document.getElementById("demo-features");
  demo.features.forEach((feat) => {
    const li = createEl("li");
    const check = createEl("span", "feature-check", "✓");
    check.setAttribute("aria-hidden", "true");
    li.append(check, createEl("span", "", feat));
    demoFeaturesEl.append(li);
  });

  const demoLiveLink = document.getElementById("demo-live-link");
  const demoImgLink = document.getElementById("demo-img-link");
  const mockDetailingLink = document.getElementById("mock-detailing-demo-link");
  const demoLinkNote = document.getElementById("demo-link-note");
  if (cfg.cinderDemoUrl && cfg.cinderDemoUrl !== "#") {
    const safeDemoUrl = safeHref(cfg.cinderDemoUrl);
    demoLiveLink.href = safeDemoUrl;
    if (demoImgLink) demoImgLink.href = safeDemoUrl;
    if (mockDetailingLink) mockDetailingLink.href = safeDemoUrl;
  } else {
    demoLiveLink.href = "#request";
    demoLiveLink.removeAttribute("target");
    demoLiveLink.removeAttribute("rel");
    if (demoImgLink) {
      demoImgLink.href = "#request";
      demoImgLink.removeAttribute("target");
      demoImgLink.removeAttribute("rel");
    }
    if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
      demoLinkNote.hidden = false;
      demoLinkNote.textContent = "Local tip: paste your live Cinder & Gloss GitHub Pages link into config.js (cinderDemoUrl) so this button opens your live demo directly.";
    }
  }

  const adaptGrid = document.getElementById("adapt-grid");
  cfg.adaptExamples.forEach((ex) => {
    const card = createEl("article", "adapt-card reveal");
    if (ex.tag) card.append(createEl("span", "adapt-tag", ex.tag));
    card.append(createEl("h4", "", ex.niche), createEl("p", "", ex.whatWeBuild));
    adaptGrid.append(card);
  });

  // --- 7. RENDER PRICING CARDS ---
  const pricingGrid = document.getElementById("pricing-grid");
  cfg.plans.forEach((plan) => {
    const card = createEl("article", `price-card reveal${plan.featured ? " is-featured" : ""}`);
    card.append(createEl("span", "price-badge", plan.badge));
    card.append(createEl("h3", "", plan.name));

    const priceRow = createEl("div", "price-row");
    priceRow.append(
      createEl("span", "price-amount", plan.price),
      createEl("span", "price-period", plan.period)
    );
    card.append(priceRow);
    card.append(createEl("p", "price-note", plan.note));
    card.append(createEl("p", "price-summary", plan.summary));

    const ul = createEl("ul", "feature-list");
    ul.setAttribute("role", "list");
    plan.features.forEach((feat) => {
      const li = createEl("li");
      const check = createEl("span", "feature-check", "✓");
      check.setAttribute("aria-hidden", "true");
      li.append(check, createEl("span", "", feat));
      ul.append(li);
    });
    card.append(ul);

    const btn = createEl(
      "button",
      `btn ${plan.featured ? "btn-primary" : "btn-outline"} btn-block`,
      plan.cta
    );
    btn.type = "button";
    btn.addEventListener("click", () => {
      const targetRadio = document.getElementById(`plan-${plan.id}`);
      if (targetRadio) targetRadio.checked = true;
      document.getElementById("request").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("client-name")?.focus(), 450);
    });
    card.append(btn);
    pricingGrid.append(card);
  });

  // --- 8. RENDER ONGOING CARE / RETENTION PILLARS & PROCESS ---
  const retentionGrid = document.getElementById("retention-grid");
  (cfg.retentionPillars || []).forEach((item) => {
    const card = createEl("article", "retention-card reveal");
    const iconBox = createEl("div", "icon-badge");
    iconBox.append(createIconSvg(item.icon, "shield"));
    const textWrap = createEl("div");
    textWrap.append(createEl("h3", "", item.title), createEl("p", "", item.detail));
    card.append(iconBox, textWrap);
    retentionGrid.append(card);
  });

  const processGrid = document.getElementById("process-grid");
  cfg.processSteps.forEach((s) => {
    const li = createEl("li", "process-card");
    li.append(
      createEl("span", "process-num", s.step),
      createEl("h3", "", s.title),
      createEl("p", "", s.detail)
    );
    processGrid.append(li);
  });

  // --- 9. RENDER FAQ ACCORDION ---
  const faqList = document.getElementById("faq-list");
  cfg.faqs.forEach((item, idx) => {
    const details = document.createElement("details");
    if (idx === 0) details.open = true;
    details.append(
      createEl("summary", "", item.question),
      createEl("p", "faq-answer", item.answer)
    );
    faqList.append(details);
  });

  // --- 10. SUBTLE SCROLL REVEAL (Progressive & Respects Reduced Motion) ---
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");
    const revealEls = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  }

  // --- 11. ACCESSIBLE POST-INTERACTION VALIDATION ---
  const form = document.getElementById("intake-form");
  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyFields = new WeakSet();

  const srAnnouncer = createEl("div", "visually-hidden");
  srAnnouncer.setAttribute("aria-live", "polite");
  document.body.append(srAnnouncer);

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const syncFieldAria = (el, { forceShow = false, announce = false } = {}) => {
    if (!el.matches?.("input, textarea") || el.type === "radio" || el.type === "checkbox") return;
    const isInvalid = !el.validity.valid;
    const shouldFlag = forceShow
      ? isInvalid
      : el.classList.contains("user-invalid-fallback")
        ? isInvalid
        : supportsUserInvalid
          ? el.matches(":user-invalid")
          : dirtyFields.has(el) && isInvalid;

    if (forceShow || !supportsUserInvalid || el.classList.contains("user-invalid-fallback")) {
      el.classList.toggle("user-invalid-fallback", shouldFlag);
    }

    el.setAttribute("aria-invalid", shouldFlag ? "true" : "false");
    linkError(el, shouldFlag);

    if (shouldFlag && announce && el.dataset.error) {
      const errNode = document.getElementById(el.dataset.error);
      if (errNode) srAnnouncer.textContent = errNode.textContent.trim();
    }
  };

  form.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]), textarea').forEach((el) => {
    el.setAttribute("aria-invalid", "false");
  });

  form.addEventListener("blur", (e) => {
    if (e.target.value) dirtyFields.add(e.target);
    syncFieldAria(e.target, { announce: true });
  }, true);

  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") {
      syncFieldAria(e.target);
    }
  });

  // --- 12. FORM SUBMISSION (Web3Forms OR Instant Email Fallback Dialog) ---
  const submitBtn = document.getElementById("submit-request-btn");
  const formStatus = document.getElementById("form-status");
  const dialog = document.getElementById("request-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogMsg = document.getElementById("dialog-message");
  const dialogRecap = document.getElementById("dialog-recap");
  const dialogMailtoLink = document.getElementById("dialog-mailto-link");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const fields = [...form.querySelectorAll('input:not([type="radio"]):not([type="checkbox"]), textarea')];
    let firstInvalid = null;
    fields.forEach((field) => {
      if (!field.validity.valid) {
        dirtyFields.add(field);
        syncFieldAria(field, { forceShow: true });
        if (!firstInvalid) firstInvalid = field;
      } else {
        syncFieldAria(field);
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      formStatus.textContent = "Please complete the highlighted fields above.";
      formStatus.classList.add("is-error");
      return;
    }

    const botcheckInput = form.querySelector('input[name="botcheck"]');
    const isBot = Boolean(botcheckInput && botcheckInput.checked);

    const selectedPlan = document.querySelector('input[name="planChoice"]:checked')?.value || "Free Demo Preview First";
    const name = document.getElementById("client-name").value.trim();
    const businessName = document.getElementById("business-name").value.trim();
    const industry = document.getElementById("business-type").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const phoneOrIg = document.getElementById("client-phone").value.trim() || "Not provided";
    const city = document.getElementById("client-city").value.trim() || "Not provided";
    const notes = document.getElementById("project-notes").value.trim();

    // Silently discard automated honeypot submissions without calling Web3Forms
    if (isBot) {
      dialogTitle.textContent = "Project Request Sent!";
      dialogMsg.textContent = `Thanks, ${name}! Your request has been received.`;
      dialogRecap.textContent = "";
      dialogMailtoLink.hidden = true;
      dialog.showModal();
      form.reset();
      return;
    }

    const recapText = [
      `Plan Interest: ${selectedPlan}`,
      `Business: ${businessName} (${industry})`,
      `Contact: ${name} • ${email}`,
      `Phone / IG: ${phoneOrIg}`,
      `Area: ${city}`,
      `Project Notes: ${notes}`,
    ].join("\n");

    const mailtoHref = `mailto:${cfg.email}?subject=${encodeURIComponent(
      `New Website Request: ${businessName} (${selectedPlan})`
    )}&body=${encodeURIComponent(recapText)}`;

    dialogRecap.textContent = recapText;
    dialogMailtoLink.href = mailtoHref;

    if (!cfg.web3formsKey || cfg.web3formsKey === "DEMO_MODE") {
      dialogTitle.textContent = "Almost Sent — Tap Email Below!";
      dialogMsg.textContent = `Your request summary is ready for ${cfg.founderName}. Tap "Send via Email App" below to send it directly to ${cfg.email}—I usually reply within 24 hours.`;
      dialogMailtoLink.hidden = false;
      dialog.showModal();
      return;
    }

    submitBtn.disabled = true;
    const origText = submitBtn.textContent;
    submitBtn.textContent = "Sending Request...";

    try {
      const payload = {
        access_key: cfg.web3formsKey,
        botcheck: isBot,
        subject: `New Studio Lead: ${businessName} (${selectedPlan})`,
        from_name: cfg.studioName,
        replyto: email,
        plan: selectedPlan,
        name,
        business_name: businessName,
        industry,
        email,
        phone_or_ig: phoneOrIg,
        city,
        project_details: notes,
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Submit failed");

      dialogTitle.textContent = "Project Request Sent!";
      dialogMsg.textContent = `Thanks, ${name}! ${cfg.founderName} received your details for ${businessName} and will reply to ${email} within 24 hours.`;
      dialogMailtoLink.hidden = true;
      dialog.showModal();
      form.reset();
    } catch {
      formStatus.textContent = `Could not send automatically—email ${cfg.email} directly or DM me on Instagram!`;
      formStatus.classList.add("is-error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = origText;
    }
  });
})();
