(function () {
  var H = window.H;

  H.add({
    id: 11, track: "S", title: "Teil 6: Photo description formula",
    goal: "Speak 6 minutes about any photo with a fixed structure.",
    learn: `
<h3>What happens</h3>
<p>You get three large photos, choose one, and talk to the examiner (~6 min). Pick the photo whose <b>nouns you know best</b>. Typical topics: cinema, bike lane, family, Biergarten, public transport, market, park.</p>
<h3>The 6-step formula (one sentence per step, then continue)</h3>
<table><tr><th>#</th><th>Step</th><th>Phrase</th></tr>
<tr><td>1</td><td>Topic</td><td>Das Thema des Fotos ist … / Auf dem Foto sieht man …</td></tr>
<tr><td>2</td><td>Place &amp; position</td><td>Im Vordergrund / Im Hintergrund / links / rechts / in der Mitte sehe ich …</td></tr>
<tr><td>3</td><td>People &amp; things</td><td>Ein Mann trägt …, eine Frau sitzt …, es gibt …</td></tr>
<tr><td>4</td><td>Atmosphere</td><td>Es sieht gemütlich / voll / leer aus. Vielleicht ist es Sommer.</td></tr>
<tr><td>5</td><td>Opinion + reason</td><td>Ich finde das gut / nicht gut, weil …</td></tr>
<tr><td>6</td><td>Personal link</td><td>Ich fahre auch gern … / Letztes Jahr bin ich … gefahren.</td></tr></table>
<div class="box">Include <b>one past sentence</b> (Perfekt): “Ich bin letzten Sommer im Park gewesen / Ich habe oft im Biergarten gesessen.”</div>
<h3>If you do not know a word</h3>
<p>Describe it: <i>Das ist ein Ding, das man auf dem Kopf trägt, wenn man Fahrrad fährt.</i> (= Helm) · <i>Ich weiß das Wort nicht, aber man benutzt es, um …</i></p>
<h3>Spoken, not written!</h3>
<p>Short sentences with pauses are fine. Do <b>not</b> link everything with “und … und …”. Stop after each idea.</p>`,
    phrases: [
      ["Das Thema des Fotos ist der Verkehr in Berlin.", "The topic of the photo is traffic in Berlin."],
      ["Im Vordergrund sehe ich einen Radweg.", "In the foreground I see a bike lane."],
      ["Links sitzt eine Frau, rechts steht ein Mann.", "A woman sits on the left, a man stands on the right."],
      ["Es sieht sehr gemütlich aus.", "It looks very cosy."],
      ["Ich finde das gut, weil es umweltfreundlich ist.", "I think that is good because it is eco-friendly."],
      ["Letzten Sommer bin ich auch oft Fahrrad gefahren.", "Last summer I also cycled a lot."],
      ["Ich weiß das Wort nicht, aber man benutzt es, um …", "I don't know the word but you use it to …"]
    ],
    drills: [
      H.fill("h11-1", "Das ___ des Fotos ist der Verkehr. (topic)", ["Thema"]),
      H.fill("h11-2", "Im ______ sehe ich einen Radweg. (foreground)", ["Vordergrund"]),
      H.fill("h11-3", "Im Hintergrund ___ man ein Haus. (sehen)", ["sieht"]),
      H.fill("h11-4", "Ich finde das gut, ___ es umweltfreundlich ist.", ["weil"]),
      H.fill("h11-5", "Letzten Sommer ___ ich oft Fahrrad gefahren. (sein)", ["bin"], "Fahren uses sein in Perfekt."),
      H.mc("h11-6", "You don't know the word 'Helm'. Best option?", ["Stay silent.", "Das ist ein Ding, das man auf dem Kopf trägt, wenn man Fahrrad fährt.", "It is a helmet.", "Ich weiß nicht."], 1),
      H.mc("h11-7", "Which photo should you choose?", ["The most interesting one", "The one whose nouns you know best", "The most complicated", "Random"], 1),
      H.fill("h11-8", "Es sieht ___ aus. (cosy)", ["gemütlich"])
    ],
    tasks: [{
      id: "photo1", kind: "speak", title: "Describe a photo from memory", minutes: 6, max: 6,
      prompt: "Think of a typical Berlin scene (Biergarten / bike lane / U-Bahn / park / market / cinema). Describe it for 6 minutes aloud following the 6 steps. Then type or dictate what you said (6–8 sentences minimum).",
      checklist: ["Topic sentence", "Position words (links/rechts/Vordergrund)", "People and things", "Atmosphere", "Opinion with weil", "1 Perfekt sentence", "Preference, e.g. 'Ich bevorzuge …, weil …'"],
      extra: [{ re: "thema|sieht man|sehe ich", label: "topic sentence" }, { re: "links|rechts|vordergrund|hintergrund|mitte", label: "position words" }, { re: "\\bweil\\b", label: "weil" }, { re: "\\b(bin|habe|war)\\b.*\\b(ge\\w+)\\b", label: "a past-tense sentence" }],
      model: "Das Thema des Fotos ist ein Biergarten in Berlin. Im Vordergrund sehe ich einen großen Tisch, dort sitzen vier Freunde. Links steht ein Mann und holt Getränke. Im Hintergrund sind Bäume und viele andere Gäste. Es ist Sommer und es sieht sehr gemütlich aus. Ich finde das schön, weil man draußen in der Natur Zeit mit Freunden verbringen kann. Letzten Sommer bin ich auch oft in einen Biergarten gegangen. Ich gehe lieber in einen Biergarten als in ein Restaurant, weil man dort mehr frische Luft hat."
    }]
  });

  H.add({
    id: 12, track: "S", title: "Photo practice: scenes & vocabulary",
    goal: "Photo nouns + prepositions + the 'unknown word' trick, three scenes.",
    learn: `
<h3>Position cheat-sheet (all take the dative)</h3>
<table><tr><th>on top of / over</th><th>under</th><th>in front of / behind</th><th>next to / between</th></tr>
<tr><td>auf dem Tisch / über dem Tisch</td><td>unter dem Tisch</td><td>vor dem Haus / hinter dem Haus</td><td>neben dem Baum / zwischen den Autos</td></tr></table>
<h3>Vocabulary for 3 scenes</h3>
<table><tr><th>Biergarten</th><th>Straße / Radweg</th><th>Bus / U-Bahn</th></tr>
<tr><td>der Tisch, die Bank, das Bier, der Baum, der Gast</td><td>der Radweg, die Ampel, das Fahrrad, der Helm, der Verkehr</td><td>der Sitzplatz, die Haltestelle, der Fahrgast, die Tür, der Fahrer</td></tr></table>
<h3>Say what people do (verbs)</h3>
<p>sitzen · stehen · laufen · fahren · trinken · essen · sich unterhalten · warten · lachen · tragen (Jacke, Rucksack)</p>
<h3>Unknown word: 3 tricks</h3>
<ol><li><b>Describe</b>: “Das ist ein Ding, das man benutzt, wenn es regnet, damit man nicht nass wird.” (= Regenschirm)</li><li><b>Use a general word</b>: “das Fahrzeug / das Ding / das Gebäude”</li><li><b>Say it is unclear</b>: “Ich bin nicht sicher, aber ich glaube, das ist …”</li></ol>
<div class="box">All of these keep you talking — the examiner scores communication, not the exact noun.</div>`,
    phrases: [
      ["Auf dem Tisch stehen Gläser.", "There are glasses on the table."],
      ["Hinter dem Haus sieht man Bäume.", "Behind the house you can see trees."],
      ["Neben dem Radweg ist eine Ampel.", "Next to the bike lane is a traffic light."],
      ["Die Leute warten an der Haltestelle.", "The people wait at the stop."],
      ["Das ist ein Ding, mit dem man Fahrrad fährt.", "That is a thing with which you ride."],
      ["Ich bin nicht sicher, aber ich glaube, das ist ein Fahrradhelm.", "I am not sure but I think that is a bike helmet."],
      ["Ich bevorzuge den Bus, weil man die Stadt sehen kann.", "I prefer the bus because you can see the city."]
    ],
    drills: [
      H.fill("h12-1", "Das Glas steht ___ dem Tisch. (on)", ["auf"]),
      H.fill("h12-2", "Der Hund liegt ___ dem Tisch. (under)", ["unter"]),
      H.fill("h12-3", "Die Frau steht ___ dem Haus. (in front of)", ["vor"]),
      H.fill("h12-4", "Hinter ___ Haus sehe ich einen Baum. (dem)", ["dem"]),
      H.fill("h12-5", "Die Leute ___ an der Haltestelle. (warten)", ["warten"]),
      H.mc("h12-6", "You forget the word 'Regenschirm'. What do you say?", ["Nothing", "Das ist ein Ding, das man benutzt, wenn es regnet.", "Umbrella", "Ich bin müde."], 1),
      H.fill("h12-7", "Ich ______ den Bus, weil man die Stadt sehen kann. (prefer)", ["bevorzuge"]),
      H.fill("h12-8", "Ich bin nicht ______, aber ich glaube, das ist ein Helm. (sure)", ["sicher"])
    ],
    tasks: [{
      id: "photo2", kind: "speak", title: "Bus interior or bike lane", minutes: 6, max: 6,
      prompt: "Pick ONE: (A) bus interior with a few passengers, (B) a bike lane with cyclists and cars. Describe it aloud with the 6-step formula, use ONE 'unknown word' sentence, and finish with a preference (Ich bevorzuge … , weil …). Type or dictate what you said.",
      checklist: ["Topic sentence", "Position words in dative", "At least 1 'unknown word' phrase", "Opinion + preference with weil", "No English words (e.g. 'jacket' = Jacke)"],
      extra: [{ re: "bevorzuge|lieber", label: "preference" }, { re: "ding|nicht sicher|weiß das wort", label: "unknown-word trick" }],
      model: "Auf dem Foto sieht man das Innere eines Busses. Der Bus ist innen gelb. In der Mitte ist ein Gang, links und rechts sind Sitze. Nur drei Personen sitzen im Bus, er ist fast leer. In der Nähe sitzt eine Frau in einer roten Bluse, hinter ihr ein Mann in einer schwarzen Jacke. An der Decke hängt ein rotes Ding. Ich weiß das Wort nicht, aber man benutzt es bei einem Brand. Das Thema ist der öffentliche Nahverkehr. Ich fahre lieber mit der U-Bahn als mit dem Bus, weil sie schneller ist."
    }]
  });

  H.add({
    id: 13, track: "S", title: "Teil 7: Pros & cons (debate frame)",
    goal: "Discuss any situation with Vorteile + Nachteile + your decision.",
    learn: `
<h3>What happens</h3>
<p>You get a situation (e.g. a bigger flat is too expensive in Berlin, so you think about moving to the countryside). Talk with the examiner about <b>Vorteile</b> and <b>Nachteile</b>, and say what you would do. ~6 min.</p>
<h3>Debate frame (6 steps)</h3>
<ol><li><b>Repeat the situation:</b> Es geht darum, dass …</li><li><b>Vorteil 1:</b> Ein Vorteil ist, dass … Das ist gut, weil …</li><li><b>Vorteil 2:</b> Außerdem …</li><li><b>Nachteil 1:</b> Ein Nachteil ist, dass …</li><li><b>Nachteil 2:</b> Auf der anderen Seite / Allerdings …</li><li><b>Decision + reason:</b> Ich würde … , weil … / Für mich ist … wichtiger.</li></ol>
<div class="box">“<b>Ein Vorteil ist, dass</b> + subject … <b>verb at the end</b>.”<br>Ein Vorteil ist, dass man schnell in der Natur <b>ist</b>.<br>Ein Nachteil ist, dass der Weg zur Arbeit länger <b>wird</b>.</div>
<h3>Connectors for arguing</h3>
<table><tr><th>add</th><th>contrast</th><th>result</th><th>opinion</th></tr>
<tr><td>außerdem, auch, zusätzlich</td><td>aber, allerdings, auf der anderen Seite, trotzdem</td><td>deshalb, also</td><td>Ich denke, dass … / Meiner Meinung nach …</td></tr></table>
<p><b>deshalb/trotzdem/allerdings + verb + subject!</b></p>
<h3>Ready-made arguments (city vs. countryside)</h3>
<table><tr><th>Vorteile</th><th>Nachteile</th></tr>
<tr><td>mehr Platz, ruhiger, günstigere Miete, Natur</td><td>langer Weg zur Arbeit, weniger Freizeitangebote, wenig Bus/Bahn</td></tr></table>`,
    phrases: [
      ["Es geht darum, dass die Wohnungen in Berlin sehr teuer sind.", "It is about the flats in Berlin being very expensive."],
      ["Ein Vorteil ist, dass man mehr Platz hat.", "One advantage is that you have more space."],
      ["Außerdem ist die Miete auf dem Land günstiger.", "Also the rent is cheaper in the countryside."],
      ["Ein Nachteil ist, dass der Weg zur Arbeit länger ist.", "A disadvantage is that the way to work is longer."],
      ["Auf der anderen Seite gibt es weniger Freizeitangebote.", "On the other hand there are fewer leisure activities."],
      ["Meiner Meinung nach ist die Familie wichtiger als der Preis.", "In my opinion family is more important than price."],
      ["Ich würde in Berlin bleiben, weil ich die Stadt mag.", "I would stay in Berlin because I like the city."]
    ],
    drills: [
      H.fill("h13-1", "Ein Vorteil ___, dass man mehr Platz hat. (sein)", ["ist"]),
      H.fill("h13-2", "Ein Nachteil ist, dass der Weg lang ___. (sein)", ["ist"], "dass → verb at the end."),
      H.mc("h13-3", "Which is correct?", ["Deshalb ich bleibe in Berlin.", "Deshalb bleibe ich in Berlin.", "Deshalb in Berlin ich bleibe.", "Deshalbt bleibe ich."], 1),
      H.fill("h13-4", "Auf der ______ Seite gibt es weniger Freizeit. (other)", ["anderen"]),
      H.fill("h13-5", "Meiner ______ nach ist Familie wichtiger. (opinion)", ["Meinung"]),
      H.fill("h13-6", "Ich ___ in Berlin bleiben, weil ich die Stadt mag. (würde)", ["würde"]),
      H.mc("h13-7", "Which step is missing: situation – Vorteile – Nachteile – ?", ["Joke", "Decision + reason", "Weather", "Silence"], 1),
      H.fill("h13-8", "______ ist die Miete günstiger. (also)", ["Außerdem", "Ausserdem"])
    ],
    tasks: [{
      id: "debate1", kind: "speak", title: "City vs. countryside", minutes: 6, max: 6,
      prompt: "Sie leben mit Ihrer Familie in Berlin und suchen eine größere Wohnung. Es ist aber sehr schwer, eine günstige Wohnung zu finden. Deshalb überlegen Sie, in der Nähe von Berlin aufs Land zu ziehen. → Sprechen Sie über Vorteile und Nachteile. Say it aloud, then type/dictate it (≥ 2 Vorteile, ≥ 2 Nachteile, decision).",
      checklist: ["Repeated the situation", "2 Vorteile with 'ein Vorteil ist, dass'", "2 Nachteile", "Used deshalb/außerdem/allerdings", "Decision + reason"],
      extra: [{ re: "vorteil", label: "Vorteil" }, { re: "nachteil", label: "Nachteil" }, { re: "würde|ich denke|meiner meinung", label: "own opinion" }],
      model: "Es geht darum, dass es in Berlin schwer ist, eine günstige große Wohnung zu finden. Ein Vorteil vom Land ist, dass man mehr Platz hat. Außerdem ist die Miete günstiger und es ist ruhiger. Ein Nachteil ist, dass der Weg zur Arbeit länger ist. Auf der anderen Seite gibt es weniger Freizeitangebote und weniger Busse. Meiner Meinung nach hängt es von der Arbeit ab. Ich würde in der Nähe von Berlin wohnen, weil ich mit der S-Bahn schnell in der Stadt bin und trotzdem mehr Platz für meine Familie habe."
    }]
  });

  H.add({
    id: 14, track: "S", title: "More Teil 7 situations + opinions",
    goal: "Practice 3 other typical situations quickly (home office, car, big city).",
    learn: `
<h3>Typical Teil 7 topics</h3>
<table><tr><th>Situation</th><th>Vorteile</th><th>Nachteile</th></tr>
<tr><td>Home office vs. Büro</td><td>keine Fahrt, flexible Zeit, ruhig</td><td>wenig Kontakt, schwer abzuschalten</td></tr>
<tr><td>Auto kaufen vs. ÖPNV</td><td>flexibel, bequem</td><td>teuer, Parkplatz, Umwelt</td></tr>
<tr><td>Neue Stadt / Umzug für Job</td><td>bessere Stelle, neue Leute</td><td>Freunde verlassen, Miete</td></tr>
<tr><td>Deutsch lernen: Kurs vs. App</td><td>Lehrer, Gruppe / flexibel, günstig</td><td>feste Zeiten, Kosten / kein Sprechen</td></tr></table>
<h3>Quick opinion phrases</h3>
<ul><li>Ich bin dafür / dagegen, weil …</li><li>Ich denke, dass … (verb at the end)</li><li>Für mich ist … wichtiger als …</li><li>Das stimmt, aber … / Da haben Sie recht, allerdings …</li></ul>
<h3>When the examiner disagrees</h3>
<p>React: <i>Das ist ein guter Punkt. Allerdings …</i> Never freeze: “Darüber habe ich noch nicht nachgedacht, aber ich glaube …”</p>
<h3>Keep time</h3>
<p>You should speak ~2 min alone, then talk with the examiner. If you run out of ideas, add an <b>example from your life</b> (“Bei meiner Arbeit …”).</p>`,
    phrases: [
      ["Ich bin dafür, weil man Zeit und Geld spart.", "I am for it because you save time and money."],
      ["Ich denke, dass Homeoffice sehr praktisch ist.", "I think that home office is very practical."],
      ["Für mich ist die Umwelt wichtiger als der Komfort.", "For me the environment is more important than comfort."],
      ["Da haben Sie recht, allerdings ist es teuer.", "You are right, but it is expensive."],
      ["Darüber habe ich noch nicht nachgedacht, aber ich glaube …", "I have not thought about it but I think …"],
      ["Bei meiner Arbeit ist das auch so.", "At my work it is the same."]
    ],
    drills: [
      H.fill("h14-1", "Ich ___ dafür, weil man Geld spart. (sein)", ["bin"]),
      H.fill("h14-2", "Ich denke, dass Homeoffice praktisch ___. (sein)", ["ist"]),
      H.mc("h14-3", "The examiner disagrees. Best reaction?", ["Nein!", "Das ist ein guter Punkt. Allerdings …", "Ich sage nichts.", "I don't know."], 1),
      H.fill("h14-4", "Für mich ist die Umwelt ___ als der Komfort. (more important)", ["wichtiger"]),
      H.fill("h14-5", "Da haben Sie ______. (right)", ["recht"]),
      H.fill("h14-6", "Allerdings ___ es teuer. (sein)", ["ist"], "allerdings + verb."),
      H.mc("h14-7", "You run out of ideas. What helps most?", ["Stop", "A personal example", "A long silence", "Change topic"], 1),
      H.fill("h14-8", "Ich bin ______, weil es teuer ist. (against it)", ["dagegen"])
    ],
    tasks: [{
      id: "debate2", kind: "speak", title: "Home office vs. office", minutes: 6, max: 6,
      prompt: "Ihre Firma erlaubt Homeoffice an 3 Tagen pro Woche. Sprechen Sie über Vorteile und Nachteile und sagen Sie, was Sie bevorzugen. (Say it aloud; type/dictate it.)",
      checklist: ["2 Vorteile", "2 Nachteile", "A personal example", "Own opinion with weil"],
      extra: [{ re: "vorteil", label: "Vorteil" }, { re: "nachteil", label: "Nachteil" }, { re: "\\bweil\\b", label: "weil" }],
      model: "Es geht darum, dass ich drei Tage pro Woche von zu Hause arbeiten kann. Ein Vorteil ist, dass ich keine Zeit im Zug verliere. Außerdem kann ich ruhiger arbeiten. Ein Nachteil ist, dass man weniger Kontakt zu den Kollegen hat. Allerdings kann man auch schwer abschalten. Bei meiner Arbeit ist das so: Ich arbeite oft bis spät am Abend. Ich bevorzuge zwei Tage im Büro und drei Tage zu Hause, weil ich so beides habe."
    }]
  });

  H.add({
    id: 15, track: "S", title: "Full speaking simulation (15 min)",
    goal: "Teil 5 + Teil 6 + Teil 7 back to back, aloud, then self-grade.",
    learn: `
<h3>Run it like the real exam</h3>
<table><tr><th>Min</th><th>Part</th><th>What to say</th></tr>
<tr><td>0–3</td><td>Teil 5</td><td>Your intro (Hour 10) + answer 2 follow-up questions + 1 question back</td></tr>
<tr><td>3–9</td><td>Teil 6</td><td>Photo formula (Hour 11–12). Choose the photo with the nouns you know.</td></tr>
<tr><td>9–15</td><td>Teil 7</td><td>Debate frame (Hour 13–14)</td></tr></table>
<h3>Self-grading (how the points work)</h3>
<table><tr><th>Part</th><th>Points</th><th>Look at</th></tr>
<tr><td>Teil 5</td><td>3</td><td>Answers complete? Question back?</td></tr>
<tr><td>Teil 6</td><td>6</td><td>Topic, position, details, opinion, past tense, fluency</td></tr>
<tr><td>Teil 7</td><td>6</td><td>Vorteile, Nachteile, decision, reacts to examiner</td></tr></table>
<h3>How to practise alone</h3>
<ol><li>Open your phone's voice recorder.</li><li>Start the 15-minute timer below.</li><li>Do all 3 parts <b>aloud</b>.</li><li>Listen once; note 3 mistakes (English words, verb position, silence).</li><li>Type short notes in the task box and export.</li></ol>
<div class="warn">If you blank: breathe, say “Einen Moment bitte” and restart the sentence. A restart is not a penalty.</div>`,
    drills: [
      H.mc("h15-1", "How many points is Teil 6 worth?", ["3", "6", "9", "15"], 1),
      H.mc("h15-2", "What if you don't understand the question?", ["Guess", "Ask politely to repeat", "Say nothing", "Say 'what?'"], 1),
      H.fill("h15-3", "Könnten Sie das bitte langsamer ___? (sagen)", ["sagen"]),
      H.fill("h15-4", "Einen ______ bitte. (moment)", ["Moment"]),
      H.mc("h15-5", "Oral minimum to pass?", ["5", "7.5 of 15", "10 of 15", "12 of 15"], 1)
    ],
    tasks: [{
      id: "sim1", kind: "speak", title: "Full 15-min speaking run", minutes: 15, max: 15,
      prompt: "Do Teil 5 → Teil 6 → Teil 7 aloud without stopping. Photo: choose any typical Berlin scene. Situation: 'Sie überlegen, ein Auto zu kaufen oder weiter den ÖPNV zu benutzen.' Then write short notes of what you said (key sentences, mistakes you noticed) and self-score /15.",
      checklist: ["Teil 5: 3+ complete answers + a question back", "Teil 6: formula + 1 Perfekt + preference", "Teil 7: 2 Vorteile + 2 Nachteile + decision", "No English words", "Asked for repetition if needed"],
      model: "Teil 5: Ich heiße … Ich lebe seit 2022 in Berlin, weil …\nTeil 6: Das Thema des Fotos ist … Im Vordergrund … Ich finde …, weil … Letzten Sommer bin ich …\nTeil 7: Es geht darum, dass … Ein Vorteil ist, dass … Ein Nachteil ist, dass … Ich würde …, weil …"
    }]
  });
})();
