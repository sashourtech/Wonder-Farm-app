/* Star Keeper: reading passages, part 3 of 3. Each one starts with "# level | title | kind", and classics also have the book, the author and the year.
   Lines beginning B set the scene. Lines beginning Q are questions: question | answer | three wrong answers | why. The first four are for the first visit.
   In a poem, a line with only / is a gap between verses. */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.read3 = `
# 5|The Tunnel|poem
We dared each other. That was how it started.
The railway tunnel, blocked for forty years,
Breathed out at us, a breath as cold as pennies,
And everything we said came back in tears.
/
I went in first. I counted. Every footstep
Was followed by another, not quite mine.
Behind, the entrance shrank to half a sixpence.
Ahead, the dark lay thick along the line.
/
I thought of trains. I thought of all those faces
That must have flickered past here, row on row,
And lit this very brick for half a second,
And gone wherever people used to go.
/
Then something moved. A bat? A drip? A stranger?
I did not wait politely to be told.
I ran, and burst like thunder from the darkness,
And stood there, blinking, in a field of gold.
/
"What did you see?" they whispered. I was silent.
The buttercups were blowing in the sun.
"Nothing," I said. But I had seen the darkness,
And knew that I was not the only one.
Q Why did the children go to the tunnel?|for a dare|to catch a train|to shelter from rain|to look for a bat|We dared each other. That was how it started.
Q How long had the tunnel been blocked?|forty years|four years|a hundred years|half a year|The railway tunnel, blocked for forty years.
Q What was the air from the tunnel compared to?|cold pennies|thunder|buttercups|smoke|A breath as cold as pennies.
Q What was outside the tunnel?|a field of buttercups|a railway station|a dark wood|a city street|The field of gold is a field of buttercups in the sun.
Q What was the footstep that was not quite mine?|an echo|a ghost|a friend following|a train|Sound bounces back in a tunnel, so each step is heard twice.
Q What does the entrance shrank to half a sixpence tell us?|The speaker had gone a long way in.|The speaker had found a coin.|The tunnel was falling down.|It was getting late.|From far inside, the way out looks as small as part of a coin.
Q What does I did not wait politely to be told mean?|The speaker ran away at once.|The speaker asked a question.|The speaker was rude to a stranger.|The speaker waited quietly.|It is a joking way to admit to being frightened.
Q Why does the speaker say Nothing?|The feeling is too hard to explain.|The tunnel was full of people.|The speaker has forgotten.|The speaker never went in.|The next words, But I had seen the darkness, show that there was something.
# 5|The Quiet Heroes of Bletchley|history
In the Second World War, the most secret place in Britain was a country house in Buckinghamshire with an ugly roof and a duck pond.
The German armed forces sent their orders by radio, scrambled by a machine called Enigma. It looked like a typewriter in a wooden box. Each time a key was pressed, its wheels turned, so that the same letter was hardly ever changed in the same way twice. There were about 159 million million million ways of setting it up, and at midnight every day the settings were changed. The Germans were certain that nobody could break it.
Polish mathematicians had already found a way in before the war, and they gave what they knew to Britain and France. At Bletchley Park, people who were good at patterns were gathered together: mathematicians, chess champions, language experts and lovers of crosswords. Alan Turing and Gordon Welchman designed huge clicking machines, called bombes, to search through the possibilities. By the end of the war, nearly nine thousand people worked there, day and night, and about three quarters of them were women.
What they learned saved ships, battles and very many lives. Some historians think that it made the war shorter by two years.
Then it was over, and everyone went home, and said nothing. They had promised. For almost thirty years, husbands did not tell wives, and daughters did not tell parents. One couple is said to have been married for years before each discovered that the other had worked there too.
Q What was Enigma?|a machine for scrambling messages|a country house|a kind of radio|a chess champion|Orders were scrambled by a machine called Enigma.
Q How often were the settings changed?|every day|every hour|once a week|never|At midnight every day the settings were changed.
Q Who had found a way in before the war?|Polish mathematicians|chess champions|Alan Turing|the French army|They gave what they knew to Britain and France.
Q What were the bombes?|machines that searched for the settings|weapons|messages|ducks on the pond|They were huge clicking machines to search through the possibilities.
Q Why were crossword lovers useful?|They were good at spotting patterns.|They were very quiet.|They spoke German.|They could type quickly.|People who were good at patterns were gathered together.
Q Why does the writer mention the ugly roof and the duck pond?|to show how ordinary the secret place looked|to explain how the code worked|to help the reader find it|to make fun of the ducks|It is surprising that something so important happened in such a place.
Q Why are the people called quiet heroes?|They did great things and told nobody.|They worked in whispers.|They were shy.|They were never angry.|They kept their promise for almost thirty years.
Q Which words show that the writer is not certain that the story of the couple is true?|is said to have been|for years|each discovered|had worked there too|This phrase tells us that the writer is passing on something heard from others.
# 5|The Orchard Wall|story
"Something there is that doesn't love a wall," my grandmother used to say, whenever another piece of ours fell down. She had it from a poem. Every spring, when the frost had finished with it, we walked along the wall together, she on our side and old Mr Pike on his, putting back the stones that the winter had thrown off.
They never spoke. They had not spoken, my mother told me, for thirty-three years, and nobody could remember why. A dog had been mentioned. There was something about a gate.
The spring that I was twelve, my grandmother's knee was bad, so I went instead. Mr Pike was already there. He picked up a stone, turned it round until it fitted and set it in its place, without once looking at me.
"She's not ill, is she?" he said to the wall.
"It's only her knee."
He put on another stone. We worked up the hill. At the top, where the wall is lowest, there is an apple tree that leans over from our side and drops half its fruit on his. I saw that somebody had propped up the heavy branch with a forked pole. The pole was on Mr Pike's side. It had been there for so long that moss had grown over it.
I looked at the pole. He looked at the sky.
"You might tell her," he said, "that it was my dog."
I told her. She said nothing for a while. Then she said that it was a good deal of trouble, every year, to mend a wall, and that she could not think what we were keeping in.
Q Where did the grandmother's saying come from?|a poem|Mr Pike|a newspaper|her mother|She had it from a poem.
Q When was the wall mended?|every spring|every winter|once a month|every thirty-three years|Every spring, when the frost had finished with it.
Q Why did the narrator go in the grandmother's place?|Her knee was bad.|She was too angry.|She had gone away.|She had died.|My grandmother's knee was bad, so I went instead.
Q What was holding up the apple branch?|a forked pole|the wall|a rope|a ladder|Somebody had propped up the heavy branch with a forked pole.
Q What did the moss on the pole prove?|Mr Pike had been caring for the tree for years.|The pole had just been put there.|The tree was dying.|It had rained a great deal.|Moss grows slowly, so the pole had been there for a long time.
Q What was Mr Pike really doing when he said that it was his dog?|admitting that the quarrel had been his fault|asking for his dog back|starting a new quarrel|telling a joke|After thirty-three years, this was his way of saying sorry.
Q Why did Mr Pike speak to the wall and look at the sky?|He was embarrassed to show that he cared.|He could not see the narrator.|He was looking for rain.|He was talking to himself.|He does not find it easy to speak about his feelings.
Q What does the grandmother mean at the end?|There is no longer any need for the wall.|The wall should be higher.|She has lost some animals.|She is tired of apples.|If they are friends again, there is nothing to keep apart.
# 5|The Captain at the Inn|classic|Treasure Island|Robert Louis Stevenson|1883
I remember him as if it were yesterday, as he came plodding to the inn door, his sea-chest following behind him in a hand-barrow: a tall, strong, heavy, nut-brown man, his tarry pigtail falling over the shoulder of his soiled blue coat, his hands ragged and scarred, with black, broken nails, and the sabre cut across one cheek, a dirty, livid white.
Then he rapped on the door with a bit of stick like a handspike that he carried, and when my father appeared, called roughly for a glass of rum.
This, when it was brought to him, he drank slowly, like a connoisseur, lingering on the taste and still looking about him at the cliffs and up at our signboard.
"This is a handy cove," says he at length; "and a pleasant situated grog-shop. Much company, mate?"
My father told him no, very little company, the more was the pity.
"Well, then," said he, "this is the berth for me. Here you, matey," he cried to the man who trundled the barrow; "bring up alongside and help up my chest. I'll stay here a bit," he continued. "I'm a plain man; rum and bacon and eggs is what I want, and that head up there for to watch ships off. What you might call me? You might call me captain. Oh, I see what you're at. There." And he threw down three or four gold pieces on the threshold. "You can tell me when I've worked through that," says he, looking as fierce as a commander.
Q What was the visitor pulling behind him?|a sea-chest|a cart full of rum|a boat|a dog|His sea-chest was following behind him in a hand-barrow.
Q What mark did he have on his cheek?|a scar|a tattoo|a bruise|a birthmark|He had a sabre cut across one cheek.
Q Why did the captain like the inn?|Very few people came there.|The food was famous.|It was near a town.|It was brand new.|He asked whether there was much company, and was glad that there was not.
Q What did he throw down on the threshold?|gold pieces|his hat|a map|his stick|He threw down three or four gold pieces.
Q What does as he came plodding tell us about the way that he walked?|slowly and heavily|lightly and quickly|on tiptoe|with a limp|To plod is to walk with slow, heavy steps.
Q What might the captain be afraid of?|being found by somebody|running out of money|the sea|the innkeeper|He wants a quiet place, and he wants to watch the ships from the cliff.
Q What impression does the writer give of the captain?|rough and dangerous|gentle and shy|weak and foolish|rich and elegant|The ragged hands, the scar and the fierce look all suggest danger.
Q Why does the captain say You might call me captain?|He does not want to give his real name.|He has forgotten his name.|He is a famous captain.|He is being polite.|He avoids saying who he is. That makes us suspicious.
# 5|The Magic in the Attic|classic|A Little Princess|Frances Hodgson Burnett|1905
B Sara is a servant who sleeps in a cold, bare attic. One night, while she is asleep, somebody creeps in.
At first she did not open her eyes. She felt too sleepy and, curiously enough, too warm and comfortable. She was so warm and comfortable, indeed, that she did not believe she was really awake. She never was as warm and cosy as this except in some lovely vision.
"What a nice dream!" she murmured.
She tried to keep her eyes closed tightly, but she could not. Something was forcing her to awaken, something in the room. It was a sense of light, and a sound, the sound of a crackling, roaring little fire.
Her eyes opened in spite of herself. And then she actually smiled, for what she saw she had never seen in the attic before, and knew she never should see.
"Oh, I haven't awakened," she whispered, daring to rise on her elbow and look all about her. "I am dreaming yet." She knew it must be a dream, for if she were awake such things could not, could not be.
Do you wonder that she felt sure she had not come back to earth? This is what she saw. In the grate there was a glowing, blazing fire; on the hob was a little brass kettle hissing and boiling; spread upon the floor was a thick, warm crimson rug; before the fire a folding-chair, unfolded, and with cushions on it; by the chair a small folding-table, unfolded, covered with a white cloth, and upon it spread small covered dishes, a cup, a saucer, a teapot; on the bed were new warm coverings and a satin-covered down quilt; at the foot a curious wadded silk robe, a pair of quilted slippers, and some books. The room of her dream seemed changed into fairyland, and it was flooded with warm light, for a bright lamp stood on the table covered with a rosy shade.
Q What sound helped to wake Sara?|a crackling fire|a kettle falling|a knock at the door|a bird singing|It was the sound of a crackling, roaring little fire.
Q What colour was the rug?|crimson|white|gold|blue|Upon the floor was a thick, warm crimson rug.
Q What was at the foot of the bed?|a robe, slippers and some books|a kettle and a teapot|a lamp|a folding table|At the foot were a wadded silk robe, a pair of quilted slippers, and some books.
Q What was the kettle doing?|hissing and boiling|cooling on the floor|leaking|whistling a tune|A little brass kettle was hissing and boiling.
Q Why did Sara think that she was dreaming?|Her attic was never warm and comfortable.|Her eyes were closed.|She was ill.|Somebody told her so.|She had never seen such things in the attic before, and knew that she never should.
Q Why did Sara try to keep her eyes shut?|She did not want the dream to end.|The light hurt her eyes.|She was afraid of the fire.|She was hiding from somebody.|She was enjoying what she thought was a dream.
Q Why does the writer list so many objects in the room?|to help us share Sara's amazement|to tell us what to buy|because Sara is counting them|to show that the room is untidy|As each thing is named, we look round the room with her.
Q What do we learn about the person who brought the gifts?|The person was kind and wanted to stay secret.|The person was careless.|The person wanted to be paid.|The person was a thief.|Everything was arranged for her comfort while she slept, and nobody waited to be thanked.
# 5|Something in the Sand|classic|Five Children and It|Edith Nesbit|1902
B Some children are digging in a sandpit, and trying to dig all the way to Australia.
Anthea suddenly screamed:
'Cyril! Come here! Oh, come quick! It's alive! It'll get away! Quick!'
They all hurried back.
'It's a rat, I shouldn't wonder,' said Robert. 'Father says they infest old places - and this must be pretty old if the sea was here thousands of years ago.'
'Perhaps it is a snake,' said Jane, shuddering.
'Let's look,' said Cyril, jumping into the hole. 'I'm not afraid of snakes. I like them. If it is a snake I'll tame it, and it will follow me everywhere, and I'll let it sleep round my neck at night.'
'Oh, don't be silly!' said Anthea; 'it's not a rat, it's much bigger. And it's not a snake. It's got feet; I saw them; and fur! No, not the spade. You'll hurt it! Dig with your hands.'
'And let it hurt me instead! That's so likely, isn't it?' said Cyril, seizing a spade.
'Oh, don't!' said Anthea. 'Squirrel, don't. I know it sounds silly, but it said something. It really and truly did.'
'What?'
'It said, "You let me alone".'
They dug carefully, and presently everyone could see that there really was something moving in the bottom of the hole.
Then Anthea cried out, 'I'm not afraid. Let me dig,' and fell on her knees and began to scratch like a dog does when he has suddenly remembered where it was that he buried his bone.
'Oh, I felt fur,' she cried, half laughing and half crying. 'I did indeed! I did!' when suddenly a dry husky voice in the sand made them all jump back, and their hearts jumped nearly as fast as they did.
'Let me alone,' it said. And now everyone heard the voice and looked at the others to see if they had too.
Q Who saw the creature first?|Anthea|Cyril|Robert|Jane|Anthea suddenly screamed and called the others.
Q What did Robert think that it was?|a rat|a snake|a squirrel|a fish|It's a rat, I shouldn't wonder, said Robert.
Q How did Anthea know that it was not a snake?|It had feet and fur.|It was too small.|It was asleep.|It had a voice.|It's got feet; I saw them; and fur.
Q What did the creature say?|Let me alone.|Help me.|Dig with your hands.|Follow me.|Let me alone, it said, in a dry husky voice.
Q Why did Anthea want them to dig with their hands?|A spade might hurt the creature.|The spade was broken.|It was quicker.|The sand was wet.|No, not the spade. You'll hurt it.
Q Which word best describes Cyril when he talks about taming a snake?|boastful|frightened|gentle|sleepy|He says that he is not afraid and that it will follow him everywhere.
Q What does the writer compare Anthea to as she digs?|a dog looking for a bone|a rat in a hole|a snake in the sand|a rabbit in a burrow|She scratched like a dog that has remembered where he buried his bone.
Q Why did the children look at one another at the end?|to check that they had all heard it|to decide who should go home|to share a joke|to choose a name for it|They looked at the others to see if they had heard it too.
# 5|The White Way|classic|Anne of Green Gables|L. M. Montgomery|1908
B Matthew is driving Anne, who has no family, to her new home for the first time.
The "Avenue," so called by the Newbridge people, was a stretch of road four or five hundred yards long, completely arched over with huge, wide-spreading apple-trees, planted years ago by an eccentric old farmer. Overhead was one long canopy of snowy fragrant bloom. Below the boughs the air was full of a purple twilight and far ahead a glimpse of painted sunset sky shone like a great rose window at the end of a cathedral aisle.
Its beauty seemed to strike the child dumb. She leaned back in the buggy, her thin hands clasped before her, her face lifted rapturously to the white splendour above. Even when they had passed out and were driving down the long slope to Newbridge she never moved or spoke.
When three more miles had dropped away behind them the child had not spoken. She could keep silence, it was evident, as energetically as she could talk.
"I guess you're feeling pretty tired and hungry," Matthew ventured to say at last, accounting for her long visitation of dumbness with the only reason he could think of. "But we haven't very far to go now, only another mile."
She came out of her reverie with a deep sigh and looked at him with the dreamy gaze of a soul that had been wondering afar, star-led.
"Oh, Mr. Cuthbert," she whispered, "that place we came through, that white place, what was it?"
"Well now, you must mean the Avenue," said Matthew after a few moments' profound reflection. "It is a kind of pretty place."
"Pretty? Oh, pretty doesn't seem the right word to use. Nor beautiful, either. They don't go far enough.
Q What kind of trees grew over the road?|apple trees|oak trees|fir trees|cherry trees|It was arched over with huge, wide-spreading apple-trees.
Q Who had planted the trees?|an eccentric old farmer|Matthew|the people of the village|Anne|They were planted years ago by an eccentric old farmer.
Q Why did Matthew think that Anne was quiet?|She was tired and hungry.|She was angry.|She was asleep.|She was afraid of him.|I guess you're feeling pretty tired and hungry.
Q How much further did they have to go when Matthew spoke?|a mile|three miles|five hundred yards|ten miles|We haven't very far to go now, only another mile.
Q Why was Anne really silent?|The beauty of the place had overwhelmed her.|She did not like Matthew.|She was too cold to talk.|She had forgotten how to speak.|Its beauty seemed to strike the child dumb.
Q What is the sunset sky compared to?|a rose window in a cathedral|a painted fan|a canopy of snow|a purple curtain|It shone like a great rose window at the end of a cathedral aisle.
Q Why does Anne object to the word pretty?|It is too weak for what she saw.|It is spelled wrongly.|It is a rude word.|It means the same as white.|Oh, pretty doesn't seem the right word to use. They don't go far enough.
Q How are Matthew and Anne different?|He is plain and practical, and she is full of imagination.|He is cruel, and she is kind.|He is talkative, and she is shy.|He is young, and she is old.|He calls it a kind of pretty place, but she cannot find a word that is good enough.
# 5|Run and Find Out|classic|The Jungle Book|Rudyard Kipling|1894
One day, a high summer flood washed him out of the burrow where he lived with his father and mother, and carried him, kicking and clucking, down a roadside ditch. He found a little wisp of grass floating there, and clung to it till he lost his senses. When he revived, he was lying in the hot sun on the middle of a garden path, very draggled indeed, and a small boy was saying, "Here's a dead mongoose. Let's have a funeral."
"No," said his mother, "let's take him in and dry him. Perhaps he isn't really dead."
They took him into the house, and a big man picked him up between his finger and thumb and said he was not dead but half choked. So they wrapped him in cotton wool, and warmed him over a little fire, and he opened his eyes and sneezed.
It is the hardest thing in the world to frighten a mongoose, because he is eaten up from nose to tail with curiosity. The motto of all the mongoose family is "Run and find out," and Rikki-tikki was a true mongoose. He looked at the cotton wool, decided that it was not good to eat, ran all round the table, sat up and put his fur in order, scratched himself, and jumped on the small boy's shoulder.
"There are more things to find out about in this house," he said to himself, "than all my family could find out in all their lives. I shall certainly stay and find out."
He spent all that day roaming over the house. He nearly drowned himself in the bath-tubs, put his nose into the ink on a writing table, and burned it on the end of the big man's cigar, for he climbed up in the big man's lap to see how writing was done. At nightfall he ran into Teddy's nursery to watch how kerosene lamps were lighted, and when Teddy went to bed Rikki-tikki climbed up too. But he was a restless companion, because he had to get up and attend to every noise all through the night, and find out what made it.
Q What carried the mongoose away from his home?|a flood|a big man|a storm wind|a small boy|A high summer flood washed him out of the burrow.
Q What did the boy want to do at first?|have a funeral|keep him as a pet|put him back in the ditch|give him a bath|He thought that the mongoose was dead. Let's have a funeral.
Q What did they wrap him in?|cotton wool|a towel|a blanket|leaves|They wrapped him in cotton wool, and warmed him over a little fire.
Q What is the motto of the mongoose family?|Run and find out|Wait and see|Look before you leap|Stay at home|The motto of all the mongoose family is Run and find out.
Q What does eaten up from nose to tail with curiosity mean?|He wants to know about everything.|Something has bitten him.|He is very hungry.|He is covered in fleas.|Curiosity fills every part of him.
Q Why was he a restless companion at night?|He got up to find out about every noise.|He snored.|He was afraid of the dark.|He was looking for food.|He had to get up and attend to every noise all through the night.
Q Which of these shows that curiosity can get him into trouble?|He nearly drowned in the bath.|He sneezed.|He sat up and put his fur in order.|He was warmed by a fire.|He nearly drowned himself in the bath-tubs and put his nose into the ink.
Q What is the writer's attitude to the mongoose?|amused and fond|cold and critical|frightened|bored|He describes each mishap in a warm and playful way.
# 5|The Garden Where Spring Forgot|classic|The Selfish Giant|Oscar Wilde|1888
B Every day after school, children played in a giant's beautiful garden while he was away. Then he came home.
"My own garden is my own garden," said the Giant; "any one can understand that, and I will allow nobody to play in it but myself." So he built a high wall all round it, and put up a notice-board.
He was a very selfish Giant.
The poor children had now nowhere to play. They tried to play on the road, but the road was very dusty and full of hard stones, and they did not like it. They used to wander round the high wall when their lessons were over, and talk about the beautiful garden inside. "How happy we were there," they said to each other.
Then the Spring came, and all over the country there were little blossoms and little birds. Only in the garden of the Selfish Giant it was still winter. The birds did not care to sing in it as there were no children, and the trees forgot to blossom. Once a beautiful flower put its head out from the grass, but when it saw the notice-board it was so sorry for the children that it slipped back into the ground again, and went off to sleep. The only people who were pleased were the Snow and the Frost. "Spring has forgotten this garden," they cried, "so we will live here all the year round."
The Snow covered up the grass with her great white cloak, and the Frost painted all the trees silver. Then they invited the North Wind to stay with them, and he came. He was wrapped in furs, and he roared all day about the garden, and blew the chimney-pots down. "This is a delightful spot," he said, "we must ask the Hail on a visit." So the Hail came. Every day for three hours he rattled on the roof of the castle till he broke most of the slates, and then he ran round and round the garden as fast as he could go. He was dressed in grey, and his breath was like ice.
Q What did the Giant build round his garden?|a high wall|a wooden fence|a hedge|a ditch|So he built a high wall all round it.
Q Where did the children try to play?|on the road|in the school|in a field|in the snow|They tried to play on the road, but it was dusty and full of stones.
Q What did the flower do when it saw the notice-board?|It slipped back into the ground.|It grew over the wall.|It changed colour.|It began to sing.|It was so sorry for the children that it slipped back into the ground again.
Q Who were pleased that Spring had not come?|the Snow and the Frost|the children|the birds|the trees|The only people who were pleased were the Snow and the Frost.
Q Why did Spring not come to the garden?|The Giant had driven the children away.|The garden had no flowers.|The wall was too high for the Sun.|The Giant had locked the gate too late.|There were no children, so the birds did not sing and the trees forgot to blossom.
Q The writer describes the Snow and the Frost as if they were what?|guests who have moved in|soldiers who are fighting|teachers in a school|trees in a wood|They talk, they wear a cloak, and they decide to live there all the year round.
Q What does his conversation about My own garden is my own garden show about the Giant?|He cares only about himself.|He is a good gardener.|He cannot speak well.|He is lonely and shy.|He says that nobody may play in it but himself.
Q What lesson does this part of the story suggest?|Selfishness makes life cold and empty.|Snow is good for gardens.|Children should stay at home.|Walls keep out the wind.|When he shuts the children out, he shuts out the spring as well.
# 5|Behind the Curtain|classic|Little Women|Louisa May Alcott|1868
Jo saw a big red-headed youth approaching her corner, and fearing he meant to engage her, she slipped into a curtained recess, intending to peep and enjoy herself in peace. Unfortunately, another bashful person had chosen the same refuge, for, as the curtain fell behind her, she found herself face to face with the 'Laurence boy'.
"Dear me, I didn't know anyone was here!" stammered Jo, preparing to back out as speedily as she had bounced in.
But the boy laughed and said pleasantly, though he looked a little startled, "Don't mind me, stay if you like."
"Shan't I disturb you?"
"Not a bit. I only came here because I don't know many people and felt rather strange at first, you know."
"So did I. Don't go away, please, unless you'd rather."
The boy sat down again and looked at his pumps, till Jo said, trying to be polite and easy, "I think I've had the pleasure of seeing you before. You live near us, don't you?"
"Next door." And he looked up and laughed outright, for Jo's prim manner was rather funny when he remembered how they had chatted about cricket when he brought the cat home.
That put Jo at her ease and she laughed too, as she said, in her heartiest way, "We did have such a good time over your nice Christmas present."
"Grandpa sent it."
"But you put it into his head, didn't you, now?"
"How is your cat, Miss March?" asked the boy, trying to look sober while his black eyes shone with fun.
"Nicely, thank you, Mr. Laurence. But I am not Miss March, I'm only Jo," returned the young lady.
"I'm not Mr. Laurence, I'm only Laurie."
"Laurie Laurence, what an odd name."
"My first name is Theodore, but I don't like it, for the fellows called me Dora, so I made them say Laurie instead."
Q Why did Jo hide behind the curtain?|She did not want to be asked to dance.|She was playing a game.|She had torn her dress.|She wanted to meet Laurie.|She feared that the red-headed youth meant to ask her to dance.
Q Who was already behind the curtain?|the Laurence boy|her sister|the red-headed youth|a cat|She found herself face to face with the Laurence boy.
Q Where does the boy live?|next door to Jo|far away|with Jo's aunt|above a shop|You live near us, don't you? Next door.
Q What did the boy once bring home for Jo's family?|their cat|a cricket bat|a pair of shoes|a curtain|They had chatted about cricket when he brought the cat home.
Q Why does the writer call the boy another bashful person?|Like Jo, he was too shy for the party.|He was rude.|He was hurt.|He was very loud.|Bashful means shy. He felt rather strange because he did not know many people.
Q Why did the boy laugh at the way that Jo spoke?|She was trying to sound very polite and grown-up.|She had forgotten his name.|She told a joke.|She spoke in another language.|Jo's prim manner was rather funny, because they had chatted freely before.
Q What do Jo and Laurie have in common?|Neither likes the name that they were given.|They are both good dancers.|They are in the same class.|They both have red hair.|She says that she is only Jo, and he says that he is only Laurie.
Q How does the mood change in this extract?|from awkward to friendly|from happy to sad|from calm to frightening|from noisy to silent|They begin by stammering and end by laughing together.
# 5|Lost Among the Doors|classic|The Princess and the Goblin|George MacDonald|1872
B Irene is a princess who lives in a huge old house. One wet day she goes exploring and loses her way.
She ran for some distance, turned several times, and then began to be afraid. Very soon she was sure that she had lost the way back. Rooms everywhere, and no stair! Her little heart beat as fast as her little feet ran, and a lump of tears was growing in her throat. But she was too eager and perhaps too frightened to cry for some time. At last her hope failed her. Nothing but passages and doors everywhere! She threw herself on the floor, and burst into a wailing cry broken by sobs.
She did not cry long, however, for she was as brave as could be expected of a princess of her age. After a good cry, she got up, and brushed the dust from her frock. Oh, what old dust it was! Then she wiped her eyes with her hands, for princesses don't always have their handkerchiefs in their pockets, any more than some other little girls I know of. Next, like a true princess, she resolved on going wisely to work to find her way back: she would walk through the passages, and look in every direction for the stair. This she did, but without success. She went over the same ground again and again without knowing it, for the passages and doors were all alike. At last, in a corner, through a half-open door, she did see a stair. But alas! it went the wrong way: instead of going down, it went up. Frightened as she was, however, she could not help wishing to see where yet further the stair could lead. It was very narrow, and so steep that she went on like a four-legged creature on her hands and feet.
Q What did Irene find everywhere?|passages and doors|windows and mirrors|stairs and lamps|dust and spiders|Nothing but passages and doors everywhere.
Q What did she use to wipe her eyes?|her hands|a handkerchief|her sleeve|a curtain|She wiped her eyes with her hands.
Q What was unusual about the stair that she found?|It went up, not down.|It was made of gold.|It had no steps.|It was broken.|It went the wrong way: instead of going down, it went up.
Q How did she climb the stair?|on her hands and feet|two steps at a time|backwards|by holding a rope|It was so steep that she went on like a four-legged creature.
Q Why did she go over the same ground again and again?|All the passages looked alike.|She was looking for something.|She liked walking.|Somebody was following her.|The passages and doors were all alike, so she could not tell where she had been.
Q What does Oh, what old dust it was tell us?|Nobody had been there for a very long time.|The dust was valuable.|She was very untidy.|The house was being cleaned.|Old dust gathers where nobody goes.
Q Why did she climb the stair even though she was frightened?|She was curious.|She was being chased.|She was told to.|She thought that it led to the garden.|She could not help wishing to see where the stair could lead.
Q What does the writer admire about the princess?|She stops crying and thinks sensibly.|She never cries.|She has beautiful clothes.|She knows the whole house.|After a good cry, she resolved to go wisely to work.
# 5|Whitewashing the Fence|classic|The Adventures of Tom Sawyer|Mark Twain|1876
B Tom has been told to paint a long fence white on a sunny Saturday. He wishes that somebody else would do it.
Tom went on whitewashing. Ben stared a moment and then said: "You're up a stump, ain't you!"
No answer. Tom surveyed his last touch with the eye of an artist, then he gave his brush another gentle sweep and surveyed the result, as before. Ben ranged up alongside of him. Tom's mouth watered for the apple, but he stuck to his work.
"Say, I'm going in a-swimming, I am. Don't you wish you could? But of course you'd druther work, wouldn't you? Course you would!"
Tom contemplated the boy a bit, and said:
"What do you call work?"
"Why, ain't that work?"
Tom resumed his whitewashing, and answered carelessly:
"Well, maybe it is, and maybe it ain't. All I know, is, it suits Tom Sawyer."
"Oh come, now, you don't mean to let on that you like it?"
The brush continued to move.
"Like it? Well, I don't see why I oughtn't to like it. Does a boy get a chance to whitewash a fence every day?"
That put the thing in a new light. Ben stopped nibbling his apple. Tom swept his brush daintily back and forth, stepped back to note the effect, added a touch here and there, criticised the effect again, Ben watching every move and getting more and more interested, more and more absorbed. Presently he said:
"Say, Tom, let me whitewash a little."
Tom considered, was about to consent; but he altered his mind:
"No, no, I reckon it wouldn't hardly do, Ben. You see, Aunt Polly's awful particular about this fence, right here on the street, you know, but if it was the back fence I wouldn't mind and she wouldn't. Yes, she's awful particular about this fence; it's got to be done very careful; I reckon there ain't one boy in a thousand, maybe two thousand, that can do it the way it's got to be done."
"Oh, shucks, I'll be just as careful. Now lemme try. Say, I'll give you the core of my apple."
"Well, here. No, Ben, now don't. I'm afeard."
"I'll give you all of it!"
Tom gave up the brush with reluctance in his face, but alacrity in his heart.
Q What was Ben on his way to do?|go swimming|go to school|pick apples|paint a fence|Say, I'm going in a-swimming, I am.
Q What did Tom want when he saw Ben?|Ben's apple|Ben's hat|a drink|a rest|Tom's mouth watered for the apple.
Q Who was very particular about the fence?|Aunt Polly|Ben|Tom's father|the neighbours|Aunt Polly's awful particular about this fence.
Q What did Ben offer first?|the core of his apple|the whole apple|a kite|some money|I'll give you the core of my apple. Later he offers all of it.
Q Why did Tom pretend to enjoy the work?|to make Ben want to do it|because he loved painting|to please Aunt Polly|because Ben was his boss|His trick was to make the job look special.
Q What does That put the thing in a new light mean?|Ben began to see the job differently.|The Sun came out.|Tom painted the fence a new colour.|Somebody lit a lamp.|To see something in a new light is to think about it in a new way.
Q What does with reluctance in his face, but alacrity in his heart mean?|He looked unwilling but was secretly delighted.|He was ill but looked well.|He was angry with Ben.|He was sorry for Ben.|Reluctance is not wanting to. Alacrity is being quick and eager.
Q What has Tom discovered about people?|They want what seems hard to get.|They always tell the truth.|They dislike apples.|They never change their minds.|When Tom says no, Ben wants to paint the fence even more.
# 5|A Bed in the Snow|classic|The Call of the Wild|Jack London|1903
B Buck, a dog from the warm south, has just been brought to the frozen north to pull a sledge. It is his first night.
A chill wind was blowing that nipped him sharply and bit into his wounded shoulder. He lay down on the snow and attempted to sleep, but the frost soon drove him shivering to his feet. Miserable and disconsolate, he wandered about among the many tents, only to find that one place was as cold as another.
Finally an idea came to him. He would return and see how his own team-mates were making out.
To his astonishment, they had disappeared. Again he wandered about through the great camp, looking for them, and again he returned.
With drooping tail and shivering body, very forlorn indeed, he aimlessly circled the tent. Suddenly the snow gave way beneath his fore legs and he sank down. Something wriggled under his feet. He sprang back, bristling and snarling, fearful of the unseen and unknown. But a friendly little yelp reassured him, and he went back to investigate. A whiff of warm air ascended to his nostrils, and there, curled up under the snow in a snug ball, lay Billee. He whined placatingly, squirmed and wriggled to show his good will and intentions, and even ventured, as a bribe for peace, to lick Buck's face with his warm wet tongue.
Another lesson. So that was the way they did it, eh? Buck confidently selected a spot, and with much fuss and waste effort proceeded to dig a hole for himself. In a trice the heat from his body filled the confined space and he was asleep. The day had been long and arduous, and he slept soundly and comfortably.
Q What did Buck do when he first felt the cold?|He lay down on the snow.|He ran away.|He dug a hole.|He howled.|He lay down on the snow and attempted to sleep.
Q What had happened to his team-mates?|They had disappeared.|They had run home.|They were in the tent.|They were eating.|To his astonishment, they had disappeared.
Q Where was Billee?|under the snow|in the tent|behind a tree|on the sledge|There, curled up under the snow in a snug ball, lay Billee.
Q How did Billee show that he was friendly?|He licked Buck's face.|He barked loudly.|He gave Buck some food.|He ran in circles.|He even ventured to lick Buck's face with his warm wet tongue.
Q Why were the dogs warm under the snow?|The heat of their bodies filled the small space.|There was a fire below.|The snow was melting.|They had blankets.|The heat from his body filled the confined space.
Q What does another lesson tell us?|Buck was learning how to live in a new place.|Buck was at school.|Buck was being punished.|Buck had made a mistake.|He had learned something else that he needed to know in the north.
Q Why did Buck spring back when the snow gave way?|He was afraid of what might be there.|He had hurt his foot.|He wanted to play.|He heard his master.|He was fearful of the unseen and unknown.
Q How do Buck's feelings change?|from misery to comfort|from joy to anger|from boredom to fear|from pride to shame|He begins cold and forlorn, and ends asleep and warm.
# 5|The Way Through the Woods|classic poem|Rewards and Fairies|Rudyard Kipling|1910
They shut the road through the woods
Seventy years ago.
Weather and rain have undone it again,
And now you would never know
There was once a road through the woods
Before they planted the trees.
It is underneath the coppice and heath,
And the thin anemones.
Only the keeper sees
That, where the ring-dove broods,
And the badgers roll at ease,
There was once a road through the woods.
/
Yet, if you enter the woods
Of a summer evening late,
When the night-air cools on the trout-ringed pools
Where the otter whistles his mate
(They fear not men in the woods
Because they see so few),
You will hear the beat of a horse's feet
And the swish of a skirt in the dew,
Steadily cantering through
The misty solitudes,
As though they perfectly knew
The old lost road through the woods...
But there is no road through the woods.
Q How long ago was the road shut?|seventy years|seven years|a hundred years|one summer|They shut the road through the woods seventy years ago.
Q Who still knows where the road was?|the keeper|the badgers|the rider|nobody at all|Only the keeper sees that there was once a road.
Q Why are the animals not afraid of men?|They hardly ever see any.|The men are kind.|They are very brave.|They are asleep.|They fear not men in the woods because they see so few.
Q When might you hear the horse?|on a late summer evening|on a winter morning|at noon|in the rain|If you enter the woods of a summer evening late.
Q What do the last two lines suggest about the rider?|The rider may be a ghost.|The rider has lost a map.|The rider is the keeper.|The rider is planting trees.|Somebody is riding along a road that is no longer there.
Q What does Weather and rain have undone it again mean?|Nature has taken the road away.|The road has been mended.|It has stopped raining.|The road is muddy.|Little by little, the woods have grown over it.
Q Which words appeal to our sense of hearing?|the beat of a horse's feet and the swish of a skirt|the thin anemones|the misty solitudes|the coppice and heath|Beat and swish are both sounds.
Q What is the mood of the poem?|mysterious|cheerful|angry|comical|A hidden road, mist and a rider who cannot be seen all make it mysterious.
# 5|Riding on a Giant|classic, true account|The Voyage of the Beagle|Charles Darwin|1839
B In 1835 the young scientist Charles Darwin visited the Galapagos Islands in the Pacific Ocean, where giant tortoises live.
One large tortoise, which I watched, walked at the rate of sixty yards in ten minutes, that is 360 yards in the hour, or four miles a day, allowing a little time for it to eat on the road.
The egg is white and spherical; one which I measured was seven inches and three-eighths in circumference, and therefore larger than a hen's egg.
The inhabitants believe that these animals are absolutely deaf; certainly they do not overhear a person walking close behind them. I was always amused when overtaking one of these great monsters, as it was quietly pacing along, to see how suddenly, the instant I passed, it would draw in its head and legs, and uttering a deep hiss fall to the ground with a heavy sound, as if struck dead. I frequently got on their backs, and then giving a few raps on the hinder part of their shells, they would rise up and walk away; but I found it very difficult to keep my balance.
Q How far did the tortoise walk in ten minutes?|sixty yards|three hundred and sixty yards|four yards|four miles|It walked at the rate of sixty yards in ten minutes.
Q What shape is the egg of a giant tortoise?|like a ball|like a pear|long and thin|flat|The egg is white and spherical. A sphere is the shape of a ball.
Q What did the people of the islands believe about the tortoises?|They could not hear.|They could not see.|They could talk.|They slept all day.|The inhabitants believe that these animals are absolutely deaf.
Q What did a tortoise do as Darwin went past it?|It pulled in its head and legs.|It chased him.|It ran away.|It laid an egg.|It would draw in its head and legs, and fall to the ground with a heavy sound.
Q How did Darwin make a tortoise walk with him on its back?|He tapped the back of its shell.|He pulled its tail.|He shouted at it.|He gave it food.|He gave a few raps on the hinder part of the shell.
Q Why does the writer say as if struck dead?|The tortoise dropped suddenly and lay still.|The tortoise had been killed.|Somebody had hit it.|There was lightning.|It fell so suddenly that it seemed to have died, although it was only hiding.
Q How do we know that Darwin was a careful scientist?|He measured and timed things.|He rode on a tortoise.|He was amused.|He asked for help.|He counted yards and minutes, and measured the egg to an eighth of an inch.
Q What does this extract suggest about Darwin's character?|He was curious and enjoyed himself.|He was cruel and impatient.|He was afraid of animals.|He was bored by the islands.|He was always amused by the tortoises, and could not resist trying to ride one.
# 6|The Cratchits' Pudding|classic|A Christmas Carol|Charles Dickens|1843
B Bob Cratchit is a poor clerk with a large family. It is Christmas Day.
Mrs. Cratchit left the room alone, too nervous to bear witnesses, to take the pudding up and bring it in.
Suppose it should not be done enough! Suppose it should break in turning out! Suppose somebody should have got over the wall of the back-yard, and stolen it, while they were merry with the goose: a supposition at which the two young Cratchits became livid! All sorts of horrors were supposed.
Hallo! A great deal of steam! The pudding was out of the copper. A smell like a washing-day! That was the cloth. A smell like an eating-house and a pastrycook's next door to each other, with a laundress's next door to that! That was the pudding! In half a minute Mrs. Cratchit entered, flushed, but smiling proudly, with the pudding, like a speckled cannon-ball, so hard and firm, blazing in a little ignited brandy, and bedight with Christmas holly stuck into the top.
Oh, a wonderful pudding! Bob Cratchit said, and calmly too, that he regarded it as the greatest success achieved by Mrs. Cratchit since their marriage. Mrs. Cratchit said that now the weight was off her mind, she would confess she had had her doubts about the quantity of flour. Everybody had something to say about it, but nobody said or thought it was at all a small pudding for a large family. Any Cratchit would have blushed to hint at such a thing.
Q Why did Mrs Cratchit leave the room alone?|She was too nervous to be watched.|She wanted to rest.|She had to wash the cloth.|She had been asked to go.|She was too nervous to bear witnesses.
Q What was stuck into the top of the pudding?|holly|a candle|a flag|a spoon|It had Christmas holly stuck into the top.
Q What had worried Mrs Cratchit?|the amount of flour|the size of the goose|the brandy|the colour of the cloth|She had had her doubts about the quantity of flour.
Q What did the youngest children fear?|that the pudding had been stolen|that the house was on fire|that there would be no goose|that they would be sent to bed|At the idea of a thief, the two young Cratchits became livid.
Q What did nobody say about the pudding?|that it was small for so many people|that it was wonderful|that it was hot|that it was round|Nobody said or thought it was at all a small pudding for a large family.
Q Why would any Cratchit have blushed to hint at such a thing?|It would have hurt Mrs Cratchit's feelings.|It was a secret.|They had eaten too much.|It was a lie.|They all knew that the family was poor, and they were too kind to mention it.
Q What effect do the short exclamations, such as Hallo, have?|They let us share the family's excitement.|They make the story sound sad.|They slow the story down.|They show that people are angry.|The broken sentences sound like excited thoughts, one after another.
Q What is the main impression of the family?|poor but loving and grateful|rich and greedy|quarrelsome and noisy|sad and silent|They have very little, but they enjoy it together.
# 6|Faster Through Time|classic|The Time Machine|H. G. Wells|1895
I am afraid I cannot convey the peculiar sensations of time travelling. They are excessively unpleasant. There is a feeling exactly like that one has upon a switchback, of a helpless headlong motion. I felt the same horrible anticipation, too, of an imminent smash. As I put on pace, night followed day like the flapping of a black wing. The dim suggestion of the laboratory seemed presently to fall away from me, and I saw the sun hopping swiftly across the sky, leaping it every minute, and every minute marking a day.
The slowest snail that ever crawled dashed by too fast for me. The twinkling succession of darkness and light was very painful to the eye. Then, in the intermittent darknesses, I saw the moon spinning swiftly through her quarters from new to full, and had a faint glimpse of the circling stars. Presently, as I went on, still gaining velocity, the palpitation of night and day merged into one continuous greyness.
The landscape was misty and vague. I was still on the hillside upon which this house now stands, and the shoulder rose above me grey and dim. I saw trees growing and changing like puffs of vapour, now brown, now green; they grew, spread, shivered, and passed away. I saw huge buildings rise up faint and fair, and pass like dreams. The whole surface of the earth seemed changed, melting and flowing under my eyes. The little hands upon the dials that registered my speed raced round faster and faster. Presently I noted that the sun belt swayed up and down, from solstice to solstice, in a minute or less, and that consequently my pace was over a year a minute.
Q What does the traveller compare the feeling to?|a ride on a switchback|falling asleep|riding a horse|swimming in the sea|There is a feeling exactly like that one has upon a switchback. That is an old word for a roller coaster.
Q What did the flapping of a black wing describe?|night following day|a passing bird|the machine|the traveller's coat|Night followed day like the flapping of a black wing.
Q What happened to the trees?|They grew and vanished in moments.|They stood perfectly still.|They were cut down.|They turned to stone.|They grew, spread, shivered, and passed away.
Q In the end, how much time passed in each minute of the journey?|more than a year|an hour|a day|a month|My pace was over a year a minute.
Q Why did the slowest snail seem to dash by?|Time outside was passing very quickly.|The snail was frightened.|The machine was chasing it.|The traveller was dizzy.|When a year passes in a minute, even a snail seems fast.
Q Why did day and night become greyness?|They changed too fast for the eye to separate them.|It was raining.|The Sun had gone out.|The traveller closed his eyes.|Flickering light and dark blended together.
Q What does pass like dreams suggest about the buildings?|They seemed unreal and did not last.|They were beautiful palaces.|They were full of sleeping people.|They were never built.|Dreams fade quickly, and so did the buildings.
Q How does the speaker seem to feel?|amazed and uneasy|proud and cheerful|sleepy|disappointed|He calls the feelings unpleasant, but he watches with wonder.
# 6|The Window Seat|classic|Jane Eyre|Charlotte Bronte|1847
B Jane is an orphan who lives with her aunt, Mrs Reed, and her cousins. They have just sent her away from the fireside.
There was no possibility of taking a walk that day. We had been wandering, indeed, in the leafless shrubbery an hour in the morning; but since dinner (Mrs. Reed, when there was no company, dined early) the cold winter wind had brought with it clouds so sombre, and a rain so penetrating, that further outdoor exercise was now out of the question.
I was glad of it: I never liked long walks, especially on chilly afternoons: dreadful to me was the coming home in the raw twilight, with nipped fingers and toes.
A breakfast-room adjoined the drawing-room, I slipped in there. It contained a bookcase: I soon possessed myself of a volume, taking care that it should be one stored with pictures. I mounted into the window-seat: gathering up my feet, I sat cross-legged; and, having drawn the red moreen curtain nearly close, I was shrined in double retirement.
Folds of scarlet drapery shut in my view to the right hand; to the left were the clear panes of glass, protecting, but not separating me from the drear November day. At intervals, while turning over the leaves of my book, I studied the aspect of that winter afternoon. Afar, it offered a pale blank of mist and cloud; near a scene of wet lawn and storm-beat shrub, with ceaseless rain sweeping away wildly before a long and lamentable blast.
Q Why was there no walk that afternoon?|It was cold and wet.|Jane was ill.|There were visitors.|It was too late.|The winter wind had brought sombre clouds and a penetrating rain.
Q How did Jane feel about missing the walk?|glad|sad|angry|surprised|I was glad of it: I never liked long walks.
Q What did Jane take from the bookcase?|a book with pictures|a map|a diary|a letter|She took care that the book should be one stored with pictures.
Q What colour was the curtain?|red|green|grey|white|She drew the red moreen curtain nearly close.
Q What does shrined in double retirement suggest?|She was doubly hidden and felt safe.|She was praying.|She had been locked in twice.|She was very old.|She was behind a curtain and also in a window seat, away from everyone.
Q Why does the writer describe the weather outside the window?|to make Jane's hiding place feel more sheltered|to explain what the book is about|to show that it is summer|to make us laugh|The storm outside makes the small space inside seem safer.
Q What does the pale blank of mist and cloud tell us about the view?|There was almost nothing to see.|It was bright and clear.|It was full of people.|There was snow on the ground.|A blank is an empty space.
Q What impression do we have of Jane?|lonely but independent|noisy and spoiled|cheerful and popular|lazy and rude|She is shut out by the family, and she finds her own comfort in a book.
# 6|The House That Was a Boat|classic|David Copperfield|Charles Dickens|1850
B David is a small boy. His nurse, Peggotty, has brought him to stay with her family by the sea at Yarmouth.
I looked in all directions, as far as I could stare over the wilderness, and away at the sea, and away at the river, but no house could I make out. There was a black barge, or some other kind of superannuated boat, not far off, high and dry on the ground, with an iron funnel sticking out of it for a chimney and smoking very cosily; but nothing else in the way of a habitation that was visible to me.
'That's not it?' said I. 'That ship-looking thing?'
'That's it, Mas'r Davy,' returned Ham.
If it had been Aladdin's palace, roc's egg and all, I suppose I could not have been more charmed with the romantic idea of living in it. There was a delightful door cut in the side, and it was roofed in, and there were little windows in it; but the wonderful charm of it was, that it was a real boat which had no doubt been upon the water hundreds of times, and which had never been intended to be lived in, on dry land.
If it had ever been meant to be lived in, I might have thought it small, or inconvenient, or lonely; but never having been designed for any such use, it became a perfect abode.
It was beautifully clean inside, and as tidy as possible. There was a table, and a Dutch clock, and a chest of drawers, and on the chest of drawers there was a tea-tray with a painting on it of a lady with a parasol, taking a walk with a military-looking child who was trundling a hoop.
Q What was sticking out of the boat?|an iron chimney|a mast|a flag|an oar|It had an iron funnel sticking out of it for a chimney.
Q What did David think at first?|that there was no house to be seen|that the boat was a palace|that the boat was sinking|that he was lost at sea|No house could I make out.
Q What was in the picture on the tea-tray?|a lady and a child|a ship|a clock|a palace|It showed a lady with a parasol, taking a walk with a child who was trundling a hoop.
Q What does superannuated mean, as it is used here?|old and no longer in use|very large|freshly painted|full of water|The boat is high and dry on the ground. It will never go to sea again.
Q Why did David love the house so much?|It had been a real boat and was never meant to be a home.|It was larger than his own home.|It had been built for him.|It was full of treasure.|The wonderful charm of it was, that it was a real boat.
Q Why does David mention Aladdin's palace?|to show how magical the boat seemed to him|because the boat came from there|because it was made of gold|because he had been there|Even a palace from a story could not have pleased him more.
Q How do we know that a small child is speaking?|He is full of wonder at simple things.|He uses very short words.|He is afraid of the sea.|He cannot read.|He is thrilled by a door cut in the side and by a painted tea-tray.
Q What does the description of the inside suggest about the family?|They were careful and proud of their home.|They were very rich.|They were lazy.|They were about to move away.|It was beautifully clean inside, and as tidy as possible.
# 6|The Unfinished Stair|classic|Kidnapped|Robert Louis Stevenson|1886
B David has come to live with an uncle whom he has never met. One stormy night, his uncle sends him up a tower in the dark to fetch a chest. He says that the stairs are safe.
It was so dark inside, it seemed a body could scarce breathe; but I pushed out with foot and hand, and presently struck the wall with the one, and the lowermost round of the stair with the other. The wall, by the touch, was of fine hewn stone; the steps too, though somewhat steep and narrow, were of polished masonwork, and regular and solid underfoot. Minding my uncle's word about the bannisters, I kept close to the tower side, and felt my way in the pitch darkness with a beating heart.
Well, as I advanced, it seemed to me the stair grew airier and a thought more lightsome; and I was wondering what might be the cause of this change, when a second blink of the summer lightning came and went. If I did not cry out, it was because fear had me by the throat; and if I did not fall, it was more by Heaven's mercy than my own strength. It was not only that the flash shone in on every side through breaches in the wall, so that I seemed to be clambering aloft upon an open scaffold, but the same passing brightness showed me the steps were of unequal length, and that one of my feet rested that moment within two inches of the edge.
This was the grand stair! I thought; and with the thought, a gust of a kind of angry courage came into my heart. My uncle had sent me here, certainly to run great risks, perhaps to die. I swore I would settle that "perhaps," if I should break my neck for it; got me down upon my hands and knees; and as slowly as a snail, feeling before me every inch, and testing the solidity of every stone, I continued to ascend the stair.
Well, I had come close to one of these turns, when, feeling forward as usual, my hand slipped upon an edge and found nothing but emptiness beyond it. The stair had been carried no higher; to set a stranger mounting it in the darkness was to send him straight to his death.
Q How did David find his way at first?|by touch|by candlelight|by moonlight|by following his uncle|He pushed out with foot and hand, and felt his way in the pitch darkness.
Q What did the lightning show him?|the edge was very close to his foot|his uncle was behind him|the door was locked|the tower was on fire|One of his feet rested within two inches of the edge.
Q How did he climb after the lightning?|on his hands and knees|two steps at a time|backwards|by holding the bannister|He got down upon his hands and knees.
Q What did his hand find at the turn of the stair?|empty air|a locked door|a rope|the chest|His hand slipped upon an edge and found nothing but emptiness beyond it.
Q What does fear had me by the throat mean?|He was too frightened to make a sound.|Somebody was choking him.|He had a cold.|He was shouting.|Fear is described as if it were a person holding him.
Q Why did the stair seem to grow airier?|There were gaps in the wall.|He was near the ground.|Somebody had opened a door.|He was running.|The flash shone in on every side through breaches in the wall.
Q What has David understood by the end?|His uncle wanted him to fall.|His uncle had made a mistake.|The chest was at the bottom.|The storm was over.|To send a stranger up that stair in the dark was to send him straight to his death.
Q What does angry courage suggest?|His anger made him brave.|He was angry with himself for being brave.|He had no fear at all.|He wanted to break the stairs.|When he guessed that he had been tricked, he became determined to go on.
# 6|Waking in Lilliput|classic|Gulliver's Travels|Jonathan Swift|1726
B Gulliver's ship has sunk in a storm. He swims to an unknown shore and falls asleep, worn out.
I lay down on the grass, which was very short and soft, where I slept sounder than ever I remembered to have done in my life, and, as I reckoned, about nine hours; for when I awoke, it was just day-light. I attempted to rise, but was not able to stir: for, as I happened to lie on my back, I found my arms and legs were strongly fastened on each side to the ground; and my hair, which was long and thick, tied down in the same manner. I likewise felt several slender ligatures across my body, from my arm-pits to my thighs. I could only look upwards; the sun began to grow hot, and the light offended my eyes. I heard a confused noise about me; but in the posture I lay, could see nothing except the sky.
In a little time I felt something alive moving on my left leg, which advancing gently forward over my breast, came almost up to my chin; when, bending my eyes downwards as much as I could, I perceived it to be a human creature not six inches high, with a bow and arrow in his hands, and a quiver at his back. In the mean time, I felt at least forty more of the same kind (as I conjectured) following the first. I was in the utmost astonishment, and roared so loud, that they all ran back in a fright; and some of them, as I was afterwards told, were hurt with the falls they got by leaping from my sides upon the ground.
Q How long did Gulliver sleep?|about nine hours|about six hours|forty minutes|all day|As I reckoned, about nine hours.
Q Why could Gulliver not get up?|He had been tied down.|He was too tired.|He was ill.|The grass was wet.|His arms, legs and hair were strongly fastened to the ground.
Q How tall was the creature?|less than six inches|about six feet|forty inches|as tall as a child|It was a human creature not six inches high.
Q What was the creature carrying?|a bow and arrow|a sword|a rope|a lamp|It had a bow and arrow in his hands, and a quiver at his back.
Q What are slender ligatures?|thin cords|small insects|narrow beds|light blankets|He felt them across his body, holding him down.
Q Why did the little people run away?|Gulliver gave a loud roar.|The sun was hot.|Gulliver stood up.|A storm began.|I roared so loud, that they all ran back in a fright.
Q Why does the writer let us find out slowly what is happening?|so that we are as puzzled as Gulliver|because Gulliver is asleep|because nothing happens|so that we can count the people|We learn each thing only when he does: the ties, the noise, and then the tiny man.
Q What is the best word for Gulliver's situation?|helpless|comfortable|ordinary|hopeful|He is flat on his back and can see nothing but the sky.
# 6|Gold on the Hearth|classic|Silas Marner|George Eliot|1861
B Silas is a lonely weaver with poor eyesight. A thief has stolen all his gold. One winter night, he leaves his door open.
Turning towards the hearth, where the two logs had fallen apart, and sent forth only a red uncertain glimmer, he seated himself on his fireside chair, and was stooping to push his logs together, when, to his blurred vision, it seemed as if there were gold on the floor in front of the hearth. Gold! His own gold, brought back to him as mysteriously as it had been taken away! He felt his heart begin to beat violently, and for a few moments he was unable to stretch out his hand and grasp the restored treasure. The heap of gold seemed to glow and get larger beneath his agitated gaze. He leaned forward at last, and stretched forth his hand; but instead of the hard coin with the familiar resisting outline, his fingers encountered soft warm curls. In utter amazement, Silas fell on his knees and bent his head low to examine the marvel: it was a sleeping child, a round, fair thing, with soft yellow rings all over its head.
Was it a dream? He rose to his feet again, pushed his logs together, and, throwing on some dried leaves and sticks, raised a flame; but the flame did not disperse the vision; it only lit up more distinctly the little round form of the child, and its shabby clothing.
How and when had the child come in without his knowledge?
Q What did Silas think that he saw?|his stolen gold|a fire|a kitten|a letter|It seemed as if there were gold on the floor in front of the hearth.
Q What did his fingers touch?|soft curls|hard coins|warm ashes|dry leaves|Instead of the hard coin, his fingers encountered soft warm curls.
Q What was the child doing?|sleeping|crying|playing|hiding|It was a sleeping child.
Q How did Silas make the fire brighter?|He added leaves and sticks.|He opened the door.|He lit a candle.|He poured on oil.|He pushed his logs together and threw on some dried leaves and sticks.
Q Why did Silas make this mistake?|His sight was poor and the light was dim.|He was dreaming.|The child was holding a coin.|Somebody had tricked him.|The glimmer was red and uncertain, and his vision was blurred.
Q What does stooping to push his logs together show?|He was doing something ordinary when it happened.|He was searching for his gold.|He was afraid of the dark.|He was expecting a visitor.|He was only mending the fire, so the surprise was all the greater.
Q What does the child's shabby clothing suggest?|She came from a poor home.|She was a princess.|She had been swimming.|She was dressed for a party.|Shabby means old and worn.
Q What may the writer be suggesting by letting gold turn into a child?|A person can be worth more than money.|Gold is easily lost.|Children cost a lot of money.|Silas should buy better glasses.|He longs for treasure, and something better has come through his door.
# 6|The Tin of Pineapple|classic|Three Men in a Boat|Jerome K. Jerome|1889
It cast a gloom over the boat, there being no mustard. We ate our beef in silence. Existence seemed hollow and uninteresting. We thought of the happy days of childhood, and sighed. We brightened up a bit, however, over the apple-tart, and, when George drew out a tin of pineapple from the bottom of the hamper, and rolled it into the middle of the boat, we felt that life was worth living after all.
We are very fond of pineapple, all three of us. We looked at the picture on the tin; we thought of the juice. We smiled at one another, and Harris got a spoon ready.
Then we looked for the knife to open the tin with. We turned out everything in the hamper. We turned out the bags. We pulled up the boards at the bottom of the boat. We took everything out on to the bank and shook it. There was no tin-opener to be found.
Then Harris tried to open the tin with a pocket-knife, and broke the knife and cut himself badly; and George tried a pair of scissors, and the scissors flew up, and nearly put his eye out. While they were dressing their wounds, I tried to make a hole in the thing with the spiky end of the hitcher, and the hitcher slipped and jerked me out between the boat and the bank into two feet of muddy water, and the tin rolled over, uninjured, and broke a teacup.
It was George's straw hat that saved his life that day. He keeps that hat now (what is left of it), and, of a winter's evening, when the boys are telling tales about the dangers they have passed through, George brings it down and shows it round, and the stirring tale is told anew, with fresh exaggerations every time.
Harris got off with merely a flesh wound.
Q Why were the men gloomy at first?|They had forgotten the mustard.|It was raining.|They had lost the boat.|The beef was burned.|It cast a gloom over the boat, there being no mustard.
Q Who found the tin?|George|Harris|the writer|a boatman|George drew out a tin of pineapple from the bottom of the hamper.
Q What did Harris use to try to open the tin?|a pocket-knife|scissors|a stone|a spoon|He broke the knife and cut himself badly.
Q What happened to the writer?|He fell into the water.|He cut his hand.|He lost his hat.|He broke the knife.|He was jerked into two feet of muddy water.
Q What does uninjured suggest about the tin?|The tin was winning the fight.|The tin was empty.|The tin was made of glass.|The tin was easy to open.|Every man is hurt, but the tin is not. That makes it seem like an enemy.
Q Why is Existence seemed hollow and uninteresting funny?|It is far too serious for a lack of mustard.|It is about a hole in the boat.|It is something that a child would say.|It is not true that they were hungry.|Such grand, gloomy words do not suit such a small problem.
Q What do we learn about George's story of the hat?|It grows more exciting each time he tells it.|He never tells it.|Nobody believes that he had a hat.|He tells it exactly as it happened.|It is told anew, with fresh exaggerations every time.
Q What makes the passage more and more comical?|Each plan ends in a worse disaster.|The men become angry with one another.|The weather gets worse.|The pineapple turns out to be tasty.|A knife, then scissors, then a pole: each attempt hurts somebody and does nothing to the tin.
# 6|The Great Fire|classic, diary|The Diary of Samuel Pepys|Samuel Pepys|1666
B Samuel Pepys lived in London. He wrote this in his diary on 2 September 1666. The spelling has been made modern.
Some of our maids sitting up late last night to get things ready against our feast today, Jane called us up about three in the morning, to tell us of a great fire they saw in the City. So I rose and slipped on my nightgown, and went to her window; but, being unused to such fires as followed, I thought it far enough off; and so went to bed again and to sleep.
By and by Jane comes and tells me that she hears that above 300 houses have been burned down tonight by the fire we saw, and that it is now burning down all Fish Street, by London Bridge.
So down, with my heart full of trouble, to the Lieutenant of the Tower, who tells me that it began this morning in the King's baker's house in Pudding Lane, and that it hath burned St Magnus's Church and most part of Fish Street already.
Everybody endeavouring to remove their goods, and flinging into the river or bringing them into boats; poor people staying in their houses as long as till the very fire touched them, and then running into boats, or clambering from one pair of stairs by the waterside to another. And among other things, the poor pigeons, I perceive, were loth to leave their houses, but hovered about the windows and balconies till they were, some of them burned, their wings, and fell down.
So I was called for, and did tell the King and Duke of York what I saw, and that unless his Majesty did command houses to be pulled down nothing could stop the fire.
Q Who first told Pepys about the fire?|his maid Jane|the King|a neighbour|the Lieutenant of the Tower|Jane called us up about three in the morning.
Q What did Pepys do after he first saw the fire?|He went back to bed.|He ran to the river.|He woke the King.|He packed his goods.|I thought it far enough off, and so went to bed again and to sleep.
Q Where did the fire begin?|in a baker's house|in a church|on London Bridge|in the Tower|It began this morning in the King's baker's house in Pudding Lane.
Q What did Pepys tell the King to do?|pull down houses|leave the city|send for more boats|build a wall|Unless houses were pulled down, nothing could stop the fire.
Q Why were people throwing their belongings into the river?|to save them from the fire|to put the fire out|to block the river|because they were angry|They were flinging them into the river or into boats, away from the flames.
Q Why would pulling down houses stop the fire?|It would leave a gap with nothing to burn.|It would cover the fire with stones.|It would let people escape.|It would make room for water.|A fire cannot spread where there is nothing to burn.
Q Why does Pepys mention the pigeons?|to show that even the birds would not leave their homes|because they started the fire|because he kept them as pets|because they warned the city|Like the people, they stayed until the last moment, and it is a very sad picture.
Q How do Pepys's feelings change?|from unconcerned to deeply troubled|from frightened to calm|from angry to amused|from sad to hopeful|At first he goes back to bed. Later he goes with his heart full of trouble.
# 6|The Cup in the Candle|classic, science lecture|The Chemical History of a Candle|Michael Faraday|1861
B Michael Faraday was a great scientist. He gave talks to young people at Christmas. In this one he is holding up a lighted candle.
You have here a solid substance with no vessel to contain it; and how is it that this solid substance can get up to the place where the flame is? How is it that this solid gets there, it not being a fluid? or, when it is made a fluid, then how is it that it keeps together? This is a wonderful thing about a candle.
You see, then, in the first instance, that a beautiful cup is formed. As the air comes to the candle it moves upwards by the force of the current which the heat of the candle produces, and it so cools all the sides of the wax, tallow, or fuel, as to keep the edge much cooler than the part within; the part within melts by the flame that runs down the wick as far as it can go before it is extinguished, but the part on the outside does not melt.
You have the glittering beauty of gold and silver, and the still higher lustre of jewels, like the ruby and diamond; but none of these rival the brilliancy and beauty of flame. What diamond can shine like flame? It owes its lustre at night-time to the very flame shining upon it. The flame shines in darkness, but the light which the diamond has is as nothing until the flame shine upon it, when it is brilliant again. The candle alone shines by itself, and for itself, or for those who have arranged the materials.
Q What is formed at the top of a burning candle?|a cup of melted wax|a drop of water|a small diamond|a hole in the wick|The part within melts, but the outside does not. This makes a beautiful cup.
Q What keeps the edge of the candle cool?|air moving upwards|water|the wick|the dark|The air moves upwards and cools all the sides of the wax.
Q What does the flame run down?|the wick|the cup|the glass|the edge|The flame runs down the wick as far as it can go.
Q What does Faraday compare a flame to?|gold, silver and jewels|the Sun and stars|a cup and saucer|a river|None of these rival the brilliancy and beauty of flame.
Q Why does Faraday ask so many questions?|to make his listeners think|because he does not know the answers|because nobody was listening|to test the candle|He wants people to notice how strange an ordinary candle is.
Q Why does he think that a flame is greater than a diamond?|A flame makes its own light.|A flame is cheaper.|A flame lasts longer.|A flame is harder.|A diamond shines only when light falls on it, but the candle shines by itself.
Q What does fluid mean, as it is used here?|liquid|solid|cold|bright|Melted wax flows, so it is a fluid.
Q Which statement best sums up his message?|Ordinary things are full of wonders.|Candles are better than lamps.|Jewels are not worth having.|Science is only for experts.|He finds something wonderful in a common candle.
# 6|The Darkling Thrush|classic poem|Poems of the Past and the Present|Thomas Hardy|1901
I leant upon a coppice gate
When Frost was spectre-grey,
And Winter's dregs made desolate
The weakening eye of day.
The tangled bine-stems scored the sky
Like strings from broken lyres,
And all mankind that haunted nigh
Had sought their household fires.
/
The land's sharp features seemed to be
The Century's corpse outleant,
His crypt the cloudy canopy,
The wind his death-lament.
The ancient pulse of germ and birth
Was shrunken hard and dry,
And every spirit upon earth
Seemed fervourless as I.
/
At once a voice outburst among
The bleak twigs overhead
In a full-hearted evensong
Of joy illimited;
An aged thrush, frail, gaunt, and small,
In blast-beruffled plume,
Had chosen thus to fling his soul
Upon the growing gloom.
/
So little cause for carollings
Of such ecstatic sound
Was written on terrestrial things
Afar or nigh around,
That I could think there trembled through
His happy good-night air
Some blessed Hope, whereof he knew
And I was unaware.
Q What time of year is it?|winter|spring|summer|autumn|Frost, and the words Winter's dregs, tell us.
Q What is the speaker leaning on?|a gate|a wall|a tree|a stick|I leant upon a coppice gate.
Q Where has everybody else gone?|home to their fires|to church|to the woods|to sea|They had sought their household fires.
Q What does the thrush look like?|old, thin and small|young and bright|large and proud|fat and sleepy|An aged thrush, frail, gaunt, and small.
Q What are the plant stems compared to?|the strings of broken lyres|the bars of a cage|dead men's fingers|lines on a page|They scored the sky like strings from broken lyres. A lyre is like a small harp.
Q Why does the song surprise the speaker?|There seems to be nothing to sing about.|Thrushes never sing.|It is out of tune.|It comes from the house.|So little cause for carollings was written on the things around him.
Q What does the speaker wonder at the end?|whether the bird knows a reason for hope|whether the bird is cold|whether spring has come|whether anyone else is listening|He could think that there was some blessed hope that only the bird knew.
Q How does the mood of the poem change?|from bleak to hopeful|from joyful to sad|from calm to angry|from funny to serious|The first two verses are grey and dead. Then the song bursts out.
# 6|A Night Among the Pines|classic, travel writing|Travels with a Donkey|Robert Louis Stevenson|1879
B The writer is walking alone through the mountains of France with a donkey called Modestine. He has no tent.
Night is a dead monotonous period under a roof; but in the open world it passes lightly, with its stars and dews and perfumes, and the hours are marked by changes in the face of Nature. What seems a kind of temporal death to people choked between walls and curtains, is only a light and living slumber to the man who sleeps afield. All night long he can hear Nature breathing deeply and freely; even as she takes her rest, she turns and smiles; and there is one stirring hour unknown to those who dwell in houses, when a wakeful influence goes abroad over the sleeping hemisphere, and all the outdoor world are on their feet. It is then that the cock first crows, not this time to announce the dawn, but like a cheerful watchman speeding the course of night. Cattle awake on the meadows; sheep break their fast on dewy hillsides, and change to a new lair among the ferns; and houseless men, who have lain down with the fowls, open their dim eyes and behold the beauty of the night.
We have a moment to look upon the stars. And there is a special pleasure for some minds in the reflection that we share the impulse with all outdoor creatures in our neighbourhood, that we have escaped out of the Bastille of civilisation, and are become, for the time being, a mere kindly animal and a sheep of Nature's flock.
The stars were clear, coloured, and jewel-like, but not frosty. A faint silvery vapour stood for the Milky Way. All around me the black fir-points stood upright and stock-still. By the whiteness of the pack-saddle, I could see Modestine walking round and round at the length of her tether; I could hear her steadily munching at the sward.
Q What do the cattle do in the middle of the night?|They wake up.|They go home.|They fight.|They begin to sing.|Cattle awake on the meadows.
Q What is the cock compared to?|a watchman|a shepherd|a traveller|a star|It crows like a cheerful watchman.
Q What was Modestine doing?|walking round and eating grass|sleeping under a tree|drinking from a stream|carrying a pack|She was walking round at the length of her tether and munching.
Q What colour was the Milky Way?|silvery|black|golden|green|A faint silvery vapour stood for the Milky Way.
Q How does the writer describe Nature?|as a living person who sleeps and smiles|as a cruel enemy|as a machine|as an empty room|She breathes deeply, takes her rest, turns and smiles.
Q What does he think about sleeping indoors?|It is dull.|It is safer.|It is warmer.|It is healthier.|He calls it a dead monotonous period under a roof.
Q What does he mean by calling himself a sheep of Nature's flock?|He feels that he belongs with the animals.|He is lost.|He is wearing wool.|He is counting sheep.|For a short time he shares the same life as all the outdoor creatures.
Q What is the mood of the passage?|peaceful|frightening|angry|comical|Soft light, quiet animals and gentle sounds make it peaceful.
`;
})(typeof window !== 'undefined' ? window : globalThis);
