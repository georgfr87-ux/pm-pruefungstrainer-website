(() => {
const questions = [
  {
    "id": "free-web-001",
    "number": 1,
    "part": 1,
    "topic": "04.03.03 – Compliance, Standards und Regularien",
    "type": "SINGLE_CHOICE",
    "question": "Wie wird der Prozess bezeichnet, bei dem relevante Gefährdungen für Beschäftigte systematisch ermittelt und bewertet werden?",
    "answers": [
      "A) Gefahrenbewertung",
      "B) Gefährdungsanalyse",
      "C) Projektrisikoanalyse",
      "D) Arbeitsplatzbewertung"
    ],
    "correctIndex": 1,
    "solution": [
      {
        "type": "paragraph",
        "text": "B) Gefährdungsanalyse"
      }
    ]
  },
  {
    "id": "free-web-002",
    "number": 2,
    "part": 1,
    "topic": "04.03.03 – Compliance, Standards und Regularien",
    "type": "OPEN",
    "question": "Wofür steht die Abkürzung DSGVO?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "DSGVO steht für Datenschutzgrundverordnung."
      }
    ]
  },
  {
    "id": "free-web-003",
    "number": 3,
    "part": 1,
    "topic": "04.03.05 – Kultur und Werte",
    "type": "SINGLE_CHOICE",
    "question": "Welches der folgenden Beispiele zählt nach Edgar Schein nicht zu den Artefakten einer Unternehmenskultur?",
    "answers": [
      "A) Gestaltung und Architektur des Unternehmensgebäudes",
      "B) Kleidung der Beschäftigten",
      "C) Rituale und Abläufe in Besprechungen",
      "D) Festgelegte Leitlinien, Strategien und Ziele der Unternehmensleitung"
    ],
    "correctIndex": 3,
    "solution": [
      {
        "type": "paragraph",
        "text": "D) Festgelegte Leitlinien, Strategien und Ziele der Unternehmensleitung"
      }
    ]
  },
  {
    "id": "free-web-006",
    "number": 6,
    "part": 1,
    "topic": "04.04.01 – Selbstreflexion und Selbstmanagement",
    "type": "OPEN",
    "question": "Was wird unter der Fähigkeit zum Selbstmanagement verstanden?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Selbstmanagement bezeichnet die Fähigkeit, persönliche Ziele festzulegen, den eigenen Fortschritt zu kontrollieren und bei Bedarf anzupassen sowie die tägliche Arbeit systematisch zu organisieren. Dazu gehört auch der Umgang mit Veränderungen und Stress."
      }
    ]
  },
  {
    "id": "free-web-007",
    "number": 7,
    "part": 1,
    "topic": "04.04.02 – Persönliche Integrität und Verlässlichkeit",
    "type": "SINGLE_CHOICE",
    "question": "Wie bezeichnet man die Erwartung, sich auf eine andere Person verlassen zu können?",
    "answers": [
      "A) Integrität",
      "B) Loyalität",
      "C) Vertrauen",
      "D) Verantwortung"
    ],
    "correctIndex": 2,
    "solution": [
      {
        "type": "paragraph",
        "text": "C) Vertrauen"
      }
    ]
  },
  {
    "id": "free-web-010",
    "number": 10,
    "part": 1,
    "topic": "04.04.04 – Beziehungen und Engagement",
    "type": "SINGLE_CHOICE",
    "question": "Welche der folgenden Aussagen über das Zuhören ist nicht zutreffend?",
    "answers": [
      "A) Zuhören setzt grundsätzlich einen wechselseitigen Austausch von Informationen und Interpretationen voraus.",
      "B) Gutes Zuhören ist eine wichtige Fähigkeit von Führungskräften.",
      "C) Zuhören erfordert Empathie.",
      "D) Zuhören allein bedeutet noch nicht, dass der Gesprächspartner tatsächlich verstanden wurde."
    ],
    "correctIndex": 0,
    "solution": [
      {
        "type": "paragraph",
        "text": "A) Zuhören setzt grundsätzlich einen wechselseitigen Austausch von Informationen und Interpretationen voraus."
      }
    ]
  },
  {
    "id": "free-web-011",
    "number": 11,
    "part": 1,
    "topic": "04.04.05 – Führung",
    "type": "OPEN",
    "question": "Welche Führungsstile kennen Sie? Nennen Sie mindestens drei.",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "autoritärer Führungsstil, kooperativer Führungsstil, partizipativer Führungsstil, Laissez-faire-Führungsstil"
      }
    ]
  },
  {
    "id": "free-web-014",
    "number": 14,
    "part": 1,
    "topic": "04.04.06 – Teamarbeit",
    "type": "SINGLE_CHOICE",
    "question": "In welcher Reihenfolge durchläuft ein Team die Entwicklungsphasen nach Tuckman?",
    "answers": [
      "A) Forming – Norming – Storming – Performing – Adjourning",
      "B) Forming – Storming – Norming – Performing – Adjourning",
      "C) Storming – Forming – Norming – Performing – Adjourning",
      "D) Forming – Storming – Performing – Norming – Adjourning"
    ],
    "correctIndex": 1,
    "solution": [
      {
        "type": "paragraph",
        "text": "B) Forming – Storming – Norming – Performing – Adjourning"
      }
    ]
  },
  {
    "id": "free-web-017",
    "number": 17,
    "part": 1,
    "topic": "04.04.08 – Vielseitigkeit",
    "type": "OPEN",
    "question": "Welche Kernaussage beschreibt das Pareto-Prinzip?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Das Pareto-Prinzip wird auch als 80/20-Regel bezeichnet. Es besagt beispielsweise, dass mit etwa 20 % des Aufwands rund 80 % des Ergebnisses erzielt werden oder dass rund 80 % der Probleme auf etwa 20 % der Ursachen zurückzuführen sind."
      }
    ]
  },
  {
    "id": "free-web-020",
    "number": 20,
    "part": 1,
    "topic": "04.04.09 – Verhandlungen",
    "type": "OPEN",
    "question": "Welche Verhandlungssituationen sollte ein Projektleiter in der Regel selbst übernehmen?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Verhandlungen mit Mitarbeitern"
      },
      {
        "type": "paragraph",
        "text": "Verhandlungen mit dem Auftraggeber"
      },
      {
        "type": "paragraph",
        "text": "Verhandlungen mit wichtigen Stakeholdern, beispielsweise mächtigen Opponenten oder Promotoren"
      },
      {
        "type": "paragraph",
        "text": "Preisverhandlungen müssen dagegen nicht zwingend vom Projektleiter selbst geführt und können beispielsweise an den Einkauf delegiert werden."
      }
    ]
  },
  {
    "id": "free-web-022",
    "number": 22,
    "part": 1,
    "topic": "04.04.10 – Ergebnisorientierung",
    "type": "OPEN",
    "question": "Welcher weitere Aspekt trägt neben der Erfüllung der Ziele des magischen Dreiecks zum Projekterfolg bei?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Die Zufriedenheit der relevanten Stakeholder."
      }
    ]
  },
  {
    "id": "free-web-024",
    "number": 24,
    "part": 1,
    "topic": "04.05.06 – Qualität",
    "type": "OPEN",
    "question": "Wofür steht die Abkürzung KVP?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Kontinuierlicher Verbesserungsprozess"
      }
    ]
  },
  {
    "id": "free-web-025",
    "number": 25,
    "part": 1,
    "topic": "04.05.09 – Beschaffung",
    "type": "SINGLE_CHOICE",
    "question": "Eine beauftragte Leistung wird anhand der tatsächlich geleisteten Arbeitsstunden vergütet. Um welche Form der Leistungsvergütung handelt es sich?",
    "answers": [
      "A) Pauschalvergütung",
      "B) Abrechnung nach Aufwand",
      "C) Festpreisvergütung",
      "D) Erfolgsabhängige Vergütung"
    ],
    "correctIndex": 1,
    "solution": [
      {
        "type": "paragraph",
        "text": "B) Abrechnung nach Aufwand"
      }
    ]
  },
  {
    "id": "free-web-027",
    "number": 27,
    "part": 1,
    "topic": "04.05.13 – Change und Transformation",
    "type": "OPEN",
    "question": "Aus welchen drei Phasen besteht das Veränderungsmodell von Kurt Lewin?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Unfreezing – Changing – Refreezing"
      }
    ]
  },
  {
    "id": "free-web-029",
    "number": 29,
    "part": 2,
    "topic": "04.03.01 – Strategie",
    "type": "OPEN",
    "question": "Welche drei Elemente gehören zum strategischen Management?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Vision, Mission und Strategie"
      }
    ]
  },
  {
    "id": "free-web-030",
    "number": 30,
    "part": 2,
    "topic": "04.03.01 – Strategie",
    "type": "SINGLE_CHOICE",
    "question": "Welche zentrale Funktion erfüllt ein Business Case für ein Projekt?",
    "answers": [
      "A) Er dient der detaillierten Planung sämtlicher Projekttermine.",
      "B) Er zeigt das voraussichtliche Erreichen der Ziele und des Nutzens sowie die Wirtschaftlichkeit beziehungsweise Rentabilität des Projekts für das Unternehmen auf.",
      "C) Er legt die operative Aufgabenverteilung im Projektteam fest.",
      "D) Er dient ausschließlich der Analyse von Stakeholdern und Projektrisiken."
    ],
    "correctIndex": 1,
    "solution": [
      {
        "type": "paragraph",
        "text": "B) Er zeigt das voraussichtliche Erreichen der Ziele und des Nutzens sowie die Wirtschaftlichkeit beziehungsweise Rentabilität des Projekts für das Unternehmen auf."
      }
    ]
  },
  {
    "id": "free-web-033",
    "number": 33,
    "part": 2,
    "topic": "04.03.04 – Macht und Interessen",
    "type": "SINGLE_CHOICE",
    "question": "Welcher der folgenden Aspekte gehört nicht zu den Bestandteilen einer Umfeldanalyse?",
    "answers": [
      "A) Natürliche Einflussfaktoren",
      "B) Teamdynamische Faktoren",
      "C) Technische und infrastrukturelle Faktoren",
      "D) Soziokulturelle Faktoren"
    ],
    "correctIndex": 1,
    "solution": [
      {
        "type": "paragraph",
        "text": "B) Teamdynamische Faktoren"
      }
    ]
  },
  {
    "id": "free-web-034",
    "number": 34,
    "part": 2,
    "topic": "04.03.04 – Macht und Interessen",
    "type": "OPEN",
    "question": "Was muss die Projektleitung im Hinblick auf Macht und politische Interessen der Stakeholder während eines Projekts berücksichtigen?",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Stakeholder können versuchen, ihre Interessen und Vorstellungen zum Verlauf und Ergebnis des Projekts einzubringen. Die Projektleitung muss deshalb bestehende Machtkonstellationen berücksichtigen und geeignete Strategien für den Umgang damit wählen."
      }
    ]
  },
  {
    "id": "free-web-038",
    "number": 38,
    "part": 2,
    "topic": "04.05.01 – Projektdesign",
    "type": "OPEN",
    "question": "Nennen Sie einen wesentlichen Unterschied zwischen klassischem und agilem Projektmanagement.",
    "answers": [],
    "correctIndex": null,
    "solution": [
      {
        "type": "paragraph",
        "text": "Im agilen Projektmanagement wird typischerweise nicht mit einem klassischen, im Voraus vollständig festgelegten Phasenplan gearbeitet. Stattdessen erfolgt die Arbeit iterativ; Aufgaben einer klassischen Projektleiterrolle werden je nach agilem Ansatz anders verteilt, beispielsweise in Scrum unter anderem auf Product Owner, Scrum Master und das Entwicklungsteam."
      }
    ]
  },
  {
    "id": "free-web-043",
    "number": 43,
    "part": 2,
    "topic": "04.05.04 – Ablauf und Termine",
    "type": "SINGLE_CHOICE",
    "question": "Welche der folgenden Aussagen zur Netzplantechnik ist korrekt?",
    "answers": [
      "A) Ein Netzplan enthält ausschließlich Vorgänge, bei denen eine Arbeitsleistung erbracht wird.",
      "B) Die Netzplantechnik dient in erster Linie der automatischen Optimierung des Projektablaufs.",
      "C) Ein Netzplan berechnet Ablaufzeiten in einem festgelegten Einheitensystem, enthält jedoch keine Aussage zu konkreten Kalenderterminen.",
      "D) In einem Netzplan existiert grundsätzlich genau ein kritischer Pfad."
    ],
    "correctIndex": 2,
    "solution": [
      {
        "type": "paragraph",
        "text": "C) Ein Netzplan berechnet Ablaufzeiten in einem festgelegten Einheitensystem, enthält jedoch keine Aussage zu konkreten Kalenderterminen."
      }
    ]
  }
];
const panel = document.getElementById('probe');
let index=0, known=0;
function add(tag, text, cls=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;panel.append(e);return e;
}
function action(text, run, cls='primary'){
 const e=add('button', text, 'button '+cls);e.type='button';e.addEventListener('click',run,{once:true});return e;
}
function draw(){
 panel.replaceChildren();
 const q=questions[index];
 const heading=add('h3',q?'Frage '+(index+1)+' von 20':'Dein Ergebnis');
 heading.tabIndex=-1;
 if(index)heading.focus();
 if(!q){
  add('p',known+' von 20 gewusst. In der App kannst du schwierige Fragen gezielt wiederholen und eigene Prüfungen zusammenstellen.');
  add('a','Apps mit PDF vergleichen','button primary').href='/#angebote';
  action('Erneut üben',()=>{index=known=0;draw();headingStart();},'secondary');return;
 }
 const bar=add('progress','');bar.max=20;bar.value=index;bar.setAttribute('aria-label','Bearbeitete Fragen');
 add('p',q.topic);add('strong',q.question);
 function reveal(result){
  panel.querySelectorAll('button').forEach(e=>e.disabled=true);
  const title=add('h4',result==null?'Musterlösung':result?'Richtig':'Richtige Antwort');
  title.tabIndex=-1;title.focus();
  add('p',q.solution.map(p=>p.text).join('\n'));
  const next=ok=>{known+=Number(ok);index++;draw();};
  if(result==null){action('Gewusst',()=>next(true));action('Noch üben',()=>next(false),'secondary');}
  else action(index===19?'Ergebnis':'Weiter',()=>next(result));
 }
 if(q.answers.length)q.answers.forEach((text,i)=>action(text,()=>reveal(i===q.correctIndex),'secondary choice'));
 else {const input=add('textarea','');input.setAttribute('aria-label','Deine Antwort');input.placeholder='Formuliere deine Antwort …';action('Mit Musterlösung vergleichen',()=>{input.readOnly=true;reveal(null);});}
}
function headingStart(){panel.querySelector('h3').focus();}
document.getElementById('demo').hidden=false;draw();
})();
