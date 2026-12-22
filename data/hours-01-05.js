(function () {
  var H = window.H;
  var CHECK = [
    "All 4 bullets answered with 1–2 sentences each",
    "Greeting at the start + closing and my name at the end",
    "Verb at the END after weil / dass / wenn / obwohl / damit",
    "Verb directly after deshalb / trotzdem / heute / dann",
    "Nouns have capital letters, ä/ö/ü written",
    "No English words"
  ];

  H.add({
    id: 1, track: "T", title: "Exam map + your baseline",
    goal: "Know exactly how the 30 points work, and measure where you start.",
    learn: `
<h3>The exam in one table</h3>
<table><tr><th>Part</th><th>Time</th><th>Points</th><th>What you do</th></tr>
<tr><td>Lesen Teil 1</td><td rowspan="3">30 min</td><td>2.5</td><td>Pick the matching ad (a/b/c)</td></tr>
<tr><td>Lesen Teil 2</td><td>4 × 1</td><td>Article: richtig / falsch (4 statements)</td></tr>
<tr><td>Lesen Teil 3</td><td>2.5</td><td>Pick the matching headline</td></tr>
<tr><td>Schreiben Teil 4</td><td>20 min</td><td>6</td><td>Write a message covering 4 bullet points + greeting + closing</td></tr>
<tr><td>Sprechen Teil 5</td><td rowspan="3">15 min</td><td rowspan="3">15</td><td>Getting to know each other (~3 min)</td></tr>
<tr><td>Sprechen Teil 6</td><td>Talk about a photo (~6 min)</td></tr>
<tr><td>Sprechen Teil 7</td><td>Discuss a situation: pros and cons (~6 min)</td></tr></table>
<div class="box"><b>Pass rule:</b> ≥ 18 of 30 in total <b>and</b> ≥ 7.5 of 15 in the written part <b>and</b> ≥ 7.5 of 15 in the oral part. No Hören (listening) section. The fee is €75.</div>
<h3>Where the points are</h3>
<ul><li><b>Lesen</b> is 9 points and the easiest to learn: 2 techniques are enough (Hours 16–18).</li>
<li><b>Schreiben</b> is only 6 points, but it decides the written 7.5: Lesen ≈ 7 + Schreiben ≈ 2.5 = 9.5 ✅, yet Schreiben at 0–1 is dangerous. Also the examiner mostly checks <b>did you answer every bullet, politely, in understandable German</b>, not perfect grammar.</li>
<li><b>Sprechen</b> is half of all points. Fluency does not matter; <b>complete answers + connectors (weil, deshalb, dass)</b> do.</li></ul>
<h3>Your 20-hour plan</h3>
<table><tr><th>Hours</th><th>Track</th></tr>
<tr><td>1</td><td>Exam map + baseline (today)</td></tr>
<tr><td>2–9</td><td>✍️ Writing: verb position → connectors → formal frame → complaint → application → informal → timed → polite requests</td></tr>
<tr><td>10–15</td><td>🎤 Speaking: Teil 5 → photo (×2) → pros/cons (×2) → full simulation</td></tr>
<tr><td>16–18</td><td>📖 Reading: ads → richtig/falsch → headlines</td></tr>
<tr><td>19–20</td><td>📝 Two full mock exams + test-day plan</td></tr></table>
<p><b>How every hour works:</b> 5 min mistakes review → learn → say aloud → practice → output task → export to AI. Never skip the review: it is where the spaced repetition happens.</p>
<div class="warn"><b>Baseline task below:</b> write it <em>without looking at anything</em>, 20 minutes, in the timer. This is the official Modelltest 2025 task. Do not worry about the result; we will compare later.</div>`,
    phrases: [
      ["Sehr geehrte Damen und Herren,", "Dear Sir or Madam,"],
      ["Mit freundlichen Grüßen", "Kind regards (formal)"],
      ["Ich schreibe Ihnen, weil ich mich ehrenamtlich engagieren möchte.", "I am writing because I want to volunteer."]
    ],
    drills: [
      H.mc("h1-a", "How many points can you get in total?", ["20", "30", "45", "60"], 1),
      H.mc("h1-b", "What does the pass rule require?", ["18/30 total only", "18/30 total AND ≥ 7.5 in written AND ≥ 7.5 in oral", "7.5/30 total", "Pass the writing part only"], 1, "Two part-minimums (Teilsperre) plus the total."),
      H.mc("h1-c", "Is there a listening (Hören) part?", ["Yes, 20 min", "Yes, 10 min", "No", "Only for B2"], 2),
      H.mc("h1-d", "How long do you have for Schreiben Teil 4?", ["10 min", "20 min", "30 min", "45 min"], 1, "Very tight: no rough draft, write directly."),
      H.mc("h1-e", "What matters most in Teil 4?", ["Perfect grammar", "Long text of 200 words", "Every bullet answered, polite frame, understandable German", "Difficult vocabulary"], 2),
      H.fill("h1-f", "Complete the closing: Mit freundlichen ___", ["Grüßen", "Gruessen"], "Capital G, plural, with ü.")
    ],
    tasks: [{
      id: "baseline", kind: "write", title: "Baseline: volunteer with seniors (official Modelltest 2025)", minutes: 20, max: 6, mode: "formal", minWords: 40,
      prompt: "Sie leben in Berlin und wollen sich ehrenamtlich engagieren. Sie können sich gut vorstellen, etwas mit älteren Menschen zu machen. Eine Nachbarin hat Ihnen von der Organisation ‚Vida‘ erzählt. Sie haben noch ein paar Fragen an die Organisation.",
      bullets: ["Warum schreiben Sie?", "Warum finden Sie diese Tätigkeit interessant?", "Ihre persönlichen Erfahrungen", "Persönliches Kennenlernen"],
      checklist: CHECK,
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich mich in Berlin ehrenamtlich engagieren möchte. Eine Nachbarin hat mir Ihre Organisation „Vida“ empfohlen.\n\nIch finde die Arbeit mit älteren Menschen sehr interessant, weil ich gern anderen helfe und neue Kontakte suche. In meinem Heimatland habe ich oft meiner Großmutter geholfen.\n\nKönnten wir nächste Woche ein kurzes Treffen zum persönlichen Kennenlernen vereinbaren? Bitte geben Sie mir kurz Bescheid.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]",
      modelNote: "Notice: 4 short blocks = 4 bullets. Simple sentences + weil. That is already ~6/6."
    }],
    tip: "<p>Keep this baseline text. In Hour 20 you will write the same task again and compare. Then <a href=\"#/export\">export it</a> so the AI coach can score it and set your starting level.</p>"
  });

  H.add({
    id: 2, track: "W", title: "The sentence engine 1: verb position",
    goal: "Fix the #1 source of lost points: where the verb goes in normal sentences and after deshalb.",
    learn: `
<h3>Rule 1 — The conjugated verb is always in position 2 (statements)</h3>
<table><tr><th>1</th><th>2 (verb)</th><th>rest</th></tr>
<tr><td>Ich</td><td>wohne</td><td>seit 2022 in Berlin.</td></tr>
<tr><td>Seit 2022</td><td>wohne</td><td>ich in Berlin.</td></tr>
<tr><td>Am Wochenende</td><td>fahre</td><td>ich Fahrrad.</td></tr></table>
<p>If something else comes first (time, place), the <b>subject moves behind the verb</b>.</p>
<h3>Rule 2 — deshalb / trotzdem / dann / also behave like “position 1”</h3>
<div class="box">Ich bin müde, <b>deshalb gehe ich</b> früh ins Bett.<br>Es regnet, <b>trotzdem fahre ich</b> mit dem Fahrrad.<br>First verb, then subject: <b>deshalb + verb + ich</b>.</div>
<div class="warn">Spelling: <b>deshalb</b> (no “t” at the end!). Not “deshalbt”, not “deshalb ich bin”.</div>
<h3>Rule 3 — man = he/she/it: always the -t form</h3>
<table><tr><th>wrong</th><th>right</th></tr><tr><td>man haben, man kannen</td><td>man hat, man kann, man muss, man darf</td></tr></table>
<h3>Questions and requests</h3>
<ul><li>Verb first (yes/no): <i>Haben Sie Zeit?</i> <i>Können wir einen Termin machen?</i></li>
<li>Question word + verb: <i>Wann beginnt der Kurs?</i> (wann = when? as a question)</li></ul>
<h3>Modal verbs push the second verb to the end</h3>
<p><i>Ich <b>möchte</b> einen Termin <b>vereinbaren</b>.</i> · <i>Man <b>kann</b> hier nicht <b>parken</b>.</i></p>`,
    phrases: [
      ["Ich wohne seit 2022 in Berlin.", "I have lived in Berlin since 2022."],
      ["Am Wochenende fahre ich gern Fahrrad.", "On weekends I like to cycle."],
      ["Die Miete ist zu hoch, deshalb suche ich eine neue Wohnung.", "The rent is too high, so I am looking for a new flat."],
      ["Es regnet, trotzdem gehe ich spazieren.", "It rains, yet I go for a walk."],
      ["In Berlin kann man viel machen.", "In Berlin you can do a lot."],
      ["Ich möchte einen Termin vereinbaren.", "I would like to arrange an appointment."]
    ],
    drills: [
      H.fill("h2-1", "Heute ___ ich zur Arbeit. (fahren)", ["fahre"], "After “Heute” the verb stays in position 2, then the subject."),
      H.fill("h2-2", "Deshalb ___ ich nicht gut schlafen. (können)", ["kann"], "deshalb + verb + subject."),
      H.mc("h2-3", "Which sentence is correct?", ["Deshalb ich bin müde.", "Deshalb bin ich müde.", "Deshalb müde bin ich.", "Deshalbt bin ich müde."], 1),
      H.fill("h2-4", "In Berlin ___ man viele Parks. (haben)", ["hat"], "man = 3rd person singular."),
      H.fill("h2-5", "Man ___ hier nicht rauchen. (dürfen)", ["darf"], "Irregular: ich darf, man darf."),
      H.fill("h2-6", "Ich bin müde, ______ gehe ich früh ins Bett.", ["deshalb"], "No t at the end."),
      H.fill("h2-7", "Am Wochenende ___ wir ins Kino. (gehen)", ["gehen"], "Wir + gehen. Verb stays 2nd."),
      H.mc("h2-8", "Es regnet. ___ gehe ich spazieren.", ["Trotzdem", "Weil", "Dass", "Obwohl"], 0, "trotzdem + verb, no verb-final.")
    ],
    tasks: [{
      id: "s6", kind: "write", title: "6 sentences about your week", minutes: 10, max: 3, minWords: 40,
      prompt: "Write 6 short sentences about your week. Use: (1) a time word first (Am Montag / Heute / Seit 2022 …), (2) deshalb, (3) trotzdem, (4) man + a verb, (5) a modal verb (möchte/kann/muss) with a second verb at the end, (6) any sentence of your choice.",
      checklist: ["Verb is 2nd in every sentence", "deshalb + verb right after it", "man + -t form", "Modal verb + infinitive at the END", "No English words"],
      extra: [{ re: "\\bdeshalb\\b", label: "deshalb used" }, { re: "\\btrotzdem\\b", label: "trotzdem used" }, { re: "\\bman\\b", label: "man used" }],
      model: "Am Montag arbeite ich von zu Hause.\nDie Miete ist hoch, deshalb suche ich eine neue Wohnung.\nEs regnet oft, trotzdem fahre ich mit dem Fahrrad.\nIn Berlin kann man viel erleben.\nAm Samstag möchte ich einen Freund besuchen.\nSeit 2022 lebe ich in Berlin."
    }]
  });

  H.add({
    id: 3, track: "W", title: "The sentence engine 2: weil, dass, wenn, obwohl, damit",
    goal: "Master the verb at the END — the point you will miss most often if you don't drill it.",
    learn: `
<h3>Connectors that send the verb to the end</h3>
<table><tr><th>word</th><th>meaning</th><th>example</th></tr>
<tr><td><b>weil</b></td><td>because</td><td>Ich schreibe, weil ich ein Problem <b>habe</b>.</td></tr>
<tr><td><b>dass</b></td><td>that</td><td>Ich hoffe, dass Sie mir bald <b>antworten</b>.</td></tr>
<tr><td><b>wenn</b></td><td>if / whenever</td><td>Wenn ich Zeit <b>habe</b>, gehe ich spazieren.</td></tr>
<tr><td><b>obwohl</b></td><td>although</td><td>Obwohl es kalt <b>ist</b>, fahre ich Fahrrad.</td></tr>
<tr><td><b>damit</b></td><td>so that</td><td>Ich lerne Deutsch, damit ich einen guten Job <b>finde</b>.</td></tr>
<tr><td><b>ob</b></td><td>whether</td><td>Ich möchte wissen, ob der Kurs noch frei <b>ist</b>.</td></tr></table>
<div class="box">With Perfekt/modal verbs the <b>conjugated verb is the very last</b> word:<br>…weil ich viel gearbeitet <b>habe</b>. …weil ich Hilfe brauchen <b>kann</b>.</div>
<h3>wenn-clause first → the next clause starts with the verb</h3>
<div class="box">Wenn ich Zeit habe, <b>gehe</b> ich spazieren.<br>(Clause 1 = position 1, so the verb of clause 2 comes right after the comma.)</div>
<h3>wann ≠ wenn</h3>
<ul><li><b>Wann</b> beginnt der Kurs? → question (when?)</li><li>Ich rufe an, <b>wenn</b> ich Zeit habe. → if/whenever, verb at the end</li></ul>
<div class="warn">These two are in your error log: “weil ich habe …” and “wenn/wann”. We will drill them until they vanish.</div>`,
    phrases: [
      ["Ich schreibe Ihnen, weil ich ein Problem mit meiner Wohnung habe.", "I am writing because I have a problem with my flat."],
      ["Ich hoffe, dass Sie mir bald antworten können.", "I hope that you can answer me soon."],
      ["Wenn ich Zeit habe, gehe ich in den Park.", "When I have time I go to the park."],
      ["Obwohl es regnet, fahre ich Fahrrad.", "Although it rains I ride my bike."],
      ["Ich lerne Deutsch, damit ich die Prüfung bestehe.", "I learn German so that I pass the exam."],
      ["Wann beginnt der Kurs?", "When does the course start?"]
    ],
    drills: [
      H.fill("h3-1", "Ich schreibe, weil ich ein Problem ___. (haben)", ["habe"]),
      H.fill("h3-2", "Ich hoffe, dass Sie mir bald ___. (antworten)", ["antworten"]),
      H.fill("h3-3", "Wenn ich Zeit habe, ___ ich spazieren. (gehen)", ["gehe"], "After a wenn-clause, the main clause starts with the verb."),
      H.mc("h3-4", "___ beginnt der Kurs? (question)", ["Wenn", "Wann", "Weil", "Dass"], 1),
      H.mc("h3-5", "Ich rufe Sie an, ___ ich Zeit habe.", ["wann", "wenn", "dann", "damit"], 1),
      H.fill("h3-6", "Ich lerne Deutsch, damit ich einen guten Job ___. (finden)", ["finde"]),
      H.fill("h3-7", "Obwohl es kalt ___, fahre ich Fahrrad. (sein)", ["ist"]),
      H.fill("h3-8", "Ich bin müde, weil ich viel gearbeitet ___.", ["habe"], "Perfekt: the conjugated helper verb goes last."),
      H.fill("h3-9", "Fix it: Ich komme nicht, weil ich bin krank.", ["Ich komme nicht, weil ich krank bin.", "Ich komme nicht weil ich krank bin"], "weil → verb to the end.")
    ],
    tasks: [{
      id: "s8", kind: "write", title: "8 connector sentences", minutes: 12, max: 3, minWords: 50,
      prompt: "Write 8 sentences, each one with a different pattern: weil, dass, wenn (first), wenn (second), obwohl, damit, ob, and one with weil + Perfekt (…gearbeitet habe).",
      checklist: ["Verb is the LAST word in each dependent clause", "After wenn-clause first: verb directly after the comma", "weil + Perfekt ends with habe/bin", "No English words"],
      extra: [{ re: "\\bweil\\b", label: "weil" }, { re: "\\bdass\\b", label: "dass" }, { re: "\\bobwohl\\b", label: "obwohl" }, { re: "\\bdamit\\b", label: "damit" }, { re: "\\bob\\b", label: "ob" }],
      model: "Ich schreibe Ihnen, weil ich mich für den Kurs interessiere.\nIch hoffe, dass Sie mir bald antworten.\nWenn ich Zeit habe, gehe ich in den Park.\nIch gehe in den Park, wenn ich Zeit habe.\nObwohl es regnet, fahre ich Fahrrad.\nIch lerne Deutsch, damit ich einen guten Job finde.\nIch möchte wissen, ob der Kurs noch frei ist.\nIch bin müde, weil ich viel gearbeitet habe."
    }]
  });

  H.add({
    id: 4, track: "W", title: "The 6-block formal message",
    goal: "A reusable frame for any formal Teil 4 task, with the 4 bullets built into it.",
    learn: `
<h3>The frame (Sie-form)</h3>
<pre>1  Sehr geehrte Damen und Herren,                          ← greeting
2  ich schreibe Ihnen, weil ich … (bullet 1: why I write)
3  Ich finde … interessant, weil … (bullet 2: why interesting)
4  Ich habe schon … / In meinem Beruf … (bullet 3: my experience)
5  Könnten wir einen Termin vereinbaren? (bullet 4: meeting / question)
6  Vielen Dank im Voraus.  Mit freundlichen Grüßen  [Name]  ← closing</pre>
<div class="box"><b>One bullet = one block = 1–2 sentences.</b> Read the 4 bullets, number them 1–4, write block by block, tick each one.</div>
<h3>Phrase bank</h3>
<table><tr><th>Purpose</th><th>German</th></tr>
<tr><td>Start</td><td>Ich schreibe Ihnen, weil ich mich für … interessiere.</td></tr>
<tr><td>Who recommended</td><td>Eine Nachbarin / Ein Kollege hat mir … empfohlen.</td></tr>
<tr><td>Reason</td><td>Ich finde das interessant, weil ich gern … / weil ich neue Leute kennenlernen möchte.</td></tr>
<tr><td>Experience</td><td>Ich habe schon zwei Jahre als … gearbeitet. / Ich habe noch keine Erfahrung, aber ich lerne schnell.</td></tr>
<tr><td>Question</td><td>Könnten Sie mir bitte sagen, wann / wie viel / ob …?</td></tr>
<tr><td>Meeting</td><td>Könnten wir einen kurzen Termin zum Kennenlernen vereinbaren?</td></tr>
<tr><td>End</td><td>Bitte geben Sie mir kurz Bescheid. Vielen Dank im Voraus.</td></tr></table>
<div class="box">“Könnten Sie mir bitte <b>sagen</b>, …” and “Könnten wir einen Termin <b>vereinbaren</b>?”: the 2nd verb is an infinitive at the <b>end</b>.</div>
<div class="warn"><b>Timing:</b> 2 min plan, 15 min write directly (no draft), 3 min proofread.</div>`,
    phrases: [
      ["Sehr geehrte Damen und Herren,", "Dear Sir or Madam,"],
      ["Ich schreibe Ihnen, weil ich mich für den Computerkurs interessiere.", "I am writing because I am interested in the computer course."],
      ["Ein Kollege hat mir Ihre Schule empfohlen.", "A colleague recommended your school."],
      ["Könnten Sie mir bitte sagen, wann der Kurs beginnt?", "Could you tell me when the course starts?"],
      ["Könnten wir einen kurzen Termin vereinbaren?", "Could we arrange a short appointment?"],
      ["Vielen Dank im Voraus. Mit freundlichen Grüßen", "Thanks in advance. Kind regards"]
    ],
    drills: [
      H.mc("h4-1", "Put the blocks in the best order.", ["Frage → Gruß → Grund → Anrede", "Anrede → Grund → Interesse → Erfahrung → Termin → Gruß", "Grund → Anrede → Gruß → Erfahrung", "Gruß → Anrede → Grund"], 1),
      H.mc("h4-2", "Best formal greeting for an organisation?", ["Hallo,", "Liebe Leute,", "Sehr geehrte Damen und Herren,", "Hi!"], 2),
      H.fill("h4-3", "Ich schreibe Ihnen, ___ ich mich für den Kurs interessiere.", ["weil"]),
      H.fill("h4-4", "Könnten Sie mir bitte ___, wann der Kurs beginnt? (sagen)", ["sagen"], "Infinitive at the end."),
      H.fill("h4-5", "Könnten wir einen Termin ___? (vereinbaren)", ["vereinbaren"]),
      H.fill("h4-6", "Ein Kollege ___ mir Ihre Schule empfohlen. (haben)", ["hat"]),
      H.mc("h4-7", "How many sentences per bullet?", ["0", "1–2", "5–6", "As many as possible"], 1, "Short and complete beats long and risky."),
      H.fill("h4-8", "Vielen Dank im ___.", ["Voraus"])
    ],
    tasks: [{
      id: "t4", kind: "write", title: "Computer course at the VHS", minutes: 20, max: 6, mode: "formal", minWords: 45,
      prompt: "Sie möchten an der Volkshochschule einen Computerkurs besuchen. Ein Kollege hat Ihnen die Schule empfohlen. Sie haben noch einige Fragen an die Schule.",
      bullets: ["Warum schreiben Sie?", "Warum finden Sie den Kurs interessant?", "Ihre Vorkenntnisse", "Fragen zu Termin und Kosten"],
      hint: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich …\nEin Kollege hat mir …\n\nIch finde den Kurs interessant, weil …\n\nIch habe schon / noch keine Erfahrung mit …\n\nKönnten Sie mir bitte sagen, wann … und wie viel …?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]",
      checklist: CHECK,
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich mich für Ihren Computerkurs interessiere. Ein Kollege hat mir Ihre Schule empfohlen.\n\nIch finde den Kurs interessant, weil ich im Beruf oft am Computer arbeite und besser werden möchte.\n\nIch habe schon Erfahrung mit Word und Excel, aber noch nicht mit Datenbanken.\n\nKönnten Sie mir bitte sagen, wann der Kurs beginnt und wie viel er kostet? Ich möchte auch gern einen Termin zum Kennenlernen vereinbaren.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });

  H.add({
    id: 5, track: "W", title: "Complaint messages (very frequent!)",
    goal: "Write a polite complaint: problem, effect, what you did, what you want.",
    learn: `
<h3>Why this task type matters</h3>
<p>Complaints (noisy neighbours, broken heating, a colleague, a wrong bill) are the most typical “real life” Teil 4 prompts reported by test-takers. The 4 bullets are usually: <i>Problem – Wie stört es Sie – Was haben Sie schon versucht – Was möchten Sie?</i></p>
<h3>Complaint frame</h3>
<pre>Sehr geehrte Damen und Herren,

ich schreibe Ihnen, weil es in unserem Haus ein Problem gibt. (Problem)
Seit zwei Wochen ist die Heizung kaputt, deshalb ist es in der Wohnung sehr kalt. (effect)
Ich habe schon den Hausmeister angerufen, aber er hat nicht geantwortet. (tried)
Könnten Sie bitte so schnell wie möglich einen Handwerker schicken? (wish)

Vielen Dank im Voraus.
Mit freundlichen Grüßen
[Name]</pre>
<h3>Useful phrases</h3>
<table><tr><th>Function</th><th>German</th></tr>
<tr><td>Problem</td><td>… ist kaputt / funktioniert nicht / ist sehr laut</td></tr>
<tr><td>Time</td><td>seit zwei Wochen · jeden Abend · am Wochenende</td></tr>
<tr><td>Effect</td><td>deshalb kann ich nicht schlafen / arbeiten</td></tr>
<tr><td>Tried</td><td>Ich habe schon mit … gesprochen, aber …</td></tr>
<tr><td>Wish</td><td>Könnten Sie bitte … ? / Ich bitte Sie, … zu …</td></tr>
<tr><td>Deadline</td><td>bis nächsten Freitag · so schnell wie möglich</td></tr></table>
<div class="warn">Stay polite: “Ich bin sehr unzufrieden” is OK; insults are not. Never copy a template blindly: <b>use the details of the prompt</b> (what is broken? who is loud?).</div>`,
    phrases: [
      ["Seit zwei Wochen funktioniert die Heizung nicht.", "For two weeks the heating has not worked."],
      ["Die Nachbarn feiern jedes Wochenende bis spät in die Nacht.", "The neighbours party until late every weekend."],
      ["Deshalb kann ich nicht gut schlafen.", "That is why I cannot sleep well."],
      ["Ich habe schon mit den Nachbarn gesprochen, aber es hat nichts geändert.", "I already talked to the neighbours but nothing changed."],
      ["Könnten Sie bitte so schnell wie möglich einen Handwerker schicken?", "Could you please send a repairman as soon as possible?"],
      ["Ich hoffe auf eine schnelle Lösung.", "I hope for a quick solution."]
    ],
    drills: [
      H.fill("h5-1", "Seit zwei Wochen ___ die Heizung nicht. (funktionieren)", ["funktioniert"]),
      H.fill("h5-2", "Es ist sehr laut, ______ kann ich nicht schlafen.", ["deshalb"]),
      H.fill("h5-3", "Ich habe schon mit den Nachbarn ___. (sprechen, Partizip)", ["gesprochen"]),
      H.fill("h5-4", "Könnten Sie bitte einen Handwerker ___? (schicken)", ["schicken"]),
      H.mc("h5-5", "Which is the best 4th bullet (wish)?", ["Ich will sofort Geld zurück!", "Könnten Sie bitte bis Freitag einen Handwerker schicken?", "Machen Sie etwas.", "Das ist unmöglich."], 1, "Polite + concrete."),
      H.fill("h5-6", "Ich schreibe, weil die Musik jeden Abend sehr laut ___. (sein)", ["ist"]),
      H.fill("h5-7", "Ich hoffe, dass Sie mir bald ___. (antworten)", ["antworten"]),
      H.mc("h5-8", "Correct?", ["Deshalb ich kann nicht schlafen.", "Deshalb kann ich nicht schlafen.", "Deshalbt kann ich nicht schlafen.", "Deshalb schlafen kann ich nicht."], 1)
    ],
    tasks: [{
      id: "complaint", kind: "write", title: "Noisy courtyard", minutes: 20, max: 6, mode: "formal", minWords: 50,
      prompt: "Sie wohnen in Berlin. In Ihrem Innenhof feiern die Nachbarn oft bis spät in die Nacht. Sie schreiben an die Hausverwaltung.",
      bullets: ["Was ist das Problem?", "Wie stört es Sie?", "Was haben Sie schon versucht?", "Was möchten Sie von der Hausverwaltung?"],
      hint: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil …\nDeshalb …\nIch habe schon …, aber …\nKönnten Sie bitte …?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen",
      checklist: CHECK,
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil es in unserem Innenhof oft sehr laut ist. Am Wochenende feiern einige Nachbarn bis spät in die Nacht.\n\nDeshalb kann ich nicht gut schlafen und bin am Montag müde bei der Arbeit.\n\nIch habe schon mit den Nachbarn gesprochen, aber die Situation hat sich leider nicht geändert.\n\nKönnten Sie bitte mit den Bewohnern sprechen oder ihnen die Hausordnung schicken? Bitte geben Sie mir kurz Bescheid.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    }]
  });
})();
