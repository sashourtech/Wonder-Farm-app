/* Star Keeper: reading passages, part 1 of 3. Each one starts with "# level | title | kind", and classics also have the book, the author and the year.
   Lines beginning B set the scene. Lines beginning Q are questions: question | answer | three wrong answers | why. The first four are for the first visit.
   In a poem, a line with only / is a gap between verses. */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.read1 = `
# 1|The Snowman's Hat|story
On Saturday, Hana and Jack built a snowman beside the gate. They gave him two pebbles for eyes, a carrot nose and Grandpa's old green hat.
On Sunday morning the hat was gone.
"The wind must have taken it," said Jack.
Hana looked at the ground. "There is no wind," she said. "But there are footprints."
The prints were tiny, like little stars. They went across the lawn, under the hedge and behind the shed. The children followed them on tiptoe.
There was the hat, upside down in a dry corner. Inside it, curled up in a ball, a grey kitten was fast asleep.
Jack took off his scarf and tucked it round her.
"Our snowman can borrow my hat instead," he said.
Q What did the children use for the snowman's nose?|a carrot|a pebble|a stick|a button|The story says he had a carrot nose.
Q When did they find that the hat was missing?|on Sunday morning|on Saturday night|on Monday|at lunchtime|They built him on Saturday, and on Sunday morning the hat was gone.
Q What shape were the footprints like?|little stars|big circles|long lines|leaves|The prints were tiny, like little stars.
Q Where was the hat?|behind the shed|on the gate|up a tree|in the house|The footprints led under the hedge and behind the shed.
Q How did Hana know that the wind had not taken the hat?|There was no wind, and there were footprints.|She had seen the kitten.|The hat was too heavy.|Jack told her.|She looked carefully before she decided. She noticed two clues.
Q Why did the children walk on tiptoe?|They did not want to frighten whatever was there.|Their feet were cold.|The snow was deep.|They were dancing.|They were following something small and wanted to be quiet.
Q What does Jack do that shows he is kind?|He tucks his scarf round the kitten.|He follows the footprints.|He builds a snowman.|He says that the wind took the hat.|Giving up his warm scarf is a kind action.
Q Why do you think the kitten chose the hat?|It was warm and dry.|It was green.|It smelled of carrots.|It belonged to Jack.|She was in a dry corner, curled up, on a snowy day.
# 1|How to Make a Paper Boat|instructions
You will need one sheet of paper. An old page from a comic works well.
First, fold the paper in half from top to bottom. Next, fold the two top corners down until they meet in the middle. It should look like a house with a pointed roof.
Then fold the strip at the bottom upwards. Turn the paper over and do the same on the other side. Now you have a paper hat.
Put your thumbs inside the hat and pull it gently until it becomes a square. Fold the bottom corners up to the top, one on each side. Put your thumbs inside again and pull it into another square.
Last of all, take hold of the two loose points at the top and pull them apart. Your boat is ready to sail. Rub the bottom with a candle and it will stay dry for longer.
Q What is the first thing that you do?|fold the paper in half|fold the corners|pull it into a square|rub it with a candle|The word First tells you where to begin.
Q What does the paper look like after you fold the two corners?|a house with a pointed roof|a square|a star|a fish|It should look like a house with a pointed roof.
Q What do you make on the way to making a boat?|a hat|a plane|a bird|a box|The third paragraph says, Now you have a paper hat.
Q How should you pull the hat?|gently|quickly|hard|sideways|The instructions say to pull it gently.
Q Why should you rub the bottom with a candle?|to keep the boat dry for longer|to make it look pretty|to make it heavier|to light it|Wax keeps water out of the paper.
Q What might happen if you pulled too hard?|The paper might tear.|The boat would sail faster.|The paper would get wet.|It would turn into a hat.|Paper is thin, and that is why we are told to be gentle.
Q Which words show the order of the steps?|First, Next, Then, Last of all|paper, boat, hat, square|fold, pull, rub, turn|top, bottom, middle, side|These words tell you when to do each thing.
Q What kind of writing is this?|instructions that tell you how to do something|a story with characters|a poem that rhymes|a letter to a friend|It tells the reader what to do, step by step.
# 1|A Garden Guest with Prickles|information
A hedgehog has about five thousand spines on its back. Each one is a stiff, hollow hair. When a hedgehog is frightened, it curls into a tight ball so that only the spines can be seen. Not many animals want to bite that.
Hedgehogs come out at night. They snuffle through gardens, looking for beetles, worms and caterpillars. In one night a hedgehog may walk more than a mile.
When the weather turns cold, there is little to eat. The hedgehog finds a pile of dry leaves, crawls inside and goes into a deep winter sleep called hibernation. Its heart slows down and its body becomes cold. It wakes in the spring, thin and hungry.
You can help. Leave a small gap under your fence so that hedgehogs can visit. Put out a dish of water. Never give them bread and milk, because it makes them ill.
Q About how many spines does a hedgehog have?|five thousand|fifty|five hundred|five million|The first sentence gives the number.
Q When do hedgehogs look for food?|at night|at noon|in the morning|only in winter|The text says that they come out at night.
Q What is the winter sleep called?|hibernation|a nap|snuffling|a visit|The hedgehog goes into a deep winter sleep called hibernation.
Q What should you never give a hedgehog?|bread and milk|water|beetles|worms|It makes them ill.
Q Why does a hedgehog curl into a ball?|to protect itself|to keep clean|to roll down hills|to catch beetles|Only the spines can be seen, so other animals leave it alone.
Q Why is the hedgehog thin in the spring?|It has not eaten all winter.|It has walked too far.|It has lost its spines.|It has been ill.|It has been asleep for months without food.
Q Which word in the text means moving about while sniffing noisily?|snuffle|crawls|curls|slows|They snuffle through gardens, looking for food.
Q Why should you leave a gap under your fence?|so that hedgehogs can get in and out|so that water can drain away|so that leaves can blow through|so that you can see the garden|The text says, so that hedgehogs can visit.
# 1|The Wobbly Tooth|story
Kofi's tooth had been wobbly for a week. It wobbled at breakfast. It wobbled in assembly. It even wobbled when he sang.
"Leave it alone," said Mum, "and it will come out when it is ready."
On Friday it was Kofi's turn to read to the whole class. His tummy was full of butterflies. He stood up, opened the book and took a deep breath.
"Once upon a time," he began, "there was a fierce, ferocious..."
Ping!
Something small and white flew across the room and landed in the goldfish bowl.
Nobody spoke. Then Miss Ortiz began to laugh, and so did Kofi, and soon everyone was laughing so much that they had to hold on to their chairs.
"Well," said Kofi, when he could talk again, "thumthing thtrange hath happened."
Q How long had the tooth been wobbly?|a week|a day|a month|a year|The first sentence tells you.
Q Which day was it when the tooth came out?|Friday|Monday|Sunday|Wednesday|On Friday it was Kofi's turn to read.
Q Where did the tooth land?|in the goldfish bowl|on the floor|in the book|on Miss Ortiz's desk|It flew across the room and landed in the goldfish bowl.
Q Who began to laugh first?|Miss Ortiz|Kofi|Mum|the goldfish|Then Miss Ortiz began to laugh, and so did Kofi.
Q What does it mean that his tummy was full of butterflies?|He felt nervous.|He was hungry.|He had eaten insects.|He was laughing.|It is a saying for the fluttery feeling you get when you are nervous.
Q Why does the writer spell some words strangely at the end?|to show how Kofi sounds without his tooth|because the writer cannot spell|because Kofi is reading a poem|to show that he is whispering|Without a front tooth, the letter s is hard to say.
Q Which words probably made the tooth fly out?|fierce, ferocious|once upon a time|leave it alone|something strange|Words that begin with f push air past the front teeth.
Q How do you think Kofi felt at the end?|cheerful|ashamed|furious|lonely|He was laughing along with everyone else and made a joke.
# 1|My Night at the Lighthouse|diary
Friday 3rd May
Dear Diary,
Uncle Ravi has let me stay at the lighthouse. There are one hundred and twelve steps to the top. I counted them twice, because I forgot my torch and had to go back down.
The lamp is taller than Dad. When it got dark, Uncle Ravi pressed a switch and a long white beam swept over the sea. He says that sailors can see it from eighteen miles away.
Saturday 4th May
Fog! I could not even see the rocks. All night a deep horn went BOOOOP every thirty seconds. I put a pillow over my head and it did not help at all.
In the morning Uncle Ravi was yawning, but he was smiling too. "A little boat was lost out there," he said. "They heard the horn and turned away from the rocks just in time."
I am not cross with the horn any more.
Q How many steps does the lighthouse have?|112|18|30|100|There are one hundred and twelve steps to the top.
Q Why did the writer have to climb the steps twice?|The torch had been left behind.|The door was locked.|It was good exercise.|Uncle Ravi was asleep.|I forgot my torch and had to go back down.
Q How often did the horn sound?|every thirty seconds|every minute|once an hour|only once|A deep horn went BOOOOP every thirty seconds.
Q What was the weather like on Saturday?|foggy|snowy|sunny|windy|The entry begins with the word Fog.
Q Why was the horn needed on Saturday?|The light could not be seen through the fog.|The lamp was broken.|Uncle Ravi liked the noise.|It was a birthday.|Sound can travel when light is hidden.
Q Why was Uncle Ravi yawning?|He had been awake all night.|He was bored.|He had just woken up.|He did not like visitors.|He had been keeping boats safe through the night.
Q How did the writer's feelings about the horn change?|from annoyed to glad|from happy to sad|from brave to scared|from glad to angry|First there was a pillow, and later, I am not cross with the horn any more.
Q Why is the word BOOOOP written in capital letters?|to show that it was very loud|because it is a name|because it is a mistake|to show that it was quiet|Capital letters make the sound jump off the page.
# 1|Who Has Seen the Dragon?|poem
Who has seen the dragon
That lives beneath our stair?
I hear him in the evening
When no one else is there.
/
He gurgles and he grumbles,
He rattles and he sighs.
I think he must have copper wings
And little yellow eyes.
/
I took him down a biscuit
And left it on the floor.
By morning it had vanished,
So I took him down one more.
/
Now Mum says, "It's the boiler,"
And Dad says, "It's a mouse."
But I know there's a dragon,
And he's keeping warm our house.
Q Where does the dragon live?|beneath the stair|in the garden|on the roof|in a cave|The second line tells you.
Q What did the child leave for the dragon?|a biscuit|a blanket|a mouse|some milk|I took him down a biscuit.
Q What colour does the child think the dragon's eyes are?|yellow|green|copper|red|Little yellow eyes.
Q What does Mum say it is?|the boiler|a mouse|a dragon|the wind|Mum says, It's the boiler.
Q What probably made the gurgling and rattling?|the boiler|a real dragon|the biscuit|the stairs|Boilers make noises like these, and they keep the house warm.
Q What probably happened to the biscuit?|A mouse ate it.|It melted.|Mum threw it at the dragon.|It turned into gold.|Dad says that there is a mouse.
Q Which word rhymes with sighs?|eyes|wings|stair|rattles|The second and fourth lines of each verse rhyme.
Q How does the child feel about the dragon?|friendly towards it|terrified of it|bored by it|angry with it|The child feeds it, and says it is keeping the house warm.
# 1|The Coldest Parents in the World|information
In the middle of winter, when it is dark all day and colder than any freezer, emperor penguins walk across the ice of Antarctica to lay their eggs.
The mother lays one egg. Then she passes it to the father and goes back to the sea to find food. The father balances the egg on his feet, under a warm fold of skin. If it touches the ice for even a short time, it will freeze.
For more than two months he does not eat anything at all. To keep warm, hundreds of fathers squeeze together in a huge huddle. They shuffle round slowly, so that everyone has a turn in the middle.
When the chick hatches, the mother comes back with a tummy full of fish. She finds her partner by listening for his call among thousands of others. At last, he can go and eat.
Q Where do emperor penguins lay their eggs?|on the ice of Antarctica|in the sea|in a nest of twigs|on a warm beach|They walk across the ice of Antarctica to lay their eggs.
Q How many eggs does the mother lay?|one|two|three|hundreds|The mother lays one egg.
Q Where does the father keep the egg?|on his feet|under his wing|in a hole|on his back|He balances it on his feet, under a warm fold of skin.
Q How long does the father go without food?|more than two months|two days|one week|a whole year|The third paragraph says that he does not eat anything for more than two months.
Q Why does the mother go to the sea?|to find food|to swim for fun|to get warm|to lay another egg|She comes back with a tummy full of fish.
Q Why do the fathers take turns in the middle?|It is the warmest place.|It is the darkest place.|There is food there.|It is a game.|In the middle they are sheltered on every side.
Q How does the mother find her partner again?|by his call|by his smell|by his colour|by his footprints|She listens for his call among thousands of others.
Q What does the word huddle mean?|a group crowded close together|a kind of dance|a cold wind|a long walk|Hundreds of fathers squeeze together to keep warm.
# 1|The Cat Who Came to School|story
On Monday a ginger cat walked through the school gates. She sat on the mat outside the office and washed her ears.
On Tuesday she came to the library and slept on the fairy tales.
On Wednesday she went to the hall, where the choir was practising. When they sang the high note, she put back her head and joined in. It was, everyone agreed, not a very good note.
On Thursday it rained and she did not come. The whole school felt a little bit grey.
On Friday Mr Bell, the caretaker, found a card on her collar. It said: "My name is Duchess. I live at number nine. If I am visiting you, please send me home by four o'clock, because I have fish on Fridays."
At one minute to four, Duchess stood up, stretched and strolled out through the gates.
"She can tell the time!" gasped Mr Bell.
Q What colour was the cat?|ginger|black|white|grey|A ginger cat walked through the school gates.
Q Where did the cat go on Tuesday?|the library|the hall|the office|the kitchen|She slept on the fairy tales in the library.
Q On which day did she stay away?|Thursday|Monday|Friday|Wednesday|On Thursday it rained and she did not come.
Q What was the cat's name?|Duchess|Mr Bell|Ginger|Fairy|It was written on the card.
Q What is funny about the words not a very good note?|The cat was yowling, not singing well.|The choir forgot the words.|The note was written badly.|Nobody could hear it.|It is a polite way of saying that it sounded dreadful.
Q What does the whole school felt a little bit grey mean?|Everyone was a bit sad.|The walls were painted grey.|Everyone was cold.|It was getting dark.|They missed the cat, and it was a rainy day.
Q Why did Duchess leave at one minute to four?|She had fish waiting at home.|Mr Bell told her to go.|The school was closing for the holidays.|She was afraid of the rain.|The card said that she had fish on Fridays.
Q Why was the card useful?|It told people where she lived and when to send her home.|It told people how old she was.|It had a photograph on it.|It said that she could sing.|It gave her name, her address and a time.
# 2|The Bread Thief|mystery story
Every morning at five, old Mr Petrou put six loaves on the bakery windowsill to cool. Every morning at six, there were only five.
"I have a thief," he told his granddaughter Eleni, "and a tidy one. He never leaves a crumb."
Eleni decided to watch. She hid behind the flour sacks with a torch and a jam sandwich. The clock ticked. The street was empty. Then, just as the sky turned pink, a long orange beak slid over the sill, picked up the smallest loaf and drew it gently away.
Eleni raced outside. A tall white stork was flapping up to the church tower, where three hungry chicks were waiting with their beaks open.
Mr Petrou was quiet for a moment when she told him. Then he picked up his pencil and wrote a new sign for the window.
FREE BREAD ON SATURDAYS. STORKS MUST QUEUE.
Q How many loaves were missing each morning?|one|two|five|six|He put out six, and an hour later there were five.
Q Where did Eleni hide?|behind the flour sacks|under the table|on the church tower|in the oven|She hid behind the flour sacks with a torch and a sandwich.
Q What did the thief take?|the smallest loaf|the biggest loaf|the jam sandwich|all of the bread|It picked up the smallest loaf.
Q What time of day was it when the thief came?|sunrise|noon|sunset|midnight|Just as the sky turned pink, between five and six in the morning.
Q Why did the stork take the bread?|to feed its chicks|to build a nest|to annoy Mr Petrou|to sell it|Three hungry chicks were waiting with their beaks open.
Q Why does Mr Petrou call the thief tidy?|It never left a crumb.|It swept the floor.|It wore smart clothes.|It put the loaves in a row.|He never leaves a crumb.
Q How did Mr Petrou feel about the stork in the end?|He forgave it.|He was furious with it.|He was frightened of it.|He did not believe in it.|He offered free bread on Saturdays.
Q Why is the last line of the sign funny?|Storks cannot read signs or stand in a queue.|Storks do not eat bread.|The shop is shut on Saturdays.|It is spelled wrongly.|It treats the storks as though they were ordinary customers.
# 2|Why Owls Make No Noise|information
Most birds make a flapping sound when they fly. If a pigeon takes off near you, you will certainly hear it. A barn owl can pass over your head and you will hear nothing at all.
The secret is in its feathers. The front edge of each wing has a row of tiny stiff hairs, like the teeth of a comb. They break up the rushing air into smaller, quieter streams. The rest of the wing is covered in soft down, like velvet, that soaks up the sound that is left.
Flying silently helps the owl in two ways. The mouse in the grass does not hear it coming. The owl, too, can listen as it flies. Its ears are so sharp that it can catch a mouse in complete darkness by sound alone.
Engineers have studied owls' wings to help them design quieter fans and aeroplanes.
Q Which bird can you hear when it takes off?|a pigeon|a barn owl|a mouse|a bat|If a pigeon takes off near you, you will certainly hear it.
Q What does the front edge of an owl's wing look like?|the teeth of a comb|a piece of velvet|a fan|a blade of grass|It has a row of tiny stiff hairs, like the teeth of a comb.
Q What does the soft down do?|It soaks up sound.|It keeps out rain.|It catches mice.|It makes the owl heavier.|The down soaks up the sound that is left.
Q How can a barn owl catch a mouse in the dark?|by listening|by smelling it|by using a light|by feeling with its feet|It can catch a mouse by sound alone.
Q What is the main thing that this text explains?|how owls fly silently|what owls eat|how to look after an owl|why owls sleep in the day|The title and the second paragraph are about silent flight.
Q In what two ways does silence help the owl?|Mice cannot hear it, and it can hear them.|It flies faster and higher.|It saves energy and stays warm.|It can hide and sleep.|The third paragraph gives both ways.
Q Why does the writer mention velvet?|to help us imagine how soft the feathers are|because owls wear clothes|because velvet is noisy|to tell us the colour|Comparing the feathers with something we know makes a picture in our minds.
Q Why have engineers studied owls?|to make machines quieter|to teach owls to fly|to catch more mice|to build better nests|It helps them to design quieter fans and aeroplanes.
# 2|A Letter from Camp|letter
Dear Gran,
I am writing this in my tent with a torch between my teeth, so please forgive the wobbly bits.
On the first day we built rafts. Ours had four barrels, twelve planks and, for about three minutes, five people. After that it had four barrels, twelve planks and nobody.
Yesterday we walked to the waterfall. Yusuf said that it was only a short stroll. It was nine miles. My boots now have more holes than boot, but it was worth it. There was a rainbow at the bottom and I put my hand right through it.
Tonight there is a midnight feast. I have been trusted with the biscuits. There were twelve. There are now eight. Please do not tell Yusuf.
Lots of love,
Maryam
P.S. Thank you for the thick socks. You were right about them.
Q What is Maryam holding between her teeth?|a torch|a pencil|a biscuit|a sock|She is writing in her tent with a torch between her teeth.
Q How many people began on the raft?|five|four|twelve|three|For about three minutes it had five people.
Q How far was the walk to the waterfall?|nine miles|three miles|twelve miles|one mile|It was nine miles.
Q What did Gran give her?|thick socks|boots|biscuits|a tent|The P.S. thanks Gran for the thick socks.
Q What happened to the people on the raft?|They fell off.|They won a race.|They went to sleep.|They swam to the waterfall.|After three minutes it had nobody on it.
Q Who has probably eaten four of the biscuits?|Maryam|Yusuf|Gran|a squirrel|She was looking after them, and she does not want Yusuf to know.
Q What does my boots now have more holes than boot tell us?|Her boots are badly worn.|Her boots are new.|She has lost her boots.|Her boots are too big.|It is a funny way to say that they are falling to pieces.
Q What kind of person does Maryam seem to be?|cheerful and funny|shy and nervous|bossy and cross|sad and lonely|She makes jokes even when things go wrong.
# 2|The Dragon Who Could Not Roar|story
Other dragons roared. When Fern opened her mouth, all that came out was a small, polite squeak.
"Try again," said her teacher, and he sighed so hard that he set fire to the blackboard.
So Fern practised in a cave, where nobody could laugh at her. One evening, as she was squeaking at the wall, the ground shook. Rocks tumbled down and blocked the way out. On the other side she could hear the whole school shouting.
"Roar, everybody! Roar the rocks away!"
They roared. More rocks fell.
"Stop!" squeaked Fern, but they were too loud to hear her.
Then she noticed something. When she squeaked in one special way, very high and very thin, a crack ran across the stone. She squeaked again. The crack grew longer. She took a deep breath and squeaked for as long as she could.
The rock split in two like an egg, and Fern stepped out.
For once, every dragon was silent.
Q What sound did Fern make?|a squeak|a roar|a hiss|a whistle|All that came out was a small, polite squeak.
Q Why did Fern practise in a cave?|so that nobody would laugh at her|because it was warm|because she lived there|to frighten bats|She went where nobody could laugh at her.
Q What blocked the way out?|rocks|snow|a tree|another dragon|Rocks tumbled down and blocked the way out.
Q What happened when the others roared?|More rocks fell.|The rocks moved away.|Fern fell asleep.|The cave lit up.|They roared. More rocks fell.
Q How did Fern escape?|Her high squeak cracked the rock.|Her teacher dug her out.|She found another door.|She burned the rocks.|She squeaked until the rock split in two.
Q What does the phrase like an egg help you to imagine?|how cleanly the rock broke open|how small the rock was|how white the rock was|how smooth the rock was|An egg cracks and opens into two halves, just as the rock did.
Q Why was every dragon silent at the end?|They were amazed.|They had lost their voices.|They were asleep.|They were angry.|They had just seen Fern do something that they could not do.
Q What is the message of the story?|Being different can be a strength.|Loud voices are best.|Never go into caves.|Always listen to your teacher.|Her squeak, which others thought was weak, was the only thing that worked.
# 2|The Dance That Is a Map|information
When a honeybee finds a field full of flowers, she does not keep it to herself. She flies home and dances.
Inside the dark hive, she runs in a straight line, waggling her body from side to side. Then she turns, circles back and does it again. The other bees crowd round and touch her to feel what she is doing.
The dance is a map. The direction of her run shows which way to fly, compared with where the Sun is. The length of the waggle shows how far it is. A long waggle means a long journey. The bees also smell the flowers on her body, so they know what to look for.
A scientist called Karl von Frisch worked out this secret by watching bees for many years. In 1973 he won a Nobel Prize for his work.
Q What does the bee do when she finds flowers?|flies home and dances|eats all the nectar|falls asleep|hides from the others|She flies home and dances.
Q What does a long waggle mean?|The flowers are far away.|The flowers are red.|The bee is tired.|The flowers are close.|The length of the waggle shows how far it is.
Q How do the other bees follow the dance in the dark?|by touching her|by watching her|by lighting a lamp|by tasting honey|They crowd round and touch her to feel what she is doing.
Q Who worked out what the dance meant?|Karl von Frisch|a beekeeper|a dancer|Nobel|He watched bees for many years.
Q Why does the writer call the dance a map?|It tells the bees where to go.|It is drawn on paper.|It is very old.|It shows countries.|It shows both direction and distance, just as a map does.
Q How does the smell on her body help?|It tells the others which flowers to look for.|It keeps enemies away.|It makes the hive smell nice.|It shows how far to fly.|They know what to look for when they get there.
Q What does she does not keep it to herself mean?|She shares the news.|She loses it.|She forgets it.|She is selfish.|She tells the other bees about the field.
Q What sort of person was Karl von Frisch?|patient|careless|lazy|frightened of bees|He watched bees for many years to find the answer.
# 2|The Old Kite|story
The kite had belonged to Dad when he was nine. It was red, or it had been once. Now it was the colour of weak tea, and its tail was held together with string.
"It won't fly," said Rosa. All her friends had new kites shaped like sharks and rockets.
"Perhaps not," said Dad.
They climbed the hill. The wind was so strong that Rosa had to lean on it. One by one the shining new kites shot up, spun round and came crashing down. The shark lost a fin. The rocket landed in a gorse bush.
"This wind is too rough for clever kites," said Dad. He held up the old one and let go.
It did not shoot. It rose slowly, like somebody climbing the stairs. Up and up it went, until it was only a speck. The string hummed in Rosa's hands.
"How did you know?" she asked.
"I didn't," said Dad. "But it has met this wind before."
Q How old was Dad when he owned the kite?|nine|six|twelve|twenty|The kite had belonged to Dad when he was nine.
Q What colour had the kite been when it was new?|red|brown|blue|yellow|It was red, or it had been once.
Q What happened to the rocket kite?|It landed in a gorse bush.|It flew away.|It lost a fin.|It caught fire.|The rocket landed in a gorse bush.
Q What was the kite's tail held together with?|string|tape|glue|wire|Its tail was held together with string.
Q How did Rosa feel about the kite at first?|She was embarrassed by it.|She was proud of it.|She was afraid of it.|She was curious about it.|She said that it would not fly, and thought about her friends' new kites.
Q What does like somebody climbing the stairs tell us about how the kite rose?|It rose slowly and steadily.|It rose very fast.|It went up and down.|It made a stamping noise.|Climbing stairs is slow and steady, one step after another.
Q What did Dad mean by it has met this wind before?|The kite had flown on that hill when he was a boy.|The wind was a person.|The kite was alive.|It was the same day of the year.|He is joking kindly that the old kite has experience.
Q What lesson might Rosa have learned?|New is not always better than old.|Kites are dangerous.|You should always fly a shark kite.|Hills are too windy.|The plain old kite did what the clever new ones could not.
# 2|What the Wind Did|poem
The wind came down our street last night
And slammed the garden gate.
It rolled the bins from side to side
And broke a flowerpot plate.
/
It tried the handle of the door,
It whistled through the lock,
It chased a paper bag about
Until past three o'clock.
/
It borrowed Grandpa's Sunday hat
And hung it on a tree,
Then, tired out, it tiptoed off
To sleep beside the sea.
/
This morning all the leaves lie still,
The sky is washed and blue,
And no one would believe a word
Of what I'm telling you.
Q What did the wind do to the garden gate?|slammed it|painted it|opened it gently|locked it|The wind slammed the garden gate.
Q Where did the hat end up?|on a tree|in the sea|in a bin|on the door|It hung it on a tree.
Q Until what time did the wind chase the paper bag?|past three o'clock|midnight|six o'clock|breakfast|Until past three o'clock.
Q What was the weather like in the morning?|calm and clear|wild and wet|foggy|snowy|The leaves lie still and the sky is blue.
Q The poet writes about the wind as if it were what?|a person|a ship|a clock|a flower|The wind borrows, tries handles, gets tired and tiptoes, just like a person.
Q Why does the poet choose the word borrowed?|It sounds playful, as if the wind were being cheeky.|The wind gave the hat back.|Grandpa agreed to lend it.|It rhymes with tree.|The wind really blew the hat away, so borrowed is a joke.
Q What does the sky is washed mean?|The sky looks clean and bright.|It is raining hard.|Someone has cleaned the windows.|The sky is grey.|After a storm, the air looks fresh and clear.
Q Why might no one believe the poet?|Everything looks peaceful now.|The poet always tells lies.|Nobody was awake in the morning.|The hat was never found.|There is no sign left of the wild night.
# 2|The First Passengers in the Sky|history
On a September afternoon in 1783, a huge crowd gathered outside the palace of the King of France. In the middle of the courtyard stood a giant bag made of cloth and paper, as blue and gold as the palace itself. It belonged to two brothers called Montgolfier.
Under the bag they lit a fire of straw. Hot air filled it and it began to swell. Beneath it hung a wicker cage, and in the cage were the passengers: a sheep, a duck and a cockerel.
Nobody knew whether it was safe to breathe so high in the sky. The brothers thought that the sheep was the most like a person. The duck was used to flying. The cockerel was a bird that does not fly high.
The balloon rose over the rooftops and floated for eight minutes. It came down in a wood two miles away. The sheep was found calmly eating grass.
Two months later, people flew for the first time.
Q In which year did this happen?|1783|1873|1738|1983|The first sentence says 1783.
Q What was the bag made of?|cloth and paper|silk and gold|leather|straw|It was a giant bag made of cloth and paper.
Q Which three animals were passengers?|a sheep, a duck and a cockerel|a sheep, a dog and a hen|a cow, a duck and a goose|a cat, a cockerel and a pig|They were in a wicker cage under the balloon.
Q How long did the flight last?|eight minutes|two hours|two minutes|a whole day|It floated for eight minutes.
Q What made the balloon rise?|hot air|the wind|a pump|the duck|They lit a fire, and hot air filled the bag.
Q Why did the brothers send animals first?|to find out whether it was safe|to make people laugh|because the king was afraid|because people were too heavy|Nobody knew whether it was safe to breathe so high.
Q How do we know that the sheep was not hurt?|It was calmly eating grass.|It was asleep.|It flew home.|The king said so.|An animal that is hurt or frightened does not usually stop to eat.
Q Why did they choose a duck?|It was used to being in the air.|It was light.|It could swim.|It was the king's favourite bird.|If the duck was well but the sheep was not, they would know that height was the problem.
# 2|The Night the Lights Went Out|story
At seven o'clock the television went blank, the fridge stopped humming and every window in the street turned black.
"Nobody move," said Mum. Then she walked into the coffee table.
They found three candles and a torch that worked if you hit it. At first it was exciting. Then it was boring. Then Sam's stomach rumbled so loudly that the baby laughed.
There was a knock. It was Mrs Okoro from next door, whom they had only ever waved to. "My cooker runs on gas," she said, "and I have made far too much stew."
Soon there were eleven people round Mrs Okoro's table. Mr Lin brought a guitar. The students from upstairs brought a melting ice cream cake that had to be eaten at once. Somebody told a ghost story, and somebody else told a funnier one.
At half past ten the lights came back on. Everyone blinked.
"What a pity," said Sam.
Q What time did the lights go out?|seven o'clock|half past ten|eleven o'clock|six o'clock|At seven o'clock the television went blank.
Q How many people were at the table?|eleven|three|seven|ten|Soon there were eleven people round the table.
Q Who had a cooker that still worked?|Mrs Okoro|Mr Lin|Mum|the students|Her cooker ran on gas.
Q Who brought the music?|Mr Lin|Sam|the students|Mrs Okoro|Mr Lin brought a guitar.
Q What is funny about Mum saying, Nobody move?|She then moved and bumped into the table.|Nobody was there.|The baby could not walk.|She was dancing.|She broke her own rule at once.
Q Why did the ice cream cake have to be eaten at once?|The freezer had stopped working.|It was somebody's birthday.|The students were in a hurry.|It tasted horrible.|Without electricity it was melting.
Q Why did Sam say, What a pity?|He had been enjoying the evening.|He was still hungry.|He was afraid of the light.|The stew was cold.|When the lights came back, the party would end.
Q What changed for the neighbours that night?|They became friends.|They moved house.|They had an argument.|They stopped using electricity.|Before, they had only ever waved to each other.
# 2|Ships of the Desert|information
People sometimes think that a camel's hump is full of water. It is not. It is full of fat. When there is nothing to eat, the camel's body uses the fat for energy and the hump becomes floppy and small.
A camel can go for a week or more without drinking. When it does find water, it makes up for lost time. A thirsty camel can swallow a hundred litres in about ten minutes. That is about as much as a small bath full of water.
Everything about a camel is made for the desert. Its wide feet do not sink into soft sand. It can close its nostrils to keep out dust. It has two rows of long eyelashes, and a third, see-through eyelid that wipes away sand like a windscreen wiper.
For thousands of years camels have carried people, tents, salt and silk across the sand. No wonder they are called the ships of the desert.
Q What is inside a camel's hump?|fat|water|air|sand|It is full of fat.
Q What happens to the hump when the camel has no food?|It becomes small and floppy.|It grows bigger.|It turns white.|It fills with water.|The camel's body uses up the fat.
Q How much can a thirsty camel drink in about ten minutes?|a hundred litres|ten litres|one litre|a thousand litres|A thirsty camel can swallow a hundred litres.
Q What stops a camel sinking into the sand?|its wide feet|its long legs|its eyelashes|its hump|Its wide feet do not sink into soft sand.
Q Why are camels called ships of the desert?|They carry people and goods across a sea of sand.|They can swim.|They live near the sea.|They are made of wood.|A ship carries things across water, and a camel carries things across sand.
Q Why does the writer mention a windscreen wiper?|to explain how the third eyelid works|because camels ride in cars|because it rains in the desert|to tell us how fast it moves|The third eyelid sweeps the sand away, just as a wiper sweeps away rain.
Q Which mistake does the writer correct?|that the hump holds water|that camels eat grass|that camels are tall|that deserts are dry|The first two sentences put this mistake right.
Q What does makes up for lost time mean here?|It drinks a great deal at once.|It walks more quickly.|It looks at a clock.|It sleeps for longer.|After days without water, it drinks as much as it needs in one go.
# 2|A Message Nobody Can See|instructions
Spies have used invisible ink for hundreds of years. You can make some in your kitchen.
You will need half a lemon, a few drops of water, a cotton bud and a sheet of white paper. Ask a grown-up to help you with the last part.
Squeeze the lemon into a cup and stir in the water. Dip the cotton bud into the juice and write your message on the paper. Use plenty of juice, but do not soak the paper. Leave it to dry. The writing will disappear completely.
To read the message, the grown-up should hold the paper near a warm light bulb or iron it gently. Slowly, brown letters will appear.
Why does it work? Lemon juice burns at a lower temperature than paper. When it is warmed, the juice turns brown before the paper does.
A clever spy writes an ordinary letter in pencil on top, so that nobody thinks of looking for another one.
Q Which fruit do you need?|a lemon|an orange|an apple|a lime|You will need half a lemon.
Q What do you write with?|a cotton bud|a pencil|a pen|your finger|Dip the cotton bud into the juice.
Q What must you do before the writing disappears?|leave it to dry|warm it|soak it|fold it|Leave it to dry. The writing will disappear completely.
Q What colour are the letters when they appear?|brown|yellow|black|white|Slowly, brown letters will appear.
Q Why should a grown-up help with the last part?|It uses heat, which could burn you.|It is boring.|It needs a long arm.|The message is a secret.|A hot bulb or an iron can be dangerous.
Q Why does the juice turn brown first?|It burns at a lower temperature than paper.|It is thicker than paper.|It is older than paper.|It is made of pencil.|The text explains this in the fifth paragraph.
Q Why does a clever spy write an ordinary letter on top?|so that nobody suspects a secret message|to save paper|to practise handwriting|because the ink is weak|A blank page would look strange, but an ordinary letter would not.
Q Why is the title a good one?|It makes the reader curious.|It tells you every step.|It is the name of a spy.|It rhymes.|A message that nobody can see sounds like a puzzle.
# 2|The Secret Ingredient|story
Everybody in Fig Street wanted to know what made Mrs Amari's biscuits so good.
"Is it honey?" asked the postman.
"No," said Mrs Amari.
"Is it cinnamon?" asked the doctor.
"There is cinnamon," said Mrs Amari, "but that is not the secret."
Nadia, who was eight, decided to find out properly. Every Saturday for a month she sat on a stool in the corner of the kitchen with a notebook. She wrote down the flour and the butter, the cinnamon and the pinch of salt. She wrote down that Mrs Amari sang to the dough. At home she did everything in exactly the same way, even the singing. Her biscuits were nice. They were not Mrs Amari's.
"I give up," she said. "What is it?"
Mrs Amari smiled. "How long did you wait before you put them in the oven?"
"I didn't wait."
"Ah," said Mrs Amari. "I leave the dough all night. The secret ingredient is time, and nobody ever writes it down."
Q Who asked whether it was honey?|the postman|the doctor|Nadia|Mrs Amari|Is it honey? asked the postman.
Q How long did Nadia watch Mrs Amari?|every Saturday for a month|one morning|a whole year|every day for a week|Every Saturday for a month she sat on a stool in the corner.
Q What did Mrs Amari do to the dough?|sang to it|shouted at it|painted it|froze it|Nadia wrote down that Mrs Amari sang to the dough.
Q What was the secret ingredient?|time|honey|cinnamon|salt|Mrs Amari left the dough all night.
Q Why were Nadia's biscuits not as good?|She baked them straight away.|She forgot the butter.|She did not sing.|She used too much salt.|She had not waited before putting them in the oven.
Q How did Nadia try to solve the puzzle?|by watching carefully and taking notes|by guessing|by asking the postman|by stealing a recipe|She sat with a notebook and wrote everything down.
Q Why had nobody noticed the secret?|You cannot see waiting.|Mrs Amari lied about it.|It was written on the door.|Nobody liked the biscuits.|Waiting is not something that you put in a bowl, so people forget about it.
Q Which saying fits the story best?|Good things take time.|Too many cooks spoil the broth.|Look before you leap.|Finders keepers.|The biscuits were better because she was patient.
# 2|The Great Octopus Escape|true story
Inky the octopus lived in an aquarium in New Zealand. He had been rescued from a crayfish pot, with some of his arms damaged, and the staff had looked after him until he was well. He was clever, and he was curious.
One night in 2016, somebody left the lid of his tank open by a tiny gap. That was enough. An octopus has no bones, so it can squeeze through a very small space.
The next morning the tank was empty. The staff followed a wet trail across the floor. It led to a drain. The pipe was fifty metres long, and it ran straight down to the sea.
Inky was never seen again. He had left another octopus, Blotchy, behind in the tank.
The manager did not believe that Inky had been unhappy. He thought that Inky was simply a curious boy who wanted to know what was happening outside.
Q In which country did Inky live?|New Zealand|Australia|Scotland|Japan|Inky lived in an aquarium in New Zealand.
Q How long was the pipe?|fifty metres|five metres|fifteen metres|a hundred metres|The pipe was fifty metres long.
Q What clue did Inky leave behind?|a wet trail|a note|an arm|some ink|The staff followed a wet trail across the floor.
Q Who was Blotchy?|another octopus|the manager|a crayfish|a diver|He had left another octopus, Blotchy, behind.
Q Why can an octopus squeeze through a tiny gap?|It has no bones.|It is always small.|It is very strong.|It has eight arms.|Bones cannot be squashed, but a soft body can.
Q Why did the manager think that Inky left?|He was curious.|He was hungry.|He was unhappy.|He was afraid of Blotchy.|The manager thought that Inky was simply a curious boy.
Q Why does the writer say, That was enough?|to show how small a gap Inky needed|to show that the lid was heavy|to end the story|to show that the staff were tired|The gap was tiny, but Inky did not need more.
Q How do the staff seem to feel about Inky?|fond of him|angry with him|frightened of him|glad that he has gone|They had nursed him, and the manager speaks about him warmly.
# 2|The Goalkeeper|story
Nobody chose Bea to be in goal. She was simply the last one to say, "Not me."
For the first half she had nothing to do except count seagulls. She counted nineteen. At half-time the score was nil-nil and her hands were blue.
In the second half the other team woke up. A tall girl with a red ribbon ran straight through the defence. There was nobody between her and Bea. Her boot swung back.
Bea did not think. She threw herself sideways, and something hit her hard in the stomach. When she opened her eyes she was lying in the mud with the ball in her arms.
There was a second of silence, and then a roar that sent all nineteen seagulls into the air.
Next week, the coach picked up his clipboard. "Who wants to be in goal?"
"Me," said Bea, before anyone else could breathe.
Q How many seagulls did Bea count?|nineteen|nine|ninety|eleven|She counted nineteen.
Q What was the score at half-time?|nil-nil|one-nil|two-one|three-all|At half-time the score was nil-nil.
Q What was the tall girl wearing?|a red ribbon|blue gloves|a red hat|a yellow shirt|A tall girl with a red ribbon ran through the defence.
Q Where did the ball hit Bea?|in the stomach|on the head|on the foot|in the back|Something hit her hard in the stomach.
Q Why were Bea's hands blue?|She was cold from standing still.|She had been painting.|She was wearing gloves.|She was frightened.|She had nothing to do in the first half, so she did not warm up.
Q What does the other team woke up mean?|They started to play much better.|They had been asleep.|They arrived late.|They went home.|It is a way of saying that they began to try hard.
Q What sent the seagulls into the air?|the noise of the crowd|the ball|the coach|the rain|There was a roar that sent all nineteen seagulls into the air.
Q How has Bea changed by the end?|She now wants to be in goal.|She has given up football.|She wants to be the coach.|She is afraid of the ball.|At first she did not want the job. At the end she is the first to say, Me.
# 3|The Great Stink|history
In the summer of 1858, London smelled so terrible that people gave it a name: the Great Stink.
At that time nearly everything that two and a half million people flushed or threw away ended up in the River Thames. It had not rained for weeks. The river was brown and thick, and in the hot sun it began to cook. In the Houses of Parliament, which stand beside the river, the curtains were soaked in chemicals to hide the smell. It did not help. Some members of Parliament ran out of the room with handkerchiefs over their noses.
The smell was not the worst of it. People drank water from the river, and thousands were dying of a disease called cholera.
Now that the lawmakers could smell the problem for themselves, they acted quickly. They asked an engineer called Joseph Bazalgette to build new sewers. His workers laid more than a thousand miles of brick tunnels beneath the streets. He made the main pipes far wider than they needed to be at the time, in case the city should grow.
It did grow, and his sewers are still in use today.
Q What was the Great Stink?|a terrible smell in London|a disease|a kind of factory|a storm|London smelled so terrible that people gave it a name.
Q In which season did it happen?|summer|winter|spring|autumn|In the summer of 1858.
Q What was put on the curtains in Parliament?|chemicals|perfume|river water|soap|The curtains were soaked in chemicals to hide the smell.
Q What was the job of Joseph Bazalgette?|engineer|doctor|lawmaker|builder of ships|They asked an engineer called Joseph Bazalgette.
Q Why did the lawmakers act quickly in 1858?|They could smell the problem themselves.|The queen ordered them to.|They wanted to be famous.|The river had dried up.|Their building stands beside the river, so they could not ignore it.
Q Why was the weather important to the story?|Heat and no rain made the river smell worse.|Snow blocked the sewers.|Wind blew the smell away.|Rain flooded the streets.|It had not rained for weeks and the hot sun made it worse.
Q Why was it wise to make the pipes so wide?|The city grew much bigger.|Wide pipes were cheaper.|The tunnels looked better.|It took less time.|Because he planned ahead, the sewers could cope with many more people.
Q Which word best describes Bazalgette?|far-sighted|careless|selfish|hasty|He thought about what the city would need in the future.
# 3|The Library Mouse|story
Pip was born between a dictionary and a book about bridges. His brothers and sisters thought that books were for eating. Pip had nibbled the corner of a page once, and had stopped, because the word he was about to swallow was "adventure", and he wanted to know what it meant.
He looked it up in the dictionary. It took him all night, because he had to walk along each line.
After that he could not stop. He read about knights by the light of the exit sign. He read about whales. He learned the names of all the clouds.
One wet evening the librarian, Mr Osei, put his head in his hands. A page had come loose from the oldest book in the building, and the wind from the door had blown it away. He searched until midnight and went home with his shoulders drooping.
In the morning he found the page lying neatly on his desk. In the dust beside it, in letters no taller than a grain of rice, somebody had written: PAGE 212. IT WAS BEHIND THE RADIATOR.
Mr Osei read it three times. Then he fetched the smallest chair from the doll's house in the children's corner, and set it next to the dictionary.
Q Where was Pip born?|between two books|behind the radiator|in a doll's house|under the desk|He was born between a dictionary and a book about bridges.
Q Which word made Pip stop eating?|adventure|dictionary|bridge|knight|The word he was about to swallow was adventure.
Q How did Pip see to read at night?|by the light of the exit sign|by candlelight|by moonlight|by torchlight|He read about knights by the light of the exit sign.
Q Where had the lost page gone?|behind the radiator|under the door|into the bin|inside the dictionary|The message in the dust says so.
Q Why did it take Pip all night to look up one word?|He is tiny and had to walk along the lines.|The dictionary was locked.|He could not read.|He kept falling asleep.|For a mouse, a page is a long walk.
Q What does his shoulders drooping tell us about Mr Osei?|He was sad and tired.|He was old.|He was carrying books.|He was cold.|We let our shoulders drop when we feel defeated.
Q Why did Mr Osei put a tiny chair beside the dictionary?|to thank his secret helper|to tidy the children's corner|to catch the mouse|to hold the book open|He had worked out that somebody very small had helped him.
Q How is Pip different from his brothers and sisters?|He wants to read books, not eat them.|He is bigger than they are.|He lives somewhere else.|He is afraid of people.|They thought that books were for eating.
# 3|The Race to the South Pole|history
In 1911, two teams of explorers set out across Antarctica. Each wanted to be the first people ever to stand at the South Pole.
The Norwegian team was led by Roald Amundsen. He had learned from the people of the Arctic. His men wore loose clothes made of fur, travelled on skis and used teams of dogs to pull their sledges. He had placed stores of food along the route and marked them with rows of flags, so that they could be found even in fog.
The British team was led by Captain Robert Scott. He took ponies and motor sledges as well as dogs. The motor sledges broke down and the ponies sank into the snow. In the end, his men pulled the heavy sledges themselves.
Amundsen reached the Pole on 14 December 1911. Scott and four companions arrived five weeks later and found a Norwegian tent already there. "This is an awful place," Scott wrote in his diary. None of the five men survived the journey home. The last three died in a blizzard, eleven miles from their next store of food.
Today the research station at the Pole is named after both men.
Q Which country did Amundsen come from?|Norway|Britain|Antarctica|Iceland|The Norwegian team was led by Roald Amundsen.
Q How did Amundsen mark his stores of food?|with rows of flags|with bonfires|with tents|with ponies|He marked them with rows of flags so that they could be found in fog.
Q What happened to Scott's motor sledges?|They broke down.|They won the race.|They were stolen.|They were too fast.|The motor sledges broke down and the ponies sank.
Q What did Scott find at the Pole?|a Norwegian tent|a flagpole|a store of food|a sledge|He found a Norwegian tent already there.
Q Why was it wise to learn from people of the Arctic?|They knew how to live in great cold.|They had been to the South Pole.|They owned motor sledges.|They spoke Norwegian.|They had been living in ice and snow for a very long time.
Q Why were Scott's men so tired?|They had to pull the sledges themselves.|They had run too fast.|They had no clothes.|They walked at night.|Their machines and ponies had failed.
Q Why is it so sad that they were eleven miles from food?|They had nearly reached safety.|They had only just started.|They did not know the way.|It was the wrong food.|After hundreds of miles, they were very close to being saved.
Q Why might the station be named after both men?|to honour the courage of each team|because they were brothers|because they built it|because both came first|Only one could be first, but both showed great bravery.
# 3|Tidewater|poem
We built a castle, tall and wide,
With seven shells on every side,
A moat, a bridge, a flag of weed,
And everything a king could need.
/
The tide was half a mile away.
"It will not come this far today,"
We told each other, digging deep.
It came as softly as a sheep.
/
It licked the wall. It filled the moat.
It set the little bridge afloat.
And when it left, the sand was bare,
As though no king had once been there.
/
But I had saved a single shell,
And in my pocket, I can tell
You this: I hear, on winter nights,
The seagulls and the castle fights.
Q How many shells were on each side of the castle?|seven|four|ten|one|With seven shells on every side.
Q What was the flag made of?|seaweed|paper|cloth|a shell|A flag of weed means seaweed.
Q How far away was the tide at first?|half a mile|two miles|seven steps|a few inches|The tide was half a mile away.
Q What did the child keep?|a shell|the flag|some sand|the bridge|But I had saved a single shell.
Q What does as softly as a sheep tell us about the tide?|It crept in quietly.|It was white and woolly.|It crashed in loudly.|It smelled of grass.|The children did not notice it coming.
Q What does It licked the wall mean?|Small waves touched the castle.|A dog had arrived.|The wall tasted salty.|The children were hungry.|The poet makes the sea sound like a gentle animal.
Q Why does the child listen to the shell in winter?|It brings back memories of the beach.|It tells the time.|It is a telephone.|It keeps the cold away.|The sound reminds the child of the seagulls and the castle.
Q How does the mood change in the last verse?|from loss to happy memory|from joy to anger|from calm to fear|from sleepy to noisy|The castle has gone, but it lives on in the child's mind.
# 3|Stronger Than Steel|information
Look closely at a spider's web on a frosty morning. Each thread is about thirty times thinner than a hair from your head. Yet if you could make a rope of spider silk as heavy as a rope of steel, the silk rope would be stronger.
Spiders make several kinds of silk, each for a different job. Dragline silk is the strongest. The spider uses it for the frame of the web, and as a safety rope when it drops from the ceiling. Capture silk is stretchy and sticky, so a fly that crashes into the web bounces but does not break free. A third kind is used for wrapping up food, and a fourth for making soft bags to keep eggs safe.
The silk starts as a liquid inside the spider's body. As the spider pulls it out, it turns into a solid thread.
A web does not last long. Dust and wind spoil it, so many garden spiders build a new one every night. They waste nothing. Before they start, they eat the old one.
Scientists would love to make silk like this for bandages, ropes and even bulletproof vests. So far, the spider still does it best.
Q How thin is a thread of spider silk?|about thirty times thinner than a hair|as thick as a hair|twice as thin as string|as thin as a rope|Each thread is about thirty times thinner than a hair.
Q Which silk does the spider use as a safety rope?|dragline silk|capture silk|wrapping silk|egg silk|Dragline silk is the strongest and is used when it drops from the ceiling.
Q What is the silk like inside the spider's body?|a liquid|a solid|a gas|a powder|The silk starts as a liquid.
Q How often do many garden spiders build a web?|every night|once a year|every week|only once|Many garden spiders build a new one every night.
Q Why must capture silk be stretchy?|so that flies do not break it|so that it looks pretty|so that rain runs off it|so that the spider can swing|The web bends when a fly hits it, instead of snapping.
Q Why do spiders eat their old webs?|so that nothing is wasted|because they are bored|to hide from birds|because flies like them|The material is used again to make new silk.
Q What does the writer mean by the spider still does it best?|People have not yet made silk as good.|Spiders are proud.|Scientists have stopped trying.|Spiders make vests.|So far, scientists have not matched it.
Q What is the main purpose of the second paragraph?|to describe different kinds of silk|to frighten the reader|to explain how flies fly|to say where spiders live|It lists each kind of silk and what it is for.
# 3|The Cloud Shepherd|story
High on Cold Mountain lived an old woman whose job was to look after the clouds. Every morning she whistled them out of the valley, where they had been sleeping, and drove them across the sky. She knew them all by name.
One summer a small grey cloud called Smudge refused to go. While the big white clouds sailed out to sea, Smudge hung about behind the chimney and sulked.
"I am not big enough to bring rain," said Smudge. "I am not white enough to look pretty. What use am I?"
The old woman did not argue. She pointed with her stick. Far below, in a stony field, a boy was digging. The Sun beat down on his neck. He stopped to wipe his face, and looked up, and there was nothing to look at but blue.
"Go and stand there," said the old woman. "Do nothing. Just stand."
Smudge drifted down and stood. A patch of shade, exactly the size of a boy, slid over the field. The boy put down his spade. He closed his eyes, and smiled.
Smudge stayed until evening, moving when he moved. After that there was no more sulking on Cold Mountain, or not from Smudge, at any rate.
Q What was the old woman's job?|looking after the clouds|digging the field|looking after sheep|sweeping the chimney|Her job was to look after the clouds.
Q What was the small cloud called?|Smudge|Cold|Grey|Misty|A small grey cloud called Smudge refused to go.
Q What was the boy doing in the field?|digging|sleeping|flying a kite|herding sheep|In a stony field, a boy was digging.
Q What did Smudge give the boy?|shade|rain|snow|water to drink|A patch of shade slid over the field.
Q Why was Smudge unhappy at first?|Smudge felt useless.|Smudge was lonely at sea.|Smudge was afraid of the boy.|Smudge had lost its name.|The cloud asks, What use am I?
Q Why did the old woman not argue?|She wanted Smudge to find out for itself.|She was too angry.|She agreed with Smudge.|She had not heard.|Instead of arguing, she showed Smudge somebody who needed help.
Q How can you tell that the boy was glad of the shade?|He closed his eyes and smiled.|He waved at the cloud.|He ran home.|He began to sing.|His face shows how he felt.
Q What does the story suggest about being useful?|Even small things can help somebody.|Only big things matter.|You must work very hard.|It is better to be pretty.|A little shade was exactly what the boy needed.
# 3|The Clockmaker's Apprentice|story
On her first day, Tilda expected to be given a clock to mend. Instead Mr Brandt gave her a broom.
"Sweep," he said, "and listen."
There were two hundred clocks in the shop, and not one of them agreed. Tilda swept for a week. She swept for a month. She began to notice that the tall clock by the door had a slight cough before it struck. The brass ship's clock ran fast on wet days. The cuckoo was a quarter of a second late, as if it had been dozing.
One night she woke with a start. Something was wrong. The room above the shop, where she slept, was full of the usual ticking, but there was a hole in it, like a missing tooth.
She ran downstairs in her nightgown. In the corner, behind the others, a small silver watch had stopped. She wound it, and held it to her ear, and it began again.
Mr Brandt was standing on the stairs with a candle. "It belongs to the doctor," he said. "He would have been late for every patient tomorrow." He looked at her for a long moment. "Any fool can use a screwdriver. Tomorrow you may put down the broom."
Q What was Tilda given on her first day?|a broom|a clock|a screwdriver|a candle|Instead Mr Brandt gave her a broom.
Q How many clocks were in the shop?|two hundred|twenty|one hundred|two thousand|There were two hundred clocks in the shop.
Q What happened to the ship's clock on wet days?|It ran fast.|It stopped.|It ran slow.|It coughed.|The brass ship's clock ran fast on wet days.
Q Who owned the silver watch?|the doctor|Mr Brandt|Tilda|a sailor|It belongs to the doctor, said Mr Brandt.
Q What was the hole in the ticking?|One of the clocks had gone silent.|There was a gap in the wall.|All the clocks had stopped.|A mouse was chewing.|One sound was missing, just as a missing tooth leaves a gap.
Q Why had Mr Brandt given her a broom?|to give her time to learn how to listen|because the shop was very dirty|because he did not like her|because there were no clocks to mend|He told her to sweep and listen.
Q What does the writer mean by saying that the cuckoo had been dozing?|It was slightly late.|It was a real bird.|It had fallen off the wall.|It made a snoring noise.|The writer treats the clock like a sleepy person.
Q What does Mr Brandt mean by Any fool can use a screwdriver?|Listening well is the harder skill.|Tilda is a fool.|Screwdrivers are dangerous.|Clocks are easy to break.|Tools are easy to learn, but paying close attention is not.
# 3|Ada and the Machine That Was Never Built|biography
Ada Lovelace was born in London in 1815. Her father was Lord Byron, a famous poet, but he left when she was a baby and she never knew him. Her mother was afraid that Ada would grow up as wild as her father, so she filled the girl's days with mathematics.
It did not stop Ada from dreaming. When she was twelve she decided to build a pair of wings. She studied birds, chose her materials and planned to write a book called Flyology.
At seventeen, Ada met an inventor called Charles Babbage. He was designing an enormous calculating machine, driven by steam and worked by cards with holes in them. Most people thought it was only a clever way to do sums.
Ada saw further. In 1843 she wrote a set of notes about the machine. She explained, step by step, how it could be told to work out a difficult list of numbers. Many people call this the first computer program. She also guessed that such a machine might one day do more than arithmetic. It might even compose music.
The machine was never finished. A hundred years later, when the first computers were built, people read Ada's notes and were astonished.
Q Who was Ada's father?|a poet|an inventor|a musician|a scientist|Her father was Lord Byron, a famous poet.
Q What did Ada plan to build when she was twelve?|a pair of wings|a steam engine|a computer|a piano|When she was twelve she decided to build a pair of wings.
Q How was Babbage's machine to be given its instructions?|by cards with holes in them|by pressing buttons|by speaking to it|by pulling strings|It was worked by cards with holes in them.
Q In which year did Ada write her notes?|1843|1815|1943|1743|In 1843 she wrote a set of notes about the machine.
Q Why did Ada's mother make her study mathematics?|to stop her growing up wild|because Ada asked her to|so that she could build wings|because poets need it|She was afraid that Ada would be as wild as her father.
Q What does Ada saw further mean?|She understood what the machine might become.|She had very good eyesight.|She stood on a hill.|She travelled abroad.|Others saw only a way to do sums, but Ada imagined much more.
Q Why were people astonished a hundred years later?|Ada had described computers before they existed.|Ada had written about music.|The notes were in code.|The machine had been finished.|She had understood the idea of a program long before there was a computer.
Q Which two sides of Ada does the text show?|careful thinking and imagination|anger and kindness|fear and laziness|pride and jealousy|She worked step by step, but she also dreamed of flying and of music.
# 3|The Chess Game|story
Every Thursday after school, Idris played chess with Mr Novak at number twelve. Mr Novak was eighty-one. He played slowly, with one finger resting on each piece before he moved it, as though he were asking its permission.
Idris had lost forty-three games in a row. He kept a list.
"Why don't you just let me win once?" he asked.
"That," said Mr Novak, "would be stealing."
On the forty-fourth Thursday, Idris saw it. It was four moves away, and it began with giving up his queen. His heart banged. He checked it twice. Then he slid the queen forward and took his finger off.
Mr Novak looked at the board for a very long time. The kettle boiled and clicked itself off. He moved his knight. Idris moved his castle. Two more moves, and it was finished.
Slowly, the old man laid down his king. Then he stood up, went to the cupboard and brought out a small box. Inside was a wooden king with a chip in its crown.
"My grandfather gave me this on the day that I first beat him," he said. "It took me fifty-one games. You are quicker than I was."
Q On which day did they play chess?|Thursday|Tuesday|Saturday|Monday|Every Thursday after school.
Q How many games had Idris lost in a row?|forty-three|forty-four|fifty-one|eighty-one|Idris had lost forty-three games in a row.
Q Which piece did Idris give up?|the queen|the king|the knight|the castle|It began with giving up his queen.
Q What was wrong with the wooden king?|It had a chip in its crown.|It was made of metal.|It was painted green.|It had lost its base.|Inside was a wooden king with a chip in its crown.
Q What did Mr Novak think would be stealing?|letting Idris win on purpose|taking the queen|keeping the list|giving away the box|If he had lost on purpose, Idris would never have had a true win.
Q How do we know that Idris was excited?|His heart banged.|He shouted.|The kettle boiled.|He looked at the clock.|A banging heart is a sign of strong feeling.
Q Why did the old man lay down his king?|to show that he had lost|to clean it|to start a new game|because he was cross|In chess, laying down your king means that you give up the game.
Q Why did Mr Novak give Idris the wooden king?|to pass on a family tradition|to replace a lost piece|because it was broken|because he was moving house|His own grandfather had given it to him after his first win.
# 3|Runaway Tortoise Found at Station|news report
A tortoise who escaped from his garden in June has been found two miles away, waiting on platform three of Ashby railway station.
Station manager Priya Shah spotted the runaway at 7.15 on Tuesday morning. "At first I thought that somebody had left a helmet behind," she said. "Then it walked towards me."
The tortoise, whose name is Turbo, is fifty-six years old. He belongs to the Hill family, who had put up posters and searched every garden in their street. "We had almost given up hope," said Joe Hill, aged ten. "We were looking much too close to home. Everybody thinks that tortoises are slow, but he had seven weeks."
To reach the station, Turbo must have crossed a golf course, a stream and a car park. Nobody knows how he climbed the steps.
A vet who examined him said that he was in excellent health and had put on weight. Staff at the station cafe think that they may know why. Lettuce had been vanishing from their sandwiches since the end of July.
The Hills have now mended the hole in their fence. Turbo, they say, has been seen looking at it.
Q Where was the tortoise found?|on a platform|on a golf course|in a stream|in a sandwich|He was waiting on platform three.
Q What did the station manager think he was at first?|a helmet|a stone|a suitcase|a hat|At first I thought that somebody had left a helmet behind.
Q How old is Turbo?|fifty-six|ten|seven|sixty-five|The tortoise is fifty-six years old.
Q How long was he missing?|seven weeks|two days|one year|three months|Joe says that he had seven weeks.
Q What probably happened to the lettuce?|Turbo ate it.|The cafe ran out.|Joe took it.|It was left on the train.|Turbo had put on weight, and tortoises like lettuce.
Q Why is Turbo a funny name for a tortoise?|Turbo sounds fast, and tortoises are slow.|It is a girl's name.|It is a kind of train.|It is hard to spell.|The name is the opposite of what we expect.
Q What does the last sentence suggest?|Turbo may try to escape again.|Turbo wants to mend the fence.|Turbo is ill.|Turbo likes painting.|He has been looking at the place where the hole used to be.
Q Which part of the report is an opinion rather than a fact?|He must have been trying to catch a train.|He is fifty-six years old.|He was found on a Tuesday.|He belongs to the Hill family.|An opinion is what somebody thinks. It cannot be checked, and nobody in the report could know it.
# 3|The Carpet Seller|folk tale
In the great covered market there was a carpet seller who had one carpet that he would not sell. It hung at the back of the shop. It was deep blue, with silver birds.
A rich merchant offered ten gold coins for it. "It is not for sale," said the carpet seller. The merchant offered twenty, and then fifty. "I am sorry," said the carpet seller.
The merchant was used to getting his own way. He came back with a hundred gold coins and tipped them on to the counter, so that they rolled about and rang. Everybody in the street stopped to look.
"Very well," said the carpet seller. "But first you must turn it over."
The merchant turned it over. On the back, in the corner, was a crooked patch where the knots were loose and the birds had lost their shape.
"It is spoiled," he said.
"My daughter made that part," said the carpet seller, "when she was six years old and wanted to help me. Every time I look at it I see her small hands. Now she is grown and lives across the sea. Tell me, sir, how many coins should I take for that corner?"
The merchant gathered up his gold in silence. The next day he sent his own little son to the shop, to learn how to tie a knot.
Q What colour was the carpet?|blue|silver|gold|red|It was deep blue, with silver birds.
Q How many coins did the merchant offer in the end?|a hundred|ten|twenty|fifty|He came back with a hundred gold coins.
Q What was on the back of the carpet?|a crooked patch|a price|a name|a map|In the corner was a crooked patch where the knots were loose.
Q Who had made the crooked patch?|the carpet seller's daughter|the merchant's son|the carpet seller|the merchant|My daughter made that part, he said.
Q Why would he not sell the carpet?|It reminded him of his daughter.|It was not finished.|He wanted more money.|It belonged to somebody else.|Every time he looked at it he saw her small hands.
Q Why did the merchant tip the coins out so noisily?|to impress and tempt the carpet seller|because he was clumsy|to count them|to give them away|He wanted everyone to see how rich he was.
Q What did the merchant learn?|Some things matter more than money.|Old carpets are worthless.|He should have offered more.|Markets are too noisy.|He took back his gold without a word because he understood.
Q Why did he send his son to the shop?|so that he might have a memory like that too|so that the boy could steal the carpet|because the boy was naughty|to buy another carpet|He wanted something made by his own child's hands.
# 3|White Gold|information
Today you can buy a bag of salt for less than the price of a loaf of bread. For most of history it was one of the most precious things that people could own.
Before there were fridges, food went bad quickly. Meat and fish could be kept for months if they were packed in salt. An army could not march without it. A ship could not cross an ocean.
In the Sahara Desert, miners cut salt from the ground in slabs as big as doors. Long lines of camels, called caravans, carried the slabs for weeks across the sand to the city of Timbuktu. There, merchants exchanged them for gold.
Salt has left its mark on maps. In Italy there is an ancient road called the Via Salaria, which means the salt road. The name of the Austrian city of Salzburg means salt castle. In England, towns whose names end in wich, such as Nantwich and Droitwich, were often places where salt was made.
It has left its mark on our language too. If we say that somebody is the salt of the earth, we mean that they are thoroughly good and honest. If we take a story with a pinch of salt, we do not quite believe it.
Q What was salt used for before there were fridges?|keeping food from going bad|melting ice|making gold|feeding camels|Meat and fish could be kept for months in salt.
Q What was salt exchanged for in Timbuktu?|gold|camels|meat|doors|Merchants exchanged the slabs for gold.
Q What does the name Salzburg mean?|salt castle|salt road|white gold|salt mine|The name of the Austrian city means salt castle.
Q What is a caravan in this text?|a long line of camels|a house on wheels|a slab of salt|a kind of ship|Long lines of camels, called caravans.
Q Why is the title a good name for salt?|It is white and was very valuable.|It shines in the dark.|It is made of metal.|It was found in gold mines.|Gold is precious, and so was salt.
Q Why could a ship not cross an ocean without salt?|The sailors' food would have gone bad.|The ship would have sunk.|The sea would have frozen.|The sails needed it.|A long voyage needed meat and fish that would keep for months.
Q If you take a story with a pinch of salt, what do you do?|You doubt it a little.|You believe every word.|You tell it to a friend.|You find it boring.|The text says that we do not quite believe it.
Q How does the last paragraph add to the text?|It shows how salt has changed the words we use.|It explains how to cook.|It tells us where to buy salt.|It gives the price of gold.|It moves from maps to sayings.
# 3|What Was in the Attic|story
Mum said that the attic was full of junk. Freya thought that it was full of doors.
There was the trunk, for a start. When she lifted the lid it smelled of oranges and rain. Inside was a soldier's cap, a bundle of letters tied with a bootlace and a map with a hole burned in it.
"Whose were these?" she shouted down the ladder.
"Your great-great-uncle Walter's," Mum called back. "He never talked about it."
Freya sat under the dusty window and untied the bootlace. The letters were all the same. Each began "Dear Mother, I am quite well," and each ended "Do not worry." In between he wrote about a dog called Biscuit who had come to live in their trench, and a friend who could whistle like a blackbird, and how much he would like some plum jam.
She read eleven of them before she noticed the dates. They had been written on eleven days in a row, in a week when, her history book said, the guns had never stopped.
Freya folded the letters again, very carefully. Then she went down to the kitchen and asked whether there was any plum jam.
Q What did the trunk smell of?|oranges and rain|plums|dust and smoke|flowers|When she lifted the lid it smelled of oranges and rain.
Q What was tied with a bootlace?|a bundle of letters|a map|a cap|a dog|There was a bundle of letters tied with a bootlace.
Q Who was Biscuit?|a dog|a soldier|a blackbird|Walter's brother|A dog called Biscuit had come to live in their trench.
Q How many letters did Freya read before she noticed the dates?|eleven|seven|one|twenty|She read eleven of them before she noticed.
Q What does Freya mean by thinking that the attic was full of doors?|Each thing could lead to a story.|There were many cupboards.|The attic was draughty.|It was easy to get out.|She thinks that old things open up new worlds.
Q What did Walter leave out of his letters?|how dangerous it was|the name of the dog|what he would like to eat|the date|The guns never stopped that week, but he did not mention them.
Q Why did he tell his mother not to worry?|He wanted to protect her from the truth.|He was at home.|Nothing was happening.|He was angry with her.|He wrote only about cheerful things so that she would not be afraid.
Q Why did Freya ask for plum jam?|She felt close to Walter after reading his letters.|She had missed her lunch.|The attic had made her cold.|Mum had just made some.|It was what he had longed for.
# 3|Night Train|poem
Clickety, clackety, over the bridge,
The night train is climbing the back of the ridge.
Its windows are yellow, its whistle is thin,
And I wish I could tell who is sleeping within.
/
A king in disguise with his crown in a sack?
A sailor who swears he is never going back?
A baker with flour on the end of his nose?
A spy with a map in the heel of his hose?
/
Clackety, clickety, down to the plain,
It scatters the sheep and it rattles the rain.
A moment of thunder, a ribbon of light,
Then nothing at all but the breath of the night.
/
I lie with my eyes shut and listen for more.
The moon puts a silvery foot on the floor.
And somewhere, a hundred miles over the hill,
A child hears it coming, and lies very still.
Q What colour are the train's windows?|yellow|silver|red|white|Its windows are yellow, its whistle is thin.
Q Where might the spy have a map?|in the heel of his sock|in a sack|on his nose|under the bridge|Hose is an old word for socks or stockings.
Q What does the train do to the sheep?|scatters them|counts them|carries them|wakes them gently|It scatters the sheep.
Q Where is the speaker of the poem?|in bed|on the train|in a field|at the station|I lie with my eyes shut.
Q Why do the words clickety, clackety suit a train?|They sound like its wheels.|They rhyme with ridge.|They are the name of the train.|They are French words.|Words that copy a sound help us to hear it.
Q What is a ribbon of light?|the row of lit windows rushing past|a present|the moon|a bonfire|From far away, the bright windows look like one long strip.
Q What does The moon puts a silvery foot on the floor mean?|A patch of moonlight falls on the floor.|Somebody walks in.|The floor is made of silver.|The moon has fallen down.|The poet describes the moonlight as if the moon could step into the room.
Q What do the two children in the poem share?|They both listen to the train in the night.|They are both on the train.|They are brothers.|They are both afraid.|At the end, another child far away hears the same train.
# 3|The Cat's Eyes in the Road|history
One foggy night in Yorkshire in 1933, a man called Percy Shaw was driving home down a steep and twisting road. There were no street lamps. Suddenly two small points of light flashed at him out of the darkness.
It was a cat, sitting on a fence. Its eyes had caught the beam of his headlights and thrown it back. Percy saw that he was on the wrong side of the road, close to the edge of a long drop. The cat may have saved his life.
That, at least, is the story that he liked to tell. What is certain is that he went home and began to experiment. A cat's eyes shine because there is a layer like a mirror behind them. Percy put small glass beads with mirrors behind them into a rubber case, and set the case in the middle of the road. When a car drove over it, the rubber sank and wiped the glass clean, just as an eyelid does.
At first, few people were interested. Then came the Second World War, when street lamps were put out so that enemy aeroplanes could not see the towns. Drivers needed help, and quickly. Soon there were cat's eyes on roads all over Britain, and Percy Shaw became a rich man.
Q What was Percy Shaw doing when he saw the lights?|driving home|walking his cat|mending a road|flying an aeroplane|He was driving home down a steep and twisting road.
Q What made the two points of light?|a cat's eyes|two street lamps|another car|two stars|It was a cat, sitting on a fence.
Q What is behind a cat's eyes that makes them shine?|a layer like a mirror|a small lamp|a glass bead|rubber|There is a layer like a mirror behind them.
Q What cleans the glass in the road?|the rubber case|the rain|a workman|the headlights|When a car drove over it, the rubber sank and wiped the glass clean.
Q Why does the writer say, That, at least, is the story that he liked to tell?|It may not be completely true.|Percy could not remember it.|The cat told the story.|It is a fairy tale.|The writer is careful to separate what is certain from what is not.
Q Why did the war make the invention popular?|The street lamps had been switched off.|There were more cats.|Cars became faster.|Roads were being built.|In the dark, drivers needed another way to see the middle of the road.
Q What is compared to an eyelid?|the rubber wiping the glass|the fog on the road|the mirror|the headlight|An eyelid slides over an eye and cleans it.
Q What does this text show about inventors?|They notice things and then experiment.|They are always rich.|They work only at night.|They copy each other.|He saw something ordinary and asked how he could use it.
# 3|The Violin in the Rain|story
The violin was in the window of the second-hand shop, between a toaster and a stuffed owl. Lina passed it every day on her way home. The label said forty pounds.
She had been able to play once. Then there had been the long journey, and the two suitcases, and there had been no room in a suitcase for a violin.
In March she counted her money: six pounds and some pence. In April she had eleven. She walked Mrs Dean's dog. She sold her roller skates. When she had thirty-two pounds she went past the shop and the violin was gone.
It was raining. She stood and looked at the toaster and the owl until the glass was too wet to see through.
"I was hoping you'd come by," said a voice. The shopkeeper was holding the door open. "I took it out of the window because the damp is bad for it. And I put new strings on. It's no good to anyone if nobody plays it."
"I've only got thirty-two pounds," said Lina.
"Play me something," he said, "and we'll say thirty-two."
Her fingers were cold and they had forgotten a great deal. But they had not forgotten everything. Outside, one by one, people with umbrellas began to stop.
Q What was next to the violin in the window?|a toaster and a stuffed owl|two suitcases|a pair of roller skates|a dog|It was between a toaster and a stuffed owl.
Q How much did the label say that the violin cost?|forty pounds|thirty-two pounds|eleven pounds|six pounds|The label said forty pounds.
Q What did Lina sell?|her roller skates|her suitcase|her umbrella|her violin|She sold her roller skates.
Q Why had the violin been taken out of the window?|The damp was bad for it.|Somebody had bought it.|It was broken.|It was too expensive.|I took it out because the damp is bad for it.
Q What can we work out about Lina's past?|She had to leave her home and many of her things.|She had never seen a violin.|She used to own the shop.|She had always been rich.|The long journey and the two suitcases are clues.
Q How did Lina feel when she saw that the violin was gone?|heartbroken|relieved|amused|proud|She stood in the rain for a long time, looking at the window.
Q Why had the shopkeeper put on new strings?|He hoped that she would come and play it.|He wanted to charge more.|He played it himself.|The old ones were ugly.|He says that it is no good to anyone if nobody plays it.
Q What does the last sentence tell us?|Her playing was good enough to make people listen.|It had stopped raining.|The people were lost.|The shop was closing.|People stopped in the rain because they liked what they heard.
# 3|The Memory of an Elephant|information
A herd of elephants is led by the oldest female, who is called the matriarch. She is not always the biggest or the strongest. She is the one who remembers.
In a dry year, when rivers turn to dust, the matriarch may lead her family to a water hole that she last visited when she was young, dozens of years before. In one terrible drought in Tanzania, scientists noticed that the families with older leaders lost fewer calves. The older females had lived through a drought long ago, and they seemed to know where to go.
Elephants also remember one another. They can recognise the calls of about a hundred others. They talk in rumbles so low that we cannot hear them, and these sounds can travel for several kilometres.
When two members of a family meet after a long time apart, they spin round, flap their ears and trumpet with excitement. When they find the bones of a dead elephant, they grow quiet and touch them gently with their trunks. Nobody can be sure what they are thinking.
So the old saying that an elephant never forgets is not perfectly true. But it is truer than most sayings about animals.
Q What is the leader of an elephant herd called?|the matriarch|the bull|the calf|the queen|The oldest female is called the matriarch.
Q What is the matriarch especially good at?|remembering|fighting|running|sleeping|She is the one who remembers.
Q About how many other elephants can one recognise by their calls?|a hundred|ten|a thousand|five|They can recognise the calls of about a hundred others.
Q What do elephants do when they find elephant bones?|They touch them gently.|They run away.|They trumpet loudly.|They bury them in water.|They grow quiet and touch them gently with their trunks.
Q Why did families with older leaders lose fewer calves?|The leaders remembered where to find water.|The leaders were stronger.|They had more calves.|They lived near a river.|They had lived through a drought before.
Q Why can we not hear some elephant calls?|They are too low for our ears.|They are too quiet.|Elephants whisper.|They are made at night.|The rumbles are so low that we cannot hear them.
Q Why does the writer say that nobody can be sure what they are thinking?|to be honest about what we do not know|to make us laugh|because elephants do not think|because the scientists were lazy|A careful writer does not claim more than there is proof for.
Q What does the writer think of the old saying?|It is nearly true.|It is nonsense.|It is about mice.|It is rude.|The writer says it is not perfectly true, but truer than most.
`;
})(typeof window !== 'undefined' ? window : globalThis);
