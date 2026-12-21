# Learning Japanese

A hiragana, katakana and kanji quiz that looks like a Japanese practice notebook. Pick single characters or whole rows, type the reading in each square, and right answers get a red-pen circle.

## Change things yourself

**Everything you'd normally edit is in [`edit-me.js`](https://github.com/wavrain14b/LearningJap/edit/main/edit-me.js):** your own cards and decks, the title, the colors and the settings.

1. Open the link above. It goes straight to GitHub's editor.
2. Copy a card line and change the words inside the quotes:
   ```js
   { show: "ねこ", answers: ["neko"], note: "cat" },
   ```
3. Select **Commit changes**.

If a typo breaks the file, the app still opens and tells you what to look for.

## Put it online for free

1. In this repository, open **Settings**, then **Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After a minute or so, the app is at `https://wavrain14b.github.io/LearningJap/`.

From then on, every commit updates the live app.

## Run it on your computer

Download the files and open `index.html`. There is nothing to install.

## Files

| File | What it does |
| --- | --- |
| `edit-me.js` | Your cards, colors and settings |
| `kana.js` | The kana and their accepted readings |
| `kanji.js` | The 1,000-kanji database: level, meaning and readings, one kanji per line |
| `app.js` | How the quiz works |
| `style.css` | How it looks |
| `fonts/` | Klee One, under the SIL Open Font License |

## Kanji sources

The 1,000 kanji are every kanji on the usual N5, N4, N3 and N2 lists, plus the 21 most common N1 kanji. The JLPT publishes no official lists.

- Readings and meanings: [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) and JMdict, property of the Electronic Dictionary Research and Development Group, used under its [CC BY-SA 4.0 license](https://www.edrdg.org/edrdg/licence.html). `kanji.js` is shared under the same license.
- Levels: Jonathan Waller's [JLPT Resources](https://www.tanos.co.uk/jlpt/), CC BY.

Your weak characters and selection are saved in your own browser only.
