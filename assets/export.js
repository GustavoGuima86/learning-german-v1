(function (root) {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function stamp(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function fmtTime(ts) { var d = new Date(ts); return stamp(d) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function fence(t) { return "```\n" + String(t || "").replace(/```/g, "'''") + "\n```"; }
  function accepted(d) { return [].concat(d.answer); }
  function userAns(d, rec) {
    if (d.type === "mc") return (d.options && d.options[rec.ans]) || "(none)";
    return rec.ans || "(empty)";
  }
  function correctAns(d) {
    if (d.type === "mc") return d.options[d.answer];
    return accepted(d)[0];
  }

  var HEADER = [
    "# German B1 (Berliner Sprachtest) — Study Report",
    "",
    "## Instructions for the AI coach",
    "I am preparing for the **Berliner Sprachtest für die Einbürgerung** (B1, 30 points, pass = ≥18 total and ≥7.5 in the written AND the oral part).",
    "Schreiben Teil 4 = 6 points (all 4 bullets covered, greeting + closing, understandable B1 German). Sprechen = 15 points.",
    "My known weak points: verb at the END after weil/dass/obwohl/damit/wenn, verb right after deshalb, man + 3rd person (-t), English words slipping in, noun capitals, umlauts.",
    "",
    "Please:",
    "1. Grade every **WRITING task** out of 6 and every **SPEAKING task** out of its stated max, with a one-line reason per lost point.",
    "2. Give a corrected version of each text, keeping my own ideas and a B1 level (short sentences, no fancy vocabulary).",
    "3. Check the quiz answers marked ❌ and explain only the ones that are not obvious.",
    "4. End with a section **\"NEW CARDS\"**: my most important repeated errors, one per line in the exact format `wrong sentence => corrected sentence` (max 10 lines). I will paste this block into the app's *Mistakes → Add coach cards* box.",
    "5. Tell me which hour/skill I should focus on next.",
    ""
  ].join("\n");

  function buildMarkdown(opts) {
    opts = opts || {};
    var S = Store.data, H = window.HOURS || [];
    var out = [HEADER, "---", "Exported: " + fmtTime(Date.now()), ""];
    var done = H.filter(function (h) { return S.hours[h.id] && S.hours[h.id].done; }).length;
    out.push("**Hours completed:** " + done + " / " + H.length, "");

    if (S.mocks.length) {
      out.push("## Mock exam results");
      S.mocks.forEach(function (m) {
        var tot = (m.lesen || 0) + (m.schreiben || 0) + (m.sprechen || 0);
        out.push("- " + fmtTime(m.ts) + " · " + (m.label || "Mock") + ": Lesen " + m.lesen + "/9, Schreiben " + m.schreiben + "/6, Sprechen " + m.sprechen + "/15 → **" + tot + "/30**");
      });
      out.push("");
    }

    var active = Store.activeList();
    if (active.length) {
      out.push("## Open mistakes deck (" + active.length + ")");
      active.sort(function (a, b) { return (b.wrong || 0) - (a.wrong || 0); }).slice(0, 25).forEach(function (m) {
        out.push("- (" + (m.wrong || 1) + "× wrong) " + String(m.q).replace(/\n/g, " ") + " → " + (m.type === "mc" ? m.options[m.answer] : [].concat(m.answer)[0]));
      });
      out.push("");
    }

    var hours = H.filter(function (h) {
      var r = S.hours[h.id];
      if (!r) return false;
      if (opts.onlyNew && r.ts <= (S.meta.lastExport || 0)) return false;
      return Object.keys(r.drills).length || Object.keys(r.tasks).length;
    });
    hours.forEach(function (h) {
      var r = S.hours[h.id];
      out.push("## Hour " + h.id + " — " + h.title + " [" + h.trackName + "]" + (r.done ? " ✅" : ""));
      var dk = Object.keys(r.drills);
      if (dk.length) {
        var ok = dk.filter(function (k) { return r.drills[k].ok; }).length;
        out.push("", "### Quiz: " + ok + " / " + dk.length);
        (h.drills || []).forEach(function (d) {
          var rec = r.drills[d.id];
          if (!rec) return;
          out.push("- " + (rec.ok ? "✅" : "❌") + " " + String(d.q).replace(/\n/g, " "));
          if (!rec.ok) out.push("  - my answer: " + userAns(d, rec), "  - correct: " + correctAns(d) + (d.why ? " — " + d.why : ""));
        });
      }
      (h.tasks || []).forEach(function (t) {
        var rec = r.tasks[t.id];
        if (!rec || !rec.text) return;
        out.push("", "### " + (t.kind === "speak" ? "SPEAKING" : "WRITING") + " task: " + t.title + " (max " + (t.max || 6) + " pts" + (rec.secs ? ", took " + Math.round(rec.secs / 60) + " min of " + t.minutes : "") + ")");
        out.push("**Prompt:** " + t.prompt.replace(/\n/g, " "));
        if (t.bullets) out.push("**Bullets:** " + t.bullets.join(" | "));
        out.push("**My " + (t.kind === "speak" ? "transcript / notes" : "text") + ":**", fence(rec.text));
        if (rec.flags && rec.flags.length) out.push("Auto-checker: " + rec.flags.map(function (f) { return (f.s === "ok" ? "✅" : f.s === "warn" ? "⚠️" : "❌") + " " + f.m; }).join(" · "));
        if (rec.selfScore !== undefined && rec.selfScore !== "") out.push("My self score: " + rec.selfScore + " / " + (t.max || 6));
      });
      out.push("");
    });
    if (!hours.length) out.push("_(No new answers yet.)_");
    return out.join("\n");
  }

  function backup() { return JSON.stringify({ app: "learn-german-v1", version: 1, exported: Date.now(), hours: Store.data.hours, mistakes: Store.data.mistakes, mocks: Store.data.mocks }, null, 2); }

  function download(name, text, mime) {
    var blob = new Blob([text], { type: mime || "text/plain" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1500);
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext !== false) return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    return Promise.resolve(fallback());
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      ta.remove(); return ok;
    }
  }
  function markExported() { Store.data.meta.lastExport = Date.now(); Store.save(); }

  root.Exporter = {
    markdown: buildMarkdown, backup: backup, download: download, copy: copy, stamp: stamp, markExported: markExported
  };
})(window);
