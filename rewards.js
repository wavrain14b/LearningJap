// The fun stuff: what Keshi the eraser says, the stickers in the capsules, and the facts in the feed.
// Everything here is safe to edit. Copy a line, change the words, keep the bars ( | ).

// ── Keshi's lines ───────────────────────────────────────────
//   when | line        {n} becomes a number, such as your streak or the days you were away.
// cheeky and gentle are the two moods you can pick on the Daily page.
window.KESHI = {
  cheeky: `
hello | Oh good, you're here. I was about to start on the ink.
hello | Five cards. That's all. I've seen you scroll for longer than that.
hello | I'm an eraser with a job I don't want to do today. Help me out.
hello | One question. Just one. We both know how that ends.
hello | Your kana miss you. The ones with the little circles especially.
risk | {n} days in ink. I'd hate to have to erase them.
risk | It's getting late and I'm getting closer to that {n}.
risk | {n} days. Don't make me do my actual job.
risk | You have time for five answers. I checked.
going | You're on a roll. Don't look at me, keep going.
going | Every right answer makes me less useful. Lovely.
going | Halfway counts as nothing to an eraser. Finish it.
done | Goal done. Nothing for me to rub out today.
done | You did it. I'll go sit in the pencil case.
done | Done already? Tomorrow you'll have to surprise me again.
away | You missed a day. I didn't touch anything. Yet.
away | {n} days. I told the pencils you were just busy.
away | The pencils asked about you. I had to change the subject. {n} days.
quiet | I stopped calling. Everything you learned is still in the notebook. One card is enough.
back | You came back! I kept your place.
lost | The streak's gone, but I only do numbers. What you know is still there.
taped | I put correction tape over the day you missed. You owe me one.
poke | Hey. I'm load-bearing.
poke | That's a lot of poking for someone with reviews due.
poke | I lose a millimeter every time you do that.
poke | 消しゴム, keshigomu. Eraser. Now you've learned something.
poke | Yes, I'm soft. No, I won't erase your mistakes. You need those.
`,
  gentle: `
hello | Good to see you. A few cards is plenty.
hello | Small and steady. Let's do five.
hello | Pick whatever looks fun today.
risk | Five answers keeps your {n} days going, if you have a minute.
risk | There's still time today, and no rush.
going | Nice pace. You're getting there.
going | That's going well.
done | That's today's goal. Well done.
done | All done. Rest is part of it too.
away | Welcome whenever you're ready. It's been {n} days.
quiet | Everything you learned is still here. Start with one card.
back | Welcome back. Let's start small.
lost | The streak starts fresh. What you learned stays.
taped | I covered the day you missed with correction tape.
poke | Hello there.
poke | 消しゴム, keshigomu, means eraser.
`,
};

// ── Stickers ────────────────────────────────────────────────
//   picture | Japanese | romaji | English | how rare: common, rare or special
// Each sticker you pull also adds its word to your reviews.
window.STICKERS = `
🍙 | おにぎり | onigiri | rice ball | common
🍣 | すし | sushi | sushi | common
🍜 | ラーメン | ra-men | ramen | common
🍡 | だんご | dango | sweet dumplings on a stick | common
🍵 | お茶 | ocha | tea | common
🍱 | お弁当 | obentou | boxed lunch | common
🍘 | せんべい | senbei | rice cracker | common
🍤 | えびフライ | ebifurai | fried shrimp | common
🍛 | カレーライス | kare-raisu | curry rice | common
🍞 | 食パン | shokupan | loaf of bread | common
🍓 | いちご | ichigo | strawberry | common
🍑 | もも | momo | peach | common
🍉 | すいか | suika | watermelon | common
🍊 | みかん | mikan | mandarin orange | common
🐱 | ねこ | neko | cat | common
🐶 | いぬ | inu | dog | common
🐰 | うさぎ | usagi | rabbit | common
🐸 | かえる | kaeru | frog | common
🐧 | ペンギン | pengin | penguin | common
🐢 | かめ | kame | turtle | common
🐟 | さかな | sakana | fish | common
🐦 | ことり | kotori | little bird | common
🌻 | ひまわり | himawari | sunflower | common
🍁 | もみじ | momiji | maple leaf | common
🌧️ | あめ | ame | rain | common
⛄ | ゆきだるま | yukidaruma | snowman | common
☂️ | かさ | kasa | umbrella | common
🚲 | じてんしゃ | jitensha | bicycle | common
🚌 | バス | basu | bus | common
📖 | ほん | hon | book | common
🎈 | ふうせん | fuusen | balloon | common
🧦 | くつした | kutsushita | socks | common
🌸 | さくら | sakura | cherry blossom | rare
🎏 | こいのぼり | koinobori | carp streamers | rare
🎐 | ふうりん | fuurin | wind chime | rare
🏮 | ちょうちん | chouchin | paper lantern | rare
🎋 | たなばた | tanabata | Star Festival | rare
🎍 | かどまつ | kadomatsu | New Year pine decoration | rare
🎆 | はなび | hanabi | fireworks | rare
🚅 | しんかんせん | shinkansen | bullet train | rare
👘 | きもの | kimono | kimono | rare
🥁 | たいこ | taiko | drum | rare
🐙 | たこ | tako | octopus | rare
🦀 | かに | kani | crab | rare
🦉 | ふくろう | fukurou | owl | rare
🐳 | くじら | kujira | whale | rare
🍄 | きのこ | kinoko | mushroom | rare
🏯 | おしろ | oshiro | castle | rare
♨️ | おんせん | onsen | hot spring | rare
🌙 | おつきさま | otsukisama | the moon | rare
🗻 | ふじさん | fujisan | Mount Fuji | special
🐉 | りゅう | ryuu | dragon | special
🦊 | きつね | kitsune | fox | special
👺 | てんぐ | tengu | long-nosed goblin of the mountains | special
⛩️ | とりい | torii | shrine gate | special
🌈 | にじ | niji | rainbow | special
🌠 | ながれぼし | nagareboshi | shooting star | special
🦋 | ちょう | chou | butterfly | special
🎎 | ひなにんぎょう | hinaningyou | Doll Festival dolls | special
💮 | はなまる | hanamaru | flower circle for perfect work | special
`;

// ── Things to know, shown now and then in the feed ──────────
//   Japanese | romaji | what it is
window.FACTS = `
積ん読 | tsundoku | Buying books and letting them pile up unread. Written like the word for reading, 読, with a pun on piling up.
木漏れ日 | komorebi | Sunlight that comes through the leaves of trees. English needs a whole phrase for it.
猫舌 | nekojita | A cat's tongue: someone who can't eat or drink hot things.
三日坊主 | mikka bouzu | A monk for three days: someone who starts a new habit and quits right away. Not you.
腹が減っては戦ができぬ | hara ga hette wa ikusa ga dekinu | You can't fight on an empty stomach. Go get a snack.
森 | mori | One tree is 木, two make a grove 林, and three make a forest 森.
休む | yasumu | To rest. The kanji 休 is a person, 人, leaning on a tree, 木.
はし | hashi | Bridge 橋, chopsticks 箸 and edge 端 are all said hashi. The pitch and the sentence tell them apart.
お疲れ様 | otsukaresama | Said to someone who has finished work. It thanks them for being tired.
口コミ | kuchikomi | Word of mouth: 口, mouth, plus the start of the English word communication.
七転び八起き | nanakorobi yaoki | Fall seven times, get up eight. Also a fair description of learning kanji.
塵も積もれば山となる | chiri mo tsumoreba yama to naru | Even dust becomes a mountain when it piles up. Five cards a day works the same way.
パソコン | pasokon | Personal computer, cut short. Japanese loves to shorten long loanwords.
手紙 | tegami | In Japanese it means a letter. In Chinese the same characters mean toilet paper.
わんわん | wanwan | What dogs say in Japanese. Cats say nyaa.
継続は力なり | keizoku wa chikara nari | Continuing is power. That's the whole secret.
`;
