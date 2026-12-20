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
    return '<footer class="foot"><p>Training plans built from Driveline and Summers Method programs · not medical advice.</p><p><a href="legacy-home.html">Previous training pages</a></p></footer>';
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

  function checkId(athlete, viewKey, dayId, idx) { return athlete + "|" + viewKey + "|" + dayId + "|" + idx; }

  function dayCard(athlete, viewKey, day) {
    var done = 0;
    var items = day.items.map(function (it, i) {
      var id = checkId(athlete, viewKey, day.id, i);
      var on = !!store.checks[id];
      if (on) done++;
      var h = '<li class="ex' + (on ? " done" : "") + '"><label class="ex-main"><input type="checkbox" data-check="' + esc(id) + '"' + (on ? " checked" : "") + '><span class="box" aria-hidden="true"></span><span class="ex-text">';
      h += '<span class="ex-title"><span class="lead">' + esc(it.lead) + "</span> " + esc(it.title) + "</span>";
      if (it.detail) h += '<span class="ex-detail">' + esc(it.detail) + "</span>";
      h += "</span></label>";
      if (it.video) h += '<a class="demo" href="' + esc(it.video) + '" target="_blank" rel="noopener">▶ Demo</a>';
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

  var current = null;
  function render(keepScroll) {
    var id = route();
    if (!id) { landing(); current = ""; window.scrollTo(0, 0); return; }
    var y = athletePage(id);
    if (keepScroll && current === id) window.scrollTo(0, y); else window.scrollTo(0, 0);
    current = id;
  }

  document.addEventListener("click", function (ev) {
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
