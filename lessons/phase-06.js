// Phase 6 lessons. To change a lesson, edit the text here. To add one, copy a
// whole lesson, from its ## line down, and give it a new number.
//
//   ## number | JLPT level | minutes | title | category
//   needs: lessons to do first (optional)     review: lessons the test also covers (optional)
//   learn: the short introduction             understand: the explanation
//   - Japanese | romaji | English             (one example per line)
//   - 猫{が/を/に}います。 | neko ga imasu. {ga/o/ni} | There is a cat.
//     The braces make a fill-in-the-blank question. The right choice goes first.
//   ? question | right answer | wrong | wrong | wrong
//   apply: task | example answer in Japanese | romaji | English

window.LESSONS = (window.LESSONS || "") + `
# 6 | Elementary | Intermediate grammar foundations | Talk naturally instead of in isolated sentences: plain forms, clauses and conditions.

## 101 | N4 | 12 | Plain form vs. polite form | Grammar
needs: 64
learn: Every sentence has a polite version (です, ます) and a plain version. The meaning is the same, but the relationship isn't.
- 行きます | ikimasu | go (polite)
- 行く | iku | go (plain)
- 行かない | ikanai | don't go (plain)
- 行った | itta | went (plain)
- 行かなかった | ikanakatta | didn't go (plain)
- 学生だ | gakusei da | am a student (plain)
- 明日は{休みだ/休みます/休みいだ}。 | ashita wa yasumi da. {yasumi da/yasumimasu/yasumi i da} | Tomorrow is a day off. (plain)
- 高かった。 | takakatta. | It was expensive. (plain)
understand: Plain forms aren't rude: they are what you use with close people, in diaries and in newspapers. They are also required inside longer sentences, before と思う, ので, とき and many others, even when the sentence ends politely.
? What is the plain form of 行きませんでした? | 行かなかった | 行かない | 行った | 行きなかった
? Where are plain forms required? | Inside longer sentences, before と思う | At the end of a formal letter | After ください | With customers
apply: Rewrite 昨日、映画を見ました in the plain form. | 昨日、映画を見た。 | kinou, eiga o mita. | I watched a movie yesterday.

## 102 | N4 | 12 | When to use casual Japanese | Politeness
needs: 101
learn: Use casual speech with family, close friends and children. Start polite with everyone else.
- 元気？ | genki? | How are you? (casual)
- うん、元気。 | un, genki. | Yeah, I'm good. (casual)
- ううん、行かない。 | uun, ikanai. | No, I'm not going. (casual)
- 何してる？ | nani shiteru? | What are you doing? (casual)
- 一緒に行こう。 | issho ni ikou. | Let's go together. (casual)
- これ、{食べる/食べますか/いただく}？ | kore, taberu? {taberu/tabemasu ka/itadaku} | Want some of this? (casual)
- いいよ。 | ii yo. | Sure. (casual)
- タメ口でいいよ。 | tameguchi de ii yo. | You can talk casually with me.
understand: In casual speech, particles like は and を often disappear, か is dropped and endings like よ, ね and の carry the feeling. When someone says タメ口でいいよ, they're inviting you to relax. Let the older person offer first.
? Who should usually suggest switching to casual speech? | The older or senior person | The younger person | Nobody ever does | The one who speaks first
? What does うん mean? | yes (casual) | no (casual) | maybe | please
apply: Ask a friend casually what they're doing this weekend. | 週末、何する？ | shuumatsu, nani suru? | What are you doing this weekend?

## 103 | N4 | 12 | The ない-form | Verbs
needs: 62
learn: This is the plain negative. Ru-verbs: drop る, add ない. U-verbs: change the last "u" to "a" and add ない.
- 食べない | tabenai | don't eat
- 飲まない | nomanai | don't drink
- 書かない | kakanai | don't write
- 話さない | hanasanai | don't speak
- 買わない | kawanai | don't buy
- しない | shinai | don't do
- 来ない | konai | don't come
- ない | nai | there isn't
- 今日は学校に{行かない/行きない/行くない}。 | kyou wa gakkou ni ikanai. {ikanai/ikinai/ikunai} | I'm not going to school today.
understand: Verbs ending in う change to わ, not あ: 買う becomes 買わない. ある is irregular and simply becomes ない. This form is the base for 〜なければならない, 〜ないでください and more.
? What is the ない-form of 会う? | 会わない | 会あない | 会いない | 会うない
? What is the ない-form of ある? | ない | あらない | ありない | いない
apply: Say casually what you won't do today. | 今日は勉強しない。 | kyou wa benkyou shinai. | I'm not studying today.

## 104 | N4 | 10 | The た-form | Verbs
needs: 75
learn: The plain past is easy: take the て-form and change て to た, or で to だ.
- 食べた | tabeta | ate
- 飲んだ | nonda | drank
- 行った | itta | went
- 買った | katta | bought
- した | shita | did
- 来た | kita | came
- 昨日、本を{読んだ/読みた/読った}。 | kinou, hon o yonda. {yonda/yomita/yotta} | I read a book yesterday.
- もう終わった？ | mou owatta? | Is it finished already?
- 日本に行ったことがある。 | nihon ni itta koto ga aru. | I've been to Japan.
understand: Because it follows the て-form exactly, there is nothing new to memorize. It is used on its own in casual speech and inside patterns like たことがある, たほうがいい and たら.
? What is the た-form of 泳ぐ? | 泳いだ | 泳いた | 泳ぎた | 泳んだ
? How do you make the た-form? | Change て to た in the て-form | Add た to the dictionary form | Add ました | Drop ます
apply: Tell a friend casually what you did yesterday. | 昨日、友達とカラオケに行った。 | kinou, tomodachi to karaoke ni itta. | I went to karaoke with friends yesterday.

## 105 | N5 | 12 | The ている form (ongoing actions) | Verbs
needs: 75
learn: て-form plus いる describes an action in progress.
- 今、本を読んでいます。 | ima, hon o yonde imasu. | I'm reading a book now.
- 何をしていますか。 | nani o shite imasu ka. | What are you doing?
- 雨が{降っています/降ります/降りました}。 | ame ga futte imasu. {futte imasu/furimasu/furimashita} | It's raining now.
- 子供が寝ています。 | kodomo ga nete imasu. | The child is sleeping.
- 電話で話しています。 | denwa de hanashite imasu. | She's talking on the phone.
- 昨日の八時、テレビを見ていました。 | kinou no hachi ji, terebi o mite imashita. | At eight yesterday, I was watching TV.
- 今、食べてる。 | ima, tabeteru. | I'm eating now. (casual)
understand: Change いる for tense: ています, ていました, ていません. In speech the い often drops: 食べてる. Unlike English, you can't use it for future plans, so "I'm going tomorrow" is 明日行きます.
? Which one means "I'm leaving tomorrow"? | 明日出ます。 | 明日出ています。 | 明日出ました。 | 明日出ていました。
? What is the casual form of 見ています? | 見てる | 見る | 見た | 見て
apply: Say what you are doing right now. | 今、日本語を勉強しています。 | ima, nihongo o benkyou shite imasu. | I'm studying Japanese now.

## 106 | N4 | 12 | The ている form (states and habitual actions) | Verbs
needs: 105
learn: With many verbs, ている isn't an action in progress. It is the state that results, or a habit.
- 結婚しています。 | kekkon shite imasu. | I'm married.
- 東京に住んでいます。 | toukyou ni sunde imasu. | I live in Tokyo.
- 眼鏡をかけています。 | megane o kakete imasu. | I wear glasses.
- 窓が{開いています/開きます/開けます}。 | mado ga aite imasu. {aite imasu/akimasu/akemasu} | The window is open.
- 田中さんを知っていますか。 | tanaka san o shitte imasu ka. | Do you know Mr. Tanaka?
- いいえ、知りません。 | iie, shirimasen. | No, I don't.
- 毎朝走っています。 | maiasa hashitte imasu. | I run every morning.
- 財布が落ちています。 | saifu ga ochite imasu. | There's a wallet on the ground.
understand: Change-of-state verbs like 結婚する, 開く, 死ぬ and 行く happen in an instant, so ている describes afterward. 行っています usually means "has gone and is there", not "is on the way". The negative of 知っています is 知りません.
? What does 父は会社に行っています mean? | He has gone to work and is there | He is walking there | He will go | He never goes
? What is the negative of 知っています? | 知りません | 知っていません | 知ません | 知らいます
apply: Say where you live and one habit you have. | 京都に住んでいます。毎日歩いています。 | kyouto ni sunde imasu. mainichi aruite imasu. | I live in Kyoto. I walk every day.

## 107 | N4 | 12 | Expressing obligation with なければならない | Grammar
needs: 103
learn: "Must" is a double negative in Japanese: "if I don't, it won't do". Change ない to なければなりません.
- 勉強しなければなりません。 | benkyou shinakereba narimasen. | I have to study.
- 薬を{飲まなければ/飲まない/飲まなくて}なりません。 | kusuri o nomanakereba narimasen. {nomanakereba/nomanai/nomanakute} | I have to take medicine.
- 明日は早く起きなければなりません。 | ashita wa hayaku okinakereba narimasen. | I have to get up early tomorrow.
- 会社に行かなければならない。 | kaisha ni ikanakereba naranai. | I have to go to work.
- パスポートを見せなければなりません。 | pasupooto o misenakereba narimasen. | You have to show your passport.
- 静かにしなければなりません。 | shizuka ni shinakereba narimasen. | You have to be quiet.
- もう帰らなければ。 | mou kaeranakereba. | I really must go home.
understand: This version suits rules, duties and writing. In conversation it often gets cut to なければ or なきゃ, with the rest understood. For a personal decision, たほうがいい is lighter.
? What does 行かなければなりません mean? | I have to go | I don't have to go | I must not go | I can't go
? What is the casual short form? | なきゃ | ない | ないで | なくて
apply: Say something you have to do this week. | 金曜日までに宿題を出さなければなりません。 | kinyoubi made ni shukudai o dasanakereba narimasen. | I have to hand in my homework by Friday.

## 108 | N4 | 10 | Expressing obligation with なくてはいけない | Grammar
needs: 107
learn: This also means "must". It feels closer to a personal or situational need than a formal rule.
- 行かなくてはいけません。 | ikanakute wa ikemasen. | I have to go.
- 約束を{守らなくては/守っては/守っても}いけません。 | yakusoku o mamoranakute wa ikemasen. {mamoranakute wa/mamotte wa/mamotte mo} | You have to keep your promises.
- もっと野菜を食べなくてはいけない。 | motto yasai o tabenakute wa ikenai. | I have to eat more vegetables.
- 早く寝なくちゃ。 | hayaku nenakucha. | I've got to get to bed. (casual)
- 明日までに終わらせなくてはいけません。 | ashita made ni owarasenakute wa ikemasen. | I have to finish it by tomorrow.
- 切符を買わないといけません。 | kippu o kawanai to ikemasen. | I have to buy a ticket.
- もう行かないと。 | mou ikanai to. | I've got to go now. (casual)
understand: Three versions share one meaning: なければならない, なくてはいけない and ないといけない. In daily speech you'll mostly hear なきゃ, なくちゃ and ないと, with the ending dropped.
? What does 寝なくちゃ mean? | I have to sleep | I can't sleep | I didn't sleep | Don't sleep
? Which one sounds most like a formal rule? | なければならない | なくちゃ | ないと | なきゃ
apply: Tell a friend casually that you have to go home. | もう帰らなくちゃ。 | mou kaeranakucha. | I've got to go home now.

## 109 | N4 | 10 | Expressing lack of obligation with なくてもいい | Grammar
needs: 107
learn: Change ない to なくてもいい for "don't have to".
- 来なくてもいいです。 | konakute mo ii desu. | You don't have to come.
- 急が{なくても/なければ/なくては}いいですよ。 | isoganakute mo ii desu yo. {nakute mo/nakereba/nakute wa} | You don't have to hurry.
- 明日は早く起きなくてもいいです。 | ashita wa hayaku okinakute mo ii desu. | I don't have to get up early tomorrow.
- 全部食べなくてもいいよ。 | zenbu tabenakute mo ii yo. | You don't have to eat it all.
- お金を払わなくてもいいですか。 | okane o harawanakute mo ii desu ka. | Is it OK if I don't pay?
- 心配しなくてもいいです。 | shinpai shinakute mo ii desu. | You don't need to worry.
- 日曜日は働かなくてもいい。 | nichiyoubi wa hatarakanakute mo ii. | I don't have to work on Sundays.
understand: It is the partner of てもいい: "even if you don't, it's fine". Compare the full set: 食べてもいい (may), 食べてはいけない (must not), 食べなければならない (must), 食べなくてもいい (don't have to).
? Which means "you don't have to eat"? | 食べなくてもいい | 食べてはいけない | 食べてもいい | 食べなければならない
? Which means "you must not eat"? | 食べてはいけない | 食べなくてもいい | 食べなければならない | 食べないといけない
apply: Tell a guest they don't have to take off their shoes. | 靴を脱がなくてもいいですよ。 | kutsu o nuganakute mo ii desu yo. | You don't have to take off your shoes.

## 110 | N4 | 12 | Expressing permission and requests naturally | Politeness
needs: 76, 78
learn: The same request comes in several levels. Longer usually means more polite.
- 貸して。 | kashite. | Lend it to me. (friend)
- 貸してください。 | kashite kudasai. | Please lend it to me.
- 貸してくれませんか。 | kashite kuremasen ka. | Could you lend it to me?
- 貸していただけませんか。 | kashite itadakemasen ka. | Would you kindly lend it to me?
- 使わせてください。 | tsukawasete kudasai. | Please let me use it.
- ここに座ってもよろしいですか。 | koko ni suwatte mo yoroshii desu ka. | Would it be all right if I sat here?
- ちょっと{手伝って/手伝う/手伝い}くれませんか。 | chotto tetsudatte kuremasen ka. {tetsudatte/tetsudau/tetsudai} | Could you help me a little?
- すみませんが、教えていただけませんか。 | sumimasen ga, oshiete itadakemasen ka. | Excuse me, but could you tell me?
understand: Start with すみませんが and give a short reason, and almost any request becomes comfortable. よろしい is the polite いい. Negative questions like くれませんか are softer than positive ones like くれますか.
? Which is the most polite? | 貸していただけませんか | 貸してください | 貸してくれる？ | 貸して
? What is the polite version of いいですか? | よろしいですか | いいか | よいだ | いいの？
apply: Politely ask a stranger to take your photo. | すみませんが、写真を撮っていただけませんか。 | sumimasen ga, shashin o totte itadakemasen ka. | Excuse me, but could you take a photo for me?

## 111 | N4 | 12 | The こと and の nominalizers | Grammar
needs: 64
learn: Both turn a verb into a noun, so you can talk about "doing" something.
- 泳ぐのが好きです。 | oyogu no ga suki desu. | I like swimming.
- 日本語を話すのは楽しいです。 | nihongo o hanasu no wa tanoshii desu. | Speaking Japanese is fun.
- 趣味は料理をする{こと/の}です。 | shumi wa ryouri o suru koto desu. {koto/no} | My hobby is cooking.
- 鍵を忘れたのに気がつきました。 | kagi o wasureta no ni ki ga tsukimashita. | I noticed I had forgotten my key.
- 子供が遊んでいるのを見ました。 | kodomo ga asonde iru no o mimashita. | I saw the children playing.
- 毎日続けることが大切です。 | mainichi tsuzukeru koto ga taisetsu desu. | It's important to keep at it every day.
- 彼が来ることを知っています。 | kare ga kuru koto o shitte imasu. | I know that he is coming.
understand: Often either works. Use の for things you see, hear or feel happening, as with 見る and 聞こえる. Use こと in fixed patterns like ことができる and ことがある, and right before です.
? Which one fits: 電車が来る___が見えます? | の | こと | もの | ところ
? Which one fits: 見る___ができます? | こと | の | もの | とき
apply: Say what you find difficult. | 漢字を覚えるのは難しいです。 | kanji o oboeru no wa muzukashii desu. | Memorizing kanji is difficult.

## 112 | N4 | 12 | Modifying nouns with verbs | Grammar
needs: 101
learn: Put a plain-form verb straight in front of a noun to describe it.
- 食べる人 | taberu hito | a person who eats
- 昨日買った本 | kinou katta hon | the book I bought yesterday
- 歌を歌っている人 | uta o utatte iru hito | the person who is singing
- 使わない物 | tsukawanai mono | things I don't use
- 日本に行く友達 | nihon ni iku tomodachi | a friend who is going to Japan
- 昨日{見た/見ました/見て}映画は面白かったです。 | kinou mita eiga wa omoshirokatta desu. {mita/mimashita/mite} | The movie I saw yesterday was good.
- 飲む物 | nomu mono | something to drink
- あそこに立っている人は誰ですか。 | asoko ni tatte iru hito wa dare desu ka. | Who is the person standing over there?
understand: English puts the description after the noun, "the book that I bought". Japanese puts it before, with no word for "that", "which" or "who". Always use the plain form here, even in a polite sentence.
? How do you say "the cake I made"? | 作ったケーキ | ケーキ作った | 作りましたケーキ | 作ったのケーキ
? What form goes before the noun? | The plain form | The ます form | The て-form | The stem
apply: Describe something you bought recently. | これは先週買ったかばんです。 | kore wa senshuu katta kaban desu. | This is the bag I bought last week.

## 113 | N4 | 12 | Relative clauses in Japanese | Grammar
needs: 112
learn: Longer descriptions work the same way. Everything before the noun describes it.
- 友達が作ったケーキ | tomodachi ga tsukutta keeki | the cake my friend made
- 私が住んでいる町 | watashi ga sunde iru machi | the town where I live
- 母がくれた時計 | haha ga kureta tokei | the watch my mother gave me
- 髪の長い人 | kami no nagai hito | a person with long hair
- これは父{が/は/を}撮った写真です。 | kore wa chichi ga totta shashin desu. {ga/wa/o} | This is a photo my father took.
- 日本語が話せる人を探しています。 | nihongo ga hanaseru hito o sagashite imasu. | I'm looking for someone who can speak Japanese.
- 初めて会った日のことを覚えていますか。 | hajimete atta hi no koto o oboete imasu ka. | Do you remember the day we first met?
- 昨日行ったレストランはおいしかった。 | kinou itta resutoran wa oishikatta. | The restaurant we went to yesterday was good.
understand: Inside the clause, the subject takes が (or sometimes の), never は. To read a long sentence, find the noun first, then ask "which one?" and look to its left.
? Which particle marks the subject inside the clause? | が | は | を | へ
? What is the main noun in 私が昨日買った赤い車? | 車 | 私 | 昨日 | 赤い
apply: Describe a person using a clause. | 駅で会った人は先生でした。 | eki de atta hito wa sensei deshita. | The person I met at the station was a teacher.

## 114 | N4 | 10 | Expressing simultaneous actions with ながら | Grammar
needs: 65
learn: ます-stem plus ながら means "while doing". One person does both actions.
- 音楽を聞きながら勉強します。 | ongaku o kikinagara benkyou shimasu. | I study while listening to music.
- 歩き{ながら/ても/たら}話しましょう。 | arukinagara hanashimashou. {nagara/te mo/tara} | Let's talk while we walk.
- テレビを見ながら食べないで。 | terebi o minagara tabenaide. | Don't eat while watching TV.
- 働きながら大学に通っています。 | hatarakinagara daigaku ni kayotte imasu. | I'm going to university while working.
- コーヒーを飲みながら本を読みます。 | koohii o nominagara hon o yomimasu. | I read while drinking coffee.
- 運転しながら電話してはいけません。 | unten shinagara denwa shite wa ikemasen. | You must not use the phone while driving.
- 笑いながら話した。 | warainagara hanashita. | She talked, smiling.
understand: The main action goes last and the background one takes ながら. If two different people are doing things, use 間 instead: 私が料理をしている間、弟は寝ていました.
? Which action is the main one in 歌いながら掃除する? | cleaning | singing | both equally | neither
? Two people do two things at once. What do you use? | 間 | ながら | たら | から
apply: Say two things you often do at the same time. | 音楽を聞きながら走ります。 | ongaku o kikinagara hashirimasu. | I run while listening to music.

## 115 | N4 | 10 | Expressing before and after with 前に and 後で | Grammar
needs: 64, 104
learn: "Before" takes the dictionary form, and "after" takes the た-form, whatever the tense of the sentence.
- 寝る前に、歯を磨きます。 | neru mae ni, ha o migakimasu. | I brush my teeth before going to bed.
- 食事の前に、手を洗ってください。 | shokuji no mae ni, te o aratte kudasai. | Please wash your hands before the meal.
- 宿題をした後で、遊びます。 | shukudai o shita ato de, asobimasu. | I play after doing my homework.
- 日本に{来る/来た/来て}前に、勉強しました。 | nihon ni kuru mae ni, benkyou shimashita. {kuru/kita/kite} | I studied before I came to Japan.
- 映画の後で、食事をしましょう。 | eiga no ato de, shokuji o shimashou. | Let's eat after the movie.
- 三日前に着きました。 | mikka mae ni tsukimashita. | I arrived three days ago.
- 授業が終わった後、質問した。 | jugyou ga owatta ato, shitsumon shita. | I asked after the class was over.
understand: It makes sense if you think about order: in "before X", X hasn't happened yet, so it isn't past. In "after X", X is finished, so it's た. Nouns take の: 食事の前に.
? Which form goes before 前に? | The dictionary form | The た-form | The て-form | The ます form
? How do you say "after eating"? | 食べた後で | 食べる後で | 食べて後で | 食べの後で
apply: Say what you do before you go to bed. | 寝る前に、本を読みます。 | neru mae ni, hon o yomimasu. | I read a book before going to bed.

## 116 | N4 | 12 | Expressing conditions with と | Grammar
needs: 64
learn: Dictionary form plus と means "whenever" or "if", for results that always follow.
- 春になると、桜が咲きます。 | haru ni naru to, sakura ga sakimasu. | When spring comes, the cherry blossoms bloom.
- このボタンを押す{と/なら/ても}、ドアが開きます。 | kono botan o osu to, doa ga akimasu. {to/nara/te mo} | If you press this button, the door opens.
- まっすぐ行くと、駅があります。 | massugu iku to, eki ga arimasu. | Go straight and you'll find the station.
- お酒を飲むと、顔が赤くなります。 | osake o nomu to, kao ga akaku narimasu. | My face turns red when I drink.
- 二に三を足すと、五になります。 | ni ni san o tasu to, go ni narimasu. | If you add three to two, you get five.
- 早くしないと、遅れますよ。 | hayaku shinai to, okuremasu yo. | If you don't hurry, you'll be late.
- 窓を開けると、海が見えた。 | mado o akeru to, umi ga mieta. | When I opened the window, I could see the sea.
understand: Use と for nature, machines, directions and habits. The second half can't be a request, an invitation or a wish, so 春になると、旅行しましょう is wrong. Use たら for those.
? Which second half can't follow と? | 来てください | 花が咲く | 赤くなる | 駅がある
? What is と best for? | Results that always happen | One-time plans | Advice | Invitations
apply: Give simple directions using と. | この道を右に曲がると、銀行があります。 | kono michi o migi ni magaru to, ginkou ga arimasu. | Turn right on this road and there's a bank.

## 117 | N4 | 12 | Expressing conditions with たら | Grammar
needs: 104
learn: た-form plus ら means "if" or "when". It is the most useful condition in conversation.
- 雨が降ったら、行きません。 | ame ga futtara, ikimasen. | If it rains, I won't go.
- 家に着い{たら/と/ば}、電話してください。 | ie ni tsuitara, denwa shite kudasai. {tara/to/ba} | Please call me when you get home.
- 安かったら、買います。 | yasukattara, kaimasu. | If it's cheap, I'll buy it.
- 時間があったら、手伝って。 | jikan ga attara, tetsudatte. | Help me if you have time.
- 二十歳になったら、お酒が飲めます。 | hatachi ni nattara, osake ga nomemasu. | When you turn twenty, you can drink alcohol.
- 駅に行ったら、友達に会った。 | eki ni ittara, tomodachi ni atta. | When I went to the station, I ran into a friend.
- どうしたらいいですか。 | dou shitara ii desu ka. | What should I do?
understand: たら means the first thing finishes, then the second. It works with requests, plans and wishes, so when you aren't sure which condition to use, choose たら. In the past, it introduces a surprise.
? Why is たら the safest choice? | It works with requests and plans too | It is the most formal | It is the shortest | It never needs a verb
? What is the たら form of 暇です? | 暇だったら | 暇たら | 暇かったら | 暇でら
apply: Say what you'll do if it's sunny this weekend. | 週末、晴れたら、海に行きます。 | shuumatsu, haretara, umi ni ikimasu. | If it's sunny this weekend, I'll go to the sea.

## 118 | N4 | 12 | Expressing conditions with ば | Grammar
needs: 62
learn: Change the last "u" to "e" and add ば. For い-adjectives, change い to ければ.
- 行けば | ikeba | if you go
- 食べれば | tabereba | if you eat
- すれば | sureba | if you do
- 安ければ | yasukereba | if it's cheap
- 薬を{飲めば/飲みば/飲むば}、治ります。 | kusuri o nomeba, naorimasu. {nomeba/nomiba/nomuba} | If you take medicine, you'll get better.
- 天気がよければ、出かけます。 | tenki ga yokereba, dekakemasu. | If the weather is good, I'll go out.
- どうすればいいですか。 | dou sureba ii desu ka. | What should I do?
- 練習すればするほど、上手になります。 | renshuu sureba suru hodo, jouzu ni narimasu. | The more you practice, the better you get.
understand: ば focuses on the condition that makes something possible: "all you need is this". いい becomes よければ. The pattern 〜ば〜ほど means "the more... the more...".
? What is the ば form of 書く? | 書けば | 書きば | 書くば | 書かば
? What does 読めば読むほど mean? | the more you read | if you can read | as soon as you read | without reading
apply: Give someone advice using ば. | 毎日話せば、上手になりますよ。 | mainichi hanaseba, jouzu ni narimasu yo. | If you speak every day, you'll get good.

## 119 | N4 | 10 | Expressing conditions with なら | Grammar
learn: なら picks up what someone just said: "if that's the case" or "if you mean that".
- 日本に行くなら、京都がいいですよ。 | nihon ni iku nara, kyouto ga ii desu yo. | If you're going to Japan, Kyoto is good.
- 寿司{なら/たら/と}、あの店がおいしいです。 | sushi nara, ano mise ga oishii desu. {nara/tara/to} | If it's sushi you want, that place is good.
- 眠いなら、寝たほうがいい。 | nemui nara, neta hou ga ii. | If you're sleepy, you should sleep.
- 学生なら、安くなります。 | gakusei nara, yasuku narimasu. | If you're a student, it's cheaper.
- 明日なら、行けます。 | ashita nara, ikemasu. | If it's tomorrow, I can go.
- 私なら、買いません。 | watashi nara, kaimasen. | If it were me, I wouldn't buy it.
- 車で行くなら、飲んではいけません。 | kuruma de iku nara, nonde wa ikemasen. | If you're driving there, you mustn't drink.
understand: なら is the only condition where the second half can come first in time: 日本に行くなら、ガイドブックを買って means buy the book before you go. It is ideal for advice and recommendations.
? A friend says 日本に行きます. How do you start your advice? | 日本に行くなら、 | 日本に行くと、 | 日本に行ったら、もう | 日本に行って、
? What does なら respond to? | Something just mentioned | A natural law | A past event | A habit
apply: Recommend a restaurant or place using なら. | ラーメンなら、駅前の店がおすすめです。 | raamen nara, ekimae no mise ga osusume desu. | If it's ramen you want, I recommend the place by the station.

## 120 | N4 | 15 | Comparing the four conditional forms | Grammar
needs: 116, 117, 118, 119
review: 116-119
learn: と always follows, たら once it's done, ば the needed condition, なら since you mention it.
- 春になると、暖かくなります。 | haru ni naru to, atatakaku narimasu. | When spring comes, it gets warm. (always)
- 春になったら、旅行しましょう。 | haru ni nattara, ryokou shimashou. | When spring comes, let's take a trip. (once)
- 安ければ、買います。 | yasukereba, kaimasu. | If it's cheap, I'll buy it. (condition)
- 買うなら、あの店がいいです。 | kau nara, ano mise ga ii desu. | If you're going to buy one, that shop is good. (advice)
- 駅に着い{たら/と}、電話してください。 | eki ni tsuitara, denwa shite kudasai. {tara/to} | Call me when you reach the station.
- このボタンを{押すと/押すなら}、電気がつきます。 | kono botan o osu to, denki ga tsukimasu. {osu to/osu nara} | Press this button and the light comes on.
- パソコンを{買うなら/買うと}、この店がいいです。 | pasokon o kau nara, kono mise ga ii desu. {kau nara/kau to} | If you're buying a computer, this shop is good.
understand: Ask yourself in order: Is it automatic? Use と. Am I giving advice about something just mentioned? Use なら. Does it end in a request or plan? Use たら. Otherwise ば and たら both usually work.
? 水を百度に___、沸騰します (it boils). Which is best? | すると | するなら | したいなら | しても
? "If you're going out, take an umbrella." Which one? | 出かけるなら | 出かけると | 出かければするほど | 出かけても
apply: Write one sentence with たら and one with なら. | 仕事が終わったら、電話します。映画を見るなら、これがおすすめです。 | shigoto ga owattara, denwa shimasu. eiga o miru nara, kore ga osusume desu. | I'll call when work is over. If you're going to watch a movie, I recommend this one.
`;
