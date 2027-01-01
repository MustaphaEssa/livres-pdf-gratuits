// Heinrich von Kleist, « Der zerbrochne Krug » (1811). Les pages sont celles du PDF du site, qui ne contient pas le « Variant ».
import type { StudyPath } from "./study-paths";

export const DER_ZERBROCHNE_KRUG: StudyPath = {
  lang: "de",
  bookSlug: "der-zerbrochne-krug-heinrich-von-kleist",
  title: "Der zerbrochne Krug",
  author: "Heinrich von Kleist",
  year: 1811,
  exam: "Abitur Deutsch 2026 bis 2028",
  theme: "Wahrheit, Lüge und Macht vor Gericht",
  source: {
    label: "Schreiben des bayerischen Kultusministeriums zu den gemeinsamen Lektüren",
    url: "https://deutschabitur.bayern.de/fileadmin/user_upload/deutschabitur/KMS_Laendergemeinsame_Lektueren_2026-2028.pdf",
  },
  metaTitle: "Der zerbrochne Krug: Zusammenfassung, Quiz und Analyse",
  metaDescription:
    "Der zerbrochne Krug von Kleist fürs Abitur: Leseplan, Zusammenfassung nach Auftritten, Quiz mit 20 Fragen und Seiten, Zitate, Analyse und Merkblatt.",
  lead: "Folge dem Prozess Auftritt für Auftritt und achte auf jede Ausrede des Richters. Jede Antwort führt zur genauen Seite. Wichtig: Für das Abitur brauchst du auch den „Variant“ zum zwölften Auftritt. Er fehlt in dieser Ausgabe, lies ihn in deiner Schulausgabe.",
  unit: { one: "Auftritt", many: "Auftritte" },
  unitNames: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13 (Letzter)"],
  chapterPages: [2, 6, 9, 10, 11, 13, 14, 26, 26, 33, 39, 46, 47],
  lastPage: 48,
  parts: [
    {
      title: "Ein verletzter Richter bekommt Besuch",
      from: 1,
      to: 5,
      summary:
        "In Huisum, einem Dorf bei Utrecht, findet der Schreiber Licht den Dorfrichter Adam mit Wunden im Gesicht. Adam erzählt von einem Sturz aus dem Bett. Da kommt die Nachricht, dass Gerichtsrat Walter die Gerichte prüft. Adams Perücke ist verschwunden, und er erfindet dafür mehrere Gründe. Walter trifft ein und will beim Gerichtstag zusehen.",
      points: [
        "Adams Erklärungen passen nicht zusammen.",
        "Licht beobachtet genau und möchte selbst Richter werden.",
        "Adam muss ohne Perücke richten.",
      ],
    },
    {
      title: "Die Klage und Ruprechts Aussage",
      from: 6,
      to: 7,
      summary:
        "Frau Marthe klagt wegen eines zerbrochenen Kruges. Sie beschuldigt Ruprecht, den Verlobten ihrer Tochter Eve. Adam erschrickt, als er die Leute sieht, und flüstert mit Eve. Marthe beschreibt den Krug sehr ausführlich. Ruprecht erzählt, dass er nachts einen anderen Mann bei Eve fand. Der Mann sprang aus dem Fenster, und Ruprecht schlug ihn mit einer Türklinke.",
      points: [
        "Es geht um den Krug und um Eves guten Ruf.",
        "Walter tadelt Adams Verhandlung immer wieder.",
        "Ruprecht verdächtigt den Flickschuster Lebrecht.",
      ],
    },
    {
      title: "Eve schweigt nicht ganz",
      from: 8,
      to: 9,
      summary:
        "Adam will den Prozess schnell beenden und die Schuld auf Ruprecht oder Lebrecht schieben. Eve ist enttäuscht, weil Ruprecht ihr nicht vertraut. Sie sagt, dass Ruprecht den Krug nicht zerschlagen hat. Den wahren Täter nennt sie nicht: Es sei ein Geheimnis, das nicht ihr gehöre. Marthe ruft Frau Brigitte als Zeugin.",
      points: [
        "Eve verlangt Vertrauen, Ruprecht glaubt nur, was er sieht.",
        "Eve deutet an, dass jemand die Wahrheit besser kennt.",
        "Eine neue Zeugin bringt den Prozess wieder in Gang.",
      ],
    },
    {
      title: "Die Perücke und die Spur des Teufels",
      from: 10,
      to: 11,
      summary:
        "In der Pause fragt Walter Adam nach seinen zwei Wunden. Dann kommt Frau Brigitte mit einer Perücke, die sie am Spalier unter Eves Fenster gefunden hat. Sie hat auch eine Spur im Schnee verfolgt: links ein Menschenfuß, daneben ein Klumpfuß. Sie glaubt an den Teufel. Die Spur führt aber zum Haus des Richters. Adam verurteilt Ruprecht trotzdem. Da ruft Eve, dass Richter Adam den Krug zerbrochen hat, und Adam flieht.",
      points: [
        "Die Beweise zeigen alle auf Adam.",
        "Der Teufelsglaube ist komisch und gefährlich zugleich.",
        "Erst die ungerechte Strafe bringt Eve zum Reden.",
      ],
    },
    {
      title: "Die Versöhnung und der offene Schluss",
      from: 12,
      to: 13,
      summary:
        "Eve erklärt dem Gerichtsrat alles: Adam hatte sie mit einem falschen Brief erpresst. Ruprecht müsse als Soldat nach Ostindien. Ruprecht bittet Eve um Verzeihung, die Hochzeit soll an Pfingsten sein. Adam verliert sein Amt, und Licht verwaltet es vorläufig. Frau Marthe will in Utrecht weiter klagen: Der Krug hat sein Recht noch nicht bekommen.",
      points: [
        "Adam hat sein Amt benutzt, um Eve zu erpressen.",
        "Das Paar versöhnt sich.",
        "Die Frage nach dem Recht des Kruges bleibt offen.",
      ],
    },
  ],
  quiz: [
    { question: "Was braucht man laut Adam zum Straucheln?", options: ["Nichts als Füße", "Einen dunklen Weg", "Zu viel Wein"], answer: 0, proof: "Zum Straucheln brauchts doch *nichts als Füße*.", page: 2 },
    { question: "Woraus ist Adam nach seiner eigenen Erzählung gefallen?", options: ["Aus dem Fenster", "Aus dem Bett", "Aus dem Wagen"], answer: 1, proof: "Der erste Adamsfall, Den Ihr *aus einem Bett hinaus* getan.", page: 4 },
    { question: "Wer kommt aus Utrecht nach Huisum?", options: ["Der Flickschuster Lebrecht", "Ein Offizier", "Gerichtsrat Walter"], answer: 2, proof: "Der Herr *Gerichtsrat Walter* kömmt, aus Utrecht.", page: 4 },
    { question: "Was wirft Adam dem Schreiber Licht vor?", options: ["Er will selbst Dorfrichter werden", "Er hat Geld gestohlen", "Er liebt Eve"], answer: 0, proof: "Ihr wollt auch gern, ich weiß, *Dorfrichter werden*", page: 5 },
    { question: "Wie kam Adam in der Nacht nach Hause?", options: ["Mit einem neuen Hut", "Ohne Perücke", "Mit einem Krug"], answer: 1, proof: "*Kahlköpfig wart Ihr*, als Ihr wiederkamt", page: 8 },
    { question: "Welche Ausrede erfindet Adam für die fehlende Perücke?", options: ["Ein Dieb hat sie geholt", "Der Wind hat sie weggeweht", "Die Katze hat darin Junge bekommen"], answer: 2, proof: "In meine hätt *die Katze* heute morgen Gejungt", page: 9 },
    { question: "Wo sitzt Adam in seinem Traum, obwohl er angeklagt ist?", options: ["Auf dem Richtstuhl", "Im Gefängnis", "In der Kirche"], answer: 0, proof: "Ich säße gleichwohl *auf dem Richtstuhl* dort", page: 9 },
    { question: "Welchen Auftrag hat Walter nach eigenen Worten?", options: ["Adam sofort bestrafen", "Zusehen, aber nicht strafen", "Den Krug bezahlen"], answer: 1, proof: "*sehn soll ich bloß*, nicht strafen", page: 10 },
    { question: "Was ist laut Ruprecht der wahre Grund für Marthes Ärger?", options: ["Der Preis des Kruges", "Der Streit mit Veit um Land", "Die Hochzeit, die in Gefahr ist"], answer: 2, proof: "*Die Hochzeit ist es*, die ein Loch bekommen", page: 13 },
    { question: "Was lag für Marthe in dem Krug?", options: ["Eves guter Name", "Ihr ganzes Geld", "Ein geheimer Brief"], answer: 0, proof: "*Dein guter Name* lag in diesem Topfe", page: 14 },
    { question: "Wovor hat Adam Angst, als er die Kläger sieht?", options: ["Dass sie nicht bezahlen", "Dass sie ihn bei sich selbst verklagen", "Dass Walter einschläft"], answer: 1, proof: "Die werden mich doch nicht *bei mir verklagen*?", page: 14 },
    { question: "Was sagt Adam über seine Art, Recht zu sprechen?", options: ["Er folgt immer dem Gesetz", "Er fragt zuerst den Pfarrer", "Er kann es einmal so, einmal anders"], answer: 2, proof: "Ich kann Recht *so jetzt, jetzo so* erteilen.", page: 18 },
    { question: "Was kündigt Walter Adam an?", options: ["Dies ist sein letzter Prozess", "Er bekommt mehr Lohn", "Er darf nach Utrecht ziehen"], answer: 0, proof: "Dies ist *die letzte Sache*, die Ihr führt.", page: 21 },
    { question: "Was sieht Ruprecht, als er in Eves Zimmer kommt?", options: ["Eve ist allein", "Ein Mann springt aus dem Fenster", "Marthe schläft auf dem Stuhl"], answer: 1, proof: "Und husch! *springt einer aus dem Fenster* Euch", page: 24 },
    { question: "Womit wehrt sich der Mann am Fenster?", options: ["Mit einem Messer", "Mit dem Krug", "Mit Sand"], answer: 2, proof: "Mir *eine Handvoll* grobgekörnten *Sandes*", page: 25 },
    { question: "Was hätte Ruprecht nach Eves Meinung denken sollen?", options: ["Dass sie anständig ist", "Dass sie Lebrecht liebt", "Dass der Krug alt war"], answer: 0, proof: "Du hättest denken sollen: *Ev ist brav*", page: 29 },
    { question: "Was sagt Eve über Ruprecht und den Krug?", options: ["Er hat ihn aus Wut zerschlagen", "Er hat ihn nicht zerschlagen", "Er hat ihn verkauft"], answer: 1, proof: "Den irdnen Krug *zerschlug der Ruprecht nicht*", page: 29 },
    { question: "Wo hat Frau Brigitte die Perücke gefunden?", options: ["Im Gericht", "Auf der Straße nach Utrecht", "Im Spalier"], answer: 2, proof: "Die Frau fand die Perücke *im Spalier*", page: 39 },
    { question: "Wer soll laut Frau Brigitte den Krug zerbrochen haben?", options: ["Der Teufel", "Veit Tümpel", "Ein Soldat"], answer: 0, proof: "Daß *Belzebub* den Krug zerbrochen hat.", page: 42 },
    { question: "Wen nennt Eve am Ende als Täter?", options: ["Lebrecht", "Richter Adam", "Licht"], answer: 1, proof: "*Der Richter Adam* hat den Krug zerbrochen!", page: 46 },
  ],
  quotes: [
    { start: "denn jeder trägt", end: "Den leid'gen Stein zum Anstoß in sich selbst.", theme: "Schuld", use: "Um zu zeigen: Adam sagt unfreiwillig die Wahrheit über sich.", page: 2 },
    { start: "Der erste Adamsfall,", end: "Den Ihr aus einem Bett hinaus getan.", theme: "Schuld", use: "Für die Anspielung auf den Sündenfall der Bibel.", page: 4 },
    { start: "Ich säße gleichwohl", end: "auf dem Richtstuhl dort", theme: "Gericht", use: "Der Traum zeigt: Adam ist Richter und Angeklagter zugleich.", page: 9 },
    { start: "Meint Er,", end: "daß die Justiz ein Töpfer ist?", theme: "Gericht", use: "Für die Frage, ob ein Gericht einen Schaden heilen kann.", page: 13 },
    { start: "Dein guter Name", end: "lag in diesem Topfe,", theme: "Ehre", use: "Um den Krug als Symbol für Eves Ruf zu deuten.", page: 14 },
    { start: "Ich kann Recht", end: "so jetzt, jetzo so erteilen.", theme: "Macht", use: "Um Adams Willkür zu belegen.", page: 18 },
    { start: "Was ich mit Händen greife,", end: "glaub ich gern.", theme: "Vertrauen", use: "Ruprecht glaubt nur an Beweise, nicht an Eves Wort.", page: 29 },
    { start: "Was Euch schützt,", end: "Ist einzig nur die Ehre des Gerichts.", theme: "Macht", use: "Um Walters zwiespältige Rolle zu zeigen.", page: 44 },
    { start: "Der Richter Adam", end: "hat den Krug zerbrochen!", theme: "Wahrheit", use: "Für den Wendepunkt: Eve spricht die Wahrheit aus.", page: 46 },
    { start: "Soll hier dem Kruge", end: "nicht sein Recht geschehn?", theme: "Gericht", use: "Für den offenen Schluss: Der Fall ist für Marthe nicht beendet.", page: 48 },
  ],
  oral: [
    {
      question: "Warum ist Adam ein komischer und zugleich ein gefährlicher Richter?",
      hints: [
        { label: "Komik", text: "Seine Ausreden werden immer seltsamer, zum Beispiel die Katze in der Perücke.", page: 9 },
        { label: "Willkür", text: "Er kann Recht einmal so und einmal anders sprechen.", page: 18 },
        { label: "Gefahr", text: "Er will Ruprecht verurteilen, obwohl er selbst der Täter ist.", page: 45 },
      ],
    },
    {
      question: "Wofür steht der zerbrochene Krug?",
      hints: [
        { label: "Der Gegenstand", text: "Marthe beschreibt ihn wie einen Schatz.", page: 18 },
        { label: "Die Ehre", text: "Für sie ist mit dem Krug Eves guter Name zerbrochen.", page: 14 },
        { label: "Das Recht", text: "Am Ende will sie weiter für ihn klagen.", page: 48 },
      ],
    },
    {
      question: "Wie wichtig ist Vertrauen zwischen Eve und Ruprecht?",
      hints: [
        { label: "Der Vorwurf", text: "Ruprecht hätte an Eves Anstand glauben sollen.", page: 29 },
        { label: "Die Gegenposition", text: "Er glaubt, was er mit Händen greift.", page: 29 },
        { label: "Die Versöhnung", text: "Er bittet sie am Ende um Verzeihung.", page: 46 },
      ],
    },
    {
      question: "Ist Gerichtsrat Walter ein gerechter Vertreter des Staates?",
      hints: [
        { label: "Der Auftrag", text: "Er soll die Rechtspflege auf dem Land verbessern.", page: 10 },
        { label: "Der Kompromiss", text: "Er schützt zuerst die Ehre des Gerichts.", page: 44 },
        { label: "Das Ergebnis", text: "Adam wird suspendiert, Licht übernimmt vorläufig das Amt.", page: 47 },
      ],
    },
  ],
  sheet: {
    story:
      "Dorfrichter Adam muss vor den Augen von Gerichtsrat Walter klären, wer Frau Marthes Krug zerbrochen hat. Er selbst war nachts bei Eve und ist aus dem Fenster gesprungen. Seine Wunden, die Perücke und die Spur verraten ihn. Eve sagt schließlich die Wahrheit, Adam flieht, und das Paar versöhnt sich.",
    people: [
      { name: "Adam", text: "Dorfrichter, Täter und Richter in einer Person" },
      { name: "Walter", text: "Gerichtsrat aus Utrecht, prüft die Gerichte" },
      { name: "Licht", text: "Schreiber, klug und ehrgeizig" },
      { name: "Frau Marthe Rull", text: "Klägerin, Eves Mutter, Besitzerin des Kruges" },
      { name: "Eve", text: "weiß die Wahrheit und will Ruprecht schützen" },
      { name: "Ruprecht", text: "Eves Verlobter, zu Unrecht beschuldigt" },
      { name: "Frau Brigitte", text: "Zeugin, bringt Perücke und Spur ins Spiel" },
    ],
    themes: [
      { name: "Wahrheit und Lüge", text: "Jede Ausrede bringt neue Widersprüche" },
      { name: "Macht und Recht", text: "Ein Richter missbraucht sein Amt" },
      { name: "Vertrauen", text: "Beweise gegen das Wort eines geliebten Menschen" },
      { name: "Der Sündenfall", text: "Die Namen Adam und Eve und das Motiv des Falls" },
    ],
    quotes: [0, 2, 4, 7, 8],
    passages: [
      { name: "Lichts Fragen am Anfang", page: 2 },
      { name: "Marthe beschreibt den Krug", page: 18 },
      { name: "Brigittes Bericht von der Spur", page: 41 },
      { name: "Eve nennt den Täter", page: 46 },
    ],
  },
  analysis: {
    sections: [
      {
        title: "Entstehung und Gattung",
        paragraphs: [
          "Das Stück wurde 1808 in Weimar uraufgeführt und fiel beim Publikum durch. 1811 erschien es als Buch. Kleist kürzte dafür den zwölften Auftritt. Die längere Fassung heißt „Variant“: Darin erklärt Eve viel genauer, was Adam ihr angetan hat.",
          "Kleist nennt das Werk ein Lustspiel. Die Komik entsteht, weil das Publikum früh mehr weiß als die Figuren. Der Stoff ist aber ernst: Ein Beamter erpresst eine junge Frau.",
        ],
      },
      {
        title: "Aufbau: ein analytisches Drama",
        paragraphs: [
          "Die Tat ist schon geschehen, bevor das Stück beginnt. Die Handlung deckt sie Schritt für Schritt auf. Oft vergleicht man das mit König Ödipus von Sophokles: Auch dort sucht ein Herrscher einen Täter, der er selbst ist. Ödipus will aber die Wahrheit finden, Adam will sie verstecken.",
          "Alles spielt an einem Vormittag in der Gerichtsstube. Diese Einheit von Ort und Zeit erhöht den Druck auf Adam, denn er kann nicht ausweichen.",
        ],
      },
      {
        title: "Sprache",
        paragraphs: [
          "Die Figuren sprechen in Blankversen, also in reimlosen Versen mit fünf Hebungen. Trotzdem klingt die Sprache lebendig, weil sich die Figuren unterbrechen und die Verse untereinander aufteilen.",
          "Viele Wörter haben zwei Bedeutungen: Fall, Anstoß, Loch. Adam verrät sich oft durch seine eigenen Bilder. Auch die Namen sprechen mit: Adam, Eve und Licht.",
        ],
      },
    ],
    passages: [
      { title: "Der Vorfahr", quote: "Ihr stammt von einem lockern Ältervater, Der so beim Anbeginn der Dinge fiel", comment: "Licht spielt auf den biblischen Adam an. Schon in der ersten Szene geht es also nicht nur um einen Sturz, sondern um Schuld.", page: 2 },
      { title: "Walters Verdacht", quote: "Wenn Ihr selbst Den Krug zerschlagen hättet, könntet Ihr Von Euch ab den Verdacht nicht eifriger Hinwälzen auf den jungen Mann, als jetzt.", comment: "Walter spricht die Wahrheit als bloße Annahme aus. Das ist dramatische Ironie: Das Publikum versteht mehr als er.", page: 21 },
      { title: "Die Spur", quote: "Ein ordentlicher Menschenfuß, Und links unförmig grobhin eingetölpelt Ein ungeheurer klotz'ger Pferdefuß.", comment: "Frau Brigitte beschreibt Adams Klumpfuß und denkt an den Teufel. Der Aberglaube liefert hier, ohne es zu wollen, einen Beweis.", page: 41 },
      { title: "Die Erpressung", quote: "So Schändliches, Ihr Herren, von mir fordernd, Daß es kein Mädchenmund wagt auszusprechen!", comment: "Eve kann die Tat nur andeuten. An dieser Stelle wird aus der Komödie ein Stück über Machtmissbrauch.", page: 47 },
    ],
    questions: [
      { question: "Untersuchen Sie, wie Adam sich durch seine Sprache selbst verrät.", plan: ["Ausreden: Bett, Katze, verbrannte Perücke.", "Doppeldeutige Wörter: Fall, Stein, Anstoß.", "Wirkung: Das Publikum durchschaut ihn früh."] },
      { question: "Erörtern Sie, ob das Ende des Stücks gerecht ist.", plan: ["Gerechte Seiten: Adam verliert sein Amt, das Paar versöhnt sich.", "Offene Fragen: Walter will Adam nicht zur Flucht treiben, Marthe klagt weiter.", "Urteil: Das Amt wird geschützt, der Krug bleibt zerbrochen."] },
      { question: "Interpretieren Sie Eves Verhalten vor Gericht.", plan: ["Sie schützt Ruprecht, weil sie dem falschen Brief glaubt.", "Sie verlangt Vertrauen statt Beweise.", "Sie spricht erst, als Ruprecht verurteilt wird."] },
    ],
  },
  checked: "2027-01-01",
};
