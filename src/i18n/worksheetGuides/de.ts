import type { WorksheetGuides } from './sr';

// Proširen tekst za radne listove (vidi sr.ts). Neki listovi na ovom jeziku imaju zadatke na srpskom;
// to piše u `classroom`, pa kad se crtež prevede, treba ukloniti i tu rečenicu.
export const worksheetGuidesDe: WorksheetGuides = {
  coloringClassroom: {
    learn:
      'Kinder lernen den Ort und die Menschen kennen, die sie in der Schule erwarten: Klassenzimmer, Lehrerin, Tische, Tafel und Globus. Beim Ausmalen können sie in Ruhe erzählen, worauf sie neugierig sind und was ihnen vor dem ersten Schultag Sorgen macht.',
    classroom:
      'Verteilen Sie das Blatt in der Kita oder bei der Schulanmeldung und fragen Sie, was in einem Klassenzimmer wohl passiert. In den ersten Tagen der 1. Klasse dient es als ruhige Aufgabe zum Kennenlernen. Jedes Kind zeigt, wo es gern sitzen und was es zuerst an die Tafel malen würde. Zu Hause passt dazu eine Geschichte von Ihrem eigenen ersten Schultag.',
    talk: [
      'Was wirst du wohl an deinem ersten Schultag machen?',
      'Wozu braucht man einen Globus?',
      'Was soll dir deine Lehrerin beibringen?',
    ],
    links:
      'Vorschule und 1. Klasse: Schulanfang, meine Schule.',
    related: ['coloringProfessions', 'coloringManners', 'testGrade1'],
  },
  coloringSeasons: {
    learn:
      'Auf einem Blatt sind alle vier Jahreszeiten zu sehen, sodass Kinder sie vergleichen können: Blumen, Vögel und Bienen im Frühling, Sonne und Meer im Sommer, Blätter, Eicheln und Kürbisse im Herbst, Schnee und ein Schneemann im Winter. Dazu wählen sie passende Farben.',
    classroom:
      'Fragen Sie vor dem Ausmalen, welche Farben die Kinder in jeder Jahreszeit draußen sehen. Das Blatt eignet sich als Einstieg ins Thema oder als Wiederholung am Ende. Lassen Sie alles benennen, was zu sehen ist, und einer Jahreszeit zuordnen. Fertige Blätter kann man in vier Teile schneiden und in die richtige Reihenfolge bringen.',
    talk: [
      'Welche Jahreszeit haben wir gerade?',
      'Was macht das Eichhörnchen im Herbst?',
      'Welche Jahreszeit magst du am liebsten und warum?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Jahreszeiten und Veränderungen in der Natur.',
    related: ['coloringSpring', 'coloringSummer', 'coloringAutumn', 'coloringWinter', 'timeYear'],
    imageAlt: 'Ausmalbild mit vier Feldern: Frühling mit einem Vogel auf dem Ast, Blumen, Schmetterlingen und Bienen, Sommer mit einer Sonne mit Sonnenbrille und einer Sandburg, Herbst mit Eichhörnchen, Eicheln und Kürbissen sowie Winter mit Schneemann und Schneeflocken',
  },
  coloringSpring: {
    learn:
      'Kinder entdecken Zeichen des Frühlings: blühende Bäume, Blumen, eine Biene, einen Schmetterling und warme Sonne. Sie erfahren, dass Bienen wichtig sind, weil sie Blütenstaub von Blüte zu Blüte tragen, damit Früchte entstehen.',
    classroom:
      'Nutzen Sie das Blatt zu Frühlingsbeginn zusammen mit einem Gang auf den Schulhof, bei dem die Kinder Knospen und Blüten suchen. Fragen Sie zuerst, welche Farben der Frühling mitbringt. Aus den fertigen Bildern wird eine fröhliche Wand. Ältere Kinder schreiben drei Wörter zum Frühling darunter. Zu Hause können Sie gemeinsam einen Samen in einen Topf setzen und täglich nachsehen.',
    talk: [
      'Was passiert im Frühling mit den Bäumen?',
      'Warum sind Bienen wichtig?',
      'Welche Frühlingsblumen kennst du?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Frühling und Pflanzen.',
    related: ['coloringSeasons', 'coloringFlowers', 'coloringInsects', 'coloringBunnies'],
  },
  coloringSummer: {
    learn:
      'Kinder malen einen Tag am Meer aus: eine Sandburg mit Türmen, einen Sonnenschirm, einen Ball und einen kleinen Krebs. Das Bild führt zum Thema Sonnenschutz: Hut, Sonnencreme, Wasser und Schatten am Mittag.',
    classroom:
      'Das Blatt passt in die letzten Schultage, wenn die Klasse eine ruhige Beschäftigung braucht. Lassen Sie die Kinder zuerst erzählen, wo sie im Sommer waren oder gern hinfahren würden. Danach sammeln Sie gemeinsam, was zum Schutz vor der Sonne in die Tasche gehört. Auch auf Reisen ist das Blatt praktisch, und am Strand lassen sich die Dinge vom Bild wiederfinden.',
    talk: [
      'Wie schützen wir uns vor der Sonne?',
      'Was würdest du aus Sand bauen?',
      'Wo lebt ein Krebs?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Sommer und Gesundheit.',
    related: ['coloringSummerDays', 'coloringSeasons', 'coloringUnderwater'],
  },
  coloringAutumn: {
    learn:
      'Kinder lernen den Herbstwald kennen: einen Igel mit Apfel, ein Eichhörnchen, das Eicheln sammelt, eine Eule auf dem Ast und fallende Blätter. Sie erfahren, dass Tiere sich auf den Winter vorbereiten und ein Blatt viele Farbtöne haben kann.',
    classroom:
      'Bringen Sie einige echte Blätter mit und vergleichen Sie die Farben mit den Stiften. Ein einzelnes Blatt mit zwei oder drei Tönen auszumalen, ist eine gute Übung. Sprechen Sie anschließend darüber, wie Igel und Eichhörnchen sich auf den Winter vorbereiten. Zu Hause können Sie im Park Blätter sammeln und in einem dicken Buch pressen.',
    talk: [
      'Warum sammelt das Eichhörnchen Eicheln?',
      'Welche Farben haben die Blätter im Herbst?',
      'Was macht der Igel im Winter?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Herbst und Waldtiere.',
    related: ['coloringLeaves', 'coloringForestAnimals', 'coloringSeasons'],
  },
  coloringWinter: {
    learn:
      'Kinder malen einen Schneemann mit Hut und Schal, einen Schlitten, Tannen und Schneeflocken aus. Sie sprechen darüber, was man bei Kälte anzieht und welche Spiele es nur im Winter gibt.',
    classroom:
      'Das Blatt passt in den Dezember und in die letzten Tage vor den Ferien. Lassen Sie die Kinder aufzählen, was sie bei Schnee anziehen. Wenn es schneit, betrachten Sie draußen Flocken auf einem dunklen Ärmel. Das Bild ist auch der erste Tag im Paket für die Winterferien. Zu Hause wählt Ihr Kind seine Kleidung selbst, und Sie prüfen nur Mütze, Schal und Handschuhe.',
    talk: [
      'Was ziehst du an, wenn es draußen kalt ist?',
      'Was spielst du im Winter am liebsten?',
      'Wie sieht eine Schneeflocke von Nahem aus?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Winter.',
    related: ['winterBreakPack', 'coloringSeasons', 'coloringWeather'],
  },
  coloringAnimals: {
    learn:
      'Kinder lernen Tiere vom Bauernhof kennen: Kuh, Schaf, Hündchen und Hahn. Sie benennen sie, machen ihre Laute nach und erfahren, was jedes Tier für uns tut, von Milch und Wolle bis zu Gesellschaft und Wachsamkeit.',
    classroom:
      'Beginnen Sie mit einem Lautspiel: Sie nennen das Tier, die Kinder antworten mit seinem Laut. Den Jüngsten genügt das Benennen, Ältere sortieren mit dem Safari-Blatt nach Bauernhoftieren und Wildtieren. Kinder, die mit Tieren leben, haben oft die besten Geschichten. Zu Hause passt ein Bilderbuch über den Bauernhof oder ein Ausflug dorthin.',
    talk: [
      'Was gibt uns die Kuh?',
      'Wie macht der Hahn?',
      'Welche Bauernhoftiere hast du schon in echt gesehen?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Bauernhoftiere.',
    related: ['coloringPets', 'coloringSafari', 'testNatureSociety'],
  },
  coloringSafari: {
    learn:
      'Kinder lernen Tiere der afrikanischen Savanne kennen: einen Löwen mit Mähne, eine Giraffe und einen Affen im Baum. Sie erfahren, was Wildtiere von Bauernhoftieren unterscheidet.',
    classroom:
      'Zeigen Sie zuerst Afrika auf der Karte oder dem Globus. Fragen Sie, welche Körperteile nur diese Tiere haben: Mähne, Rüssel, sehr langer Hals. Legen Sie das Blatt danach neben das Bauernhofbild und lassen Sie die Tiere in zwei Gruppen sortieren. Ältere Kinder schreiben zu jedem Tier einen Satz. Zu Hause können Sie einen kurzen Tierfilm über die Savanne ansehen und die Tiere wiederfinden.',
    talk: [
      'Warum hat die Giraffe einen langen Hals?',
      'Wo leben Löwen und Giraffen?',
      'Was unterscheidet Wildtiere von Bauernhoftieren?',
    ],
    links:
      'Sachunterricht, 1.–2. Klasse: Wildtiere und Bauernhoftiere.',
    related: ['coloringWildAnimals', 'coloringJungle', 'coloringAnimals'],
  },
  coloringPets: {
    learn:
      'Kinder malen ein Kätzchen mit Wollknäuel, einen Hund mit Knochen und einen Goldfisch im Glas aus. Sie sprechen darüber, was ein Haustier jeden Tag braucht: Futter, Wasser, einen sauberen Platz und Zuwendung.',
    classroom:
      'Fragen Sie, wer ein Haustier hat und wie es versorgt wird. Schreiben Sie nach dem Ausmalen eine gemeinsame Liste „Was ein Haustier braucht“. Kinder ohne Haustier erzählen, welches sie gern hätten und warum. Das Blatt ist ein guter Anlass, über Verantwortung zu sprechen: Ein Tier ist kein Spielzeug. Zu Hause kann ein Kind eine kleine tägliche Aufgabe übernehmen, etwa Wasser nachfüllen.',
    talk: [
      'Was braucht ein Hund jeden Tag?',
      'Wie kümmert man sich um einen Goldfisch?',
      'Welches Haustier hättest du gern?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Tiere und Fürsorge.',
    related: ['coloringPuppies', 'coloringAnimals', 'coloringBunnies'],
  },
  coloringUnderwater: {
    learn:
      'Kinder entdecken das Leben im Meer: Delfin, Meeresschildkröte, Krake, Seesterne und Muscheln. Das Blatt hat mehr kleine Details als andere und übt daher Geduld und Ausmalen innerhalb der Linien.',
    classroom:
      'Es eignet sich für Kinder, die schon sicher ausmalen, etwa ab fünf Jahren. Fragen Sie, wie viele Arme ein Krake hat, und zählen Sie gemeinsam nach. Lässt die Geduld nach, reicht heute ein Tier und morgen der Rest. Das Bild führt auch zu der Frage, wie wir Plastik aus dem Meer fernhalten. Zu Hause können Sie dieselben Tiere in einem Buch suchen.',
    talk: [
      'Wie viele Arme hat ein Krake?',
      'Was trägt die Schildkröte auf dem Rücken?',
      'Wie können wir das Meer sauber halten?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Leben im Wasser.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringRecycle'],
  },
  coloringSubmarine: {
    learn:
      'Ein U-Boot am Meeresgrund, eine alte Schatztruhe und neugierige Fische regen die Fantasie an. Beim Ausmalen erfinden Kinder eine Geschichte: Was ist in der Truhe, wer hat sie zurückgelassen, und wohin fährt das U-Boot?',
    classroom:
      'Bitten Sie nach dem Ausmalen um eine kurze Geschichte in drei Sätzen: Anfang, was geschah, Ende. Vorschulkinder erzählen sie einfach mündlich. Das Blatt führt auch dazu, wie Menschen das Meer erforschen und warum ein U-Boot tauchen kann. Zu Hause erzählt Ihr Kind die Geschichte vor dem Einschlafen, und Sie schreiben sie auf die Rückseite.',
    talk: [
      'Was ist wohl in der Truhe?',
      'Wer steuert das U-Boot?',
      'Wohin würdest du mit einem U-Boot fahren?',
    ],
    links:
      'Deutsch (Erzählen) und Sachunterricht, Vorschule bis 2. Klasse.',
    related: ['coloringPirates', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringVehicles: {
    learn:
      'Kinder lernen Fahrzeuge an Land, auf dem Wasser und in der Luft kennen: Zug, Auto, Segelboot und Flugzeug. Sie ordnen sie danach, wo sie unterwegs sind, und lernen Wörter wie Schienen, Segel und Pilotin.',
    classroom:
      'Zeichnen Sie drei Felder an die Tafel: Land, Wasser, Luft. Nach dem Ausmalen ordnen die Kinder die Fahrzeuge zu und ergänzen weitere. Fragen Sie, wie heute alle zur Schule gekommen sind. Das Blatt passt gut zum Ampelbild. Bei einem Spaziergang können Sie Busse und Autos zählen und nach Fahrzeugen auf Schienen suchen.',
    talk: [
      'Welche Fahrzeuge fahren auf dem Wasser?',
      'Womit bist du schon gereist?',
      'Worauf fährt der Zug?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Verkehrsmittel.',
    related: ['coloringTraffic', 'coloringCars', 'coloringConstruction'],
  },
  coloringConstruction: {
    learn:
      'Kinder malen große Baumaschinen aus: einen Bagger, einen Kipplaster und einen hohen Kran. Sie lernen, wozu jede Maschine dient, und erfahren Wörter für Dinge, die sie auf der Straße sehen.',
    classroom:
      'Kinder, die Maschinen lieben, erzählen gern. Lassen Sie sie erklären, was Bagger und Kran tun. Ist eine Baustelle in der Nähe, beobachten Sie sie aus sicherer Entfernung und sprechen darüber, warum man dort nicht spielt. Ältere Kinder ordnen die Maschinen nach ihrem Einsatz beim Hausbau. Zu Hause entsteht aus Bausteinen oder Kartons eine eigene Baustelle.',
    talk: [
      'Was macht ein Bagger?',
      'Was transportiert ein Kipplaster?',
      'Was würdest du mit einem Kran bauen?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Berufe und Maschinen.',
    related: ['coloringCars', 'coloringTools', 'coloringVehicles'],
  },
  coloringDino: {
    learn:
      'Kinder malen einen Langhalsdinosaurier, einen Triceratops und ein schlüpfendes Dinobaby aus. Sie erfahren, dass Dinosaurier lange vor den Menschen lebten und wir durch gefundene Knochen und Spuren von ihnen wissen.',
    classroom:
      'Kleine Kinder kennen oft erstaunlich viele Dinosauriernamen, also dürfen sie die Fachleute sein. Sprechen Sie danach darüber, woher wir wissen, dass es Dinosaurier gab. Wie könnte das Baby heißen, und wie sah sein Ei aus? Ältere Kinder schreiben einen Satz über ihren Lieblingsdinosaurier. Zu Hause lohnt sich ein Buch aus der Bücherei oder ein Museumsbesuch.',
    talk: [
      'Woher wissen wir, dass es Dinosaurier gab?',
      'Was frisst ein Langhalsdinosaurier?',
      'Welcher Dinosaurier gefällt dir am besten?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Vergangenheit und Lebewesen.',
    related: ['coloringWildAnimals', 'coloringCastle', 'coloringSpace'],
  },
  coloringCastle: {
    learn:
      'Ein Schloss mit Türmen und Fahnen, ein fröhlicher Drache und ein Regenbogen führen ins Märchenland. Kinder erzählen bekannte Märchen nach oder erfinden eigene und üben, Figuren und Orte zu beschreiben.',
    classroom:
      'Nutzen Sie das Blatt nach dem Vorlesen eines Märchens. Fragen Sie, wer im Schloss wohnen könnte und warum dieser Drache fröhlich statt gefährlich aussieht. Erfinden Sie gemeinsam ein Märchen mit Schloss, Drache und Regenbogen. Kinder, die schon schreiben, notieren den ersten Satz: „Es war einmal …“ Zu Hause lesen Sie abends ein Märchen, und Ihr Kind erzählt es am nächsten Tag beim Ausmalen nach.',
    talk: [
      'Wer wohnt in diesem Schloss?',
      'Warum ist der Drache fröhlich?',
      'Wie würde der Drache in deinem Märchen heißen?',
    ],
    links:
      'Deutsch, Vorschule bis 2. Klasse: Märchen und Erzählen.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringDino'],
  },
  coloringSpace: {
    learn:
      'Kinder malen einen schwebenden Astronauten, eine Rakete, Planeten mit Ringen und einen freundlichen Außerirdischen aus. Das Bild weckt erste Fragen: Was sind Planeten, warum schwebt man im All, wie fliegt eine Rakete?',
    classroom:
      'Fragen Sie, was die Kinder schon über das Weltall wissen, und notieren Sie ihre Fragen. Suchen Sie nach dem Ausmalen zwei oder drei Antworten in einem Buch. Den Planeten mit Ringen können Sie als Saturn auf einem Bild des Sonnensystems zeigen. An einem klaren Abend betrachten Sie zu Hause gemeinsam den Himmel, und Ihr Kind malt, was es gesehen hat.',
    talk: [
      'Warum schwebt der Astronaut?',
      'Wie heißt der Planet, auf dem wir leben?',
      'Was würdest du ins Weltall mitnehmen?',
    ],
    links:
      'Sachunterricht, Vorschule bis 3. Klasse: Erde und Weltall.',
    related: ['coloringRobot', 'coloringEarth', 'coloringScenes'],
  },
  coloringProfessions: {
    learn:
      'Kinder lernen drei Berufe kennen: Feuerwehr mit Schlauch, Medizin mit Stethoskop und Küche mit Kochmütze. Sie erfahren, was jemand in diesem Beruf tut, was er dafür braucht und wie er anderen hilft.',
    classroom:
      'Nach dem Ausmalen erzählen die Kinder, was die Erwachsenen in ihrer Familie arbeiten. Spielen Sie Berufe raten: Ein Kind macht eine Tätigkeit vor, die anderen raten. Ältere Kinder zeichnen sich selbst im Wunschberuf. Wenn möglich, laden Sie ein Elternteil ein, kurz von der Arbeit zu berichten. Zu Hause erzählen Sie, was Sie tagsüber tun und was Sie dafür brauchen.',
    talk: [
      'Was macht die Feuerwehr?',
      'Wozu dient ein Stethoskop?',
      'Was möchtest du einmal werden?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Berufe.',
    related: ['coloringClassroom', 'coloringTools', 'coloringCars'],
  },
  coloringSports: {
    learn:
      'Kinder malen ein Mädchen auf dem Fahrrad, einen Jungen mit Fußball, ein Springseil und einen Pokal aus. Sie sprechen über Lieblingssportarten, über Bewegung als Teil eines gesunden Lebens und über faires Gewinnen und Verlieren.',
    classroom:
      'Das Blatt passt nach dem Sportunterricht oder als Einstieg in ein Gesundheitsthema. Die Kinder sagen, welchen Sport sie treiben oder ausprobieren möchten. Sprechen Sie über Fairness und darüber, wie man der anderen Mannschaft gratuliert. Ältere Kinder befragen die Klasse und zeichnen ein Diagramm der Lieblingssportarten. Zu Hause wählen Sie gemeinsam eine Aktivität fürs Wochenende.',
    talk: [
      'Welchen Sport magst du?',
      'Warum ist Bewegung gesund?',
      'Wie verhältst du dich, wenn du verlierst?',
    ],
    links:
      'Sport und Sachunterricht, Vorschule bis 2. Klasse: Sport und Gesundheit.',
    related: ['coloringBasketball', 'coloringBicycle', 'coloringFood'],
  },
  coloringMusic: {
    learn:
      'Kinder lernen Gitarre, Klavier und Trommel kennen, dazu schwebende Noten. Sie benennen die Instrumente, zeigen, wie man sie spielt, und lernen, sie am Klang zu unterscheiden.',
    classroom:
      'Spielen Sie von jedem Instrument eine kurze Aufnahme vor, lassen Sie raten und das Spielen pantomimisch zeigen. Das Blatt passt zum Musikunterricht und zur Vorbereitung einer Aufführung. Wer ein Instrument spielt, bringt es vielleicht mit. Zu Hause entstehen Instrumente aus Alltagsdingen: Der Topf wird zur Trommel, eine Schachtel mit Gummibändern zur Gitarre.',
    talk: [
      'Welches Instrument spielt man mit einem Bogen?',
      'Welches Instrument hat Tasten?',
      'Welches würdest du gern spielen?',
    ],
    links:
      'Musik, Vorschule bis 2. Klasse: Instrumente.',
    related: ['coloringCircus', 'coloringFair', 'coloringSports'],
  },
  coloringBakery: {
    learn:
      'Eine Torte mit Kerzen, ein Donut mit Streuseln und ein Cupcake machen das Blatt zum Festtagsbild. Kinder wählen eigene Farben, lernen Wörter für Süßes und üben beim Zählen der Kerzen und Verzierungen.',
    classroom:
      'Heben Sie das Blatt für Geburtstage auf: Das Geburtstagskind bekommt eines, die anderen malen ihres als Glückwunsch aus. Fragen Sie, wie viele Kerzen auf die nächste Torte kommen. Zusammen mit dem Blatt über gesundes Essen lässt sich besprechen, wann wir Süßes essen. Zu Hause darf Ihr Kind beim Backen helfen: abmessen, Eier zählen und verzieren.',
    talk: [
      'Wie viele Kerzen kommen auf deine nächste Torte?',
      'Welchen Kuchen magst du am liebsten?',
      'Wann essen wir Süßes?',
    ],
    links:
      'Vorschule und 1. Klasse: Feste, Zählen und gesunde Ernährung.',
    related: ['coloringFood', 'coloringPizza', 'coloringFamily'],
  },
  coloringLatin: {
    learn:
      'Kinder malen große hohle Groß- und Kleinbuchstaben mit einem Bild aus, fahren dann graue Buchstaben nach und schreiben selbst. So verbinden sie Form und Laut. Das Heft folgt dem serbischen lateinischen Alphabet, enthält also auch Č, Ć, Dž und Đ, und die Wörter zu den Bildern sind serbisch.',
    classroom:
      'Nehmen Sie ein oder zwei Buchstaben am Tag statt des ganzen Hefts. Familien, die Serbisch, Bosnisch oder Kroatisch pflegen, sprechen zuerst das Wort zum Bild und betonen den Anlaut. Im Deutschunterricht nutzen Sie die Buchstabenformen und suchen ein deutsches Wort mit demselben Anfang. Ausgeschnittene Buchstaben ergeben ein Alphabet für die Wand.',
    talk: [
      'Welches Wort beginnt mit diesem Buchstaben?',
      'Wie unterscheiden sich der kleine und der große Buchstabe?',
      'Mit welchem Buchstaben beginnt dein Name?',
    ],
    links:
      'Erstes Lesen und Schreiben, Vorschule und 1. Klasse.',
    related: ['latin', 'initialLetterLatin', 'letterMatchLatin'],
  },
  colorByNumber: {
    learn:
      'Kinder lesen die Zahl in jedem Feld, suchen in der Legende die Farbe und malen das Feld aus. Sie erkennen die Zahlen von 1 bis 6, folgen einer Regel und arbeiten genau. Das fertige Bild ist die Belohnung.',
    classroom:
      'Prüfen Sie zuerst, ob die Kinder die Zahlen der Legende kennen und alle Farben haben. Jüngeren hilft es, eine Farbe nach der anderen zu nehmen: erst alle Felder mit 1, dann alle mit 2. Ältere zeichnen selbst ein einfaches Bild, teilen es in Felder und geben es weiter. Zu Hause prüfen Sie gemeinsam die Zahl, bevor eine neue Farbe beginnt.',
    talk: [
      'Welche Farbe gehört zur 4?',
      'Was ist dir beim Ausmalen aufgefallen?',
      'Wie würdest du selbst ein Bild zum Malen nach Zahlen machen?',
    ],
    links:
      'Mathematik und Kunst, Vorschule und 1. Klasse: Zahlen bis 6.',
    related: ['colors', 'count', 'coloringNumbers'],
  },
  coloringScenes: {
    learn:
      'Ein großes Ausmalbild mit mehreren Szenen: Tiere in der Natur, eine Rakete zwischen Planeten und das Leben im Meer. Es eignet sich für längere ruhige Zeiten, wenn ein Kind mehr als ein Bild ausmalen und davon erzählen möchte.',
    classroom:
      'Gut geeignet für die Nachmittagsbetreuung, Regentage oder Reisen. Eine Szene pro Tag genügt. Fragen Sie jeweils, was gerade passiert, und lassen Sie einen Titel erfinden. Ältere Kinder schreiben drei Sätze zur Lieblingsszene. Zu Hause stellt Ihr Kind abends die Szene des Tages vor. Die Reihenfolge ist frei.',
    talk: [
      'Welche Szene gefällt dir am besten?',
      'Was passiert auf dem Meeresbild?',
      'Welchen Titel würdest du dem Bild geben?',
    ],
    links:
      'Vorschule und 1. Klasse: Kunst und Erzählen zu Bildern.',
    related: ['coloringSpace', 'coloringUnderwater', 'coloringAnimals'],
  },
  coloringHandWash: {
    learn:
      'Kinder lernen das Händewaschen in vier Schritten: nass machen, einseifen, reiben, abspülen und abtrocknen. Durch Ausmalen und Nacherzählen merken sie sich die Schritte leichter als nur durch Zuhören. Sie lernen auch, wann es nötig ist: vor dem Essen, nach dem Spielen draußen und nach der Toilette.',
    classroom:
      'Das Blatt passt an den Schuljahresanfang oder nach einer Erkältungswelle. Sehen Sie sich zuerst gemeinsam die Bilder an und sprechen Sie die Schritte der Reihe nach. Nach dem Ausmalen zeigt ein Kind sie am Waschbecken, die anderen prüfen die Reihenfolge. Das fertige Blatt kann neben dem Waschbecken hängen, in der Schule wie zu Hause.',
    talk: [
      'Wann musst du dir die Hände waschen?',
      'Warum ist Seife wichtig?',
      'Wie lange soll man die Hände reiben?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Gesundheit und Hygiene.',
    related: ['coloringFood', 'coloringManners', 'timeRoutine'],
  },
  coloringTraffic: {
    learn:
      'Kinder malen die Ampel in der richtigen Reihenfolge aus: oben Rot, in der Mitte Gelb, unten Grün. Sie lernen, dass man die Straße nur am Übergang und nur bei Grün überquert, die ersten Regeln für den Schulweg.',
    classroom:
      'Fragen Sie, wie die Kinder zur Schule kommen und welche Schilder sie unterwegs sehen. Danach spielen Sie das Ampelspiel: Bei Rot bleiben alle stehen, bei Grün gehen sie. Am besten folgt ein Gang zum nächsten Übergang, bei dem alle nach links und rechts schauen. Auf dem gemeinsamen Weg bleiben Sie an der Ampel stehen und fragen Ihr Kind, was jetzt zu tun ist.',
    talk: [
      'Was tun wir, wenn die Ampel rot ist?',
      'Wo überqueren wir die Straße?',
      'Wie kommst du zur Schule?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Verkehr und Sicherheit.',
    related: ['coloringVehicles', 'coloringCars', 'coloringBicycle'],
  },
  coloringFood: {
    learn:
      'Auf dem großen Teller liegt Essen, das jeden Tag Kraft gibt, im unteren Feld Süßes, das es nur manchmal gibt. Kinder lernen den Unterschied zwischen Alltagsessen und Naschereien, ohne Verbote und schlechtes Gewissen.',
    classroom:
      'Fragen Sie zuerst, was es zum Frühstück gab. Danach gestalten Sie ein Plakat „Unser gesunder Teller“ aus Zeichnungen oder ausgeschnittenen Bildern. Wählt ein Kind etwas Süßes, ist das kein Fehler, sondern ein Anlass zu besprechen, wann wir es essen. Wer früher fertig ist, zeichnet seinen liebsten gesunden Snack auf die Rückseite.',
    talk: [
      'Was hast du heute gefrühstückt?',
      'Welches Obst und Gemüse magst du am liebsten?',
      'Wann essen wir Süßes?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: gesunde Ernährung.',
    related: ['coloringFruitVeg', 'coloringHandWash', 'mathWordProblems'],
  },
  coloringRecycle: {
    learn:
      'Kinder verbinden Gegenstände mit der passenden Tonne und malen die Tonnen aus: Blau für Papier, Gelb für Plastik, Grün für Glas. Sie lernen, dass Mülltrennung ein Weg ist, die Natur zu schützen.',
    classroom:
      'Bringen Sie saubere Gegenstände mit, etwa eine Zeitung, eine Plastikflasche und ein Glas, und lassen Sie raten, wohin sie gehören. Legen Sie danach fest, wo im Klassenzimmer die Papierkiste steht. Das Blatt passt zum Tag der Erde. Die Farben der Tonnen sind nicht überall gleich, prüfen Sie sie also gemeinsam. Schnelle Kinder zeichnen zu jeder Tonne noch etwas dazu.',
    talk: [
      'In welche Tonne kommt ein altes Heft?',
      'Warum trennen wir Müll?',
      'Was kannst du wiederverwenden, statt es wegzuwerfen?',
    ],
    links:
      'Sachunterricht, Vorschule bis 3. Klasse: Umweltschutz.',
    related: ['coloringEarth', 'testNatureSociety', 'mathWordProblems'],
  },
  coloringFeelings: {
    learn:
      'Kinder erkennen und benennen sechs Gefühle: Freude, Trauer, Wut, Angst, Überraschung und Ruhe. In den großen Kreis zeichnen sie, wie sie sich gerade fühlen, und lernen, dass jedes Gefühl erlaubt ist und man darüber sprechen kann.',
    classroom:
      'Am besten eignet sich der Morgenkreis. Zuerst zeigen die Kinder ein Gefühl mit dem Gesicht, die anderen raten. Den Kreis „Heute fühle ich mich“ muss niemand herzeigen, das entscheidet jedes Kind selbst. Das Zeichnen schult auch die Beobachtung: Was machen die Augenbrauen, wenn wir wütend sind? Zu Hause hilft das Blatt, wenn ein Kind schwer sagen kann, was es bedrückt.',
    talk: [
      'Wann warst du zuletzt richtig froh?',
      'Was hilft dir, wenn du wütend bist?',
      'Woran merkst du, dass ein Freund traurig ist?',
    ],
    links:
      'Soziales Lernen, Vorschule bis 2. Klasse: Gefühle und Miteinander.',
    related: ['coloringManners', 'coloringFamily'],
  },
  coloringCircus: {
    learn:
      'Kinder malen ein gestreiftes Zelt, einen kleinen Elefanten auf dem Ball, einen Hasen im Zauberhut und einen Clown mit Ballons aus. Die vielen Details üben Geduld und Genauigkeit, und es gibt Ballons und Fähnchen zu zählen.',
    classroom:
      'Fragen Sie, wer schon im Zirkus oder bei einer Vorstellung war und was dort zu sehen war. Danach zählen alle gemeinsam Ballons und Fähnchen. Die Kinder wählen eine Rolle aus dem Bild und spielen sie vor. Jüngeren reicht eine Figur pro Tag. Zu Hause wird aus einem Karton ein Zirkuszelt, und die Spielzeuge geben eine kleine Vorstellung.',
    talk: [
      'Was macht ein Clown?',
      'Wie viele Ballons hält der Clown?',
      'Was würdest du in einer Vorstellung zeigen?',
    ],
    links:
      'Vorschule bis 2. Klasse: Kunst, Erzählen und Zählen.',
    related: ['coloringFair', 'coloringMusic', 'coloringBakery'],
  },
  coloringJungle: {
    learn:
      'Ein tropischer Regenwald mit Tukan, buntem Ara, Orchideen, Lianen und Schmetterling. Kinder entdecken einen warmen, feuchten Wald weit weg und Tiere in leuchtenden Farben.',
    classroom:
      'Zeigen Sie auf dem Globus, wo Regenwälder wachsen, und fragen Sie, warum Papageien so bunt sein könnten. Beim Ara sind alle Farben erlaubt, beim Tukan hilft ein echtes Foto. Vergleichen Sie das Blatt mit dem Safari-Bild: Was unterscheidet Savanne und Regenwald? Zu Hause erfinden Sie gemeinsam ein Regenwaldtier, geben ihm einen Namen und überlegen, wo es lebt und was es frisst.',
    talk: [
      'Wie ist das Wetter im Regenwald?',
      'Wozu braucht der Tukan seinen großen Schnabel?',
      'Was ist im Regenwald anders als in unserem Wald?',
    ],
    links:
      'Sachunterricht, 1.–3. Klasse: Pflanzen und Tiere der Welt.',
    related: ['coloringSafari', 'coloringWildAnimals', 'coloringInsects'],
  },
  coloringRobot: {
    learn:
      'Kinder malen einen Retro-Roboter mit Antenne und Bildschirm, eine kleine Drohne, Sterne und den Saturn aus. Der Roboter besteht aus Rechtecken und Kreisen, sodass Kinder nebenbei Formen erkennen und kleine Felder sauber ausmalen.',
    classroom:
      'Zählen Sie gemeinsam die Kreise und Rechtecke. Dann überlegt jedes Kind, was sein Roboter kann und wie er heißt. Sprechen Sie darüber, was Maschinen und Roboter sind und wie sie uns helfen. Ältere Kinder zeichnen einen eigenen Roboter aus geometrischen Formen. Zu Hause entsteht einer aus Schachteln und Deckeln, der danach gezeichnet wird.',
    talk: [
      'Was würde dein Roboter tun?',
      'Welche Formen siehst du am Roboter?',
      'Wo werden heute Roboter eingesetzt?',
    ],
    links:
      'Mathematik (Formen) und Technik, Vorschule bis 2. Klasse.',
    related: ['coloringSpace', 'shapes', 'mathGeometry'],
  },
  coloringGarden: {
    learn:
      'Kinder malen eine Vogelscheuche mit Strohhut, ein Beet mit Karotten und Kürbis, eine Sonnenblume und eine Gießkanne aus. Sie lernen, was im Garten wächst, was Pflanzen brauchen und wozu die Vogelscheuche dient.',
    classroom:
      'Pflanzen Sie mit den Kindern eine Erbse oder Bohne in einen Becher und beobachten Sie sie einige Wochen. Was braucht eine Pflanze? Wasser, Licht, Erde. Das Blatt passt in den Frühling, wenn gepflanzt wird, und in den Herbst, wenn geerntet wird. Die Kinder nennen Gemüse, das sie essen, und sagen, was unter der Erde wächst. Zu Hause hilft Ihr Kind beim Gießen, Säen oder Ernten.',
    talk: [
      'Was braucht eine Pflanze zum Wachsen?',
      'Warum steht im Garten eine Vogelscheuche?',
      'Welches Gemüse wächst unter der Erde?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Pflanzen und Gemüse.',
    related: ['coloringFruitVeg', 'coloringFlowers', 'coloringSpring'],
  },
  coloringPirates: {
    learn:
      'Ein Abenteuer auf See: ein Segelschiff, eine einsame Insel mit Palme, Möwen und eine offene Schatztruhe. Das Blatt regt zum Erzählen an und bringt Wörter rund um Meer und Segeln mit.',
    classroom:
      'Nach dem Ausmalen erfinden die Kinder zu zweit die Geschichte der Fahrt zur Insel. Jüngere sagen nur, wer an Bord ist und was gefunden wird. Ältere zeichnen eine Schatzkarte mit Pfeilen und Himmelsrichtungen. Mit dem U-Boot-Bild wird daraus eine lange Meeresgeschichte. Zu Hause verstecken Sie einen „Schatz“ und zeichnen eine einfache Karte dazu.',
    talk: [
      'Wohin segelt das Schiff?',
      'Was ist in der Schatztruhe?',
      'Wie würdest du eine Schatzkarte zeichnen?',
    ],
    links:
      'Deutsch (Erzählen) und Orientierung im Raum, Vorschule bis 3. Klasse.',
    related: ['coloringSubmarine', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringFair: {
    learn:
      'Ein Vergnügungspark mit Riesenrad, Pferdekarussell und einem Wagen mit Ballons. Die feineren Details üben Stiftführung und Farbwahl, und das Bild lädt zum Gespräch über Spielen und Freundschaft ein.',
    classroom:
      'Lassen Sie die Kinder erzählen, wo sie schon Karussell gefahren sind. Danach zählen Sie die Gondeln des Riesenrads und die Pferde. Wird ein Kind müde, ist heute das Riesenrad dran und morgen das Karussell. Ältere schreiben auf, was sie zuerst ausprobieren würden. Zu Hause entwirft Ihr Kind ein eigenes Fahrgeschäft und gibt dem Park einen Namen.',
    talk: [
      'Womit würdest du zuerst fahren?',
      'Wie viele Gondeln hat das Riesenrad?',
      'Wie verhalten wir uns in der Warteschlange?',
    ],
    links:
      'Vorschule bis 2. Klasse: Kunst, Zählen und Erzählen.',
    related: ['coloringCircus', 'coloringMusic', 'coloringBakery'],
  },
  timeDayParts: {
    learn:
      'Kinder verbinden Morgen, Mittag, Abend und Nacht mit dem, was sie dann tun, und lernen Wörter für Zeitangaben. Sie achten darauf, wo die Sonne morgens und mittags steht und was sich ändert, wenn der Mond aufgeht.',
    classroom:
      'Vor dem Ausmalen erzählen die Kinder, was sie heute Morgen getan haben und abends tun werden. Daraus kann eine Kette werden: Alle zeichnen eigene Tätigkeiten und ordnen sie vom Morgen bis zur Nacht. Das Blatt ist ein guter Schritt vor dem Lernen der Uhr. Mit Kindern, die noch Deutsch lernen, zeigen Sie auf die Bilder und wiederholen gemeinsam die vier Wörter.',
    talk: [
      'Was machst du morgens vor der Schule?',
      'Wo steht die Sonne am Mittag?',
      'Was machen Tiere in der Nacht?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Tageszeiten.',
    related: ['timeRoutine', 'timeSequence', 'timeClock', 'timeWeek'],
  },
  timeSequence: {
    learn:
      'Kinder betrachten die Bilder einer Reihe und nummerieren sie von 1 bis 4: Was geschah zuerst, was danach? Sie entwickeln ein Gefühl für Zeit, Ursache und Wirkung und bereiten sich auf das Nacherzählen vor.',
    classroom:
      'Lösen Sie die erste Reihe gemeinsam und laut: „Zuerst … dann … am Ende …“ Die übrigen Reihen schaffen die Kinder allein und malen die Bilder aus. Danach erzählt jedes Kind eine Reihe in ganzen Sätzen. Die Bilder lassen sich auch ausschneiden und auf dem Tisch ordnen. Zu Hause bringt Ihr Kind Fotos eines Ausflugs in die richtige Reihenfolge und erzählt dazu.',
    talk: [
      'Was ist zuerst passiert?',
      'Was könnte nach dem letzten Bild passieren?',
      'Was machst du als Erstes, wenn du aufstehst?',
    ],
    links:
      'Deutsch und Sachunterricht, Vorschule und 1. Klasse: Reihenfolge von Ereignissen.',
    related: ['timeRoutine', 'timeDayParts', 'timeWeek'],
  },
  timeClock: {
    learn:
      'Die erste Begegnung mit der Uhr: Kinder unterscheiden den kurzen Stundenzeiger vom langen Minutenzeiger, schreiben Uhrzeiten auf und zeichnen Zeiger ein. Sie lernen, dass die Uhr 12 Zahlen hat und die Zeiger immer in dieselbe Richtung laufen.',
    classroom:
      'Basteln Sie zuerst eine Uhr aus einem Pappteller mit zwei unterschiedlich langen Zeigern. Die Kinder stellen ein, wann sie zur Schule gehen, zu Mittag essen und schlafen. Auf dem Blatt malen sie erst die große Uhr aus und schreiben dann die Zeiten auf. Die zweite Seite mit dem Einzeichnen der Zeiger kommt am besten am nächsten Tag.',
    talk: [
      'Welcher Zeiger zeigt die Stunden?',
      'Wie spät ist es, wenn der kurze Zeiger auf 3 und der lange auf 12 steht?',
      'Wo habt ihr zu Hause eine Uhr mit Zeigern?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Uhrzeit.',
    related: ['timeClockRead', 'timeClockMath', 'timeDayParts'],
  },
  timeRoutine: {
    learn:
      'Kinder malen ihren Tag vom Aufwachen bis zum Schlafengehen aus und zeichnen neben jedem Bild die Uhrzeiger ein. Sie verbinden Uhrzeiten mit echten Momenten und sehen, dass der Tag eine feste Ordnung hat.',
    classroom:
      'Lassen Sie die Kinder zuerst den gestrigen Tag der Reihe nach erzählen. Wer die Uhr noch nicht kennt, malt aus und zeichnet die Zeiger mit Hilfe. Vergleichen Sie: Wer steht früher auf, wer geht früher ins Bett? Zu Hause kann das Blatt als Tagesplan am Kühlschrank hängen, mit einem Magneten zum Weiterschieben. Sprechen Sie auch darüber, warum eine feste Schlafenszeit guttut.',
    talk: [
      'Um wie viel Uhr wachst du auf?',
      'Was machst du nach dem Mittagessen?',
      'Warum ist genug Schlaf wichtig?',
    ],
    links:
      'Mathematik und Sachunterricht, Vorschule und 1. Klasse: Tagesablauf und Uhr.',
    related: ['timeDayParts', 'timeClock', 'timeSequence'],
  },
  timeWeek: {
    learn:
      'Kinder lernen die Wochentage der Reihe nach auf einer Raupe und malen Schultage in einer, das Wochenende in einer anderen Farbe aus. Sie ergänzen gestern, heute und morgen und zeichnen oder schreiben, was sie an jedem Tag tun.',
    classroom:
      'Sagen Sie jeden Morgen, welcher Tag heute ist und welcher gestern war. Die Raupe kann an der Wand hängen, und eine Wäscheklammer wandert täglich weiter. Kinder, die noch nicht schreiben, zeichnen ihre Tätigkeiten. Als Spiel sagen Sie die Tage auf und halten inne: Wer kennt den nächsten? Wer schon liest, liest vor, die anderen sprechen nach.',
    talk: [
      'Welcher Tag ist heute, und welcher ist morgen?',
      'Welchen Tag magst du am liebsten und warum?',
      'An wie vielen Tagen gehst du zur Schule?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Wochentage.',
    related: ['timeDaysOrder', 'timeCalendar', 'timeDayParts'],
  },
  timeYear: {
    learn:
      'Kinder malen die Monate nach Jahreszeiten aus: Winter blau, Frühling grün, Sommer gelb, Herbst orange. Sie finden ihren Geburtstagsmonat und ergänzen einen Satz. So lernen sie die Reihenfolge der Monate und ihre Jahreszeiten.',
    classroom:
      'Sprechen Sie zuerst die Monate der Reihe nach und fragen Sie, zu welcher Jahreszeit jeder gehört. Danach entsteht ein Geburtstagskalender der Klasse. Das Blatt passt gut zum Ausmalbild der vier Jahreszeiten. Schnelle Kinder überlegen, wie viele Monate eine Jahreszeit hat und wie viele es noch bis zum Geburtstag sind. Wer noch nicht liest, spricht die Namen nach und zeigt mit.',
    talk: [
      'In welchem Monat hast du Geburtstag?',
      'Welche Monate sind Wintermonate?',
      'Welcher Monat kommt nach dem März?',
    ],
    links:
      'Sachunterricht, 1.–2. Klasse: Monate und Jahreszeiten.',
    related: ['coloringSeasons', 'timeCalendar', 'timeDaysOrder'],
  },
  timeClockRead: {
    learn:
      'Kinder lesen volle und halbe Stunden von der Zeigeruhr ab und verbinden sie mit der digitalen Anzeige, etwa 6:30. Sie lernen, dass der lange Zeiger bei halben Stunden auf der 6 steht.',
    classroom:
      'Bringen Sie eine echte Uhr mit oder basteln Sie eine mit beweglichen Zeigern. Die Kinder stellen genannte Zeiten ein und beginnen erst dann mit der ersten Seite. Die zweite Seite mit dem Verbinden eignet sich für Partnerarbeit. Beachten Sie, dass „halb sieben“ im Deutschen 6:30 bedeutet; das verwechseln viele Kinder. Verknüpfen Sie die Zeiten mit dem Schultag.',
    talk: [
      'Wie spät ist es, wenn der lange Zeiger auf 12 und der kurze auf 7 steht?',
      'Wann stehst du auf, und wann gehst du ins Bett?',
      'Woran erkennst du eine halbe Stunde?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Uhrzeit.',
    related: ['timeClock', 'timeClockMath', 'timeDayParts', 'timeRoutine'],
  },
  timeClockMath: {
    learn:
      'Kinder rechnen mit der Zeit: Wie spät ist es in einigen Stunden, und wie spät war es vorher? Sie zeichnen die Zeiger auf der zweiten Uhr ein, schreiben die neue Zeit und verbinden so die Uhr mit Plus und Minus.',
    classroom:
      'Gehen Sie vom Schultag aus: Der Unterricht beginnt um 8 Uhr und dauert 4 Stunden, wann endet er? Die Kinder zeigen die Antwort auf einer Papieruhr. Der Schritt über die 12 ist am schwersten, zeigen Sie ihn gesondert. Wem es schwerfällt, der bewegt die Zeiger und zählt die Stunden mit. Das Blatt bereitet auf Sachaufgaben mit Zeit vor.',
    talk: [
      'Wie spät ist es in 3 Stunden, wenn es jetzt 10 Uhr ist?',
      'Wie lange hat dein Schulweg gedauert?',
      'Was passiert mit dem Stundenzeiger nach der 12?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Zeitspannen.',
    related: ['timeClockRead', 'timeClock', 'mathWordProblems'],
  },
  timeDaysOrder: {
    learn:
      'Kinder schreiben den Tag vor und nach einem genannten Tag auf, ergänzen fehlende Monate und ordnen Monate den Jahreszeiten zu. Sie üben die Reihenfolge von Tagen und Monaten, bis sie sicher sitzt.',
    classroom:
      'Sprechen Sie Tage und Monate zuerst gemeinsam laut. Wer Hilfe braucht, bekommt einen Kalender oder einen Streifen mit den Tagen auf den Tisch. Schnellere denken sich Fragen aus: „Welcher Tag kommt nach Mittwoch?“ Zu Hause sagt Ihr Kind jeden Morgen, welcher Tag heute ist, gestern war und morgen sein wird, und einmal pro Woche auch den Monat.',
    talk: [
      'Welcher Tag kommt nach Freitag?',
      'Welcher Monat kommt vor Mai?',
      'In welcher Jahreszeit liegt der Dezember?',
    ],
    links:
      'Sachunterricht, 1.–2. Klasse: Tage und Monate.',
    related: ['timeWeek', 'timeYear', 'timeCalendar'],
  },
  timeCalendar: {
    learn:
      'Kinder lesen den Kalender eines Monats: Sie finden den Wochentag zu einem Datum, zählen Tage und Sonntage und bestimmen ein Datum eine Woche später. So verbinden sich Tage, Zahlen und Rechnen.',
    classroom:
      'Beginnen Sie mit dem Kalender im Klassenzimmer: Welches Datum ist heute, welcher Wochentag, wie viele Tage bleiben noch? Danach beantworten die Kinder die Fragen unter dem Kalender allein. Wer langsam liest, bekommt sie vorgelesen. Zum Abschluss markiert jedes Kind in einem echten Kalender ein wichtiges Datum und erklärt, warum es wichtig ist.',
    talk: [
      'Wie viele Tage hat eine Woche, und wie viele dieser Monat?',
      'Welches Datum war gestern, und welches ist morgen?',
      'Welches Datum ist dir wichtig und warum?',
    ],
    links:
      'Mathematik und Sachunterricht, 1.–3. Klasse: Kalender.',
    related: ['timeWeek', 'timeDaysOrder', 'timeYear'],
  },
  winterBreakPack: {
    learn:
      'An zwölf Tagen wiederholen Kinder, was sie in der Vorschule oder 1. Klasse geübt haben: Ausmalen, Labyrinth, Zählen, Punkte verbinden, Plus und Minus mit Bildern, Logik, Jahreszeiten, Fehlersuche, Symmetrie und Muster. Mit jeder ausgemalten Schneeflocke verfolgen sie ihren Fortschritt.',
    classroom:
      'Lehrkräfte können das Paket am letzten Tag vor den Ferien mit einer kurzen Nachricht an die Eltern austeilen. Fünfzehn bis zwanzig Minuten am Tag genügen, und die Reihenfolge ist frei. Nach den Ferien bringen die Kinder ihre Urkunde mit und erzählen, welcher Tag am meisten Spaß gemacht hat. Auch für die Nachmittagsbetreuung ist das Paket geeignet.',
    talk: [
      'Welches Blatt war am leichtesten, welches am schwersten?',
      'Was hast du in den Ferien sonst noch gemacht?',
      'Wie viele Schneeflocken hast du ausgemalt?',
    ],
    links:
      'Vorschule und 1. Klasse: Mathematik, Feinmotorik, Logik und Jahreszeiten. Jedes Blatt aus dem Paket gibt es auch einzeln.',
    related: ['coloringWinter', 'coloringSeasons', 'maze', 'differences'],
  },
  coloringWildAnimals: {
    learn:
      'Kinder lernen zwölf Wildtiere kennen, aus dem Wald (Bär, Wolf, Eule, Igel, Eichhörnchen) und aus fernen Gegenden (Giraffe, Löwe, Zebra, Krokodil, Elefant, Pinguin, Affe). Jeder Name steht in großen Buchstaben zum Ausmalen da, sodass Kinder Buchstaben erkennen und erste Wörter lesen.',
    classroom:
      'Nutzen Sie das Heft beim Thema Tiere und Lebensräume und sortieren Sie die fertigen Seiten nach „Wald“ und „ferne Länder“. Lesen Sie die Info unter dem Bild vor oder geben Sie sie Kindern, die schon lesen. Die letzte Seite ist leer für ein eigenes Tier: Das Kind zeichnet es und sagt, wo es lebt und was es frisst.',
    talk: [
      'Welche dieser Tiere könntest du im Wald treffen?',
      'Wo lebt der Pinguin, wo die Giraffe?',
      'Welches Tier würdest du erfinden?',
    ],
    links:
      'Sachunterricht, 1.–3. Klasse: Wildtiere und ihre Lebensräume, erstes Lesen.',
    related: ['coloringForestAnimals', 'coloringSafari', 'coloringJungle'],
  },
  coloringForestAnimals: {
    learn:
      'Kinder lernen neun Tiere kennen: Bärenjunges, Fuchs, Igel, Eule, Hase, Rehkitz, Eichhörnchen, Waschbär und Frosch. Unter jedem Bild steht etwas Wissenswertes, etwa dass der Fuchs eine Maus unter dem Schnee hört. So wird Ausmalen zur kleinen Naturstunde.',
    classroom:
      'Jede Seite kann ein eigener Tag oder eine Aufgabe für schnelle Kinder sein. Lesen Sie die Info vor dem Ausmalen vor und fragen Sie, was die Kinder schon wissen. Aus den Seiten entsteht eine Wand „Tiere des Waldes“, zu der jedes Kind etwas erzählt. Die Umrisse sind kräftig, sodass auch die Jüngsten mitmachen können.',
    talk: [
      'Welche dieser Tiere leben in einem Wald in unserer Nähe?',
      'Was frisst der Igel?',
      'Welches Tier versteckt sich und schläft im Winter?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Waldtiere und ihre Gewohnheiten.',
    related: ['coloringWildAnimals', 'coloringLeaves', 'coloringAutumn'],
    imageAlt: 'Ausmalbild: Ein lächelnder Fuchs sitzt auf einer Lichtung, hinter ihm Tannen und Sterne, um ihn herum Pilze, Gras und Eicheln',
  },
  coloringPuppies: {
    learn:
      'Neun Bilder mit Welpen führen zu Gesprächen über Spiel, Ruhe, Sauberkeit, Freundschaft und Sicherheit: Ein Welpe schläft im Korb, badet, geht im Regen spazieren und trägt auf dem Skateboard einen Helm. Die Fragen fördern Sprache und Fantasie.',
    classroom:
      'Jede Seite steht für sich, das Heft reicht also für eine Woche. Lesen Sie die Frage vor dem Ausmalen vor und lassen Sie in ganzen Sätzen antworten. Die Seite mit Hund und Katze führt zum Thema Freundschaft, die mit dem Skateboard zur Sicherheit. Fertige Seiten lassen sich zu einem kleinen Buch binden.',
    talk: [
      'Wie würdest du diesen Welpen nennen?',
      'Was trägst du beim Rad- oder Rollschuhfahren?',
      'Wer ist dein bester Freund oder deine beste Freundin?',
    ],
    links:
      'Vorschule und 1. Klasse: Tiere, Freundschaft und Sprechen.',
    related: ['coloringPets', 'coloringBunnies', 'coloringForestAnimals'],
  },
  coloringBunnies: {
    learn:
      'Neun Bilder mit Häschen im Korb, unter dem Regenbogen, im Garten, beim Wettlauf mit der Schildkröte, auf der Wiese und mit der Familie. Die Aufgaben üben Zählen und die Reihenfolge der Regenbogenfarben, der Wettlauf erinnert an die Fabel.',
    classroom:
      'Erzählen oder lesen Sie vor der Wettlaufseite die Fabel vom Hasen und der Schildkröte und fragen Sie, was wir daraus lernen. Bei der Regenbogenseite werden zuerst die Farben der Reihe nach genannt. Das Heft passt schön zu Frühling und Ostern, die Seiten können Sie einzeln austeilen. Schnelle Kinder zeichnen dem Häschen einen Freund.',
    talk: [
      'Warum hat die Schildkröte gewonnen?',
      'Welche Farben hat der Regenbogen der Reihe nach?',
      'Was frisst ein Hase?',
    ],
    links:
      'Vorschule und 1. Klasse: Frühling, Tiere und Fabeln.',
    related: ['coloringPuppies', 'coloringSpring', 'coloringForestAnimals'],
  },
  coloringCars: {
    learn:
      'Neun Seiten mit Fahrzeugen: Rennwagen, Feuerwehrauto, Polizeiauto, Schulbus, Bagger, Kipplaster, Traktor und Geländewagen. Kinder lernen, wozu jedes Fahrzeug dient, und die Notrufnummern: 110 für die Polizei, 112 für die Feuerwehr.',
    classroom:
      'Halten Sie bei Feuerwehr und Polizei inne und wiederholen Sie die Notrufnummern und wann man sie wählt. In Österreich und der Schweiz gelten zusätzlich eigene Nummern, der Notruf 112 funktioniert auch dort. Die Zähl- und Suchaufgaben eignen sich für Jüngere. Ältere sortieren die Fahrzeuge: Welche befördern Menschen, welche leisten schwere Arbeit?',
    talk: [
      'Welche Nummer wählen wir, wenn es brennt?',
      'Wozu dient ein Traktor?',
      'Womit fährst du zur Schule?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Verkehr, Berufe und Sicherheit.',
    related: ['coloringVehicles', 'coloringConstruction', 'coloringTraffic'],
  },
  coloringFruitVeg: {
    learn:
      'Lächelndes Obst und Gemüse auf neun Seiten: Apfel und Birne, Erdbeere und Kirschen, Banane und Trauben, Wassermelone, Tomate und Paprika, Karotte und Kürbis, Brokkoli und Kohl, Gurke und Erbsen. Kinder benennen und zählen sie und sprechen über gesundes Essen.',
    classroom:
      'Bringen Sie echtes Obst und Gemüse mit und lassen Sie die passende Seite suchen. Sortieren Sie gemeinsam: Was ist Obst, was Gemüse, was wächst am Baum, was in der Erde? Die Zählaufgaben lösen die Kinder laut. Das Heft passt gut in eine Woche der gesunden Ernährung. Beim Einkaufen können Sie mit einer Seite in der Hand dieselben Lebensmittel suchen.',
    talk: [
      'Welches Obst wächst am Baum?',
      'Welches Gemüse isst du am häufigsten?',
      'Wie viele Kirschen siehst du auf dem Bild?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: gesunde Ernährung und Pflanzen.',
    related: ['coloringFood', 'coloringGarden', 'coloringPizza'],
  },
  coloringLeaves: {
    learn:
      'Neun Seiten über Blätter: Eiche, Ahorn, Birke, Ginkgo und Palme, ein großes Blatt mit Adern, ein Herbstweg und Waldtiere. Kinder lernen, dass jeder Baum eine eigene Blattform hat und Wasser durch die Adern fließt.',
    classroom:
      'Am schönsten zusammen mit einem Spaziergang: Blätter sammeln und mit den Bildern vergleichen. Das große Blatt mit Adern braucht Geduld, geben Sie es Älteren oder verteilen Sie es auf mehrere Tage. Echte Blätter lassen sich mit Farbe auf Papier drucken. Das Heft begleitet den Herbst und Stunden über Pflanzen.',
    talk: [
      'Worin unterscheiden sich Eichen- und Ahornblatt?',
      'Wozu dienen die Adern im Blatt?',
      'Warum färben sich die Blätter im Herbst?',
    ],
    links:
      'Sachunterricht und Kunst, Vorschule bis 3. Klasse: Pflanzen und Herbst.',
    related: ['coloringAutumn', 'coloringForestAnimals', 'coloringFlowers'],
  },
  coloringNumbers: {
    learn:
      'Die Zahlen von 0 bis 9 treten als fröhliche Figuren auf, jede mit etwas zum Zählen oder Ergänzen. Die Aufgaben unter den Bildern, etwa zählen, eins dazumalen oder mit den Fingern zeigen, verbinden Zahl und Menge.',
    classroom:
      'Führen Sie eine Zahl pro Tag ein und zählen Sie dazu echte Dinge im Raum. Das Kind zeigt die Zahl erst mit den Fingern und malt dann. Die fertigen Seiten können als Zahlenreihe an der Wand hängen. Wer die Zahlen schon kennt, zeichnet einen Gegenstand mehr. Zu Hause suchen Sie Zahlen auf Uhr, Kalender und Fernbedienung.',
    talk: [
      'Kannst du mit den Fingern 7 zeigen?',
      'Was hast du auf diesem Bild gezählt?',
      'Welche Zahl kommt vor der Fünf, welche danach?',
    ],
    links:
      'Mathematik, Vorschule und 1. Klasse: Zahlen bis 10.',
    related: ['numbers', 'count', 'quantity', 'colorByNumber'],
  },
  coloringBasketball: {
    learn:
      'Sieben Seiten über Basketball: Wurf, Dribbling, Sprungball, Dunking, Jubel, Cheerleader und Pokal. Kinder lernen Wörter aus dem Spiel, zählen, suchen Details und sprechen über Teamgeist und Fairness.',
    classroom:
      'Nutzen Sie das Heft im Zusammenhang mit dem Sportunterricht oder einem großen Spiel. Fragen Sie, was es heißt, als Team zu spielen, und wie man sich nach einer Niederlage verhält. Die Pokalseite ist eine schöne Belohnung am Wochenende. Kinder, die im Verein spielen, erklären den anderen die Regeln. Zu Hause zählen Sie, wie oft Ihr Kind den Ball hintereinander prellt.',
    talk: [
      'Was heißt es, fair zu spielen?',
      'Wie viele Spieler einer Mannschaft stehen auf dem Feld?',
      'Was machst du, wenn dein Team verliert?',
    ],
    links:
      'Sport, Vorschule bis 3. Klasse: Sport und Zusammenarbeit.',
    related: ['coloringSports', 'coloringBicycle', 'coloringFamily'],
  },
  coloringSummerDays: {
    learn:
      'Sieben Sommerszenen: Sonne mit Sonnenbrille, Strand, Schwimmbad, Eis, Sandburg, Zelten und ein Limonadenstand. Kinder sprechen über Sommer, Erholung und Sonnenschutz, die Aufgaben üben Sprechen und Zählen.',
    classroom:
      'Teilen Sie das Heft in der letzten Schulwoche als ruhige Aufgabe aus oder für die Ferien, eine Seite pro Woche. Die Limonadenseite führt zu der Frage, wie viel man bei Hitze trinken soll. Nach den Ferien bringen die Kinder ihre Seiten mit und erzählen von ihrem Sommer. Zu Hause dienen sie als kleines Ferientagebuch.',
    talk: [
      'Wie schützt du dich vor der Sonne?',
      'Was würdest du an deinem Stand verkaufen?',
      'Was war das Schönste an deinem Sommer?',
    ],
    links:
      'Vorschule bis 2. Klasse: Sommer, Gesundheit und Sprechen.',
    related: ['coloringSummer', 'coloringSeasons', 'coloringWeather'],
  },
  coloringFamily: {
    learn:
      'Sieben Seiten über das Familienleben: Brettspiel, Mittagessen, Spaziergang, Filmabend, Backen, Picknick und der Weg zur Schule. Die Fragen regen Kinder an, von ihrer Familie und der gemeinsamen Zeit zu erzählen.',
    classroom:
      'Das Heft passt zum Thema „Meine Familie“. Familien sind verschieden, stellen Sie die Fragen daher offen: „Mit wem machst du gern …?“ Die Kinder wählen die Seite, die am ehesten ihrem Alltag gleicht. Eltern können Sie das Heft als Idee fürs Wochenende mitgeben. Zu Hause zeichnet Ihr Kind die eigene Familie auf die Rückseite und erklärt, wer wer ist.',
    talk: [
      'Was machst du gern mit deiner Familie?',
      'Welches Spiel spielt ihr zusammen?',
      'Wer hat dir an deinem ersten Schultag geholfen?',
    ],
    links:
      'Sachunterricht, Vorschule und 1. Klasse: Familie.',
    related: ['coloringFathersDay', 'coloringManners', 'coloringFeelings'],
  },
  coloringFathersDay: {
    learn:
      'Sieben Seiten mit Momenten mit Papa: ein Banner, Ballspielen, Gutenachtgeschichte, Radtour, auf den Schultern sitzen, ein Baumhaus bauen und Angeln. Kinder drücken beim Ausmalen und Erzählen Dankbarkeit aus.',
    classroom:
      'Eine fertige Seite ist ein Geschenk zum Vatertag, mit einer geschriebenen oder gesprochenen Botschaft. Kinder, deren Vater nicht da ist, malen für den Opa, einen Onkel oder einen anderen lieben Menschen. Sagen Sie das gleich am Anfang. Die Fragen laden ein, eine Erinnerung zu erzählen. Geheftet werden die Seiten zu einem kleinen Buch.',
    talk: [
      'Was machst du am liebsten mit deinem Papa?',
      'Welche Gutenachtgeschichte magst du?',
      'Was würdest du auf das Banner schreiben?',
    ],
    links:
      'Vorschule und 1. Klasse: Familie und Gefühle ausdrücken.',
    related: ['coloringFamily', 'coloringBicycle', 'coloringFeelings'],
  },
  coloringEarth: {
    learn:
      'Sieben Seiten über unseren Planeten: die Erde im All, Bäume pflanzen, Recycling, Astronauten und Kinder aus aller Welt. Kinder lernen, dass die Erde unser gemeinsames Zuhause ist und was sie dafür tun können.',
    classroom:
      'Eine naheliegende Wahl für den Tag der Erde am 22. April. Zur Recyclingseite stellen Sie eine Papierkiste auf, zur Pflanzseite pflanzen Sie etwas. Die Seite mit den Kindern der Welt führt zu Ländern und Sprachen. Am Ende gibt jedes Kind dem Planeten ein Versprechen. Zu Hause trennen Sie einen Tag lang den Müll und zählen, wie viel Papier und wie viel Plastik anfällt.',
    talk: [
      'Was kannst du für die Erde tun?',
      'Warum pflanzen wir Bäume?',
      'Wie sieht die Erde aus dem All aus?',
    ],
    links:
      'Sachunterricht, Vorschule bis 3. Klasse: Naturschutz.',
    related: ['coloringRecycle', 'coloringSpace', 'testNatureSociety'],
  },
  coloringBicycle: {
    learn:
      'Sieben Seiten über Fahrräder: Mountainbike, Fahrt im Park, Familienausflug, Stützräder, Rennen, ein altes Hochrad und ein Eisrad. Die Fragen führen zu Helm, Regeln und sicherem Fahren.',
    classroom:
      'Am besten im Frühling, wenn die Räder wieder herausgeholt werden. Fragen Sie bei der Seite mit den Stützrädern, wie alle das Fahren gelernt haben. Suchen Sie auf jeder Seite den Helm und fragen Sie, wo man sicher fahren kann. Ältere nennen die Teile: Pedale, Kette, Bremsen, Licht, Klingel. Zu Hause prüft Ihr Kind vor jeder Fahrt Helm, Bremsen und Klingel.',
    talk: [
      'Warum tragen wir einen Helm?',
      'Wo kann man sicher Rad fahren?',
      'Wer hat dir das Radfahren beigebracht?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Verkehr und Sicherheit.',
    related: ['coloringTraffic', 'coloringSports', 'coloringFathersDay'],
  },
  coloringWeather: {
    learn:
      'Sieben Seiten über das Wetter: Gewitter, Sonnentag, Regen, Wind, Schnee, Spielen in Pfützen und ein Regenbogen. Kinder lernen Wörter für das Wetter, passende Kleidung und üben das Zählen.',
    classroom:
      'Führen Sie nebenbei einen Wetterkalender: Jeden Morgen schaut ein Kind hinaus und zeichnet ein Symbol. Fragen Sie, was man bei Regen und bei Sonne anzieht. Die Regenbogenseite führt zu der Frage, wann ein Regenbogen entsteht. Das Heft passt zu Jahreszeiten und Wetter. Zu Hause schaut Ihr Kind morgens aus dem Fenster und entscheidet, was es anzieht.',
    talk: [
      'Wie ist das Wetter heute?',
      'Wann sieht man einen Regenbogen?',
      'Was ziehst du an, wenn es regnet?',
    ],
    links:
      'Sachunterricht, Vorschule bis 2. Klasse: Wetter und Jahreszeiten.',
    related: ['coloringSeasons', 'coloringWinter', 'coloringSummerDays'],
  },
  coloringManners: {
    learn:
      'Sieben Seiten über gutes Benehmen: eine Pflanze pflegen, in Hof und Küche helfen, älteren Menschen helfen, Ordnung am Tisch, Zauberwörter und Spielzeug teilen. Kinder lernen gute Gewohnheiten und warum sie anderen guttun.',
    classroom:
      'Machen Sie jede Seite zum Thema eines Tages: Heute üben wir „Danke“, morgen das Teilen. Die Kinder erzählen, wann sie jemandem geholfen haben. Daraus kann ein Plakat „Zauberwörter“ entstehen. Das Heft passt gut an den Jahresanfang, wenn Klassenregeln vereinbart werden. Fragen Sie abends zu Hause, wann Ihr Kind heute „Danke“ gesagt oder geholfen hat.',
    talk: [
      'Wie heißen die Zauberwörter?',
      'Wem hast du heute geholfen?',
      'Wie fühlst du dich, wenn jemand sein Spielzeug mit dir teilt?',
    ],
    links:
      'Soziales Lernen, Vorschule und 1. Klasse: Benehmen und Zusammenarbeit.',
    related: ['coloringFeelings', 'coloringFamily', 'coloringHandWash'],
  },
  coloringTools: {
    learn:
      'Sieben Seiten mit Werkzeugen aus Haus und Garten: Schraubenschlüssel und Schraubendreher, Zange, Spaten und Schaufel, Farbrolle, Schubkarre, Handsäge und ein fröhlicher Hammer. Kinder lernen Namen und Zweck und dass man Werkzeug nur mit Erwachsenen benutzt.',
    classroom:
      'Bringen Sie, wenn möglich, einige echte Werkzeuge ohne scharfe Kanten mit und ordnen Sie sie den Seiten zu. Fragen Sie, wer zu Hause welches Werkzeug benutzt. Sprechen Sie besonders über Sicherheit: Säge und Zange sind kein Spielzeug. Das Heft passt zu Berufen und zum Helfen. Zu Hause reicht Ihr Kind Ihnen bei einer kleinen Reparatur das richtige Werkzeug.',
    talk: [
      'Wozu dient ein Schraubendreher?',
      'Welches Werkzeug benutzen wir im Garten?',
      'Warum benutzen wir Werkzeug nur mit Erwachsenen?',
    ],
    links:
      'Sachunterricht und Technik, Vorschule und 1. Klasse: Berufe und Sicherheit.',
    related: ['coloringConstruction', 'coloringProfessions', 'coloringGarden'],
  },
  coloringFlowers: {
    learn:
      'Sieben Seiten mit Blumen: ein Vogel auf dem Blütenzweig, ein Blumenmandala, eine Vase, ein Herz, ein Korb, eine Biene über der Wiese und ein Kranz. Mandala und Kranz haben viele feine Details und fordern auch ältere Kinder.',
    classroom:
      'Jüngere bekommen Vase oder Korb, Ältere das Mandala, das nach einer anstrengenden Stunde für Ruhe sorgt. Schlagen Sie vor, das Mandala symmetrisch auszumalen: gleiche Stellen, gleiche Farbe. Herz und Korb werden zu Karten für den Muttertag. Zur Bienenseite passt ein Gespräch über die Bestäubung.',
    talk: [
      'Welche Blumen wachsen bei dir in der Nähe?',
      'Warum fliegt die Biene von Blüte zu Blüte?',
      'Wem würdest du diesen Blumenkorb schenken?',
    ],
    links:
      'Kunst und Sachunterricht, Vorschule bis 3. Klasse: Pflanzen und Frühling.',
    related: ['coloringSpring', 'coloringInsects', 'coloringGarden'],
  },
  coloringInsects: {
    learn:
      'Sieben Seiten über kleine Wiesenbewohner: Biene, Raupe, Schnecke und Schmetterling, Schmetterlingsflügel, Marienkäfer, Ameise und Libelle. Eine Info oder Frage zu jedem Bild zeigt, wie sie leben und warum sie wichtig sind.',
    classroom:
      'Gehen Sie mit einer Lupe nach draußen und suchen Sie die Tiere, ohne sie anzufassen. Lesen Sie die Info vor dem Ausmalen vor. Raupe und Schmetterling erklären die Verwandlung. Ältere zählen die Beine eines Insekts und prüfen, ob es sechs sind; die Schnecke ist kein Insekt. Zu Hause beobachten Sie einen Marienkäfer oder eine Ameise auf der Fensterbank oder im Garten.',
    talk: [
      'Wie viele Beine hat ein Insekt?',
      'Was wird aus der Raupe?',
      'Warum sollten wir nicht auf Ameisen treten?',
    ],
    links:
      'Sachunterricht, Vorschule bis 3. Klasse: Leben auf der Wiese.',
    related: ['coloringFlowers', 'coloringSpring', 'coloringJungle'],
  },
  coloringPizza: {
    learn:
      'Sieben Seiten über Pizza: ein Stück, eine ganze Pizza auf dem Brett und im Karton, ein Pizzabäcker, Kinder am Tisch, ein fröhliches Stück und die Zutaten. Die Aufgaben üben das Zählen, und Pizza führt von selbst zu Essen, Teilen und gleichen Teilen.',
    classroom:
      'Fragen Sie bei der Zutatenseite, was die Kinder auf ihre Pizza legen und was davon Gemüse ist. Die geschnittene Pizza eignet sich für ein erstes Gespräch über Hälften und Viertel, die Seite mit den Kindern am Tisch für Tischmanieren. Auch zum Geburtstag passt das Heft. Zu Hause hilft Ihr Kind, eine Pizza in gleiche Teile zu schneiden.',
    talk: [
      'Was kommt auf deine Pizza?',
      'Wie teilt man eine Pizza in vier gleiche Teile?',
      'Wie benehmen wir uns am Tisch?',
    ],
    links:
      'Vorschule bis 2. Klasse: Essen, Zählen und erste Brüche.',
    related: ['coloringFood', 'coloringFruitVeg', 'mathFractions'],
  },
  mathNumberLine: {
    learn:
      'Kinder ergänzen den Zahlenstrahl und berechnen Sprünge vor und zurück. Plus erleben sie als Bewegung nach rechts, Minus als Bewegung nach links. Das hilft, die Rechnung und die Reihenfolge der Zahlen zu verstehen.',
    classroom:
      'Kleben Sie einen Zahlenstrahl auf den Boden und lassen Sie die Kinder springen: „Du stehst auf 7, spring 3 vor.“ Erst dann folgt das Blatt. Auch Kindern, denen Kopfrechnen schwerfällt, hilft der Strahl, weil sie den Sprüngen mit dem Finger folgen. Schnelle zeichnen einen Bogen mit einem Sprung, und ein anderes Kind berechnet das Ziel.',
    talk: [
      'Wo landest du, wenn du von 8 aus 5 vorspringst?',
      'In welche Richtung springst du bei Minus?',
      'Welche Zahl liegt zwischen 14 und 16?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Zahlen und Rechnen bis 20.',
    related: ['mathAddSub20', 'missingNumbers', 'compareNumbers'],
  },
  mathHouses: {
    learn:
      'Die Zahl im Dach ist die Summe der beiden Zahlen auf jedem Stockwerk, und die Kinder ergänzen die fehlende. So lernen sie alle Zerlegungen einer Zahl, etwa 7 = 3 + 4 = 5 + 2, die Grundlage für schnelles Rechnen bis 10 und 20.',
    classroom:
      'Zerlegen Sie eine Zahl zuerst mit Plättchen: sieben Plättchen in zwei Gruppen, auf alle möglichen Arten. Die Kinder entdecken, dass Paare umgekehrt wiederkehren (3 und 4, 4 und 3). Ein Haus pro Tag ist ein gutes Aufwärmen von fünf Minuten. Schnelle bauen ein Haus für die 10 mit allen Stockwerken. Zu Hause zerlegen Sie Zahlen mit den Fingern beider Hände.',
    talk: [
      'Auf wie viele Arten kannst du die 6 zerlegen?',
      'Welche Zahl ergibt mit 3 zusammen 8?',
      'Warum wiederholen sich die Paare?',
    ],
    links:
      'Mathematik, 1. Klasse: Zahlzerlegung, Plus und Minus bis 10.',
    related: ['mathAdd10', 'mathMissing', 'mathPyramids', 'adding'],
  },
  mathAdd10: {
    learn:
      'Kinder üben das Addieren bis 10, bis es von selbst geht. Die Anordnung bleibt immer gleich, sodass sie sehen, wie viel sie geschafft haben. Durch Wiederholen merken sie, dass das Vertauschen der Zahlen die Summe nicht ändert.',
    classroom:
      'Geben Sie nicht beide Seiten auf einmal: Eine kann Klassenarbeit sein, die andere Hausaufgabe. Wer noch mit den Fingern zählt, darf das. Wiederholen Sie das Blatt nach einigen Wochen und vergleichen Sie. Gut geeignet ist Partnerarbeit: Ein Kind rechnet, das andere prüft, dann tauschen sie. Schnelle erfinden drei weitere Aufgaben mit der Summe 10.',
    talk: [
      'Welche Zahlenpaare ergeben 10?',
      'Was ist leichter, 2 + 7 oder 7 + 2, und warum ist das Ergebnis gleich?',
      'Wie kannst du ohne Finger prüfen?',
    ],
    links:
      'Mathematik, 1. Klasse: Addition bis 10.',
    related: ['mathSub10', 'mathHouses', 'mathAddSub20', 'adding'],
  },
  mathSub10: {
    learn:
      'Kinder üben das Subtrahieren bis 10, bis sie es auswendig können. Sie erkennen den Zusammenhang mit Plus: Wer weiß, dass 6 + 4 = 10 ist, weiß auch, dass 10 − 4 = 6 ist. Das bereitet auf das Rechnen bis 20 vor.',
    classroom:
      'Geben Sie die Seiten nacheinander. Plättchen oder das Durchstreichen von Bildern helfen, wenn es schwerfällt. Eine gute Übung ist die Probe: Zu drei Aufgaben schreibt das Kind die passende Plusaufgabe. Die Aufgaben stehen immer an derselben Stelle, sodass Sie leicht sehen, welche falsch gerechnet werden, und genau diese üben können. Wiederholen Sie das Blatt nach einigen Wochen.',
    talk: [
      'Wie viel bleibt, wenn du von 10 drei wegnimmst?',
      'Wie hilft dir Plus beim Prüfen von Minus?',
      'Wann ziehen wir zu Hause etwas ab?',
    ],
    links:
      'Mathematik, 1. Klasse: Subtraktion bis 10.',
    related: ['mathAdd10', 'subtraction', 'mathMissing', 'mathAddSub20'],
  },
  mathMissing: {
    learn:
      'Kinder schreiben die Zahl, die eine Gleichung richtig macht, auf der ersten Seite bis 10, auf der zweiten bis 20. Sie lernen, dass Plus und Minus zusammengehören: Ist 4 + ? = 9, dann ist ? = 9 − 4. Das bereitet auf Gleichungen vor.',
    classroom:
      'Lösen Sie die ersten Aufgaben mit einer Waage oder Plättchen: Links und rechts muss es gleich viel sein. Fragen Sie, wie man herausfindet, was fehlt. Wem es schwerfällt, der zählt von der kleineren Zahl zur größeren. Schnelle prüfen jede Antwort mit Minus. Zu Hause fragen Sie im Spiel: Du hast vier Bonbons, wie viele fehlen dir bis neun?',
    talk: [
      'Wie viel fehlt von 4 bis 9?',
      'Wie kannst du deine Antwort prüfen?',
      'Was bedeutet das Gleichheitszeichen?',
    ],
    links:
      'Mathematik, 1. Klasse: Gleichungen, Zusammenhang von Plus und Minus.',
    related: ['mathHouses', 'mathAdd10', 'mathSub10', 'mathAddSub20'],
  },
  mathAddSub20: {
    learn:
      'Seite eins übt das Rechnen bis 20 ohne Zehnerübergang, Seite zwei bringt den schwersten Schritt der 1. Klasse, den Zehnerübergang wie bei 8 + 5 oder 14 − 6. Kinder lernen, bis 10 aufzufüllen und den Rest zu addieren oder erst bis 10 abzuziehen.',
    classroom:
      'Zeigen Sie vor der zweiten Seite an der Tafel oder mit Plättchen, wie aus 8 + 5 die Aufgabe 8 + 2 + 3 wird. Dann lösen die Kinder die ersten Aufgaben laut und erklären jeden Schritt. Die erste Seite kann die ganze Klasse zur Wiederholung bearbeiten, die zweite erst, wenn die meisten bis 10 sicher sind. Das Blatt zeigt schnell, bei welcher Aufgabenart Fehler entstehen.',
    talk: [
      'Wie viel fehlt der 8 bis zur 10?',
      'Wie löst du 14 − 6 in zwei Schritten?',
      'Wo rechnen wir im Alltag bis 20?',
    ],
    links:
      'Mathematik, 1. Klasse: Plus und Minus bis 20.',
    related: ['mathNumberLine', 'mathPyramids', 'mathMissing', 'mathAddSub100'],
  },
  mathPyramids: {
    learn:
      'Jeder Stein ist die Summe der beiden Steine darunter. Kinder addieren, müssen aber auch subtrahieren, wenn unten ein Stein fehlt, und entscheiden selbst, welche Rechnung passt. Seite eins geht bis 20, Seite zwei bis 100.',
    classroom:
      'Lösen Sie die erste Pyramide gemeinsam und fragen Sie, wie man einen fehlenden Stein in der unteren Reihe findet. Die Kinder merken bald, dass sie dann abziehen. Pyramiden eignen sich für Partnerarbeit, weil man sich von oben nach unten kontrollieren kann. Schnelle bauen eine eigene. Seite eins passt ans Ende der 1. Klasse, Seite zwei in die 2. Klasse.',
    talk: [
      'Wie hast du den fehlenden Stein unten gefunden?',
      'Was steht oben, wenn unten 5, 3 und 2 stehen?',
      'Wie prüfst du die ganze Pyramide?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Plus und Minus bis 20 und 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathHouses', 'testMathOperations'],
  },
  mathAddSub100: {
    learn:
      'Kinder addieren und subtrahieren zweistellige Zahlen bis 100, erst ohne, dann mit Zehnerübergang (37 + 25, 62 − 18). Sie folgen der Strategie auf dem Blatt, erst die Zehner, dann die Einer, und üben dabei den Stellenwert.',
    classroom:
      'Zerlegen Sie zuerst eine Zahl mit Stäbchen oder einer Zeichnung in Zehner und Einer. In der Schule dient das Blatt der Einzelarbeit, zu Hause der Übung. Lassen Sie bei den ersten drei Aufgaben der zweiten Seite den Zwischenschritt notieren (37 + 20 = 57, 57 + 5 = 62). Fehler zeigen dort meist, dass der Stellenwert noch nicht klar ist.',
    talk: [
      'Wie viele Zehner und Einer hat 62?',
      'Warum ist es leichter, zuerst die Zehner zu addieren?',
      'Wie prüfst du Minus mit Plus?',
    ],
    links:
      'Mathematik, 2. Klasse: Plus und Minus bis 100.',
    related: ['mathPyramids', 'testGrade2', 'mathWordProblems'],
  },
  mathMultiply: {
    learn:
      'Seite eins übt das Malnehmen mit 1 bis 5, Seite zwei mit 6 bis 10, insgesamt 96 Aufgaben. Ziel ist, das Einmaleins ohne Zählen zu können. Dabei fallen Muster auf: Ergebnisse der Fünferreihe enden auf 0 oder 5, und Vertauschen ändert nichts.',
    classroom:
      'Verlangen Sie nicht gleich Tempo. Das Kind löst eine Seite zuerst ohne Zeitlimit, einige Tage später noch einmal, und Sie notieren die Zeit. Fortschritt motiviert am besten. Kreisen Sie falsche Aufgaben ein und machen Sie daraus eine kleine Übungskarte. Im Unterricht ist eine Reihe pro Tag ein gutes Aufwärmen.',
    talk: [
      'Welcher Teil des Einmaleins fällt dir am schwersten?',
      'Wie findest du 6 · 7, wenn du 5 · 7 kennst?',
      'Warum ist 3 · 4 dasselbe wie 4 · 3?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Einmaleins.',
    related: ['mathMultiplicationGrid', 'mathDivide', 'testMultiplicationDivision'],
  },
  mathDivide: {
    learn:
      'Kinder üben das Teilen, auf Seite eins durch Zahlen bis 5, auf Seite zwei bis 10, insgesamt 96 Aufgaben. Sie lernen, das Einmaleins zu nutzen, denn jede Geteiltaufgabe ist eine umgekehrte Malaufgabe.',
    classroom:
      'Zeigen Sie das Teilen zuerst mit Dingen: 12 Bonbons für drei Kinder. Neben die ersten Aufgaben schreiben die Kinder die Malaufgabe, die ihnen geholfen hat. Einige Reihen pro Tag genügen. Häufen sich Fehler bei einer Zahl, kehren Sie zu ihrer Malreihe zurück. Alle Aufgaben gehen ohne Rest auf, sodass der Blick ganz auf dem Zusammenhang mit dem Einmaleins liegt.',
    talk: [
      'Wie verteilst du 20 Äpfel auf 4 Teller?',
      'Welche Malaufgabe hilft dir bei 35 : 5?',
      'Was heißt es, in gleiche Teile zu teilen?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Division und Einmaleins.',
    related: ['mathMultiply', 'mathMultiplicationGrid', 'testMultiplicationDivision'],
  },
  mathWordProblems: {
    learn:
      'Kinder lernen, eine Aufgabe zu lesen, wichtige Zahlen zu finden, die Rechenart zu wählen und mit einem ganzen Satz zu antworten. Es geht um Pausenbrot, Uhr, Wochentage, Verkehr und Natur, sodass Mathematik im Alltag Sinn bekommt.',
    classroom:
      'Lösen Sie die erste Aufgabe gemeinsam: zweimal lesen, Zahlen und Frage unterstreichen, erst dann rechnen. Wem das Lesen schwerfällt, der arbeitet zu zweit, einer liest, einer schreibt. Die Themen passen zu Stunden über Ernährung, Zeit und Verkehr. Zum Schluss schreiben die Kinder selbst eine Aufgabe über ihre Klasse.',
    talk: [
      'Welche Wörter sagen dir, dass du addieren musst, welche, dass du subtrahieren musst?',
      'Warum antworten wir mit einem ganzen Satz?',
      'Kannst du dir eine Aufgabe zu deinem Schulweg ausdenken?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Sachaufgaben.',
    related: ['mathMoney', 'timeClockMath', 'coloringFood', 'coloringRecycle'],
  },
  mathFractions: {
    learn:
      'Kinder lernen Brüche kennen, indem sie Teile von Figuren ausmalen: Hälften, Drittel, Viertel und Sechstel. Sie schreiben Brüche auf und vergleichen solche mit gleichem Nenner. Dabei verstehen sie, dass ein Bruch gleich große Teile meint.',
    classroom:
      'Teilen Sie zuerst einen Apfel, einen Pfannkuchen oder ein Blatt Papier in Hälften und Viertel und fragen Sie, welches Stück größer ist. Auf dem Blatt wird erst ausgemalt, dann geschrieben. Beim Vergleichen zählen die gefärbten Teile, nicht nur die Zahlen: 3/8 ist weniger als 5/8, weil weniger von derselben Figur gefärbt ist. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Was ist größer: 1/2 oder 1/4 derselben Pizza?',
      'In wie viele gleiche Teile ist die Figur geteilt?',
      'Wann teilen wir etwas in zwei Hälften?',
    ],
    links:
      'Mathematik, 3.–5. Klasse: Einführung und Vergleich von Brüchen.',
    related: ['mathGeometry', 'testGrade5', 'mathDivide'],
  },
  mathGeometry: {
    learn:
      'Kinder zählen Seiten und Ecken von Dreieck, Quadrat und Rechteck, erkennen Würfel, Quader, Zylinder und Kugel und ordnen ihnen Alltagsdinge zu. Außerdem unterscheiden sie Gerade, Strecke, Strahl und Kurve.',
    classroom:
      'Bringen Sie eine Schachtel, eine Dose, einen Ball und einen Würfel mit. Die Kinder ertasten und benennen die Körper, bevor sie beginnen. Gut funktioniert eine Suche im Klassenzimmer: Wer findet die meisten Quader oder Zylinder? Linien zeigen Sie mit einer Schnur: gespannt ist sie eine Strecke, locker eine Kurve. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Wie viele Ecken hat ein Dreieck?',
      'Was im Klassenzimmer sieht aus wie ein Quader?',
      'Was unterscheidet Würfel und Quader?',
    ],
    links:
      'Mathematik, 1.–3. Klasse: Formen, Körper und Linien.',
    related: ['shapes', 'mathFractions', 'symmetry'],
  },
  mathEvenOdd: {
    learn:
      'Kinder sortieren Zahlen bis 100 nach gerade und ungerade: Sie malen Ballons aus, bilden Paare und setzen Reihen fort. Sie lernen, dass eine Zahl gerade ist, wenn alles einen Partner hat, und dass die Einerstelle entscheidet.',
    classroom:
      'Lassen Sie die Kinder sich zuerst zu zweit aufstellen: Bleibt eines übrig, ist die Zahl ungerade. Zeigen Sie dann einige Zahlen mit Plättchen. Auf dem Blatt beginnen die Kinder mit den Paaren und malen danach die Ballons aus. Schnelle prüfen, ob die Summe zweier gerader Zahlen immer gerade ist. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Woher weißt du, dass 38 gerade ist?',
      'Wenn wir 23 Kinder sind, hat dann jedes einen Partner?',
      'Welche gerade Zahl kommt nach 46?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Zahlen bis 100 und Zahlenreihen.',
    related: ['mathAddSub100', 'pattern', 'mathMultiply'],
  },
  mathMoney: {
    learn:
      'Kinder zählen Scheine und Münzen, addieren Preise von Schulsachen und berechnen das Wechselgeld. Die Beträge stehen in konvertiblen Mark (KM), der Währung von Bosnien und Herzegowina, gerechnet wird aber wie mit jeder anderen Währung.',
    classroom:
      'Richten Sie im Klassenzimmer einen kleinen Laden mit Preisschildern und Papiergeld ein. Die Kinder kaufen und bezahlen zu zweit, bevor sie das Blatt lösen. Zeigen Sie, wie man an der Kasse herausgibt: vom Preis bis zum bezahlten Betrag hochzählen. Wer früher fertig ist, plant, möglichst viele Dinge für 10 KM zu kaufen. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Wie kannst du genau 3 KM bezahlen?',
      'Wie viel bekommst du auf 5 zurück, wenn etwas 3 kostet?',
      'Warum sollte man das Wechselgeld prüfen?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Geld, Plus und Minus.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathWordProblems'],
  },
  mathRomanNumerals: {
    learn:
      'Kinder lernen römische Zahlen bis XX: Sie ordnen sie unseren Ziffern zu, schreiben Zahlen mit I, V und X und lösen leichte Aufgaben. Sie entdecken, dass ein kleineres Zeichen vor einem größeren abgezogen wird, wie bei IV und IX.',
    classroom:
      'Beginnen Sie dort, wo Kinder römischen Zahlen begegnen: an einer Turmuhr oder bei Kapiteln im Buch. Schreiben Sie I, V und X an die Tafel und lassen Sie die übrigen erraten. Erst wird zugeordnet, dann geschrieben. Als Spiel schreiben die Kinder ihr Geburtsdatum mit römischen Zahlen. Eine kleine Tabelle mit den drei Zeichen hilft am Anfang. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Warum schreibt man 4 als IV und nicht als IIII?',
      'Wo hast du schon römische Zahlen gesehen?',
      'Wie schreibst du deine Klassenstufe römisch?',
    ],
    links:
      'Mathematik, 3.–4. Klasse: römische Zahlen.',
    related: ['testGrade4', 'mathGeometry', 'timeCalendar'],
  },
  mathMultiplicationGrid: {
    learn:
      'Kinder verstehen, was Malnehmen bedeutet, bevor sie es auswendig lernen: 3 · 4 ist dasselbe wie 4 + 4 + 4. Sie zählen Punkte in Reihen und Spalten, arbeiten mit Bildgruppen und füllen eine kleine Tabelle bis 5 aus.',
    classroom:
      'Das Blatt gehört ganz an den Anfang des Einmaleins. Die Kinder legen zuerst Steine oder Plättchen in Reihen und schreiben Summe und Produkt auf. Drehen Sie ein Punktefeld um 90 Grad und fragen Sie, ob sich die Zahl der Punkte geändert hat. So entdecken die Kinder selbst, dass man die Faktoren vertauschen darf. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Wie kann man 5 + 5 + 5 kürzer schreiben?',
      'Wie viele Punkte sind es in 3 Reihen zu je 4?',
      'Wo siehst du Dinge in Reihen angeordnet?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Einführung der Multiplikation.',
    related: ['mathMultiply', 'mathDivide', 'testMultiplicationDivision'],
  },
  trace: {
    learn:
      'Kinder fahren eine gestrichelte Linie vom Käfer zur Blume nach, von leichten zu schwereren Wegen. Sie stärken Stiftführung und Auge-Hand-Koordination, die Grundlage für das spätere Schreiben.',
    classroom:
      'Am besten für Jüngere, mit einem dicken Stift. Zeigen Sie die richtige Stifthaltung und erinnern Sie daran, sich Zeit zu lassen. Zuerst folgt der Finger dem Weg. Wer die Linie verlässt, muss nichts wegradieren: Loben Sie das Gelungene und versuchen Sie den nächsten Weg. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel, sodass Kinder zwischen Bildschirm und Papier wechseln können.',
    talk: [
      'Wohin läuft der Käfer?',
      'Welcher Weg war am schwersten?',
      'Schaffst du den Weg, ohne den Stift abzusetzen?',
    ],
    links:
      'Vorschule: Feinmotorik und Vorbereitung auf das Schreiben.',
    related: ['lines', 'waves', 'dots', 'maze'],
  },
  dots: {
    learn:
      'Kinder verbinden die Punkte der Reihe nach, von 1 bis zur letzten Zahl, bis ein Bild entsteht, und malen es aus. Sie üben Zahlenfolge, Aufmerksamkeit und genaue Linien, und das Bild am Ende ist die Belohnung.',
    classroom:
      'Zeigen Sie Jüngeren, wie man die nächste Zahl erst mit dem Finger sucht. Verliert ein Kind den Faden, zählen Sie gemeinsam laut. Fragen Sie danach, was entstanden ist. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause zeichnen Sie ein paar nummerierte Punkte für eine einfache Form, etwa ein Haus oder einen Stern.',
    talk: [
      'Welche Zahl kommt nach 9?',
      'Was ist beim Verbinden entstanden?',
      'In welcher Farbe malst du das Bild aus?',
    ],
    links:
      'Mathematik und Feinmotorik, Vorschule: Zahlenfolge.',
    related: ['trace', 'maze', 'count', 'colorByNumber'],
  },
  maze: {
    learn:
      'Kinder führen einen Hasen durch das Labyrinth zur Karotte, ohne die Hecken zu überqueren. Sie planen voraus, konzentrieren sich und führen den Stift sicher, denn sie müssen einige Schritte weiterdenken.',
    classroom:
      'Raten Sie, den Weg erst mit dem Finger zu suchen und Sackgassen zu finden. Ein falscher Weg ist kein Problem: zurückgehen und neu versuchen. Zu zweit führt ein Kind, das andere prüft. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause zeichnen Sie ein einfaches Labyrinth auf Papier oder mit Kreide auf den Boden, danach zeichnet Ihr Kind eines für Sie.',
    talk: [
      'Wie hast du den richtigen Weg gefunden?',
      'Was machst du, wenn du an eine Wand kommst?',
      'Kannst du ein eigenes Labyrinth zeichnen?',
    ],
    links:
      'Vorschule und 1. Klasse: Feinmotorik, Aufmerksamkeit und Problemlösen.',
    related: ['trace', 'dots', 'differences', 'winterBreakPack'],
  },
  numbers: {
    learn:
      'Kinder lernen, Ziffern richtig zu schreiben: Sie betrachten das schwarze Muster, fahren die grauen Ziffern nach und schreiben am Ende der Reihe selbst. Sie lernen auch die Richtung des Strichs, von oben nach unten.',
    classroom:
      'Führen Sie eine Ziffer nach der anderen ein und zählen Sie dazu: Bei der 3 zeigen alle drei Finger und zählen drei Dinge. Machen Sie den Strich an der Tafel und in der Luft vor. Achten Sie auf Ziffern, die oft gespiegelt werden, wie 2, 3, 5 und 7. Eine Reihe muss nicht auf einmal fertig werden. Anfänger schreiben zuerst mit dem Finger in Sand oder Mehl.',
    talk: [
      'Wo beginnst du bei der 5?',
      'Mit wie vielen Fingern zeigst du die 8?',
      'Wo siehst du um dich herum Zahlen?',
    ],
    links:
      'Mathematik, Vorschule und 1. Klasse: Ziffern schreiben, Zahlen bis 10.',
    related: ['count', 'quantity', 'coloringNumbers', 'mathAdd10'],
  },
  latin: {
    learn:
      'Kinder lernen Form und Größe der Buchstaben: Sie betrachten das Muster, fahren graue Buchstaben nach und beenden die Reihe selbst. Dabei lernen sie die Lineatur kennen: Großbuchstaben reichen bis zur oberen Linie, kleine bis zur gestrichelten mittleren.',
    classroom:
      'Buchstaben lernt man nicht alle auf einmal. Nutzen Sie das Blatt Reihe für Reihe passend zum Buchstaben des Tages. Zeigen Sie den Strich in der Luft oder an der Tafel, dann schreibt das Kind mit dem Finger auf den Tisch und erst danach mit dem Stift. Achten Sie auf Stifthaltung und Blattlage. Zum Schluss kreist das Kind seinen schönsten Buchstaben ein.',
    talk: [
      'Welche Wörter beginnen mit diesem Buchstaben?',
      'Wo beginnt der Strich?',
      'Welcher Buchstabe fällt dir am schwersten und warum?',
    ],
    links:
      'Deutsch, 1. Klasse: erstes Schreiben.',
    related: ['initialLetterLatin', 'letterMatchLatin', 'syllablesLatin', 'coloringLatin'],
  },
  initialLetterLatin: {
    learn:
      'Kinder benennen ein Bild, hören auf den Anlaut und wählen aus drei Buchstaben den richtigen, eine Fähigkeit, die dem Lesen vorausgeht. Die Wörter auf diesem Blatt sind serbisch, zum Beispiel „sunce“ (Sonne) und „riba“ (Fisch).',
    classroom:
      'Das Blatt eignet sich für Kinder, die zu Hause Serbisch, Bosnisch oder Kroatisch sprechen. Spielen Sie zuerst mündlich: „Ich höre ein Wort, das mit M beginnt.“ Dann sprechen die Kinder jedes Wort langsam und kreisen den Buchstaben ein. Wenn es schwerfällt, dehnen Sie den ersten Laut. Mit anderen Kindern nutzen Sie nur die Bilder und suchen deutsche Wörter mit demselben Anlaut.',
    talk: [
      'Mit welchem Laut beginnt dein Name?',
      'Fallen dir drei Wörter mit S ein?',
      'Welche Bilder beginnen mit demselben Laut?',
    ],
    links:
      'Erstes Lesen, Vorschule und 1. Klasse: Anlaute; herkunftssprachlicher Unterricht.',
    related: ['latin', 'letterMatchLatin', 'syllablesLatin'],
  },
  letterMatchLatin: {
    learn:
      'Kinder verbinden große und kleine Buchstaben mit Linien und schreiben zu jedem Großbuchstaben den kleinen. Sie üben Paare, die verschieden aussehen, wie G und g oder R und r. Im zweiten Teil kommen auch die südslawischen Buchstaben Đ, Č und Ž vor.',
    classroom:
      'Setzen Sie das Blatt ein, wenn alle Buchstaben eingeführt sind. Die Kinder lesen die verbundenen Paare laut vor, und Sie heben an der Tafel die Paare mit unterschiedlicher Form hervor. Ein Alphabetstreifen auf dem Tisch hilft bei Bedarf. Schnelle schreiben ihren Namen erst in Groß-, dann in Kleinbuchstaben. Zu Hause suchen Sie beides auf Verpackungen und Schildern.',
    talk: [
      'Welche kleinen Buchstaben sehen ganz anders aus als die großen?',
      'Wann schreiben wir groß?',
      'Wie schreibst du deinen Namen in Großbuchstaben?',
    ],
    links:
      'Deutsch, 1. Klasse: große und kleine Buchstaben.',
    related: ['latin', 'initialLetterLatin', 'coloringLatin'],
  },
  syllablesLatin: {
    learn:
      'Kinder lesen eine Silbentabelle und verbinden Silben zu Wörtern, die Brücke zwischen Buchstabenkenntnis und flüssigem Lesen. Die Wörter im unteren Teil sind serbisch, zum Beispiel „riba“ (Fisch) und „raketa“ (Rakete).',
    classroom:
      'Lesen Sie die Tabelle zuerst gemeinsam laut, dann einzeln; offene Silben wie MA, SE oder TO sind auch im Deutschen eine gute Leseübung. Danach verbinden Kinder, die Serbisch, Bosnisch oder Kroatisch sprechen, die Silben, sagen das Wort und schreiben es auf. Decken Sie einen Teil der Tabelle ab, wenn ein Kind nur eine Zeile sehen soll. Ein gelesenes Wort darf gezeichnet werden.',
    talk: [
      'Wie viele Silben hat dein Name? Klatsche sie!',
      'Fällt dir ein Wort ein, das mit „ma“ beginnt?',
      'Welche Zeile war am leichtesten zu lesen?',
    ],
    links:
      'Erstes Lesen, 1. Klasse: Silben; herkunftssprachlicher Unterricht.',
    related: ['initialLetterLatin', 'latin', 'testReadingComprehension'],
  },
  lines: {
    learn:
      'Kinder ziehen gerade Linien von Bild zu Bild: vom Welpen zum Knochen, vom Hasen zur Karotte, vom Regen aus der Wolke zur Blume und von der Rakete zum Mond. Es ist eine erste Stiftübung für Kinder, die gerade lernen, einen Stift zu halten.',
    classroom:
      'Zeigen Sie Stifthaltung und Blattlage. Die Kinder folgen der Linie erst mit dem Finger, dann mit dem Stift, immer von links nach rechts oder von oben nach unten wie beim Schreiben. Loben Sie die Mühe, nicht die perfekte Linie. Das Blatt lässt sich mit verschiedenen Farben wiederholen. Zu Hause üben Sie dieselbe Bewegung mit Straßenkreide.',
    talk: [
      'Wohin will der Hase?',
      'Wo beginnt deine Linie?',
      'Welche Linie war am leichtesten?',
    ],
    links:
      'Vorschule: Feinmotorik und Vorbereitung auf das Schreiben.',
    related: ['trace', 'waves', 'outlines'],
  },
  waves: {
    learn:
      'Kinder fahren Wellen, Schleifen und Muster vom schwarzen Vorbild bis zum Ende der Reihe nach, möglichst ohne abzusetzen. Sie üben die fließende, rhythmische Bewegung, die später die Handschrift braucht.',
    classroom:
      'Machen Sie zuerst mit den Armen Wellen in der Luft, zu einem Lied oder im Zähltakt. Auf dem Papier geht es langsam. Ermüdet die Hand, machen Sie eine Pause und schütteln sie aus. Das Blatt ist ein guter Schritt zwischen geraden Linien und ersten Buchstaben. Zu Hause lassen sich dieselben Muster mit dem Finger in Sand, Mehl oder auf eine beschlagene Scheibe zeichnen.',
    talk: [
      'Welches Muster sieht aus wie Wellen im Meer?',
      'Schaffst du eine ganze Reihe, ohne abzusetzen?',
      'Wo hast du solche Muster schon gesehen?',
    ],
    links:
      'Vorschule und Beginn der 1. Klasse: Vorbereitung auf das Schreiben.',
    related: ['lines', 'trace', 'latin'],
  },
  outlines: {
    learn:
      'Kinder fahren gestrichelte Formen nach, Kreis, Quadrat, Dreieck, Herz und Stern, und benennen sie. Sie üben Striche in verschiedene Richtungen und lernen, dass ein Kreis keine Ecken hat, ein Quadrat vier.',
    classroom:
      'Das Kind zeichnet die Form zuerst in die Luft und nennt ihren Namen. Der Kreis entsteht in einem Zug, bei Quadrat und Dreieck hält man an den Ecken kurz inne. Danach werden die Formen ausgemalt. Als Spiel suchen Sie gleiche Formen im Raum: das Fenster, die Uhr. Zu Hause finden sich in der Küche Kreise, Rechtecke und Dreiecke.',
    talk: [
      'Wie viele Ecken hat ein Dreieck?',
      'Was im Zimmer ist rund?',
      'Welche Form ist am schwersten zu zeichnen?',
    ],
    links:
      'Vorschule: Feinmotorik und Formen.',
    related: ['shapes', 'colors', 'lines'],
  },
  colors: {
    learn:
      'Kinder lesen die Legende oben, erkennen die Formen und malen jede in der angegebenen Farbe aus. Sie benennen Farben und Formen und üben, bis zum Ende bei einer Regel zu bleiben.',
    classroom:
      'Prüfen Sie, ob das Kind alle Farben der Legende hat und benennen kann. Den Jüngsten hilft es, eine Form nach der anderen zu nehmen: erst alle Kreise, dann alle Quadrate. Fragen Sie danach, wie viele es von jeder Form gibt. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause gehen Sie auf die Suche: „Finde drei rote Dinge“ oder „Finde etwas Rundes und Blaues“.',
    talk: [
      'Welche Farbe haben deine Kreise?',
      'Wie viele Dreiecke sind auf dem Blatt?',
      'Was ist deine Lieblingsfarbe?',
    ],
    links:
      'Vorschule: Farben, Formen und Regeln befolgen.',
    related: ['colorByNumber', 'shapes', 'outlines'],
  },
  count: {
    learn:
      'Kinder zählen die Bilder in jeder Reihe und kreisen die richtige Zahl ein. Sie verbinden Menge und Zahl, lernen, jeden Gegenstand genau einmal zu zählen, und dass die letzte Zahl sagt, wie viele es sind.',
    classroom:
      'Das Kind berührt beim Zählen jedes Bild oder markiert es mit einem Punkt, damit nichts doppelt gezählt wird. Die erste Reihe zählen Sie gemeinsam laut. Zählen Sie vorher echte Dinge: Stifte, Bausteine, Finger. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause zählen Sie überall: Stufen, Äpfel, parkende Autos. Klappt es sicher bis fünf, geht es weiter bis zehn.',
    talk: [
      'Wie viele Bilder sind in dieser Reihe?',
      'Woher weißt du, dass du keines vergessen hast?',
      'Wie viele Finger hat eine Hand?',
    ],
    links:
      'Mathematik, Vorschule: Zählen bis 10.',
    related: ['quantity', 'numbers', 'coloringNumbers', 'adding'],
  },
  quantity: {
    learn:
      'Die Umkehrung des Zählens: Kinder sehen eine Zahl und zeichnen genau so viele Kreise, Äpfel oder Sonnen. So zeigt sich, ob sie wirklich verstehen, was eine Zahl bedeutet, oder sie nur wiedererkennen.',
    classroom:
      'Geben Sie das Blatt nach dem Zählblatt. Die Kinder zählen beim Zeichnen laut mit und hören bei der Zahl auf. Einfache Kreise reichen, schön muss es nicht sein. Danach zählt ein anderes Kind nach. Schnelle zeichnen eins mehr, als die Zahl angibt. Zu Hause bitten Sie Ihr Kind, genau fünf Löffel oder drei Äpfel zu bringen, und zählen gemeinsam nach.',
    talk: [
      'Wie viele Äpfel zeichnest du bei der 6?',
      'Woher weißt du, wann du aufhören musst?',
      'Kannst du eins weniger als 5 zeichnen?',
    ],
    links:
      'Mathematik, Vorschule und 1. Klasse: Zahl und Menge.',
    related: ['count', 'numbers', 'adding', 'compareNumbers'],
  },
  adding: {
    learn:
      'Kinder zählen die Bilder links und rechts vom Pluszeichen und schreiben auf, wie viele es zusammen sind. Dieses Addieren mit Bildern kommt vor dem Rechnen mit Zahlen und zeigt, dass Plus zwei Gruppen zusammenfügt.',
    classroom:
      'Addieren Sie zuerst echte Dinge: zwei Stifte und drei Stifte, wie viele sind das? Die Kinder zählen die linke Gruppe und rechts weiter. Später beginnen sie nicht mehr bei eins, sondern bei der Zahl der linken Gruppe. Das Blatt gehört auch zum Paket für die Winterferien. Zu Hause addieren Sie Alltagsdinge, etwa zwei Löffel auf dem Tisch und noch drei.',
    talk: [
      'Was bedeutet das Pluszeichen?',
      'Wie viel sind 3 und noch 2?',
      'Wie kannst du schneller zählen?',
    ],
    links:
      'Mathematik, Vorschule und 1. Klasse: Addition bis 10.',
    related: ['subtraction', 'mathAdd10', 'mathHouses', 'count'],
  },
  subtraction: {
    learn:
      'Kinder sehen, wie viele Bilder es sind und wie viele durchgestrichen wurden, und zählen den Rest. Das Bild zeigt, was Minus bedeutet: Etwas geht weg, und wir zählen, was bleibt.',
    classroom:
      'Nehmen Sie zuerst echte Dinge weg: fünf Äpfel auf dem Tisch, zwei essen wir, wie viele bleiben? Das Kind deckt durchgestrichene Bilder mit dem Finger ab und zählt die anderen. Fragen Sie nach einigen Reihen, ob es die Antwort ohne Zählen weiß. Das Blatt führt zum Rechnen nur mit Zahlen. Zu Hause wird erst geraten, dann nachgezählt.',
    talk: [
      'Wie viele bleiben, wenn drei durchgestrichen sind?',
      'Was bedeutet das Minuszeichen?',
      'Kannst du zu dieser Aufgabe eine Geschichte erzählen?',
    ],
    links:
      'Mathematik, Vorschule und 1. Klasse: Subtraktion bis 10.',
    related: ['adding', 'mathSub10', 'mathMissing'],
  },
  compareNumbers: {
    learn:
      'Kinder zählen die Bilder auf beiden Seiten und setzen das Zeichen für kleiner, größer oder gleich ein. Weil sie zuerst zählen, bekommt das Zeichen einen klaren Sinn: Die offene Seite zeigt zur größeren Gruppe.',
    classroom:
      'Das Zeichen kann ein hungriges Maul sein, das sich dem größeren Haufen zuwendet. Lassen Sie es zuerst in Worten sagen: „Links sind mehr“ oder „Es sind gleich viele“. Fällt es schwer, verbinden Sie die Bilder paarweise: Welche Gruppe hat etwas übrig? Schnelle vergleichen Zahlen ohne Bilder. Zu Hause vergleichen Sie zwei Häufchen Knöpfe oder Bausteine.',
    talk: [
      'Wo sind mehr Bilder?',
      'Wann schreiben wir das Gleichheitszeichen?',
      'Welche Zahl ist größer, 7 oder 9?',
    ],
    links:
      'Mathematik, 1. Klasse: Zahlenvergleich bis 10.',
    related: ['count', 'missingNumbers', 'mathNumberLine'],
  },
  missingNumbers: {
    learn:
      'Kinder ergänzen die fehlenden Zahlen in den Waggons eines Zuges von 1 bis 10 und schreiben dann Vorgänger und Nachfolger auf. Sie üben die Zahlenfolge und die Begriffe „eins weniger“ und „eins mehr“.',
    classroom:
      'Bilden Sie zuerst einen Zug aus Kindern: Jedes hält eine Zahlenkarte, alle stellen sich der Reihe nach auf. Eines tritt heraus, die anderen erraten, welche Zahl fehlt. Auf dem Blatt zählen die Kinder laut die Waggons entlang. Vorgänger und Nachfolger zeigen Sie an der Zahlenreihe an der Wand. Zu Hause zählen Sie Stufen, halten plötzlich an und fragen nach der nächsten Zahl.',
    talk: [
      'Welche Zahl kommt vor der 6?',
      'Welche Zahl ist um eins größer als 8?',
      'Welche Zahl fehlt im Zug?',
    ],
    links:
      'Mathematik, 1. Klasse: Zahlen bis 10, Vorgänger und Nachfolger.',
    related: ['mathNumberLine', 'compareNumbers', 'numbers'],
  },
  sizes: {
    learn:
      'Kinder schreiben die Zahlen von 1 bis 4 unter die Bilder, vom kleinsten zum größten. Sie üben Vergleichen und Ordnen, die Vorstufe zum Messen, und verwenden die Wörter kleiner, größer, am kleinsten und am größten.',
    classroom:
      'Ordnen Sie zuerst echte Dinge: Stifte, Schachteln oder Kinder nach Größe. Regen Sie Sätze an: „Dieser ist größer als jener.“ Auf dem Blatt suchen die Kinder erst das kleinste und das größte Bild, dann die übrigen. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause stellt Ihr Kind Schuhe, Töpfe oder Löffel der Größe nach auf und erklärt die Reihenfolge.',
    talk: [
      'Welches Bild ist am kleinsten?',
      'Wer ist in deiner Familie am größten?',
      'Wie kannst du prüfen, was größer ist?',
    ],
    links:
      'Mathematik, Vorschule: Vergleichen und Ordnen nach Größe.',
    related: ['pattern', 'count', 'compareNumbers'],
  },
  pattern: {
    learn:
      'Kinder sehen, wie sich Bilder wiederholen, und zeichnen in die leeren Kästchen, was als Nächstes kommt. Sie entdecken die Regel, eine Grundlage des mathematischen Denkens, und lernen, sie in Worte zu fassen.',
    classroom:
      'Bauen Sie zuerst ein Muster aus zweifarbigen Bausteinen oder aus stehenden und sitzenden Kindern. Alle sprechen es im Rhythmus mit. Auf dem Blatt sagen die Kinder die Regel, bevor sie zeichnen. Schnelle erfinden ein Muster für ein anderes Kind. Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause legen Sie Löffel, Gabel, Löffel, Gabel oder fädeln Perlen in zwei Farben auf.',
    talk: [
      'Was kommt in dieser Reihe als Nächstes?',
      'Wie lautet die Regel?',
      'Kannst du ein eigenes Muster aus zwei Farben machen?',
    ],
    links:
      'Mathematik, Vorschule: Muster und Regeln.',
    related: ['odd', 'sizes', 'mathEvenOdd'],
  },
  odd: {
    learn:
      'In jeder Reihe gehört ein Bild nicht dazu. Kinder finden es, kreisen es ein und erklären, warum. Sie üben das Sortieren nach Merkmalen und das Sprechen, weil sie einen Grund nennen müssen.',
    classroom:
      'Am wichtigsten ist die Erklärung, bitten Sie also um einen ganzen Satz. Manchmal gibt es mehr als eine gute Antwort; lassen Sie jede gelten, die gut begründet ist. Das Blatt eignet sich für Partnerarbeit und gehört auch zum Paket für die Winterferien. Zu Hause legen Sie drei Löffel und einen Stift auf den Tisch, Ihr Kind findet, was nicht passt, dann tauschen Sie die Rollen.',
    talk: [
      'Warum passt dieses Bild nicht dazu?',
      'Was haben die anderen gemeinsam?',
      'Kannst du dir eine eigene Reihe ausdenken?',
    ],
    links:
      'Vorschule und 1. Klasse: Logik, Sortieren und Sprechen.',
    related: ['match', 'pattern', 'differences'],
  },
  match: {
    learn:
      'Kinder verbinden Bilder, die zusammengehören, etwa Hund und Knochen oder Regen und Regenschirm. Sie üben logisches Verknüpfen und erweitern ihren Wortschatz, indem sie Dinge benennen und den Zusammenhang erklären.',
    classroom:
      'Das Kind benennt zuerst alle Bilder und sagt nach dem Verbinden, warum die Paare zusammengehören. Die Linie führt von Punkt zu Punkt und schult die Genauigkeit. Als Spiel nennen Sie einen Gegenstand, und die Kinder suchen den Partner: Zahnbürste und Zahnpasta, Schuh und Socke. Zu Hause suchen Sie gemeinsam Paare in der Wohnung.',
    talk: [
      'Warum gehören Regen und Regenschirm zusammen?',
      'Was gehört zu einem Schuh?',
      'Fällt dir ein eigenes Paar ein?',
    ],
    links:
      'Vorschule: Logik, Verknüpfen und Sprechen.',
    related: ['odd', 'shapes', 'lines'],
  },
  shapes: {
    learn:
      'Kinder ordnen jedem Bild seinen Schatten zu. Sie üben, Formen und Umrisse genau zu sehen. Das hilft später bei Buchstaben, die sich nur in einem Detail unterscheiden, wie b und d.',
    classroom:
      'Spielen Sie zuerst mit Schatten: Beleuchten Sie einen Gegenstand mit der Taschenlampe und lassen Sie raten. Fragen Sie beim Blatt, woran man den Schatten erkennt: Ohren, Schwanz, Henkel. Kommt ein Kind nicht weiter, hilft die Frage: „Welcher Schatten hat das auch?“ Dieselbe Aufgabe gibt es auf dieser Seite als Spiel. Zu Hause werfen Spielzeuge abends Schatten an die Wand, und Sie raten abwechselnd.',
    talk: [
      'Woran hast du den Schatten erkannt?',
      'Warum hat ein Schatten keine Farbe?',
      'Wann siehst du deinen eigenen Schatten?',
    ],
    links:
      'Vorschule: visuelle Wahrnehmung und Vorbereitung auf das Lesen.',
    related: ['outlines', 'match', 'differences'],
  },
  differences: {
    learn:
      'Kinder vergleichen das obere und das untere Bild und kreisen fünf Unterschiede ein. Sie üben Aufmerksamkeit, Geduld und das schrittweise Betrachten eines Bildes statt zufälligen Suchens.',
    classroom:
      'Raten Sie, Teil für Teil zu suchen: erst die linke obere Ecke, dann die rechte. Sind es weniger als fünf, nennen Sie den Bereich, in dem noch etwas fehlt. Danach beschreiben die Kinder jeden Unterschied in Worten. Das Blatt gehört auch zum Paket für die Winterferien. Zu Hause legen Sie fünf Dinge auf den Tisch, nehmen eines weg, während Ihr Kind die Augen schließt, und fragen, was sich geändert hat.',
    talk: [
      'Welchen Unterschied hast du zuerst gefunden?',
      'Wie hast du gesucht?',
      'Welcher Unterschied war am schwersten zu finden?',
    ],
    links:
      'Vorschule und 1. Klasse: Aufmerksamkeit und Beobachtung.',
    related: ['odd', 'symmetry', 'copy', 'maze'],
  },
  symmetry: {
    learn:
      'Auf dem Gitter ist nur die linke Hälfte gezeichnet, und Kinder ergänzen die rechte wie im Spiegel, indem sie Kästchen zählen. Sie lernen Symmetrie kennen und üben links, rechts, oben und unten.',
    classroom:
      'Stellen Sie einen kleinen Spiegel auf die gestrichelte Linie und zeigen Sie, wie sich die Hälfte ergänzt. Oder falten Sie Papier über einem Farbklecks zu einem Schmetterling. Die Kinder arbeiten Punkt für Punkt und zählen ab der Spiegellinie. Schnelle zeichnen eine Hälfte, die ein anderes Kind ergänzt. Zu Hause falten Sie Papier, zeichnen ein halbes Herz an den Falz und schneiden es aus.',
    talk: [
      'Was ist auf diesem Blatt der Spiegel?',
      'Wie viele Kästchen sind es von der Linie bis zu diesem Punkt?',
      'Was in der Natur ist symmetrisch?',
    ],
    links:
      'Mathematik, Vorschule bis 2. Klasse: Symmetrie und Arbeiten im Gitter.',
    related: ['copy', 'mathGeometry', 'differences'],
  },
  copy: {
    learn:
      'Kinder übertragen eine Zeichnung vom linken Gitter ins leere rechte, Kästchen für Kästchen und von derselben Ecke aus. Sie üben Orientierung, Aufmerksamkeit und Genauigkeit, wichtig für Schreiben und Geometrie.',
    classroom:
      'Zeigen Sie das Abzählen: „Von der Ecke drei Kästchen nach rechts, zwei nach unten.“ Die ersten Linien zeichnen Sie gemeinsam. Fällt es schwer, markieren Sie in beiden Gittern dieselbe Startecke farbig. Zum Vergleich halten die Kinder das fertige Blatt gegen das Licht. Schnelle zeichnen eine Vorlage für andere. Zu Hause genügt kariertes Papier, beginnen Sie mit einem Haus oder einer Treppe.',
    talk: [
      'Wo hast du angefangen?',
      'Woher wusstest du, wohin die nächste Linie geht?',
      'Was war am schwersten zu übertragen?',
    ],
    links:
      'Mathematik, Vorschule bis 2. Klasse: Arbeiten im Gitter.',
    related: ['symmetry', 'mathGeometry', 'dots'],
  },
  testGrade1: {
    learn:
      'Der Test vermittelt nichts Neues, sondern zeigt, was ein Kind bei Zahlen, Buchstaben und Lauten, beim Rechnen bis 20 und bei ersten Sätzen beherrscht. Er übt auch selbstständiges Arbeiten: Aufgabe lesen, zu Ende lösen und prüfen.',
    classroom:
      'Geben Sie allen dasselbe Blatt; jedes Kind beginnt bei Stufe I und geht so weit, wie es kann. Niemand wird herausgestellt, und Sie sehen in einer Stunde, wo die Klasse steht. Wer bei Stufe I stehen bleibt, bekommt Übungen, wer Stufe III schafft, schwerere Aufgaben. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Die Rechenaufgaben lassen sich in jeder Sprache nutzen, die Leseaufgaben passen zu Kindern, die Serbisch, Bosnisch oder Kroatisch lernen.',
    talk: [
      'Welche Aufgabe war am leichtesten, welche am schwersten?',
      'Wie hast du deine Rechnung geprüft?',
      'Was möchtest du dieses Jahr noch lernen?',
    ],
    links:
      'Mathematik und erstes Lesen, 1. Klasse.',
    related: ['syllablesLatin', 'mathAdd10', 'mathAddSub20', 'testMathOperations'],
  },
  testGrade2: {
    learn:
      'Kinder zeigen, wie sicher sie bis 100 rechnen, mit und ohne Zehnerübergang, ob sie Nomen und Satzarten erkennen und Nutz- und Wildtiere sowie die Himmelsrichtungen kennen. Stufe III verlangt eine Aufgabe in zwei Schritten und das Verbessern eines Satzes.',
    classroom:
      'Nutzen Sie den Test am Ende eines Themas oder Halbjahres. Erklären Sie vorher, dass die Stufen schwerer werden und nicht alle fertig werden müssen. Lesen Sie langsamen Lesern die Anweisungen vor. Bilden Sie danach Übungsgruppen nach erreichter Stufe. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Die Zahlenaufgaben funktionieren in jeder Sprache, der Sprachteil richtet sich an Lernende des Serbischen, Bosnischen oder Kroatischen.',
    talk: [
      'Wie rechnest du über den Zehner?',
      'Woran erkennst du ein Nomen?',
      'Welche Stufe hat dir am meisten Spaß gemacht?',
    ],
    links:
      'Mathematik (Zahlen bis 100), Grammatik und Sachunterricht, 2. Klasse.',
    related: ['mathAddSub100', 'mathPyramids', 'testLanguageGrammar'],
  },
  testGrade3: {
    learn:
      'Der Test umfasst Malnehmen und Teilen, Ausdrücke mit Klammern, Verben, Nomen und Landschaftsformen. Stufe III enthält Sachaufgaben, bei denen Kinder verstehen müssen, wie Mal und Geteilt zusammenhängen.',
    classroom:
      'Der Test eignet sich als Wiederholung am Ende des Halbjahres. Lösen Sie vorher gemeinsam eine ähnliche Aufgabe mit Klammern, denn dort passieren die meisten Fehler. Bei der Rückgabe verbessert jedes Kind einen Fehler in einer anderen Farbe. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Die Rechenaufgaben sind ohne Text lösbar, für den Rest übersetzen Sie die Anweisungen oder nutzen das Blatt mit Kindern, die die Sprache lernen.',
    talk: [
      'Warum rechnen wir zuerst, was in der Klammer steht?',
      'Wie prüfst du Geteilt mit Mal?',
      'Welchen Fehler hast du verbessert?',
    ],
    links:
      'Mathematik, Grammatik und Sachunterricht, 3. Klasse.',
    related: ['mathMultiply', 'mathDivide', 'mathWordProblems', 'testMultiplicationDivision'],
  },
  testGrade4: {
    learn:
      'Der Test zeigt, wie sicher Kinder bei mehrstelligen Zahlen, schriftlichem Malnehmen und Teilen, Umfang und Fläche, Subjekt und Prädikat, den Organen des Menschen und der Fotosynthese sind. Stufe III zeigt, wer Wissen anwendet und nicht nur wiedererkennt.',
    classroom:
      'Geben Sie der ganzen Klasse dasselbe Blatt und genug Zeit, denn schriftliches Teilen braucht Konzentration. Lesen Sie die Anweisungen der Stufe III vor. Nach der Rückgabe findet und verbessert jedes Kind einen eigenen Fehler. Die Ergebnisse helfen bei der Planung von Förder- und Fordergruppen. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Zahlen- und Geometrieaufgaben lassen sich leicht in jeder Sprache nutzen.',
    talk: [
      'Wie prüfst du das Ergebnis einer schriftlichen Division?',
      'Wie findest du Subjekt und Prädikat?',
      'Was geben Pflanzen einem Ökosystem?',
    ],
    links:
      'Mathematik, Grammatik und Sachunterricht, 4. Klasse.',
    related: ['testGrade3', 'testGrade5', 'testReadingComprehension', 'mathRomanNumerals'],
  },
  testGrade5: {
    learn:
      'Eine Überprüfung des Stoffs der 5. Klasse: Brüche mit gleichen und verschiedenen Nennern, Dezimalzahlen, Winkel, Fälle, Satzglieder und Kartenmaßstab. Sie zeigt, wie gut ein Kind auf die nächste Schulstufe vorbereitet ist.',
    classroom:
      'Am besten passt der Test als Abschluss in die letzten Schulwochen. Wiederholen Sie vorher einmal den Kartenmaßstab. Die Ergebnisse können Sie den Eltern nach Stufen mitgeben: was sicher sitzt und was über den Sommer wiederholt werden sollte. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Brüche, Dezimalzahlen und Maßstab funktionieren in jeder Sprache, die Aufgabe zu den Fällen gehört zur serbischen Grammatik.',
    talk: [
      'Woher weißt du, welcher von zwei Brüchen größer ist?',
      'Was sagt dir der Maßstab einer Karte?',
      'Worauf freust du dich in der nächsten Klasse?',
    ],
    links:
      'Mathematik, Grammatik und Geografie, 5. Klasse.',
    related: ['testGrade4', 'mathFractions', 'mathGeometry', 'testReadingComprehension'],
  },
  testMathOperations: {
    learn:
      'Kinder zeigen, wie sicher sie addieren und subtrahieren: auf Stufe I bis 20, auf Stufe II bis 100 mit Klammern und unbekannter Zahl, auf Stufe III mit einer längeren Sachaufgabe und einem Rätsel zu drei aufeinanderfolgenden Zahlen, bei dem man probieren und prüfen muss.',
    classroom:
      'Nutzen Sie den Rest der Stunde, um die Lösungen gemeinsam durchzugehen. Das Zahlenrätsel ist auch eine gute Herausforderung für alle: Wer es löst, erklärt den Gedankengang. Das Blatt kann Hausaufgabe vor einer Klassenarbeit sein. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Die meisten Aufgaben sind reine Rechnungen, die Sachaufgabe lesen Sie übersetzt vor.',
    talk: [
      'Was rechnest du zuerst, wenn Klammern dastehen?',
      'Wie hast du die unbekannte Zahl gefunden?',
      'Wie hast du die drei aufeinanderfolgenden Zahlen gefunden?',
    ],
    links:
      'Mathematik, 1.–2. Klasse: Plus und Minus bis 20 und 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathMissing', 'mathPyramids'],
  },
  testLanguageGrammar: {
    learn:
      'Der Test prüft Grammatik auf drei Stufen: Satzzeichen und Großschreibung, dann Nomen, Verben und Adjektive mit Geschlecht und Zahl, schließlich Fehler verbessern und eine kurze Beschreibung schreiben. Er behandelt die serbische, nicht die deutsche Grammatik.',
    classroom:
      'Gedacht ist er für Kinder, die Serbisch, Bosnisch oder Kroatisch lernen, im herkunftssprachlichen Unterricht oder zu Hause. Wiederholen Sie vorher zu jeder Satzart ein Beispiel und lassen Sie genug Zeit für die Beschreibung auf Stufe III. Lesen Sie danach mit Zustimmung der Kinder einige Texte vor und suchen Sie die schönsten Adjektive. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Woran erkennst du einen Fragesatz?',
      'Wann schreiben wir im Serbischen groß?',
      'Mit welchen Adjektiven würdest du dein Klassenzimmer beschreiben?',
    ],
    links:
      'Serbisch als Erst- oder Herkunftssprache, 2.–3. Klasse: Satz, Wortarten und Rechtschreibung.',
    related: ['testGrade2', 'testGrade3', 'testReadingComprehension'],
  },
  testNatureSociety: {
    learn:
      'Der Test behandelt belebte und unbelebte Natur, Lebensräume, Pflanzenteile, Nutz- und Wildtiere sowie Tag, Nacht und Zeit. Auf Stufe III erklären Kinder mit eigenen Worten. So zeigt sich, ob sie verstehen oder nur Begriffe kennen.',
    classroom:
      'Setzen Sie ihn am Ende eines Themas über Lebewesen oder zur Wiederholung am Jahresende ein. Jüngeren lesen Sie die Fragen vor. Die Antworten der Stufe III sind ein guter Gesprächsanlass: Was können wir tun, um die Natur bei uns zu schützen? Danach passt ein kurzer Spaziergang, bei dem die Kinder Pflanzen und Tiere aus dem Test suchen. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt.',
    talk: [
      'Welche Teile hat eine Pflanze, und wozu dienen sie?',
      'Was geben uns Kuh, Huhn und Schaf?',
      'Wie hilfst du, Wasser sauber zu halten?',
    ],
    links:
      'Sachunterricht, 1.–3. Klasse: Pflanzen, Tiere und Naturschutz.',
    related: ['coloringRecycle', 'coloringSeasons', 'coloringForestAnimals', 'coloringEarth'],
  },
  testReadingComprehension: {
    learn:
      'Anhand einer kurzen Fabel über eine fleißige Biene und eine sorglose Ameise zeigt der Test, wie viel ein Kind versteht: Figuren, Jahreszeit und Fakten auf Stufe I, Reihenfolge und Ursachen auf Stufe II, die Lehre und eine eigene Meinung auf Stufe III.',
    classroom:
      'Die Kinder lesen die Fabel zweimal still, bevor sie antworten. Geht es Ihnen nur um das Verstehen, lesen Sie sie langsamen Lesern vor. Sprechen Sie danach über die Lehre: Sind alle einverstanden, und warum? Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Auch die Fabel selbst ist serbisch, das Blatt eignet sich also für Kinder, die Serbisch, Bosnisch oder Kroatisch lernen.',
    talk: [
      'Wer sind die Hauptfiguren?',
      'Warum ist es so ausgegangen?',
      'Stimmst du der Lehre der Fabel zu?',
    ],
    links:
      'Serbisch als Erst- oder Herkunftssprache, 2.–4. Klasse: Leseverständnis.',
    related: ['testLanguageGrammar', 'syllablesLatin', 'testGrade2'],
  },
  testMultiplicationDivision: {
    learn:
      'Der Test hat drei Stufen: einfaches Malnehmen und Teilen, dann Rechenreihenfolge, Vergleiche und unbekannte Zahlen, schließlich schwierigere Aufgaben. Er zeigt, ob ein Kind versteht, wie Mal und Geteilt zusammengehören.',
    classroom:
      'Geben Sie ihn erst, wenn das Einmaleins geübt ist, nicht direkt nach der Einführung. Wer bei Stufe I stehen bleibt, braucht mehr Übung mit den Einmaleins-Blättern, wer Stufe III schafft, ist bereit für schwerere Sachaufgaben. Die Rechenreihenfolge ist eine häufige Fehlerquelle, wiederholen Sie sie vorher an der Tafel. Beachten Sie: Der Text auf diesem Blatt ist auf Serbisch gedruckt. Die meisten Aufgaben sind reine Rechnungen.',
    talk: [
      'Welche zwei Geteiltaufgaben ergeben sich aus 4 · 6 = 24?',
      'Was rechnen wir zuerst, Mal oder Plus?',
      'Wie hast du die unbekannte Zahl gefunden?',
    ],
    links:
      'Mathematik, 2.–3. Klasse: Multiplikation und Division.',
    related: ['mathMultiply', 'mathDivide', 'mathMultiplicationGrid', 'mathWordProblems'],
  },
};
