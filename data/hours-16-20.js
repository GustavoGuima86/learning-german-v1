(function () {
  var H = window.H;

  H.add({
    id: 16, track: "L", title: "Lesen Teil 1: Anzeigen (ads)",
    goal: "Find the one matching ad in 3 minutes — 2.5 points.",
    learn: `
<h3>Method (3 steps, 3 minutes)</h3>
<ol><li><b>Underline the need</b> in the situation: WHAT (repair, sell, learn …), and 1–2 details (free, weekend, children …).</li>
<li><b>Cross out</b> ads that do something else (they offer the opposite: sell vs. buy, courses vs. repair).</li>
<li><b>Check the details</b> in the last candidate. Only one ad fits <i>everything</i>.</li></ol>
<h3>Trap pattern</h3>
<div class="warn">Two ads share topic words. The wrong one has the same noun (“Computer”) but the wrong <b>action</b>: it <i>sells</i> computers when you need a <i>repair</i>. Always match the <b>verb/need</b>, not the noun.</div>
<h3>Key words to know</h3>
<table><tr><th>Need</th><th>Ad words</th></tr>
<tr><td>repair</td><td>Reparatur, repariert, Service, kaputt</td></tr>
<tr><td>free</td><td>gratis, kostenlos, umsonst</td></tr>
<tr><td>sell / buy</td><td>zu verkaufen, Verkauf / gesucht, Ankauf</td></tr>
<tr><td>appointment</td><td>Termin, Öffnungszeiten, nach Vereinbarung</td></tr>
<tr><td>course</td><td>Kurs, Unterricht, Anmeldung, Teilnahme</td></tr></table>`,
    drills: [
      H.mc("h16-1", "Situation: Ihr Computer funktioniert nicht mehr. Sie können ihn nicht selbst reparieren und suchen Hilfe.", [
        "a) Computer-Fachgeschäft: Neue Laptops und PCs zu günstigen Preisen. Ratenzahlung möglich.",
        "b) Computerkurs für Senioren: Lernen Sie den Umgang mit PC und Internet. Dienstags 10 Uhr.",
        "c) PC-Hilfe Berlin: Wir reparieren Ihren Computer schnell und günstig. Auch bei Ihnen zu Hause. Tel. 030 123456."
      ], 2, "Need = repair → ad c. a sells, b teaches (traps with the same noun)."),
      H.mc("h16-2", "Situation: Sie ziehen um und suchen eine Firma, die alte Möbel kostenlos abholt.", [
        "a) Umzugs-Profi Berlin: Wir transportieren Ihre Möbel in die neue Wohnung. Ab 60 € pro Stunde.",
        "b) Sozial-Möbelhaus Mitte: Gut erhaltene Möbel holen wir gratis bei Ihnen ab. Tel. 030 554433.",
        "c) Gebrauchtmöbel Verkauf: Gebrauchte Tische und Stühle günstig zu verkaufen. Nur Selbstabholung."
      ], 1, "gratis abholen = kostenlos abholen."),
      H.mc("h16-3", "Situation: Sie möchten am Wochenende mit Ihren Kindern etwas Sportliches unternehmen.", [
        "a) Kletterhalle Pankow: Familiensonntag mit Kursen für Kinder ab 6. Sa/So 10–18 Uhr.",
        "b) Fitnessstudio City: Nur für Erwachsene ab 18. Mo–Fr 6–22 Uhr.",
        "c) Kochkurs für Kinder: Backen und Kochen, Mi 16 Uhr."
      ], 0, "Wochenende + Kinder + sportlich."),
      H.mc("h16-4", "Situation: Sie möchten abends Deutsch üben, haben aber nur dienstags Zeit.", [
        "a) Deutschkurs A2: Mo und Mi 18–20 Uhr.",
        "b) Konversationsgruppe: Treffen jeden Dienstagabend, 19 Uhr, kostenlos.",
        "c) Intensivkurs Deutsch: Mo–Fr 9–13 Uhr."
      ], 1, "dienstags = Dienstagabend."),
      H.mc("h16-5", "Situation: Sie suchen eine kleine Wohnung in der Nähe der U-Bahn. Sie haben keine Haustiere.", [
        "a) 2-Zi-Wohnung, 5 Min. zur U8, ruhig, keine Haustiere erlaubt. 780 € warm.",
        "b) 5-Zi-Haus am Stadtrand, mit Garten, Haustiere willkommen.",
        "c) WG-Zimmer, Tierhaushalt, 300 € warm, Bus 20 Min."
      ], 0)
    ],
    tip: "<p>Do this as a <b>3-minute drill</b>: set the timer, finish all 5, check. Wrong answers go into your mistakes deck automatically.</p>"
  });

  H.add({
    id: 17, track: "L", title: "Lesen Teil 2: richtig / falsch",
    goal: "Spot the traps: extreme words, negation and 'too big/small'.",
    learn: `
<h3>Method</h3>
<ol><li>Read the 4 statements first (10 sec each), then read the text once.</li><li>For each statement find the sentence in the text. If you cannot find it → usually <b>falsch</b>.</li><li>Compare words, not feelings.</li></ol>
<h3>Trap list</h3>
<table><tr><th>Trap</th><th>Rule</th></tr>
<tr><td>immer, alle, überall, nie, nur, kostenlos, gesamt</td><td>Extreme word in the statement → usually <b>falsch</b> if the text says “oft / manche / viele / einige”.</td></tr>
<tr><td>zu klein / zu teuer / nicht genug</td><td>“zu klein” = “nicht genug” → can be <b>richtig</b>.</td></tr>
<tr><td>Negation: kein / nicht</td><td>Check carefully: opposite meaning = falsch.</td></tr>
<tr><td>viele ↔ wenige</td><td>Swapped quantity = falsch.</td></tr>
<tr><td>Synonyms</td><td>benötigen = brauchen, Fachkräfte = qualifizierte Mitarbeiter, Bewerber = Menschen, die sich um einen Job bewerben</td></tr></table>
<div class="box">Statements are in the same order as the text. They are mostly simple recommendations/facts. <b>Don't overthink plain advice</b> (“Man sollte sich früh anmelden” = richtig).</div>`,
    drills: [
      H.mc("h17-1", "Text: „Viele Firmen suchen im Ausland Angestellte, weil sie nicht genug Bewerbungen bekommen.“ — Statement: Viele Firmen suchen Fachkräfte aus anderen Ländern.", ["richtig", "falsch"], 0, "Same meaning."),
      H.mc("h17-2", "Text: „Manche Unternehmen helfen bei Behördengängen.“ — Statement: Alle Unternehmen helfen bei Behördengängen.", ["richtig", "falsch"], 1, "alle ≠ manche. Extreme word."),
      H.mc("h17-3", "Text: „Das Angebot an Kursen ist noch nicht groß genug.“ — Statement: Es gibt zu wenige Kurse.", ["richtig", "falsch"], 0, "nicht groß genug = zu wenige."),
      H.mc("h17-4", "Text: „Der IT-Experte lernt abends in einer Sprachschule Deutsch.“ — Statement: Herr Libot macht in seiner Firma einen Deutschkurs.", ["richtig", "falsch"], 1, "Sprachschule ≠ in seiner Firma."),
      H.mc("h17-5", "Text: „Man sollte sich früh anmelden, weil es viele Interessenten gibt.“ — Statement: Es ist gut, sich früh anzumelden.", ["richtig", "falsch"], 0, "Plain advice = richtig."),
      H.mc("h17-6", "Text: „Tarik’s Firma übernimmt einen Teil der Kosten.“ — Statement: Tarik’s Firma übernimmt die gesamten Kosten.", ["richtig", "falsch"], 1, "gesamt = extreme."),
      H.mc("h17-7", "Text: „In Deutschland fehlen vor allem im Gesundheitswesen Fachkräfte.“ — Statement: In den kommenden Jahren werden weniger Fachkräfte benötigt.", ["richtig", "falsch"], 1, "fehlen = es gibt zu wenige; weniger benötigt = opposite."),
      H.mc("h17-8", "Text: „Die meisten Kurse beginnen im Herbst.“ — Statement: Alle Kurse beginnen im Herbst.", ["richtig", "falsch"], 1, "die meisten ≠ alle.")
    ],
    tip: "<p>Your log shows 2 types of misses: extreme words (überall, immer) and size/negation flips. Re-read your <a href=\"#/review\">mistakes deck</a> each day.</p>"
  });

  H.add({
    id: 18, track: "L", title: "Lesen Teil 3: Überschriften",
    goal: "Pick the headline that fits the WHOLE text — 2.5 points.",
    learn: `
<h3>Method</h3>
<ol><li>Read the 3 headlines. Guess 3 keywords for each.</li><li>Read the text <b>fast</b> (not every word): find the <b>main topic</b> = the thing repeated in every paragraph.</li><li>Eliminate headlines that are <b>only one detail</b>, or <b>a different topic with the same keyword</b>.</li></ol>
<h3>Typical wrong headlines</h3>
<table><tr><th>Type</th><th>Example</th></tr>
<tr><td>Wrong topic, same word</td><td>“Machen Sie Karriere mit Vitamin B” (Vitamin B ≠ vitamin text)</td></tr>
<tr><td>Too extreme</td><td>“je mehr, desto gesünder” (text says too much is unhealthy)</td></tr>
<tr><td>Too narrow</td><td>Just one fruit from a long list</td></tr></table>
<div class="box">The correct headline usually <b>matches the first and last sentences</b> and fits all paragraphs.</div>`,
    drills: [
      H.mc("h18-1", "Text: Vitamin C unterstützt das Immunsystem. Der Körper kann es nicht selbst produzieren. Man findet es in Orangen, Paprika, Kohl. Zu viel kann Durchfall verursachen. Welche Überschrift passt?", ["Nicht nur Zitrusfrüchte haben viel Vitamin C", "Machen Sie Karriere mit Vitamin B!", "Vitamin C – je mehr, desto gesünder"], 0, "The text lists many foods (not just citrus). Option 3 contradicts 'zu viel ist ungesund'."),
      H.mc("h18-2", "Text: Immer mehr Berliner nutzen das Fahrrad. Der Senat baut neue Radwege. Viele Radfahrer fühlen sich sicherer. Welche Überschrift passt?", ["Berlin baut mehr Radwege", "Autofahren wird billiger", "Neue U-Bahn-Linie eröffnet"], 0),
      H.mc("h18-3", "Text: Wohnungen sind in der Stadt teuer. Viele Familien ziehen aufs Land. Dort ist es ruhiger, aber der Weg zur Arbeit ist länger. Welche Überschrift passt?", ["Das Landleben wird immer billiger", "Raus aus der Stadt: Chancen und Nachteile", "Neue Jobs auf dem Land"], 1, "Text mentions pros AND cons."),
      H.mc("h18-4", "Text: Viele Berufstätige arbeiten teilweise im Homeoffice. Das spart Zeit, aber der Kontakt zu Kollegen fehlt. Welche Überschrift passt?", ["Homeoffice: Vorteile und Nachteile", "Die besten Büromöbel", "Kein Mensch arbeitet mehr im Büro"], 0, "Extreme third option is wrong."),
      H.mc("h18-5", "Text: Ein neuer Sprachkurs für Zuwanderer startet im Mai. Er hilft bei Bewerbung und Alltag. Anmeldung bis 30. April. Welche Überschrift passt?", ["Sprachkurs für den Alltag und Beruf startet im Mai", "Alle Berliner lernen Deutsch", "Neuer Sprachkurs ist kostenlos"], 0, "'kostenlos' is not in the text.")
    ],
    tip: "<p>Spend max 5 minutes on Teil 3. If unsure, choose the headline that covers the <b>widest</b> content, not an extreme or narrow one.</p>"
  });

  H.add({
    id: 19, track: "T", title: "Mock exam 1: official Modelltest",
    goal: "A full, timed run of the official 2025 test, then compare with Hour 1.",
    learn: `
<h3>Today's job</h3>
<ol><li>Go to <a href="#/mock/modelltest">Mock exams → Official Modelltest 2025</a>.</li><li>Prepare: paper + pen, phone recorder, quiet room.</li><li>Run the full 65 minutes: Lesen (30) → Schreiben (20) → Sprechen (15).</li><li>Score yourself honestly and save. The app shows pass/fail.</li><li><a href="#/export">Export</a> to the AI to get a real grade for Teil 4 and speaking.</li></ol>
<div class="box">Compare with Hour 1: you wrote the <b>same</b> writing task there (volunteering). Check what changed: structure, verb position, completeness.</div>
<h3>After the mock: 3 actions</h3>
<ol><li>Add your 3 worst mistakes to the deck (or let the AI do it via NEW CARDS).</li><li>Write down your weakest part and redo its hour (2–9 writing, 10–15 speaking, 16–18 reading).</li><li>Sleep. Review tomorrow.</li></ol>`,
    drills: [
      H.mc("h19-1", "Order of the exam parts?", ["Sprechen, Lesen, Schreiben", "Lesen, Schreiben, Sprechen", "Schreiben, Lesen, Sprechen", "Hören, Lesen, Schreiben"], 1),
      H.mc("h19-2", "Total time?", ["30 min", "45 min", "65 min", "90 min"], 2)
    ],
    tip: "<p>Do not skip this. Nothing predicts exam day better than one honest full run.</p>"
  });

  H.add({
    id: 20, track: "T", title: "Mock exam 2 + test-day plan",
    goal: "Final run, compare with your baseline, and prepare exam day.",
    learn: `
<h3>Today</h3>
<ol><li>Run <a href="#/mock/mock2">Mock exam 2</a> (full 65 minutes).</li><li>Re-write the Hour 1 baseline task <em>without looking</em> at your old text and compare: structure, verb position, bullets.</li><li>Read <a href="#/tips">Test-day tips</a> and write your personal checklist.</li><li>Export everything and get the AI's final feedback.</li></ol>
<h3>The week before the test</h3>
<ul><li>Daily: 5-minute mistakes review.</li><li>Day −3: 1 timed Teil 4 + 1 aloud Teil 6/7.</li><li>Day −1: only Test tips + intro script. Sleep early.</li><li>Day 0: bring ID + booking confirmation, arrive 20 min early.</li></ul>
<div class="box">If your mock score is ≥ 18 and both parts ≥ 7.5: you're ready. If not: the weakest part tells you which hour to repeat.</div>`,
    drills: [
      H.mc("h20-1", "Which documents do you bring?", ["Only a pen", "Booking confirmation + valid ID", "Passport photo only", "Nothing"], 1),
      H.mc("h20-2", "How early should you arrive?", ["Right on time", "~20 min early", "2 hours early", "Don't care"], 1)
    ],
    tasks: [{
      id: "final", kind: "write", title: "Re-write the baseline (Vida) from scratch", minutes: 20, max: 6, mode: "formal", minWords: 45,
      prompt: "Sie leben in Berlin und wollen sich ehrenamtlich engagieren. Sie können sich gut vorstellen, etwas mit älteren Menschen zu machen. Eine Nachbarin hat Ihnen von der Organisation ‚Vida‘ erzählt. Sie haben noch ein paar Fragen an die Organisation.",
      bullets: ["Warum schreiben Sie?", "Warum finden Sie diese Tätigkeit interessant?", "Ihre persönlichen Erfahrungen", "Persönliches Kennenlernen"],
      checklist: [
        "All 4 bullets answered with 1–2 sentences each", "Greeting at the start + closing and my name at the end",
        "Verb at the END after weil / dass / wenn / obwohl / damit", "Verb directly after deshalb / trotzdem", "Nouns have capital letters, ä/ö/ü written", "No English words"
      ],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich mich in Berlin ehrenamtlich engagieren möchte. Eine Nachbarin hat mir Ihre Organisation „Vida“ empfohlen.\n\nIch finde die Arbeit mit älteren Menschen sehr interessant, weil ich gern anderen helfe und neue Kontakte suche. In meinem Heimatland habe ich oft meiner Großmutter geholfen.\n\nKönnten wir nächste Woche ein kurzes Treffen zum persönlichen Kennenlernen vereinbaren? Bitte geben Sie mir kurz Bescheid.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });
})();
