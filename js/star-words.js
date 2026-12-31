/* Star Keeper: the star words (one a day) and other word lists. A list has one item to a line.
   words: word | part of speech | meaning | sentence, with * for the word | nearly the same | opposite | places in this list of words that are safe as wrong answers (the first three were read in the sentence, and do not fit it)
   groups: level | name | words | groups to take the odd ones from     double: level | word | pair | pair | wrong answers
   links: level | the link | A:B pairs | words that could be mixed up, so they never appear together     near2 and opp2: group | group | places of the two answers */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.words = `
brave|a|ready to face danger or pain|The * firefighter climbed the smoky stairs.|bold,courageous,fearless|cowardly,timid|18 103 107 41 70 63
gentle|a|soft and kind, never rough|Use a * touch when you stroke the kitten.|tender,soft,mild|rough,harsh|61 103 69 51 33 16
silent|a|making no sound at all|The library was so * that I could hear the clock tick.|quiet,noiseless|noisy,loud|36 70 59 41 107 13
furious|a|extremely angry|The king was * when he found that his crown was missing.|enraged,livid|calm,pleased|36 50 61 93 33 22
crowd|n|a large number of people together|A huge * gathered to watch the fireworks.|mob,throng||90 71 289 332 211 145
ordinary|a|not special in any way|It began as an * Monday, until an elephant walked past the window.|normal,usual|extraordinary,special|102 70 40 22 57 389
explore|v|travel around a place to learn about it|The children set off to * the caves.|investigate,tour||87 111 74 47 78 457 291
whisper|v|speak very quietly, using only your breath|Please * so that the baby stays asleep.|murmur,mutter|shout,yell|32 60 10 8 12 82
quarrel|v|argue angrily|The brothers * over who sits by the window.|argue,squabble,bicker|agree|10 60 42 12 46 66
discover|v|find something for the first time|Divers hope to * a sunken ship.|find,uncover||119 37 96 112 53 84 95
repair|v|mend something that is broken|Can you * the puncture in my tyre?|mend,fix|break,damage|112 42 291 52 7 6
annoy|v|make someone a little angry|The buzzing fly began to * everyone.|irritate,bother|please|359 79 15 67 89 52
protect|v|keep safe from harm|A helmet will * your head if you fall.|guard,defend,shield|attack,harm|101 19 10 81 66 72
stale|a|old and no longer fresh|We fed the * bread to the hens.|old,dry|fresh|0 58 75 61 92 31
comfort|v|make someone who is sad feel better|She tried to * the crying toddler with a hug.|soothe,console|upset|38 418 79 94 261 20
fasten|v|close or join firmly|Please * your seat belt before we drive off.|attach,secure|unfasten,undo|45 27 359 26 337 128
lonely|a|sad because you have no company|The old lighthouse keeper felt * in winter.|friendless,alone||57 13 100 118 40 3
villain|n|the bad person in a story|The * tied the hero to a tree and laughed.|scoundrel,rogue|hero|317 441 332 289 90 388
distant|a|far away|We heard the * rumble of thunder.|faraway,remote|near,close|107 33 70 104 118 110 30
promise|v|say that you will definitely do something|I * to feed your goldfish while you are away.|vow,pledge||14 337 34 78 20 60
blame|v|say that someone caused something bad|Do not * the dog for the muddy footprints.|accuse||89 99 7 78 291 95 83 10
shelter|n|a place that keeps you safe from bad weather|We ran to a * when the storm began.|refuge,cover||317 113 43 289 71 65
entire|a|the whole of something|He ate the * cake by himself.|whole,complete|partial|68 41 18 24 103 5
grip|v|hold very tightly|Always * the rail when you climb the ladder.|grasp,clutch,hold|release|94 66 112 99 55 359
miserable|a|very unhappy|He was cold, wet and * after the rainy match.|unhappy,wretched|cheerful,joyful|1 30 116 73 68 3
curious|a|wanting to find out about things|The * cat put its nose into every box.|inquisitive,interested|uninterested|22 28 54 2 29 51 16
reduce|v|make smaller or less|Turning off lights helps to * the amount of electricity we use.|lower,decrease,lessen|increase|67 19 359 6 72 157
arrange|v|put things in a neat order|Please * the chairs in a circle.|organise,order|disturb|404 98 81 418 78 117 45
faint|a|hard to see, hear or smell|There was a * smell of roses in the empty room.|weak,slight|strong,clear|108 116 70 54 103 31 75 25
damp|a|slightly wet|Do not sit on the bench because it is still * from the rain.|moist,soggy|dry|3 63 41 116 25 115
hollow|a|empty inside|An owl had made its nest in the * tree trunk.|empty|solid|25 41 104 63 33 108
patient|a|able to wait calmly|Be * and the seeds will grow.|calm,tolerant|impatient|29 48 50 54 61 25
stumble|v|trip and nearly fall|It is easy to * over tree roots in the dark.|trip,stagger||66 10 8 60 46 109
jealous|a|wanting what someone else has|She was * of her friend's new bicycle.|envious|content|18 2 50 77 114 76
collect|v|pick up and bring together|I will * my sister from her swimming lesson.|gather,fetch||109 10 79 269 128 44
nervous|a|worried or a little afraid|I felt * before my first piano concert.|anxious,worried|calm,confident|29 70 73 30 92 48
timid|a|shy and easily frightened|The * mouse hid behind the clock.|shy,fearful|bold,brave|13 30 86 5 102 24 62 92
increase|v|get bigger or make bigger|The noise will * when the crowd arrives.|grow,rise,expand|decrease,reduce|101 81 157 291 95 20
divide|v|share or split into parts|Let us * the pizza into eight slices.|split,share,separate|join,multiply|42 45 55 85 12 79
fragile|a|easily broken|Wrap the * glass in paper before you pack it.|delicate,breakable|sturdy,strong|116 105 70 69 18 102 103
eager|a|wanting very much to do something|The * puppy pulled on its lead all the way to the park.|keen,enthusiastic|reluctant,unwilling|58 93 114 36 16 69 77
rare|a|not often found or seen|Birdwatchers came from miles around to see the * eagle.|uncommon,scarce|common|16 56 33 57 114 3
attack|v|try to hurt or defeat someone|The knights planned to * the castle at dawn.|assault,strike|defend,protect|119 96 19 226 53 78 95
peak|n|the pointed top of a mountain|Snow covers the * all year round.|summit,top|base,foot|17 289 317 88 106 211
stare|v|look at something for a long time without blinking|It is rude to * at people.|gaze,gape|glance|94 83 60 157 74 49
begin|v|start|The race will * when the whistle blows.|start,commence|end,finish|261 111 194 9 27 15
gather|v|bring things together in one place|Squirrels * nuts before the winter comes.|collect,assemble|scatter|98 7 32 8 42 12
complete|v|finish something|You need one more piece to * the jigsaw.|finish,end|begin,start|83 442 168 67 20 119
weary|a|very tired|After walking all day, the * travellers fell asleep at once.|tired,exhausted|fresh,energetic|33 63 1 3 103 31
drag|v|pull something heavy along the ground|They had to * the heavy boat up the beach.|pull,haul,tow|push|14 291 81 109 23 9
sturdy|a|strong and not easily broken|The * table held all the heavy books.|strong,solid|flimsy,weak|118 105 116 75 100 102 115
precious|a|worth a lot, or loved very much|The museum keeps its most * jewels behind thick glass.|valuable,priceless|worthless|100 110 118 18 62 102
fling|v|throw hard and without care|He used to * his coat on the floor when he came home.|throw,hurl,toss|catch|45 95 64 109 78 72
crush|v|press something until it breaks or goes flat|Do not * the eggs by putting the potatoes on top.|squash,squeeze||101 74 44 98 117 157
ripe|a|ready to be picked and eaten|The * peach was soft and sweet.|ready,mature|unripe|93 25 110 59 103 39
appear|v|come into sight|The first stars * just after sunset.|emerge,arrive|vanish,disappear|49 95 291 6 72 19
lively|a|full of energy|The * dance made everyone clap.|energetic,active|dull,lifeless|104 61 33 0 105 118
enormous|a|very, very big|The whale was *, longer than two buses.|huge,gigantic,massive|tiny,minute|73 13 105 22 102 40 5 70 162
visible|a|able to be seen|On a clear night, thousands of stars are *.|clear,noticeable|invisible,hidden|61 115 48 40 62 36 102
spare|a|extra, not needed at the moment|Keep a * key somewhere safe in case you lose yours.|extra,additional||2 58 1 76 77 51
destroy|v|damage something so badly that it cannot be used|A strong wave can * a sandcastle in seconds.|wreck,ruin,demolish|create,build|119 87 95 55 23 34
puzzled|a|not able to understand something|She had a * look on her face when the clock struck thirteen.|confused,baffled|certain|86 114 33 68 13 2
brilliant|a|very bright, or very clever|A * light flashed from the lighthouse.|dazzling,gleaming|dim,dull|115 105 33 25 58 51 103 35
generous|a|happy to give and share|Our * neighbour gave us a whole basket of plums.|kind,giving|mean,selfish|16 33 86 100 40 39
mix|v|put different things together|First, * the flour and butter in a bowl.|blend,combine,stir|separate|101 96 119 81 45 82
fortune|n|a very large amount of money|The merchant made a * by selling silk.|wealth,riches||243 289 106 80 43 145
create|v|make something new|The class will * a giant mural for the hall.|make,produce,invent|destroy|7 11 101 52 81 117
offer|v|say that you will give or do something|It was kind of her to * me half of her sandwich.|give,volunteer|refuse|49 404 226 442 181 119
sensible|a|showing good judgement|Wearing a coat in the snow is a * idea.|wise,practical|foolish,silly|116 63 31 92 29 76
deserted|a|with nobody there|At midnight the streets were *.|empty,abandoned|crowded,busy|73 105 39 2 25 108
honest|a|telling the truth|The * girl handed in the purse she had found.|truthful,sincere|dishonest,lying|92 5 104 50 68 33
reward|n|something given for doing well or helping|There is a * for anyone who finds the missing parrot.|prize,award|punishment|317 43 80 65 243 106 280
admire|v|think that someone or something is very good|Visitors stop to * the roses in our garden.|respect,value|despise|53 157 366 79 82 10
polite|a|having good manners|A * boy held the door open for everyone.|courteous,respectful|rude,impolite|0 114 61 86 100 29
encourage|v|give someone hope or confidence|The crowd cheered to * the last runner.|support,urge|discourage|261 128 15 98 78 6
cunning|a|clever at tricking others|The * fox pretended to be asleep.|sly,crafty|honest|115 33 103 59 77 110
fierce|a|violent and frightening|A * dragon guarded the gate.|ferocious,savage|gentle,tame|68 62 108 0 56 100
stubborn|a|refusing to change your mind|The * donkey would not move one step.|obstinate|obedient,flexible|22 93 58 29 68 63 48
dislike|v|not like|I * the taste of olives.|hate,detest|like,enjoy|82 112 157 128 67 425
permit|v|let someone do something|The museum does not * photographs.|allow,let|forbid,ban|98 404 44 168 72 84
border|n|the line between two countries|A guard checked our passports at the *.|boundary,edge|centre|211 113 90 280 71 65
glance|v|take a very quick look|I saw him * at the clock every few seconds.|peek,glimpse|stare,gaze|117 119 82 359 79 442
capture|v|catch and keep hold of|The explorers hoped to * the butterfly in a net and then let it go.|catch,seize|release,free|11 72 117 94 12 99
remove|v|take something away|Please * your muddy boots at the door.|withdraw,extract|add,insert|95 45 53 78 14 19
adore|v|love very much|My little sisters * their new puppy.|love,worship|hate,loathe|261 81 96 117 457 74 47 14
wander|v|walk about with no special aim|We like to * through the woods, going wherever the path leads.|roam,ramble,stroll||111 82 53 64 27 97
shallow|a|not deep|Small children paddled in the * end of the pool.||deep|24 22 77 54 13 104
forgive|v|stop being angry with someone who has done wrong|I will * you if you say sorry.|pardon,excuse||34 99 38 52 95 97
danger|n|the chance that you may be hurt|The red flag warns swimmers of *.|risk,peril|safety|243 90 43 289 17 137
prepare|v|get ready|The cooks * lunch for two hundred children.|ready,arrange||157 26 168 6 101 111
errand|n|a short trip to do a small job|Dad sent me on an * to buy milk.|task,chore||345 367 230 196 343 208
journey|n|a trip from one place to another|The * to Scotland took eight hours by train.|trip,voyage||235 113 317 43 80 211
crowded|a|full of people|The beach was * on the hottest day of the year.|packed,full|deserted,empty|2 48 115 61 75 100
narrow|a|not very wide|Only one person at a time could cross the * bridge.|thin,slim|wide,broad|62 58 114 16 107 51
linger|v|stay somewhere longer than you need to|The smell of toast seemed to * in the kitchen all morning.|stay,remain|leave|53 78 81 84 67 359
search|v|look carefully for something|We had to * the whole house for the lost ring.|hunt,seek||12 60 74 72 111 89
tremble|v|shake because you are cold or afraid|The leaves * in the wind.|shake,shiver,quiver||89 82 74 359 111 11
imagine|v|make a picture in your mind|Close your eyes and * a purple beach.|picture,visualise||52 85 15 9 10 261
vanish|v|go out of sight suddenly|The magician made the rabbit * in a puff of smoke.|disappear|appear|46 79 78 66 23 49
decide|v|make up your mind|I cannot * between the red hat and the blue one.|choose,settle||119 337 11 55 6 112
familiar|a|well known to you|I was glad to see a * face on my first day.|known,recognisable|unfamiliar,strange|31 3 54 104 35 76
refuse|v|say no to something|The cat will * to eat anything except fish.|decline,reject|accept,agree|157 269 306 44 20 49
ancient|a|very old, from long ago|The * temple was built two thousand years ago.|old,aged|modern,new|107 118 33 39 3 63 57
peculiar|a|strange and not usual|There was a * smell coming from the old cupboard.|odd,strange,curious|normal,ordinary|63 107 73 56 28 104 31
bitter|a|having a sharp, unpleasant taste|Dark chocolate tastes * if it has no sugar.|sharp,sour|sweet|5 61 36 107 22 86
grateful|a|feeling thankful|We were * for hot soup after the long walk.|thankful,appreciative|ungrateful|57 116 40 16 0 108
mistake|n|something done wrongly|I made one * in my spelling homework.|error,slip||43 196 317 332 145 4
clumsy|a|often dropping things or bumping into them|The * waiter dropped three plates in one evening.|awkward,ungainly|graceful,nimble|61 36 86 118 59 5
selfish|a|thinking only about yourself|It was * of him to eat all the strawberries.|greedy,mean|generous,unselfish|56 58 86 25 50 92
escape|v|get away from a place or danger|The hamster managed to * from its cage again.|flee||20 89 52 27 64 44
dull|a|not bright or not interesting|The sky was * and grey all day.|dreary,drab|bright,interesting|57 77 16 105 75 86
hurry|v|move or do something quickly|You must * or you will miss the bus.|rush,hasten|dawdle,delay|67 9 12 425 99 83
praise|v|say that someone has done well|Teachers * pupils who help each other.|compliment,applaud|criticise|94 99 87 79 11 67
feast|n|a very large, special meal|There was a great * after the wedding.|banquet||43 80 243 106 211 334
steep|a|going up or down very sharply|We had to stop for breath on the * hill.|sheer|gradual,gentle|33 13 73 54 92 22 25
comfortable|a|pleasant to sit in, wear or use|This armchair is so * that I might fall asleep.|cosy,snug|uncomfortable|58 50 77 25 30 70
rapid|a|very fast|The train made * progress along the straight track.|fast,quick,swift|slow,sluggish|51 16 108 18 61 68
abandon|v|leave behind and not come back|The sailors had to * the sinking ship.|desert,leave|keep|340 119 46 84 128 14 60
delighted|a|very pleased|Grandma was * with her surprise party.|thrilled,overjoyed|disappointed,displeased|76 116 61 40 108 86
pretend|v|act as if something is true when it is not|Let us * that this box is a spaceship.|imagine||81 261 72 94 67 442
wealthy|a|having a lot of money|A * merchant built that grand house.|rich,prosperous|poor,penniless|248 276 462 304 412 358
soothe|v|make someone calmer or make a pain less|A cool flannel will * your sunburn.|calm,comfort,ease|irritate|449 240 171 258 130 209
remarkable|a|unusual enough to be noticed|It is * that nobody was hurt when the roof fell in.|extraordinary,amazing|ordinary|466 161 281 369 423 190
lack|n|not having enough of something|The plants died from a * of water.|shortage,absence|abundance|379 435 279 292 131 221
damage|v|harm something so that it is less good|Too much sun can * your eyes.|harm,spoil|repair|442 238 340 439 225 391
unite|v|join together|The two tribes decided to * against their enemy.|join,combine|divide,separate|382 224 541 330 371 198
thaw|v|change from ice into water|The snowman will * when the sun comes out.|melt,defrost|freeze|330 302 125 371 730 209
fortunate|a|lucky|We were * that the rain stopped just in time.|lucky,blessed|unfortunate,unlucky|301 249 166 271 241 392
avoid|v|keep away from|We took the back lanes to * the traffic.|dodge,evade|face,seek|37 117 168 97 34 226
idle|a|doing nothing, or lazy|The machines stood * while the workers were on holiday.|inactive,lazy|busy,active|454 195 140 136 408 347
sparkle|v|shine with tiny flashes of light|Frost made the grass *.|glitter,twinkle||264 382 419 298 302 139
glimpse|n|a quick look that lasts only a moment|I caught a * of a kingfisher before it flew away.|peek,sight||332 263 242 123 441 201
pester|v|annoy someone by asking again and again|Please do not * the farmer while she is working.|bother,badger||449 142 387 206 444 178
hesitate|v|stop for a moment because you are not sure|Do not * to ask if you need help.|pause,waver||134 270 458 274 174 293
merge|v|join together to make one|The two streams * just below the bridge.|join,combine,blend|separate|348 206 339 178 421 461
cling|v|hold on tightly|Baby monkeys * to their mothers.|grip,hold|release|226 99 254 225 191 410
neat|a|tidy and carefully arranged|She folded her clothes into a * pile.|tidy,orderly|messy,untidy|361 385 257 346 246 216
blizzard|n|a heavy snowstorm with strong wind|The * buried the cars in snow.|snowstorm||90 441 145 17 159 332
vain|a|too proud of how you look|The * prince owned forty mirrors.|conceited,proud|modest|149 498 666 462 234 305
scatter|v|throw or drop things over a wide area|We * seeds on the ground for the birds.|sprinkle,strew|gather,collect|464 373 336 283 394 455
extraordinary|a|very unusual or surprising|She has an * memory and never forgets a face.|remarkable,amazing|ordinary,normal|398 162 189 129 219 166 472 381
observe|v|watch carefully|We sat in the hide to * the ducks.|watch,study|ignore|436 470 401 132 393 142
remain|v|stay|Please * in your seats until the bus stops.|stay,linger|leave,depart|380 456 294 376 455 264
thrifty|a|careful with money|My * aunt saves every scrap of wrapping paper.|economical,frugal|wasteful,extravagant|550 248 589 498 477 414
suspect|v|think that something is probably true|I * that the dog ate my sandwich.|believe,guess||126 424 400 362 336 749
companion|n|someone who spends time with you|The old dog was her * for fifteen years.|friend,partner|enemy|4 159 106 280 235 113
disaster|n|a terrible event that causes harm|The earthquake was a * for the whole city.|catastrophe,calamity|triumph|280 317 145 441 332 435 289
prey|n|an animal that is hunted by another|The hawk swooped down on its *.|quarry,victim|predator|343 322 279 326 170 253
improve|v|get better or make better|Your handwriting will * with practice.|better,enhance|worsen|163 421 458 428 293 478
sufficient|a|as much as you need|We have * food for six people.|enough,adequate|insufficient|165 452 369 200 138 152
mysterious|a|strange and hard to explain|A * parcel arrived with no name on it.|puzzling,secret|obvious|300 463 195 220 190 408
flee|v|run away from danger|The deer will * if they hear us.|escape,run|remain|360 269 135 436 148 440
swift|a|very quick|The * horse won by three lengths.|fast,rapid,speedy|slow|369 248 452 434 350 438
transparent|a|clear enough to see through|The jellyfish was almost *.|clear,glassy|opaque|143 138 433 161 275 152
crafty|a|clever in a sly way|The * crow dropped stones into the jug to reach the water.|cunning,sly|honest|162 321 311 175 241 378 184
rejoice|v|feel or show great happiness|The whole town came out to * at the good news.|celebrate|mourn|210 250 464 431 160 295
harsh|a|rough, severe or unkind|The Arctic has a * climate.|severe,cruel|gentle,mild|463 216 257 392 323 273
beckon|v|call someone closer by moving your hand|I saw her * to me from across the road.|signal,gesture||128 72 37 14 83 404
wail|v|cry loudly because you are sad|The baby began to * when the music stopped.|howl,sob|laugh|541 745 888 209 198 324
dusk|n|the time just before night when it is getting dark|Bats come out to hunt at *.|twilight,nightfall|dawn|379 145 211 453 435 441
provide|v|give something that is needed|The school will * paint and brushes.|supply,give|withhold|298 428 380 130 250 402
solitary|a|all alone|A * tree stood in the middle of the field.|single,lone||466 452 361 369 350 266 462
annual|a|happening once a year|The village holds its * flower show in June.|yearly||368 285 312 389 467 259
glide|v|move smoothly and quietly|Swans * across the lake.|slide,float||293 396 124 274 440 436
obstacle|n|something that blocks your way|The fallen tree was an * on the path.|barrier,hurdle|help|230 367 411 208 253 343
vital|a|extremely important|Water is * for all living things.|essential,necessary,crucial|unimportant|153 525 234 217 589 370
instant|a|happening at once|The medicine gave * relief.|immediate,prompt|delayed|300 249 172 450 150 465
spiteful|a|wanting to hurt or upset someone|It was * to tell everyone her secret.|nasty,malicious|kind|346 122 452 278 152 350
clatter|v|make a loud, rattling noise|I heard the pans * on to the kitchen floor.|rattle,crash||128 47 261 151 439 442
tame|a|not wild, and used to people|The * robin fed from my hand.|domesticated,gentle|wild|525 200 149 138 120 161 275
rival|n|someone who competes with you|The two bakers had been * shopkeepers for years.|competitor,opponent|partner|335 310 180 208 355 411
sprint|v|run very fast for a short distance|You will have to * to catch that bus.|dash,race||258 380 315 247 470 407
jagged|a|having sharp, uneven edges|The * rocks tore a hole in the boat.|spiky,ragged|smooth|311 472 267 190 365 129
luxury|n|something expensive that you enjoy but do not need|A hot bath was a * after the camping trip.|treat,extravagance|necessity|242 213 355 326 147 471
mimic|v|copy someone's voice or movements to be funny|He can * our bus driver perfectly.|imitate,copy||206 187 212 239 461 132
determined|a|sure that you will do something, however hard|She was * to reach the top, even in the rain.|resolute,persistent||429 127 241 408 349 255
possess|v|own or have|The old wizard did not * a single book.|own,have|lack|142 240 295 464 476 204
quest|n|a long search for something important|The knights set out on a * for the golden cup.|search,mission||170 319 279 213 326 437
neglect|v|not look after properly|If you * the plants, they will die.|ignore,forget|care,tend|160 436 265 288 133 176
famine|n|a time when there is not enough food for people|The * began when the crops failed for three years.|starvation,hunger|plenty|145 280 435 332 297 199
swarm|n|a large group of insects flying together|A * of bees settled on the gatepost.|cloud,horde||469 383 475 287 335 413
cheat|v|break the rules to win|It is not fair to * at cards.|trick,swindle||442 363 151 353 269 89
tempt|v|try to make someone want something|Can I * you with a slice of lemon cake?|attract,entice||126 424 214 252 121 541
investigate|v|try to find out the truth about something|Detectives came to * the robbery.|explore,examine||420 308 406 293 428 439
brisk|a|quick and full of energy|They went for a * walk to keep warm.|quick,energetic|slow,leisurely|416 154 378 368 255 175
summon|v|order someone to come|The king rang a bell to * his servants.|call|dismiss|407 380 258 244 455 386
offend|v|hurt someone's feelings|I did not mean to * you with my joke.|insult,upset|please|239 387 376 407 174 204
haul|v|pull with a lot of effort|The fishermen * in their heavy nets.|drag,pull,heave|push|178 238 372 133 439 308
radiant|a|shining brightly|The bride had a * smile.|glowing,beaming|dull|232 385 143 257 281 122 193
elderly|a|old, when talking about people|The * man told us about his childhood.|old,aged|young,youthful|347 381 473 467 365 271 463
permanent|a|lasting for ever|Do not use a * pen on the whiteboard.|lasting,everlasting|temporary|220 251 346 122 385 405
doze|v|sleep lightly for a short time|Grandpa likes to * by the fire after lunch.|nap,snooze||401 270 151 442 269 372
vivid|a|very bright and clear|She painted the parrot in * colours.|bright,intense|dull,faded|278 138 902 704 477 666
slender|a|thin in a graceful way|The giraffe reached up with its * neck.|slim,thin|thick,plump|152 167 161 233 169 462
complain|v|say that you are unhappy about something|The guests began to * about the cold soup.|grumble,moan|praise|215 442 191 205 207 163
meek|a|quiet, gentle and never arguing|He was so * that he never complained.|humble,mild|bossy|228 399 150 219 472 300
ancestor|n|a relative who lived long ago|My * came to this country two hundred years ago.|forefather|descendant|65 90 80 388 332 137
whimper|v|make small, weak crying sounds|The puppy began to * when we left the room.|whine,cry||745 577 667 382 126 144
thrive|v|grow strong and healthy|Cactus plants * in dry places.|flourish,prosper|wither,fail|209 185 486 691 443 294
grief|n|very deep sadness|The whole kingdom felt * when the old queen died.|sorrow,sadness|joy,happiness|334 297 322 471 292 213
stifling|a|so hot that it is hard to breathe|It was * inside the crowded tent.|suffocating,airless|airy,fresh|149 434 266 278 167 466
flaw|n|a small fault|There is a * in this glass, so it cost less.|fault,defect||145 334 332 280 426 146
interrupt|v|stop someone while they are speaking or working|Try not to * when someone else is talking.|disturb|continue|148 387 448 352 293 406
serious|a|not joking, or very bad|The nurse had a * look on her face.|solemn,grave|funny,trivial|276 282 462 266 190 361
request|v|ask politely for something|You may * a different seat if you cannot see.|ask||139 461 339 299 240 419
conquer|v|defeat and take control of|The Romans tried to * many lands.|defeat,overcome,beat|surrender|306 353 151 225 427 194
plead|v|ask in a serious, begging way|I heard him * for one more chance.|beg,implore|demand|186 428 449 352 403 456
dissolve|v|mix into a liquid until it cannot be seen|Sugar will * in hot tea.|melt||404 353 270 421 396 458
outcome|n|the way something ends|Nobody could guess the * of the match.|result,conclusion|cause|147 355 253 173 471 221
trickle|v|flow slowly in a thin stream|Rain began to * down my neck.|dribble,drip|gush,pour|224 718 888 197 330 302
shatter|v|break suddenly into many pieces|The glass will * if you drop it.|smash,splinter||252 315 132 265 240 224
burrow|n|a hole in the ground where an animal lives|The rabbit shot down its * when it saw the dog.|tunnel,den||145 90 159 137 332 146
hurl|v|throw with great force|Giants * rocks at each other in that old legend.|throw,fling,pitch||348 183 448 401 428 360
mischief|n|playful bad behaviour|The kittens are always getting into *.|naughtiness||471 242 343 221 164 292
starve|v|suffer or die because there is no food|Without grass, the ponies would *.|go hungry|feed|406 174 455 155 283 318 294 262 324
crumble|v|break into tiny pieces|This biscuit will * if you squeeze it.|disintegrate,crush||291 337 363 306 293 418
loyal|a|always supporting your friends|The * dog waited for its master every evening.|faithful,devoted|disloyal|281 472 172 277 408 415
vacant|a|empty and not being used|The house next door has been * for a year.|empty,unoccupied|occupied,full|929 152 167 358 704 165
restore|v|make something old look new again|Experts will * the damaged painting.|repair,renew||431 240 400 206 387 171
intelligent|a|good at learning and understanding|Dolphins are * animals.|clever,bright,brainy|stupid|385 227 217 189 311 454 357 300 392
plentiful|a|more than enough|Blackberries are * in this lane in September.|abundant,ample|scarce|277 267 257 195 282 233
nuisance|n|someone or something annoying|The wasps were a * at our picnic.|pest,bother|help|319 177 326 213 173 322
secure|a|safe and firmly fixed|Check that the ladder is * before you climb it.|safe,firm,fastened|unsafe,loose|246 266 272 385 477 193
demand|v|ask for something very firmly|The angry customers began to * their money back.|insist,require||359 181 458 459 151 377
threaten|v|say that you will hurt someone or do something bad|The giant used to * the villagers.|menace,bully||338 541 447 400 577 264
flourish|v|grow well and be healthy|Tomatoes * in a warm greenhouse.|thrive,prosper|wither|427 223 401 421 444 340
amuse|v|make someone smile or laugh|The clown did his best to * the children.|entertain,cheer|bore|72 117 363 47 84 53
stern|a|strict and serious|The * librarian put a finger to her lips.|strict,severe|lenient,kind|405 266 346 370 153 434
graceful|a|moving in a smooth, beautiful way|The * dancer seemed to float.|elegant,agile|clumsy,awkward|260 175 195 216 365 249
collapse|v|fall down suddenly|The tent began to * in the strong wind.|topple,crumple||404 157 377 306 418 151
oath|n|a very serious promise|The knight swore an * to serve the queen.|promise,vow,pledge||411 367 343 164 253 208
whirl|v|turn round and round very fast|Snowflakes * past the window.|spin,twirl||126 224 451 538 182 144
scarce|a|not enough, so hard to find|Water is * in the desert.|rare,sparse|plentiful,abundant|234 266 405 433 361 169
reluctant|a|not wanting to do something|He was * to leave his warm bed.|unwilling,hesitant|eager,willing|369 277 188 149 346 311
tangled|a|twisted together in an untidy way|It took an hour to comb her * hair.|knotted,twisted|smooth|222 305 414 412 304 452
breeze|n|a gentle wind|A light * made the curtains flutter.|wind,draught|gale|284 88 71 332 196 17
peer|v|look closely because it is hard to see|He had to * through the dusty window.|squint,peep||274 299 329 174 142 444
mighty|a|very strong and powerful|With one * blow, the blacksmith bent the iron.|powerful,strong|weak,feeble|454 271 408 246 166 320
despise|v|hate and have no respect for|I * bullies.|hate,scorn,loathe|admire,respect|404 439 270 168 254 306
inspect|v|look at very carefully to check|The captain came to * every cabin.|examine,check||387 436 187 444 439 133
shrivel|v|become smaller, dry and wrinkled|Grapes * in the sun and turn into raisins.|wither,shrink|swell|204 244 121 144 298 258
eerie|a|strange and frightening|An * howl came from the empty castle.|spooky,creepy||129 389 162 256 398 166 472 365
harbour|n|a safe place where boats can stay|Fishing boats return to the * at sunset.|port,dock||435 179 471 345 290 292
caution|n|great care to avoid danger|Cross the icy bridge with *.|care,wariness|carelessness,recklessness|71 453 201 388 4 65 137 332
sacrifice|v|give up something important to help others|Parents often * their sleep for a new baby.|surrender|keep|336 210 393 424 314 283
venture|v|go somewhere that might be dangerous|Few people * into the cave alone.|dare||302 953 333 577 231 158
quaint|a|pretty in an old-fashioned way|We had tea in a * little shop with crooked windows.|charming|modern|267 446 272 188 433 232
urge|v|try hard to persuade someone|I * you to try the soup, because it is delicious.|encourage,press|discourage|394 324 126 171 158 209
tremendous|a|very great or very large|There was a * bang and the lights went out.|enormous,huge|tiny|438 153 305 304 227 234
feeble|a|very weak|The kitten gave a * mew.|weak,frail|strong,powerful|378 327 271 408 273 154
rescue|v|save from danger|The lifeboat crew went out to * the sailors.|save,free|abandon|294 302 387 204 171 132
prompt|a|done quickly and without waiting|Thank you for your * reply.|punctual,immediate|late,slow|450 350 217 452 320 150 364
surrender|v|stop fighting and admit that you have lost|The army had no food left and had to *.|yield,submit|resist|158 455 240 371 354 374
ordeal|n|a very difficult and unpleasant experience|Crossing the desert was a terrible *.|trial,nightmare||307 147 180 164 263 319 322
dawdle|v|walk or do something too slowly|If you * on the way to school, you will be late.|dally,loiter|hurry,rush|363 340 427 151 124 229
charming|a|very pleasant and attractive|They live in a * cottage with roses round the door.|delightful,pleasing|unpleasant|378 316 154 416 312 184
immense|a|extremely large|An * iceberg blocked the ship's way.|huge,vast,colossal|tiny,minute|381 472 219 241 454 129
motionless|a|not moving at all|The heron stood * at the edge of the pond.|still,frozen|moving|246 271 300 260 328 156
seize|v|take hold of suddenly and with force|The pirates planned to * the ship.|grab,snatch,capture|release|373 362 144 461 265 380
aware|a|knowing about something|Are you * that your shoelace is undone?|conscious,informed|unaware|184 175 154 416 429 378
grim|a|serious, unpleasant and worrying|The doctor brought * news.|bleak,harsh|cheerful|301 193 350 228 249 166 365 472
boast|v|talk too proudly about yourself|It is annoying when people * about winning.|brag||270 37 425 112 366 442
transform|v|change completely|A coat of paint will * this gloomy room.|change,alter||424 318 330 198 185 302
legend|n|a very old story that may not be true|There is a * about a giant asleep under this hill.|myth,tale||326 123 379 242 435 297
smother|v|cover completely so that air cannot get in|The cook used a lid to * the flames.|choke,suffocate||295 400 197 294 252 198 330
prowl|v|move around quietly while hunting|Foxes * around the bins at night.|creep,sneak||160 339 258 464 449 206
rural|a|to do with the countryside|They moved from the city to a * village.|country|urban|346 152 232 356 222 227
numb|a|not able to feel anything|My fingers were * after making snowballs.|frozen,deadened|sensitive|300 364 136 342 446 166
wither|v|dry up and die|Without rain, the crops will *.|shrivel,wilt|flourish,thrive|460 224 209 577 691 315
chatter|v|talk quickly about things that do not matter much|The girls * all the way to school.|natter,gossip||440 442 229 34 119 215
drift|v|be carried slowly along by water or air|Leaves * down the river in autumn.|float,glide||207 215 458 309 340 239
hostile|a|unfriendly and ready to fight|The explorers met a * crowd.|unfriendly,aggressive|friendly,welcoming|228 249 347 342 395 216
sensitive|a|easily hurt or upset|He is * about his big ears, so do not tease him.|delicate|insensitive|462 346 169 161 473 405
foreign|a|from another country|She collects * stamps from all over the world.|overseas|native|172 349 465 398 260 166
invade|v|enter a country with an army|The Vikings came to * the land.|attack,raid||372 288 309 406 428 236
vast|a|extremely wide or large|Camels crossed the * desert.|huge,immense|tiny|305 414 347 192 616 370 200
thorough|a|done with great care so that nothing is missed|The police made a * search of the house.|careful,complete|careless|350 120 305 200 452 203
original|a|the first or earliest|The * castle was made of wood, but this one is stone.|first,earliest|copied|328 220 450 233 190 361
supple|a|bending easily|Gymnasts need * bodies.|flexible,bendy|stiff,rigid|200 217 165 266 358 192
muddle|n|a confused and untidy state|I got into a * and put salt in the tea.|mess,jumble||322 177 379 123 310 471
cure|n|something that makes an illness go away|Doctors are looking for a * for the common cold.|remedy,treatment||113 65 332 211 441 242
peaceful|a|quiet and calm|It was * by the lake at sunrise.|calm,tranquil|noisy,violent|190 232 346 272 266 399
ragged|a|old and torn|The scarecrow wore a * coat.|tattered,torn|smart|232 385 188 233 267 423
struggle|v|try hard to do something difficult|Snails * to climb the wet glass.|strive,battle||302 218 250 158 245 252
disguise|n|clothes that hide who you are|Nobody knew the prince in his * as a beggar.|costume,mask||235 334 201 243 345 297
bleak|a|cold, empty and gloomy|Nothing grew on the * moor.|dreary,desolate|cheerful,sunny|429 349 175 154 416 259
trek|n|a long, hard walk|It was a three-day * through the jungle.|hike,expedition||785 475 644 680 469 823
summit|n|the highest point of a mountain|The climbers planted a flag at the *.|peak,top|base,foot|383 413 335 397 437 307
imitate|v|copy the way someone does something|Parrots can * human voices.|copy,mimic||151 293 478 448 420 352
challenge|n|something hard that takes real effort|Climbing the wall was a real *.|trial,difficulty||145 180 355 146 71 280 284 106
expert|n|someone who knows a great deal about a subject|Ask an * before you eat a wild mushroom.|specialist,authority|beginner,novice|230 196 208 345 343 164
accept|v|say yes to something you are offered|I would like to * your kind invitation.|take,receive|refuse,reject|53 306 215 168 19 157
jumble|n|an untidy mixture of things|My drawer is a * of socks and pencils.|muddle,mess|order|322 123 379 435 179 199
grumble|v|complain in a quiet, cross way|People * when the buses are late.|moan,complain||439 163 223 288 207 377
stagger|v|walk as if you are about to fall|The dizzy boy began to * across the grass.|stumble,sway||400 424 470 224 250 155
prosper|v|do well and become successful|The new bakery began to * after the bus stop moved outside it.|succeed,thrive,flourish|fail|130 314 139 419 176 461
hoard|v|store away a secret supply|Dragons are said to * gold.|stockpile,save|spend|293 449 318 238 439 288 134 329
fury|n|very great anger|The giant roared with *.|rage,anger|calmness|471 334 426 292 332 441
ruin|v|spoil or destroy completely|Rain could * our picnic.|spoil,destroy,wreck||424 302 130 240 456 204
obey|v|do what you are told|Soldiers must * orders.|follow|disobey|431 308 393 212 204 206
merry|a|happy and cheerful|We heard * laughter coming from the party.|jolly,joyful|sad,miserable|266 259 357 166 228 365 323 246
dense|a|thick and hard to see through or move through|We could not see the road through the * fog.|thick,solid|sparse,thin|416 154 395 467 175 271
startle|v|make someone jump with surprise|Do not * the horse by shouting.|alarm,surprise|calm|244 218 443 214 198 470
voyage|n|a long journey by sea|The * to America took six weeks.|journey,crossing||287 469 680 939 413 180
tedious|a|long and boring|Sorting the buttons was a * job.|dull,boring,dreary|exciting,interesting|127 216 477 462 234 276 422 227 161
witty|a|funny in a clever way|His * speech made the guests laugh.|amusing,clever|dull|654 477 266 519 434 666 248 138
compete|v|try to win against others|Six teams will * for the silver cup.|contend,vie|cooperate|163 47 377 45 34 353
scent|n|a pleasant smell|The * of lavender filled the garden.|perfume,fragrance||287 319 180 310 313 326
loathe|v|hate very much|I * the smell of boiled cabbage.|hate,detest,despise|love,adore|174 339 176 360 373 225
injure|v|hurt|You could * your back if you lift that alone.|hurt,wound,harm|heal|133 270 406 178 403 174
peril|n|great danger|The climbers were in * when the rope snapped.|danger,risk|safety|471 355 313 177 319 307
numerous|a|very many|There are * paths through the forest, so take a map.|many,countless|few|361 233 358 122 246 446 423
bare|a|not covered by anything|The trees are * in winter.|naked,uncovered|covered|467 162 259 184 325 389
remedy|n|something that cures an illness or a problem|Honey and lemon is an old * for a sore throat.|cure,medicine||253 147 319 170 287 437
scramble|v|climb quickly, using your hands|We had to * up the rocks before the tide came in.|clamber,climb||464 374 155 264 206 461
terrify|v|frighten very much|Thunder used to * our old dog.|frighten,scare,petrify|reassure|749 125 386 953 338 486
dim|a|not bright|It is bad to read in such * light.|faint,gloomy|bright|378 347 381 368 463 255
cluster|n|a small group close together|A * of mushrooms grew under the oak.|bunch,group||106 17 211 88 137 441
stroll|v|walk slowly for pleasure|On summer evenings we * along the beach.|wander,amble|rush|252 455 240 298 245 198 386
quantity|n|an amount of something|The recipe needs a large * of butter.|amount,number|quality|221 310 213 343 147 367
obvious|a|very easy to see or understand|It was * from the crumbs that he had eaten the cake.|clear,plain|unclear,hidden|311 219 233 246 257 423
flimsy|a|thin and easily broken or torn|The * paper bag split and the apples rolled away.|weak,fragile|sturdy,strong|395 127 323 260 415 228
monarch|n|a king or queen|The * waved from the palace balcony.|ruler,sovereign|subject|292 177 147 199 319 411
hasty|a|done too quickly|A * decision is often a bad one.|hurried,rushed|slow,careful|415 136 434 364 273 150 463 271 260
swoop|v|fly quickly down through the air|We watched the owl * on a mouse.|dive,plunge||210 262 268 380 447 315
alert|a|wide awake and paying attention|The * guard heard a twig snap.|watchful,attentive|drowsy,inattentive|370 356 301 429 467 416 154 378 255
panic|n|sudden fear that stops you thinking clearly|There was * when the lights went out.|alarm,terror|calm|164 263 177 147 411 123
genuine|a|real and not a copy|An expert said that the painting was *.|real,authentic|fake,false|195 311 251 172 271 256 351 127
keen|a|wanting to do something very much|My brother is a * cyclist who rides every day.|eager,enthusiastic|reluctant|395 463 190 127 273 347
invent|v|think of and make something completely new|She hopes to * a robot that tidies bedrooms.|create,devise,design||293 406 299 186 456 296
tackle|v|try to deal with something difficult|She sat down to * her homework.|attempt,face|avoid|430 419 252 182 302 749
roam|v|walk about freely|Deer * through the park.|wander,ramble||478 302 362 336 121 464
courage|n|the strength to do something frightening|It takes * to say sorry first.|bravery,nerve|cowardice|196 453 426 43 80 179
vibrate|v|shake very quickly with small movements|My phone began to * in my pocket.|shake,quiver||447 460 324 953 283 424
dawn|n|the time when the sun comes up|The birds begin to sing at *.|sunrise,daybreak|dusk,sunset|242 297 345 317 211 137
sorrow|n|great sadness|He was full of * when his best friend moved away.|sadness,grief|joy|390 177 307 437 397 313
sway|v|move slowly from side to side|Tall trees * in the wind.|swing,rock||214 302 264 362 125 245
bellow|v|shout in a deep, loud voice|We heard the farmer * at the runaway bull.|roar,shout|whisper|124 181 94 89 238 391
wilt|v|become soft and bend over from lack of water|The flowers began to * in the heat.|droop,sag|bloom|315 443 837 486 333 742
predict|v|say what will happen in the future|Nobody can * exactly when the volcano will erupt.|forecast,foretell||264 178 419 142 132 456
creak|v|make a high, scraping sound|The old stairs * when you step on them.|squeak,groan||377 226 135 359 207 360
thrust|v|push hard and suddenly|She had to * her hand deep into the sack to find the ring.|push,shove|pull|198 811 182 380 121 214
magnificent|a|extremely beautiful and impressive|The palace had a * golden staircase.|splendid,glorious,grand|modest,ordinary|385 281 357 220 150 364
opponent|n|someone you play or fight against|She shook hands with her * after the chess match.|rival|ally,partner|326 147 213 221 173 164
steady|a|firm and not shaking|Keep the camera * while you take the picture.|stable,firm|wobbly,unsteady|149 275 122 193 477 248
enemy|n|someone who hates you or fights against you|The soldiers hid until the * had gone.|foe,rival|friend,ally|146 211 441 159 235 453
ravenous|a|extremely hungry|After swimming all morning we were *.|starving,famished|full|361 233 423 266 364 281
frequent|a|happening often|There are * buses into town, so you never wait long.|regular,repeated|rare,infrequent|156 395 328 127 216 392
intend|v|plan to do something|I * to finish this book by Friday.|plan,mean||478 352 456 288 186 187
drowsy|a|sleepy|The warm room made everyone feel *.|sleepy,tired|alert,wakeful|463 347 285 127 228 321
spacious|a|having plenty of room|Our new kitchen is so * that we can all sit in it.|roomy,large|cramped|433 227 356 246 153 161
humble|a|not thinking that you are better than others|The champion was * and thanked everyone who had helped.|modest|proud,arrogant|166 266 385 300 323 316 260 257
launch|v|send a boat or rocket on its way|They will * the rocket at midnight.|start,release|land|374 261 151 141 420 236 134 309 403
convince|v|make someone believe something|I tried to * Dad that we needed a second dog.|persuade,assure||474 427 404 191 306 168
tease|v|make fun of someone|Do not * your brother about his haircut.|taunt,mock||333 781 691 294 430 262
portion|n|a part or share of something|I would like a small * of chips.|share,helping|whole|208 307 411 367 326 213
severe|a|very bad or very strict|A * storm brought down hundreds of trees.|harsh,extreme|mild,gentle|350 149 251 152 385 369 423 477
novel|a|new and unusual|She had a * idea for keeping the rain off her glasses.|new,original|old,familiar|450 233 227 136 408 237 300
valiant|a|very brave|The * knight fought three dragons.|brave,heroic|cowardly|434 412 217 510 562 414
assist|v|help|A nurse will * you if you feel dizzy.|help,aid,support|hinder|11 404 157 99 425 96
glisten|v|shine because it is wet or smooth|The leaves * after the rain.|gleam,sparkle,shimmer||377 348 293 436 352 391
reckless|a|not caring about danger|It was * to skate on such thin ice.|careless,rash|careful,cautious|272 277 356 320 193 190
squabble|v|argue about something unimportant|My cousins * over the last biscuit.|quarrel,bicker||130 224 247 460 331 382
depart|v|leave|The ferry will * at noon.|leave,go|arrive|223 306 296 226 442 474
murky|a|dark and hard to see through|Something moved in the * water of the canal.|cloudy,gloomy|clear|454 216 138 172 281 300 311 408
incredible|a|very hard to believe|He told an * story about wrestling a bear.|unbelievable,amazing|believable|472 381 320 189 219 129
budge|v|move a little|The piano was so heavy that it would not *.|move,shift||27 112 410 191 458 79
odour|n|a smell, often an unpleasant one|There was a strong * of fish in the shed.|smell,scent||230 355 221 208 390 263
considerate|a|thinking of other people's feelings|It was * of you to walk quietly past the sleeping baby.|thoughtful,kind|inconsiderate,thoughtless|465 347 327 316 162 140
sacred|a|holy and treated with great respect|Cows are * animals in the Hindu religion.|holy,blessed||281 122 152 466 246 433
unique|a|the only one of its kind|Every snowflake is *.|matchless|common|227 654 153 304 192 704
topple|v|become unsteady and fall over|If you add one more brick, the tower will *.|tumble,overturn||451 811 447 171 400 382
forbid|v|say that something must not be done|The rules * running near the pool.|ban,prohibit|allow,permit|135 191 187 377 436 215
postpone|v|decide to do something later|The rain forced them to * the match until Friday.|delay,defer||419 134 178 374 455 308
shudder|v|shake suddenly from cold, fear or disgust|The thought of eating slugs made her *.|shiver,tremble||386 283 265 314 417 298
witness|n|someone who saw something happen|The police asked the * what she had seen.|observer,bystander||603 823 595 785 939 717
resist|v|fight against, or stop yourself doing something|I could not * a second slice of cake.|oppose,withstand|surrender|314 144 139 142 402 186
display|v|put something where people can see it|The shop will * the new toys in its window.|show,exhibit|hide|205 254 360 194 440 187
chief|a|most important|The * reason for going was to see the penguins.|main,principal|minor|389 467 316 154 259 429
hint|n|a small clue|Give me a * so that I can guess the answer.|clue,tip||297 123 279 284 322 159
shimmer|v|shine with a soft, trembling light|Moonlight made the lake *.|gleam,glimmer||204 331 210 445 318 419
ideal|a|perfect for something|A flat, sandy beach is * for cricket.|perfect,suitable|unsuitable|189 392 357 316 472 446
torment|v|make someone suffer again and again|Midges * campers on summer evenings.|torture,plague|comfort|730 283 330 125 209 315
victory|n|the winning of a battle or a game|The team ran round the pitch after their *.|win,triumph|defeat,loss|413 469 397 603 914 286
majestic|a|grand and beautiful, like a king or queen|The * eagle spread its wings above the valley.|grand,regal,stately|humble|220 320 414 327 454 219 271
previous|a|coming before this one|The * owner of the bike had painted it green.|former,earlier|next,following|350 347 450 267 188 282 193 150 216
strain|v|try so hard that you hurt yourself or get tired|Do not * your eyes by reading in the dark.|overwork|relax|400 318 380 315 204 210
occur|v|happen|Earthquakes often * in Japan.|happen||428 403 202 401 239 178
blaze|n|a large, strong fire|Firefighters put out the * in an hour.|fire,inferno||90 284 43 106 71 88
absent|a|not here|Two children were * from school with colds.|away,missing|present|416 429 378 162 255 259
region|n|a part of a country or of the world|Lions live in this * of Africa.|area,district||208 335 437 230 319 307
conceal|v|hide|She tried to * the present behind her back.|hide,cover,disguise|reveal,show|359 425 442 457 420 353
greedy|a|wanting more than your fair share|The * seagull stole three chips.|grasping,selfish|generous|301 450 320 349 300 156 415 140
quiver|v|shake with tiny movements|The rabbit's nose began to *.|tremble,shake||470 456 204 210 264 407
strive|v|try very hard|Our team will * to win the cup.|struggle,try||331 315 262 155 171 374
frantic|a|wild with worry or hurry|There was a * search for the missing toddler.|desperate,hectic|calm|154 342 415 465 399 347
deliver|v|take something to the person it is for|The postman will * your parcel tomorrow.|bring,carry|collect|366 207 340 410 439 133
talent|n|a natural skill|He has a * for drawing cartoons.|gift,ability||413 335 287 475 303 307
exhausted|a|so tired that you have no energy left|After the marathon, the runners were *.|weary,drained|rested,refreshed|273 468 127 463 316 154
lazy|a|not wanting to work|The * cat slept all day.|idle,slothful|hardworking,industrious|327 347 153 260 384 273 408
soar|v|fly very high in the air|Eagles * above the mountains.|rise,fly|plummet|121 443 224 144 265 419
inhabit|v|live in a place|Penguins * the coasts of Antarctica.|occupy,populate||293 329 239 372 360 352
pounce|v|jump on something suddenly to catch it|The cat got ready to * on the ball of wool.|spring,leap||206 250 264 476 299 174
nudge|v|push gently, often with your elbow|I had to * my cousin when he began to snore.|poke,prod||261 387 135 274 478 288 421 428 456
chuckle|v|laugh quietly|His funny letters always make me *.|giggle,snigger||34 19 168 194 474 340
shabby|a|old and in poor condition|He would not throw away his * old slippers.|worn,scruffy|smart,elegant|423 266 369 233 466 477
mock|v|laugh at someone in an unkind way|It is cruel to * someone who is trying hard.|ridicule,taunt|praise|387 352 428 239 236 212
reveal|v|show something that was hidden|She pulled back the curtain to * a secret door.|show,expose,uncover|hide,conceal|374 431 443 252 132 155
hideous|a|very ugly|The * monster had green teeth.|ugly,revolting|beautiful,lovely|468 217 149 392 364 321 249 323 150
tender|a|soft and easy to chew, or gentle|The meat was so * that it fell off the bone.|soft,delicate|tough|200 143 405 412 217 120
defeat|v|beat in a game or battle|Our team hopes to * last year's winners.|beat,conquer||337 226 396 191 187 448
opportunity|n|a chance to do something|The trip gave us an * to see wild seals.|chance,opening||253 164 343 367 230 345
weird|a|very strange|There was a * green light in the sky.|strange,odd,uncanny|normal|278 434 234 153 165 305
sympathy|n|kindness towards someone who is sad or hurt|My friends showed great * when my hamster died.|compassion,pity||180 397 469 383 375 287
vague|a|not clear or exact|I have only a * memory of my first day at school.|unclear,hazy|clear,precise|278 138 152 275 422 412
jolly|a|happy and full of fun|A * song made us all smile.|merry,cheerful|gloomy|408 267 321 392 357 257
bold|a|brave and sure of yourself|A * robin hopped right into the kitchen.|daring,brave|timid,shy|285 311 385 255 467 349 368 154
pursue|v|follow in order to catch|The police began to * the stolen car.|chase,follow,hunt||393 204 218 407 470 464
celebrate|v|do something enjoyable because of a special event|We always * birthdays with a picnic.|rejoice|mourn|89 377 457 427 254 34
snatch|v|take quickly and roughly|Seagulls * sandwiches from people's hands.|grab,seize||455 407 400 155 430 214
flicker|v|shine in an unsteady way|The candle began to * in the draught.|waver,twinkle||163 168 459 396 377 309
ignore|v|take no notice of|It is hard to * a ringing telephone.|disregard,overlook|notice|458 187 329 296 270 420
treacherous|a|very dangerous, or not to be trusted|Ice made the mountain path *.|dangerous,disloyal|safe,loyal|193 902 433 149 370 350
remote|a|far away from other places|They live on a * island with only sheep for company.|isolated,distant|nearby|233 466 227 167 203 350
sulk|v|be silent and bad-tempered because you are cross|There is no need to * just because you lost.|mope||336 125 382 371 333 244
attract|v|make someone or something come closer|Bright flowers * bees.|draw,tempt,lure|repel|20 337 38 340 9 229
gale|n|a very strong wind|The * blew tiles off the roof.|storm,tempest|breeze|379 146 284 145 292 263
doubt|v|not feel sure about|I * that it will snow in July.|question,suspect|trust,believe|151 421 181 261 337 205
mourn|v|feel very sad because someone has died|The whole village came to * the old baker.|grieve|rejoice|174 444 387 299 212 421
calm|a|peaceful and still|The sea was so * that it looked like glass.|peaceful,still,tranquil|stormy,rough|312 259 285 175 189 467
scorch|v|burn slightly, leaving a brown mark|A hot iron can * your shirt.|burn,singe||362 354 258 449 204 460
persuade|v|make someone agree by giving good reasons|I managed to * Gran to try the water slide.|convince,urge|dissuade|436 406 155 478 139 141
outstanding|a|extremely good|Your science project was *.|excellent,superb|poor|251 415 446 281 150 364
splendid|a|very fine and impressive|The peacock spread its * tail.|magnificent,superb|dreadful|361 278 200 477 462 344
tranquil|a|calm and peaceful|We rowed across the * lake.|calm,serene|noisy,disturbed|305 138 143 422 350 248 152 275
hazard|n|something dangerous|A wet floor is a * in a busy kitchen.|danger,risk||297 179 334 201 379 279
irritate|v|make someone annoyed|That dripping tap is starting to * me.|annoy,bother|soothe|163 225 296 476 288 293
route|n|the way from one place to another|Which * do you take to school?|way,path,road||170 390 326 411 177 319
vigorous|a|strong and full of energy|Give the bottle a * shake.|energetic,strong|weak,feeble|234 120 463 592 434 149 152
fade|v|become paler or weaker|Bright curtains * if they hang in the sun.|pale,dim||421 306 348 440 418 148
deceive|v|make someone believe something untrue|The spy tried to * the guards with a false moustache.|trick,mislead,fool||168 442 458 427 117 359
custom|n|something that people usually do|It is our * to take off our shoes at the door.|tradition,habit||71 332 145 137 131 426
bloom|v|open into flowers|Daffodils * in the spring.|flower,blossom|wither|223 53 353 117 254 194
survive|v|stay alive after something dangerous|Camels can * for days without water.|live,endure|perish|197 455 400 407 333 394
leap|v|jump high or far|Salmon * up waterfalls to reach the river above.|jump,spring,bound||403 428 456 293 186 236
plunge|v|fall or dive quickly downwards|Penguins * into the icy sea.|dive,drop|rise|464 393 298 403 218 174
nimble|a|able to move quickly and lightly|The * goat jumped from rock to rock.|agile,quick|clumsy|311 320 150 364 271 408
withdraw|v|take back or move back|The soldiers had to * from the bridge.|retreat,remove|advance|182 888 443 224 691 749
encounter|v|meet by chance|You may * wild ponies on the moor.|meet,face||396 427 205 194 223 187
scowl|v|look at someone in an angry way|The old captain used to * at anyone who whistled.|frown,glare|smile|331 445 314 318 419 283
moist|a|a little wet|The cake was soft and *.|damp|dry|408 381 277 220 384 256
trudge|v|walk slowly with heavy, tired steps|We had to * home through the deep snow.|plod,tramp||121 315 718 691 245 262
sincere|a|meaning what you say|She gave a * apology and he forgave her.|honest,genuine|insincere,false|423 477 361 385 233 466
chore|n|a boring job that has to be done|Washing up is my least favourite *.|task,job||284 146 317 80 113 145
identical|a|exactly the same|The * twins liked to swap places.|matching,alike|different|347 423 232 300 323 408 399 249
resemble|v|look like|These clouds * a herd of sheep.|match||214 142 374 294 402 298
oppose|v|be against|Many villagers * the plan to cut down the wood.|resist,fight|support|132 444 393 155 141 309
approach|v|come nearer|Do not * the swans when they have cygnets.|near|retreat,leave|44 124 353 87 238 64
drench|v|make very wet|The burst pipe began to * everything in the room.|soak,saturate|dry|254 353 191 404 420 261
gnaw|v|bite something hard again and again|Beavers * through tree trunks.|chew,nibble||410 427 239 183 202 406
swerve|v|turn suddenly to one side|The cyclist had to * to miss a pothole.|veer||324 354 424 197 126 158
ponder|v|think carefully about something|She sat under the tree to * the problem.|consider,think||455 373 478 376 204 142
temporary|a|lasting for only a short time|We had lessons in a * classroom while the school was painted.|passing|permanent|466 120 167 409 138 149
hilarious|a|extremely funny|The film was so * that we cried with laughter.|hysterical,comical|serious|156 347 271 365 328 127
quench|v|drink enough so that you are no longer thirsty|Cold water will * your thirst.|satisfy||428 176 387 206 417 419
flexible|a|able to bend easily|Rubber is a * material.|bendy,supple|rigid,stiff|467 316 271 328 408 323
skilful|a|able to do something very well|The * carpenter made a chair without any nails.|expert,talented|unskilled,clumsy|143 385 477 232 188 350
content|a|happy with what you have|The cat looked * in the warm patch of sunshine.|satisfied,pleased|dissatisfied,unhappy|259 175 465 273 327 241
brief|a|lasting only a short time|The rain was *, so we were soon outside again.|short,quick|long,lengthy|189 255 349 389 368 285
verdict|n|the decision made in a court of law|The judge waited for the *.|decision,judgement||286 383 939 475 823 644
recover|v|get better after being ill|It took her a week to * from the flu.|heal,improve|worsen|244 132 294 240 236 464
marsh|n|an area of soft, wet land|Our boots sank into the *.|bog,swamp||322 355 253 279 230 435
innocent|a|not guilty|The jury decided that the man was *.|blameless,guiltless|guilty|349 463 328 415 260 454
superb|a|excellent|The view from the tower is *.|splendid,wonderful|terrible|272 414 217 266 434 234
dash|v|run somewhere quickly|We had to * for the last train.|rush,sprint|stroll|117 229 366 133 418 128
triumph|n|a great success|Winning the cup was a * for such a small school.|victory,success|defeat,failure|286 469 180 287 413 303
pause|v|stop for a short time|Let us * here and enjoy the view.|rest,halt,break|continue|449 436 183 155 331 339
stray|a|lost and without a home|We gave some milk to the * kitten.|lost,homeless||200 217 350 370 466 356 272
occupy|v|live in or fill a place|A family of owls * the old barn.|inhabit,fill||155 132 445 406 236 206
chilly|a|cold enough to be unpleasant|Put on a jumper because it is * this morning.|cold,cool,nippy|warm|140 175 398 378 189 389
restrict|v|keep something within limits|They * the number of visitors to fifty each day.|limit||924 482 927 584 503 582
humane|a|kind to people and animals|They found a * way to catch the mice and set them free.|kind,merciful|cruel|732 517 820 672 882 922
thwart|v|stop someone from doing what they planned|The clever mouse managed to * the cat's plan.|foil,prevent|assist|663 802 555 628 584 707 503
petty|a|small and not worth worrying about|They fell out over a * argument about a rubber.|trivial,minor,unimportant|important,major|776 891 594 618 524 938
detect|v|notice something that is hard to see, hear or smell|Dogs can * smells that people miss.|notice,discover|overlook|733 762 940 774 765 878
culprit|n|the person who has done something wrong|Crumbs on his beard showed who the * was.|offender||831 489 931 689 648 536
adjust|v|change something a little to make it better|You can * the saddle if your feet do not reach the pedals.|alter,adapt||447 231 371 691 451 798
fabricate|v|make up something that is not true|He tried to * an excuse for being late.|invent,concoct||849 658 610 499 791 772
erratic|a|not regular and hard to predict|The bee flew in an * zigzag.|irregular,unpredictable|steady,regular|881 563 727 662 751 575
burden|n|a heavy load, or something hard to bear|The donkey carried its * up the hill.|load,weight||946 614 602 680 810 603
isolate|v|keep apart from others|Farmers * sick animals from the rest of the herd.|separate|join|649 876 822 544 725 671
devious|a|clever in a dishonest way|The thief had a * plan to get past the guards.|sly,cunning,scheming|honest|842 958 545 800 909 919 787 629
picturesque|a|pretty enough to be in a painting|They stayed in a * village beside a stream.|pretty,scenic,charming|ugly|809 573 840 860 483 867 561
relinquish|v|give up or let go of|The old king had to * his throne.|surrender,abandon|keep|646 802 723 584 503 941 834
chaos|n|complete confusion and disorder|There was * when the monkeys got into the kitchen.|disorder,confusion|order,calm|823 868 485 785 536 680
melancholy|a|sad in a quiet, thoughtful way|The violin played a * tune.|sad,mournful|cheerful,happy|950 511 708 911 567 604
obsolete|a|no longer used because something newer exists|Computers have made typewriters almost *.|outdated,old|modern,current|732 557 492 542 683 655
spontaneous|a|happening naturally without being planned|There was a * burst of applause.|unplanned,impulsive|planned|764 778 936 905 854 890
ajar|a|slightly open|She left the door *, so the cat slipped in.|open|shut|525 434 305 770 276 120
expand|v|get bigger|A balloon will * when you blow into it.|grow,swell,enlarge|contract,shrink|543 638 506 892 735 620
deliberate|a|done on purpose|It was not an accident but a * trick.|intentional,planned|accidental|545 526 775 861 529 926
parched|a|very dry, or very thirsty|The * ground cracked in the summer heat.|dry,scorched|soaked|703 891 594 636 726 879
ingenious|a|clever and full of new ideas|She built an * machine that peels bananas.|clever,inventive|unimaginative|830 769 959 621 949 682
ridicule|v|make fun of someone in an unkind way|People used to * his flying machine, until it flew.|mock,taunt|praise,respect|942 527 584 856 582 743
cease|v|stop|The rain did not * for three days.|stop,end,halt|begin,continue|577 657 639 559 798 679
lucid|a|clear and easy to understand|She gave a * explanation of how rockets work.|clear,understandable|confusing|530 832 899 957 950 858
frustrate|v|annoy someone by stopping them from doing something|Knots in the string began to * her.|annoy,irritate|satisfy|649 838 543 762 815 783
wary|a|careful because there may be danger|Be * of dogs that you do not know.|cautious,careful|trusting,careless|884 854 872 848 606 618
descend|v|go down|We began to * the winding stairs into the cellar.|drop,sink|ascend,climb|806 783 875 613 668 892
elaborate|a|having many carefully made parts or details|The wedding cake had an * pattern of sugar roses.|complicated,detailed|simple,plain|563 903 769 643 696 488 751
atrocious|a|extremely bad|His handwriting is so * that even he cannot read it.|dreadful,terrible|excellent|138 498 809 902 952 770 909
passive|a|letting things happen without trying to change them|Do not be *, but stand up for yourself.|inactive,submissive|active,assertive|732 594 891 950 883 780
intervene|v|step in to stop or change what is happening|The teacher had to * before the argument became a fight.|interfere,mediate||632 735 597 822 791 605
negotiate|v|talk together to reach an agreement|The two leaders met to * a peace deal.|bargain,discuss||523 912 633 822 605 921
confess|v|admit that you have done something wrong|The boy had to * that he had broken the vase.|admit,own|deny|888 845 878 722 520 837
realm|n|a country ruled by a king or queen|The dragon was the terror of the *.|kingdom,domain||624 719 808 697 608 626
hinder|v|make it hard for something to happen|A heavy bag will * you on a long walk.|hamper,obstruct|help,assist|638 597 762 547 913 598 693 794
gaunt|a|very thin because of hunger or illness|The rescued sailor looked * and pale.|skinny,haggard|plump|696 599 606 955 916 641 904 830
sparse|a|thinly spread and not enough|There was only * grass for the goats to eat.|scarce,meagre,scanty|plentiful,dense|615 890 847 731 905 596
bulky|a|large and awkward to carry|The parcel was too * to fit through the letterbox.|large,hefty|compact,small|863 897 744 589 952 771
devour|v|eat quickly and hungrily|Wolves can * a deer in minutes.|gobble,gulp|nibble|906 514 774 852 849 913
era|n|a long period of time in history|Steam trains belong to a different *.|age,period||827 750 586 935 947 945
plausible|a|likely to be true|His excuse sounded *, so the teacher believed him.|believable,likely|unlikely,implausible|923 636 566 847 874 816
intrigue|v|make someone very interested and curious|A locked box will always * me.|fascinate,interest|bore|812 490 784 516 712 826
methodical|a|doing things carefully in a set order|A * detective searches one room at a time.|orderly,systematic|haphazard,careless|809 501 787 708 622 846 732 604
abundant|a|more than enough|Fish were once * in this clean river.|plentiful,ample|scarce|305 770 580 550 690 873
conceited|a|too proud of yourself|The * singer had posters of himself in every room.|vain,arrogant|modest|647 744 562 710 770 944
recoil|v|jump back quickly in fear or disgust|The sight of the snake made him *.|flinch,shrink|advance|728 584 490 786 788 924 841
fragment|n|a small broken piece of something|We found a * of pottery in the soil.|piece,bit,scrap|whole|734 945 720 754 796 549
delicate|a|fine and easily damaged|A butterfly has * wings.|fragile,dainty|robust,tough|797 898 558 545 925 903
languid|a|moving slowly with little energy|He gave a * wave from his deckchair.|sluggish,lazy|energetic,lively|871 923 683 579 524 557
evident|a|easy to see or understand|It was * from her smile that she had won.|obvious,clear,apparent|unclear|916 820 955 877 859 570
opulent|a|rich and full of luxury|The * palace had gold taps and silk curtains.|luxurious,lavish|poor|561 898 737 911 533 950 780 883
premature|a|happening too early|It was * to celebrate before the last race.|early|late,overdue|738 669 615 675 578 492
scorn|n|a strong feeling that someone is worth nothing|She laughed with * at his tiny umbrella.|contempt,disdain|respect|640 515 560 624 608 698
impulsive|a|doing things suddenly without planning|She made an * decision to jump into the lake.|hasty,spontaneous|cautious,planned|792 873 929 565 641 885 830 748
consent|n|permission to do something|You need your parents' * to go on the trip.|permission,agreement|refusal|717 868 494 614 602 933
drab|a|dull and without colour|She brightened the * room with yellow cushions.|dull,dreary|colourful,bright|713 859 500 869 814 701
assemble|v|come together, or put together|Please * in the hall at nine.|gather,build|scatter,dismantle|850 749 657 843 667 514
retreat|v|move back from danger or an enemy|The army had to * across the river.|withdraw|advance|851 753 948 924 825 572
blunt|a|not sharp|You cannot cut bread with such a * knife.|dull|sharp|744 481 573 861 690 800 526 710
yield|v|give way|The branch began to * under his weight.|submit,surrender|resist|781 546 671 749 667 745 691 837
punctual|a|arriving at exactly the right time|Be *, because the coach will not wait.|prompt|late|818 746 594 867 782 773
exile|v|send someone away from their own country|The new ruler wanted to * the old king to an island.|banish,expel||862 554 913 870 791 516
insist|v|say firmly that something must happen|My aunts always * that we eat a second helping.|demand||555 758 812 826 506 784
dingy|a|dark, dull and rather dirty|They lived in a * basement with one tiny window.|gloomy,drab|bright|710 491 853 529 800 898
coax|v|persuade gently and patiently|She tried to * the kitten out of the tree with a sardine.|persuade,tempt|force|742 667 571 591 953 484
fracture|v|break or crack|You might * your wrist if you fall on it.|break,crack|mend|849 620 693 783 590 554
rigid|a|stiff and unable to bend|The frozen washing hung * on the line.|stiff,firm|flexible,supple|497 533 958 884 552 879
hoax|n|a trick that makes people believe something untrue|The report of a monster in the lake was a *.|trick,prank|truth|801 754 528 945 720 796
agile|a|able to move quickly and easily|The * monkey swung from branch to branch.|nimble,supple|clumsy|873 526 929 580 627 920
mirth|n|laughter and happiness|The funny hat caused great * at the party.|laughter,merriment|sadness|697 808 763 700 901 626
secluded|a|hidden away and private|They found a * beach with no footprints on it.|private,isolated|busy|731 766 618 836 848 879
profound|a|very deep or very great|The book had a * effect on how she saw the world.|deep,great|shallow,superficial|569 780 594 522 501 573
exaggerate|v|make something sound bigger or better than it is|He tends to * about the size of the fish he catches.|overstate|understate|849 889 783 954 506 870
intrude|v|go where you are not wanted or invited|I do not wish to * if you are busy.|interrupt,trespass||758 822 671 649 576 544
glum|a|sad and quiet|Why do you look so * on your birthday?|gloomy,unhappy|cheerful|803 481 949 756 830 502
lenient|a|not strict when giving punishments|The * judge let him go with a warning.|merciful,mild|strict,harsh|865 919 920 807 530 566 565 780 535
dismal|a|dark, sad and gloomy|It was a * day of rain and fog.|gloomy,dreary,bleak|bright,cheerful|593 909 869 926 919 789
comprehend|v|understand|I could not * a word of the ancient poem.|understand,grasp|misunderstand|699 520 940 625 875 723
replica|n|an exact copy|The museum shop sells a * of the crown.|copy,model|original|608 640 686 698 624 709
pessimistic|a|expecting bad things to happen|He was * and took an umbrella on a sunny day.|negative,gloomy|optimistic,hopeful|951 883 483 860 622 936
authentic|a|real, not a copy|The letter was *, with the queen's own signature.|genuine,real|fake,false|275 627 592 616 165 897
extinct|a|no longer existing anywhere|Dodos have been * for more than three hundred years.|dead|living|751 716 688 779 859 643
disdain|n|a feeling that someone is not good enough for you|The duchess looked at the muddy boots with *.|scorn,contempt|respect,admiration|931 810 586 933 831 827
industrious|a|working hard|The * ants carried crumbs all day long.|hardworking,diligent|lazy,idle|955 652 481 556 714 779
obstinate|a|refusing to change your mind|The * mule sat down in the middle of the road.|stubborn,headstrong|flexible|492 683 617 874 621 573 524
nocturnal|a|awake and active at night|Owls and badgers are * animals.|night-time|daytime|910 579 860 891 855 621
betray|v|be disloyal to someone who trusts you|He would never * his friends to the enemy.|deceive||811 843 718 158 723 837
sceptical|a|not easily convinced that something is true|I was * when he said that his dog could count.|doubtful,unconvinced|convinced|836 721 609 872 778 542
fickle|a|often changing your mind about what you like|The * crowd cheered one team and then the other.|changeable,inconstant|loyal,constant|885 575 820 775 688 662
cower|v|crouch down because you are afraid|Thunder makes our dog * under the bed.|cringe,crouch||694 574 761 685 520 665
rouse|v|wake someone up|Nothing could * him from his deep sleep.|wake,awaken||825 866 582 707 663 747
perplexed|a|very confused|The detective was * by the missing footprints.|puzzled,baffled,confused||495 615 737 860 542 776
dismiss|v|send away|The coach will * the team when practice is over.|release|summon|631 866 821 824 849 520 733 913
elegant|a|graceful and stylish|She wore an * silk gown to the ball.|stylish,graceful|scruffy|881 563 925 696 751 727 716
instruct|v|teach, or tell someone what to do|The guide will * us how to put up the tent.|teach,direct||638 693 791 735 490 513
adapt|v|change to suit a new situation|Polar bears cannot easily * to hot weather.|adjust,change||209 888 451 850 821 371
monotonous|a|boring because it never changes|The engine made a * hum.|dull,boring,tedious|varied|622 732 708 683 737 818
jubilant|a|extremely happy because of a success|The * fans danced in the streets after the final.|overjoyed,triumphant|sorrowful|524 557 621 682 816 957
casual|a|relaxed and not formal|Wear * clothes for the picnic.|relaxed,informal|formal|592 886 704 920 710 842
lavish|a|generous and expensive|The king held a * banquet with a hundred dishes.|extravagant,luxurious|meagre,frugal|501 652 623 681 911 846 567
prevent|v|stop something from happening|A fence will * the sheep from escaping.|stop,avert|allow,cause|828 671 628 527 753 851
dispute|n|an argument or disagreement|There was a * over who owned the field.|argument,quarrel|agreement|933 564 485 931 750 648
renovate|v|repair a building so that it looks new|They plan to * the old windmill.|restore,repair,modernise||715 802 605 646 788 582 736
hoarse|a|having a rough, croaky voice|Cheering all afternoon made him *.|croaky,husky||865 708 884 714 713 918 612 530
excess|n|more than is needed|Pour away the * so that the jug does not overflow.|surplus,extra|shortage|528 945 947 521 734 801
stationary|a|not moving|The coach crashed into a * lorry.|still,motionless|moving|507 836 677 596 872 854
insolent|a|very rude to someone important|The * servant yawned while the king was speaking.|rude,impudent|respectful,polite|857 865 535 835 792 769
abrupt|a|sudden and unexpected|The bus came to an * stop and we all fell forward.|sudden,sharp|gradual|760 704 498 654 627 525
flatter|v|praise someone more than they deserve|He tried to * the queen to win a favour.|compliment|insult|862 684 826 849 815 506
converse|v|talk with someone|The two old friends would * for hours.|talk,chat||729 665 821 559 798 843
beneficial|a|good for you|Fresh air is * to your health.|helpful,useful|harmful|929 637 760 438 873 412
distinct|a|clear, or clearly different|There was a * smell of smoke in the air.|clear,definite|vague|678 797 500 861 775 842
precarious|a|not safe or steady, and likely to fall|The plates were stacked in a * pile.|unsteady,unstable,insecure|secure,stable|905 492 737 879 793 938
zest|n|great enjoyment and energy|She sang with such * that we all joined in.|enthusiasm,gusto||946 383 489 286 914 303
repulsive|a|so horrible that it makes you feel sick|There was a * smell in the bin.|disgusting,revolting|attractive,pleasant|726 542 891 604 890 958
gloat|v|show pleasure in your own success or another person's bad luck|It is unkind to * when you win.|crow||653 815 838 512 783 928
expel|v|force someone to leave|The club had to * him for cheating.|eject,banish|admit|741 658 620 516 590 762
intricate|a|having many small, detailed parts|The spider spun an * web.|complicated,detailed|simple|682 908 588 885 874 759
outspoken|a|saying what you think, even if others may not like it|The * old lady told the mayor that his plan was foolish.|frank,candid|reserved|911 522 524 832 669 683
despair|n|a feeling of having no hope at all|The lost sailors were in * until they saw a light.|hopelessness,misery|hope|485 583 933 827 521 810
chasm|n|a very deep crack in the ground|A rope bridge hung over the *.|abyss,gorge||933 603 931 645 494 644
awe|n|a feeling of wonder and great respect|We looked up in * at the huge cathedral.|wonder,amazement||303 469 914 375 494 614
pompous|a|thinking that you are very important, and showing it|The * mayor made a speech about his own hat.|haughty,arrogant|modest|738 701 882 524 936 596 816 737
meander|v|follow a winding path|Rivers * slowly across flat land.|wind,wander||633 490 671 555 646 828
significant|a|important or large enough to be noticed|There has been a * rise in the number of otters.|important,major|insignificant,minor|721 872 692 497 890 766
luminous|a|glowing in the dark|The clock has * hands so that you can read it at night.|glowing,shining|dark|681 567 483 579 900 682
refuge|n|a place where you are safe from danger|The hikers found * in a mountain hut.|shelter,haven,sanctuary||697 560 719 534 709 515
vigilant|a|watching carefully for danger|The meerkat on guard must stay *.|watchful,alert|careless|548 596 867 587 884 872
extend|v|make longer or larger|They plan to * the railway as far as the coast.|lengthen,stretch|shorten|598 684 826 487 791 653
impeccable|a|without any faults|The butler had * manners.|perfect,faultless|faulty|904 759 714 565 652 481
frivolous|a|silly and not serious|The judge had no time for * questions.|silly,trivial|serious|925 609 652 713 840 676 755 509
disclose|v|tell something that was secret|She would not * where the treasure was hidden.|reveal,divulge|conceal,hide|849 843 783 657 741 889
commotion|n|a lot of noise and confusion|What is all that * in the playground?|uproar,disturbance|peace|602 536 931 717 823 946
pungent|a|having a strong, sharp smell or taste|The * smell of onions made my eyes water.|strong,sharp|mild,bland|669 860 807 561 776 782
awkward|a|clumsy, or difficult to deal with|A sofa is an * thing to carry up the stairs.|clumsy,difficult|graceful,easy|760 929 498 902 510 562
bland|a|having very little taste|The soup was *, so I added some pepper.|tasteless,mild|spicy|869 886 666 690 580 616
reliable|a|able to be trusted|My * old car starts every morning.|dependable,trustworthy|unreliable|609 507 782 553 847 587
haughty|a|proud and unfriendly|The * butler looked down his nose at us.|arrogant,proud|humble|865 599 533 779 716 611 481 955
excel|v|be extremely good at something|Otters * at swimming.|shine|fail|762 870 590 892 805 928
intrepid|a|brave and not afraid of danger|The * explorer crossed the ice alone.|fearless,brave,daring|timid,cowardly|567 688 661 900 581 855
notable|a|important enough to be noticed|One * visitor was the famous author.|remarkable,important|unremarkable|708 891 703 557 636 522
dishevelled|a|with untidy hair or clothes|He looked * after running through the hedge.|untidy,scruffy|neat,tidy|919 751 787 814 531 491
sanctuary|n|a safe place, often for animals|The injured hedgehog was taken to a wildlife *.|refuge,haven||709 515 560 932 640 534
contribute|v|give something along with other people|Everyone was asked to * a tin of food to the hamper.|donate,give|withhold|546 514 742 667 729 591
predicament|n|a difficult situation that is hard to get out of|Stuck up a tree with no ladder, she was in a real *.|plight,dilemma||719 560 608 932 551 700
ample|a|enough, and more than enough|There is * room in the car for three more.|sufficient,plentiful|insufficient|562 873 744 819 770 305
reprimand|v|tell someone firmly that they have done wrong|The coach had to * two players for fighting.|scold,rebuke|praise|948 790 687 941 584 646
dormant|a|asleep or not active for now|The volcano has been * for a hundred years.|sleeping,inactive|active|575 853 488 727 545 531
inadequate|a|not enough or not good enough|One blanket is * for such a cold night.|insufficient,lacking|adequate,sufficient|769 857 619 702 557 855
emerge|v|come out from somewhere|A bear might * from this cave in spring.|appear|disappear,vanish|506 653 913 852 815 862
manoeuvre|v|move something skilfully into position|It takes skill to * a long lorry round a tight corner.|steer,guide||921 490 544 725 876 841
lurk|v|wait quietly where you cannot be seen|Crocodiles * just below the surface.|hide,skulk||758 512 693 712 664 921
ferocious|a|very fierce and violent|The * tiger leapt at the bars.|fierce,savage,vicious|gentle,tame|937 949 803 916 857 612
puny|a|small and weak|The * seedling could hardly stand up.|weak,feeble|strong,mighty|533 604 776 496 891 600
ominous|a|giving a sign that something bad will happen|There was an * creak, and then the bridge fell.|threatening,menacing|promising|908 566 599 874 669 855
confident|a|sure that you can do something well|He felt * after practising his lines all week.|certain,assured|unsure,nervous|592 919 627 540 510 944 711
gleam|v|shine softly|She polished the spoons to make them *.|glow,shine||849 650 815 506 516 892
decline|v|get smaller or weaker, or say no politely|The number of hedgehogs has started to *.|decrease,refuse|increase,accept|546 765 852 906 762 875
stamina|n|the strength to keep going for a long time|You need great * to run a marathon.|endurance,energy||709 719 560 608 624 698
inept|a|not at all skilful|The * juggler dropped every ball.|clumsy,incompetent|skilful,competent|908 565 585 855 621 581
recline|v|lean or lie back|You can * in this chair and look at the stars.|lounge,lie||941 880 942 915 825 924
eccentric|a|behaving in a strange but harmless way|The * inventor kept a crocodile in his bath.|odd,peculiar|normal,conventional|531 920 777 775 797 904 575 925
affection|n|a gentle feeling of love|The old man had great * for his parrot.|fondness,love|dislike|286 680 914 939 375 383
bliss|n|perfect happiness|Lying in the hammock with a book was pure *.|joy,ecstasy|misery|375 810 931 933 602 680
precede|v|come before|A short film will * the main one.|lead|follow|834 927 786 527 539 582
coarse|a|rough and not smooth or fine|The sack was made of * cloth.|rough|smooth,fine|666 898 710 711 771 654
dismay|n|a feeling of worry and disappointment|To our *, the ice cream shop was shut.|disappointment,distress|delight|933 586 536 521 583 935
inflate|v|fill with air|Use a pump to * the tyres.|expand,swell|deflate|506 876 544 512 706 784
evacuate|v|leave a dangerous place|We had to * the building when the alarm rang.|leave,abandon|enter|506 954 694 826 824 590
recede|v|move further away|We watched the tide * and leave the boats on the sand.|retreat,withdraw|advance,approach|839 642 687 728 707 912
humid|a|hot and damp|The air in the jungle is so * that your clothes never dry.|damp,muggy|dry,arid|563 959 713 830 588 865
fidget|v|make small, restless movements|Try not to * while your photograph is taken.|wriggle,squirm||954 870 772 597 590 631 889
apparent|a|clear and easy to see|It was * that nobody had watered the plants.|obvious,evident|unclear,hidden|744 897 305 666 510 873
painstaking|a|done with great care and effort|It took years of * work to restore the painting.|careful,thorough|careless|615 492 951 622 607 683
lofty|a|very high|Eagles build nests on * cliffs.|high,towering|low|655 780 567 641 818 565
compel|v|force someone to do something|You cannot * a cat to have a bath.|force,oblige||668 729 667 742 917 940
dwell|v|live in a place|Trolls are said to * under bridges.|live,reside||723 554 889 805 620 639
malevolent|a|wanting to harm others|The * witch turned the prince into a toad.|evil,wicked,spiteful|kind,benevolent|682 830 934 655 604 567 844
savour|v|enjoy a taste or feeling slowly|He shut his eyes to * the last piece of chocolate.|relish,enjoy||880 941 893 817 651 790
inferior|a|not as good as something else|This cheap paint is * to the one we used before.|worse,poorer|superior,better|556 688 779 840 835 702
eminent|a|famous and respected|An * scientist gave a talk at our school.|distinguished,famous|unknown|531 910 873 859 740 727 563 488
replenish|v|fill up again|Rain will * the empty reservoir.|refill,restock|empty|802 582 482 924 915 707
persist|v|carry on and refuse to stop|If the pain should *, see a doctor.|continue,remain,endure|stop,cease|834 799 663 584 651 941
dominate|v|have power or control over others|The tallest player seemed to * the game.|control,rule|follow|878 762 543 571 849 870
appropriate|a|right for the situation|Trainers are * for a long walk, but sandals are not.|suitable,proper|unsuitable|540 654 192 580 358 760
banish|v|send someone away as a punishment|The queen decided to * the traitor from her land.|exile,expel|welcome|749 718 953 752 546 837
clarify|v|make something easier to understand|Could you * the rules, because I am confused?|explain,simplify|confuse|730 694 657 685 850 667
obscure|a|not well known, or hard to understand|He collects stamps from * islands that few people have heard of.|unknown,unclear|famous,clear|522 532 604 938 594 816
intense|a|very strong|The heat from the bonfire was so * that we stepped back.|extreme,fierce|mild|621 857 832 641 937 809
nestle|v|settle comfortably and closely|The chicks * under their mother's wing.|snuggle,cuddle||799 582 513 576 757 715
fertile|a|good for growing plants|Crops grow quickly in this * soil.|fruitful,productive|barren,infertile|611 925 877 949 740 535
essential|a|completely necessary|A map is * if you are walking in the mountains.|vital,necessary,crucial|unnecessary|643 840 877 903 713 575
reject|v|refuse to accept|The machine will * any bent coins.|refuse,decline|accept|646 834 663 912 948 642
potent|a|very strong or powerful|The wizard mixed a * potion.|powerful,strong|weak|818 726 569 522 618 891 936
ghastly|a|very unpleasant or frightening|There was a * smell coming from the swamp.|horrible,awful|pleasant|840 652 556 755 877 714
subtle|a|so slight that it is hard to notice|There is a * difference between the two shades of blue.|slight,faint|obvious|872 692 766 958 804 782
discreet|a|careful not to draw attention or give away secrets|Be * and do not tell anyone about the surprise.|tactful,careful|indiscreet|531 768 800 952 727 881
construct|v|build|Engineers plan to * a new bridge.|build,erect|demolish,destroy|508 774 657 917 568 559
ambition|n|something you hope very much to do one day|Her * is to walk on Mars.|goal,aim||602 286 614 946 939 717
leisurely|a|slow and relaxed|We took a * stroll round the lake.|unhurried,relaxed|hurried,rushed|501 923 607 579 809 585
incessant|a|going on without a break|The * barking kept the whole street awake.|constant,endless|occasional|923 656 708 481 581 556
mutual|a|felt or shared by two people in the same way|The two rivals had a * respect for each other.|shared,common||607 659 776 483 533 858
eliminate|v|get rid of completely|This spray will * the bad smell.|remove,abolish|include|862 799 671 484 520 892 590 838
deny|v|say that something is not true|The boys * that they broke the window.|refute|admit|723 892 657 571 845 954
precaution|n|something you do to stop trouble before it happens|We took a torch as a *.|safeguard||697 515 608 719 808 932
refrain|v|stop yourself from doing something|Please * from feeding the ducks.|abstain||743 715 628 728 907 646
haphazard|a|with no plan or order|Books were piled up in a * way.|random,disorderly|orderly|579 857 877 672 900 777
compassion|n|a feeling of pity that makes you want to help|The nurse showed great * to the wounded soldiers.|sympathy,kindness|cruelty|494 868 931 680 717 810
bizarre|a|very strange|She wore a * hat made of spoons.|odd,weird,peculiar|normal|592 585 579 819 869 617 829 770
accompany|v|go somewhere with someone|An adult must * children on this ride.|escort,join||262 451 798 541 667 209
sluggish|a|moving slowly and without energy|The lizard was * until the sun warmed it.|slow,lethargic|energetic,brisk|890 884 867 596 677 609
implore|v|beg someone in a desperate way|I * you to come down from that roof.|beg,plead||712 516 791 928 590 555
deter|v|make someone decide not to do something|A scarecrow is meant to * the birds.|discourage,prevent|encourage|954 571 687 774 761 849 906 665
frugal|a|careful not to waste money or food|They lived a * life on soup and bread.|thrifty,economical|wasteful,lavish|713 714 710 777 517 481 840 820
eternal|a|lasting for ever|The king searched for the secret of * youth.|everlasting,endless|temporary,brief|629 859 714 814 673 835
prejudice|n|an unfair opinion formed without knowing the facts|A fair judge must have no *.|bias,intolerance|fairness|560 686 515 901 719 608
ruse|n|a clever trick|The empty box was a * to fool the robbers.|trick,ploy||640 515 564 709 560 932 534
confront|v|face someone in a challenging way|She decided to * the bully and tell him to stop.|challenge,face|avoid|667 774 559 845 668 888
outrage|n|great anger and shock|There was * when the park was closed for good.|fury,anger||808 686 551 626 739 887
durable|a|strong and lasting a long time|Boots must be made of * leather.|tough,strong,sturdy|flimsy|629 713 678 662 861 869
imminent|a|about to happen very soon|Dark clouds told us that a storm was *.|approaching,near|distant|922 676 959 916 634 570
paltry|a|so small that it is not worth much|He was paid a * sum for a whole day's work.|meagre,tiny|generous|530 507 561 883 809 776 938 578
arrogant|a|too proud and sure that you are better than others|The * prince refused to speak to the cook.|haughty,conceited|humble,modest|525 592 682 120 647 909 863
enhance|v|make something even better|A little salt will * the flavour of the soup.|improve,boost|spoil|772 824 650 653 484 574
lament|v|show great sadness about something|The poets * the loss of the old forest.|mourn,grieve|celebrate|555 758 943 876 693 523
resent|v|feel bitter and angry about something|He began to * the way that his brother always got the front seat.|begrudge||802 572 660 584 893 642
meagre|a|too small in amount|The prisoners were given a * meal of bread and water.|scanty,sparse|generous,plentiful|579 505 809 934 683 675
surplus|n|an amount that is more than you need|We gave our * of apples to the neighbours.|excess,extra|shortage|560 534 608 719 640 624
conspicuous|a|very easy to notice|He was * in his bright orange suit.|noticeable,obvious|hidden,inconspicuous|711 592 647 500 898 944
desperate|a|so worried that you will try anything|The * man banged on every door for help.|frantic,hopeless||629 909 647 881 897 853
inspire|v|make someone want to do something good|Her brave journey will * others to explore.|encourage,motivate|discourage|928 649 523 597 576 555
flustered|a|nervous and confused|The cook became * when forty guests arrived at once.|agitated,confused|calm|840 751 563 916 481 740
gullible|a|too ready to believe what people tell you|The * man bought a map to a city of gold.|trusting,naive|suspicious|865 732 688 565 652 713 611 803
prevail|v|win in the end|In fairy tales, good will always *.|triumph,win|lose|839 687 674 767 628 825
exotic|a|unusual and exciting, often from far away|The market sold * fruits that I had never seen.|foreign,unusual|ordinary|575 678 481 755 727 904
boundary|n|a line that marks the edge of something|The river forms the * between the two farms.|border,edge||689 375 933 931 489 644
alter|v|change|The tailor will * the dress to fit you.|change,adjust||198 451 781 538 268 798
remorse|n|a deep feeling of being sorry for what you did|The thief showed no *.|guilt,regret||624 808 933 932 901 697 608
haven|n|a safe and peaceful place|The garden is a * for bees.|refuge,sanctuary||796 528 754 549 801 739
turbulent|a|moving wildly and roughly|The raft was tossed about on the * river.|stormy,rough|calm|766 905 518 884 778 854
detest|v|hate|I * getting sand in my sandwiches.|hate,loathe|love|631 694 956 685 852 665
cultivate|v|prepare land and grow crops on it|Farmers * rice in these wet fields.|farm,grow||742 684 591 761 774 568
infamous|a|well known for something bad|The * pirate was feared in every port.|notorious|unknown|556 857 581 803 713 621
nourish|v|give a living thing the food that it needs|Good soil will * the roses.|feed,sustain|starve|941 633 512 706 555 851
placid|a|calm and not easily upset|The * cow did not even look up at the thunder.|calm,peaceful,tranquil|excitable|910 635 578 594 553 533
envious|a|wishing that you had what someone else has|I was * of his trip to the moon museum.|jealous|content|877 716 662 740 916 903
scrutinise|v|look at every detail very carefully|Bank clerks * each note to check that it is real.|examine,inspect,study|glance|584 813 493 790 924 628
demolish|v|knock down completely|They will * the old tower block with explosives.|destroy,flatten|build,construct|657 852 843 639 665 658
accomplish|v|succeed in doing something|With help, you can * almost anything.|achieve,complete|fail|577 224 798 837 486 126
rash|a|acting too quickly without thinking|Do not make a * promise that you cannot keep.|reckless,hasty|cautious,careful|545 905 721 606 596 483 569 782 675
lethal|a|able to kill|The bite of that snake is *.|deadly,fatal|harmless|567 780 844 959 622 669
consume|v|eat, drink or use up|Blue whales * tonnes of tiny shrimps each day.|eat,devour||613 685 571 824 741 668
fraud|n|the crime of tricking people to get money|He went to prison for *.|deception,trickery|honesty|796 521 720 586 827 754
ignite|v|set on fire|A single spark could * the dry grass.|light,kindle|extinguish|826 822 555 576 862 597
plummet|v|fall suddenly from a great height|The temperature will * after dark.|plunge,drop,fall|soar,rise|707 912 628 753 513 828
morose|a|bad-tempered and not wanting to talk|He sat in the corner, * and silent.|sullen,gloomy|cheerful|792 809 522 874 621 923
overcast|a|covered with cloud|The sky was *, so we took umbrellas.|cloudy,grey|clear,sunny|818 622 522 553 883 501
jeopardy|n|danger of being harmed or lost|The whole plan was in * when the boat began to leak.|danger,peril|safety|700 720 549 887 551 734
exquisite|a|very beautiful and delicate|The box was decorated with * tiny flowers.|beautiful,lovely|ugly|654 807 874 727 937 859 925 787 882
divert|v|make something go a different way|They had to * the traffic because of the flood.|redirect,deflect||508 799 638 783 705 722 870 574
bewilder|v|confuse|All those buttons will * Grandad.|puzzle,confuse,baffle||811 577 733 197 541 514
revolt|v|fight against a ruler|The hungry peasants began to * against the king.|rebel,riot|obey|788 715 927 799 584 493
conscious|a|awake and knowing what is happening|The patient was * and asked for a drink.|awake,aware|unconscious|819 510 861 797 545 929
anticipate|v|expect something and be ready for it|We * a large crowd, so bring extra chairs.|expect,foresee||798 504 577 158 125 268
shrewd|a|clever at judging people and situations|The * merchant knew that the gold was false.|clever,sharp,astute|foolish,naive|587 552 855 872 854 848 618 958
prohibit|v|say that something is not allowed|The signs * fishing in this lake.|forbid,ban|permit,allow|942 651 825 584 513 660
immaculate|a|perfectly clean and neat|Her white uniform was *, without a single mark.|spotless,flawless|filthy,dirty|835 599 630 916 755 844
wobble|v|move unsteadily from side to side|The jelly began to * on the plate.|shake,rock||324 845 850 811 354 245
disgrace|n|loss of respect because of bad behaviour|The cheat was sent home in *.|shame,dishonour|honour|521 933 586 583 810 827
edible|a|safe to eat|These berries are *, but those are poisonous.|eatable|inedible,poisonous|840 922 701 800 775 814
contradict|v|say the opposite of what someone else has said|Two of the witnesses * each other about the time.|oppose|agree|504 837 843 694 723 559
reinforce|v|make stronger|They used steel to * the old bridge.|strengthen,support|weaken|674 757 813 584 786 664
hardship|n|a time when life is very difficult|The settlers faced great * in their first winter.|suffering,difficulty|ease,comfort|720 528 549 935 734 586
gruelling|a|very tiring and difficult|They finished the * race across the mountains.|exhausting,tiring|easy|769 859 727 740 702 857
famished|a|very hungry|The climbers were * by the time they got back.|starving,ravenous|full|740 607 567 556 575 820 955 570
perish|v|die, usually in a sudden or terrible way|Without water, travellers in the desert may *.|die|survive|834 584 642 784 687 651
lure|v|tempt someone to go somewhere or do something|The witch used sweets to * the children into her house.|tempt,entice|repel|649 725 664 633 876 812
imposing|a|large and impressive|An * oak door stood at the end of the hall.|grand,impressive|modest|702 865 885 949 908 565
anonymous|a|without a name|The poem was *, so nobody knew who had written it.|nameless,unnamed|named|498 873 525 275 305 616
disperse|v|spread out in different directions|The crowd began to * when the show ended.|scatter,separate|gather,assemble|543 752 772 889 620 794
embark|v|go on board a ship, or start something new|Passengers may now * for Dublin.|board,start|disembark|815 506 794 665 639 741
menace|n|something or someone that is a danger|That wild boar is a * to walkers.|threat,danger||901 686 624 887 551 549
superficial|a|only on the surface and not deep|Luckily, the scratch was only *.|shallow,slight|deep,profound|766 884 618 872 721 867
commence|v|begin|The concert will * at seven o'clock.|begin,start|end,finish|888 514 667 657 806 906
ruthless|a|cruel and without pity|The * emperor burned the villages of his enemies.|cruel,merciless,heartless|merciful,kind|618 677 542 507 587 848
perceive|v|notice or become aware of|I could * a faint glow at the end of the tunnel.|notice,detect,sense|overlook|757 856 866 527 747 839 927
drastic|a|sudden and having a very big effect|Shaving off all his hair was a * change.|extreme,severe|slight|756 820 926 869 500 545 898
inquisitive|a|always wanting to find out more|The * monkey opened every bag.|curious,nosy|uninterested|865 777 630 809 908 565 877
boisterous|a|noisy and full of energy|The * puppies knocked over the flowerpots.|rowdy,lively|quiet,calm|920 498 532 305 897 519 525
artificial|a|made by people and not natural|These * flowers never need water.|false,synthetic|natural,real|525 929 305 540 120 414
extinguish|v|put out a fire or light|Use sand to * the campfire.|quench,douse|light,ignite|805 928 849 862 506 838
opaque|a|not able to be seen through|Bathroom windows are often made of * glass.|cloudy|transparent,clear|675 681 923 635 553 622
confine|v|keep inside a small space|It is unkind to * a large dog to a tiny yard.|imprison,restrict|release,free|520 546 729 878 568 559
docile|a|quiet and easy to control|The * old horse let the children brush its mane.|tame,obedient|unruly,wild|903 861 952 710 944 593
perilous|a|very dangerous|They made a * climb up the icy cliff.|dangerous,hazardous,risky|safe|793 905 569 846 511 708 655
futile|a|having no chance of success|It was * to look for a needle in the dark.|useless,pointless|useful,worthwhile|842 525 713 716 673 894 676 955 619
relentless|a|never stopping or becoming weaker|The * rain flooded the valley.|persistent,constant||501 507 675 569 604 879
ignorant|a|not knowing about something|I am * about football, so explain the rules to me.|unaware,uninformed|informed,knowledgeable|585 859 911 619 656 652
naive|a|too ready to trust people because you lack experience|It was * to believe that the magic beans were real.|innocent,gullible|worldly,suspicious|844 553 708 561 793 533
yearn|v|want something very much|Sailors often * for home.|long,crave||371 490 795 315 745 158 324 538
savage|a|wild and fierce|A * wolf circled the camp.|fierce,brutal,ferocious|tame,gentle|635 615 847 587 497 552
endure|v|put up with something hard or painful|The explorers had to * terrible cold.|bear,suffer,withstand||761 520 906 838 705 694
liberate|v|set free|The soldiers came to * the prisoners.|free,release|imprison,capture|632 555 671 633 791 812
agony|n|very great pain|He was in * after he broke his arm.|torment,pain|comfort|680 717 286 939 469 383
quell|v|stop trouble or a strong feeling|Soldiers were sent to * the riot.|crush,suppress|encourage|736 767 527 880 757 503
diverse|a|made up of many different kinds|A rainforest is home to a * range of animals.|varied,assorted|similar|545 678 842 634 800 944
preserve|v|keep something safe or in good condition|People used salt to * meat before there were fridges.|keep,protect,maintain|destroy|825 736 628 767 757 743
crude|a|simple and roughly made|They built a * shelter out of branches.|rough,simple|refined|744 637 507 898 829 537 819
retrieve|v|get something back|He used a net to * the ball from the pond.|recover,regain|lose|786 628 802 660 941 813
humiliate|v|make someone feel ashamed in front of others|A good leader would never * her team.|embarrass,shame||653 610 784 544 487 598
infinite|a|having no end|Numbers are *, because you can always add one more.|endless,limitless,boundless|limited,finite|835 714 900 830 959 708
merciful|a|kind to someone you could punish|The * king spared the thief's life.|forgiving,compassionate|merciless,cruel|579 599 908 737 636 807
expose|v|uncover so that it can be seen|Low tide will * the wreck of the old ship.|reveal,uncover|cover,conceal|762 956 598 506 954 826
baffle|v|confuse completely|The secret code continued to * the spies.|puzzle,confuse,bewilder||845 730 338 268 752 765
gorge|n|a deep, narrow valley with steep sides|A river ran along the bottom of the *.|ravine,canyon||528 720 549 827 947 801
desolate|a|empty, lonely and sad|The village was * after the gold ran out and everyone left.|deserted,bleak|populated|678 662 593 787 869 526
astonish|v|surprise very much|Her magic tricks never fail to * me.|amaze,astound,surprise||821 691 745 953 268 538
presume|v|believe something is true without being sure|I * that you are the new teacher.|suppose,assume|know|527 493 941 628 715 651
crucial|a|extremely important|It is * to check your parachute before you jump.|vital,essential|unimportant,trivial|853 797 629 545 526 637
feud|n|a bitter quarrel that lasts for years|The two families had a * that began over a goat.|quarrel,dispute|friendship|549 734 945 796 754 720
saunter|v|walk in a slow, relaxed way|We watched the cat * along the wall.|stroll,amble|hurry,rush|584 628 790 753 707 825
impertinent|a|rude and not showing respect|It was * to ask the judge how old she was.|cheeky,insolent|polite,respectful|682 502 835 959 714 820
resolute|a|determined and not willing to give up|She stayed * and would not sign the unfair paper.|determined,firm,steadfast|hesitant|518 951 510 677 746 766 731
elude|v|escape from someone in a clever way|The fox managed to * the hounds.|dodge,evade,avoid|confront|484 665 520 650 870 574
detach|v|unfasten and take off|You can * the hood from this coat.|separate,disconnect|attach|679 665 906 625 658 889
optimistic|a|expecting good things to happen|She was * that the sun would come out.|hopeful,positive|pessimistic|600 669 950 855 731 703
precipice|n|a very steep cliff|The goat stood at the edge of the *.|cliff,crag||608 697 887 560 626 700
luscious|a|sweet and delicious|The * mango dripped down my chin.|delicious,juicy||934 844 908 871 776 737
crevice|n|a narrow crack in rock|A tiny flower grew in a * of the cliff.|crack,gap||614 564 931 868 485 536
absorb|v|soak up|A sponge will * the spilled milk.|soak|release|247 850 504 953 231 262
illuminate|v|light up|Lanterns * the path to the castle.|brighten,light|darken|822 784 876 791 598 512
ravage|v|cause terrible damage to|Hungry locusts can * a whole field of crops.|ruin,devastate||802 943 493 628 799 856
diligent|a|hard-working and careful|The * student checked every answer twice.|industrious,hardworking|lazy,idle|710 944 898 531 593 789
exceed|v|be more than|Drivers must not * the speed limit.|surpass||590 826 762 849 917 610
malicious|a|meant to hurt someone|Someone started a * rumour about the new boy.|spiteful,nasty|kind|567 809 655 492 511 950
squander|v|waste money, time or chances|Do not * all your birthday money on sweets.|waste|save|480 628 802 915 924 663
pensive|a|deep in serious thought|She was in a * mood and stared out of the window.|thoughtful,reflective||950 778 871 594 542 635
brittle|a|hard but easily snapped|Old bones can become *.|breakable,crisp|flexible|500 704 920 902 580 919
forlorn|a|sad and alone|A * teddy bear sat on the empty bench.|lonely,miserable|cheerful|840 481 688 877 612 585
collide|v|crash into each other|The two skaters are going to * if they do not look up.|crash||888 504 795 864 514 538
intimidate|v|frighten someone to make them do what you want|The bully tried to * the younger children.|threaten,scare|reassure|576 649 693 512 605 490
antique|n|an old and valuable object|This clock is an * from the time of Queen Victoria.|heirloom,relic||680 939 644 785 603 914
distort|v|twist out of its usual shape|Funny mirrors * your face.|bend,twist,deform|straighten|520 954 772 631 650 752
retaliate|v|hurt someone because they have hurt you|If you splash her, she will *.|hit back|forgive|834 674 646 941 728 687
hamper|v|make it hard for someone to do something|Deep mud will * the search.|hinder,obstruct|help|735 913 554 822 610 590
enigma|n|something mysterious that is hard to understand|How the cat got on to the roof is an *.|mystery,puzzle,riddle||935 521 603 947 586 823
persevere|v|keep trying even when something is hard|If you *, you will learn to ride that unicycle.|persist,continue|quit|663 758 813 513 651 915
colossal|a|gigantic|A * statue stood at the harbour entrance.|enormous,huge,massive|tiny,small|500 920 592 711 898 926
intact|a|not broken or damaged|The eggs were still * after falling down the stairs.|whole,undamaged|broken,damaged|702 530 900 908 708 777
distress|n|great worry, sadness or pain|The lost lamb was bleating in *.|anguish,misery|comfort|750 586 521 947 485 564
notorious|a|famous for something bad|This corner is * for accidents.|infamous||675 573 809 636 891 681
loom|v|appear as a large, frightening shape|We saw a huge ship * out of the fog.|emerge||828 875 674 632 812 633 876 757
rebuke|v|speak sharply to someone who has done wrong|The head cook had to * the boy for burning the pies.|scold,reprimand|praise|828 736 633 743 786 674 790
genial|a|friendly and cheerful|Our * host welcomed us with hot chocolate.|friendly,cheerful|unfriendly|937 696 830 682 662 792
strenuous|a|needing a lot of effort or energy|Digging the garden is * work.|hard,exhausting|easy,effortless|552 764 905 618 497 507
ascend|v|go up|The balloon started to * into the clouds.|climb,rise|descend|268 247 752 940 798 679
evaporate|v|change from a liquid into a gas|Puddles * in the warm sun.|dry|condense|598 913 650 794 741 815
provoke|v|do something to make a person or animal angry|Do not * the bull by waving your scarf.|anger,annoy,tease|calm,pacify|912 663 628 493 942 927
frank|a|honest, even if the truth is unwelcome|To be *, I do not like your new hat.|open,honest,candid|dishonest|716 641 844 619 937 865
overwhelm|v|be too much or too strong for someone|A huge wave could * the tiny boat.|swamp,crush||687 513 856 642 664 747
dejected|a|sad and disappointed|The players looked * after losing by one goal.|downcast,glum|cheerful,elated|594 751 592 643 775 623 869 509 678
contemplate|v|think about something for a long time|Monks sit quietly to * the world.|consider,ponder||798 685 729 568 765 864
insignificant|a|too small or unimportant to matter|One raindrop seems *, but millions make a flood.|unimportant,trivial|important,significant|579 581 938 695 535 957
bustle|v|move around in a busy way|Shoppers * from stall to stall on market day.|hurry,scurry||850 568 504 888 765 486
mundane|a|ordinary and not exciting|Even * jobs like sweeping can be fun with music.|ordinary,dull|exciting,extraordinary|769 681 621 883 832 594
resourceful|a|good at finding clever ways to solve problems|The * castaway made a fish hook from a hairpin.|inventive,ingenious||606 721 635 879 522 905
vulnerable|a|easily hurt or attacked|Newly hatched turtles are * to hungry gulls.|defenceless,exposed|protected,strong|890 606 854 587 782 766
embrace|v|hold someone lovingly in your arms|The sisters ran to * their father.|hug,cuddle||658 824 705 653 694 508
achieve|v|manage to do something by working hard|She worked for years to * her dream of becoming a pilot.|accomplish,gain|fail|126 451 749 182 546 742
proclaim|v|announce something important in public|The herald rode out to * the birth of a prince.|announce,declare||747 813 757 799 539 664
detain|v|keep someone from leaving|The police may * him for questioning.|delay,hold|release|870 878 956 954 639 762
courteous|a|polite and thinking of others|The * driver waved us across the road.|polite,respectful|rude|919 519 869 643 558 593
sombre|a|dark, serious and sad|Everyone wore * clothes to the funeral.|gloomy,solemn|bright,cheerful|542 804 884 507 847 731
invincible|a|impossible to defeat|The team seemed * after winning thirty games in a row.|unbeatable|beatable|708 865 533 581 621 930 714 916
rebel|v|fight against the people in charge|The sailors planned to * against their cruel captain.|revolt,mutiny|obey|664 757 767 942 503 851
hospitable|a|friendly and welcoming to guests|The * villagers gave us beds for the night.|welcoming,generous|inhospitable|661 612 937 911 755 670
lush|a|growing thickly and strongly|Cows grazed in the * green meadow.|thick,dense|barren|883 792 659 511 726 495
extravagant|a|spending or costing far too much|Buying forty pairs of shoes was rather *.|wasteful,lavish|thrifty,frugal|740 751 537 611 556 716
primitive|a|very simple and from an early time|They cut the meat with * stone tools.|crude,basic|advanced,modern|846 532 737 483 874 738
daunting|a|making you feel a little afraid of trying|Climbing such a high mountain is a * task.|frightening,intimidating|encouraging|909 678 886 690 775 797
falter|v|become weak or unsure and nearly stop|Her voice began to * as she read the sad letter.|waver,hesitate||826 693 928 870 892 658
accurate|a|correct in every detail|You need an * map to find the hidden valley.|exact,precise,correct|inaccurate,wrong|873 550 654 589 525 760
contaminate|v|make dirty or poisonous|Oil from the ship could * the beach.|pollute,infect|purify|520 538 574 806 504 774
inevitable|a|certain to happen|If you never water a plant, it is * that it will die.|unavoidable,certain|avoidable,uncertain|621 661 599 641 918 904
proceed|v|go on or go forward|When the light turns green, you may *.|continue,advance|stop,retreat|856 503 572 663 628 646
resilient|a|able to recover quickly after something difficult|Children can be very * after an illness.|tough,strong|weak|587 606 936 552 533 518
barrier|n|something that blocks the way|The police put up a * to hold back the crowd.|fence,obstacle||383 303 536 689 931 595
daring|a|brave and ready to take risks|The acrobat made a * leap without a net.|bold,adventurous|cowardly,cautious|944 552 501 829 886 537 768 853
enthral|v|hold someone's attention completely|The storyteller could * children for hours.|fascinate,captivate|bore|889 598 685 913 543 653
meticulous|a|very careful about every small detail|The watchmaker was * in her work.|careful,precise|careless,sloppy|855 578 659 600 594 505
sullen|a|silent and in a bad mood|The * boy kicked a stone all the way home.|sulky,moody|cheerful|764 609 867 804 606 936
arid|a|very dry, with hardly any rain|Few plants can grow in this * land.|parched,dry|wet,humid|498 886 690 562 526 929
oblivious|a|not noticing what is happening around you|He walked along reading, * to the rain.|unaware,unconscious|aware,conscious|669 492 675 621 495 738
condemn|v|say very strongly that something is wrong|Everyone was quick to * the cruel hunters.|criticise|praise,approve|821 527 504 568 699 722 559 917
intercept|v|stop or catch something on its way|A defender ran across to * the pass.|block,stop||671 693 597 735 638 513
gruff|a|having a rough, deep voice|The bear spoke in a * voice.|hoarse,husky|gentle|840 688 756 713 676 820
devastate|v|destroy completely|A volcano could * the whole island.|ruin,destroy,wreck||774 723 843 838 762 591
prudent|a|careful and wise about the future|It is * to save some of your pocket money.|sensible,wise,cautious|reckless,foolish|566 636 766 600 951 867
revive|v|bring back to life or strength|A cold drink will * you.|refresh,restore||642 893 674 907 786 628
efficient|a|working well without wasting time or energy|The new heating is so * that our bills have halved.|effective,capable|inefficient,wasteful|751 898 842 869 531 529
fleeting|a|lasting only a moment|I had a * glimpse of a deer between the trees.|brief,momentary|lasting,permanent|676 556 894 756 634 916
ludicrous|a|so foolish that people laugh at it|He looked * in a coat made for a horse.|ridiculous,absurd|sensible|776 557 530 865 566 532
unanimous|a|agreed by everybody|The vote was *: all of us wanted a longer break.|united|divided|778 872 867 587 847 606
indignant|a|angry because something is unfair|He was * when he was blamed for something he had not done.|angry,annoyed|pleased|865 611 681 955 820 959 570 502
capable|a|able to do something well|She is a * swimmer who can manage twenty lengths.|able,skilled|incapable|519 710 797 617 819 853
novice|n|someone who is new to something|I am a *, so I ski on the easy slope.|beginner,learner|expert|686 808 551 763 901 626
approve|v|think that something is good or right|My parents * of early bedtimes.|agree|disapprove|657 451 338 158 679 953
dread|v|be very afraid of something that is going to happen|I * my visit to the dentist.|fear|welcome|906 499 665 722 878 694
sinister|a|seeming evil or dangerous|A * figure in black stood under the lamp.|threatening,menacing||731 848 635 507 936 764
precise|a|exact|Tell me the * time that the train leaves.|exact,accurate,specific|vague,inexact|636 776 501 566 553 533
endeavour|v|try hard|I will * to arrive on time.|try,strive,attempt||653 722 499 658 543 794
restrain|v|hold back or keep under control|He had to * his dog when it saw the cat.|control,curb|release|743 572 503 584 527 646
hectic|a|full of hurried activity|We had a * morning packing for the holiday.|busy,frantic|calm,quiet|877 507 926 955 517 755 579 911
brutal|a|very cruel and violent|The * giant kept his prisoners in chains.|cruel,savage|gentle,kind|771 525 952 842 919 800
impetuous|a|acting quickly without thinking first|The * knight charged before he saw how many enemies there were.|hasty,rash,reckless|cautious|676 858 565 517 835 855
carefree|a|having no worries|We spent a * week by the sea.|untroubled,relaxed|worried,anxious|526 744 540 952 919 770
defiant|a|openly refusing to obey|The * toddler folded his arms and would not move.|rebellious,disobedient|obedient|637 881 770 690 647 580
modest|a|not boasting about how good you are|She was * about winning three gold medals.|humble|boastful,arrogant|708 832 566 567 773 641
jovial|a|cheerful and friendly|The * baker sang as he kneaded the dough.|jolly,merry,cheerful|miserable,gloomy|793 588 681 911 659 937
pinnacle|n|the highest point|Winning the gold medal was the * of her career.|peak,summit,height|bottom|686 608 697 626 932 551
absurd|a|so silly that it is hard to take seriously|A giraffe in a bow tie is an * sight.|ridiculous,silly|sensible,reasonable|627 589 863 498 771 550
eloquent|a|able to speak well and clearly|The mayor gave an * speech that moved everyone.|articulate,fluent|inarticulate|531 563 696 716 925 488
formidable|a|so strong or difficult that it is frightening|The champion was a * opponent.|daunting,powerful|feeble|652 501 819 857 481 688 882 835
regal|a|fit for a king or queen|She walked into the hall with a * air.|royal,majestic|humble|518 585 909 677 764 573 879 635
demonstrate|v|show how to do something|The chef will * how to toss a pancake.|show,display||741 806 761 658 679 559
submerge|v|go under water|The submarine began to *.|sink,dive|surface|503 753 915 707 628 942
irate|a|very angry|An * customer slammed the door behind him.|furious,angry|calm|565 937 502 682 959 830
concise|a|short and clear, with no wasted words|Write a * message, because we have only one small card.|brief,short|lengthy,wordy|920 587 542 647 898 711 592 580
ornate|a|decorated with a lot of detail|The mirror had an * golden frame.|decorated,elaborate|plain,simple|773 908 496 566 636 874
laborious|a|needing a lot of time and effort|Copying the book by hand was a * task.|hard,difficult|easy|607 552 672 846 737 581 894 883
prolong|v|make something last longer|We tried to * the holiday by missing our train.|extend,lengthen|shorten|582 480 747 503 799 513
exasperate|v|annoy very much|His endless questions began to * the guide.|irritate,infuriate,annoy|calm|590 824 862 597 598 772
amateur|n|someone who does something for pleasure, not for money|He is only an *, but he plays like a star.|beginner|professional|785 939 603 680 644 823
relish|v|enjoy very much|I * every mouthful of my grandmother's stew.|enjoy,savour|dislike|948 584 663 799 715 834
grotesque|a|ugly in a strange way|A * stone face stared down from the church roof.|ugly,hideous|beautiful|672 894 615 481 820 634 688
diminish|v|become smaller or less|His pain began to * when he took the medicine.|lessen,decrease,shrink|grow,increase|849 892 514 805 679 761
indifferent|a|not caring about something either way|She was * to football and never knew the score.|unconcerned,uninterested|interested,concerned|820 588 894 611 883 777
cumbersome|a|heavy and difficult to carry or use|The old suit of armour was *.|unwieldy,bulky|manageable|925 637 702 509 886 744 592
barren|a|with no plants growing|Nothing could live on the * rock.|bare,infertile|fertile|952 589 909 637 165 929
pacify|v|make someone calm|She gave the baby a toy to * him.|calm,soothe|anger|687 736 851 758 605 642
frail|a|thin and weak|The * old man leaned on his stick.|weak,feeble,delicate|strong,robust|518 929 652 724 959 713 662 488 643
mediocre|a|not very good, only average|The food at the new cafe was *.|average,ordinary|excellent,outstanding|579 934 636 581 957 621
scurry|v|run with quick, short steps|Mice * across the attic at night.|scamper,dash||790 856 915 880 907 707
elated|a|extremely happy and excited|The team were * when they won the final.|overjoyed,ecstatic|dejected,depressed|926 904 593 509 881 531
devoted|a|very loving and loyal|The * nurse stayed with her patient all night.|loyal,faithful|disloyal|861 787 696 491 853 701
recollect|v|remember|I cannot * where I left my glasses.|remember,recall|forget|786 660 642 582 942 813
heed|v|listen to advice and follow it|You should * the warning signs on the cliff.|obey,follow|ignore|597 791 499 794 815 620
audible|a|loud enough to be heard|His voice was barely * above the roar of the waterfall.|hearable|inaudible,silent|647 519 637 690 217 886
insipid|a|having almost no flavour|The tea was weak and *.|bland,tasteless|tasty|871 656 607 581 857 755
consequence|n|something that happens because of what you did|One * of staying up late is feeling tired.|result,effect|cause|717 601 946 648 603 614
privilege|n|a special right or advantage given to only a few|It was a * to meet the astronaut.|honour,advantage|disadvantage|887 608 719 901 560 626
debris|n|broken pieces left after something is destroyed|After the storm, * covered the road.|wreckage,rubble||931 601 689 717 645 810
legible|a|clear enough to read|Please make sure that your writing is *.|readable,clear|illegible|659 681 621 871 641 724
esteem|n|great respect and admiration|The villagers held the old doctor in high *.|respect,admiration|contempt|947 796 754 586 521 827
renowned|a|famous and admired|The city is * for its beautiful bridges.|famous,celebrated|unknown|726 764 609 594 867 804
illegible|a|impossible to read|The rain had made the letter *.|unreadable|legible,readable|740 949 779 641 835 681
negligent|a|not taking enough care|The * keeper had left the lion's cage open.|careless,neglectful|careful|621 532 809 855 883 846
altitude|n|height above the level of the sea|The air is thin at such a high *.|height|depth|603 383 375 303 286 595
conserve|v|save and not waste|Turn off the tap to * water.|save,preserve|waste|798 824 845 514 574 571
propel|v|push something forward|Strong legs * the frog through the water.|drive,push||799 687 493 948 943 663
salvage|v|save something from a wreck or fire|Divers hope to * the cannons from the wreck.|rescue,recover||715 503 747 707 642 663
obstruct|v|block the way|Do not * the fire exit with boxes.|block,hinder|clear|912 671 828 605 523 715
destitute|a|having no money, food or home|The flood left hundreds of families *.|penniless,poor|wealthy|744 952 710 829 558 488
fugitive|n|a person who is running away, often from the police|The * hid in a barn for three nights.|runaway,escapee||801 947 720 754 827 734
blunder|n|a silly mistake|Sending the invitation to the wrong house was a terrible *.|error,mistake||644 614 914 485 785 717
exterior|n|the outside of something|The * of the house was painted white.|outside,surface|interior|827 734 935 754 583 945
resume|v|start again after stopping|We will * the lesson after lunch.|continue,restart|stop|825 503 743 539 707 813
impudent|a|cheeky and rude|The * boy stuck out his tongue at the mayor.|cheeky,insolent,rude|polite|732 830 517 652 695 809
momentous|a|very important because of what may follow|The first walk on the Moon was a * event.|important,historic|insignificant|726 846 659 511 594 957
prominent|a|important, or easy to see|The church tower is the most * building in the town.|noticeable,important|inconspicuous|804 874 501 532 552 860 782
constant|a|never stopping|The * dripping of the tap kept me awake.|continuous,endless|occasional|898 869 842 819 526 616
accelerate|v|go faster|The driver began to * as the road became straight.|quicken|slow,brake|209 354 224 197 749 850
dwindle|v|slowly become less and less|Our food supplies began to *.|shrink,diminish,decrease|grow,increase|762 815 794 591 849 741
gracious|a|polite, kind and generous|The queen gave a * smile to the nervous boy.|courteous,kind|rude|672 800 944 713 916 619 570 894
evade|v|escape or avoid in a clever way|The robber tried to * the police by hiding in a bin.|dodge,avoid,elude|confront|597 722 772 783 815 638
lethargic|a|having no energy|The heat made everyone feel *.|sluggish,tired|energetic|816 773 703 807 535 702
serene|a|calm and peaceful|The lake was * in the early morning.|peaceful,calm,tranquil|agitated,stormy|507 618 867 746 609 692
impartial|a|treating everyone fairly and not taking sides|A referee must be *.|fair,unbiased,neutral|biased,unfair|769 896 792 579 779 670
`;
  raw.groups = `
1|fruit|apple,pear,plum,grape,cherry,lemon,mango,peach,melon,banana|vegetables,drinks
1|vegetables|carrot,potato,onion,cabbage,turnip,leek,parsnip,spinach,broccoli|fruit,drinks
1|colours|red,green,blue,yellow,purple,orange,brown,pink|shapes with straight sides,weather
2|shades of blue|navy,indigo,sapphire,azure,turquoise,cobalt|shades of red
2|shades of red|scarlet,crimson,ruby,cherry,maroon,vermilion|shades of blue
1|farm animals|cow,sheep,goat,pig,hen,horse,donkey|wild animals from Africa,insects,sea creatures
1|wild animals from Africa|lion,zebra,giraffe,elephant,hippopotamus,cheetah,gorilla|farm animals,birds of prey,insects
1|pets|hamster,rabbit,cat,dog,goldfish,budgie|wild animals from Africa,insects
1|parts of the face|nose,mouth,chin,cheek,forehead,eyebrow|parts of the leg,parts of the arm
1|parts of the leg|knee,ankle,thigh,shin,calf,heel|parts of the face,parts of the arm
2|parts of the arm|elbow,wrist,shoulder,forearm,palm,thumb|parts of the leg,parts of the face
1|clothes for your feet|sock,shoe,boot,slipper,sandal,trainer|hats
2|hats|cap,beret,bonnet,helmet,turban,bowler|clothes for your feet
1|furniture|table,chair,sofa,wardrobe,bookcase,bed,desk|rooms,tools
1|rooms|kitchen,bedroom,bathroom,attic,hall,cellar,lounge|furniture,homes for people
1|days|Monday,Tuesday,Thursday,Friday,Sunday,Wednesday|months,seasons
1|months|January,March,April,June,August,October,December|days,seasons
1|weather|rain,snow,fog,hail,sleet,drizzle,thunder|seasons,bodies of water
1|seasons|spring,summer,autumn,winter|months,weather
1|shapes with straight sides|triangle,square,pentagon,hexagon,rectangle,octagon|solid shapes
2|solid shapes|cube,sphere,cone,cylinder,pyramid,cuboid,prism|shapes with straight sides
1|musical instruments|piano,violin,flute,trumpet,drum,guitar,harp|tools,board and table games
2|instruments you blow|flute,trumpet,clarinet,oboe,trombone,recorder,tuba|instruments with strings
2|instruments with strings|violin,cello,harp,guitar,banjo,viola,lute|instruments you blow
1|things you ride in on the road|car,bus,lorry,van,taxi,coach,tractor|boats and ships,things that fly with an engine
1|boats and ships|yacht,canoe,ferry,dinghy,raft,barge,kayak|things you ride in on the road,things that fly with an engine
2|things that fly with an engine|helicopter,aeroplane,jet,rocket,airship|boats and ships,things you ride in on the road
1|birds|robin,sparrow,eagle,owl,swan,crow,pigeon,wren|insects,sea creatures
1|insects|ant,beetle,wasp,butterfly,moth,grasshopper,ladybird|birds,reptiles
2|birds that cannot fly|penguin,ostrich,emu,kiwi,rhea|birds of prey
2|birds of prey|eagle,hawk,falcon,kestrel,buzzard,osprey|birds that cannot fly
2|sea creatures|dolphin,whale,octopus,shark,lobster,starfish,seahorse|insects,farm animals
2|trees|oak,ash,beech,willow,birch,elm,sycamore,maple|flowers,vegetables
1|flowers|daisy,rose,tulip,daffodil,poppy,lily,bluebell|trees,vegetables
2|parts of a flower or plant|petal,stem,leaf,root,stalk,bud|insects,trees
1|jobs in a hospital|doctor,nurse,surgeon,porter,midwife|people who work with food,people who build and mend houses
2|people who build and mend houses|plumber,carpenter,electrician,plasterer,roofer,bricklayer|jobs in a hospital,people who work with food
2|people who work with food|baker,chef,butcher,waiter,greengrocer|people who build and mend houses,jobs in a hospital
1|tools|hammer,saw,drill,spanner,chisel,screwdriver,pliers|things for cooking,furniture
1|things for cooking|saucepan,ladle,whisk,grater,spatula,sieve,kettle|tools,furniture
2|drinks|milk,tea,coffee,juice,lemonade,cocoa,water|vegetables,things for cooking
2|metals|iron,copper,silver,gold,tin,lead,steel|jewels,kinds of cloth
3|jewels|ruby,emerald,diamond,sapphire,pearl,opal,topaz|metals,kinds of cloth
2|planets|Mars,Venus,Saturn,Jupiter,Neptune,Mercury,Uranus|continents,countries in Europe
2|continents|Africa,Asia,Europe,Antarctica,Australasia|planets,countries in Europe
2|countries in Europe|France,Spain,Italy,Germany,Poland,Greece,Portugal|continents,capital cities
2|capital cities|Paris,London,Rome,Madrid,Cairo,Damascus,Dublin,Edinburgh|countries in Europe,languages
2|languages|French,Arabic,Spanish,English,Greek,Welsh,Urdu|countries in Europe,capital cities
2|sports with a ball|football,tennis,cricket,rugby,netball,hockey,golf|water sports,board and table games
2|water sports|swimming,rowing,sailing,diving,surfing,canoeing|sports with a ball,board and table games
2|board and table games|chess,draughts,dominoes,ludo,backgammon|sports with a ball,water sports
2|units of length|metre,centimetre,kilometre,mile,inch,millimetre|units of weight,units of time
2|units of weight|gram,kilogram,tonne,ounce,pound|units of length,units of time
2|units of time|second,minute,hour,week,decade,century|units of length,units of weight
3|baby animals|calf,lamb,foal,cub,piglet,duckling,kitten,fawn|female animals,male animals
3|female animals|ewe,mare,sow,vixen,lioness,doe,hen|male animals,baby animals
3|male animals|ram,stallion,boar,bull,drake,stag,cockerel|female animals,baby animals
3|animal homes|den,sett,burrow,nest,hive,lair,drey|homes for people
3|homes for people|cottage,bungalow,flat,mansion,caravan,villa|animal homes
3|buildings where people worship|church,mosque,temple,synagogue,cathedral,chapel|homes for people
3|kinds of cloth|cotton,silk,wool,velvet,linen,denim,satin|metals,jewels
3|joining words|and,but,because,although,unless,whereas|words that show where
3|words that show where|under,above,beside,between,behind,beneath|joining words
3|names for groups of animals|herd,flock,swarm,pack,shoal,pride,litter|animal homes,baby animals
3|ways to walk|stroll,stride,march,plod,tiptoe,amble,trudge|ways to speak,ways to look
3|ways to speak|whisper,mutter,shout,murmur,yell,mumble,exclaim|ways to walk,ways to look
3|ways to look|stare,glance,peer,gaze,peek,glare|ways to speak,ways to walk
3|ways to cook|boil,fry,roast,bake,grill,steam,poach|ways to cut,ways to join
3|ways to cut|slice,chop,snip,carve,trim,shred|ways to join,ways to cook
3|ways to join|glue,tie,staple,stitch,nail,weld|ways to cut
3|ways to laugh|giggle,chuckle,snigger,cackle,titter,guffaw|ways to cry,ways to walk
4|ways to cry|sob,weep,wail,whimper,blubber,bawl|ways to laugh,ways to walk
3|words for big|huge,enormous,gigantic,massive,immense,vast,colossal|words for small
3|words for small|tiny,minute,miniature,little,wee|words for big
4|family members|uncle,aunt,cousin,nephew,niece,grandfather,sister|people who rule
4|people who rule|king,queen,emperor,sultan,president,tsar|family members,people who make art or music
4|parts of a book|chapter,index,cover,page,title,contents|parts of a ship,parts of a bicycle
4|parts of a castle|moat,drawbridge,battlements,dungeon,keep,turret|parts of a ship,parts of a bicycle
4|parts of a ship|mast,deck,anchor,rudder,cabin,hull,sail|parts of a castle,parts of a bicycle,parts of a book
4|parts of a bicycle|pedal,saddle,handlebars,brake,spoke,chain|parts of a ship,parts of a castle
4|things written in lines and verses|poem,sonnet,limerick,haiku,ballad|things you read for facts
4|things you read for facts|dictionary,atlas,encyclopedia,textbook,newspaper|things written in lines and verses
4|bodies of water|lake,ocean,river,pond,stream,lagoon,reservoir|high land
4|high land|hill,mountain,peak,ridge,summit|bodies of water
4|cold places and things|glacier,iceberg,blizzard,icicle,frost|high land
5|bones|skull,rib,spine,pelvis,femur,jaw|organs in the body
5|organs in the body|heart,lung,liver,kidney,brain,stomach|bones
5|reptiles|snake,lizard,crocodile,tortoise,turtle,alligator|amphibians,animals with a pouch
5|amphibians|frog,toad,newt,salamander|reptiles,animals with a pouch
5|animals with a pouch|kangaroo,koala,wombat,wallaby,opossum|reptiles,amphibians
5|angles and lines|acute,obtuse,reflex,parallel,perpendicular|shapes with straight sides,solid shapes
5|scientists who study one thing|botanist,zoologist,geologist,astronomer,biologist|people who make art or music
5|people who make art or music|sculptor,painter,composer,potter,musician|scientists who study one thing
5|words for brave|bold,valiant,fearless,courageous,intrepid,heroic|words for afraid
5|words for afraid|frightened,scared,terrified,timid,fearful|words for brave
5|words for clever|bright,brainy,intelligent,brilliant,shrewd|words for foolish
5|words for foolish|silly,daft,ridiculous,absurd,idiotic|words for clever
5|words for angry|furious,irate,livid,enraged,cross|words for calm
5|words for calm|tranquil,serene,peaceful,placid,composed|words for angry
`;
  raw.double = `
1|bark|woof,yap|trunk,twig|howl,leaf,branch,growl
1|bat|ball,racket|owl,moth|stick,glove,mouse,wing
1|ring|necklace,bracelet|call,phone|watch,chain,shout,brooch
1|light|lamp,torch|feathery,weightless|bulb,heavy,candle,thin
1|train|bus,coach|teach,coach|car,lesson,tram,learn
1|wave|sea,surf|signal,beckon|tide,hand,swim,point
1|park|garden,playground|stop,leave the car|drive,field,swing,road
1|fly|wasp,gnat|soar,glide|bee,wing,flap,spider
1|kind|gentle,caring|type,sort|nice,group,friendly,class
1|cold|chilly,icy|cough,sneeze|frost,flu,cool,ill
1|match|game,contest|candle,flame|lighter,race,burn,team
1|watch|clock,timer|look,observe|see,hour,wrist,stare
1|orange|lemon,lime|yellow,red|pink,apple,juice,green
1|bank|money,savings|river,stream|cash,shore,coin,edge
1|left|right,middle|gone,departed|away,side,went,wrong
1|point|tip,end|show,aim|sharp,finger,arrow,top
2|spring|summer,autumn|leap,bounce|winter,jump,coil,hop
2|rock|stone,boulder|sway,swing|pebble,roll,cradle,shake
2|bear|lion,wolf|carry,support|tiger,stand,fur,hold
2|nail|finger,toe|hammer,screw|thumb,wood,hand,drill
2|seal|walrus,otter|close,shut|whale,stick,lock,fish
2|crane|heron,stork|lift,hoist|swan,digger,pull,tower
2|pupil|student,learner|eye,iris|child,class,teacher,lash
2|palm|hand,wrist|coconut,date|finger,tree,beach,fist
2|trunk|elephant,tusk|suitcase,chest|tail,bag,tree,box
2|glass|cup,mug|window,mirror|plate,door,drink,pane
2|letter|note,postcard|alphabet,vowel|word,stamp,sound,parcel
2|spell|magic,charm|write,letters|witch,read,curse,word
2|star|planet,moon|actor,celebrity|sun,singer,sky,film
2|table|chair,desk|chart,graph|stool,list,shelf,number
2|scales|fish,snake|weigh,balance|fins,measure,skin,kitchen
2|jam|honey,marmalade|traffic,queue|butter,block,toast,crowd
2|note|message,memo|music,tune|letter,song,sound,card
2|bill|beak,mouth|payment,invoice|feather,money,price,wing
2|key|lock,door|piano,note|handle,music,open,bolt
2|foot|toe,heel|inch,yard|leg,metre,shoe,mile
2|story|tale,fable|report,article|book,floor,news,poem
2|race|run,sprint|hurry,rush|win,walk,track,slow
3|fair|just,equal|carnival,market|light,right,circus,even
3|fine|well,healthy|penalty,charge|good,sunny,ticket,sharp
3|mean|unkind,nasty|average,total|cruel,number,selfish,middle
3|present|gift,treat|here,attending|absent,parcel,now,party
3|sink|basin,bath|drop,descend|tap,float,fall,wash
3|stamp|letter,envelope|tread,trample|post,kick,card,crush
3|tie|scarf,collar|draw,equal|shirt,knot,win,rope
3|file|folder,binder|rasp,saw|paper,nail,drawer,tool
3|pitch|field,ground|throw,toss|player,tent,catch,tar
3|mine|yours,hers|quarry,pit|coal,ours,cave,dig
3|date|day,month|fig,raisin|year,prune,plum,time
3|bow|arrow,quiver|ribbon,knot|bend,target,tie,shoot
3|row|line,queue|paddle,oar|boat,column,argue,swim
3|swallow|robin,martin|gulp,drink|sparrow,chew,eat,wing
3|ruler|king,queen|measure,straight|metre,emperor,pencil,line
3|club|team,society|bat,stick|group,golf,hammer,member
3|down|below,under|feathers,fluff|up,pillow,wool,low
3|hide|conceal,cover|skin,leather|seek,fur,bury,wool
3|kid|goat,lamb|child,youngster|calf,baby,joke,sheep
3|last|final,end|continue,endure|first,late,shoe,stay
3|mole|badger,shrew|freckle,spot|rat,skin,hole,mark
3|pound|penny,shilling|beat,thump|ounce,coin,hit,weight
3|punch|hit,strike|juice,squash|kick,drink,fist,lemonade
3|safe|secure,protected|vault,strongbox|sound,lock,money,careful
3|second|minute,hour|next,runner-up|first,day,third,time
3|square|triangle,circle|plaza,courtyard|cube,market,shape,street
3|tank|aquarium,cistern|army,gun|fish,pond,soldier,barrel
3|tap|knock,pat|basin,plughole|hit,water,door,pipe
3|toast|bread,crumpet|cheers,drink|butter,jam,speech,roll
3|well|healthy,fit|spring,source|ill,bucket,water,good
4|address|house,street|speech,talk|letter,road,name,lecture
4|arms|legs,shoulders|weapons,guns|hands,army,swords,sleeves
4|board|plank,timber|embark,enter|wood,chalk,ship,sail
4|bolt|lock,latch|dash,flee|door,screw,run,lightning
4|bright|clever,intelligent|sunny,shining|dull,smart,light,colour
4|capital|city,Paris|letter,large|town,small,money,country
4|change|alter,adjust|coins,pennies|money,swap,notes,different
4|charge|price,fee|rush,attack|battery,cost,run,bull
4|clear|transparent,see-through|obvious,plain|glass,tidy,empty,cloudy
4|column|pillar,post|list,row|stone,line,newspaper,building
4|current|tide,flow|present,modern|raisin,river,now,electric
4|draw|sketch,paint|tie,level|pencil,pull,win,picture
4|drop|fall,plunge|bead,drip|rain,lift,water,spill
4|express|say,state|fast,rapid|train,tell,quick,slow
4|firm|hard,solid|company,business|strong,shop,soft,office
4|flat|level,even|apartment,home|tyre,smooth,house,bumpy
4|general|captain,major|usual,common|army,soldier,special,wide
4|grave|serious,solemn|tomb,burial|sad,stone,funny,church
4|ground|earth,soil|crushed,milled|floor,coffee,field,dug
4|head|skull,brain|leader,boss|hair,teacher,neck,top
4|issue|problem,matter|edition,copy|tissue,magazine,trouble,give
4|land|ground,country|touch down,arrive|sea,fly,field,airport
4|lead|guide,direct|front,first|follow,dog,metal,winner
4|leaves|goes,departs|foliage,petals|stays,trees,twigs,autumn
4|lie|fib,untruth|recline,rest|truth,sit,bed,trick
4|mark|spot,stain|grade,score|pen,level,dirt,paint
4|mould|fungus,mildew|shape,form|damp,cheese,clay,jelly
4|order|command,instruct|tidiness,arrangement|menu,soldier,mess,sort
4|patient|calm,tolerant|invalid,sufferer|doctor,waiting,ill,quiet
4|plain|simple,ordinary|prairie,grassland|aeroplane,fancy,field,clear
4|plant|bush,flower|sow,bury|tree,garden,seed,dig
4|plot|scheme,plan|story,tale|garden,trick,end,land
5|refuse|decline,reject|rubbish,litter|accept,bin,deny,waste
5|content|happy,satisfied|filling,inside|sad,box,full,pleased
5|minute|tiny,small|hour,second|clock,huge,day,moment
5|object|thing,item|protest,disagree|toy,argue,agree,article
5|desert|abandon,leave|sand,Sahara|pudding,camel,stay,hot
5|entrance|door,gate|delight,charm|exit,hall,bore,magic
5|console|comfort,soothe|panel,controls|upset,screen,game,calm
5|subject|topic,theme|citizen,follower|king,lesson,maths,object
5|novel|book,story|new,original|page,old,author,strange
5|season|summer,winter|flavour,salt|spring,pepper,month,cook
5|sentence|phrase,clause|punishment,term|word,prison,judge,verb
5|sound|noise,tone|healthy,reliable|ear,music,quiet,strong
5|staff|workers,employees|stick,rod|boss,wizard,office,cane
5|stable|firm,steady|barn,sty|horse,wobbly,strong,hay
5|stern|strict,severe|back,rear|bow,kind,ship,front
5|store|shop,market|save,keep|buy,cupboard,spend,goods
5|stroke|pat,caress|swimming,backstroke|hit,cat,dive,crawl
5|suit|jacket,trousers|fit,match|dress,hearts,tie,please
5|temple|church,mosque|forehead,brow|pray,ear,Greek,head
5|trip|journey,outing|stumble,fall|holiday,slip,walk,travel
5|volume|loudness,noise|book,edition|capacity,radio,page,quiet
5|yard|foot,inch|courtyard,garden|metre,farm,mile,fence
5|major|important,main|captain,colonel|minor,soldier,big,king
5|racket|din,noise|bat,club|tennis,quiet,ball,shout
5|bluff|cliff,headland|pretend,deceive|coast,trick,lie,card
5|grate|fireplace,hearth|shred,scrape|cheese,great,slice,coal
5|hail|sleet,snow|greet,call|rain,taxi,storm,wave
5|harbour|port,dock|shelter,hide|ship,boat,cave,protect
5|litter|rubbish,waste|puppies,kittens|bin,nest,brood,mess
5|perch|branch,roost|trout,pike|bird,salmon,sit,cod
5|pine|fir,spruce|long,yearn|oak,wish,needle,wood
5|pole|rod,stick|north,south|flag,ice,equator,tent
5|quarry|mine,pit|prey,victim|stone,hunter,hole,target
5|spoke|said,talked|wheel,rim|told,tyre,shout,bicycle
5|steer|guide,direct|bull,ox|drive,wheel,cow,push
5|tender|soft,gentle|sore,painful|tough,kind,meat,hurt
5|utter|say,speak|complete,total|whole,shout,word,full
`;
  raw.links = `
1|A and B are opposites|hot:cold,up:down,big:small,open:closed,wet:dry,early:late,full:empty,heavy:light,happy:sad,fast:slow,loud:quiet,thick:thin,above:below,push:pull,first:last,old:young|below/down,late/last
1|A young B is called a A|calf:cow,lamb:sheep,foal:horse,cub:bear,kitten:cat,puppy:dog,chick:hen,piglet:pig,duckling:duck,kid:goat,fawn:deer,cygnet:swan,owlet:owl,tadpole:frog|hen/duck/swan/owl,cat/dog/bear
1|A A has a B for its home|bird:nest,bee:hive,rabbit:burrow,spider:web,horse:stable,dog:kennel,pig:sty,lion:den,badger:sett,squirrel:drey,king:palace|den/burrow/sett/drey,nest/drey/hive/web
1|You wear a A on your B|hat:head,glove:hand,shoe:foot,ring:finger,scarf:neck,belt:waist,watch:wrist,sock:foot,helmet:head|hand/finger/wrist,head/neck
1|You use your A to B|eye:see,ear:hear,nose:smell,tongue:taste,leg:walk,teeth:chew,finger:touch|
1|A is the colour of B|green:grass,yellow:bananas,white:snow,red:strawberries,blue:sky,black:coal,orange:carrots,brown:chocolate|
2|A A is part of a B|page:book,wheel:car,petal:flower,finger:hand,toe:foot,branch:tree,sail:yacht,key:piano,lens:camera,sleeve:shirt,rung:ladder,link:chain,brick:wall,feather:wing,string:guitar|car/yacht,guitar/piano,flower/tree
2|A A uses a B at work|painter:brush,carpenter:saw,writer:pen,gardener:spade,tailor:needle,photographer:camera,chef:oven,astronomer:telescope,fisherman:net,blacksmith:anvil|oven/anvil,camera/telescope,saw/spade
2|A A works in a B|teacher:school,doctor:hospital,farmer:field,sailor:ship,baker:bakery,actor:theatre,judge:court,miner:mine,scientist:laboratory,pilot:cockpit,librarian:library|school/library,laboratory/hospital/theatre
2|A A makes B|baker:bread,tailor:clothes,potter:pots,poet:poems,cobbler:shoes,composer:music,bee:honey,author:books|poems/books
2|The sound that a A makes is a B|cat:miaow,cow:moo,sheep:bleat,lion:roar,duck:quack,horse:neigh,snake:hiss,wolf:howl,pig:grunt,owl:hoot|miaow/hiss
2|You keep B in a A|purse:money,wardrobe:clothes,library:books,garage:cars,vase:flowers,teapot:tea,fridge:food,album:photographs,quiver:arrows,wallet:banknotes|money/banknotes/photographs,books/photographs
3|A means nearly the same as B|big:large,fast:quick,begin:start,shut:close,shout:yell,ill:sick,rich:wealthy,simple:easy,jump:leap,brave:bold,gift:present,error:mistake,cry:weep,sleepy:drowsy,finish:end|weep/yell,close/end
3|A group of B is called a A|flock:sheep,herd:cows,shoal:fish,pack:wolves,swarm:bees,pride:lions,litter:puppies,fleet:ships,choir:singers,crew:sailors,library:books,bunch:grapes,colony:ants|sheep/cows,ants/bees,wolves/puppies/lions,singers/sailors
3|A is the female word that goes with B|queen:king,aunt:uncle,duchess:duke,niece:nephew,mare:stallion,ewe:ram,vixen:fox,lioness:lion,princess:prince,heroine:hero,daughter:son,goddess:god,empress:emperor,cow:bull|
3|A is the past of B|went:go,ran:run,saw:see,ate:eat,wrote:write,flew:fly,swam:swim,thought:think,bought:buy,caught:catch,drank:drink,broke:break,knew:know,took:take,gave:give,rode:ride|
3|A means more than one B|mice:mouse,geese:goose,children:child,teeth:tooth,feet:foot,women:woman,men:man,leaves:leaf,wolves:wolf,knives:knife,oxen:ox,loaves:loaf,shelves:shelf|
3|A is made from B|bread:flour,butter:milk,paper:wood,glass:sand,jumper:wool,raisin:grapes,cheese:milk,chocolate:cocoa,candle:wax,omelette:eggs,crisps:potatoes,window:glass,tyre:rubber|milk/cocoa/flour/eggs,wood/glass
4|A is measured in B|time:hours,length:metres,weight:grams,temperature:degrees,angle:degrees,volume:litres,area:square metres,speed:miles per hour|
4|B is the capital city of A|France:Paris,Spain:Madrid,Italy:Rome,Egypt:Cairo,Syria:Damascus,Ireland:Dublin,Scotland:Edinburgh,Wales:Cardiff,Germany:Berlin,Greece:Athens,Japan:Tokyo,Portugal:Lisbon|
4|People in A speak B|France:French,Spain:Spanish,England:English,Greece:Greek,Poland:Polish,Syria:Arabic,Germany:German,Italy:Italian,Turkey:Turkish,Wales:Welsh,China:Mandarin|English/Welsh
4|A A is somebody who studies B|astronomer:stars,zoologist:animals,botanist:plants,geologist:rocks,historian:the past,mathematician:numbers,linguist:languages,meteorologist:weather|
4|A is much stronger than B|scorching:warm,freezing:cool,gigantic:big,tiny:small,starving:hungry,furious:cross,terrified:afraid,exhausted:tired,filthy:dirty,ancient:old,soaked:damp,delighted:pleased,hilarious:funny,adore:like,gale:breeze,sprint:jog|cross/pleased,tired/hungry
4|A comes just before B|Monday:Tuesday,April:May,morning:afternoon,spring:summer,seventh:eighth,August:September,breakfast:lunch,second:third,Friday:Saturday,November:December,autumn:winter|December/winter,afternoon/lunch
4|A A does the job of a B|kettle:boil,oven:bake,freezer:freeze,knife:cut,ruler:measure,scales:weigh,pen:write,towel:dry,broom:sweep,eraser:rub out,glue:stick|measure/weigh,boil/bake,write/rub out
4|You find a A in the B|whale:ocean,camel:desert,penguin:Antarctic,monkey:jungle,cactus:desert,star:sky,shell:beach,mole:ground|beach/ocean/Antarctic,ground/desert/jungle
5|A is the noun that goes with B|strength:strong,length:long,width:wide,height:high,depth:deep,bravery:brave,honesty:honest,beauty:beautiful,anger:angry,warmth:warm,freedom:free,wisdom:wise,truth:true,youth:young,patience:patient,danger:dangerous|
5|A is a kind of B|poodle:dog,oak:tree,salmon:fish,violin:instrument,diamond:jewel,iron:metal,tennis:sport,beetle:insect,robin:bird,cheddar:cheese,sofa:furniture,rose:flower,trousers:clothing,python:snake,novel:book,waltz:dance|
5|A sounds the same as B|knight:night,flour:flower,right:write,sea:see,hair:hare,pear:pair,tail:tale,mail:male,wait:weight,whole:hole,plane:plain,stare:stair,peace:piece,meet:meat,brake:break,sale:sail,cereal:serial,current:currant|
5|A is B spelt backwards|pots:stop,was:saw,live:evil,drawer:reward,stressed:desserts,star:rats,net:ten,deer:reed,parts:strap,loop:pool,snap:pans,trap:part,ward:draw,keep:peek|
5|A A works with B|author:books,surgeon:patients,florist:flowers,jockey:horses,optician:eyes,dentist:teeth,jeweller:gems,conductor:an orchestra,referee:a match,chef:food,vet:animals|patients/teeth/eyes/animals,horses/animals,books/an orchestra
6|A is the opposite of B|expand:contract,ascend:descend,victory:defeat,ancient:modern,generous:selfish,accept:reject,arrive:depart,scarce:plentiful,conceal:reveal,rigid:flexible,transparent:opaque,temporary:permanent,optimistic:pessimistic,attack:defend,increase:decrease,vertical:horizontal,maximum:minimum,interior:exterior|contract/decrease/descend
6|A means nearly the same as B|abundant:plentiful,concise:brief,conceal:hide,commence:begin,vacant:empty,courteous:polite,weary:tired,hazard:danger,remedy:cure,odour:smell,prohibit:forbid,summit:peak,robust:sturdy,timid:shy,diligent:hardworking,reluctant:unwilling,tranquil:calm,vanquish:defeat|weep/yell,close/end
6|A A is where B are kept|aquarium:fish,aviary:birds,museum:exhibits,granary:grain,apiary:bees,orchard:fruit trees,vineyard:grapevines,arsenal:weapons,gallery:paintings,stable:horses,hangar:aeroplanes|exhibits/paintings,fruit trees/grapevines
6|A A lacks B|coward:courage,beggar:money,fool:wisdom,bully:kindness,miser:generosity,desert:water,orphan:parents,vacuum:air|courage/kindness/generosity
`;
  raw.near21 = `
greedy,delighted,chief|regular,main,elegant|21
collapse,interrupt,boast|brag,save,drag|20
offer,doze,beckon|compliment,accuse,give|02
flee,cheat,chatter|natter,hate,plan|20
brilliant,generous,nervous|dazzling,aged,missing|00
interrupt,grip,cheat|harm,trick,crumple|21
hazard,obstacle,rescue|fury,danger,blizzard|01
compete,stare,chuckle|giggle,snooze,copy|20
decide,divide,drag|deceive,reject,choose|02
fierce,brave,comfortable|bold,weary,lively|10
genuine,content,alert|shallow,watchful,recognisable|21
dislike,refuse,encourage|beat,nap,hate|02
admire,convince,hoard|respect,arrange,decide|00
adore,create,fade|insist,make,bellow|11
caution,companion,gale|care,hunger,daybreak|00
greedy,brief,familiar|alike,short,strong|11
bitter,rare,curious|drowsy,fearful,sharp|02
expert,chore,glimpse|snowstorm,task,trip|11
weary,stubborn,shallow|giving,obstinate,snug|11
repair,flicker,drag|groan,crumble,pull|22
patient,polite,brave|tired,calm,cosy|01
cure,border,disaster|bravery,challenge,boundary|12
dawdle,gather,beckon|gnaw,signal,disintegrate|21
defeat,fasten,refuse|increase,decline,pull|21
pretend,complete,flicker|nap,near,finish|12
dawdle,mock,bloom|flower,rattle,dodge|20
deceive,adore,mix|aid,love,allow|11
boast,search,repair|mend,love,vow|20
familiar,content,selfish|massive,annual,greedy|22
protect,bloom,annoy|rejoice,swindle,guard|02
journey,companion,chore|trip,ancestor,caution|00
breeze,disguise,grief|wind,hunger,nuisance|00
injure,encounter,amuse|gesture,entertain,persuade|21
arrange,hesitate,invade|organise,respect,finish|00
fragile,peculiar,ripe|livid,delicate,distant|01
generous,shallow,dull|moist,away,kind|02
villain,fury,mistake|scoundrel,starvation,shortage|00
honest,deserted,puzzled|empty,shy,tired|10
mix,adore,explore|vie,volunteer,investigate|22
absent,brisk,sensible|regular,quick,naked|11
amuse,appear,cling|emerge,boast,gesture|10
deceive,capture,crush|search,squash,conceal|21
divide,forgive,doubt|promise,damage,split|02
brief,crowded,feeble|packed,stale,familiar|10
prepare,collect,hesitate|excuse,ready,raid|01
bleak,peculiar,brave|spiky,whole,dreary|02
rapid,jolly,absent|eager,weak,away|22
bloom,cling,flourish|grip,tow,complain|10
`;
  raw.near22 = `
peril,ancestor,harbour|naughtiness,port,cure|21
region,oath,grief|odour,breeze,promise|12
remarkable,rural,jolly|grave,merry,gloomy|21
skilful,loyal,flexible|faithful,solitary,disloyal|10
dissolve,thrust,oppose|enhance,peer,resist|22
glimpse,obstacle,famine|barrier,courage,help|10
grumble,hurry,forbid|stare,moan,cling|01
rural,ravenous,hideous|charming,ugly,lovely|21
pounce,terrify,mourn|defrost,carry,grieve|22
breeze,monarch,enemy|disguise,ruler,muddle|11
conquer,occur,bloom|surrender,irritate,defeat|02
mimic,intend,damage|rejoice,loathe,imitate|02
graceful,radiant,lazy|idle,hardworking,sly|20
complain,fling,collapse|grumble,thrive,pale|00
incredible,sacred,aware|unbelievable,aged,believable|00
crowd,cure,border|trial,remedy,opponent|11
deceive,glide,damage|harm,repair,comfort|20
opponent,jumble,remedy|promise,muddle,nightmare|11
charming,permanent,hostile|unfriendly,friendly,reckless|20
convince,conquer,discover|persuade,value,natter|00
mock,leap,investigate|gather,shout,explore|22
provide,sparkle,invent|occupy,create,hesitate|21
ancestor,grief,jumble|happiness,clue,sorrow|12
challenge,quest,dusk|dawn,conclusion,twilight|22
crafty,hilarious,considerate|puzzled,cunning,honest|01
foreign,motionless,exhausted|native,remarkable,overseas|02
invade,starve,neglect|quarrel,attack,defeat|01
bold,mysterious,neat|everlasting,spiky,tidy|22
inspect,prowl,compete|aid,examine,request|01
marsh,panic,muddle|mess,ruler,naughtiness|20
instant,calm,exhausted|devoted,refreshed,weary|22
cheat,depart,promise|destroy,invent,leave|12
dawn,grief,harbour|sunrise,sovereign,hurdle|00
spiteful,mysterious,numerous|treacherous,few,many|22
sacrifice,chuckle,improve|better,supply,visualise|20
chief,incredible,considerate|thoughtful,new,inconsiderate|20
mimic,strain,launch|start,land,happen|20
intelligent,hostile,murky|new,considerate,clever|02
solitary,keen,considerate|unbelievable,eager,reluctant|11
clatter,assist,hesitate|pause,adore,provide|20
blizzard,ancestor,fury|mission,rage,calmness|21
linger,forbid,conceal|hide,dodge,reveal|20
obvious,meek,grim|former,blameless,bleak|22
intend,haul,occur|melt,drag,push|11
custom,flaw,ordeal|pest,fault,mob|11
request,inhabit,postpone|occupy,spring,shimmer|10
triumph,odour,lack|job,nightfall,smell|12
selfish,aware,content|perfect,satisfied,unhappy|21
`;
  raw.near23 = `
secure,radiant,vacant|frequent,unsafe,safe|02
wail,strain,investigate|overwork,accompany,relax|10
transparent,bizarre,stifling|opaque,proper,clear|02
wilt,predict,thrive|accelerate,leave,forecast|12
vacant,abrupt,vigorous|empty,dangerous,expert|00
mimic,quench,request|nibble,satisfy,forecast|11
swarm,opportunity,portion|share,whole,sadness|20
prosper,dissolve,sulk|dare,fail,succeed|02
graceful,severe,sufficient|harsh,gentle,audible|10
scent,panic,remedy|cure,cloud,storm|20
scarce,artificial,sincere|abundant,rare,enthusiastic|01
route,quantity,outcome|mischief,amount,costume|11
hostile,jolly,skilful|rash,unskilled,expert|22
soothe,ascend,request|calm,irritate,convince|00
victory,peril,barrier|defeat,win,misery|01
distress,compassion,witness|amount,expedition,observer|22
adapt,scatter,glisten|gather,sprinkle,raid|11
rival,trek,verdict|sovereign,competitor,partner|01
destitute,constant,vivid|dull,bright,treacherous|21
startle,hoard,request|ask,attract,flee|20
obvious,steady,transparent|stable,damp,unsteady|10
possess,seize,roam|hurl,wander,struggle|21
crevice,voyage,witness|joy,victory,journey|12
bland,vigorous,treacherous|obvious,energetic,weak|11
approve,resist,pester|oppose,build,surrender|10
victory,sympathy,quest|odour,costume,search|22
shatter,gnaw,improve|smash,starve,swing|00
unique,treacherous,devious|numb,matchless,common|01
swarm,chasm,triumph|victory,barrier,failure|20
witty,tranquil,slender|noisy,deserted,calm|12
daunting,prompt,valiant|cowardly,brave,skilled|21
dread,wilt,roam|escort,bloom,droop|12
brutal,stray,tedious|exciting,evident,dull|22
contribute,loathe,tease|taunt,halt,start|20
stern,tedious,slender|slim,thick,ideal|20
struggle,vibrate,adapt|give,ponder,shake|12
seize,remain,pounce|leave,stay,fly|11
soar,struggle,prowl|rise,provide,waver|00
plunge,hesitate,suspect|dive,resemble,rise|00
adapt,reveal,vibrate|show,hide,ascend|10
stroll,pursue,irritate|chase,melt,wither|10
monarch,barrier,route|risk,way,quest|21
thaw,scowl,condemn|stroll,defer,melt|02
converse,possess,withdraw|burn,retreat,advance|21
consume,surrender,commence|yield,resist,choke|10
plentiful,stern,conceited|first,silly,strict|12
bland,shabby,treacherous|matchless,dangerous,safe|21
squabble,devour,unite|shake,separate,join|22
`;
  raw.near24 = `
coax,consume,transform|yield,eat,confuse|11
devoted,bulky,dejected|large,unnamed,stifling|10
audible,spacious,destitute|inaudible,hearable,sufficient|01
witness,boundary,dispute|trick,agreement,argument|22
eternal,drab,drastic|hardworking,lofty,extreme|22
exaggerate,dominate,devastate|control,demand,follow|10
ample,sincere,eccentric|sufficient,glum,insufficient|00
wealthy,efficient,abrupt|sudden,precise,superb|20
consume,accelerate,request|quicken,brake,stay|10
trudge,evaporate,comprehend|infuriate,understand,misunderstand|21
incessant,eccentric,lush|odd,terrible,eloquent|10
swerve,contradict,detest|push,agree,oppose|12
cultivate,yield,consume|submit,exile,amaze|10
gullible,crucial,bland|candid,vital,genuine|11
disperse,condemn,coax|gain,scatter,hurry|01
extinct,discreet,daunting|encouraging,frightening,dangerous|21
weird,discreet,dormant|tactful,indiscreet,unaware|10
betray,withdraw,deny|ascend,deceive,endure|01
demolish,dwindle,hamper|separate,embark,destroy|02
confess,cower,gloat|gather,admit,waver|01
assemble,torment,converse|gather,tramp,scatter|00
exasperate,deter,transform|hesitate,discourage,imprison|11
compel,strive,baffle|force,approve,devastate|00
delicate,bizarre,diligent|ajar,tough,fragile|02
disdain,fraud,culprit|offender,barrier,agony|20
devastate,disclose,extend|reveal,captivate,howl|10
contradict,adapt,bustle|adjust,separate,prevent|10
conceited,vast,awkward|easy,vigorous,clumsy|22
whirl,decline,hamper|hesitate,decrease,increase|11
gruff,famished,constant|continuous,useful,occasional|20
detain,emerge,divert|disclose,astonish,redirect|22
yearn,endeavour,distort|bend,release,straighten|20
cultivate,astonish,approve|decline,amaze,quiver|11
detest,wobble,approve|disapprove,agree,whine|21
arrogant,radiant,abundant|plentiful,scarce,dingy|20
burden,affection,quest|fondness,dislike,gap|10
barrier,antique,dismay|heirloom,scent,burden|10
brittle,dejected,authentic|genuine,tame,false|20
confident,crude,devious|rough,perfect,glum|10
dismay,consequence,fugitive|confusion,period,disappointment|02
atrocious,eternal,vain|excellent,dreadful,intentional|01
dingy,crucial,frank|gloomy,assured,fleeting|00
crevice,excess,antique|aim,gusto,crack|02
detach,endure,expand|separate,betray,frustrate|00
casual,efficient,coarse|disorderly,drab,effective|12
tease,confess,conserve|threaten,waste,save|22
fragment,exterior,disgrace|torment,fence,shame|22
dwindle,intimidate,divert|shrink,soak,display|00
`;
  raw.near25 = `
despair,fragment,enigma|hoax,whole,piece|12
hamper,emerge,flatter|appear,disappear,hate|10
elude,refrain,inspire|encourage,repair,discourage|20
eloquent,inevitable,ample|curious,articulate,rough|01
dispute,outrage,jeopardy|danger,safety,respect|20
haughty,famished,gullible|arrogant,crucial,important|00
impeccable,gracious,imminent|eccentric,perfect,nocturnal|01
impertinent,evident,eloquent|obvious,unnamed,unclear|10
implore,evade,gloat|refuse,crow,hinder|21
haven,era,affection|suffering,age,excess|11
docile,merciful,legible|readable,illegible,insolent|20
gruelling,humid,formidable|malevolent,disobedient,damp|12
pungent,discreet,intact|complicated,drab,whole|22
meagre,infinite,industrious|charming,endless,jubilant|11
genial,humid,impeccable|unfriendly,arrogant,friendly|02
fabricate,exceed,contradict|contemplate,admit,surpass|12
premature,formidable,lenient|merciful,haughty,strict|20
infamous,eternal,regal|notorious,methodical,cheeky|00
persevere,gleam,detect|begin,obey,glow|12
gruff,mediocre,intrepid|meticulous,open,hoarse|02
jovial,methodical,essential|gloomy,inactive,jolly|02
elaborate,flustered,malicious|spiteful,skinny,ecstatic|20
revolt,loom,presume|die,emerge,hamper|11
devoted,delicate,futile|adventurous,starving,useless|22
gracious,imminent,humid|aware,rude,courteous|02
inspire,distort,intrigue|fascinate,restore,bore|20
inflate,ravage,negotiate|remember,deflate,expand|02
industrious,ferocious,forlorn|lonely,cheerful,nasty|20
extinct,lush,ferocious|living,unhappy,dead|02
meagre,immaculate,modest|scanty,humid,generous|00
hinder,expose,extend|help,surpass,hamper|02
exotic,momentous,hospitable|welcoming,nocturnal,inhospitable|20
approve,exasperate,evaporate|challenge,crash,dry|22
insipid,luminous,hospitable|glowing,lonely,dark|10
gullible,humane,extinct|unsteady,cruel,kind|12
ludicrous,fertile,pessimistic|ridiculous,sensible,notorious|00
liberate,intervene,provoke|free,sustain,reprimand|00
exquisite,gullible,impudent|polite,productive,cheeky|22
ludicrous,bulky,ferocious|tame,fierce,diverse|21
chasm,esteem,commotion|respect,contempt,obstacle|10
intrepid,conspicuous,ghastly|horrible,sad,pleasant|20
legible,ajar,elated|overjoyed,frugal,dejected|20
intense,resourceful,plausible|understandable,extreme,mild|01
edible,gaunt,lofty|low,rash,high|22
confident,famished,lucid|starving,full,brittle|10
precise,pessimistic,industrious|outspoken,reckless,hardworking|22
inflate,nestle,fracture|break,mend,live|20
glum,naive,precise|cheerful,gloomy,generous|01
`;
  raw.near26 = `
unanimous,parched,petty|united,divided,haughty|00
perceive,retrieve,renovate|notice,recline,avert|00
precede,restrain,instruct|scrutinise,withdraw,control|12
prohibit,salvage,nestle|brighten,snuggle,continue|21
resent,pacify,relinquish|refuse,anger,calm|12
puny,nocturnal,insolent|weak,candid,strong|00
melancholy,resilient,inadequate|sad,precarious,silly|00
persist,ravage,rebuke|continue,humiliate,negotiate|00
obsolete,regal,secluded|scanty,private,busy|21
refrain,presume,manoeuvre|hinder,abstain,refresh|01
surplus,prejudice,precipice|excess,trick,sanctuary|00
inspire,preserve,intrude|keep,light,destroy|10
modest,vigilant,precise|watchful,believable,careless|10
wary,parched,opaque|inactive,cautious,trusting|01
resume,retrieve,quell|recoil,crush,resent|21
revive,rebuke,revolt|insist,praise,scold|12
recollect,ignite,recede|die,retreat,ravage|21
ornate,repulsive,punctual|significant,thoughtful,prompt|22
rouse,replenish,prevent|sustain,interest,wake|02
ornate,plausible,fleeting|decorated,simple,dependable|00
prevail,relish,instruct|restore,triumph,restock|01
intrude,restrict,recline|persist,limit,instruct|11
ridicule,humiliate,propel|drive,mutiny,beg|20
replica,ruse,privilege|trick,guilt,predicament|10
precarious,genial,mutual|shared,confused,lovely|20
savage,monotonous,subtle|remarkable,obvious,slight|22
malevolent,pompous,irate|undamaged,haughty,careful|11
submerge,prolong,recollect|surface,prevent,sink|02
mediocre,sombre,placid|doubtful,gloomy,cheerful|11
stationary,sinister,shrewd|clever,plausible,common|20
sanctuary,predicament,ruse|plight,ravine,contempt|10
passive,plausible,forlorn|obscure,firm,inactive|02
persist,relinquish,revolt|remember,obey,rebel|22
lush,passive,sullen|sulky,shallow,cheerful|20
realm,hoax,precaution|honour,safeguard,danger|21
sinister,leisurely,negligent|astute,superficial,threatening|02
retrieve,rebel,thwart|revolt,obey,squander|10
repulsive,precise,languid|lush,profound,exact|12
nourish,instruct,resent|begrudge,dive,extend|20
saunter,revolt,provoke|anger,recede,calm|20
puny,laborious,parched|soaked,gloomy,dry|22
naive,unanimous,serene|painstaking,lethargic,peaceful|22
methodical,obsolete,inept|outdated,modern,tranquil|10
savage,primitive,picturesque|pretty,unreadable,minor|20
negligent,outspoken,luscious|careless,grey,unreadable|00
infamous,perilous,momentous|laborious,limitless,dangerous|12
scrutinise,overwhelm,relinquish|fascinate,surrender,keep|21
precarious,ruthless,ominous|ingenious,cruel,powerful|11
`;
  raw.opp21 = `
hoard,increase,dawdle|decrease,console,create|10
absent,identical,chief|present,ready,agile|00
rare,generous,nervous|aged,bitter,calm|22
disaster,feast,border|trial,glimpse,centre|22
begin,quarrel,appear|vanish,squeak,accept|20
fragile,honest,lonely|dishonest,bitter,delighted|10
arrange,stare,flee|haul,show,disturb|02
absent,extraordinary,comfortable|eerie,weary,uncomfortable|22
glide,fasten,grip|tour,drench,unfasten|12
gentle,lonely,miserable|rough,crafty,aware|00
merge,accept,mix|linger,refuse,whisper|11
create,promise,stumble|beckon,reject,destroy|02
curious,brave,bare|innocent,hasty,covered|22
ancient,crafty,furious|honest,calm,cold|21
gather,bellow,assist|brag,attack,scatter|02
absent,annual,generous|mean,anxious,thrilled|20
curious,clumsy,brave|grateful,silent,uninterested|02
calm,jealous,peculiar|enormous,friendless,stormy|02
divide,whisper,chatter|settle,pretend,join|02
brilliant,enormous,chilly|uncommon,tiny,interested|11
obvious,merry,chilly|scarce,truthful,warm|22
selfish,brief,content|generous,practical,full|00
search,annoy,whisper|attract,shout,combine|21
bold,lonely,furious|shallow,patient,timid|02
repair,quarrel,amuse|break,visualise,let|00
hesitate,grip,flicker|release,heave,pull|10
hostile,aware,fragile|unaware,quick,tranquil|10
capture,annoy,flicker|release,peek,lessen|00
grateful,distant,dull|sour,awkward,near|12
jagged,brisk,entire|timid,jealous,slow|12
search,dislike,attract|support,repel,squeak|21
spare,ripe,fierce|energetic,massive,gentle|22
forgive,quarrel,linger|brag,leave,avoid|21
faint,aware,extraordinary|strong,creepy,selfish|00
collapse,quarrel,comfort|agree,tempt,grip|10
reduce,encourage,grip|discourage,flicker,go|10
peculiar,patient,comfortable|impatient,delightful,deserted|10
clumsy,brave,cunning|cowardly,cold,energetic|10
ancient,furious,sturdy|flimsy,attentive,unhappy|20
bloom,offer,explore|occupy,stir,refuse|12
conquer,display,approach|retreat,grumble,harm|20
curious,weary,patient|overjoyed,sensible,fresh|12
damp,ripe,sensible|enraged,dry,breakable|01
rare,nervous,bold|friendless,sour,common|02
chuckle,praise,remove|squeeze,add,show|21
puzzled,silent,bare|yearly,strong,noisy|12
refuse,conceal,dash|comfort,interrupt,accept|02
abandon,pretend,convince|keep,detest,gossip|00
`;
  raw.opp22 = `
fasten,compete,conceal|sprint,cooperate,contend|11
outcome,summit,jumble|order,danger,muddle|20
harsh,motionless,radiant|outstanding,gentle,attentive|01
cluster,dawn,hint|prize,dusk,dock|11
drench,interrupt,borrow|disturb,leap,continue|12
genuine,magnificent,incredible|real,fake,secret|01
rival,cluster,lack|abundance,calamity,absence|20
tame,nimble,superb|clumsy,weak,agile|10
content,sturdy,weary|satisfied,dissatisfied,incredible|01
launch,nudge,conquer|surrender,urge,beckon|20
tremble,depart,plead|arrive,worship,go|10
convince,budge,conceal|dawdle,complain,reveal|22
hurl,scowl,pause|halt,persuade,continue|22
supple,outstanding,jagged|poor,superb,foreign|10
glimpse,fury,dawn|calmness,ancestor,task|10
intend,hoard,amuse|spend,imagine,stockpile|10
talent,muddle,luxury|necessity,promise,treat|20
sincere,mysterious,tranquil|magnificent,obvious,supple|11
foreign,keen,sufficient|conscious,reluctant,secret|11
immense,charming,idle|busy,determined,lazy|20
exhausted,innocent,frequent|rare,regular,foreign|20
boast,cheat,dash|stroll,vie,rush|20
hostile,novel,fortunate|old,new,flexible|10
loathe,sprint,hesitate|detest,battle,love|02
jolly,sensitive,stifling|gloomy,bold,cheerful|00
dim,delighted,moist|puzzling,bright,envious|01
ideal,exhausted,peaceful|unsuitable,starving,aged|00
fortunate,brisk,incredible|unfortunate,principal,damp|00
identical,motionless,lazy|holy,different,matching|01
burrow,hint,expert|beginner,marsh,specialist|20
aware,hilarious,eerie|serious,hysterical,beaming|10
courage,gale,obstacle|lack,dock,help|22
complain,dash,haul|moan,praise,approach|01
bleak,humble,flexible|proud,numerous,amazing|10
steady,ravenous,meek|crafty,bossy,inactive|21
ancestor,grief,fury|sorrow,opponent,joy|12
hideous,remarkable,permanent|desolate,beautiful,solitary|01
snatch,ignore,squabble|notice,grow,disregard|10
quantity,hint,opponent|rival,ally,success|21
mourn,deliver,pester|rejoice,grieve,glide|00
jagged,loyal,hideous|huge,disloyal,frail|11
ignore,display,launch|sneak,hide,hasten|11
challenge,danger,courage|tempest,cowardice,bravery|21
inspect,struggle,neglect|forget,care,bellow|21
stray,intelligent,obvious|reckless,stupid,clever|11
bloom,improve,drench|better,pledge,worsen|12
flexible,incredible,considerate|rigid,supple,ugly|00
incredible,numb,ragged|sparse,nimble,sensitive|12
`;
  raw.opp23 = `
occur,assemble,strain|overwork,relax,shake|21
radiant,drowsy,identical|dull,powerful,plentiful|00
treacherous,obvious,conspicuous|uncanny,safe,dangerous|01
pester,shrivel,bustle|swell,wither,own|10
peaceful,barren,vital|conspicuous,rough,unimportant|22
concise,sincere,valiant|worn,cowardly,permanent|21
unite,invent,prosper|flourish,fail,summon|21
stroll,withdraw,launch|wander,rush,face|01
sacrifice,terrify,suspect|keep,surrender,celebrate|00
hesitate,sulk,resist|combine,chew,surrender|22
slender,atrocious,identical|suitable,thin,thick|02
weird,solitary,vague|tangled,silly,clear|22
secure,tremendous,sensitive|fastened,necessary,unsafe|02
hideous,valiant,rural|graceful,superb,urban|22
lazy,majestic,plentiful|deadened,orderly,scarce|22
victory,bliss,burden|win,quarrel,defeat|02
opportunity,summit,antique|base,luxury,peak|10
cumbersome,wealthy,ajar|poor,heroic,earliest|10
scowl,tempt,investigate|frown,strive,smile|02
swift,merry,bizarre|rapid,vacant,slow|02
scarce,tranquil,shabby|scruffy,smart,jolly|21
weird,dejected,daring|normal,disobedient,supple|00
obvious,weird,scarce|plentiful,skilful,rare|20
smother,rejoice,recover|heal,disturb,worsen|22
severe,tremendous,immense|sacred,mild,deadened|01
seize,strain,remain|release,peep,yearn|00
bizarre,tremendous,supple|enormous,tiny,punctual|11
ragged,stray,scarce|tattered,unnamed,smart|02
scatter,surrender,prowl|copy,request,gather|02
provide,postpone,wilt|give,scatter,withhold|02
survive,scowl,prosper|live,perish,glimmer|01
triumph,chaos,altitude|defeat,way,wreckage|00
conceited,witty,constant|homeless,clever,dull|12
bewilder,wail,confront|anticipate,laugh,own|11
obvious,meek,ravenous|full,famished,hesitant|20
scowl,thrust,obey|pull,push,predict|10
defeat,withdraw,persuade|float,dissuade,urge|21
odour,portion,famine|whole,horde,share|10
anticipate,startle,oppose|calm,occupy,alarm|10
soothe,ascend,resemble|irritate,thrive,amble|00
oppose,plunge,tease|drop,fill,rise|12
stifling,stern,plentiful|airless,airy,glowing|01
ideal,spiteful,unique|malicious,huge,kind|12
tangled,unique,numb|knotted,smooth,damp|01
mourn,hoard,soar|rise,plummet,soak|21
scarce,atrocious,vain|conceited,modest,awkward|21
shrivel,trickle,transform|drip,ease,gush|12
prey,sympathy,hint|opponent,quarry,predator|02
`;
  raw.opp24 = `
stagger,approve,evade|threaten,disapprove,sprint|11
trek,compassion,burden|fence,cruelty,disorder|11
devious,dishevelled,conscious|bare,honest,cunning|01
colossal,tedious,docile|agile,huge,tiny|02
conceited,defiant,carefree|energetic,worried,envious|21
atrocious,brittle,bland|slender,spicy,distinguished|21
thaw,suspect,banish|welcome,exile,destroy|20
dismal,bizarre,apparent|bright,suitable,nameless|00
swift,elated,coarse|nameless,smooth,rough|21
vast,humane,deliberate|accidental,planned,skilled|20
shudder,embrace,accelerate|gobble,slow,quicken|21
tame,vast,authentic|respectful,real,fake|22
dominate,exasperate,divert|wail,follow,infect|01
confine,comprehend,assemble|build,struggle,scatter|22
venture,dismiss,cease|excel,summon,release|11
sway,contradict,endure|oppose,diminish,agree|12
bulky,blunt,forlorn|poor,dull,sharp|12
disgrace,witness,ambition|honour,danger,agony|00
trek,gorge,despair|dispute,hopelessness,hope|22
hinder,distort,fidget|achieve,bend,straighten|12
drastic,efficient,apparent|glum,unclear,dull|21
imposing,drab,elegant|vain,absurd,colourful|12
blunt,envious,durable|sturdy,ajar,flimsy|22
destitute,conceited,frail|agile,crucial,modest|12
bizarre,tender,conscious|peculiar,normal,unoccupied|01
culprit,distress,altitude|misery,compassion,comfort|12
commence,contaminate,descend|petrify,sink,ascend|22
defiant,vigorous,essential|obedient,honest,dreary|00
valiant,eloquent,agile|roomy,clumsy,domesticated|21
daunting,fleeting,confident|definite,encouraging,frugal|01
banish,gleam,comprehend|misunderstand,overwork,understand|20
cumbersome,ample,anonymous|named,prosperous,unnamed|20
victory,boundary,dismay|canyon,distress,delight|22
arid,carefree,ajar|endless,wet,correct|01
conscious,dishevelled,capable|unconscious,exquisite,aware|00
coarse,discreet,eminent|tactful,indiscreet,inconstant|11
excess,chaos,triumph|order,disorder,distress|10
desperate,dejected,accurate|inaccurate,precise,hefty|20
detect,flatter,dwindle|venture,discover,overlook|02
imminent,crude,conspicuous|varied,rough,refined|12
anticipate,dread,dwindle|live,grow,absorb|21
excess,commotion,altitude|error,uproar,peace|12
surrender,dread,commence|talk,start,end|22
lethal,elaborate,formidable|simple,endless,complicated|10
dejected,docile,absurd|cheerful,unique,hasty|00
efficient,cumbersome,dismal|inefficient,effective,respectful|00
detest,disperse,inspire|illuminate,gather,separate|11
wobble,contribute,tempt|drip,give,withhold|12
`;
  raw.opp25 = `
confine,betray,exasperate|irritate,abolish,calm|22
jubilant,sceptical,hoarse|elaborate,rash,sorrowful|02
notable,lavish,regal|meagre,irregular,incessant|10
hoarse,optimistic,ludicrous|sensible,ridiculous,gracious|20
nocturnal,naive,haughty|humble,eccentric,compassionate|20
retaliate,liberate,evade|imprison,inspect,annoy|10
approve,eliminate,confront|include,annoy,escort|10
subtle,malevolent,flustered|intrepid,kind,readable|11
impertinent,mediocre,flustered|merciful,agitated,calm|22
inevitable,monotonous,dormant|certain,lacking,avoidable|02
illegible,extravagant,impudent|polite,docile,obsolete|20
extinct,formidable,destitute|candid,feeble,dreary|11
anonymous,elegant,erratic|scruffy,luminous,stylish|10
extravagant,industrious,ferocious|lazy,basic,rebellious|10
chasm,jeopardy,esteem|contempt,debris,respect|20
lethal,leisurely,inept|skilful,punctual,undamaged|20
monotonous,immaculate,perplexed|elegant,filthy,noticeable|11
insipid,laborious,impeccable|faulty,illegible,unsteady|20
picturesque,ingenious,resilient|diverse,ravenous,unimaginative|12
exaggerate,intrigue,collide|plead,understate,construct|01
eccentric,imposing,genial|modest,clever,grand|10
haughty,extinct,mediocre|dead,living,illegible|11
meticulous,diverse,inquisitive|uninterested,destitute,curious|20
extinct,humid,irate|awful,calm,firm|21
rigid,impetuous,jovial|miserable,merry,invincible|20
impulsive,inquisitive,envious|jealous,content,short|21
precede,restrain,intrigue|humiliate,fascinate,bore|22
prominent,meagre,nocturnal|sparse,generous,gloomy|11
lofty,imposing,impulsive|spontaneous,nocturnal,cautious|22
legible,intense,flustered|impudent,illegible,clear|01
inspire,enthral,contradict|bore,falter,devour|10
opaque,futile,docile|useless,dead,useful|12
frugal,formidable,daring|thrifty,shared,wasteful|02
infinite,lucid,premature|limited,boundless,primitive|00
illuminate,lurk,detest|darken,guide,cuddle|00
detect,instruct,flatter|insult,demand,detest|20
extend,intrigue,exasperate|stretch,shorten,divert|01
ingenious,indignant,frail|strong,nocturnal,assured|20
impertinent,punctual,industrious|negative,extreme,polite|02
humane,illegible,inadequate|elaborate,adequate,friendly|21
devious,hospitable,drab|lovely,useless,inhospitable|12
perish,isolate,precede|separate,join,exceed|11
hospitable,ignorant,precise|daring,informed,unaware|11
hectic,premature,opaque|luxurious,frantic,calm|02
forlorn,momentous,haphazard|unconcerned,ludicrous,orderly|22
approve,embark,accompany|deceive,disembark,reveal|11
perish,ignite,intervene|extinguish,diminish,tempt|10
extinguish,confront,detain|light,discuss,douse|00
`;
  raw.opp26 = `
perish,replenish,quell|prevail,encourage,intrude|21
pessimistic,picturesque,lethal|humble,optimistic,basic|01
proceed,ridicule,intrigue|savour,continue,stop|02
prudent,opulent,humane|wise,unsteady,reckless|02
plausible,serene,sparse|peaceful,compassionate,agitated|12
insolent,inferior,picturesque|united,charming,ugly|22
obstinate,obsolete,hectic|inadequate,flexible,stubborn|01
resent,intercept,presume|know,announce,isolate|20
obsolete,impulsive,lethal|trivial,modern,welcoming|01
ruse,scorn,prejudice|cliff,fairness,difficulty|21
premature,legible,prudent|early,late,lethal|01
opaque,jovial,jubilant|cloudy,detailed,transparent|02
privilege,surplus,stamina|extra,copy,shortage|12
optimistic,stationary,potent|moving,common,still|10
resolute,pensive,perilous|hesitant,determined,grey|00
prejudice,ruse,replica|predicament,sanctuary,original|22
profound,overcast,industrious|humane,juicy,shallow|02
punctual,savage,sparse|ridiculous,late,prompt|01
ominous,placid,vulnerable|impartial,towering,promising|02
glum,paltry,painstaking|careless,imminent,careful|20
prevail,refrain,illuminate|lose,loom,pacify|00
overcast,parched,prominent|scorched,soaked,spiteful|11
nestle,recede,persist|propel,stop,remain|21
notable,rash,invincible|cautious,reckless,whole|10
hectic,flustered,notable|unremarkable,meagre,random|20
notable,insignificant,melancholy|prompt,dull,cheerful|22
puny,legible,inevitable|strong,weak,fierce|00
precarious,sparse,paltry|insolent,secure,accurate|01
replica,pinnacle,novice|learner,expert,difficulty|21
plausible,momentous,incessant|hasty,private,insignificant|12
methodical,mutual,jovial|orderly,revolting,haphazard|02
refuge,mirth,hoax|extra,sadness,beginner|11
frail,hoarse,naive|innocent,worldly,luminous|21
merciful,opaque,impeccable|ravenous,merciless,believable|01
modest,gullible,impeccable|private,humble,boastful|02
passive,gracious,renowned|inactive,doubtful,active|02
jubilant,petty,pensive|insolent,pretty,important|12
thwart,pacify,gleam|sink,ban,anger|12
pungent,inquisitive,illegible|united,mild,negligent|01
vulnerable,painstaking,naive|cautious,protected,defenceless|01
mundane,mutual,strenuous|easy,exhausting,arrogant|20
petty,perilous,gullible|safe,lucid,dangerous|10
lush,potent,wary|crude,weak,wise|11
secluded,luscious,negligent|agitated,moody,careful|22
thwart,relish,retaliate|persevere,foil,assist|02
resilient,malicious,notorious|strong,reflective,weak|02
submerge,proclaim,rouse|limit,surface,dive|01
sparse,precise,mundane|plentiful,pungent,early|00
`;
})(typeof window !== 'undefined' ? window : globalThis);
