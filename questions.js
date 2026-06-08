const QUESTIONS = [
  {
    category: "metal",
    question: "Welche Metalle gehören zu den «magischen Drei», die von einem Magneten angezogen werden?",
    options: [
      "Eisen, Kupfer und Gold",
      "Eisen, Nickel und Cobalt",
      "Nickel, Silber und Aluminium"
    ],
    correct: 1,
    tip: "Nur die drei magnetischen Metalle – Eisen, Nickel und Cobalt – werden von einem Magneten angezogen!"
  },
  {
    category: "metal",
    question: "Welches dieser Materialien wird von einem Magneten angezogen?",
    options: [
      "Holz",
      "Aluminium",
      "Eisen"
    ],
    correct: 2,
    tip: "Holz, Kunststoff und auch Metalle wie Aluminium, Kupfer oder Gold reagieren nicht auf Magnete. Nur Eisen, Nickel und Cobalt tun es!"
  },
  {
    category: "metal",
    question: "Was passiert mit Schweizer Rappen-Münzen (1, 2, 5 Rappen) in der Nähe eines Magneten?",
    options: [
      "Sie werden angezogen, da sie einen Eisenkern besitzen.",
      "Sie werden abgestossen, weil sie Kupfer enthalten.",
      "Nichts, da Schweizer Münzen generell unmagnetisch sind."
    ],
    correct: 0,
    tip: "Rappen-Münzen (1, 2, 5 Rappen) haben oft einen Eisenkern und werden deshalb angezogen! Reine Kupfermünzen hingegen nicht."
  },
  {
    category: "metal",
    question: "Kann die magnetische Kraft durch Gegenstände wie Papier, Holz oder Plastik hindurchwirken?",
    options: [
      "Nein, feste Stoffe blockieren die magnetische Kraft komplett.",
      "Ja, die magnetische Kraft wirkt auch durch Stoffe hindurch.",
      "Nur wenn der Gegenstand nass ist."
    ],
    correct: 1,
    tip: "Magnetische Kraft wirkt auch durch Papier, Plastik oder Holz hindurch – Magnet und Gegenstand müssen sich nicht berühren!"
  },
  {
    category: "metal",
    question: "Wie verhalten sich Gold, Silber und Kupfer bei einem Magneten?",
    options: [
      "Sie werden sehr stark angezogen.",
      "Sie werden überhaupt nicht angezogen.",
      "Sie werden vom Magneten weggeschoben."
    ],
    correct: 1,
    tip: "Gold, Silber, Kupfer und Aluminium gehören nicht zu den magnetischen Metallen und werden nicht angezogen."
  },
  {
    category: "pole",
    question: "Wo ist die magnetische Kraft bei einem Stabmagneten am stärksten?",
    options: [
      "Genau in der Mitte des Magneten.",
      "An den Polen (den Enden des Magneten).",
      "Die Kraft ist auf der gesamten Oberfläche exakt gleich stark."
    ],
    correct: 1,
    tip: "Jeder Magnet hat zwei Stellen, an denen seine Kraft am stärksten ist: die Pole. In der Mitte ist die Kraft fast null!"
  },
  {
    category: "pole",
    question: "Welche Farbe hat der Nordpol eines Magneten normalerweise?",
    options: [
      "Blau oder Grün",
      "Rot",
      "Gelb"
    ],
    correct: 1,
    tip: "Der Nordpol eines Magneten wird in Zeichnungen und bei Schulmagneten meistens rot dargestellt."
  },
  {
    category: "pole",
    question: "Welche Farbe hat der Südpol eines Magneten meistens?",
    options: [
      "Grün oder Blau",
      "Rot",
      "Schwarz"
    ],
    correct: 0,
    tip: "Der Südpol eines Magneten wird meistens grün oder blau dargestellt."
  },
  {
    category: "pole",
    question: "Was besagt das Polgesetz bei Magneten?",
    options: [
      "Gleiche Pole ziehen sich an, ungleiche stossen sich ab.",
      "Ungleiche Pole ziehen sich an, gleiche stossen sich ab.",
      "Alle Pole stossen sich immer gegenseitig ab."
    ],
    correct: 1,
    tip: "Ungleiche Pole (Nord + Süd) ziehen sich AN. Gleiche Pole (Nord + Nord / Süd + Süd) stossen sich AB."
  },
  {
    category: "pole",
    question: "Was passiert, wenn du einen roten Nordpol an einen anderen roten Nordpol drückst?",
    options: [
      "Sie drücken sich weg und stossen sich gegenseitig ab.",
      "Sie ziehen sich mit grosser Kraft an.",
      "Nichts, sie bleiben einfach neutral nebeneinander liegen."
    ],
    correct: 0,
    tip: "Da es sich um gleiche Pole (Nord + Nord) handelt, stossen sie sich gemäss Polgesetz ab!"
  },
  {
    category: "pole",
    question: "Du zerbrichst einen Stabmagneten genau in der Mitte. Was hast du danach?",
    options: [
      "Zwei neue, kleinere Magnete, die beide wieder einen Nord- und Südpol haben.",
      "Einen Magneten, der nur einen Nordpol hat, und einen mit nur einem Südpol.",
      "Zwei unmagnetische Metallstücke, da die Kraft durch den Bruch verschwindet."
    ],
    correct: 0,
    tip: "Pole sind unteilbar! Wenn man einen Magneten zerbricht, entstehen sofort zwei neue, kleinere Magnete mit jeweils eigenem Nord- und Südpol."
  },
  {
    category: "inside",
    question: "Aus was besteht Eisen im Inneren laut dem physikalischen Modell?",
    options: [
      "Aus unzähligen winzigen Elementarmagneten (Mini-Magneten).",
      "Aus kleinen Motoren, die sich drehen.",
      "Aus flüssigem Magnet-Kleber."
    ],
    correct: 0,
    tip: "Das Modell der Elementarmagnete besagt, dass Eisen im Inneren aus unzähligen winzigen 'Mini-Magneten' besteht."
  },
  {
    category: "inside",
    question: "Wie sieht das Innere eines unmagnetisierten Eisennagels aus?",
    options: [
      "Die Elementarmagnete sind ordentlich parallel in eine Richtung ausgerichtet.",
      "Die Elementarmagnete zeigen kreuz und quer in alle Richtungen (Chaos).",
      "Es gibt im unmagnetischen Zustand noch gar keine Elementarmagnete im Eisen."
    ],
    correct: 1,
    tip: "Im unmagnetischen Eisen herrscht Chaos: Die Mini-Magnete zeigen in alle Richtungen und heben ihre Kräfte gegenseitig auf."
  },
  {
    category: "inside",
    question: "Wie wird ein Stück Eisen (z. B. ein Nagel) selbst magnetisch?",
    options: [
      "Indem man mit einem Magneten mehrmals in dieselbe Richtung darüberstreicht.",
      "Indem man es für 24 Stunden in kaltes Wasser legt.",
      "Indem man es mit Alufolie umwickelt."
    ],
    correct: 0,
    tip: "Streicht man mit einem Magneten über das Eisen, richten sich die Elementarmagnete parallel aus. Ihre Kräfte bündeln sich und das Eisen wird magnetisch!"
  },
  {
    category: "inside",
    question: "Wie kann man einen Magneten wieder entmagnetisieren (seine magnetische Kraft zerstören)?",
    options: [
      "Indem man ihn mit Seife und Wasser gründlich wäscht.",
      "Indem man ihn stark erhitzt oder kräftig erschüttert (z. B. mit einem Hammer).",
      "Indem man ihn für einige Tage im Dunkeln liegen lässt."
    ],
    correct: 1,
    tip: "Hitze oder starke Erschütterung bringt die Elementarmagnete im Inneren wieder völlig durcheinander (Chaos), und die Kraft verschwindet."
  },
  {
    category: "field",
    question: "Was versteht man unter einem Magnetfeld?",
    options: [
      "Ein Feld auf dem Bauernhof, auf dem Magnete wachsen.",
      "Der unsichtbare Raum um einen Magneten herum, in dem seine Kraft wirkt.",
      "Ein Schutzschild, das die Magnetpole warm hält."
    ],
    correct: 1,
    tip: "Der unsichtbare Kraftraum um einen Magneten herum heisst Magnetfeld. Hier können Kräfte wirken, ohne dass eine direkte Berührung nötig ist."
  },
  {
    category: "field",
    question: "In welche Richtung verlaufen die Feldlinien ausserhalb eines Magneten?",
    options: [
      "Vom Südpol zum Nordpol.",
      "Vom Nordpol zum Südpol.",
      "Sie kreuzen sich ungeordnet in alle Richtungen."
    ],
    correct: 1,
    tip: "Die Magnetfeldlinien verlaufen ausserhalb des Magneten in einem Bogen vom Nordpol zum Südpol."
  },
  {
    category: "field",
    question: "Was ist eine wichtige Eigenschaft der Magnetfeldlinien?",
    options: [
      "Sie kreuzen oder schneiden sich niemals.",
      "Sie kreuzen sich immer in der Mitte des Magneten.",
      "Sie brechen ab, wenn man den Magneten wegdreht."
    ],
    correct: 0,
    tip: "Feldlinien kreuzen oder schneiden sich niemals! Sie laufen in harmonischen Bögen nebeneinander her."
  },
  {
    category: "field",
    question: "Mit welchem Material kann man das unsichtbare Magnetfeld eines Magneten gut sichtbar machen?",
    options: [
      "Mit trockenem Sand oder Salz.",
      "Mit feinen Eisenfeilspänen.",
      "Mit kleinen Wassertropfen."
    ],
    correct: 1,
    tip: "Eisenfeilspäne sind winzige Eisenstücke, die sich entlang der Feldlinien ausrichten und das unsichtbare Magnetfeld sichtbar machen!"
  },
  {
    category: "earth",
    question: "Warum verhält sich unsere Erde wie ein gigantischer Stabmagnet?",
    options: [
      "Weil im flüssigen Erdkern Ströme aus flüssigem Eisen fliessen und ein Magnetfeld erzeugen.",
      "Weil die Arktis aus reinem Magnetstein besteht.",
      "Weil Satelliten die Erde von aussen magnetisch aufladen."
    ],
    correct: 0,
    tip: "Tief im Inneren der Erde fliessen Ströme aus heissem, flüssigem Eisen. Sie wirken wie ein riesiger Dynamo und erzeugen das Erdmagnetfeld."
  },
  {
    category: "earth",
    question: "Welcher Magnetpol befindet sich am geografischen Nordpol (Arktis) der Erde?",
    options: [
      "Der magnetische SÜDPOL der Erde.",
      "Der magnetische NORDPOL der Erde.",
      "Dort befindet sich kein Magnetpol."
    ],
    correct: 0,
    tip: "Achtung, verkehrte Welt! Da sich ungleiche Pole anziehen, befindet sich beim geografischen Nordpol (Arktis) der magnetische SÜDPOL der Erde."
  },
  {
    category: "earth",
    question: "Was ist eine Kompassnadel und wie funktioniert sie?",
    options: [
      "Eine Nadel aus Kunststoff, die vom Wind nach Norden geblasen wird.",
      "Ein kleiner, frei beweglicher Magnet, der sich nach dem Magnetfeld der Erde ausrichtet.",
      "Eine Nadel aus Gold, die auf Kälte reagiert."
    ],
    correct: 1,
    tip: "Die Kompassnadel ist ein kleiner Magnet. Weil sie frei beweglich ist, dreht sie sich so, dass ihr Nordpol zum magnetischen Südpol der Erde (geografischer Norden) zeigt."
  },
  {
    category: "earth",
    question: "Was versteht man unter der «Missweisung» (Deklination) beim Kompass?",
    options: [
      "Dass der Kompass kaputt ist und eine falsche Richtung anzeigt.",
      "Dass der geografische Pol und der magnetische Pol der Erde nicht exakt am selben Ort liegen.",
      "Dass man einen Kompass nur im Sommer benutzen kann."
    ],
    correct: 1,
    tip: "Der magnetische Pol und der geografische Pol liegen nicht exakt am selben Ort. Diese Abweichung nennt man Missweisung."
  },
  {
    category: "earth",
    question: "Was passiert im Laufe der Zeit mit den magnetischen Polen der Erde?",
    options: [
      "Sie wandern jedes Jahr um einige Kilometer.",
      "Sie bleiben für immer fest an exakt derselben Stelle.",
      "Sie tauschen alle paar Monate ihre Positionen."
    ],
    correct: 0,
    tip: "Die magnetischen Pole der Erde stehen nicht still. Sie wandern jedes Jahr um einige Kilometer!"
  },
  {
    category: "field",
    question: "Was bedeutet es, wenn die Feldlinien auf einer Zeichnung sehr dicht beieinanderliegen?",
    options: [
      "Dass das Magnetfeld dort am schwächsten ist.",
      "Dass dort die magnetische Kraft besonders stark ist (z. B. an den Polen).",
      "Dass sich die Feldlinien dort überschneiden."
    ],
    correct: 1,
    tip: "Dort, wo die Feldlinien besonders dicht beieinanderliegen (an den Polen), ist die magnetische Kraft am stärksten."
  }
];
