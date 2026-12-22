window.MOCKS.push(
  {
    id: "mock3",
    label: "Practice mock 3 — Arbeit & Nebenjob",
    desc: "Original task set (not official). Themes: weekend job, four-day week, day off request, job conversation, commuting.",
    t1: {
      situation: "Sie suchen einen Nebenjob nur am Wochenende. Am liebsten möchten Sie in einem Café arbeiten. Erfahrung haben Sie nicht.",
      ads: [
        "Café Sonnenschein sucht Aushilfe für Samstag und Sonntag, 10–16 Uhr. Keine Erfahrung nötig, wir zeigen Ihnen alles!",
        "Restaurant Roma sucht erfahrenen Koch in Vollzeit, Montag bis Freitag. Bitte mit Zeugnissen bewerben.",
        "Büro-Assistenz gesucht: Teilzeit, Montag bis Mittwoch, gute Excel-Kenntnisse erforderlich."
      ],
      answer: 0
    },
    t2: {
      text: "Vier Tage arbeiten, drei Tage frei?\nEinige Berliner Firmen testen die Vier-Tage-Woche. Die Mitarbeiter arbeiten nur an vier Tagen, bekommen aber das gleiche Gehalt wie vorher. Die Wochenarbeitszeit wird dabei meistens nicht länger, sondern etwas kürzer.\nDie Firmen berichten, dass die Mitarbeiter weniger krank sind und zufriedener arbeiten. Allerdings ist es nicht in jedem Beruf möglich: Im Krankenhaus oder im Supermarkt muss immer jemand da sein.\nEine Angestellte sagt: „Am freien Tag kann ich Termine machen und habe mehr Zeit für meine Kinder.“ Ihr Chef meint, dass es für die Firma wichtig ist, gute Mitarbeiter zu behalten. Eine Umfrage zeigt, dass sich viele Menschen diese Arbeitszeit wünschen.",
      items: [
        { q: "Bei der Vier-Tage-Woche bekommen die Mitarbeiter weniger Gehalt.", answer: false },
        { q: "Die Mitarbeiter sind in den Testfirmen weniger oft krank.", answer: true },
        { q: "Die Vier-Tage-Woche ist in jedem Beruf möglich.", answer: false },
        { q: "Der Chef findet es wichtig, gute Mitarbeiter in der Firma zu halten.", answer: true }
      ]
    },
    t3: {
      text: "Viele Menschen in Berlin fahren jeden Tag über eine Stunde zur Arbeit. Das kostet Zeit und Kraft. Deshalb suchen immer mehr Beschäftigte eine Stelle in der Nähe ihrer Wohnung. Manche Firmen bieten außerdem ein Jobticket an, damit die Fahrt günstiger wird. Experten sagen: Wer weniger pendeln muss, ist im Alltag entspannter und hat mehr Freizeit.",
      options: ["Kürzere Wege zur Arbeit – mehr Freizeit", "Berlin baut ein neues Büro für alle", "Die Fahrkarten werden teurer"],
      answer: 0
    },
    t4: {
      prompt: "Sie möchten nächste Woche einen Tag freinehmen, weil Sie einen wichtigen Termin haben. Schreiben Sie Ihrer Chefin (Frau Berger). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Warum schreiben Sie?", "Welchen Tag möchten Sie freinehmen, und warum?", "Wie regeln Sie Ihre Arbeit in dieser Zeit?", "Bitte um eine kurze Antwort"],
      model: "Sehr geehrte Frau Berger,\n\nich schreibe Ihnen, weil ich nächste Woche einen Tag Urlaub nehmen möchte.\n\nIch möchte am Donnerstag freinehmen, weil ich einen wichtigen Termin beim Amt habe.\n\nMeine Aufgaben erledige ich vorher. Mein Kollege kann mich außerdem vertreten, wenn etwas Dringendes passiert.\n\nBitte geben Sie mir kurz Bescheid, ob das möglich ist.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Was machen Sie beruflich?", "Wie kommen Sie zur Arbeit?", "Was gefällt Ihnen an Ihrer Arbeit, was nicht?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes. Use topic, position, people, atmosphere, opinion + 1 Perfekt sentence.", photos: ["Scene A: Büro mit Kollegen am Computer", "Scene B: Café mit Kellnerin und Gästen", "Scene C: Baustelle mit Arbeitern und Kran"] },
    s7: { situation: "Sie haben die Möglichkeit, zwei Tage pro Woche im Homeoffice zu arbeiten. Ihr Weg ins Büro dauert eine Stunde. Ihre Wohnung ist aber klein.", hint: "Vorteile: kein Weg, flexible Zeit. Nachteile: kleine Wohnung, wenig Kontakt, schwer abzuschalten." }
  },
  {
    id: "mock4",
    label: "Practice mock 4 — Gesundheit & Alltag",
    desc: "Original task set (not official). Themes: doctor, sport, healthy food, sleep, a missed appointment.",
    t1: {
      situation: "Sie haben seit einigen Tagen Rückenschmerzen. Sie arbeiten tagsüber und brauchen einen Termin am Abend.",
      ads: [
        "Praxis Dr. Weber, Allgemeinmedizin: Sprechzeiten Mo–Fr 8–12 Uhr. Termine nur vormittags.",
        "Physiotherapie am Park: Behandlung bei Rückenschmerzen, auch abends bis 20 Uhr. Termin online oder per Telefon.",
        "Apotheke Mitte: Schmerzsalben und Tabletten günstig. Lieferung nach Hause möglich."
      ],
      answer: 1
    },
    t2: {
      text: "Mehr Bewegung im Alltag\nÄrzte empfehlen Erwachsenen, mindestens 150 Minuten pro Woche Sport zu machen. Das müssen aber keine harten Übungen sein: Auch zügiges Gehen oder Radfahren zählt.\nViele Berufstätige sitzen den ganzen Tag. Das ist schlecht für den Rücken. Deshalb sollte man jede Stunde kurz aufstehen und sich bewegen. Manche Firmen bezahlen ihren Mitarbeitern einen Teil der Kosten für das Fitnessstudio.\nEine Studie zeigt: Wer sich regelmäßig bewegt, schläft besser und ist weniger gestresst. Wichtig ist, dass man etwas findet, das Spaß macht. Dann bleibt man auch dabei.",
      items: [
        { q: "Ärzte sagen, dass man nur hartes Training machen darf.", answer: false },
        { q: "Langes Sitzen ist schlecht für den Rücken.", answer: true },
        { q: "Alle Firmen bezahlen das Fitnessstudio vollständig.", answer: false },
        { q: "Wer sich regelmäßig bewegt, schläft meistens besser.", answer: true }
      ]
    },
    t3: {
      text: "Viele Menschen essen zu schnell und nebenbei: vor dem Computer, im Bus oder vor dem Fernseher. Dadurch merken sie nicht, wann sie satt sind. Experten raten, sich für jede Mahlzeit Zeit zu nehmen und ohne Handy zu essen. So schmeckt das Essen besser, und man isst oft weniger. Auch gemeinsames Essen mit Familie oder Kollegen tut gut.",
      options: ["Neue Diät: In einer Woche zehn Kilo weniger", "Essen mit Ruhe: Warum Zeit beim Essen wichtig ist", "Die besten Restaurants der Stadt"],
      answer: 1
    },
    t4: {
      prompt: "Sie hatten einen Arzttermin, den Sie leider nicht wahrnehmen konnten. Schreiben Sie an die Praxis (Sie-Form). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Warum schreiben Sie?", "Warum konnten Sie nicht kommen?", "Was möchten Sie jetzt?", "Welche Zeiten passen Ihnen?"],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich meinen Termin am Dienstag leider nicht wahrnehmen konnte. Es tut mir sehr leid.\n\nIch hatte plötzlich ein Problem bei der Arbeit und konnte nicht früher gehen.\n\nIch möchte gern einen neuen Termin vereinbaren, weil meine Rückenschmerzen noch nicht besser sind.\n\nMir passen Termine am Abend nach 17 Uhr oder am Freitagvormittag. Bitte geben Sie mir kurz Bescheid.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Was machen Sie in Ihrer Freizeit?", "Treiben Sie Sport?", "Was essen Sie gern?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes and speak 6 minutes.", photos: ["Scene A: Menschen joggen im Park", "Scene B: Wartezimmer beim Arzt", "Scene C: Familie kocht gemeinsam in der Küche"] },
    s7: { situation: "Sie möchten mehr Sport machen. Sie überlegen, ins Fitnessstudio zu gehen oder draußen im Park zu laufen.", hint: "Studio: Geräte, Kurse, Wetter egal / Kosten, feste Zeiten. Park: kostenlos, frische Luft / Wetter, allein." }
  },
  {
    id: "mock5",
    label: "Practice mock 5 — Wohnen & Nachbarschaft",
    desc: "Original task set (not official). Themes: flat share, rent, bulky waste, a broken oven, neighbours.",
    t1: {
      situation: "Sie suchen ein günstiges WG-Zimmer in der Nähe der U-Bahn. Sie möchten nicht mehr als 450 Euro warm bezahlen.",
      ads: [
        "2-Zimmer-Wohnung in Spandau, 62 m², 850 Euro warm. Keine Haustiere.",
        "Luxus-Loft in Mitte, 120 m², Dachterrasse, 2.400 Euro warm.",
        "WG-Zimmer in Neukölln, 16 m², 430 Euro warm, 3 Minuten zur U7. Nette Mitbewohner suchen Dich!"
      ],
      answer: 2
    },
    t2: {
      text: "Wohnen in Berlin wird teurer\nDie Mieten in Berlin steigen seit Jahren. Besonders in der Innenstadt finden viele Menschen nur schwer eine bezahlbare Wohnung. Deshalb ziehen immer mehr Familien in die Randbezirke oder nach Brandenburg.\nDie Stadt baut neue Wohnungen, aber das dauert lange. Außerdem bieten einige Wohnungsgenossenschaften günstigere Mieten an. Wer eine Wohnung sucht, braucht meistens viele Unterlagen, zum Beispiel einen Einkommensnachweis.\nEine junge Frau erzählt: „Ich habe über 40 Wohnungen besichtigt. Am Ende hat mir eine Freundin geholfen.“ Experten raten, nicht nur im Internet zu suchen, sondern auch Freunde und Kollegen zu fragen.",
      items: [
        { q: "Die Mieten in Berlin sinken.", answer: false },
        { q: "Immer mehr Familien ziehen aus der Innenstadt weg.", answer: true },
        { q: "Neue Wohnungen sind sofort fertig.", answer: false },
        { q: "Experten empfehlen, auch Bekannte nach Wohnungen zu fragen.", answer: true }
      ]
    },
    t3: {
      text: "In vielen Häusern gibt es Probleme mit dem Müll. Manche Mieter stellen alte Möbel einfach auf die Straße. Das ist verboten und kostet bis zu 500 Euro Strafe. Man kann Sperrmüll aber kostenlos bei der Stadt anmelden. Dann kommt ein Wagen und holt die Sachen ab. Das Verfahren ist einfach und geht online.",
      options: ["Sperrmüll: So entsorgen Sie alte Möbel richtig", "Wo man in Berlin am besten shoppt", "Neue Möbel zum Spitzenpreis"],
      answer: 0
    },
    t4: {
      prompt: "Ihr Backofen ist seit zwei Wochen kaputt. Schreiben Sie an die Hausverwaltung (Sie-Form). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Was ist das Problem?", "Seit wann besteht es und wie stört es Sie?", "Was haben Sie schon versucht?", "Was erwarten Sie von der Hausverwaltung?"],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil der Backofen in meiner Wohnung nicht mehr funktioniert.\n\nDas Problem besteht seit zwei Wochen. Deshalb kann ich nicht richtig kochen und muss oft Essen bestellen.\n\nIch habe schon alle Sicherungen kontrolliert und einen Freund um Hilfe gebeten, aber leider ohne Erfolg.\n\nKönnten Sie bitte so schnell wie möglich einen Handwerker schicken? Bitte geben Sie mir kurz Bescheid, wann er kommt.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Wo wohnen Sie in Berlin?", "Wie gefällt Ihnen Ihre Wohnung?", "Wie sind Ihre Nachbarn?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes and speak 6 minutes.", photos: ["Scene A: Mehrfamilienhaus mit Balkonen", "Scene B: Hinterhof mit Fahrrädern und Mülltonnen", "Scene C: Umzugswagen vor einem Haus"] },
    s7: { situation: "Ein Freund fragt Sie, ob er für ein paar Monate bei Ihnen in der Wohnung wohnen kann. Ihre Wohnung ist nicht groß.", hint: "Vorteile: Hilfe unter Freunden, Miete teilen. Nachteile: wenig Platz, wenig Ruhe, Streit möglich. Say what you would do." }
  },
  {
    id: "mock6",
    label: "Practice mock 6 — Freizeit & Kultur",
    desc: "Original task set (not official). Themes: music lessons, museum, club, birthday, cinema.",
    t1: {
      situation: "Sie möchten Gitarre lernen. Sie sind Anfänger und haben nur abends Zeit.",
      ads: [
        "Musikschule Klang: Gitarrenkurs für Anfänger, Dienstag und Donnerstag 18–19 Uhr. Gitarren können geliehen werden.",
        "Gitarrenladen Rock & Roll: Neue und gebrauchte Gitarren, auch Zubehör. Mo–Sa 10–18 Uhr.",
        "Chor für Erwachsene: Wir singen jeden Mittwochabend. Neue Mitglieder sind willkommen."
      ],
      answer: 0
    },
    t2: {
      text: "Lange Nacht der Museen\nEinmal im Jahr öffnen in Berlin mehr als 70 Museen am Abend. Mit einem einzigen Ticket kann man bis nach Mitternacht viele Ausstellungen besuchen. Zwischen den Museen fahren Busse, die im Ticket enthalten sind.\nViele Besucher planen vorher, welche Museen sie sehen möchten, denn man kann nicht alle schaffen. Kinder unter zwölf Jahren zahlen nichts. Manche Museen bieten außerdem Konzerte oder Führungen an.\nEine Besucherin sagt: „Ich war schon dreimal dabei. Man entdeckt immer wieder etwas Neues.“ Der Veranstalter hofft, dass dieses Jahr noch mehr Menschen kommen.",
      items: [
        { q: "Die Lange Nacht der Museen findet jede Woche statt.", answer: false },
        { q: "Die Busse zwischen den Museen sind im Ticket enthalten.", answer: true },
        { q: "Kinder unter zwölf Jahren müssen den vollen Preis zahlen.", answer: false },
        { q: "Man kann in einer Nacht nicht alle Museen besuchen.", answer: true }
      ]
    },
    t3: {
      text: "Der Berliner Kinosommer beginnt im Juni. In vielen Parks und Höfen werden Filme unter freiem Himmel gezeigt. Die Plätze sind meist kostenlos, aber man sollte eine Decke und warme Kleidung mitbringen. Bei Regen fällt die Vorstellung oft aus. Am besten schaut man vorher auf der Internetseite nach.",
      options: ["Kino im Park: Filme unter freiem Himmel", "Neue Kinosäle im Einkaufszentrum", "Fernsehprogramm für den Winter"],
      answer: 0
    },
    t4: {
      prompt: "Eine gute Freundin (Anna) hat bald Geburtstag und feiert in einem Restaurant. Sie schreiben ihr eine Nachricht (du-Form). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      mode: "informal",
      bullets: ["Gratulieren Sie ihr.", "Sagen Sie, ob Sie zur Feier kommen.", "Fragen Sie nach Zeit und Ort.", "Sagen Sie, was Sie mitbringen."],
      model: "Liebe Anna,\n\nzuerst alles Gute zum Geburtstag! Ich wünsche dir viel Glück und Gesundheit.\n\nIch komme sehr gern zu deiner Feier, weil ich dich lange nicht gesehen habe.\n\nKannst du mir bitte sagen, wann wir uns treffen und wie das Restaurant heißt?\n\nIch bringe ein kleines Geschenk und etwas Süßes mit.\n\nViele Grüße und bis bald\n[Name]"
    },
    s5: ["Was machen Sie gern am Wochenende?", "Welche Musik hören Sie gern?", "Waren Sie schon in einem Museum in Berlin?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes and speak 6 minutes.", photos: ["Scene A: Konzert im Park", "Scene B: Museum mit Besuchern vor einem Bild", "Scene C: Kinder spielen auf einem Spielplatz"] },
    s7: { situation: "Sie möchten Ihrer Familie am Wochenende etwas Schönes bieten. Sie überlegen, ins Kino zu gehen oder einen Ausflug an einen See zu machen.", hint: "Kino: unabhängig vom Wetter / teuer, drinnen. See: Natur, günstig / Wetter, weiter Weg. Say what you choose." }
  },
  {
    id: "mock7",
    label: "Practice mock 7 — Einkaufen, Verwaltung & Service",
    desc: "Original task set (not official). Themes: online shopping, returns, Amt appointment, bank, bills.",
    t1: {
      situation: "Sie haben im Internet eine Jacke bestellt. Sie ist zu klein. Sie möchten sie zurückgeben.",
      ads: [
        "Modehaus Berlin: Sale! Alle Jacken 30 % reduziert, nur diese Woche.",
        "Online-Shop FashionNow: Rückgabe und Umtausch innerhalb von 30 Tagen kostenlos. Einfach das Paket zurückschicken.",
        "Schneiderei Meier: Wir ändern Ihre Kleidung schnell und günstig. Auch Reißverschlüsse und Reparaturen."
      ],
      answer: 1
    },
    t2: {
      text: "Termin beim Bürgeramt\nIn Berlin muss man für viele Behördengänge einen Termin machen, zum Beispiel für einen neuen Ausweis. Termine kann man im Internet oder über die Telefonnummer 115 buchen. Viele Termine sind schnell weg. Deshalb lohnt es sich, öfter nachzuschauen, denn manche Termine werden kurzfristig wieder frei.\nFür den Besuch braucht man oft Papiere, zum Beispiel einen Pass oder eine Meldebescheinigung. Auf der Internetseite steht genau, welche Dokumente man mitbringen muss. Wer etwas vergisst, muss meistens einen neuen Termin vereinbaren.\nSeit diesem Jahr gibt es in einigen Ämtern auch Abendtermine. Das hilft Berufstätigen.",
      items: [
        { q: "Für einen neuen Ausweis braucht man in Berlin keinen Termin.", answer: false },
        { q: "Manche Termine werden kurzfristig wieder frei.", answer: true },
        { q: "Wer ein Dokument vergisst, kann den Termin trotzdem erledigen.", answer: false },
        { q: "In einigen Ämtern gibt es Termine am Abend.", answer: true }
      ]
    },
    t3: {
      text: "Immer mehr Menschen in Berlin zahlen mit dem Handy. Das geht schnell und man braucht kein Bargeld. Allerdings akzeptieren nicht alle Geschäfte diese Zahlungsart, vor allem kleine Läden nehmen oft nur Bargeld. Experten raten deshalb, immer ein wenig Bargeld dabeizuhaben.",
      options: ["Alle Läden schließen im Sommer", "Bezahlen mit dem Handy – praktisch, aber nicht überall möglich", "Das Bargeld wird morgen abgeschafft"],
      answer: 1
    },
    t4: {
      prompt: "Sie haben eine Rechnung von Ihrem Stromanbieter bekommen. Der Betrag ist viel höher als sonst. Schreiben Sie dem Kundenservice (Sie-Form). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Warum schreiben Sie?", "Was wundert Sie an der Rechnung?", "Was haben Sie schon kontrolliert?", "Was möchten Sie vom Kundenservice?"],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich eine Rechnung über 480 Euro bekommen habe. Das ist viel mehr als sonst.\n\nMich wundert das, weil sich mein Verbrauch nicht geändert hat. Normalerweise zahle ich etwa 120 Euro.\n\nIch habe schon den Zählerstand kontrolliert und er passt nicht zu Ihrer Rechnung.\n\nKönnten Sie bitte die Rechnung prüfen und mir eine neue schicken? Bitte geben Sie mir bis nächsten Freitag Bescheid.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Wo kaufen Sie am liebsten ein?", "Kaufen Sie oft online?", "Was gefällt Ihnen an den Geschäften in Berlin?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes and speak 6 minutes.", photos: ["Scene A: Wochenmarkt mit Obst und Gemüse", "Scene B: Supermarkt-Kasse mit Warteschlange", "Scene C: Paketbote liefert ein Paket"] },
    s7: { situation: "Sie brauchen ein neues Handy. Sie überlegen, es im Laden zu kaufen oder im Internet zu bestellen.", hint: "Laden: Beratung, sofort mitnehmen / teurer. Internet: günstiger, große Auswahl / keine Beratung, Rückgabe nötig." }
  },
  {
    id: "mock8",
    label: "Practice mock 8 — Verkehr, Reisen & Umwelt",
    desc: "Original task set (not official). Themes: public transport, train delay, holiday, bike, recycling.",
    t1: {
      situation: "Sie fahren morgen früh mit dem Zug nach Hamburg und möchten wissen, ob der Zug pünktlich ist. Sie haben keinen Internetzugang.",
      ads: [
        "Reisebüro Sonnenschein: Urlaub am Meer! Flug und Hotel ab 399 Euro. Jetzt beraten lassen.",
        "Fahrradverleih am Hauptbahnhof: Stadträder ab 5 Euro pro Tag, auch Lastenräder.",
        "Bahn-Hotline: Informationen zu Verspätungen und Gleisänderungen, rund um die Uhr unter 0800 1234567 (kostenlos)."
      ],
      answer: 2
    },
    t2: {
      text: "Mit dem Rad zur Arbeit\nImmer mehr Berliner fahren mit dem Fahrrad ins Büro. Das ist gut für die Gesundheit und für die Umwelt. Außerdem spart man Geld, weil man keine Fahrkarte und kein Benzin braucht. In der Innenstadt ist man mit dem Rad oft sogar schneller als mit dem Auto.\nTrotzdem gibt es Probleme. Viele Radwege sind schmal, und manchmal parken Autos darauf. Im Winter ist es außerdem glatt. Deshalb tragen viele Radfahrer einen Helm und warme Kleidung.\nDie Stadt plant, in den nächsten Jahren mehr sichere Radwege zu bauen. Auch an den Bahnhöfen soll es mehr Abstellplätze geben.",
      items: [
        { q: "Mit dem Fahrrad spart man Geld für Benzin und Fahrkarten.", answer: true },
        { q: "In der Innenstadt ist man mit dem Auto immer schneller.", answer: false },
        { q: "Alle Radwege in Berlin sind breit und sicher.", answer: false },
        { q: "Die Stadt will mehr Abstellplätze an Bahnhöfen schaffen.", answer: true }
      ]
    },
    t3: {
      text: "Mülltrennung ist in Deutschland wichtig. Man sortiert Papier, Glas, Plastik und Bioabfall in verschiedene Tonnen. So kann man viele Stoffe wieder verwenden. Auch Pfandflaschen bringt man zurück in den Supermarkt und bekommt Geld dafür. Wer richtig trennt, hilft der Umwelt und spart oft sogar Gebühren.",
      options: ["Wie man in Deutschland richtig Müll trennt", "Das beste Restaurant am Alexanderplatz", "Warum man keine Flaschen kaufen soll"],
      answer: 0
    },
    t4: {
      prompt: "Ihr Zug ist gestern eine Stunde zu spät gekommen. Sie haben dadurch einen wichtigen Termin verpasst. Schreiben Sie an die Bahn (Sie-Form). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Warum schreiben Sie?", "Was ist passiert, und welche Folgen hatte es?", "Was haben Sie vor Ort versucht?", "Was erwarten Sie von der Bahn?"],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil mein Zug von Berlin nach Hamburg gestern eine Stunde zu spät war.\n\nDeshalb habe ich einen wichtigen Termin verpasst und konnte nicht zur Arbeit kommen.\n\nIch habe am Bahnhof nach einem anderen Zug gefragt, aber der Mitarbeiter konnte mir nicht helfen.\n\nKönnten Sie mir bitte einen Teil des Fahrpreises zurückzahlen? Bitte schreiben Sie mir kurz zurück.\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Wie kommen Sie in Berlin von A nach B?", "Waren Sie schon einmal in einer anderen deutschen Stadt?", "Wohin reisen Sie gern?", "(Ask your own question back.)"],
    s6: { note: "Choose 1 of 3 scenes and speak 6 minutes.", photos: ["Scene A: Bahnsteig mit wartenden Fahrgästen", "Scene B: Radfahrer auf dem Radweg", "Scene C: Familie am Strand im Urlaub"] },
    s7: { situation: "Sie planen Ihren Urlaub. Sie überlegen, mit dem Auto zu fahren oder mit dem Zug zu reisen.", hint: "Auto: flexibel, Gepäck / Stau, Parken, Kosten. Zug: entspannt, Umwelt / feste Zeiten, Verspätungen, teuer." }
  }
);
