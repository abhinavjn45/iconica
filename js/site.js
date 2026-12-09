/* ICONICA 2027 — shared header and footer, navigation, countdown and hero lattice.
   Loaded synchronously right after <div id="site-header"> so the header paints with the page. */
(function () {
  "use strict";

  var CONFERENCE_START = "2027-11-25T09:00:00+05:30";

  var NAV = [
    { label: "Home", href: "index.html" },
    {
      label: "About",
      items: [
        { label: "About ICONICA 2027", href: "about.html" },
        { label: "Organising Committee", href: "committee.html" },
        { label: "About IEEE", href: "ieee.html" },
        { label: "IEEE Computational Intelligence Society", href: "ieee-cis.html" },
        { label: "CHRIST University", href: "https://christuniversity.in/history", external: true }
      ]
    },
    { label: "Call for Papers", href: "call-for-papers.html" },
    {
      label: "Author’s Hub",
      items: [
        { label: "Important Dates", href: "important-dates.html" },
        { label: "Guidelines for Submission", href: "submission-guidelines.html" },
        { label: "Registration and Fee", href: "registration.html" },
        { label: "Venue and Travel", href: "venue.html" },
        { label: "Activities at a Glance", href: "programme.html" }
      ]
    },
    { label: "Sponsors", href: "sponsors.html" },
    {
      label: "Past Editions",
      items: [
        { label: "ICONICA 2026 website", href: "https://sites.google.com/christuniversity.in/iconica-2026/home", external: true },
        { label: "2026 proceedings on IEEE Xplore", href: "https://ieeexplore.ieee.org/xpl/conhome/11736170/proceeding", external: true }
      ]
    }
  ];

  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (here.indexOf(".") === -1) here = here ? here + ".html" : "index.html";

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }

  function anchor(item, cls) {
    var current = !item.external && item.href === here ? ' aria-current="page"' : "";
    var ext = item.external ? ' target="_blank" rel="noopener"' : "";
    var mark = item.external ? '<span class="ext" aria-hidden="true">↗</span>' : "";
    return '<a' + (cls ? ' class="' + cls + '"' : "") + ' href="' + esc(item.href) + '"' + current + ext + ">" +
      "<span>" + esc(item.label) + "</span>" + mark + "</a>";
  }

  var MARK =
    '<svg viewBox="0 0 34 34" fill="none" aria-hidden="true">' +
    '<rect x="0.75" y="0.75" width="32.5" height="32.5" rx="9.25" stroke="#e2bd6b" stroke-opacity="0.55" stroke-width="1.5"/>' +
    '<path d="M10 10.5 17 17M24 10.5 17 17M17 17v7.5M10 10.5h14" stroke="#e2bd6b" stroke-width="1.4" stroke-linecap="round"/>' +
    '<circle cx="10" cy="10.5" r="2.4" fill="#0a1130" stroke="#e2bd6b" stroke-width="1.4"/>' +
    '<circle cx="24" cy="10.5" r="2.4" fill="#0a1130" stroke="#e2bd6b" stroke-width="1.4"/>' +
    '<circle cx="17" cy="17" r="2.8" fill="#e2bd6b"/>' +
    '<circle cx="17" cy="24.5" r="2.4" fill="#0a1130" stroke="#e2bd6b" stroke-width="1.4"/>' +
    "</svg>";

  function headerHTML() {
    var items = NAV.map(function (entry) {
      if (!entry.items) return '<li class="nav-item">' + anchor(entry, "nav-link") + "</li>";
      var active = entry.items.some(function (i) { return i.href === here; });
      return '<li class="nav-item">' +
        '<button type="button" class="nav-link' + (active ? " is-active" : "") + '" aria-haspopup="true" aria-expanded="false">' +
        esc(entry.label) + '<span class="chev" aria-hidden="true"></span></button>' +
        '<ul class="menu">' + entry.items.map(function (i) { return "<li>" + anchor(i) + "</li>"; }).join("") + "</ul></li>";
    }).join("");

    return '<div class="announce"><div class="wrap">' +
      "<span>ICONICA 2026 conference proceedings are published on IEEE Xplore. Congratulations to all authors.</span>" +
      '<a href="https://ieeexplore.ieee.org/xpl/conhome/11736170/proceeding" target="_blank" rel="noopener">View the proceedings ↗</a>' +
      "</div></div>" +
      '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="ICONICA 2027 home">' + MARK +
      '<span class="brand-text"><span class="brand-name">ICONICA</span><span class="brand-year">2027</span></span></a>' +
      '<button type="button" class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav"><span></span></button>' +
      '<nav class="nav" id="site-nav" aria-label="Main"><ul class="nav-list">' + items + "</ul>" +
      '<div class="nav-cta"><a class="btn btn--gold btn--sm" href="call-for-papers.html">Submit a paper</a></div></nav>' +
      "</div></header>";
  }

  function footerHTML() {
    return '<footer class="site-footer on-ink"><div class="wrap">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<div class="footer-logos"><img src="images/christ-logo.png" alt="CHRIST (Deemed to be University)" width="153" height="52">' +
      '<img src="images/ieee-logo.png" alt="IEEE" width="93" height="52"></div>' +
      "<p>ICONICA 2027 brings together researchers and practitioners to explore emerging technologies and the future of intelligent computing.</p>" +
      '<p><a href="https://www.linkedin.com/company/centre-for-artificial-intelligence-cai-christ-deemed-to-be-university" target="_blank" rel="noopener">Centre for Artificial Intelligence on LinkedIn ↗</a></p>' +
      "</div>" +
      "<div><h2>Useful links</h2><ul>" +
      '<li><a href="https://www.ieee.org/" target="_blank" rel="noopener">IEEE</a></li>' +
      '<li><a href="https://ieeebangalore.org/" target="_blank" rel="noopener">IEEE Bangalore Section</a></li>' +
      '<li><a href="https://cis.ieee.org/" target="_blank" rel="noopener">IEEE Computational Intelligence Society</a></li>' +
      '<li><a href="https://christuniversity.in/" target="_blank" rel="noopener">CHRIST University</a></li>' +
      '<li><a href="https://ieeexplore.ieee.org/xpl/conhome/11736170/proceeding" target="_blank" rel="noopener">ICONICA 2026 proceedings</a></li>' +
      "</ul></div>" +
      "<div><h2>University contact</h2>" +
      '<address class="address">Dharmaram College Post, Hosur Road,<br>Bengaluru – 560029, Karnataka, India</address>' +
      '<dl class="footer-contact"><dt>Telephone</dt><dd><a href="tel:+918040129100">+91 80 4012 9100</a></dd>' +
      '<dt>Email</dt><dd><a href="mailto:mail@christuniversity.in">mail@christuniversity.in</a></dd>' +
      '<dt>Web</dt><dd><a href="https://www.christuniversity.in" target="_blank" rel="noopener">christuniversity.in</a></dd></dl>' +
      '<p class="footer-motto">Excellence and Service</p>' +
      "</div>" +
      "<div><h2>Conference help</h2>" +
      '<dl class="footer-contact"><dt>Primary email</dt><dd><a href="mailto:iconica@christuniversity.in">iconica@christuniversity.in</a></dd>' +
      '<dt>Dr Helen</dt><dd><a href="tel:+919845691317">+91 98456 91317</a></dd>' +
      '<dt>Dr Naived Eapen</dt><dd><a href="tel:+917902272267">+91 79022 72267</a></dd></dl>' +
      "</div>" +
      "</div>" +
      '<div class="footer-base">' +
      "<p>Mission: CHRIST is a nurturing ground for an individual’s holistic development to make effective contribution to the society in a dynamic environment.</p>" +
      "<p>© 2027 ICONICA. Designed and developed by the Centre for Artificial Intelligence, CHRIST (Deemed to be University).</p>" +
      "</div></div></footer>";
  }

  /* ---- Header: inject now ---- */
  var headerSlot = document.getElementById("site-header");
  if (headerSlot) headerSlot.innerHTML = headerHTML();

  function initNav() {
    if (!headerSlot) return;
    var toggle = headerSlot.querySelector(".nav-toggle");
    var root = document.documentElement;

    function setOpen(open) {
      root.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () { setOpen(!root.classList.contains("nav-open")); });

    var buttons = headerSlot.querySelectorAll("button.nav-link");
    function closeMenus(except) {
      buttons.forEach(function (b) {
        if (b !== except) { b.parentNode.classList.remove("is-open"); b.setAttribute("aria-expanded", "false"); }
      });
    }
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var open = btn.parentNode.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
        closeMenus(btn);
      });
    });
    document.addEventListener("click", function (e) { if (!headerSlot.contains(e.target)) closeMenus(null); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeMenus(null); setOpen(false); if (document.activeElement) document.activeElement.blur(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) setOpen(false); });
  }

  /* ---- Countdown ---- */
  function initCountdown() {
    var el = document.querySelector("[data-countdown]");
    if (!el) return;
    var target = new Date(CONFERENCE_START).getTime();
    var slots = {
      d: el.querySelector("[data-d]"), h: el.querySelector("[data-h]"),
      m: el.querySelector("[data-m]"), s: el.querySelector("[data-s]")
    };
    function pad(n) { return n < 10 ? "0" + n : String(n); }
    function tick() {
      var left = Math.max(0, target - Date.now());
      var s = Math.floor(left / 1000);
      slots.d.textContent = Math.floor(s / 86400);
      slots.h.textContent = pad(Math.floor((s % 86400) / 3600));
      slots.m.textContent = pad(Math.floor((s % 3600) / 60));
      slots.s.textContent = pad(s % 60);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---- Hero lattice: a quiet network with signals travelling along its edges ---- */
  function initLattice() {
    var host = document.querySelector("[data-lattice]");
    if (!host) return;
    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    host.insertBefore(canvas, host.firstChild);
    host.classList.add("has-canvas");
    var ctx = canvas.getContext("2d");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nodes = [], edges = [], pulses = [], w = 0, h = 0, raf = 0, visible = true;

    function rand(seed) { var x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); }

    function build() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth; h = host.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = []; edges = []; pulses = [];
      var step = w < 700 ? 74 : 92, cols = Math.ceil(w / step) + 1, rows = Math.ceil(h / step) + 1, i = 0;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          i++;
          var x = c * step + (rand(i) - 0.5) * step * 0.7;
          var y = r * step + (rand(i + 99) - 0.5) * step * 0.7;
          /* density fades out toward the left, where the headline sits */
          var keep = Math.pow(Math.max(0, Math.min(1, (x / w - 0.18) / 0.7)), 1.25);
          if (rand(i + 7) < keep * 0.95) nodes.push({ x: x, y: y, a: keep, r: 1.1 + rand(i + 3) * 1.6, p: rand(i + 5) * 6.28 });
        }
      }
      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < step * 1.45 && rand(a * 31 + b) > 0.42) edges.push({ a: nodes[a], b: nodes[b], o: Math.min(nodes[a].a, nodes[b].a) });
        }
      }
      var count = Math.min(14, Math.floor(edges.length / 12));
      for (var k = 0; k < count; k++) pulses.push({ e: edges[Math.floor(rand(k + 11) * edges.length)], t: rand(k + 17), v: 0.0022 + rand(k + 23) * 0.003 });
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (var i = 0; i < edges.length; i++) {
        var e = edges[i];
        ctx.strokeStyle = "rgba(226,189,107," + (0.2 * e.o).toFixed(3) + ")";
        ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
      }
      for (var n = 0; n < nodes.length; n++) {
        var nd = nodes[n], tw = reduce ? 0.75 : 0.6 + 0.4 * Math.sin(time * 0.0009 + nd.p);
        ctx.fillStyle = "rgba(236,208,140," + (0.62 * nd.a * tw).toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(nd.x, nd.y, nd.r, 0, 6.2832); ctx.fill();
      }
      for (var p = 0; p < pulses.length; p++) {
        var pu = pulses[p], ed = pu.e;
        var x = ed.a.x + (ed.b.x - ed.a.x) * pu.t, y = ed.a.y + (ed.b.y - ed.a.y) * pu.t;
        var g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, "rgba(255,236,190," + (0.95 * ed.o).toFixed(3) + ")");
        g.addColorStop(1, "rgba(255,236,190,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.2832); ctx.fill();
        if (!reduce) {
          pu.t += pu.v;
          if (pu.t >= 1) { pu.t = 0; pu.e = edges[Math.floor(Math.random() * edges.length)]; }
        }
      }
    }

    function loop(t) { draw(t); if (!reduce && visible) raf = requestAnimationFrame(loop); }
    function start() { cancelAnimationFrame(raf); build(); if (edges.length) loop(performance.now()); }

    var resizeTimer;
    window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(start, 150); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        var now = entries[0].isIntersecting;
        if (now && !visible) { visible = true; if (!reduce) raf = requestAnimationFrame(loop); }
        visible = now;
      }).observe(host);
    }
    start();
  }

  /* ---- Portraits fall back to initials when a photo cannot load ---- */
  function initPhotos() {
    document.querySelectorAll(".photo img").forEach(function (img) {
      function drop() { img.remove(); }
      if (img.complete && img.naturalWidth === 0 && img.getAttribute("loading") !== "lazy") drop();
      img.addEventListener("error", drop);
    });
  }

  function ready() {
    var footerSlot = document.getElementById("site-footer");
    if (footerSlot) footerSlot.outerHTML = footerHTML();
    initNav();
    initCountdown();
    initLattice();
    initPhotos();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
})();
