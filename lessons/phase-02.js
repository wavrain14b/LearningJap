// Phase 2 lessons. To change a lesson, edit the text here. To add one, copy a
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
# 2 | Beginner | Your first Japanese sentences | Now you move from memorizing words to building sentences. Particles do most of the work.

## 21 | N5 | 12 | Japanese sentence structure (Subject–Object–Verb) | Grammar
learn: English says "I eat sushi". Japanese says "I sushi eat". The verb always comes last.
- 私は寿司を食べます。 | watashi wa sushi o tabemasu. | I eat sushi.
- 田中さんは本を読みます。 | tanaka san wa hon o yomimasu. | Mr. Tanaka reads books.
- 母はお茶を飲みます。 | haha wa ocha o nomimasu. | My mother drinks tea.
- 私は学校に行きます。 | watashi wa gakkou ni ikimasu. | I go to school.
- 友達は音楽を聞きます。 | tomodachi wa ongaku o kikimasu. | My friend listens to music.
- 水を飲みます。 | mizu o nomimasu. | I drink water.
- 毎日日本語を勉強します。 | mainichi nihongo o benkyou shimasu. | I study Japanese every day.
understand: Small words called particles mark each part's job, so the order before the verb is flexible. What never moves is the verb at the end. You can also drop anything that is obvious, which is why "I" is so often missing.
? Where does the verb go? | At the end | Right after the subject | At the beginning | Anywhere
? What tells you the job of each word? | Particles | Word order | Capital letters | Spaces
apply: Write "I drink coffee" in Japanese order. | 私はコーヒーを飲みます。 | watashi wa koohii o nomimasu. | I drink coffee.

## 22 | N5 | 12 | The particle は | Particles
learn: は marks the topic, what the sentence is about. As a particle it is written は but said "wa".
- 私{は/を/に}学生です。 | watashi wa gakusei desu. {wa/o/ni} | I am a student.
- 今日{は/の/で}月曜日です。 | kyou wa getsuyoubi desu. {wa/no/de} | Today is Monday.
- これ{は/を/へ}水です。 | kore wa mizu desu. {wa/o/e} | This is water.
- 田中さんは先生です。 | tanaka san wa sensei desu. | Mr. Tanaka is a teacher.
- 日本は楽しいです。 | nihon wa tanoshii desu. | Japan is fun.
- 明日は休みです。 | ashita wa yasumi desu. | Tomorrow is a day off.
- 猫は魚が好きです。 | neko wa sakana ga suki desu. | Cats like fish.
understand: Think of は as "as for". 今日は月曜日です is "as for today, it's Monday". The topic is something both people already know about, and everything after it is the news.
? How is the particle は pronounced? | wa | ha | ba | o
? What does は mark? | The topic | The object | The place | A question
apply: Introduce yourself with は. | 私はマイクです。 | watashi wa maiku desu. | I am Mike.

## 23 | N5 | 12 | The particle が | Particles
learn: が marks the subject, the one that does or is something. It points at new or important information.
- 雨{が/を/に}降っています。 | ame ga futte imasu. {ga/o/ni} | It's raining.
- 猫{が/で/を}います。 | neko ga imasu. {ga/de/o} | There is a cat.
- 誰が来ますか。 | dare ga kimasu ka. | Who is coming?
- 田中さんが来ます。 | tanaka san ga kimasu. | Mr. Tanaka is coming. (answering "who?")
- お金がありません。 | okane ga arimasen. | I have no money.
- 私は犬が好きです。 | watashi wa inu ga suki desu. | I like dogs.
- 日本語がわかります。 | nihongo ga wakarimasu. | I understand Japanese.
understand: Question words like 誰 and 何 take が, never は, because they ask for new information. Several common words also need が where English has an object: 好き (like), わかる (understand), ほしい (want) and ある or いる (exist).
? Which particle follows 誰 when it is the subject? | が | は | を | で
? What do 好き and わかる take? | が | を | へ | と
apply: Say that you like something. | 私は音楽が好きです。 | watashi wa ongaku ga suki desu. | I like music.

## 24 | N5 | 15 | は vs. が | Particles
needs: 23
learn: Use は when the topic is already known and the news comes after it. Use が when the news is the subject itself.
- 私は田中です。 | watashi wa tanaka desu. | I am Tanaka.
- 私が田中です。 | watashi ga tanaka desu. | I'm the one who is Tanaka.
- 誰{が/は}先生ですか。 | dare ga sensei desu ka. {ga/wa} | Which person is the teacher?
- 象は鼻が長いです。 | zou wa hana ga nagai desu. | Elephants have long trunks.
- 猫がいます。猫は白いです。 | neko ga imasu. neko wa shiroi desu. | There is a cat. The cat is white.
- 肉は食べますが、魚は食べません。 | niku wa tabemasu ga, sakana wa tabemasen. | I eat meat, but I don't eat fish.
- 空が青いですね。 | sora ga aoi desu ne. | The sky is blue, isn't it?
understand: Compare it to "a" and "the". The first mention, "there is a cat", takes が, and the next, "the cat is white", takes は. は can also contrast two things, as in "meat, yes, but fish, no". When は and が appear together, は sets the big topic and が the detail.
? Someone asks 誰が田中さんですか. Which answer fits? | 私が田中です。 | 私は田中です。 | 私を田中です。 | 私の田中です。
? You mention a cat for the first time. Which particle? | が | は | を | へ
apply: Describe a person or animal with は and が together. | 姉は髪が長いです。 | ane wa kami ga nagai desu. | My older sister has long hair.

## 25 | N5 | 12 | The particle の (possession and relationships) | Particles
learn: の connects two nouns. The first one owns or describes the second, like 's in English.
- 私{の/は/が}本 | watashi no hon {no/wa/ga} | my book
- 田中さんの車 | tanaka san no kuruma | Mr. Tanaka's car
- 日本語{の/を/に}先生 | nihongo no sensei {no/o/ni} | a Japanese teacher
- 日本の食べ物 | nihon no tabemono | Japanese food
- 友達の名前 | tomodachi no namae | my friend's name
- 学校の前 | gakkou no mae | in front of the school
- これは誰のですか。 | kore wa dare no desu ka. | Whose is this?
- それは私のです。 | sore wa watashi no desu. | That is mine.
understand: The main noun always comes last: 日本語の先生 is a teacher, not a language. You can drop the last noun when it is clear, so 私の by itself means "mine".
? In 車の鍵, what is the main thing? | A key | A car | A driver | A road
? What does 私の mean alone? | mine | me | I am | to me
apply: Name something that belongs to a friend. | これは友達の傘です。 | kore wa tomodachi no kasa desu. | This is my friend's umbrella.

## 26 | N5 | 10 | The particle も (also / too) | Particles
learn: も means "also" or "too". It takes the place of は, が or を.
- 私{も/を/で}学生です。 | watashi mo gakusei desu. {mo/o/de} | I am a student too.
- これも本です。 | kore mo hon desu. | This is a book too.
- 猫も好きです。 | neko mo suki desu. | I like cats too.
- 水も飲みます。 | mizu mo nomimasu. | I drink water too.
- 明日も来ます。 | ashita mo kimasu. | I'm coming tomorrow too.
- 父も母も先生です。 | chichi mo haha mo sensei desu. | Both my father and my mother are teachers.
- 何も食べません。 | nani mo tabemasen. | I don't eat anything.
understand: Put も right after the thing that is "also". 私も寿司を食べます means I do too, while 私は寿司も食べます means sushi too. Two も in a row mean "both". With a question word and a negative verb, も means "nothing" or "nobody".
? What happens to は when you add も? | も replaces it | They go side by side | は moves to the end | Nothing changes
? What does 何も食べません mean? | I don't eat anything | I eat everything | What do you eat? | I eat too
apply: Your friend is tired. Say you are too. | 私も疲れました。 | watashi mo tsukaremashita. | I'm tired too.

## 27 | N5 | 10 | The particle か (asking questions) | Particles
learn: Add か to the end of a sentence and it becomes a question. Nothing else moves.
- 学生です{か/が/の}。 | gakusei desu ka. {ka/ga/no} | Are you a student?
- これは何ですか。 | kore wa nan desu ka. | What is this?
- 日本人ですか。 | nihonjin desu ka. | Are you Japanese?
- どこに行きますか。 | doko ni ikimasu ka. | Where are you going?
- コーヒーを飲みますか。 | koohii o nomimasu ka. | Do you drink coffee?
- 時間がありますか。 | jikan ga arimasu ka. | Do you have time?
- コーヒーか紅茶を飲みます。 | koohii ka koucha o nomimasu. | I'll drink coffee or tea.
understand: In writing, a question ending in か normally takes a full stop, not a question mark. Friends usually drop か and just raise their voice: 食べる？ Between two nouns, か means "or".
? How do you turn これは水です into a question? | Add か at the end | Move です to the front | Add の at the start | Change は to が
? What does か mean between two nouns? | or | and | of | also
apply: Ask someone if they are a teacher. | 先生ですか。 | sensei desu ka. | Are you a teacher?

## 28 | N5 | 12 | The particle を (direct objects) | Particles
learn: を marks the thing the action is done to. It is said "o".
- パン{を/が/に}食べます。 | pan o tabemasu. {o/ga/ni} | I eat bread.
- テレビを見ます。 | terebi o mimasu. | I watch TV.
- 手紙{を/で/と}書きます。 | tegami o kakimasu. {o/de/to} | I write a letter.
- 日本語を勉強します。 | nihongo o benkyou shimasu. | I study Japanese.
- 本を買いました。 | hon o kaimashita. | I bought a book.
- 何を飲みますか。 | nani o nomimasu ka. | What will you drink?
- 公園を歩きます。 | kouen o arukimasu. | I walk through the park.
understand: Ask "verb what?" and the answer takes を: eat what, watch what, buy what. It is also used for a place you move through or leave, as in 公園を歩きます. With 好き and わかる, remember to use が instead.
? How is を pronounced? | o | wo with a strong w | e | wa
? Which sentence needs を? | I read a newspaper | I am a student | I like cats | I go to Tokyo
apply: Say something you eat for breakfast. | 朝、パンを食べます。 | asa, pan o tabemasu. | I eat bread in the morning.

## 29 | N5 | 12 | The particle に (destination, time, and location) | Particles
learn: に marks a point: where you are going, when something happens, or where something is.
- 学校{に/を/が}行きます。 | gakkou ni ikimasu. {ni/o/ga} | I go to school.
- 七時{に/で/を}起きます。 | shichiji ni okimasu. {ni/de/o} | I get up at seven.
- 猫は部屋{に/を/へ}います。 | neko wa heya ni imasu. {ni/o/e} | The cat is in the room.
- 日曜日に会いましょう。 | nichiyoubi ni aimashou. | Let's meet on Sunday.
- 友達に電話します。 | tomodachi ni denwa shimasu. | I'll call my friend.
- 東京に住んでいます。 | toukyou ni sunde imasu. | I live in Tokyo.
- 毎日勉強します。 | mainichi benkyou shimasu. | I study every day. (no に)
understand: Use に with clock times, dates and days. Skip it with words like 今日, 明日, 毎日 and 来週, because they depend on when you say them. に also marks who receives something: 母に花をあげます.
? Which one does not need に? | 明日 | 七時 | 五月三日 | 日曜日
? What do に's uses have in common? | They mark a point | They mark the topic | They ask a question | They mean "and"
apply: Say what time you go to bed. | 十一時に寝ます。 | juu ichi ji ni nemasu. | I go to bed at eleven.

## 30 | N5 | 12 | The particle で (where an action happens) | Particles
learn: で marks where an action takes place, or the tool you use to do it.
- 図書館{で/に/を}勉強します。 | toshokan de benkyou shimasu. {de/ni/o} | I study at the library.
- レストランで食べます。 | resutoran de tabemasu. | I eat at a restaurant.
- バス{で/を/が}行きます。 | basu de ikimasu. {de/o/ga} | I go by bus.
- 箸で食べます。 | hashi de tabemasu. | I eat with chopsticks.
- 日本語で話しましょう。 | nihongo de hanashimashou. | Let's talk in Japanese.
- 公園で遊びます。 | kouen de asobimasu. | I play in the park.
- 一人で行きました。 | hitori de ikimashita. | I went by myself.
understand: に is for being somewhere and で is for doing something there. 部屋にいます: I am in the room. 部屋で勉強します: I study in the room. Going on foot is the exception, with no で: 歩いて行きます.
? Which particle: 学校___勉強します? | で | に | を | の
? What else can で mark? | The tool or method | The owner | The topic | A question
apply: Say where you study. | 家で勉強します。 | ie de benkyou shimasu. | I study at home.

## 31 | N5 | 10 | The particle と (and / with) | Particles
learn: と joins nouns like "and". After a person, it means "together with".
- パン{と/を/で}卵 | pan to tamago {to/o/de} | bread and eggs
- 犬と猫が好きです。 | inu to neko ga suki desu. | I like dogs and cats.
- 友達{と/を/の}行きます。 | tomodachi to ikimasu. {to/o/no} | I'm going with a friend.
- 家族と住んでいます。 | kazoku to sunde imasu. | I live with my family.
- 誰と食べましたか。 | dare to tabemashita ka. | Who did you eat with?
- 母と話しました。 | haha to hanashimashita. | I talked with my mother.
- りんごやバナナを買いました。 | ringo ya banana o kaimashita. | I bought apples, bananas and so on.
understand: と only joins nouns. You can't use it to join two sentences or verbs. It also gives a complete list, while や gives examples: りんごやバナナ hints that there was more.
? What can と join? | Nouns | Verbs | Whole sentences | Adjectives
? What does や suggest? | The list isn't complete | The list is complete | Only one thing | A question
apply: Say who you live with, or who you eat with. | 友達と昼ご飯を食べます。 | tomodachi to hirugohan o tabemasu. | I eat lunch with my friends.

## 32 | N5 | 8 | The particle へ (direction) | Particles
needs: 29
learn: へ marks the direction you are heading. As a particle it is said "e".
- 日本{へ/を/が}行きます。 | nihon e ikimasu. {e/o/ga} | I'm going to Japan.
- 家へ帰ります。 | ie e kaerimasu. | I go home.
- どこへ行きますか。 | doko e ikimasu ka. | Where are you going?
- 右へ曲がってください。 | migi e magatte kudasai. | Please turn right.
- 京都へようこそ。 | kyouto e you koso. | Welcome to Kyoto.
- 友達への手紙 | tomodachi e no tegami | a letter to a friend
- 来週、大阪へ行きます。 | raishuu, oosaka e ikimasu. | I'm going to Osaka next week.
understand: With movement verbs, へ and に are both correct. に stresses arriving and へ stresses heading that way. Only に works for times and for where something is, so if in doubt, に is safer. へ can be followed by の, and に can't.
? How is the particle へ pronounced? | e | he | be | ni
? Which one can only be に, not へ? | 七時___起きます | 東京___行きます | 家___帰ります | 学校___来ます
apply: Say where you want to go next. | 来年、日本へ行きます。 | rainen, nihon e ikimasu. | I'm going to Japan next year.

## 33 | N5 | 10 | The particle から and まで (from / until) | Particles
learn: から is "from" and まで is "until" or "as far as". They work for both time and place.
- 九時{から/まで/を}始まります。 | kuji kara hajimarimasu. {kara/made/o} | It starts at nine.
- 五時{まで/から/を}働きます。 | go ji made hatarakimasu. {made/kara/o} | I work until five.
- 月曜日から金曜日まで | getsuyoubi kara kinyoubi made | from Monday to Friday
- 東京から大阪まで | toukyou kara oosaka made | from Tokyo to Osaka
- アメリカから来ました。 | amerika kara kimashita. | I'm from America.
- 駅まで歩きます。 | eki made arukimasu. | I walk to the station.
- 何時までですか。 | nanji made desu ka. | Until what time is it?
understand: You can use either one alone or both together. Be careful with まで and までに: 五時まで means the whole time until five, and 五時までに means by five, a deadline.
? What does 五時までに mean? | By five o'clock | Until five o'clock | From five o'clock | After five o'clock
? Which phrase means "from Tokyo to Osaka"? | 東京から大阪まで | 東京まで大阪から | 東京に大阪で | 東京と大阪
apply: Say when you work or study, from and until. | 九時から三時まで勉強します。 | kuji kara san ji made benkyou shimasu. | I study from nine to three.

## 34 | N5 | 10 | Basic sentence negation | Grammar
learn: To say something isn't so, change です to じゃありません. For verbs, change ます to ません.
- 学生じゃありません。 | gakusei ja arimasen. | I'm not a student.
- これは水じゃありません。 | kore wa mizu ja arimasen. | This isn't water.
- 肉を{食べません/食べます/食べますか}。 | niku o tabemasen. {tabemasen/tabemasu/tabemasu ka} | I don't eat meat.
- 今日は行きません。 | kyou wa ikimasen. | I'm not going today.
- 時間がありません。 | jikan ga arimasen. | I don't have time.
- わかりません。 | wakarimasen. | I don't understand.
- 日曜日じゃありません。 | nichiyoubi ja arimasen. | It isn't Sunday.
- 田中さんじゃないです。 | tanaka san ja nai desu. | It isn't Mr. Tanaka. (relaxed)
understand: There are several polite versions of "is not". ではありません is formal, じゃありません is normal and じゃないです is relaxed. They all mean the same thing.
? What is the negative of 飲みます? | 飲みません | 飲みじゃありません | 飲みます | 飲みました
? Which is the most formal? | ではありません | じゃありません | じゃないです | じゃない
apply: Say one thing you don't eat or drink. | お酒を飲みません。 | osake o nomimasen. | I don't drink alcohol.

## 35 | N5 | 12 | Asking and answering simple questions | Grammar
needs: 27
learn: Question words stay where the answer would go. You swap the question word for your answer.
- 何 | nan / nani | what
- 誰 | dare | who
- どこ | doko | where
- いつ | itsu | when
- どうして | dou shite | why
- これは何ですか。本です。 | kore wa nan desu ka. hon desu. | What is this? It's a book.
- {どこ/いつ/誰}に行きますか。学校に行きます。 | doko ni ikimasu ka. gakkou ni ikimasu. {doko/itsu/dare} | Where are you going? I'm going to school.
- 誰ですか。友達です。 | dare desu ka. tomodachi desu. | Who is it? It's a friend.
- 学生ですか。はい、そうです。 | gakusei desu ka. hai, sou desu. | Are you a student? Yes, I am.
- 日本人ですか。いいえ、違います。 | nihonjin desu ka. iie, chigaimasu. | Are you Japanese? No, I'm not.
understand: Japanese answers are often short: just the new word plus です. はい、そうです and いいえ、違います work for any "is it...?" question. For verbs, repeat the verb: 食べますか — はい、食べます.
? Answer 行きますか with "yes". | はい、行きます。 | はい、です。 | はい、そうです。 | はい、行きません。
? Where does a question word go? | Where the answer would go | Always first | Always last | After か
apply: Ask someone where they live, then answer it yourself. | どこに住んでいますか。東京に住んでいます。 | doko ni sunde imasu ka. toukyou ni sunde imasu. | Where do you live? I live in Tokyo.

## 36 | N5 | 10 | Demonstratives: これ、それ、あれ | Grammar
learn: These stand in for a thing. これ is near me, それ is near you, and あれ is far from both of us.
- これ | kore | this one (near me)
- それ | sore | that one (near you)
- あれ | are | that one over there
- どれ | dore | which one
- {これ/それ/あれ}は私の本です。 | kore wa watashi no hon desu. {kore/sore/are} | This is my book.
- それは何ですか。 | sore wa nan desu ka. | What is that? (near you)
- あれは富士山です。 | are wa fujisan desu. | That over there is Mount Fuji.
- どれが好きですか。 | dore ga suki desu ka. | Which one do you like?
understand: The こ・そ・あ・ど pattern runs through many words: こ is here by me, そ is by you, あ is away from us both and ど is a question. それ is also used for something the other person just mentioned.
? The thing is in your friend's hand. Which word? | それ | これ | あれ | どれ
? What does ど always signal? | A question | Distance | Politeness | Something near
apply: Point at something near you and say what it is. | これは私の携帯です。 | kore wa watashi no keitai desu. | This is my phone.

## 37 | N5 | 10 | この、その、あの | Grammar
needs: 36
learn: この, その and あの also mean "this" and "that", but they must be followed by a noun.
- この本 | kono hon | this book
- その傘 | sono kasa | that umbrella (near you)
- あの人 | ano hito | that person over there
- どの電車 | dono densha | which train
- {この/これ/ここ}車は高いです。 | kono kuruma wa takai desu. {kono/kore/koko} | This car is expensive.
- その時計はいくらですか。 | sono tokei wa ikura desu ka. | How much is that watch? (near you)
- あの建物は何ですか。 | ano tatemono wa nan desu ka. | What is that building over there?
- どの人が先生ですか。 | dono hito ga sensei desu ka. | Which person is the teacher?
understand: これ works alone and この needs a noun: これは高いです but この本は高いです. これ本 is always wrong.
? Which one is correct? | この猫はかわいいです。 | これ猫はかわいいです。 | ここ猫はかわいいです。 | この、かわいいです。
? What must follow その? | A noun | A verb | は | か
apply: Compliment something nearby, using この or その. | そのかばんはいいですね。 | sono kaban wa ii desu ne. | That's a nice bag.

## 38 | N5 | 10 | ここ、そこ、あそこ (locations) | Grammar
needs: 36
learn: Same pattern, now for places: ここ is here, そこ is there by you, あそこ is over there and どこ is where.
- ここ | koko | here
- そこ | soko | there (near you)
- あそこ | asoko | over there
- どこ | doko | where
- トイレは{どこ/これ/だれ}ですか。 | toire wa doko desu ka. {doko/kore/dare} | Where is the restroom?
- 駅はあそこです。 | eki wa asoko desu. | The station is over there.
- ここは図書館です。 | koko wa toshokan desu. | This place is a library.
- そこに座ってください。 | soko ni suwatte kudasai. | Please sit there.
- 出口はこちらです。 | deguchi wa kochira desu. | The exit is this way. (polite)
understand: Notice the extra あ in あそこ. In shops and hotels you will hear the polite set instead: こちら, そちら, あちら and どちら.
? What is the polite version of どこ? | どちら | どれ | どの | どなた
? How do you say "over there"? | あそこ | あこ | あれ | あの
apply: Ask where the station is. | 駅はどこですか。 | eki wa doko desu ka. | Where is the station?

## 39 | N5 | 12 | です and じゃありません | Grammar
needs: 34
learn: です finishes a polite sentence and means "is", "am" or "are". It has four basic forms.
- 学生です。 | gakusei desu. | I am a student.
- 学生じゃありません。 | gakusei ja arimasen. | I am not a student.
- 学生でした。 | gakusei deshita. | I was a student.
- 学生じゃありませんでした。 | gakusei ja arimasen deshita. | I was not a student.
- 昨日は雨{でした/です/じゃありません}。 | kinou wa ame deshita. {deshita/desu/ja arimasen} | It was rainy yesterday.
- 静かです。 | shizuka desu. | It is quiet.
- 静かでした。 | shizuka deshita. | It was quiet.
- 休みじゃありませんでした。 | yasumi ja arimasen deshita. | It wasn't a day off.
understand: です never changes for I, you or they. With friends, です becomes だ or simply disappears: 学生だ. The う in です is almost silent, so it sounds like "dess".
? What is the past of です? | でした | ですた | じゃありません | だします
? What is the casual form of です? | だ | ます | か | の
apply: Say what you were like, or what you did, as a child. | 私は静かな子供でした。 | watashi wa shizuka na kodomo deshita. | I was a quiet child.

## 40 | N5 | 15 | Building your first complete conversations | Conversation
review: 21-39
learn: Put it all together. Here is a full first meeting, one line at a time.
- はじめまして。私はマイクです。 | hajimemashite. watashi wa maiku desu. | Nice to meet you. I'm Mike.
- 田中です。どうぞよろしくお願いします。 | tanaka desu. douzo yoroshiku onegai shimasu. | I'm Tanaka. Pleased to meet you.
- マイクさんは学生ですか。 | maiku san wa gakusei desu ka. | Are you a student, Mike?
- いいえ、学生じゃありません。会社員です。 | iie, gakusei ja arimasen. kaishain desu. | No, I'm not a student. I'm an office worker.
- どこから来ましたか。 | doko kara kimashita ka. | Where are you from?
- アメリカから来ました。 | amerika kara kimashita. | I'm from America.
- 日本の食べ物は好きですか。 | nihon no tabemono wa suki desu ka. | Do you like Japanese food?
- はい、寿司が好きです。 | hai, sushi ga suki desu. | Yes, I like sushi.
understand: Never add さん to your own name. Use the other person's name plus さん instead of あなた, which can sound cold. The practice below mixes questions from lessons 21 to 39.
? What do you call Mr. Tanaka to his face? | 田中さん | あなた | 田中 | 私
? Which should you never do? | Add さん to your own name | Add さん to a friend's name | Use です | Ask a question with か
apply: Write your own three-line introduction: name, country and something you like. | はじめまして。サラです。カナダから来ました。音楽が好きです。 | hajimemashite. sara desu. kanada kara kimashita. ongaku ga suki desu. | Nice to meet you. I'm Sarah. I'm from Canada. I like music.
`;
