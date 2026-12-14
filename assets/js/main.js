/* Binary Fusion — main.js (no libraries) */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Preview aid: ?hero=light shows the light hero variant for comparison */
  if (new URLSearchParams(location.search).get("hero") === "light") {
    var heroEl = document.querySelector(".hero--b");
    if (heroEl) heroEl.classList.add("hero--light");
  }

  /* Capsule nav: hairline + stronger fill after 80px */
  var capsule = document.querySelector(".capsule");
  if (capsule) {
    var onScroll = function () {
      capsule.classList.toggle("is-scrolled", window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Services dropdown: click/touch toggle (hover handled by CSS) */
  document.querySelectorAll(".has-sub").forEach(function (item) {
    var btn = item.querySelector(".nav-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        item.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".has-sub.is-open").forEach(function (item) {
      if (!item.contains(e.target)) {
        item.classList.remove("is-open");
        var btn = item.querySelector(".nav-toggle");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });
  });

  /* Mobile drawer */
  var menuBtn = document.querySelector(".menu-btn");
  var drawer = document.getElementById("drawer");
  if (menuBtn && drawer) {
    var main = document.getElementById("main");
    var closeTimer;
    var setDrawer = function (open) {
      clearTimeout(closeTimer);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
      if (main) main.inert = open;
      if (open) {
        drawer.hidden = false;
        void drawer.offsetWidth; /* commit display before the fade starts */
        drawer.classList.add("is-open");
        var first = drawer.querySelector("a, button");
        if (first) first.focus();
      } else {
        drawer.classList.remove("is-open");
        closeTimer = setTimeout(function () { drawer.hidden = true; }, reduceMotion ? 0 : 160);
      }
    };
    /* Focus trap: Tab cycles drawer links + the menu button */
    drawer.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var f = drawer.querySelectorAll("a, button");
      var last = f[f.length - 1];
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); menuBtn.focus(); }
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); menuBtn.focus(); }
    });
    menuBtn.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || drawer.hidden) return;
      var f = drawer.querySelectorAll("a, button");
      e.preventDefault();
      (e.shiftKey ? f[f.length - 1] : f[0]).focus();
    });
    menuBtn.addEventListener("click", function () {
      setDrawer(drawer.hidden);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) {
        setDrawer(false);
        menuBtn.focus();
      }
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setDrawer(false);
    });
  }

  /* Expanding service panels — one open at a time, rails toggle */
  document.querySelectorAll(".xpanels").forEach(function (group) {
    group.addEventListener("click", function (e) {
      var rail = e.target.closest(".xpanel__rail");
      if (!rail) return;
      var target = rail.closest(".xpanel");
      group.querySelectorAll(".xpanel").forEach(function (p) {
        var active = p === target;
        p.classList.toggle("is-active", active);
        var r = p.querySelector(".xpanel__rail");
        r.setAttribute("aria-expanded", active ? "true" : "false");
        r.tabIndex = active ? -1 : 0;
      });
    });
  });

  /* Current page in nav (aria-current + underline) */
  var here = location.pathname.replace(/index\.html$/, "");
  document.querySelectorAll(".nav-links a[href^='/'], .drawer a[href^='/']").forEach(function (a) {
    var h = a.getAttribute("href");
    if (h !== "/" && (here === h || (h.length > 1 && here.indexOf(h) === 0 && !a.closest(".sub, .drawer-sub")))) {
      a.setAttribute("aria-current", "page");
    }
  });

  /* Atmosphere orbs pause when their section is off-screen */
  if ("IntersectionObserver" in window && !reduceMotion) {
    document.querySelectorAll(".atmosphere").forEach(function (a) {
      var host = a.parentElement;
      new IntersectionObserver(function (en) {
        host.classList.toggle("is-offscreen", !en[0].isIntersecting);
      }).observe(host);
    });
  }

  /* Scroll reveals — once, max 3 staggered children via .reveal-group.
     Anything already on screen at load shows immediately (no flash). */
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.88) el.classList.add("is-in");
  });
  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0 }
    );
    revealEls.forEach(function (el) { if (!el.classList.contains("is-in")) io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Process rail — fill mapped to scroll progress; step numbers tick slate → blue
     as the fill reaches them. No-JS / reduced-motion: CSS default is fully drawn. */
  var process = document.querySelector(".process");
  var procFill = process && process.querySelector(".proc-fill");
  if (procFill && !reduceMotion) {
    var procRail = procFill.parentNode;
    var procSteps = [].slice.call(process.querySelectorAll(".process-steps li"));
    document.documentElement.classList.add("proc-live");
    var procTicking = false;
    var procUpdate = function () {
      procTicking = false;
      var rect = process.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = (vh * 0.85 - rect.top) / (rect.height + vh * 0.35);
      p = Math.max(0, Math.min(1, p));
      var rr = procRail.getBoundingClientRect();
      var stacked = procSteps.length > 1 &&
        procSteps[1].getBoundingClientRect().top > procSteps[0].getBoundingClientRect().top + 8;
      procFill.style.transform = "scaleX(" + p.toFixed(4) + ")";
      procSteps.forEach(function (li, i) {
        var done;
        if (stacked) {
          done = li.getBoundingClientRect().top < vh * 0.8;
        } else {
          var b = li.querySelector(".process-num").getBoundingClientRect();
          done = rr.left + rr.width * p >= (b.left + b.right) / 2;
        }
        li.classList.toggle("is-done", done);
      });
    };
    var procQueue = function () {
      if (!procTicking) { procTicking = true; requestAnimationFrame(procUpdate); }
    };
    window.addEventListener("scroll", procQueue, { passive: true });
    window.addEventListener("resize", procQueue, { passive: true });
    procUpdate();
  }

  /* ===== Hero 3D mark — mouse-controlled tilt (idle sway is CSS) ===== */
  var markTilt = document.querySelector(".bm3d-tilt");
  if (markTilt && !reduceMotion) {
    var stage = markTilt.closest(".brandstage") || markTilt.parentElement;
    stage.addEventListener("pointermove", function (e) {
      var r = markTilt.getBoundingClientRect();
      var nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);   // -1..1
      var ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      nx = Math.max(-1, Math.min(1, nx));
      ny = Math.max(-1, Math.min(1, ny));
      // CSS transition makes the move slow + swing-y; numbers = max tilt
      markTilt.style.transform =
        "rotateY(" + (nx * 20).toFixed(2) + "deg) rotateX(" +
        (-ny * 16).toFixed(2) + "deg) scale(1.05)";
      // cursor-follow light: bright glow tracks the cursor side,
      // soft depth shadow cast to the opposite side
      var gx = (nx * 26).toFixed(1), gy = (ny * 26).toFixed(1);
      var sx = (-nx * 14).toFixed(1), sy = (-ny * 14).toFixed(1);
      markTilt.style.filter =
        "drop-shadow(" + gx + "px " + gy + "px 38px rgba(0,177,255,0.75)) " +
        "drop-shadow(" + sx + "px " + sy + "px 16px rgba(2,18,40,0.55))";
    });
    stage.addEventListener("pointerleave", function () {
      markTilt.style.transform = "";   // eases back via CSS transition
      markTilt.style.filter = "";      // back to centered base glow
    });
  }

  /* Mobile sticky CTA bar — appears after the hero, hides over the closing CTA */
  var sticky = document.querySelector(".sticky-cta");
  if (sticky) {
    var heroEnd = document.querySelector(".phero, .chero");
    /* hide while the closing CTA or the footer is on screen (never cover the footer) */
    var endZones = [document.querySelector(".cta"), document.querySelector(".footer")].filter(Boolean);
    var inView = new Set();
    if ("IntersectionObserver" in window) {
      var zoneIO = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) inView.add(x.target); else inView.delete(x.target); });
        tick();
      });
      endZones.forEach(function (z) { zoneIO.observe(z); });
    }
    var tick = function () {
      var past = heroEnd ? heroEnd.getBoundingClientRect().bottom < 0 : window.scrollY > 400;
      sticky.classList.toggle("is-active", past && inView.size === 0);
    };
    window.addEventListener("scroll", tick, { passive: true });
    tick();
  }

  /* Contact form: validate, then POST to the form's action (Formspree) */
  var form = document.querySelector("form[data-validate]");
  if (form) {
    var tried = false, busy = false;
    form.noValidate = true;   // no JS: browser validation stays on
    var check = function (el) {
      var field = el.closest(".form-field");
      var bad = !el.value.trim() || (el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      if (field) field.classList.toggle("is-invalid", bad);
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      return !bad;
    };
    /* show "sent" or "not sent", never both */
    var say = function (ok) {
      form.querySelectorAll(".form-status").forEach(function (s) {
        s.hidden = s.classList.contains("form-status--notice") === ok;
        if (!s.hidden) s.focus();
      });
    };
    /* After the first submit attempt, re-check each field as the visitor leaves it */
    form.addEventListener("focusout", function (e) {
      if (tried && e.target.hasAttribute("required")) check(e.target);
    });
    form.addEventListener("submit", function (e) {
      tried = true;
      var firstBad = null;
      form.querySelectorAll("[required]").forEach(function (el) {
        if (!check(el) && !firstBad) firstBad = el;
      });
      if (firstBad) { e.preventDefault(); firstBad.focus(); return; }
      var url = form.getAttribute("action");
      if (url !== "#" && !window.AbortController) return;   // old browser: plain POST
      e.preventDefault();
      if (busy) return;
      if (url === "#") return say(false);   // no endpoint yet: say so, never fake it
      var btn = form.querySelector("[type=submit]"), label = btn.textContent;
      var ac = new AbortController(), t = setTimeout(function () { ac.abort(); }, 15000);
      busy = btn.disabled = true;
      btn.textContent = "Sending\u2026";
      fetch(url, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" }, signal: ac.signal })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); tried = false; say(true); })
        .catch(function () { say(false); })   // failed or timed out: answers stay put
        .then(function () { clearTimeout(t); busy = btn.disabled = false; btn.textContent = label; });
    });
  }

  /* 3D hero mark (Home): load the WebGL bundle only after the page has loaded and the
     main thread is idle, so it never competes with first paint. URL + ?v= live on
     #hero-mark[data-src] in index.html. */
  var mark = document.getElementById("hero-mark");
  if (mark && mark.getAttribute("data-src")) {
    var loadMark = function () {
      var s = document.createElement("script");
      s.type = "module";
      s.src = mark.getAttribute("data-src");
      document.body.appendChild(s);
    };
    var whenIdle = function () {
      if ("requestIdleCallback" in window) requestIdleCallback(loadMark, { timeout: 2000 });
      else setTimeout(loadMark, 200);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
  }

  /* Service panels (Home): rails open one panel at a time */
  var spx = document.querySelector(".spx");
  if (spx) {
    var spxPanels = [].slice.call(spx.querySelectorAll(".spx-panel"));
    spx.addEventListener("click", function (e) {
      var rail = e.target.closest(".spx-rail");
      if (!rail) return;
      var active = rail.closest(".spx-panel");
      spxPanels.forEach(function (p) {
        var on = p === active;
        p.classList.toggle("is-active", on);
        var r = p.querySelector(".spx-rail");
        r.setAttribute("aria-expanded", on ? "true" : "false");
        r.tabIndex = on ? -1 : 0;
      });
    });
  }
})();
