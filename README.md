# Wonder Farm

A small learning game that starts at Year 3 and can grow to Year 6. Plain HTML, CSS and JavaScript, with nothing to build or install. No accounts, no adverts, no tracking. Progress is saved only in the browser on the device.

The app is at https://sashourtech.github.io/Wonder-Farm-app/

## Publish with GitHub Pages
1. Create a new public repository.
2. Upload everything in this folder, including the `css`, `js`, `icons` and `scripts` folders.
3. Settings, Pages, Deploy from a branch, `main`, `/ (root)`, Save.
4. Open the address shown after a few minutes. `test.html` at that address should report that all checks passed.

The `.github` folder is hidden on some computers, so check that it arrived. If not, use Add file, Create new file, and type the full name, for example `.github/workflows/test.yml`.

## Install

**Android:** open the address in Chrome, tap the three dots, then "Install app" or "Add to Home screen".

**iPhone and iPad:** open the address in Safari, tap Share, then "Add to Home Screen", switch on "Open as Web App", and tap Add ([Apple's steps](https://support.apple.com/en-gb/guide/iphone/iphea86e5236/ios)). Install before playing: the installed app keeps its own progress, apart from Safari. To move progress across, use Export backup in Safari and Restore backup in the installed app.

**Icons:** `icons/icon-512-maskable.png` has the wide edge Android needs, so nothing is cut off. `icons/apple-touch-icon.png` is a solid 180 by 180 picture for iPhone and iPad. Both were made from the original icon. Replace them with files of the same name and size to change the picture.

## Backups
**Export backup, in Grown-ups, is the only reliable safety net.** Clearing the browser's site data erases progress and content packs. Grown-ups shows a quiet reminder after 14 days.

The app also asks the browser to protect its saved data (`navigator.storage.persist()`), but a browser may say no without telling you. Safari can delete a website's data after 7 days of use without a visit, although an app on the Home Screen is exempt ([WebKit](https://webkit.org/tracking-prevention/)).

Old backups still open. Anything new in them starts with a safe default.

## Worlds
A child can choose from 8 worlds: Wonder Farm, Starlight Castle, Cosmic Outpost, Eureka Lab, Damascus Courtyard, Cosy Meadow Island, Cloud Kingdom and Coral Reef. A world changes only the pictures, names and colours. Everything earned stays, and moves with the child from world to world.

The web address, the repository name, the installed app and saved progress are the same as before. A save from before worlds existed opens as Wonder Farm.

## Year and difficulty
Grown-ups, then Year and difficulty. Year 3 is the default and has not changed. Years 4 to 6 bring bigger numbers, longer column sums, decimals and numbers below zero, following the [national curriculum](https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study/national-curriculum-in-england-mathematics-programmes-of-study). Each year keeps its own levels.

## Star Keeper
A daily walk through the night sky. Each day lights one real star. A star is 16 puzzles in four stops: words, numbers, shapes, and one that takes turns between letters, sentences and reading. There are 960 stars in 48 constellations, so one star a day lasts about two years and eight months.

It is quiet preparation for the Buckinghamshire Secondary Transfer Test (the 11+). The child's screens never say so. Grown-ups, Star Keeper, has the report, the settings, the key dates and links to the free official papers.

The questions were made for this app, in the style of those papers. None is copied. Star Keeper has no link with Buckinghamshire Council or GL Assessment, and it cannot predict a result.

- **What a star contains, levels and what comes back:** `js/star-rules.js`.
- **Number, shape and code puzzles:** made by rule in `js/star-maths.js`, `js/star-shapes.js`, `js/star-space.js` and `js/star-verbal.js`. The same number always gives the same question.
- **Star words:** `js/star-words.js`, one line a word. You can change a meaning or a sentence. Leave the numbers at the end, because they point to wrong answers that are safe to use. If you change a sentence, check that none of the first three fits it too.
- **Sentences and grammar:** `js/star-lines.js`. **Letter puzzles:** `js/star-letters.js`.
- **Reading passages:** `js/star-read-a.js`, `-b` and `-c`. To change one, edit its text and keep eight questions. To add one, put it at the end of `js/star-read-c.js`. The top of each file explains the format.
- **Dates, links and test facts:** `js/star-grown.js`. Look at them again each spring.
- **Screens:** `js/star.js`. **The sky:** `js/star-sky.js`, from [d3-celestial](https://github.com/ofrohn/d3-celestial) by Olaf Frohn (BSD 3-Clause licence, kept in the file).

After a change, open `test.html`. It checks every kind of question and plays all 960 stars in a few seconds.

## Growing Wonder Farm for free (no paid tools)
- **For one child:** Grown-ups, Content packs. Paste text or choose a file, check it, then add it. Packs can be switched off, shared as a file or deleted, and the built-in content never changes.
- **For every device:** open a file in the `js` folder on GitHub, press the pencil, change it and commit. GitHub then checks it (see below). Raise the number in `CACHE` in `sw.js` each time, so every device fetches the new files.
- **For Years 4 to 6:** leave the Year 3 files alone and add new ones, such as `js/space-y4.js`.
- **For a new world:** add one object to `js/themes.js`.
- **With a free AI chat:** `CONTENT_FORMAT.md` has every format, an example of each and a message to paste. Read what it writes before your child does.

## Checks
- **`test.html`** checks the content, the sums, the worlds, Star Keeper, saving and packs. Open it on the live site. It does not touch saved progress. To run it on a computer with Python, open a command window in this folder, type `python3 -m http.server` (on Windows, `py -m http.server`), then open http://localhost:8000/test.html. Opened by double-clicking, it skips the four checks that need a web address.
- **`scripts/check-repo.js`** checks that the files agree with each other, that `feed.json` passes its filter and that every example in `CONTENT_FORMAT.md` works. With Node installed: `node scripts/check-repo.js`.
- **`.github/workflows/test.yml`** runs both after every change. A green tick beside a commit means all is well. For a red cross, open it and look for the lines that begin with FAIL.

## Content
Stories: `js/stories-*.js`. World tales: `js/tales-*.js`. Wonders: `js/wonder*.js`. Coding levels: `js/code.js`. Puzzles: `js/puzzles.js` and `js/logic.js`. Words: `js/languages.js`. Maths: `js/maths.js`. Written column methods: `js/column.js`. Other methods: `js/ways.js`. Word games: `js/words.js`. Did you know: `js/facts.js`. Worlds: `js/themes.js` and `js/farm.js`. Content packs: `js/packs.js` and `js/studio.js`. Star Keeper: `js/star*.js`.
Stories, wonders and questions were written for this app, except for the classic stories and poems in Star Keeper, which are shortened from [Project Gutenberg](https://www.gutenberg.org/). Folk tales are retellings. They have not been checked by a teacher or an Arabic or French specialist.

## Expert questions
`feed.json` holds titles and links from The Conversation's Curious Kids series. No article text is copied.
`.github/workflows/wonders.yml` runs `fetch-wonders.js` every Monday and republishes the site. You can also run it from the Actions tab ("Fresh wonders"). GitHub switches off scheduled runs in a public repository after 60 days with no activity ([GitHub Docs](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows)); open the Actions tab to switch it back on.
The list is off until a grown-up switches it on in Grown-ups. The filter looks only at the words in a title, so it can let an unsuitable title through or remove a harmless one. A grown-up should still look at the list, and the links open a website that also carries adult news.
