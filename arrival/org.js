/* The arrival config of Erkan's AstroLog, read by arrival.js (kit v1.5.2). Served by this AstroLog
   itself (https://marketathlete.github.io/changelog-astro-public/arrival/): the house draws its own
   bar and plan its own way and has no /arrival/ folder to share.

   A gift: a friend in Erkan's community set this home up and looks after it, and Erkan decides what
   stays. Every fact and link here is one the house already shows (marketathlete.github.io,
   src/data/*.ts), and nothing is said in Erkan's name. Erkan by name, never a pronoun.
   Turned off on purpose: giving and the pledge (no wallet address is ever supplied by a helper), a
   donate page, Gravatar, any analytics, the pointer trail and the first-visit welcome screen.
   English only: no language list, so the kit never asks for a language pack.
   Strings shown in the guide and the windows may hold simple HTML. */
(function () {
  var ROOT = "https://marketathlete.github.io";
  // This AstroLog's own pages, root-relative: the kit is served from the same origin, so these work
  // the same in local preview and on GitHub Pages.
  var LOG = "/changelog-astro-public";
  var GH = "https://github.com/MarketAthlete";
  var YT = "https://www.youtube.com/@marketathlete";
  var X = "https://x.com/market_athlete";
  var IG = "https://www.instagram.com/market.athlete/";
  var READING = ROOT + "/reading-room-public/";
  // Shades of the house's vermilion: the guide's progress mark, one per step.
  var FLAME = ["#d63c1a", "#a32e14", "#ff7752", "#ffb399", "#bc3517", "#ff9576", "#ea5a36", "#792210"];

  // Erkan's mark with a clear ground: the same drawing as the house's public/assets/erkan/mark-clear.svg (the
  // mark restored from Erkan's channel picture on 3 December 2026, its black square taken away on 8 December
  // 2026; all rights are Erkan's). It is written out here because a tile is drawn as a picture that cannot ask
  // for a second file. Never recoloured, cropped or rounded.
  var MARK =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="71.99 110.89 730.55 730.55" width="1024" height="1024">' +
    '<title>Market Athlete</title>' +
    '<desc>Erkan&#39;s mark with its black square taken away, so it sits on any ground: the shapes and colours of logo/market-athlete-mark.svg unchanged, framed closer to the mark (2026-12-08). The mark and all rights are Erkan&#39;s.</desc>' +
    '<defs><linearGradient id="gCyan" gradientUnits="userSpaceOnUse" x1="-9.76" y1="19.57" x2="-214.47" y2="430.15"><stop offset="0" stop-color="#21e4cc"/><stop offset="0.5" stop-color="#3cb5e0"/><stop offset="1" stop-color="#5276d0"/></linearGradient><linearGradient id="gRedL" gradientUnits="userSpaceOnUse" x1="-78.28" y1="292.13" x2="-123.14" y2="459.55"><stop offset="0" stop-color="#e04f5e"/><stop offset="0.5" stop-color="#d22f43"/><stop offset="1" stop-color="#b32038"/></linearGradient><linearGradient id="gTeal" gradientUnits="userSpaceOnUse" x1="-50.5" y1="29.15" x2="-85.49" y2="49.36"><stop offset="0" stop-color="#3b6e8b"/></linearGradient><linearGradient id="gRedR" gradientUnits="userSpaceOnUse" x1="-19.58" y1="39.28" x2="-154.64" y2="310.16"><stop offset="0" stop-color="#f35e6c"/><stop offset="0.5" stop-color="#d43345"/><stop offset="1" stop-color="#ae2638"/></linearGradient><linearGradient id="gRingOuter" gradientUnits="userSpaceOnUse" x1="0" y1="132.5" x2="0" y2="770.5"><stop offset="0" stop-color="#44a0c2"/><stop offset="0.5" stop-color="#3bb0db"/><stop offset="1" stop-color="#38afda"/></linearGradient><linearGradient id="gRingLight" gradientUnits="userSpaceOnUse" x1="0" y1="147.5" x2="0" y2="732.5"><stop offset="0" stop-color="#d7ffff"/><stop offset="0.5" stop-color="#94dbf4"/><stop offset="1" stop-color="#70ceee"/></linearGradient><linearGradient id="gTick" gradientUnits="userSpaceOnUse" x1="18.29" y1="-68.25" x2="-196.65" y2="733.91"><stop offset="0" stop-color="#23e0cf"/><stop offset="0.33" stop-color="#32c1db"/><stop offset="0.67" stop-color="#4b9be0"/><stop offset="1" stop-color="#6484da"/></linearGradient><clipPath id="cO"><path d="M107.03 451.47a319.23 319.23 0 1 0 638.46 0a319.23 319.23 0 1 0 -638.46 0Z"/></clipPath><clipPath id="cI"><path d="M173.85 426.67a266.29 266.29 0 1 0 532.58 0a266.29 266.29 0 1 0 -532.58 0Z"/></clipPath><clipPath id="cIw"><path d="M192.85 426.67a247.29 247.29 0 1 0 494.58 0a247.29 247.29 0 1 0 -494.58 0Z"/></clipPath><clipPath id="cRing"><path clip-rule="evenodd" d="M107.03 451.47a319.23 319.23 0 1 0 638.46 0a319.23 319.23 0 1 0 -638.46 0ZM173.85 426.67a266.29 266.29 0 1 0 532.58 0a266.29 266.29 0 1 0 -532.58 0Z"/></clipPath><filter id="fSh" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3.75"/></filter><path id="tick" d="M684.67 131.57L767.5 132.08L545.22 586.01C466.47 617.68 299.02 653.16 126.96 820.77C254.92 613 449.96 550.82 492.29 512.73Z"/></defs>' +
    '<path clip-path="url(#cO)" fill="url(#gCyan)" d="M395.93 265.9L483.3 265.66L322.48 589.1L256.37 650.16L198.82 660.5Z"/>' +
    '<path clip-path="url(#cI)" fill="url(#gTeal)" d="M223.68 400.07L307.39 395.17L184.42 640.5L93.74 640.5Z"/>' +
    '<path clip-path="url(#cIw)" fill="url(#gRedL)" d="M223.68 400.07L307.39 395.17L184.42 640.5L93.74 640.5Z"/>' +
    '<path fill="url(#gRedR)" d="M478.24 324.53L560.5 328.56L472.23 507.13L357.58 565.89Z"/>' +
    '<path fill-rule="evenodd" fill="url(#gRingOuter)" d="M107.03 451.47a319.23 319.23 0 1 0 638.46 0a319.23 319.23 0 1 0 -638.46 0ZM141.39 439.73a292.41 292.41 0 1 0 584.82 0a292.41 292.41 0 1 0 -584.82 0Z"/>' +
    '<path fill-rule="evenodd" fill="url(#gRingLight)" d="M141.39 439.73a292.41 292.41 0 1 0 584.82 0a292.41 292.41 0 1 0 -584.82 0ZM173.85 426.67a266.29 266.29 0 1 0 532.58 0a266.29 266.29 0 1 0 -532.58 0Z"/>' +
    '<g clip-path="url(#cRing)"><use href="#tick" fill="#000" opacity="0.5" filter="url(#fSh)" transform="translate(10 7)"/></g>' +
    '<use href="#tick" fill="url(#gTick)"/>' +
    '</svg>';

  // Christopher's GitHub profile picture, small: the same picture as assets/people/christopher.jpg, which the
  // People section on the porch shows (fetched once from github.com/drasticstatic.png on 12 December 2026, and
  // used at his own word of that day; PROVENANCE.md). It is written out here for the kit's small lists, for the
  // same reason as the mark. Nothing is ever asked of GitHub when a page is opened.
  var CHRISTOPHER =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><image width="72" height="72" href="data:image/jpeg;base64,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"/></svg>';

  // The tile for a person. Market Athlete, the name Erkan publishes under, gets Erkan's own mark, with a clear
  // ground. Christopher gets his own picture. Anyone else without a picture gets the house's own small mark: a
  // wall, a door standing open and the pilot light. No initials are guessed from a name.
  // Since 12 December 2026 org.css lays the two people's tiles in from the files kept with these pages, round and
  // lit by night, and hides the picture drawn here; the two drawings stay as the kit's fallback.
  function doorAvatar(initials, c1, c2, name) {
    if (name === "Market Athlete") return MARK;
    if (name === "Christopher") return CHRISTOPHER;
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" fill="#15120f"/>' +
      '<path d="M9 25V8h15" fill="none" stroke="#efe9df" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M9 25A17 17 0 0 0 24 8" fill="none" stroke="#ff7752" stroke-width="1.7" stroke-dasharray="2.5 3.5"/>' +
      '<circle cx="21.5" cy="23" r="2.4" fill="#3bc0df"/></svg>'
    );
  }

  /*
   * The house and this record share one address, and so one storage. Two things follow.
   *
   * 1. The light. The house keeps the scheme a visitor chose under "marketathlete-scheme" ("asia" or
   *    "newyork"). These pages arrive in that light, but they do not take it as a choice made here: someone
   *    who has seen the house's welcome is still shown this record's own, "Choose how you arrive", on a first
   *    visit here, with the house's light already picked. Nothing of the house's is written or removed.
   * 2. "Not to remember". If the visitor asked the house not to remember (its answer is kept under
   *    "marketathlete-remember"), or the browser sends the Global Privacy Control signal, then at the start of
   *    each new visit here what these pages kept is cleared, so the welcome is offered again, once a visit. The
   *    kit itself does not read the answer: it keeps its two items from one visit until the start of the next
   *    (here, or in the house, which clears them too).
   *    A visit that is already under way is told from what the browser itself knows: this page was reloaded or
   *    come back to, or an earlier page in this tab (or the page that led here) was one of these pages.
   */
  var KEY = "marketathlete-astrolog";
  var houseLight = null;
  try {
    var asked = localStorage.getItem("marketathlete-remember") === "no" || navigator.globalPrivacyControl === true;
    if (asked) {
      var under = false;
      try {
        var nav = performance.getEntriesByType("navigation")[0];
        if (nav && (nav.type === "reload" || nav.type === "back_forward")) under = true;
        var mine = function (u) { return new URL(u, location.href).origin === location.origin && new URL(u, location.href).pathname.indexOf(LOG + "/") === 0; };
        var g = window.navigation;
        if (!under && g && g.entries) {
          var e = g.entries(), c = g.currentEntry ? g.currentEntry.index : e.length - 1;
          for (var i = 0; i < c; i++) if (mine(e[i].url)) under = true;
        }
        if (!under && document.referrer && mine(document.referrer)) under = true;
      } catch (x) {}
      if (!under) {
        for (var j = localStorage.length - 1; j >= 0; j--) {
          var k = localStorage.key(j);
          if (k && k.indexOf(KEY) === 0) localStorage.removeItem(k);
        }
      }
    } else {
      var v = localStorage.getItem("marketathlete-scheme");
      if (v === "asia" || v === "newyork") houseLight = v;
    }
  } catch (x) {}

  window.ARRIVAL = {
    org: {
      short: "Market Athlete",
      name: "AstroLog",
      motto: "Everything done to Erkan's home, in plain words.",
      about:
        "Erkan publishes as Market Athlete: a futures trader who streams live, a trading coach, and someone who trains. A friend in Erkan's community set up a home for Erkan on GitHub as a gift, and looks after it: a house on the web and a few quiet rooms around it. This record says what was done to it, and when. Erkan decides what stays.",
      mark: { src: LOG + "/assets/favicon.svg" },
      home: {
        label: "marketathlete.github.io",
        href: ROOT + "/",
        text: "Erkan's house on the web: a floor plan drawn in chalk, where every room is a door.",
      },
      welcomeNote: null,
      welcomePlaceholder: "Kept for Erkan: a few words of welcome, in Erkan's own words.",
    },

    // What these pages keep is kept under their own name. The house's light is read above, as the light
    // these pages arrive in; it is not taken as a choice made here (see the note above KEY).
    storage: { key: KEY },

    // The house's two schemes, named for two sessions of the trading day.
    modes: [
      { id: "asia", name: "Asia", note: "Night: chalk on iron. The first scheme for everyone.", swatch: ["#15120f", "#ff7752"], dark: true },
      { id: "newyork", name: "New York", note: "Morning: graphite on steel.", swatch: ["#e7eaec", "#a32e14"], calm: true },
    ],
    defaultMode: houseLight || "asia",

    // Reading mode: one tap for New York, nothing moving, more contrast and a comfortable line length.
    reading: { light: "newyork" },

    news: { sources: [LOG + "/latest.json"] },

    // Nothing drifts behind these pages. Steady only lets menus and windows open with a short movement.
    motions: [
      { id: "still", name: "Still", icon: "pause", note: "Nothing moves unless you touch it." },
      { id: "steady", name: "Steady", icon: "wind", note: "Menus and windows open with a short movement, and a new entry is marked with a brief glow." },
    ],
    defaultMotion: "steady",
    stillMotion: "still",

    // No trail behind the pointer: the house keeps its chalk dust for its own High heat. Take the
    // line out to bring the kit's trail back. The first-visit screen, "Choose how you arrive", is on,
    // as the house's own welcome board is.
    cursor: false,

    wedges: FLAME,

    // No Gravatar for anyone (no domain listed), and no personal email is ever hashed into a page.
    avatar: { shape: "square", roleDomains: [], svg: doorAvatar },

    // No donate page and no pledge: giving is Erkan's decision, and no helper supplies an address.
    essentials: { donate: false },
    give: { enabled: false },

    nav: {
      label: "Market Athlete",
      fold: 1100,
      items: [
        { id: "portal", label: "The house", icon: "house-line", href: ROOT + "/", priority: 1, note: "marketathlete.github.io" },
        { id: "porch", label: "Porch", icon: "door-open", href: LOG + "/", exact: true, priority: 1, note: "This record's front door" },
        { id: "changelog", label: "Changelog", icon: "clock-counter-clockwise", href: LOG + "/changelog", priority: 3, note: "What changed, newest first" },
        { id: "library", label: "Library", icon: "books", href: LOG + "/library", priority: 2, note: "How it works" },
        { id: "ledger", label: "Ledger", icon: "scroll", href: LOG + "/ledger", priority: 2, note: "Every public change, in plain words" },
        { id: "map", label: "Map", icon: "map-trifold", href: LOG + "/map", priority: 2, note: "Every place, with a picture of each" },
        {
          id: "erkan",
          label: "Erkan's pages",
          icon: "broadcast",
          priority: 3,
          items: [
            { id: "youtube", label: "YouTube", icon: "youtube-logo", href: YT, note: "Live streams, shorts and videos" },
            { id: "x", label: "X", icon: "x-logo", href: X, note: "Erkan's posts" },
            { id: "instagram", label: "Instagram", icon: "instagram-logo", href: IG, note: "Erkan's posts, and the links in the bio" },
            { id: "contact", label: "The letterbox", icon: "mailbox", href: ROOT + "/contact/", open: "contact", note: "Where to find Erkan: links to Erkan's own pages only" },
          ],
        },
        {
          id: "about",
          label: "About",
          icon: "info",
          priority: 1,
          items: [
            { id: "roadmap", label: "Roadmap", icon: "path", href: LOG + "/roadmap", note: "What could come next. Erkan's call" },
            { id: "sustainability", label: "Sustainability", icon: "plant", href: LOG + "/sustainability", note: "What keeps these pages running" },
            { id: "reading", label: "Reading room", icon: "stack", href: READING, note: "For visitors: only what an owner lists" },
            { id: "github", label: "GitHub", icon: "github-logo", href: GH, note: "MarketAthlete on GitHub" },
          ],
        },
      ],
    },
    footer: {
      label: "Market Athlete, all the ways around",
      groups: [
        { label: "Explore", icon: "compass", items: ["portal", "porch", "changelog", "library", "ledger", "map"] },
        { label: "Erkan's pages", icon: "broadcast", items: ["youtube", "x", "instagram", "contact"] },
        { label: "About this record", icon: "wrench", items: ["roadmap", "sustainability", "reading", "github", { id: "guide", label: "Welcome guide", icon: "signpost", href: "#welcome", open: "guide" }] },
      ],
      note: "Set up and looked after as a gift by a friend in Erkan's community. Erkan decides what stays. Code MIT, words CC BY-SA 4.0. Market Athlete, the name and the mark, is Erkan's. Nothing here is financial advice.",
    },

    // One window for every way to find Erkan: links to Erkan's own pages only. No address is copied
    // onto these pages. intercept: false, so a plain link to X or Instagram goes straight there.
    contact: {
      title: "Where to find Erkan",
      intro: "Every way here opens a page of Erkan's own. No address is copied onto these pages.",
      intercept: false,
      paths: [
        { kind: "page", label: "The letterbox, in Erkan's house", icon: "mailbox", href: ROOT + "/contact/", action: "Open the letterbox", note: "Every link there goes to a page Erkan runs." },
        { kind: "page", label: "YouTube: Market Athlete", icon: "youtube-logo", href: YT, action: "Open YouTube" },
        { kind: "page", label: "X: market_athlete", icon: "x-logo", href: X, action: "Open X" },
        { kind: "page", label: "Instagram: market.athlete", icon: "instagram-logo", href: IG, action: "Open Instagram" },
        { kind: "github", label: "MarketAthlete on GitHub", href: GH, action: "Open Erkan's home on GitHub", note: "The organisation page, and every room of the home." },
      ],
    },

    dock: { scroll: true },

    record: {
      intro: "This AstroLog has two halves.",
      share:
        "Sharing one change? Every entry and every write-up has its own preview card. Paste its link into a message and it arrives with its title and summary. The <strong>Copy a link</strong> button under each one does the copying.",
      changelog: {
        name: "The changelog",
        text: "Every change to Erkan's house and to Erkan's home on GitHub, newest first. Each entry opens with a one-line summary, with the full story folded underneath.",
        href: LOG + "/changelog",
        label: "Read the changelog",
      },
      library: {
        name: "The library",
        text: "Longer write-ups on how these pages are built and why. The changelog says what changed; the library explains how it works.",
        href: LOG + "/library",
        label: "Open the library",
      },
      ledger: {
        name: "The ledger",
        text: "Every public change to the code of Erkan's home on GitHub, in plain words: grouped by day and by kind, and linked to the change itself. For anyone who'd rather not open GitHub. It refreshes every day.",
        href: LOG + "/ledger",
        label: "Open the ledger",
      },
    },

    sites: {
      portal: {
        name: "marketathlete.github.io",
        what: "Erkan's house on the web: a floor plan drawn in chalk, where every room is a door.",
      },
      astrolog: {
        name: "Erkan's AstroLog",
        what: "This AstroLog is the plain-words record of everything done to Erkan's home on GitHub since it was set up: what changed, when, and why.",
      },
    },

    guide: {
      // Six steps and the way back to the house. No community step: these pages name no community of their own.
      order: ["welcome", "record", "search", "light", "motion", "people", "home"],
      light: {
        text: "These pages wear the house's two schemes, named for two sessions of the trading day: Asia, chalk on iron, and New York, graphite on steel. If you chose one in the house, it is already chosen here.",
      },
      motion: {
        text: "Choose how much moves, how large the text is, and whether you'd like more contrast for reading.",
      },
      people: {
        text: "This home is Erkan's, who publishes as Market Athlete. Every entry says who did the work: so far that is Christopher, a friend in Erkan's community, with Alfred (Claude Code), an AI helper. When Erkan or anyone Erkan invites makes a change, they're credited the way they choose.",
        fine: "No email is used here, and nothing is asked of another site. Erkan's tile is Erkan's own mark. Christopher's is his GitHub profile picture, kept with these pages. Anyone without a picture gets the open door.",
      },
    },
    guideFinale: "You've seen every part. Come in.",

    words: {
      enter: "Come in",
      light: "Scheme",
      drawer: "Scheme & motion",
      lightTitle: "Pick a scheme",
      contact: "The letterbox",
      nothing: "Nothing matches yet. Try a month, a name, or the word scheme.",
      readingNote: "One tap for the calmest page: New York, nothing moving, more contrast and shorter lines. Tap again to go back to how you had it.",
      motionFine: "In the header, the pause button switches motion off and on in one click{reading}.",
      searchActionsHtml: "Actions: type <em>scheme</em>, <em>still</em> or <em>contrast</em> to change how the page looks.",
      guideAgain: "You can open this guide again any time from the scheme and motion drawer, or by pressing ?",
      searchTip: "Anywhere on these pages, any time: every change, write-up and page, and the rooms of Erkan's house.",
    },

    search: {
      sources: [{ url: LOG + "/search.json" }],
      // The rooms of the house, by the names on its plan (marketathlete.github.io, src/data/rooms.ts).
      items: [
        { t: "The front door", k: "the house", i: "house-line", h: ROOT + "/", pin: true, x: "home house plan floor plan market athlete website" },
        { t: "The desk", k: "the house", i: "chart-line", h: ROOT + "/desk/", pin: true, x: "desk trading live sessions clock streams words figures risk" },
        { t: "The training floor", k: "the house", i: "barbell", h: ROOT + "/training/", x: "training fitness drill markets" },
        { t: "The film room", k: "the house", i: "film-strip", h: ROOT + "/film/", x: "film videos streams shorts uploads youtube" },
        { t: "The coach's corner", k: "the house", i: "chalkboard-teacher", h: ROOT + "/coaching/", x: "coach coaching liquidity lab" },
        { t: "The table", k: "the house", i: "fork-knife", h: ROOT + "/table/", x: "table host hosts chair" },
        { t: "The story", k: "the house", i: "book-open-text", h: ROOT + "/story/", x: "story record kept" },
        { t: "The letterbox", k: "the house", i: "mailbox", h: ROOT + "/contact/", x: "contact letterbox links reach find" },
        { t: "The pantry", k: "the house", i: "jar", h: ROOT + "/pantry/", x: "pantry lost wrong address 404" },
        { t: "YouTube: Market Athlete", k: "Erkan's page", i: "youtube-logo", h: YT, x: "video stream live shorts channel" },
        { t: "X: market_athlete", k: "Erkan's page", i: "x-logo", h: X, x: "twitter x posts" },
        { t: "Instagram: market.athlete", k: "Erkan's page", i: "instagram-logo", h: IG, x: "instagram posts" },
        { t: "MarketAthlete on GitHub", k: "GitHub", i: "github-logo", h: GH, x: "organisation organization profile repositories code" },
        { t: "The reading room, for visitors", k: "GitHub", i: "stack", h: READING, x: "reading room public pages" },
        { t: "How the house is built", k: "GitHub", i: "code", h: GH + "/marketathlete.github.io", x: "source code website repository house" },
      ],
    },
  };
})();
