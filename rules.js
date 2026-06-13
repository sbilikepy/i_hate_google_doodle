window.GT_RULES = [

  {
    match: /(^|\.)google\.[a-z.]+$/,
    path: /^\/$|^\/webhp/,
    hide: [
      ".L3eUgb > .o3j99:not(.ikrT4e)",
      "header.gb_y",
      ".FPdoLc",
      "img[data-doodle]"
    ],
    css: ".L3eUgb{justify-content:center !important;min-height:100vh !important;}"
  },

  {
    match: /(^|\.)google\.[a-z.]+$/,
    path: /^\/search/,
    keepNavTabs: ["AI Mode", "Images", "Videos"],
    homeButton: true,
    hide: [
      "#tads",
      "#tadsb",
      "#bottomads",
      "[data-text-ad]",
      "img[data-doodle]"
    ]
  },

  {
    match: /(^|\.)google\.[a-z.]+$/,
    path: /^\/search/,
    notQuery: /[?&]udm=(2|7|28|36|48)/,
    hide: [
      "div[data-initq]",
      "div[data-subtree='mfc']",
      "#bres",
      "#botstuff [role=navigation]",
      "#sfooter"
    ],
    hideByText: [
      { text: "AI Overview", upTo: ".Kevs9" },
      { text: "People also search for", upTo: ".ULSxyf" },
      { text: "Discussions and forums", upTo: ".ULSxyf" },
      { text: "Short videos", upTo: ".ULSxyf" }
    ],
    limit: { item: "#rso > div.MjjYud", has: "h3", keep: 5 }
  }

];
