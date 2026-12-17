/**
 * ============================================================================
 *  CONFIG.JS — THE ONLY FILE YOU EDIT PER CLIENT
 * ============================================================================
 *  How to customize for a new local business (10–15 minutes):
 *    1. Copy the whole `master-template` folder and rename it (e.g. `joes-detailing`).
 *    2. Open THIS file (`config.js`) and swap the business details, colors,
 *       services, quote calculator prices, reviews, and FAQs below.
 *    3. Replace `assets/hero-detailing.jpg` with their photo (or leave `heroImage: ""`
 *       for a clean dark gradient backdrop).
 *    4. For a live client, paste their free Web3Forms key into `web3formsKey`
 *       (get one free in 30 seconds at https://web3forms.com). Leave as "DEMO_MODE"
 *       when sending preview demos to prospects!
 * ============================================================================
 */

"use strict";

const SITE_CONFIG_DATA = {
  // --- 0. DEMO DISCLAIMER BANNER (Set enabled: false when launching for a real paying client!) ---
  demoBanner: {
    enabled: true,
    badge: "Concept Demo",
    text: "Example website built by Onyx Coast Web to showcase our design & instant quote tools — not an active business.",
    linkLabel: "Built by Onyx Coast Web →",
    linkUrl: "https://onyxcoastweb.com/",
  },

  // --- 1. BUSINESS IDENTITY & CONTACT ---
  businessName: "Cinder & Gloss Mobile Detailing",
  shortName: "Cinder & Gloss",
  tagline: "Showroom-Grade Mobile Car Detailing — Right In Your Driveway",
  city: "West Palm Beach & Palm Beach County",
  phoneDisplay: "(561) 555-0194",
  phoneDigits: "15615550194", // Used for click-to-call (tel:) and pre-filled SMS (sms:)
  email: "quotes@cinderandgloss.example",
  hours: "Mon–Sat: 7:30 AM – 6:30 PM",
  instagramHandle: "@cinderandgloss",
  instagramUrl: "https://instagram.com",

  // --- 2. FORM DELIVERY (Web3Forms) ---
  // Keep "DEMO_MODE" for demo pitches. For paying clients, paste their Web3Forms access key.
  web3formsKey: "DEMO_MODE",

  // --- 3. BRAND THEME (Dark/Black Palette — CSS Variables set automatically!) ---
  theme: {
    brandColor: "#2563eb",              // Primary button color (white text on top = 5.2:1 contrast)
    brandDark: "#1d4ed8",               // Button hover state
    brandText: "#60a5fa",               // Luminous accent for text & icons on black surfaces (7.4:1 contrast)
    brandSoft: "rgba(37, 99, 235, 0.16)", // Subtle tinted glow for selected cards & badges
  },

  // --- 4. HERO SECTION ---
  hero: {
    badge: "100% Mobile Detailing • We Bring Water & Power",
    headline: "Showroom Shine Without Leaving Your Driveway.",
    subheadline:
      "Professional interior & exterior mobile detailing delivered to your home or office. Transparent upfront pricing—build your instant quote in 30 seconds.",
    primaryCta: "Get Instant Quote",
    secondaryCta: "Call or Text Now",
    image: "assets/hero-detailing.jpg",
    imageAlt: "Freshly detailed midnight-blue SUV parked in a residential driveway at golden hour",
  },

  // --- 5. TRUST BAR HIGHLIGHTS (4 quick wins right under the hero) ---
  trustPoints: [
    { icon: "shield", title: "100% Mobile Setup", detail: "We bring spot-free water, power & pro gear" },
    { icon: "sparkles", title: "Scratch-Free Wash", detail: "pH-neutral foam & clean microfiber towels" },
    { icon: "clock", title: "Same-Week Booking", detail: "Fast confirmation with zero hidden fees" },
    { icon: "star", title: "Satisfaction Guarantee", detail: "Final walkthrough before you pay a dime" },
  ],

  // --- 6. QUOTE CALCULATOR & SERVICES ---
  // Works for ANY local niche:
  //   - Detailing: size = Vehicle Size, package = Detail Package
  //   - Lawn Care: size = Yard Size, package = Lawn Plan
  //   - Cleaning:  size = Home Size, package = Clean Level
  //   - Barber:    size = Client Type, package = Cut Package
  quoteSection: {
    eyebrow: "Transparent Upfront Pricing",
    title: "Build Your Instant Quote",
    subtitle: "Pick your vehicle size, package, and any extras for an immediate price & time estimate.",
    sizeStepLabel: "1. Select Vehicle Size",
    packageStepLabel: "2. Choose Your Package",
    addonsStepLabel: "3. Optional Add-Ons",
    contactStepLabel: "4. Lock In Your Quote",
    addressLabel: "Service Address or Neighborhood",
    addressPlaceholder: "123 Oak Ridge Dr or ZIP code",
    notesPlaceholder: "Vehicle year/make/model, heavy pet hair, or preferred day/time...",
  },

  // Base size adjustments (added on top of the selected package price)
  sizeOptions: [
    { id: "sedan", label: "Coupe / Sedan", subtitle: "2–4 door daily driver", priceAdd: 0, extraMinutes: 0 },
    { id: "suv", label: "Midsize SUV / Crossover", subtitle: "2-row SUV or wagon", priceAdd: 25, extraMinutes: 20 },
    { id: "truck", label: "Truck / 3-Row SUV", subtitle: "Full-size pickup, van, or 3-row", priceAdd: 45, extraMinutes: 35 },
    { id: "luxury", label: "Luxury / Classic Car", subtitle: "Specialty paint, collector & exotic care", priceAdd: 60, extraMinutes: 35 },
  ],

  // Service packages (Good / Better / Best anchoring to highlight higher-value packages)
  packages: [
    {
      id: "express",
      name: "Basic Wash & Vac",
      badge: "Quick Tidy-Up",
      basePrice: 65,
      minutes: 45,
      summary: "Fast exterior soap & rinse with a quick vacuum and fresh scent between full details.",
      features: [
        "Quick exterior hand soap & rinse",
        "Basic interior carpet & seat vacuum",
        "Fresh cabin air freshener",
      ],
    },
    {
      id: "interior",
      name: "Deep Interior Reset",
      badge: "Most Popular",
      featured: true,
      basePrice: 155,
      minutes: 135,
      summary: "Restores stained seats, dusty vents, and family-car mess back to fresh-car clean.",
      features: [
        "Deep crevice blowout, brush work & thorough vacuum",
        "Hot-water carpet & cloth seat shampoo extraction",
        "Leather gently scrubbed & matte UV conditioned",
        "Steam sanitization of cupholders, dash & door panels",
      ],
    },
    {
      id: "full",
      name: "Full Showroom Detail",
      badge: "Best Value",
      basePrice: 225,
      minutes: 210,
      summary: "Complete inside-and-out transformation with 6-month glossy paint sealant protection.",
      features: [
        "Everything in Deep Interior Reset",
        "Iron decontamination & clay-bar paint smoothing",
        "6-month SiO2 ceramic spray paint sealant",
        "Wheel faces, barrels, door jambs & crystal-clear glass",
      ],
    },
  ],

  // Optional add-ons (multi-select checkboxes — 6 items = balanced 3x2 grid!)
  addons: [
    { id: "scratch-buff", label: "Light Scratch Buffing / Spot Polish", price: 65, minutes: 35 },
    { id: "pet-hair", label: "Heavy Pet Hair Removal", price: 35, minutes: 30 },
    { id: "ceramic", label: "6-Month Ceramic Spray Sealant", price: 40, minutes: 20 },
    { id: "headlights", label: "Headlight Restoration (Pair)", price: 50, minutes: 35 },
    { id: "engine", label: "Engine Bay Degrease & Dress", price: 35, minutes: 25 },
    { id: "odor", label: "Ozone Odor Neutralizer", price: 40, minutes: 30 },
  ],

  // --- 7. HOW IT WORKS (Always honest—no fake reviews!) ---
  processSteps: [
    {
      step: "01",
      title: "Build Your Instant Quote",
      detail: "Choose your vehicle type, package, and any add-ons above to see upfront pricing and estimated time right away.",
    },
    {
      step: "02",
      title: "We Come Straight To You",
      detail: "We confirm your slot by text and pull right up to your driveway or workplace with our own water, power, and pro products.",
    },
    {
      step: "03",
      title: "Walkthrough & Pay After",
      detail: "Inspect your vehicle with us when we finish—you only pay once you're completely happy with the result.",
    },
  ],

  // --- 8. VERIFIED CUSTOMER REVIEWS (Keep empty [] until a real client provides real Google Reviews!) ---
  // IMPORTANT: Never publish fake reviews (illegal under FTC rules & Florida FDUTPA).
  // When empty [], the Reviews section automatically stays hidden.
  reviews: [],

  // --- 9. FREQUENTLY ASKED QUESTIONS ---
  faqs: [
    {
      question: "Do I need to provide water or electricity?",
      answer:
        "Nope! Our mobile van carries its own deionized water tank and quiet power setup. As long as there's a safe place to park next to your vehicle (driveway or approved office lot), we handle everything.",
    },
    {
      question: "Is the Instant Quote price exact?",
      answer:
        "Yes—for standard daily-driver condition, the calculator price is what you pay. If a vehicle has extreme mud, mold, or heavy pet hair, we'll always confirm any adjustment with you upfront before starting.",
    },
    {
      question: "How do I pay and do you require a deposit?",
      answer:
        "No deposit needed for standard packages. Once we finish, we walk around the vehicle together so you can inspect every detail, then you can pay via card, tap-to-pay, Zelle, or cash.",
    },
    {
      question: "Can you buff out light scratches or scuff marks?",
      answer:
        "Yes! Add \"Light Scratch Buffing / Spot Polish\" (+$65) right in the quote calculator for light clear-coat scratches, scuffs, or paint transfer. If a scratch is deep enough to catch your fingernail, we'll inspect it on site and give you an honest answer before starting.",
    },
    {
      question: "What happens if it rains on my appointment day?",
      answer:
        "If we have garage space or a covered carport, we can still complete interior and most exterior work. Otherwise, we'll text you early and reschedule to the next clear slot at no charge.",
    },
  ],

  // --- 10. SERVICE AREAS & FOOTER ---
  serviceAreas: ["West Palm Beach", "Palm Beach Gardens", "Jupiter", "Wellington", "Delray Beach", "Boca Raton"],
  footerNote: "Fully mobile, insured, and locally owned. Built for drivers who care about their ride.",
};

(function lockSiteConfig(rootObj) {
  const deepFreeze = (obj) => {
    if (!obj || typeof obj !== "object" || Object.isFrozen(obj)) return obj;
    Object.getOwnPropertyNames(obj).forEach((key) => deepFreeze(obj[key]));
    return Object.freeze(obj);
  };
  Object.defineProperty(window, "SITE_CONFIG", {
    value: deepFreeze(rootObj),
    writable: false,
    configurable: false,
    enumerable: true,
  });
})(SITE_CONFIG_DATA);
