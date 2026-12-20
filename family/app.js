(function () {
  "use strict";
  var D = window.FAMILY_DATA;
  var STORE = "familyTrainingHub.v1";
  var app = document.getElementById("app");

  function load() { try { return JSON.parse(localStorage.getItem(STORE) || "{}") || {}; } catch (err) { return {}; } }
  function save(s) { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (err) {} }
  var store = load();
  store.checks = store.checks || {};
  store.prefs = store.prefs || {};
  store.habits = store.habits || {};

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function todayKey() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function todayLabel() { var d = new Date(); return String(d.getMonth() + 1).padStart(2, "0") + "/" + String(d.getDate()).padStart(2, "0"); }

  var DEFAULTS = {
    ryan: { loc: "home", win: "vm" },
    caynan: { phase: "pre", pre: "vm" },
    micah: { phase: "bb", wk: "vm" }
  };
  // Default the VertiMax window from today's date: from 1/11/2027 use the post-VertiMax plans.
  (function () {
    var d = new Date();
    if (d >= new Date(2027, 0, 11)) { DEFAULTS.ryan.win = "later"; DEFAULTS.caynan.pre = "later"; DEFAULTS.micah.wk = "later"; }
    if (d >= new Date(2027, 0, 29)) DEFAULTS.caynan.phase = "feb";
    if (d >= new Date(2027, 2, 1)) { DEFAULTS.caynan.phase = "conf"; DEFAULTS.micah.phase = "flip"; }
  })();

  function prefs(id) { return Object.assign({}, DEFAULTS[id], store.prefs[id] || {}); }

  function route() {
    var h = (location.hash || "").replace(/^#\/?/, "").toLowerCase();
    return D.athletes[h] ? h : "";
  }

  function topbar(active) {
    var html = '<header class="topbar"><a class="brand" href="#" data-nav="home">Family <span>Training</span></a><nav class="switcher" aria-label="Athletes">';
    html += '<a href="#" class="sw' + (active ? "" : " on") + '" data-nav="home">All Athletes</a>';
    D.order.forEach(function (id) {
      html += '<a href="#' + id + '" class="sw sw-' + id + (active === id ? " on" : "") + '">' + esc(D.athletes[id].name) + "</a>";
    });
    return html + "</nav></header>";
  }

  function landing() {
    var html = topbar("");
    html += '<section class="hero"><p class="eyebrow">Family Training · 2026–2027</p><h1>Pick your name</h1><p class="sub">Tap your card to open your program. Weights and VertiMax through 1/8, standard gym, band, med-ball, and plyo work from 1/11.</p></section>';
    html += '<section class="cards">';
    D.order.forEach(function (id) {
      var a = D.athletes[id];
      html += '<a class="card card-' + id + '" href="#' + id + '"><span class="avatar">' + esc(a.name.charAt(0)) + '</span><span class="card-name">' + esc(a.name) + '</span><span class="card-meta">' + esc(a.cardMeta) + '</span><span class="card-go">Open program →</span></a>';
    });
    html += "</section>";
    html += '<p class="tip">Bookmark your link: <code>#ryan</code> · <code>#caynan</code> · <code>#micah</code></p>';
    html += footer();
    app.innerHTML = html;
    document.body.className = "page-home";
    document.title = "Family Training";
  }

  function footer() {
    return '<footer class="foot"><p>Training plans built from Driveline and Summers Method programs · not medical advice.</p><p><a href="legacy-home.html">Previous training pages</a></p><p class="credit">Exercise muscle data by <a href="https://movekit.com" target="_blank" rel="noopener">MoveKit</a>, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener nofollow">CC BY 4.0</a>. Demo videos are public Vimeo/YouTube videos from their creators.</p></footer>';
  }

  function seg(athleteId, ctrl, value) {
    var html = '<div class="seg-wrap"><span class="seg-label">' + esc(ctrl.label) + '</span><div class="seg" role="tablist">';
    ctrl.options.forEach(function (o) {
      html += '<button type="button" class="seg-btn' + (value === o[0] ? " on" : "") + '" data-ctrl="' + esc(ctrl.id) + '" data-val="' + esc(o[0]) + '" role="tab" aria-selected="' + (value === o[0]) + '">' + esc(o[1]) + "</button>";
    });
    return html + "</div></div>";
  }

  function table(t) {
    var html = '<div class="table-wrap"><table><thead><tr>';
    t.columns.forEach(function (c) { html += "<th>" + esc(c) + "</th>"; });
    html += "</tr></thead><tbody>";
    t.rows.forEach(function (r) { html += "<tr>" + r.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; });
    return html + "</tbody></table></div>";
  }


  var DM = window.DEMO_MAP || {};
  var openDrawers = {};

  function embedUrl(u) {
    var m;
    if ((m = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/))) return "https://www.youtube-nocookie.com/embed/" + m[1] + "?rel=0&playsinline=1";
    if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/))) return "https://player.vimeo.com/video/" + m[1] + (m[2] ? "?h=" + m[2] : "");
    return u;
  }

  // Front/back body diagram; regions tagged with MoveKit muscle names.
  function bodySVG(primary, secondary) {
    function cls(names) {
      for (var i = 0; i < names.length; i++) if (primary.indexOf(names[i]) >= 0) return "m pri";
      for (var j = 0; j < names.length; j++) if (secondary.indexOf(names[j]) >= 0) return "m sec";
      return "m";
    }
    function el(tag, attrs, names) {
      var a = "";
      for (var k in attrs) a += " " + k + '="' + attrs[k] + '"';
      return "<" + tag + a + ' class="' + cls(names) + '"><title>' + esc(names.join(" / ")) + "</title></" + tag + ">";
    }
    var base = '<g class="body-base">' +
      '<circle cx="50" cy="15" r="10"/>' +
      '<rect x="45" y="24" width="10" height="6" rx="2"/>' +
      '<path d="M32 30 Q50 26 68 30 L65 62 Q50 66 35 62 Z"/>' +
      '<path d="M31 31 L22 36 L17 70 L23 71 L30 44 Z"/>' +
      '<path d="M69 31 L78 36 L83 70 L77 71 L70 44 Z"/>' +
      '<path d="M17 71 L14 92 L20 93 L23 72 Z"/>' +
      '<path d="M83 71 L86 92 L80 93 L77 72 Z"/>' +
      '<path d="M36 63 L34 110 L45 110 L48 68 Z"/>' +
      '<path d="M64 63 L66 110 L55 110 L52 68 Z"/>' +
      '<path d="M35 111 L36 146 L44 146 L45 111 Z"/>' +
      '<path d="M65 111 L64 146 L56 146 L55 111 Z"/>' +
      '</g>';
    var front = base +
      el("circle", { cx: 50, cy: 15, r: 6 }, ["Neck"]) +
      el("ellipse", { cx: 27, cy: 35, rx: 6, ry: 5 }, ["Shoulders"]) +
      el("ellipse", { cx: 73, cy: 35, rx: 6, ry: 5 }, ["Shoulders"]) +
      el("path", { d: "M36 33 Q43 31 49 34 L49 45 Q42 47 36 43 Z" }, ["Chest"]) +
      el("path", { d: "M64 33 Q57 31 51 34 L51 45 Q58 47 64 43 Z" }, ["Chest"]) +
      el("ellipse", { cx: 24, cy: 46, rx: 4.5, ry: 9 }, ["Biceps"]) +
      el("ellipse", { cx: 76, cy: 46, rx: 4.5, ry: 9 }, ["Biceps"]) +
      el("path", { d: "M18 60 L23 60 L21 80 L16 80 Z" }, ["Forearms"]) +
      el("path", { d: "M82 60 L77 60 L79 80 L84 80 Z" }, ["Forearms"]) +
      el("rect", { x: 41, y: 46, width: 18, height: 17, rx: 4 }, ["Core"]) +
      el("path", { d: "M36 47 L40 47 L40 62 L35 61 Z" }, ["Core", "Obliques"]) +
      el("path", { d: "M64 47 L60 47 L60 62 L65 61 Z" }, ["Core", "Obliques"]) +
      el("path", { d: "M45 66 L49 68 L47 80 L44 78 Z" }, ["Adductors"]) +
      el("path", { d: "M55 66 L51 68 L53 80 L56 78 Z" }, ["Adductors"]) +
      el("path", { d: "M36 66 L44 66 L45 104 L36 106 Z" }, ["Quadriceps", "Hip flexors"]) +
      el("path", { d: "M64 66 L56 66 L55 104 L64 106 Z" }, ["Quadriceps", "Hip flexors"]) +
      el("path", { d: "M36 114 L40 114 L40 142 L37 142 Z" }, ["Tibialis"]) +
      el("path", { d: "M64 114 L60 114 L60 142 L63 142 Z" }, ["Tibialis"]);
    var back = base +
      el("path", { d: "M40 28 L60 28 L56 40 L44 40 Z" }, ["Trapezius", "Upper back"]) +
      el("ellipse", { cx: 27, cy: 35, rx: 6, ry: 5 }, ["Shoulders", "Rear shoulders", "Rotator cuff"]) +
      el("ellipse", { cx: 73, cy: 35, rx: 6, ry: 5 }, ["Shoulders", "Rear shoulders", "Rotator cuff"]) +
      el("path", { d: "M37 40 L63 40 L61 56 L39 56 Z" }, ["Back", "Upper back", "Lats"]) +
      el("rect", { x: 42, y: 56, width: 16, height: 8, rx: 2 }, ["Lower Back"]) +
      el("ellipse", { cx: 24, cy: 46, rx: 4.5, ry: 9 }, ["Triceps"]) +
      el("ellipse", { cx: 76, cy: 46, rx: 4.5, ry: 9 }, ["Triceps"]) +
      el("path", { d: "M18 60 L23 60 L21 80 L16 80 Z" }, ["Forearms"]) +
      el("path", { d: "M82 60 L77 60 L79 80 L84 80 Z" }, ["Forearms"]) +
      el("path", { d: "M36 64 Q50 62 64 64 L63 78 Q50 82 37 78 Z" }, ["Glutes"]) +
      el("path", { d: "M36 80 L48 81 L46 106 L36 106 Z" }, ["Hamstrings"]) +
      el("path", { d: "M64 80 L52 81 L54 106 L64 106 Z" }, ["Hamstrings"]) +
      el("ellipse", { cx: 40, cy: 124, rx: 4.5, ry: 12 }, ["Calves"]) +
      el("ellipse", { cx: 60, cy: 124, rx: 4.5, ry: 12 }, ["Calves"]);
    return '<div class="bodymap"><figure><svg viewBox="0 0 100 152" role="img" aria-label="Front muscles">' + front + '</svg><figcaption>Front</figcaption></figure>' +
      '<figure><svg viewBox="0 0 100 152" role="img" aria-label="Back muscles">' + back + '</svg><figcaption>Back</figcaption></figure></div>';
  }

  function pills(list, kind) {
    return list.map(function (m) { return '<span class="pill ' + kind + '">' + esc(m) + "</span>"; }).join("");
  }

  function drawer(key, it, d) {
    var h = '<div class="drawer" id="dw-' + esc(key) + '" hidden>';
    var vids = d.videos || [];
    if (vids.length) {
      h += '<div class="dw-sec"><h4>Video demo' + (vids.length > 1 ? "s" : "") + "</h4>";
      if (vids.length > 1) {
        h += '<div class="vtabs">';
        vids.forEach(function (v, i) { h += '<button type="button" class="vtab' + (i === 0 ? " on" : "") + '" data-vsrc="' + esc(embedUrl(v.url)) + '" data-vlabel="' + esc(v.label) + '">' + esc(v.label) + "</button>"; });
        h += "</div>";
      }
      h += '<div class="player" data-player data-src="' + esc(embedUrl(vids[0].url)) + '" data-label="' + esc(vids[0].label) + '"></div>';
      h += '<p class="dw-links">';
      vids.forEach(function (v) { h += '<a href="' + esc(v.url) + '" target="_blank" rel="noopener">' + esc(v.label) + " ↗</a> "; });
      h += "</p></div>";
    }
    if ((d.primary || []).length || (d.secondary || []).length) {
      h += '<div class="dw-sec muscles"><h4>Muscles worked</h4><div class="muscle-grid">' + bodySVG(d.primary || [], d.secondary || []);
      h += '<div class="muscle-lists">';
      if ((d.primary || []).length) h += '<p class="ml-label"><span class="dot pri"></span>Primary</p><div class="pills">' + pills(d.primary, "pri") + "</div>";
      if ((d.secondary || []).length) h += '<p class="ml-label"><span class="dot sec"></span>Secondary</p><div class="pills">' + pills(d.secondary, "sec") + "</div>";
      if ((d.equipment || []).length) h += '<p class="ml-label">Equipment</p><div class="pills">' + pills(d.equipment, "eq") + "</div>";
      h += "</div></div></div>";
    }
    if ((d.cues || []).length) {
      h += '<div class="dw-sec"><h4>Coaching cues</h4><ul class="cues">';
      d.cues.forEach(function (c) { h += "<li>" + esc(c) + "</li>"; });
      h += "</ul></div>";
    }
    if ((d.mk || []).length) {
      h += '<p class="dw-credit">Muscle data: <a href="https://movekit.com" target="_blank" rel="noopener">MoveKit</a> (' + esc(d.mk.map(function (m) { return m.name; }).join(", ")) + "), CC BY 4.0</p>";
    }
    return h + "</div>";
  }

  function checkId(athlete, viewKey, dayId, idx) { return athlete + "|" + viewKey + "|" + dayId + "|" + idx; }

  function dayCard(athlete, viewKey, day) {
    var done = 0;
    var items = day.items.map(function (it, i) {
      var id = checkId(athlete, viewKey, day.id, i);
      var on = !!store.checks[id];
      if (on) done++;
      var d = DM[it.title] || null;
      var key = (athlete + "-" + viewKey + "-" + day.id + "-" + i).replace(/[^\w-]/g, "_");
      var isOpen = !!openDrawers[key];
      var h = '<li class="ex' + (on ? " done" : "") + (isOpen ? " open" : "") + '"><div class="ex-row"><label class="ex-main"><input type="checkbox" data-check="' + esc(id) + '"' + (on ? " checked" : "") + '><span class="box" aria-hidden="true"></span><span class="ex-text">';
      h += '<span class="ex-title"><span class="lead">' + esc(it.lead) + "</span> " + esc(it.title) + "</span>";
      if (it.detail) h += '<span class="ex-detail">' + esc(it.detail) + "</span>";
      if (d && (d.primary || []).length) h += '<span class="tags">' + d.primary.slice(0, 3).map(function (m) { return '<span class="tag">' + esc(m) + "</span>"; }).join("") + "</span>";
      h += "</span></label>";
      if (d && ((d.videos || []).length || (d.primary || []).length)) {
        var label = (d.videos || []).length ? "▶ Demo" : "Muscles";
        h += '<button type="button" class="demo" data-drawer="' + esc(key) + '" aria-expanded="' + isOpen + '" aria-controls="dw-' + esc(key) + '">' + (isOpen ? "✕ Close" : label) + "</button>";
      }
      h += "</div>";
      if (d) h += drawer(key, it, d).replace(isOpen ? " hidden>" : "@@", isOpen ? ">" : "@@");
      return h + "</li>";
    }).join("");
    var html = '<section class="day" data-day="' + esc(day.id) + '"><div class="day-head"><div><h3>' + esc(day.title) + "</h3>" + (day.sub ? '<p class="day-sub">' + esc(day.sub) + "</p>" : "") + '</div><div class="day-tools"><span class="progress" data-progress>' + done + "/" + day.items.length + '</span><button type="button" class="reset" data-reset="' + esc(athlete + "|" + viewKey + "|" + day.id + "|") + '">Reset Day</button></div></div>';
    return html + '<ul class="ex-list">' + items + "</ul></section>";
  }

  function habits(a) {
    var key = a.id + "|" + todayKey();
    var h = store.habits[key] || {};
    var done = a.habits.filter(function (x) { return h[x.id]; }).length;
    var html = '<section class="day habits"><div class="day-head"><div><h3>Daily habits · ' + esc(todayLabel()) + '</h3><p class="day-sub">Resets each day</p></div><div class="day-tools"><span class="progress">' + done + "/" + a.habits.length + '</span><button type="button" class="reset" data-habit-reset="1">Reset Day</button></div></div><ul class="ex-list">';
    a.habits.forEach(function (x) {
      var on = !!h[x.id];
      html += '<li class="ex' + (on ? " done" : "") + '"><label class="ex-main"><input type="checkbox" data-habit="' + esc(x.id) + '"' + (on ? " checked" : "") + '><span class="box" aria-hidden="true"></span><span class="ex-text"><span class="ex-title">' + esc(x.label) + '</span><span class="ex-detail">' + esc(x.detail) + "</span></span></label></li>";
    });
    return html + "</ul></section>";
  }

  function athletePage(id) {
    var a = D.athletes[id];
    var s = prefs(id);
    var v = a.view(s);
    var html = topbar(id);
    html += '<section class="ahead ahead-' + id + '"><p class="eyebrow">' + esc(a.tagline) + "</p><h1>" + esc(a.name) + '</h1><div class="stats">';
    a.stats.forEach(function (st) {
      html += '<div class="stat' + (st.warn ? " warn" : "") + '"><span class="stat-v">' + esc(st.value) + '</span><span class="stat-l">' + esc(st.label) + '</span><span class="stat-d">' + esc(st.detail) + "</span></div>";
    });
    html += "</div></section>";
    if (a.note) html += '<div class="note"><strong>' + esc(a.note.lead) + ":</strong> " + esc(a.note.text) + "</div>";
    html += '<div class="controls">';
    (a.controls || []).forEach(function (c) { html += seg(id, c, s[c.id]); });
    if (a.subControls) a.subControls(s).forEach(function (c) { html += seg(id, c, s[c.id]); });
    html += "</div>";

    html += '<div class="days">';
    v.days.forEach(function (d) { html += dayCard(id, v.key, d); });
    if (a.habits) html += habits(a);
    html += "</div>";

    if (v.week) {
      html += '<details class="panel"><summary>' + esc(v.heading || "The week") + (v.weekCaption ? '<span class="cap">' + esc(v.weekCaption) + "</span>" : "") + "</summary>";
      if (v.intro) html += "<p>" + esc(v.intro) + "</p>";
      html += table(v.week) + "</details>";
    }
    if (a.schedule && (!a.schedule.onlyPhase || a.schedule.onlyPhase === s.phase)) {
      html += '<details class="panel"><summary>' + esc(a.schedule.title) + "</summary>" + table(a.schedule) + "</details>";
    }
    html += footer();
    var y = window.scrollY;
    app.innerHTML = html;
    document.body.className = "page-athlete page-" + id;
    document.title = a.name + " · Family Training";
    return y;
  }


  function startPlayer(pl) {
    if (!pl || pl.querySelector("iframe")) return;
    var f = document.createElement("iframe");
    f.src = pl.getAttribute("data-src");
    f.title = pl.getAttribute("data-label") || "Demo video";
    f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("loading", "lazy");
    f.referrerPolicy = "strict-origin-when-cross-origin";
    pl.appendChild(f);
  }
  function stopPlayers(scope) { (scope || document).querySelectorAll("[data-player] iframe").forEach(function (f) { f.remove(); }); }

  var current = null;
  function render(keepScroll) {
    var id = route();
    if (!id) { landing(); current = ""; window.scrollTo(0, 0); return; }
    var y = athletePage(id);
    if (keepScroll && current === id) window.scrollTo(0, y); else window.scrollTo(0, 0);
    current = id;
  }

  document.addEventListener("click", function (ev) {
    var dw = ev.target.closest("[data-drawer]");
    if (dw) {
      var k = dw.getAttribute("data-drawer");
      var panel = document.getElementById("dw-" + k);
      var opening = panel.hasAttribute("hidden");
      if (opening) { panel.removeAttribute("hidden"); openDrawers[k] = 1; } else { panel.setAttribute("hidden", ""); delete openDrawers[k]; stopPlayers(panel); }
      dw.setAttribute("aria-expanded", String(opening));
      dw.textContent = opening ? "✕ Close" : (dw.closest(".ex").querySelector("[data-player]") ? "▶ Demo" : "Muscles");
      dw.closest(".ex").classList.toggle("open", opening);
      if (opening) startPlayer(panel.querySelector("[data-player]"));
      return;
    }
    var vt = ev.target.closest("[data-vsrc]");
    if (vt) {
      var pl = vt.closest(".dw-sec").querySelector("[data-player]");
      vt.parentNode.querySelectorAll(".vtab").forEach(function (b) { b.classList.toggle("on", b === vt); });
      pl.setAttribute("data-src", vt.getAttribute("data-vsrc"));
      pl.setAttribute("data-label", vt.getAttribute("data-vlabel"));
      pl.innerHTML = "";
      startPlayer(pl);
      return;
    }
    var t = ev.target.closest("[data-nav],[data-ctrl],[data-reset],[data-habit-reset]");
    if (!t) return;
    if (t.hasAttribute("data-nav")) {
      ev.preventDefault();
      if (location.hash) history.pushState(null, "", location.pathname + location.search);
      render(false);
      return;
    }
    var id = route();
    if (!id) return;
    if (t.hasAttribute("data-ctrl")) {
      var p = prefs(id); p[t.getAttribute("data-ctrl")] = t.getAttribute("data-val");
      store.prefs[id] = p; save(store); render(true); return;
    }
    if (t.hasAttribute("data-reset")) {
      var prefix = t.getAttribute("data-reset");
      Object.keys(store.checks).forEach(function (k) { if (k.indexOf(prefix) === 0) delete store.checks[k]; });
      save(store); render(true); return;
    }
    if (t.hasAttribute("data-habit-reset")) {
      delete store.habits[id + "|" + todayKey()];
      save(store); render(true);
    }
  });

  document.addEventListener("change", function (ev) {
    var el = ev.target;
    var id = route();
    if (!id) return;
    if (el.matches("input[data-check]")) {
      var k = el.getAttribute("data-check");
      if (el.checked) store.checks[k] = 1; else delete store.checks[k];
      save(store);
      var li = el.closest(".ex"); li.classList.toggle("done", el.checked);
      var card = el.closest(".day");
      var all = card.querySelectorAll("input[data-check]"), n = 0;
      all.forEach(function (c) { if (c.checked) n++; });
      card.querySelector("[data-progress]").textContent = n + "/" + all.length;
    } else if (el.matches("input[data-habit]")) {
      var key = id + "|" + todayKey();
      store.habits[key] = store.habits[key] || {};
      if (el.checked) store.habits[key][el.getAttribute("data-habit")] = 1; else delete store.habits[key][el.getAttribute("data-habit")];
      save(store); render(true);
    }
  });

  window.addEventListener("hashchange", function () { render(false); });
  window.addEventListener("popstate", function () { render(false); });
  render(false);
})();
