(function () {
  var app = document.getElementById("app");
  var timers = {};
  var review = { queue: [], idx: 0, ok: 0, done: false };
  var rec = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  function hourById(id) { return window.HOURS.filter(function (h) { return h.id === Number(id); })[0]; }
  function tag(track) { return '<span class="tag ' + track + '">' + window.TRACKS[track] + "</span>"; }
  function correctText(d) { return d.type === "mc" ? d.options[d.answer] : [].concat(d.answer)[0]; }
  function grade(d, val) {
    if (d.type === "mc") return Number(val) === d.answer;
    var n = Checker.norm(val);
    return [].concat(d.answer).some(function (a) { return Checker.norm(a) === n; });
  }
  function fmtDate(ts) { return ts ? Exporter.stamp(new Date(ts)) : ""; }

  /* ---------- seed ---------- */
  function seed() {
    var S = Store.data;
    if (S.meta.seeded || !window.SEED) return;
    window.SEED.forEach(function (d, i) { d.id = "seed-" + (i + 1); d.src = "your error log"; d.tag = "seed"; Store.addMistake(d, "your error log"); });
    S.meta.seeded = 1; Store.save();
  }

  /* ---------- router ---------- */
  function route() {
    Object.keys(timers).forEach(function (k) { clearInterval(timers[k].iv); }); timers = {};
    if (rec) { try { rec.stop(); } catch (e) { } rec = null; }
    var p = (location.hash || "#/").slice(2).split("/");
    var r = p[0] || "home";
    var html;
    if (r === "hour") html = viewHour(p[1]);
    else if (r === "review") html = viewReview();
    else if (r === "mock") html = p[1] ? viewMockRun(p[1]) : viewMockList();
    else if (r === "tips") html = viewTips();
    else if (r === "export") html = viewExport();
    else { r = "home"; html = viewHome(); }
    app.innerHTML = html;
    document.querySelectorAll("#nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-r") === r); });
    updateBadge();
    window.scrollTo(0, 0);
    if (r === "hour") afterHour(p[1]);
    if (r === "export") refreshPreview();
  }
  function updateBadge() {
    var n = Store.dueList().length;
    $("#dueBadge").innerHTML = n ? '<span class="badge-due">' + n + "</span>" : "";
  }

  /* ---------- home ---------- */
  function viewHome() {
    var S = Store.data, H = window.HOURS;
    var done = H.filter(function (h) { return S.hours[h.id] && S.hours[h.id].done; }).length;
    var next = H.filter(function (h) { return !(S.hours[h.id] && S.hours[h.id].done); })[0];
    var due = Store.dueList().length;
    var last = S.mocks[S.mocks.length - 1];
    var o = ['<h1>Berliner Sprachtest — 20-hour course</h1><p class="sub">Writing first (8h), speaking (6h), reading (3h), test tips and mocks (3h). Everything is saved on this laptop; use <a href="#/export">Export</a> to send your answers to an AI coach.</p>'];
    o.push('<div class="stats">',
      '<div class="stat"><b>' + done + " / " + H.length + '</b><span>hours done</span><div class="bar"><i style="width:' + Math.round(done / H.length * 100) + '%"></i></div></div>',
      '<div class="stat"><b>' + due + '</b><span>mistakes due today</span></div>',
      '<div class="stat"><b>' + Store.activeList().length + '</b><span>open in mistakes deck</span></div>',
      '<div class="stat"><b>' + (last ? ((last.lesen || 0) + (last.schreiben || 0) + (last.sprechen || 0)) + " / 30" : "—") + "</b><span>last mock score</span></div></div>");
    o.push('<div class="card row">');
    if (next) o.push('<a class="btn pri" href="#/hour/' + next.id + '">▶ Next: Hour ' + next.id + " — " + esc(next.title) + "</a>");
    if (due) o.push('<a class="btn" href="#/review">🔁 Review ' + due + " mistakes (5 min)</a>");
    o.push('<a class="btn" href="#/mock">📝 Mock exams</a></div>');
    if (last) {
      var wr = (last.lesen || 0) + (last.schreiben || 0), or = last.sprechen || 0, tot = wr + or;
      o.push('<div class="card"><h2>Pass check (last mock)</h2><p>Written <b>' + wr + "/15</b> " + (wr >= 7.5 ? "✅" : "❌ need 7.5") + " · Oral <b>" + or + "/15</b> " + (or >= 7.5 ? "✅" : "❌ need 7.5") + " · Total <b>" + tot + "/30</b> " + (tot >= 18 ? "✅" : "❌ need 18") + "</p></div>");
    } else {
      o.push('<div class="card"><h2>Start here</h2><p>Do <b>Hour 1</b> first: it explains the exam and gives you a <b>baseline</b> writing score so you can see progress. Then do one hour per session (~60 min), starting each with the 5-minute mistakes review.</p><p class="small mut">Pass rule: ≥ 18 / 30 total AND ≥ 7.5 / 15 written AND ≥ 7.5 / 15 oral.</p></div>');
    }
    ["T", "W", "S", "L"].forEach(function (tr) { void tr; });
    o.push('<div class="grid">');
    H.forEach(function (h) {
      var r = S.hours[h.id], d = r && r.done;
      o.push('<a class="hcard ' + (d ? "done" : "") + '" href="#/hour/' + h.id + '">' + tag(h.track) + " <small>Hour " + h.id + (d ? " ✅" : "") + "</small><b>" + esc(h.title) + "</b><small>" + esc(h.goal || "") + "</small></a>");
    });
    o.push("</div>");
    return o.join("");
  }

  /* ---------- hour ---------- */
  function drillHtml(d, hid, n, rec2) {
    var o = ['<div class="drill" id="dr-' + d.id + '"><div class="q"><small>' + n + ".</small>" + esc(d.q).replace(/\n/g, "<br>") + "</div>"];
    if (d.type === "mc") {
      d.options.forEach(function (op, i) {
        var mark = "";
        if (rec2) mark = i === d.answer ? " ✅" : (rec2.ans === i ? " ❌" : "");
        o.push('<label class="opt"><input type="radio" name="' + d.id + '" ' + (rec2 ? "disabled " : "") + (rec2 && rec2.ans === i ? "checked " : "") + 'data-act="mc" data-h="' + hid + '" data-d="' + d.id + '" data-i="' + i + '">' + esc(op) + mark + "</label>");
      });
    } else {
      o.push('<div class="row"><input type="text" id="in-' + d.id + '" autocomplete="off" autocapitalize="off" spellcheck="false" ' + (rec2 ? "disabled " : "") + 'value="' + esc(rec2 ? rec2.ans : "") + '" data-enter="' + d.id + '" data-h="' + hid + '" style="flex:1;min-width:200px"> ' + (rec2 ? "" : '<button data-act="fill" data-h="' + hid + '" data-d="' + d.id + '">Check</button>') + "</div>");
    }
    if (rec2) {
      o.push('<div class="fb ' + (rec2.ok ? "ok" : "no") + '">' + (rec2.ok ? "✅ Correct." : "❌ Correct answer: <b>" + esc(correctText(d)) + "</b>") + (d.why ? '<span class="why">' + esc(d.why) + "</span>" : "") +
        (rec2.ok ? "" : '<span class="why mut small">Added to your mistakes deck.</span>') + ' <button data-act="retry" data-h="' + hid + '" data-d="' + d.id + '" class="small">Try again</button></div>');
    }
    o.push("</div>");
    return o.join("");
  }

  function taskHtml(t, hid) {
    var r = (Store.data.hours[hid] && Store.data.hours[hid].tasks[t.id]) || {};
    var o = ['<div class="card" id="task-' + t.id + '"><h2>' + (t.kind === "speak" ? "🎤 Speaking task: " : "✍️ Writing task: ") + esc(t.title) + ' <small class="mut">(max ' + (t.max || 6) + ' pts · ' + t.minutes + ' min)</small></h2>'];
    o.push('<div class="passage">' + esc(t.prompt).replace(/\n/g, "<br>") + "</div>");
    if (t.bullets) o.push("<ul>" + t.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>");
    if (t.hint) o.push("<details><summary>Show hint / template</summary><div class=\"learn\"><pre>" + esc(t.hint) + "</pre></div></details>");
    o.push('<div class="row" style="margin:8px 0"><span class="timer" id="tm-' + t.id + '">' + String(t.minutes).padStart(2, "0") + ':00</span><button data-act="tstart" data-h="' + hid + '" data-t="' + t.id + '">▶ Start timer</button><button data-act="tstop" data-h="' + hid + '" data-t="' + t.id + '">■ Stop</button>');
    if (t.kind === "speak" && (window.SpeechRecognition || window.webkitSpeechRecognition)) o.push('<button data-act="mic" data-t="' + t.id + '" id="mic-' + t.id + '">🎤 Dictate (German)</button>');
    o.push("</div>");
    o.push('<textarea id="tx-' + t.id + '" data-h="' + hid + '" data-tx="' + t.id + '" placeholder="' + (t.kind === "speak" ? "Say your answer out loud, then type or dictate what you said here…" : "Write your text here (no English, nouns with capitals, ä/ö/ü)…") + '">' + esc(r.text || "") + "</textarea>");
    o.push('<div class="row" style="margin-top:8px"><button class="pri" data-act="analyze" data-h="' + hid + '" data-t="' + t.id + '">✔ Check my text</button><span class="small mut" id="wc-' + t.id + '"></span></div>');
    o.push('<ul class="flags" id="fl-' + t.id + '">' + flagsHtml(r.flags) + "</ul>");
    if (t.checklist) {
      o.push('<h3>Self-check</h3><div class="chk">' + t.checklist.map(function (c, i) {
        return '<label><input type="checkbox" data-act="chk" data-h="' + hid + '" data-t="' + t.id + '" data-i="' + i + '" ' + ((r.checks || [])[i] ? "checked" : "") + ">" + esc(c) + "</label>";
      }).join("") + "</div>");
    }
    o.push('<details><summary>Show model answer (after you tried!)</summary><div class="learn"><pre>' + esc(t.model) + "</pre>" + (t.modelNote ? '<div class="box">' + t.modelNote + "</div>" : "") + "</div></details>");
    o.push('<div class="row" style="margin-top:8px"><label>My score: <select data-act="score" data-h="' + hid + '" data-t="' + t.id + '"><option value="">–</option>' + scoreOptions(t.max || 6, r.selfScore) + "</select> / " + (t.max || 6) + '</label><span class="small mut">Be honest — the AI coach will re-grade it.</span></div></div>');
    return o.join("");
  }
  function scoreOptions(max, sel) {
    var s = "";
    for (var v = 0; v <= max; v += 0.5) s += '<option value="' + v + '"' + (String(sel) === String(v) ? " selected" : "") + ">" + v + "</option>";
    return s;
  }
  function flagsHtml(flags) {
    return (flags || []).map(function (f) { return '<li class="' + f.s + '">' + (f.s === "ok" ? "✅" : f.s === "warn" ? "⚠️" : "❌") + " " + esc(f.m) + "</li>"; }).join("");
  }

  function viewHour(id) {
    var h = hourById(id);
    if (!h) return '<div class="card">Hour not found. <a href="#/">Back</a></div>';
    var r = Store.data.hours[h.id] || { drills: {}, tasks: {} };
    var due = Store.dueList().length;
    var o = ['<p class="row"><a href="#/">← Course</a></p>', tag(h.track) + ' <span class="mut">Hour ' + h.id + " of " + window.HOURS.length + "</span><h1>" + esc(h.title) + '</h1><p class="sub">' + esc(h.goal || "") + "</p>"];
    o.push('<div class="card"><h2>1 · Warm-up (5 min)</h2>' + (due ? '<p>You have <b>' + due + '</b> mistakes due.</p><a class="btn pri" href="#/review">🔁 Do the review first</a>' : '<p class="mut">Nothing due today — nice. Skip to step 2.</p>') + "</div>");
    o.push('<div class="card learn"><h2>2 · Learn (15 min)</h2>' + h.learn + "</div>");
    if (h.phrases && h.phrases.length) {
      o.push('<div class="card"><h2>3 · Say it out loud (5 min)</h2><p class="sub">Click 🔊, listen, repeat. Then cover the German and say it from the English.</p>' + h.phrases.map(function (p) {
        return '<div class="phr"><button class="spk" data-say="' + esc(p[0]) + '">🔊</button><span class="de">' + esc(p[0]) + '</span><span class="en">' + esc(p[1]) + "</span></div>";
      }).join("") + "</div>");
    }
    if (h.drills && h.drills.length) {
      var ok = Object.keys(r.drills).filter(function (k) { return r.drills[k].ok; }).length;
      o.push('<div class="card"><h2>4 · Practice (15 min) <small class="mut" id="drscore">' + ok + " / " + h.drills.length + " correct</small></h2>" +
        h.drills.map(function (d, i) { return drillHtml(d, h.id, i + 1, r.drills[d.id]); }).join("") + "</div>");
    }
    (h.tasks || []).forEach(function (t) { o.push(taskHtml(t, h.id)); });
    if (h.tip) o.push('<div class="card"><h2>💡 Exam tip</h2><div class="learn">' + h.tip + "</div></div>");
    var prev = window.HOURS.filter(function (x) { return x.id === h.id - 1; })[0], nxt = window.HOURS.filter(function (x) { return x.id === h.id + 1; })[0];
    o.push('<div class="card row"><button class="pri" data-act="done" data-h="' + h.id + '">' + (r.done ? "✅ Hour completed (click to undo)" : "Mark hour as done") + '</button>' +
      '<a class="btn" href="#/export">📤 Export answers to AI</a>' + (prev ? '<a class="btn" href="#/hour/' + prev.id + '">← Hour ' + prev.id + "</a>" : "") + (nxt ? '<a class="btn" href="#/hour/' + nxt.id + '">Hour ' + nxt.id + " →</a>" : "") + "</div>");
    return o.join("");
  }
  function afterHour(id) {
    var h = hourById(id); if (!h) return;
    (h.tasks || []).forEach(function (t) { updateWc(t.id); });
  }
  function updateWc(tid) {
    var ta = $("#tx-" + tid), wc = $("#wc-" + tid);
    if (ta && wc) wc.textContent = Checker.words(ta.value).length + " words";
  }
  function refreshDrillScore(hid) {
    var h = hourById(hid), r = Store.data.hours[hid]; if (!h || !r) return;
    var ok = Object.keys(r.drills).filter(function (k) { return r.drills[k].ok; }).length;
    var el = $("#drscore"); if (el) el.textContent = ok + " / " + h.drills.length + " correct";
  }
  function redrawDrill(hid, did) {
    var h = hourById(hid), idx = h.drills.map(function (d) { return d.id; }).indexOf(did);
    var el = $("#dr-" + did); if (!el) return;
    var tmp = document.createElement("div");
    tmp.innerHTML = drillHtml(h.drills[idx], hid, idx + 1, (Store.data.hours[hid] || { drills: {} }).drills[did]);
    el.replaceWith(tmp.firstChild);
    refreshDrillScore(hid); updateBadge();
  }

  /* ---------- review ---------- */
  function startReview() {
    review = { queue: Store.dueList().slice(0, 20), idx: 0, ok: 0, done: false, answered: false };
  }
  function viewReview() {
    if (!review.queue.length || review.done || review.idx === 0 && !review.started) { startReview(); review.started = true; }
    var S = Store.data;
    var o = ["<h1>Mistakes review</h1>"];
    if (!review.queue.length) {
      o.push('<div class="card"><p>🎉 Nothing due right now.</p><p class="mut">Open items in deck: ' + Store.activeList().length + ". Each wrong answer comes back after 1, 3, 7, 14, 30 days; 5 correct answers in a row = mastered.</p></div>");
      o.push('<div class="card"><h3>Browse open mistakes</h3>' + listMistakes() + "</div>");
      return o.join("");
    }
    if (review.idx >= review.queue.length) {
      review.done = true; review.started = false;
      o.push('<div class="card"><h2>Done!</h2><p>' + review.ok + " / " + review.queue.length + ' correct.</p><div class="row"><a class="btn pri" href="#/review" onclick="setTimeout(function(){location.reload()},0)">Review more</a><a class="btn" href="#/">Back to course</a></div></div>');
      return o.join("");
    }
    var m = review.queue[review.idx];
    o.push('<p class="sub">Card ' + (review.idx + 1) + " / " + review.queue.length + " · box " + m.box + "/5 · " + esc(m.src || "") + "</p>");
    o.push('<div class="card" id="rv"><div class="q" style="font-size:18px;font-weight:600">' + esc(m.q).replace(/\n/g, "<br>") + "</div>");
    if (m.type === "mc") {
      m.options.forEach(function (op, i) { o.push('<label class="opt"><input type="radio" name="rv" data-act="rvmc" data-i="' + i + '">' + esc(op) + "</label>"); });
    } else if (m.type === "card") {
      o.push('<p class="mut">Say or write the corrected sentence in your head, then reveal.</p><button data-act="rvreveal">Reveal answer</button>');
    } else {
      o.push('<div class="row" style="margin-top:8px"><input type="text" id="rvin" data-rventer="1" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1"><button class="pri" data-act="rvfill">Check</button></div>');
    }
    o.push('<div id="rvfb"></div></div>');
    return o.join("");
  }
  function listMistakes() {
    var a = Store.activeList();
    if (!a.length) return '<p class="mut">Empty.</p>';
    return "<ul>" + a.map(function (m) { return "<li>" + esc(String(m.q).replace(/\n/g, " ")) + " → <b>" + esc(m.type === "mc" ? m.options[m.answer] : [].concat(m.answer)[0]) + '</b> <small class="mut">(' + (m.wrong || 1) + '× wrong, next ' + fmtDate(m.due) + ')</small></li>'; }).join("") + "</ul>";
  }
  function rvFeedback(m, ok) {
    review.answered = true;
    if (ok) review.ok++;
    Store.reviewResult(m.id, ok);
    var fb = $("#rvfb");
    fb.innerHTML = '<div class="fb ' + (ok ? "ok" : "no") + '">' + (ok ? "✅ Correct" : "❌ Correct answer: <b>" + esc(correctText(m)) + "</b>") + (m.why ? '<span class="why">' + esc(m.why) + "</span>" : "") + '</div><div class="row" style="margin-top:8px"><button class="pri" data-act="rvnext">Next →</button></div>';
    updateBadge();
  }

  /* ---------- tips ---------- */
  function viewTips() {
    return "<h1>Test-day tips</h1><p class=\"sub\">Read once now, again the day before the exam.</p>" + (window.TIPS || []).map(function (t) { return '<div class="card learn"><h2>' + esc(t.title) + "</h2>" + t.html + "</div>"; }).join("");
  }

  /* ---------- mock ---------- */
  function viewMockList() {
    var o = ["<h1>Mock exams</h1><p class=\"sub\">65 minutes, 30 points. Do the official Modelltest first as a baseline (Hour 1 recommends it), then again after Hour 20.</p>"];
    (window.MOCKS || []).forEach(function (m) {
      o.push('<div class="card"><h2>' + esc(m.label) + '</h2><p class="mut">' + esc(m.desc) + '</p><a class="btn pri" href="#/mock/' + m.id + '">Start</a></div>');
    });
    var S = Store.data.mocks;
    if (S.length) {
      o.push('<div class="card"><h2>History</h2><table style="width:100%"><tr><th align="left">Date</th><th align="left">Mock</th><th>Lesen /9</th><th>Schreiben /6</th><th>Sprechen /15</th><th>Total /30</th></tr>' +
        S.slice().reverse().map(function (m) { var t = (m.lesen || 0) + (m.schreiben || 0) + (m.sprechen || 0); return "<tr><td>" + fmtDate(m.ts) + "</td><td>" + esc(m.label) + '</td><td align="center">' + m.lesen + '</td><td align="center">' + m.schreiben + '</td><td align="center">' + m.sprechen + '</td><td align="center"><b>' + t + "</b> " + (t >= 18 && (m.lesen + m.schreiben) >= 7.5 && m.sprechen >= 7.5 ? "✅" : "❌") + "</td></tr>"; }).join("") + "</table></div>");
    }
    return o.join("");
  }
  function viewMockRun(id) {
    var m = (window.MOCKS || []).filter(function (x) { return x.id === id; })[0];
    if (!m) return '<div class="card">Mock not found.</div>';
    var o = ['<p><a href="#/mock">← Mock exams</a></p><h1>' + esc(m.label) + '</h1><div class="card row"><span class="timer" id="mocktimer">65:00</span><button class="pri" data-act="mstart">▶ Start 65-min timer</button><span class="mut small">Lesen 30 · Schreiben 20 · Sprechen 15. No dictionary.</span></div>'];
    o.push('<div class="card"><h2>Lesen Teil 1 (2.5 pts) — Anzeigen</h2><p><b>' + esc(m.t1.situation) + "</b></p>" + m.t1.ads.map(function (a, i) { return '<label class="ad opt"><input type="radio" name="t1" value="' + i + '"> <b>' + "abc"[i] + ")</b> " + esc(a) + "</label>"; }).join("") + "</div>");
    o.push('<div class="card"><h2>Lesen Teil 2 (4 × 1 pt) — richtig / falsch</h2><div class="passage">' + esc(m.t2.text).replace(/\n/g, "<br>") + "</div>" + m.t2.items.map(function (it, i) {
      return '<div class="drill"><div class="q"><small>' + "abcd"[i] + ")</small>" + esc(it.q) + '</div><label class="opt" style="display:inline-block"><input type="radio" name="t2' + i + '" value="1"> richtig</label> <label class="opt" style="display:inline-block"><input type="radio" name="t2' + i + '" value="0"> falsch</label></div>';
    }).join("") + "</div>");
    o.push('<div class="card"><h2>Lesen Teil 3 (2.5 pts) — Überschrift</h2><div class="passage">' + esc(m.t3.text).replace(/\n/g, "<br>") + "</div>" + m.t3.options.map(function (a, i) { return '<label class="ad opt"><input type="radio" name="t3" value="' + i + '"> <b>' + "abc"[i] + ")</b> " + esc(a) + "</label>"; }).join("") + "</div>");
    o.push('<div class="card"><h2>Schreiben Teil 4 (6 pts, 20 min)</h2><div class="passage">' + esc(m.t4.prompt) + "</div><ul>" + m.t4.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + '</ul><textarea id="mock-text" placeholder="Write directly — no draft!"></textarea><div class="row" style="margin-top:8px"><button data-act="manalyze" data-m="' + m.id + '">✔ Check my text</button><span class="small mut" id="mock-wc"></span></div><ul class="flags" id="mock-fl"></ul><details><summary>Model answer</summary><div class="learn"><pre>' + esc(m.t4.model) + "</pre></div></details></div>");
    o.push('<div class="card"><h2>Sprechen (15 pts, 15 min) — say it aloud</h2><p class="mut small">Record yourself or say it to a wall; then score honestly (Teil 5: 3 pts, Teil 6: 6 pts, Teil 7: 6 pts).</p>' +
      "<h3>Teil 5 — Kennenlernen</h3><ul>" + m.s5.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" +
      "<h3>Teil 6 — Foto</h3><p>" + esc(m.s6.note) + "</p><ul>" + m.s6.photos.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" +
      "<h3>Teil 7 — Situation</h3><div class=\"passage\">" + esc(m.s7.situation) + "</div><p class=\"mut small\">" + esc(m.s7.hint) + '</p><textarea id="mock-speak" placeholder="Optional: type what you said (helps the AI coach grade it)…" style="min-height:120px"></textarea></div>');
    o.push('<div class="card"><h2>Score &amp; save</h2><p class="mut small">Lesen is graded automatically. Schreiben and Sprechen: enter your honest self-score.</p><div class="row"><label>Schreiben /6 <select id="m-sw">' + scoreOptions(6) + "</select></label><label>Sprechen /15 <select id=\"m-ss\">" + scoreOptions(15) + '</select></label><button class="pri" data-act="mfinish" data-m="' + m.id + '">Score &amp; save</button></div><div id="mock-res"></div></div>');
    return o.join("");
  }
  function scoreMock(m) {
    var t1 = document.querySelector('input[name="t1"]:checked');
    var s = 0, det = [];
    if (t1 && Number(t1.value) === m.t1.answer) { s += 2.5; det.push("Teil 1 ✅ 2.5"); } else det.push("Teil 1 ❌ (correct: " + "abc"[m.t1.answer] + ")");
    var c2 = 0;
    m.t2.items.forEach(function (it, i) {
      var v = document.querySelector('input[name="t2' + i + '"]:checked');
      if (v && (v.value === "1") === it.answer) c2++;
    });
    s += c2; det.push("Teil 2: " + c2 + "/4 (key: " + m.t2.items.map(function (it) { return it.answer ? "r" : "f"; }).join("/") + ")");
    var t3 = document.querySelector('input[name="t3"]:checked');
    if (t3 && Number(t3.value) === m.t3.answer) { s += 2.5; det.push("Teil 3 ✅ 2.5"); } else det.push("Teil 3 ❌ (correct: " + "abc"[m.t3.answer] + ")");
    return { score: s, det: det };
  }

  /* ---------- export ---------- */
  function viewExport() {
    var S = Store.data;
    var o = ["<h1>Export for your AI coach</h1>"];
    o.push('<div class="card"><h2>1 · Send answers to an AI (ChatGPT / Claude / Gemini)</h2><p>The report starts with grading instructions, then lists your quiz mistakes, writing texts, speaking notes, mock scores and the open mistakes deck. Paste it into a chat.</p>' +
      '<div class="row"><button class="pri" data-act="xcopy">📋 Copy full report</button><button data-act="xcopynew">📋 Copy only new since last export</button><button data-act="xdl">⬇ Download .md</button></div>' +
      '<p class="small mut">Last export: ' + (S.meta.lastExport ? fmtDate(S.meta.lastExport) : "never") + '</p><details><summary>Preview</summary><pre id="xprev" style="white-space:pre-wrap;max-height:380px;overflow:auto;background:#f2f4f9;padding:10px;border-radius:8px"></pre></details></div>');
    o.push('<div class="card"><h2>2 · Paste the coach\'s "NEW CARDS" back</h2><p>The AI ends its answer with lines like <code>wrong sentence =&gt; corrected sentence</code>. Paste them here; they become cards in your mistakes deck.</p><textarea id="cards" style="min-height:110px" placeholder="weil ich habe Zeit => weil ich Zeit habe"></textarea><div class="row" style="margin-top:8px"><button class="pri" data-act="addcards">Add cards</button></div></div>');
    o.push('<div class="card"><h2>3 · Backup (laptop only)</h2><p>Data lives in this browser\'s localStorage. Clearing browser data deletes it — download a backup now and then. Use the same browser/URL each time (opening <code>index.html</code> from a different folder counts as a new storage).</p><div class="row"><button data-act="bdl">⬇ Download backup (JSON)</button><label class="btn">⬆ Import backup<input type="file" id="bfile" accept=".json,application/json" style="display:none"></label><button class="dng" data-act="reset">Delete all my data</button></div></div>');
    return o.join("");
  }
  function refreshPreview() {
    var p = $("#xprev"); if (p) p.textContent = Exporter.markdown();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var say = e.target.closest("[data-say]");
    if (say) { speak(say.getAttribute("data-say")); return; }
    var el = e.target.closest("[data-act]"); if (!el) return;
    var a = el.getAttribute("data-act"), hid = el.getAttribute("data-h"), did = el.getAttribute("data-d"), tid = el.getAttribute("data-t");
    if (a === "mc") {
      var h = hourById(hid), d = h.drills.filter(function (x) { return x.id === did; })[0], i = Number(el.getAttribute("data-i"));
      Store.recordDrill(hid, d, grade(d, i), i); redrawDrill(hid, did);
    } else if (a === "fill") {
      var h2 = hourById(hid), d2 = h2.drills.filter(function (x) { return x.id === did; })[0], v = $("#in-" + did).value.trim();
      if (!v) return; Store.recordDrill(hid, d2, grade(d2, v), v); redrawDrill(hid, did);
    } else if (a === "retry") { Store.clearDrill(hid, did); redrawDrill(hid, did); }
    else if (a === "done") { var r = Store.data.hours[hid]; Store.setDone(hid, !(r && r.done)); route(); }
    else if (a === "tstart") startTimer(hid, tid);
    else if (a === "tstop") stopTimer(hid, tid);
    else if (a === "mic") toggleMic(tid);
    else if (a === "analyze") analyzeTask(hid, tid);
    else if (a === "chk") {
      var r2 = Store.data.hours[hid] && Store.data.hours[hid].tasks[tid] || {}; var c = (r2.checks || []).slice(); c[Number(el.getAttribute("data-i"))] = el.checked;
      Store.saveTask(hid, tid, { checks: c });
    } else if (a === "rvmc") {
      if (review.answered) return; var m = review.queue[review.idx]; var ok = Number(el.getAttribute("data-i")) === m.answer; rvFeedback(m, ok);
      document.querySelectorAll('input[name="rv"]').forEach(function (x) { x.disabled = true; });
    } else if (a === "rvfill") {
      if (review.answered) return; var m2 = review.queue[review.idx], val = $("#rvin").value.trim(); if (!val) return; $("#rvin").disabled = true; rvFeedback(m2, grade(m2, val));
    } else if (a === "rvreveal") {
      var m3 = review.queue[review.idx];
      $("#rvfb").innerHTML = '<div class="fb ok">Answer: <b>' + esc(correctText(m3)) + '</b></div><div class="row" style="margin-top:8px"><button data-act="rvknew" class="pri">I knew it</button><button data-act="rvnot">Not yet</button></div>';
    } else if (a === "rvknew" || a === "rvnot") {
      var m4 = review.queue[review.idx]; review.answered = true; if (a === "rvknew") review.ok++; Store.reviewResult(m4.id, a === "rvknew"); review.idx++; review.answered = false; route();
    } else if (a === "rvnext") { review.idx++; review.answered = false; route(); }
    else if (a === "mstart") startMockTimer();
    else if (a === "manalyze") {
      var mm = window.MOCKS.filter(function (x) { return x.id === el.getAttribute("data-m"); })[0];
      var tx = $("#mock-text").value; $("#mock-fl").innerHTML = flagsHtml(Checker.analyze(tx, { type: "write", mode: mm.t4.mode || "formal", minWords: 40 }));
    } else if (a === "mfinish") finishMock(el.getAttribute("data-m"));
    else if (a === "xcopy") Exporter.copy(Exporter.markdown()).then(function (ok) { if (ok) Exporter.markExported(); toast(ok ? "Copied — paste it into your AI chat" : "Copy failed — use Download"); });
    else if (a === "xcopynew") Exporter.copy(Exporter.markdown({ onlyNew: true })).then(function (ok) { if (ok) Exporter.markExported(); toast(ok ? "Copied new answers" : "Copy failed"); });
    else if (a === "xdl") { Exporter.download("german-b1-report-" + Exporter.stamp() + ".md", Exporter.markdown(), "text/markdown"); Exporter.markExported(); toast("Downloaded"); }
    else if (a === "bdl") Exporter.download("german-b1-backup-" + Exporter.stamp() + ".json", Exporter.backup(), "application/json");
    else if (a === "addcards") addCards();
    else if (a === "reset") { if (confirm("Delete ALL progress, answers and mistakes on this browser? This cannot be undone.")) { Store.reset(); seed(); toast("All data deleted"); route(); } }
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.getAttribute && el.getAttribute("data-act") === "score") Store.saveTask(el.getAttribute("data-h"), el.getAttribute("data-t"), { selfScore: el.value });
    if (el.id === "bfile" && el.files[0]) {
      var fr = new FileReader();
      fr.onload = function () { try { var n = Store.merge(JSON.parse(fr.result)); toast("Imported " + n + " records"); route(); } catch (err) { toast("Import failed: " + err.message); } };
      fr.readAsText(el.files[0]);
    }
  });
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.getAttribute && el.getAttribute("data-tx")) {
      var tid = el.getAttribute("data-tx"); updateWc(tid);
      clearTimeout(el._t); el._t = setTimeout(function () { Store.saveTask(el.getAttribute("data-h"), tid, { text: el.value }); }, 400);
    }
    if (el.id === "mock-text") { var w = $("#mock-wc"); if (w) w.textContent = Checker.words(el.value).length + " words"; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter") return;
    var el = e.target;
    if (el.getAttribute && el.getAttribute("data-enter")) { var b = el.parentNode.querySelector('[data-act="fill"]'); if (b) b.click(); }
    if (el.getAttribute && el.getAttribute("data-rventer")) { var b2 = document.querySelector('[data-act="rvfill"]'); if (b2) b2.click(); }
  });
  window.addEventListener("hashchange", route);

  function addCards() {
    var lines = $("#cards").value.split("\n").map(function (l) { return l.trim(); }).filter(Boolean), n = 0;
    lines.forEach(function (l) {
      var p = l.split(/=>|→|->/); if (p.length < 2) return;
      var w = p[0].replace(/^[-*\d.\s]+/, "").trim(), c = p.slice(1).join("=>").trim();
      if (w && c) { Store.addCard("Fix this sentence:\n" + w, c, "AI coach"); n++; }
    });
    toast(n ? n + " cards added to your deck" : 'No lines found — use "wrong => correct"'); if (n) { $("#cards").value = ""; updateBadge(); }
  }
  function speak(t) {
    if (!window.speechSynthesis) { toast("Speech not supported in this browser"); return; }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(t); u.lang = "de-DE"; u.rate = 0.9;
    var v = speechSynthesis.getVoices().filter(function (x) { return /^de/i.test(x.lang); })[0]; if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  function fmt(s) { var neg = s < 0; s = Math.abs(s); return (neg ? "-" : "") + String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }
  function startTimer(hid, tid) {
    var t = hourById(hid).tasks.filter(function (x) { return x.id === tid; })[0];
    if (timers[tid]) return;
    var st = Date.now(); timers[tid] = { st: st };
    var disp = $("#tm-" + tid);
    timers[tid].iv = setInterval(function () { var rem = t.minutes * 60 - Math.round((Date.now() - st) / 1000); disp.textContent = fmt(rem); disp.classList.toggle("late", rem < 0); }, 500);
  }
  function stopTimer(hid, tid) {
    var tm = timers[tid]; if (!tm) return;
    clearInterval(tm.iv); var secs = Math.round((Date.now() - tm.st) / 1000); delete timers[tid];
    Store.saveTask(hid, tid, { secs: secs }); toast("Stopped at " + fmt(secs));
  }
  function startMockTimer() {
    if (timers.mock) return; var st = Date.now(), d = $("#mocktimer");
    timers.mock = { iv: setInterval(function () { var rem = 3900 - Math.round((Date.now() - st) / 1000); d.textContent = fmt(rem); d.classList.toggle("late", rem < 0); }, 500) };
  }
  function toggleMic(tid) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition, btn = $("#mic-" + tid), ta = $("#tx-" + tid);
    if (rec) { rec.stop(); rec = null; btn.textContent = "🎤 Dictate (German)"; return; }
    rec = new SR(); rec.lang = "de-DE"; rec.continuous = true; rec.interimResults = false;
    rec.onresult = function (ev) {
      for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) ta.value += (ta.value && !/\s$/.test(ta.value) ? " " : "") + ev.results[i][0].transcript.trim() + ".";
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    };
    rec.onerror = function () { toast("Microphone not available"); }; rec.onend = function () { rec = null; btn.textContent = "🎤 Dictate (German)"; };
    rec.start(); btn.textContent = "■ Stop dictation";
  }
  function analyzeTask(hid, tid) {
    var t = hourById(hid).tasks.filter(function (x) { return x.id === tid; })[0];
    var text = $("#tx-" + tid).value;
    var flags = Checker.analyze(text, { type: t.kind === "speak" ? "speak" : "write", mode: t.mode, minWords: t.minWords, extra: t.extra });
    $("#fl-" + tid).innerHTML = flagsHtml(flags);
    Store.saveTask(hid, tid, { text: text, flags: flags });
    var bad = flags.filter(function (f) { return f.s === "bad"; });
    bad.forEach(function (f) {
      Store.addMistake({ id: "chk-" + Checker.norm(f.m).slice(0, 40).replace(/\s/g, "-"), type: "card", q: "Writing check problem (" + t.title + "):\n" + f.m, answer: "Rewrite it correctly, then say the corrected sentence aloud.", src: "Hour " + hid + " writing", tag: "W" }, "Hour " + hid);
    });
    updateBadge();
  }
  function finishMock(id) {
    var m = window.MOCKS.filter(function (x) { return x.id === id; })[0];
    var r = scoreMock(m);
    var sw = Number($("#m-sw").value || 0), ss = Number($("#m-ss").value || 0);
    var text = $("#mock-text").value, sp = $("#mock-speak").value;
    Store.addMock({ label: m.label, lesen: r.score, schreiben: sw, sprechen: ss, text: text, prompt: m.t4.prompt, speak: sp });
    var wr = r.score + sw, tot = wr + ss;
    $("#mock-res").innerHTML = '<div class="fb ' + (tot >= 18 && wr >= 7.5 && ss >= 7.5 ? "ok" : "no") + '"><b>Lesen ' + r.score + "/9</b> (" + r.det.join(" · ") + ")<br>Written " + wr + "/15 · Oral " + ss + "/15 · <b>Total " + tot + "/30</b> — " + (tot >= 18 && wr >= 7.5 && ss >= 7.5 ? "PASS ✅" : "not yet ❌") + '<br><span class="small">Saved. Include it in your next <a href="#/export">export</a>.</span></div>';
  }

  seed();
  route();
})();
