/* ================================================================
   DOMINIC CAFE & BISTRO — APP LOGIC
   ================================================================ */

(function () {
  "use strict";

  /* ---------- STATE ---------- */
  const LANGS = ["en", "tr", "pl"];
  let currentLang = (localStorage.getItem("dominic_lang") || "en");
  if (!LANGS.includes(currentLang)) currentLang = "en";

  /* ---------- HELPERS ---------- */
  const $  = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  function syncLanguageChrome(lang) {
    if (document.body) {
      document.body.classList.remove("lang-en", "lang-tr", "lang-pl");
      document.body.classList.add("lang-" + lang);
    }
    document.documentElement.setAttribute("lang", lang);
  }

  syncLanguageChrome(currentLang);

  /* Food emoji per category — used in image fallback */
  const FOOD_EMOJI = {
    breakfast:  "🍳",
    toast:      "🥪",
    omelette:   "🍳",
    jacket:     "🥔",
    lunch:      "🍗",
    wraps:      "🌯",
    burgers:    "🍔",
    sandwiches: "🥪",
    panini:     "🥖",
    soup:       "🍲",
    salads:     "🥗",
    picnic:     "🧺",
    hot:        "☕",
    teas:       "🍵",
    iced:       "🧊",
    cold:       "🥤",
    shakes:     "🥤",
    sides:      "🍟",
    kids:       "🍽️",
    desserts:   "🍰"
  };

  /* ---------- WELCOME SPLASH ---------- */
  function hideSplash() {
    const splash = $("#welcome-splash");
    if (!splash) return;
    splash.classList.add("hide");
    document.body.classList.remove("is-loading");
    splash.setAttribute("aria-hidden", "true");
    setTimeout(() => splash.remove(), 900);
  }
  // 3.0s delay then hide
  setTimeout(hideSplash, 3000);
  // Allow tap-to-skip on mobile
  document.addEventListener("click", function once(e) {
    if (e.target.closest("#welcome-splash")) {
      hideSplash();
      document.removeEventListener("click", once);
    }
  });

  /* ---------- LANGUAGE ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("dominic_lang", lang);

    syncLanguageChrome(lang);

    // Update active button
    $$(".lang-btn").forEach(btn => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });

    // Update [data-i18n]
    const dict = (window.UI_I18N || {})[lang] || {};
    $$("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    // Re-render menu sections in new language
    renderMenu();
    renderCategoryChips();
    updateChatbotCopy();
  }

  /* ---------- IMAGE WITH FALLBACK ---------- */
  function imageEl(src, alt, fallbackKey) {
    const fallback = (window.CATEGORY_FALLBACK || {})[fallbackKey] || "";
    const emoji = FOOD_EMOJI[fallbackKey] || "✦";

    return `
      <img src="${src}" alt="${escapeHtml(alt)}" loading="lazy"
           data-fallback="${fallback}" data-emoji="${emoji}"
           onerror="window.__imgFallback && window.__imgFallback(this)">
    `;
  }

  // Escalating fallback: original → category default → emoji placeholder
  window.__imgFallback = function (img) {
    const fb = img.getAttribute("data-fallback");
    const usedFb = img.getAttribute("data-used-fallback");
    if (fb && !usedFb) {
      img.setAttribute("data-used-fallback", "1");
      img.src = fb;
      return;
    }
    // last resort — replace with emoji-styled div
    const parent = img.parentElement;
    if (!parent) return;
    const emoji = img.getAttribute("data-emoji") || "✦";
    const fbDiv = document.createElement("div");
    fbDiv.className = "item-image-fallback";
    fbDiv.textContent = emoji;
    parent.replaceChild(fbDiv, img);
  };

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, ch => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  /* ---------- CATEGORY CHIPS ---------- */
  function renderCategoryChips() {
    const wrap = $("#cat-inner");
    if (!wrap || !window.MENU_DATA) return;
    wrap.innerHTML = window.MENU_DATA.map(sec => `
      <a href="#sec-${sec.id}" class="cat-chip" data-cat="${sec.id}">
        ${escapeHtml(sec.name[currentLang] || sec.name.en)}
      </a>
    `).join("");

    // Smooth scroll active link into view when clicked
    $$(".cat-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
    });
  }

  /* ---------- MENU RENDER ---------- */
  function renderMenu() {
    const root = $("#menu-sections");
    if (!root || !window.MENU_DATA) return;

    root.innerHTML = window.MENU_DATA.map(sec => {
      const items = sec.items.map((it, idx) => `
        <article class="menu-item" data-cat-id="${sec.id}" data-item-idx="${idx}">
          <div class="item-image">
            ${imageEl(it.image, it.name[currentLang] || it.name.en, sec.fallbackKey)}
            <div class="item-tap-cue" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7"/></svg>
            </div>
          </div>
          <div class="item-content">
            <h3 class="item-name">${escapeHtml(it.name[currentLang] || it.name.en)}</h3>
            <p class="item-desc">${escapeHtml(it.desc[currentLang] || it.desc.en)}</p>
            <div class="item-foot">
              <span class="item-price">${escapeHtml(it.price)}</span>
              <span class="item-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg>
              </span>
            </div>
          </div>
        </article>
      `).join("");

      const eyebrow = (sec.tagline?.[currentLang] || sec.tagline?.en || "");

      return `
        <section class="menu-section" id="sec-${sec.id}" data-cat-id="${sec.id}">
          <header class="section-header">
            <span class="section-eyebrow">${escapeHtml(sec.id.replace(/-/g, " "))}</span>
            <h2 class="section-title">${escapeHtml(sec.name[currentLang] || sec.name.en)}</h2>
            ${eyebrow ? `<p class="section-tag">${escapeHtml(eyebrow)}</p>` : ""}
          </header>
          <div class="items-grid">${items}</div>
        </section>
      `;
    }).join("");

    bindCardClicks();
    observeReveal();
    observeSections();
  }

  /* ---------- CARD CLICK → MODAL ---------- */
  function bindCardClicks() {
    $$(".menu-item").forEach(card => {
      card.addEventListener("click", () => {
        const catId = card.dataset.catId;
        const idx = parseInt(card.dataset.itemIdx, 10);
        openModal(catId, idx);
      });
    });
  }

  function openModal(catId, idx) {
    const section = window.MENU_DATA.find(s => s.id === catId);
    if (!section) return;
    const item = section.items[idx];
    if (!item) return;

    const modal = $("#item-modal");
    const img   = $("#modal-img");
    const cat   = $("#modal-cat");
    const title = $("#modal-title");
    const desc  = $("#modal-desc");
    const price = $("#modal-price");

    cat.textContent   = section.name[currentLang] || section.name.en;
    title.textContent = item.name[currentLang] || item.name.en;
    desc.textContent  = item.desc[currentLang] || item.desc.en;
    price.textContent = item.price;

    img.alt = item.name[currentLang] || item.name.en;
    img.removeAttribute("data-used-fallback");
    img.setAttribute("data-fallback", (window.CATEGORY_FALLBACK || {})[section.fallbackKey] || "");
    img.setAttribute("data-emoji", FOOD_EMOJI[section.fallbackKey] || "✦");
    img.onerror = function () { window.__imgFallback(this); };
    img.src = item.image;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#item-modal");
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $$("#item-modal [data-close]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- SCROLL REVEAL ---------- */
  function observeReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".menu-item").forEach(el => el.classList.add("in-view"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (entry.target.dataset.delay || "0ms");
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    $$(".menu-item").forEach((el, i) => {
      el.dataset.delay = ((i % 3) * 70) + "ms";
      io.observe(el);
    });
  }

  /* ---------- ACTIVE SECTION TRACKING ---------- */
  function observeSections() {
    if (!("IntersectionObserver" in window)) return;
    const sections = $$(".menu-section");
    const chips = $$(".cat-chip");

    const setActive = (id) => {
      chips.forEach(c => {
        const isActive = c.dataset.cat === id;
        c.classList.toggle("active", isActive);
        if (isActive) {
          c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    };

    let lastActive = null;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.catId;
          if (id !== lastActive) {
            setActive(id);
            lastActive = id;
          }
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });

    sections.forEach(s => io.observe(s));
  }

  /* ---------- HEADER SCROLL STATE ---------- */
  let lastScrollY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    const header = $("#main-header");
    if (header) header.classList.toggle("scrolled", y > 30);

    // Hero parallax
    const heroBg = $(".hero-bg");
    if (heroBg && y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.25}px) scale(${1.08 + y * 0.0001})`;
    }
    lastScrollY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- MENU ASSISTANT ---------- */
  const CHAT_COPY = {
    en: {
      title: "Menu Assistant",
      hint: "Welcome, I can help with diet options, drinks, desserts and prices.",
      intro: "Welcome to Dominic. Ask me about diet-friendly dishes, hot drinks, cold drinks, iced drinks, desserts or any menu item.",
      placeholder: "Ask about the menu",
      open: "Open menu assistant",
      close: "Close chat",
      send: "Send",
      quick: [
        { label: "Diet", prompt: "diet menu" },
        { label: "Hot", prompt: "hot drinks" },
        { label: "Cold", prompt: "cold drinks" },
        { label: "Iced", prompt: "iced drinks" }
      ],
      answers: {
        diet: "For lighter choices, I would start with these. Please ask the team about allergens or strict dietary needs.",
        hot: "Here are hot drink options:",
        teas: "Here are tea options served in a pot:",
        iced: "Here are iced drink options:",
        cold: "Here are cold drink options:",
        drinks: "Here are the drink sections people usually ask for:",
        found: "I found these matching menu options:",
        category: "Good choices from this part of the menu:",
        noResults: "I could not find an exact match. Try \"latte\", \"diet\", \"cold drinks\", \"kids\" or \"baklava\"."
      }
    },
    tr: {
      title: "Men\u00fc Asistan\u0131",
      hint: "Ho\u015f geldiniz, men\u00fcde diyet se\u00e7enekleri ve i\u00e7ecekler i\u00e7in yard\u0131mc\u0131 olabilirim.",
      intro: "Ho\u015f geldiniz. Bana diyet se\u00e7enekleri, s\u0131cak i\u00e7ecekler, so\u011fuk i\u00e7ecekler, buzlu i\u00e7ecekler, tatl\u0131lar veya herhangi bir \u00fcr\u00fcn sorabilirsiniz.",
      placeholder: "Men\u00fc hakk\u0131nda sor",
      open: "Men\u00fc asistan\u0131n\u0131 a\u00e7",
      close: "Sohbeti kapat",
      send: "G\u00f6nder",
      quick: [
        { label: "Diyet", prompt: "diyet men\u00fc" },
        { label: "S\u0131cak", prompt: "s\u0131cak i\u00e7ecekler" },
        { label: "So\u011fuk", prompt: "so\u011fuk i\u00e7ecekler" },
        { label: "Buzlu", prompt: "buzlu i\u00e7ecekler" }
      ],
      answers: {
        diet: "Daha hafif se\u00e7enekler i\u00e7in bunlara bakabilirsiniz. Alerji veya \u00f6zel diyet i\u00e7in l\u00fctfen ekibe sorun.",
        hot: "S\u0131cak i\u00e7ecek se\u00e7enekleri:",
        teas: "Demlik \u00e7ay se\u00e7enekleri:",
        iced: "Buzlu i\u00e7ecek se\u00e7enekleri:",
        cold: "So\u011fuk i\u00e7ecek se\u00e7enekleri:",
        drinks: "\u0130\u00e7eceklerde en \u00e7ok sorulan b\u00f6l\u00fcmler:",
        found: "Men\u00fcde bunlar\u0131 buldum:",
        category: "Bu b\u00f6l\u00fcmden iyi se\u00e7enekler:",
        noResults: "Tam e\u015fle\u015fme bulamad\u0131m. \"latte\", \"diyet\", \"so\u011fuk i\u00e7ecek\", \"\u00e7ocuk\" veya \"baklava\" deneyin."
      }
    },
    pl: {
      title: "Asystent Menu",
      hint: "Witamy, mog\u0119 pom\u00f3c z opcjami dietetycznymi, napojami, deserami i cenami.",
      intro: "Witamy. Zapytaj o lekkie dania, gor\u0105ce napoje, zimne napoje, mro\u017cone napoje, desery albo dowoln\u0105 pozycj\u0119 menu.",
      placeholder: "Zapytaj o menu",
      open: "Otw\u00f3rz asystenta menu",
      close: "Zamknij czat",
      send: "Wy\u015blij",
      quick: [
        { label: "Dieta", prompt: "menu dietetyczne" },
        { label: "Gor\u0105ce", prompt: "gor\u0105ce napoje" },
        { label: "Zimne", prompt: "zimne napoje" },
        { label: "Mro\u017cone", prompt: "mro\u017cone napoje" }
      ],
      answers: {
        diet: "Na l\u017cejszy wyb\u00f3r poleci\u0142bym te pozycje. Przy alergiach lub specjalnej diecie zapytaj obs\u0142ug\u0119.",
        hot: "Oto gor\u0105ce napoje:",
        teas: "Oto herbaty podawane w dzbanku:",
        iced: "Oto mro\u017cone napoje:",
        cold: "Oto zimne napoje:",
        drinks: "Najcz\u0119\u015bciej pytane sekcje z napojami:",
        found: "Znalaz\u0142em pasuj\u0105ce pozycje w menu:",
        category: "Dobre wybory z tej cz\u0119\u015bci menu:",
        noResults: "Nie znalaz\u0142em dok\u0142adnego wyniku. Spr\u00f3buj \"latte\", \"dieta\", \"zimne napoje\", \"dzieci\" albo \"baklava\"."
      }
    }
  };

  const CHAT_RULES = [
    {
      answer: "iced",
      categories: ["iced-drinks"],
      terms: ["iced", "ice coffee", "iced coffee", "cold coffee", "buzlu", "mrozone", "mrozona"]
    },
    {
      answer: "cold",
      categories: ["cold-drinks"],
      terms: ["cold drink", "cold drinks", "coke", "cola", "fanta", "lemonade", "water", "juice", "rio", "soda", "soft drink", "soguk", "limonata", "portakal suyu", "su", "zimne", "napoj zimny"]
    },
    {
      answer: "hot",
      categories: ["hot-drinks"],
      terms: ["hot drink", "hot drinks", "coffee", "latte", "cappuccino", "espresso", "mocha", "americano", "flat white", "hot chocolate", "sicak", "kahve", "gorace", "kawa"]
    },
    {
      answer: "teas",
      categories: ["teas"],
      terms: ["tea", "teas", "chai", "earl grey", "peppermint", "green tea", "cay", "demlik", "herbata"]
    },
    {
      answer: "drinks",
      categories: ["hot-drinks", "teas", "iced-drinks", "cold-drinks", "shakes"],
      terms: ["drink", "drinks", "beverage", "icecek", "icecekler", "napoje", "napoj"]
    },
    {
      answer: "category",
      categories: ["shakes"],
      terms: ["milkshake", "smoothie", "shake", "mango", "strawberry", "chocolate shake"]
    },
    {
      answer: "category",
      categories: ["desserts"],
      terms: ["dessert", "desserts", "sweet", "cake", "scone", "cream tea", "baklava", "ice cream", "tiramisu", "tatli", "dondurma", "deser"]
    },
    {
      answer: "category",
      categories: ["kids"],
      terms: ["kids", "kid", "children", "child", "cocuk", "cocuk menu", "dzieci"]
    },
    {
      answer: "category",
      categories: ["breakfast"],
      terms: ["breakfast", "full english", "turkish breakfast", "kahvalti", "sniadanie"]
    },
    {
      answer: "category",
      categories: ["omelettes"],
      terms: ["omelette", "omelet", "omlet"]
    },
    {
      answer: "category",
      categories: ["jacket-potato"],
      terms: ["jacket", "potato", "baked potato", "kumpir", "patates", "ziemniak"]
    },
    {
      answer: "category",
      categories: ["wraps"],
      terms: ["wrap", "wraps", "sarma"]
    },
    {
      answer: "category",
      categories: ["burgers"],
      terms: ["burger", "burgers"]
    },
    {
      answer: "category",
      categories: ["sandwiches"],
      terms: ["sandwich", "sandwiches", "sandvic", "kanapka"]
    },
    {
      answer: "category",
      categories: ["panini"],
      terms: ["panini"]
    },
    {
      answer: "category",
      categories: ["salads"],
      terms: ["salad", "salads", "salata", "salatka"]
    },
    {
      answer: "category",
      categories: ["soup"],
      terms: ["soup", "corba", "zupa"]
    },
    {
      answer: "category",
      categories: ["sides"],
      terms: ["side", "sides", "chips", "halloumi", "sujuk", "sucuk", "mozzarella", "onion rings", "jalapeno", "yan"]
    },
    {
      answer: "category",
      categories: ["picnic"],
      terms: ["picnic", "piknik"]
    }
  ];

  function chatCopy() {
    return CHAT_COPY[currentLang] || CHAT_COPY.en;
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/\u0131/g, "i")
      .replace(/\u011f/g, "g")
      .replace(/\u00fc/g, "u")
      .replace(/\u015f/g, "s")
      .replace(/\u00f6/g, "o")
      .replace(/\u00e7/g, "c")
      .replace(/\u0142/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function localize(obj) {
    return (obj && (obj[currentLang] || obj.en)) || "";
  }

  function menuEntries() {
    if (!window.MENU_DATA) return [];
    return window.MENU_DATA.flatMap(section =>
      section.items.map((item, index) => ({ section, item, index }))
    );
  }

  function entryKey(entry) {
    return `${entry.section.id}:${entry.index}`;
  }

  function uniqueEntries(entries, limit) {
    const seen = new Set();
    const out = [];
    entries.forEach(entry => {
      const key = entryKey(entry);
      if (seen.has(key)) return;
      seen.add(key);
      out.push(entry);
    });
    return out.slice(0, limit);
  }

  function entriesFromCategories(ids, limit = 6) {
    const entries = [];
    ids.forEach(id => {
      const section = (window.MENU_DATA || []).find(sec => sec.id === id);
      if (!section) return;
      section.items.forEach((item, index) => entries.push({ section, item, index }));
    });
    return uniqueEntries(entries, limit);
  }

  function findMenuEntries(query, limit = 6) {
    const q = normalizeText(query).trim();
    if (q.length < 2) return [];
    const tokens = q.split(/\s+/).filter(token => token.length > 1 && !["menu", "the", "and", "ile", "ve", "dla"].includes(token));

    return menuEntries()
      .map(entry => {
        const sectionName = normalizeText(Object.values(entry.section.name || {}).join(" "));
        const itemName = normalizeText(Object.values(entry.item.name || {}).join(" "));
        const itemDesc = normalizeText(Object.values(entry.item.desc || {}).join(" "));
        const haystack = `${sectionName} ${itemName} ${itemDesc}`;
        let score = 0;

        if (itemName === q) score += 120;
        if (itemName.includes(q)) score += 70;
        if (itemDesc.includes(q)) score += 28;
        if (sectionName.includes(q)) score += 22;
        if (haystack.includes(q)) score += 18;

        tokens.forEach(token => {
          if (itemName.includes(token)) score += 16;
          if (itemDesc.includes(token)) score += 7;
          if (sectionName.includes(token)) score += 5;
        });

        return { ...entry, score };
      })
      .filter(entry => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);
  }

  function entriesFromSearchTerms(terms, limit = 7) {
    return uniqueEntries(terms.flatMap(term => findMenuEntries(term, 2)), limit);
  }

  function hasAnyTerm(query, terms) {
    return terms.some(term => query.includes(normalizeText(term)));
  }

  function buildChatAnswer(rawQuery) {
    const copy = chatCopy();
    const q = normalizeText(rawQuery).trim();
    const directMatches = findMenuEntries(rawQuery, 6);

    if (directMatches[0] && directMatches[0].score >= 70) {
      return { text: copy.answers.found, entries: directMatches };
    }

    if (hasAnyTerm(q, ["diet", "healthy", "light", "lighter", "vegetarian", "veggie", "vegan", "diyet", "saglikli", "hafif", "vejetaryen", "wegetarian", "lekki"])) {
      const dietEntries = entriesFromSearchTerms([
        "Veggie Breakfast",
        "Halloumi Breakfast",
        "Falafel",
        "Falafel Wrap",
        "Greek Salad",
        "Halloumi & Avocado Salad",
        "Soup of the Day",
        "Hummus with Carrot"
      ]);
      return { text: copy.answers.diet, entries: dietEntries };
    }

    const rule = CHAT_RULES.find(item => hasAnyTerm(q, item.terms));
    if (rule) {
      return {
        text: copy.answers[rule.answer] || copy.answers.category,
        entries: entriesFromCategories(rule.categories, 7)
      };
    }

    if (directMatches.length) {
      return { text: copy.answers.found, entries: directMatches };
    }

    return { text: copy.answers.noResults, entries: entriesFromCategories(["breakfast", "hot-drinks", "cold-drinks"], 5) };
  }

  function updateChatbotCopy() {
    const copy = chatCopy();
    const title = $("#chatbot-title");
    const hint = $("#chatbot-hint");
    const input = $("#chatbot-input");
    const toggle = $("#chatbot-toggle");
    const close = $("#chatbot-close");
    const send = $("#chatbot-send");

    if (title) title.textContent = copy.title;
    if (hint) hint.textContent = copy.hint;
    if (input) {
      input.placeholder = copy.placeholder;
      input.setAttribute("aria-label", copy.placeholder);
    }
    if (toggle) toggle.setAttribute("aria-label", copy.open);
    if (close) close.setAttribute("aria-label", copy.close);
    if (send) send.setAttribute("aria-label", copy.send);

    $$("#chatbot-quick button").forEach((btn, index) => {
      const item = copy.quick[index];
      if (!item) return;
      btn.textContent = item.label;
      btn.dataset.chatPrompt = item.prompt;
    });
  }

  function hideChatHint() {
    const hint = $("#chatbot-hint");
    if (hint) hint.classList.add("hide");
  }

  let chatbotIntroShown = false;

  function addChatMessage(role, text, entries = []) {
    const messages = $("#chatbot-messages");
    if (!messages) return;

    const bubble = document.createElement("div");
    bubble.className = `chat-msg ${role}`;

    const lines = String(text).split("\n");
    lines.forEach((line, index) => {
      if (index) bubble.appendChild(document.createElement("br"));
      bubble.appendChild(document.createTextNode(line));
    });

    if (entries.length) {
      const results = document.createElement("div");
      results.className = "chat-results";

      entries.forEach(entry => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "chat-result";
        button.dataset.catId = entry.section.id;
        button.dataset.itemIdx = String(entry.index);

        const name = document.createElement("strong");
        name.textContent = localize(entry.item.name);

        const meta = document.createElement("span");
        meta.textContent = `${localize(entry.section.name)} · ${entry.item.price}`;

        button.appendChild(name);
        button.appendChild(meta);
        results.appendChild(button);
      });

      bubble.appendChild(results);
    }

    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function showChatIntro() {
    if (chatbotIntroShown) return;
    addChatMessage("bot", chatCopy().intro);
    chatbotIntroShown = true;
  }

  function openChatbot() {
    const panel = $("#chatbot-panel");
    const toggle = $("#chatbot-toggle");
    const input = $("#chatbot-input");
    if (!panel || !toggle) return;

    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    hideChatHint();
    showChatIntro();
    if (input) setTimeout(() => input.focus(), 80);
  }

  function closeChatbot() {
    const panel = $("#chatbot-panel");
    const toggle = $("#chatbot-toggle");
    if (!panel || !toggle) return;

    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
  }

  function handleChatPrompt(value) {
    const query = String(value || "").trim();
    if (!query) return;

    addChatMessage("user", query);
    const answer = buildChatAnswer(query);
    setTimeout(() => addChatMessage("bot", answer.text, answer.entries), 180);
  }

  function initChatbot() {
    const panel = $("#chatbot-panel");
    const toggle = $("#chatbot-toggle");
    const close = $("#chatbot-close");
    const form = $("#chatbot-form");
    const input = $("#chatbot-input");
    const quick = $("#chatbot-quick");
    const messages = $("#chatbot-messages");

    if (!panel || !toggle || !form || !input || !messages) return;

    updateChatbotCopy();
    setTimeout(hideChatHint, 8500);

    toggle.addEventListener("click", () => {
      if (panel.classList.contains("open")) closeChatbot();
      else openChatbot();
    });

    if (close) close.addEventListener("click", closeChatbot);

    form.addEventListener("submit", event => {
      event.preventDefault();
      const value = input.value;
      input.value = "";
      handleChatPrompt(value);
    });

    if (quick) {
      quick.addEventListener("click", event => {
        const btn = event.target.closest("[data-chat-prompt]");
        if (!btn) return;
        openChatbot();
        handleChatPrompt(btn.dataset.chatPrompt);
      });
    }

    messages.addEventListener("click", event => {
      const result = event.target.closest(".chat-result");
      if (!result) return;
      openModal(result.dataset.catId, parseInt(result.dataset.itemIdx, 10));
    });
  }

  /* ---------- INIT ---------- */
  function init() {
    // Year in footer
    const y = $("#year"); if (y) y.textContent = new Date().getFullYear();

    // Bind language switcher
    $$(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // First render in chosen language
    applyLanguage(currentLang);
    initChatbot();

    // Smooth-scroll for in-page anchors that aren't category chips
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href").slice(1);
        if (!id) return;
        const target = document.getElementById(id);
        if (target) {
          e.preventDefault();
          const offset = 110; // header + cat-nav
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
