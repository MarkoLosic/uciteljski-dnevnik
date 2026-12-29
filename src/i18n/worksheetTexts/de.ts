import { subjectTextDe } from '../subjectText/de';
import { mathGeneratorDe } from '../mathGenerator/de';
import { worksheetGuidesDe } from '../worksheetGuides/de';
import { subjectSheets } from '../subjectSheets';
import { worksheetAboutDe } from '../worksheetAbout/de';
import { worksheetCategoriesDe } from '../worksheetCategories/de';
import type { WorksheetTexts } from './sr';

export const worksheetTextsDe: WorksheetTexts = {
  // „O ovom listu“ za roditelje i učitelje.
  about: worksheetAboutDe,
  // Uvodi tematskih stranica (src/games/categories.ts).
  categories: worksheetCategoriesDe,
  // Proširen tekst ispod lista.
  guides: worksheetGuidesDe,
  // Prevod teksta u crtežima listova po predmetima; null = tekst ostaje na srpskom.
  subjectText: subjectTextDe,
  // Generator listića iz matematike.
  generator: mathGeneratorDe,
  labels: {
    dayParts: {
      morning: 'Morgen',
      noon: 'Mittag',
      evening: 'Abend',
      night: 'Nacht',
    },
    routine: {
      wakeUp: 'Aufstehen',
      breakfast: 'Frühstück',
      school: 'Schule',
      lunch: 'Mittagessen',
      play: 'Spielen',
      sleep: 'Schlafen',
    },
    weekdays: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
    yesterday: 'Gestern:',
    today: 'Heute:',
    tomorrow: 'Morgen:',
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
    seasons: {
      winter: 'Winter',
      spring: 'Frühling',
      summer: 'Sommer',
      autumn: 'Herbst',
    },
    year: 'Jahr',
    birthday: 'Mein Geburtstag ist im:',
    handWash: {
      wet: 'Hände nass machen',
      soap: 'Einseifen',
      rub: 'Gut reiben',
      dry: 'Abspülen, abtrocknen',
    },
    traffic: {
      stop: 'STOPP!',
      wait: 'ACHTUNG!',
      go: 'GEH!',
    },
    food: {
      everyday: 'Jeden Tag',
      sometimes: 'Manchmal',
    },
    bins: {
      paper: 'Papier',
      plastic: 'Plastik',
      glass: 'Glas',
    },
    feelings: {
      happy: 'Fröhlich',
      sad: 'Traurig',
      angry: 'Wütend',
      scared: 'Ängstlich',
      surprised: 'Überrascht',
      calm: 'Ruhig',
    },
    feelToday: 'Heute fühle ich mich:',
    answer: 'Antwort:',
    calculation: 'Rechnung:',
    daysOrder: {
      neighbours: 'Schreibe den Tag davor und den Tag danach.',
      missingMonth: 'Schreibe den fehlenden Monat.',
      monthSeason: 'Verbinde jeden Monat mit seiner Jahreszeit.',
    },
    calendarTasks: [
      'Welcher Wochentag ist der 1.?',
      'Welcher Tag ist der 15.?',
      'Kreise alle Sonntage ein. Wie viele gibt es in diesem Monat?',
      'Male alle Samstage und Sonntage gelb an.',
      'Wie viele Tage hat dieser Monat?',
      'Heute ist der 10. Welches Datum ist genau in einer Woche?',
      'Welches Datum war zwei Tage vor dem 20.?',
    ],
    wordProblems: [
      'In der Pause hat Mia 3 Äpfel und Luka 4 Bananen gegessen. Wie viele Früchte haben sie zusammen gegessen?',
      'Auf dem Teller lagen 12 Karotten. Die Kinder haben 5 gegessen. Wie viele Karotten liegen noch auf dem Teller?',
      'Eine Woche hat 7 Tage. Wie viele Tage haben 3 Wochen?',
      'Anna trainiert jede Woche 2-mal. Wie oft trainiert sie in 4 Wochen?',
      'Der Unterricht beginnt um 8 Uhr und dauert 4 Stunden. Um wie viel Uhr endet er?',
      'Ein Jahr hat 12 Monate und 4 Jahreszeiten. Wie viele Monate dauert eine Jahreszeit?',
      'Die Klasse hat 18 Plastikflaschen und 9 Gläser gesammelt. Wie viele Verpackungen sind das zusammen?',
      'An der Ampel warteten 15 Autos. Bei Grün fuhren 9 Autos los. Wie viele Autos warteten noch?',
      'Wir waschen unsere Hände mindestens 20 Sekunden lang. Wie viele Sekunden sind das, wenn wir sie 3-mal am Tag waschen?',
      'Luka ist um 9 Uhr abends eingeschlafen und um 7 Uhr morgens aufgewacht. Wie viele Stunden hat er geschlafen?',
    ],
    winterPack: {
      day: 'Tag',
      planHeading: 'Mein Plan für die Winterferien',
      planHint: 'Die Reihenfolge ist frei. Wichtig ist ein Blatt pro Tag.',
      parentsTitle: 'Für Eltern',
      parentsText: 'Ein Blatt pro Tag, 15 bis 20 Minuten, reicht völlig. Setzen Sie sich neben Ihr Kind, fragen Sie, wie es überlegt hat, und loben Sie die Mühe, nicht nur die richtige Antwort. Das Paket ist für Vorschulkinder und Erstklässler (5–7 Jahre).',
      diplomaTitle: 'Urkunde',
      diplomaText: 'Alle Blätter sind fertig. Super! Den Namen auf die Linie schreiben und den Schneemann ausmalen.',
      diplomaHeading: 'URKUNDE',
      diplomaFor: 'verliehen an',
      diplomaReason: 'für das erfolgreich bearbeitete Winterferien-Paket',
      signature: 'Unterschrift der Eltern',
    },
    wildAnimals: {
      coverTitle: 'Wilde Tiere',
      coverSubtitle: 'Ein Malbuch mit 12 Tieren aus heimischen Wäldern und fernen Ländern',
      drawTitle: 'Male dein eigenes wildes Tier',
      drawName: 'Mein Tier heißt:',
      animals: {
        bear: { name: 'Bär', fact: 'Braunbären leben auch in den Wäldern von Bosnien und Herzegowina. Den Winter verschlafen sie in einer Höhle.' },
        giraffe: { name: 'Giraffe', fact: 'Die Giraffe ist das höchste Tier der Welt. Sie frisst Blätter ganz oben aus den Baumkronen.' },
        owl: { name: 'Eule', fact: 'Eulen jagen nachts. Sie können ihren Kopf fast ganz nach hinten drehen.' },
        lion: { name: 'Löwe', fact: 'Löwen leben in Rudeln. Ihr Brüllen ist kilometerweit zu hören.' },
        hedgehog: { name: 'Igel', fact: 'Ein Igel hat Tausende Stacheln. Wenn er Angst hat, rollt er sich zu einer Kugel zusammen.' },
        zebra: { name: 'Zebra', fact: 'Jedes Zebra hat seine eigenen Streifen. Keine zwei sind gleich.' },
        wolf: { name: 'Wolf', fact: 'Wölfe leben im Rudel. Mit Heulen rufen sie die anderen Wölfe.' },
        crocodile: { name: 'Krokodil', fact: 'Ein Krokodil liegt stundenlang im Wasser, nur Augen und Nase schauen heraus.' },
        squirrel: { name: 'Eichhörnchen', fact: 'Im Herbst versteckt das Eichhörnchen Nüsse und Eicheln für den Winter.' },
        elephant: { name: 'Elefant', fact: 'Der Elefant ist das größte Landtier. Mit dem Rüssel trinkt und duscht er.' },
        penguin: { name: 'Pinguin', fact: 'Pinguine können nicht fliegen, aber sie tauchen und schwimmen hervorragend.' },
        monkey: { name: 'Affe', fact: 'Affen springen geschickt von Ast zu Ast.' },
      },
    },
    forestAnimals: {
      bear: { name: 'Bärchen', fact: 'Bärenjunge kommen im Winter in einer Höhle zur Welt und bleiben fast zwei Jahre bei ihrer Mutter.' },
      fox: { name: 'Fuchs', fact: 'Füchse hören hervorragend. Sie hören sogar eine Maus, die sich unter dem Schnee bewegt.' },
      hedgehog: { name: 'Igel', fact: 'Igel fressen Käfer und Schnecken und sind deshalb echte Gartenfreunde.' },
      owl: { name: 'Eule', fact: 'Eulen fliegen dank ihrer weichen Federn fast lautlos.' },
      rabbit: { name: 'Häschen', fact: 'Hasen drehen ihre langen Ohren in alle Richtungen und hören Gefahr schon von Weitem.' },
      fawn: { name: 'Rehkitz', fact: 'Ein Rehkitz hat weiße Tupfen im Fell und kann sich so besser im Gras verstecken.' },
      squirrel: { name: 'Eichhörnchen', fact: 'Eichhörnchen finden nicht alle vergrabenen Nüsse wieder, und aus manchen wachsen neue Bäume.' },
      raccoon: { name: 'Waschbär', fact: 'Waschbären stammen aus Nordamerika. Sie betasten ihr Futter oft im Wasser.' },
      frog: { name: 'Fröschchen', fact: 'Ein Frosch ist zuerst eine Kaulquappe im Wasser und bekommt erst später Beine.' },
    },
    puppies: {
      bone: { title: 'Welpe mit Knochen', note: 'Denk dir einen Namen für diesen Welpen aus und sag ihn laut.' },
      ball: { title: 'Ballspiel', note: 'Welches Spiel spielst du am liebsten mit Freunden?' },
      basket: { title: 'Süße Träume im Korb', note: 'Welpen schlafen bis zu 18 Stunden am Tag. Male die Decke in warmen Farben aus.' },
      glasses: { title: 'Welpe mit Brille', note: 'Welche Farben wählst du für die Brille, die Fliege und die Blumen?' },
      bath: { title: 'Badezeit', note: 'Hunde werden mit speziellem Hundeshampoo gebadet, nicht mit unserem.' },
      rain: { title: 'Spaziergang im Regen', note: 'Was brauchst du, wenn es regnet? Male es neben den Welpen.' },
      swing: { title: 'Auf der Schaukel im Park', note: 'Auf dem Ast sitzt ein kleiner Vogel. Finde ihn und male ihn aus.' },
      skateboard: { title: 'Skateboard fahren', note: 'Der Welpe trägt einen Helm. Was trägst du beim Fahrrad- oder Inlinerfahren?' },
      friends: { title: 'Beste Freunde', note: 'Hund und Katze können beste Freunde sein. Wer ist dein bester Freund?' },
    },
    cars: {
      car: { title: 'Fröhliches Auto', note: 'Welche Farbe bekommt das Auto? Welche Farbe hat dein Lieblingsauto?' },
      race: { title: 'Rennauto', note: 'Am Ziel wird eine Flagge mit schwarzen und weißen Kästchen geschwenkt. Zähle die Wolken am Himmel.' },
      fire: { title: 'Feuerwehrauto', note: 'Die Feuerwehr erreicht man unter der Nummer 112. Feuerwehrautos sind meistens rot.' },
      police: { title: 'Polizeiauto', note: 'Die Polizei erreicht man unter der Nummer 110. Finde den Stern an der Tür und male ihn aus.' },
      bus: { title: 'Schulbus', note: 'Wie kommst du in die Schule oder in den Kindergarten: zu Fuß, mit dem Auto oder mit dem Bus?' },
      excavator: { title: 'Bagger', note: 'Der Bagger gräbt mit einer großen Schaufel. Was würdest du mit dem Bagger ausgraben?' },
      dumper: { title: 'Kipplaster', note: 'Der Kipplaster transportiert Steine und Sand. Finde die Steinchen, die lachen.' },
      tractor: { title: 'Traktor', note: 'Der Traktor pflügt das Feld und zieht den Anhänger. Finde die Sonne und die Scheune im Bild.' },
      jeep: { title: 'Geländewagen', note: 'Der Geländewagen hat große Räder für Matsch und Hügel. Finde alle Blumen auf der Wiese.' },
    },
    fruitVeg: {
      friends: { title: 'Obst und Gemüse', note: 'Welches Obst und Gemüse erkennst du im Bild? Sag die Namen laut.' },
      applePear: { title: 'Obst: Apfel und Birne', note: 'Äpfel können rot, gelb oder grün sein. Welche Farbe wählst du?' },
      strawberryCherry: { title: 'Obst: Erdbeere und Kirschen', note: 'Die Erdbeere hat ihre Kerne außen auf der Haut. Wie viele Kirschen siehst du?' },
      bananaGrapes: { title: 'Obst: Banane und Trauben', note: 'Trauben können grün oder blau sein. Zähle die Beeren.' },
      watermelon: { title: 'Obst: Wassermelone', note: 'Die Wassermelone ist außen grün und innen rot. Zähle die Kerne auf der Scheibe.' },
      tomatoPepper: { title: 'Gemüse: Tomate und Paprika', note: 'Paprika kann grün, gelb oder rot sein. Male jede Paprika in einer anderen Farbe an.' },
      carrotPumpkin: { title: 'Gemüse: Karotten und Kürbis', note: 'Kürbisse werden im Herbst reif. Was kann man alles aus einem Kürbis machen?' },
      broccoliCabbage: { title: 'Gemüse: Brokkoli und Kohl', note: 'Brokkoli sieht aus wie ein kleiner Baum. Welches Gemüse magst du am liebsten?' },
      cucumberPeas: { title: 'Gemüse: Gurke und Erbsen', note: 'Zähle die Erbsen in der Schote.' },
    },
    leaves: {
      sprout: { title: 'Kleine Pflanze', note: 'Eine Pflanze wächst aus einem Samen. Was braucht sie zum Wachsen? Wasser, Sonne und Erde!' },
      kinds: { title: 'Eiche, Ahorn, Birke, Ginkgo und Palme', note: 'Jeder Baum hat sein eigenes Blatt. Welche dieser Blätter findest du im Park?' },
      bigLeaf: { title: 'Großes Blatt mit Adern', note: 'Durch die Adern bekommt das Blatt Wasser. Male jedes Feld in einer anderen Farbe an.' },
      mouse: { title: 'Maus unter dem Blatt', note: 'Die Maus nimmt ein Blatt als Regenschirm. Was ziehst du an, wenn es regnet?' },
      caterpillar: { title: 'Raupe auf dem Blatt', note: 'Die Raupe frisst Blätter, und eines Tages wird sie ein Schmetterling.' },
      bird: { title: 'Vogel und Nest', note: 'Der Vogel bringt ein Blatt zum Nest. Finde die Eicheln am Ast.' },
      path: { title: 'Herbstlicher Waldweg', note: 'Im Herbst werden die Blätter gelb, orange, rot und braun. Male sie in Herbstfarben an.' },
      squirrel: { title: 'Eichhörnchen auf der Schaukel', note: 'Die Schaukel ist aus einem Blatt. Finde die Pilze unter dem Eichhörnchen.' },
      stream: { title: 'Blätter auf dem Bach', note: 'Zähle die Blätter, die auf dem Bach schwimmen.' },
    },
    numbers: {
      oneTwoThree: { title: '1, 2, 3', note: 'Wir zählen zusammen: eins, zwei, drei! Wie alt bist du?' },
      zero: { title: '0 — Null', note: 'Null heißt: gar nichts. Finde im Bild noch etwas, das rund ist wie eine Null.' },
      one: { title: '1 — Eins', note: 'Oben auf der Eins wächst eine Blume. Male sie aus.' },
      two: { title: '2 — Zwei', note: 'Neben der Zwei fliegen zwei Schmetterlinge. Zeig zwei Finger.' },
      three: { title: '3 — Drei', note: 'Die Drei hat zwei Luftballons. Male noch einen dazu, damit es drei sind.' },
      four: { title: '4 — Vier', note: 'Male vier Blumen rund um die Vier.' },
      five: { title: '5 — Fünf', note: 'Eine Hand hat fünf Finger. Zähle die Finger an deiner Hand.' },
      six: { title: '6 — Sechs', note: 'Die Sechs hält einen Wachsmalstift. Male sechs Punkte auf den Stift.' },
      seven: { title: '7 — Sieben', note: 'Die Sieben hat Geburtstag! Zähle die Luftballons und Bonbons.' },
      eight: { title: '8 — Acht', note: 'Die Acht ist im Weltall. Zähle die Planeten um sie herum.' },
      nine: { title: '9 — Neun', note: 'Die Neun isst ein Eis. Male neun Punkte auf die Waffel.' },
    },
    basketball: {
      shot: { title: 'Wurf auf den Korb', note: 'Der Ball fliegt zum Korb. Geht er hinein? Male den Ball orange an.' },
      dribble: { title: 'Dribbeln', note: 'Der Spieler prellt den Ball mit einer Hand. Welche Nummer steht auf seinem Trikot?' },
      jumpBall: { title: 'Spielbeginn', note: 'Der Schiedsrichter wirft den Ball hoch, zwei Spieler springen. Welche Farben bekommen die Trikots?' },
      dunk: { title: 'Dunking', note: 'Finde die Nummer auf dem Trikot. Wie viele Wolken siehst du am Himmel?' },
      celebration: { title: 'Jubel nach dem Korb', note: 'Die Freunde freuen sich zusammen. Wie zeigst du einem Freund, dass er gut war?' },
      cheerleaders: { title: 'Cheerleader', note: 'Die Cheerleader feuern ihr Team an. Zähle die Pompons.' },
      trophy: { title: 'Pokal für die Sieger', note: 'Ein Pokal ist oft golden. Zähle die kleinen Bälle rund um den Pokal.' },
    },
    summer: {
      sun: { title: 'Sonne mit Sonnenbrille', note: 'Die Sonne trägt eine Sonnenbrille. Was tragen wir noch, damit wir keinen Sonnenbrand bekommen?' },
      beach: { title: 'Strand und Palme', note: 'Finde den Krebs, den Seestern und die Muscheln im Sand.' },
      pool: { title: 'Planschen im Pool', note: 'Wie viele Kinder sind im Pool? Badest du gern?' },
      iceCream: { title: 'Sommereis', note: 'Welche Eissorte magst du am liebsten? Male die Kugeln in diesen Farben an.' },
      sandCastle: { title: 'Sandburg', note: 'Zähle die Türme der Sandburg. Was machst du gern am Strand?' },
      camping: { title: 'Zelten in der Natur', note: 'Die Kinder sitzen unter den Sternen am Feuer. Finde den Mond am Himmel.' },
      lemonade: { title: 'Limonadenstand', note: 'Limonade macht man aus Zitronen, Wasser und etwas Zucker. Zähle die Zitronen.' },
    },
    family: {
      boardGame: { title: 'Brettspiel', note: 'Welches Spiel spielt ihr zu Hause zusammen?' },
      lunch: { title: 'Familienessen', note: 'Wer sitzt am Tisch? Wer isst mit dir zu Mittag?' },
      park: { title: 'Spaziergang im Park', note: 'Wer schiebt das Baby im Kinderwagen? Finde den Hund auf dem Weg.' },
      movieNight: { title: 'Filmabend', note: 'Die Familie schaut einen Film und isst Popcorn. Welchen Zeichentrickfilm magst du am liebsten?' },
      baking: { title: 'Gemeinsam backen', note: 'Alle helfen in der Küche. Zähle die Eier in der Schachtel.' },
      picnic: { title: 'Familienpicknick', note: 'Was würdet ihr zum Picknick mitnehmen? Finde den Teddy und die Schmetterlinge.' },
      school: { title: 'Auf dem Weg zur Schule', note: 'Die Eltern winken ihrem Kind auf dem Schulweg. Was hast du in deinem Schulranzen?' },
    },
    fathersDay: {
      banner: { title: 'Wir lieben Papa', note: 'Was mag dein Papa am liebsten? Schreibe etwas auf das Banner und male es an.' },
      ball: { title: 'Ballspiel mit Papa', note: 'Welches Spiel spielst du am liebsten mit Papa?' },
      bedtime: { title: 'Gutenachtgeschichte', note: 'Papa liest eine Gutenachtgeschichte vor. Was ist deine Lieblingsgeschichte?' },
      bike: { title: 'Radfahren mit Papa', note: 'Papa und das Kind tragen Helme. Warum ist ein Helm beim Radfahren wichtig?' },
      shoulders: { title: 'Auf Papas Schultern', note: 'Finde den Vogel und den Schmetterling im Bild.' },
      treehouse: { title: 'Wir bauen ein Baumhaus', note: 'Welches Werkzeug siehst du? Zeig auf Hammer, Säge und Lineal.' },
      fishing: { title: 'Angeln mit Papa', note: 'Was braucht man zum Angeln? Finde den Eimer und die Kiste.' },
    },
    earth: {
      hello: { title: 'Planet Erde', note: 'Die Erde ist unser Planet. Das Meer ist blau, das Land grün und braun.' },
      hands: { title: 'Wir schützen unseren Planeten', note: 'Wie kannst du die Natur schützen? Denk dir eine Möglichkeit aus.' },
      space: { title: 'Die Erde im Weltall', note: 'Finde die Sonne, den Mond, die Rakete und einen weiteren Planeten.' },
      trees: { title: 'Wir pflanzen Bäume', note: 'Bäume geben uns Sauerstoff und Schatten. Was braucht eine junge Pflanze zum Wachsen?' },
      recycling: { title: 'Mülltrennung', note: 'Papier, Plastik und Glas kommen in eigene Tonnen. Was gehört in welche Tonne?' },
      astronauts: { title: 'Reise um die Erde', note: 'Astronauten fliegen mit der Rakete ins Weltall. Zähle die Raketen im Bild.' },
      friends: { title: 'Freunde des Planeten', note: 'Kinder aus aller Welt halten sich an den Händen. Wie viele Kinder sind im Bild?' },
    },
    bicycle: {
      mountainBike: { title: 'Mountainbike', note: 'Zeig auf die Räder, die Pedale, den Sattel und den Lenker.' },
      ride: { title: 'Radtour', note: 'Was hat der Junge in seinem Korb? Male etwas hinein.' },
      family: { title: 'Familienradtour', note: 'Die ganze Familie trägt Helme. Wie viele Fahrräder sind im Bild?' },
      trainingWheels: { title: 'Fahrrad mit Stützrädern', note: 'Stützräder helfen beim Fahrradfahrenlernen. Wer hat dir das Radfahren beigebracht?' },
      race: { title: 'Fahrradrennen', note: 'Wer ist dem Ziel am nächsten? Zähle die Radfahrer.' },
      oldBike: { title: 'Hochrad', note: 'Früher hatten Fahrräder ein großes und ein kleines Rad. Was ist anders als bei deinem Fahrrad?' },
      iceCream: { title: 'Eis vom Fahrrad', note: 'Der Eisverkäufer verkauft Eis vom Fahrrad. Zähle die Waffeln.' },
    },
    weather: {
      storm: { title: 'Gewitter', note: 'Wenn es blitzt und donnert, gehen wir ins Haus. Zähle die Blitze.' },
      sunny: { title: 'Sonniger Tag', note: 'Was machst du gern an einem sonnigen Tag?' },
      rain: { title: 'Regenwolken', note: 'Der Regen gießt Bäume und Blumen. Finde den Bach im Bild.' },
      windy: { title: 'Windiger Tag', note: 'Der Wind trägt Blätter und Drachen. Wie viele Drachen fliegen am Himmel?' },
      snow: { title: 'Verschneiter Winter', note: 'Aus dem Schornstein steigt Rauch. Zähle die Schneeflocken.' },
      puddles: { title: 'Spielen im Regen', note: 'Was ziehen wir an, wenn es regnet? Finde den Frosch an der Pfütze.' },
      rainbow: { title: 'Regenbogen nach dem Regen', note: 'Ein Regenbogen erscheint, wenn nach dem Regen die Sonne scheint. Male ihn der Reihe nach an: rot, orange, gelb, grün, blau.' },
    },
    manners: {
      watering: { title: 'Pflanze gießen', note: 'Pflanzen brauchen Wasser, genau wie wir. Kümmerst du dich um eine Pflanze?' },
      sweeping: { title: 'Hof aufräumen', note: 'Das Mädchen fegt Blätter zusammen. Wie hilfst du zu Hause?' },
      elderly: { title: 'Älteren helfen', note: 'Der Junge hilft seinem Opa beim Gehen. Wie können wir älteren Menschen helfen?' },
      kitchen: { title: 'Helfen in der Küche', note: 'Der Junge spült das Geschirr. Was kannst du in der Küche tun?' },
      study: { title: 'Lernen und Ordnung', note: 'Auf dem Schreibtisch hat alles seinen Platz. Was liegt auf deinem Tisch?' },
      words: { title: 'Freundliche Worte', note: 'Schreibe „Entschuldigung“, „Danke“ und „Bitte“ auf die Schilder. Wann sagen wir das?' },
      sharing: { title: 'Spielzeug teilen', note: 'Wenn wir teilen, macht das Spielen mehr Spaß. Mit wem teilst du dein Spielzeug?' },
    },
    tools: {
      wrench: { title: 'Schraubenschlüssel und Schraubenzieher', note: 'Mit dem Schlüssel zieht man Muttern fest, mit dem Schraubenzieher Schrauben. Wer repariert bei euch zu Hause Dinge?' },
      pliers: { title: 'Zange', note: 'Mit der Zange hält und biegt man Draht. Werkzeug benutzen wir nur mit einem Erwachsenen.' },
      shovels: { title: 'Schaufel und Spaten', note: 'Mit Schaufel und Spaten graben wir die Erde um. Was könnten wir im Garten pflanzen?' },
      roller: { title: 'Farbroller', note: 'Mit dem Roller streicht man Wände. Welche Farbe hätten die Wände deines Traumzimmers?' },
      wheelbarrow: { title: 'Schubkarre', note: 'In der Schubkarre fährt man Erde, Sand und Ziegel. Was können wir noch damit transportieren?' },
      saw: { title: 'Handsäge', note: 'Die Säge hat scharfe Zähne und schneidet Holz. Was in deinem Zimmer ist aus Holz?' },
      hammer: { title: 'Hammer', note: 'Der fröhliche Hammer schlägt Nägel ein. Male ein paar Nägel neben ihn.' },
    },
    flowers: {
      bird: { title: 'Vogel auf einem blühenden Zweig', note: 'Der Frühling ist da! Welche Vögel kommen in euren Garten oder an dein Fenster?' },
      mandala: { title: 'Blumen-Mandala', note: 'Male gleich geformte Blütenblätter in derselben Farbe an und schau, welches Muster entsteht.' },
      vase: { title: 'Vase mit Blumen', note: 'In der Vase sind Tulpen und Narzissen. Wem möchtest du diesen Strauß schenken?' },
      heart: { title: 'Blumenherz', note: 'Das Herz besteht aus Rosen, Tulpen und Sonnenblumen. Was ist deine Lieblingsblume?' },
      basket: { title: 'Blumenkorb', note: 'Wie viele verschiedene Blumen siehst du im Korb?' },
      bee: { title: 'Biene über den Blumen', note: 'Die Biene sammelt Nektar aus den Blüten und macht daraus Honig. Finde den Lavendel im Bild.' },
      wreath: { title: 'Blumenkranz', note: 'Zähle die Schmetterlinge im Kranz. In die Mitte kannst du dich selbst malen oder deinen Namen schreiben.' },
    },
    insects: {
      bee: { title: 'Kleine Biene', note: 'Die kleine Biene hat gelbe und schwarze Streifen. Welches Geräusch macht eine Biene?' },
      caterpillar: { title: 'Raupe auf dem Baumstumpf', note: 'Aus einer Raupe wird eines Tages ein Schmetterling. Finde die Schmetterlinge im Bild.' },
      snailButterfly: { title: 'Schnecke und Schmetterling', note: 'Die Schnecke trägt ihr Haus auf dem Rücken. Wer ist schneller, die Schnecke oder der Schmetterling?' },
      butterfly: { title: 'Schmetterling', note: 'Die Flügel des Schmetterlings sind links und rechts gleich. Male sie in denselben Farben an.' },
      ladybird: { title: 'Marienkäfer auf dem Zweig', note: 'Der Marienkäfer ist rot mit schwarzen Punkten. Zähle die Punkte auf seinen Flügeln.' },
      ant: { title: 'Ameise auf der Wiese', note: 'Ameisen arbeiten zusammen und tragen Lasten, die größer sind als sie selbst. Zähle die Blumen um die Ameise.' },
      dragonfly: { title: 'Libelle', note: 'Die Libelle hat vier durchsichtige Flügel und lebt am Wasser. Male die Blumen um sie herum an.' },
    },
    pizza: {
      slice: { title: 'Pizzastück', note: 'Was magst du auf deiner Pizza? Male deinen Lieblingsbelag auf das Stück.' },
      board: { title: 'Ganze Pizza auf dem Brett', note: 'In wie viele Stücke ist die Pizza geschnitten? Zähle sie.' },
      box: { title: 'Offener Pizzakarton', note: 'Die Pizza ist gerade angekommen und dampft noch. Vorsicht, heiß!' },
      chef: { title: 'Pizzabäcker', note: 'Der Pizzabäcker backt die Pizza im Ofen. Was braucht man für den Teig?' },
      kids: { title: 'Kinder essen Pizza', note: 'Wie viele Kinder sitzen am Tisch? Wenn jedes ein Stück bekommt, wie viele Stücke brauchen wir?' },
      happySlice: { title: 'Fröhliches Pizzastück', note: 'Das Pizzastück tanzt vor Freude. Male ihm einen Freund.' },
      ingredients: { title: 'Pizzazutaten', note: 'Pilz, Tomate, Käse, Basilikum und Paprika. Welche Zutat magst du am liebsten?' },
    },
    bunnies: {
      carrot: { title: 'Häschen mit Karotte', note: 'Was isst du gern als Pausensnack? Male es neben das Häschen.' },
      wreath: { title: 'Häschen mit Blumenkranz', note: 'Zähle die Blumen im Kranz und male jede in einer anderen Farbe aus.' },
      basket: { title: 'Häschen im Korb', note: 'Welche Farbe bekommt die Schleife? Und der Korb?' },
      rainbow: { title: 'Häschen unter dem Regenbogen', note: 'Ein Regenbogen hat sieben Farben. Versuche, sie zu ordnen: Rot, Orange, Gelb, Grün, Blau, Indigo, Violett.' },
      garden: { title: 'Häschen im Garten', note: 'Welches Gemüse siehst du im Korb? Was wächst in eurem Garten oder auf dem Markt?' },
      tortoise: { title: 'Hase und Schildkröte', note: 'Kennst du die Fabel vom Hasen und der Schildkröte? Wer hat das Rennen gewonnen und warum?' },
      sleepy: { title: 'Schläfriges Häschen', note: 'Das Häschen schläft. Finde alle Schmetterlinge und Pilze im Bild.' },
      tophat: { title: 'Häschen mit Zylinder', note: 'Das Häschen tanzt. Zu welchem Lied tanzt du gern?' },
      family: { title: 'Hasenfamilie', note: 'Wie viele Häschen sind auf dem Bild? Wer gehört zu deiner Familie?' },
    },
  },
  sheets: {
    testGrade1: {
      title: 'Differenzierter Test für 1. Klasse (3 Stufen)',
      text: 'Probe für die 1. Klasse: Stufe I (Rechnen bis 10, Anfangsbuchstabe, belebte Natur), Stufe II (Addition und Subtraktion bis 20, Wörter in Silben trennen, Jahreszeiten), Stufe III (Textaufgabe und einen Satz aus Wörtern bilden).',
    },
    testGrade2: {
      title: 'Differenzierter Test für 2. Klasse (3 Stufen)',
      text: 'Probe für die 2. Klasse: Stufe I (Rechnen bis 100 ohne Zehnerübergang, Nomen, Nutz- und Wildtiere), Stufe II (mit Zehnerübergang, Satzarten, Himmelsrichtungen), Stufe III (Textaufgabe in zwei Schritten und einen Satz verbessern).',
    },
    testGrade3: {
      title: 'Differenzierter Test für 3. Klasse (3 Stufen)',
      text: 'Probe für die 3. Klasse: Stufe I (Einmaleins und Division, Verben, Landschaftsformen), Stufe II (Klammerausdrücke, Artikel und Zahl der Nomen, fließende und stehende Gewässer), Stufe III (Gleichung, Textaufgabe und Orientierung in der Natur).',
    },
    testGrade4: {
      title: 'Differenzierter Test für 4. Klasse (3 Stufen)',
      text: 'Probe für die 4. Klasse: Stufe I (mehrstellige Zahlen, Subjekt und Prädikat, Organe), Stufe II (schriftliche Multiplikation und Division, Umfang und Fläche des Rechtecks, Fotosynthese), Stufe III (Fläche und Preis eines Fußbodens, Lehre einer Fabel).',
    },
    testGrade5: {
      title: 'Differenzierter Test für 5. Klasse (3 Stufen)',
      text: 'Probe für die 5. Klasse: Stufe I (gleichnamige Brüche, Fälle, Kartenmaßstab), Stufe II (Brüche und Dezimalzahlen, Satzglieder, Aufbau der Erde), Stufe III (Winkel berechnen, Stilmittel und eine kurze Meinung).',
    },
    testMathOperations: {
      title: 'Differenzierter Test: Addition & Subtraktion (3 Stufen)',
      text: 'Differenzierte Mathematik-Probe: Stufe I (Grundrechnen bis 20), Stufe II (Rechnen bis 100 mit Klammern und Variable x), Stufe III (mehrschrittige Textaufgabe und ein Rätsel zu drei aufeinanderfolgenden Zahlen).',
    },
    testLanguageGrammar: {
      title: 'Differenzierter Test: Sprache & Grammatik (3 Stufen)',
      text: 'Differenzierter Sprachtest: Stufe I (Satzarten und Großschreibung), Stufe II (Nomen, Verben, Adjektive, Einzahl und Mehrzahl), Stufe III (Fehlerkorrektur und kurzer beschreibender Text).',
    },
    testNatureSociety: {
      title: 'Differenzierter Test: Sachunterricht & Natur (3 Stufen)',
      text: 'Differenzierter Naturtest: Stufe I (Lebensräume, unbelebte Natur und Pflanzenteile), Stufe II (Nutz- und Wildtiere, Bewegung der Erde und Jahreszeiten), Stufe III (Nahrungskette und Wasser sparen und Plastikmüll vermeiden).',
    },
    testReadingComprehension: {
      title: 'Differenzierter Test: Leseverständnis (3 Stufen)',
      text: 'Differenzierter Lesetest: Stufe I (Hauptfiguren, Jahreszeit und Fakten aus der Geschichte), Stufe II (chronologische Reihenfolge), Stufe III (Botschaft der Fabel und eigene Meinung).',
    },
    ...subjectSheets,
    testMultiplicationDivision: {
      title: 'Differenzierter Test: Multiplikation & Division (3 Stufen)',
      text: 'Differenzierter Rechentest: Stufe I (Grundaufgaben und wiederholte Addition), Stufe II (Punkt-vor-Strich, Vergleiche und unbekannte Zahl), Stufe III (Textaufgabe in zwei Schritten und Logikaufgabe).',
    },
    coloringClassroom: {
      title: 'Ausmalbild: Mein Klassenzimmer & Schule',
      text: 'Male das fröhliche Klassenzimmer, die Lehrerin, Schüler an den Tischen, Schultafel und Globus in deinen Lieblingsfarben aus.',
    },
    coloringSeasons: {
      title: 'Ausmalbild: Die vier Jahreszeiten',
      text: 'Vier Naturbilder auf einem Blatt: Frühling mit Blumen, warmer Sommer mit Strand, Herbstlaub mit Eichhörnchen und Winter mit Schneemann.',
    },
    coloringSpring: {
      title: 'Ausmalbild: Frühlingsblumen & Bienen',
      text: 'Male das Erwachen der Natur aus: blühende Bäume, Frühlingsblumen, fleißige Bienen, Schmetterlinge und Sonnenschein.',
    },
    coloringSummer: {
      title: 'Ausmalbild: Sommer am Strand & Sandburg',
      text: 'Male Ferienspaß am Meer: eine große Sandburg mit Türmen, Sonnenschirm, Wasserball und eine fröhliche Krabbe.',
    },
    coloringAutumn: {
      title: 'Ausmalbild: Herbstwald & Waldtiere',
      text: 'Male den bunten Herbstwald: Igel mit einem Apfel, Eichhörnchen mit Eichel, weise Eule und tanzende Herbstblätter.',
    },
    coloringWinter: {
      title: 'Ausmalbild: Winterfreuden & Schlittenfahren',
      text: 'Male einen Schneemann mit Hut und Schal, einen Schlitten im Schnee, Tannen und Schneeflocken aus.',
    },
    coloringAnimals: {
      title: 'Ausmalbild: Tiere auf dem Bauernhof',
      text: 'Male die gefleckte Kuh, das flauschige Schaf, das Hündchen, den Hahn auf dem Zaun und den Bauernhof aus.',
    },
    coloringSafari: {
      title: 'Ausmalbild: Safari & wilde Tiere',
      text: 'Entdecke die afrikanische Savanne: Löwenjunges mit Mähne, hohe Giraffe, ein Äffchen auf dem Baum und die afrikanische Sonne.',
    },
    coloringPets: {
      title: 'Ausmalbild: Liebe Haustiere',
      text: 'Male süße Haustiere aus: verspieltes Kätzchen mit Wollknäuel, treuer Hund mit Knochen und ein Goldfisch im Glas.',
    },
    coloringUnderwater: {
      title: 'Ausmalbild: Unterwasserwelt & Ozean',
      text: 'Tauche ins Meeresblau ein und male den Delfin, die Meeresschildkröte, den Oktopus, Seesterne und Muscheln aus.',
    },
    coloringSubmarine: {
      title: 'Ausmalbild: U-Boot & geheimer Schatz',
      text: 'Tauche mit dem U-Boot auf den Meeresgrund, entdecke eine alte Schatztruhe und leuchtende Schwärme kleiner Fische.',
    },
    coloringVehicles: {
      title: 'Ausmalbild: Fahrzeuge & Verkehr',
      text: 'Male die Dampflokomotive auf Schienen, das Flugzeug am Himmel, das Segelschiff auf Wellen und das Auto aus.',
    },
    coloringConstruction: {
      title: 'Ausmalbild: Baustellenfahrzeuge & Bagger',
      text: 'Male schwere Baumaschinen: starker Bagger beim Erdaushub, Kipper voller Sand und ein riesiger Baukran.',
    },
    coloringDino: {
      title: 'Ausmalbild: Dinosaurier-Abenteuer',
      text: 'Male den friedlichen Langhals-Dinosaurier, den Triceratops und das niedliche Dinosaurierbaby im Ei aus.',
    },
    coloringCastle: {
      title: 'Ausmalbild: Märchenschloss & Drache',
      text: 'Male das Zauberschloss mit Türmen und Fahnen, den lieben Drachen mit Blume und den Regenbogen aus.',
    },
    coloringSpace: {
      title: 'Ausmalbild: Weltraum, Rakete & Astronaut',
      text: 'Male den schwebenden Astronauten, die Weltraumrakete, Planeten mit Ringen und das freundliche Alien aus.',
    },
    coloringProfessions: {
      title: 'Ausmalbild: Berufe & Helfer',
      text: 'Was möchtest du einmal werden? Male einen Feuerwehrmann, eine Ärztin mit Stethoskop und einen Koch mit Kochmütze aus.',
    },
    coloringSports: {
      title: 'Ausmalbild: Sport & Bewegung für Kinder',
      text: 'Male einen Sporttag im Park aus: ein Mädchen auf dem Fahrrad, einen Jungen, der aufs Tor schießt, ein Springseil und einen Siegerpokal.',
    },
    coloringMusic: {
      title: 'Ausmalbild: Musikorchester & Instrumente',
      text: 'Bringe Musik in Farben: akustische Gitarre, Klaviertasten, Trommel und schwebende Noten in der Luft.',
    },
    coloringBakery: {
      title: 'Ausmalbild: Süße Bäckerei & Leckereien',
      text: 'Male köstliche Backwaren aus: eine Geburtstagstorte mit Kerzen, einen Donut mit Streuseln und einen Cupcake mit Kirsche.',
    },
    coloringLatin: {
      title: 'Buchstaben-Ausmalbuch — Lateinisch',
      text: 'Male die großen und kleinen hohlen Buchstaben sowie das passende Bild aus, fahre dann die grauen Buchstaben nach und schreibe sie selbst in die Zeile.',
    },
    coloringCyrillic: {
      title: 'Buchstaben-Ausmalbuch — Kyrillisch',
      text: 'Male die großen und kleinen kyrillischen Buchstaben sowie das passende Bild aus und übe das Schreiben in der Zeile darunter.',
    },
    colorByNumber: {
      title: 'Malen nach Zahlen (1–6)',
      text: 'Schau oben nach, welche Zahl für welche Farbe steht, und male jedes nummerierte Feld im Bild passend aus.',
    },
    coloringScenes: {
      title: 'Großes Ausmalbuch — Natur, Tiere und Weltraum',
      text: 'Wähle deine Lieblingsbuntstifte und male die fröhliche Natur mit Tieren, die Weltraumrakete mit Planeten und die Unterwasserwelt aus.',
    },
    coloringHandWash: {
      title: 'Ausmalbild: Ich wasche meine Hände',
      text: 'Vor dem Essen und nach dem Spielen waschen wir die Hände. Male alle vier Bilder aus und erzähle der Reihe nach, wie man die Hände richtig wäscht.',
    },
    coloringTraffic: {
      title: 'Ausmalbild: Ampel & Zebrastreifen',
      text: 'Male die Ampel in den richtigen Farben aus: oben rot, in der Mitte gelb, unten grün. Wir gehen nur am Zebrastreifen über die Straße, wenn es grün ist.',
    },
    coloringFood: {
      title: 'Ausmalbild: Gesundes Essen',
      text: 'Male das gesunde Essen auf dem großen Teller aus — es gibt uns jeden Tag Kraft. Unten sind Süßigkeiten, die wir nur manchmal essen: Kreise deine liebste ein.',
    },
    coloringRecycle: {
      title: 'Ausmalbild: Ich schütze die Natur — Müll trennen',
      text: 'Verbinde jeden Gegenstand mit einer Linie mit der richtigen Tonne. Male die Papiertonne blau, die Plastiktonne gelb und die Glastonne grün aus.',
    },
    coloringFeelings: {
      title: 'Ausmalbild: Wie fühle ich mich?',
      text: 'Schau dir die Gesichter an und zeige, wie jedes Gefühl aussieht. Male sie aus und zeichne in den großen Kreis unten, wie du dich heute fühlst.',
    },
    coloringCircus: {
      title: 'Ausmalbild: Zirkus & Zauberer',
      text: 'Bunte Zirkuswelt: großes Zirkuszelt mit Wimpeln, ein kleiner Elefant auf dem Ball, ein Hase im Zauberhut und ein fröhlicher Clown mit Luftballons.',
    },
    coloringJungle: {
      title: 'Ausmalbild: Tropischer Regenwald & Papagei',
      text: 'Exotischer Dschungel: Tukan mit großem Schnabel auf dem Ast, bunter Ara-Papagei, tropische Orchideen, Lianen und ein fröhlicher Schmetterling.',
    },
    coloringRobot: {
      title: 'Ausmalbild: Freundlicher Roboter & Weltraumfreunde',
      text: 'Zukunft und Technik: süßer Retro-Roboter mit Antenne und Brustmonitor, kleiner fliegender Drohnenhelfer, Sterne und Saturn mit Ringen.',
    },
    coloringGarden: {
      title: 'Ausmalbild: Fröhlicher Garten & Gemüsebeet',
      text: 'Gartenleben: lächelnde Vogelscheuche mit Strohhut, Gemüsebeet mit Karotten und rundem Kürbis, Sonnenblumen und eine Gießkanne.',
    },
    coloringPirates: {
      title: 'Ausmalbild: Piratenschiff & Schatzinsel',
      text: 'Meeresabenteuer: prächtiges Segelschiff auf den Wellen, einsame Sandinsel mit Palme, fliegende Möwen und eine offene Schatztruhe.',
    },
    coloringFair: {
      title: 'Ausmalbild: Freizeitpark & Karussell',
      text: 'Kirmes und Spaß: großes Riesenrad mit Gondeln, buntes Pferdekarussell und ein Stand mit Zuckerwatte und Luftballons.',
    },
    timeSequence: {
      title: 'Was war zuerst? Reihenfolge von Ereignissen',
      text: 'Schau dir die Bilder in jeder Reihe an. Schreibe in das Kästchen darunter 1 für das, was zuerst passiert ist, dann 2, 3 und 4. Male die Bilder danach aus.',
    },
    timeDayParts: {
      title: 'Tageszeiten: Morgen, Mittag, Abend und Nacht',
      text: 'Male aus, was du morgens, mittags, abends und nachts machst. Zeige, wo die Sonne am Morgen und wo sie am Mittag steht. Was machst du, wenn der Mond aufgeht?',
    },
    timeRoutine: {
      title: 'Mein Tag und die Uhr',
      text: 'Male die Bilder in der Reihenfolge deines Tages aus. Zeichne auf der Uhr neben jedem Bild die Zeiger — wann stehst du auf, isst zu Mittag und gehst schlafen?',
    },
    timeClock: {
      title: 'Wie spät ist es? Die Uhr lernen',
      text: 'Male auf der ersten Seite die große Uhr aus und schreibe unter jede kleine Uhr, wie spät es ist. Zeichne auf der zweiten Seite die Zeiger: den kurzen für die Stunden, den langen für die Minuten.',
    },
    timeWeek: {
      title: 'Die Wochentage — die Raupe',
      text: 'Male die Raupe aus: Schultage in einer Farbe, das Wochenende in einer anderen. Lies die Tage der Reihe nach, zeichne oder schreibe daneben, was du an dem Tag machst, und ergänze gestern, heute und morgen.',
    },
    timeYear: {
      title: 'Das Jahr: Monate und Jahreszeiten',
      text: 'Male die Wintermonate blau, die Frühlingsmonate grün, die Sommermonate gelb und die Herbstmonate orange aus. Finde deinen Geburtstagsmonat, zeichne ein Herz hinein und ergänze den Satz.',
    },
    timeClockRead: {
      title: 'Uhr lesen: volle und halbe Stunden',
      text: 'Schau dir auf der ersten Seite die Zeiger an und schreibe die Uhrzeit auf (z. B. 6:30). Verbinde auf der zweiten Seite jede Uhr mit der passenden Uhrzeit.',
    },
    timeClockMath: {
      title: 'Rechnen mit der Uhr: Wie spät wird es sein?',
      text: 'Schau, wie spät es auf der ersten Uhr ist und wie viele Stunden dazu- oder wegkommen. Zeichne die Zeiger auf der zweiten Uhr und schreibe die neue Uhrzeit auf.',
    },
    timeDaysOrder: {
      title: 'Tage und Monate der Reihe nach',
      text: 'Schreibe den Tag davor und danach, ergänze die fehlenden Monate und verbinde jeden Monat mit seiner Jahreszeit.',
    },
    timeCalendar: {
      title: 'Den Kalender lesen',
      text: 'Schau dir den Kalender eines Monats an und beantworte die Fragen darunter. In der ersten Zeile stehen die abgekürzten Wochentage.',
    },
    mathNumberLine: {
      title: 'Sprünge am Zahlenstrahl',
      text: 'Schreibe die fehlenden Zahlen an den Zahlenstrahl. Der Bogen zeigt einen Sprung nach vorne (+) oder zurück (−) — rechne aus, wo der Sprung endet.',
    },
    mathHouses: {
      title: 'Zahlenhäuser — Zahlen zerlegen',
      text: 'Die Zahl auf dem Dach ist die Summe der beiden Zahlen in jedem Stockwerk. Schreibe die fehlende Zahl.',
    },
    mathAdd10: {
      title: 'Addieren bis 10 (96 Aufgaben)',
      text: 'Addiere die Zahlen und schreibe das Ergebnis in das Kästchen. Zwei Seiten mit je 48 Aufgaben — rechne in Ruhe und prüfe mit den Fingern.',
    },
    mathSub10: {
      title: 'Subtrahieren bis 10 (96 Aufgaben)',
      text: 'Subtrahiere und schreibe das Ergebnis in das Kästchen. Zwei Seiten mit je 48 Aufgaben.',
    },
    mathMissing: {
      title: 'Welche Zahl fehlt? (bis 10 und bis 20)',
      text: 'Schreibe die fehlende Zahl, damit die Gleichung stimmt. Erste Seite bis 10, zweite bis 20.',
    },
    mathAddSub20: {
      title: 'Plus und Minus bis 20',
      text: 'Erste Seite: ohne Zehnerübergang. Zweite Seite: mit Zehnerübergang (z. B. 8 + 5, 14 − 6).',
    },
    mathPyramids: {
      title: 'Zahlenmauern',
      text: 'Jeder Stein ist die Summe der beiden Steine darunter. Fülle die leeren Steine aus. Erste Seite bis 20, zweite bis 100.',
    },
    mathAddSub100: {
      title: 'Plus und Minus bis 100',
      text: 'Erste Seite: ohne Zehnerübergang. Zweite Seite: mit Zehnerübergang (z. B. 37 + 25, 62 − 18). Rechne zuerst die Zehner, dann die Einer.',
    },
    mathMultiply: {
      title: 'Einmaleins (96 Aufgaben)',
      text: 'Erste Seite: mal 1 bis 5. Zweite Seite: mal 6 bis 10. Schreibe das Ergebnis in das Kästchen.',
    },
    mathDivide: {
      title: 'Teilen (96 Aufgaben)',
      text: 'Erste Seite: geteilt durch 1 bis 5. Zweite Seite: durch 6 bis 10. Das Einmaleins hilft dir.',
    },
    writingHandbookLatin: {
      title: 'Wie eine Geschichte entsteht — Handbuch für junge Autoren (Lateinschrift)',
      text: 'Für die 3.–5. Klasse: 12 Themen zu den Regeln guter Geschichten, Beispiele, Lesetipps, Übungen, ein Geschichtenplan und eine Checkliste.',
    },
    writingHandbookCyrillic: {
      title: 'Wie eine Geschichte entsteht — Handbuch für junge Autoren (Kyrillisch)',
      text: 'Dasselbe Handbuch in kyrillischer Schrift: 12 Themen zu den Regeln guter Geschichten, Beispiele, Lesetipps und Übungen.',
    },
    coloringCars: {
      title: 'Malbuch: Autos (9 Seiten)',
      text: 'Male schnelle Rennautos und fleißige Arbeitsfahrzeuge mit Buntstiften, Filzstiften oder Wasserfarben an. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringFruitVeg: {
      title: 'Malbuch: Obst und Gemüse (9 Seiten)',
      text: 'Male leckeres Obst und gesundes Gemüse mit Buntstiften, Filzstiften oder Wasserfarben an. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringLeaves: {
      title: 'Malbuch: Blätter (9 Seiten)',
      text: 'Erwecke Waldblätter und Natur mit Buntstiften, Filzstiften oder Wasserfarben zum Leben. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringNumbers: {
      title: 'Malbuch: Zahlen (11 Seiten)',
      text: 'Lerne die Zahlen von 0 bis 9 beim Spielen und Malen kennen. Unter jedem Bild steht eine kleine Zählaufgabe.',
    },
    coloringBasketball: {
      title: 'Malbuch: Basketball (7 Seiten)',
      text: 'Male junge Basketballer im Spiel an, vom ersten Wurf bis zum Pokal. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringSummerDays: {
      title: 'Malbuch: Sommer (7 Seiten)',
      text: 'Meer, Eis, Zelten und unbeschwertes Spielen: Male Sommerbilder in deinen Farben an. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringFamily: {
      title: 'Malbuch: Familie (7 Seiten)',
      text: 'Male eine Familie beim Spielen, Essen, Spazierengehen, Filmeschauen und Backen an. Unter jedem Bild steht eine Frage zu deiner Familie.',
    },
    coloringFathersDay: {
      title: 'Malbuch: Vatertag (7 Seiten)',
      text: 'Male Momente mit Papa an: Spielen, Gutenachtgeschichte, Radfahren und Angeln. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringEarth: {
      title: 'Malbuch: Planet Erde (7 Seiten)',
      text: 'Male unseren Planeten und Kinder an, die ihn schützen: Sie pflanzen Bäume, trennen Müll und reisen ins Weltall. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringBicycle: {
      title: 'Malbuch: Fahrrad (7 Seiten)',
      text: 'Male Fahrräder und fröhliche Radfahrer an: Familienradtour, Rennen, Hochrad und Eis vom Fahrrad. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringWeather: {
      title: 'Malbuch: Wetter (7 Seiten)',
      text: 'Sonne, Regen, Wind, Schnee und Regenbogen: Male an, wie das Wetter sein kann. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringManners: {
      title: 'Malbuch: Gutes Benehmen (7 Seiten)',
      text: 'Male Kinder an, die helfen, lernen, teilen und freundliche Worte sagen. Unter jedem Bild steht eine Frage zu guten Gewohnheiten.',
    },
    coloringTools: {
      title: 'Malbuch: Werkzeuge (7 Seiten)',
      text: 'Male Schraubenschlüssel und Schraubenzieher, Zange, Schaufel, Farbroller, Schubkarre, Säge und einen fröhlichen Hammer an. Unter jedem Bild steht eine kurze Frage, wofür das Werkzeug gut ist.',
    },
    coloringFlowers: {
      title: 'Malbuch: Blumen (7 Seiten)',
      text: 'Male einen Vogel auf einem blühenden Zweig, ein Blumen-Mandala, eine Vase, ein Herz, einen Korb und einen Kranz aus Blumen an. Unter jedem Bild steht eine Frage oder kleine Aufgabe.',
    },
    coloringInsects: {
      title: 'Malbuch: Insekten (7 Seiten)',
      text: 'Male eine kleine Biene, eine Raupe, Schnecke und Schmetterling, einen Marienkäfer, eine Ameise und eine Libelle an. Unter jedem Bild steht ein Wissenshappen oder eine Frage zu den kleinen Wiesenbewohnern.',
    },
    coloringPizza: {
      title: 'Malbuch: Pizza (7 Seiten)',
      text: 'Male ein Pizzastück, eine Pizza auf dem Brett und im Karton, einen Pizzabäcker, Kinder am Tisch und Pizzazutaten an. Unter jedem Bild steht eine Frage oder Aufgabe.',
    },
    coloringBunnies: {
      title: 'Malbuch: Häschen (9 Seiten)',
      text: 'Die fröhlichen Häschen mit Buntstiften, Filzstiften oder Wasserfarben ausmalen. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringPuppies: {
      title: 'Malbuch: Welpen (9 Seiten)',
      text: 'Die verspielten Welpen mit Buntstiften, Filzstiften oder Wasserfarben ausmalen. Unter jedem Bild steht eine Frage oder Aufgabe zum Gespräch.',
    },
    coloringForestAnimals: {
      title: 'Malbuch: Waldtiere (9 Seiten)',
      text: 'Die Waldfreunde mit Buntstiften, Filzstiften oder Wasserfarben ausmalen. Unter jedem Bild steht etwas Spannendes über das Tier.',
    },
    coloringWildAnimals: {
      title: 'Malbuch: Wilde Tiere (14 Seiten)',
      text: 'Die Tiere nach Lust und Laune ausmalen. Unter jedem Bild steht etwas Spannendes über das Tier, am Ende ein eigenes Tier malen.',
    },
    winterBreakPack: {
      title: 'Winterferien-Paket: 12 Tage Spielen und Üben',
      text: 'Jeden Tag ein Blatt bearbeiten. Danach im Plan die Schneeflocke daneben ausmalen. Am Ende wartet eine Urkunde.',
    },
    homeWorkbookMath2: {
      title: 'Ich übe zu Hause — Mathe, 2. Klasse (Übungsheft)',
      text: 'Jeden Tag eine Seite: Plus und Minus bis 100, Tauschen und Zusammenfassen von Summanden, größer und kleiner, Malnehmen, Uhr und Kalender, Geld (KM) und Diagramme. Am Ende: große Herausforderung, Urkunde und Lösungen für Eltern.',
    },
    mathWordProblems: {
      title: 'Sachaufgaben: Essen, Zeit, Verkehr und Natur',
      text: 'Lies jede Aufgabe genau, schreibe die Rechnung und antworte in einem ganzen Satz. Die Aufgaben passen zu den Themen gesundes Essen, Uhr, Wochentage, Verkehr und Naturschutz.',
    },
    mathFractions: {
      title: 'Mathe: Brüche & Teile des Ganzen',
      text: 'Brüche spielerisch lernen: Hälften (1/2), Drittel (1/3), Viertel (1/4) und Sechstel (1/6) an geometrischen Formen ausmalen, Brüche notieren und vergleichen.',
    },
    mathGeometry: {
      title: 'Mathe: Geometrische Formen & Körper',
      text: 'Formen und Körper entdecken: Ecken und Seiten von Dreieck, Quadrat und Rechteck zählen; Würfel, Quader, Zylinder und Kugel Alltagsgegenständen zuordnen.',
    },
    mathEvenOdd: {
      title: 'Mathe: Gerade & ungerade Zahlen',
      text: 'Gerade Zahlen blau und ungerade gelb auf Luftballons anmalen, Paare bilden und Zahlenfolgen richtig fortsetzen.',
    },
    mathMoney: {
      title: 'Mathe: Geld, Einkaufen & Wechselgeld',
      text: 'Im kleinen Laden: Münzen und Scheine zählen, Preise für Schulsachen zusammenrechnen und das Wechselgeld berechnen.',
    },
    mathRomanNumerals: {
      title: 'Mathe: Römische Zahlen (I–XX)',
      text: 'Römische Ziffern meistern: arabische und römische Zahlen verbinden, Zahlen römisch schreiben und einfache Rechenaufgaben mit römischen Zahlen lösen.',
    },
    mathMultiplicationGrid: {
      title: 'Mathe: Multiplikation & Punktegitter',
      text: 'Malnehmen als wiederholte Addition: Punkte- und Sternengitter berechnen, Bildergruppen ergänzen und das kleine Einmaleins ausfüllen.',
    },
    trace: {
      title: 'Dem Weg folgen',
      text: 'Mit Bleistift oder Buntstift der gestrichelten Linie vom Käfer zur Blume folgen. Langsam, und möglichst auf dem grauen Weg bleiben.',
    },
    dots: {
      title: 'Punkte verbinden',
      text: 'Die Punkte der Reihe nach verbinden, von 1 bis zur letzten Zahl und zurück zur 1. Dann das Bild ausmalen.',
    },
    maze: {
      title: 'Hasen-Labyrinth',
      text: 'Den Weg einzeichnen, auf dem der Hase zur Karotte kommt. Durch die Hecke geht es nicht.',
    },
    numbers: {
      title: 'Zahlen schreiben',
      text: 'Zuerst die schwarze Zahl anschauen, dann jede graue mit dem Bleistift nachfahren, oben beginnen. Im freien Teil der Zeile die Zahl selbst schreiben.',
    },
    latin: {
      title: 'Buchstaben schreiben',
      text: 'Die grauen Buchstaben nachfahren und am Ende der Zeile den Buchstaben selbst schreiben. Großbuchstaben reichen bis zur oberen Linie, kleine bis zur gestrichelten Mittellinie.',
    },
    cyrillic: {
      title: 'Buchstaben schreiben — Kyrillisch',
      text: 'Die grauen Buchstaben nachfahren und am Ende der Zeile den Buchstaben selbst schreiben. Großbuchstaben reichen bis zur oberen Linie, kleine bis zur gestrichelten Mittellinie.',
    },
    initialLetterLatin: {
      title: 'Anfangsbuchstabe — Lateinisch',
      text: 'Benenne jedes Bild, kreise den richtigen Anfangsbuchstaben unter den drei Vorschlägen ein und schreibe ihn auf die Linie.',
    },
    initialLetterCyrillic: {
      title: 'Anfangsbuchstabe — Kyrillisch',
      text: 'Benenne jedes Bild, kreise den richtigen kyrillischen Anfangsbuchstaben ein und schreibe ihn auf die Linie.',
    },
    letterMatchLatin: {
      title: 'Groß- und Kleinbuchstaben verbinden — Lateinisch',
      text: 'Verbinde oben jeden Großbuchstaben mit dem passenden Kleinbuchstaben und schreibe unten den Kleinbuchstaben neben den großen ins Kästchen.',
    },
    letterMatchCyrillic: {
      title: 'Groß- und Kleinbuchstaben verbinden — Kyrillisch',
      text: 'Verbinde oben jeden kyrillischen Großbuchstaben mit seinem Kleinbuchstaben und ergänze unten die Buchstaben-Häuschen.',
    },
    syllablesLatin: {
      title: 'Silben lesen und verbinden — Lateinisch',
      text: 'Lies zuerst die Silbentabelle oben laut vor. Verbinde dann die Silben zu Wörtern und schreibe das ganze Wort auf die Linie.',
    },
    syllablesCyrillic: {
      title: 'Silben lesen und verbinden — Kyrillisch',
      text: 'Lies zuerst die kyrillische Silbentabelle oben laut vor. Verbinde dann die Silben zu Wörtern und schreibe das ganze Wort auf die Linie.',
    },
    scriptBridge: {
      title: 'Brücke zwischen den Schriften — Lateinisch & Kyrillisch',
      text: 'Verbinde die gleichen Buchstaben in lateinischer und kyrillischer Schrift und schreibe die Wörter unten in der jeweils anderen Schrift.',
    },
    lines: {
      title: 'Gerade Linien',
      text: 'Eine Linie von einem Bild zum anderen ziehen: den Hund zum Knochen, den Hasen zur Karotte, den Regen von der Wolke zur Blume und die Rakete zum Mond. Der gestrichelten Linie folgen.',
    },
    waves: {
      title: 'Wellen und Schleifen',
      text: 'Am Anfang jeder Zeile steht ein schwarzes Vorbild. Das gestrichelte Muster bis zum Ende der Zeile nachfahren, möglichst ohne den Stift abzusetzen.',
    },
    outlines: {
      title: 'Formen nachfahren',
      text: 'Die erste Form in jeder Zeile ist das Vorbild. Die gestrichelten Formen nachfahren und benennen: Kreis, Quadrat, Dreieck, Herz, Stern.',
    },
    colors: {
      title: 'Formen ausmalen',
      text: 'Oben steht, welche Farbe zu welcher Form gehört. Jede Form auf dem Blatt in ihrer Farbe ausmalen.',
    },
    count: {
      title: 'Zählen und einkreisen',
      text: 'Die Bilder in jeder Reihe zählen und die richtige Zahl einkreisen.',
    },
    quantity: {
      title: 'So viele malen',
      text: 'In jedes Feld so viele Kreise (oder Äpfel, oder Sonnen) malen, wie die Zahl zeigt.',
    },
    adding: {
      title: 'Bilder zusammenzählen',
      text: 'Die Bilder links und rechts vom Pluszeichen zählen und ins Kästchen schreiben, wie viele es zusammen sind.',
    },
    subtraction: {
      title: 'Abziehen mit Bildern',
      text: 'Schau dir an, wie viele Bilder in der Reihe sind und wie viele durchgestrichen wurden. Zähle den Rest und schreibe die Zahl ins Kästchen.',
    },
    compareNumbers: {
      title: 'Gruppen und Zahlen vergleichen (<, >, =)',
      text: 'Zähle die Bilder links und rechts und schreibe < (kleiner), > (größer) oder = (gleich) in den Kreis in der Mitte.',
    },
    missingNumbers: {
      title: 'Zahlenreihe, Vorgänger und Nachfolger',
      text: 'Trage oben die fehlenden Zahlen von 1 bis 10 in die Zugwaggons ein und schreibe unten den Vorgänger und den Nachfolger auf.',
    },
    sizes: {
      title: 'Vom Kleinsten zum Größten',
      text: 'In jeder Reihe die Zahlen 1 bis 4 unter die Bilder schreiben: 1 unter das kleinste, 4 unter das größte.',
    },
    pattern: {
      title: 'Wie geht es weiter?',
      text: 'Anschauen, wie sich die Bilder wiederholen, und in die leeren Kästchen malen, was als Nächstes kommt.',
    },
    odd: {
      title: 'Was passt nicht?',
      text: 'In jeder Reihe ist ein Bild anders als die anderen. Es finden, einkreisen und sagen, warum es nicht passt.',
    },
    match: {
      title: 'Was gehört zusammen?',
      text: 'Die Bilder, die zusammengehören, mit einer Linie verbinden: Hund und Knochen, Regen und Schirm … Von Punkt zu Punkt.',
    },
    shapes: {
      title: 'Den Schatten finden',
      text: 'Jedes Bild links mit seinem Schatten rechts verbinden.',
    },
    differences: {
      title: '5 Unterschiede finden',
      text: 'Das obere und das untere Bild vergleichen. Im unteren Bild die 5 Dinge einkreisen, die anders sind.',
    },
    symmetry: {
      title: 'Die andere Hälfte ergänzen',
      text: 'Von jedem Bild ist nur die linke Hälfte gezeichnet. Die rechte Hälfte spiegelbildlich ergänzen: Die gestrichelte Linie ist der Spiegel. Kästchen zählen.',
    },
    copy: {
      title: 'Bild abzeichnen',
      text: 'Die Zeichnung vom linken Gitter auf das leere Gitter rechts übertragen. Kästchen zählen und in derselben Ecke beginnen.',
    },
  },
};
