(function () {
  var H = window.H;
  var CHECK = [
    "All 4 bullets answered with 1–2 sentences each",
    "Greeting at the start + closing and my name at the end",
    "Verb at the END after weil / dass / wenn / obwohl / damit",
    "Verb directly after deshalb / trotzdem",
    "Nouns have capital letters, ä/ö/ü written",
    "No English words"
  ];

  H.add({
    id: 6, track: "W", title: "Inquiry & application messages",
    goal: "Courses, jobs, clubs: ask questions and present yourself.",
    learn: `
<h3>Typical prompts</h3>
<ul><li>Interested in a course / sports club / volunteer job → ask about time, price, trial lesson.</li>
<li>Apply for a (part-time) job → say who you are, experience, when you can start.</li></ul>
<h3>Your personal facts (prepare once, reuse everywhere)</h3>
<pre>Ich lebe seit 2022 in Berlin.
Ich arbeite als Cloud-Berater.
In meiner Freizeit fahre ich gern Fahrrad.
Ich habe schon [zwei Jahre] als … gearbeitet.</pre>
<p class="mut">Replace with your own true facts. Profession: <b>als</b> + job, no article (“Ich arbeite als Berater”, not “wie ein Berater”).</p>
<h3>Questions to ask (use 2)</h3>
<table><tr><th>Topic</th><th>German</th></tr>
<tr><td>Time</td><td>Wann findet der Kurs statt? Wie lange dauert er?</td></tr>
<tr><td>Price</td><td>Wie viel kostet der Kurs? Gibt es eine Ermäßigung?</td></tr>
<tr><td>Trial</td><td>Kann ich zuerst einmal zur Probe teilnehmen?</td></tr>
<tr><td>Start</td><td>Ab wann kann ich anfangen?</td></tr></table>
<div class="box">Indirect question = verb at the end:<br>Könnten Sie mir sagen, <b>wann</b> der Kurs <b>beginnt</b>? · … <b>ob</b> es noch freie Plätze <b>gibt</b>?</div>`,
    phrases: [
      ["Ich interessiere mich für Ihr Angebot.", "I am interested in your offer."],
      ["Ich lebe seit 2022 in Berlin und arbeite als Berater.", "I live in Berlin since 2022 and work as a consultant."],
      ["Ich habe schon Erfahrung mit Sport und Teamarbeit.", "I already have experience with sport and teamwork."],
      ["Könnten Sie mir sagen, ob es noch freie Plätze gibt?", "Could you tell me whether there are places left?"],
      ["Kann ich zuerst einmal zur Probe teilnehmen?", "Can I first take a trial session?"],
      ["Ich kann ab nächstem Monat anfangen.", "I can start from next month."]
    ],
    drills: [
      H.fill("h6-1", "Ich arbeite ___ Berater. (as)", ["als"]),
      H.fill("h6-2", "Ich lebe ___ 2022 in Berlin. (since)", ["seit"]),
      H.fill("h6-3", "Könnten Sie mir sagen, ___ es noch freie Plätze gibt? (whether)", ["ob"]),
      H.fill("h6-4", "Könnten Sie mir sagen, wann der Kurs ___? (beginnen)", ["beginnt"], "Indirect question: verb at the end."),
      H.fill("h6-5", "Wie viel ___ der Kurs? (kosten)", ["kostet"]),
      H.mc("h6-6", "Correct profession sentence?", ["Ich arbeite wie ein Berater.", "Ich arbeite als Berater.", "Ich arbeite als ein Berater.", "Ich arbeite wie aus Berater."], 1),
      H.fill("h6-7", "Ich habe schon zwei Jahre als Fahrer ___. (arbeiten, Partizip)", ["gearbeitet"]),
      H.fill("h6-8", "Ab ___ kann ich anfangen? (when, question)", ["wann"])
    ],
    tasks: [{
      id: "sportclub", kind: "write", title: "Sports club inquiry", minutes: 20, max: 6, mode: "formal", minWords: 50,
      prompt: "Sie möchten in einem Sportverein in Ihrem Stadtteil Mitglied werden. Ein Freund hat Ihnen den Verein empfohlen. Sie schreiben dem Verein.",
      bullets: ["Warum schreiben Sie?", "Welche Sportart interessiert Sie und warum?", "Ihre Erfahrung", "Fragen zu Zeiten und Kosten"],
      checklist: CHECK,
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich gern Mitglied in Ihrem Verein werden möchte. Ein Freund hat mir Ihren Verein empfohlen.\n\nMich interessiert besonders Volleyball, weil ich gern im Team spiele und neue Leute kennenlernen möchte.\n\nIch habe vor drei Jahren schon in einer Gruppe gespielt, aber danach hatte ich wenig Zeit.\n\nKönnten Sie mir bitte sagen, wann das Training stattfindet und wie viel die Mitgliedschaft kostet? Kann ich zuerst einmal zur Probe teilnehmen?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });

  H.add({
    id: 7, track: "W", title: "Informal messages (du-form)",
    goal: "Write to a friend or colleague: invitation, apology, advice, thanks.",
    learn: `
<h3>When du, when Sie?</h3>
<p>Read the prompt: <b>Freund/Freundin, Kollege (du), Nachbar (du)</b> → informal. <b>Firma, Amt, Schule, Vermieter, “Sehr geehrte…”</b> → formal. If the prompt says <i>Sie schreiben an einen Freund</i>, use du.</p>
<table><tr><th></th><th>Formal</th><th>Informal</th></tr>
<tr><td>Greeting</td><td>Sehr geehrte Damen und Herren,</td><td>Liebe Anna, / Lieber Tom, / Hallo Anna,</td></tr>
<tr><td>Closing</td><td>Mit freundlichen Grüßen</td><td>Viele Grüße / Liebe Grüße / Bis bald</td></tr>
<tr><td>You</td><td>Sie, Ihnen, Ihr</td><td>du, dir, dein</td></tr>
<tr><td>Request</td><td>Könnten Sie bitte …?</td><td>Kannst du bitte …? / Hast du Zeit?</td></tr></table>
<h3>Informal frame</h3>
<pre>Liebe Anna,
vielen Dank für deine Einladung! (reason for writing)
Leider kann ich nicht kommen, weil ich am Samstag arbeiten muss. (answer + reason)
Es tut mir sehr leid. (apology)
Wollen wir uns nächste Woche treffen? (suggestion)
Viele Grüße
Gustavo</pre>
<h3>Phrase bank</h3>
<table><tr><th>Function</th><th>German</th></tr>
<tr><td>Thanks</td><td>Vielen Dank für … / Danke für deine Nachricht</td></tr>
<tr><td>Invite</td><td>Ich möchte dich zu … einladen. Hast du Lust?</td></tr>
<tr><td>Sorry</td><td>Es tut mir leid, dass ich … / Leider kann ich nicht kommen.</td></tr>
<tr><td>Suggest</td><td>Wollen wir …? / Wie wäre es mit …?</td></tr>
<tr><td>Ask for reply</td><td>Schreib mir bitte kurz zurück.</td></tr></table>`,
    phrases: [
      ["Liebe Anna, vielen Dank für deine Einladung!", "Dear Anna, thanks for your invitation!"],
      ["Leider kann ich nicht kommen, weil ich arbeiten muss.", "Unfortunately I cannot come because I have to work."],
      ["Es tut mir sehr leid.", "I am very sorry."],
      ["Wollen wir uns nächste Woche treffen?", "Shall we meet next week?"],
      ["Hast du Lust, am Samstag ins Kino zu gehen?", "Do you feel like going to the cinema on Saturday?"],
      ["Viele Grüße und bis bald!", "Best wishes and see you soon!"]
    ],
    drills: [
      H.mc("h7-1", "You write to your friend Tom. Which greeting?", ["Sehr geehrter Herr Tom,", "Lieber Tom,", "Sehr geehrte Damen und Herren,", "An Tom,"], 1),
      H.mc("h7-2", "Which closing for a friend?", ["Mit freundlichen Grüßen", "Hochachtungsvoll", "Viele Grüße", "Ergebenst"], 2),
      H.fill("h7-3", "Vielen Dank für ___ Einladung! (your, informal, feminine)", ["deine"]),
      H.fill("h7-4", "Leider kann ich nicht kommen, weil ich arbeiten ___. (müssen)", ["muss"]),
      H.fill("h7-5", "___ du Lust, ins Kino zu gehen? (haben)", ["hast", "Hast"]),
      H.fill("h7-6", "Es tut mir ___. (sorry)", ["leid"]),
      H.mc("h7-7", "Which request is informal?", ["Könnten Sie bitte antworten?", "Kannst du mir bitte schreiben?", "Würden Sie mir Bescheid geben?", "Ich bitte Sie um Antwort."], 1),
      H.fill("h7-8", "Wollen wir uns nächste Woche ___? (treffen)", ["treffen"])
    ],
    tasks: [{
      id: "invite", kind: "write", title: "Cancel a birthday party invitation", minutes: 15, max: 6, mode: "informal", minWords: 45,
      prompt: "Eine Freundin hat Sie zu ihrer Geburtstagsparty am Samstag eingeladen. Sie können leider nicht kommen. Schreiben Sie ihr eine Nachricht.",
      bullets: ["Danken Sie für die Einladung.", "Sagen Sie, dass Sie nicht kommen können, und warum.", "Entschuldigen Sie sich.", "Schlagen Sie ein anderes Treffen vor."],
      checklist: ["Informal greeting (Liebe …) + Grüße", "Used du/dir/dein (not Sie)", "All 4 bullets answered", "Verb at the end after weil/dass", "No English words"],
      model: "Liebe Anna,\n\nvielen Dank für deine Einladung zu deiner Geburtstagsparty!\n\nLeider kann ich am Samstag nicht kommen, weil ich arbeiten muss. Es tut mir wirklich sehr leid.\n\nWollen wir uns nächste Woche treffen? Dann lade ich dich zum Essen ein.\n\nViele Grüße\n[Name]"
    }]
  });

  H.add({
    id: 8, track: "W", title: "Timed writing + self-correction",
    goal: "Write in 20 minutes, with a checklist, without a draft.",
    learn: `
<h3>The 20-minute plan</h3>
<table><tr><th>Minutes</th><th>What</th></tr>
<tr><td>0–2</td><td>Read the situation and the 4 bullets. Decide formal or informal. Write 1–2 keywords next to each bullet.</td></tr>
<tr><td>2–17</td><td>Write directly on the answer sheet. Greeting → 4 blocks → closing. 1–2 sentences per bullet.</td></tr>
<tr><td>17–20</td><td>Proofread with the 5-point checklist below.</td></tr></table>
<h3>5-point proofreading checklist (do it in this order)</h3>
<ol><li>Are all 4 bullets answered? (tick them)</li><li>Greeting + closing + name?</li><li>Every <b>weil/dass/wenn/obwohl/damit</b>: verb at the end?</li><li>Every <b>deshalb/trotzdem</b>: verb directly after?</li><li>Capitals on nouns, ä/ö/ü, no English words.</li></ol>
<div class="warn">If you forget a word, <b>use a simple one</b>. “Ich habe ein Problem mit der Heizung” beats a perfect sentence you cannot finish.</div>
<h3>If you run out of ideas</h3>
<ul><li>Add a reason: “…, weil ich …”</li><li>Add a time: “Am Wochenende / Seit zwei Wochen …”</li><li>Add a polite wish: “Bitte geben Sie mir kurz Bescheid.”</li></ul>
<p><b>Today:</b> write the task on the timer, then run the auto-check, fix what it flags, and re-check. Open the checklist and tick honestly.</p>`,
    drills: [
      H.mc("h8-1", "How long should you spend planning?", ["0 min", "2 min", "10 min", "15 min"], 1),
      H.mc("h8-2", "Should you write a rough draft first?", ["Yes, always", "No, write directly and proofread", "Only for formal tasks", "Only if you have time"], 1),
      H.mc("h8-3", "If you forget a word you should…", ["Leave the bullet empty", "Use a simpler word or paraphrase", "Write it in English", "Stop writing"], 1),
      H.fill("h8-4", "Fix: Ich schreibe, weil ich möchte einen Termin.", ["Ich schreibe, weil ich einen Termin möchte.", "Ich schreibe weil ich einen Termin möchte"]),
      H.fill("h8-5", "Fix: Deshalb ich kann nicht kommen.", ["Deshalb kann ich nicht kommen.", "Deshalb kann ich nicht kommen"]),
      H.fill("h8-6", "Fix: Ich hoffe, dass Sie haben Zeit.", ["Ich hoffe, dass Sie Zeit haben.", "Ich hoffe dass Sie Zeit haben"])
    ],
    tasks: [{
      id: "timed1", kind: "write", title: "Timed: workplace conflict", minutes: 20, max: 6, mode: "formal", minWords: 50,
      prompt: "Ein Kollege telefoniert im Büro sehr laut. Sie können nicht gut arbeiten. Sie schreiben Ihrer Chefin eine Nachricht.",
      bullets: ["Warum schreiben Sie?", "Wie stört Sie das Problem?", "Was haben Sie schon versucht?", "Was wünschen Sie sich?"],
      checklist: CHECK,
      model: "Sehr geehrte Frau Müller,\n\nich schreibe Ihnen, weil es im Büro ein Problem mit einem Kollegen gibt. Er telefoniert jeden Tag sehr laut.\n\nDeshalb kann ich mich nicht gut konzentrieren und mache mehr Fehler bei der Arbeit.\n\nIch habe schon freundlich mit ihm gesprochen, aber leider hat sich nichts geändert.\n\nKönnten wir bitte einen Termin vereinbaren? Vielleicht gibt es einen ruhigen Raum für Telefonate.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });

  H.add({
    id: 9, track: "W", title: "Polite requests, questions & precision",
    goal: "Ask for things politely, ask indirect questions, add time/place details.",
    learn: `
<h3>Politeness ladder (use level 2–3 in formal messages)</h3>
<table><tr><th>1 (too direct)</th><th>2 (good)</th><th>3 (very polite)</th></tr>
<tr><td>Ich will einen Termin.</td><td>Ich möchte einen Termin vereinbaren.</td><td>Könnten Sie mir bitte einen Termin geben?</td></tr>
<tr><td>Antworten Sie!</td><td>Bitte antworten Sie mir.</td><td>Ich würde mich über eine kurze Antwort freuen.</td></tr></table>
<h3>Indirect questions (verb at the end)</h3>
<table><tr><th>Direct</th><th>Indirect (more polite)</th></tr>
<tr><td>Wann beginnt der Kurs?</td><td>Könnten Sie mir sagen, <b>wann</b> der Kurs <b>beginnt</b>?</td></tr>
<tr><td>Was kostet er?</td><td>Ich möchte wissen, <b>was</b> er <b>kostet</b>.</td></tr>
<tr><td>Gibt es freie Plätze?</td><td>Wissen Sie, <b>ob</b> es noch freie Plätze <b>gibt</b>?</td></tr></table>
<h3>Add details (it turns 3/6 into 5/6)</h3>
<ul><li><b>When:</b> am Montag, nächste Woche, seit zwei Wochen, jeden Abend</li><li><b>Where:</b> in der Küche, im Innenhof, im Büro</li><li><b>Why:</b> weil …, deshalb …</li></ul>
<h3>Dative/accusative cheat-line (most common slips)</h3>
<table><tr><th>mit / bei / von / nach / zu / aus (dative)</th><th>für / ohne / durch / gegen (accusative)</th></tr>
<tr><td>mit dem Nachbarn, bei der Arbeit, zu der Schule</td><td>für den Kurs, ohne das Auto</td></tr></table>`,
    phrases: [
      ["Ich möchte einen Termin vereinbaren.", "I would like to arrange an appointment."],
      ["Könnten Sie mir bitte einen Termin geben?", "Could you please give me an appointment?"],
      ["Ich würde mich über eine kurze Antwort freuen.", "I would be pleased about a short reply."],
      ["Wissen Sie, ob es noch freie Plätze gibt?", "Do you know whether there are places left?"],
      ["Ich spreche mit dem Nachbarn.", "I talk to the neighbour."],
      ["Der Kurs ist für den Beruf wichtig.", "The course is important for work."]
    ],
    drills: [
      H.mc("h9-1", "Which is the most polite?", ["Ich will einen Termin.", "Gib mir einen Termin.", "Könnten Sie mir bitte einen Termin geben?", "Termin jetzt!"], 2),
      H.fill("h9-2", "Könnten Sie mir sagen, wann der Kurs ___? (beginnen)", ["beginnt"]),
      H.fill("h9-3", "Wissen Sie, ___ es noch Plätze gibt? (whether)", ["ob"]),
      H.fill("h9-4", "Ich habe mit ___ Nachbarn gesprochen. (dem/den)", ["dem"], "mit + dative."),
      H.fill("h9-5", "Der Kurs ist ___ den Beruf wichtig.", ["für"], "für + accusative."),
      H.fill("h9-6", "Ich würde mich über eine kurze Antwort ___. (freuen)", ["freuen"]),
      H.mc("h9-7", "Add a detail: 'Es ist laut.' Best upgrade?", ["Es ist laut.", "Seit zwei Wochen ist es jeden Abend sehr laut.", "Laut.", "Es ist."], 1),
      H.fill("h9-8", "Fix: Ich will wissen, wann beginnt der Kurs.", ["Ich will wissen, wann der Kurs beginnt.", "Ich möchte wissen, wann der Kurs beginnt.", "Ich will wissen wann der Kurs beginnt"])
    ],
    tasks: [{
      id: "apartment", kind: "write", title: "Ask about an apartment", minutes: 20, max: 6, mode: "formal", minWords: 50,
      prompt: "Sie haben im Internet eine Wohnungsanzeige gelesen. Sie schreiben dem Vermieter.",
      bullets: ["Warum schreiben Sie?", "Warum interessiert Sie die Wohnung?", "Ihre Situation (Arbeit, Familie)", "Fragen zu Besichtigung und Kosten"],
      checklist: CHECK,
      model: "Sehr geehrter Herr Schmidt,\n\nich schreibe Ihnen, weil ich Ihre Anzeige für die 2-Zimmer-Wohnung in Neukölln gelesen habe.\n\nDie Wohnung interessiert mich, weil sie nah an meiner Arbeit liegt und einen Balkon hat.\n\nIch arbeite seit zwei Jahren als Berater und lebe allein. Ich habe ein festes Einkommen.\n\nKönnten Sie mir bitte sagen, wann ich die Wohnung besichtigen kann und wie hoch die Nebenkosten sind?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });

  H.add({
    id: 10, track: "S", title: "Teil 5: Kennenlernen (intro)",
    goal: "A relaxed 3-minute opening with complete answers and one question back.",
    learn: `
<h3>What happens</h3>
<p>One examiner asks simple questions: <i>Wie lange leben Sie schon in Berlin? Sprechen Sie noch andere Sprachen? Was gefällt Ihnen in Berlin, was nicht?</i> You may ask questions back (it earns goodwill).</p>
<h3>The rule: never answer with one word</h3>
<div class="box">Question → <b>answer + 1 detail + 1 reason</b>.<br>“Seit 2022. Ich bin vor vier Jahren wegen meiner Arbeit nach Berlin gekommen, weil es hier viele IT-Firmen gibt.”</div>
<h3>Build your personal script (fill with TRUE facts)</h3>
<pre>Ich heiße … und komme aus … .
Ich lebe seit 2022 in Berlin. Ich bin hierher gekommen, weil …
Ich arbeite als … .
Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch.
In meiner Freizeit … gern .
Mir gefällt in Berlin, dass es so viele Parks gibt. Nicht so gut finde ich die Bürokratie / das Wetter / die hohen Mieten.
Und Sie? Wohnen Sie auch in Berlin?</pre>
<div class="warn">Keep complaints safe: weather, rent, bureaucracy. Avoid politics.</div>
<h3>If you do not understand a question</h3>
<p><b>Entschuldigung, könnten Sie das bitte wiederholen?</b> / <b>Könnten Sie das bitte langsamer sagen?</b></p>`,
    phrases: [
      ["Ich heiße Gustavo und komme aus Brasilien.", "My name is Gustavo and I come from Brazil."],
      ["Ich lebe seit 2022 in Berlin, weil ich hier einen Job gefunden habe.", "I live in Berlin since 2022 because I found a job here."],
      ["Ich arbeite als Cloud-Berater.", "I work as a cloud consultant."],
      ["Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch.", "I speak Portuguese, English and a little German."],
      ["Mir gefällt, dass es in Berlin so viele Parks gibt.", "I like that Berlin has so many parks."],
      ["Nicht so gut finde ich, dass die Mieten so hoch sind.", "What I like less is that the rents are so high."],
      ["Könnten Sie das bitte wiederholen?", "Could you repeat that?"],
      ["Und Sie? Wie lange wohnen Sie schon in Berlin?", "And you? How long have you lived in Berlin?"]
    ],
    drills: [
      H.fill("h10-1", "Ich lebe ___ 2022 in Berlin.", ["seit"]),
      H.fill("h10-2", "Ich spreche Portugiesisch und ein ___ Deutsch.", ["bisschen"]),
      H.fill("h10-3", "Mir ___, dass es so viele Parks gibt. (gefallen)", ["gefällt"]),
      H.mc("h10-4", "'Wie lange leben Sie in Berlin?' Best answer?", ["Zwei.", "Seit vier Jahren. Ich bin wegen meiner Arbeit gekommen.", "Ja.", "Gut."], 1),
      H.fill("h10-5", "Könnten Sie das bitte ___? (repeat)", ["wiederholen"]),
      H.fill("h10-6", "Nicht so gut finde ich, ___ die Mieten so hoch sind.", ["dass"]),
      H.fill("h10-7", "Ich arbeite ___ Berater.", ["als"]),
      H.fill("h10-8", "Und Sie? Wie lange ___ Sie schon in Berlin? (wohnen)", ["wohnen"])
    ],
    tasks: [{
      id: "intro", kind: "speak", title: "Your 60–90 second intro", minutes: 8, max: 3,
      prompt: "Say your intro aloud (stand up!), 2 times: first reading the script, then from memory. Type or dictate what you said below. Cover: name/origin, since when in Berlin + why, job, languages, 1 like + 1 dislike about Berlin, 1 question back.",
      checklist: ["Said it aloud twice", "Used seit / als / weil", "1 like + 1 dislike", "Asked the examiner 1 question", "No English words"],
      extra: [{ re: "\\bseit\\b", label: "seit" }, { re: "\\bals\\b", label: "als (job)" }, { re: "\\bweil\\b", label: "weil" }, { re: "\\?", label: "a question back" }],
      model: "Ich heiße Gustavo und komme aus Brasilien. Ich lebe seit 2022 in Berlin, weil ich hier einen Job gefunden habe. Ich arbeite als Cloud-Berater. Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch. In meiner Freizeit fahre ich gern Fahrrad. Mir gefällt, dass es so viele Parks gibt. Nicht so gut finde ich, dass die Mieten hoch sind. Und Sie? Wohnen Sie auch in Berlin?"
    }]
  });
})();
