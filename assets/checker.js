(function (root) {
  var ENGLISH = "the,and,is,are,for,with,have,has,when,because,but,that,this,my,you,your,very,want,please,thanks,hello,dear,learn,work,consultant,classic,jacket,would,should,could,there,here,from,about,they,we,it,of,to".split(",");
  var NOUNS = "wohnung,miete,vermieter,nachbar,nachbarin,stadt,arbeit,kurs,termin,email,e-mail,problem,kollege,kollegin,firma,sprache,zeit,preis,kosten,erfahrung,hilfe,information,informationen,telefon,nummer,straße,strasse,haus,geld,familie,freund,freundin,kinder,sport,verein,arzt,praxis,bewerbung,stelle,chef,lärm,musik,fahrrad,park,heizung,fenster,küche,balkon,party,geburtstag,prüfung,deutschkurs,volkshochschule".split(",");
  var AUX = "bin,bist,ist,sind,seid,hat,habe,hast,haben,kann,kannst,können,muss,musst,müssen,will,willst,wollen,möchte,möchten,gibt,war,waren,wird,werde,soll,sollen,darf,dürfen";
  var SUBJ = "ich,du,er,sie,es,man,wir,ihr,die,der,das,mein,meine,dein,deine,unser,unsere";

  function words(t) { return (t.toLowerCase().match(/[a-zäöüß\-]+/g) || []); }
  function sentences(t) { return t.split(/(?<=[.!?\n])\s+/).filter(Boolean); }

  function analyze(text, opt) {
    opt = opt || {};
    var out = [];
    var t = (text || "").trim();
    if (!t) return [{ s: "bad", m: "Nothing written yet." }];
    var w = words(t);
    var spoken = opt.type === "speak";

    if (opt.minWords) {
      out.push(w.length >= opt.minWords
        ? { s: "ok", m: w.length + " words (target ≥ " + opt.minWords + ")." }
        : { s: "warn", m: "Only " + w.length + " words — target ≥ " + opt.minWords + ". Make sure every bullet gets 1–2 sentences." });
    }
    if (opt.type === "write" && opt.mode) {
      var formal = opt.mode === "formal";
      var greet = formal ? /sehr geehrte/i.test(t) : /(^|\n)\s*(liebe|lieber|hallo|hi)\b/i.test(t);
      var close = formal ? /mit freundlichen gr(ü|ue)(ß|ss)en/i.test(t) : /gr(ü|ue)(ß|ss)e|bis bald|tsch(ü|u)ss|bis dann/i.test(t);
      out.push(greet ? { s: "ok", m: "Greeting found." } : { s: "bad", m: formal ? 'Missing greeting: "Sehr geehrte Damen und Herren,"' : 'Missing greeting: "Liebe …," / "Lieber …," / "Hallo …,"' });
      out.push(close ? { s: "ok", m: "Closing found." } : { s: "bad", m: formal ? 'Missing closing: "Mit freundlichen Grüßen" + name' : 'Missing closing: "Viele Grüße" / "Bis bald" + name' });
    }
    var eng = w.filter(function (x, i, arr) { return ENGLISH.indexOf(x) >= 0 && arr.indexOf(x) === i; });
    out.push(eng.length ? { s: "bad", m: "English words found: " + eng.join(", ") + " — replace them (e.g. for → für, have → habe, with → mit, because → weil)." } : { s: "ok", m: "No English words detected." });

    var vf = new RegExp("\\b(weil|dass|obwohl|damit|wenn|ob)\\s+(?:(?:" + SUBJ.replace(/,/g, "|") + ")\\s+)?(" + AUX.replace(/,/g, "|") + ")\\b", "gi");
    var m, bad = [];
    while ((m = vf.exec(t))) bad.push(m[0]);
    out.push(bad.length ? { s: "bad", m: "Verb must go to the END after weil/dass/obwohl/damit/wenn: “" + bad.slice(0, 3).join("”, “") + "”." } : { s: "ok", m: "No obvious verb-position error after weil/dass/obwohl/damit/wenn." });

    var dh = new RegExp("\\bdeshalb\\s+(" + SUBJ.replace(/,/g, "|") + ")\\s+(?!" + AUX.replace(/,/g, "|") + "\\b)\\w+", "gi");
    var dm = t.match(dh);
    var dt = /deshalbt/i.test(t);
    if (dt) out.push({ s: "bad", m: "“deshalbt” → spell it “deshalb” (no t)." });
    else if (dm) out.push({ s: "warn", m: "After “deshalb” the verb comes FIRST: “" + dm[0] + "” → deshalb + verb + subject." });

    if (!spoken) {
      var low = [];
      var ws = t.match(/[A-Za-zÄÖÜäöüß\-]+/g) || [];
      ws.forEach(function (x) { if (NOUNS.indexOf(x) >= 0) low.push(x); });
      low = low.filter(function (x, i, a) { return a.indexOf(x) === i; });
      out.push(low.length ? { s: "bad", m: "Nouns need a capital letter: " + low.join(", ") } : { s: "ok", m: "Known nouns are capitalised." });
      if (/\b(fuer|moechte|koennen|muessen|ueber|gruesse|zurueck|naechste|waere|haette|schoen)\b/i.test(t)) out.push({ s: "warn", m: "Write ä/ö/ü (not ae/oe/ue) on the paper exam." });
      var sents = sentences(t).filter(function (s) { return /[a-zäöü]/i.test(s); });
      var noCap = sents.filter(function (s) { return /^[a-zäöü]/.test(s.trim()); });
      if (noCap.length > 1 && !/\n/.test(t)) out.push({ s: "warn", m: "Some sentences start with a lowercase letter." });
    }
    (opt.extra || []).forEach(function (c) {
      var ok = new RegExp(c.re, c.flags || "i").test(t);
      out.push(ok ? { s: "ok", m: c.label } : { s: "warn", m: "Not found: " + c.label });
    });
    return out;
  }

  function norm(s) {
    return String(s || "").toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[.,!?;:"'„“”()]/g, "").replace(/\s+/g, " ").trim();
  }

  var api = { analyze: analyze, norm: norm, words: words };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.Checker = api;
})(typeof window !== "undefined" ? window : globalThis);
