window.MOCKS = [
  {
    id: "modelltest",
    label: "Official Modelltest 2025 (AG Sprachtest der Berliner VHS)",
    desc: "Lesen answers use the official key. Teil 1–3 reproduced in text; the original PDF has the ad layouts and photos: https://www.berlin.de/vhs/_assets/marzahn-hellersdorf/20250515_final_modelltest.pdf",
    t1: {
      situation: "Ihr Computer funktioniert nicht mehr. Sie können ihn nicht selbst reparieren und suchen Hilfe.",
      ads: [
        "Neue Computer und Laptops zum günstigen Preis. Beratung und Verkauf im Fachgeschäft.",
        "Computerkurs für Anfänger: Lernen Sie den Umgang mit PC und Internet. Dienstags 10 Uhr.",
        "Computer defekt? Wir reparieren Ihren PC schnell und günstig, auch bei Ihnen zu Hause. Tel. 030 123456."
      ],
      answer: 2
    },
    t2: {
      text: "Deutsche Firmen brauchen Einwanderung\nIn Deutschland fehlen viele Fachkräfte, vor allem in technischen Berufen und im Gesundheitswesen. Unternehmen haben oft Schwierigkeiten, qualifiziertes Personal zu finden.\n„Wir bekommen nicht genug Bewerbungen von gut ausgebildeten Fachkräften“, sagt eine Personalchefin. Deshalb suchen viele Firmen im Ausland Angestellte.\nDamit Zuwanderer in Deutschland einen guten Start haben, helfen manche Unternehmen bei Behördengängen oder bei der Wohnungssuche. Sie organisieren auch Partys und Ausflüge, sodass die Neuen das Team und die Stadt kennenlernen.\nAuch die Bundesregierung hat Gesetze gemacht, um die Zuwanderung zu erleichtern. Deshalb haben ausländische Arbeitssuchende gute Jobchancen. Allerdings müssen sie sich an das Leben in Deutschland gewöhnen, die Sprache lernen und Interesse an Gesellschaft und Kultur zeigen.\n„Mir ist das Land noch immer etwas fremd, aber im Sprachkurs erfahre ich viel über Deutschland“, erzählt der IT-Experte Samir Libot, der neben seinem Job abends an einer Sprachenschule weiter Deutsch lernt.",
      items: [
        { q: "In den kommenden Jahren werden in Deutschland weniger Fachkräfte benötigt.", answer: false },
        { q: "Viele Firmen suchen Fachkräfte aus anderen Ländern.", answer: true },
        { q: "Die Personalchefin sagt, dass es viele qualifizierte Bewerber gibt.", answer: false },
        { q: "Herr Libot macht in seiner Firma einen Deutschkurs.", answer: false }
      ]
    },
    t3: {
      text: "Vitamin C ist wichtig für den menschlichen Körper, weil es das Immunsystem unterstützt. Wir können dieses Vitamin nicht selbst produzieren. Deshalb müssen wir es mit der Nahrung aufnehmen. Schwangere und Mütter mit kleinen Babys, aber auch Raucher brauchen mehr davon als andere Menschen.\nUngefähr 100 Milligramm Vitamin C benötigt man am Tag. So viel ist in zwei Orangen oder zwei Zitronen enthalten. Auch in anderem Obst und Gemüse ist viel davon: in roten Paprikas, in schwarzen Johannisbeeren und in Erdbeeren. Lebensmittelexperten empfehlen Rosenkohl, Grünkohl, Brokkoli und Blumenkohl, weil diese Kohlsorten einen hohen Vitamin-C-Gehalt haben.\nDa dieses Vitamin bei hohen Temperaturen zerstört wird, sollte man Gemüse am besten nur kurz dünsten, also nicht lange kochen. Der Körper verarbeitet nur so viel Vitamin C, wie er braucht. Zu viel Vitamin C kann sogar ungesund sein und zu Magen-Darm-Problemen führen – wie zum Beispiel zu Durchfall.",
      options: ["Nicht nur Zitrusfrüchte haben viel Vitamin C", "Machen Sie Karriere mit Vitamin B!", "Vitamin C – je mehr, desto gesünder"],
      answer: 0
    },
    t4: {
      prompt: "Sie leben in Berlin und wollen sich ehrenamtlich engagieren. Sie können sich gut vorstellen, etwas mit älteren Menschen zu machen. Eine Nachbarin hat Ihnen von der Organisation ‚Vida‘ erzählt. Sie haben noch ein paar Fragen an die Organisation. (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Warum schreiben Sie?", "Warum finden Sie diese Tätigkeit interessant?", "Ihre persönlichen Erfahrungen", "Persönliches Kennenlernen"],
      model: "Sehr geehrte Damen und Herren,\n\nich schreibe Ihnen, weil ich mich in Berlin ehrenamtlich engagieren möchte. Eine Nachbarin hat mir Ihre Organisation „Vida“ empfohlen.\n\nIch finde die Arbeit mit älteren Menschen sehr interessant, weil ich gern anderen helfe. In meinem Heimatland habe ich oft meiner Großmutter geholfen.\n\nKönnten wir nächste Woche ein kurzes Treffen vereinbaren?\n\nVielen Dank im Voraus.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Wie lange leben Sie schon in Berlin?", "Sprechen Sie noch andere Sprachen?", "Was gefällt Ihnen in Berlin, was nicht?", "(You may ask your own question back.)"],
    s6: { note: "In the real exam you choose 1 of 3 photos. Pick any Berlin scene you know (market, park, bike lane, Biergarten, bus) and use the 6-step formula.", photos: ["Scene A: Biergarten with friends", "Scene B: Bike lane with cyclists and cars", "Scene C: Bus or U-Bahn interior"] },
    s7: { situation: "Sie leben mit Ihrer Familie in Berlin und suchen eine größere Wohnung. Es ist aber sehr schwer, eine günstige Wohnung zu finden. Deshalb überlegen Sie, in der Nähe von Berlin aufs Land zu ziehen.", hint: "Examples: Vorteile: man ist schnell in der Natur, das Leben ist nicht so anonym. Nachteile: langer Weg zur Arbeit, weniger Freizeitangebote." }
  },
  {
    id: "mock2",
    label: "Practice mock 2 (original task set, Berlin themes)",
    desc: "Written to mirror the real format. Not an official exam.",
    t1: {
      situation: "Sie möchten am Wochenende mit Ihren Kindern (6 und 8 Jahre) etwas Sportliches unternehmen und suchen ein Angebot.",
      ads: [
        "Fitnessstudio City: Modernes Training nur für Erwachsene ab 18 Jahren. Mo–Fr 6–22 Uhr.",
        "Kinderkochen im Familienzentrum: Jeden Mittwoch 16 Uhr, Kinder ab 5 Jahren. Anmeldung erforderlich.",
        "Kletterhalle Pankow: Familiensonntag! Kletterkurse für Kinder ab 6 Jahren und Eltern. Sa/So 10–18 Uhr."
      ],
      answer: 2
    },
    t2: {
      text: "Mehr Radfahrer in Berlin\nIn Berlin fahren immer mehr Menschen mit dem Fahrrad zur Arbeit. Der Senat hat deshalb in den letzten Jahren neue Radwege gebaut. Trotzdem fühlen sich viele Radfahrer auf großen Straßen noch nicht sicher.\nEine Umfrage zeigt: Mehr als die Hälfte der Berliner würde gern öfter Rad fahren, wenn es mehr geschützte Wege gäbe. Besonders in der Innenstadt fehlen noch Abstellplätze für Fahrräder. Manche Firmen bieten ihren Mitarbeitern deshalb einen Fahrradparkplatz oder eine Dusche an.\nIm Winter fahren weniger Menschen Rad, aber auch dann bleiben viele bei ihrem Fahrrad. „Mit der richtigen Kleidung geht es gut“, sagt die Radfahrerin Julia K.",
      items: [
        { q: "In Berlin gibt es keine neuen Radwege.", answer: false },
        { q: "Auf großen Straßen fühlen sich viele Radfahrer nicht sicher.", answer: true },
        { q: "In der Innenstadt gibt es genug Abstellplätze.", answer: false },
        { q: "Einige Firmen bieten Fahrradparkplätze an.", answer: true }
      ]
    },
    t3: {
      text: "Viele Berufstätige in Berlin arbeiten heute teilweise von zu Hause. Sie sparen den Weg ins Büro und können ihre Zeit freier planen. Allerdings fehlt vielen der Kontakt zu den Kollegen, und es ist schwerer, Arbeit und Freizeit zu trennen. Deshalb planen viele Firmen jetzt feste Bürotage, an denen sich alle treffen.",
      options: ["Alle Berliner arbeiten nur noch zu Hause", "Homeoffice: Vorteile und Nachteile im Alltag", "Die schönsten Büros der Stadt"],
      answer: 1
    },
    t4: {
      prompt: "Ihre Nachbarn haben in der letzten Woche zweimal eine laute Party gefeiert. Sie schreiben an Ihre Nachbarn (Sie kennen sich nur flüchtig; benutzen Sie „Sie“). (1–2 Sätze pro Punkt, Anrede und Gruß)",
      bullets: ["Was ist das Problem?", "Wie wirkt sich das auf Sie aus?", "Was möchten Sie?", "Persönliches Gespräch vorschlagen"],
      model: "Sehr geehrte Familie Meier,\n\nich schreibe Ihnen, weil es in den letzten zwei Wochen am Wochenende sehr laut bei Ihnen war. Die Musik lief bis zwei Uhr nachts.\n\nDeshalb konnte ich nicht schlafen und war am Montag sehr müde bei der Arbeit.\n\nIch möchte Sie bitten, ab 22 Uhr die Musik leiser zu machen.\n\nKönnen wir uns vielleicht einmal in Ruhe unterhalten? Ich kann am Mittwochabend vorbeikommen.\n\nVielen Dank für Ihr Verständnis.\nMit freundlichen Grüßen\n[Name]"
    },
    s5: ["Was machen Sie beruflich?", "Was machen Sie gern in Ihrer Freizeit?", "Wie sind Sie nach Berlin gekommen?", "(Ask your own question back.)"],
    s6: { note: "Pick 1 of 3 scenes you know well and speak 6 minutes with the 6-step formula.", photos: ["Scene A: Markt mit Obst- und Gemüsestand", "Scene B: Park im Sommer mit Familien", "Scene C: Kino-Foyer mit Besuchern"] },
    s7: { situation: "Ihre Firma bietet Ihnen eine bessere Stelle in einer anderen Stadt an. Sie müssten umziehen. Ihre Freunde und Ihre Wohnung sind in Berlin.", hint: "Vorteile: besseres Gehalt, neue Erfahrung. Nachteile: Freunde verlassen, Umzug und Miete. Decide and justify." }
  }
];
