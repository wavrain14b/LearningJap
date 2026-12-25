# Learning Japanese

A quiz app that looks like a Japanese practice notebook. Right answers get a red-pen circle.

- **Lessons:** 200 short lessons in ten phases, from counting to full conversations. Each has Learn, Understand, Practice, Apply and a Mastery test. Cross them off in any order. Search them, or filter by JLPT level, category and completion.
- **Play:** scroll a feed of cards, race a 60-second Sprint, clear a Match board, collect stickers, and race last week's you or a friend.
- **Study:** pick 5, 10 or 30 minutes, or 1, 2 or 3 hours, and follow the steps. There are also small sessions for the morning, afternoon, evening and before bed.
- **Practice:** a mixed quiz, 31 short texts from N5 to N1, listening, writing your own sentences, and speaking.
- **Daily:** your streak, goal, quests and capsules, plus a kanji, a word, a sentence, a grammar point and a ten-question challenge. All five together take about 5 to 10 minutes.
- **Review:** everything you answer comes back just before you would forget it, with your misses first. It also lists lessons to refresh and the kanji, words and grammar you struggle with.
- **Draw:** trace or draw 142 kana and the 1,000 kanji. Each stroke is checked for shape, direction and order.
- **Profile:** your rank in each skill, XP, streak, accuracy by category, achievements, and a 30-question assessment for each level.
- **Reading:** 250 short stories, from five-line ones for beginners to long N1 ones, with the English under every sentence. Read them **Vertical (tategaki)** or **Horizontal (yokogaki)**, and switch English, romaji and the kana above kanji on or off. **Explain** takes a sentence apart, and **Check yourself** asks a few questions if you want them. **Other reading** has the short texts and conversations. Manga is coming later.
- **Hiragana, Katakana, Kanji:** pick single characters or whole rows and type the reading. **How to remember** shows a picture and a memory cue for each kana.
- **Grammar:** over 900 points from N5 to N1. Open "How to use it" for the pattern and examples, then quiz yourself on the meanings.
- **My cards:** 750 phrases, 250 short conversations and your own decks. Pick the meaning or type the romaji.

**Explain** is next to Japanese lines all over the app. It takes a line apart: every word, why each kanji is read the way it is there, how the sentence is put together, and when people say it. If a question looks too hard, **Explain it first** shows the same thing before you answer. That try isn't scored, and the question comes back later in the same run. In the Kanji, Grammar and My cards tabs, turn on **Tap to explain** and tap a card.

Small kana above the kanji show how to read them. Turn them off with **Kana above kanji** inside any explanation. They stay hidden when the question asks for the reading.

Turn on **Loop** to have any quiz reshuffle and start again by itself each time you finish.

## Change things yourself

**Everything you'd normally edit is in [`edit-me.js`](https://github.com/wavrain14b/LearningJap/edit/main/edit-me.js):** your own cards and decks, the title, the colors and the settings.

1. Open the link above. It goes straight to GitHub's editor.
2. Copy a card line and change the words inside the quotes:
   ```js
   { show: "ねこ", answers: ["neko"], note: "cat" },
   ```
3. Select **Commit changes**.

If a typo breaks the file, the app still opens and tells you what to look for.

## Add or change lessons

Lessons are plain text in the `lessons` folder, one file per phase. The top of each file explains the format.

- **Change a lesson:** edit its text.
- **Add lesson 201:** copy a whole lesson, from its `##` line down, to the end of `lessons/phase-10.js` and give it the number 201. Practice and test questions are made from its examples automatically.
- **Add a phase or a new category:** copy a phase file, change its first `#` line, and add a `<script>` line for it in `index.html`.

Keep the numbers of existing lessons the same, because your crossed-off lessons are saved by number. The JLPT labels are estimates, since there is no official list.

Each lesson's `##` line ends with its category, which the Category filter uses. Type a new category name there and it shows up in the filter by itself.

## Add or change explanations

[`background.js`](https://github.com/wavrain14b/LearningJap/edit/main/background.js) holds the notes written by hand, one per line: when people say a phrase, what a group of phrases has in common, and why some kanji are read in a surprising way. To add a note, copy a line and change the words.

Cards you add yourself get a breakdown too. It matches the words it already knows, so a rare word may be missing its meaning.

## How progress works

- **XP:** each new right answer is worth 2 XP, multiplied by your accuracy twice. Ten out of ten earns 30 XP with the perfect bonus, and five out of ten earns 3. Each card earns XP once a day.
- **Lessons:** passing a test earns 40 XP, or 60 for 100%. Crossing a lesson off by hand earns none.
- **Review:** a card comes back after 1, 3, 7, 14, 30 and 60 days, then every 120. Cards you never miss wait longer, and ones you often miss come back sooner. A miss starts it over. At most 40 cards a day come back, plus your misses.
- **Harder as you go:** a card is first asked with options in English, then with options in Japanese, then you type it, order it, say it or meet it in a new sentence. Once you've learned it, its romaji is hidden behind a button.
- **Old material:** about a quarter of a mixed quiz comes from things you haven't seen for a week, or older lessons.
- **Studied and remembered:** the profile counts these apart, and shows how often you were right after a day, a week, two weeks and a month.
- **Streak:** a day counts after five answers or one daily. Correction tape covers a missed day by itself. You start with one, get another every 7 days, and can hold two. With no tape left, 40 XP the next day repairs the streak.
- **Daily goal:** 20, 50, 100 or 200 XP. Reaching it earns a capsule. So do finishing all three quests, going up a level, a new rank and streak milestones.
- **Capsules:** each holds one of 60 stickers: about 70 in 100 are common, 24 rare and 6 special. Each new sticker adds its word to your reviews.
- **In a row:** a counter names your next goal: 5, 10, 15, 20, 30, 40, 50, 75 and 100 right answers in a row, then every 50. Near your own record, that becomes the goal. Each round number earns bonus XP once a day. A miss ends the run.
- **Cheers:** each goal brings a cheer in Japanese and English. The Profile page keeps the ones you've heard, with what they mean and when people say them. They're said out loud, first in Japanese, then in English until you've met that cheer five times. So are the words on new stickers. Choose Japanese only or Off on the Daily page, under **Goal, reminders, cheers and Keshi**. Hearing them needs a Japanese voice in your browser, which Chrome and Edge have while you're online.
- **Goals:** study time, questions, right answers and accuracy, for today (Daily page) and all time (Profile page, with streak, best run, cards learned and lessons too). Reach one and the next number becomes your goal. A goal for today earns 5 XP. An all-time one earns 15 XP and a capsule.
- **Study time:** counts the time between taps and keys while the app is open. A pause of more than 90 seconds isn't counted.
- **Learned:** three right answers in a row.

You can change all of these numbers at the top of `progress.js` and `habit.js`. The goals are the `DAY_GOALS` and `LONG_GOALS` lists in `habit.js`. The cheers are in [`rewards.js`](https://github.com/wavrain14b/LearningJap/edit/main/rewards.js), one per line, so you can add your own. The achievements are the `badges` list in `me.js`. The steps and minutes of each study session are the `SESSIONS` list at the top of `study.js`.

## Rankings

Grammar, Vocabulary, Kanji, Reading, Kana and Writing each have a rank on the Profile page. **Rankings explained** there says what each one means and what it takes.

Unranked, Bronze, Silver, Gold (approaching N5), Platinum (N5), Emerald (approaching N4), Diamond (N4), Ruby (approaching N3), Master (N3), Grandmaster (approaching N2), Champion (N2), Legend (approaching N1), Mythic (N1), Fluent (everything completed).

- **What a rank needs:** a share of that level's material learned, plus good accuracy over your last 50 answers in that skill. Ranks never go down. Each new one earns 25 XP and a capsule.
- **Kana:** up to Platinum it's how many you've learned. After that it's how long you remember them.
- **Overall rank:** the average of Grammar, Vocabulary, Kanji and Reading. Platinum, Diamond, Master, Champion and Mythic also need that level's assessment passed.
- **Limits:** a rank shows how much of this app you know at that level. There are fewer words here than the real N4 to N1 tests expect, and very few N1 kanji.

The names, numbers and descriptions are the list at the top of [`rankings.js`](https://github.com/wavrain14b/LearningJap/edit/main/rankings.js), one rank per line.

The **level** next to your streak is separate. It comes from XP, so it shows how much you've studied.

## Friends and reminders

There is no server and no account. A challenge or a weekly score travels inside a code that you send to a friend, so the race works on trust. If the app is online, the code becomes a link.

A web page can't send notifications while it is closed. On the Daily page, open "Goal, reminders, cheers and Keshi" to add daily reminders to your calendar instead.

## Listening

The app reads Japanese with the voice in your browser or device. If you don't see the speaker buttons, there isn't one yet. On Windows, add Japanese under Settings, Time and language, Speech, or open the app in Chrome or Edge while you're online.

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
| `lessons/` | The lessons, one file per phase |
| `lessons.js` | How the Lessons tab works |
| `background.js` | The notes about when to say a line and why a kanji is read that way. Made for editing |
| `breakdown.js` | The words, readings and meanings in every sentence. Built from dictionaries, so leave it as it is |
| `explain.js` | Shows the explanations and the kana above kanji |
| `progress.js` | XP, streak and review schedule, with the numbers you can change at the top |
| `stories/` | The short stories, one file per level. Made for editing: each sentence is one line, Japanese then English |
| `reader.js` | How the Reading tab works, with the XP for each level at the top |
| `reading.js` | The short texts. The top of the file explains the format, so you can add your own |
| `prompts.js` | Writing prompts and pairs of opposites |
| `study.js` | The Study page and the Practice tab |
| `questions.js` | Makes the questions and decides how hard to ask them |
| `speech.js` | Reads Japanese out loud |
| `rewards.js` | What Keshi says, the cheers, the 60 stickers and the facts in the feed. Made for editing |
| `rankings.js` | The ranks for each skill and the page that explains them. The list at the top is made for editing |
| `habit.js` | Goals, runs, quests, levels, capsules and reminders, with the numbers you can change at the top |
| `play.js` | The feed, Sprint, Match, the weekly race and friend codes |
| `me.js` | The Daily, Review and Profile pages, and the achievements |
| `draw.js` | The Draw tab and the stroke checker |
| `strokes.js` | Stroke order for every kana and kanji |
| `runner.js` | Asks questions one at a time for lessons, dailies and reviews |
| `kana.js` | The kana and their accepted readings |
| `memory.js` | The picture and memory cue for each kana. Change any you like |
| `kanji.js` | The 1,000-kanji database: level, meaning and readings, one kanji per line |
| `phrases.js` | The 750 phrases and 250 conversations, one per line |
| `grammar.js` | The grammar points, one per line |
| `app.js` | How the quiz works |
| `style.css` | How it looks |
| `sounds/` | `right.mp3` and `wrong.mp3`. Replace either file, keeping its name, to change a sound |
| `fonts/` | Klee One for the English and Zen Kaku Gothic New for the Japanese, both under the SIL Open Font License |

## Stories

All 250 stories were written for this app: 100 before N5, 50 for N5 and 25 each for N4, N3, N2 and N1. The levels are a judgment, because the JLPT publishes no official word lists. No native speaker has checked them yet, so if a line looks wrong, it may be.

To change one, open its file in `stories/` and edit the line. If you add new words, their kana comes from words the app already knows, so a rare kanji may show without a reading.

## Sounds

Right answer by chrisiex1, wrong answer by lesiakower. Both were trimmed and evened out in volume.

## Grammar source

Most grammar points are adapted from [Hanabira](https://hanabira.org), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Meanings were shortened or rewritten, romaji was regenerated, many examples were replaced, and about 90 points were added.

## Stroke order source

Stroke order comes from [KanjiVG](https://kanjivg.tagaini.net) by Ulrich Apel, used under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Only the stroke paths were kept, with rounded coordinates, and `strokes.js` is shared under the same license.

## Word breakdown source

The word meanings and kanji readings in `breakdown.js` come from [JMdict](https://www.edrdg.org/wiki/index.php/JMdict-EDICT_Dictionary_Project) and [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project), property of the Electronic Dictionary Research and Development Group, used under its [CC BY-SA 4.0 license](https://www.edrdg.org/edrdg/licence.html). Meanings were shortened and matched to the app's sentences, and `breakdown.js` is shared under the same license.

## Kanji sources

The 1,000 kanji are every kanji on the usual N5, N4, N3 and N2 lists, plus the 21 most common N1 kanji. The JLPT publishes no official lists.

- Readings and meanings: [KANJIDIC2](https://www.edrdg.org/wiki/index.php/KANJIDIC_Project) and JMdict, property of the Electronic Dictionary Research and Development Group, used under its [CC BY-SA 4.0 license](https://www.edrdg.org/edrdg/licence.html). `kanji.js` is shared under the same license.
- Levels: Jonathan Waller's [JLPT Resources](https://www.tanos.co.uk/jlpt/), CC BY.

Your progress, notes and selection are saved in the browser you use, on that device only. Clearing the browser's site data erases them.
