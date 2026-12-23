// Phase 3 lessons. To change a lesson, edit the text here. To add one, copy a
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
# 3 | Beginner | Describing the world around you | Adjectives, people and places: enough to talk about whatever is in front of you.

## 41 | N5 | 10 | Basic Japanese adjectives | Adjectives
learn: Japanese has two kinds of adjective: い-adjectives, which end in い, and な-adjectives, which need な before a noun.
- 大きい | ookii | big
- 小さい | chiisai | small
- 新しい | atarashii | new
- 古い | furui | old (things)
- 静か | shizuka | quiet
- 有名 | yuumei | famous
- 大きい家 | ookii ie | a big house
- 静かな町 | shizuka na machi | a quiet town
- この本は面白いです。 | kono hon wa omoshiroi desu. | This book is interesting.
- 日本語は難しいですか。 | nihongo wa muzukashii desu ka. | Is Japanese difficult?
understand: Both kinds go before a noun or before です, just like English. The difference shows up when you connect them to a noun or change their tense, which the next lessons cover. 古い is only for things: for people use 年を取った.
? Which one is a な-adjective? | 静か | 大きい | 古い | 新しい
? How do you say "a quiet town"? | 静かな町 | 静か町 | 静かい町 | 静かの町
apply: Describe the place you are in now. | この部屋は小さいです。 | kono heya wa chiisai desu. | This room is small.

## 42 | N5 | 10 | い-adjectives | Adjectives
needs: 41
learn: い-adjectives connect straight to a noun: 高い山. In a polite sentence, just add です.
- 高い | takai | tall, expensive
- 安い | yasui | cheap
- 暑い | atsui | hot (weather)
- 寒い | samui | cold (weather)
- いい | ii | good
- おいしい | oishii | delicious
- {高い/高いな/高いの}山 | takai yama {takai/takai na/takai no} | a high mountain
- 今日は寒いです。 | kyou wa samui desu. | It's cold today.
- この店は安くておいしいです。 | kono mise wa yasukute oishii desu. | This place is cheap and good.
- いい天気ですね。 | ii tenki desu ne. | Nice weather, isn't it?
understand: The い is the part that changes, so think of it as the adjective's ending. To join two of them, change い to くて: 安くておいしい. いい is irregular and becomes よくて.
? How do you join 安い and おいしい? | 安くておいしい | 安いとおいしい | 安いおいしい | 安なおいしい
? Which is right for "a cheap bag"? | 安いかばん | 安いなかばん | 安いのかばん | 安かばん
apply: Describe a food with two adjectives. | このケーキは甘くておいしいです。 | kono keeki wa amakute oishii desu. | This cake is sweet and delicious.

## 43 | N5 | 10 | な-adjectives | Adjectives
needs: 41
learn: な-adjectives behave like nouns. Add な before a noun and nothing before です.
- きれい | kirei | pretty, clean
- 元気 | genki | healthy, lively
- 便利 | benri | convenient
- 親切 | shinsetsu | kind
- 大切 | taisetsu | important
- 便利{な/い/の}店 | benri na mise {na/i/no} | a convenient shop
- 親切な人 | shinsetsu na hito | a kind person
- この町は便利です。 | kono machi wa benri desu. | This town is convenient.
- 部屋はきれいで静かです。 | heya wa kirei de shizuka desu. | The room is clean and quiet.
- 大切な友達です。 | taisetsu na tomodachi desu. | He's an important friend.
understand: きれい and 嫌い end in い but are な-adjectives, so it's きれいな花, not きれい花. To join a な-adjective to something else, use で: きれいで静か.
? Which is right for "a pretty flower"? | きれいな花 | きれい花 | きれいの花 | きれくて花
? How do you join きれい and 静か? | きれいで静か | きれくて静か | きれいな静か | きれいと静か
apply: Describe a person using a な-adjective. | 田中さんは親切な人です。 | tanaka san wa shinsetsu na hito desu. | Mr. Tanaka is a kind person.

## 44 | N5 | 12 | Negating adjectives | Adjectives
needs: 42, 43
learn: For い-adjectives, change い to くない. For な-adjectives, add じゃない.
- 高くないです。 | takaku nai desu. | It's not expensive.
- 寒くないです。 | samuku nai desu. | It's not cold.
- よくないです。 | yoku nai desu. | It's not good.
- 静かじゃないです。 | shizuka ja nai desu. | It's not quiet.
- 便利じゃありません。 | benri ja arimasen. | It's not convenient.
- この本は{面白くない/面白いじゃない/面白いない}です。 | kono hon wa omoshiroku nai desu. {omoshiroku nai/omoshiroija nai/omoshiroi nai} | This book isn't interesting.
- あまり難しくないです。 | amari muzukashiku nai desu. | It's not very difficult.
- 全然きれいじゃないです。 | zenzen kirei ja nai desu. | It's not clean at all.
understand: Never say 高いじゃない for "not expensive": the い itself has to change. いい becomes よくない. あまり (not very) and 全然 (not at all) go well with negatives.
? What is the negative of いい? | よくない | いくない | いいじゃない | いいない
? What is the negative of 元気です? | 元気じゃないです | 元気くないです | 元くないです | 元気ないです
apply: Say something nearby is not expensive. | このペンは高くないです。 | kono pen wa takaku nai desu. | This pen isn't expensive.

## 45 | N5 | 12 | Past-tense adjectives | Adjectives
needs: 44
learn: For い-adjectives, change い to かった. For な-adjectives, use でした.
- 高かったです。 | takakatta desu. | It was expensive.
- 楽しかったです。 | tanoshikatta desu. | It was fun.
- よかったです。 | yokatta desu. | It was good.
- 静かでした。 | shizuka deshita. | It was quiet.
- 楽しくなかったです。 | tanoshiku nakatta desu. | It wasn't fun.
- 静かじゃなかったです。 | shizuka ja nakatta desu. | It wasn't quiet.
- 昨日は{暑かった/暑いだった/暑いでした}です。 | kinou wa atsukatta desu. {atsukatta/atsui datta/atsui deshita} | It was hot yesterday.
- 旅行はどうでしたか。 | ryokou wa dou deshita ka. | How was the trip?
understand: The tense lives inside the い-adjective, so です stays the same: 暑かったです, never 暑いでした. For the past negative, change ない to なかった: 高くない becomes 高くなかった.
? What is the past of いいです? | よかったです | いかったです | いいでした | よいでした
? What is the past negative of 高い? | 高くなかった | 高いじゃなかった | 高かったない | 高くないでした
apply: Say how your last weekend was. | 週末は楽しかったです。 | shuumatsu wa tanoshikatta desu. | The weekend was fun.

## 46 | N5 | 12 | Describing people | Adjectives
needs: 42
learn: To describe looks, Japanese often says "as for this person, the hair is long": 人は + part が + adjective.
- 背が高いです。 | se ga takai desu. | He's tall.
- 髪が長いです。 | kami ga nagai desu. | She has long hair.
- 目が{大きい/高い/長い}です。 | me ga ookii desu. {ookii/takai/nagai} | She has big eyes.
- 若い人 | wakai hito | a young person
- 眼鏡をかけています。 | megane o kakete imasu. | She wears glasses.
- 優しくて面白い人です。 | yasashikute omoshiroi hito desu. | He's a kind and funny person.
- 母は背が低いです。 | haha wa se ga hikui desu. | My mother is short.
- 頭がいいですね。 | atama ga ii desu ne. | You're smart, aren't you?
understand: Set phrases do a lot here: 背が高い (tall), 背が低い (short), 頭がいい (smart). For clothes and glasses, use the ている form, because the person is in the state of wearing them.
? How do you say someone is short? | 背が低い | 背が小さい | 背が短い | 高くない
? What does 頭がいい mean? | smart | good-looking | big-headed | healthy
apply: Describe a family member with two details. | 兄は背が高くて、髪が短いです。 | ani wa se ga takakute, kami ga mijikai desu. | My older brother is tall and has short hair.

## 47 | N5 | 10 | Describing objects | Adjectives
needs: 42
learn: Use opposites in pairs. They are easier to remember together.
- 重い | omoi | heavy
- 軽い | karui | light (weight)
- 明るい | akarui | bright
- 暗い | kurai | dark
- 長い | nagai | long
- 短い | mijikai | short (length)
- この箱は{重い/若い/寒い}です。 | kono hako wa omoi desu. {omoi/wakai/samui} | This box is heavy.
- 暗い部屋 | kurai heya | a dark room
- 新しくて軽いパソコン | atarashikute karui pasokon | a new, light computer
- どんなかばんですか。 | donna kaban desu ka. | What kind of bag is it?
understand: どんな asks "what kind of?" and is always followed by a noun. When you list several adjectives, keep joining with くて or で, and only the last one gets です.
? What is the opposite of 明るい? | 暗い | 軽い | 長い | 古い
? What does どんな ask? | What kind of | How many | Which one | Whose
apply: Describe your phone or bag. | 私のかばんは黒くて軽いです。 | watashi no kaban wa kurokute karui desu. | My bag is black and light.

## 48 | N5 | 10 | Colors | Vocabulary
learn: Four colors are い-adjectives. The rest are nouns that need の before another noun.
- 赤い | akai | red
- 青い | aoi | blue
- 白い | shiroi | white
- 黒い | kuroi | black
- 緑 | midori | green
- 黄色い | kiiroi | yellow
- 茶色い | chairoi | brown
- 赤{い/の/な}車 | akai kuruma {i/no/na} | a red car
- 緑{の/い/な}かばん | midori no kaban {no/i/na} | a green bag
- 何色が好きですか。 | naniiro ga suki desu ka. | What color do you like?
- 青が好きです。 | ao ga suki desu. | I like blue.
understand: As plain nouns, drop the い: 赤, 青, 白, 黒. 黄色い and 茶色い also have い forms. 青 covers some things English calls green, such as a green traffic light, 青信号.
? How do you say "a green bag"? | 緑のかばん | 緑いかばん | 緑なかばん | 緑かばん
? What color is a 青信号? | green | blue | red | yellow
apply: Say what color something you're wearing is. | 私の靴は白いです。 | watashi no kutsu wa shiroi desu. | My shoes are white.

## 49 | N5 | 10 | Shapes, sizes, and measurements | Vocabulary
needs: 3
learn: Ask about size with どのくらい. Metric units are borrowed from English and French.
- 丸い | marui | round
- 四角い | shikakii | square
- 広い | hiroi | wide, spacious
- 狭い | semai | narrow, cramped
- 太い | futoi | thick
- 細い | hosoi | thin
- 百メートル | hyaku meetoru | 100 meters
- 五キロ | go kiro | five kilos (or kilometers)
- どのくらい大きいですか。 | dono kurai ookii desu ka. | How big is it?
- 部屋は{広い/太い/細い}です。 | heya wa hiroi desu. {hiroi/futoi/hosoi} | The room is spacious.
- 身長は百七十センチです。 | shinchou wa hyaku nanajuu senchi desu. | I'm 170 centimeters tall.
understand: キロ can mean kilometers or kilograms, and the sentence tells you which. 広い and 狭い are for spaces, while 太い and 細い are for long things like lines, ropes and legs.
? Which word describes a small, cramped room? | 狭い | 細い | 短い | 低い
? What can キロ mean? | Kilometers or kilograms | Only kilometers | Only kilograms | Kilobytes only
apply: Say how tall you are. | 身長は百六十五センチです。 | shinchou wa hyaku rokujuu go senchi desu. | I'm 165 centimeters tall.

## 50 | N5 | 12 | Basic family vocabulary | Vocabulary
learn: Japanese has two sets of family words: a plain one for your own family, and a polite one for other people's.
- 父 | chichi | my father
- 母 | haha | my mother
- 兄 | ani | my older brother
- 姉 | ane | my older sister
- 弟 | otouto | my younger brother
- 妹 | imouto | my younger sister
- お父さん | otousan | your / someone's father
- お母さん | okaasan | your / someone's mother
- お兄さん | oniisan | your / someone's older brother
- お姉さん | oneesan | your / someone's older sister
- これは私の{母/お母さん}です。 | kore wa watashi no haha desu. {haha/okaasan} | This is my mother.
understand: Age matters: there is no plain word for "brother" or "sister", only older or younger. At home, people call their own parents お父さん and お母さん, but use 父 and 母 when talking to outsiders.
? You are telling your teacher about your mother. Which word? | 母 | お母さん | ママ | 母さん
? What does 妹 mean? | younger sister | older sister | daughter | aunt
apply: Introduce one family member from a photo. | これは私の妹です。 | kore wa watashi no imouto desu. | This is my younger sister.

## 51 | N5 | 12 | Talking about your family | Vocabulary
needs: 5, 50
learn: Use います for family members, with the people counter: 兄が一人います.
- 何人家族ですか。 | nannin kazoku desu ka. | How many people are in your family?
- 四人家族です。 | yonin kazoku desu. | We're a family of four.
- 兄が一人います。 | ani ga hitori imasu. | I have one older brother.
- 兄弟は{いません/ありません}。 | kyoudai wa imasen. {imasen/arimasen} | I have no siblings.
- 父は会社員です。 | chichi wa kaishain desu. | My father is an office worker.
- 姉は結婚しています。 | ane wa kekkon shite imasu. | My older sister is married.
- 妹は大学生です。 | imouto wa daigakusei desu. | My younger sister is a university student.
- ご家族はお元気ですか。 | gokazoku wa ogenki desu ka. | Is your family well?
understand: Remember います, not あります, because family members are alive. ご家族 is the polite word for someone else's family, and 家族 is your own.
? Which verb do you use for "I have a brother"? | います | あります | です | します
? What does ご家族 mean? | your family (polite) | my family | a large family | relatives
apply: Write two sentences about your family. | 五人家族です。弟が二人います。 | gonin kazoku desu. otouto ga futari imasu. | We're a family of five. I have two younger brothers.

## 52 | N5 | 10 | Occupations and jobs | Vocabulary
learn: Ask with お仕事は何ですか. Many jobs end in 員, 者 or 師.
- 会社員 | kaishain | office worker
- 先生 | sensei | teacher
- 医者 | isha | doctor
- 看護師 | kangoshi | nurse
- 学生 | gakusei | student
- 警察官 | keisatsukan | police officer
- 店員 | tenin | shop clerk
- お仕事は何ですか。 | oshigoto wa nan desu ka. | What do you do for a living?
- 銀行{で/に/を}働いています。 | ginkou de hataraite imasu. {de/ni/o} | I work at a bank.
- 医者になりたいです。 | isha ni naritai desu. | I want to become a doctor.
understand: 先生 is a title of respect, so call yourself 教師 instead. Doctors are also addressed as 先生. To say where you work, use で働いています.
? You are a teacher. What do you call your own job? | 教師 | 先生 | 先生さん | 店員
? Which particle goes in 病院___働いています? | で | に | が | の
apply: Say what you do, or what you want to become. | 私は学生です。エンジニアになりたいです。 | watashi wa gakusei desu. enjinia ni naritai desu. | I'm a student. I want to become an engineer.

## 53 | N5 | 10 | Countries and nationalities | Vocabulary
learn: Add 人 (jin) to a country for the nationality.
- 日本 | nihon | Japan
- 日本人 | nihonjin | Japanese person
- アメリカ | amerika | the United States
- アメリカ人 | amerikajin | American
- 中国 | chuugoku | China
- 韓国 | kankoku | South Korea
- イギリス | igirisu | the United Kingdom
- お国はどちらですか。 | okuni wa dochira desu ka. | What country are you from? (polite)
- 韓国{人/語/国}の友達がいます。 | kankokujin no tomodachi ga imasu. {jin/go/koku} | I have a Korean friend.
- フランスから来ました。 | furansu kara kimashita. | I'm from France.
understand: Here 人 is read jin, not nin or hito. Most country names are in katakana, except Japan and some of its neighbors, which use kanji. To say where you're from, 〜から来ました sounds more natural than stating your nationality.
? How is 人 read in 日本人? | jin | nin | hito | ri
? Which country is イギリス? | the United Kingdom | Israel | Italy | Greece
apply: Say where you are from. | アメリカから来ました。 | amerika kara kimashita. | I'm from America.

## 54 | N5 | 10 | Languages and speaking abilities | Vocabulary
needs: 53
learn: Add 語 (go) to a country for its language. English is the exception: 英語.
- 日本語 | nihongo | Japanese (language)
- 英語 | eigo | English
- 中国語 | chuugoku go | Chinese
- スペイン語 | supein go | Spanish
- 日本語が{わかります/飲みます/あります}。 | nihongo ga wakarimasu. {wakarimasu/nomimasu/arimasu} | I understand Japanese.
- 英語を話します。 | eigo o hanashimasu. | I speak English.
- 日本語が少しできます。 | nihongo ga sukoshi dekimasu. | I can speak a little Japanese.
- 何語を話しますか。 | nanigo o hanashimasu ka. | What languages do you speak?
- 英語が上手ですね。 | eigo ga jouzu desu ne. | Your English is good.
understand: わかります and できます take が, but 話します takes を. If someone praises your Japanese, the usual reply is まだまだです, "I still have a long way to go".
? How do you say "Spanish" (the language)? | スペイン語 | スペイン人 | スペイン国 | スペインの
? How do people usually reply to 日本語が上手ですね? | まだまだです | はい、上手です | ごめんなさい | そうですか、さようなら
apply: Say which languages you speak and how well. | 英語を話します。日本語も少しできます。 | eigo o hanashimasu. nihongo mo sukoshi dekimasu. | I speak English. I can also speak a little Japanese.

## 55 | N5 | 10 | School and university vocabulary | Vocabulary
learn: School words are built from 学 (study) and 校 (school).
- 学校 | gakkou | school
- 小学校 | shougakkou | elementary school
- 中学校 | chuugakkou | junior high school
- 高校 | koukou | high school
- 大学 | daigaku | university
- 教室 | kyoushitsu | classroom
- 授業 | jugyou | class, lesson
- 宿題 | shukudai | homework
- 試験 | shiken | exam
- 大学で経済を{勉強しています/食べています/会っています}。 | daigaku de keizai o benkyou shite imasu. {benkyou shite imasu/tabete imasu/atte imasu} | I'm studying economics at university.
- 何年生ですか。 | nannensei desu ka. | What year are you in?
understand: Add 生 to a school to get its students: 大学生, 高校生. Your year is number plus 年生, so 二年生 is a second-year student. The Japanese school year starts in April.
? What is a 高校生? | A high school student | A tall student | A teacher | A university
? When does the Japanese school year begin? | April | September | January | August
apply: Say what you study, or studied. | 高校で日本語を勉強しました。 | koukou de nihongo o benkyou shimashita. | I studied Japanese in high school.

## 56 | N5 | 10 | Basic locations and places | Vocabulary
learn: These are the places you will ask about most.
- 駅 | eki | station
- 病院 | byouin | hospital
- 銀行 | ginkou | bank
- 郵便局 | yuubinkyoku | post office
- 図書館 | toshokan | library
- 公園 | kouen | park
- 空港 | kuukou | airport
- 本屋 | honya | bookstore
- この近くに{銀行/授業/弟}はありますか。 | kono chikaku ni ginkou wa arimasu ka. {ginkou/jugyou/otouto} | Is there a bank near here?
- 病院は駅の隣です。 | byouin wa eki no tonari desu. | The hospital is next to the station.
understand: Add 屋 to a product for the shop that sells it: 本屋 (books), パン屋 (bread), 花屋 (flowers). Careful with 病院 (byouin, hospital) and 美容院 (biyouin, hair salon).
? What does 花屋 sell? | flowers | fish | books | bread
? What is 病院? | A hospital | A hair salon | A pharmacy | A hotel
apply: Say what is near your home. | 家の近くに公園があります。 | ie no chikaku ni kouen ga arimasu. | There is a park near my home.

## 57 | N5 | 10 | Expressing existence with ある | Grammar
needs: 23, 29
learn: ある (polite あります) says that something not alive exists. Pattern: place に thing が あります.
- 机の上に本が{あります/います}。 | tsukue no ue ni hon ga arimasu. {arimasu/imasu} | There is a book on the desk.
- 駅の前に銀行があります。 | eki no mae ni ginkou ga arimasu. | There's a bank in front of the station.
- 時間がありますか。 | jikan ga arimasu ka. | Do you have time?
- お金がありません。 | okane ga arimasen. | I have no money.
- 明日、試験があります。 | ashita, shiken ga arimasu. | There's an exam tomorrow.
- 質問があります。 | shitsumon ga arimasu. | I have a question.
- かばんの中に何がありますか。 | kaban no naka ni nani ga arimasu ka. | What is in the bag?
understand: ある covers "there is" and "I have". It also works for events, like an exam or a party, and for plants. Its negative is irregular: the plain form is ない, not あらない.
? Which one takes あります? | a party | a dog | a teacher | a fish in a tank
? What is the plain negative of ある? | ない | あらない | いない | あるない
apply: Say what is on your desk. | 机の上にパソコンがあります。 | tsukue no ue ni pasokon ga arimasu. | There is a computer on my desk.

## 58 | N5 | 10 | Expressing existence with いる | Grammar
needs: 57
learn: いる (polite います) says that a living thing that can move exists: people and animals.
- 公園に子供が{います/あります}。 | kouen ni kodomo ga imasu. {imasu/arimasu} | There are children in the park.
- 猫が二匹います。 | neko ga nihiki imasu. | There are two cats.
- 友達がたくさんいます。 | tomodachi ga takusan imasu. | I have a lot of friends.
- 誰かいますか。 | dare ka imasu ka. | Is anyone there?
- 誰もいません。 | dare mo imasen. | Nobody is here.
- 今、どこにいますか。 | ima, doko ni imasu ka. | Where are you now?
- 父は家にいます。 | chichi wa ie ni imasu. | My father is at home.
understand: To say where someone is, make them the topic: 父は家にいます. To announce that someone exists, use が: 子供がいます. The question どこにいますか asks where a person is right now.
? Which one takes います? | a bird | a flower | a car | a meeting
? How do you say "Nobody is here"? | 誰もいません | 誰がいません | 誰もありません | 誰かいます
apply: Say who is at home right now. | 母と弟が家にいます。 | haha to otouto ga ie ni imasu. | My mother and younger brother are at home.

## 59 | N5 | 10 | ある vs. いる | Grammar
needs: 57, 58
learn: Ask one question: can it move by itself? If yes, use いる. If not, use ある.
- 木が{あります/います}。 | ki ga arimasu. {arimasu/imasu} | There is a tree.
- 魚が{います/あります}。 | sakana ga imasu. {imasu/arimasu} | There is a fish. (swimming)
- バスがあります。 | basu ga arimasu. | There's a bus service.
- 犬がいます。 | inu ga imasu. | There's a dog.
- 先生は教室にいます。 | sensei wa kyoushitsu ni imasu. | The teacher is in the classroom.
- 傘は部屋にあります。 | kasa wa heya ni arimasu. | The umbrella is in the room.
- 兄はいますが、車はありません。 | ani wa imasu ga, kuruma wa arimasen. | I have an older brother, but I don't have a car.
understand: Plants are alive but don't move, so they take ある. A fish in the sea takes いる, but fish at the shop takes ある. Robots and taxis with a driver can go either way, so don't worry about the edges.
? Flowers in a garden: which verb? | あります | います | Both are equally right | Neither
? Fish for sale at a market: which verb? | あります | います | します | です
apply: Say one thing you have and one person or animal you have. | 車があります。猫もいます。 | kuruma ga arimasu. neko mo imasu. | I have a car. I also have a cat.

## 60 | N5 | 15 | Describing your surroundings | Vocabulary
needs: 59
learn: Position words are nouns, joined with の: 机の上, the top of the desk.
- 上 | ue | on, above
- 下 | shita | under, below
- 前 | mae | in front
- 後ろ | ushiro | behind
- 中 | naka | inside
- 隣 | tonari | next to
- 猫は椅子の{下/色/前に}にいます。 | neko wa isu no shita ni imasu. {shita/iro/mae ni} | The cat is under the chair.
- 窓の近くに大きい机があります。 | mado no chikaku ni ookii tsukue ga arimasu. | There is a big desk near the window.
- 右に本棚、左にベッドがあります。 | migi ni hondana, hidari ni beddo ga arimasu. | There's a bookcase on the right and a bed on the left.
- 部屋は明るくて静かです。 | heya wa akarukute shizuka desu. | The room is bright and quiet.
understand: Say the landmark first, then the position: 駅の前, never 前の駅. 隣 is for similar things side by side, such as two buildings, and 横 is for anything beside anything.
? How do you say "in front of the station"? | 駅の前 | 前の駅 | 駅前の | 前に駅
? Which sentence means "The book is in the bag"? | 本はかばんの中にあります。 | 本はかばんの上にあります。 | かばんは本の中にあります。 | 本はかばんの中にいます。
apply: Describe your room in three sentences. | 私の部屋は小さいです。机の上に本があります。窓の隣にベッドがあります。 | watashi no heya wa chiisai desu. tsukue no ue ni hon ga arimasu. mado no tonari ni beddo ga arimasu. | My room is small. There are books on the desk. There is a bed next to the window.
`;
