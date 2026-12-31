/* Star Keeper: reading passages, part 2 of 3. Each one starts with "# level | title | kind", and classics also have the book, the author and the year.
   Lines beginning B set the scene. Lines beginning Q are questions: question | answer | three wrong answers | why. The first four are for the first visit.
   In a poem, a line with only / is a gap between verses. */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.read2 = `
# 3|The Island of Goats|story
When the storm had finished with them, there was no boat left, only planks. The twins sat on the beach and looked at the island. The island looked back, with about sixty pairs of yellow eyes.
"Goats," said Anwar.
"Goats mean water," said Asma. "They have to drink something."
They followed the goats up a path no wider than a shoe. It led to a crack in the rock where a thread of clear water ran down into a basin. They drank until their stomachs hurt.
The next day Anwar tried to catch a goat for its milk. By noon he had two bruises and a torn shirt. Asma sat on a stone and shared a handful of sweet grass with the smallest one. It took all afternoon. By sunset the kid was asleep in her lap, and its mother was standing beside her, quite still, waiting to be milked.
"How did you do that?" said Anwar.
"I didn't do anything," said Asma. "You were doing enough for both of us."
On the fifth morning a fishing boat saw their smoke. As they were rowed away, sixty goats lined up along the cliff. The smallest one bleated, just once, and Asma did not speak for a long time.
Q How did the twins come to be on the island?|Their boat was wrecked in a storm.|They swam there for fun.|They came to buy goats.|They were born there.|When the storm had finished with them, there was no boat left.
Q How did they find water?|They followed the goats.|They dug a well.|They collected rain.|They found a river on a map.|They followed the goats up a path.
Q What did Anwar get when he tried to catch a goat?|two bruises and a torn shirt|a jug of milk|a handful of grass|a broken arm|By noon he had two bruises and a torn shirt.
Q On which morning were they rescued?|the fifth|the second|the third|the tenth|On the fifth morning a fishing boat saw their smoke.
Q Why did Asma's way work better?|She was patient and gentle.|She was faster.|She had a rope.|She shouted.|She let the goats come to her.
Q What does Asma mean by You were doing enough for both of us?|Anwar was making too much fuss.|Anwar had done all the milking.|She was thanking him.|She was too tired to help.|She is teasing him about all his chasing.
Q What is meant by a thread of clear water?|a very thin stream|a piece of string|a deep pool|a waterfall|The water is compared to thread because it is so narrow.
Q Why did Asma not speak for a long time?|She was sad to leave the little goat.|She was angry with her brother.|She was seasick.|She was asleep.|The kid called to her, and she had grown fond of it.
# 3|How Not to Be Eaten|information
In the wild, the first rule is simple: do not be lunch. Animals have found some surprising ways to keep it.
Some hide. A stick insect looks so much like a twig that it even sways gently, as if there were a breeze. An Arctic hare is white in winter and brown in summer.
Some give a warning. Wasps are striped in yellow and black, and tiny poison dart frogs are as bright as sweets. Their colours say: I taste horrible, so do not try.
Some cheat. The hoverfly has yellow and black stripes too, but it has no sting. It is a harmless fly in a wasp's coat, and most birds leave it alone to be on the safe side.
Some put on a show. When an opossum is attacked, it falls over with its tongue hanging out and gives off a smell like something that died last week. Few hunters want to eat that. When the danger has gone, it gets up and trots away.
Perhaps the strangest trick belongs to the lizard. If a bird grabs it by the tail, the tail snaps off and goes on wriggling. The bird is left holding a jumping piece of tail, while the lizard, a little shorter than before, is already under a rock.
Q What does a stick insect look like?|a twig|a leaf|a wasp|a frog|It looks so much like a twig that it even sways.
Q What colour is an Arctic hare in winter?|white|brown|yellow|black|It is white in winter and brown in summer.
Q What does the opossum do when it is attacked?|It pretends to be dead.|It stings.|It drops its tail.|It changes colour.|It falls over with its tongue hanging out.
Q What does a lizard's tail do after it snaps off?|It goes on wriggling.|It turns into a lizard.|It changes colour.|It smells bad.|The tail snaps off and goes on wriggling.
Q Why do birds leave hoverflies alone?|They mistake them for wasps.|They cannot see them.|Hoverflies sting them.|Hoverflies taste of sweets.|The hoverfly is wearing a wasp's coat, but it is harmless.
Q Why is it useful for a poison dart frog to be so bright?|It warns hunters not to eat it.|It helps it to hide.|It keeps it warm.|It attracts wasps.|The colours say, I taste horrible.
Q Why does the wriggling tail help the lizard?|It holds the bird's attention while the lizard escapes.|It frightens the lizard.|It grows into a new lizard.|It hits the bird.|The bird is busy with the tail, and the lizard is already under a rock.
Q How is most of this text organised?|Each paragraph describes a different kind of trick.|It tells one story in order.|It lists animals from A to Z.|It gives two sides of an argument.|Hide, warn, cheat and put on a show each have a paragraph.
# 3|The Girl Who Dug Up a Monster|biography
Mary Anning was born in 1799 in Lyme Regis, a small town beside the sea in Dorset. Her family was poor. To earn a little extra money, her father took the children to the beach to look for fossils, which visitors liked to buy. Nobody knew exactly what the strange stone shapes were. People called them snake stones and devil's fingers.
In 1811, when Mary was twelve, her brother saw a huge skull staring out of the cliff. It had long jaws, sharp teeth and an eye as big as a saucer. Mary went back again and again, with a hammer and a basket. Little by little, she uncovered the rest of the animal. It was more than five metres long.
Some people thought that it was a crocodile. Others said that it was a monster. It was an ichthyosaur, a reptile that swam in the sea at the time of the dinosaurs.
Mary spent her whole life searching the cliffs. It was dangerous work. The best time to go was after a storm, when the rocks had just fallen, and more were ready to follow. Once, a landslide killed her little dog, Tray, who was sitting beside her.
She had hardly been to school, but she taught herself to read science books, and she knew more about fossils than many professors. They bought her discoveries, and often forgot to mention her name.
Today her finds are in museums, and her name is beside them.
Q Why did the family collect fossils?|to sell them to visitors|to build a wall|to give to a school|to play with them|They wanted to earn a little extra money.
Q Who first saw the skull?|Mary's brother|Mary|Mary's father|a professor|Her brother saw a huge skull staring out of the cliff.
Q What kind of animal was it?|a sea reptile|a crocodile|a dinosaur that walked on land|a whale|It was an ichthyosaur, a reptile that swam in the sea.
Q Who was Tray?|a dog|a brother|a visitor|a professor|A landslide killed her little dog, Tray.
Q Why was the best time to search also the most dangerous?|Freshly broken cliffs could fall again.|The sea was too cold.|It was always dark.|There were animals on the beach.|After a storm the rocks had just fallen, and more were ready to follow.
Q What does Mary's digging again and again tell us about her?|She was patient and determined.|She was forgetful.|She was lonely.|She was in a hurry.|She uncovered the huge animal little by little.
Q What was unfair about the way that the professors treated her?|They used her work without giving her credit.|They broke her fossils.|They stopped her from digging.|They would not pay her.|They bought her discoveries, and often forgot to mention her name.
Q Why is the last sentence a happy ending?|She is now given the honour that she deserved.|The museums are free.|The animal has been mended.|She became a professor.|Her name used to be left out, and now it is beside her finds.
# 4|The Giant's Causeway|legend and science
On the north coast of Ireland, about forty thousand stone columns march down into the sea. Most of them have six sides, and they fit together as neatly as the cells in a honeycomb. It is hard to believe that nobody built them.
For centuries, people said that somebody had. They told of Finn McCool, an Irish giant who quarrelled with a Scottish giant called Benandonner. Finn tore up the cliffs and laid a road across the sea so that they could meet and fight. But when he saw how enormous Benandonner was, he ran home in terror.
His wife, Oonagh, was cleverer than either of them. She dressed Finn in a nightgown and bonnet and tucked him into a cradle. When Benandonner came hammering at the door, she put a finger to her lips. "Hush," she said. "You will wake the baby."
Benandonner looked at the size of the baby. He thought about the size of its father. Then he fled back to Scotland, smashing the road behind him.
Geologists tell it differently. About sixty million years ago, melted rock poured out of cracks in the ground. As it cooled it shrank, and as it shrank it split, just as mud does in a dry summer, into thousands of tall columns.
Both stories explain the same stones. Only one of them has a baby with a beard.
Q How many columns are there?|about forty thousand|about sixty million|about six|about four hundred|About forty thousand stone columns march down into the sea.
Q Why did Finn build the road?|so that he could fight Benandonner|so that he could visit his wife|to help sailors|to win a bet|He laid a road across the sea so that they could meet and fight.
Q What did Oonagh pretend that Finn was?|a baby|a servant|a guest|a statue|She dressed him in a nightgown and tucked him into a cradle.
Q What made the rock split into columns?|It shrank as it cooled.|The sea wore it away.|A giant broke it.|It was hit by lightning.|As it cooled it shrank, and as it shrank it split.
Q Why did Benandonner run away?|He imagined how big the father must be.|He was afraid of babies.|The baby was crying.|Oonagh shouted at him.|If the baby was that big, he did not want to meet its father.
Q Why does the writer say that the columns march?|to make them seem like rows of soldiers|because they move|because there was a war|because it is a month|Rows of straight columns look like soldiers going down to the sea.
Q Which word best describes Oonagh?|quick-witted|cowardly|boastful|quarrelsome|She thought of a clever plan in a hurry.
Q What is the purpose of the last sentence?|to end with a joke|to give a new fact|to explain volcanoes|to warn the reader|It reminds us of the picture of Finn in the cradle.
# 4|What For?|biography
At seven minutes past seven on the morning of 6 August 1926, a twenty-year-old American called Gertrude Ederle walked into the sea on the coast of France. She was covered in grease to keep out the cold. She wore a red bathing cap and a pair of goggles sealed with candle wax. She was going to swim to England.
Five men had done it before her. No woman ever had. A newspaper that morning said that women must admit that they would always be weaker than men at sport.
At first the sea was calm. By the afternoon a storm was blowing. Waves slapped her in the face and the tide dragged her sideways, so that a journey of twenty-one miles became one of thirty-five. In the boat beside her, her trainer grew frightened. "You must come out!" he shouted.
Gertrude lifted her head. "What for?" she said.
That night, people lit bonfires on the beach at Kingsdown in Kent to guide her in. She had been in the water for more than fourteen hours. She had beaten the fastest man by about two hours.
When she got home to New York, two million people came out to cheer. The first person to meet her on the beach in England, however, had been an official who asked to see her passport.
Q How old was Gertrude when she swam to England?|twenty|twenty-one|thirty-five|fourteen|She was a twenty-year-old American.
Q What sealed her goggles?|candle wax|grease|glue|rubber|Her goggles were sealed with candle wax.
Q How many people had swum across before her?|five|none|two|twenty-one|Five men had done it before her.
Q Why were bonfires lit on the beach?|to guide her to the shore|to celebrate a birthday|to keep the crowd warm|to cook supper|People lit bonfires to guide her in.
Q Why did she swim thirty-five miles, not twenty-one?|The tide pushed her off course.|She lost her goggles.|She turned back for a rest.|The map was wrong.|The tide dragged her sideways.
Q What does her answer, What for?, tell us about her?|She was determined to go on.|She had not heard him.|She was confused.|She wanted to get out.|She could not see any reason to stop.
Q Why does the writer mention what the newspaper said?|to show how wrong it was|to prove that women are weaker|to say who paid for the swim|to tell us the weather|She went on to beat every man who had done it.
Q Why is the last sentence amusing?|It is an ordinary question after an extraordinary swim.|She had two passports.|The official was a spy.|She had forgotten her name.|A swimmer in a bathing suit would hardly be carrying a passport.
# 4|The Mapmaker's Daughter|story
The king's new map was to show every hill, river and road in the land, and it was to be finished by midsummer. Master Oren had drawn it for two years. Now his eyes had failed, and one white space remained: the Forest of Hale.
"Leave it blank," said his daughter Imra. "Write that nobody knows."
"A mapmaker does not write that nobody knows," said her father. "A mapmaker goes to look."
So Imra went. She took bread, a compass and a ball of red wool. For nine days she walked, counting her steps and tying a scrap of wool to a branch at every turn. She found a lake shaped like a bean. She found a village that paid no taxes, because no king had ever heard of it. The people there gave her soup. They looked at her notebook, and then at each other.
"If we are on the map," said an old man quietly, "they will come."
Imra lay awake that night and thought about it.
At midsummer the king unrolled the map across the floor of his great hall. He walked over his kingdom in his stockinged feet, nodding. At the Forest of Hale he stopped. There were the trees, the paths and the lake like a bean. Beside the lake, in tiny, perfect writing, were the words: Deep marsh. Beware of wolves.
"Splendid," said the king. "I shall not go there."
Q What stopped Master Oren from finishing the map?|He could no longer see well.|He ran out of ink.|He was afraid of the forest.|The king stopped paying him.|Now his eyes had failed.
Q How did Imra make sure that she would not get lost?|She tied red wool to branches.|She dropped bread.|She followed a river.|She asked for directions.|She tied a scrap of wool to a branch at every turn.
Q What was the lake shaped like?|a bean|a compass|a wolf|a ball|She found a lake shaped like a bean.
Q Why did the village pay no taxes?|The king did not know that it existed.|The people had no money.|It was in another country.|They had paid already.|No king had ever heard of it.
Q What did the old man mean by they will come?|The king's men would come and take taxes.|Tourists would visit.|The wolves would attack.|His family would return.|The villagers were afraid of being found.
Q Why did Imra write Beware of wolves?|to keep people away from the village|because she had seen wolves|to make the map exciting|because her father told her to|There was a village beside the lake, not a marsh. She was hiding it.
Q Was the map completely truthful?|No, because she left out the village on purpose.|Yes, every word was true.|No, because the lake was not real.|Yes, because the king liked it.|She drew the lake and the paths truthfully, but the words beside the lake were invented.
Q What difficult choice did Imra have to make?|between telling the whole truth and protecting people|between bread and soup|between two paths|between her father and a friend|She lay awake thinking about what the old man had said.
# 4|How the World Learned to Make Paper|history
Think of everything made of paper that you have touched today. Now imagine a world without any of it.
Long ago, people wrote on whatever they had. In Egypt it was papyrus, made from reeds. In Europe it was parchment, made from the skins of sheep and calves. A single large book could need the skins of more than a hundred animals. In China, people wrote on silk, which was costly, or on strips of bamboo, which were so heavy that a scholar might need a cart to carry his books.
About two thousand years ago, someone in China found a better way. The credit is usually given to Cai Lun, an official who told the emperor about it in the year 105. He soaked tree bark, old rags and worn-out fishing nets, beat them into a mush, spread the mush on a screen and let it dry. The result was light, cheap and smooth.
The secret travelled slowly along the trade routes. By the end of the 700s, paper was being made in Baghdad, where a whole street was filled with the shops of paper sellers and booksellers. From there it spread to Damascus, Cairo and Morocco, and then to Spain. The first paper mill in England was not built until the 1490s.
It had taken more than a thousand years for a mush of rags and fishing nets to cross the world, and it changed every place that it reached.
Q What was parchment made from?|animal skins|reeds|bamboo|silk|It was made from the skins of sheep and calves.
Q Why were bamboo books a nuisance?|They were very heavy.|They were easily torn.|They cost too much.|They smelled bad.|A scholar might need a cart to carry his books.
Q Which of these did Cai Lun use?|old fishing nets|wool|glass|leather|He soaked tree bark, old rags and worn-out fishing nets.
Q When was the first paper mill in England built?|in the 1490s|in the year 105|in the 700s|two thousand years ago|The first paper mill in England was not built until the 1490s.
Q Why does the writer begin by asking us to think about paper?|to help us see how important it is|to test our memory|to make us waste less|to teach us to write|If we imagine losing it, we notice how much we use it.
Q Why did paper make books easier to own?|It was cheap and light.|It was made of silk.|It came from Egypt.|It lasted for ever.|The older materials were heavy or costly.
Q Which place did paper reach last?|England|Baghdad|Damascus|Spain|The text follows the journey from China to Baghdad, Damascus, Cairo, Morocco, Spain and England.
Q What surprises the writer in the last sentence?|that something so humble could change the world|that fishing nets are expensive|that rags are heavy|that England is so far away|A mush of rags does not sound important, yet it changed every place it reached.
# 4|The Understudy|story
An understudy learns the whole of somebody else's part, every word and every step, and then sits in the dark and hopes that nobody breaks a leg.
Martha had been the understudy for the Snow Queen for eleven weeks. She knew the part so well that she said it in her sleep. Her brother had begun to say it too.
On the last night, twenty minutes before the curtain went up, the real Snow Queen was sick into a bucket.
"Martha!" cried the director. "You're on!"
It is one thing to know the words. It is another thing to stand in a silver dress that was made for somebody taller, in a light so bright that you cannot see a single face, and hear eight hundred people breathing. Martha opened her mouth. There was nothing in it.
One second went by. Two. In the wings, the girl who played the reindeer began to look for somewhere to hide.
Then, from the very back of the theatre, a small boy's voice said, quite clearly, "Who dares to wake the winter?"
Eight hundred people laughed. Martha laughed too. And as she laughed, the words came back all together, like birds landing on a wire.
"Yes," said the Snow Queen, in a voice like splitting ice. "Who does?"
Q What is an understudy?|somebody who learns another actor's part|somebody who writes plays|a young student|a person who works the lights|The first sentence explains it.
Q How long had Martha been the understudy?|eleven weeks|twenty minutes|eight weeks|one night|She had been the understudy for eleven weeks.
Q Why did Martha have to go on?|The other actress was ill.|The director was cross.|It was her birthday.|The dress fitted her.|The real Snow Queen was sick into a bucket.
Q How many people were in the audience?|eight hundred|eleven|twenty|eighty|She could hear eight hundred people breathing.
Q Whose voice came from the back of the theatre?|her brother's|the director's|the reindeer's|her own|He had heard her say the part in her sleep and had learned it too.
Q What does There was nothing in it mean?|She had forgotten her words.|She was hungry.|She had lost a tooth.|The theatre was empty.|She opened her mouth to speak and no words came.
Q What does like birds landing on a wire suggest?|The words returned one after another and settled into place.|Birds flew into the theatre.|She began to sing.|The words flew away.|It is a picture of things coming down neatly in a row.
Q How did laughing help Martha?|It made her relax.|It made the audience leave.|It gave her time to change.|It hid her mistake for ever.|When she stopped being frightened, her memory worked again.
# 4|The Voyage of the James Caird|history
In April 1916, twenty-eight men were stranded on Elephant Island, a bare rock near Antarctica. Their ship, the Endurance, had been crushed by ice months before. Nobody in the world knew where they were, and nobody was coming.
Their leader, Sir Ernest Shackleton, made a desperate plan. The nearest place where he could be sure of finding help was the island of South Georgia, eight hundred miles away across the stormiest ocean on Earth. He chose five men and the strongest of the lifeboats, the James Caird. It was less than seven metres long. The carpenter raised its sides with wood from packing cases and covered the top with canvas, sewn with frozen fingers.
For sixteen days they were never dry. Ice grew on the boat until it was in danger of turning over, and they had to crawl out and chip it away. Frank Worsley, the navigator, needed the Sun to work out where they were. He saw it only four times. If he had been wrong by a single degree, they would have missed the island and sailed on into empty sea.
He was not wrong. They landed on the wrong side of South Georgia. Three of them crossed its mountains on foot, without a map, and walked into a whaling station so ragged that the first children who saw them ran away.
It took four attempts to get back through the ice to Elephant Island. When Shackleton at last came near enough to shout, he called, "Are you all well?" They were. Every single man had survived.
Q Why were the men stranded?|Ice had crushed their ship.|They had lost their map.|The crew had left them behind.|They wanted to live there.|The Endurance had been crushed by ice months before.
Q How many men sailed in the James Caird?|six|five|twenty-eight|sixteen|Shackleton chose five men to go with him, and that makes six.
Q What was used to raise the sides of the boat?|wood from packing cases|canvas|ice|metal from the ship|The carpenter used wood from packing cases.
Q Why did they have to chip ice off the boat?|The weight could have turned it over.|They needed it for drinking.|It was blocking the Sun.|It was hiding the map.|Ice grew until the boat was in danger of turning over.
Q Why was Worsley's work so difficult?|He could hardly ever see the Sun.|He had never been to sea.|He had lost his glasses.|He could not swim.|He needed the Sun, and he saw it only four times.
Q Why did the children run away?|The men looked frightening.|The children were late for school.|The men shouted.|There was a storm.|They were ragged and dirty after weeks at sea and in the mountains.
Q Why does the writer put They were in such a short sentence?|to make the good news stand out|because there was no more room|because it is not important|to show that he was tired|A very short sentence after long ones makes us stop and notice.
Q What do Shackleton's four attempts show?|He would not give up on his men.|He was a poor sailor.|He enjoyed the ice.|He had forgotten the way.|He kept trying until every man was saved.
# 4|Fox at Midnight|poem
When the last light clicks off in the house at the end
And the lamp posts are nodding their heads,
When the bins stand in line like a queue for a bus
And the children are snug in their beds,
/
Then around the dark corner, on velvety toes,
Comes a stranger who knows every street,
With a coat like a bonfire, a brush dipped in milk,
And the hush of the night on his feet.
/
He reads all the news with the tip of his nose:
Who has been here, and what did they eat?
He stops. He has heard, half a garden away,
One small mouse with a very small heartbeat.
/
For an instant he looks at me, there at the glass,
And his eyes are two coins in the gloom.
And it's I, not the fox, who feels suddenly wild,
Shut up in my warm little room.
/
Then he pours himself over the wall and is gone,
And the street is just bins in a row.
But something in me has slipped out through the gate
And gone with him, wherever foxes go.
Q What are the bins compared to?|a queue for a bus|a row of soldiers|sleeping children|lamp posts|The bins stand in line like a queue for a bus.
Q What is the fox's coat compared to?|a bonfire|milk|velvet|a coin|A coat like a bonfire tells us that it is orange-red.
Q How does the fox find out the news?|by smelling|by reading a paper|by listening at windows|by asking a mouse|He reads all the news with the tip of his nose.
Q Where is the speaker of the poem?|at a window|in the street|in a tree|on the wall|He looks at me, there at the glass.
Q What does a brush dipped in milk describe?|the white tip of the fox's tail|a paintbrush|the fox's teeth|the moon|A fox's tail is called a brush, and its tip is often white.
Q Why does the poet say that the fox pours himself over the wall?|He moves as smoothly as water.|He is wet.|He knocks over some milk.|He falls.|Pouring is something that a liquid does, in one smooth movement.
Q How does the speaker feel at the end?|as if part of them had gone with the fox|glad that the fox has gone|afraid of the dark|cross about the bins|Something in me has slipped out through the gate.
Q What is surprising about the fourth verse?|The child feels wild, not the fox.|The fox can talk.|The child is asleep.|The fox is afraid.|We expect the fox to feel wild, but it is the child who does.
# 4|Should Animals Be Kept in Zoos?|discussion
Few places divide people as sharply as a zoo.
Those who support zoos point out that some animals would no longer exist without them. The Arabian oryx, a white antelope with long straight horns, had vanished from the wild by 1972. A few were living in zoos, and their calves were released into the deserts of Oman and Jordan. Today there are more than a thousand in the wild. Supporters also say that a child who has looked a gorilla in the eye is more likely to care about saving forests than one who has only seen a photograph.
Those who oppose zoos answer that a cage is still a cage, even if it is called a habitat. A wild polar bear may roam over an area bigger than Wales. No zoo can offer that. Some captive animals pace up and down for hours, or rock from side to side, and scientists believe that this is a sign of stress. Opponents add that most animals in zoos are not in danger of dying out at all. They are there because visitors like them.
Perhaps the question is not whether zoos should exist, but what they should be like. A zoo with fewer animals, more space and a real plan for returning creatures to the wild is a very different thing from a row of cages beside a gift shop.
What do you think?
Q What had happened to the Arabian oryx by 1972?|It had disappeared from the wild.|It had been discovered.|It had moved to Wales.|It had become a pet.|It had vanished from the wild by 1972.
Q What do scientists think pacing up and down is a sign of?|stress|hunger|happiness|old age|Scientists believe that this is a sign of stress.
Q Which animal is used to show how much space some creatures need?|a polar bear|a gorilla|an oryx|a lion|A wild polar bear may roam over an area bigger than Wales.
Q What do opponents say about most zoo animals?|They are not in danger of dying out.|They are all very old.|They come from Oman.|They are always asleep.|Opponents say that they are there because visitors like them.
Q How does the writer deal with the two sides?|by giving reasons for each|by supporting only one|by making fun of both|by leaving out the facts|There is one paragraph for each side.
Q What is the job of the fourth paragraph?|to suggest a different way of looking at the question|to tell a story about a gift shop|to repeat the first paragraph|to give the price of a ticket|It asks what zoos should be like, not whether they should exist.
Q What does a cage is still a cage, even if it is called a habitat mean?|A kinder name does not change what it is.|All cages are the same size.|Habitats are better than cages.|Animals cannot read.|The opponents think that the word habitat hides the truth.
Q Why does the writer end with a question?|to invite readers to decide for themselves|because the writer has forgotten the answer|to be rude|to begin a new topic|A discussion text leaves the final judgement to the reader.
# 4|The Blue Door|story
There were eleven doors in our corridor, and ten of them were brown.
Nobody seemed to know who lived behind the blue one. No post was ever left on its mat. No music came from it. But every evening at six o'clock there was a smell of something frying, with garlic and lemon, that made my stomach turn over with longing.
"Leave people alone," said my father. "They'll have their reasons."
One night in January, the lift broke, the stairs were icy, and I was sitting on the top step with my homework because I had forgotten my key. The blue door opened by the width of one eye.
"You will freeze," said the eye.
"I'm fine," I said. My teeth were clattering like spoons.
The door shut. I heard a chain, and then a bolt, and then another bolt, and then a key, and then, after a pause, another key. It opened again, and this time there was a very small old man holding a plate with a fish on it.
"I do not have visitors," he said, frowning at the fish. "I do not know how it is done."
"I think that you've started," I said.
He thought about that. He stepped back, and held the door a little wider.
Q How many doors in the corridor were brown?|ten|eleven|one|six|There were eleven doors, and ten of them were brown.
Q What happened every evening at six?|There was a smell of cooking.|Music was played.|The lift broke.|The post arrived.|There was a smell of something frying, with garlic and lemon.
Q Why was the narrator sitting on the step?|The key had been forgotten.|There was a fire.|The homework was too hard.|The door was painted blue.|I had forgotten my key.
Q How many bolts were on the blue door?|two|one|three|none|A chain, and then a bolt, and then another bolt.
Q What do all the locks suggest about the old man?|He was afraid or wanted to be left alone.|He was very rich.|He was a thief.|He had lost his key.|Someone with a chain, two bolts and two keys does not feel safe.
Q What does the eye tell us in You will freeze, said the eye?|The door was open only a tiny crack.|The old man had one eye.|The narrator was dreaming.|There was a painting on the door.|The narrator could see nothing but an eye.
Q Why was the old man frowning at the fish?|He was unsure what to do.|The fish was burned.|He did not like fish.|The fish was too small.|He says that he does not know how to have visitors.
Q What is likely to happen next?|The narrator will go in and share the meal.|The old man will lock the door.|The narrator will run away.|The lift will be mended.|He has stepped back and is holding the door wider.
# 4|The Ship That Came Back|history
On 19 July 1545, King Henry VIII stood on the shore near Portsmouth and watched his fleet sail out to meet the French. Among the ships was his favourite, the Mary Rose. She had fought for him for more than thirty years. As she turned, a gust of wind caught her, water rushed in through the open gun ports, and she rolled over and sank. It is said that the king could hear the cries of the men. Of about five hundred on board, fewer than forty were saved.
For more than four hundred years she lay on her side in the mud. The half of her that stuck up was eaten away by tiny sea creatures. The half that was buried was kept safe, because there was no air in the mud for anything to live on.
Divers found her in 1971. They brought up nearly twenty thousand objects, including longbows, plates, dice, a surgeon's chest, combs with the lice still in them, and the skeleton of a small dog whose job had probably been to catch rats.
In October 1982 a giant crane lifted the ship herself. Sixty million people around the world watched on television as the black timbers came slowly up out of the sea. For years afterwards she had to be sprayed with water, day and night, so that the wood would not dry out and crumble.
Today she rests in a museum in Portsmouth, close to where the king once stood.
Q Who was watching when the ship sank?|the king|a diver|the king of France|a surgeon|King Henry VIII stood on the shore near Portsmouth.
Q How did the water get into the ship?|through the open gun ports|through a hole made by a cannon|over the top of the mast|through the bottom|Water rushed in through the open gun ports.
Q Why was one half of the ship kept safe?|It was buried in mud without air.|It was made of better wood.|It was covered in paint.|It was above the water.|There was no air in the mud for anything to live on.
Q In which year was the ship lifted?|1982|1971|1545|1892|In October 1982 a giant crane lifted the ship.
Q Why was the ship sprayed with water?|to stop the wood from crumbling|to make it shine|to clean off the paint|to help it float|If the wood had dried out too quickly it would have fallen to pieces.
Q Why are the combs and dice so interesting?|They show how ordinary sailors lived.|They are made of gold.|They belonged to the king.|They are very large.|Everyday objects tell us about everyday lives.
Q Which word shows that the writer is not certain about the dog?|probably|small|skeleton|whose|Its job had probably been to catch rats.
Q How does the writer join the end to the beginning?|by returning to the place where the king stood|by repeating the date|by describing the wind|by naming the crane|The last words take us back to the first sentence.
# 4|Counting the Thunder|information
A storm is coming. There is a flash, and you begin to count. One, two, three, four, five, six. Then comes the thunder. What have you just measured?
Lightning is a giant spark. Inside a storm cloud, pieces of ice are thrown up and down by the wind, and as they bump into one another they build up electricity, just as your jumper does when you pull it over your head. When there is too much for the cloud to hold, it leaps to the ground, or to another cloud.
The air around a flash becomes about five times hotter than the surface of the Sun. It gets hot so quickly that it explodes outwards, and we hear that explosion as thunder. So lightning does not merely come before thunder. It causes it.
Then why do we see one before we hear the other? Light travels so fast that the flash reaches you at once. Sound is much slower. It needs about three seconds to travel one kilometre. If you counted six seconds, the lightning was two kilometres away. If your next count is shorter, the storm is coming closer.
Lightning often strikes the tallest thing around, so never shelter beneath a tree that stands by itself. If you can, go indoors or sit in a car. And if you can hear the thunder at all, you are near enough to be careful.
Q What is lightning?|a giant spark|a piece of ice|a loud noise|a hot wind|Lightning is a giant spark.
Q What builds up electricity in the cloud?|pieces of ice bumping together|rain falling|the heat of the Sun|a jumper|As they bump into one another they build up electricity.
Q What makes the sound of thunder?|air that heats up and explodes outwards|clouds crashing together|rain hitting the ground|ice breaking|The air gets hot so quickly that it explodes outwards.
Q How long does sound take to travel one kilometre?|about three seconds|about six seconds|one second|no time at all|It needs about three seconds to travel one kilometre.
Q If you count twelve seconds, how far away is the lightning?|four kilometres|twelve kilometres|six kilometres|three kilometres|Twelve divided by three is four.
Q Why do we see the flash first?|Light is much faster than sound.|Our eyes are better than our ears.|The thunder happens later.|Clouds hold the sound in.|The flash reaches us at once, and the sound takes longer.
Q Why does the writer mention a jumper?|to compare lightning with something that we have felt|because it is cold in a storm|to tell us what to wear|because wool is safe|Most people have felt a tiny crackle from a jumper.
Q Why is it dangerous to stand under a tree on its own?|Lightning often strikes the tallest thing.|The leaves are wet.|You cannot see the sky.|Trees are full of ice.|A single tree is likely to be the tallest thing near you.
# 4|The Interview|story
The Museum of Small Things was looking for a new assistant. The advertisement said: No experience needed. Bring something.
There were three people in the waiting room. The first was a man in a very good suit, with a case on his knees. Inside it, he told everyone, was a diamond. The second was a woman with a machine that could write your name on a grain of rice.
The third was Bilal. He was seventeen, and the suit was his uncle's. In his pocket was a bus ticket.
"Well?" said the curator. She was tiny herself, with enormous glasses. The diamond and the grain of rice were already lying on her desk. "What have you brought us?"
Bilal put the ticket down. It was soft with age and folded in four.
"It's from 1968," he said. "My grandmother came here from another country, and she was lost, and she was crying on the bus. She didn't have the right money. So the driver bought her ticket himself. He wrote something on the back."
The curator turned it over. In faded pencil it said: You will be all right.
She looked at it for so long that Bilal began to think about the bus home.
"Everyone brings me things that are small on the outside," she said at last. "When can you start?"
Q What did the advertisement ask people to bring?|something|a diamond|their experience|a suit|It said, No experience needed. Bring something.
Q What could the woman's machine do?|write on a grain of rice|cut diamonds|print bus tickets|measure small things|It could write your name on a grain of rice.
Q Whose suit was Bilal wearing?|his uncle's|his own|his father's|the curator's|The suit was his uncle's.
Q Who paid for the ticket in 1968?|the bus driver|Bilal's grandmother|the curator|a passenger|The driver bought her ticket himself.
Q Why had the family kept the ticket?|It reminded them of a stranger's kindness.|It was worth a lot of money.|They wanted to use it again.|It had a map on the back.|The driver's kind words had meant a great deal.
Q What does small on the outside suggest about the ticket?|It is big in meaning.|It has shrunk.|It is hidden inside something.|It is worth very little.|The ticket is tiny, but the story inside it is not.
Q What makes Bilal think about the bus home?|He expects to be turned down.|He is late.|He has lost his ticket.|He is bored.|The curator is silent for so long that he thinks he has failed.
Q Why did the curator choose Bilal?|He understood what really makes a small thing valuable.|He had the best suit.|He was the youngest.|The others had gone home.|A diamond is worth money, but he had brought something that mattered.
# 4|The Silent Orchard|story
The year that the bees did not come, the orchard was so quiet that you could hear the blossom fall.
"No bees, no apples," said Grandfather. He sat on an upturned crate with his hands hanging between his knees. There were four hundred trees, white from top to bottom, and not one of them was humming.
Suki was ten, and she did not like to sit. She had once seen a picture of farmers in China standing in pear trees with feathers tied to sticks. She went to the hen house, and then to the shed, and then to every house in the lane.
By eight o'clock the next morning there were thirty-one people in the orchard. There were paintbrushes and make-up brushes. There was one feather duster. "Touch the yellow dust in this flower," said Suki from the top of a ladder, "and then touch the middle of that one. Then do it again."
"How many times?" asked the vicar.
Suki looked at the trees. "About a million," she said.
They did not do a million. They did three trees that day, and five the next, and by the time the petals fell they had done sixty. Their arms ached. Everybody had learned what a bee is worth.
In September there were sixty trees of apples. In October, before the first frost, Grandfather planted the whole of the bottom field with clover, lavender and thyme, and put six empty hives in the middle of it, with their doors open.
Q Why was the orchard so quiet?|There were no bees.|It was winter.|Everyone had gone home.|The trees had been cut down.|Not one of the trees was humming.
Q How many trees were in the orchard?|four hundred|sixty|thirty-one|a million|There were four hundred trees.
Q What gave Suki her idea?|a picture of farmers in China|a story about hens|something the vicar said|a book about apples|She had once seen a picture of farmers with feathers tied to sticks.
Q How many trees did they manage to do?|sixty|three|five|four hundred|By the time the petals fell they had done sixty.
Q Why did they touch one flower and then another?|to move the yellow dust as a bee would|to clean the petals|to count the flowers|to make them smell nicer|Apple blossom needs pollen from another flower before it can make fruit.
Q What does Everybody had learned what a bee is worth mean?|They understood how much work bees do.|They knew the price of honey.|They wanted to sell bees.|They were afraid of bees.|Thirty-one people had struggled to do what bees do for nothing.
Q How are Suki and her grandfather different at first?|She acts, and he has given up.|She is sad, and he is cheerful.|She is lazy, and he is busy.|She likes apples, and he does not.|He sits with his hands hanging down, but she does not like to sit.
Q Why were the hives left with their doors open?|He hoped that bees would move in.|He had forgotten to shut them.|They were broken.|The bees had just left.|With flowers all round them, the hives were an invitation.
# 4|Mirror Lake|description
You come upon the lake suddenly. The path squeezes between two boulders, turns a corner, and there it is, lying at the bottom of the valley like a dropped coin.
Go early, before the wind has woken. At that hour the water is so still that there are two of everything: two mountains, joined at the foot; two pine woods, one growing up and one growing down; two moons, if you are lucky, both of them pale and thin and ready for bed. A heron stands on its own feet and does not move. If you throw a stone, you will spoil it. You will want to throw a stone.
By nine o'clock the first breeze slides down from the pass. It scribbles across the surface, and the upside-down world trembles, tears and is gone. The lake becomes only a lake. Ducks begin to argue. Someone starts a car.
In the village they will tell you that a bell lies at the bottom, and that it rings on the last night of the year. I have never heard it. I have never met anyone who has. But I have noticed that, on the last night of the year, nobody in the village plays music, and that one or two of them always seem to be standing by the window.
Q What is the lake compared to at first?|a dropped coin|a mirror|a bell|a moon|It lies at the bottom of the valley like a dropped coin.
Q What is the best time to visit?|early in the morning|at nine o'clock|at night|in the afternoon|Go early, before the wind has woken.
Q What breaks up the reflection?|a breeze|a heron|a boat|the rain|The first breeze slides down and scribbles across the surface.
Q What do the villagers say is at the bottom of the lake?|a bell|a coin|a car|a moon|They will tell you that a bell lies at the bottom.
Q Why does the writer say that there are two of everything?|The water reflects the view.|There are twins in the village.|The writer cannot see clearly.|There are two lakes.|In still water, each thing has an upside-down copy.
Q What does A heron stands on its own feet mean here?|It is standing on its reflection.|It does not need help.|It has very long legs.|It is standing on another heron.|The bird's feet meet the feet of its mirror image.
Q Do the villagers believe in the bell?|Perhaps, because they are quiet and listen for it.|No, they laugh about it.|Yes, they have all heard it.|No, they have forgotten the story.|They play no music that night, and some stand by the window.
Q What does the breeze do that is like a person?|It scribbles.|It rings.|It argues.|It drives.|The writer imagines the wind writing on the water.
# 4|The Knob in the Ivy|classic|The Secret Garden|Frances Hodgson Burnett|1911
Mary had stepped close to the robin, and suddenly the gust of wind swung aside some loose ivy trails, and more suddenly still she jumped toward it and caught it in her hand. This she did because she had seen something under it: a round knob which had been covered by the leaves hanging over it. It was the knob of a door.
She put her hands under the leaves and began to pull and push them aside. Thick as the ivy hung, it nearly all was a loose and swinging curtain, though some had crept over wood and iron. Mary's heart began to thump and her hands to shake a little in her delight and excitement. The robin kept singing and twittering away and tilting his head on one side, as if he were as excited as she was. What was this under her hands which was square and made of iron and which her fingers found a hole in?
It was the lock of the door which had been closed ten years and she put her hand in her pocket, drew out the key and found it fitted the keyhole. She put the key in and turned it. It took two hands to do it, but it did turn.
And then she took a long breath and looked behind her up the long walk to see if anyone was coming. No one was coming. No one ever did come, it seemed, and she took another long breath, because she could not help it, and she held back the swinging curtain of ivy and pushed back the door which opened slowly, slowly.
Then she slipped through it, and shut it behind her, and stood with her back against it, looking about her and breathing quite fast with excitement, and wonder, and delight.
She was standing inside the secret garden.
Q What was the first thing that Mary saw under the leaves?|a round knob|a key|a robin|a window|She had seen a round knob, which was the knob of a door.
Q How long had the door been closed?|ten years|ten days|two years|a hundred years|It was the lock of the door which had been closed ten years.
Q Where was the key?|in her pocket|in the lock|under the ivy|in the robin's nest|She put her hand in her pocket and drew out the key.
Q What did Mary do as soon as she was inside?|She shut the door behind her.|She called to the robin.|She picked some ivy.|She sat down.|She slipped through it, and shut it behind her.
Q What is the ivy compared to?|a curtain|a rope|a carpet|a hand|It was a loose and swinging curtain.
Q Why did Mary look behind her?|to make sure that nobody was watching|because she heard a noise|to find the robin|because she was lost|She looked to see if anyone was coming. She wanted to keep the door a secret.
Q Which of these shows that Mary was excited?|Her hands shook a little.|She put the key in her pocket.|The ivy was thick.|The lock was made of iron.|Her heart began to thump and her hands to shake.
Q Why does the writer say slowly, slowly?|to make us wait for what is inside|because the door was broken|because Mary was tired|to show that Mary was bored|Saying the word twice slows us down, just as the door is slow.
# 4|Red Flags on the Line|classic|The Railway Children|Edith Nesbit|1906
B Three children have found a fallen heap of rocks on a railway line. They have made flags to warn the next train.
It seemed to her that they had been standing there for hours and hours, holding those silly little red flannel flags that no one would ever notice. The train wouldn't care. It would go rushing by them and tear round the corner and go crashing into that awful mound. And everyone would be killed. Her hands grew very cold and trembled so that she could hardly hold the flag. And then came the distant rumble and hum of the metals, and a puff of white steam showed far away along the stretch of line.
"Stand firm," said Peter, "and wave like mad! When it gets to that big furze bush step back, but go on waving! Don't stand on the line, Bobbie!"
The train came rattling along very, very fast.
"They don't see us! They won't see us! It's all no good!" cried Bobbie.
The two little flags on the line swayed as the nearing train shook and loosened the heaps of loose stones that held them up. One of them slowly leaned over and fell on the line. Bobbie jumped forward and caught it up, and waved it; her hands did not tremble now.
It seemed that the train came on as fast as ever. It was very near now.
"Keep off the line, you silly cuckoo!" said Peter, fiercely.
"It's no good," Bobbie said again.
"Stand back!" cried Peter, suddenly, and he dragged Phyllis back by the arm.
But Bobbie cried, "Not yet, not yet!" and waved her two flags right over the line. The front of the engine looked black and enormous. Its voice was loud and harsh.
"Oh, stop, stop, stop!" cried Bobbie. No one heard her. At least Peter and Phyllis didn't, for the oncoming rush of the train covered the sound of her voice with a mountain of sound. But afterwards she used to wonder whether the engine itself had not heard her. It seemed almost as though it had, for it slackened swiftly, slackened and stopped, not twenty yards from the place where Bobbie's two flags waved over the line. She saw the great black engine stop dead, but somehow she could not stop waving the flags.
Q What were the flags made of?|red flannel|white paper|green silk|blue cotton|The text calls them silly little red flannel flags.
Q What was the first sign that the train was coming?|a rumble and a hum|a loud whistle|a bright light|a shout|Then came the distant rumble and hum of the metals.
Q Which child gave the orders?|Peter|Phyllis|Bobbie|the driver|Stand firm, said Peter, and wave like mad.
Q How near to the flags did the train stop?|less than twenty yards away|a mile away|exactly at the corner|on the other side of the mound|It stopped not twenty yards from the place where the flags waved.
Q How did Bobbie feel while they were waiting?|frightened that the plan would fail|proud of her idea|bored and sleepy|angry with Peter|She imagines the crash, and her hands grow cold and tremble.
Q What does her hands did not tremble now tell us?|She became brave when she had to act.|She was too cold to move.|She had dropped the flag.|She had stopped caring.|When the moment came, she forgot to be afraid.
Q What does the writer pretend about the engine?|that it could hear Bobbie|that it could fly|that it was afraid of the dark|that it was made of flannel|Bobbie wonders whether the engine itself had not heard her.
Q Why did Bobbie go on waving after the train had stopped?|She was too shocked to stop.|She was saying goodbye.|Peter told her to.|Another train was coming.|Somehow she could not stop. Her mind had not caught up with what had happened.
# 4|Mole Meets the River|classic|The Wind in the Willows|Kenneth Grahame|1908
He thought his happiness was complete when, as he meandered aimlessly along, suddenly he stood by the edge of a full-fed river. Never in his life had he seen a river before: this sleek, sinuous, full-bodied animal, chasing and chuckling, gripping things with a gurgle and leaving them with a laugh, to fling itself on fresh playmates that shook themselves free, and were caught and held again. All was a-shake and a-shiver, glints and gleams and sparkles, rustle and swirl, chatter and bubble. The Mole was bewitched, entranced, fascinated. By the side of the river he trotted as one trots, when very small, by the side of a man who holds one spell-bound by exciting stories; and when tired at last, he sat on the bank, while the river still chattered on to him, a babbling procession of the best stories in the world, sent from the heart of the earth to be told at last to the insatiable sea.
As he sat on the grass and looked across the river, a dark hole in the bank opposite, just above the water's edge, caught his eye, and dreamily he fell to considering what a nice snug dwelling-place it would make for an animal with few wants and fond of a bijou riverside residence, above flood level and remote from noise and dust. As he gazed, something bright and small seemed to twinkle down in the heart of it, vanished, then twinkled once more like a tiny star. But it could hardly be a star in such an unlikely situation; and it was too glittering and small for a glow-worm. Then, as he looked, it winked at him, and so declared itself to be an eye; and a small face began gradually to grow up round it, like a frame round a picture.
Q Had the Mole ever seen a river before?|No, never.|Yes, many times.|Yes, once.|Only in a picture.|Never in his life had he seen a river before.
Q What did the Mole do when he was tired?|He sat on the bank.|He went home.|He swam across.|He fell asleep in a hole.|When tired at last, he sat on the bank.
Q What did he notice on the other side of the river?|a dark hole|a boat|a glow-worm|a small boy|A dark hole in the bank opposite caught his eye.
Q What was the thing that twinkled?|an eye|a star|a glow-worm|a drop of water|It winked at him, and so declared itself to be an eye.
Q What does the writer compare the river to?|a sleek animal|a mirror|a road|a sleeping giant|He calls it this sleek, sinuous, full-bodied animal.
Q What does the word bewitched tell us about the Mole?|He was completely charmed by the river.|He had met a witch.|He was afraid of the water.|He was in a hurry.|Bewitched, entranced and fascinated all mean that he could not look away.
Q Why does the Mole follow the river as a small child follows a storyteller?|He does not want to miss a word.|He is lost.|He wants to catch it.|He is told to.|The river chatters on to him like someone telling exciting stories.
Q Which words tell us about the sound of the river?|gurgle and chatter|sleek and sinuous|glints and gleams|dark and snug|Gurgle and chatter are sounds. Glints and gleams are things that we see.
# 4|Down the Rabbit-Hole|classic|Alice's Adventures in Wonderland|Lewis Carroll|1865
The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down, so suddenly that Alice had not a moment to think about stopping herself before she found herself falling down a very deep well.
Either the well was very deep, or she fell very slowly, for she had plenty of time as she went down to look about her and to wonder what was going to happen next. First, she tried to look down and make out what she was coming to, but it was too dark to see anything; then she looked at the sides of the well, and noticed that they were filled with cupboards and book-shelves; here and there she saw maps and pictures hung upon pegs. She took down a jar from one of the shelves as she passed; it was labelled "ORANGE MARMALADE", but to her great disappointment it was empty: she did not like to drop the jar for fear of killing somebody underneath, so managed to put it into one of the cupboards as she fell past it.
"Well!" thought Alice to herself, "after such a fall as this, I shall think nothing of tumbling down stairs! How brave they'll all think me at home! Why, I wouldn't say anything about it, even if I fell off the top of the house!" (Which was very likely true.)
Down, down, down. Would the fall never come to an end? "I wonder how many miles I've fallen by this time?" she said aloud. "I must be getting somewhere near the centre of the earth.
Q What was the rabbit-hole like at first?|a tunnel|a well|a cupboard|a staircase|It went straight on like a tunnel for some way.
Q What did Alice see on the sides of the well?|cupboards and bookshelves|rabbits and mice|windows and doors|steps and ropes|They were filled with cupboards and book-shelves.
Q What was wrong with the jar of marmalade?|It was empty.|It was broken.|It was too heavy.|It was the wrong colour.|To her great disappointment it was empty.
Q Why did Alice not drop the jar?|It might have hurt somebody below.|She wanted to eat from it.|It was made of glass.|It belonged to the rabbit.|She was afraid of killing somebody underneath.
Q How do we know that Alice was falling slowly?|She had time to look around.|She could hear the wind.|She landed at once.|She was holding on to a shelf.|She had plenty of time as she went down to look about her.
Q What does Alice think that people at home will say?|that she is brave|that she is silly|that she is late|that she is untidy|How brave they'll all think me at home.
Q Why is Which was very likely true a joke?|After a fall like that, she could not say anything at all.|Alice always tells the truth.|Alice never talks to her family.|The house had no roof.|Alice means that she would not make a fuss. The writer means that she would not be alive to speak.
Q What is strange about the way that Alice behaves?|She stays calm and curious while she is falling.|She screams all the way down.|She falls asleep.|She tries to climb back up.|Most people would be terrified, but she looks at the shelves and tidies away a jar.
# 4|A Mother's Advice|classic|Black Beauty|Anna Sewell|1877
The first place that I can well remember was a large pleasant meadow with a pond of clear water in it. Some shady trees leaned over it, and rushes and water-lilies grew at the deep end. Over the hedge on one side we looked into a ploughed field, and on the other we looked over a gate at our master's house, which stood by the roadside; at the top of the meadow was a grove of fir trees, and at the bottom a running brook overhung by a steep bank.
While I was young I lived upon my mother's milk, as I could not eat grass. In the daytime I ran by her side, and at night I lay down close by her. When it was hot we used to stand by the pond in the shade of the trees, and when it was cold we had a nice warm shed near the grove.
There were six young colts in the meadow besides me; they were older than I was; some were nearly as large as grown-up horses. I used to run with them, and had great fun; we used to gallop all together round and round the field as hard as we could go. Sometimes we had rather rough play, for they would frequently bite and kick as well as gallop.
One day, when there was a good deal of kicking, my mother whinnied to me to come to her, and then she said:
"I wish you to pay attention to what I am going to say to you. The colts who live here are very good colts, but they are cart-horse colts, and of course they have not learned manners. You have been well-bred and well-born; your father has a great name in these parts, and your grandfather won the cup two years at the Newmarket races; your grandmother had the sweetest temper of any horse I ever knew, and I think you have never seen me kick or bite. I hope you will grow up gentle and good, and never learn bad ways; do your work with a good will, lift your feet up well when you trot, and never bite or kick even in play."
Q Who is telling the story?|a horse|a farmer|a boy|a groom|He ate grass, lay down by his mother and galloped with other colts.
Q What was at the top of the meadow?|a grove of fir trees|a brook|a pond|a road|At the top of the meadow was a grove of fir trees.
Q How many other colts lived in the meadow?|six|five|seven|ten|There were six young colts in the meadow besides me.
Q What did his mother do to call him?|She whinnied.|She stamped.|She bit him.|She rang a bell.|My mother whinnied to me to come to her.
Q Why were the other colts rough, according to his mother?|They had not learned manners.|They were hungry.|They were frightened.|They were unkind on purpose.|They are cart-horse colts, and have not learned manners.
Q What does your father has a great name mean?|He is well known and respected.|He has a very long name.|He is very tall.|He has several names.|To have a great name is to have a good reputation.
Q What does his mother want most for him?|to be gentle and hard-working|to win a cup|to be the strongest|to leave the farm|She hopes that he will grow up gentle and good, and do his work with a good will.
Q Why do you think that the writer lets a horse tell the story?|so that we can feel what a horse feels|because horses can write|because there are no people in it|to teach us how to ride|When we hear a horse's own thoughts, we care more about how horses are treated.
# 4|How the Camel Got His Hump|classic|Just So Stories|Rudyard Kipling|1902
In the beginning of years, when the world was so new and all, and the Animals were just beginning to work for Man, there was a Camel, and he lived in the middle of a Howling Desert because he did not want to work; and besides, he was a Howler himself. So he ate sticks and thorns and tamarisks and milkweed and prickles, most 'scruciating idle; and when anybody spoke to him he said 'Humph!' Just 'Humph!' and no more.
Presently the Horse came to him on Monday morning, with a saddle on his back and a bit in his mouth, and said, 'Camel, O Camel, come out and trot like the rest of us.'
'Humph!' said the Camel; and the Horse went away and told the Man.
Presently there came along the Djinn in charge of All Deserts, rolling in a cloud of dust.
'My long and bubbling friend,' said the Djinn, 'what's this I hear of your doing no work, with the world so new-and-all?'
'Humph!' said the Camel.
The Djinn sat down, with his chin in his hand, and began to think a Great Magic, while the Camel looked at his own reflection in the pool of water.
'You've given the Three extra work ever since Monday morning, all on account of your 'scruciating idleness,' said the Djinn; and he went on thinking Magics, with his chin in his hand.
'Humph!' said the Camel.
'I shouldn't say that again if I were you,' said the Djinn; 'you might say it once too often. Bubbles, I want you to work.'
And the Camel said 'Humph!' again; but no sooner had he said it than he saw his back, that he was so proud of, puffing up and puffing up into a great big lolloping humph.
'Do you see that?' said the Djinn. 'That's your very own humph that you've brought upon your very own self by not working. To-day is Thursday, and you've done no work since Monday, when the work began. Now you are going to work.'
'How can I,' said the Camel, 'with this humph on my back?'
'That's made a-purpose,' said the Djinn, 'all because you missed those three days. You will be able to work now for three days without eating, because you can live on your humph; and don't you ever say I never did anything for you. Come out of the Desert and go to the Three, and behave. Humph yourself!'
Q When did the Horse come to see the Camel?|on Monday morning|on Thursday|at the end of the week|at night|The Horse came to him on Monday morning.
Q What did the Camel say to everybody?|Humph|Good morning|Go away|Please|Just Humph, and no more.
Q Who was in charge of All Deserts?|the Djinn|the Man|the Horse|the Camel|There came along the Djinn in charge of All Deserts.
Q For how many days had the Camel done no work?|three|one|five|seven|The Djinn says that he missed those three days.
Q Why does the writer call the Camel a Howler in a Howling Desert?|to play with words|because camels howl at night|because the wind is strong|because the Camel is crying|The words sound funny together. The Camel is just as bad as the place where he lives.
Q Why was the hump a fair punishment?|It came from the word that he kept saying.|It was heavy.|It was made of sand.|It made him look like a horse.|He said Humph too often, and so a humph grew on his back.
Q How did the hump turn out to be useful?|He could work for three days without eating.|He could carry the Djinn.|He could sleep on it.|He could float on water.|You will be able to work for three days without eating, because you can live on your humph.
Q What kind of story is this?|a story that gives a funny reason for how something began|a true account of camels|a story about a real desert journey|a set of instructions|The writer invents a reason for the camel's hump.
# 4|The Sleigh Ride|classic|Heidi|Johanna Spyri|1881
B Heidi lives with her grandfather, high in the mountains. Today she is going to visit Peter's grandmother.
The old fir trees were standing now quite silent, their branches covered with the white snow, and they looked so lovely as they glittered and sparkled in the sunlight that Heidi jumped for joy at the sight and kept on calling out, "Come here, come here, grandfather! The fir trees are all silver and gold!" The grandfather had gone into the shed and he now came out dragging a large hand-sleigh along with him; inside it was a low seat, and the sleigh could be pushed forward and guided by the feet of the one who sat upon it with the help of a pole that was fastened to the side. After he had been taken round the fir trees by Heidi that he might see their beauty from all sides, he got into the sleigh and lifted the child on to his lap; then he wrapped her up in the sack, that she might keep nice and warm, and put his left arm closely round her, for it was necessary to hold her tight during the coming journey. He now grasped the pole with his right hand and gave the sleigh a push forward with his two feet. The sleigh shot down the mountain side with such rapidity that Heidi thought they were flying through the air like a bird, and shouted aloud with delight. Suddenly they came to a standstill, and there they were at Peter's hut. Her grandfather lifted her out and unwrapped her. "There you are, now go in, and when it begins to grow dark you must start on your way home again." Then he left her and went up the mountain, pulling his sleigh after him.
Q What were the branches of the fir trees covered with?|snow|gold|birds|cones|Their branches were covered with the white snow.
Q What did the grandfather bring out of the shed?|a large sleigh|a sack|a ladder|a pair of skis|He came out dragging a large hand-sleigh.
Q How did the grandfather steer?|with his feet and a pole|with reins|with a wheel|with his voice|It could be guided by the feet, with the help of a pole fastened to the side.
Q When was Heidi to start for home?|when it began to grow dark|at noon|the next morning|straight away|When it begins to grow dark you must start on your way home again.
Q Why did Heidi say that the trees were silver and gold?|They sparkled in the sunlight.|They had been painted.|They were hung with coins.|It was autumn.|The snow glittered and sparkled in the sunlight.
Q What does the grandfather do that shows how much he cares for Heidi?|He wraps her up and holds her tightly.|He pulls the sleigh home.|He leaves her at the hut.|He shuts the shed.|He wrapped her in the sack to keep her warm and put his arm closely round her.
Q What does flying through the air like a bird tell us about the ride?|It was very fast.|It was very high.|It was very noisy.|It was very long.|The sleigh shot down the mountain so quickly that they seemed to fly.
Q Why did the grandfather go home on foot?|A sleigh cannot slide uphill.|The sleigh was broken.|He was cross.|He wanted to meet Peter.|He went up the mountain, pulling his sleigh after him.
# 4|From a Railway Carriage|classic poem|A Child's Garden of Verses|Robert Louis Stevenson|1885
Faster than fairies, faster than witches,
Bridges and houses, hedges and ditches;
And charging along like troops in a battle
All through the meadows the horses and cattle:
All of the sights of the hill and the plain
Fly as thick as driving rain;
And ever again, in the wink of an eye,
Painted stations whistle by.
/
Here is a child who clambers and scrambles,
All by himself and gathering brambles;
Here is a tramp who stands and gazes;
And there is the green for stringing the daisies.
Here is a cart run away in the road
Lumping along with man and load;
And here is a mill, and there is a river:
Each a glimpse and gone for ever.
Q What are the horses and cattle compared to?|troops in a battle|fairies|driving rain|painted stations|They seem to be charging along like troops in a battle.
Q What is the child in the poem doing?|picking brambles|stringing daisies|driving a cart|waving at the train|He is all by himself and gathering brambles.
Q What is running along the road with a man in it?|a cart|a car|a train|a horse|Here is a cart run away in the road, lumping along with man and load.
Q Which word rhymes with gazes?|daisies|scrambles|river|road|The poet pairs gazes with daisies.
Q Where is the person who is speaking?|on a moving train|on a bridge|in a field|at a station|The title tells us, and everything rushes past.
Q Are the horses and cattle really charging?|No, it only looks like that from the train.|Yes, they are in a battle.|Yes, they are chasing the train.|No, they are asleep.|The train is moving, so the animals seem to rush backwards.
Q How does the rhythm of the poem suit its subject?|It is quick and steady, like a train on its rails.|It is slow and sleepy.|It stops after every word.|It has no pattern.|Read it aloud and you can hear the wheels.
Q What does Each a glimpse and gone for ever mean?|Everything is seen for a moment and never again.|The people have all moved away.|The poet has lost his glasses.|The train has broken down.|A glimpse is a very quick look.
# 5|The Lighthouse Keeper's Daughter|biography
Before dawn on 7 September 1838, Grace Darling looked out of her bedroom window in the Longstone Lighthouse, on the Farne Islands off the coast of Northumberland. A gale was screaming round the tower. Through the spray she could make out a dark shape on a distant rock. It was half of a ship.
The Forfarshire, a paddle steamer on her way from Hull to Dundee, had lost the power of her engines and been thrown on to the rock in the night. Within minutes she had broken in two. More than forty people were drowned. As the light grew, Grace and her father, William, saw something move. There were survivors.
William judged that the sea was too rough for the lifeboat to set out from the shore. That left only their own boat, a heavy wooden rowing boat that normally needed three strong men. There were two of them, and one was a young woman of twenty-two. They rowed for almost a mile, taking the longer way round so that the islands would shelter them. When they reached the rock, William leapt out, and Grace had to hold the boat steady by herself, rowing forwards and backwards among the breaking waves so that it would not be smashed.
Nine people were saved. The newspapers made Grace the most famous woman in the country. Painters rowed out to the lighthouse to paint her portrait. Strangers wrote to ask for a lock of her hair, until she joked that she would soon be bald. She was offered money to appear on the stage, and refused. She went on living at the lighthouse with her family, and wrote that she had no time for idleness, for the work of the house had to be done.
Q Where was the Forfarshire going?|to Dundee|to Hull|to the Farne Islands|to Northumberland|She was on her way from Hull to Dundee.
Q Why did the lifeboat not come from the shore?|William thought that the sea was too rough for it.|Nobody had seen the wreck.|It had sunk.|There were no men to row it.|William judged that the sea was too rough for the lifeboat to set out.
Q How many strong men did the rowing boat normally need?|three|two|nine|one|It normally needed three strong men.
Q What did Grace do while her father was on the rock?|She held the boat steady.|She climbed on to the wreck.|She rowed home for help.|She lit a lamp.|She rowed forwards and backwards so that it would not be smashed.
Q Why did they take the longer way round?|The islands gave some protection from the storm.|They were lost.|They wanted to save their strength for the return.|The short way was blocked by the ship.|They did it so that the islands would shelter them.
Q Why did Grace joke that she would soon be bald?|So many people asked for a piece of her hair.|The wind had pulled her hair out.|She was ill with worry.|A painter had cut her hair.|Each stranger wanted a lock of hair, and there were a great many of them.
Q What do we learn about Grace from the way that she treated her fame?|She was modest and preferred her ordinary life.|She was greedy for more.|She was angry with the newspapers.|She was proud and boastful.|She refused to go on the stage and got on with her work.
Q Why does the writer mention that she was twenty-two and that there were only two of them?|to show how unlikely their success was|to show that William was old|to explain why they were late|to compare her with the queen|The boat needed three strong men, so what they did was remarkable.
# 5|The House That Listened|story
It was the kind of house that estate agents describe as full of character, by which they mean that the roof leaks.
Tom's mother loved it at once. Tom did not. He had the feeling, from the first night, that when he spoke, something stopped what it was doing in order to hear him.
He tested it. "I wish that there were a shelf by my bed," he said, on Monday, to nobody. On Tuesday a floorboard by the bed had worked itself loose, and beneath it was a neat, dry space, exactly the right size for three books and a torch.
"This passage is freezing," he said on Wednesday. On Thursday, for no reason that the plumber could explain, the old radiator began to work.
It would have been easy to be frightened. Tom thought about it carefully, sitting on the stairs with his chin on his fists. A thing that wanted to scare you would creak. This house, he realised, was the least creaky house he had ever been in. It was holding its breath. It was trying so hard to be good.
How long had it been empty? Nine years, the agent had said. Nobody had wanted it.
Tom put his hand flat on the wall. It was warm, like the side of a horse.
"We're not going anywhere," he said aloud. "You don't have to do things for us. We like you the way you are."
There was a silence. Then, from the cellar to the chimney, every board, beam and stair in the building let go at once, in one enormous, comfortable creak.
Q What do estate agents mean by full of character, according to the writer?|The roof leaks.|The house is haunted.|Famous people lived there.|It is brightly painted.|The writer says so in the first sentence.
Q What appeared after Tom wished for a shelf?|a space under a floorboard|a new cupboard|a wooden box|a pile of books|Beneath the loose floorboard was a space for three books and a torch.
Q How long had the house been empty?|nine years|nine months|three years|a week|Nine years, the agent had said.
Q What does Tom notice is unusual about the house?|It does not creak.|It has no windows.|It is always cold.|It smells of horses.|It was the least creaky house he had ever been in.
Q Why, in Tom's opinion, was the house trying so hard?|It was afraid of being left empty again.|It wanted to frighten the plumber.|It was too old to stand up.|It wanted to be sold.|Nobody had wanted it for nine years, so it was trying to please them.
Q What is the effect of comparing the wall to the side of a horse?|It makes the house seem alive and gentle.|It makes the house seem dirty.|It tells us that Tom lived on a farm.|It makes the wall seem dangerous.|A horse is large, warm and breathing.
Q What does the enormous, comfortable creak at the end show?|The house has relaxed.|The house is falling down.|The house is angry.|A storm has begun.|It had been holding its breath, and now it lets go.
Q Which words best describe Tom?|thoughtful and kind|nervous and selfish|loud and careless|proud and lazy|He works out how the house feels and then comforts it.
# 5|Names Written in the Sky|history
Look up on a clear night and you will be looking at a very old book. Many of the stars in it still have the names that Arabic-speaking astronomers used a thousand years ago.
In the year 964, in the Persian city of Isfahan, a man called Abd al-Rahman al-Sufi finished a book about the fixed stars. He had begun with the work of Ptolemy, who wrote in Greek eight hundred years earlier. But he did not simply copy it. He went outside and checked. Star by star, he noted where Ptolemy had been wrong about how bright each one was, and he drew every constellation twice: once as we see it from the Earth, and once as if we were looking down on it from outside the sky. He also described a small cloud near the mouth of a great fish. It was the Andromeda Galaxy, and his is the oldest record of it that we have.
Later, when scholars in Spain translated such books into Latin, they often kept the Arabic names and spelled them as best they could. That is why the tail of the swan is still called Deneb, from dhanab, meaning tail. It is why Rigel, at the foot of Orion, comes from rijl, meaning foot. Some names were badly bruised on the way. Betelgeuse has been copied so carelessly, so many times, that experts still argue about what it first meant.
So the sky is a kind of family album. Greek stories, Arabic names and Latin spellings all sit side by side in it, and nobody has ever tried to tidy them up.
Q In which city did al-Sufi finish his book?|Isfahan|Baghdad|Athens|Damascus|He finished it in the Persian city of Isfahan.
Q What did al-Sufi draw twice?|every constellation|the Sun|a great fish|a map of Spain|He drew every constellation twice.
Q What does the word dhanab mean?|tail|foot|swan|star|Deneb comes from dhanab, meaning tail.
Q What was the small cloud that he described?|a galaxy|a storm|a planet|a comet|It was the Andromeda Galaxy.
Q What made al-Sufi more than a copier?|He checked the stars for himself.|He wrote in Greek.|He used a telescope.|He gave the stars new names.|He went outside and checked, and noted where Ptolemy had been wrong.
Q What does the writer mean by saying that some names were badly bruised?|They were changed by careless copying.|They were rude.|They were written in purple ink.|They were forgotten for ever.|Betelgeuse was copied so carelessly that its first meaning is uncertain.
Q Why does the writer compare the sky to a family album?|It holds pieces from many people and times.|It is full of photographs.|It is kept in a cupboard.|It shows one family.|Greek stories, Arabic names and Latin spellings sit side by side.
Q What is the writer's attitude to this mixture?|pleased by it|annoyed by it|worried about it|bored by it|The writer describes it warmly, and seems glad that nobody has tidied it up.
# 5|The Last Performance of the Great Zamboni|story
The Great Zamboni had sawn four hundred and six ladies in half, and had put every one of them back together. Tonight there were nine people in the audience, and one of them was asleep.
He looked at them through the gap in the curtain. He looked at Colette, his dove, who was fourteen and had a cough. "One more," he told her, "and then the seaside."
The scarves went well enough. The rings stuck. When he pulled the flowers from his sleeve, two of them fell off, and a boy in the front row said, not unkindly, "They're plastic."
"They are," said the Great Zamboni. He stopped. In fifty-one years he had never stopped in the middle of a trick. "They're plastic, and there's a string up my arm. Would you like to see?"
The boy came up on to the stage. The old man rolled back his sleeve and showed him the string. He showed him the false bottom in the hat. One by one, the others left their seats and gathered round, even the one who had been asleep, and he took apart every secret he had, like a watchmaker emptying out a watch.
"But what about the dove?" said the boy at last. "How does she know when to fly?"
The Great Zamboni opened his mouth, and shut it again. He looked at Colette. She put her head on one side.
"Do you know," he said slowly, "I have absolutely no idea."
And that was the only real magic of the evening, and everybody there remembered it for the rest of their lives.
Q How many people were in the audience?|nine|four hundred and six|fifty-one|fourteen|Tonight there were nine people in the audience.
Q What is Colette?|a dove|a dog|a lady in a box|a rabbit|He looked at Colette, his dove.
Q What went wrong with the flowers?|Two of them fell off.|They were real.|They caught fire.|They were stolen.|When he pulled them from his sleeve, two of them fell off.
Q How long had he been a magician?|fifty-one years|fourteen years|nine years|a hundred years|In fifty-one years he had never stopped in the middle of a trick.
Q What does and then the seaside tell us?|He is planning to stop working.|He is going on tour.|The dove lives by the sea.|The next show is at the beach.|One more show, and then he will retire.
Q Why does the writer compare him to a watchmaker emptying out a watch?|He is showing how all the hidden parts work.|He keeps looking at the time.|He is mending a clock.|He is working very slowly.|A watch is full of tiny secret parts, just as his act is.
Q Why was the dove the only real magic?|Even he could not explain how she knew.|She could talk.|She was made of plastic.|She did a card trick.|Every other trick had a secret, but this one was a true mystery.
Q How do the feelings in the story change?|from tired disappointment to shared wonder|from joy to fear|from anger to sleep|from excitement to boredom|It begins with an old man and a tiny audience, and ends with a memory for life.
# 5|Twenty Grams of Courage|information
A swallow weighs about as much as four sheets of paper. Every autumn it flies to the other end of the world.
The swallows that hatch in British barns spend our winter in South Africa, some six thousand miles away. Nobody shows them the route. A young bird that has never left its own village sets off across France and Spain, crosses the sea near Gibraltar, and then faces the Sahara, where there is almost nothing to eat or drink for a thousand miles. It covers about two hundred miles a day, feeding on insects as it flies. Many die on the way, from hunger, storms or simple exhaustion. In April the survivors turn round and do it all again, and some return to the very same beam in the very same barn.
For centuries the disappearance of swallows was a puzzle. In the 1700s, serious and learned people believed that they spent the winter asleep in the mud at the bottom of ponds. It was not as foolish as it sounds. Swallows gather over water in the autumn, and then one morning they are gone.
The proof came in 1912. A swallow was caught in a farmhouse in South Africa, and on its leg was a tiny metal ring with a number and an address. It had been put there eighteen months earlier by a man called John Masefield, in the porch of his house in Staffordshire.
How do they find their way? Scientists think that they use the Sun, the stars and even the pull of the Earth's magnetism. But knowing which tools a traveller carries is not the same as understanding the journey.
Q Where do British swallows spend our winter?|South Africa|Spain|the Sahara|Gibraltar|They spend our winter in South Africa.
Q What do swallows eat on the way?|insects|seeds|fish|nothing at all|They feed on insects as they fly.
Q Where did people once believe that swallows spent the winter?|in the mud under ponds|on the Moon|in barns|in the clouds|Learned people believed that they slept in the mud at the bottom of ponds.
Q How was the swallow of 1912 recognised?|by a ring on its leg|by its song|by its colour|by a photograph|On its leg was a tiny metal ring with a number and an address.
Q Why was the old belief not as foolish as it sounds?|Swallows gather over water just before they vanish.|Swallows can swim.|Swallows are the colour of mud.|Ponds are warm in winter.|People saw them near water, and then they were gone.
Q Why is the title a good one?|It joins the bird's tiny weight with its great bravery.|It tells us how to weigh a bird.|It is about a brave man.|It explains magnetism.|A swallow weighs about twenty grams, yet it makes a dangerous journey.
Q What does the last sentence suggest?|There is still something mysterious about it.|Swallows carry tools.|Scientists have solved everything.|Travelling is easy.|We know what they may use, but we do not fully understand how they do it.
Q Which fact shows best how well swallows can find their way?|Some return to the same beam in the same barn.|They weigh about twenty grams.|They gather over water.|They fly two hundred miles a day.|To come back to one beam after twelve thousand miles is astonishing.
`;
})(typeof window !== 'undefined' ? window : globalThis);
