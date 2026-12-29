import type { WorksheetGuides } from './sr';

// Proširen tekst za radne listove (vidi sr.ts). Neki listovi na ovom jeziku imaju zadatke na srpskom;
// to piše u `classroom`, pa kad se crtež prevede, treba ukloniti i tu rečenicu.
export const worksheetGuidesEn: WorksheetGuides = {
  coloringClassroom: {
    learn:
      'Children get to know the place and people they will meet at school: the classroom, the teacher, desks, the board and a globe. Coloring is a calm moment to say what they are curious about and what worries them before the first day.',
    classroom:
      'Hand out the page in preschool or at school enrollment and ask what children think happens in a classroom. In the first days of Grade 1 it works as a quiet task while everyone is getting to know each other. Let each child point to where they would like to sit and what they would draw on the board first. At home, share a story about your own first day of school while your child colors.',
    talk: [
      'What do you think you will do on your first day at school?',
      'What is a globe for?',
      'What would you like your teacher to teach you?',
    ],
    links:
      'Preschool and Grade 1: starting school, my school.',
    related: ['coloringProfessions', 'coloringManners', 'testGrade1'],
  },
  coloringSeasons: {
    learn:
      'One page shows all four seasons, so children can compare them: flowers, birds and bees in spring, sun and sea in summer, leaves, acorns and pumpkins in autumn, snow and a snowman in winter. They also have to choose colors that suit each season.',
    classroom:
      'Before coloring, ask which colors children see outside in each season. The page works as an introduction to the topic or as a review at the end. Have children name everything in the picture and say which season it belongs to. Finished pages can be cut into four parts and put back in order, from spring to winter.',
    talk: [
      'Which season is it now?',
      'What does a squirrel do in autumn?',
      'Which season do you like best, and why?',
    ],
    links:
      'Science for preschool and Grade 1: seasons and changes in nature.',
    related: ['coloringSpring', 'coloringSummer', 'coloringAutumn', 'coloringWinter', 'timeYear'],
    imageAlt: 'Coloring page divided into four panels: spring with a bird on a branch, flowers, butterflies and bees; summer with a sun in sunglasses and a sandcastle; autumn with a squirrel, acorns and pumpkins; and winter with a snowman and snowflakes',
  },
  coloringSpring: {
    learn:
      'Children look for signs of spring: blossoming trees, flowers, a bee, a butterfly and warm sunshine. They learn that bees matter because they carry pollen from flower to flower, and that fruit grows from pollinated blossoms.',
    classroom:
      'Use the page at the start of spring, together with a walk in the schoolyard to look for the buds and flowers shown in the picture. Ask which colors spring brings before anyone picks up a crayon. The finished pages make a cheerful wall display. Older children can write three words about spring underneath. At home, plant a seed in a pot and check it together every day.',
    talk: [
      'What happens to trees in spring?',
      'Why are bees important?',
      'Which spring flowers can you name?',
    ],
    links:
      'Science, preschool and Grade 1: spring and plants.',
    related: ['coloringSeasons', 'coloringFlowers', 'coloringInsects', 'coloringBunnies'],
  },
  coloringSummer: {
    learn:
      'Children color a day by the sea, with a towered sandcastle, a beach umbrella, a ball and a little crab. The picture leads naturally to sun safety: a hat, sunscreen, water and shade at midday.',
    classroom:
      'The page suits the last days of the school year, when a class needs a calm activity. Start by letting children say where they have been or would like to go in summer. Afterwards, list together what to pack so the sun does not hurt us. It also travels well in a car or on a train, and at the beach children can look for the things they colored.',
    talk: [
      'How do we protect ourselves from the sun?',
      'What would you build out of sand?',
      'Where does a crab live?',
    ],
    links:
      'Science, preschool and Grade 1: summer and health.',
    related: ['coloringSummerDays', 'coloringSeasons', 'coloringUnderwater'],
  },
  coloringAutumn: {
    learn:
      'Children meet the autumn forest: a hedgehog with an apple, a squirrel gathering acorns, an owl watching from a branch and falling leaves. They learn that animals get ready for winter and that one leaf can hold many shades of yellow, orange, red and brown.',
    classroom:
      'Bring in a few real leaves and compare their colors with the crayons. Coloring a single leaf with two or three shades is good practice. When the page is done, talk about how the hedgehog and the squirrel prepare for winter. At home, collect leaves in the park together and press them in a heavy book.',
    talk: [
      'Why does the squirrel collect acorns?',
      'What colors are leaves in autumn?',
      'What does a hedgehog do in winter?',
    ],
    links:
      'Science, preschool and Grade 1: autumn and forest animals.',
    related: ['coloringLeaves', 'coloringForestAnimals', 'coloringSeasons'],
  },
  coloringWinter: {
    learn:
      'Children color a snowman with a hat and scarf, a sled, fir trees and snowflakes. They talk about how we dress when it is cold and which games belong only to winter.',
    classroom:
      'The page fits December and the last days before winter break. Ask children to list what they put on when it snows. If it is snowing, go outside and look at snowflakes on a dark sleeve. The page is also day one of the winter break pack, so the two work well together. At home, let your child choose their own outdoor clothes and just check for the hat, scarf and gloves.',
    talk: [
      'What do you wear when it is cold outside?',
      'What is your favorite winter game?',
      'What does a snowflake look like up close?',
    ],
    links:
      'Science, preschool and Grade 1: winter.',
    related: ['winterBreakPack', 'coloringSeasons', 'coloringWeather'],
  },
  coloringAnimals: {
    learn:
      'Children get to know four farm animals: a cow, a sheep, a puppy and a rooster. They name them, copy their sounds and learn what each gives us, from milk and wool to company and a watchful eye on the house.',
    classroom:
      'Begin with a sound game: you name the animal, the children answer with its sound. For the youngest, naming is enough; older children can sort animals into farm and wild, using the safari page as well. Children who live with animals usually have the best stories, so give them the floor. At home, look through a farm picture book together or visit a farm if one is nearby.',
    talk: [
      'What does a cow give us?',
      'What sound does a rooster make?',
      'Which farm animals have you seen in real life?',
    ],
    links:
      'Science, preschool and Grade 1: farm animals.',
    related: ['coloringPets', 'coloringSafari', 'testNatureSociety'],
  },
  coloringSafari: {
    learn:
      'Children meet animals of the African savanna: a lion with a mane, a giraffe and a monkey in a tree. They learn how wild animals differ from farm animals and that these ones live in warm places.',
    classroom:
      'Show Africa on a map or globe first. Ask which body parts only these animals have: the mane, the trunk, the very long neck. After coloring, put this page next to the farm page and sort the animals into two groups. Older children can write one sentence about each animal. At home, watch a short nature film about the savanna and spot the animals from the page.',
    talk: [
      'Why does a giraffe have a long neck?',
      'Where do lions and giraffes live?',
      'How are wild animals different from farm animals?',
    ],
    links:
      'Science, Grades 1–2: wild and farm animals.',
    related: ['coloringWildAnimals', 'coloringJungle', 'coloringAnimals'],
  },
  coloringPets: {
    learn:
      'Children color a kitten with a ball of yarn, a dog with a bone and a goldfish in its bowl, and talk about what every pet needs each day: food, water, a clean place and attention.',
    classroom:
      'Ask who has a pet and how they look after it. After coloring, write a shared list called "What a pet needs". Children without pets can say which one they would like and why. The page is a good opening for a talk about responsibility: a pet is not a toy but a member of the family. At home, a child with a pet can take over one small daily job, such as filling the water bowl.',
    talk: [
      'What does a dog need every day?',
      'How do you look after a goldfish?',
      'What pet would you like to have?',
    ],
    links:
      'Science, preschool and Grade 1: animals and caring for them.',
    related: ['coloringPuppies', 'coloringAnimals', 'coloringBunnies'],
  },
  coloringUnderwater: {
    learn:
      'Children explore sea life: a dolphin, a sea turtle, an octopus, starfish and shells. The page has more small details than most, so it trains patience and coloring inside the lines.',
    classroom:
      'It suits children who already color with confidence, from about age five. Ask how many arms an octopus has, then count them together in the picture. If a child loses patience, suggest one animal today and the rest tomorrow. The page also opens a talk about keeping plastic out of the sea. At home, find the same animals in a book and let your child tell you what they know.',
    talk: [
      'How many arms does an octopus have?',
      'What does the turtle carry on its back?',
      'How can we keep the sea clean?',
    ],
    links:
      'Science, preschool to Grade 2: life in the water.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringRecycle'],
  },
  coloringSubmarine: {
    learn:
      'A submarine on the ocean floor, an old treasure chest and curious fish set the imagination going. While coloring, children make up a story: what is in the chest, who left it there and where the submarine is heading next.',
    classroom:
      'After coloring, ask for a short story in three sentences: the beginning, what happened, the end. Preschoolers can simply tell it. The page also leads into how people explore the sea and why a submarine can dive. At home, let your child tell the story at bedtime while you write it down on the back of the page.',
    talk: [
      'What do you think is in the chest?',
      'Who is driving the submarine?',
      'Where would you go in a submarine?',
    ],
    links:
      'Language arts (storytelling) and science, preschool to Grade 2.',
    related: ['coloringPirates', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringVehicles: {
    learn:
      'Children learn about vehicles on land, on water and in the air: a train, a car, a sailboat and an airplane. They sort them by where they travel and pick up words such as tracks, sails and pilot.',
    classroom:
      'Draw three areas on the board: land, water, air. After coloring, children place the vehicles from the page and add others they know. Ask how everyone got to school this morning. The page pairs well with the traffic light one. On a walk, count buses and cars together and look for vehicles that run on tracks.',
    talk: [
      'Which vehicles travel on water?',
      'What have you traveled in?',
      'What does a train run on?',
    ],
    links:
      'Science, preschool and Grade 1: transport.',
    related: ['coloringTraffic', 'coloringCars', 'coloringConstruction'],
  },
  coloringConstruction: {
    learn:
      'Children color big machines from a building site: an excavator that digs, a dump truck and a tall crane. They learn what each machine is for and the words for things they see in the street.',
    classroom:
      'Children who love machines like to talk, so let them explain what the excavator and the crane do. If there is a building site nearby, watch it from a safe distance, and talk about why it is no place to play. Older children can put the machines in the order they are needed when a house is built. At home, build a site out of blocks or cardboard boxes.',
    talk: [
      'What does an excavator do?',
      'What does a dump truck carry?',
      'What would you build if you had a crane?',
    ],
    links:
      'Science, preschool and Grade 1: jobs and machines.',
    related: ['coloringCars', 'coloringTools', 'coloringVehicles'],
  },
  coloringDino: {
    learn:
      'Children color a long-necked dinosaur, a triceratops and a baby hatching from its egg. They learn that dinosaurs lived long before people and that we know about them from bones and footprints found by scientists.',
    classroom:
      'Young children often know a surprising number of dinosaur names, so let them be the experts. Afterwards, talk about how we can know that dinosaurs existed. Ask what the baby is called and what its egg may have looked like. Older children can write a sentence about their favorite dinosaur. At home, look for a dinosaur book in the library or visit a museum if there is one near you.',
    talk: [
      'How do we know dinosaurs existed?',
      'What does a long-necked dinosaur eat?',
      'Which dinosaur is your favorite?',
    ],
    links:
      'Science, preschool to Grade 2: the past and living things.',
    related: ['coloringWildAnimals', 'coloringCastle', 'coloringSpace'],
  },
  coloringCastle: {
    learn:
      'A castle with towers and flags, a cheerful dragon and a rainbow take children into fairytale land. They retell stories they know or invent their own, with a beginning, a problem and an ending, and practice describing characters and places.',
    classroom:
      'Use the page after reading a fairy tale. Ask who might live in the castle and why this dragon looks happy rather than scary. Then make up a tale together with a castle, a dragon and a rainbow in it. Children who can write may put down the first line: "Once upon a time…" At home, read a story at bedtime and let your child retell it the next day while coloring, perhaps with a new ending.',
    talk: [
      'Who lives in this castle?',
      'Why is the dragon happy?',
      'What would the dragon in your story be called?',
    ],
    links:
      'Language arts, preschool to Grade 2: fairy tales and storytelling.',
    related: ['coloringSubmarine', 'coloringPirates', 'coloringDino'],
  },
  coloringSpace: {
    learn:
      'Children color a floating astronaut, a rocket, ringed planets and a friendly alien. The page prompts first questions about space: what planets are, why astronauts float and how a rocket flies.',
    classroom:
      'Ask what children already know about space and write down their questions. After coloring, look up two or three answers in a book. The planet with rings can be shown as Saturn in a picture of the solar system. On a clear evening at home, look at the sky together: the Moon, the stars and sometimes a bright planet. Your child can draw what they saw.',
    talk: [
      'Why does the astronaut float?',
      'What is the name of the planet we live on?',
      'What would you take on a trip to space?',
    ],
    links:
      'Science, preschool to Grade 3: Earth and space.',
    related: ['coloringRobot', 'coloringEarth', 'coloringScenes'],
  },
  coloringProfessions: {
    learn:
      'Children learn about three jobs: a firefighter with a hose, a doctor with a stethoscope and a chef in a tall hat. They find out what each person does, which tools they need and how the work helps others.',
    classroom:
      'After coloring, children can say what the adults in their family do. Play a guessing game: one child mimes a job, the others name it. Older children may draw themselves in a job they would like. If possible, invite a parent to talk briefly about their work. At home, tell your child what you do during the day and what you need for it.',
    talk: [
      'What does a firefighter do?',
      'What is a stethoscope for?',
      'What would you like to be when you grow up?',
    ],
    links:
      'Science, preschool to Grade 2: people and their jobs.',
    related: ['coloringClassroom', 'coloringTools', 'coloringCars'],
  },
  coloringSports: {
    learn:
      'Children color a girl on a bicycle, a boy with a soccer ball, a jump rope and a trophy. They talk about sports they enjoy, about movement as part of a healthy life, and about winning and losing fairly.',
    classroom:
      'The page works after PE class or as an introduction to a health topic. Let children say which sport they play or would like to try. Talk about fair play and how to congratulate the other team. Older children can survey the class and draw a chart of favorite sports. At home, choose one activity for the weekend together: a walk, a bike ride or a ball game.',
    talk: [
      'Which sport do you like to play?',
      'Why is it healthy to move?',
      'What do you do when you lose a game?',
    ],
    links:
      'PE and science, preschool to Grade 2: sports and health.',
    related: ['coloringBasketball', 'coloringBicycle', 'coloringFood'],
  },
  coloringMusic: {
    learn:
      'Children get to know a guitar, a piano and a drum, with notes floating in the air. They name the instruments, show how each is played and learn to tell them apart by sound.',
    classroom:
      'Play a short recording of each instrument and let children guess which one it is, then mime playing it. The page fits music class and preparations for a school show. A child who plays an instrument could bring it in. At home, make instruments from everyday things: a pot becomes a drum, a box with rubber bands a guitar. Your child plays and you guess.',
    talk: [
      'Which instrument is played with a bow?',
      'Which instrument has keys?',
      'Which one would you like to play?',
    ],
    links:
      'Music, preschool to Grade 2: instruments.',
    related: ['coloringCircus', 'coloringFair', 'coloringSports'],
  },
  coloringBakery: {
    learn:
      'A cake with candles, a donut with sprinkles and a cupcake make a page for celebrations. Children choose their own colors, learn words for treats and can practice counting the candles and decorations.',
    classroom:
      'Keep it for birthdays: the birthday child gets a copy and classmates color theirs as a card. Ask how many candles each child will need on their next cake. Together with the healthy food page, it opens a talk about when we eat sweets. Older children can write a greeting underneath. At home, let your child help with baking: measuring, counting eggs and decorating.',
    talk: [
      'How many candles will be on your next cake?',
      'Which cake do you like best?',
      'When do we eat sweets?',
    ],
    links:
      'Preschool and Grade 1: celebrations, counting and healthy eating.',
    related: ['coloringFood', 'coloringPizza', 'coloringFamily'],
  },
  coloringLatin: {
    learn:
      'Children color large hollow capital and small letters with a picture, then trace the gray letters on the line and write their own. This connects the shape of a letter with its sound. The book follows the Serbian Latin alphabet, so it includes Č, Ć, Dž and Đ, and the picture words are Serbian.',
    classroom:
      'Use one or two letters a day rather than the whole book at once. For families keeping up Serbian, Bosnian or Croatian, say the picture word aloud first and stress its opening sound. In an English lesson, use the letter shapes and add an English word that starts with the same letter. Finished letters can be cut out for a wall alphabet.',
    talk: [
      'Which word starts with this letter?',
      'How do the small and the capital letter differ?',
      'What is the first letter of your name?',
    ],
    links:
      'Language arts, preschool and Grade 1: early reading and writing.',
    related: ['latin', 'initialLetterLatin', 'letterMatchLatin'],
  },
  colorByNumber: {
    learn:
      'Children read the number in each section, find its color in the key and fill it in. They recognize numbers from 1 to 6, follow a rule and work precisely, and the finished picture is the reward.',
    classroom:
      'Check first that children know the numbers in the key and have all the colors. Younger ones do best with one color at a time: every section with a 1, then every 2. Older children can draw a simple picture, divide it into numbered sections and give it to a friend. At home, check the number together before your child starts a new color.',
    talk: [
      'Which color belongs to number 4?',
      'What did you notice while you were coloring?',
      'How would you make your own color-by-number page?',
    ],
    links:
      'Math and art, preschool and Grade 1: numbers to 6.',
    related: ['colors', 'count', 'coloringNumbers'],
  },
  coloringScenes: {
    learn:
      'A large coloring sheet with several scenes: animals in nature, a rocket among planets and life under the sea. It suits longer quiet stretches, when a child wants more than one picture and has something to say about each.',
    classroom:
      "Good for after-school care, rainy days or travel. Children can color one scene a day. After each, ask what is happening and let them invent a title. Older children can write three sentences about the scene they like best. At home, your child can present the day's scene to you in the evening; the scenes do not have to be colored in order.",
    talk: [
      'Which scene do you like best?',
      'What is happening in the sea picture?',
      'What title would you give this picture?',
    ],
    links:
      'Preschool and Grade 1: art and telling a story from pictures.',
    related: ['coloringSpace', 'coloringUnderwater', 'coloringAnimals'],
  },
  coloringHandWash: {
    learn:
      'Children learn hand washing in four steps: wet your hands, use soap, rub, then rinse and dry. Coloring and retelling the steps makes them easier to remember than just hearing them. They also learn when to wash: before meals, after playing outside and after using the toilet.',
    classroom:
      'Use the page at the start of the year or after a round of colds. Look at the pictures together and say the steps in order before coloring. Then one child shows the steps at the sink while the others check the page. A finished sheet can hang next to the sink at school or at home as a reminder.',
    talk: [
      'When do you need to wash your hands?',
      'Why is soap important?',
      'How long should you rub your hands?',
    ],
    links:
      'Science, preschool and Grade 1: health and hygiene.',
    related: ['coloringFood', 'coloringManners', 'timeRoutine'],
  },
  coloringTraffic: {
    learn:
      'Children color the traffic light in the right order, red on top, yellow in the middle, green at the bottom. They learn that we cross the street only at a crosswalk and only on green, the first rules to know before walking to school.',
    classroom:
      'Ask how children get to school and which signs they pass. After coloring, play the traffic light game: everyone stops on red and walks on green. Best of all, walk to the nearest crosswalk and practice looking both ways. At home, stop at the crosswalk on your way and ask your child what to do before stepping off the curb.',
    talk: [
      'What do we do when the light is red?',
      'Where do we cross the street?',
      'How do you get to school?',
    ],
    links:
      'Science, preschool and Grade 1: traffic and safety.',
    related: ['coloringVehicles', 'coloringCars', 'coloringBicycle'],
  },
  coloringFood: {
    learn:
      'The big plate holds food that gives us strength every day, and the lower part holds sweets we eat only sometimes. Children learn the difference between everyday food and treats, without bans or guilt.',
    classroom:
      'Start by asking what everyone had for breakfast. After coloring, make a "Our healthy plate" display from drawings or cut-out pictures. If a child chooses a sweet, it is not a mistake; talk about when we eat it. Children who finish early can draw their favorite healthy snack on the back of the page.',
    talk: [
      'What did you have for breakfast today?',
      'Which fruit and vegetables do you like best?',
      'When do we eat sweets?',
    ],
    links:
      'Science, preschool to Grade 2: healthy eating.',
    related: ['coloringFruitVeg', 'coloringHandWash', 'mathWordProblems'],
  },
  coloringRecycle: {
    learn:
      'Children connect objects with the bins they belong in and color the bins: blue for paper, yellow for plastic, green for glass. They learn that sorting waste is one way to look after nature.',
    classroom:
      'Bring a few clean items, such as a newspaper, a plastic bottle and a jar, and let children guess where each goes. Then decide where the classroom paper box will stand. The page suits Earth Day. Bin colors differ from place to place, so check the ones in your town together. Early finishers can draw one more item for each bin.',
    talk: [
      'Which bin does an old notebook go in?',
      'Why do we sort waste?',
      'What can you reuse instead of throwing away?',
    ],
    links:
      'Science, preschool to Grade 3: protecting the environment.',
    related: ['coloringEarth', 'testNatureSociety', 'mathWordProblems'],
  },
  coloringFeelings: {
    learn:
      'Children recognize and name six feelings: happiness, sadness, anger, fear, surprise and calm. In the big circle they draw how they feel right now, and learn that every feeling is allowed and can be talked about.',
    classroom:
      'The page works best in a morning circle. Before coloring, children show a feeling with their face and others guess it. The "Today I feel" circle does not have to be shared; each child decides. Drawing faces also sharpens observation: what do eyebrows do when we are angry? At home, the page helps when a child finds it hard to say what is wrong.',
    talk: [
      'When did you last feel happy?',
      'What helps you when you are angry?',
      'How can you tell that a friend is sad?',
    ],
    links:
      'Social and emotional learning, preschool to Grade 2: feelings and friendships.',
    related: ['coloringManners', 'coloringFamily'],
  },
  coloringCircus: {
    learn:
      "Children color a striped tent, a baby elephant on a ball, a bunny in a magician's hat and a clown with balloons. The many details train patience and precision, and there are balloons and flags to count.",
    classroom:
      'Ask who has been to a circus or a show and what they saw. After coloring, count the balloons and flags together. Children can choose a role from the picture and act it out. Suggest one character a day to younger ones. At home, turn a box into a circus tent and toys into performers, and put on a small show.',
    talk: [
      'What does a clown do?',
      'How many balloons is the clown holding?',
      'What would you perform in a show?',
    ],
    links:
      'Preschool to Grade 2: art, storytelling and counting.',
    related: ['coloringFair', 'coloringMusic', 'coloringBakery'],
  },
  coloringJungle: {
    learn:
      'A tropical rainforest with a big-billed toucan, a bright macaw, orchids, vines and a butterfly. Children discover a warm, wet forest far away and animals with vivid colors.',
    classroom:
      'Show on a globe where rainforests grow and ask why parrots might be so colorful. Children can use as many colors as they like on the macaw and follow a real photo for the toucan. Compare the page with the safari one: how does a savanna differ from a rainforest? At home, invent a rainforest animal together, give it a name and decide where it lives and what it eats.',
    talk: [
      'What is the weather like in a rainforest?',
      'How does a big bill help the toucan?',
      'How is a rainforest different from the woods near us?',
    ],
    links:
      'Science, Grades 1–3: plants and animals around the world.',
    related: ['coloringSafari', 'coloringWildAnimals', 'coloringInsects'],
  },
  coloringRobot: {
    learn:
      'Children color a retro robot with an antenna and a chest screen, a small helper drone, stars and Saturn. The robot is made of rectangles and circles, so children recognize shapes while coloring small sections neatly.',
    classroom:
      'Count the circles and rectangles on the robot together. Then let children decide what their robot can do and what it is called. Talk about what machines and robots are and how they help us. Older children can draw their own robot from geometric shapes. At home, build one from boxes and bottle caps and draw it afterwards.',
    talk: [
      'What would your robot do?',
      'Which shapes can you see on the robot?',
      'Where do people use robots today?',
    ],
    links:
      'Math (shapes) and technology, preschool to Grade 2.',
    related: ['coloringSpace', 'shapes', 'mathGeometry'],
  },
  coloringGarden: {
    learn:
      'Children color a scarecrow in a straw hat, a bed of carrots and a pumpkin, a sunflower and a watering can. They learn what grows in a garden, what plants need and why the scarecrow stands there.',
    classroom:
      'Plant a pea or a bean in a cup with the class and follow it for a few weeks. Ask what a plant needs: water, light, soil. The page fits spring, when we plant, and autumn, when we harvest. Children can list vegetables they eat and say which grow underground. At home, let your child water a plant, sow seeds or pick vegetables.',
    talk: [
      'What does a plant need to grow?',
      'Why is there a scarecrow in the garden?',
      'Which vegetables grow under the ground?',
    ],
    links:
      'Science, preschool to Grade 2: plants and vegetables.',
    related: ['coloringFruitVeg', 'coloringFlowers', 'coloringSpring'],
  },
  coloringPirates: {
    learn:
      'An adventure at sea: a sailing ship, a desert island with a palm tree, seagulls and an open treasure chest. The page encourages storytelling and brings in words about the sea and sailing.',
    classroom:
      `After coloring, pairs of children invent the story of the ship's journey to the island. Younger ones can just say who is on board and what they will find. Older children draw a treasure map with arrows and compass directions. Add the submarine page for one long sea story. At home, hide a "treasure" and draw a simple map for your child to follow.`,
    talk: [
      'Where is the ship sailing?',
      'What is in the treasure chest?',
      'How would you draw a map to the treasure?',
    ],
    links:
      'Language arts (storytelling) and map skills, preschool to Grade 3.',
    related: ['coloringSubmarine', 'coloringUnderwater', 'coloringCastle'],
  },
  coloringFair: {
    learn:
      'An amusement park with a Ferris wheel, a horse carousel and a cart with balloons. The finer details train pencil control and color choice, and the scene opens a talk about play and friends.',
    classroom:
      'Let children tell where they have ridden a carousel. After coloring, count the cabins on the wheel and the horses. If a child tires quickly, suggest the wheel today and the carousel tomorrow. Older children can write what they would try first. At home, design your own ride, name the park and describe what happens there.',
    talk: [
      'What would you ride first?',
      'How many cabins does the wheel have?',
      'How do we behave while waiting in line?',
    ],
    links:
      'Preschool to Grade 2: art, counting and storytelling.',
    related: ['coloringCircus', 'coloringMusic', 'coloringBakery'],
  },
  timeDayParts: {
    learn:
      'Children link morning, noon, evening and night with what they do then, and learn the words we use to talk about time. They notice where the sun is in the morning and at noon, and what changes when the moon comes out.',
    classroom:
      'Before coloring, children tell what they did this morning and what they will do tonight. You can make a chain of activities: children draw their own and put them in order from morning to night. The sheet is a good step before learning the clock. With children still learning the language, point to the pictures and repeat the four words together.',
    talk: [
      'What do you do in the morning before school?',
      'Where is the sun at noon?',
      'What do animals do at night?',
    ],
    links:
      'Science, preschool and Grade 1: parts of the day.',
    related: ['timeRoutine', 'timeSequence', 'timeClock', 'timeWeek'],
  },
  timeSequence: {
    learn:
      'Children look at the pictures in a row and number them 1 to 4 by what happened first and what came later. They develop a sense of time, cause and effect, and get ready for retelling stories.',
    classroom:
      'Do the first row together, out loud: "First… then… in the end…" Children finish the other rows on their own and color the pictures. Then each child tells one row in full sentences. The pictures can also be cut out and arranged on the desk before any numbers are written. At home, put photos of a trip or birthday in order and tell the story.',
    talk: [
      'What happened first?',
      'What might happen after the last picture?',
      'What do you do first when you get up?',
    ],
    links:
      'Language arts and science, preschool and Grade 1: order of events.',
    related: ['timeRoutine', 'timeDayParts', 'timeWeek'],
  },
  timeClock: {
    learn:
      'A first meeting with the clock: children tell the short hour hand from the long minute hand, write the time and draw the hands. They learn that a clock has 12 numbers and that the hands always move the same way.',
    classroom:
      'Make a paper-plate clock first, with two hands of different lengths. Children set it to the time they go to school, have lunch and go to bed. On the sheet they color the big clock, then write the times. Leave the second page, with drawing the hands, for the next day so the two steps do not get mixed up.',
    talk: [
      'Which hand shows the hours?',
      'What time is it when the short hand is on 3 and the long one on 12?',
      'Where at home do you have a clock with hands?',
    ],
    links:
      'Math, Grades 1–2: telling time.',
    related: ['timeClockRead', 'timeClockMath', 'timeDayParts'],
  },
  timeRoutine: {
    learn:
      'Children color their day from waking up to bedtime and draw the hands on the clock next to each picture. They connect clock times with real moments and see that a day has a steady order.',
    classroom:
      'Ask children to describe yesterday in order. Those who cannot tell time yet can just color and talk through the pictures, and draw the hands with help. Compare routines: who gets up earlier, who goes to bed earlier? At home the sheet can hang on the fridge as a plan for the day, with a magnet to move along. Talk about why a regular bedtime is good for us.',
    talk: [
      'What time do you wake up?',
      'What do you do after lunch?',
      'Why is it important to get enough sleep?',
    ],
    links:
      'Math and health, preschool and Grade 1: daily routine and the clock.',
    related: ['timeDayParts', 'timeClock', 'timeSequence'],
  },
  timeWeek: {
    learn:
      'Children learn the days of the week in order on a caterpillar, coloring school days one color and the weekend another. They fill in yesterday, today and tomorrow and draw or write what they do on each day.',
    classroom:
      'Say every morning what day it is and what day it was yesterday. The caterpillar can hang on the wall with a clothespin that moves each day. Children who do not write yet can draw their activities. As a game, say the days in order and stop: who knows the next one? Readers can say the names aloud and the others repeat them.',
    talk: [
      'What day is it today, and what day will it be tomorrow?',
      'Which day do you like best, and why?',
      'How many days a week do you go to school?',
    ],
    links:
      'Math and science, preschool and Grade 1: days of the week.',
    related: ['timeDaysOrder', 'timeCalendar', 'timeDayParts'],
  },
  timeYear: {
    learn:
      'Children color the months by season: winter blue, spring green, summer yellow and autumn orange. They find their birthday month and complete a sentence, learning the order of the months and how they belong to the seasons.',
    classroom:
      'Say the months in order first and ask which season each belongs to. Then make a class birthday chart. The sheet goes well with the four seasons coloring page. For early finishers, ask how many months a season lasts and how many months are left until their birthday. Children who do not read yet can repeat the names after you while pointing.',
    talk: [
      'Which month is your birthday in?',
      'Which months are winter months?',
      'Which month comes after March?',
    ],
    links:
      'Science, Grades 1–2: months and seasons.',
    related: ['coloringSeasons', 'timeCalendar', 'timeDaysOrder'],
  },
  timeClockRead: {
    learn:
      'Children read full and half hours on a clock with hands and connect them with digital time, such as 6:30. They learn that at half past, the long hand points to the 6.',
    classroom:
      'Bring a real clock or make a paper-plate one with moving hands. Children set the time you call out, and only then start the first page. The second page, with matching, works well in pairs. Connect the times to the school day: when do lessons start, when is recess, when do we go home?',
    talk: [
      'What time is it when the long hand is on 12 and the short one on 7?',
      'What time do you get up, and when do you go to bed?',
      'How do a full hour and a half hour look different?',
    ],
    links:
      'Math, Grades 1–2: telling time.',
    related: ['timeClock', 'timeClockMath', 'timeDayParts', 'timeRoutine'],
  },
  timeClockMath: {
    learn:
      'Children calculate with time: what time it will be a few hours later and what time it was before. They draw the hands on the second clock and write the new time, linking the clock with addition and subtraction.',
    classroom:
      'Start from the school day: lessons begin at 8 and last 4 hours, so when do they end? Children show the answer on a paper clock. Passing 12 is the hardest step, so show it separately. If a child struggles, let them move the hands and count the hours. The sheet prepares for word problems, such as working out how long someone slept.',
    talk: [
      'What time will it be in 3 hours if it is 10 now?',
      'How long did it take you to get to school?',
      'What happens to the hour hand when it passes 12?',
    ],
    links:
      'Math, Grades 2–3: elapsed time.',
    related: ['timeClockRead', 'timeClock', 'mathWordProblems'],
  },
  timeDaysOrder: {
    learn:
      'Children write the day before and after a given day, fill in missing months and match months with seasons. They practice the order of days and months until it comes easily.',
    classroom:
      'Say the days and months aloud together before starting. Keep a calendar or a strip with the days on the desk of anyone who needs it. Quicker children can invent questions for a friend: "Which day comes after Wednesday?" At home, let your child say each morning what day it is, what it was yesterday and what it will be tomorrow, and once a week name the month.',
    talk: [
      'Which day comes after Friday?',
      'Which month comes before May?',
      'Which season is December in?',
    ],
    links:
      'Math and science, Grades 1–2: days and months.',
    related: ['timeWeek', 'timeYear', 'timeCalendar'],
  },
  timeCalendar: {
    learn:
      'Children read a one-month calendar: they find the weekday for a date, count days and Sundays, and work out a date a week ahead. It ties together days, numbers and calculation.',
    classroom:
      "Start with the calendar on the classroom wall: what is today's date, which day is it, how many days are left this month? Then children answer the questions under the calendar on their own. Read the questions aloud to anyone who still reads slowly. As a follow-up, each child circles one important date in a real calendar and explains why it matters.",
    talk: [
      'How many days are there in a week, and how many in this month?',
      "What was yesterday's date, and what will tomorrow's be?",
      'Which date is important to you, and why?',
    ],
    links:
      'Math, Grades 1–3: the calendar.',
    related: ['timeWeek', 'timeDaysOrder', 'timeYear'],
  },
  winterBreakPack: {
    learn:
      'Over twelve days children review skills from preschool or Grade 1: coloring, a maze, counting, dot-to-dot, adding and subtracting with pictures, logic, seasons, spot the difference, symmetry and patterns. Coloring a snowflake each day teaches them to follow their own progress.',
    classroom:
      'Teachers can hand out the pack on the last day before the break with a short note to parents. Fifteen to twenty minutes a day is enough, and the days do not have to be done in order. After the break, children bring in their certificate and tell which day was the most fun. The pack also works in after-school care.',
    talk: [
      'Which sheet was the easiest, and which the hardest?',
      'What else did you do during the break?',
      'How many snowflakes have you colored?',
    ],
    links:
      'Preschool and Grade 1: math, fine motor skills, logic and seasons. Every sheet in the pack is also available on its own.',
    related: ['coloringWinter', 'coloringSeasons', 'maze', 'differences'],
  },
  coloringWildAnimals: {
    learn:
      'Children meet twelve wild animals, from the woods (bear, wolf, owl, hedgehog, squirrel) to distant places (giraffe, lion, zebra, crocodile, elephant, penguin, monkey). Each name is printed in large letters to color, so they recognize letters and read their first words.',
    classroom:
      `Use the book with a topic on animals and habitats: sort the finished pages into "forest" and "faraway places". Read the fact under the picture aloud or give it to children who can read. The last page is empty for a child's own animal, which makes a good ending: they draw it and say where it lives and what it eats.`,
    talk: [
      'Which of these animals could you meet in a forest?',
      'Where does a penguin live, and where a giraffe?',
      'What animal would you invent?',
    ],
    links:
      'Science, Grades 1–3: wild animals and their habitats, with early reading.',
    related: ['coloringForestAnimals', 'coloringSafari', 'coloringJungle'],
  },
  coloringForestAnimals: {
    learn:
      'Children get to know nine animals: a bear cub, fox, hedgehog, owl, bunny, fawn, squirrel, raccoon and frog. A fact under each picture, such as that a fox can hear a mouse under the snow, turns coloring into a small nature lesson.',
    classroom:
      'Treat each page as its own day or as a task for early finishers. Read the fact aloud before coloring and ask what children already know about the animal. The pages make a fine "Animals of the forest" display, with each child sharing one fact. Outlines are bold, so even the youngest can join in.',
    talk: [
      'Which of these animals live in a forest near us?',
      'What does a hedgehog eat?',
      'Which animal hides and sleeps through the winter?',
    ],
    links:
      'Science, preschool to Grade 2: forest animals and their habits.',
    related: ['coloringWildAnimals', 'coloringLeaves', 'coloringAutumn'],
    imageAlt: 'Coloring page: a smiling fox sits in a clearing with fir trees and stars behind it and mushrooms, grass and acorns around it',
  },
  coloringPuppies: {
    learn:
      'In nine pictures with puppies, children talk about play, rest, hygiene, friendship and safety: a puppy naps in a basket, takes a bath, walks in the rain and wears a helmet on a skateboard. The questions exercise speech and imagination.',
    classroom:
      'Each page stands alone, so the book can last a week. Read the question aloud before coloring and let the child answer in a full sentence. The page with a dog and a cat opens a talk about friendship, the skateboard page one about safety. Finished pages can be bound into a little book.',
    talk: [
      'What would you name this puppy?',
      'What do you wear when you ride a bike or skate?',
      'Who is your best friend?',
    ],
    links:
      'Preschool and Grade 1: animals, friendship and speaking.',
    related: ['coloringPets', 'coloringBunnies', 'coloringForestAnimals'],
  },
  coloringBunnies: {
    learn:
      'Nine pictures of bunnies in a basket, under a rainbow, in the garden, racing a tortoise, in a meadow and with their family. The tasks practice counting and the order of rainbow colors, and the race recalls the fable of the tortoise and the hare.',
    classroom:
      'Tell or read the fable before the race page and ask what it teaches us. On the rainbow page, say the colors in order before coloring. The book is lovely for spring and Easter, and the pages can be handed out one at a time. Early finishers can draw the bunny a friend.',
    talk: [
      'Why did the tortoise win?',
      'What are the colors of the rainbow in order?',
      'What does a hare eat?',
    ],
    links:
      'Preschool and Grade 1: spring, animals and fables.',
    related: ['coloringPuppies', 'coloringSpring', 'coloringForestAnimals'],
  },
  coloringCars: {
    learn:
      'Nine pages of vehicles: a race car, fire engine, police car, school bus, digger, dump truck, tractor and jeep. Children learn what each vehicle is for and talk about when to call for help.',
    classroom:
      'Stop at the fire engine and police car pages and practice the emergency number used where you live, and when to call it. Ask which vehicle brings each child to school. The counting and spotting tasks suit younger children. Older ones can sort the vehicles into those that carry people and those that do heavy work.',
    talk: [
      'Which number do we call if there is a fire?',
      'What is a tractor for?',
      'What do you ride to school?',
    ],
    links:
      'Science, preschool and Grade 1: transport, jobs and safety.',
    related: ['coloringVehicles', 'coloringConstruction', 'coloringTraffic'],
  },
  coloringFruitVeg: {
    learn:
      'Smiling fruit and vegetables on nine pages: apple and pear, strawberry and cherries, banana and grapes, watermelon, tomato and peppers, carrot and pumpkin, broccoli and cabbage, cucumber and peas. Children name them, count them and talk about healthy eating.',
    classroom:
      'Bring some real fruit and vegetables and let children find the matching page. Sort them together: which are fruit, which are vegetables, which grow on trees and which in the ground? Do the counting tasks aloud. The book fits well into a healthy eating week. At home, take a page along to the store and look for the same foods.',
    talk: [
      'Which fruit grows on trees?',
      'Which vegetable do you eat most often?',
      'How many cherries can you see in the picture?',
    ],
    links:
      'Science, preschool to Grade 2: healthy eating and plants.',
    related: ['coloringFood', 'coloringGarden', 'coloringPizza'],
  },
  coloringLeaves: {
    learn:
      'Nine pages about leaves: oak, maple, birch, ginkgo and palm, a large leaf with veins, an autumn path and woodland animals. Children learn that every tree has its own leaf shape and that water travels through the veins.',
    classroom:
      'Best combined with a walk: collect leaves and compare them with the pictures. The large veined leaf needs patience, so give it to older children or spread it over several days. Leaves can also be painted and printed on paper. The book goes with autumn topics and lessons about plants.',
    talk: [
      'How does an oak leaf differ from a maple leaf?',
      'What are the veins in a leaf for?',
      'Why do leaves change color in autumn?',
    ],
    links:
      'Science and art, preschool to Grade 3: plants and autumn.',
    related: ['coloringAutumn', 'coloringForestAnimals', 'coloringFlowers'],
  },
  coloringNumbers: {
    learn:
      'Numbers from 0 to 9 appear as cheerful characters, each with something to count or add. The tasks under the pictures, such as count, draw one more or show with your fingers, connect the shape of a number with an amount.',
    classroom:
      'Introduce one number a day and count real things in the room with it. Let the child show the number with fingers first, then color. The finished pages can hang in order as a number line. Children who already know the numbers can draw one object more than the page shows. At home, look for numbers on a clock, a calendar and the remote control.',
    talk: [
      'Can you show 7 with your fingers?',
      'What did you count in this picture?',
      'Which number comes before five, and which after?',
    ],
    links:
      'Math, preschool and Grade 1: numbers to 10.',
    related: ['numbers', 'count', 'quantity', 'colorByNumber'],
  },
  coloringBasketball: {
    learn:
      'Seven pages about basketball: shooting, dribbling, the tip-off, a slam dunk, celebrating, cheerleaders and the trophy. Children learn words from the game, count and look for details, and talk about teamwork and fair play.',
    classroom:
      'Use the book with a PE lesson or around a big game that children are talking about. Ask what it means to play as a team and how we behave when we lose. The trophy page makes a good reward at the end of the week. Children who play can explain the rules to the others. At home, count how many times in a row your child can bounce a ball.',
    talk: [
      'What does it mean to play fair?',
      'How many players from one team are on the court?',
      'What do you do when your team loses?',
    ],
    links:
      'PE, preschool to Grade 3: sports and teamwork.',
    related: ['coloringSports', 'coloringBicycle', 'coloringFamily'],
  },
  coloringSummerDays: {
    learn:
      'Seven summer scenes: a sun in sunglasses, the beach, a pool, ice cream, a sandcastle, camping and a lemonade stand. Children talk about summer, rest and sun safety, and the tasks practice speaking and counting.',
    classroom:
      'Hand it out in the last week of school as a calm activity, or for the break, one page a week. The lemonade page leads to how much we should drink when it is hot. When school starts again, children can bring their pages and tell about their summer. At home, the pages can serve as a small summer diary.',
    talk: [
      'How do you protect yourself from the sun?',
      'What would you sell at your stand?',
      'What was the best part of your summer?',
    ],
    links:
      'Preschool to Grade 2: summer, health and speaking.',
    related: ['coloringSummer', 'coloringSeasons', 'coloringWeather'],
  },
  coloringFamily: {
    learn:
      'Seven pages about family life: a board game, lunch, a walk, movie night, baking, a picnic and leaving for school. The questions encourage children to talk about their own family and time spent together.',
    classroom:
      'The book goes with a "My family" topic. Families differ, so keep questions open: "Who do you like to… with?" Let children choose the page closest to something they do at home. You can also send it to parents as an idea for a shared weekend activity. At home, your child can draw the family on the back and say who is who.',
    talk: [
      'What do you like doing with your family?',
      'Which game do you play together?',
      'Who helped you on your first day of school?',
    ],
    links:
      'Social studies, preschool and Grade 1: family.',
    related: ['coloringFathersDay', 'coloringManners', 'coloringFeelings'],
  },
  coloringFathersDay: {
    learn:
      'Seven pages of moments with Dad: a "We love Dad" banner, playing ball, a bedtime story, a bike ride, a ride on his shoulders, building a treehouse and fishing. Children express gratitude through coloring and conversation.',
    classroom:
      "A finished page makes a gift for Father's Day, with a message written or spoken by the child. Children whose father is not around can color for a grandfather, uncle or another dear person; say so in advance. The questions invite children to share a memory. Pages can also be stapled together into a small handmade book.",
    talk: [
      'What do you like doing most with your dad?',
      'Which bedtime story do you love?',
      'What would you write on the banner?',
    ],
    links:
      'Preschool and Grade 1: family and expressing feelings.',
    related: ['coloringFamily', 'coloringBicycle', 'coloringFeelings'],
  },
  coloringEarth: {
    learn:
      'Seven pages about our planet: Earth in space, planting trees, recycling, astronauts and children from around the world. Children learn that Earth is our shared home and what they can do to look after it.',
    classroom:
      'A natural choice for Earth Day, April 22. With the recycling page, set up a paper box in the classroom; with the planting page, plant something. The page with children from around the world opens a talk about countries and languages. Finish with one promise to the planet from each child. At home, sort the waste for a day and count how much is paper and how much plastic.',
    talk: [
      'What can you do for the planet?',
      'Why do we plant trees?',
      'What does Earth look like from space?',
    ],
    links:
      'Science, preschool to Grade 3: protecting nature.',
    related: ['coloringRecycle', 'coloringSpace', 'testNatureSociety'],
  },
  coloringBicycle: {
    learn:
      'Seven pages about bicycles: a mountain bike, a ride in the park, a family outing, training wheels, a race, an old-fashioned bicycle and an ice cream bike. The questions lead to helmets, rules and safe riding.',
    classroom:
      'Use the book in spring, when bikes come out again. With the training wheels page, ask how everyone learned to ride. On every page, look for the helmet and ask where it is safe to ride. Older children can name the parts: pedals, chain, brakes, light, bell. At home, let your child check the helmet, brakes and bell before each ride.',
    talk: [
      'Why do we wear a helmet?',
      'Where is it safe to ride a bike?',
      'Who taught you to ride?',
    ],
    links:
      'Science, preschool to Grade 2: traffic and safety.',
    related: ['coloringTraffic', 'coloringSports', 'coloringFathersDay'],
  },
  coloringWeather: {
    learn:
      'Seven pages about the weather: a storm, a sunny day, rain, wind, snow, playing in puddles and a rainbow. Children learn words for the weather and how it affects what we wear, and practice counting.',
    classroom:
      'Keep a weather calendar alongside the book: each morning a child looks out and draws a symbol. Ask what we wear in rain and in sunshine. The rainbow page is a chance to talk about when rainbows appear. The book goes with topics on seasons and weather. At home, let your child look out of the window in the morning and decide what to wear.',
    talk: [
      'What is the weather like today?',
      'When can you see a rainbow?',
      'What do you wear when it rains?',
    ],
    links:
      'Science, preschool to Grade 2: weather and seasons.',
    related: ['coloringSeasons', 'coloringWinter', 'coloringSummerDays'],
  },
  coloringManners: {
    learn:
      'Seven pages about good manners: caring for a plant, helping in the yard and kitchen, helping older people, a tidy desk, magic words and sharing toys. Children learn good habits and why these feel good to others.',
    classroom:
      'Make each page the theme of a day: today we practice "thank you", tomorrow sharing. Let children tell when they have helped someone. A "Magic words" poster can grow out of the book. It works well at the start of the year, when class rules are being agreed. In the evening at home, ask when your child said "thank you" or helped someone that day.',
    talk: [
      'What are the magic words?',
      'Who did you help today?',
      'How do you feel when someone shares a toy with you?',
    ],
    links:
      'Social and emotional learning, preschool and Grade 1: behavior and cooperation.',
    related: ['coloringFeelings', 'coloringFamily', 'coloringHandWash'],
  },
  coloringTools: {
    learn:
      'Seven pages of tools from house and garden: a wrench and screwdriver, pliers, a spade and shovel, a paint roller, a wheelbarrow, a hand saw and a cheerful hammer. Children learn their names, their uses and that tools are used with an adult.',
    classroom:
      'If you can, bring a few real tools without sharp edges and match them to the pages. Ask who at home uses each tool. Talk about safety in particular: a saw and pliers are not toys. The book fits topics about jobs and helping adults. At home, let your child hand you the right tool while you fix something small.',
    talk: [
      'What is a screwdriver for?',
      'Which tool do we use in the garden?',
      'Why do we use tools with an adult?',
    ],
    links:
      'Science and technology, preschool and Grade 1: jobs and safety.',
    related: ['coloringConstruction', 'coloringProfessions', 'coloringGarden'],
  },
  coloringFlowers: {
    learn:
      'Seven pages of flowers: a bird on a blossoming branch, a flower mandala, a vase, a heart, a basket, a bee over a meadow and a wreath. The mandala and wreath have many small details that train patience and precision, for older children too.',
    classroom:
      "Give younger children the vase or basket and older ones the mandala, which can be a calm activity after a demanding lesson. Suggest coloring the mandala symmetrically: the same color in the same places. The heart and basket can become Mother's Day cards. With the bee page, talk about pollination.",
    talk: [
      'Which flowers grow near your home?',
      'Why does a bee fly from flower to flower?',
      'Who would you give this basket of flowers to?',
    ],
    links:
      'Art and science, preschool to Grade 3: plants and spring.',
    related: ['coloringSpring', 'coloringInsects', 'coloringGarden'],
  },
  coloringInsects: {
    learn:
      'Seven pages about small creatures of the meadow: a bee, a caterpillar, a snail and butterfly, butterfly wings, a ladybug, an ant and a dragonfly. A fact or question with each picture shows how they live and why they matter.',
    classroom:
      "Take a magnifying glass outside and look for the creatures from the pages, without touching them. Read the fact aloud before coloring. The caterpillar and butterfly pages explain how one turns into the other. Older children can count an insect's legs and check that there are six; a snail is not an insect. At home, watch a ladybug or an ant on the windowsill or in the garden.",
    talk: [
      'How many legs does an insect have?',
      'What does a caterpillar turn into?',
      'Why should we not step on ants?',
    ],
    links:
      'Science, preschool to Grade 3: life in the meadow.',
    related: ['coloringFlowers', 'coloringSpring', 'coloringJungle'],
  },
  coloringPizza: {
    learn:
      'Seven pages about pizza: a slice, a whole pizza on a board and in a box, a pizza chef, children at the table, a cheerful slice and the ingredients. The tasks practice counting, and pizza leads naturally to food, sharing and equal parts.',
    classroom:
      'On the ingredients page, ask what children put on their pizza and which of those are vegetables. Use the sliced pizza for a first talk about halves and quarters. The page with children at the table is a chance to talk about table manners. It is also a cheerful birthday activity. At home, let your child help divide a pizza into equal parts.',
    talk: [
      'What do you put on your pizza?',
      'How can you share a pizza into four equal parts?',
      'How do we behave at the table?',
    ],
    links:
      'Preschool to Grade 2: food, counting and first fractions.',
    related: ['coloringFood', 'coloringFruitVeg', 'mathFractions'],
  },
  mathNumberLine: {
    learn:
      'Children fill in the number line and calculate jumps forward and back. They see addition as moving to the right and subtraction as moving to the left, which helps them understand the operation and the order of numbers.',
    classroom:
      'Tape a number line to the floor and let children jump: "You are on 7, jump 3 forward." Only then hand out the sheet. The line on paper also helps children who find mental math hard, because they can follow the jumps with a finger. Quick children can draw an arc and write a jump for a friend, who works out where it lands.',
    talk: [
      'Where do you land if you jump 5 forward from 8?',
      'Which way do you jump when you subtract?',
      'Which number is between 14 and 16?',
    ],
    links:
      'Math, Grades 1–2: numbers and calculating to 20.',
    related: ['mathAddSub20', 'missingNumbers', 'compareNumbers'],
  },
  mathHouses: {
    learn:
      'The number on the roof is the sum of the two numbers on every floor, and children write the missing one. They learn all the ways to split a number, such as 7 = 3 + 4 = 5 + 2, the basis of quick calculation to 10 and 20.',
    classroom:
      'Split a number with counters first: seven counters into two groups, in every possible way. Let children notice that pairs come back reversed (3 and 4, 4 and 3). One house a day makes a good five-minute warm-up. Quicker children can build a house for 10 with all its floors. At home, split numbers using the fingers of both hands.',
    talk: [
      'In how many ways can you split 6?',
      'Which number goes with 3 to make 8?',
      'Why do the pairs repeat on the floors?',
    ],
    links:
      'Math, Grade 1: number bonds, addition and subtraction to 10.',
    related: ['mathAdd10', 'mathMissing', 'mathPyramids', 'adding'],
  },
  mathAdd10: {
    learn:
      'Children practice adding to 10 until it becomes automatic. The layout is always the same, so they can see how much is done, and repetition shows them that swapping the addends does not change the sum.',
    classroom:
      'Do not hand out both pages at once: one can be classwork, the other homework. Let children who still count on fingers do so, then repeat the sheet after a few weeks and compare. Working in pairs is a good variation: one calculates, the other checks, then they swap. Ask quick children to invent three more problems with the sum 10.',
    talk: [
      'Which pairs of numbers make 10?',
      'Which is easier, 2 + 7 or 7 + 2, and why is the result the same?',
      'How can you check a sum without your fingers?',
    ],
    links:
      'Math, Grade 1: addition to 10.',
    related: ['mathSub10', 'mathHouses', 'mathAddSub20', 'adding'],
  },
  mathSub10: {
    learn:
      'Children practice subtracting within 10 until they know it by heart. They notice the link with addition: whoever knows that 6 + 4 = 10 also knows that 10 − 4 = 6. This prepares them for subtraction to 20.',
    classroom:
      'Give the pages one at a time. Counters or crossing out pictures help children who find it hard. Checking by addition is good practice: next to three problems, the child writes the matching addition. The problems are always in the same place, so a parent or teacher can easily see which ones go wrong and practice just those. Repeat the sheet after a few weeks.',
    talk: [
      'How many are left when you take 3 from 10?',
      'How can addition help you check subtraction?',
      'When do we subtract at home?',
    ],
    links:
      'Math, Grade 1: subtraction to 10.',
    related: ['mathAdd10', 'subtraction', 'mathMissing', 'mathAddSub20'],
  },
  mathMissing: {
    learn:
      'Children write the number that makes each equation true, to 10 on the first page and to 20 on the second. They learn that addition and subtraction belong together: if 4 + ? = 9, then ? = 9 − 4. This prepares them for equations later on.',
    classroom:
      'Solve the first few with a balance or counters: the left side must equal the right. Ask how we can find out what is missing. Children who struggle can count up from the smaller number to the larger. Quick ones can check each answer by subtracting. At home, play with the same question: you have four candies, how many more do you need to have nine?',
    talk: [
      'How many are missing to get from 4 to 9?',
      'How can you check your answer?',
      'What does the equals sign mean?',
    ],
    links:
      'Math, Grade 1: equations and the link between addition and subtraction.',
    related: ['mathHouses', 'mathAdd10', 'mathSub10', 'mathAddSub20'],
  },
  mathAddSub20: {
    learn:
      'Page one practices calculating to 20 without crossing ten; page two brings the hardest step of Grade 1, crossing ten, as in 8 + 5 or 14 − 6. Children learn to fill up to 10 and add the rest, or to subtract down to 10 first.',
    classroom:
      'Before page two, show on the board or with counters how 8 + 5 becomes 8 + 2 + 3. Then let children solve the first few aloud, explaining each step. Page one can be a review for the whole class, page two only once most children are secure to 10. The sheet also shows quickly which type of problem a child gets wrong.',
    talk: [
      'How many does 8 need to reach 10?',
      'How would you solve 14 − 6 in two steps?',
      'Where do we add numbers up to 20 in daily life?',
    ],
    links:
      'Math, Grade 1: addition and subtraction to 20.',
    related: ['mathNumberLine', 'mathPyramids', 'mathMissing', 'mathAddSub100'],
  },
  mathPyramids: {
    learn:
      'Every brick is the sum of the two below it. Children add, but also subtract when a lower brick is missing, so they decide for themselves which operation they need. Page one goes to 20, page two to 100.',
    classroom:
      'Solve the first pyramid together and ask how to find a missing brick at the bottom. Children soon see that they have to subtract. Pyramids suit pairs, because partners can check each other from the top down. Quick children can build a pyramid for a friend. Page one is possible at the end of Grade 1; page two belongs in Grade 2, after calculating to 100.',
    talk: [
      'How did you find the missing brick at the bottom?',
      'What is at the top if the bottom row is 5, 3 and 2?',
      'How can you check the whole pyramid?',
    ],
    links:
      'Math, Grades 1–2: addition and subtraction to 20 and 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathHouses', 'testMathOperations'],
  },
  mathAddSub100: {
    learn:
      'Children add and subtract two-digit numbers to 100, first without and then with regrouping (37 + 25, 62 − 18). They follow the strategy printed on the sheet, tens first and then ones, and practice place value along the way.',
    classroom:
      'Split a number into tens and ones first, with sticks or a drawing. At school the sheet serves as independent work, at home as practice. For the first three problems on page two, ask for the step in between (37 + 20 = 57, 57 + 5 = 62). Mistakes on that page usually mean that place value is not clear yet, so go back to the sticks.',
    talk: [
      'How many tens and ones are in 62?',
      'Why is it easier to add the tens first?',
      'How can you check subtraction with addition?',
    ],
    links:
      'Math, Grade 2: addition and subtraction to 100.',
    related: ['mathPyramids', 'testGrade2', 'mathWordProblems'],
  },
  mathMultiply: {
    learn:
      'Page one practices multiplying by 1 to 5, page two by 6 to 10, 96 problems in all. The aim is to know the tables without counting. Children also find patterns: products of 5 end in 0 or 5, and swapping the factors changes nothing.',
    classroom:
      'Do not ask for speed at first. Let the child finish a page without a time limit, then repeat it a few days later and note the time; progress is the best motivation. Circle the facts that go wrong and make a small practice card from them. In class, one row a day is a good five-minute warm-up.',
    talk: [
      'Which part of the tables is hardest for you?',
      'How can you work out 6 · 7 if you know 5 · 7?',
      'Why is 3 · 4 the same as 4 · 3?',
    ],
    links:
      'Math, Grades 2–3: times tables.',
    related: ['mathMultiplicationGrid', 'mathDivide', 'testMultiplicationDivision'],
  },
  mathDivide: {
    learn:
      'Children practice dividing by numbers up to 5 on page one and up to 10 on page two, 96 problems in all. They learn to use the times tables, because every division is a multiplication turned around.',
    classroom:
      'Show division with objects first: 12 candies for three children. Next to the first few problems, children write the multiplication that helped them. A few rows a day are enough. If mistakes cluster around one number, go back to its times table. Nothing leaves a remainder here, so children can concentrate on the link with multiplication.',
    talk: [
      'How can you share 20 apples among 4 plates?',
      'Which multiplication helps you with 35 : 5?',
      'What does it mean to divide into equal parts?',
    ],
    links:
      'Math, Grades 2–3: division and times tables.',
    related: ['mathMultiply', 'mathMultiplicationGrid', 'testMultiplicationDivision'],
  },
  mathWordProblems: {
    learn:
      'Children learn to read a problem, pick out the important numbers, choose an operation and answer in a full sentence. The problems are about snacks, clocks, days of the week, traffic and nature, so math gets a purpose in daily life.',
    classroom:
      'Solve the first one together: read it twice, underline the numbers and the question, and only then write the calculation. Children who find reading hard can work in pairs, one reading and one writing. The topics connect with lessons on healthy eating, time and traffic. At the end, let children write a problem about their own class.',
    talk: [
      'Which words tell you to add, and which to subtract?',
      'Why do we answer in a full sentence?',
      'Can you make up a problem about your way to school?',
    ],
    links:
      'Math, Grades 2–3: word problems.',
    related: ['mathMoney', 'timeClockMath', 'coloringFood', 'coloringRecycle'],
  },
  mathFractions: {
    learn:
      'Children meet fractions by coloring parts of shapes: halves, thirds, quarters and sixths. They write the fraction and compare fractions with the same denominator, learning that a fraction means equal parts and that more parts make each part smaller.',
    classroom:
      'Share an apple, a pancake or a sheet of paper into halves and quarters first, and ask which piece is bigger. On the sheet, children color before they write. When comparing, ask them to look at the colored parts and not just the numbers: 3/8 is less than 5/8 because less of the same shape is colored. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'Which is bigger, 1/2 or 1/4 of the same pizza?',
      'How many equal parts is this shape divided into?',
      'When do we share something in half?',
    ],
    links:
      'Math, Grades 3–5: introducing and comparing fractions.',
    related: ['mathGeometry', 'testGrade5', 'mathDivide'],
  },
  mathGeometry: {
    learn:
      'Children count the sides and vertices of triangles, squares and rectangles, recognize the cube, cuboid, cylinder and sphere, and match them with everyday things. They also tell apart a line, a segment, a ray and a curve.',
    classroom:
      'Bring a box, a can, a ball and a die. Children feel and name the solids before they start. A classroom hunt works well: who finds the most objects shaped like a cuboid or a cylinder? Show lines with a string: pulled tight it is a segment, loose it is a curve. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'How many vertices does a triangle have?',
      'What in the classroom is shaped like a cuboid?',
      'How do a cube and a cuboid differ?',
    ],
    links:
      'Math, Grades 1–3: shapes, solids and lines.',
    related: ['shapes', 'mathFractions', 'symmetry'],
  },
  mathEvenOdd: {
    learn:
      'Children sort numbers to 100 into even and odd: they color balloons, join objects in pairs and continue sequences. They learn that a number is even when everything can be paired, and that the ones digit decides.',
    classroom:
      'Let children stand in pairs first: if one is left over, the number of children is odd. Then show a few numbers with counters. On the sheet, start with the pairs and color the balloons afterwards. Quick children can test whether the sum of two even numbers is always even. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'How do you know that 38 is even?',
      'If there are 23 of us, can everyone have a partner?',
      'Which even number comes after 46?',
    ],
    links:
      'Math, Grades 1–2: numbers to 100 and sequences.',
    related: ['mathAddSub100', 'pattern', 'mathMultiply'],
  },
  mathMoney: {
    learn:
      'Children count bills and coins, add up prices of school supplies and work out change. The amounts are in convertible marks (KM), the currency of Bosnia and Herzegovina, but the calculations work the same way with any currency.',
    classroom:
      'Set up a small shop in the classroom with price tags and paper money. Children buy and pay in pairs before they do the sheet. Show how shopkeepers give change, by counting up from the price to the amount paid. Early finishers can plan how to buy as many things as possible for 10 KM. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'How could you pay exactly 3 KM?',
      'How much change do you get from 5 if something costs 3?',
      'Why is it a good idea to check your change?',
    ],
    links:
      'Math, Grades 1–2: money, addition and subtraction.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathWordProblems'],
  },
  mathRomanNumerals: {
    learn:
      'Children learn Roman numerals to XX: they match them with ordinary numbers, write numbers with I, V and X and solve easy sums. They discover that a smaller sign before a larger one means subtraction, as in IV and IX.',
    classroom:
      'Begin where children meet Roman numerals: a clock on a building, chapters in a book. Write I, V and X on the board and let them guess the others. Match first, write later. As a game, children write their date of birth in Roman numerals. A small table with the three signs helps until the values stick. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'Why is 4 written IV and not IIII?',
      'Where have you seen Roman numerals?',
      'How would you write your grade in Roman numerals?',
    ],
    links:
      'Math, Grades 3–4: Roman numerals.',
    related: ['testGrade4', 'mathGeometry', 'timeCalendar'],
  },
  mathMultiplicationGrid: {
    learn:
      'Children find out what multiplication means before learning it by heart: 3 · 4 is the same as 4 + 4 + 4. They count dots in rows and columns, work with picture groups and fill in a small table up to 5.',
    classroom:
      'The sheet belongs at the very start of multiplication. Let children lay blocks or counters in rows and write both the sum and the product. Turn a dot grid by 90 degrees and ask whether the number of dots has changed; that way they discover for themselves that the factors can be swapped. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'How can you write 5 + 5 + 5 in a shorter way?',
      'How many dots are there in 3 rows of 4?',
      'Where do you see things arranged in rows?',
    ],
    links:
      'Math, Grades 2–3: introducing multiplication.',
    related: ['mathMultiply', 'mathDivide', 'testMultiplicationDivision'],
  },
  trace: {
    learn:
      'Children follow a dashed line from a bug to a flower, from easier paths to harder ones. They strengthen pencil control and hand-eye coordination, the basis for writing letters and numbers later.',
    classroom:
      'Best for younger children, with a thick pencil or crayon. Show a good grip and remind them not to hurry. Let them follow the path with a finger first. Leaving the path is not a mistake to erase: praise what worked and try the next one. The same task exists as the "Follow the path" game on this site, so children can switch between screen and paper.',
    talk: [
      'Where is the bug going?',
      'Which path was the hardest?',
      'Can you follow it without lifting your pencil?',
    ],
    links:
      'Preschool: fine motor skills and getting ready to write.',
    related: ['lines', 'waves', 'dots', 'maze'],
  },
  dots: {
    learn:
      'Children join the dots in order, from 1 to the last number, until a picture appears, and then color it. They practice number order, attention and a precise line, and the picture is a reward that keeps them going.',
    classroom:
      'Show younger children how to look for the next number with a finger before using the pencil. If they get lost, count aloud together. Afterwards, ask what has appeared. The same task is available as a game on this site. At home, draw a few numbered dots for a simple shape, such as a house or a star, and let your child join them.',
    talk: [
      'Which number comes after 9?',
      'What appeared when you joined the dots?',
      'What color will you use for the picture?',
    ],
    links:
      'Math and fine motor skills, preschool: number order.',
    related: ['trace', 'maze', 'count', 'colorByNumber'],
  },
  maze: {
    learn:
      'Children guide a bunny through a maze to its carrot without crossing the hedges. They plan ahead, concentrate and control the pencil, because they have to look several steps forward.',
    classroom:
      'Suggest trying the route with a finger first to find the dead ends. A wrong turn is no problem: go back and try another way. Mazes work in pairs too, one child leading and one checking. The same task exists as a game on this site. At home, draw a simple maze on paper or in chalk on the ground, then let your child draw one for you.',
    talk: [
      'How did you find the right way?',
      'What do you do when you reach a wall?',
      'Can you draw your own maze?',
    ],
    links:
      'Preschool and Grade 1: fine motor skills, attention and problem solving.',
    related: ['trace', 'dots', 'differences', 'winterBreakPack'],
  },
  numbers: {
    learn:
      'Children learn to form digits properly: they look at the black model, trace the gray digits and write alone at the end of the row. They also learn the direction of the stroke, from top to bottom.',
    classroom:
      'Introduce one digit at a time together with counting: when writing 3, show three fingers and count three things. Demonstrate the stroke on the board and in the air. Watch out for digits that are often mirrored, such as 2, 3, 5 and 7. A row does not have to be finished in one go. Beginners can write the digit in sand or flour with a finger first.',
    talk: [
      'Where do you start when you write 5?',
      'How many fingers make 8?',
      'Where can you see numbers around you?',
    ],
    links:
      'Math, preschool and Grade 1: writing digits, numbers to 10.',
    related: ['count', 'quantity', 'coloringNumbers', 'mathAdd10'],
  },
  latin: {
    learn:
      'Children learn the shape and size of letters: they study the model, trace the gray letters and finish the row on their own. They also learn where letters sit on the lines: capitals reach the top line, small letters the dashed middle one.',
    classroom:
      'Letters are not learned all at once. Use the sheet row by row, with the letter you are teaching that day. Show the stroke in the air or on the board, then let the child write it on the desk with a finger before using a pencil. Check the grip and the position of the paper. At the end, the child circles their best letter.',
    talk: [
      'Which words start with this letter?',
      'Where does the stroke begin?',
      'Which letter is hardest for you, and why?',
    ],
    links:
      'Language arts, Grade 1: handwriting.',
    related: ['initialLetterLatin', 'letterMatchLatin', 'syllablesLatin', 'coloringLatin'],
  },
  initialLetterLatin: {
    learn:
      'Children name a picture, listen for its first sound and choose the right letter out of three, a skill that comes before reading. The picture words on this sheet are Serbian, for example "sunce" (sun) and "riba" (fish).',
    classroom:
      'The sheet suits children who speak Serbian, Bosnian or Croatian at home. Play it aloud first: "I hear a word that starts with M." Then children say each picture word slowly and circle the letter. If it is hard, stretch the first sound. With other learners, use the pictures only for talking and look for English words with the same first sound.',
    talk: [
      'Which sound does your name start with?',
      'Can you think of three words that start with S?',
      'Which pictures start with the same sound?',
    ],
    links:
      'Early reading, preschool and Grade 1: first sounds; heritage language lessons.',
    related: ['latin', 'letterMatchLatin', 'syllablesLatin'],
  },
  letterMatchLatin: {
    learn:
      'Children draw lines between capital and small letters and write the small letter next to each capital. They practice pairs that look different, such as G and g or R and r. The second part also has the South Slavic letters Đ, Č and Ž.',
    classroom:
      'Use the sheet when all the letters have been introduced. Let children read out the pairs they have joined, and point out on the board the ones with different shapes. An alphabet strip on the desk helps those who need it. Quick children can write their name in capitals and then in small letters. At home, look for capital and small letters on boxes and signs.',
    talk: [
      'Which small letters look completely different from the capitals?',
      'When do we use a capital letter?',
      'How do you write your name in capitals?',
    ],
    links:
      'Language arts, Grade 1: capital and small letters.',
    related: ['latin', 'initialLetterLatin', 'coloringLatin'],
  },
  syllablesLatin: {
    learn:
      'Children read a grid of syllables and join syllables into words, the bridge between knowing letters and reading smoothly. The words in the lower part are Serbian, for example "riba" (fish) and "raketa" (rocket).',
    classroom:
      'Read the grid aloud together, then one by one; open syllables such as MA, SE or TO are good reading practice in many languages. Then children who speak Serbian, Bosnian or Croatian join the syllables, say the word and write it down. Cover part of the grid with paper if a child needs to see just one row. Let them draw one word they have read.',
    talk: [
      'How many syllables does your name have? Clap them!',
      'Can you think of a word that starts with "ma"?',
      'Which row was the easiest to read?',
    ],
    links:
      'Early reading, Grade 1: syllables; heritage language lessons.',
    related: ['initialLetterLatin', 'latin', 'testReadingComprehension'],
  },
  lines: {
    learn:
      'Children draw straight lines from one picture to another: a puppy to its bone, a bunny to a carrot, rain from a cloud to a flower and a rocket to the moon. It is a first pencil exercise for a child just learning to hold one.',
    classroom:
      'Show a good grip and how to place the paper. Children follow the line with a finger, then with the pencil, always from left to right or top to bottom, as in writing. Praise the effort rather than a perfect line. The sheet can be repeated in different colors. At home, practice the same movement with chalk on the ground.',
    talk: [
      'Where is the bunny going?',
      'Where does your line start?',
      'Which line was the easiest?',
    ],
    links:
      'Preschool: fine motor skills and getting ready to write.',
    related: ['trace', 'waves', 'outlines'],
  },
  waves: {
    learn:
      'Children follow waves, loops and patterns from the black model to the end of the row, if possible without lifting the pencil. They practice the flowing, rhythmic movement that handwriting needs later.',
    classroom:
      'Make waves in the air with your arms first, to a song or a steady count. On paper, work slowly. If a hand gets tired, take a break and shake it out. The sheet is a good step between straight lines and first letters. At home, the same patterns can be drawn with a finger in sand, in flour or on a steamed-up window.',
    talk: [
      'Which pattern looks like waves on the sea?',
      'Can you do a whole row without lifting your pencil?',
      'Where have you seen patterns like these?',
    ],
    links:
      'Preschool and early Grade 1: getting ready to write.',
    related: ['lines', 'trace', 'latin'],
  },
  outlines: {
    learn:
      'Children trace dashed shapes, a circle, square, triangle, heart and star, and name them. They practice strokes in different directions and learn that a circle has no corners while a square has four.',
    classroom:
      'Let the child draw the shape in the air and say its name before tracing. A circle takes one stroke; a square and a triangle have corners to pause at. Afterwards the shapes can be colored. As a game, look for the same shapes around the room: the window, the clock. At home, search the kitchen for circles, rectangles and triangles.',
    talk: [
      'How many corners does a triangle have?',
      'What in the room is round?',
      'Which shape is the hardest to draw?',
    ],
    links:
      'Preschool: fine motor skills and shapes.',
    related: ['shapes', 'colors', 'lines'],
  },
  colors: {
    learn:
      'Children read the key at the top, recognize the shapes and color each in its given color. They name colors and shapes and practice keeping to a rule until the end of the page.',
    classroom:
      'Check that the child has every color in the key and can name it. The youngest do best with one shape at a time: all the circles, then all the squares. Afterwards, ask how many there are of each shape. The same task exists as a game on this site. At home, go on a hunt: "Find three red things" or "Find something round and blue."',
    talk: [
      'Which color did you use for the circles?',
      'How many triangles are on the page?',
      'What is your favorite color?',
    ],
    links:
      'Preschool: colors, shapes and following a rule.',
    related: ['colorByNumber', 'shapes', 'outlines'],
  },
  count: {
    learn:
      'Children count the pictures in each row and circle the right number. They connect an amount with a number, learn to count every object exactly once and find that the last number they say tells how many there are.',
    classroom:
      'Teach the child to touch each picture or mark it with a dot, so none is counted twice. Do the first row aloud together. Count real things before the sheet: pencils, blocks, fingers. The same task exists as a game on this site. At home, count everywhere: stairs, apples, parked cars. Once five is secure, move on to ten.',
    talk: [
      'How many pictures are in this row?',
      'How do you know you did not miss one?',
      'How many fingers are on one hand?',
    ],
    links:
      'Math, preschool: counting to 10.',
    related: ['quantity', 'numbers', 'coloringNumbers', 'adding'],
  },
  quantity: {
    learn:
      'The reverse of counting: children see a number and draw that many circles, apples or suns. This shows whether they really understand what a number means, not just whether they recognize it.',
    classroom:
      'Use it after the counting sheet. Children count aloud while drawing and stop when they reach the number. Simple circles are enough; the drawing does not have to be pretty. Then a friend checks by counting. Quick children can draw one more than the number says. At home, ask your child to bring exactly five spoons or three apples, and count them together.',
    talk: [
      'How many apples do you draw for the number 6?',
      'How do you know when to stop?',
      'Can you draw one less than 5?',
    ],
    links:
      'Math, preschool and Grade 1: numbers and amounts.',
    related: ['count', 'numbers', 'adding', 'compareNumbers'],
  },
  adding: {
    learn:
      'Children count the pictures on both sides of the plus sign and write how many there are together. This is adding with pictures before adding with numbers, so they understand that it means joining two groups.',
    classroom:
      'Add real things first: two pencils and three pencils, how many together? Children count the left group and carry on with the right. Later, encourage them to start from the number on the left rather than from one. The sheet is also part of the winter break pack. At home, add everyday things, such as two spoons on the table and three more.',
    talk: [
      'What does the plus sign mean?',
      'How many are 3 and 2 more?',
      'How can you count faster?',
    ],
    links:
      'Math, preschool and Grade 1: addition to 10.',
    related: ['subtraction', 'mathAdd10', 'mathHouses', 'count'],
  },
  subtraction: {
    learn:
      'Children see how many pictures there are, how many are crossed out, and count what is left. The picture shows what subtraction means: something leaves the group and we count the rest.',
    classroom:
      'Take away real things first: five apples on the table, we eat two, how many are left? Let the child cover the crossed-out pictures with a finger and count the others. After a few rows, ask whether they can tell the answer without counting. The sheet leads to subtraction with numbers only. At home, guess first and then check by counting.',
    talk: [
      'How many are left when three are crossed out?',
      'What does the minus sign mean?',
      'Can you tell a story for this problem?',
    ],
    links:
      'Math, preschool and Grade 1: subtraction to 10.',
    related: ['adding', 'mathSub10', 'mathMissing'],
  },
  compareNumbers: {
    learn:
      'Children count the pictures on both sides and write less than, greater than or equal to. Because they count first, the sign has a clear meaning: its open side faces the larger group.',
    classroom:
      'The sign can be a hungry mouth that turns to the bigger pile. Let children say it in words first, "there are more on the left" or "they are equal", and then write the sign. If it is hard, pair the pictures with lines: which group has some left over? Quick children can compare numbers without pictures. At home, compare two piles of buttons or blocks.',
    talk: [
      'Where are there more pictures?',
      'When do we write the equals sign?',
      'Which is greater, 7 or 9?',
    ],
    links:
      'Math, Grade 1: comparing numbers to 10.',
    related: ['count', 'missingNumbers', 'mathNumberLine'],
  },
  missingNumbers: {
    learn:
      'Children fill in the missing numbers in the cars of a train from 1 to 10, then write the numbers just before and after given ones. They practice number order and the ideas of one less and one more.',
    classroom:
      'Make a train of children first: each holds a number card and they line up in order. One steps out and the others guess which number is missing. On the sheet, count along the cars aloud. Show the neighbors of a number on a number line on the wall. At home, count the stairs, stop suddenly and ask which number comes next.',
    talk: [
      'Which number comes before 6?',
      'Which number is one more than 8?',
      'Which number is missing from the train?',
    ],
    links:
      'Math, Grade 1: numbers to 10 and their neighbors.',
    related: ['mathNumberLine', 'compareNumbers', 'numbers'],
  },
  sizes: {
    learn:
      'Children write numbers from 1 to 4 under the pictures, from smallest to biggest. They practice comparing and ordering, ideas that come before measuring, and use the words smaller, bigger, smallest and biggest.',
    classroom:
      `Put real things in order first: pencils, boxes or children by height. Encourage sentences: "This one is bigger than that one." On the sheet, find the smallest and the biggest picture, then those in between. The same task exists as a game on this site. At home, line up the family's shoes, pots or spoons and let your child explain the order.`,
    talk: [
      'Which picture is the smallest?',
      'Who is the tallest in your family?',
      'How can you check which is bigger?',
    ],
    links:
      'Math, preschool: comparing and ordering by size.',
    related: ['pattern', 'count', 'compareNumbers'],
  },
  pattern: {
    learn:
      'Children see how pictures repeat and draw what comes next in the empty boxes. They discover the rule, a foundation of mathematical thinking, and learn to say it in words.',
    classroom:
      'Build a pattern first, with blocks in two colors or with children standing and sitting. Let everyone chant it to hear the rhythm. On the sheet, children say the rule before drawing. Quick ones can make a pattern for a friend. The same task exists as a game on this site. At home, lay out spoon, fork, spoon, fork, or string beads in two colors.',
    talk: [
      'What comes next in this row?',
      'What is the rule of this pattern?',
      'Can you make your own pattern with two colors?',
    ],
    links:
      'Math, preschool: patterns and rules.',
    related: ['odd', 'sizes', 'mathEvenOdd'],
  },
  odd: {
    learn:
      'In each row one picture does not belong. Children find it, circle it and explain why. They practice sorting by features and speaking, because they have to give a reason.',
    classroom:
      'The explanation matters most, so ask for a full sentence. Sometimes there is more than one good answer; accept any that is well explained. The sheet works in pairs and is also part of the winter break pack. At home, put three spoons and a pencil on the table and let your child find the odd one out, then swap roles.',
    talk: [
      'Why does this picture not belong?',
      'What do the others have in common?',
      'Can you make up your own row?',
    ],
    links:
      'Preschool and Grade 1: logic, sorting and speaking.',
    related: ['match', 'pattern', 'differences'],
  },
  match: {
    learn:
      'Children draw lines between pictures that belong together, such as a puppy and a bone or rain and an umbrella. They practice logical connections and build vocabulary by naming things and explaining the link.',
    classroom:
      'Let the child name every picture before drawing, and say afterwards why each pair belongs together. The line goes from dot to dot, which also trains precision. As a game, name one object and let children find its partner: toothbrush and toothpaste, shoe and sock. At home, look for pairs around the house together.',
    talk: [
      'Why do rain and an umbrella go together?',
      'What goes with a shoe?',
      'Can you think of your own pair?',
    ],
    links:
      'Preschool: logic, connections and speaking.',
    related: ['odd', 'shapes', 'lines'],
  },
  shapes: {
    learn:
      'Children match each picture with its shadow. They practice seeing shapes and outlines, which later helps them recognize letters that differ only in a detail, such as b and d.',
    classroom:
      'Play with shadows first: shine a flashlight on an object and let children guess what it is. On the sheet, ask what gives a shadow away: ears, a tail, a handle. If a child is stuck, ask, "Which shadow has this too?" The same task exists as a game on this site. At home, make shadows of toys on the wall in the evening and take turns guessing.',
    talk: [
      'How did you recognize the shadow?',
      'Why does a shadow have no color?',
      'When can you see your own shadow?',
    ],
    links:
      'Preschool: visual perception and getting ready to read.',
    related: ['outlines', 'match', 'differences'],
  },
  differences: {
    learn:
      'Children compare the top and bottom pictures and circle five things that are different. They practice attention, patience and looking at a picture step by step rather than at random.',
    classroom:
      "Suggest searching part by part: the top left corner, then the right. If fewer than five are found, tell the child which area to look at again. Then let them describe each difference in words. The sheet is also part of the winter break pack. At home, put five objects on the table, remove one while your child's eyes are closed and ask what has changed.",
    talk: [
      'Which difference did you find first?',
      'How did you search?',
      'Which difference was the hardest to find?',
    ],
    links:
      'Preschool and Grade 1: attention and observation.',
    related: ['odd', 'symmetry', 'copy', 'maze'],
  },
  symmetry: {
    learn:
      'Only the left half of the picture is drawn on the grid, and children draw the right half as in a mirror, counting squares. They meet symmetry and practice left, right, up and down.',
    classroom:
      'Put a small mirror on the dashed line and show how the half is completed. You can also fold paper over a blot of paint to make a butterfly. Children work point by point, counting squares from the mirror line. Quick ones draw a half for a friend to finish. At home, fold paper, draw half a heart along the fold, cut it out and open it.',
    talk: [
      'What is the mirror on this sheet?',
      'How many squares is it from the line to this point?',
      'What in nature is symmetrical?',
    ],
    links:
      'Math, preschool to Grade 2: symmetry and working on a grid.',
    related: ['copy', 'mathGeometry', 'differences'],
  },
  copy: {
    learn:
      'Children copy a drawing from the left grid to the empty one on the right, square by square, starting from the same corner. They practice orientation, attention and precision, which matter for writing and geometry.',
    classroom:
      'Show how to count: "From the corner, three squares right, two down." Draw the first lines together. If it is hard, mark the same starting corner in color on both grids. When finished, hold the sheet up to the light to compare the drawings. Quick children can draw a picture for a friend to copy. At home, use squared paper and start with a house or stairs.',
    talk: [
      'Where did you start?',
      'How did you know where the next line goes?',
      'What was the hardest part to copy?',
    ],
    links:
      'Math, preschool to Grade 2: working on a grid.',
    related: ['symmetry', 'mathGeometry', 'dots'],
  },
  testGrade1: {
    learn:
      'The test does not teach anything new; it shows what a child has mastered in numbers, letters and sounds, calculating to 20 and first sentences. It also practices working alone: reading a task, finishing it and checking it.',
    classroom:
      'Give everyone the same sheet and let each child start at Level I and go as far as they can. Nobody is singled out, and in one lesson you see where the whole class stands. Children who stop at Level I get extra practice, those who finish Level III harder tasks. Note that the text on this sheet is printed in Serbian. The math tasks can be used in any language; the reading ones suit children who learn Serbian, Bosnian or Croatian.',
    talk: [
      'Which task was the easiest, and which the hardest?',
      'How did you check your calculation?',
      'What else would you like to learn this year?',
    ],
    links:
      'Math and early reading, Grade 1.',
    related: ['syllablesLatin', 'mathAdd10', 'mathAddSub20', 'testMathOperations'],
  },
  testGrade2: {
    learn:
      'Children show how confidently they calculate to 100, with and without regrouping, and whether they recognize nouns and sentence types and know farm and wild animals and compass directions. Level III has a two-step problem and a sentence to correct.',
    classroom:
      'Use it at the end of a topic or term. Explain beforehand that the levels go from easier to harder and that it is fine not to finish. Read instructions aloud to slower readers. Afterwards, form review groups by the level children reached. Note that the text on this sheet is printed in Serbian. The number tasks work in any language; the language part is meant for learners of Serbian, Bosnian or Croatian.',
    talk: [
      'How do you calculate when you cross a ten?',
      'How do you know that a word is a noun?',
      'Which level did you enjoy most?',
    ],
    links:
      'Math (numbers to 100), grammar and science, Grade 2.',
    related: ['mathAddSub100', 'mathPyramids', 'testLanguageGrammar'],
  },
  testGrade3: {
    learn:
      'The test covers multiplication and division, expressions with parentheses, verbs, nouns and landforms. Level III has word problems in which children must understand how multiplication and division are related.',
    classroom:
      'Use it as an end-of-term review. Solve one similar problem with parentheses together beforehand, because that is where most mistakes happen. When you return the test, ask each child to correct one mistake in a different color. Note that the text on this sheet is printed in Serbian. The math tasks can be solved without the text; for the rest, translate the instructions or use the sheet with children who learn the language.',
    talk: [
      'Why do we calculate the part in parentheses first?',
      'How can multiplication help you check division?',
      'Which mistake did you correct?',
    ],
    links:
      'Math, grammar and science, Grade 3.',
    related: ['mathMultiply', 'mathDivide', 'mathWordProblems', 'testMultiplicationDivision'],
  },
  testGrade4: {
    learn:
      'The test shows how secure children are with multi-digit numbers, long multiplication and division, perimeter and area, subject and predicate, human organs and photosynthesis. Level III shows who can apply the material and not just recognize it.',
    classroom:
      'Give the whole class the same sheet and enough time, because long division takes concentration. Read the Level III instructions aloud. When you return the tests, each child finds and corrects one of their own mistakes. The results help you plan support and extension groups. Note that the text on this sheet is printed in Serbian. The number and geometry tasks are easy to use in any language.',
    talk: [
      'How do you check the result of a long division?',
      'How do you find the subject and the predicate?',
      'What do plants give to an ecosystem?',
    ],
    links:
      'Math, grammar and science, Grade 4.',
    related: ['testGrade3', 'testGrade5', 'testReadingComprehension', 'mathRomanNumerals'],
  },
  testGrade5: {
    learn:
      'A check of Grade 5 material: fractions with like and unlike denominators, decimals, angles, grammatical cases, parts of the sentence and map scale. It shows how ready a child is for the next stage of school.',
    classroom:
      'It works best as a final review in the last weeks of the school year. Go over map scale once before the test. You can pass the results on to parents level by level: what is secure and what to repeat over the summer. Note that the text on this sheet is printed in Serbian. The fraction, decimal and map scale tasks work in any language, while the task on cases belongs to Serbian grammar.',
    talk: [
      'How do you know which of two fractions is greater?',
      'What does the scale on a map tell you?',
      'What are you looking forward to in the next grade?',
    ],
    links:
      'Math, grammar and geography, Grade 5.',
    related: ['testGrade4', 'mathFractions', 'mathGeometry', 'testReadingComprehension'],
  },
  testMathOperations: {
    learn:
      'Children show how confidently they add and subtract: to 20 at Level I, to 100 with parentheses and an unknown number at Level II, and with a longer word problem and a puzzle about three consecutive numbers at Level III, where they have to try and check.',
    classroom:
      'Use the rest of the lesson to go over the answers together. The number puzzle is also a good challenge for the whole class: whoever solves it explains how they were thinking. The sheet can be homework before a class test. Note that the text on this sheet is printed in Serbian. Most tasks are pure calculation; read out a translation of the word problem.',
    talk: [
      'What do you calculate first when there are parentheses?',
      'How did you find the unknown number?',
      'How did you find the three consecutive numbers?',
    ],
    links:
      'Math, Grades 1–2: addition and subtraction to 20 and 100.',
    related: ['mathAddSub20', 'mathAddSub100', 'mathMissing', 'mathPyramids'],
  },
  testLanguageGrammar: {
    learn:
      'The test checks grammar on three levels: punctuation and capital letters, then nouns, verbs and adjectives with gender and number, and finally correcting mistakes and writing a short description. It covers Serbian grammar, not English.',
    classroom:
      'It is meant for children who learn Serbian, Bosnian or Croatian, at school abroad or at home. Go over one example of each sentence type beforehand and leave enough time for the description at Level III. Afterwards, read a few descriptions aloud if the children agree, and look for the best adjectives. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'How do you know that a sentence is a question?',
      'When do we use a capital letter?',
      'Which adjectives would you use for your classroom?',
    ],
    links:
      'Serbian as a first or heritage language, Grades 2–3: sentences, word types and spelling.',
    related: ['testGrade2', 'testGrade3', 'testReadingComprehension'],
  },
  testNatureSociety: {
    learn:
      'The test covers living and non-living nature, habitats, parts of a plant, farm and wild animals, and day, night and time. At Level III children explain in their own words, which shows whether they understand or only remember terms.',
    classroom:
      'Use it at the end of a topic on living things or as an end-of-year review. Read the questions aloud to younger children. Take the Level III answers as a starting point for a talk: what can we do to protect nature where we live? A short walk to look for plants and animals from the test is a good follow-up. Note that the text on this sheet is printed in Serbian.',
    talk: [
      'What are the parts of a plant, and what do they do?',
      'What do we get from cows, hens and sheep?',
      'How can you help keep water clean?',
    ],
    links:
      'Science, Grades 1–3: plants, animals and protecting nature.',
    related: ['coloringRecycle', 'coloringSeasons', 'coloringForestAnimals', 'coloringEarth'],
  },
  testReadingComprehension: {
    learn:
      'Using a short fable about a hard-working bee and a carefree ant, the test shows how much a child understands: characters, season and facts at Level I, the order of events and causes at Level II, the moral and an opinion at Level III.',
    classroom:
      'Children read the fable twice on their own before answering. If you only want to check understanding, read it aloud to slow readers. Afterwards, talk about the moral: does everyone agree, and why? Note that the text on this sheet is printed in Serbian. The fable itself is in Serbian too, so the sheet suits children who learn Serbian, Bosnian or Croatian.',
    talk: [
      'Who are the main characters?',
      'Why did it end the way it did?',
      'Do you agree with the moral of the fable?',
    ],
    links:
      'Serbian as a first or heritage language, Grades 2–4: reading comprehension.',
    related: ['testLanguageGrammar', 'syllablesLatin', 'testGrade2'],
  },
  testMultiplicationDivision: {
    learn:
      'The test has three levels: basic multiplication and division, then order of operations, comparing and unknown numbers, and finally harder problems. It shows whether a child understands how multiplication and division belong together.',
    classroom:
      'Give it once the tables have been practiced, not right after they are introduced. Children who stop at Level I need more practice with the times tables sheets; those who finish Level III are ready for harder word problems. Order of operations is a common source of mistakes, so review it on the board first. Note that the text on this sheet is printed in Serbian. Most tasks are pure calculation.',
    talk: [
      'Which two divisions can you make from 4 · 6 = 24?',
      'Which comes first, multiplication or addition?',
      'How did you find the unknown number?',
    ],
    links:
      'Math, Grades 2–3: multiplication and division.',
    related: ['mathMultiply', 'mathDivide', 'mathMultiplicationGrid', 'mathWordProblems'],
  },
};
