/* ──────────────────────────────────────────────────────────────────────────
   PROFILE CONFIG — fill these in. Leave a value as "" to hide it.
   A link (or the location line) is rendered only when its value is non-empty,
   so nothing here needs a matching change in index.html or styles.css.

   Examples:
     linkedin: "https://www.linkedin.com/in/your-handle/"
     github:   "https://github.com/your-handle"
     telegram: "https://t.me/your-handle"
     location: "City, Country"
   ────────────────────────────────────────────────────────────────────────── */
var PROFILE = {
  linkedin: "https://www.linkedin.com/in/serhii-andreshkiv-a588b921a/",
  github: "",
  telegram: "https://t.me/again_this_guy",
  location: ""
};

(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "theme";

  /* ── Theme: runs immediately (script is in <head>) to avoid a flash ────── */

  function storedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null;
    }
  }

  function queryTheme() {
    // ?theme=dark or ?theme=light forces a theme for this visit (handy for previews).
    var match = /[?&]theme=(light|dark)\b/.exec(window.location.search);
    return match ? match[1] : null;
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function currentTheme() {
    return root.getAttribute("data-theme") || systemTheme();
  }

  var initial = queryTheme() || storedTheme();
  if (initial) root.setAttribute("data-theme", initial);
  root.classList.add("js");

  /* ── Everything below needs the DOM ────────────────────────────────────── */

  document.addEventListener("DOMContentLoaded", function () {
    setUpThemeToggle();
    renderProfileLinks();
    setUpCopyEmail();
  });

  function setUpThemeToggle() {
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    function syncLabel() {
      var next = currentTheme() === "dark" ? "light" : "dark";
      button.setAttribute("aria-label", "Switch to " + next + " theme");
      button.setAttribute("title", "Switch to " + next + " theme");
    }

    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) { /* private mode: the choice just won't persist */ }
      syncLabel();
    });

    // Follow the system setting live as long as the visitor has not chosen.
    if (window.matchMedia) {
      var media = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function () { syncLabel(); };
      if (media.addEventListener) media.addEventListener("change", onChange);
      else if (media.addListener) media.addListener(onChange);
    }

    syncLabel();
  }

  function renderProfileLinks() {
    var items = [];
    var links = [
      { key: "linkedin", label: "LinkedIn" },
      { key: "github", label: "GitHub" },
      { key: "telegram", label: "Telegram" }
    ];

    links.forEach(function (link) {
      var url = String(PROFILE[link.key] || "").trim();
      if (!/^https?:\/\//i.test(url)) return; // empty or not a full URL: skip
      items.push({ label: link.label, url: url });
    });

    var location = String(PROFILE.location || "").trim();
    if (!items.length && !location) return;

    var lists = document.querySelectorAll("[data-profile-links]");
    Array.prototype.forEach.call(lists, function (list) {
      if (location) {
        var place = document.createElement("li");
        place.className = "profile-links__location";
        place.textContent = location;
        list.appendChild(place);
      }
      items.forEach(function (item) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = item.url;
        a.rel = "me noopener";
        a.textContent = item.label;
        var arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.className = "profile-links__arrow";
        arrow.textContent = "\u2197";
        a.appendChild(arrow);
        li.appendChild(a);
        list.appendChild(li);
      });
      list.hidden = false;
    });
  }

  function setUpCopyEmail() {
    var button = document.getElementById("copy-email");
    var status = document.getElementById("copy-status");
    if (!button || !navigator.clipboard || !navigator.clipboard.writeText) return;

    var label = button.querySelector("[data-label]");
    var original = label.textContent;
    var timer = null;
    button.hidden = false;

    button.addEventListener("click", function () {
      navigator.clipboard.writeText(button.getAttribute("data-email")).then(function () {
        label.textContent = "Copied";
        if (status) status.textContent = "Email address copied to clipboard";
        clearTimeout(timer);
        timer = setTimeout(function () {
          label.textContent = original;
          if (status) status.textContent = "";
        }, 2000);
      }).catch(function () {
        // Clipboard blocked: fall back to opening the mail client.
        window.location.href = "mailto:" + button.getAttribute("data-email");
      });
    });
  }
})();

// Easter egg: three hits break the iceberg in the hero; it becomes a paw and reveals the four cats.
(function () {
  // Colours per cat. "ear" and "tail" default to the fur colour.
  var CATS = [
    { name: "Тигрик", latin: "Tigrik", fur: "#e58a2b", stripe: "#3b2210" },
    { name: "Мурчик", latin: "Murchik", fur: "#8a8f98" },
    { name: "Вайтик", latin: "White", fur: "#fbfaf7", ear: "#8a8f98", tail: "#8a8f98" },
    { name: "Іриска", latin: "Iryska", fur: "#cdd1d6" }
  ];
  var HITS_TO_BREAK = 3;
  var HINTS = ["Want to break the ice?", "Good hit. Again!", "One more\u2026"];

  function drawCat(cat, i) {
    var style = "--i:" + i + ";--fur:" + cat.fur + ";--ear:" + (cat.ear || cat.fur) + ";--tail:" + (cat.tail || cat.fur) +
      ";--stripe:" + (cat.stripe || "transparent") + ";--outline:rgba(27,26,24,0.28)";
    return '<li class="kitty" style="' + style + '">' +
      '<svg viewBox="0 0 120 122" aria-hidden="true" focusable="false">' +
      '<path class="kitty__tailline" d="M86 104c18-2 25-16 19-33" /><path class="kitty__tail" d="M86 104c18-2 25-16 19-33" />' +
      '<ellipse class="kitty__fur" cx="58" cy="94" rx="33" ry="25" />' +
      '<path class="kitty__stripes" d="M34 86q5 7 1 15M82 86q-5 7-1 15M58 74v8" />' +
      '<path class="kitty__earfur" d="M27 42 31 8 55 29zM89 42 85 8 61 29z" />' +
      '<path class="kitty__inner" d="M34 34 36 19 47 29zM82 34 80 19 69 29z" />' +
      '<ellipse class="kitty__fur" cx="58" cy="52" rx="36" ry="29" />' +
      '<path class="kitty__stripes" d="M58 24v10M48 26l2.5 9M68 26l-2.5 9M23 49h9M24 57h8M93 49h-9M92 57h-8" />' +
      '<g class="kitty__eyes"><ellipse class="kitty__pupil" cx="44" cy="52" rx="5.2" ry="6.8" /><ellipse class="kitty__pupil" cx="72" cy="52" rx="5.2" ry="6.8" />' +
      '<circle class="kitty__shine" cx="45.8" cy="49.5" r="1.7" /><circle class="kitty__shine" cx="73.8" cy="49.5" r="1.7" /></g>' +
      '<path class="kitty__nose" d="M54.5 62h7l-3.5 4z" /><path class="kitty__mouth" d="M58 66q-4 5-8 2M58 66q4 5 8 2" />' +
      '<ellipse class="kitty__fur" cx="46" cy="114" rx="9" ry="6" /><ellipse class="kitty__fur" cx="70" cy="114" rx="9" ry="6" />' +
      '</svg><span class="kitty__name">' + cat.latin + '</span><span class="kitty__latin" lang="uk">' + cat.name + '</span></li>';
  }

  function start() {
    var ice = document.querySelector("[data-ice]");
    if (!ice) return;
    var button = ice.querySelector("[data-ice-button]");
    var hint = ice.querySelector("[data-ice-hint]");
    var note = document.getElementById("cats-note");
    var row = note.querySelector("[data-cats]");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var hits = 0, broken = false, busy = false;
    ice.hidden = false;
    ice.setAttribute("data-hits", "0");

    function showCats(open) {
      if (open) row.innerHTML = CATS.map(drawCat).join(""); // redrawn each time so the entrance animation replays
      note.hidden = !open;
      button.setAttribute("aria-expanded", String(open));
    }
    function finish() {
      broken = true; busy = false;
      ice.classList.remove("is-shattering", "is-hit");
      ice.classList.add("is-broken");
      hint.textContent = "Ice broken. Meet my cats.";
      button.setAttribute("aria-label", "Show or hide my cats");
      showCats(true);
    }
    function hit() {
      if (busy) return;
      if (broken) { showCats(note.hidden); return; }
      hits += 1;
      if (hits < HITS_TO_BREAK) {
        ice.setAttribute("data-hits", String(hits));
        hint.textContent = HINTS[hits];
        ice.classList.remove("is-hit");
        void ice.offsetWidth; // restart the shake
        ice.classList.add("is-hit");
        return;
      }
      if (calm) { finish(); return; }
      busy = true;
      ice.classList.add("is-shattering");
      window.setTimeout(finish, 600);
    }
    button.addEventListener("click", hit);

    // A link can open the page at a given stage, e.g. ?ice=2 or ?ice=3.
    var preset = /[?&]ice=(\d)/.exec(window.location.search);
    if (preset) {
      var target = Math.min(Number(preset[1]), HITS_TO_BREAK);
      if (target >= HITS_TO_BREAK) finish();
      else if (target > 0) { hits = target; ice.setAttribute("data-hits", String(hits)); hint.textContent = HINTS[hits]; }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();


// Back to top: one of the four cats reaches up and presses the button, each in its own manner.
(function () {
  // "pressAt" is the moment (ms into the animation) the paw lands on the button; "length" is the whole move.
  var PAWS = [
    { id: "tigrik", name: "Tigrik", move: "shy", fur: "#e58a2b", stripe: "#3b2210", bean: "#f2a7b3", pressAt: 1770, length: 2300 },
    { id: "murchik", name: "Murchik", move: "confident", fur: "#8a8f98", bean: "#e7a3ad", pressAt: 495, length: 950 },
    { id: "white", name: "White", move: "aggressive", fur: "#fbfaf7", bean: "#f4aab6", pressAt: 290, length: 900, smack: true },
    { id: "iryska", name: "Iryska", move: "playful", fur: "#cdd1d6", bean: "#f2a7b3", pressAt: 1190, length: 1700 }
  ];
  var SHOW_AFTER = 500; // px scrolled before the button appears

  function start() {
    var button = document.querySelector("[data-to-top]");
    var paw = document.querySelector("[data-paw]");
    var who = document.querySelector("[data-to-top-who]");
    if (!button || !paw) return;
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var busy = false, queue = [], last = null;

    function nextPaw() {
      // Each cat takes one turn per round, in a fresh random order, and never twice in a row.
      if (!queue.length) {
        queue = PAWS.slice().sort(function () { return Math.random() - 0.5; });
        if (queue[0] === last && queue.length > 1) queue.push(queue.shift());
      }
      last = queue.shift();
      return last;
    }
    function onScroll() {
      button.classList.toggle("is-visible", window.scrollY > SHOW_AFTER || busy);
    }
    function goUp() {
      window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    }
    function play(cat) {
      busy = true;
      paw.style.setProperty("--fur", cat.fur);
      paw.style.setProperty("--stripe", cat.stripe || "transparent");
      paw.style.setProperty("--bean", cat.bean);
      paw.removeAttribute("data-move");
      void paw.offsetWidth; // restart the animation
      paw.setAttribute("data-move", cat.move);
      if (who) { who.textContent = cat.name; who.classList.add("is-on"); }
      window.setTimeout(function () {
        button.classList.add("is-pressed");
        if (cat.smack) button.classList.add("is-smacked");
        goUp();
      }, cat.pressAt);
      window.setTimeout(function () { button.classList.remove("is-pressed", "is-smacked"); }, cat.pressAt + 420);
      window.setTimeout(function () {
        paw.removeAttribute("data-move");
        if (who) who.classList.remove("is-on");
        busy = false;
        onScroll();
      }, cat.length + 60);
    }
    button.addEventListener("click", function () {
      if (busy) return;
      if (calm) { goUp(); return; }
      play(nextPaw());
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // A link can play one cat's move directly, e.g. ?paw=white#contact
    var preset = /[?&]paw=(\w+)/.exec(window.location.search);
    if (preset) {
      var chosen = PAWS.filter(function (p) { return p.id === preset[1]; })[0];
      if (chosen) window.addEventListener("load", function () { button.classList.add("is-visible"); play(chosen); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();


// Long technology lists show the main few items; a "+N" chip reveals the rest.
(function () {
  function chip(count, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "more-chip";
    b.textContent = "+" + count;
    b.setAttribute("aria-label", "Show " + count + " more technologies");
    b.addEventListener("click", onClick);
    return b;
  }
  function start() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-collapse]"), function (el) {
      var keep = parseInt(el.getAttribute("data-collapse"), 10);
      if (el.tagName === "UL") {
        var extra = Array.prototype.slice.call(el.children, keep);
        if (extra.length < 2) return;
        extra.forEach(function (li) { li.hidden = true; });
        var holder = document.createElement("li");
        holder.className = "tags__more";
        holder.appendChild(chip(extra.length, function () {
          extra.forEach(function (li) { li.hidden = false; });
          holder.remove();
          if (extra[0]) { extra[0].tabIndex = -1; extra[0].focus(); }
        }));
        el.appendChild(holder);
      } else {
        // A line of text separated by " · ": keep the label, shorten the list.
        var label = el.querySelector(".visually-hidden");
        var full = el.innerHTML;
        var items = el.textContent.replace(label ? label.textContent : "", "").split(" · ");
        if (items.length - keep < 2) return;
        el.textContent = "";
        if (label) el.appendChild(label);
        el.appendChild(document.createTextNode(items.slice(0, keep).join(" · ") + " "));
        el.appendChild(chip(items.length - keep, function () { el.innerHTML = full; }));
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
