/* Star Keeper: sentences and grammar. Each line starts with its level. In a sentence, * is the gap and / divides it into four parts.
   spell: sentence | right>wrong for each tricky word     punc: sentence | part number:the part with a mistake     gram: sentence | answer | wrong answers | why
   verbs: now | past | after have | wrong form | sentence for the past | sentence for have     sound: words that sound alike | one sentence for each
   class: sentence | word:kind     fix: beginning | words it can go with     plural: one:more than one:wrong:also right, so never offered */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.spell = `
1|The bus did not / arrive until ten, / so we were late / for school again.|arrive>arive,until>untill
1|My favourite animal / is the zebra because / it looks like / a stripy horse.|favourite>favorite,because>becuase
1|She caught the ball / with one hand and / everyone in the / crowd cheered.|caught>cort,everyone>evryone
1|We believe that / the answer is / written in the / very last chapter.|believe>beleive,answer>anser
1|There are different / kinds of biscuit / hidden in the / round, red tin.|different>diffrent,biscuit>biscit
1|The new building / on our street / is twice as high / as the old one.|building>bilding,twice>twise
1|I hurt my heart / and head in / the story, but / not in real life.|heart>hart,real>reel
1|Our teacher asked / a difficult question / about the planets / this morning.|difficult>dificult,question>qestion
1|The early bird / flew in a circle / above the quiet / garden pond.|circle>cirkle,quiet>quite
1|My brother and I / often walk through / the woods with / our cousin.|through>threw,often>offen
1|It is important / to eat fruit / and vegetables / every single day.|important>importent,vegetables>vegtables
1|The knight climbed / the castle wall / and knocked on / the wooden door.|climbed>climed,knocked>nocked
1|Please breathe / slowly and count / to ten before / you begin.|breathe>breath,before>befor
1|In February we / went on a / special trip to / the science museum.|February>Febuary,special>speshal
1|The little island / is in the centre / of a deep and / peaceful lake.|island>iland,centre>senter
1|He thought that / the noise came / from the empty / room upstairs.|thought>thort,noise>noize
1|Can you describe / the strange object / that landed in / your garden?|describe>discribe,strange>strainge
1|The exercise was / hard, but we / had enough time / to finish it.|exercise>exersise,enough>enuff
1|I imagine that / living on a boat / would be fun / in the summer.|imagine>imagin,would>woud
1|The famous singer / used to perform / in front of / huge crowds.|famous>famus,front>frunt
1|She decided to / continue the race / even though her / foot was sore.|decided>desided,though>thow
1|Eight of us / remember the day / when it snowed / in April.|Eight>Eihgt,remember>rember
1|We heard a / knock at the / door, but no / one was there.|heard>herd,knock>nock
1|The surface of / the frozen pond / was perfectly / flat and smooth.|surface>surfice,perfectly>perfectley
1|The calendar on / the kitchen wall / shows all of / our birthdays.|calendar>calender,kitchen>kichen
1|It was his / idea to group / the minibeasts by / their legs.|idea>idear,their>there
2|The dragon began / to disappear slowly / behind a cloud / of purple smoke.|disappear>dissappear,behind>behinde
2|Various animals / live in the forest, / including deer, / foxes and owls.|Various>Varius,including>includeing
2|You must not / interrupt people / while they are / busy speaking.|interrupt>interupt,speaking>speeking
2|The peculiar hat / had a feather / that was longer / than my arm.|peculiar>peculier,feather>fether
2|Perhaps we could / build a house / out of straw / and pretend to be pigs.|Perhaps>Prehaps,straw>stror
2|I would like / to possess a pair / of shoes that / could fly.|possess>posess,pair>pare
2|His reign lasted / for forty years, / and the people / were happy.|reign>rein,forty>fourty
2|There is a / separate room for / the guinea pigs / and their food.|separate>seperate,guinea>ginea
2|We went straight / to the library / to look for a / history book.|straight>strait,library>libary
2|The length and / height of the / tent are written / on the label.|length>lenth,height>hight
2|Although it was / raining, the match / carried on until / the end.|Although>Allthough,carried>carryed
2|The grammar in / this sentence is / correct, so do / not change it.|grammar>grammer,sentence>sentance
2|My grandmother has / a good knowledge / of birds and / wild flowers.|knowledge>knowlege,flowers>flowwers
2|They were busy / arranging chairs in / the hall for / the school concert.|busy>bizzy,arranging>arrangeing
2|The natural world / is full of / surprises if you / look closely.|natural>naturel,surprises>suprises
2|I have eaten / seven pancakes / already and I / am still hungry.|already>allready,hungry>hungrey
2|The girls were / disappointed because / the swimming pool / was closed.|disappointed>dissapointed,swimming>swiming
2|It is quite / possible that the / treasure is under / the oak tree.|possible>posible,treasure>tresure
2|She has a / regular lesson on / Thursday, straight / after lunch.|regular>reguler,Thursday>Thirsday
2|He tried to / move the heavy / weight, but it / would not budge.|tried>tryed,weight>wieght
2|Suppose that you / could travel back / in time to any / century.|Suppose>Supose,century>sentury
2|The actual cost / of the ticket / was more than / we expected.|actual>actuall,ticket>tickit
2|Our experiment with / vinegar made the / bottle bubble / and fizz.|experiment>experement,bottle>bottel
2|I am certain / that I left / my bicycle beside / the gate.|certain>sertain,bicycle>bycicle
2|The nurse had / extreme patience / with the noisy / little boy.|extreme>extream,patience>pacience
2|We were lost, / but a friendly / woman gave us / directions.|friendly>freindly,woman>women
2|The minute hand / moves faster than / the hour hand / on a clock.|minute>minuet,hour>our
2|Their opposite / neighbour is a / famous painter / from Spain.|opposite>oposite,neighbour>nieghbour
2|The film was / about a group / of ordinary people / who saved a whale.|ordinary>ordinery,people>poeple
2|The soldiers had / to march through / mud and water / for a week.|soldiers>soilders,through>though
3|The magician was / famous for his / incredible tricks / with fire.|magician>magishun,incredible>incredable
3|Our invitation / arrived in a / golden envelope / with a red seal.|invitation>invertation,envelope>envelop
3|The measurement of / the garden was / wrong, so the / shed did not fit.|measurement>mesurement,garden>gardin
3|Nobody knew the / reason for his / sudden departure / on Tuesday.|reason>reeson,Tuesday>Teusday
3|She was nervous, / but her speech / about courage was / a great success.|nervous>nervus,success>sucess
3|The poisonous / mushrooms grew in / the shade beneath / the trees.|poisonous>poisenous,beneath>beneeth
3|We had a / discussion about / the best way to / save electricity.|discussion>discusion,electricity>elecktricity
3|It is dangerous / to swim here / because the current / is so strong.|dangerous>dangerus,current>currant
3|The musician sat / in complete silence / before he played / the first note.|musician>musican,silence>silense
3|The ancient scheme / to steal the / crown was hidden / in a chest.|scheme>sceme,ancient>anceint
3|A tongue of flame / leapt from the / chimney and lit / up the sky.|tongue>tounge,chimney>chimny
3|The league table / shows that our / team has won / nine games.|league>leage,shows>showes
3|The guard gave / us a gentle / warning about the / slippery steps.|guard>gaurd,slippery>slipery
3|Dad's old recipe / for vegetable soup / needs a pinch / of pepper.|recipe>recipie,pepper>peper
3|The mystery of / the missing sheep / was solved by / a curious boy.|mystery>mistery,curious>curius
3|I accidentally / knocked over the / glass and spilled / the milk.|accidentally>accidentaly,spilled>spillt
3|The machine made / a horrible noise / and then stopped / completely.|machine>mashine,completely>completly
3|We watched the / excellent display / of fireworks from / the balcony.|excellent>excelent,balcony>balconey
3|The gigantic wave / was a frightening / sight for the / fishermen.|gigantic>jigantic,frightening>frightning
3|Her adventure in / the caves was / the subject of / a long poem.|adventure>adventcher,caves>caives
3|The scientist put / on her glasses / to examine the / tiny insect.|scientist>sientist,glasses>glases
3|My uncle speaks / three languages and / has visited every / country in Europe.|languages>langauges,country>contry
3|The whole class / was amazed when / the caterpillar / became a butterfly.|amazed>ammazed,caterpillar>catterpillar
3|We gathered apples / in the orchard / and carried them / home in baskets.|gathered>gatherd,orchard>orchid
3|It was obvious / that the thief / had come in / through the window.|obvious>obveous,thief>theif
3|The chef gave / us a delicious / dessert made with / fresh cherries.|delicious>delicous,dessert>desert
3|The queen had / the power to / change the law, / but she refused.|power>pouwer,change>chanje
3|A famous explorer / described the desert / as an ocean / of sand.|explorer>exploror,ocean>oshean
4|We had the / opportunity to visit / the government / buildings in London.|opportunity>oppertunity,government>goverment
4|The average height / of a male giraffe / is more than / five metres.|average>avrage,metres>meters
4|My neighbour is / a determined woman / who has climbed / five mountains.|determined>determind,mountains>mountins
4|The committee will / meet again in / the autumn to / choose a winner.|committee>comittee,autumn>autum
4|They were eager / to communicate with / the villagers by / drawing pictures.|communicate>comunicate,pictures>picturs
4|The bruise on / my knee turned / purple and then / a strange yellow.|bruise>bruse,yellow>yelow
4|The secretary put / the letters into / a cupboard for / safe keeping.|secretary>secretry,cupboard>cubboard
4|There was a queue / outside the theatre / long before the / doors opened.|queue>que,theatre>theater
4|I recognise that / voice, but I / cannot remember / her name.|recognise>reconise,voice>voise
4|A vehicle must / stop when the / traffic lights / turn red.|vehicle>vehical,traffic>trafic
4|The restaurant was / so popular that / we waited an / hour for a table.|restaurant>restarant,popular>populer
4|The lightning lit / up the harbour / and the rain / began to pour.|lightning>lightening,pour>pore
4|The foreign visitor / asked for advice / about the best / places to see.|foreign>foriegn,advice>advise
4|The temperature fell / below zero and / the pipes in / the attic froze.|temperature>temprature,froze>frose
4|She was curious / about the rhythm / of the drums / in the distance.|rhythm>rythm,distance>distence
4|It is necessary / to wear a helmet / when you ride / on this path.|necessary>neccessary,helmet>helmit
4|The sincere letter / persuaded him to / change his mind / at once.|sincere>sinsere,persuaded>persuwaded
4|The marvellous view / from the tower / attracts visitors / in every season.|marvellous>marvelous,visitors>visiters
4|The shoulder strap / of my bag / snapped just as / the bus arrived.|shoulder>sholder,arrived>arived
4|The stomach of / a cow has / four separate / parts inside.|stomach>stomache,separate>seprate
4|The soldier could / not guarantee that / the bridge would / be safe.|guarantee>garantee,soldier>solder
4|A familiar tune / drifted from the / café on the / corner.|familiar>familar,corner>cornor
4|I sincerely hope / that you will / accept our gift / of chocolates.|sincerely>sincerly,accept>except
4|The equipment was / stored in the / dusty shed behind / the gymnasium.|equipment>equiptment,gymnasium>gimnasium
4|The amateur actors / learned their lines / in less than / a month.|amateur>amature,learned>lerned
4|Our environment is / precious, so we / should look after / the rivers.|environment>enviroment,precious>preshious
4|The parliament was / built beside the / river many years / ago.|parliament>parliment,built>bilt
5|The conscience of / the thief troubled / him until he / returned the ring.|conscience>concience,returned>returnd
5|A mischievous / squirrel stole the / sandwiches from / our rucksack.|mischievous>mischievious,squirrel>squirel
5|It would be / disastrous if the / dam burst during / the winter.|disastrous>disasterous,burst>berst
5|The pronunciation of / this word is / different in the / north of England.|pronunciation>pronounciation,north>nourth
5|He was embarrassed / when his chair / squeaked during / the assembly.|embarrassed>embarassed,squeaked>squeeked
5|The aggressive dog / was kept behind / a tall fence / by its owner.|aggressive>agressive,fence>fense
5|Three individual / pieces of cake / were wrapped in / shiny paper.|individual>indivdual,pieces>peices
5|The correspondence / between the two / scientists lasted / for a decade.|correspondence>correspondance,decade>decaid
5|You can exaggerate / a little when / you are telling / a funny story.|exaggerate>exagerate,telling>teling
5|My aunt has / a stationery shop / that sells the / finest paper.|stationery>stationary,finest>fineist
5|The bargain was / too good to / be true, so he / became suspicious.|bargain>bargin,suspicious>suspitious
5|The hindrance to / their progress was / a river without / a single bridge.|hindrance>hinderance,progress>progres
5|A sufficient amount / of water is / needed for the / seeds to grow.|sufficient>sufficent,amount>ammount
5|The physical effort / of rowing left / the whole crew / exhausted.|physical>fisical,exhausted>exausted
5|The variety of / fish on the / reef is almost / impossible to count.|variety>varity,impossible>imposible
5|We received an / immediate reply to / our letter about / the park.|received>recieved,immediate>immediat
5|The privilege of / meeting the queen / was given to / six children.|privilege>priviledge,meeting>meating
5|I recommend this / book to anyone / who enjoys a / good mystery.|recommend>reccomend,mystery>mystry
5|The explanation in / the leaflet was / clear and easy / to follow.|explanation>explaination,easy>eazy
5|The occasion was / marked with a / parade and an / enormous cake.|occasion>ocasion,enormous>enormus
5|She could not / disguise her relief / when the concert / was over.|disguise>disgise,relief>releif
5|The conscious patient / asked the nurse / for a glass / of water.|conscious>concious,patient>pacient
5|The ship's crew / were desperate for / fresh fruit after / months at sea.|desperate>desparate,months>munths
5|The controversy about / the new road / divided the whole / village.|controversy>contraversy,divided>devided
5|The professional / dancers practised / until their feet / were sore.|professional>proffesional,practised>practiced
5|There is an / existing path that / leads to the / ruined abbey.|existing>exsisting,ruined>ruind
5|The interference on / the radio made / it hard to hear / the programme.|interference>interferance,programme>program
5|A nuisance call / woke the family / in the middle / of the night.|nuisance>nusance,middle>middel
6|The persistent / rain threatened to / ruin the harvest / for the farmers.|persistent>persistant,threatened>threatend
6|The accommodation / was comfortable, but / the bathroom was / shared by ten.|accommodation>accomodation,comfortable>comfortible
6|She criticised the / plan, but she / did not suggest / an alternative.|criticised>critisised,alternative>alternitive
6|The apparent calm / of the lake / hid a dangerous / current below.|apparent>apparant,dangerous>dangeros
6|His symbolic gift / represented peace / between the two / ancient kingdoms.|symbolic>simbolic,ancient>ancent
6|The accomplished / musician received / an award for her / latest composition.|accomplished>acomplished,received>receaved
6|The convenience of / living near a / station outweighs / the noise.|convenience>convienience,outweighs>outways
6|The cemetery was / silent except for / the leaves that / rustled softly.|cemetery>cemetary,rustled>russled
6|A considerable sum / was raised for / the restoration of / the lighthouse.|considerable>considerible,lighthouse>lightouse
6|The principal reason / for the delay / was a fault in / the engine.|principal>principle,engine>engin
6|He tried to / convince the jury / of his innocence / without success.|convince>convinse,innocence>inocence
6|The harassed waiter / apologised for the / delay and brought / us free drinks.|harassed>harrassed,apologised>appologised
6|We were grateful / for the generous / contribution to / our hospital.|grateful>greatful,contribution>contribusion
6|The programme gave / a definite answer / to the question / of the lost city.|definite>definate,question>questian
6|The rhyme was / printed on the / inside cover of / the ancient volume.|rhyme>ryhme,volume>volumne
6|The captain was / responsible for the / safety of every / passenger aboard.|responsible>responsable,passenger>passanger
6|Curiosity led the / explorers to / investigate the / abandoned temple.|Curiosity>Curiousity,abandoned>abandonned
6|The occurrence of / a second flood / surprised even the / oldest residents.|occurrence>occurence,residents>residants
6|The language used / in the manuscript / was thoroughly / confusing.|manuscript>manuscipt,thoroughly>throughly
6|The millennium was / celebrated with / spectacular shows / all over the world.|millennium>millenium,spectacular>spectaculer
`;
  raw.punc = `
1|Where did you / put the map / of the hidden / island?|4:island.;1:where did you
1|My friend Omar / lives in Leeds / with his two / noisy cats.|1:My friend omar;2:lives in leeds
1|We bought eggs, / flour, sugar and / milk to make / a birthday cake.|1:We bought eggs;4:a birthday cake
1|We are going / to the seaside / on Monday with / Aunt Ruby.|3:on monday with;4:aunt Ruby.
1|What time does / the train leave / for the city / of York?|4:of York.;1:what time does
1|The dog's lead / is hanging on / the hook by / the back door.|1:The dogs lead;4:the back door
1|I can't find / my left glove / or my blue / woolly hat.|1:I cant find;4:woolly hat
1|In July, Mina / flew to Spain / to visit her / grandparents.|1:In july, Mina;2:flew to spain
1|"Come and look / at this frog," / said Tom to / his sister.|1:Come and look;3:said tom to
1|Is it true / that spiders have / eight legs and / no wings?|4:no wings.;1:is it true
1|The children's coats / were wet, muddy / and covered in / bits of leaf.|1:The childrens coats;2:were wet muddy
1|Don't forget to / feed the fish / before you go / to bed.|1:Dont forget to;4:to bed
1|Our holiday starts / on the last / Friday in / December.|3:friday in;4:december.
1|How many stars / can you count / in the sky / tonight?|4:tonight.;1:how many stars
1|I like apples, / pears, plums and / cherries, but I / hate figs.|1:I like apples;4:hate figs
1|That is Sami's / new bicycle, and / he will not / share it.|1:That is Samis;4:share it
1|"Who ate my / porridge?" asked / the smallest bear / in a tiny voice.|2:porridge" asked;1:Who ate my
1|The River Thames / flows through the / middle of / London.|4:london.
1|We've lost the / key to the / shed, so the / tools are stuck inside.|1:Weve lost the;4:tools are stuck inside
1|Stop! There is / a huge hole / in the road / ahead of you.|1:Stop there is;4:ahead of you
2|After lunch, we / played football / until it was / too dark to see.|1:after lunch, we;4:too dark to see
2|The horses' manes / were plaited with / red, blue and / gold ribbons.|1:The horses manes;3:red blue and
2|"I've never seen / snow before," / whispered the boy / from Egypt.|1:"Ive never seen;2:snow before,;4:from egypt.
2|Suddenly, the lights / went out and / everybody started / to scream.|1:suddenly, the lights;4:to scream
2|My brother, who / is very tall, / can reach the / top shelf.|2:is very tall;1:My brother who
2|The cat licked / its paws and / then curled up / on the rug.|2:it's paws and;4:on the rug
2|It's a long / way to the / top, but the / view is lovely.|1:Its a long;4:view is lovely
2|"Would you like / some more soup?" / asked Grandad, / holding the ladle.|2:some more soup"?;2:some more soup,"
2|There are three / boats in the / harbour, and all / of them are red.|2:boat's in the;4:of them are red
2|Before the storm, / the fishermen tied / up their boats / and went home.|1:before the storm,;4:and went home
2|We sang songs, / told jokes and / toasted bread / around the fire.|1:We sang songs;4:around the fire
2|The girls' team / won the match / by six goals / to two.|1:The girls team;4:to two
2|"Hurry up!" shouted / the coach driver. / "The ferry leaves / in ten minutes."|1:"Hurry up! shouted;4:in ten minutes.
2|Although he was / tired, he climbed / the last hill / without stopping.|2:tired he climbed;4:without stopping
2|You'll need a / torch, a tent / and some very / warm socks.|1:Youll need a;2:torch a tent
2|Who's coming to / the park with / me and my / new kite?|1:Whos coming to;4:new kite.
2|In the morning, / Mrs Patel found / a hedgehog asleep / in her boot.|2:mrs Patel found;1:in the morning,
2|The baker sells / buns, rolls, pies / and enormous / iced biscuits.|1:The baker sell's;2:buns rolls, pies
2|"That," said the / wizard, "is not / a stick. It is / my wand."|2:wizard "is not;4:my wand.
2|My uncle's farm / has fifty sheep / and one very / grumpy goat.|1:My uncles farm;2:has fifty sheep's
3|"If you listen," / said Mum, "you / can hear the / owls calling."|2:said Mum, you;4:owls calling.
3|Having finished her / book, Zara chose / another one from / the shelf.|2:book Zara chose;2:book, zara chose
3|The museum, which / opened in May, / has a real / dinosaur's skull.|2:opened in may,;4:dinosaurs skull.
3|We could go / swimming, or we / could stay here / and read comics.|2:swimming or, we;4:and read comic's.
3|The twins' bedroom / is full of / books, games and / odd socks.|1:The twins bedroom;4:odd sock's.
3|"Did you know / that bees dance / to share news?" / asked the farmer.|3:to share news"?;3:to share news,"
3|Far below us, / the river glittered / like a thin / silver ribbon.|1:far below us,;4:silver ribbon
3|Paris, the capital / of France, is / famous for the / Eiffel Tower.|2:of France is;4:eiffel Tower.
3|Our neighbours, the / Khans, have a / parrot that can / sing in Italian.|2:Khans have a;4:sing in italian.
3|If it rains / tomorrow, we will / play board games / in the kitchen.|2:tomorrow we will;4:in the kitchen
3|He packed socks, / shirts, a towel / and, of course, / his teddy bear.|3:and of course,;1:He packed socks
3|The ladies' coats / were hung beside / the men's hats / and scarves.|3:the mens hats;1:The ladie's coats
3|"Please don't touch / the glass," said / the guide. "It is / very old."|3:the guide "It is;1:"Please dont touch
3|Slowly, carefully, she / lifted the egg / out of the / warm straw.|1:Slowly carefully, she;4:warm straw
3|They're going to / leave their bags / over there, by / the tall gate.|1:Theyre going to;3:over there by,
3|The old clock / struck twelve, and / the carriage became / a pumpkin again.|2:struck twelve and,;4:a pumpkin again
3|What a brilliant / idea that was, / and how clever / you are!|4:you are?;1:What, a brilliant
3|"We should've brought / an umbrella," / sighed Dad as / the rain fell.|1:"We shouldve brought;2:an umbrella",
3|Mount Everest, the / highest mountain on / Earth, was first / climbed in 1953.|3:Earth was first;1:Mount everest, the
3|The shop opens / at nine o'clock / on Saturdays, but / it shuts at noon.|2:at nine oclock;3:on saturdays, but
4|My aunt, a / doctor, works at / the hospital near / the bridge.|2:doctor works at;1:My aunt a
4|Bring these things: / a pencil, a / rubber, a ruler / and a snack.|1:Bring these things;2:a pencil a
4|The lake (which / is very deep) / is home to / a rare fish.|2:is very deep;4:a rare fish
4|The bakers' vans / were parked in / a row outside / their shops.|1:The bakers van's;4:their shop's.
4|"Run," he said, / "or the tide / will cut us / off from the beach."|2:or the tide;1:"Run" he said,
4|However, the plan / failed because / nobody had checked / the timetable.|1:However the plan;4:the timetable
4|At the zoo, / we saw lions, / a sleepy tiger / and two pandas.|1:at the zoo,;2:we saw lions
4|My favourite book, / Treasure Island, is / about pirates and / buried gold.|2:Treasure island, is;2:Treasure Island is
4|The dogs were / barking, the baby / was crying and / the phone rang.|2:barking the baby;1:The dog's were
4|Without a word, / the stranger put / down his bag / and left.|1:Without, a word;4:and left
4|"It isn't fair," / she complained, / "that he always / goes first."|3:that he always;1:"It isnt fair,"
4|There was only / one thing left / to do: jump / into the water.|3:to do jump;4:into the water
4|The coach's whistle / was lost, so / she had to / clap instead.|1:The coachs whistle;2:was lost so,
4|My cousins, Ali / and Noor, are / learning to play / the cello.|2:and Noor are;1:My cousins, ali
4|Peering through the / fog, the captain / saw a faint / green light.|2:fog the captain;4:green light
4|Isn't it strange / that we've never / met before, even / though we're neighbours?|2:that weve never;4:though we're neighbours.
4|The Romans built / long, straight roads / across Britain and / much of Europe.|1:The romans built;2:long straight, roads
4|Ladies and gentlemen, / please take your / seats, as the / play is about to begin.|1:Ladies and gentlemen;3:seats as, the
4|The bird's wing / was broken, but / the vet knew / how to mend it.|1:The birds wing;3:the vet, knew
4|We visited Bath, / a city in / Somerset, on a / rainy Tuesday.|3:Somerset on a;4:rainy tuesday.
5|The path was / steep; the climbers / were too tired / to go on.|2:steep, the climbers;4:to go on
5|"Whose muddy boots / are these?" asked / Miss Green. "Take / them outside."|1:"Who's muddy boots;2:are these," asked
5|The team's captain, / Priya, scored twice / in the first / ten minutes.|2:Priya scored twice;1:The teams captain,
5|It was her / third attempt; this / time, she reached / the summit.|2:third attempt, this;3:time she, reached
5|The king had / everything: gold, land, / horses and a / hundred servants.|2:everything gold, land,;4:hundred servant's.
5|The scientists' tents, / which were bright / orange, stood out / against the snow.|3:orange stood out;1:The scientists tents,
5|"When I was / your age," said / Grandpa, "we had / no television."|2:your age" said;3:Grandpa "we had
5|The recipe is / simple: mix, bake / and wait for / it to cool.|2:simple mix, bake;4:it to cool
5|The hall was / empty; everyone had / gone home hours / before.|2:empty everyone had;4:before
5|His hands, which / were blue with / cold, could not / undo the knot.|3:cold could not;1:His hands which
5|"There's no point / in arguing," she / said firmly. "The / decision is final."|1:"Theres no point;3:said firmly. The
5|Exhausted but happy, / the walkers sank / into the armchairs / by the fire.|1:Exhausted, but happy;4:by the fire
5|The castle (now / a ruin) was / once home to / a Welsh prince.|2:a ruin was;4:a welsh prince.
5|Some people love / olives; others think / that they taste / of salty soap.|2:olives, others think;4:of salty soap
5|Mr Lee's class / won first prize / for its model / of a volcano.|3:for it's model;1:Mr Lees class
5|As the curtain / rose, the audience / fell silent and / leaned forward.|2:rose the audience;4:leaned forward
5|You may choose / cake, fruit or / ice cream; you / may not have all three.|3:ice cream, you;2:cake fruit or
5|The volcano, which / had slept for / centuries, began / to rumble.|3:centuries began;1:The volcano which
5|"Can we go / home now," begged / Leo, "before it / gets any darker?"|4:gets any darker."?;3:leo, "before it
5|The women's race / starts at two; / the men's race / starts at three.|1:The womens race;2:starts at two,
6|Nobody had seen / the letter; it / was hidden under / the clerk's desk.|2:the letter, it;4:the clerks desk.
6|The explorer's diary, / found in 1912, / described the cold / in great detail.|2:found in 1912;1:The explorers diary,
6|She had one / ambition: to sail / around the world / on her own.|2:ambition, to sail,;4:on her own
6|"I shall never," / he announced, "eat / another plate of / your seaweed stew."|2:he announced "eat;4:your seaweed stew.
6|The children, whose / shoes were soaked, / lined them up / beside the stove.|2:shoes were soaked;1:The children who's
6|The storm passed; / the sea, however, / was still too / rough for small boats.|2:the sea however,;1:The storm passed
6|Three towns, Ely, / March and Wisbech, / were cut off / by the flood.|2:March and Wisbech;2:march and Wisbech,
6|The judge listened, / nodded, made a / note and then / asked for silence.|2:nodded made a;1:The judge listened
6|It's clear that / the company has / lost its way, / hasn't it?|3:lost it's way,;4:hasnt it?
6|Quietly, so as / not to wake / the guards, they / crept downstairs.|3:the guards they;1:Quietly so as
`;
  raw.gram = `
1|The bird sang * the sun came up.|when,but,or,so,than|When joins the two ideas by telling us the time.
1|I wanted to play outside, * it was raining.|but,or,than,so,of|But joins two ideas that go against each other.
1|She wore a coat * it was cold.|because,or,so,than,unless|Because gives the reason.
1|Would you like tea * juice?|or,but,so,if,because|Or gives a choice.
1|We were hungry, * we made some toast.|so,or,if,than,because|So shows what happened as a result.
1|The cat is asleep * the bed.|under,into,of,from,until|Under tells us where the cat is.
1|They walked * the bridge to the other side.|across,of,at,since,into|Across means from one side to the other.
1|He * his teeth every morning.|brushes,brush,brushing,to brush,have brushed|He goes with brushes.
1|The puppies * very sleepy today.|are,is,am,was,be|More than one puppy, so we use are.
1|My sister * two gold medals.|has,have,having,is,are|One sister has. Two sisters have.
1|This is the * day of the whole summer.|hottest,hotter,hot,most hottest,more hot|We use the ending est for the most of all.
1|A snail is * than a rabbit.|slower,slowest,slow,more slower,most slow|We use the ending er to compare two things.
1|I saw * elephant at the zoo.|an,a,those,these,any|Use an before a vowel sound.
1|We * to the beach yesterday.|went,go,goes,going,gone|Yesterday tells us that it is in the past.
1|Tomorrow I * my grandparents.|will visit,visited,visits,have visited,was visiting|Tomorrow tells us that it is in the future.
1|The dog wagged * tail.|its,it's,it,they,him|Its means belonging to it. There is no apostrophe.
1|Ben and * went fishing.|I,me,my,mine,us|Take Ben away: I went fishing.
1|The baker gave * a warm bun.|me,I,my,he,we|We say gave me, not gave I.
1|There were * people in the queue than yesterday.|fewer,less,little,much,fewest|Use fewer for things that you can count.
1|She danced * at the party.|happily,happy,happier,happiest,happiness|Happily tells us how she danced.
2|I will wait here * you come back.|until,or,than,of,although|Until means up to the time that something happens.
2|* it was late, nobody wanted to go to bed.|Although,So,Or,Than,But|Although shows that the second idea is a surprise.
2|You can borrow my pen * you give it back.|if,than,or,although,so|If gives the rule for borrowing it.
2|The children * playing when the bell rang.|were,was,is,are,be|More than one child in the past, so we use were.
2|Neither the hat * the scarf was mine.|nor,or,and,but,either|Neither always goes with nor.
2|You can have either an apple * a pear.|or,nor,and,but,so|Either always goes with or.
2|She has lived in this house * 2019.|since,for,from,during,until|Since goes with the time when something began.
2|He has been learning the piano * three years.|for,since,from,at,by|For goes with a length of time.
2|The cake * baked by my grandfather.|was,were,are,have,be|One cake in the past, so we use was.
2|That is the boy * won the race.|who,which,what,whose,whom|Use who for people.
2|This is the key * opens the cellar.|that,who,whose,what,whom|Use that for things.
2|The road was blocked, * we turned back.|so,because,although,or,unless|So shows the result.
2|My birthday is * the first of May.|on,in,at,to,of|We say on a date or on a day.
2|She is good * drawing horses.|at,in,on,with,to|We say good at something.
2|The film was * than I had expected.|better,gooder,best,more good,well|Good changes to better, then best.
2|This is the * joke I have ever heard.|worst,worse,bad,baddest,most worst|Bad changes to worse, then worst.
2|There is not * milk left in the jug.|much,many,few,several,a|Use much for things that you cannot count.
2|How * sheep are in that field?|many,much,more,lot,less|Use many for things that you can count.
2|The twins made the kite all by *.|themselves,theirselves,themself,them,itself|Themselves is the correct word for more than one person.
2|He ran as * as he could.|fast,faster,fastest,more fast,fastly|After as we use the plain word: as fast as.
2|We looked for the ball * but could not find it.|everywhere,nowhere,somewhere,anyhow,every|Everywhere means in every place.
2|Every pupil * a locker.|has,have,are,were,having|Every means each one, so we use has.
3|Take an umbrella * it rains.|in case,so that,as if,even,unless|In case means because it might happen.
3|You will not finish * you start now.|unless,because,so,although,than|Unless means if you do not.
3|* being tired, she finished the race.|Despite,Unless,Because,However,Even|Despite being tired means that she was tired, but she did it anyway.
3|The team played well. *, they lost by one goal.|However,Because,Although,Therefore,Unless|However links a sentence that goes against the one before.
3|It had rained all night. *, the pitch was muddy.|Therefore,However,Although,Whereas,Unless|Therefore links a result.
3|He * finished his homework before tea.|had,have,are,were,being|Had finished shows that it happened before another time in the past.
3|By next week we * the whole book.|will have read,have reading,had read,reads,were reading|By next week looks forward to when it will be done.
3|The jewels * hidden under the floor for years.|had been,has been,have being,was,is|Jewels is plural and it is in the past, so we use had been.
3|One of the windows * broken.|is,are,were,have,be|The verb goes with one, not with windows.
3|A box of chocolates * on the table.|was,were,are,have,be|The verb goes with box, not with chocolates.
3|You should * told me sooner.|have,of,off,has,had|Should have is correct. It only sounds like should of.
3|He does not have * money left.|any,no,none,some of,nothing|Not already makes it negative, so we use any.
3|She plays the drums * well.|really,real,reality,realer,more real|Really is an adverb and it tells us how well.
3|The mountain * snowy top we could see was far away.|whose,who's,which,who,that|Whose shows that the top belongs to the mountain.
3|I would rather walk * take the bus.|than,then,that,of,as|Rather goes with than.
3|We arrived * the airport at midnight.|at,to,in to,on,of|We say arrive at a place such as an airport.
3|He apologised * breaking the window.|for,about,to,of,with|We say apologise for something.
3|The answer depends * the weather.|on,of,from,at,in|We say depend on.
3|She was so tired * she fell asleep on the bus.|that,than,then,what,which|So goes with that when we give a result.
3|The soup was * hot to eat.|too,to,two,much,more|Too means more than it should be.
4|Not only did he sing, * he also danced.|but,so,or,if,than|Not only goes with but also.
4|Scarcely had we sat down * the fire alarm rang.|when,than,then,so,before that|Scarcely goes with when.
4|If I * you, I would say sorry.|were,am,be,was being,are|We use were for something that is imagined.
4|If we * left earlier, we would have caught the train.|had,has,have,did,are|Had goes with would have.
4|The dog, * was covered in mud, ran into the kitchen.|which,whom,whose,what,where|Use which to add information about an animal or thing.
4|This is the village * my mother was born.|where,which,when,who,that|Use where for a place.
4|He spoke * that nobody at the back could hear.|so quietly,too quiet,such quietly,very quiet,more quietly|So quietly goes with that.
4|Hardly anyone * the answer.|knew,knowing,known,to know,didn't knew|Hardly anyone already means almost nobody, so there is no need to add not.
4|Each of the players * given a medal.|was,were,are,have been,being|Each means one at a time, so we use was.
4|The news * better than we had feared.|was,were,are,have been,be|News looks plural, but it takes a singular verb.
4|My cousin is taller than *.|I am,me is,my,I is,myself am|Finish the thought: taller than I am.
4|She is the * of the two sisters.|elder,eldest,most old,more old,oldest of|Compare two with elder and three or more with eldest.
4|He * the whole cake if we had not stopped him.|would have eaten,will eat,has eaten,would ate,eats|Would have eaten is for something that did not happen.
4|They were * excited to sleep.|too,to,so much,enough,very much|Too excited means more excited than is helpful.
4|The painting is similar * the one in the hall.|to,with,as,than,from|We say similar to.
4|I prefer apples * oranges.|to,than,from,over than,against|We say prefer one thing to another.
4|She insisted * paying for our lunch.|on,to,for,at,in|We say insist on.
4|The committee * its decision last night.|made,make,making,has make,done|We make a decision, and last night is in the past.
4|He walked away * saying goodbye.|without,except,instead,unless,if|Without saying means that he did not say it.
4|Please * your books over there.|lay,lie,laid,lain,lying|You lay something down. You lie down yourself.
5|The boy denied * the window.|breaking,to break,break,that break,broke|Deny is followed by breaking.
5|The captain ordered the crew * the sails.|to lower,lowering,lower,lowered,that lower|Order somebody to do something.
5|It is important that everyone * on time.|arrives,are arriving,arriving,to arrive,have arrived|Everyone means each person, so we use arrives.
5|* had the rain stopped than the children ran outside.|No sooner,As soon,Never,Not until,Just as|No sooner goes with than.
5|Of all the runners, Zara trained the *.|hardest,harder,most hard,hardly,more hardest|Three or more, so we use hardest.
5|He was accused * stealing the pie.|of,for,with,about,from|We say accused of.
5|The bridge is capable * carrying a lorry.|of,to,for,in,at|We say capable of.
5|She has a talent * making people laugh.|for,of,to,at,in|We say a talent for.
5|The two friends shared the prize * them.|between,among,into,at,of|Between is for two. Among is for more than two.
5|There was great excitement * the four teams.|among,along,until,into,during|Among means in the middle of a group.
5|The castle, * walls were crumbling, was closed.|whose,which,who's,that,its|Whose shows that the walls belong to the castle.
5|* you hurry, we shall miss the start.|Unless,If,Because,Since,Whether|Unless you hurry means if you do not hurry.
5|We must decide * to go by train or by coach.|whether,weather,if,unless,although|Whether is used before to go and a choice.
5|He had no * but to tell the truth.|alternative,altering,chosen,option of,select|No alternative but to means that there was nothing else to do.
5|The storm had little * on the lighthouse.|effect,affect,effort,defect,effective|Effect is the noun. Affect is the verb.
5|Too little sleep can * your health.|affect,effect,effort,infect of,affection|Affect is the verb. Effect is the noun.
5|The audience clapped * when the show ended.|enthusiastically,enthusiastic,enthusiasm,enthuse,more enthusiastic|We need an adverb to tell us how they clapped.
5|It was an act of great *.|bravery,brave,bravely,braver,braved|After of great we need a noun.
5|The teacher * us that the bus was late.|informed,said,spoke,told to,explained|Inform somebody that. You cannot say said us.
5|Never * such a beautiful sunset.|have I seen,I have seen,I saw,did I saw,I had saw|When never comes first, the verb moves in front of I.
6|Had I known about the party, I * a present.|would have brought,will bring,would brought,had bring,brought|Had I known goes with would have.
6|Were it not * the lifeboat, they would have drowned.|for,of,because,with,about|Were it not for means if it had not been for.
6|He speaks as though he * the owner of the place.|were,be,am,being,will be|We use were for something that is not true.
6|She was the last person * the building.|to leave,leaving from,leave,has left,to left|The last person to leave is the usual pattern.
6|The more you practise, * you become.|the better,better,the best,more better,the more good|The more goes with the better.
6|Not until midnight * the music stop.|did,has,was,does it,had|When not until comes first, we need did before the music.
6|The explorers ran out of food; *, they carried on.|nevertheless,therefore,because,unless,whereas|Nevertheless means in spite of that.
6|My brother loves the sea, * I prefer the hills.|whereas,because,therefore,unless,despite|Whereas compares two different ideas.
6|The problem was discussed at length, but no * was reached.|conclusion,concluding,concluded,conclude,conclusive|We need a noun after no.
6|Her explanation was so * that we all understood.|clear,clearly,clarity,clearness,clarify|After was so we need an adjective.
6|He was reluctant * his mistake.|to admit,admitting,admit,for admit,of admitting|Reluctant is followed by to.
`;
  raw.verbs = `
1|run|ran|run|runned|A fox * across our garden last night.|She has * three races this week.
1|eat|ate|eaten|eated|The caterpillar * a hole in the leaf yesterday.|Somebody has * my porridge.
1|see|saw|seen|seed|We * a rainbow on the way home yesterday.|I have never * a real whale.
1|give|gave|given|gived|He * me a shell last summer.|My aunt has * me a kite.
1|take|took|taken|taked|She * her umbrella to school yesterday.|Who has * my ruler?
1|write|wrote|written|writed|I * a letter to the queen last week.|He has * four pages already.
1|come|came|come|comed|The postman * early yesterday.|The swallows have * back again.
1|make|made|made|maked|We * a den in the woods last weekend.|They have * a huge mess.
1|swim|swam|swum|swimmed|The otter * under the bridge an hour ago.|I have * twenty lengths today.
1|fly|flew|flown|flied|A bat * over our heads last night.|The owlets have * the nest.
2|break|broke|broken|breaked|The cup * when I dropped it.|I have * my favourite pencil.
2|begin|began|begun|beginned|The show * ten minutes ago.|The concert has already *.
2|choose|chose|chosen|choosed|Mina * the blue bike yesterday.|Have you * a book yet?
2|speak|spoke|spoken|speaked|The headteacher * to us yesterday morning.|I have * to him many times.
2|steal|stole|stolen|stealed|A magpie * her ring last week.|Someone has * the crown jewels.
2|throw|threw|thrown|throwed|He * the ball over the fence last week.|She has * away the old boxes.
2|know|knew|known|knowed|I * the answer as soon as she asked me.|We have * each other for years.
2|grow|grew|grown|growed|The beanstalk * two metres last night.|You have * so tall this year.
2|draw|drew|drawn|drawed|She * a map in the sand yesterday.|I have * a picture of a lion.
2|bring|brought|brought|bringed|Dad * us some cherries last night.|Have you * your swimming kit?
2|catch|caught|caught|catched|The cat * a mouse last Tuesday.|He has * a bad cold.
2|teach|taught|taught|teached|Gran * me to knit last winter.|She has * music for ten years.
3|freeze|froze|frozen|freezed|The pond * in January last year.|The pipes have * again.
3|ride|rode|ridden|rided|Long ago, a knight * through this forest.|Have you ever * a camel?
3|hide|hid|hidden|hided|The squirrel * its nuts last autumn.|Someone has * my shoes.
3|shake|shook|shaken|shaked|The ground * when the giant sneezed.|The news has * the whole town.
3|wear|wore|worn|weared|The king * a purple cloak at his wedding last year.|I have * out my trainers.
3|tear|tore|torn|teared|She * the letter in half yesterday.|He has * his new trousers.
3|sing|sang|sung|singed|The choir * two songs yesterday.|They have * this song before.
3|ring|rang|rung|ringed|The bell * at noon and we went in.|Has the bell * yet?
3|sink|sank|sunk|sinked|The ship * in a storm long ago.|The toy boat has * to the bottom.
3|drink|drank|drunk|drinked|The horse * from the river an hour ago.|Who has * all the milk?
3|fall|fell|fallen|falled|Snow * all through last night.|The leaves have * from the trees.
3|drive|drove|driven|drived|Mum * us to the airport yesterday.|He has * a lorry for years.
4|weave|wove|woven|weaven|The spider * a new web last night.|They have * a beautiful rug.
4|swear|swore|sworn|sweared|The knights * an oath to the king many years ago.|He has * never to tell.
4|forget|forgot|forgotten|forgetted|I * my lunch yesterday.|She has * her password again.
4|forgive|forgave|forgiven|forgived|He * his brother many years ago.|I have already * you.
4|lead|led|led|leaded|The guide * us out of the cave an hour ago.|She has * the team for two years.
4|creep|crept|crept|creeped|Last night, we * past the sleeping guard.|The tide has * up the beach.
4|seek|sought|sought|seeked|When the storm began, the travellers * shelter.|He has * help from a doctor.
4|spring|sprang|sprung|springed|The tiger * at its prey and missed.|A leak has * in the boat.
4|shrink|shrank|shrunk|shrinked|My jumper * in the wash last week.|The puddle has * in the sun.
4|bite|bit|bitten|bited|The hamster * my finger last night.|A flea has * the cat.
5|lie|lay|lain|lied|The cat * in the sun all yesterday afternoon.|The treasure has * there for centuries.
5|bear|bore|borne|beared|He * the pain without a word until the doctor came.|The donkey has * heavy loads all its life.
5|flee|fled|fled|fleed|The villagers * from the flood last winter.|The thief has * the country.
5|cling|clung|clung|clinged|The koala * to the branch all through last night.|He has * to that idea for years.
`;
  raw.sound = `
1|there,their,they're|Put the box over *, by the window.|The boys have lost * boots.
1|to,too,two|We are going * the zoo on Friday.|This bag is * heavy for me.
1|hear,here|Can you * the sea in this shell?|Please sit *, next to me.
1|see,sea|I can * a boat on the horizon.|The * was warm enough for a swim.
1|no,know|There are * apples left in the bowl.|Do you * the way home?
1|son,sun|The queen's youngest * was only six.|The * melted the snowman.
1|bare,bear|He walked on the hot sand with * feet.|A brown * fished in the river.
1|blew,blue|The wind * my hat into the pond.|She painted the door bright *.
1|one,won|There is only * biscuit left.|Our team * the tug of war.
1|eight,ate|A spider has * legs.|The goat * my homework.
1|knight,night|The * put on his armour.|Owls hunt at *.
1|made,maid|We * a cake for Grandad.|The * swept the palace floor.
2|hole,whole|A mouse ran into a * in the wall.|He ate the * pie by himself.
2|flour,flower|You need eggs and * to make a cake.|A bee landed on the *.
2|right,write|Turn * at the end of the lane.|Please * your name at the top.
2|pair,pear|I need a new * of gloves.|She picked a ripe * from the tree.
2|break,brake|Be careful not to * the vase.|Press the * to stop the bike.
2|meat,meet|A lion eats *.|Let us * by the fountain at noon.
2|mail,male|The * arrives before breakfast.|A * duck is called a drake.
2|plain,plane|She wore a * white shirt with no pattern.|The * landed on a tiny runway.
2|piece,peace|May I have a * of string?|After the war there was * at last.
2|tail,tale|The lizard dropped its * and ran.|Grandpa told us a * about a ghost.
2|weak,week|After his illness he felt very *.|There are seven days in a *.
2|heel,heal|I have a blister on my *.|The cut on your knee will soon *.
3|weather,whether|The * was so stormy that the ferry did not sail.|I do not know * to laugh or cry.
3|which,witch|Tell me * path leads to the lake.|The * stirred her bubbling pot.
3|who's,whose|Do you know * coming to tea?|I wonder * boots these are.
3|its,it's|The bird hurt * wing.|I think that * going to snow.
3|your,you're|Is this * coat on the floor?|If * ready, we can go.
3|allowed,aloud|Dogs are not * on the beach.|She read the poem * to the class.
3|grate,great|Please * some cheese for the pizza.|We had a * time at the fair.
3|groan,grown|I heard him * when he saw the bill.|How tall you have *.
3|main,mane|The * road was closed by snow.|The lion shook its golden *.
3|missed,mist|We * the bus by one minute.|The hills were hidden in *.
3|not,knot|I am * afraid of the dark.|He tied a * in the rope.
3|rain,reign,rein|The * poured down all day.|The * of Queen Victoria was very long.
3|scene,seen|The first * of the play is set in a wood.|Have you * my glasses?
3|berry,bury|A blackbird ate the last *.|Dogs like to * their bones.
4|cereal,serial|I have * with milk for breakfast.|The story was shown as a * in six parts.
4|currant,current|There was only one * in my bun.|The * carried the raft downstream.
4|affect,effect|Lack of sleep will * your work.|The medicine had an * at once.
4|desert,dessert|Camels can cross the * without drinking.|We had plums for *.
4|draft,draught|This is only the first * of my story.|There is a cold * under the door.
4|farther,father|The shop is * away than I thought.|My * is a lorry driver.
4|heard,herd|I * a strange noise last night.|A * of cows blocked the lane.
4|past,passed|We walked * the old mill.|The parade * our house at noon.
4|steal,steel|It is wrong to *.|The bridge is made of *.
4|threw,through|She * the ball to her brother.|We crawled * a gap in the hedge.
4|waist,waste|He tied a rope round his *.|Do not * paper.
4|aisle,isle|The bride walked down the *.|They live on a small * near Scotland.
5|principal,principle|Rice is the * crop of the region.|She would not lie, because honesty was her most important *.
5|stationary,stationery|The bus hit a * car.|I bought pens and envelopes at the * shop.
5|complement,compliment|A blue scarf would * your coat well.|He paid her a * about her singing.
5|practice,practise|I have football * on Thursdays.|You must * every day if you want to improve.
5|advice,advise|My uncle gave me some good *.|I would * you to wear a hat.
5|licence,license|You need a * to drive a car.|The council will not * a circus with animals.
5|altar,alter|The candles stood on the *.|We may have to * our plans.
5|bridal,bridle|The * party arrived at the church.|The groom put a * on the horse.
5|guessed,guest|Nobody * the answer.|Our * slept in the spare room.
5|morning,mourning|The birds woke us in the *.|The family wore black because they were in *.
5|precede,proceed|A short speech will * the meal.|When the gate opens, you may *.
`;
  raw.class = `
1|The little dog barked loudly.|little:adjective,dog:noun,barked:verb,loudly:adverb
1|A brown horse trotted slowly past.|brown:adjective,horse:noun,trotted:verb,slowly:adverb
1|She quickly ate the sour lemon.|quickly:adverb,ate:verb,sour:adjective,lemon:noun
1|The tall man smiled kindly at us.|tall:adjective,man:noun,smiled:verb,kindly:adverb
1|Rain fell softly on the wooden roof.|fell:verb,softly:adverb,wooden:adjective,roof:noun
1|The hungry fox crept quietly away.|hungry:adjective,fox:noun,crept:verb,quietly:adverb
1|My new kite flew easily in the wind.|new:adjective,kite:noun,flew:verb,easily:adverb
1|The baby laughed happily at the funny clown.|laughed:verb,happily:adverb,funny:adjective,clown:noun
2|Suddenly, the old bridge collapsed.|Suddenly:adverb,old:adjective,bridge:noun,collapsed:verb
2|The children hid under the enormous table.|children:noun,hid:verb,under:preposition,enormous:adjective
2|We waited patiently beside the frozen lake.|we:pronoun,waited:verb,patiently:adverb,beside:preposition,frozen:adjective
2|They sang a merry song together.|they:pronoun,sang:verb,merry:adjective,song:noun,together:adverb
2|He carefully carried the fragile vase.|he:pronoun,carefully:adverb,carried:verb,fragile:adjective,vase:noun
2|The bright lantern swung above the door.|bright:adjective,lantern:noun,swung:verb,above:preposition
2|She often visits her elderly aunt.|she:pronoun,often:adverb,visits:verb,elderly:adjective,aunt:noun
2|An angry wasp buzzed around the jam.|angry:adjective,wasp:noun,buzzed:verb,around:preposition
3|The weary travellers finally reached the inn.|weary:adjective,travellers:noun,finally:adverb,reached:verb
3|I left early because the film was dull.|I:pronoun,left:verb,early:adverb,because:conjunction,film:noun,dull:adjective
3|We could hear faint music through the wall.|we:pronoun,hear:verb,faint:adjective,music:noun,through:preposition
3|He never eats raw onions.|he:pronoun,never:adverb,eats:verb,raw:adjective,onions:noun
3|The river flows swiftly towards the distant sea.|river:noun,flows:verb,swiftly:adverb,towards:preposition,distant:adjective
3|You may borrow it if you are careful.|you:pronoun,borrow:verb,if:conjunction,careful:adjective
3|The stubborn mule would not move forwards.|stubborn:adjective,mule:noun,move:verb,forwards:adverb
3|A cold wind blew fiercely across the moor.|cold:adjective,wind:noun,blew:verb,fiercely:adverb,across:preposition
4|Courage is more useful than a sharp sword.|courage:noun,useful:adjective,sharp:adjective,is:verb
4|Although it was late, nobody felt sleepy.|although:conjunction,late:adjective,nobody:pronoun,felt:verb
4|The audience clapped politely after his dreadful speech.|audience:noun,clapped:verb,politely:adverb,after:preposition,dreadful:adjective
4|Soon, the lazy river will bend sharply.|soon:adverb,lazy:adjective,river:noun,bend:verb
4|She answered the difficult question correctly.|she:pronoun,answered:verb,difficult:adjective,question:noun,correctly:adverb
4|Their friendship lasted for many happy years.|friendship:noun,lasted:verb,for:preposition,happy:adjective
4|The knight fought bravely against the savage beast.|knight:noun,fought:verb,bravely:adverb,against:preposition,savage:adjective
4|I seldom hear such wonderful news.|I:pronoun,seldom:adverb,hear:verb,wonderful:adjective,news:noun
5|Her kindness surprised the lonely prisoner.|kindness:noun,surprised:verb,lonely:adjective,prisoner:noun
5|The friendly guide spoke clearly throughout the tour.|friendly:adjective,guide:noun,spoke:verb,clearly:adverb,throughout:preposition
5|Few people truly understand the silent ocean.|people:noun,truly:adverb,understand:verb,silent:adjective
5|The hard frost arrived early, so the crops failed.|hard:adjective,frost:noun,early:adverb,so:conjunction,failed:verb
5|He runs fast, but his older brother runs faster.|he:pronoun,fast:adverb,but:conjunction,older:adjective,brother:noun
5|Honesty matters, whether we like it or not.|honesty:noun,matters:verb,whether:conjunction,we:pronoun
5|The cowardly thief fled when the alarm rang.|cowardly:adjective,thief:noun,fled:verb,when:conjunction
5|Everything seemed oddly quiet during the storm.|everything:pronoun,seemed:verb,oddly:adverb,quiet:adjective,during:preposition
`;
  raw.fix = `
1|un|happy,kind,tidy,lucky,fair,safe,well,pack,lock,zip
2|dis|agree,appear,like,obey,trust,honest,connect,approve
2|mis|behave,spell,read,lead,understand,place,judge,count
2|im|possible,polite,patient,perfect,mature,mortal
2|in|visible,correct,complete,active,direct,expensive
3|ir|regular,responsible,relevant,resistible
3|il|legal,legible,logical
3|re|build,write,visit,fill,appear,play
4|non|sense,stop,fiction
4|over|sleep,cook,flow,load
4|under|ground,water,cook,line
4|anti|clockwise,freeze,social
5|sub|marine,way,heading,zero
5|inter|national,view,act,change
`;
  raw.plural = `
1|box:boxes:boxs,baby:babies:babys,child:children:childs,mouse:mice:mouses,leaf:leaves:leafs,day:days:daies,bus:buses:buss,foot:feet:foots
2|loaf:loaves:loafs,wolf:wolves:wolfs,cherry:cherries:cherrys,monkey:monkeys:monkies,potato:potatoes:potatos,goose:geese:gooses,brush:brushes:brushs,knife:knives:knifes
3|woman:women:womans,hero:heroes:heros,thief:thieves:thiefs,donkey:donkeys:donkies,tooth:teeth:tooths,calf:calves:calfs,lady:ladies:ladys,piano:pianos:pianoes
4|sheep:sheep:sheeps,deer:deer:deers,shelf:shelves:shelfs,valley:valleys:vallies,echo:echoes:echos,half:halves:halfs,ox:oxen:oxes,volcano:volcanoes:volcanose:volcanos
5|roof:roofs:roofes:rooves,chief:chiefs:chieves,crisis:crises:crisises,trolley:trolleys:trollies,cactus:cacti:cactis:cactuses,passer-by:passers-by:passer-bys,cliff:cliffs:clives,salmon:salmon:salmons
`;
})(typeof window !== 'undefined' ? window : globalThis);
