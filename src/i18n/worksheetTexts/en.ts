import { subjectTextEn } from '../subjectText/en';
import { mathGeneratorEn } from '../mathGenerator/en';
import { worksheetGuidesEn } from '../worksheetGuides/en';
import { subjectSheets } from '../subjectSheets';
import { worksheetAboutEn } from '../worksheetAbout/en';
import { worksheetCategoriesEn } from '../worksheetCategories/en';
import type { WorksheetTexts } from './sr';

export const worksheetTextsEn: WorksheetTexts = {
  // „O ovom listu“ za roditelje i učitelje.
  about: worksheetAboutEn,
  // Uvodi tematskih stranica (src/games/categories.ts).
  categories: worksheetCategoriesEn,
  // Proširen tekst ispod lista.
  guides: worksheetGuidesEn,
  // Prevod teksta u crtežima listova po predmetima; null = tekst ostaje na srpskom.
  subjectText: subjectTextEn,
  // Generator listića iz matematike.
  generator: mathGeneratorEn,
  labels: {
    dayParts: {
      morning: 'Morning',
      noon: 'Noon',
      evening: 'Evening',
      night: 'Night',
    },
    routine: {
      wakeUp: 'Wake up',
      breakfast: 'Breakfast',
      school: 'School',
      lunch: 'Lunch',
      play: 'Play',
      sleep: 'Sleep',
    },
    weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    yesterday: 'Yesterday:',
    today: 'Today:',
    tomorrow: 'Tomorrow:',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    seasons: {
      winter: 'winter',
      spring: 'spring',
      summer: 'summer',
      autumn: 'autumn',
    },
    year: 'Year',
    birthday: 'My birthday is in:',
    handWash: {
      wet: 'Wet your hands',
      soap: 'Add soap',
      rub: 'Rub well',
      dry: 'Rinse and dry',
    },
    traffic: {
      stop: 'STOP!',
      wait: 'GET READY!',
      go: 'GO!',
    },
    food: {
      everyday: 'Every day',
      sometimes: 'Sometimes',
    },
    bins: {
      paper: 'Paper',
      plastic: 'Plastic',
      glass: 'Glass',
    },
    feelings: {
      happy: 'Happy',
      sad: 'Sad',
      angry: 'Angry',
      scared: 'Scared',
      surprised: 'Surprised',
      calm: 'Calm',
    },
    feelToday: 'Today I feel:',
    answer: 'Answer:',
    calculation: 'Working:',
    daysOrder: {
      neighbours: 'Write the day before and the day after.',
      missingMonth: 'Write the missing month.',
      monthSeason: 'Match each month to its season.',
    },
    calendarTasks: [
      'What day of the week is the 1st?',
      'What day is the 15th?',
      'Circle all the Sundays. How many are there this month?',
      'Color all Saturdays and Sundays yellow.',
      'How many days does this month have?',
      'Today is the 10th. What date will it be in exactly one week?',
      'What was the date two days before the 20th?',
    ],
    wordProblems: [
      'At snack time, Mia ate 3 apples and Luke ate 4 bananas. How many pieces of fruit did they eat altogether?',
      'There were 12 carrots on the plate. The children ate 5. How many carrots are left on the plate?',
      'A week has 7 days. How many days are there in 3 weeks?',
      'Anna has training twice every week. How many training sessions does she have in 4 weeks?',
      'School starts at 8 o\'clock and lasts 4 hours. What time does it finish?',
      'A year has 12 months and 4 seasons. How many months does one season last?',
      'The class collected 18 plastic bottles and 9 glass jars. How many containers did they collect altogether?',
      '15 cars were waiting at the traffic lights. When the light turned green, 9 cars drove away. How many cars were still waiting?',
      'We wash our hands for at least 20 seconds. How many seconds is that if we wash them 3 times a day?',
      'Luke fell asleep at 9 o\'clock in the evening and woke up at 7 o\'clock in the morning. How many hours did he sleep?',
    ],
    winterPack: {
      day: 'Day',
      planHeading: 'My winter break plan',
      planHint: 'You can change the order. What matters is doing one sheet a day.',
      parentsTitle: 'For parents',
      parentsText: 'One sheet a day, 15 to 20 minutes, is plenty. Sit next to your child, ask how they worked it out and praise the effort, not just the right answer. The pack is for preschoolers and first graders (ages 5–7).',
      diplomaTitle: 'Certificate',
      diplomaText: 'All the sheets are done. Well done! Write your name on the line and colour in the snowman.',
      diplomaHeading: 'CERTIFICATE',
      diplomaFor: 'is awarded to',
      diplomaReason: 'for completing the winter break pack',
      signature: 'Parent’s signature',
    },
    wildAnimals: {
      coverTitle: 'Wild animals',
      coverSubtitle: 'A colouring book with 12 animals from forests near and lands far away',
      drawTitle: 'Draw your own wild animal',
      drawName: 'My animal is called:',
      animals: {
        bear: { name: 'Bear', fact: 'Brown bears live in the forests of Bosnia and Herzegovina too. They sleep through the winter in a den.' },
        giraffe: { name: 'Giraffe', fact: 'The giraffe is the tallest animal in the world. It picks leaves from the very tops of trees.' },
        owl: { name: 'Owl', fact: 'Owls hunt at night. They can turn their heads almost all the way round.' },
        lion: { name: 'Lion', fact: 'Lions live in groups called prides. A lion’s roar can be heard miles away.' },
        hedgehog: { name: 'Hedgehog', fact: 'A hedgehog has thousands of spines. When it is scared, it rolls up into a ball.' },
        zebra: { name: 'Zebra', fact: 'Every zebra has its own stripes. No two are the same.' },
        wolf: { name: 'Wolf', fact: 'Wolves live in packs. They howl to call to the rest of the pack.' },
        crocodile: { name: 'Crocodile', fact: 'A crocodile can lie in the water for hours with only its eyes and nose showing.' },
        squirrel: { name: 'Squirrel', fact: 'In autumn, squirrels hide nuts and acorns for the winter.' },
        elephant: { name: 'Elephant', fact: 'The elephant is the largest animal on land. It drinks and showers with its trunk.' },
        penguin: { name: 'Penguin', fact: 'Penguins can’t fly, but they are excellent divers and swimmers.' },
        monkey: { name: 'Monkey', fact: 'Monkeys jump nimbly from branch to branch.' },
      },
    },
    forestAnimals: {
      bear: { name: 'Bear cub', fact: 'Bear cubs are born in winter in a den and stay with their mother for almost two years.' },
      fox: { name: 'Fox', fact: 'Foxes have excellent hearing. They can hear a mouse moving under the snow.' },
      hedgehog: { name: 'Hedgehog', fact: 'Hedgehogs eat beetles and slugs, so they are every garden’s friend.' },
      owl: { name: 'Owl', fact: 'Owls fly almost silently thanks to their soft feathers.' },
      rabbit: { name: 'Bunny', fact: 'Rabbits turn their long ears in every direction to hear danger from far away.' },
      fawn: { name: 'Fawn', fact: 'A fawn has white spots on its fur so it can hide more easily in the grass.' },
      squirrel: { name: 'Squirrel', fact: 'Squirrels don’t find all the nuts they bury, so some of them grow into new trees.' },
      raccoon: { name: 'Raccoon', fact: 'Raccoons come from North America. They often feel and wet their food in water.' },
      frog: { name: 'Frog', fact: 'A frog starts life as a tadpole living in water and grows legs later.' },
    },
    puppies: {
      bone: { title: 'Puppy with a bone', note: 'Think of a name for this puppy and say it out loud.' },
      ball: { title: 'Playing ball', note: 'What is your favourite game to play with friends?' },
      basket: { title: 'Sweet dreams in a basket', note: 'Puppies can sleep up to 18 hours a day. Colour the blanket in warm colours.' },
      glasses: { title: 'Puppy in glasses', note: 'Which colours will you choose for the glasses, the bow tie and the flowers?' },
      bath: { title: 'Bath time', note: 'Dogs are washed with a special dog shampoo, not ours.' },
      rain: { title: 'A walk in the rain', note: 'What do you need when it rains? Draw it next to the puppy.' },
      swing: { title: 'On the swing in the park', note: 'A little bird is sitting on the branch. Find it and colour it.' },
      skateboard: { title: 'Skateboarding', note: 'The puppy is wearing a helmet. What do you wear when you ride a bike or rollerblade?' },
      friends: { title: 'Best friends', note: 'A dog and a cat can be best friends. Who is your best friend?' },
    },
    cars: {
      car: { title: 'Happy car', note: 'What colour will you make the car? What colour is your favourite car?' },
      race: { title: 'Racing car', note: 'At the finish line they wave a flag with black and white squares. Count the clouds in the sky.' },
      fire: { title: 'Fire engine', note: 'Fire engines are usually red. Do you know the emergency number where you live?' },
      police: { title: 'Police car', note: 'Find the star on the door and colour it in.' },
      bus: { title: 'School bus', note: 'How do you get to school or nursery: on foot, by car or by bus?' },
      excavator: { title: 'Digger', note: 'A digger scoops up earth with a big bucket. What would you dig with it?' },
      dumper: { title: 'Dump truck', note: 'A dump truck carries stones and sand. Find the little stones that are smiling.' },
      tractor: { title: 'Tractor', note: 'A tractor ploughs fields and pulls trailers. Find the sun and the barn in the picture.' },
      jeep: { title: 'Off-road jeep', note: 'A jeep has big wheels for mud and hills. Find all the flowers in the meadow.' },
    },
    fruitVeg: {
      friends: { title: 'Fruit and vegetables', note: 'Which fruit and vegetables can you recognise? Say their names out loud.' },
      applePear: { title: 'Fruit: Apple and pear', note: 'Apples can be red, yellow or green. Which colour will you choose?' },
      strawberryCherry: { title: 'Fruit: Strawberry and cherries', note: 'A strawberry has its seeds on the outside. How many cherries can you see?' },
      bananaGrapes: { title: 'Fruit: Banana and grapes', note: 'Grapes can be green or purple. Count the grapes.' },
      watermelon: { title: 'Fruit: Watermelon', note: 'A watermelon is green outside and red inside. Count the seeds on the slice.' },
      tomatoPepper: { title: 'Vegetables: Tomato and peppers', note: 'Peppers can be green, yellow or red. Colour each pepper a different colour.' },
      carrotPumpkin: { title: 'Vegetables: Carrots and pumpkin', note: 'Pumpkins ripen in autumn. What can you make from a pumpkin?' },
      broccoliCabbage: { title: 'Vegetables: Broccoli and cabbage', note: 'Broccoli looks like a little tree. Which vegetable do you like best?' },
      cucumberPeas: { title: 'Vegetables: Cucumber and peas', note: 'Count the peas in the pod.' },
    },
    leaves: {
      sprout: { title: 'Little plant', note: 'A plant grows from a seed. What does it need to grow? Water, sun and soil!' },
      kinds: { title: 'Oak, maple, birch, ginkgo and palm', note: 'Every tree has its own leaf. Which of these leaves can you find in the park?' },
      bigLeaf: { title: 'Big leaf with veins', note: 'Veins carry water through the leaf. Colour each section a different colour.' },
      mouse: { title: 'Mouse under a leaf', note: 'The mouse uses a leaf as an umbrella. What do you wear when it rains?' },
      caterpillar: { title: 'Caterpillar on a leaf', note: 'A caterpillar eats leaves, and one day it turns into a butterfly.' },
      bird: { title: 'Bird and nest', note: 'The bird is carrying a leaf to its nest. Find the acorns on the branch.' },
      path: { title: 'Autumn forest path', note: 'In autumn, leaves turn yellow, orange, red and brown. Colour them in autumn colours.' },
      squirrel: { title: 'Squirrel on a swing', note: 'The swing is made from a leaf. Find the mushrooms below the squirrel.' },
      stream: { title: 'Leaves on a stream', note: 'Count the leaves floating down the stream.' },
    },
    numbers: {
      oneTwoThree: { title: '1, 2, 3', note: "Let's count together: one, two, three! How old are you?" },
      zero: { title: '0 — Zero', note: 'Zero means nothing at all. Find something else in the picture that is round like a zero.' },
      one: { title: '1 — One', note: 'One flower grows on top of the number one. Colour it in.' },
      two: { title: '2 — Two', note: 'Two butterflies are flying next to the two. Show two fingers.' },
      three: { title: '3 — Three', note: 'The three has two balloons. Draw one more so there are three.' },
      four: { title: '4 — Four', note: 'Draw four flowers around the four.' },
      five: { title: '5 — Five', note: 'A hand has five fingers. Count the fingers on your hand.' },
      six: { title: '6 — Six', note: 'The six is holding a crayon. Draw six dots on the crayon.' },
      seven: { title: '7 — Seven', note: "It's the seven's birthday! Count the balloons and sweets." },
      eight: { title: '8 — Eight', note: 'The eight is in space. Count the planets around it.' },
      nine: { title: '9 — Nine', note: 'The nine is eating ice cream. Draw nine dots on the cone.' },
    },
    basketball: {
      shot: { title: 'Shooting a basket', note: 'The ball is flying towards the hoop. Will it go in? Colour the ball orange.' },
      dribble: { title: 'Dribbling', note: 'The player bounces the ball with one hand. What number is on his shirt?' },
      jumpBall: { title: 'Tip-off', note: 'The referee throws the ball up and two players jump. Which colours will you choose for the kits?' },
      dunk: { title: 'Slam dunk', note: 'Find the number on the shirt. How many clouds can you see in the sky?' },
      celebration: { title: 'Celebrating a basket', note: 'The friends are happy together. How do you show a friend they did well?' },
      cheerleaders: { title: 'Cheerleaders', note: 'The cheerleaders cheer on their team. Count the pom-poms.' },
      trophy: { title: "Winner's trophy", note: 'Trophies are often gold. Count the little balls around the trophy.' },
    },
    summer: {
      sun: { title: 'Sun with sunglasses', note: 'The sun is wearing sunglasses. What else do we wear so the sun does not burn us?' },
      beach: { title: 'Beach and palm tree', note: 'Find the crab, the starfish and the shells in the sand.' },
      pool: { title: 'Splashing in the pool', note: 'How many children are in the pool? Do you like swimming?' },
      iceCream: { title: 'Summer ice cream', note: 'What is your favourite ice cream flavour? Colour the scoops in those colours.' },
      sandCastle: { title: 'Sandcastle', note: 'Count the towers on the sandcastle. What do you like doing at the beach?' },
      camping: { title: 'Camping outdoors', note: 'The children are sitting round the fire under the stars. Find the moon in the sky.' },
      lemonade: { title: 'Lemonade stand', note: 'Lemonade is made from lemons, water and a little sugar. Count the lemons.' },
    },
    family: {
      boardGame: { title: 'Board game', note: 'Which game do you play together at home?' },
      lunch: { title: 'Family lunch', note: 'Who is sitting at the table? Who has lunch with you?' },
      park: { title: 'Walk in the park', note: 'Who is pushing the baby in the pram? Find the puppy on the path.' },
      movieNight: { title: 'Movie night', note: 'The family is watching a film and eating popcorn. Which cartoon do you like best?' },
      baking: { title: 'Baking together', note: 'Everyone helps in the kitchen. Count the eggs in the box.' },
      picnic: { title: 'Family picnic', note: 'What would you take on a picnic? Find the teddy bear and the butterflies.' },
      school: { title: 'Off to school', note: 'The parents wave to their child going to school. What do you carry in your school bag?' },
    },
    fathersDay: {
      banner: { title: 'We love Dad', note: "What does your dad like best? Write a message on the banner and colour it." },
      ball: { title: 'Playing catch with Dad', note: 'Which game do you like playing with your dad most?' },
      bedtime: { title: 'Bedtime story', note: 'Dad is reading a bedtime story. What is your favourite story?' },
      bike: { title: 'Cycling with Dad', note: 'Dad and the child are wearing helmets. Why is a helmet important when we ride a bike?' },
      shoulders: { title: "On Dad's shoulders", note: 'Find the bird and the butterfly in the picture.' },
      treehouse: { title: 'Building a treehouse', note: 'Which tools can you see? Point to the hammer, the saw and the ruler.' },
      fishing: { title: 'Fishing with Dad', note: 'What do you need to go fishing? Find the bucket and the box.' },
    },
    earth: {
      hello: { title: 'Planet Earth', note: 'Earth is our planet. The sea is blue and the land is green and brown.' },
      hands: { title: 'Look after our planet', note: 'How can you look after nature? Think of one way.' },
      space: { title: 'Earth in space', note: 'Find the Sun, the Moon, the rocket and another planet.' },
      trees: { title: 'Planting trees', note: 'Trees give us oxygen and shade. What does a young plant need to grow?' },
      recycling: { title: 'Recycling', note: 'Paper, plastic and glass go in separate bins. What goes in which bin?' },
      astronauts: { title: 'Journey around the Earth', note: 'Astronauts fly into space in a rocket. Count the rockets in the picture.' },
      friends: { title: 'Friends of the planet', note: 'Children from all over the world are holding hands. How many children are there?' },
    },
    bicycle: {
      mountainBike: { title: 'Mountain bike', note: 'Point to the wheels, the pedals, the saddle and the handlebars.' },
      ride: { title: 'Bike ride', note: 'What is the boy carrying in his basket? Draw something in it.' },
      family: { title: 'Family bike ride', note: 'The whole family is wearing helmets. How many bikes are in the picture?' },
      trainingWheels: { title: 'Bike with stabilisers', note: 'Stabilisers help while we learn to ride. Who taught you to ride a bike?' },
      race: { title: 'Bike race', note: 'Who is closest to the finish? Count the cyclists.' },
      oldBike: { title: 'Penny-farthing', note: 'Long ago, bikes had one big wheel and one small wheel. How is it different from your bike?' },
      iceCream: { title: 'Ice cream bike', note: 'The ice cream seller sells ice cream from a bike. Count the cones.' },
    },
    weather: {
      storm: { title: 'Thunderstorm', note: 'When there is thunder and lightning, we go indoors. Count the lightning bolts.' },
      sunny: { title: 'Sunny day', note: 'What do you like doing on a sunny day?' },
      rain: { title: 'Rain clouds', note: 'Rain waters the trees and flowers. Find the stream in the picture.' },
      windy: { title: 'Windy day', note: 'The wind blows leaves and kites. How many kites are flying in the sky?' },
      snow: { title: 'Snowy winter', note: 'Smoke is coming out of the chimney. Count the snowflakes.' },
      puddles: { title: 'Playing in the rain', note: 'What do we wear when it rains? Find the frog by the puddle.' },
      rainbow: { title: 'Rainbow after the rain', note: 'A rainbow appears when the sun shines after rain. Colour it in order: red, orange, yellow, green, blue.' },
    },
    manners: {
      watering: { title: 'Watering a plant', note: 'Plants need water, just like us. Do you look after a plant?' },
      sweeping: { title: 'Tidying the yard', note: 'The girl is sweeping up leaves. How do you help at home?' },
      elderly: { title: 'Helping older people', note: 'The boy is helping his grandad walk. How can we help older people?' },
      kitchen: { title: 'Helping in the kitchen', note: 'The boy is washing the dishes. What can you do in the kitchen?' },
      study: { title: 'Learning and tidiness', note: 'Everything on the desk is in its place. What do you keep on your desk?' },
      words: { title: 'Kind words', note: 'Write “sorry”, “thank you” and “please” on the signs. When do we say them?' },
      sharing: { title: 'Sharing toys', note: 'Playing is more fun when we share. Who do you share your toys with?' },
    },
    tools: {
      wrench: { title: 'Spanner and screwdriver', note: 'A spanner tightens nuts and a screwdriver turns screws. Who fixes things in your home?' },
      pliers: { title: 'Pliers', note: 'Pliers hold and bend wire. We only use tools with a grown-up.' },
      shovels: { title: 'Spade and shovel', note: 'We dig the soil with a spade and a shovel. What could we plant in the garden?' },
      roller: { title: 'Paint roller', note: 'A roller is used to paint walls. What colour would the walls of your dream room be?' },
      wheelbarrow: { title: 'Wheelbarrow', note: 'A wheelbarrow carries soil, sand and bricks. What else can we carry in it?' },
      saw: { title: 'Hand saw', note: 'A saw has sharp teeth and cuts wood. What in your room is made of wood?' },
      hammer: { title: 'Hammer', note: 'The happy hammer knocks in nails. Draw a few nails next to it.' },
    },
    flowers: {
      bird: { title: 'Bird on a blossoming branch', note: 'Spring is here! Which birds visit your garden or window?' },
      mandala: { title: 'Flower mandala', note: 'Colour petals of the same shape in the same colour and see what pattern appears.' },
      vase: { title: 'Vase of flowers', note: 'The vase holds tulips and daffodils. Who would you like to give this bouquet to?' },
      heart: { title: 'Flower heart', note: 'The heart is made of roses, tulips and sunflowers. What is your favourite flower?' },
      basket: { title: 'Basket of flowers', note: 'How many different flowers can you see in the basket?' },
      bee: { title: 'Bee above the flowers', note: 'Bees collect nectar from flowers and make honey from it. Find the lavender in the picture.' },
      wreath: { title: 'Flower wreath', note: 'Count the butterflies in the wreath. You can draw yourself or write your name in the middle.' },
    },
    insects: {
      bee: { title: 'Little bee', note: 'The little bee has yellow and black stripes. What sound does a bee make?' },
      caterpillar: { title: 'Caterpillar on a tree stump', note: 'One day a caterpillar turns into a butterfly. Find the butterflies in the picture.' },
      snailButterfly: { title: 'Snail and butterfly', note: 'A snail carries its house on its back. Who is faster, the snail or the butterfly?' },
      butterfly: { title: 'Butterfly', note: 'A butterfly’s wings are the same on the left and the right. Colour them in the same colours.' },
      ladybird: { title: 'Ladybird on a branch', note: 'A ladybird is red with black spots. Count the spots on its wings.' },
      ant: { title: 'Ant in the meadow', note: 'Ants work together and carry loads bigger than themselves. Count the flowers around the ant.' },
      dragonfly: { title: 'Dragonfly', note: 'A dragonfly has four see-through wings and lives near water. Colour the flowers around it.' },
    },
    pizza: {
      slice: { title: 'Pizza slice', note: 'What do you like on your pizza? Add your favourite toppings to the slice.' },
      board: { title: 'Whole pizza on a board', note: 'How many slices is the pizza cut into? Count them.' },
      box: { title: 'Open pizza box', note: 'The pizza has just arrived and is still steaming. Careful, it’s hot!' },
      chef: { title: 'Pizza chef', note: 'The chef bakes pizza in the oven. What do we need to make the dough?' },
      kids: { title: 'Children eating pizza', note: 'How many children are at the table? If each gets one slice, how many slices do we need?' },
      happySlice: { title: 'Happy pizza slice', note: 'The pizza slice is dancing with joy. Draw a friend for it.' },
      ingredients: { title: 'Pizza ingredients', note: 'Mushroom, tomato, cheese, basil and pepper. Which ingredient do you like best?' },
    },
    bunnies: {
      carrot: { title: 'Bunny with a carrot', note: 'What do you like to eat for a snack? Draw it next to the bunny.' },
      wreath: { title: 'Bunny with a flower crown', note: 'Count the flowers in the crown and colour each one a different colour.' },
      basket: { title: 'Bunny in a basket', note: 'What colour will you use for the bow? And for the basket?' },
      rainbow: { title: 'Bunny under the rainbow', note: 'A rainbow has seven colours. Try to put them in order: red, orange, yellow, green, blue, indigo, violet.' },
      garden: { title: 'Bunny in the garden', note: 'Which vegetables can you see in the basket? What grows in your garden or at the market?' },
      tortoise: { title: 'The hare and the tortoise', note: 'Do you know the fable of the hare and the tortoise? Who won the race, and why?' },
      sleepy: { title: 'Sleepy bunny', note: 'The bunny is asleep. Find all the butterflies and mushrooms in the picture.' },
      tophat: { title: 'Bunny in a top hat', note: 'The bunny is dancing. Which song do you like to dance to?' },
      family: { title: 'Bunny family', note: 'How many bunnies are in the picture? Who is in your family?' },
    },
  },
  sheets: {
    testGrade1: {
      title: 'Differentiated Test for Grade 1 (3 Levels)',
      text: 'Grade 1 evaluation: Level I (math within 10, first letter of a word, living nature), Level II (addition and subtraction to 20, splitting words into syllables, seasons), Level III (word problem and building a sentence from given words).',
    },
    testGrade2: {
      title: 'Differentiated Test for Grade 2 (3 Levels)',
      text: 'Grade 2 evaluation: Level I (math to 100 without regrouping, nouns, farm and wild animals), Level II (regrouping, sentence types, compass directions), Level III (two-step word problem and correcting a sentence).',
    },
    testGrade3: {
      title: 'Differentiated Test for Grade 3 (3 Levels)',
      text: 'Grade 3 evaluation: Level I (multiplication and division facts, verbs, landforms), Level II (expressions with parentheses, singular and plural nouns, flowing and still waters), Level III (an equation, a word problem and finding directions in nature).',
    },
    testGrade4: {
      title: 'Differentiated Test for Grade 4 (3 Levels)',
      text: 'Grade 4 evaluation: Level I (multi-digit numbers, subject and predicate, human organs), Level II (long multiplication and division, perimeter and area of a rectangle, photosynthesis), Level III (area and cost of a floor, moral of a fable).',
    },
    testGrade5: {
      title: 'Differentiated Test for Grade 5 (3 Levels)',
      text: 'Grade 5 evaluation: Level I (fractions with like denominators, objects and adverbials, map scale), Level II (fractions and decimals, parts of the sentence, layers of the Earth), Level III (calculating angles, figurative language and a short opinion).',
    },
    testMathOperations: {
      title: 'Differentiated test: Addition & subtraction (3 levels)',
      text: 'Differentiated math test: Level I (basic operations up to 20), Level II (operations up to 100 with parentheses and unknown x), Level III (multi-step word problem and a puzzle about three consecutive numbers).',
    },
    testLanguageGrammar: {
      title: 'Differentiated test: Language & grammar (3 levels)',
      text: 'Differentiated language test: Level I (sentence types and capital letters), Level II (nouns, verbs, adjectives, singular and plural), Level III (error correction and short descriptive paragraph).',
    },
    testNatureSociety: {
      title: 'Differentiated test: Science & Nature (3 levels)',
      text: 'Differentiated nature test: Level I (habitats, non-living nature and plant parts), Level II (domestic vs wild animals and seasons), Level III (food chain and saving water and reducing plastic waste).',
    },
    testReadingComprehension: {
      title: 'Differentiated test: Reading comprehension (3 levels)',
      text: 'Differentiated reading test: Level I (main characters, season and facts from the story), Level II (chronological sequence of events), Level III (main moral of the story and personal reflection).',
    },
    ...subjectSheets,
    testMultiplicationDivision: {
      title: 'Differentiated test: Multiplication & division (3 levels)',
      text: 'Differentiated operations test: Level I (basic facts and repeated addition), Level II (order of operations, comparisons and unknown numbers), Level III (a two-step word problem and a logic problem).',
    },
    coloringClassroom: {
      title: 'Coloring page: My school & classroom',
      text: 'Color the happy classroom, friendly teacher, pupils at their desks, blackboard and globe with your favourite colors.',
    },
    coloringSeasons: {
      title: 'Coloring page: Four seasons',
      text: 'Four nature scenes on one sheet: Spring with flowers, warm Summer with sun and beach, Autumn leaves with squirrel, and snowy Winter with a snowman.',
    },
    coloringSpring: {
      title: 'Coloring: Spring Blossoms & Bees',
      text: 'Color the awakening of nature, blossoming trees, spring flowers, a busy bee, butterfly, and a smiling sun.',
    },
    coloringSummer: {
      title: 'Coloring: Summer Beach & Sandcastle',
      text: 'Color summer fun by the sea: a big sandcastle with towers, a beach umbrella, beach ball, and a friendly crab.',
    },
    coloringAutumn: {
      title: 'Coloring: Autumn Forest & Woodland Animals',
      text: 'Color autumn forest magic: a hedgehog carrying an apple, a squirrel with an acorn, a wise owl, and fallen leaves.',
    },
    coloringWinter: {
      title: 'Coloring: Winter Fun & Sledding',
      text: 'Color a snowman with a hat and scarf, a sled in the snow, fir trees, and snowflakes.',
    },
    coloringAnimals: {
      title: 'Coloring page: Farm animals',
      text: 'Color the friendly spotted cow, fluffy sheep, playful puppy, rooster on a fence and barnyard.',
    },
    coloringSafari: {
      title: 'Coloring: Safari & Wild Animals',
      text: 'Explore the African savanna: color a brave lion cub, a tall giraffe, a monkey on a branch, and the African sun.',
    },
    coloringPets: {
      title: 'Coloring: Cute Household Pets',
      text: 'Color beloved pets: a playful kitten with yarn, a happy dog with a bone, and a goldfish swimming in a bowl.',
    },
    coloringUnderwater: {
      title: 'Coloring page: Ocean & underwater adventure',
      text: 'Dive into the ocean blue and color the smiling dolphin, sea turtle, octopus, starfish and seashells.',
    },
    coloringSubmarine: {
      title: 'Coloring: Submarine & Hidden Treasure',
      text: 'Dive down to the ocean floor in a submarine, explore an ancient treasure chest, and color schools of glowing fish.',
    },
    coloringVehicles: {
      title: 'Coloring page: Vehicles & transport',
      text: 'Color the steam train on tracks, airplane high in the sky, sailboat on water and car on the road.',
    },
    coloringConstruction: {
      title: 'Coloring: Construction Vehicles & Work',
      text: 'Color big construction machines: a heavy excavator digging soil, a dump truck full of sand, and a tall crane.',
    },
    coloringDino: {
      title: 'Coloring page: Dinosaur adventure',
      text: 'Color the gentle long-neck dinosaur, triceratops and cute baby dino hatching from an egg.',
    },
    coloringCastle: {
      title: 'Coloring page: Fairytale castle & dragon',
      text: 'Color the magical castle with turrets and flags, friendly dragon holding a daisy, and rainbow in the sky.',
    },
    coloringSpace: {
      title: 'Coloring page: Space, rocket & astronaut',
      text: 'Color the young astronaut floating weightlessly, rocket ship, ringed planets and friendly waving alien.',
    },
    coloringProfessions: {
      title: 'Coloring: Community Helpers & Jobs',
      text: 'What do you want to be when you grow up? Color a brave firefighter, a caring doctor with a stethoscope, and a chef.',
    },
    coloringSports: {
      title: 'Coloring: Sports & Outdoor Games',
      text: 'Color a sports day in the park: a girl on a bicycle, a boy kicking a soccer ball at the goal, a jump rope, and a winner’s trophy.',
    },
    coloringMusic: {
      title: 'Coloring: Music Band & Instruments',
      text: 'Make music in colors: color an acoustic guitar, piano keys, a drum, and dancing musical notes in the air.',
    },
    coloringBakery: {
      title: 'Coloring: Sweet Bakery & Treats',
      text: 'Color delicious bakery treats: a birthday cake with candles, a donut with sprinkles, and a cupcake with a cherry.',
    },
    coloringLatin: {
      title: 'Alphabet colouring book — Latin letters',
      text: 'Colour in the large hollow capital and small letters and the matching picture, then trace the grey letters and write them on the line below.',
    },
    coloringCyrillic: {
      title: 'Alphabet colouring book — Cyrillic letters',
      text: 'Colour in the large hollow Cyrillic capital and small letters and the matching picture, then trace and write the letters on the line below.',
    },
    colorByNumber: {
      title: 'Colour by number (1–6)',
      text: 'Check the colour key at the top to see which number matches which colour, then colour each numbered part of the scene.',
    },
    coloringScenes: {
      title: 'Big colouring book — nature, animals & space',
      text: 'Pick your favourite crayons and colour the cheerful nature scene with animals, the space rocket with planets and the underwater world.',
    },
    coloringHandWash: {
      title: 'Coloring: I Wash My Hands',
      text: 'We wash our hands before eating and after playing. Color all four pictures and tell the steps of handwashing in order.',
    },
    coloringTraffic: {
      title: 'Coloring: Traffic Lights & Crosswalk',
      text: 'Color the traffic lights in the right colors: red at the top, yellow in the middle, green at the bottom. We cross the street only at the crosswalk, when the light is green.',
    },
    coloringFood: {
      title: 'Coloring: Healthy Food',
      text: 'Color the healthy food on the big plate — it gives us energy every day. The box at the bottom has sweets we eat only sometimes: circle your favorite.',
    },
    coloringRecycle: {
      title: 'Coloring: Caring for Nature — Sort the Waste',
      text: 'Draw a line from each item to the bin it goes in. Color the paper bin blue, the plastic bin yellow and the glass bin green.',
    },
    coloringFeelings: {
      title: 'Coloring: How Do I Feel?',
      text: 'Look at the faces and show how each feeling looks. Color them, then draw how you feel today in the big circle at the bottom.',
    },
    coloringCircus: {
      title: 'Coloring: Circus & Magician',
      text: 'Joyful circus world: a grand tent with banners, a baby elephant balancing on a ball, a bunny popping from a magic hat, and a smiling clown with balloons.',
    },
    coloringJungle: {
      title: 'Coloring: Tropical Rainforest & Parrot',
      text: 'Exotic jungle: a toucan with a large beak on a branch, a colorful macaw parrot, tropical orchid blossoms, hanging vines, and a cheerful butterfly.',
    },
    coloringRobot: {
      title: 'Coloring: Friendly Robot & Space Buddies',
      text: 'Future and technology: a cute retro robot with an antenna and chest screen, a flying mini helper drone, twinkling stars, and planet Saturn with its rings.',
    },
    coloringGarden: {
      title: 'Coloring: Happy Garden & Vegetable Patch',
      text: 'Garden life: a cheerful scarecrow with a straw hat, vegetable beds with juicy carrots and a plump pumpkin, sunflowers, and a watering can.',
    },
    coloringPirates: {
      title: 'Coloring: Pirate Ship & Treasure Island',
      text: 'Ocean adventure: a magnificent tall ship with billowing sails on waves, a secluded sandy island with a palm tree, flying seagulls, and an open treasure chest.',
    },
    coloringFair: {
      title: 'Coloring: Amusement Park & Carousel',
      text: 'Holiday fun and games: a grand Ferris wheel with passenger gondolas, a carousel with horses, and a cart with cotton candy and balloons.',
    },
    timeSequence: {
      title: 'What happened first? Putting events in order',
      text: 'Look at the pictures in each row. In the box below, write 1 for what happened first, then 2, 3 and 4. Then color the pictures.',
    },
    timeDayParts: {
      title: 'Parts of the day: morning, noon, evening and night',
      text: 'Color what you do in the morning, at noon, in the evening and at night. Point to where the sun is in the morning and at noon. What do you do when the moon comes out?',
    },
    timeRoutine: {
      title: 'My day and the clock',
      text: 'Color the pictures in the order of your day. On the clock next to each picture, draw the hands — what time do you wake up, have lunch and go to bed?',
    },
    timeClock: {
      title: 'What time is it? Learning the clock',
      text: 'On the first page, color the big clock, then write the time under each small clock. On the second page, draw the hands: the short one for hours, the long one for minutes.',
    },
    timeWeek: {
      title: 'Days of the week — the caterpillar',
      text: 'Color the caterpillar: school days in one color, the weekend in another. Read the days in order, draw or write what you do on each one, then fill in yesterday, today and tomorrow.',
    },
    timeYear: {
      title: 'The year: months and seasons',
      text: 'Color the winter months blue, spring green, summer yellow and autumn orange. Find the month of your birthday, draw a heart in it and finish the sentence.',
    },
    timeClockRead: {
      title: 'Reading the clock: o\'clock and half past',
      text: 'On the first page, look at the hands and write the time (e.g. 6:30). On the second page, draw a line from each clock to the matching time.',
    },
    timeClockMath: {
      title: 'Clock math: what time will it be?',
      text: 'Look at the time on the first clock and how many hours to add or take away. Draw the hands on the second clock and write the new time.',
    },
    timeDaysOrder: {
      title: 'Days and months in order',
      text: 'Write the day before and after each day, fill in the missing months, and draw a line from each month to its season.',
    },
    timeCalendar: {
      title: 'Reading a calendar',
      text: 'Look at the calendar for one month and answer the questions below it. The first row shows short names of the days.',
    },
    mathNumberLine: {
      title: 'Number line jumps',
      text: 'Write the missing numbers on the number line. The arc shows a jump forward (+) or back (−) — work out where the jump lands.',
    },
    mathHouses: {
      title: 'Number houses — number bonds',
      text: 'The number on the roof is the sum of the two numbers on each floor. Write the missing number so they add up to the roof number.',
    },
    mathAdd10: {
      title: 'Addition within 10 (96 problems)',
      text: 'Add the numbers and write the sum in the box. Two pages with 48 problems each — take your time and check with fingers or pictures.',
    },
    mathSub10: {
      title: 'Subtraction within 10 (96 problems)',
      text: 'Subtract and write the difference in the box. Two pages with 48 problems each.',
    },
    mathMissing: {
      title: 'Find the missing number (within 10 and 20)',
      text: 'Write the missing number so the equation is true. Page one within 10, page two within 20.',
    },
    mathAddSub20: {
      title: 'Addition and subtraction within 20',
      text: 'Page one: without bridging ten. Page two: bridging ten (e.g. 8 + 5, 14 − 6).',
    },
    mathPyramids: {
      title: 'Number pyramids',
      text: 'Each brick is the sum of the two bricks below it. Fill in the empty bricks. Page one within 20, page two within 100.',
    },
    mathAddSub100: {
      title: 'Addition and subtraction within 100',
      text: 'Page one: without regrouping. Page two: with regrouping (e.g. 37 + 25, 62 − 18). Work out the tens first, then the ones.',
    },
    mathMultiply: {
      title: 'Times tables (96 problems)',
      text: 'Page one: multiplying by 1 to 5. Page two: by 6 to 10. Write the product in the box.',
    },
    mathDivide: {
      title: 'Division (96 problems)',
      text: 'Page one: dividing by 1 to 5. Page two: by 6 to 10. Use the times tables to help you.',
    },
    writingHandbookLatin: {
      title: 'How a story is made — a handbook for young writers (Latin script)',
      text: 'For grades 3–5: 12 topics on the rules writers follow, examples, reading tips, exercises, a story plan and a checklist.',
    },
    writingHandbookCyrillic: {
      title: 'How a story is made — a handbook for young writers (Cyrillic)',
      text: 'The same handbook in Cyrillic script: 12 topics on the rules writers follow, examples, reading tips and exercises.',
    },
    coloringCars: {
      title: 'Colouring book: Cars (9 pages)',
      text: 'Colour fast racing cars and hard-working vehicles with crayons, felt-tip pens or watercolours. Under each picture there is a question or task to talk about.',
    },
    coloringFruitVeg: {
      title: 'Colouring book: Fruit and vegetables (9 pages)',
      text: 'Colour tasty fruit and healthy vegetables with crayons, felt-tip pens or watercolours. Under each picture there is a question or task to talk about.',
    },
    coloringLeaves: {
      title: 'Colouring book: Leaves (9 pages)',
      text: 'Bring forest leaves and nature to life with crayons, felt-tip pens or watercolours. Under each picture there is a question or task to talk about.',
    },
    coloringNumbers: {
      title: 'Colouring book: Numbers (11 pages)',
      text: 'Get to know the numbers 0 to 9 through play and colouring. Under each picture there is a small counting task.',
    },
    coloringBasketball: {
      title: 'Colouring book: Basketball (7 pages)',
      text: 'Colour young basketball players in a match, from the first shot to the trophy. Under each picture there is a question or task to talk about.',
    },
    coloringSummerDays: {
      title: 'Colouring book: Summer (7 pages)',
      text: 'Sea, ice cream, camping and carefree play: colour summer scenes your way. Under each picture there is a question or task to talk about.',
    },
    coloringFamily: {
      title: 'Colouring book: Family (7 pages)',
      text: 'Colour a family playing games, having lunch, walking, watching a film and baking. Under each picture there is a question about your own family.',
    },
    coloringFathersDay: {
      title: "Colouring book: Father's Day (7 pages)",
      text: 'Colour moments with Dad: playing, a bedtime story, cycling and fishing. Under each picture there is a question or task to talk about.',
    },
    coloringEarth: {
      title: 'Colouring book: Planet Earth (7 pages)',
      text: 'Colour our planet and the children who look after it: planting trees, recycling and travelling into space. Under each picture there is a question or task to talk about.',
    },
    coloringBicycle: {
      title: 'Colouring book: Bicycles (7 pages)',
      text: 'Colour bikes and happy cyclists: a family ride, a race, a penny-farthing and an ice cream bike. Under each picture there is a question or task to talk about.',
    },
    coloringWeather: {
      title: 'Colouring book: Weather (7 pages)',
      text: 'Sun, rain, wind, snow and a rainbow: colour all kinds of weather. Under each picture there is a question or task to talk about.',
    },
    coloringManners: {
      title: 'Colouring book: Good manners (7 pages)',
      text: 'Colour children who help, learn, share and use kind words. Under each picture there is a question about good habits.',
    },
    coloringTools: {
      title: 'Colouring book: Tools (7 pages)',
      text: 'Colour a spanner and screwdriver, pliers, a spade, a paint roller, a wheelbarrow, a saw and a happy hammer. Under each picture there is a short question about what the tool is for.',
    },
    coloringFlowers: {
      title: 'Colouring book: Flowers (7 pages)',
      text: 'Colour a bird on a blossoming branch, a flower mandala, a vase, a heart, a basket and a wreath of flowers. Under each picture there is a question or a small task.',
    },
    coloringInsects: {
      title: 'Colouring book: Insects (7 pages)',
      text: 'Colour a little bee, a caterpillar, a snail and butterfly, a ladybird, an ant and a dragonfly. Under each picture there is a fun fact or a question about the small creatures of the meadow.',
    },
    coloringPizza: {
      title: 'Colouring book: Pizza (7 pages)',
      text: 'Colour a pizza slice, a pizza on a board and in a box, a pizza chef, children at the table and pizza ingredients. Under each picture there is a question or a task.',
    },
    coloringBunnies: {
      title: 'Colouring book: Bunnies (9 pages)',
      text: 'Colour the cheerful bunnies with crayons, felt-tip pens or watercolours. Under each picture there is a question or task to talk about.',
    },
    coloringPuppies: {
      title: 'Colouring book: Puppies (9 pages)',
      text: 'Colour the playful puppies with crayons, felt-tip pens or watercolours. Under each picture there is a question or task to talk about.',
    },
    coloringForestAnimals: {
      title: 'Colouring book: Forest animals (9 pages)',
      text: 'Colour your forest friends with crayons, felt-tip pens or watercolours. There is a fun fact under each picture.',
    },
    coloringWildAnimals: {
      title: 'Colouring book: Wild animals (14 pages)',
      text: 'Colour the animals any way you like. Read the fun fact under each picture, and draw your own animal at the end.',
    },
    winterBreakPack: {
      title: 'Winter break pack: 12 days of play and practice',
      text: 'Do one sheet each day. When you finish it, colour in the snowflake next to it on the plan. A certificate is waiting at the end.',
    },
    homeWorkbookMath2: {
      title: 'Practice at home — math, grade 2 (workbook)',
      text: 'One page a day: adding and subtracting to 100, swapping and grouping addends, greater and less, multiplication, clock and calendar, money (KM) and charts. At the end: a big challenge, a certificate and answers for parents.',
    },
    mathWordProblems: {
      title: 'Word problems: food, time, traffic and nature',
      text: 'Read each problem carefully, write the calculation and answer in a full sentence. The problems connect to the lessons on healthy food, the clock, days, traffic and caring for nature.',
    },
    mathFractions: {
      title: 'Math: Fractions & Equal Parts',
      text: 'Learn fractions through coloring: color halves (1/2), thirds (1/3), quarters (1/4), and sixths (1/6) on shapes, write fractions, and compare them.',
    },
    mathGeometry: {
      title: 'Math: Geometric Shapes & Solids',
      text: 'Explore 2D and 3D shapes: count sides and vertices of triangles, squares, and rectangles; identify cubes, cylinders, and spheres, and connect them with everyday objects.',
    },
    mathEvenOdd: {
      title: 'Math: Even & Odd Numbers',
      text: 'Parity rules: color even numbers blue and odd numbers yellow on colorful balloons, pair up items in twos, and fill in missing sequence numbers.',
    },
    mathMoney: {
      title: 'Math: Money, Shopping & Change',
      text: 'Little grocery store: count coins and bills, add up prices of school supplies, and calculate the exact change to give back.',
    },
    mathRomanNumerals: {
      title: 'Math: Roman Numerals (I–XX)',
      text: 'Master Roman numerals: match Arabic and Roman numerals, write numbers in Roman numerals, and solve fun arithmetic equations with Roman numbers.',
    },
    mathMultiplicationGrid: {
      title: 'Math: Multiplication & Rectangular Grid',
      text: 'Multiplication as repeated addition: calculate products using arrays of dots and stars, complete illustrated groups, and fill in the mini times table.',
    },
    trace: {
      title: 'Follow the path',
      text: 'Follow the dashed line from the bug to the flower with a pencil or crayon. Take your time and try to stay on the grey path.',
    },
    dots: {
      title: 'Join the dots',
      text: 'Join the dots in order, from 1 to the last number, then back to 1. Then colour in the picture.',
    },
    maze: {
      title: 'Bunny maze',
      text: 'Draw the way the bunny gets to the carrot. It can’t go through the hedge.',
    },
    numbers: {
      title: 'Writing numbers',
      text: 'Look at the black number first, then trace over each grey one with a pencil, starting at the top. Write the number on your own in the empty space.',
    },
    latin: {
      title: 'Writing letters',
      text: 'Trace over the grey letters, then write the letter on your own at the end of the row. Capital letters touch the top line, small letters the dashed middle line.',
    },
    cyrillic: {
      title: 'Writing letters — Cyrillic',
      text: 'Trace over the grey letters, then write the letter on your own at the end of the row. Capital letters touch the top line, small letters the dashed middle line.',
    },
    initialLetterLatin: {
      title: 'First letter — Latin',
      text: 'Name each picture, circle the right starting letter out of the three options and write it on the line at the beginning of the word.',
    },
    initialLetterCyrillic: {
      title: 'First letter — Cyrillic',
      text: 'Name each picture, circle the right starting Cyrillic letter out of the three options and write it on the line at the beginning of the word.',
    },
    letterMatchLatin: {
      title: 'Match capital and small letters — Latin',
      text: 'Draw a line to match each capital letter with its small letter at the top, then write the small letter next to the capital one in the boxes below.',
    },
    letterMatchCyrillic: {
      title: 'Match capital and small letters — Cyrillic',
      text: 'Draw a line to match each Cyrillic capital letter with its small letter at the top, then write the small letter in the boxes below.',
    },
    syllablesLatin: {
      title: 'Read and join syllables — Latin',
      text: 'Read the syllable table at the top out loud first. Then join the syllables into words and write the whole word on the line.',
    },
    syllablesCyrillic: {
      title: 'Read and join syllables — Cyrillic',
      text: 'Read the Cyrillic syllable table at the top out loud first. Then join the syllables into words and write the whole word on the line.',
    },
    scriptBridge: {
      title: 'Script bridge — Latin & Cyrillic',
      text: 'Match the corresponding letters between the Latin and Cyrillic scripts, then rewrite the words below in the other script.',
    },
    lines: {
      title: 'Straight lines',
      text: 'Draw a line from one picture to the other: the dog to its bone, the rabbit to the carrot, the rain from the cloud to the flower and the rocket to the moon. Follow the dashed line.',
    },
    waves: {
      title: 'Waves and loops',
      text: 'Each row starts with a black example. Trace the dashed pattern to the end of the row, without lifting the pencil if you can.',
    },
    outlines: {
      title: 'Trace the shapes',
      text: 'The first shape in each row is the example. Trace the dashed shapes, then name them: circle, square, triangle, heart, star.',
    },
    colors: {
      title: 'Colour by shape',
      text: 'Look at the top to see which colour goes with each shape, then colour every shape on the sheet in its colour.',
    },
    count: {
      title: 'Count and circle',
      text: 'Count the pictures in each row and circle the right number.',
    },
    quantity: {
      title: 'Draw how many',
      text: 'In each box, draw as many circles (or apples, or suns) as the number shows.',
    },
    adding: {
      title: 'Add the pictures',
      text: 'Count the pictures on both sides of the plus sign and write in the box how many there are altogether.',
    },
    subtraction: {
      title: 'Subtract with pictures',
      text: 'Look at how many pictures are in each row and how many are crossed out. Count how many are left and write the answer in the box.',
    },
    compareNumbers: {
      title: 'Compare groups and numbers (<, >, =)',
      text: 'Count the pictures on the left and right, then write < (less than), > (greater than) or = (equal to) inside the middle circle.',
    },
    missingNumbers: {
      title: 'Number train & number neighbours',
      text: 'Fill in the missing numbers from 1 to 10 in the train cars at the top, then write the number before and the number after in the boxes below.',
    },
    sizes: {
      title: 'Smallest to biggest',
      text: 'In each row, write the numbers 1 to 4 under the pictures: 1 under the smallest, 4 under the biggest.',
    },
    pattern: {
      title: 'What comes next?',
      text: 'Look at how the pictures repeat, then draw what comes next in the empty boxes.',
    },
    odd: {
      title: 'Odd one out',
      text: 'In each row, one picture is not like the others. Find it, circle it and say why it doesn’t belong.',
    },
    match: {
      title: 'What goes together?',
      text: 'Draw a line between the pictures that go together: the dog and the bone, the rain and the umbrella… Go from dot to dot.',
    },
    shapes: {
      title: 'Find the shadow',
      text: 'Draw a line from each picture on the left to its shadow on the right.',
    },
    differences: {
      title: 'Spot 5 differences',
      text: 'Compare the top and bottom pictures. Circle the 5 things that are different in the bottom one.',
    },
    symmetry: {
      title: 'Finish the other half',
      text: 'Only the left half of each picture is drawn. Draw the right half like a mirror image: the dashed line is the mirror. Count the squares.',
    },
    copy: {
      title: 'Copy the picture',
      text: 'Copy the drawing from the left grid onto the empty grid on the right. Count the squares and start from the same corner.',
    },
  },
};
