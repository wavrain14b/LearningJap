// Phase 4 lessons. To change a lesson, edit the text here. To add one, copy a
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
# 4 | Beginner | Verbs and actions | This phase matters most so far. Verbs are where Japanese becomes expressive.

## 61 | N5 | 10 | What are Japanese verbs? | Verbs
learn: Japanese verbs come at the end and don't change for I, you or they. They change for tense, politeness and yes or no.
- 食べる | taberu | to eat
- 飲む | nomu | to drink
- 行く | iku | to go
- 見る | miru | to see, watch
- する | suru | to do
- 私は食べます。 | watashi wa tabemasu. | I eat.
- 田中さんは食べます。 | tanaka san wa tabemasu. | Mr. Tanaka eats.
- 明日食べます。 | ashita tabemasu. | I'll eat tomorrow.
- 毎日食べます。 | mainichi tabemasu. | I eat every day.
understand: There are only two tenses: past and not past. The same form 食べます covers "I eat" and "I will eat", and words like 明日 make the time clear. Every dictionary form ends in an "u" sound.
? What does 行きます mean? | I go, or I will go | I went | I am going right now only | Please go
? What do all dictionary-form verbs end in? | An "u" sound | ます | い | です
apply: Say something you will do tomorrow. | 明日、映画を見ます。 | ashita, eiga o mimasu. | I'll watch a movie tomorrow.

## 62 | N5 | 12 | Ru-verbs and U-verbs | Verbs
needs: 61
learn: Verbs fall into two main groups. The group tells you how to change them.
- 食べる | taberu | to eat (ru-verb)
- 見る | miru | to see (ru-verb)
- 寝る | neru | to sleep (ru-verb)
- 起きる | okiru | to get up (ru-verb)
- 書く | kaku | to write (u-verb)
- 話す | hanasu | to speak (u-verb)
- 飲む | nomu | to drink (u-verb)
- 買う | kau | to buy (u-verb)
- 帰る | kaeru | to go home (u-verb!)
- 入る | hairu | to enter (u-verb!)
understand: Ru-verbs end in -iru or -eru, and you drop る to change them. Everything else is a u-verb, and its last sound changes. A few look like ru-verbs but aren't: 帰る, 入る, 知る, 切る, 走る and 要る. Learn those as exceptions.
? Which is a ru-verb? | 食べる | 帰る | 飲む | 話す
? Which one looks like a ru-verb but is a u-verb? | 入る | 見る | 寝る | 起きる
apply: Write two ru-verbs and two u-verbs. | 食べる、寝る、飲む、行く | taberu, neru, nomu, iku | eat, sleep, drink, go

## 63 | N5 | 10 | Irregular verbs: する and 来る | Verbs
needs: 62
learn: Only two verbs are truly irregular, and you will use both every day.
- する | suru | to do
- します | shimasu | do (polite)
- しない | shinai | don't do (plain)
- 来る | kuru | to come
- 来ます | kimasu | come (polite)
- 来ない | konai | don't come (plain)
- 勉強{します/来ます/あります}。 | benkyou shimasu. {shimasu/kimasu/arimasu} | I study.
- 電話する | denwa suru | to make a phone call
- 友達が来ます。 | tomodachi ga kimasu. | A friend is coming.
- 掃除をします。 | souji o shimasu. | I clean.
understand: する turns nouns into verbs: 勉強する (study), 料理する (cook), 運動する (exercise). 来る changes its reading, not its kanji: kuru, kimasu, konai, kita.
? How is 来ない read? | konai | kinai | kunai | kurunai
? What does する do to 料理? | Makes it "to cook" | Makes it plural | Makes it past | Makes it a question
apply: Use a する-verb to say what you do on weekends. | 週末に料理をします。 | shuumatsu ni ryouri o shimasu. | I cook on weekends.

## 64 | N5 | 10 | The dictionary form | Verbs
needs: 62
learn: This is the form in dictionaries, ending in "u". It is also the casual present and future.
- 行く | iku | go, will go (casual)
- 食べる | taberu | eat, will eat (casual)
- 明日{行く/行き/行って}。 | ashita iku. {iku/iki/itte} | I'm going tomorrow. (casual)
- 何を食べる？ | nani o taberu? | What will you eat? (casual)
- 毎日走る。 | mainichi hashiru. | I run every day. (casual)
- 本を読むのが好きです。 | hon o yomu no ga suki desu. | I like reading books.
- 日本に行くつもりです。 | nihon ni iku tsumori desu. | I plan to go to Japan.
- 食べることができます。 | taberu koto ga dekimasu. | I can eat it.
understand: Friends and family use it as it is. It is also the base for a lot of grammar: 〜つもり, 〜ことができる and 〜前に all attach to the dictionary form.
? Which is the dictionary form of 飲みます? | 飲む | 飲み | 飲みる | 飲んで
? Who do you use a plain dictionary-form sentence with? | Friends and family | Your boss | A customer | A stranger
apply: Tell a friend what you'll do tonight, casually. | 今夜、映画を見る。 | konya, eiga o miru. | I'm watching a movie tonight.

## 65 | N5 | 12 | The ます form | Verbs
needs: 62
learn: This is the polite form. Ru-verbs drop る and add ます. U-verbs change the last "u" sound to "i" and add ます.
- 食べます | tabemasu | eat (polite)
- 見ます | mimasu | see (polite)
- 書きます | kakimasu | write (polite)
- 飲みます | nomimasu | drink (polite)
- 話します | hanashimasu | speak (polite)
- 買います | kaimasu | buy (polite)
- 待ちます | machimasu | wait (polite)
- 帰ります | kaerimasu | go home (polite)
- 毎朝コーヒーを{飲みます/飲むます/飲ます}。 | maiasa koohii o nomimasu. {nomimasu/nomumasu/nomasu} | I drink coffee every morning.
understand: Move along the kana chart from u to i: く→き, む→み, す→し, つ→ち, う→い, る→り. What's left before ます is called the stem, and it is used in many later patterns, such as 食べたい.
? What is the ます form of 待つ? | 待ちます | 待つます | 待ります | 待きます
? What is the ます form of 帰る? | 帰ります | 帰ます | 帰るます | 帰きます
apply: Say three things you do every day, politely. | 毎日、本を読みます。音楽を聞きます。日本語を話します。 | mainichi, hon o yomimasu. ongaku o kikimasu. nihongo o hanashimasu. | Every day I read books. I listen to music. I speak Japanese.

## 66 | N5 | 10 | Negative verb forms (ません) | Verbs
needs: 65
learn: Change ます to ません for "don't" or "won't".
- 食べません | tabemasen | don't eat
- 行きません | ikimasen | don't go
- しません | shimasen | don't do
- お酒は飲みません。 | osake wa nomimasen. | I don't drink alcohol.
- 明日は{来ません/来ます/来ました}。 | ashita wa kimasen. {kimasen/kimasu/kimashita} | I'm not coming tomorrow.
- テレビをあまり見ません。 | terebi o amari mimasen. | I don't watch TV much.
- 何もしません。 | nani mo shimasen. | I won't do anything.
- 一緒に行きませんか。 | issho ni ikimasen ka. | Won't you come with me?
understand: In negative sentences, the object often takes は instead of を, for a light contrast: 肉は食べません. As a question, ませんか is a friendly invitation, not a complaint.
? What is 一緒に食べませんか? | An invitation to eat together | A refusal | A statement that nobody eats | A complaint
? What is the negative of 書きます? | 書きません | 書くません | 書きじゃありません | 書かます
apply: Invite someone to see a movie. | 映画を見ませんか。 | eiga o mimasen ka. | Would you like to see a movie?

## 67 | N5 | 10 | Past-tense verbs (ました) | Verbs
needs: 65
learn: Change ます to ました and it already happened.
- 食べました | tabemashita | ate
- 行きました | ikimashita | went
- しました | shimashita | did
- 昨日、友達に会いました。 | kinou, tomodachi ni aimashita. | I met a friend yesterday.
- もう昼ご飯を食べました。 | mou hirugohan o tabemashita. | I already ate lunch.
- 何をしましたか。 | nani o shimashita ka. | What did you do?
- 先週、京都に{行きました/行きます/行きません}。 | senshuu, kyouto ni ikimashita. {ikimashita/ikimasu/ikimasen} | I went to Kyoto last week.
- 朝七時に起きました。 | asa shichiji ni okimashita. | I got up at seven in the morning.
understand: ました covers both "I ate" and "I have eaten". Time words that go with it include 昨日 (yesterday), 先週 (last week), 去年 (last year) and もう (already).
? What does もう食べました mean? | I already ate | I will eat again | I haven't eaten | I am eating
? What is the past of 買います? | 買いました | 買うました | 買いでした | 買いますた
apply: Say what you did yesterday. | 昨日、買い物に行きました。 | kinou, kaimono ni ikimashita. | I went shopping yesterday.

## 68 | N5 | 10 | Past-negative verbs (ませんでした) | Verbs
needs: 66, 67
learn: For "didn't", add でした to ません.
- 食べませんでした | tabemasen deshita | didn't eat
- 行きませんでした | ikimasen deshita | didn't go
- 昨日は勉強しませんでした。 | kinou wa benkyou shimasen deshita. | I didn't study yesterday.
- 朝ご飯を{食べませんでした/食べませんました/食べましたない}。 | asagohan o tabemasen deshita. {tabemasen deshita/tabemasenmashita/tabemashitanai} | I didn't eat breakfast.
- 誰も来ませんでした。 | dare mo kimasen deshita. | Nobody came.
- わかりませんでした。 | wakarimasen deshita. | I didn't understand.
- 週末はどこにも行きませんでした。 | shuumatsu wa doko ni mo ikimasen deshita. | I didn't go anywhere on the weekend.
understand: Now you have all four polite forms: ます, ません, ました, ませんでした. Don't confuse this with まだ食べていません, "I haven't eaten yet", which means you still might.
? Which means "I haven't eaten yet"? | まだ食べていません | 食べませんでした | もう食べました | 食べません
? What is the past negative of します? | しませんでした | しないました | しましたません | しませんだ
apply: Say one thing you didn't do last week. | 先週、運動しませんでした。 | senshuu, undou shimasen deshita. | I didn't exercise last week.

## 69 | N5 | 15 | Conjugation practice | Review
review: 65-68
learn: Four endings, any verb. Say each set out loud until it is automatic.
- 読みます | yomimasu | read
- 読みません | yomimasen | don't read
- 読みました | yomimashita | read (past)
- 読みませんでした | yomimasen deshita | didn't read
- 昨日、手紙を{書きました/書きます/書きません}。 | kinou, tegami o kakimashita. {kakimashita/kakimasu/kakimasen} | I wrote a letter yesterday.
- 明日は学校に{行きません/行きませんでした/行きました}。 | ashita wa gakkou ni ikimasen. {ikimasen/ikimasen deshita/ikimashita} | I'm not going to school tomorrow.
- 去年、日本に{来ました/来ます/来ません}。 | kyonen, nihon ni kimashita. {kimashita/kimasu/kimasen} | I came to Japan last year.
- 今朝、コーヒーを{飲みませんでした/飲みません/飲みます}。 | kesa, koohii o nomimasen deshita. {nomimasen deshita/nomimasen/nomimasu} | I didn't drink coffee this morning.
understand: Look for the time word first. 昨日 or 去年 calls for ました or ませんでした, and 明日 or 毎日 calls for ます or ません. The practice below also pulls from lessons 65 to 68.
? Which is right for "I didn't wait"? | 待ちませんでした | 待ちません | 待ちました | 待つませんでした
? 明日___. Which one fits? | 会います | 会いました | 会いませんでした | 会っていました
apply: Write one verb in all four polite forms. | 見ます、見ません、見ました、見ませんでした | mimasu, mimasen, mimashita, mimasen deshita | see, don't see, saw, didn't see

## 70 | N5 | 12 | Common everyday verbs | Vocabulary
needs: 65
learn: These verbs cover most of a normal day.
- 起きる | okiru | to get up
- 寝る | neru | to go to bed, sleep
- 働く | hataraku | to work
- 勉強する | benkyou suru | to study
- 話す | hanasu | to speak
- 聞く | kiku | to listen, ask
- 読む | yomu | to read
- 書く | kaku | to write
- 買う | kau | to buy
- 会う | au | to meet
- 使う | tsukau | to use
- 待つ | matsu | to wait
- 友達{に/を/で}会います。 | tomodachi ni aimasu. {ni/o/de} | I'm meeting a friend.
understand: Two of these surprise English speakers. 会う takes に, not を: 友達に会う. And 聞く means both "listen" and "ask": 音楽を聞く is to listen to music, 先生に聞く is to ask the teacher.
? What does 先生に聞きます mean? | I'll ask the teacher | I'll hear the teacher sing | I'll wait for the teacher | I'll meet the teacher
? Which particle does 会う take? | に | を | で | へ
apply: Say who you met recently. | 昨日、先生に会いました。 | kinou, sensei ni aimashita. | I met my teacher yesterday.

## 71 | N5 | 10 | Movement verbs: 行く、来る、帰る | Vocabulary
needs: 29
learn: Choose by direction: 行く goes away from here, 来る comes here, and 帰る returns to where you belong.
- 学校に行きます。 | gakkou ni ikimasu. | I go to school.
- うちに来てください。 | uchi ni kite kudasai. | Please come to my place.
- 家に{帰ります/来ます/します}。 | ie ni kaerimasu. {kaerimasu/kimasu/shimasu} | I'm going home.
- いつ日本に来ましたか。 | itsu nihon ni kimashita ka. | When did you come to Japan?
- 国に帰りたいです。 | kuni ni kaeritai desu. | I want to go back to my country.
- 友達と映画に行きます。 | tomodachi to eiga ni ikimasu. | I'm going to a movie with a friend.
- 今、行きます。 | ima, ikimasu. | I'm coming! (to you)
- 歩いて帰りました。 | aruite kaerimashita. | I walked home.
understand: The point of view is always yours. If someone calls you, English says "I'm coming", but Japanese says 今行きます, because you are moving away from where you are. 帰る is only for home, your country or your base.
? Your friend calls you to the door. What do you say? | 今、行きます | 今、来ます | 今、帰ります | 今、います
? Which verb do you use for going home? | 帰る | 行く | 来る | 出る
apply: Say what time you went home yesterday. | 昨日、六時に帰りました。 | kinou, roku ji ni kaerimashita. | I went home at six yesterday.

## 72 | N5 | 10 | Eating and drinking | Vocabulary
needs: 28
learn: Meals are built from ご飯, which means both "rice" and "meal".
- 朝ご飯 | asagohan | breakfast
- 昼ご飯 | hirugohan | lunch
- 晩ご飯 | bangohan | dinner
- 肉 | niku | meat
- 魚 | sakana | fish
- 野菜 | yasai | vegetables
- お茶 | ocha | tea
- 牛乳 | gyuunyuu | milk
- 昼ご飯に何を{食べました/飲みました/寝ました}か。 | hirugohan ni nani o tabemashita ka. {tabemashita/nomimashita/nemashita} | What did you have for lunch?
- 薬を飲みます。 | kusuri o nomimasu. | I take medicine.
- いただきます。 | itadakimasu. | Thank you for the food. (before eating)
- ごちそうさまでした。 | gochisou sama deshita. | Thank you for the meal. (after eating)
understand: Two things you "drink" in Japanese but not in English: medicine (薬を飲む) and thin soup (味噌汁を飲む). Say いただきます before a meal and ごちそうさまでした after it, even at home.
? Which verb goes with 薬? | 飲む | 食べる | する | 取る
? When do you say ごちそうさまでした? | After eating | Before eating | When you order | When you pay a bill at a bank
apply: Say what you had for dinner yesterday. | 昨日の晩ご飯に魚を食べました。 | kinou no bangohan ni sakana o tabemashita. | I had fish for dinner yesterday.

## 73 | N5 | 12 | Daily routines | Vocabulary
needs: 15, 70
learn: String together time + に + action to describe a day.
- 六時半に起きます。 | roku ji han ni okimasu. | I get up at half past six.
- 顔を洗います。 | kao o araimasu. | I wash my face.
- 歯を磨きます。 | ha o migakimasu. | I brush my teeth.
- シャワーを{浴びます/飲みます/洗います}。 | shawaa o abimasu. {abimasu/nomimasu/araimasu} | I take a shower.
- 服を着ます。 | fuku o kimasu. | I get dressed.
- 八時に家を出ます。 | hachi ji ni ie o demasu. | I leave home at eight.
- 電車で会社に行きます。 | densha de kaisha ni ikimasu. | I go to work by train.
- 十一時ごろ寝ます。 | juu ichi ji goro nemasu. | I go to bed around eleven.
understand: Several of these are fixed pairs, so learn the noun and verb together: シャワーを浴びる, 歯を磨く, 家を出る. ごろ makes a time approximate, and it can replace に.
? Which verb goes with 歯 (teeth)? | 磨く | 洗う | 浴びる | 着る
? What does 七時ごろ mean? | around seven | exactly seven | until seven | after seven
apply: Describe your morning in three sentences. | 七時に起きます。朝ご飯を食べます。八時に家を出ます。 | shichiji ni okimasu. asagohan o tabemasu. hachi ji ni ie o demasu. | I get up at seven. I eat breakfast. I leave home at eight.

## 74 | N5 | 10 | The て-form: introduction | Verbs
needs: 62
learn: The て-form is the "joining" form of a verb. On its own it isn't finished: it connects to something else.
- 食べて | tabete | eat, and... (て-form)
- 飲んで | nonde | drink, and... (て-form)
- 行って | itte | go, and... (て-form)
- して | shite | do, and... (て-form)
- 食べてください。 | tabete kudasai. | Please eat.
- 食べています。 | tabete imasu. | I'm eating.
- 食べてもいいです。 | tabete mo ii desu. | You may eat.
- 起きて、顔を洗います。 | okite, kao o araimasu. | I get up and wash my face.
understand: Learn this one well, because a huge amount of grammar is built on it: requests, permission, ongoing actions, sequences and favors. The tense comes from whatever follows, so the て-form itself has none.
? What does the て-form do? | Connects to something else | Marks the past | Makes a verb polite | Makes a verb negative
? What gives the tense in 起きて、食べました? | 食べました | 起きて | Neither | Both
apply: Write the て-forms you recognize from this lesson. | 食べて、飲んで、行って、して | tabete, nonde, itte, shite | eat, drink, go, do

## 75 | N5 | 15 | How to conjugate into the て-form | Verbs
needs: 74
learn: Ru-verbs drop る and add て. U-verbs depend on the last sound: う, つ, る become って; む, ぶ, ぬ become んで; く becomes いて; ぐ becomes いで; す becomes して.
- 見て | mite | see (て-form)
- 買って | katte | buy (て-form)
- 待って | matte | wait (て-form)
- 帰って | kaette | go home (て-form)
- 読んで | yonde | read (て-form)
- 遊んで | asonde | play (て-form)
- 書いて | kaite | write (て-form)
- 泳いで | oyoide | swim (て-form)
- 話して | hanashite | speak (て-form)
- 来て | kite | come (て-form)
- ちょっと{待って/待ちて/待んで}ください。 | chotto matte kudasai. {matte/machite/matende} | Please wait a moment.
understand: The one exception is 行く, which becomes 行って, not 行いて. The irregular verbs are して and 来て (kite). Many learners sing the endings to a tune to make them stick.
? What is the て-form of 飲む? | 飲んで | 飲みて | 飲って | 飲いて
? What is the て-form of 行く? | 行って | 行いて | 行きて | 行んで
apply: Write the て-form of 書く, 読む and 買う. | 書いて、読んで、買って | kaite, yonde, katte | write, read, buy

## 76 | N5 | 10 | Using てください (please do something) | Grammar
needs: 75
learn: て-form plus ください is a polite request.
- 座ってください。 | suwatte kudasai. | Please sit down.
- もう一度言ってください。 | mou ichido itte kudasai. | Please say it again.
- 名前を{書いて/書く/書き}ください。 | namae o kaite kudasai. {kaite/kaku/kaki} | Please write your name.
- ゆっくり話してください。 | yukkuri hanashite kudasai. | Please speak slowly.
- 窓を開けてください。 | mado o akete kudasai. | Please open the window.
- 見せてください。 | misete kudasai. | Please show me.
- ここで写真を撮らないでください。 | koko de shashin o toranaide kudasai. | Please don't take photos here.
- ちょっと待って。 | chotto matte. | Wait a second. (casual)
understand: For "please don't", use the ない-form plus でください: 撮らないでください. てください is polite but direct, so for a favor from a stranger, softer is better: 〜てもらえますか. With friends, drop ください.
? How do you say "Please don't go"? | 行かないでください | 行ってください | 行きませんください | 行くないでください
? How do you make てください casual? | Drop ください | Add です | Add か | Say it twice
apply: Ask someone to speak a little more slowly. | もう少しゆっくり話してください。 | mou sukoshi yukkuri hanashite kudasai. | Please speak a little more slowly.

## 77 | N5 | 10 | Connecting actions with て | Grammar
needs: 75
learn: Join actions in order with the て-form. Only the last verb shows tense and politeness.
- 起きて、シャワーを浴びます。 | okite, shawaa o abimasu. | I get up and take a shower.
- 家に{帰って/帰った/帰る}、寝ました。 | ie ni kaette, nemashita. {kaette/kaetta/kaeru} | I went home and slept.
- スーパーに行って、卵を買いました。 | suupaa ni itte, tamago o kaimashita. | I went to the supermarket and bought eggs.
- 晩ご飯を食べて、テレビを見て、寝ます。 | bangohan o tabete, terebi o mite, nemasu. | I eat dinner, watch TV and go to bed.
- 食べてから、行きます。 | tabete kara, ikimasu. | I'll go after I eat.
- 歩いて行きます。 | aruite ikimasu. | I'll go on foot.
- 音楽を聞いて、勉強します。 | ongaku o kiite, benkyou shimasu. | I listen to music and then study.
understand: Three or so actions in a row sounds natural; more feels like a list. てから stresses that the first action finishes before the second. て can also show how you do something, as in 歩いて行く.
? What does てから stress? | The first action is finished first | Both happen at once | The reason | A choice
? Where does the tense go in a chain of て-forms? | On the last verb | On the first verb | On every verb | Nowhere
apply: Say three things you did this morning, joined with て. | 起きて、朝ご飯を食べて、家を出ました。 | okite, asagohan o tabete, ie o demashita. | I got up, ate breakfast and left home.

## 78 | N5 | 10 | てもいいです (permission) | Grammar
needs: 75
learn: て-form plus もいいです means "you may". Add か to ask for permission.
- 入ってもいいですか。 | haitte mo ii desu ka. | May I come in?
- 写真を{撮っても/撮る/撮り}いいですか。 | shashin o totte mo ii desu ka. {totte mo/toru/tori} | May I take a photo?
- ここに座ってもいいですか。 | koko ni suwatte mo ii desu ka. | May I sit here?
- はい、いいですよ。 | hai, ii desu yo. | Yes, go ahead.
- すみません、ちょっと。 | sumimasen, chotto. | Sorry, that's a bit difficult.
- 帰ってもいいですよ。 | kaette mo ii desu yo. | You may go home.
- 窓を開けてもいい？ | mado o akete mo ii? | Can I open the window? (casual)
understand: Literally it says "even if I do it, it's good". To say yes, use いいですよ or どうぞ. To say no gently, people say すみません、ちょっと… and leave the rest unsaid.
? How do people often refuse politely? | すみません、ちょっと… | だめだ！ | いいですよ | どうぞ
? What does 使ってもいいですか mean? | May I use it? | Please use it | Do you use it? | You must use it
apply: Ask if you may use something. | このペンを使ってもいいですか。 | kono pen o tsukatte mo ii desu ka. | May I use this pen?

## 79 | N5 | 10 | てはいけません (prohibition) | Grammar
needs: 75
learn: て-form plus はいけません means "you must not".
- ここで泳いではいけません。 | koko de oyoide wa ikemasen. | You must not swim here.
- ここに{入っては/入っても/入って}いけません。 | koko ni haitte wa ikemasen. {haitte wa/haitte mo/haitte} | You must not enter here.
- 授業中に寝てはいけません。 | jugyouchuu ni nete wa ikemasen. | You must not sleep in class.
- たばこを吸ってはいけません。 | tabako o sutte wa ikemasen. | You must not smoke.
- 遅れてはいけません。 | okurete wa ikemasen. | You must not be late.
- 触ってはだめです。 | sawatte wa dame desu. | You mustn't touch it. (softer)
- 走っちゃだめ！ | hashitcha dame! | No running! (casual)
understand: This is firm: signs, rules, parents and teachers use it. To another adult, ないでください (please don't) is usually kinder. In casual speech, ては becomes ちゃ and では becomes じゃ.
? Which is gentler to a stranger? | 撮らないでください | 撮ってはいけません | 撮っちゃだめ | 撮るな
? What is the casual form of 食べてはだめ? | 食べちゃだめ | 食べじゃだめ | 食べてもだめ | 食べないだめ
apply: Write a rule for your home or classroom. | 教室で食べてはいけません。 | kyoushitsu de tabete wa ikemasen. | You must not eat in the classroom.

## 80 | N5 | 15 | Describing your daily routine | Review
review: 61-79
learn: Now combine times, particles, the て-form and the four tenses to describe a whole day.
- 私は毎朝六時に起きて、三十分走ります。 | watashi wa maiasa roku ji ni okite, sanjuppun hashirimasu. | I get up at six every morning and run for thirty minutes.
- それから、シャワーを浴びて、朝ご飯を食べます。 | sorekara, shawaa o abite, asagohan o tabemasu. | After that, I take a shower and eat breakfast.
- 八時に家を出て、電車で会社に行きます。 | hachi ji ni ie o dete, densha de kaisha ni ikimasu. | I leave home at eight and go to work by train.
- 昼休みは十二時から一時までです。 | hiruyasumi wa juu ni ji kara ichiji made desu. | My lunch break is from twelve to one.
- 仕事は五時半に終わります。 | shigoto wa go ji han ni owarimasu. | Work finishes at half past five.
- 家に帰ってから、日本語を勉強します。 | ie ni kaette kara, nihongo o benkyou shimasu. | After I get home, I study Japanese.
- 昨日は疲れていて、勉強しませんでした。 | kinou wa tsukarete ite, benkyou shimasen deshita. | I was tired yesterday, so I didn't study.
- 週末は十時まで寝ます。 | shuumatsu wa juu ji made nemasu. | On weekends I sleep until ten.
understand: Good linking words are まず (first), それから (after that) and 最後に (finally). Mix short and longer sentences so it doesn't sound like a timetable.
? Which word means "after that"? | それから | まず | 最後に | でも
? 家に帰って___、勉強します. What fits? | から | まで | も | を
apply: Describe your day from morning to night in five sentences. | 毎朝七時に起きます。まず、コーヒーを飲みます。九時から五時まで働きます。家に帰って、晩ご飯を作ります。十一時に寝ます。 | maiasa shichiji ni okimasu. mazu, koohii o nomimasu. kuji kara go ji made hatarakimasu. ie ni kaette, bangohan o tsukurimasu. juu ichi ji ni nemasu. | I get up at seven every morning. First I drink coffee. I work from nine to five. I go home and make dinner. I go to bed at eleven.
`;
