/**
 * ============================================================================
 *  STUDIO CONFIG.JS — EDIT YOUR BRAND, LINKS & CONTACT INFO IN ONE PLACE
 * ============================================================================
 *  Quick setup before publishing to GitHub Pages:
 *    1. Paste your live Cinder & Gloss GitHub Pages link into `cinderDemoUrl`.
 *    2. Update `instagramHandle` and `instagramUrl` once your business IG is up.
 *    3. To receive client form requests straight to OnyxCoastWeb.FL@gmail.com
 *       automatically, grab a free access key at https://web3forms.com and
 *       paste it into `web3formsKey` below. (Even in DEMO_MODE, clients can
 *       still email their request straight to you in 1 click!)
 * ============================================================================
 */

"use strict";

const STUDIO_CONFIG_DATA = {
  // --- 1. STUDIO IDENTITY, FOUNDER INFO & AVAILABILITY ---
  studioName: "Onyx Coast Web",
  founderName: "Gavin T.",
  founderRole: "Founder & Solo Web Builder",
  location: "Palm Beach County, FL (Serving Nationwide)",
  footerLocation: "Based in Palm Beach County, FL • Serving Local Service Businesses Nationwide",
  tagline: "Based in Palm Beach County, FL — building fast, custom websites for local service businesses nationwide.",
  capacityDisplay: "3–4 active builds at a time",
  availabilityNote:
    "Solo-run studio: I intentionally cap active new builds at 3–4 at a time so every business gets direct, 1-on-1 focus. If spots are full, I'll let you know my next open week right away.",

  // --- 2. DIRECT CONTACT & SOCIAL ---
  email: "OnyxCoastWeb.FL@gmail.com",
  instagramHandle: "@onyxcoastweb",
  instagramUrl: "https://instagram.com/onyxcoastweb",
  phoneDisplay: "",                        // Blank to keep personal cell private publicly
  phoneDigits: "",
  responseTime: "Usually replies within 24 hours",

  // --- 3. FORM DELIVERY (Web3Forms -> OnyxCoastWeb.FL@gmail.com) ---
  web3formsKey: "5592d22a-8a1a-4d03-b8b8-c890e2904a89",

  // --- 4. BRAND ACCENT COLORS (Crisp White/Gray + Jet Black Buttons + Coastal Teal Accent) ---
  theme: {
    brandColor: "#09090b",                 // Jet-black primary buttons (white text = 19.9:1 contrast)
    brandDark: "#27272a",                  // Sleek charcoal button hover state
    brandText: "#0f766e",                  // Signature Coastal Teal accent on light surfaces (5.4:1 contrast)
    brandSoft: "#f0fdfa",                  // Soft coastal teal surface tint for badges & selected cards
  },

  // --- 5. LIVE CREDIBILITY DEMO URL ---
  // Works automatically right here & on GitHub Pages (or swap in your standalone repo URL anytime!)
  cinderDemoUrl: "demos/cinder-and-gloss/",

  // --- 6. HERO SECTION ---
  hero: {
    badge: "Palm Beach County, FL • Serving Nationwide • 3–4 Active Builds",
    headlineLead: "Websites Built Around How",
    headlineAccent: "Your Business Actually Works.",
    subheadline:
      "Based in Palm Beach County, FL — I personally build fast, custom websites and interactive quote tools for local service businesses nationwide. Whether you run a barbershop, auto parts shop, mobile detailing crew, or lawn service, you work directly 1-on-1 with the founder—no agency handoffs.",
    primaryCta: "Request a Free Demo",
    secondaryCta: "See What I Build",
    stats: [
      { value: "3–4", label: "Active builds at a time" },
      { value: "48–72 hr", label: "Typical update turnaround" },
      { value: "$0", label: "Long-term lock-in contracts" },
    ],
  },

  // --- 7. BEFORE VS. AFTER (Why Local Owners Switch & Stay) ---
  comparison: {
    beforeTitle: "Without a Real Site (or Wrestling DIY Builders)",
    beforePoints: [
      "Losing Google Maps searchers who skip listings without a website",
      "Answering \"how much do you charge?\" 20 times a week in DMs",
      "Paying $35–$60/mo on Wix or Squarespace and still fixing it yourself",
      "Getting quoted $1,500–$3,000+ by agencies just for a basic site",
    ],
    afterTitle: "With Onyx Coast Web",
    afterPoints: [
      "Customers see your services, estimate prices & request a booking in 30 seconds",
      "Built custom for phones so Instagram bio & Google Maps clicks actually convert",
      "See a live working demo on your own phone before committing to anything",
      "Managed Plan ($45/mo) handles .com, hosting, security audits & 2 edits/mo for you",
    ],
  },

  // --- 8. VERSATILE INDUSTRIES I ADAPT TO ---
  industries: [
    {
      icon: "sparkles",
      tag: "Trades & Mobile Services",
      title: "Detailing, Lawn Care, Cleaning & Pressure Washing",
      description:
        "Interactive instant quote calculators, package breakdowns, service-area tags, and 1-tap text/email quote requests built for mobile customers.",
      highlights: ["Live price & duration estimators", "Service-area & FAQ sections", "Mobile tap-to-text leads"],
    },
    {
      icon: "scissors",
      tag: "Appointments & Grooming",
      title: "Barbers, Salons, Trainers & Independent Pros",
      description:
        "Clean service menus, style galleries, direct booking links, and instant Instagram-to-website hubs so clients stop DMing just to ask your prices.",
      highlights: ["Clear service & pricing menus", "Booking & calendar links", "Built for Instagram bio traffic"],
    },
    {
      icon: "wrench",
      tag: "Shops & Local Retail",
      title: "Auto & Car Parts, Specialty Shops & Local Brands",
      description:
        "Showcase featured parts, brands, custom services, store hours, directions, and quick parts-availability inquiry forms without clunky bloated templates.",
      highlights: ["Featured parts & service spotlights", "Fast parts / availability request form", "Clean mobile directions & hours"],
    },
    {
      icon: "layers",
      tag: "Custom Mini-Apps",
      title: "Need Something More Custom?",
      description:
        "Need a client portal, booking tracker, custom estimator, or multi-page site? I adapt the stack to fit your workflow and quote it clearly upfront.",
      highlights: ["Tailored interactive calculators", "Client intake & request workflows", "Built around your exact scope"],
    },
  ],

  // --- 9. WORK SHOWCASE (100% Honest Concept Demo for Credibility) ---
  featuredDemo: {
    badge: "Live Concept Demo • Credibility Showcase",
    title: "Cinder & Gloss Mobile Detailing",
    subtitle:
      "A sample build showing my obsidian-black aesthetic, mobile-first layout, and real-time interactive quote calculator. Every client site is custom-adapted by me around your business name, industry, colors, and services.",
    image: "assets/cinder-preview.jpg",
    imageAlt: "Preview of Cinder & Gloss Mobile Detailing concept website featuring a midnight-blue luxury SUV",
    features: [
      "Real-time interactive price & time calculator",
      "One-tap mobile SMS quote & desktop clipboard copy",
      "Accessible validation, native modals & zero bloat",
      "Loads fast on phones with clean HTTPS hosting",
    ],
  },

  adaptExamples: [
    {
      niche: "Barbershop / Grooming",
      tag: "Appointment Hub",
      whatWeBuild: "Cut & beard menu, barber profiles, hours, Instagram gallery link, and instant appointment booking.",
    },
    {
      niche: "Auto / Car Parts Shop",
      tag: "Shop & Fitment Showcase",
      whatWeBuild: "Featured parts categories, custom install services, vehicle fitment inquiry form, and directions.",
    },
    {
      niche: "Lawn Care / Pressure Washing",
      tag: "Instant Estimate Site",
      whatWeBuild: "Property-size quote estimator, recurring vs. one-time packages, before/after showcase, and fast lead capture.",
    },
  ],

  // --- 10. TRANSPARENT PRICING TIERS ---
  plans: [
    {
      id: "walkaway",
      name: "Walk-Away Build",
      badge: "One-Time",
      price: "$250",
      period: "one-time",
      note: "$125 deposit to customize, $125 upon approval before file delivery.",
      summary: "Best if you want to own the files outright and handle your own domain & hosting.",
      features: [
        "Custom 1-page website tailored to your business",
        "Interactive quote or contact request form",
        "Mobile-first responsive design",
        "1 round of minor tweaks before handoff",
        "Full clean website files delivered to you",
      ],
      cta: "Choose Walk-Away ($250)",
    },
    {
      id: "managed",
      name: "Managed Plan",
      badge: "Most Popular • Save $55 Today",
      featured: true,
      price: "$150",
      period: "+ $45/mo",
      note: "$195 today covers setup + Month 1 ($55 less upfront than Walk-Away). Cancel anytime.",
      summary: "Best for busy owners who want me to handle all the tech, hosting, security, and updates.",
      features: [
        "Everything in the Walk-Away Build",
        "Custom .com domain registration & renewal",
        "24/7 fast HTTPS hosting, SSL & ongoing security/code upkeep",
        "Quote & inquiry form wired straight to your email",
        "Up to 2 minor content updates/month (48–72 hr turnaround)",
      ],
      cta: "Choose Managed Plan ($150 + $45/mo)",
    },
    {
      id: "custom",
      name: "Custom Site / Mini-App",
      badge: "Multi-Page or Custom App",
      price: "$350+",
      period: "starting at",
      note: "Quoted flat upfront (50% deposit / 50% on approval). Optional $55/mo managed care.",
      summary: "Built for growing shops that need multiple pages, parts/product catalogs, or custom interactive tools.",
      features: [
        "3–5 custom pages (Home, Services/Catalog, Gallery, About, Contact)",
        "Custom booking flows, parts request forms, or Base44 client portals",
        "2 rounds of design & layout revisions included",
        "Tailored local SEO structure, maps & social integrations",
        "Optional $55/mo care plan (.com, hosting, security & 4 edits/mo)",
      ],
      cta: "Request Custom Quote ($350+)",
    },
  ],

  // --- 11. CLIENT RETENTION PILLARS (Why Clients Stay On The Managed Plan) ---
  retentionPillars: [
    {
      icon: "refresh",
      title: "Fresh Updates Without Lifting a Finger",
      detail: "Running a holiday special, updating prices, or adding fresh photos? Message or email me directly and I handle up to 2 updates every month within 48–72 hours.",
    },
    {
      icon: "shield",
      title: "Ongoing Security & Health Audits",
      detail: "Included automatically on top of your monthly edits—I keep SSL/HTTPS active, test your forms, and update your site's structure to current secure standards.",
    },
    {
      icon: "globe",
      title: "Zero Domain or Hosting Headaches",
      detail: "Never worry about expired .com renewals, broken DNS settings, or slow hosting bills. Everything stays fast, clean, and live 24/7 while you focus on customers.",
    },
    {
      icon: "unlock",
      title: "Zero Contracts — Earned Loyalty Only",
      detail: "No 12-month traps and no domain hostages. You stay because the site saves you time and earns you business—and you can cancel anytime and keep your .com.",
    },
  ],

  // --- 12. HOW WORKING WITH ME WORKS ---
  processSteps: [
    {
      step: "01",
      title: "Tell Me About Your Business",
      detail:
        "Fill out the quick form below (or DM me on Instagram) with what you do, your services, and any ideas or colors you like.",
    },
    {
      step: "02",
      title: "See a Live Preview First",
      detail:
        "I put together a real working preview you can tap through on your phone—no guesswork and no obligation before you love how it looks.",
    },
    {
      step: "03",
      title: "Launch Fast & Stay In Control",
      detail:
        "Approve the design, pick Walk-Away ($250) or the Managed Plan ($150 + $45/mo), and I take your site live with fair, cancel-anytime terms.",
    },
  ],

  // --- 13. ABOUT / FOUNDER CARD ---
  founderBio:
    "Hi, I'm Gavin T.—the founder and sole web builder behind Onyx Coast Web, based in Palm Beach County, South Florida and serving local service businesses nationwide. When you reach out, you're working directly with me from first preview to launch—no sales reps, no agency middlemen. I started Onyx Coast Web to sharpen my craft in web design and genuinely help hardworking small businesses grow online, whether you're down the road in Florida or across the country. I intentionally cap active new builds at 3–4 at a time so every owner gets my full attention without paying agency fees.",

  // --- 14. CLIENT POLICIES & FAQ ---
  faqs: [
    {
      question: "Are you an agency or a solo builder? How many clients do you take at once?",
      answer:
        "Onyx Coast Web is run 100% by me (Gavin T.), based in Palm Beach County, FL and working remotely with local service businesses nationwide—I'm the founder and sole builder behind every site. You communicate directly with the person designing, coding, and updating your website. To keep quality sharp and replies fast alongside my schedule, I cap active new website builds at 3–4 at a time (while continuing to support live Managed Plan clients). If all build spots are taken, I'll let you know my next open week right away.",
    },
    {
      question: "Do you work with businesses outside of Florida?",
      answer:
        "Yes! While I'm based in Palm Beach County, South Florida, I build and manage websites for local service businesses nationwide. Everything from your free mobile demo to revisions, domain setup, and monthly updates happens smoothly over email, phone, or Instagram DM—no in-person meeting required.",
    },
    {
      question: "Do you only build websites for car detailers?",
      answer:
        "Not at all! Cinder & Gloss is simply one live concept demo to show the visual quality and interactivity I build. I adapt every site from scratch around your exact business—barbers, auto parts shops, lawn care, cleaners, trainers, contractors, and local retail.",
    },
    {
      question: "What counts as a 'minor update' & technical upkeep on the $45/mo Managed Plan?",
      answer:
        "You get up to 2 minor content updates per month (changing prices, updating hours or contact info, swapping photos, or tweaking text) with a 48–72 hour turnaround. On top of that, I automatically handle ongoing site structure & technical upkeep—keeping SSL/HTTPS active, running routine security and functionality audits, fixing broken links or forms, and updating your site's code to current, secure, working web standards. Full redesigns or new pages are quoted separately before any work starts.",
    },
    {
      question: "What if I want to cancel the $45/mo plan later? Do I keep my domain?",
      answer:
        "Yes—cancel anytime with at least 3 days' notice before your next billing date, with zero cancellation fees. I never hold domains hostage: as long as your account is paid up, I unlock and transfer your .com domain to your own account (following ICANN's standard 60-day new-domain period) and send you a ZIP copy of your site files.",
    },
    {
      question: "How does payment work?",
      answer:
        "For the $250 Walk-Away Build, it's a $125 deposit to customize and $125 upon approval prior to file handoff. For the Managed Plan, it's $195 upfront ($150 setup + Month 1) via Stripe before I register your .com domain, then $45/month automatically. For Custom Sites / Mini-Apps ($350+), I lock in a clear flat quote upfront—50% deposit to start and 50% upon approval (with optional $55/mo managed care). Setup fees are non-refundable once built.",
    },
    {
      question: "What do I need to provide to get started?",
      answer:
        "Just your business name, services/prices, contact info, and any real photos or verified Google reviews you want shown. I never publish fake reviews or unapproved content.",
    },
  ],
};

(function lockStudioConfig(rootObj) {
  const deepFreeze = (obj) => {
    if (!obj || typeof obj !== "object" || Object.isFrozen(obj)) return obj;
    Object.getOwnPropertyNames(obj).forEach((key) => deepFreeze(obj[key]));
    return Object.freeze(obj);
  };
  Object.defineProperty(window, "STUDIO_CONFIG", {
    value: deepFreeze(rootObj),
    writable: false,
    configurable: false,
    enumerable: true,
  });
})(STUDIO_CONFIG_DATA);
