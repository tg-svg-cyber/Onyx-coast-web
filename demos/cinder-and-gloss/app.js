/**
 * ============================================================================
 *  APP.JS — THE ENGINE (DOM Rendering, Live Calculator, Validation & Fetch)
 * ============================================================================
 *  You generally NEVER need to edit this file when cloning for a new client.
 *  It reads everything from `window.SITE_CONFIG` (in config.js) and builds the
 *  entire page automatically.
 * ============================================================================
 */

"use strict";

(function initSite() {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("SITE_CONFIG missing! Make sure config.js loads before app.js.");
    return;
  }

  const UNSAFE_CHARS_RE = /[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g;
  const UNSAFE_MULTILINE_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/g;

  const cleanSingleLine = (val, maxLen = 254) =>
    String(val ?? "").replace(UNSAFE_CHARS_RE, " ").trim().slice(0, maxLen);

  const cleanMultiline = (val, maxLen = 1500) =>
    String(val ?? "").replace(/\r\n?/g, "\n").replace(UNSAFE_MULTILINE_RE, "").trim().slice(0, maxLen);

  const cleanDigits = (val) => String(val ?? "").replace(/\D/g, "").slice(0, 15);

  const safeCssColor = (val) => {
    if (typeof val !== "string") return "";
    const trimmed = val.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(trimmed)) return trimmed;
    if (/^(?:rgba?|hsla?)\(\s*[0-9.,%\s/+-]{3,48}\)$/.test(trimmed)) return trimmed;
    return "";
  };

  // --- Helper: clean DOM creation (safer than raw innerHTML!) ---
  const createEl = (tag, className, text) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text ?? "";
    return el;
  };

  // Safe URL sanitizer for config-driven links (blocks javascript:/data:/control-char/protocol-relative bypasses)
  const safeHref = (
    rawUrl,
    fallback = "#quote",
    allowedProtocols = ["https:", "http:", "mailto:", "tel:", "sms:"]
  ) => {
    if (typeof rawUrl !== "string") return fallback;
    const trimmed = rawUrl.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.includes("\\")) return fallback;
    if (/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]/.test(trimmed)) return fallback;
    if (trimmed.startsWith("#")) {
      return /^#[A-Za-z0-9_-]+$/.test(trimmed) ? trimmed : fallback;
    }
    try {
      const parsed = new URL(trimmed, window.location.href);
      if (allowedProtocols.includes(parsed.protocol)) {
        return trimmed;
      }
    } catch {
      return fallback;
    }
    return fallback;
  };

  const safeAssetSrc = (rawSrc) => safeHref(rawSrc, "", ["https:", "http:"]);

  const formatMoney = (amount) => `$${Number(amount).toLocaleString("en-US")}`;

  const formatDuration = (minutes) => {
    if (minutes < 60) return `~${minutes} mins`;
    const hours = (minutes / 60).toFixed(1).replace(/\.0$/, "");
    return `~${hours} hrs`;
  };

  // --- 0. OPTIONAL CONCEPT DEMO DISCLAIMER BANNER ---
  const demoBar = document.getElementById("demo-disclaimer-bar");
  if (demoBar && cfg.demoBanner && cfg.demoBanner.enabled) {
    setText("demo-disclaimer-badge", cfg.demoBanner.badge || "Concept Demo");
    setText("demo-disclaimer-text", cfg.demoBanner.text || "");
    const demoLink = document.getElementById("demo-disclaimer-link");
    const safeDemoLinkUrl =
      cfg.demoBanner.linkLabel && cfg.demoBanner.linkUrl
        ? safeHref(cfg.demoBanner.linkUrl, "", ["https:", "http:"])
        : "";
    if (demoLink && safeDemoLinkUrl) {
      demoLink.textContent = cfg.demoBanner.linkLabel;
      demoLink.href = safeDemoLinkUrl;
      demoLink.hidden = false;
    } else if (demoLink) {
      demoLink.hidden = true;
    }
    demoBar.hidden = false;
  }

  // --- 1. APPLY THEME CSS VARIABLES & PAGE METADATA ---
  const root = document.documentElement;
  if (cfg.theme) {
    const brandColor = safeCssColor(cfg.theme.brandColor);
    const brandDark = safeCssColor(cfg.theme.brandDark);
    const brandText = safeCssColor(cfg.theme.brandText);
    const brandSoft = safeCssColor(cfg.theme.brandSoft);
    if (brandColor) root.style.setProperty("--brand", brandColor);
    if (brandDark) root.style.setProperty("--brand-dark", brandDark);
    if (brandText) root.style.setProperty("--brand-text", brandText);
    if (brandSoft) root.style.setProperty("--brand-soft", brandSoft);
  }

  document.title = `${cfg.businessName} | Instant Quote & Booking`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", `${cfg.businessName} in ${cfg.city}. ${cfg.tagline}`);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", `${cfg.businessName} | Instant Quote & Booking`);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", `${cfg.tagline} — Serving ${cfg.city}.`);

  // --- 2. POPULATE HEADER, HERO & FOOTER TEXT ---
  const sanitizedPhoneDigits = cleanDigits(cfg.phoneDigits);
  const telHref = sanitizedPhoneDigits
    ? safeHref(`tel:+${sanitizedPhoneDigits}`, "#quote", ["tel:"])
    : "#quote";
  setText("nav-brand-name", cfg.shortName || cfg.businessName);
  setText("nav-phone-text", cfg.phoneDisplay);
  const navPhoneLink = document.getElementById("nav-phone-link");
  if (navPhoneLink) navPhoneLink.href = telHref;
  const mobileCallBtn = document.getElementById("mobile-call-btn");
  if (mobileCallBtn) mobileCallBtn.href = telHref;

  setText("hero-badge", cfg.hero.badge);
  setText("hero-headline", cfg.hero.headline);
  setText("hero-subheadline", cfg.hero.subheadline);
  setText("hero-primary-cta", cfg.hero.primaryCta);
  const heroSecondaryCta = document.getElementById("hero-secondary-cta");
  if (heroSecondaryCta) {
    heroSecondaryCta.textContent = `${cfg.hero.secondaryCta} • ${cfg.phoneDisplay}`;
    heroSecondaryCta.href = telHref;
  }
  setText("hero-city", cfg.city);
  setText("hero-hours", cfg.hours);

  const heroImg = document.getElementById("hero-img");
  const safeHeroImgSrc = cfg.hero.image ? safeAssetSrc(cfg.hero.image) : "";
  if (heroImg && safeHeroImgSrc) {
    heroImg.src = safeHeroImgSrc;
    heroImg.alt = cfg.hero.imageAlt || "";
  } else if (heroImg) {
    heroImg.hidden = true;
  }

  // Quote section copy
  const qs = cfg.quoteSection;
  setText("quote-eyebrow", qs.eyebrow);
  setText("quote-heading", qs.title);
  setText("quote-subtitle", qs.subtitle);
  setText("size-step-legend", qs.sizeStepLabel);
  setText("package-step-legend", qs.packageStepLabel);
  setText("addons-step-legend", qs.addonsStepLabel);
  setText("contact-step-legend", qs.contactStepLabel);

  const addrLabel = document.getElementById("address-field-label");
  if (addrLabel) {
    addrLabel.textContent = `${qs.addressLabel} `;
    const reqStar = createEl("span", "req", "*");
    reqStar.setAttribute("aria-hidden", "true");
    addrLabel.append(reqStar);
  }

  const addrInput = document.getElementById("customer-address");
  if (addrInput) addrInput.placeholder = qs.addressPlaceholder;
  const notesInput = document.getElementById("customer-notes");
  if (notesInput) notesInput.placeholder = qs.notesPlaceholder;

  // Footer
  setText("footer-brand-name", cfg.businessName);
  setText("footer-note", cfg.footerNote);
  setText("footer-areas", cfg.serviceAreas.join(" • "));
  const footerPhone = document.getElementById("footer-phone");
  if (footerPhone) {
    footerPhone.textContent = cfg.phoneDisplay;
    footerPhone.href = telHref;
  }
  const cleanBizEmail = cleanSingleLine(cfg.email, 254).replace(/\s+/g, "");
  const footerEmail = document.getElementById("footer-email");
  if (footerEmail && cleanBizEmail) {
    footerEmail.textContent = cleanBizEmail;
    footerEmail.href = safeHref(`mailto:${cleanBizEmail}`, "#quote", ["mailto:"]);
  }
  const safeBizIgUrl =
    cfg.instagramHandle && cfg.instagramUrl
      ? safeHref(cfg.instagramUrl, "", ["https:", "http:"])
      : "";
  if (safeBizIgUrl) {
    const igItem = document.getElementById("footer-instagram-item");
    const igLink = document.getElementById("footer-instagram");
    if (igLink && igItem) {
      igLink.textContent = `Instagram: ${cfg.instagramHandle}`;
      igLink.href = safeBizIgUrl;
      igItem.hidden = false;
    }
  }
  setText("footer-hours", cfg.hours);
  setText("footer-year", String(new Date().getFullYear()));
  setText("footer-copyright-name", cfg.businessName);

  // --- 3. RENDER TRUST BAR (pure DOM SVG creation — zero innerHTML sinks) ---
  const SVG_NS = "http://www.w3.org/2000/svg";
  const TRUST_ICON_SHAPES = {
    shield: [["path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }]],
    sparkles: [["path", { d: "M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" }]],
    clock: [
      ["circle", { cx: "12", cy: "12", r: "10" }],
      ["path", { d: "M12 6v6l4 2" }],
    ],
    star: [["polygon", { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" }]],
  };

  const createTrustIconSvg = (name) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("aria-hidden", "true");
    const shapes = TRUST_ICON_SHAPES[name] || TRUST_ICON_SHAPES.star;
    shapes.forEach(([tag, attrs]) => {
      const node = document.createElementNS(SVG_NS, tag);
      Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
      svg.append(node);
    });
    return svg;
  };

  const trustGrid = document.getElementById("trust-grid");
  cfg.trustPoints.forEach((item) => {
    const li = createEl("li", "trust-item");
    const iconBox = createEl("div", "trust-icon");
    iconBox.append(createTrustIconSvg(item.icon));
    const textWrap = createEl("div");
    textWrap.append(
      createEl("p", "trust-title", item.title),
      createEl("p", "trust-detail", item.detail)
    );
    li.append(iconBox, textWrap);
    trustGrid.append(li);
  });

  // --- 4. RENDER SERVICE CARDS ---
  const servicesGrid = document.getElementById("services-grid");
  cfg.packages.forEach((pkg) => {
    const card = createEl("article", `service-card${pkg.featured ? " is-featured" : ""}`);

    if (pkg.badge) {
      card.append(createEl("span", "service-badge", pkg.badge));
    }

    card.append(createEl("h3", "", pkg.name));

    const priceRow = createEl("div", "service-price-row");
    priceRow.append(
      createEl("span", "service-price", formatMoney(pkg.basePrice)),
      createEl("span", "service-from", `starting • ${formatDuration(pkg.minutes)}`)
    );
    card.append(priceRow);
    card.append(createEl("p", "service-summary", pkg.summary));

    const ul = createEl("ul", "feature-list");
    ul.setAttribute("role", "list");
    pkg.features.forEach((feat) => {
      const li = createEl("li");
      const check = createEl("span", "feature-check", "✓");
      check.setAttribute("aria-hidden", "true");
      li.append(check, createEl("span", "", feat));
      ul.append(li);
    });
    card.append(ul);

    // Clicking "Select Package" pre-selects it in the calculator and scrolls smoothly
    const selectBtn = createEl(
      "button",
      `btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-block`,
      `Quote ${pkg.name}`
    );
    selectBtn.type = "button";
    selectBtn.addEventListener("click", () => {
      const radio = document.getElementById(`pkg-${pkg.id}`);
      if (radio) {
        radio.checked = true;
        updateQuote();
      }
      document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
    });
    card.append(selectBtn);

    servicesGrid.append(card);
  });

  // --- 5. BUILD INTERACTIVE QUOTE CALCULATOR CONTROLS ---
  const sizeContainer = document.getElementById("size-options-container");
  cfg.sizeOptions.forEach((opt, idx) => {
    const wrap = createEl("div", "choice-card");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "sizeOption";
    input.id = `size-${opt.id}`;
    input.value = opt.id;
    input.className = "choice-input visually-hidden";
    if (idx === 0) input.checked = true;

    const label = createEl("label", "choice-label");
    label.htmlFor = input.id;
    label.append(
      createEl("span", "choice-title", opt.label),
      createEl("span", "choice-sub", opt.subtitle),
      createEl("span", "choice-price", opt.priceAdd === 0 ? "Base price" : `+${formatMoney(opt.priceAdd)}`)
    );

    wrap.append(input, label);
    sizeContainer.append(wrap);
  });

  const pkgContainer = document.getElementById("package-options-container");
  const defaultPkgIndex = Math.max(0, cfg.packages.findIndex((p) => p.featured));
  cfg.packages.forEach((pkg, idx) => {
    const wrap = createEl("div", "choice-card");
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "packageOption";
    input.id = `pkg-${pkg.id}`;
    input.value = pkg.id;
    input.className = "choice-input visually-hidden";
    if (idx === defaultPkgIndex) input.checked = true;

    const label = createEl("label", "choice-label");
    label.htmlFor = input.id;
    label.append(
      createEl("span", "choice-title", pkg.name),
      createEl("span", "choice-sub", formatDuration(pkg.minutes)),
      createEl("span", "choice-price", formatMoney(pkg.basePrice))
    );

    wrap.append(input, label);
    pkgContainer.append(wrap);
  });

  const addonsStep = document.getElementById("addons-step");
  const addonsContainer = document.getElementById("addons-container");
  if (!cfg.addons || cfg.addons.length === 0) {
    if (addonsStep) addonsStep.hidden = true;
  } else {
    cfg.addons.forEach((addon) => {
      const wrap = createEl("div", "choice-card");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.name = "addons";
      input.id = `addon-${addon.id}`;
      input.value = addon.id;
      input.className = "choice-input visually-hidden";

      const label = createEl("label", "addon-label");
      label.htmlFor = input.id;

      const left = createEl("span", "addon-left");
      const checkBox = createEl("span", "addon-box", "✓");
      checkBox.setAttribute("aria-hidden", "true");
      left.append(checkBox, createEl("span", "addon-name", addon.label));

      label.append(left, createEl("span", "addon-price", `+${formatMoney(addon.price)}`));
      wrap.append(input, label);
      addonsContainer.append(wrap);
    });
  }

  // --- 6. CALCULATOR STATE & LIVE DOM UPDATES ---
  const summaryTotalEl = document.getElementById("summary-total");
  const summaryDurationEl = document.getElementById("summary-duration");
  const summaryBreakdownEl = document.getElementById("summary-breakdown");
  const smsQuoteLink = document.getElementById("sms-quote-link");
  const mobileQuoteBtn = document.getElementById("mobile-quote-btn");

  const getQuoteState = () => {
    const sizeId = document.querySelector('input[name="sizeOption"]:checked')?.value;
    const pkgId = document.querySelector('input[name="packageOption"]:checked')?.value;
    const selectedAddonIds = [...document.querySelectorAll('input[name="addons"]:checked')].map((el) => el.value);

    const size = cfg.sizeOptions.find((s) => s.id === sizeId) || cfg.sizeOptions[0];
    const pkg = cfg.packages.find((p) => p.id === pkgId) || cfg.packages[0];
    const addons = cfg.addons.filter((a) => selectedAddonIds.includes(a.id));

    const total =
      pkg.basePrice +
      size.priceAdd +
      addons.reduce((sum, a) => sum + a.price, 0);

    const totalMinutes =
      pkg.minutes +
      size.extraMinutes +
      addons.reduce((sum, a) => sum + a.minutes, 0);

    return { size, pkg, addons, total, totalMinutes };
  };

  const buildQuoteMessage = (state, customerName, customerAddress) => {
    const addonText = state.addons.length
      ? ` + Add-ons: ${state.addons.map((a) => a.label).join(", ")}`
      : "";
    const parts = [
      `Hi ${cfg.shortName || cfg.businessName}! I just built a quote on your website:`,
      `• ${state.pkg.name} (${state.size.label})${addonText}`,
      `• Estimated Total: ${formatMoney(state.total)}`,
    ];
    if (customerName) parts.push(`• Name: ${customerName}`);
    if (customerAddress) parts.push(`• Area: ${customerAddress}`);
    parts.push("When is your next available opening?");
    return parts.join("\n");
  };

  const buildSmsHref = (state, customerName, customerAddress) => {
    if (!sanitizedPhoneDigits) return "#quote";
    return safeHref(
      `sms:+${sanitizedPhoneDigits}?body=${encodeURIComponent(buildQuoteMessage(state, customerName, customerAddress))}`,
      "#quote",
      ["sms:"]
    );
  };

  const updateQuote = () => {
    const state = getQuoteState();

    summaryTotalEl.textContent = formatMoney(state.total);
    summaryDurationEl.textContent = `Est. duration: ${formatDuration(state.totalMinutes)}`;
    mobileQuoteBtn.textContent = `Instant Quote (${formatMoney(state.total)})`;

    // Rebuild itemized breakdown list cleanly
    summaryBreakdownEl.textContent = "";

    const addLine = (label, priceText) => {
      const li = createEl("li");
      li.append(createEl("span", "", label), createEl("span", "item-price", priceText));
      summaryBreakdownEl.append(li);
    };

    addLine(state.pkg.name, formatMoney(state.pkg.basePrice));
    addLine(state.size.label, state.size.priceAdd === 0 ? "Included" : `+${formatMoney(state.size.priceAdd)}`);
    state.addons.forEach((a) => addLine(a.label, `+${formatMoney(a.price)}`));

    smsQuoteLink.href = buildSmsHref(state);
  };

  // Listen for any radio or checkbox change in the calculator
  document.getElementById("quote-form").addEventListener("change", (e) => {
    if (e.target.matches('input[name="sizeOption"], input[name="packageOption"], input[name="addons"]')) {
      updateQuote();
    }
  });

  // Initial render
  updateQuote();

  // Desktop-safe SMS links: on phones, open native Messages app; on PCs, copy quote instead of hitting a dead sms: link
  const isMobileDevice = () =>
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    window.matchMedia("(pointer: coarse)").matches;

  const wireSmsLink = (linkEl) => {
    if (!linkEl) return;
    const originalNodes = [...linkEl.childNodes].map((node) => node.cloneNode(true));
    let restoreTimer = null;
    linkEl.addEventListener("click", async (e) => {
      if (isMobileDevice()) return; // Phones handle sms: natively!
      e.preventDefault();
      const state = getQuoteState();
      const nameVal = document.getElementById("customer-name").value.trim();
      const addrVal = document.getElementById("customer-address").value.trim();
      const text = buildQuoteMessage(state, nameVal, addrVal);
      if (restoreTimer) clearTimeout(restoreTimer);
      try {
        await navigator.clipboard.writeText(text);
        linkEl.textContent = `✓ Quote Copied — Text to ${cfg.phoneDisplay}`;
      } catch {
        linkEl.textContent = `Text ${cfg.phoneDisplay} from your phone`;
      }
      restoreTimer = setTimeout(() => {
        linkEl.replaceChildren(...originalNodes.map((node) => node.cloneNode(true)));
      }, 3200);
    });
  };

  wireSmsLink(smsQuoteLink);
  wireSmsLink(document.getElementById("dialog-sms-link"));

  // Copy Quote button (super handy on desktop)
  const copyQuoteBtn = document.getElementById("copy-quote-btn");
  if (copyQuoteBtn) {
    copyQuoteBtn.addEventListener("click", async () => {
      const state = getQuoteState();
      const nameVal = document.getElementById("customer-name").value.trim();
      const addrVal = document.getElementById("customer-address").value.trim();
      const text = buildQuoteMessage(state, nameVal, addrVal);
      try {
        await navigator.clipboard.writeText(text);
        copyQuoteBtn.textContent = "✓ Quote Copied — Paste in Text!";
        setTimeout(() => {
          copyQuoteBtn.textContent = "Copy Quote Summary";
        }, 2500);
      } catch {
        copyQuoteBtn.textContent = `Call/Text ${cfg.phoneDisplay}`;
      }
    });
  }

  // --- 7. RENDER HOW IT WORKS & OPTIONAL VERIFIED REVIEWS ---
  const processGrid = document.getElementById("process-grid");
  (cfg.processSteps || []).forEach((item) => {
    const li = createEl("li", "process-card");
    li.append(
      createEl("span", "process-num", item.step),
      createEl("h3", "", item.title),
      createEl("p", "", item.detail)
    );
    processGrid.append(li);
  });

  const reviewsSection = document.getElementById("reviews");
  const navReviewsItem = document.getElementById("nav-reviews-item");
  const reviewsGrid = document.getElementById("reviews-grid");

  if (Array.isArray(cfg.reviews) && cfg.reviews.length > 0) {
    reviewsSection.hidden = false;
    if (navReviewsItem) navReviewsItem.hidden = false;
    cfg.reviews.forEach((rev) => {
      const card = createEl("article", "review-card");
      const stars = createEl("div", "review-stars", "★".repeat(rev.rating));
      stars.setAttribute("aria-label", `${rev.rating} out of 5 stars`);
      const quote = createEl("p", "review-text", `"${rev.text}"`);
      const meta = createEl("div", "review-meta");
      meta.append(
        createEl("span", "review-author", rev.author),
        createEl("span", "review-vehicle", rev.vehicle)
      );
      card.append(stars, quote, meta);
      reviewsGrid.append(card);
    });
  }

  // --- 8. RENDER NATIVE <details> FAQ ACCORDION ---
  const faqList = document.getElementById("faq-list");
  cfg.faqs.forEach((item, idx) => {
    const details = document.createElement("details");
    if (idx === 0) details.open = true;
    const summary = createEl("summary", "", item.question);
    const answer = createEl("p", "faq-answer", item.answer);
    details.append(summary, answer);
    faqList.append(details);
  });

  // --- 9. ACCESSIBLE POST-INTERACTION VALIDATION (:user-invalid + ARIA sync) ---
  const form = document.getElementById("quote-form");
  const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
  const dirtyFields = new WeakSet();

  // One polite screen-reader live region for blur errors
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

  // --- 10. FORM SUBMISSION (Web3Forms fetch() OR Instant Demo Mode) ---
  const submitBtn = document.getElementById("submit-quote-btn");
  const formStatus = document.getElementById("form-status");
  const dialog = document.getElementById("quote-dialog");
  const dialogMsg = document.getElementById("dialog-message");
  const dialogRecap = document.getElementById("dialog-recap");
  const dialogSmsLink = document.getElementById("dialog-sms-link");

  const FETCH_TIMEOUT_MS = 12000;
  const SUBMIT_COOLDOWN_MS = 30000;
  let isSubmitting = false;
  let lastSubmitAt = 0;

  const openModalSafely = (dlg) => {
    if (dlg && typeof dlg.showModal === "function" && !dlg.open) {
      dlg.showModal();
    }
  };

  if (dialog) {
    dialog.addEventListener("click", (ev) => {
      if (ev.target === dialog && dialog.open) dialog.close();
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    formStatus.textContent = "";
    formStatus.className = "form-status";

    // Validate all fields on submit and focus the first invalid field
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
      formStatus.textContent = "Please fix the highlighted fields before sending your quote.";
      formStatus.classList.add("is-error");
      return;
    }

    const getBotcheckValue = (formEl) => {
      const el = formEl.querySelector('[name="botcheck"]');
      if (!el) return false;
      if (el.type === "checkbox" || el.type === "radio") {
        if (el.checked) return true;
        const defaultAttr = el.getAttribute("value") ?? "on";
        const rawVal = String(el.value ?? "").trim();
        return rawVal !== "" && rawVal !== defaultAttr ? cleanSingleLine(rawVal, 80) : false;
      }
      const textVal = cleanSingleLine(el.value, 80);
      return textVal ? textVal : false;
    };

    const botcheck = getBotcheckValue(form);

    const state = getQuoteState();
    const customerName = cleanSingleLine(document.getElementById("customer-name")?.value, 100);
    const customerPhone = cleanSingleLine(document.getElementById("customer-phone")?.value, 40);
    const customerEmail = cleanSingleLine(document.getElementById("customer-email")?.value, 254).replace(/\s+/g, "");
    const customerAddress = cleanSingleLine(document.getElementById("customer-address")?.value, 180);
    const customerNotes = cleanMultiline(document.getElementById("customer-notes")?.value, 1500);

    const addonLabels = state.addons.length
      ? state.addons.map((a) => `${a.label} (+${formatMoney(a.price)})`).join(", ")
      : "None";

    const recapText = [
      `Name: ${customerName}`,
      `Phone: ${customerPhone}`,
      `Location: ${customerAddress}`,
      `Selection: ${state.pkg.name} — ${state.size.label}`,
      `Add-Ons: ${addonLabels}`,
      `Estimated Total: ${formatMoney(state.total)} (${formatDuration(state.totalMinutes)})`,
    ].join("\n");

    const openSuccessDialog = (isDemo) => {
      if (dialogMsg) {
        dialogMsg.textContent = isDemo
          ? `Live Demo Preview: On a real client site, this quote is emailed straight to ${cfg.businessName} via Web3Forms.`
          : `Thanks, ${customerName}! We received your quote request and will text ${customerPhone} shortly to confirm your spot.`;
      }
      if (dialogRecap) dialogRecap.textContent = recapText;
      if (dialogSmsLink) dialogSmsLink.href = buildSmsHref(state, customerName, customerAddress);
      openModalSafely(dialog);
    };

    // DEMO_MODE lets you pitch & demo live sites with zero backend setup
    if (!cfg.web3formsKey || cfg.web3formsKey === "DEMO_MODE") {
      if (botcheck) {
        form.reset();
        updateQuote();
        return;
      }
      openSuccessDialog(true);
      return;
    }

    const now = Date.now();
    if (lastSubmitAt && now - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      const waitSecs = Math.ceil((SUBMIT_COOLDOWN_MS - (now - lastSubmitAt)) / 1000);
      formStatus.textContent = `Quote already sent—please wait ${waitSecs}s before sending another request.`;
      formStatus.classList.add("is-error");
      return;
    }

    // LIVE MODE: POST JSON to Web3Forms over HTTPS
    isSubmitting = true;
    submitBtn.disabled = true;
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = "Sending Quote...";

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    try {
      const payload = {
        access_key: cfg.web3formsKey,
        botcheck,
        subject: `New ${formatMoney(state.total)} Quote Request — ${customerName}`,
        from_name: cleanSingleLine(cfg.businessName, 100),
        name: customerName,
        phone: customerPhone,
        email: customerEmail || "Not provided",
        address: customerAddress,
        vehicle_or_size: state.size.label,
        package: state.pkg.name,
        addons: addonLabels,
        estimated_total: formatMoney(state.total),
        estimated_duration: formatDuration(state.totalMinutes),
        notes: customerNotes || "None",
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (botcheck) lastSubmitAt = Date.now();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Submission failed");
      }

      lastSubmitAt = Date.now();
      openSuccessDialog(false);
      form.reset();
      updateQuote();
    } catch (err) {
      const timedOut = err && err.name === "AbortError";
      formStatus.textContent = timedOut
        ? `Connection timed out—tap "Text Us This Quote" above or call ${cfg.phoneDisplay}.`
        : `Could not send automatically—tap "Text Us This Quote" above or call ${cfg.phoneDisplay}.`;
      formStatus.classList.add("is-error");
    } finally {
      clearTimeout(timeoutId);
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
})();
