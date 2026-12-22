(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("toggle");
  var menu = document.getElementById("menu");
  function setMenu(open) {
    if (!nav) return;
    nav.dataset.open = open;
    menu.dataset.open = open;
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle) {
    toggle.addEventListener("click", function () { setMenu(menu.dataset.open !== "true"); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
  }

  /* ---------- Scroll reveals (once) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Gallery image load state ---------- */
  document.querySelectorAll(".shot__frame img").forEach(function (img) {
    var frame = img.parentElement;
    function done() { img.classList.add("loaded"); frame.classList.add("is-loaded"); }
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener("load", done); img.addEventListener("error", done); }
  });

  /* ---------- Tagline: words activate one at a time ---------- */
  var tag = document.getElementById("tagline");
  if (tag) {
    var text = tag.textContent.trim();
    tag.setAttribute("aria-label", text);
    tag.textContent = "";
    var words = text.split(/\s+/).map(function (w, i, arr) {
      var s = document.createElement("span");
      s.className = "w"; s.setAttribute("aria-hidden", "true");
      s.textContent = w;
      tag.appendChild(s);
      if (i < arr.length - 1) tag.appendChild(document.createTextNode(" "));
      return s;
    });
    if (reduce || !("IntersectionObserver" in window)) {
      words.forEach(function (w) { w.classList.add("on"); });
    } else {
      // Trigger line sits 40% up from the bottom of the viewport.
      var wo = new IntersectionObserver(function (entries) {
        var hit = entries.filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return words.indexOf(a.target) - words.indexOf(b.target); });
        hit.forEach(function (e, k) {
          e.target.style.transitionDelay = Math.min(k * 60, 400) + "ms";
          e.target.classList.add("on");
          wo.unobserve(e.target);
        });
      }, { rootMargin: "0px 0px -40% 0px", threshold: 0 });
      words.forEach(function (w) { wo.observe(w); });
    }
  }

  /* ---------- Current section in navigation ---------- */
  var links = document.querySelectorAll("[data-nav]");
  var targets = ["estudio", "servicios", "proyectos", "faq", "contacto"]
    .map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window && targets.length) {
    var current = null;
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) current = en.target.id;
      });
      links.forEach(function (a) {
        if (a.dataset.nav === current) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    targets.forEach(function (t) { so.observe(t); });
    var hero = document.getElementById("inicio");
    if (hero) new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { current = null; links.forEach(function (a) { a.removeAttribute("aria-current"); }); }
    }, { rootMargin: "-40% 0px -55% 0px" }).observe(hero);
  }

  /* ---------- Open the Crisp chat from the contact button ---------- */
  var chatBtn = document.getElementById("open-chat");
  if (chatBtn) {
    chatBtn.addEventListener("click", function () {
      var note = document.getElementById("chat-note");
      window.$crisp = window.$crisp || [];
      // Commands queue until Crisp has loaded, then run.
      window.$crisp.push(["do", "chat:show"]);
      window.$crisp.push(["do", "chat:open"]);
      if (note) note.hidden = true;
      setTimeout(function () {
        if (note && typeof window.$crisp.is !== "function") note.hidden = false;
      }, 3000);
    });
  }
  var heroTree = document.getElementById("hero-tree");
  if (heroTree) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { heroTree.classList.add("in"); io.disconnect(); } });
      }, { threshold: 0.25 });
      io.observe(heroTree);
    } else heroTree.classList.add("in");
  }
})();
