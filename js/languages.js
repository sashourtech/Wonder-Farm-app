/* World Bridge. Each line: English|French|Arabic (standard)|how the Arabic sounds */
window.WF.langText = `
# Greetings
hello|bonjour|مَرْحَبًا|marhaban
goodbye|au revoir|مَعَ السَّلامَة|ma'a as-salama
please|s'il te plaît|مِنْ فَضْلِكَ|min fadlik
thank you|merci|شُكْرًا|shukran
yes|oui|نَعَم|na'am
no|non|لا|la
good morning|bonjour|صَباحُ الخَيْر|sabah al-khayr
good night|bonne nuit|لَيْلَة سَعيدَة|layla sa'ida
# Farm animals
hen|la poule|دَجاجَة|dajaja
cow|la vache|بَقَرَة|baqara
sheep|le mouton|خَروف|kharuf
horse|le cheval|حِصان|hisan
duck|le canard|بَطَّة|batta
goat|la chèvre|ماعِز|ma'iz
donkey|l'âne|حِمار|himar
rabbit|le lapin|أَرْنَب|arnab
# Nature
tree|l'arbre|شَجَرَة|shajara
flower|la fleur|زَهْرَة|zahra
sun|le soleil|شَمْس|shams
moon|la lune|قَمَر|qamar
water|l'eau|ماء|ma'
rain|la pluie|مَطَر|matar
river|la rivière|نَهْر|nahr
bee|l'abeille|نَحْلَة|nahla
# Colours
red|rouge|أَحْمَر|ahmar
blue|bleu|أَزْرَق|azraq
green|vert|أَخْضَر|akhdar
yellow|jaune|أَصْفَر|asfar
white|blanc|أَبْيَض|abyad
black|noir|أَسْوَد|aswad
brown|marron|بُنِّي|bunni
orange|orange|بُرْتُقالِي|burtuqali
# Food
apple|la pomme|تُفّاحَة|tuffaha
bread|le pain|خُبْز|khubz
milk|le lait|حَليب|halib
egg|l'œuf|بَيْضَة|bayda
cheese|le fromage|جُبْن|jubn
honey|le miel|عَسَل|'asal
carrot|la carotte|جَزَرَة|jazara
strawberry|la fraise|فَراوِلَة|farawila
# Numbers
one|un|واحِد|wahid
two|deux|اِثْنان|ithnan
three|trois|ثَلاثَة|thalatha
four|quatre|أَرْبَعَة|arba'a
five|cinq|خَمْسَة|khamsa
six|six|سِتَّة|sitta
seven|sept|سَبْعَة|sab'a
eight|huit|ثَمانِيَة|thamaniya
# Family and school
mother|la mère|أُمّ|umm
father|le père|أَب|ab
sister|la sœur|أُخْت|ukht
brother|le frère|أَخ|akh
book|le livre|كِتاب|kitab
school|l'école|مَدْرَسَة|madrasa
friend (girl)|l'amie|صَديقَة|sadiqa
house|la maison|بَيْت|bayt
`;

/* Which words to ask in a quiz, using spaced practice (WF.srs in core.js). Each word is remembered for each language, as "ar:hen".
   Missed and due words come first, then new ones, then words that can wait. A word is { en, word }. */
window.WF.wordQuiz = {
  key: function (lang, w) { return lang + ':' + w.en; },
  order: function (vocab, lang, words) {
    var key = this.key, ids = window.WF.srs.order(vocab, words.map(function (w) { return key(lang, w); }));
    return ids.map(function (id) { return words.filter(function (w) { return key(lang, w) === id; })[0]; });
  },
  due: function (vocab, lang, words) { var key = this.key; return words.filter(function (w) { return window.WF.srs.isDue(vocab[key(lang, w)]); }); }
};
