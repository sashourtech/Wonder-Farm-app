# Adding content to Wonder Farm

There are two ways to add content. Both are free and need no tools.

| Way | Best for | Where it goes |
| --- | --- | --- |
| **In the app**: Grown-ups, then Content packs | One child, straight away | Only on that device. Use "Save as a file" to share it. |
| **On GitHub**: a new file in the `js` folder | Every device that uses the app | Part of the site. See section 3. |

The built-in Year 3 content is never changed by a pack. Always read new content before your child does.

## 1. The seven kinds of content

Parts are separated by an upright line: `|`. Do not use `|` inside a part. Blank lines in a pack are ignored.

The built-in files use the same lines, so these notes also help if you correct one:

| Kind | Built-in files | Name in the code |
| --- | --- | --- |
| Wonders | `js/wonder.js` to `js/wonder5.js` | `WF.wonderText` |
| Facts | `js/facts.js` | `WF.factText` |
| Language words | `js/languages.js` | `WF.langText` |
| Stories | `js/stories-a.js` to `js/stories-c.js` | `WF.storyText` |
| World tales | `js/tales-a.js` to `js/tales-c.js` | `WF.taleText` |

Word lists and quiz cards exist only in packs.

### Wonders

`question | right prediction | wrong | wrong | what would happen | in real life | try it | wonder more`

```text wonder
What if clouds were made of cotton wool?|They would soak up rain and sag|They would shoot into space|They would turn into cheese|Cotton wool holds water like a sponge, so the clouds would grow heavy and sink towards the ground.|Real clouds are tiny drops of water or ice, so small that rising air keeps them up.|Drip water onto a cotton wool ball. How many drops does it hold?|What else floats because it is so small?
```

A pack may also use a short wonder with three parts: `question | what would happen | wonder more`.

### Facts

`topic | fact | encyclopaedia page`

The topic must be one of: `history`, `world`, `minds`, `animals`, `space`, `body`, `nature`. The page is the last part of the Wikipedia address, with `_` for spaces. A pack may leave it out. `js/facts.js` needs it.

```text fact
space|Venus takes longer to spin round once than to travel once round the Sun.|Venus
animals|An octopus has three hearts.|Octopus
```

### Language words

`English | French | Arabic | how the Arabic sounds`

A line that begins with `#` starts a new group. In a pack, a group with the same name as a built-in one joins it.

```text word
# Weather
snow|la neige|ثَلْج|thalj
wind|le vent|رِيح|rih
```

Arabic notes:

- Use standard Arabic with its vowel marks, as the built-in words do.
- Only the third part may contain Arabic letters. The app shows it from right to left by itself.
- Some editors show a mixed line in a strange order. Count the `|` signs instead of trusting how it looks.

### Stories

| A line that begins with | Is | How many |
| --- | --- | --- |
| `= ` | the title | 1, and it comes first |
| nothing special | a paragraph | 1 or more |
| `W ` | `word\|meaning` | 1 or more (built-in stories have 3) |
| `Q ` | `question\|right answer\|wrong\|wrong\|why` | 1 or more (built-in stories have 2) |
| `? ` | something to imagine | 1 |

```text story
= The Lost Mitten
Mina dropped a red mitten on the snowy path.
A robin tucked it into a warm nest for the night.
W mitten|a glove with one space for all four fingers
Q What did the robin do with the mitten?|Put it in a nest|Ate it|Threw it in a pond|The story says the robin tucked it into a warm nest.
? What would you do if you found a lost mitten?
```

### World tales

A world tale is a story with two more lines:

- `@ ` says `where it is from|reading level`. The level is a whole number from 2 to 6.
- `> ` says what the tale shows.

```text tale
= The Fair Loaf
@ A made-up tale in the style of old village stories|3
Two sisters found one loaf and both wanted the bigger half.
Their grandmother said, "One of you cuts and the other chooses."
The loaf was cut exactly in the middle.
> Fair rules help people share.
W loaf|bread baked in one piece
Q Why was the loaf cut in the middle?|The cutter did not get to choose first|It was already broken|The knife was blunt|The other sister could pick the bigger piece, so equal halves were safest.
? Where could you use this rule at home?
```

### Word list (spellings)

`word | meaning or clue`

```text spelling
because|for the reason that
island|land with water all around it
```

### Quiz cards

`question | right answer | wrong | wrong | why`

A third wrong answer may go before the reason.

```text quiz
Which planet is closest to the Sun?|Mercury|Venus|Mars|Mercury goes round the Sun faster than any other planet.
What is 7 × 8?|56|54|48|64|7 groups of 8 make 56.
```

**The answer rule:** on every pasted line the right answer comes first. The app mixes the choices each time.

## 2. Packs as .json files

Import one in Grown-ups, Content packs, "Add a pack from a file". `year` is 3, 4, 5 or 6: the pack appears from that year upwards. Here `answer` is the place of the right answer, counting from 1.

```json
{
  "app": "wonder-farm-pack",
  "format": 1,
  "name": "My first pack",
  "year": 3,
  "items": [
    { "type": "wonder", "q": "What if snow were warm?", "what": "It would melt before it reached the ground.", "think": "Where would penguins like to live?" },
    { "type": "fact", "topic": "nature", "text": "Bamboo is a kind of grass.", "page": "Bamboo" },
    { "type": "word", "theme": "Weather", "en": "rain", "fr": "la pluie", "ar": "مَطَر", "say": "matar" },
    { "type": "spelling", "word": "library", "clue": "a place full of books to borrow" },
    { "type": "quiz", "q": "Which of these is a mammal?", "choices": ["Shark", "Dolphin", "Salmon"], "answer": 2, "why": "Dolphins breathe air and feed their young with milk." },
    { "type": "story", "title": "The Brave Snail", "paras": ["A snail set off to see the sea.", "It took a year, and he loved every step."], "words": [["set off", "began a journey"]], "questions": [["How long did it take?", "A year", "A day", "An hour", "The second paragraph says so."]], "prompt": "What would you see if you went slowly?" }
  ]
}
```

A `tale` item is a `story` item with `from`, `level` and `moral` as well. A full wonder has `"options": ["right", "wrong", "wrong"]`, `real` and `tryIt` as well. `id` is optional. The app makes one from the words, so the same card is never added twice.

| Part | Longest |
| --- | --- |
| Question | 200 for a wonder, 300 for a quiz card |
| Choice | 160 |
| Fact | 500 |
| Paragraph | 1,500, and up to 80 of them |
| Language word | 60 |
| Items in one pack | 500 |
| Packs | 40, and about 1.5 million characters in all |

## 3. Adding a pack for every device

This leaves the Year 3 files untouched. On GitHub, choose Add file, Create new file, and name it, for example, `js/space-y4.js`:

```js pack
WF.registerPack({
  id: 'space-y4', name: 'Year 4 space', year: 4,
  text: {
    fact: `
space|Saturn is less dense than water.|Saturn
`,
    quiz: `
What pulls the planets towards the Sun?|Gravity|Wind|Magnets|Gravity is a pull between all objects, and the Sun has the most mass.
`
  }
});
```

`text` uses the lines from section 1. `items` from section 2 works too. Then:

1. In `index.html`, add `<script src="js/space-y4.js" defer></script>` just above the line for `js/themes.js`.
2. In `test.html`, add `<script src="js/space-y4.js"></script>` in the same place.
3. In `sw.js`, add `'./js/space-y4.js',` to `FILES`, and raise the number in `CACHE` by one.
4. Open `test.html` on the live site. GitHub also checks every change (see `README.md`).

**Coding levels** work the same way. `dir` is 0 for up, 1 right, 2 down, 3 left. The field is 7 squares each way, counted from 0. `kind` is `steps`, `loop`, `debug` or `smart`. A level is left out, with a message, if its `solution` does not reach the barn.

```js levels
WF.code.register({ id: 'y4-loops', name: 'Garden loops', year: 4, levels: [
  { kind: 'loop', start: [1, 5], dir: 0, goal: [1, 1], rocks: ['2,3'], limit: 2, solution: [{ op: 'rep', n: 4, body: ['F'] }] }
] });
```

**Maths** for Years 4 to 6 is in the second half of `js/maths.js`. The notes there show how to add a question, and `WF.formats` lists the kinds of typed answer.

## 4. Adding a world

Open `js/themes.js`. Near the end is a line with only `];` on it. Paste a new world just above that line, starting with the comma. Anything you leave out is borrowed from the farm.

```js world
, { id: 'dino', name: 'Dinosaurs', worldTitle: 'Dino Fossil Valley', tagline: 'Dig gently. Something is smiling.',
    currency: { one: 'fossil', many: 'fossils' }, bonusLabel: 'golden dinosaur egg',
    place: 'valley', where: 'in your valley', shop: 'Valley shop', greeting: 'Mind the footprints. Welcome in.',
    palette: { bg: '#f4ecd8', title: '#7a3f1d', leaf: '#7a3f1d', leafdark: '#4d2610', bar: '#7a3f1d', sun: '#e8b04a' },
    items: {
      hen: ['A baby triceratops', '<g transform="translate(150 196)" fill="#7fa05a" stroke="#3f5a2a"><ellipse rx="16" ry="10"/><path d="M-10 8v8M8 8v8" stroke-width="5"/><circle cx="17" cy="-7" r="9"/><path d="M21-15l4-7M25-10l7-3" stroke-width="3"/><circle cx="20" cy="-8" r="1.5" fill="#222"/></g>']
    } }
```

- `items` uses the ids in `js/farm.js`: clover, hen, sunflowers, apple, pond, duck, poppies, hive, sheep, turbine, barn, solar, hazel, rainbow, owl, olive, fig, vine, gate. Each is `['name', 'drawing']`. Never add or remove an id, because saved progress uses them.
- The picture is 340 wide and 230 high. Draw each thing where the farm has it.
- `palette` colours: `bg` page, `page` and `pagesoft` words on the page, `title` headings, `card` reading cards (keep them light), `ink` and `soft` words on cards, `leaf` main buttons, `onleaf` words on those buttons, `leafdark` button edges, `soil` borders, `sun` the counter, `onsun` words on it, `line` card edges, `tip` hint boxes, `bar` the top bar, `onbar` words on it, `focus` the ring round the chosen button. A dark page also needs `rim`, a light edge colour.
- `coin`, `skyPattern` and `land` are drawings for the counter, the sky and the ground.
- Use your own names and drawings, not characters or logos that belong to someone else.

Then raise the number in `CACHE` in `sw.js` and open `test.html`.

## 5. What test.html checks

- No part is empty, and every line has the right number of parts.
- Every question has at least three different choices and exactly one right answer.
- Typed answers are whole numbers of up to 4 digits in Year 3. Later years may name another format.
- Sums are worked out a second time and must agree.
- Every built-in story and tale has 3 words, 2 questions and an imagine line. Tales also have a source, a level and a moral.
- Every wonder is in exactly one topic in `js/topics.js`. If you add a line to a `js/wonder*.js` file, add its number there.
- Arabic letters appear only in the Arabic part, with vowel marks.
- British spelling: colour, centre, favourite, metre, practise (the verb), ladybirds.
- In every world, words have a contrast of at least 4.5 to 1 with what is behind them, reading cards are light, and all 19 drawings appear.
- Old backups still open, and damaged ones cannot break the app.
- `index.html`, `sw.js` and `test.html` list the same scripts.

It cannot tell whether a fact is true or whether a story is kind. A person still has to read it.

## 6. A message for any free AI chat

Attach or paste this file, then send the message below. Change the words in capitals. Do not include your child's name, school or anything private.

```text prompt
Please write new content for a learning app, using the attached guide CONTENT_FORMAT.md.
Kind of content: QUIZ CARDS. How many: 12. Topic: VOLCANOES. For: a child in YEAR 4 in England.

Rules:
1. Follow the format for this kind of content exactly. Put only the lines to paste in one code block.
2. The right answer always comes first. Wrong answers are believable, clearly wrong and about as long as the right one.
3. Only include facts you are sure of. Leave out anything doubtful.
4. The reason explains the idea, so the child learns something even after a wrong answer.
5. British spelling, short sentences and plain words. Nothing frightening, violent or adult.
6. No brands, and no characters from books, films or games.
7. For language words, use standard Arabic with vowel marks, and French with le, la or l'.
After the code block, list anything I should check myself before my child sees it.
```

Paste the reply into Content packs and press "Check it". Any line with a problem is named, with the reason.
