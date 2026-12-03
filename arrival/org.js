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

  // Anyone without a GitHub picture gets the house's own small mark: a wall, a door standing open
  // and the pilot light. No initials are guessed from a name.
  function doorAvatar() {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">' +
      '<rect width="32" height="32" fill="#15120f"/>' +
      '<path d="M9 25V8h15" fill="none" stroke="#efe9df" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M9 25A17 17 0 0 0 24 8" fill="none" stroke="#ff7752" stroke-width="1.7" stroke-dasharray="2.5 3.5"/>' +
      '<circle cx="21.5" cy="23" r="2.4" fill="#3bc0df"/></svg>'
    );
  }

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

    // The house keeps the scheme a visitor chose under "marketathlete-scheme" ("asia" or "newyork"),
    // on this same origin. Reading it once means a visitor who chose New York there arrives in New
    // York here. Nothing of the house's is written or removed.
    storage: { key: "marketathlete-astrolog", legacy: { light: "marketathlete-scheme" } },

    // The house's two schemes, named for two sessions of the trading day.
    modes: [
      { id: "asia", name: "Asia", note: "Night: chalk on iron. The first scheme for everyone.", swatch: ["#15120f", "#ff7752"], dark: true },
      { id: "newyork", name: "New York", note: "Morning: graphite on steel.", swatch: ["#e7eaec", "#a32e14"], calm: true },
    ],
    defaultMode: "asia",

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
    avatar: { shape: "circle", roleDomains: [], svg: doorAvatar },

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
        text: "Every entry says who did the work. So far that is a friend in Erkan's community, with Alfred (Claude Code), an AI helper. When Erkan or anyone Erkan invites makes a change, they're credited the way they choose.",
        fine: "Nobody's picture or email is used here: anyone without a GitHub picture gets the open door.",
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
