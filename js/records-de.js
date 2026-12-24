/* ------------------------------------------------------------------
   THE RECORDS IN GERMAN
   One block per record, with the same id as in js/records.js.
   Only the words are here. Colours, music and pictures come from
   js/records.js, and so does every text that is missing here.
   ------------------------------------------------------------------ */

window.GERMAN = {

  'hello': {
    title: 'Hallo',
    about: 'Wer ich bin',
    heading: 'Hallo, ich bin Woo-Sung',
    intro: 'Master in Business Analytics, mit Erfahrung in Vertrieb und Projektmanagement.',
    cover: { alt: 'Woo-Sung in einem gelben Pullover an einem Holztisch' },
    notes: [
      { greeting: 'Hallo. 안녕하세요. Hello.' },
      { text: 'Ich bin Deutsch-Koreaner und in beiden Ländern aufgewachsen. Studiert habe ich in Südkorea, Deutschland und Irland, gearbeitet in Deutschland und Polen.' },
      { text: 'Angefangen habe ich im Projektmanagement, in der Business Intelligence und im B2B-Vertrieb. Dort habe ich gelernt, aus komplexen Ideen konkrete Schritte zu machen. Das erwarte ich bis heute von einer Prognose oder einem Dashboard: Am Ende soll jemand besser entscheiden können.' },
      {
        heading: 'Womit ich arbeite',
        list: [
          'Python (pandas, scikit-learn, PyTorch), SQL, Power BI und Excel',
          'Prognosen, maschinelles Lernen und Sprachmodelle',
          'Deutsch, Koreanisch und Englisch, alle fließend'
        ]
      },
      { heading: 'Abseits vom Schreibtisch', text: 'Ich reise sehr gern. Die Karte an der Wand zeigt jeden Ort, an dem ich schon war.' }
    ],
    links: [
      { text: 'E-Mail schreiben', url: 'mailto:woohollenhorst@gmail.com' },
      { text: 'LinkedIn', url: 'https://www.linkedin.com/in/woo-sung-hollenhorst-b05386220/' }
    ]
  },

  'now': {
    title: 'Aufnahme läuft',
    short: 'Aktuell',
    about: 'Woran ich arbeite',
    intro: 'Mein neuer Job und woran ich in meiner Freizeit arbeite.',
    facts: { 'Stand': 'Dezember 2026' },
    notes: [
      { heading: 'Ein neuer Job', text: 'Anfang 2027 starte ich als Partner Manager bei Accenture in Dublin.' },
      { heading: 'In meiner freien Zeit', text: 'Ich baue eine Prognose für zehn Aktien aus verschiedenen Ländern und Branchen. Sie soll Nachrichten zu jeder Firma sammeln, wie in meinem BERT-Projekt einschätzen, ob sie gut oder schlecht sind, und das Ergebnis in Power BI zeigen.' }
    ]
  },

  'cv': {
    title: 'Lebenslauf',
    about: 'Beruf und Studium',
    heading: 'Curriculum Vinyl',
    intro: 'MSc-Absolvent in Business Analytics mit Erfahrung in Business Intelligence, Vertrieb und Projektmanagement.',
    links: [
      { text: 'CV laden (PDF, Englisch)', url: 'cv/Woo-Sung-Hollenhorst-CV.pdf' },
      { text: 'E-Mail', url: 'mailto:woohollenhorst@gmail.com' },
      { text: 'LinkedIn', url: 'https://www.linkedin.com/in/woo-sung-hollenhorst-b05386220/' }
    ],
    notes: [
      { heading: 'Profil', text: 'Ich begleite Analysen von Anfang bis Ende: von der Datenbereinigung über Prognosen und Machine Learning bis zu Power-BI-Dashboards und Empfehlungen, mit denen auch Teams ohne technischen Hintergrund arbeiten können. Erfahrung habe ich in Deutschland, Polen und Irland gesammelt. Deutsch, Englisch und Koreanisch spreche ich fließend.' },
      {
        heading: 'Ausbildung',
        groove: 1,
        jobs: [
          {
            role: 'MSc Business Analytics', place: 'Dublin City University, Irland', when: 'September 2025 bis September 2026',
            from: '2025-09', to: '2026-09', mark: 'MSc',
            list: ['Abschluss mit Upper Second-Class Honours (2.1), umgerechnete deutsche Note 1,2.', 'Schwerpunkte: SQL, Python, Power BI, Quarto und Machine Learning.']
          },
          {
            role: 'BA International Business', place: 'Karlshochschule International University, Karlsruhe', when: 'Oktober 2018 bis Juni 2024',
            from: '2018-10', to: '2024-06', record: 'thesis', colour: '#f1dcba',
            list: [
              'Intercultural Management, mit einem Auslandssemester an der Youngsan University in Südkorea.',
              'Abschlussnote 2,3.',
              'Bachelorarbeit: „The impact of the Covid-19 pandemic on the consumer behaviour of online shopping in Germany“.'
            ]
          },
          {
            role: 'International Baccalaureate Diploma', place: 'Busan International Foreign School, Südkorea', when: '2011 bis 2018', mark: 'IB',
            list: ['Higher Level: Chemie, Physik und Koreanisch. Standard Level: Englisch, Mathematik und Psychologie.']
          }
        ]
      },
      {
        heading: 'Ausgewählte Projekte',
        groove: 3,
        jobs: [
          {
            role: 'Prädiktive Bestandsoptimierung', place: 'Agvance und Animal Farmacy, mit Python, Power BI, Shopify und Streamlit', when: 'August 2026',
            month: '2026-08', groove: 'Bestands\u00adoptimierung', record: 'agvance',
            list: [
              'Im sechsköpfigen Team entwickelt: ein Dashboard zur Absatzprognose und Bestandsoptimierung für rund 500 Artikel zweier Unternehmen mit gemeinsamem Lager, nach dem CRISP-DM-Prozess.',
              'Vergleich von Prognoseverfahren aus Statistik, Machine Learning und Deep Learning (ARIMA, SARIMA, XGBoost, LSTM), auch für Artikel mit sporadischer Nachfrage, gestützt auf eine systematische Literaturrecherche nach PRISMA.',
              'Prototypen in Power BI und Streamlit, finale Version als Streamlit-Dashboard für Lager- und Einkaufsteams.'
            ]
          },
          {
            role: 'LLM-Sentimentanalyse', place: 'Vergleich zweier Sprachmodelle, mit Python und Machine Learning', when: 'April 2026',
            month: '2026-04', record: 'sentiment',
            list: ['Fine-Tuning und Benchmarking eines BERT-Modells gegenüber einem Gemma-Modell zur Sentiment\u00adklassifikation, mit der gesamten Pipeline auf dem eigenen Rechner.']
          },
          {
            role: 'Dashboard zur Betrugserkennung', place: 'Studienprojekt, mit Power BI, Excel und SQL', when: 'November 2025',
            month: '2025-11', groove: 'Betrugserkennung', record: 'dashboards',
            list: ['Konzeption eines interaktiven Power-BI-Dashboards, das Muster in Transaktionsdaten sichtbar macht.']
          }
        ]
      },
      {
        heading: 'Berufserfahrung',
        groove: 2,
        jobs: [
          {
            role: 'Sales Representative, DACH-Region', place: 'LS Cable & System, Dzierżoniów, Polen', when: 'Februar bis Juli 2023',
            from: '2023-02', to: '2023-07', groove: 'Sales Representative', record: 'ls-cable',
            list: [
              'Vertrieb von Glasfaserkabeln in Deutschland, Österreich und der Schweiz als zentrale englisch- und deutschsprachige Ansprechperson für Kunden.',
              'Erstellung von Preisangeboten, Klärung technischer und kaufmännischer Anfragen und Aufbau von Beziehungen zu mehreren Kunden.'
            ]
          },
          {
            role: 'Business Intelligence Analyst, Marketing', place: 'TE Connectivity, Bensheim', when: 'August 2022 bis Januar 2023',
            from: '2022-08', to: '2023-01', groove: 'Business Intelligence', record: 'te',
            list: [
              'Analyse von Wettbewerbs-, Kunden- und Marktdaten für Produktmanagement, Vertrieb und Strategieteams.',
              'Aufbau von Dashboards in Power BI und Excel, die Rohdaten in visuelle Markteinblicke übersetzen, und Pflege der internen Market-Insights-Website.'
            ]
          },
          {
            role: 'Project Management Execution Excellence', place: 'TE Connectivity, Bensheim', when: 'Februar bis Juli 2022',
            from: '2022-02', to: '2022-07', groove: 'Projekt\u00admanagement', record: 'te',
            list: [
              'Unterstützung interner und externer Projekte mit agilen Methoden.',
              'Organisation mehrerer PMP- und Projektmanagement-Schulungen und Mitwirkung an deren Durchführung.',
              'Mitarbeit am Aufbau einer Online-Schulungsplattform für Projektmanagement.'
            ]
          }
        ]
      },
      {
        heading: 'Kenntnisse, und wo ich sie eingesetzt habe',
        text: 'Jede kleine Platte ist ein Job oder ein Projekt. Ein Klick führt zu den Details.',
        skills: [
          ['Python', ['agvance', 'sentiment']],
          ['SQL', ['dashboards']],
          ['Power BI', ['te', 'agvance', 'dashboards']],
          ['Excel', ['te', 'dashboards']],
          ['PyTorch', ['sentiment']],
          ['Streamlit', ['agvance']],
          ['Machine Learning', ['agvance', 'sentiment']],
          ['Zeitreihenprognosen', ['agvance']],
          ['NLP und LLMs', ['sentiment']],
          ['Datenvisualisierung', ['te', 'agvance', 'dashboards']],
          ['Business Intelligence', ['te', 'dashboards']],
          ['Agiles Projektmanagement', ['te']]
        ]
      },
      {
        facts: {
          'Außerdem': 'pandas, scikit-learn, Quarto, Git und GitHub, Looker, Predictive Modelling, Stakeholder-Kommunikation, interkulturelle Zusammenarbeit, Lösungsorientierung',
          'Sprachen': 'Deutsch, Englisch und Koreanisch, alle fließend',
          'Nationalität': 'Deutsch',
          'Referenzen': 'Auf Anfrage'
        }
      }
    ]
  },

  'agvance': {
    title: 'Ein Lager für zwei Firmen',
    short: 'Lager',
    about: 'Bedarfsprognose',
    intro: 'Bedarfsprognose und Bestandsplanung für Agvance und Animal Farmacy.',
    facts: {
      'Meine Rolle': 'Mitglied eines sechsköpfigen Beratungsteams',
      'Wann': 'Abgeschlossen im August 2026',
      'Wo': 'Beratungsprojekt im Master, Dublin City University',
      'Tools': 'Python, Streamlit, Power BI, Google Cloud, Shopify-Daten'
    },
    notes: [
      { heading: 'Die Frage', text: 'Agvance und Animal Farmacy sind zwei Firmen, die rund 500 Produkte im selben Lager führen. Sie wollten sehen, was sie wann nachbestellen müssen, bevor ein Regal leer ist.' },
      {
        heading: 'Was wir gemacht haben',
        list: [
          'Nach dem CRISP-DM-Prozess gearbeitet, von der geschäftlichen Frage bis zum fertigen Werkzeug.',
          'Prognosen mit ARIMA, SARIMA, XGBoost und LSTM verglichen, auch für Produkte, die sich nur ab und zu verkaufen.',
          'Die Wahl der Methoden mit einer systematischen Literaturrecherche (PRISMA) begründet.',
          'Das Dashboard als Prototyp in Power BI und Streamlit gebaut und in Streamlit ausgeliefert, mit einer Ansicht für die Leitung und einer für das Lager.'
        ]
      },
      { heading: 'Was dabei herauskam', text: 'Beide Firmen bekamen ein Dashboard für ihr Lager und ihren Einkauf. Auf der System Usability Scale erreichte es 82 von 100 Punkten bei fünf externen Fachleuten und 80 beim Kunden.' }
    ]
  },

  'sentiment': {
    title: 'BERT gegen Gemma',
    short: 'BERT',
    about: 'Sentimentanalyse',
    intro: 'Kann ein kleines, nachtrainiertes Modell Finanznachrichten besser einordnen als ein größeres, allgemeines?',
    facts: {
      'Wann': 'April 2026',
      'Wo': 'Studienarbeit im Master, Dublin City University',
      'Daten': '10.000 Sätze aus Finanznachrichten, aus dem Sentiment-Datensatz von NOSIBLE',
      'Tools': 'Python, PyTorch, Hugging Face, Optuna, gerechnet auf meiner eigenen RTX 4080'
    },
    notes: [
      { heading: 'Die Frage', text: 'Ich habe zwei Wege verglichen, Finanznachrichten in positiv, neutral und negativ einzuteilen. Einmal habe ich BERT für die Aufgabe nachtrainiert. Einmal habe ich einfach Gemma 4 gefragt, mit und ohne ein paar Beispiele.' },
      {
        bars: {
          title: 'Genauigkeit in Prozent',
          max: 100,
          rows: [['BERT, nachtrainiert', 80.0], ['Gemma 4, ohne Beispiele', 74.8], ['Gemma 4, mit Beispielen', 68.3]]
        }
      },
      {
        heading: 'Was ich herausgefunden habe',
        list: [
          'BERT war am genauesten und rund neunmal so schnell: 11 Millisekunden pro Satz, gegenüber 101 bei Gemma.',
          'Der Abstand kam von den neutralen Nachrichten. Im Test erkannte BERT davon 79 Prozent und Gemma 59.',
          'Beispiele halfen Gemma hier nicht. Die Genauigkeit sank.'
        ]
      }
    ],
    links: [
      { text: 'Ganzen Bericht lesen (Englisch)', url: 'https://woosunghollenhorst.github.io/my-portfolio/projects/list/project1.html' },
      { text: 'Notebook öffnen', url: 'https://github.com/woosunghollenhorst/my-portfolio/blob/master/notebooks/sentiment-analysis.ipynb' }
    ]
  },

  'dashboards': {
    title: 'Power-BI-Dashboards',
    short: 'Power BI',
    about: 'Verkauf, Betrug',
    intro: 'Interaktive Berichte zu Verkauf und Betrugserkennung in Power BI.',
    facts: {
      'Tools': 'Power BI, SQL, Excel'
    },
    notes: [
      {
        heading: 'Verkaufszahlen',
        text: 'BuildRight ist eine erfundene Firma, die in fünf Regionen verkauft. Der Bericht hat fünf Seiten: Überblick, Kunden und Märkte, Produkte, Verkäufe und jede einzelne Transaktion. Alle lassen sich nach Jahr, Kategorie und Region filtern.',
        images: [
          { src: 'images/dashboard-overview.webp', alt: 'Überblicksseite von BuildRight mit Umsatz, Gewinn, Rabatten und Steuern, Diagrammen nach Kanal und Region und einer Anzeige zum Verkaufsziel', caption: 'Die Überblicksseite' },
          { src: 'images/dashboard-sales.webp', alt: 'Verkaufsseite von BuildRight mit Verkäufen pro Mitarbeiter, Monatsverlauf und Verkaufsziel', caption: 'Die Verkaufsseite' }
        ]
      },
      { heading: 'Betrugserkennung', text: 'Eine Studienarbeit vom November 2025: ein interaktives Dashboard, das Muster in Transaktionsdaten sichtbar macht, gebaut mit Power BI, Excel und SQL.' }
    ],
    links: [
      { text: 'Alle fünf Seiten ansehen (Englisch)', url: 'https://woosunghollenhorst.github.io/my-portfolio/projects/list/project2.html' }
    ]
  },

  'te': {
    title: 'TE Connectivity',
    short: 'TE',
    about: 'BI und Projekte',
    intro: 'Ein Jahr Projektmanagement und Business Intelligence in Bensheim.',
    facts: {
      'Wann': 'Februar 2022 bis Januar 2023',
      'Wo': 'Bensheim',
      'Tools': 'Power BI, Excel, SharePoint'
    },
    notes: [
      {
        heading: 'Business Intelligence, Marketing',
        when: 'August 2022 bis Januar 2023',
        list: [
          'Wettbewerbs-, Kunden- und Marktdaten für Produktmanagement, Vertrieb und Strategie ausgewertet.',
          'Dashboards in Power BI und Excel gebaut, die aus Rohdaten Erkenntnisse über den Markt machen.',
          'Die interne Website für Marktinformationen betreut und ihren monatlichen Newsletter redigiert.',
          'Nachrichten aus vier Märkten verfolgt: Automobil, Nutzfahrzeuge, Industrie und Medizin.'
        ]
      },
      {
        heading: 'Projektmanagement, Execution Excellence',
        when: 'Februar bis Juli 2022',
        list: [
          'Interne und externe Projekte mit agilen Methoden unterstützt.',
          'PMP- und Projektmanagement-Schulungen organisiert und mit durchgeführt.',
          'Eine Online-Plattform für Projektmanagement-Schulungen mit aufgebaut.'
        ]
      }
    ]
  },

  'ls-cable': {
    title: 'LS Cable & System',
    short: 'LS Cable',
    about: 'B2B-Vertrieb',
    intro: 'Glasfaserkabel für Deutschland, Österreich und die Schweiz.',
    facts: {
      'Meine Rolle': 'Sales Representative, DACH-Region',
      'Wann': 'Februar bis Juli 2023',
      'Wo': 'Dzierżoniów, Polen'
    },
    notes: [
      {
        heading: 'Was ich gemacht habe',
        list: [
          'Wichtigster deutsch- und englischsprachiger Ansprechpartner für Kunden in drei Ländern.',
          'Preisangebote erstellt.',
          'Technische und kaufmännische Fragen geklärt.',
          'Beziehungen zu mehreren Kunden aufgebaut.'
        ]
      }
    ]
  },

  'thesis': {
    title: 'Einkaufen im Lockdown',
    short: 'Lockdown',
    about: 'Bachelorarbeit',
    intro: 'Wie Covid-19 das Online-Shopping in Deutschland verändert hat.',
    facts: {
      'Wann': '2024',
      'Wo': 'Karlshochschule International University, Karlsruhe',
      'Methode': 'Umfrage und Tiefeninterviews'
    },
    notes: [
      { heading: 'Wie ich vorgegangen bin', text: 'Ich habe 191 Antworten gesammelt, viele davon auf der Straße in Bensheim, Frankfurt und Heidelberg, und sechs Tiefeninterviews geführt. Ausgewertet habe ich die 145 Antworten von Menschen, die während der Pandemie überwiegend in Deutschland gelebt haben.' },
      {
        bars: {
          title: 'Online-Einkäufe im Vergleich zur Zeit vor Covid-19, in Prozent der Antworten',
          max: 60,
          rows: [['Viel mehr', 24.8, true], ['Etwas mehr', 56.6, true], ['Gleich viel', 13.8], ['Etwas weniger', 3.4], ['Viel weniger', 1.4]]
        }
      },
      {
        heading: 'Was ich herausgefunden habe',
        list: [
          '81 Prozent kauften häufiger online ein.',
          'Haus und Garten hat sich mehr als verdreifacht: 45 Personen kauften dort online ein, vorher waren es 13.',
          'Die wichtigsten Gründe waren der eingeschränkte Zugang zu Geschäften und Sicherheitsbedenken.',
          '61 Prozent wollten danach genauso viel online einkaufen wie zu dieser Zeit.'
        ]
      },
      { heading: 'Was ich anders machen würde', text: 'Die Befragten waren eher jung. Das begrenzt, was die Umfrage über ältere Menschen aussagt. Beim nächsten Mal würde ich eine breitere Mischung erreichen und mehr Interviews führen.' }
    ],
    links: [
      { text: 'Bachelorarbeit lesen (PDF, Englisch)', url: 'https://woosunghollenhorst.github.io/my-portfolio/files/thesis.pdf' }
    ]
  },

  'swapfiets': {
    title: 'Swapfiets im Winter',
    short: 'Swapfiets',
    about: 'Marketingstrategie',
    intro: 'Ein Plan, um in Karlsruhe auch in den kalten Monaten Fahrrad-Abos zu gewinnen.',
    facts: {
      'Meine Rolle': 'Leitung eines fünfköpfigen Teams',
      'Wann': 'Januar 2020',
      'Wo': 'Unternehmensprojekt mit Swapfiets, Karlshochschule'
    },
    notes: [
      { heading: 'Die Frage', text: 'Swapfiets bietet Fahrräder im Abo an. Man erkennt sie am blauen Vorderreifen. Wie findet die Firma in Karlsruhe auch im Winter neue Kunden?' },
      {
        heading: 'Was wir gemacht haben',
        list: [
          'Eine Straßenumfrage in Karlsruhe durchgeführt.',
          'Die Befragten in Sinus-Milieus eingeteilt und den Markt für die vielversprechendsten Gruppen geschätzt.',
          'Das Milieu „Escapist“ als Zielgruppe gewählt: ein möglicher Markt von rund 29.000 Menschen in der Stadt, der gut zum Angebot passt.',
          'Plakate und Guerilla-Marketing vorgeschlagen, darunter Wandkunst und eine Fahrradparade.'
        ]
      },
      { heading: 'Was dabei herauskam', text: 'Winterreifen waren mit 33 Antworten das insgesamt meistgewünschte Extra. Die Firma setzte später eine ähnliche Strategie um.' }
    ]
  }
};
