/* Star Keeper: word puzzles that need a dictionary, worked out beforehand and checked for one right answer each. The number after each name is the level.
   join: group | group | places of the answers     hide: sentence | words to start from | place of the answer | hidden word     three: sentence | answer | wrong answers | whole word
   fit: pair | pair | letter | wrong letters     move: word | word | letter | the two new words     make: outside,middle,outside | outside,answer,outside | wrong answers
   trim: pair | pair | pair | wrong answers | rule     ncode: words | order of the codes | a, b or c */
(function (root) {
  'use strict';
  var S = root.WF.star = root.WF.star || {}, raw = S.raw = S.raw || {};
  raw.join1 = `
oat,rail,home|right,mint,work|22
tar,table,light|pot,cake,house|22
sign,basket,pat|pole,ball,arm|11
jelly,horse,friend|slide,fish,bin|01
wash,rain,news|place,bow,look|11
car,hand,in|nail,look,some|12
play,tar,water|ground,stairs,cake|00
clock,neck,life|time,case,mark|20
pass,candle,milk|scape,land,word|02
pat,fog,news|paper,master,foot|20
grape,bath,for|lord,room,hopper|11
star,foot,water|fish,bag,drop|00
back,cloak,grand|father,hopper,proof|20
wind,book,sea|side,writing,life|20
up,snow,wind|print,ball,fast|11
pop,war,foot|worm,ground,ball|22
snow,pine,time|saw,man,nut|01
wrist,wheel,fish|crow,barrow,fall|11
wheel,grass,lady|paste,board,bird|22
pan,cat,night|castle,mare,shelf|21
fog,water,steam|watch,melon,house|11
clock,sun,door|glasses,chair,time|10
space,flash,sauce|hog,drop,ship|02
pat,sun,battle|hill,flower,ache|11
clock,drum,half|right,way,noon|21
butter,sign,rattle|shine,fly,side|01
tooth,back,case|ground,post,spoon|10
grand,pea,cow|head,side,boy|22
nest,tooth,off|brush,glasses,shine|10
under,pan,card|board,fighter,room|20
sign,nest,bed|top,web,time|22
tooth,sand,sea|mare,castle,chair|11
tea,sea,foot|weed,worm,field|10
draw,post,birth|day,flake,storm|20
farm,ice,jelly|yard,table,apple|00
shop,wild,play|mark,life,line|11
ball,day,hair|look,set,cut|22
watch,jig,tip|cock,toe,cloth|21
wind,tree,finger|mill,cracker,watch|00
up,table,sun|shelf,shine,dream|21
paper,door,flower|flow,shoe,bell|12
post,grass,cat|pocket,scape,card|02
`;
  raw.join2 = `
mouse,work,rail|hold,ache,way|22
grave,broom,head|glasses,ache,bridge|21
night,high,wood|way,mill,hole|10
neck,milk,sun|bread,web,light|22
wheel,grape,lock|chair,fish,corn|00
milk,tea,pass|rise,dream,spoon|12
head,cross,wall|step,watch,paper|22
dragon,scare,foot|fly,where,flake|00
jelly,mile,lunch|time,noon,crow|20
oat,gold,fog|line,fish,shop|11
milk,out,knee|hound,shake,glasses|01
grass,tea,quick|shake,storm,pot|12
corn,pan,lip|pet,stick,head|21
gold,battle,shop|bell,keeper,ways|21
foot,camp,wood|saw,fire,string|11
mole,wood,ginger|bread,set,spring|20
nest,ball,rail|tail,room,flower|11
key,ball,battle|string,board,barrow|01
spot,pepper,waste|card,fly,light|02
tooth,wall,eye|shore,bag,paste|02
foot,bare,post|right,print,dom|01
sweet,earth,rail|quake,paste,shelf|10
thumb,cheese,fore|web,cast,cut|21
birth,green,book|flake,house,post|11
summer,watch,neck|lace,glass,fly|20
brief,flower,blue|pot,pole,hole|10
cheese,water,chair|cake,spoon,snake|00
water,shop,pepper|cracker,father,fall|02
hand,wash,over|fall,bag,shore|01
hedge,school,side|worm,ways,writing|21
head,ice,fog|master,pet,corn|00
ear,rail,sea|shell,shine,corn|20
tooth,ice,broom|berg,storm,hound|10
paper,shop,butter|cup,bid,pet|20
in,arm,water|storm,proof,pot|21
lady,wind,ball|driver,screen,scape|11
pan,jig,sky|table,barrow,cake|02
tooth,steam,house|drop,hold,foot|21
green,door,time|glass,step,light|11
pop,fire,watch|work,beam,print|10
wrist,fire,hedge|shelf,fighter,life|11
for,play,cheese|head,hog,time|12
thumb,night,life|where,boy,boat|22
watch,table,birth|ball,book,spoon|12
grave,pea,moon|table,barrow,light|22
`;
  raw.join3 = `
fire,high,snow|flake,cake,pit|20
tea,chair,war|slide,smith,pot|02
ball,house,pan|some,hold,watch|11
tooth,key,post|board,drop,flour|10
fog,cow,lip|ball,where,horn|02
hair,milk,sea|noon,hopper,shore|22
sleep,broom,birth|melon,stick,hill|11
side,river,tar|cast,get,bread|21
table,cloak,sun|glasses,pot,nail|20
cock,rain,wild|bow,give,berg|10
earth,play,space|slide,ground,pan|11
tooth,out,break|dog,ache,lord|01
straw,eye,sun|corn,rise,ground|21
water,post,time|bread,head,proof|02
ice,fire,half|fighter,port,bag|10
sky,flood,life|time,shore,pole|20
star,stair,rain|side,fish,stick|01
stair,milk,wrist|neath,mare,case|02
bath,hour,mouse|room,flow,ling|00
land,pea,rail|way,time,shelf|20
green,pick,jig|house,stairs,ring|00
fog,hair,wheel|brush,paste,hopper|10
water,milk,foot|shake,bell,ground|10
sky,fire,cross|place,tern,stairs|10
mouse,lunch,horse|case,shoe,ling|21
moon,wind,summer|hound,berry,mill|12
any,wrist,pine|meal,apple,worm|21
post,sun,car|day,shine,cup|11
hand,rain,life|cup,shore,some|02
bed,pig,card|weight,neath,time|02
shop,shoe,wood|lace,neath,master|10
tea,mean,dragon|apple,fly,moon|21
thumb,tooth,pan|father,bird,cake|22
snow,hour,neck|step,break,man|02
book,water,wheel|chair,glasses,ground|20
scare,water,mush|storm,neath,melon|12
pepper,tip,under|fire,paste,toe|12
foot,battle,lunch|print,shake,set|00
sky,under,screw|bite,driver,mill|21
gold,pat,life|pocket,tern,crow|11
back,hair,side|scraper,bridge,ways|22
up,pine,watch|foot,noon,set|02
horse,water,flower|paper,fall,cast|11
wall,frost,water|port,tail,paper|02
ear,sleep,sand|fall,castle,flour|21
key,neck,black|berry,where,stick|20
flower,battle,in|stick,pot,dream|01
friend,wood,sun|fruit,shore,flower|22
clock,flood,back|work,brush,worm|00
lip,sword,fore|pan,stick,step|01
after,sleep,mouse|noon,bid,dom|00
under,lip,touch|bridge,neath,chair|01
tooth,battle,honey|slide,paste,cloth|01
bed,sun,honey|set,step,tern|10
high,note,clock|horn,book,lace|11
free,fore,up|neath,stairs,meal|21
birth,high,row|tern,cloth,day|02
river,over,sign|post,slide,spoon|20
cup,fog,friend|keeper,ship,sand|21
`;
  raw.join4 = `
corn,mouse,tip|day,trap,burn|11
home,mole,work|man,arm,cap|20
pea,waste,hand|heart,shake,pocket|21
sun,down,flower|hill,master,guard|10
table,break,up|stairs,nail,card|20
land,flood,water|barrow,shelf,slide|02
space,wall,waste|cast,comb,land|22
cloak,chair,light|fruit,room,life|01
over,cow,house|shore,keeper,scape|21
head,mean,cat|line,hound,mare|00
lock,cheese,frost|snake,smith,proof|01
arm,grand,time|room,chair,life|01
guide,oat,war|side,shine,line|02
frost,ice,ball|lace,smith,bite|02
pan,after,thumb|nail,cracker,proof|20
down,watch,sky|cake,line,apple|21
book,ear,oat|head,wig,toe|11
flood,mush,wall|dom,ling,room|12
dragon,tree,war|top,father,ground|10
wrist,cross,wheel|word,neath,fish|10
under,over,grave|fruit,driver,yard|22
fire,time,break|stand,hill,fast|22
life,flood,case|bell,guard,ball|01
off,lady,battle|man,field,path|21
butter,table,sun|burn,ring,hound|20
scare,egg,paper|saw,shell,castle|11
rattle,blue,tooth|snake,hold,storm|00
quick,after,space|noon,lace,mare|10
book,lock,down|life,burn,pour|22
mole,guide,hedge|smith,dream,hog|22
pass,horse,key|moon,father,hole|22
brief,hour,drum|stick,break,pet|20
off,fore,head|ring,mark,light|22
guide,flood,chair|light,fall,ring|10
card,hedge,scare|crow,walk,bid|20
wrist,straw,row|cap,boat,place|21
case,row,car|pet,stone,side|20
foot,honey,sea|sand,rise,step|02
basket,up,paper|driver,head,set|12
wood,house,life|flower,right,land|02
night,blood,mush|hound,arm,meal|10
clock,flag,pine|tern,bird,work|02
wall,hand,sand|writing,stick,toe|10
battle,for,sky|set,board,get|12
mile,high,pass|watch,stone,master|01
pig,birth,egg|board,moon,tail|02
pop,grave,fire|boy,weight,corn|02
sun,silk,paper|sand,weight,meal|21
cup,bed,flower|board,fruit,stone|00
off,sand,jelly|bridge,comb,stone|12
sea,sword,hour|nut,fish,scraper|11
up,rain,shoe|stick,ling,drop|12
horse,day,summer|sand,guard,dream|12
camp,pass,lock|port,bite,hold|10
light,wheel,pat|coat,horn,tern|22
break,grape,flash|slide,cast,fruit|12
`;
  raw.join5 = `
grave,day,tar|break,foot,boy|10
pepper,down,sleep|yard,walk,trap|21
candle,gentle,hedge|storm,nail,stick|02
hand,pick,cross|stick,pocket,field|11
neck,lip,pea|work,head,nut|22
finger,waste,broom|pocket,print,rise|01
drum,eye,play|ship,stick,shake|01
sweet,war,off|lord,pet,flake|10
ice,sweet,bare|mint,bridge,foot|22
house,hour,egg|burn,glass,pet|11
flower,break,book|shoe,chair,shelf|22
row,quick,snow|cast,driver,sand|12
sun,play,sand|nail,beam,berg|01
basket,down,pepper|mint,burn,tern|20
pig,grass,fore|weight,pole,tail|02
sauce,grape,corn|flour,neath,keeper|20
tree,shoe,honey|cast,top,right|01
cup,for,tea|bid,port,barrow|10
flood,camp,river|time,side,flow|21
honey,light,school|boy,cracker,screen|20
foot,in,ear|path,berry,walk|00
rain,grave,jelly|tern,yard,lord|11
up,side,mouse|right,coat,screen|00
ice,war,pass|ship,right,shelf|10
honey,time,land|slide,boy,place|20
water,wind,blood|wig,ring,hound|22
drum,steam,chair|boat,hill,neath|10
life,mouse,wood|proof,side,trap|12
key,grape,wild|fruit,foot,neath|10
wall,pine,wood|worm,look,burn|20
dust,arm,green|get,chair,scraper|11
snow,bow,straw|way,string,weight|11
rattle,over,bow|coat,keeper,mill|10
house,pan,mile|writing,crow,stone|22
grape,sand,key|dog,paper,give|11
ginger,summer,fore|weed,scape,house|12
key,honey,pig|ache,ball,moon|12
fog,thumb,sword|nail,ways,moon|10
rain,news,book|fall,walk,flour|00
earth,store,pine|ache,mark,room|12
grave,rattle,cup|foot,cake,bid|21
ear,sauce,head|light,some,stairs|20
camp,nest,play|ling,apple,cup|10
life,pepper,jig|saw,flower,break|20
silk,nest,foot|fighter,step,some|21
down,frost,dragon|shelf,fast,pour|02
side,pan,house|set,keeper,quake|21
out,silk,key|hole,toe,driver|20
farm,row,birth|string,cast,boat|12
free,high,rattle|weed,proof,snake|22
tea,over,wind|stand,table,flow|12
side,waste,arm|cast,land,tern|11
straw,tar,knee|cup,stairs,cap|22
land,mole,mean|apple,fire,time|22
`;
  raw.join6 = `
cloak,nest,cheese|drop,ling,cock|11
quick,house,home|watch,scape,sand|02
over,land,life|berg,barrow,flow|02
paper,cob,life|web,stairs,bird|10
pan,sky,corn|time,beam,flour|22
war,dragon,thunder|look,ship,hold|01
hedge,frost,under|line,string,mark|20
pan,pepper,wrist|hog,mint,weed|11
knee,mean,over|coat,smith,place|20
life,war,sun|lord,berry,slide|10
card,over,off|horn,look,boat|11
cock,sword,lunch|basin,pit,mint|01
shoe,mile,for|nut,bid,room|21
`;
  raw.hide1 = `
We had to scramble up the rocks before the tide came in.|3,4,5,6,7|2|hero
The teacher had to intervene before the argument became a fight.|3,4,5,6,7|3|hear
Do not tease your brother about his haircut.|2,3,4,5,6|3|this
His voice was barely audible above the roar of the waterfall.|4,5,6,7,8|2|hero
The rescued sailor looked gaunt and pale.|0,1,2,3,4|0|here
The relentless rain flooded the valley.|0,1,2,3,4|0|here
The funny hat caused great mirth at the party.|1,3,4,5,6|3|that
The arrogant prince refused to speak to the cook.|0,1,3,4,5|0|hear
My reliable old car starts every morning.|1,2,3,4,5|2|cars
The nimble goat jumped from rock to rock.|0,1,2,3,4|0|then
The temperature fell below zero and the pipes in the attic froze.|6,7,8,9,10|3|heat
Ice made the mountain path treacherous.|0,1,2,3,4|2|them
The recipe needs a large quantity of butter.|0,1,4,5,6|0|here
A severe storm brought down hundreds of trees.|1,2,3,4,5|0|rest
The puppy began to whimper when we left the room.|4,5,6,7,8|4|hero
The sky was dull and grey all day.|0,2,3,4,5|2|land
We received an immediate reply to our letter about the park.|0,1,2,3,5|0|were
There is no need to sulk just because you lost.|1,2,3,4,5|1|none
Sending the invitation to the wrong house was a terrible blunder.|0,1,2,3,5|2|onto
She laughed with scorn at his tiny umbrella.|1,2,3,4,6|3|this
His endless questions began to exasperate the guide.|0,1,2,3,4|0|send
It is rude to stare at people.|0,1,2,4,5|3|area
The army had no food left and had to surrender.|0,1,2,3,5|0|hear
The plates were stacked in a precarious pile.|0,1,2,3,6|2|rest
The haughty butler looked down his nose at us.|1,2,4,6,7|3|seat
Can you repair the puncture in my tyre?|0,1,3,5,6|1|your
He was so meek that he never complained.|0,1,2,3,5|2|some
We watched the cat saunter along the wall.|1,2,3,4,5|2|cats
The two old friends would converse for hours.|0,1,2,4,5|1|wool
My parents approve of early bedtimes.|0,1,2,3,4|3|fear
It takes courage to say sorry first.|1,2,3,4,5|3|says
The team seemed invincible after winning thirty games in a row.|0,2,3,4,5|2|leaf
The bully tried to intimidate the younger children.|0,2,3,5,6|3|they
I will forgive you if you say sorry.|2,3,4,5,6|4|says
`;
  raw.hide2 = `
The calendar on the kitchen wall shows all of our birthdays.|2,4,7,8,9|3|four
Only one person at a time could cross the narrow bridge.|5,6,7,8,9|3|then
The first walk on the Moon was a momentous event.|1,2,3,4,5|3|them
We believe that the answer is written in the very last chapter.|6,7,8,9,10|2|ever
The market sold exotic fruits that I had never seen.|0,1,2,3,4|0|them
Use sand to extinguish the campfire.|0,1,2,3,4|0|uses
The natural world is full of surprises if you look closely.|0,1,2,3,4|0|then
The guide will instruct us how to put up the tent.|3,4,5,6,8|1|show
She has an extraordinary memory and never forgets a face.|0,1,2,3,5|2|next
The village was desolate after the gold ran out and everyone left.|0,1,2,3,4|0|evil
The devoted nurse stayed with her patient all night.|3,4,5,6,7|3|tall
I sincerely hope that you will accept our gift of chocolates.|5,6,7,8,9|1|tour
Divers hope to salvage the cannons from the wreck.|0,1,2,3,4|0|shop
Soon the lazy river will bend sharply.|1,2,3,4,5|4|ends
His handwriting is so atrocious that even he cannot read it.|2,3,5,6,7|2|hate
I promise to feed your goldfish while you are away.|3,5,6,7,8|4|area
The agile monkey swung from branch to branch.|0,1,2,3,4|2|keys
The police asked the witness what she had seen.|1,4,5,6,7|2|hats
Are you aware that your shoelace is undone?|2,3,4,5,6|2|ours
The clumsy waiter dropped three plates in one evening.|2,4,5,6,7|3|none
You need one more piece to complete the jigsaw.|0,1,2,3,4|1|done
Our invitation arrived in a golden envelope with a red seal.|0,1,2,6,9|4|reds
The brothers quarrel over who sits by the window.|0,1,2,3,4|2|love
She would not disclose where the treasure was hidden.|3,4,5,6,7|4|wash
He shut his eyes to savour the last piece of chocolate.|0,1,2,3,4|1|this
Their friendship lasted for many happy years.|0,2,3,4,5|2|form
I suspect that the dog ate my sandwich.|2,3,4,5,6|2|gate
The villain tied the hero to a tree and laughed.|0,2,3,7,8|0|evil
The league table shows that our team has won nine games.|2,3,4,5,6|2|tour
The ruthless emperor burned the villages of his enemies.|2,3,4,5,6|2|evil
The giraffe reached up with its slender neck.|0,2,3,4,5|3|hits
I left early because the film was dull.|1,2,3,4,5|0|tear
I will endeavour to arrive on time.|1,2,3,4,5|0|lend
We took the back lanes to avoid the traffic.|3,4,5,6,7|1|nest
The dragon began to disappear slowly behind a cloud of purple smoke.|2,3,4,5,9|2|ears
The opulent palace had gold taps and silk curtains.|2,3,4,5,7|3|sand
People grumble when the buses are late.|0,1,3,4,5|1|blew
The knight climbed the castle wall and knocked on the wooden door.|3,4,5,6,7|2|land
My aunt has a stationery shop that sells the finest paper.|5,6,7,8,9|1|hats
My drawer is a jumble of socks and pencils.|0,4,5,6,7|3|sand
Drivers must not exceed the speed limit.|0,1,2,3,5|2|note
The old dog was her companion for fifteen years.|1,2,3,4,5|2|wash
My grandmother has a good knowledge of birds and wild flowers.|4,5,6,7,8|3|sand
The river flows swiftly towards the distant sea.|2,3,4,5,6|4|ants
Giants hurl rocks at each other in that old legend.|2,5,6,7,8|3|told
`;
  raw.hide3 = `
She decided to confront the bully and tell him to stop.|0,1,2,3,4|0|shed
The placid cow did not even look up at the thunder.|2,3,4,5,6|2|note
We watched the owl swoop on a mouse.|0,1,2,3,4|3|owls
You need great stamina to run a marathon.|0,1,2,3,4|2|eats
Please fasten your seat belt before we drive off.|0,1,2,3,4|2|ours
Keep a spare key somewhere safe in case you lose yours.|2,3,4,5,6|1|keys
Do not provoke the bull by waving your scarf.|3,4,5,6,7|4|ours
My fingers were numb after making snowballs.|0,2,3,4,5|3|term
She wore an elegant silk gown to the ball.|1,2,3,4,5|2|ants
The shoulder strap of my bag snapped just as the bus arrived.|4,5,6,7,8|1|bags
The little island is in the centre of a deep and peaceful lake.|5,6,9,10,11|4|full
`;
  raw.hide4 = `
Dogs can detect smells that people miss.|0,1,2,3,4|0|scan
Her brave journey will inspire others to explore.|0,1,2,4,6|0|herb
My friends showed great sympathy when my hamster died.|0,1,2,3,5|3|eats
Perhaps we could build a house out of straw and pretend to be pigs.|5,6,7,8,9|3|wand
The apparent calm of the lake hid a dangerous current below.|0,1,2,3,4|0|heap
Grandma was delighted with her surprise party.|0,2,3,4,5|3|hers
The settlers faced great hardship in their first winter.|2,4,5,6,7|4|twin
He looked dishevelled after running through the hedge.|1,2,4,5,6|1|daft
She worked for years to achieve her dream of becoming a pilot.|4,5,6,7,8|2|herd
The cowardly thief fled when the alarm rang.|1,2,3,5,6|3|heal
The frail old man leaned on his stick.|2,3,4,5,6|4|hiss
The skilful carpenter made a chair without any nails.|0,1,2,5,6|2|term
`;
  raw.hide5 = `
We had lessons in a temporary classroom while the school was painted.|5,7,8,9,10|4|wasp
The swift horse won by three lengths.|0,2,3,4,5|4|reel
It is bad to read in such dim light.|0,2,3,4,5|2|tore
The head cook had to rebuke the boy for burning the pies.|1,3,4,5,6|2|tore
Your handwriting will improve with practice.|0,1,2,3,4|2|limp
We had to evacuate the building when the alarm rang.|1,4,5,7,8|3|heal
Hungry locusts can ravage a whole field of crops.|0,1,2,5,6|1|scan
The shrewd merchant knew that the gold was false.|0,1,2,3,5|3|newt
A family of owls occupy the old barn.|1,2,3,4,6|1|fowl
The players looked dejected after losing by one goal.|0,1,2,3,4|3|daft
The hungry peasants began to revolt against the king.|0,2,3,4,5|3|tore
The industrious ants carried crumbs all day long.|0,1,2,3,6|2|scar
I caught a glimpse of a kingfisher before it flew away.|3,6,7,8,9|1|herb
It is unkind to gloat when you win.|0,1,2,3,4|1|sunk
My thrifty aunt saves every scrap of wrapping paper.|0,1,2,3,4|0|myth
I will collect my sister from her swimming lesson.|3,4,5,6,7|3|hers
The surface of the frozen pond was perfectly flat and smooth.|4,5,6,7,8|2|wasp
His symbolic gift represented peace between the two ancient kingdoms.|0,1,2,3,4|0|hiss
The secretary put the letters into a cupboard for safe keeping.|0,1,2,3,4|2|putt
The rhyme was printed on the inside cover of the ancient volume.|0,1,2,3,5|2|wasp
She tried to conceal the present behind her back.|2,3,5,6,7|4|herb
The professional dancers practised until their feet were sore.|1,2,4,5,6|2|tilt
`;
  raw.hide6 = `
She had to thrust her hand deep into the sack to find the ring.|3,4,5,6,7|3|pint
She hopes to invent a robot that tidies bedrooms.|0,1,2,6,7|1|pest
We had a hectic morning packing for the holiday.|3,4,5,6,7|3|fort
The aggressive dog was kept behind a tall fence by its owner.|4,7,8,9,10|4|sown
The persistent rain threatened to ruin the harvest for the farmers.|5,6,7,8,9|3|fort
The famine began when the crops failed for three years.|4,5,6,7,8|3|fort
You can exaggerate a little when you are telling a funny story.|0,1,4,5,6|1|cane
It is unkind to confine a large dog to a tiny yard.|0,1,2,3,6|1|sunk
I have eaten seven pancakes already and I am still hungry.|1,2,3,4,5|1|tens
The fallen tree was an obstacle on the path.|0,1,2,3,6|1|lent
`;
  raw.three1 = `
The secretary put the TERS into a cupboard for safe keeping.|let|pie,tut,key,not|letters
The thought of ING slugs made her shudder.|eat|but,fed,map,led|eating
The girls CTER all the way to school.|hat|ton,art,sat,its|chatter
The sailors had to ABON the sinking ship.|and|jam,bat,are,dug|abandon
Suddenly the old BGE collapsed.|rid|and,row,wig,mix|bridge
Courage is more FUL than a sharp sword.|use|say,age,sap,fee|useful
A mischievous squirrel stole the SWICHES from our rucksack.|and|paw,red,sea,aim|sandwiches
He tends to exaggerate about the size of the fish he CHES.|cat|tut,tum,hay,sad|catches
The UAL cost of the ticket was more than we expected.|act|toy,toe,tea,let|actual
The donkey RIED its burden up the hill.|car|ace,say,bad,coo|carried
He went to PRI for fraud.|son|sit,job,hop,ore|prison
We had to RCH the whole house for the lost ring.|sea|tap,men,aid,bat|search
He collects stamps from obscure ISLS that few people have heard of.|and|hid,jaw,law,tin|islands
The CHER had to intervene before the argument became a fight.|tea|day,has,key,let|teacher
The SMAN will thaw when the sun comes out.|now|man,oil,ten,bog|snowman
The new HING is so efficient that our bills have halved.|eat|gem,bar,veg,got|heating
Her voice began to falter as she read the sad TER.|let|new,tie,sat,eel|letter
They restrict the number of VIORS to fifty each day.|sit|sap,sat,rip,tut|visitors
They stayed in a picturesque VAGE beside a stream.|ill|fit,zip,fix,old|village
She brightened the drab room with YEL cushions.|low|rod,eel,out,jog|yellow
Trolls are said to dwell under BGES.|rid|dig,him,ore,raw|bridges
A fence will prevent the sheep from ESING.|cap|ice,was,bad,cut|escaping
We had a hectic morning packing for the HOAY.|lid|old,tie,hid,fly|holiday
The flood left hundreds of FAMIS destitute.|lie|pet,bin,ill,peg|families
I promise to feed your GFISH while you are away.|old|bed,lid,bop,bow|goldfish
Bright flowers ATTR bees.|act|car,let,tie,pea|attract
The knight CLIM the castle wall and knocked on the wooden door.|bed|vet,one,odd,bag|climbed
I loathe the smell of boiled CABB.|age|pea,lay,few,fee|cabbage
Buying forty pairs of shoes was RAR extravagant.|the|men,bit,cat,him|rather
The SIERS came to liberate the prisoners.|old|lie,dry,you,how|soldiers
She has an extraordinary memory and never FORS a face.|get|kit,hut,ear,due|forgets
The rain CED them to postpone the match until Friday.|for|bar,rah,ago,bog|forced
A colossal statue stood at the harbour ENTCE.|ran|rap,ten,arm,lab|entrance
The VAGE holds its annual flower show in June.|ill|him,oil,mix,let|village
Do not tease your BROT about his haircut.|her|fed,row,egg,art|brother
They sang a merry song TOGER.|the|had,tub,hay,jet|together
Please BRHE slowly and count to ten before you begin.|eat|ate,peg,car,end|breathe
The DESPEE man banged on every door for help.|rat|mad,hit,fit,ran|desperate
The chief REA for going was to see the penguins.|son|not,end,lot,bun|reason
The foreign VIOR asked for advice about the best places to see.|sit|cat,has,too,did|visitor
`;
  raw.three2 = `
The GIGIC wave was a frightening sight for the fishermen.|ant|one,pan,hit,bun|gigantic
The IMUOUS knight charged before he saw how many enemies there were.|pet|ton,its,pad,cat|impetuous
We heard the farmer bellow at the RUNA bull.|way|new,low,any,age|runaway
We looked up in awe at the huge CADRAL.|the|hat,veg,key,toe|cathedral
A SAV wolf circled the camp.|age|end,key,sea,set|savage
The ferry will DEP at noon.|art|hot,got,air,bad|depart
The infamous PIR was feared in every port.|ate|tum,fan,try,egg|pirate
My fingers were numb after making SBALLS.|now|two,hop,toy,box|snowballs
The ALD rode out to proclaim the birth of a prince.|her|ice,tie,hug,sea|herald
She BRIGHED the drab room with yellow cushions.|ten|new,art,vet,eye|brightened
Our generous NEIGHB gave us a whole basket of plums.|our|rah,ago,low,box|neighbour
The coach will dismiss the team when PRACT is over.|ice|hit,aid,end,tea|practice
This corner is notorious for ACCITS.|den|end,ran,add,let|accidents
They fell out over a petty argument about a BER.|rub|ban,you,tug,her|rubber
It is hard to ignore a ringing TELEPH.|one|cue,ago,fee,yet|telephone
The first walk on the Moon was a MOTOUS event.|men|eye,bun,beg,peg|momentous
He tried to FABRIE an excuse for being late.|cat|put,any,had,ago|fabricate
The two leaders met to NEIATE a peace deal.|got|mug,hot,owl,tum|negotiate
The PRIVIE of meeting the queen was given to six children.|leg|lap,law,lip,bug|privilege
He tends to EXAGGEE about the size of the fish he catches.|rat|add,day,rid,tie|exaggerate
There was OUTR when the park was closed for good.|age|gel,dug,log,bag|outrage
My aunt has a STATIRY shop that sells the finest paper.|one|ear,eat,hot,the|stationery
Our invitation arrived in a GOL envelope with a red seal.|den|add,ate,dig,bee|golden
The DLE began to flicker in the draught.|can|bar,now,pay,rap|candle
A colossal statue stood at the HARB entrance.|our|out,lot,art,tum|harbour
Divers hope to salvage the NONS from the wreck.|can|wax,all,bat,van|cannons
You can EXAGGEE a little when you are telling a funny story.|rat|yap,aid,cat,era|exaggerate
A tiny FLR grew in a crevice of the cliff.|owe|wax,are,mop,own|flower
Crumbs on his beard SHD who the culprit was.|owe|ear,tie,wag,out|showed
A hot bath was a luxury after the CAMG trip.|pin|pie,spy,lap,sap|camping
Do not crush the eggs by putting the POTAS on top.|toe|loo,fit,low,see|potatoes
The chief reason for going was to see the GUINS.|pen|get,din,pop,sun|penguins
The FIRMEN haul in their heavy nets.|she|few,men,bed,yet|fishermen
The marvellous view from the tower ATTRS visitors in every season.|act|van,cry,lay,lad|attracts
It is PRUT to save some of your pocket money.|den|jet,eye,dog,toe|prudent
Computers have made typewriters almost OBSOE.|let|ace,ant,few,sea|obsolete
The peacock spread its SPLEN tail.|did|air,him,rod,oil|splendid
She ANSWE the difficult question correctly.|red|owe,ore,bad,try|answered
Owls and GERS are nocturnal animals.|bad|box,mid,dip,cat|badgers
`;
  raw.three3 = `
The skilful PENTER made a chair without any nails.|car|tea,lap,rap,day|carpenter
The haughty butler KED down his nose at us.|loo|bog,who,row,lie|looked
Parents often SACRIF their sleep for a new baby.|ice|cry,din,the,bin|sacrifice
I loathe the smell of BOI cabbage.|led|aid,bed,rid,lad|boiled
The lost lamb was BLEAG in distress.|tin|any,tug,big,dip|bleating
The SCAREC wore a ragged coat.|row|far,box,who,off|scarecrow
The watchmaker was ICULOUS in her work.|met|rat,sit,sea,she|meticulous
A balloon will EXD when you blow into it.|pan|law,bar,end,arm|expand
Our genial host welcomed us with hot CHOCOL.|ate|eat,hot,fee,any|chocolate
I will EAVOUR to arrive on time.|end|wet,sad,tea,ran|endeavour
An adult must ACCOMP children on this ride.|any|hat,tap,lad,rat|accompany
He was full of SOR when his best friend moved away.|row|far,for,win,web|sorrow
The famine began when the crops FAI for three years.|led|did,loo,ten,bid|failed
We were grateful for the generous contribution to our HOSAL.|pit|bat,act,met,yap|hospital
The dizzy boy began to SGER across the grass.|tag|jam,nap,cut,gel|stagger
The robber tried to evade the police by HIG in a bin.|din|pen,pin,ski,day|hiding
The little island is in the centre of a deep and CEFUL lake.|pea|the,gel,dip,she|peaceful
There was a great feast after the WEDG.|din|dip,hen,now,fix|wedding
The ARROG prince refused to speak to the cook.|ant|toe,its,one,arm|arrogant
The resourceful CASTA made a fish hook from a hairpin.|way|bay,boy,jam,try|castaway
There was a DISCT smell of smoke in the air.|tin|got,ill,art,din|distinct
Even mundane jobs like SWEEG can be fun with music.|pin|van,bin,yap,tap|sweeping
The language used in the USCRIPT was thoroughly confusing.|man|saw,sun,rat,mad|manuscript
It was premature to celebrate BEF the last race.|ore|arm,key,pen,rid|before
We waited PANTLY beside the frozen lake.|tie|toy,eel,yet,gel|patiently
They were eager to communicate with the VAGERS by drawing pictures.|ill|lid,lie,hip,old|villagers
The audience CPED politely after his dreadful speech.|lap|aim,air,lab,mat|clapped
The EOUS monster had green teeth.|hid|lip,hum,fin,due|hideous
The shrewd MERCH knew that the gold was false.|ant|lap,not,all,one|merchant
This cheap paint is inferior to the one we used BEF.|ore|rah,rug,art,air|before
Wrap the fragile glass in paper BEF you pack it.|ore|hot,coo,gel,rat|before
It was PEFUL by the lake at sunrise.|ace|jam,add,gap,bat|peaceful
The harassed waiter APOISED for the delay and brought us free drinks.|log|lit,dig,lay,gel|apologised
This corner is ORIOUS for accidents.|not|ink,but,ran,end|notorious
The signs PROHI fishing in this lake.|bit|pin,rid,bad,lit|prohibit
One consequence of staying up late is FING tired.|eel|let,the,log,new|feeling
They fell out over a petty ARENT about a rubber.|gum|mix,got,out,cut|argument
The physical effort of ING left the whole crew exhausted.|row|one,was,ran,won|rowing
I could not COMPRED a word of the ancient poem.|hen|not,own,hat,toe|comprehend
Copying the book by hand was a ORIOUS task.|lab|mad,lad,and,tea|laborious
The goat stood at the edge of the PRECIP.|ice|mid,sit,pin,dip|precipice
I had a FLEEG glimpse of a deer between the trees.|tin|mix,top,ill,hip|fleeting
The harassed waiter apologised for the delay and brought us free DRS.|ink|new,dip,him,bit|drinks
`;
  raw.three4 = `
The wedding cake had an ELABOR pattern of sugar roses.|ate|too,the,egg,met|elaborate
An enormous whale swam right under our TLE boat.|lit|eat,mat,ice,loo|little
It is important to eat fruit and ETABLES every single day.|veg|cog,see,eat,let|vegetables
The impudent boy stuck out his GUE at the mayor.|ton|bat,bun,box,fan|tongue
A GUE of flame leapt from the chimney and lit up the sky.|ton|moo,jet,cut,boy|tongue
The TLE island is in the centre of a deep and peaceful lake.|lit|tug,ant,the,ice|little
The tent began to COLSE in the strong wind.|lap|ash,loo,bar,dip|collapse
A sponge will absorb the SPIL milk.|led|hid,law,dig,new|spilled
The BHT lantern swung above the door.|rig|hip,ore,sit,mix|bright
They lived a FAL life on soup and bread.|rug|rip,pup,dig,rah|frugal
Rubber is a flexible ERIAL.|mat|ten,all,lit,wag|material
Keep a spare key SOHERE safe in case you lose yours.|mew|hem,ear,veg,mat|somewhere
The GRFUL dancer seemed to float.|ace|any,tag,let,say|graceful
Do not tease your BHER about his haircut.|rot|now,kit,one,ore|brother
He was conspicuous in his BHT orange suit.|rig|rod,lip,fur,for|bright
The stern librarian put a GER to her lips.|fin|kit,run,wig,sit|finger
The sailors had to ADON the sinking ship.|ban|sat,was,pen,had|abandon
I intend to ISH this book by Friday.|fin|lit,oil,aim,pit|finish
The guard gave us a gentle warning about the SPERY steps.|lip|lid,hip,nap,put|slippery
The hungry SANTS began to revolt against the king.|pea|far,map,men,ran|peasants
The constant DRIPG of the tap kept me awake.|pin|lid,man,tie,ran|dripping
It was SISH of him to eat all the strawberries.|elf|one,oil,loo,lab|selfish
My DRR is a jumble of socks and pencils.|awe|jaw,hat,pie,paw|drawer
The LFUL carpenter made a chair without any nails.|ski|sit,spy,fix,wig|skilful
Curiosity led the explorers to investigate the ADONED temple.|ban|bun,paw,bug,man|abandoned
He would not throw away his shabby old SPERS.|lip|big,ski,log,fit|slippers
The HLD rode out to proclaim the birth of a prince.|era|rid,map,red,new|herald
An adult must ACCOMY children on this ride.|pan|fun,air,fan,bin|accompany
It was SEFUL to tell everyone her secret.|pit|lot,cut,air,ten|spiteful
A light breeze made the curtains TTER.|flu|fit,owl,lay,loo|flutter
That DPING tap is starting to irritate me.|rip|his,bid,spy,big|dripping
The obstinate mule sat down in the DLE of the road.|mid|had,icy,bit,air|middle
A nuisance call woke the family in the DLE of the night.|mid|end,due,oil,tie|middle
Small children DLED in the shallow end of the pool.|pad|led,pay,ear,rah|paddled
The conceited singer had posters of HIMS in every room.|elf|get,owe,let,era|himself
The SBORN donkey would not move one step.|tub|try,beg,hat,bow|stubborn
The climbers planted a flag at the MIT.|sum|jam,sky,rug,tub|summit
The HOSABLE villagers gave us beds for the night.|pit|toy,mid,ant,win|hospitable
`;
  raw.three5 = `
The audience clapped POELY after his dreadful speech.|lit|ant,led,tum,cut|politely
Few people truly UNDERSD the silent ocean.|tan|hen,hut,pay,lab|understand
The flood left hundreds of families DESTIE.|tut|hum,our,bus,jug|destitute
The engine made a MONOOUS hum.|ton|toe,its,now,fit|monotonous
The soldiers came to LIBTE the prisoners.|era|new,bed,vet,bar|liberate
Are you aware that your SHOEL is undone?|ace|ran,key,use,cap|shoelace
The queen decided to ISH the traitor from her land.|ban|saw,far,was,bop|banish
The skilful carpenter made a chair HOUT any nails.|wit|aim,sat,fin,who|without
A brown horse TTED slowly past.|rot|tie,jet,got,oil|trotted
Use sand to extinguish the CAMPE.|fir|ink,jar,lit,mix|campfire
The bully tried to INTIATE the younger children.|mid|hem,sit,tip,fix|intimidate
They ISHED the gruelling race across the mountains.|fin|pin,tie,son,man|finished
The inept GLER dropped every ball.|jug|gap,but,cue,jar|juggler
She was curious about the rhythm of the drums in the DISCE.|tan|met,pin,was,aid|distance
I loathe the smell of boiled BAGE.|cab|eat,wax,bow,bed|cabbage
They live in a charming TAGE with roses round the door.|cot|its,put,now,boy|cottage
The CONST dripping of the tap kept me awake.|tan|jar,put,too,ace|constant
The equipment was stored in the dusty shed behind the NASIUM.|gym|tum,aim,big,map|gymnasium
A huge crowd gathered to watch the EWORKS.|fir|row,for,jar,dip|fireworks
The eccentric inventor kept a CROILE in his bath.|cod|dig,cut,cap,cat|crocodile
A sinister URE in black stood under the lamp.|fig|him,fry,gel,far|figure
`;
  raw.three6 = `
A GESQUE stone face stared down from the church roof.|rot|won,rod,red,top|grotesque
The soldiers had to HDRAW from the bridge.|wit|low,law,act,raw|withdraw
A locked box will always INTUE me.|rig|six,fix,fur,red|intrigue
The cook became STERED when forty guests arrived at once.|flu|tug,all,hum,log|flustered
The butler had IMPECLE manners.|cab|aim,any,tea,raw|impeccable
A huge wave could OVERWH the tiny boat.|elm|age,mud,leg,lip|overwhelm
The coach had to reprimand two players for HTING.|fig|log,oil,leg,air|fighting
`;
  raw.fit1 = `
sa,orse|vie,ords|w|clst
shal,ot|shel,ost|l|tmpc
quie,akes|fla,oast|t|brmw
begi,ice|tur,one|n|dbfs
pou,obot|cove,un|r|fnts
no,ins|thro,ith|w|sbpg
jo,alls|clim,eans|b|wleg
tha,oy|bea,ask|t|mncb
bo,lant|hi,roud|p|sdat
sou,ower|shar,lay|p|srcl
fla,hree|sho,hat|t|gwpk
far,ale|ja,ine|m|tbdw
ti,izza|shi,ut|p|ntmc
shar,ind|coo,iss|k|pwfh
lov,ar|sam,ight|e|mtlw
woo,ast|cal,ead|l|fmbh
mus,oast|bu,own|t|smbg
kep,his|shor,ower|t|lcps
mil,ind|brea,eep|k|dwmf
wil,ate|unti,ines|l|dctf
fro,oon|the,usic|m|gnwe
sin,et|bein,oes|g|hftw
ca,one|brai,urse|n|bdlc
stuf,ail|of,elt|f|ptmb
bac,iss|see,nock|k|mdhp
swi,ight|far,eans|m|delw
veno,eat|ar,ouse|m|tsbh
ja,eal|dru,ix|m|wlrs
cu,our|ho,ipe|p|dyrw
tea,ango|fil,uck|m|ltsr
agai,ot|bea,ext|n|tdsr
sig,ews|seve,ine|n|tdsp
boo,ess|cal,akes|m|fljr
thro,in|kne,ater|w|erpd
shal,et|wal,ion|l|ytpe
save,ate|buil,oing|d|rbsg
pul,ines|tai,ie|l|pfdn
roo,ore|ai,oved|m|dtlk
me,old|hea,oot|t|mhlw
stil,ead|awfu,ater|l|rdeh
mea,ess|hote,ook|l|ntcs
bea,oof|tige,at|r|wtck
bow,ove|tota,oves|l|mdrc
jum,ost|swa,art|p|mtwc
blac,ick|tas,ite|k|slrn
`;
  raw.fit2 = `
empt,ears|hair,our|y|fspl
as,ite|shoc,eys|k|ldsb
blo,ing|la,ig|w|rtgb
slim,ours|gidd,ap|y|sltd
came,ads|til,ate|l|tsrm
bran,ried|hel,ay|d|pmkc
as,ey|luc,een|k|bhsp
mol,at|slid,ars|e|tvpl
lif,ach|whos,at|e|tbmo
ba,ush|hou,ules|r|pmyh
brin,ot|rin,as|g|krsh
ki,able|se,hin|t|cfwg
blo,eek|slo,rote|w|gtpb
pus,orns|flas,ot|h|scmp
gol,ucks|see,ance|d|lrpn
stea,onth|the,eans|m|ldyw
roun,ip|men,ue|d|rskh
clo,itch|pee,et|p|tndy
ba,oose|youn,ets|g|rlns
mout,ut|cras,unt|h|cbpr
meta,og|bal,ads|l|dmct
bee,asty|begu,ote|n|tpmv
na,izza|grou,ain|p|twmg
thir,ust|li,eer|d|blsj
allo,ait|ho,ear|w|tdbg
bo,indy|ble,ing|w|tdbl
grou,ain|kee,eace|p|tflk
hea,ill|pain,ank|t|drsw
sea,emon|coo,arge|l|stmp
po,rice|cho,ies|p|tlhw
fu,urse|onio,ames|n|tbgd
ar,atch|wor,ole|m|tcbd
pee,ept|tan,inds|k|srlw
bot,ay|catc,ears|h|sbfg
stol,yes|abl,ye|e|trpa
coo,eap|ow,ower|l|nspr
fis,ot|witc,ave|h|cpnr
wil,ab|il,ady|l|kwdt
he,ight|lio,oisy|n|mshw
car,ream|bore,izzy|d|rbst
trai,eck|ca,orth|n|klfw
bel,en|sen,urn|t|dfbs
`;
  raw.fit3 = `
glo,ood|ne,ings|w|pbtg
tel,ean|meta,unch|l|dpbm
hos,aste|fas,ale|t|phwb
shee,upil|la,inch|p|wcrt
for,outh|he,ayor|m|prst
le,oor|roa,oes|d|vgrm
ope,ail|seve,ame|n|swhf
ti,aw|chim,ets|p|tsln
stud,ap|gre,ard|y|spwn
fla,oody|ve,oes|g|wthx
cra,eef|tu,east|b|gpmy
clu,eg|com,eef|b|pmke
arro,ash|ja,atch|w|rblp
chic,it|wor,ey|k|dfhb
chil,iar|tel,ow|l|dres
che,itch|vie,hy|w|fdst
cro,ife|sno,ater|w|crlt
fu,otes|alie,ote|n|rmtd
ja,ich|hou,olls|r|lbwm
wor,at|albu,ean|m|plbt
sni,ony|ri,lan|p|bafc
fla,uts|sin,oal|g|cpmk
tote,enu|ai,oved|m|rdsl
ter,ain|see,inus|m|rsln
toxi,lean|dis,ut|c|htgn
har,ates|fee,uper|d|sltm
huf,ears|rif,eet|f|dtws
suga,ains|ai,eal|r|stmp
craf,um|shir,old|t|shcr
dee,asta|zi,ound|p|tsrm
crie,rill|name,rip|d|strg
ange,ined|pul,ine|l|pfmv
snif,ell|chie,its|f|swhb
be,row|wron,rass|g|tbfc
loca,ean|il,ikes|l|dpkm
dra,et|glo,ings|w|ptbs
sui,ale|an,anks|t|hbdy
plum,ots|ta,hase|p|smwb
lai,ucks|woo,oom|d|rltf
dee,ride|ra,erch|p|gmdt
pai,ress|squi,og|d|lcnb
musi,ars|comi,ap|c|gmlb
`;
  raw.fit4 = `
ja,elic|ca,ich|r|mwtb
ma,iggy|sni,its|p|wtsg
smel,iver|mil,eaf|l|fsdt
pum,oly|po,aid|p|cmhl
bo,lory|brin,ot|g|sowp
ble,ere|arro,ag|w|dmfh
ge,eets|dru,ess|m|lbnd
poin,ied|coas,orn|t|pldh
hu,eant|swa,onth|m|nbtp
gri,ail|glea,ucus|m|ntpf
tras,unt|pooc,ooks|h|cslr
fles,iss|flus,ad|h|dmpw
sho,ipe|chi,uffy|p|sdwt
sla,enny|fla,lan|p|bwgm
dept,ear|weig,op|h|bwpf
dis,um|batc,ead|h|mbrs
thre,ire|ne,elly|w|tebf
lam,ins|clu,eard|b|peas
fo,ules|flou,uler|r|pgty
ris,inds|duc,ings|k|twre
hel,urr|stam,eep|p|dbmo
sel,ence|el,aces|f|lpds
ski,ower|plo,hone|p|stdm
basi,aws|oi,ike|l|scdk
groo,at|ite,ake|m|hwtb
to,iggy|cha,ure|p|mwdy
ski,eeds|reig,ets|n|hstp
su,ug|char,ain|m|tslp
allo,hys|pa,iped|w|psrt
quie,ry|orbi,ap|t|dcwp
sa,aily|hi,oggy|d|cset
as,ates|smas,ung|h|spdm
towe,ooks|grow,ink|l|srkg
pee,aid|too,umps|l|mprs
lo,inds|kne,ind|w|bmkr
how,ap|skul,ions|l|skcp
fai,ises|pea,ods|r|snbl
rang,ats|tid,ight|e|yblw
inne,ed|adde,ank|r|dwlb
ho,ould|dra,reck|w|dymg
cro,asp|sno,ear|w|ghpr
fle,aved|sa,heat|w|clxe
scra,uch|for,ill|m|kgby
`;
  raw.fit5 = `
co,une|hu,ear|t|nbpr
fi,erm|son,iven|g|lrtd
slim,ell|lorr,our|y|sfht
swee,ins|vaul,aste|t|pwrh
fle,idow|to,ise|w|edym
di,rub|ji,erms|g|dbtp
keba,end|we,ully|b|srdf
cla,oses|di,ewt|n|dpgm
ra,ild|ste,altz|w|mpgs
tent,im|itc,ear|h|sndr
gra,anjo|ca,ane|b|mtnw
gri,ecks|apro,otch|n|rhgd
cloc,azoo|pac,its|k|awsb
lon,rill|ba,own|g|dtlm
lea,olka|coo,iles|p|fksr
sho,ests|hi,ipes|p|gtes
bega,eeds|va,oon|n|tcsr
com,rief|ru,oast|b|gmet
whi,lum|za,ick|p|gtrm
belo,ages|ja,hose|w|mrcg
col,ecks|nee,ue|d|srpk
tyin,one|pe,lide|g|spht
stai,ose|unio,ow|n|rdhl
bul,anes|ova,oved|l|mkbc
jo,urst|mo,egun|b|dwtc
hars,id|hitc,ire|h|lfdm
beas,ore|wris,ies|t|dgpl
sca,ooms|roa,ugby|r|dmnb
grie,lips|ree,ills|f|sdbk
owne,ear|chil,oor|d|lrbp
len,isco|tune,ine|d|sptc
`;
  raw.fit6 = `
bol,ingo|her,eeds|d|lsen
ahea,eer|houn,ated|d|bpls
moa,eed|fla,eedy|n|wtrs
shar,rone|cam,arks|p|edkn
sel,imes|rol,ink|l|rfdm
ree,lare|che,ists|f|wlkm
tawn,ards|pesk,um|y|bsch
bo,rove|pum,rune|p|gdat
quac,ale|tus,art|k|hdtm
gra,aps|clai,oose|m|nbry
bull,ams|whe,ears|y|tgds
loo,ose|soo,amed|n|tlkp
toug,int|mes,ost|h|dmlt
sca,aved|scou,opes|r|tclm
stra,atch|fe,itty|w|ntrb
ach,awn|hair,et|y|slpm
tape,ares|frie,ried|d|srpf
rea,ike|dua,ast|l|mdpb
gna,ants|slo,ent|w|rtbp
to,it|gna,arms|w|rtgn
wis,old|nort,eed|h|twsp
mil,ips|tune,ream|d|sltk
tuni,ow|topi,akes|c|wsjr
su,aps|me,inth|n|mldw
trai,eck|law,uns|n|fpkt
swee,ies|erup,oes|t|hdgr
oddl,arn|wisp,ell|y|wstc
sea,eens|cu,owel|t|rpmb
ski,eon|eve,od|n|spmt
ge,uch|gloo,op|m|lsyt
loo,ush|dri,url|p|bfnt
war,anda|hoo,int|p|dtkm
gra,ags|cra,eady|b|mhrg
`;
  raw.move1 = `
task|all|t|ask|tall
theme|kit|e|them|kite
plate|sort|p|late|sport
hair|were|h|air|where
`;
  raw.move2 = `
rice|spots|r|ice|sports
drawn|one|n|draw|none
tiny|dirt|y|tin|dirty
grown|show|n|grow|shown
flow|right|f|low|fright
hate|buses|h|ate|bushes
awake|long|a|wake|along
worn|had|r|won|hard
land|heave|n|lad|heaven
pain|pants|i|pan|paints
based|scare|d|base|scared
spell|age|p|sell|page
went|dug|n|wet|dung
tear|large|r|tea|larger
crow|lever|c|row|clever
pink|too|k|pin|took
`;
  raw.move3 = `
chill|rush|c|hill|crush
break|bun|r|beak|burn
pint|sappy|n|pit|snappy
curved|save|d|curve|saved
manager|drive|r|manage|driver
model|cap|l|mode|clap
glove|win|g|love|wing
sumo|fur|o|sum|four
fire|scram|e|fir|scream
pleased|close|d|please|closed
whoop|arm|w|hoop|warm
rung|sail|n|rug|snail
fare|her|e|far|here
mind|bad|n|mid|band
every|crawl|y|ever|crawly
bowl|how|l|bow|howl
aboard|rod|a|board|road
wink|seat|w|ink|sweat
smash|nails|s|mash|snails
voted|rain|d|vote|drain
your|cheek|y|our|cheeky
heart|boom|r|heat|broom
many|ended|m|any|mended
tweak|stars|t|weak|starts
mend|meals|d|men|medals
tone|chose|n|toe|chosen
ghost|sun|g|host|sung
named|ten|d|name|tend
flew|pop|l|few|plop
trick|makes|r|tick|makers
bait|cross|a|bit|across
clay|oats|c|lay|coats
grub|room|g|rub|groom
fuse|acts|f|use|facts
shot|nets|s|hot|nests
germ|pea|r|gem|pear
blown|take|n|blow|taken
`;
  raw.move4 = `
chain|ward|a|chin|award
comet|weigh|t|come|weight
bore|root|b|ore|robot
paste|glam|e|past|gleam
fund|nose|d|fun|nosed
pinch|itch|p|inch|pitch
seal|knee|l|sea|kneel
what|son|w|hat|sown
cheat|fin|e|chat|fine
tray|grin|a|try|grain
dare|hers|d|are|herds
heard|fiend|r|head|friend
skies|rang|e|skis|range
fact|scar|f|act|scarf
pied|rank|d|pie|drank
wiped|like|d|wipe|liked
hurt|wide|r|hut|wider
fowl|lips|f|owl|flips
duel|party|l|due|partly
lost|pears|s|lot|spears
horsey|ears|y|horse|years
snore|arrow|n|sore|narrow
agreed|bear|d|agree|beard
gust|paces|s|gut|spaces
ring|hid|n|rig|hind
bury|bed|r|buy|bred
ready|fluff|y|read|fluffy
around|beds|a|round|beads
fussy|risk|y|fuss|risky
served|meal|d|serve|medal
broken|bags|n|broke|bangs
fairly|idea|l|fairy|ideal
lied|wire|d|lie|wired
snowy|brain|y|snow|brainy
raid|reds|a|rid|reads
bully|dear|y|bull|deary
witch|bath|c|with|batch
shook|elf|s|hook|self
turned|bid|r|tuned|bird
pilot|moves|i|plot|movies
quite|plans|e|quit|planes
forced|inner|d|force|dinner
`;
  raw.move5 = `
weave|pure|e|wave|puree
tile|end|l|tie|lend
list|tones|s|lit|stones
then|hero|n|the|heron
chick|money|k|chic|monkey
bleat|cover|l|beat|clover
apart|piece|a|part|apiece
backing|lack|c|baking|clack
oily|speed|y|oil|speedy
sprout|joke|r|spout|joker
dent|even|t|den|event
drone|cook|r|done|crook
going|most|i|gong|moist
fawn|ants|w|fan|wants
hint|sped|n|hit|spend
drown|stay|r|down|stray
acid|rust|c|aid|crust
flair|sing|l|fair|sling
mean|carer|e|man|career
brat|wipes|r|bat|wipers
flock|eat|f|lock|feat
trap|fines|t|rap|finest
tenth|old|h|tent|hold
cloudy|water|y|cloud|watery
trays|sands|t|rays|stands
danger|move|d|anger|moved
mulch|gum|l|much|glum
twirly|might|y|twirl|mighty
slows|ticks|s|lows|sticks
crash|ride|r|cash|rider
traps|rides|r|taps|riders
dealt|put|t|deal|putt
pests|lice|s|pets|slice
scent|tops|s|cent|stops
glued|bake|d|glue|baked
spoil|luck|p|soil|pluck
suite|cubs|e|suit|cubes
stack|pies|s|tack|spies
flaw|lies|f|law|flies
stand|seals|t|sand|steals
metre|join|t|mere|joint
cube|stale|b|cue|stable
`;
  raw.move6 = `
hearted|coal|r|heated|coral
dearly|stare|d|early|stared
clause|grave|l|cause|gravel
blazer|cod|r|blaze|cord
trusty|car|t|rusty|cart
maker|feed|r|make|freed
bread|dippy|r|bead|drippy
window|give|n|widow|given
sight|seed|t|sigh|steed
create|for|e|crate|fore
mouldy|pick|y|mould|picky
dived|seize|d|dive|seized
shifty|was|y|shift|ways
twitchy|grass|y|twitch|grassy
lease|words|l|ease|worlds
emerged|bus|d|emerge|buds
shaped|poise|d|shape|poised
exposed|argue|d|expose|argued
poked|chase|d|poke|chased
colder|ages|c|older|cages
squashy|catch|y|squash|catchy
jazzy|fuzz|y|jazz|fuzzy
waddled|code|d|waddle|coded
bending|ones|b|ending|bones
sleepy|fling|y|sleep|flying
frozen|rated|n|froze|ranted
spines|nice|e|spins|niece
tries|spat|r|ties|sprat
skater|dip|r|skate|drip
scaled|place|d|scale|placed
meant|vet|n|meat|vent
prints|tips|r|pints|trips
droopy|frost|y|droop|frosty
dreamt|rip|t|dream|trip
`;
  raw.make1 = `
news,few,flap|need,bee,bike|bid,bin,bed,end
`;
  raw.make2 = `
take,tap,tape|fold,far,card|odd,lad,rod,add
hunt,hill,will|hole,horn,born|herb,bore,hero,role
easy,gas,game|gate,eat,else|see,tea,sea,eel
news,few,flap|lads,sad,soup|pad,old,lad,sap
card,art,tube|land,and,dare|lad,end,den,ear
lift,tour,four|says,save,wave|seas,away,sway,wavy
bank,fan,from|ours,fur,frog|our,for,rug,son
`;
  raw.make3 = `
wood,way,rays|link,lot,dots|sit,its,oil,not
wide,hide,hold|push,bush,bone|ones,upon,posh,open
yard,ran,fans|toot,ore,grew|owe,got,row,two
hill,lot,lots|grew,win,wing|new,egg,wig,pie
went,sent,tips|head,leaf,fool|flea,half,fold,loaf
sand,not,lots|busy,see,beef|bee,bus,eye,fee
clam,lab,bits|trip,rip,pour|our,pit,put,top
cake,case,seas|pots,posh,shoo|hoop,spot,shop,host
poem,ear,barn|luck,cue,duet|let,led,due,cut
meat,tea,toes|lets,set,sink|lie,let,sit,lit
them,hear,bark|chef,heat,bath|cafe,feat,hate,beat
grab,rat,twig|grid,rip,plug|lip,rid,rug,dig
fuel,form,worm|such,soon,moon|much,mush,shoo,sumo
clay,law,were|main,aid,down|din,and,now,won
reds,fed,foil|ring,bin,bird|dig,big,din,rid
flat,lad,diet|hits,its,sway|shy,was,ash,hit
joke,jar,cars|peep,pup,cups|use,cup,cue,see
soil,oil,lion|over,veg,gold|rod,ore,gel,loo
more,must,dust|role,rice,mice|come,limo,mile,lime
earn,arm,male|with,its,soil|owl,hit,low,oil
cook,loo,ling|nine,bin,bath|ban,tea,ate,hit
fine,near,army|feed,edge,gear|fare,fear,read,deer
hook,hose,rise|mail,male,file|meal,mill,fail,fell
rice,rich,chip|post,posh,shoo|spot,hoot,stop,hoop
blow,bee,week|fame,for,horn|men,ore,fan,her
free,feel,peel|flag,fine,line|fail,life,lean,leaf
rock,rid,lids|cure,can,wand|raw,cue,end,due
fits,five,wave|wake,wash,wish|hawk,wise,weak,swan
burn,bugs,legs|lips,lies,sees|less,else,peel,pies
`;
  raw.make4 = `
coal,cope,peas|sick,site,tell|kite,sell,like,lets
lamp,lake,take|torn,tend,bend|none,done,bent,note
area,ease,sell|mane,near,arch|harm,hare,cane,care
each,harm,farm|swap,pool,cool|cows,laps,coop,loop
rode,did,tidy|boot,out,putt|too,tut,tub,bop
owls,seat,heat|snip,peek,week|pink,wink,weep,wipe
eats,sang,bang|soup,pink,link|snip,plus,slip,upon
shot,hop,poms|deep,eel,loud|odd,led,due,old
glow,flow,fire|toad,load,leap|tale,deal,told,date
fins,fee,peep|camp,car,jars|jam,map,rap,jar
long,lay,days|flea,far,earn|fan,fee,are,ear
task,was,walk|town,how,hail|won,lit,hot,low
eggs,gap,taps|well,low,howl|how,owl,who,owe
cars,cash,dish|goat,gone,tone|neat,gate,tent,toot
toes,seal,last|wool,loaf,face|leaf,flea,lace,wolf
foam,fin,ping|plum,pea,heap|map,lap,hem,pup
drop,poem,menu|hats,stir,riff|fist,rats,arts,star
loop,too,tick|howl,bow,bear|who,raw,bar,row
deep,see,shot|hung,run,rope|peg,hen,hop,hug
buns,bog,logs|chug,coo,tool|too,tug,loo,lot
whey,wig,wigs|four,fun,sung|fur,for,run,son
held,hero,rode|past,pace,cell|last,seal,step,pest
dish,host,cost|roof,fear,year|roar,fare,rare,rear
fins,pin,plug|moth,not,need|hot,ten,ton,hem
beef,reef,fair|meal,real,liar|mill,area,lime,mail
sets,hose,echo|skin,desk,made|skim,mend,idea,send
gave,evil,lied|roof,food,dogs|frog,rods,door,four
tide,mid,mean|rank,ban,buck|can,rub,run,car
tank,pan,poly|gets,set,seat|sat,age,see,tag
ends,due,fuel|lick,cub,tuba|cut,lab,but,bat
fact,coo,pool|army,mug,huge|are,hem,her,ear
chat,harm,warm|sway,wake,fake|easy,weak,safe,keys
sumo,mode,deal|pipe,peel,else|pies,pips,eels,slip
call,loo,tool|tame,man,rang|era,ant,ten,eat
cell,tell,turn|glow,blow,bake|blew,kale,lake,bowl
reef,era,wrap|eggs,gap,taps|egg,peg,tea,tap
pens,peck,kick|lens,leap,trap|tear,plan,east,tale
glue,gel,well|bare,ban,bank|era,bar,ear,are
pods,pint,hint|flew,felt,melt|feet,meet,left,fell
less,say,pays|used,ear,ward|was,sad,sea,saw
fact,fake,keen|does,dome,meal|mode,load,sled,made
cage,case,sets|bass,bane,newt|stew,base,neat,sent
zone,son,scan|gets,met,moon|moo,get,got,toe
grab,able,left|rain,inch,chew|each,hare,warn,cane
cake,cast,stew|mite,mini,nine|mine,teen,meet,item
`;
  raw.make5 = `
scar,air,fire|paws,win,ping|wig,gap,was,saw
name,mere,read|pity,type,pets|step,pies,spit,pits
rest,star,arty|safe,fete,tear|fret,tree,east,eats
span,ship,whip|same,side,hide|seem,ease,mash,said
cold,cope,peas|town,tofu,fury|worn,turn,fort,torn
pegs,saw,yawn|bent,tug,bugs|but,get,tub,use
dock,sick,size|gong,song,sofa|gang,fang,soon,sang
come,can,hand|mutt,map,tape|tap,met,eat,tum
pets,type,city|stay,vest,gave|stag,gets,vase,save
dust,sea,read|drop,oil,kilo|old,rod,lip,lid
wear,pear,puff|cold,sold,stag|last,coat,cost,cats
pity,pea,feat|bags,buy,buys|bug,bay,bus,say
toad,teen,been|lend,legs,pegs|ends,sled,need,peel
zany,ant,thin|tags,age,ever|vet,get,ear,rat
heal,heir,lair|pang,pass,miss|snip,ping,spin,gain
live,limo,mops|pond,pose,seek|poke,ends,peek,keen
copy,cows,jaws|pick,pips,caps|skip,sack,sick,pack
cane,caps,pups|past,pang,gong|goat,soap,sang,taps
does,site,bite|lift,tank,rank|talk,tail,raft,rain
bird,iron,none|used,seen,bent|bend,bees,teen,tend
vane,fan,foul|torn,for,fail|oil,ran,air,ton
fund,mend,menu|tidy,lady,lack|lick,city,tack,acid
gain,aim,myth|farm,arm,mats|sat,art,far,mat
more,move,live|haul,hack,pick|hula,pack,pail,hail
raid,rate,kite|pink,pits,kits|tips,sink,pint,pins
slug,slop,open|pill,pine,neck|pink,lice,like,lick
yard,you,foul|buys,bar,hare|shy,bus,ash,sea
kiss,sit,kits|pale,lab,baby|bay,pea,pay,yap
lips,pips,park|mend,send,step|nest,pens,meet,seed
chin,nice,dice|kind,doom,room|norm,monk,mind,rink
ages,pies,pile|vets,pots,pour|soup,poet,tops,puts
kale,all,lamb|laid,aim,mole|old,aid,oil,mid
side,silk,walk|with,wins,sons|hint,nowt,this,wits
fans,wins,wind|hare,core,corn|horn,near,arch,earn
`;
  raw.make6 = `
lass,lake,poke|sock,song,lung|logs,slug,sung,luck
poor,ramp,lamp|gale,east,fast|left,seal,lets,self
mats,bats,burn|land,band,beat|date,tale,bent,able
plus,sale,gale|says,ship,whip|pays,swap,ways,paws
they,heal,tall|ride,idol,bolt|boil,bold,role,belt
chic,hiss,less|kart,arts,guts|task,tags,gust,rats
bass,pass,pied|fast,cast,cord|acts,rats,sofa,star
heel,lung,dung|rats,such,much|hats,arms,harm,mash
warn,arts,wits|sack,acts,sits|sick,task,kits,tick
tube,beat,atom|pear,arch,chum|hear,each,race,camp
rust,last,late|bats,hats,halo|bolt,alas,halt,lots
swim,wind,mind|slip,lied,heed|lids,help,shed,ship
fear,tear,team|pock,lock,leaf|clop,clap,fake,peck
lend,hand,halt|pate,rate,rays|area,tray,east,stay
adds,lead,mole|tens,date,soda|send,note,nets,does
puts,but,bake|lone,won,when|own,eel,how,who
back,ache,when|gram,rain,wink|rank,wing,warn,rink
have,even,nerd|grub,burp,pray|grab,bury,purr,yard
hole,sale,sail|zest,rest,reds|sets,sees,tree,seed
keep,seed,dips|what,than,nest|eats,hens,when,tens
peck,neck,naan|mare,bare,boys|easy,ears,roam,some
keep,seed,dogs|loot,good,dung|tool,onto,undo,gold
jets,sea,weak|bend,did,wide|web,new,bid,bed
lens,hen,heir|note,got,gems|see,men,gem,one
soak,also,goal|thud,moth,limo|hold,loud,told,idol
hack,back,boar|dock,rock,rail|lick,rack,acid,coal
told,sole,ends|bolt,solo,ours|lost,root,tubs,tool
fill,roll,roam|part,sort,soar|star,rats,spot,pots
roam,oats,eats|ache,chop,stop|heap,cope,each,pest
jive,vest,stew|mode,deed,edgy|edge,eyed,dome,made
meet,team,mane|cool,lows,swag|logo,owls,logs,cows
dove,oven,tend|hall,alas,vast|lava,halt,last,salt
tens,some,come|ever,room,boom|more,over,bore,move
fuse,uses,zest|vary,area,gear|grey,rear,very,gave
`;
  raw.trim1 = `
mother,her|honour,our|anyway,way|any,yawn,away,an|keep only the last three letters
breathe,the|surface,ace|told,old|dolt,to,lot,do|keep only the last three letters
snail,nail|cloud,loud|proof,roof|poor,for,fproo,roo|take away the first letter
smiled,smile|bumpy,bump|heart,hear|art,rah,era,hart|take away the last letter
many,any|around,round|warm,arm|raw,mwar,marw,mra|take away the first letter
shut,hut|shore,ore|grand,and|ran,rang,an,drag|keep only the last three letters
pleased,please|larger,large|stolen,stole|ones,lost,lone,tole|take away the last letter
snow,now|height,eight|asleep,sleep|easel,peel,laps,peels|take away the first letter
leafy,leaf|pasta,past|song,son|no,so,go,on|take away the last letter
grabbed,bed|happen,pen|caravan,van|an,car,ca,ran|keep only the last three letters
cheat,heat|dinner,inner|supper,upper|super,pups,sure,user|take away the first letter
tube,tub|voted,vote|bumpy,bump|yum,ump,buy,yumpb|take away the last letter
bride,ride|black,lack|height,eight|high,eighth,hight,heigh|take away the first letter
where,here|done,one|bring,ring|brin,brig,bin,grin|take away the first letter
maker,make|lined,line|crawly,crawl|rawly,craw,raw,clay|take away the last letter
other,her|donkey,key|kitchen,hen|itch,thin,kit,hint|keep only the last three letters
`;
  raw.trim2 = `
wing,win|wider,wide|tank,tan|an,ant,kant,ank|take away the last letter
towers,tow|officer,off|badly,bad|day,lady,lay,bay|keep only the first three letters
sized,size|bully,bull|diner,dine|end,nerd,red,din|take away the last letter
seagull,sea|offers,off|tapirs,tap|pair,arts,tapis,tapir|keep only the first three letters
vibrate,ate|relay,lay|fiend,end|fin,in,fend,if|keep only the last three letters
window,wind|finest,fine|waste,was|wast,east,sew,ate|take away the last two letters
filthy,filth|rumbled,rumble|damaged,damage|dam,degamad,ddamage,damag|take away the last letter
distant,ant|cared,red|funfair,air|far,fun,ff,ruin|keep only the last three letters
sleepy,sleep|dine,din|wink,win|in,ink,wnk,wik|take away the last letter
weight,weigh|trendy,trend|bowl,bow|owl,low,blow,bwl|take away the last letter
eyelids,eye|tootle,too|dinners,din|dine,end,inner,red|keep only the first three letters
caused,cause|cheeky,cheek|chased,chase|ache,cased,has,shade|take away the last letter
care,car|firefly,fir|cabinet,cab|bin,bent,beat,cabin|keep only the first three letters
stage,stag|lovey,love|escaped,escape|scaped,peace,speed,caped|take away the last letter
click,lick|brainy,rainy|feast,east|seat,feat,fest,set|take away the first letter
rodeo,rode|tuned,tune|scare,scar|escar,ace,care,car|take away the last letter
yeast,east|whack,hack|boiled,oiled|bold,lied,led,oil|take away the first letter
thought,though|sneezed,sneeze|horsey,horse|sore,shore,hers,rosy|take away the last letter
pupil,pup|pants,pan|theme,the|them,he,meet,heme|take away the last two letters
woken,woke|site,sit|rode,rod|roe,do,ode,red|take away the last letter
aiming,aim|lawn,law|force,for|or,fore,ore,core|keep only the first three letters
tense,ten|with,wit|settle,set|see,lets,sett,eel|keep only the first three letters
waved,wave|swamp,swam|located,locate|cadet,dealt,acted,ocat|take away the last letter
flow,low|floss,loss|black,lack|back,lab,cab,ack|take away the first letter
cancel,can|figures,fig|bushes,bus|use,shes,she,bush|keep only the first three letters
praise,raise|swarm,warm|sworn,worn|rows,son,now,sorn|take away the first letter
closet,close|firm,fir|budget,budge|tube,get,bud,debut|take away the last letter
teacup,tea|bustle,bus|rubbing,rub|bin,bib,rung,bu|keep only the first three letters
hedge,edge|place,lace|bend,end|den,bed,denb,dben|take away the first letter
howl,how|madness,mad|shelves,she|elves,less,helve,shelve|keep only the first three letters
funnel,fun|bidet,bid|matters,mat|art,era,smatter,tame|keep only the first three letters
flair,lair|party,arty|table,able|beat,bleat,bat,tale|take away the first letter
beanbag,bag|raid,aid|blown,own|bowl,bow,low,lown|keep only the last three letters
dinner,inner|slayers,layers|stopped,topped|posted,stoped,pesto,sopped|take away the first letter
stalk,talk|rash,ash|years,ears|era,year,easy,yeas|take away the first letter
`;
  raw.trim3 = `
shiver,hive|traps,rap|beard,ear|bred,bear,bead,bard|take away the first and last letters
self,elf|welfare,are|fireman,man|ear,firman,fir,rain|keep only the last three letters
really,real|locket,lock|events,even|teen,set,evens,vent|take away the last two letters
rather,rat|taped,tap|teatime,tea|meet,mite,item,ate|keep only the first three letters
score,sore|break,beak|slick,sick|licks,ski,lick,silk|take away the second letter
brand,and|rotate,ate|fact,act|ca,cat,tacf,fct|keep only the last three letters
cellar,cell|floppy,flop|rungs,run|runs,rugs,rug,rung|take away the last two letters
angel,gel|warden,den|molten,ten|let,molt,mol,toe|keep only the last three letters
spies,pie|white,hit|flown,low|lown,won,flow,own|take away the first and last letters
rally,all|holds,old|frame,ram|are,me,fame,frae|take away the first and last letters
letter,let|summit,sum|ripen,rip|pen,pin,pine,ripe|keep only the first three letters
code,cod|traced,trace|tasted,taste|seat,date,east,sett|take away the last letter
spying,spy|hiding,hid|peachy,pea|each,heap,ch,peach|keep only the first three letters
tangled,angle|clips,lip|dears,ear|era,red,read,ears|take away the first and last letters
ranted,ran|armpits,arm|farmer,far|farm,armer,are,fame|keep only the first three letters
debut,but|mushy,shy|recap,cap|are,pace,race,pacer|take away the first two letters
parts,arts|knight,night|traced,raced|dear,aced,race,tear|take away the first letter
tasks,ask|paces,ace|darts,art|dart,sat,rat,star|take away the first and last letters
hoping,ping|juicy,icy|shone,one|ones,son,sone,shoe|take away the first two letters
meet,met|speed,seed|drown,down|row,won,nod,own|take away the second letter
where,were|clogs,cogs|head,had|he,hed,daeh,ead|take away the second letter
bean,ban|blend,bend|spun,sun|pun,up,puns,us|take away the second letter
great,eat|surely,rely|uphill,hill|pill,pull,lip,ill|take away the first two letters
turnip,turn|racket,rack|newly,new|we,wly,nely,newl|take away the last two letters
tackled,tackle|doubled,double|theme,them|hem,meet,the,met|take away the last letter
hits,its|turban,urban|places,laces|paces,aces,place,clap|take away the first letter
boards,boar|trainee,train|highly,high|ighlyh,hly,ighly,ighl|take away the last two letters
plants,pants|steal,seal|blank,bank|lab,lank,ban,blan|take away the second letter
chives,hive|pairs,air|flakes,lake|lakes,elk,kale,flake|take away the first and last letters
timid,mid|profits,its|scout,out|to,cut,so,cuts|keep only the last three letters
asking,skin|power,owe|grape,rap|pear,gape,era,pea|take away the first and last letters
tours,ours|crows,rows|cheap,heap|cap,ace,chap,ache|take away the first letter
sunk,sun|emerged,emerge|aged,age|deg,ged,aed,dgea|take away the last letter
nail,nil|poet,pet|raising,rising|rains,grain,grains,rings|take away the second letter
damaged,damage|reduced,reduce|lemony,lemon|lone,money,mole,only|take away the last letter
`;
  raw.trim4 = `
skis,kiss|stick,ticks|swipe,wipes|wipe,pies,sipe,wise|move the first letter to the end
burns,buns|chief,chef|cheap,chap|ace,heap,pace,each|take away the middle letter
sage,ages|free,reef|sword,words|sord,rods,rows,word|move the first letter to the end
lemurs,emu|kitchen,itch|boiled,oil|lid,lie,led,lied|take away the first letter and the last two
mining,mini|catty,cat|erase,era|ease,rase,ear,see|take away the last two letters
nicely,nice|backup,back|mainly,main|any,lay,nail,manly|take away the last two letters
burn,bun|beast,beat|solve,sole|vole,lose,love,loves|take away the last letter but one
free,reef|sword,words|spark,parks|spar,par,sark,park|move the first letter to the end
museum,use|ranted,ant|rarely,are|rare,rear,rely,ear|take away the first letter and the last two
richest,chest|attempt,tempt|extent,tent|next,teen,ten,text|take away the first two letters
grated,rat|opener,pen|lowest,owe|lowe,lows,lowes,low|take away the first letter and the last two
players,layer|factors,actor|drains,rain|ran,rains,drain,ains|take away the first and last letters
pool,loop|slap,pals|flow,wolf|low,owl,fowl,lowf|write it backwards
reverse,ever|tracker,rack|smashed,mash|shade,sashed,ashed,mess|take away the first letter and the last two
starch,star|blanket,blank|nearby,near|bar,ear,year,any|take away the last two letters
riders,rides|axle,axe|land,lad|an,and,danl,dna|take away the last letter but one
pipes,pies|coast,cost|hears,hers|hear,era,shear,she|take away the middle letter
reads,reds|bound,bond|hoops,hops|posh,hop,hoop,shoo|take away the middle letter
tough,ought|slayer,layers|share,hares|hears,ears,hare,hers|move the first letter to the end
pumps,pups|month,moth|solar,soar|sola,also,lar,olar|take away the middle letter
rising,sing|typing,ping|blown,own|on,lown,no,blow|take away the first two letters
steep,step|dusty,duty|going,gong|goig,oing,gnio,ging|take away the middle letter
hears,hers|garbage,garage|munch,much|hum,mun,chum,mnch|take away the middle letter
dollar,doll|packet,pack|fluke,flu|fuel,elf,flue,elk|take away the last two letters
search,arch|invest,vest|mashed,shed|shame,ash,mash,made|take away the first two letters
swipe,wipes|stable,tables|slight,lights|light,sight,tlighs,sligt|move the first letter to the end
supper,super|ways,was|lice,lie|ice,icel,ecil,eci|take away the third letter
tightly,tight|jetty,jet|sonar,son|soar,no,on,so|take away the last two letters
prune,run|propel,rope|blade,lad|bad,led,blae,lab|take away the first and last letters
calls,all|facts,act|froth,rot|fort,or,of,to|take away the first and last letters
`;
  raw.trim5 = `
portion,potion|pound,pond|piled,pied|pie,pile,deli,lid|take away the third letter
nowt,town|peek,keep|loop,pool|loo,lop,polo,oopl|swap the first and last letters
seals,seas|tone,toe|stoop,stop|spot,pots,too,post|take away the last letter but one
rigged,digger|lead,deal|dear,read|red,era,ear,dare|swap the first and last letters
read,red|tile,tie|lend,led|end,den,endl,dnel|take away the last letter but one
leaf,flea|pans,span|riot,trio|rot,toir,rio,iot|move the last letter to the front
space,paces|struck,trucks|stale,tales|steal,late,sale,tale|move the first letter to the end
tones,toes|bends,beds|cheat,chat|the,heat,eat,ate|take away the middle letter
pots,spot|outer,route|ticks,stick|tick,tics,sick,kits|move the last letter to the front
beast,best|furry,fury|fists,fits|fit,sit,its,fist|take away the middle letter
guest,gust|maple,male|midst,mist|its,mid,mids,sit|take away the middle letter
float,flat|causes,cases|midst,mist|its,sit,mids,mid|take away the third letter
creams,scream|pins,spin|ache,each|ace,ehc,ehca,che|move the last letter to the front
wings,swing|cones,scone|lips,slip|lip,lps,ipsl,lis|move the last letter to the front
beads,beds|carving,caring|lands,lads|sad,lad,and,land|take away the middle letter
paws,swap|naps,span|doom,mood|moo,oomd,oom,doo|write it backwards
tips,spit|loot,tool|live,evil|veil,lie,vile,eliv|write it backwards
fists,fits|going,gong|tones,toes|ones,ton,notes,note|take away the middle letter
mood,doom|tied,diet|rigged,digger|rig,ridge,igge,igg|swap the first and last letters
sand,sad|reply,rely|left,let|elf,felt,eft,lft|take away the third letter
crinkly,rink|covered,over|scamper,camp|race,cap,campers,are|take away the first letter and the last two
loot,tool|edit,tide|spots,stops|pots,post,stop,sots|write it backwards
lows,slow|else,eels|cans,scan|can,cas,cns,sna|move the last letter to the front
stool,tools|stale,tales|swing,wings|wing,swig,wins,sing|move the first letter to the end
snap,pan|dare,era|swap,paw|paws,saw,waps,sap|take away the first letter and write the rest backwards
ideally,deal|prance,ran|plastic,last|cat,clips,split,spilt|take away the first letter and the last two
earn,near|cents,scent|hooks,shook|shoo,hook,skoo,ooks|move the last letter to the front
trains,strain|cans,scan|trucks,struck|stuck,truck,ruck,tucks|move the last letter to the front
haste,hate|camps,caps|grain,grin|air,rig,rain,gain|take away the middle letter
granted,grated|ruins,runs|pains,pans|ains,pin,naps,sap|take away the middle letter
baby,bay|haste,hate|lift,lit|it,fit,if,tfi|take away the third letter
solar,soar|halve,have|chief,chef|ice,fhiec,chie,hie|take away the middle letter
museum,use|caiman,aim|parched,arch|par,raced,hear,chap|take away the first letter and the last two
vests,vets|ruins,runs|dessert,desert|trees,tressed,rested,deserts|take away the middle letter
swear,wears|stank,tanks|shook,hooks|sook,hook,shoo,kooh|move the first letter to the end
vile,evil|lights,slight|lids,slid|lid,sidl,sdi,sdil|move the last letter to the front
`;
  raw.trim6 = `
meat,team|tuna,aunt|moor,room|moo,mor,oor,rmoo|swap the first and last letters
meat,team|ripped,dipper|moor,room|moo,rmoo,oorm,mor|swap the first and last letters
fool,loo|snips,spin|strap,part|rats,trap,rap,sap|take away the first letter and write the rest backwards
else,eels|lump,plum|oils,soil|oil,silo,slio,ilso|move the last letter to the front
feud,due|trail,liar|snip,pin|pins,spin,sip,in|take away the first letter and write the rest backwards
riot,trio|earth,heart|oils,soil|oil,silo,slio,ilso|move the last letter to the front
town,nowt|keep,peek|reed,deer|dee,ree,dree,red|swap the first and last letters
sewn,news|reed,deer|dent,tend|den,end,ten,tned|swap the first and last letters
naps,snap|tools,stool|ways,sway|ays,way,was,say|move the last letter to the front
eats,seat|anger,range|halls,shall|hall,all,alls,hal|move the last letter to the front
onward,drawn|know,won|boom,moo|mob,oomb,boo,oom|take away the first letter and write the rest backwards
troop,poor|smart,tram|debut,tube|but,bed,tubed,deb|take away the first letter and write the rest backwards
teams,steam|anger,range|endings,sending|end,design,ending,signed|move the last letter to the front
warms,swarm|hops,shop|owns,sown|son,now,own,won|move the last letter to the front
flee,eel|buoy,you|yoga,ago|go,aogy,yga,ayog|take away the first letter and write the rest backwards
item,mite|lows,slow|angled,dangle|glade,angel,gled,angle|move the last letter to the front
sewn,news|tuna,aunt|rail,lair|ail,air,liar,ril|swap the first and last letters
prints,sprint|angled,dangle|teams,steam|teas,eats,tea,tams|move the last letter to the front
halls,shall|lips,slip|melts,smelt|stem,lets,mels,melt|move the last letter to the front
bottom,motto|award,draw|onward,drawn|down,worn,ward,warn|take away the first letter and write the rest backwards
trains,strain|peaks,speak|ought,tough|oug,oght,ght,ough|move the last letter to the front
lots,slot|peaks,speak|outer,route|tour,true,tore,out|move the last letter to the front
flee,eel|step,pet|trail,liar|rail,ail,lit,trial|take away the first letter and write the rest backwards
`;
  raw.ncode1 = `
tub|but|c
sit|its|c
who|how|c
has|ash|c
who|how|c
ate|eat|c
gel|leg|c
won|own|c
nap|pan|c
not|ton|c
was|saw|c
was|saw|c
ear|era|c
ear|era|c
`;
  raw.ncode2 = `
boat|boot|c
slap|pals|c
fang|gang|c
arts|rats|c
pier|pipe|c
star|arts|c
wore|were|c
wake|weak|c
bend|been|c
bash|bass|c
fold|doll|c
yawn|away|c
boil|blob|c
ages|eggs|c
wavy|away|c
daft|data|c
sack|asks|c
cord|door|c
lair|liar|c
riot|trot|c
send|need|c
sigh|high|c
then|tent|c
soup|pups|c
grew|were|c
herd|here|c
both|hoot|c
halt|that|c
clam|call|c
lack|call|c
flea|leaf|c
must|mutt|c
rung|guru|c
lost|slot|c
cans|scan|c
logs|logo|c
mace|came|c
lush|hush|c
mane|mean|c
glad|gala|c
trio|riot|c
slip|lips|c
belt|bell|c
`;
  raw.ncode3 = `
loud,shop|plus|c
mane,moat|none|c
sat,gas,sad,tag|203|a
pie,pet,tip,dip|231|a
but,buy,boy,tub|231|a
buds,bins|buns|c
law,lap,paw,map|103|a
rat,try,air,art|310|a
stay,hand|dash|c
bin,end,bed,bid|103|a
dear,mode|room|c
icy,cry,rid,dry|230|a
rat,sat,art,sad|132|a
set,tie,its,tin|320|a
dip,pen,pin,den|302|a
owe,owl,low,row|120|a
bus,gas,bag,bug|102|a
ice,car,air,are|013|a
mug,bug,rub,gum|310|a
mug,arm,gum,rug|132|a
and,mad,ant,man|301|a
pad,bad,bat,tap|123|a
win,ten,wet,tie|132|a
lab,bat,eat,tea|123|a
ant,act,cat,cap|123|a
owe,bow,bed,web|321|a
bark,wall|walk|c
tap,mat,tip,aim|123|a
draw,bait|dart|c
day,mad,yap,map|032|a
yet,toe,ore,try|301|a
late,wait|will|c
come,cube|comb|c
two,owl,now,ton|023|a
sap,ash,has,hop|201|a
went,grow|note|c
day,lad,dry,lay|312|a
hire,hall|liar|c
old,oil,lot,lit|230|a
hugs,mask|mash|c
ripe,glue|purr|c
mode,tell|mole|c
sold,tens|nose|c
`;
  raw.ncode4 = `
rain,farm,main,firm|213|a
cash,rich,cars,sari|310|a
hoop,riff,roof,poor|301|a
seed,eels,self,life|302|a
lots,sits,will,owls|312|a
pole,poor,pool,drop|201|a
rats,part,hats,path|310|a
pale,keep,kelp,poke|032|a
mean,name,mile,lime|021|a
bark,rear,area,rare|213|a
peel,peek,peck,keep|201|a
baby,boys,says,adds|321|a
ripe,pine,pins,pier|023|a
spit,stop,pips,tips|210|a
wide,view,mime,dive|312|a
vine,nine,vane,neat|301|a
sits,tied,seen,site|032|a
loss,shoo,limo,solo|032|a
star,part,rear,ears|301|a
toss,pots,past,stop|013|a
coal,cool,onto,coat|123|a
hang,gang,path,that|102|a
roar,rosy,soar,sari|320|a
sets,data,adds,does|103|a
deep,peek,peel,leap|213|a
ears,step,tape,pest|231|a
kept,keen,tent,knee|312|a
mass,lamp,pals,maps|012|a
wash,swan,wins,hiss|023|a
hiss,ship,high,pips|123|a
nose,nest,post,note|203|a
rush,ours,shoo,hero|213|a
feet,lift,tell,fill|012|a
puts,pits,mutt,suit|302|a
trot,root,diet,door|210|a
hush,mush,ours,room|231|a
coin,cook,kick,pick|321|a
cows,seas,ease,case|310|a
fell,feet,free,felt|213|a
yard,raid,bird,baby|031|a
toad,down,onto,dawn|320|a
boar,grab,drag,road|230|a
mass,sail,tilt,last|013|a
cell,cope,else,lose|312|a
`;
  raw.ncode5 = `
hint,tail,halt,tall|120|b
puts,cups,step,putt|312|b
clop,lion,cool,coin|023|b
ago,peg,pea,age|120|b
harp,hear,hall,pear|230|b
gel,jog,leg,log|013|b
seas,ones,seen,sons|301|b
pea,pad,lap,led|320|b
hear,rare,hers,bees|130|b
bin,pen,pin,pie|032|b
mat,ate,are,tea|302|b
pay,yap,lay,lip|032|b
lick,ball,kick,back|203|b
spit,tips,pies,pets|310|b
led,end,lid,din|203|b
tail,dial,tilt,paid|130|b
time,dome,mite,mime|310|b
role,iron,none,nine|103|b
can,act,nap,pan|301|b
bees,lets,bell,rest|123|b
beat,take,book,bake|123|b
wake,rake,work,roar|230|b
pool,toss,plot,lost|312|b
mill,loss,soil,slim|310|b
wits,nest,stew,tens|023|b
farm,flat,tall,raft|230|b
rods,shop,pods,drop|021|b
pink,nail,pain,link|013|b
made,deer,area,came|312|b
blob,lamb,boom,lamp|103|b
tum,the,met,hem|320|b
bake,name,bane,been|103|b
here,turn,true,then|231|b
sons,snow,owns,swan|130|b
own,row,rod,now|312|b
film,lids,slim,fill|210|b
grub,guru,buds,bugs|321|b
sets,side,tide,site|132|b
solo,soon,scan,also|123|b
pit,lit,rip,lip|132|b
she,toe,set,the|210|b
dull,pull,plop,doll|302|b
`;
  raw.ncode6 = `

`;
})(typeof window !== 'undefined' ? window : globalThis);
