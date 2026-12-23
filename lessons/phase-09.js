// Phase 9 lessons. To change a lesson, edit the text here. To add one, copy a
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
# 9 | Upper intermediate | Advanced grammar and comprehension | The focus shifts to how Japanese is really used when things get complicated.

## 161 | N4 | 12 | Passive form | Verbs
needs: 62
learn: The passive says something is done to someone. Ru-verbs: る becomes られる. U-verbs: the last "u" becomes "a" plus れる.
- 食べられる | taberareru | be eaten
- 読まれる | yomareru | be read
- 書かれる | kakareru | be written
- 言われる | iwareru | be told, be said
- される | sareru | be done
- 先生に{褒められました/褒めました/褒めさせました}。 | sensei ni homeraremashita. {homeraremashita/homemashita/home sasemashita} | I was praised by the teacher.
- この本は多くの人に読まれています。 | kono hon wa ooku no hito ni yomarete imasu. | This book is read by many people.
- この寺は千年前に建てられました。 | kono tera wa sen nen mae ni tateraremashita. | This temple was built 1,000 years ago.
understand: The one who does it takes に. For things made or discovered by someone, によって is common: この曲はモーツァルトによって作られた. For ru-verbs, the passive looks just like the potential, so check the particles.
? What is the passive of 書く? | 書かれる | 書ける | 書かせる | 書きれる
? Which particle marks who did it? | に | を | が | で
apply: Say something a teacher or parent told you. | 母に早く寝なさいと言われました。 | haha ni hayaku ne nasai to iwaremashita. | I was told by my mother to go to bed early.

## 162 | N3 | 12 | Understanding passive sentences | Verbs
needs: 161
learn: Japanese also has a "suffering" passive: something happened, and it bothered you, even if it wasn't done to you directly.
- 雨に降られました。 | ame ni furaremashita. | I got caught in the rain.
- 電車で足を{踏まれました/踏みました/踏ませました}。 | densha de ashi o fumaremashita. {fumaremashita/fumimashita/fumasemashita} | Someone stepped on my foot on the train.
- 財布を盗まれました。 | saifu o nusumaremashita. | I had my wallet stolen.
- 弟にケーキを食べられた。 | otouto ni keeki o taberareta. | My little brother ate my cake (and I'm annoyed).
- 夜中に子供に泣かれて、眠れなかった。 | yonaka ni kodomo ni nakarete, nemurenakatta. | The baby cried in the night, so I couldn't sleep.
- 日記を読まれてしまった。 | nikki o yomarete shimatta. | Someone read my diary.
- 会議は三階で行われます。 | kaigi wa sangai de okonawaremasu. | The meeting will be held on the third floor.
understand: English would say "my wallet was stolen", but Japanese makes you the subject: 私は財布を盗まれた. Even verbs without an object, like 降る and 泣く, can be passive. Neutral passives like 行われる are common in news.
? What feeling does 雨に降られた carry? | It was a nuisance | It was a gift | It was planned | No feeling at all
? Which is the natural way to say "My bag was stolen"? | かばんを盗まれました | かばんが盗みました | 私のかばんは盗ませました | かばんに盗まれました
apply: Say something annoying that happened to you. | 電車で隣の人に寝られて、困りました。 | densha de tonari no hito ni nerarete, komarimashita. | The person next to me on the train fell asleep on me, and it was awkward.

## 163 | N4 | 12 | Causative form | Verbs
needs: 62
learn: The causative means "make" or "let" someone do something. Ru-verbs: る becomes させる. U-verbs: the last "u" becomes "a" plus せる.
- 食べさせる | tabesaseru | make / let someone eat
- 書かせる | kakaseru | make / let someone write
- 行かせる | ikaseru | make / let someone go
- させる | saseru | make / let someone do
- 母は弟に部屋を{掃除させました/掃除されました/掃除しました}。 | haha wa otouto ni heya o souji sasemashita. {souji sasemashita/souji saremashita/souji shimashita} | My mother made my little brother clean his room.
- 子供を公園で遊ばせました。 | kodomo o kouen de asobasemashita. | I let the children play in the park.
- 私に払わせてください。 | watashi ni harawasete kudasai. | Please let me pay.
- 少し考えさせてください。 | sukoshi kangaesasete kudasai. | Please let me think about it a little.
understand: The same form covers "make" and "let", so context decides. With てあげる or てくれる it's clearly "let". 〜させてください, "please let me", is a useful polite phrase at work.
? What is the causative of 飲む? | 飲ませる | 飲まれる | 飲める | 飲みさせる
? What does 休ませてください mean? | Please let me take a day off | Please rest | Please make him rest | I was made to rest
apply: Offer to pay politely. | 今日は私に払わせてください。 | kyou wa watashi ni harawasete kudasai. | Please let me pay today.

## 164 | N3 | 12 | Causative-passive form | Verbs
needs: 161, 163
learn: Put the two together for "be made to do", something you didn't want to do.
- 食べさせられる | tabesaserareru | be made to eat
- 待たされる | matasareru | be made to wait
- 飲まされる | nomasareru | be made to drink
- 書かされる | kakasareru | be made to write
- 医者に一時間{待たされました/待ちました/待たせました}。 | isha ni ichijikan matasaremashita. {matasaremashita/machimashita/matasemashita} | The doctor made me wait an hour.
- 子供のとき、野菜を食べさせられた。 | kodomo no toki, yasai o tabesaserareta. | I was made to eat vegetables as a child.
- 毎日残業させられています。 | mainichi zangyou saserarete imasu. | I'm being made to work overtime every day.
- 部長に歌を歌わされました。 | buchou ni uta o utawasaremashita. | The manager made me sing.
understand: U-verbs usually shorten: 待たせられる becomes 待たされる. Verbs ending in す can't, so 話す is 話させられる. It carries clear reluctance, but 考えさせられる is an exception: "it really made me think".
? What is the short form of 飲ませられる? | 飲まされる | 飲まれる | 飲ませる | 飲めさせる
? What does 考えさせられる映画 mean? | A film that makes you think | A film I was forced to see | A film I'm making | A film I thought about making
apply: Say something you were made to do as a child. | 子供のとき、ピアノを習わされました。 | kodomo no toki, piano o narawasaremashita. | I was made to learn the piano as a child.

## 165 | N4 | 12 | Transitive vs. intransitive verbs | Verbs
learn: Many verbs come in pairs. A transitive verb needs someone to do it and takes を. An intransitive verb happens by itself and takes が.
- ドアを開ける。 | doa o akeru. | I open the door.
- ドアが開く。 | doa ga aku. | The door opens.
- 電気{を/が/に}つけます。 | denki o tsukemasu. {o/ga/ni} | I turn on the light.
- 電気{が/を/で}つきます。 | denki ga tsukimasu. {ga/o/de} | The light comes on.
- 授業が始まります。 | jugyou ga hajimarimasu. | The class starts.
- 会議を始めます。 | kaigi o hajimemasu. | I'll start the meeting.
- 財布を落としました。 | saifu o otoshimashita. | I dropped my wallet.
- 財布が落ちました。 | saifu ga ochimashita. | The wallet fell.
understand: Japanese often prefers the intransitive, describing what happened and not who did it. お茶が入りました ("the tea is ready") is more modest than "I made you tea". Particles are the quickest clue: を or が.
? Which one is intransitive? | 始まる | 始める | 開ける | 落とす
? Which sounds less like blaming someone? | コップが割れました | コップを割りました | あなたがコップを割りました | コップを割りましたね
apply: Describe a door both ways. | 私がドアを閉めました。ドアが閉まりました。 | watashi ga doa o shimemashita. doa ga shimarimashita. | I closed the door. The door closed.

## 166 | N3 | 12 | Verb pairs and their differences | Verbs
needs: 165
learn: These patterns help you guess. Verbs ending in す are always transitive, and many -aru verbs are intransitive partners of -eru verbs.
- 出す | dasu | to take out (transitive)
- 出る | deru | to come out (intransitive)
- 消す | kesu | to turn off (transitive)
- 消える | kieru | to go out (intransitive)
- 壊す | kowasu | to break something
- 壊れる | kowareru | to get broken
- 決める | kimeru | to decide
- 決まる | kimaru | to be decided
- 窓が{開いて/開けて}います。 | mado ga aite imasu. {aite/akete} | The window is open.
- 窓が開けてあります。 | mado ga akete arimasu. | The window has been left open (on purpose).
- パソコンが壊れています。 | pasokon ga kowarete imasu. | The computer is broken.
understand: Intransitive plus ている shows the state: 開いている, it's open. Transitive plus てある shows the state and that someone did it for a reason: 開けてある. The pairs 閉まる/閉める, 上がる/上げる and 止まる/止める follow the -aru/-eru pattern.
? Which ending is always transitive? | す | る | う | く
? What does ビールが冷やしてある suggest? | Someone chilled it on purpose | It got cold by itself | It isn't cold | It should be chilled
apply: Describe two things in your room with ている and てある. | 窓が開いています。机の上に花が置いてあります。 | mado ga aite imasu. tsukue no ue ni hana ga oite arimasu. | The window is open. Flowers have been placed on the desk.

## 167 | N4 | 15 | Honorific language (尊敬語) | Politeness
learn: Honorific language raises the other person's actions. Some verbs have special forms, and the rest use お + stem + になる.
- いらっしゃる | irassharu | go, come, be (honorific)
- 召し上がる | meshiagaru | eat, drink (honorific)
- おっしゃる | ossharu | say (honorific)
- なさる | nasaru | do (honorific)
- ご覧になる | goran ni naru | see, look at (honorific)
- くださる | kudasaru | give me (honorific)
- 社長は何時に{いらっしゃいますか/参りますか/おりますか}。 | shachou wa nanji ni irasshaimasu ka. {irasshaimasu ka/mairimasu ka/orimasu ka} | What time will the president come?
- 先生はもうお帰りになりました。 | sensei wa mou okaeri ni narimashita. | The teacher has already gone home.
- どうぞ召し上がってください。 | douzo meshiagatte kudasai. | Please help yourself.
understand: Never use honorifics for yourself or your own family when talking to outsiders. The passive form also works as a lighter honorific: 先生は何時に来られますか. いらっしゃる covers three verbs, so rely on the particle.
? Which verb honors someone eating? | 召し上がる | いただく | 食う | 食べさせる
? Who do you use 尊敬語 for? | The other person | Yourself | Your own mother, to outsiders | Your pets
apply: Ask your teacher politely if they have read a book. | 先生、この本をお読みになりましたか。 | sensei, kono hon o oyomi ni narimashita ka. | Professor, have you read this book?

## 168 | N4 | 15 | Humble language (謙譲語) | Politeness
needs: 167
learn: Humble language lowers your own actions to show respect. Use special verbs, or お + stem + する.
- 参る | mairu | go, come (humble)
- いただく | itadaku | eat, drink, receive (humble)
- 申す | mousu | say, be called (humble)
- いたす | itasu | do (humble)
- 拝見する | haiken suru | see, look at (humble)
- 伺う | ukagau | visit, ask (humble)
- お荷物を{お持ちします/お持ちになります/持たれます}。 | onimotsu o omochi shimasu. {omochi shimasu/omochi ni narimasu/motaremasu} | I'll carry your bags.
- 田中と申します。 | tanaka to moushimasu. | My name is Tanaka.
- 明日、三時に伺います。 | ashita, san ji ni ukagaimasu. | I'll visit you tomorrow at three.
understand: Ask who is acting. If it's them, raise it (いらっしゃる). If it's you or your group, lower it (参る). At work, even your boss is "your group" when you talk to a client: 部長の山田はおりません, with no さん.
? A client calls for your boss, who is out. What do you say? | 山田はただ今おりません。 | 山田さんはいらっしゃいません。 | 山田部長様はお出かけになりました。 | 山田さんは出かけた。
? What is the humble form of 見る? | 拝見する | ご覧になる | 見られる | お見せになる
apply: Introduce yourself humbly in a business setting. | はじめまして。スミスと申します。どうぞよろしくお願いいたします。 | hajimemashite. sumisu to moushimasu. douzo yoroshiku onegai itashimasu. | How do you do. My name is Smith. It's a pleasure to meet you.

## 169 | N4 | 10 | Polite language (丁寧語) | Politeness
needs: 167
learn: 丁寧語 is politeness toward the listener: です, ます and the more formal ございます. It doesn't raise or lower anyone.
- トイレは二階にございます。 | toire wa nikai ni gozaimasu. | The restroom is on the second floor.
- こちらが資料でございます。 | kochira ga shiryou de gozaimasu. | Here are the documents.
- ありがとうございます。 | arigatou gozaimasu. | Thank you.
- {こちら/これ/この}へどうぞ。 | kochira e douzo. {kochira/kore/kono} | This way, please.
- 本日 | honjitsu | today (formal)
- 明日 | asu | tomorrow (formal)
- 少々お待ちください。 | shoushou omachi kudasai. | Please wait a moment.
- いかがでしょうか。 | ikaga deshou ka. | How would that be?
understand: Formal Japanese also swaps vocabulary: 今日 becomes 本日, ちょっと becomes 少々 and いい becomes よろしい. Adding お or ご to nouns (お茶, ご家族) makes them graceful. Generally お goes with native words and ご with Chinese-style ones.
? What is the formal word for 今日? | 本日 | 昨日 | 平日 | 当時
? Which prefix goes with 連絡? | ご | お | み | さ
apply: Tell a customer where something is, formally. | お手洗いはあちらにございます。 | otearai wa achira ni gozaimasu. | The restroom is over there.

## 170 | N3 | 12 | Understanding Japanese politeness levels | Politeness
needs: 167, 168, 169
review: 167-169
learn: Choosing a level depends on two questions: is this person above me, and are they inside or outside my group?
- 食べる？ | taberu? | Want to eat? (friend)
- 食べますか。 | tabemasu ka. | Will you eat? (polite)
- 召し上がりますか。 | meshiagarimasu ka. | Will you eat? (respectful)
- いただきます。 | itadakimasu. | I'll have some. (humble)
- 知ってる？ | shitteru? | Do you know? (friend)
- ご存じですか。 | gozonji desu ka. | Do you know? (respectful)
- 存じません。 | zonjimasen. | I don't know. (humble)
- すみません、お名前を{伺っても/おっしゃっても/申しても}よろしいですか。 | sumimasen, onamae o ukagatte mo yoroshii desu ka. {ukagatte mo/osshatte mo/moushite mo} | Excuse me, may I ask your name?
understand: The common mistakes are using respectful verbs for yourself, doubling up (おっしゃられる), and being so polite with friends that it feels cold. When in doubt, plain です and ます is safe almost everywhere.
? Which is safe almost everywhere? | です and ます | Casual speech | Humble verbs for everyone | No verbs at all
? What is wrong with 私が召し上がります? | It uses an honorific for yourself | It is too casual | The particle is wrong | Nothing
apply: Say "I'll go" to a friend, a coworker and a client. | 行くよ。行きます。参ります。 | iku yo. ikimasu. mairimasu. | I'll go. (friend) I'll go. (coworker) I will go. (client)

## 171 | N3 | 12 | Advanced conjunctions | Grammar
needs: 93
learn: These link sentences in writing and careful speech, showing exactly how ideas relate.
- そのため | sono tame | for that reason
- したがって | shitagatte | therefore (formal)
- ところが | tokoro ga | however (unexpectedly)
- それにもかかわらず | sore ni mo kakawarazu | nevertheless
- つまり | tsumari | in other words
- 一方 | ippou | on the other hand
- 雪が降った。{そのため/ところが/つまり}、電車が止まった。 | yuki ga futta. sono tame, densha ga tomatta. {sono tame/tokoro ga/tsumari} | It snowed. For that reason, the trains stopped.
- 簡単だと思った。ところが、難しかった。 | kantan da to omotta. tokoro ga, muzukashikatta. | I thought it would be easy. However, it was hard.
- 母の妹、つまり私の叔母です。 | haha no imouto, tsumari watashi no oba desu. | She's my mother's sister, in other words, my aunt.
understand: しかし is a plain contrast, but ところが promises a surprise, so it can't introduce a request or a wish. したがって is for logic and reports. In conversation, だから and でも do most of this work.
? Which one signals a surprise? | ところが | したがって | つまり | そのため
? Which one restates the same thing? | つまり | 一方 | ところが | さて
apply: Write two sentences joined with ところが. | 駅まで走った。ところが、電車はもう出ていた。 | eki made hashitta. tokoro ga, densha wa mou dete ita. | I ran to the station. However, the train had already left.

## 172 | N3 | 12 | Advanced sentence connectors | Grammar
needs: 171
learn: These join two halves of one sentence and add a shade of meaning.
- おかげで | okage de | thanks to (good result)
- せいで | sei de | because of (bad result)
- うえに | ue ni | on top of that
- たびに | tabi ni | every time
- かわりに | kawari ni | instead of
- 先生の{おかげで/せいで/たびに}、合格しました。 | sensei no okage de, goukaku shimashita. {okage de/sei de/tabi ni} | Thanks to my teacher, I passed.
- 雨のせいで、試合が中止になった。 | ame no sei de, shiai ga chuushi ni natta. | The match was canceled because of the rain.
- この歌を聞くたびに、国を思い出します。 | kono uta o kiku tabi ni, kuni o omoidashimasu. | Every time I hear this song, I think of my country.
- この店は安いうえに、おいしい。 | kono mise wa yasui ue ni, oishii. | This place is cheap, and on top of that it's good.
understand: All of these follow the plain form, or noun plus の. おかげで and せいで both mean "because of", but one gives thanks and the other gives blame. うえに adds points in the same direction: good plus good, or bad plus bad.
? Which one gives blame? | せいで | おかげで | うえに | たびに
? What does 会うたびに mean? | every time we meet | instead of meeting | before we meet | because we met
apply: Thank someone for a result, using おかげで. | 皆さんのおかげで、日本語が上手になりました。 | minasan no okage de, nihongo ga jouzu ni narimashita. | Thanks to all of you, my Japanese has improved.

## 173 | N3 | 12 | Expressing assumptions and conditions | Grammar
needs: 120
learn: Go beyond "if": suppose, as long as, unless, even if.
- もし宝くじが当たったら、家を買いたい。 | moshi takarakuji ga atattara, ie o kaitai. | If I won the lottery, I'd want to buy a house.
- 明日行くとしたら、何時がいいですか。 | ashita iku to shitara, nanji ga ii desu ka. | Supposing we go tomorrow, what time is good?
- たとえ{雨でも/雨なら/雨だと}、行きます。 | tatoe ame demo, ikimasu. {ame demo/ame nara/ame da to} | Even if it rains, I'll go.
- 時間がある限り、手伝います。 | jikan ga aru kagiri, tetsudaimasu. | I'll help as long as I have time.
- 練習しない限り、上手にならない。 | renshuu shinai kagiri, jouzu ni naranai. | You won't improve unless you practice.
- 彼は病気に違いない。 | kare wa byouki ni chigai nai. | He must be ill.
- 安ければ安いほどいいです。 | yasukereba yasui hodo ii desu. | The cheaper, the better.
understand: もし warns that an "if" is coming, and たとえ that an "even if" is coming. ない限り is "unless". に違いない is a confident conclusion, stronger than はずだ because it rests on your own conviction.
? What does ない限り mean? | unless | as long as | even if | every time
? What does たとえ pair with? | ても | たら | と | ば
apply: Say something you'd do even if it were difficult. | たとえ難しくても、最後まで続けます。 | tatoe muzukashikute mo, saigo made tsuzukemasu. | Even if it's difficult, I'll keep going to the end.

## 174 | N3 | 12 | Expressing concession and contradiction | Grammar
needs: 150
learn: Admit one thing, then say another. These range from neutral to critical.
- 高いけれども、買います。 | takai keredomo, kaimasu. | It's expensive, but I'll buy it.
- 雨{にもかかわらず/のせいで/のおかげで}、人が多い。 | ame ni mo kakawarazu, hito ga ooi. {ni mo kakawarazu/no sei de/no okage de} | There are many people despite the rain.
- 知っているくせに、教えてくれない。 | shitte iru kuse ni, oshiete kurenai. | He knows, and yet he won't tell me.
- 一生懸命やったものの、失敗した。 | isshou kenmei yatta mono no, shippai shita. | I did my best, but I failed.
- 安いといっても、千円はします。 | yasui to itte mo, sen en wa shimasu. | I say it's cheap, but it's still 1,000 yen.
- 残念ながら、行けません。 | zannen nagara, ikemasen. | Unfortunately, I can't go.
- いくら呼んでも、返事がない。 | ikura yonde mo, henji ga nai. | No matter how much I call, there's no answer.
understand: くせに is のに with criticism, so don't aim it at a superior. にもかかわらず is formal and neutral. いくら〜ても and どんなに〜ても mean "no matter how much". といっても corrects an impression you just gave.
? Which one criticizes? | くせに | けれども | にもかかわらず | ものの
? What does どんなに疲れていても mean? | No matter how tired I am | Because I'm tired | How tired are you? | I'm not tired at all
apply: Say something that didn't work out despite your effort. | 早く起きたものの、電車に遅れてしまいました。 | hayaku okita mono no, densha ni okurete shimaimashita. | I got up early, but I still missed the train.

## 175 | N3 | 12 | Advanced comparisons and emphasis | Grammar
needs: 94, 95
learn: Highlight what matters: "precisely", "even", "nothing as... as".
- 今日こそ勉強します。 | kyou koso benkyou shimasu. | Today, for sure, I'll study.
- 子供で{さえ/こそ/だけ}わかります。 | kodomo de sae wakarimasu. {sae/koso/dake} | Even a child understands.
- 健康ほど大切なものはない。 | kenkou hodo taisetsu na mono wa nai. | Nothing is as important as health.
- 田中さんほど優しい人はいません。 | tanaka san hodo yasashii hito wa imasen. | No one is as kind as Mr. Tanaka.
- 三時間も待ちました。 | san jikan mo machimashita. | I waited three whole hours.
- お金さえあれば、行けるのに。 | okane sae areba, ikeru no ni. | If only I had money, I could go.
- 夏に比べて、冬は静かです。 | natsu ni kurabete, fuyu wa shizuka desu. | Compared with summer, winter is quiet.
- これこそ本当の味だ。 | kore koso hontou no aji da. | This is the real taste.
understand: A number plus も says "that much!", and a number plus しか says "that little". さえ〜ば means "if only this one thing". こちらこそ, the reply to お世話になりました, uses the same こそ: "I'm the one who should thank you".
? What does 五回も見た suggest? | Five times is a lot | Five times is too few | About five times | The fifth time
? What does 時間さえあれば mean? | if only I had time | even though I have time | I only have time | every time
apply: Say what is most important to you, using ほど. | 家族ほど大切なものはありません。 | kazoku hodo taisetsu na mono wa arimasen. | Nothing is as important as family.

## 176 | N3 | 12 | Idiomatic expressions and common sayings | Vocabulary
learn: Many idioms use body parts, and you can't guess them from the words alone.
- 顔が広い | kao ga hiroi | to know a lot of people
- 口が軽い | kuchi ga karui | to be bad at keeping secrets
- 頭に来る | atama ni kuru | to get angry
- 手を貸す | te o kasu | to lend a hand
- 耳が痛い | mimi ga itai | to be painful to hear (because it's true)
- 猫の手も借りたい | neko no te mo karitai | to be extremely busy
- 気が合う | ki ga au | to get along well
- 七転び八起き | nanakorobi yaoki | fall seven times, get up eight
- 猿も木から落ちる | saru mo ki kara ochiru | even experts make mistakes
- 彼は{口/手/目}が軽いから、言わないほうがいい。 | kare wa kuchi ga karui kara, iwanai hou ga ii. {kuchi/te/me} | He can't keep a secret, so you'd better not tell him.
understand: 気 alone appears in dozens of phrases: 気にする (worry about), 気がつく (notice), 気に入る (take a liking to), 気をつける (be careful). Learn each one as a single unit, with an example sentence.
? What does 顔が広い mean? | to know many people | to have a big face | to be proud | to be famous for one's looks
? You're so busy you'd take help from anyone. Which one? | 猫の手も借りたい | 頭に来る | 耳が痛い | 気が合う
apply: Describe someone with an idiom. | 父は顔が広くて、どこでも友達がいます。 | chichi wa kao ga hirokute, doko demo tomodachi ga imasu. | My father knows everyone and has friends everywhere.

## 177 | N3 | 10 | Japanese slang and casual expressions | Vocabulary
needs: 102
learn: You'll hear these with friends and online. Understand them all, but use them only with people you know well.
- やばい | yabai | awful / amazing
- マジで？ | maji de? | Seriously?
- めっちゃ | meccha | really, super
- うける | ukeru | that's hilarious
- だるい | darui | feeling sluggish, can't be bothered
- うざい | uzai | annoying
- 微妙 | bimyou | not great, iffy
- それな | sore na | exactly!
- これ、{めっちゃ/微妙/うける}おいしい！ | kore, meccha oishii! {meccha/bimyou/ukeru} | This is so good!
- 了解！ | ryoukai! | Got it!
- なんか疲れた。 | nan ka tsukareta. | I'm kind of tired.
understand: やばい swings from terrible to fantastic, so listen to the tone. Online, 笑, w and 草 all mean "lol". Slang dates quickly, and using it with a teacher or at work can sound rude or childish.
? What can やばい mean? | Terrible or amazing, by context | Only dangerous | Only delicious | Goodbye
? What does 笑 or 草 mean online? | lol | sorry | thanks | good night
apply: Text a friend that something was really fun. | 昨日、めっちゃ楽しかった！ | kinou, meccha tanoshikatta! | Yesterday was so much fun!

## 178 | N2 | 12 | Understanding implied meaning and context | Conversation
learn: In Japanese, the real message is often what isn't said. Learn to hear a polite "no".
- ちょっと… | chotto | That's a bit... (no)
- 考えておきます。 | kangaete okimasu. | I'll think about it. (probably no)
- 難しいですね。 | muzukashii desu ne. | That's difficult. (no)
- また今度。 | mata kondo. | Another time. (not now)
- 行けたら行きます。 | iketara ikimasu. | I'll go if I can. (probably not)
- 結構です。 | kekkou desu. | No, thank you.
- そろそろお時間ですね。 | sorosoro ojikan desu ne. | It's about time. (please leave)
- お茶でもいかがですか。 | ocha demo ikaga desu ka. | Would you like some tea?
- 「明日はどうですか。」「明日は{ちょっと/とても/ずっと}…」 | "ashita wa dou desu ka." "ashita wa chotto" {chotto/totemo/zutto} | "How about tomorrow?" "Tomorrow is a bit..."
understand: 本音 is what someone really feels, and 建前 is what they say in public. 空気を読む, "reading the air", means picking up on this. When someone hesitates, sucks in air or says ちょっと, don't push for a clearer no.
? A client says 難しいですね to your proposal. What does it likely mean? | No | Yes, with effort | Please explain more | They enjoyed it
? What does 空気を読む mean? | to sense the mood | to breathe deeply | to read aloud | to check the weather
apply: Decline an invitation indirectly. | すみません、その日はちょっと…。また誘ってください。 | sumimasen, sono hi wa chotto. mata sasotte kudasai. | Sorry, that day is a bit... Please invite me again.

## 179 | N3 | 15 | Reading longer Japanese passages | Reading
needs: 113
learn: Read the passage below line by line. First get the main idea, then look up what you missed.
- 去年の春、私は初めて一人で旅行をした。 | kyonen no haru, watashi wa hajimete hitori de ryokou o shita. | Last spring, I traveled alone for the first time.
- 行き先は、海の近くにある小さな町だった。 | ikisaki wa, umi no chikaku ni aru chiisana machi datta. | My destination was a small town near the sea.
- 駅に着いたとき、雨が降っていて、少し不安になった。 | eki ni tsuita toki, ame ga futte ite, sukoshi fuan ni natta. | When I got to the station it was raining, and I felt a little uneasy.
- すると、店の前にいたおばあさんが、傘を貸してくれた。 | suru to, mise no mae ni ita obaa san ga, kasa o kashite kureta. | Then an old woman in front of a shop lent me an umbrella.
- 「返さなくてもいいよ」と言われて、とても嬉しかった。 | "kaesanakute mo ii yo" to iwarete, totemo ureshikatta. | She told me I didn't have to return it, and I was very happy.
- その傘は、今でも大切に使っている。 | sono kasa wa, ima demo taisetsu ni tsukatte iru. | I still use that umbrella with care.
- 旅行で一番心に残ったのは、景色ではなく、人の優しさだった。 | ryokou de ichiban kokoro ni nokotta no wa, keshiki de wa naku, hito no yasashisa datta. | What stayed with me most from the trip wasn't the scenery, but people's kindness.
understand: Read in this order: find the verb at the end, find its subject, then unpack the descriptions in front of each noun. Don't stop for every unknown word. If the sentence still makes sense, keep going.
? Why did the old woman's words make the writer happy? | She gave the umbrella without expecting it back | She invited the writer to eat | She knew the writer | She sold it cheaply
? What stayed with the writer most? | People's kindness | The sea | The rain | The food
apply: Summarize the passage in one sentence. | 一人で旅行をして、知らない人の優しさに感動した話です。 | hitori de ryokou o shite, shiranai hito no yasashisa ni kandou shita hanashi desu. | It's a story about traveling alone and being moved by a stranger's kindness.

## 180 | N3 | 20 | Upper-intermediate comprehension assessment | Review
review: 141-179
learn: Read this short notice and email the way you'd meet them in real life.
- お客様各位 | okyaku sama kakui | To all customers
- 誠に勝手ながら、来週の月曜日は休ませていただきます。 | makoto ni katte nagara, raishuu no getsuyoubi wa yasumasete itadakimasu. | We apologize for the inconvenience, but we will be closed next Monday.
- ご迷惑をおかけしますが、よろしくお願いいたします。 | gomeiwaku o okake shimasu ga, yoroshiku onegai itashimasu. | We are sorry for the trouble and thank you for your understanding.
- 先日はお忙しいところ、ありがとうございました。 | senjitsu wa oisogashii tokoro, arigatou gozaimashita. | Thank you for your time the other day.
- ご相談した件ですが、来月から始めることになりました。 | gosoudan shita ken desu ga, raigetsu kara hajimeru koto ni narimashita. | As for the matter we discussed, it has been decided that we will start next month.
- 詳しいことが決まり次第、ご連絡いたします。 | kuwashii koto ga kimari shidai, gorenraku itashimasu. | I will contact you as soon as the details are decided.
- ご不明な点がございましたら、お気軽にお問い合わせください。 | gofumei na ten ga gozaimashitara, okigaru ni otoiawase kudasai. | If anything is unclear, please feel free to contact us.
understand: Formal writing is full of set phrases, so learn them whole. 休ませていただきます literally says "we receive your permission to rest", though nobody asked. The test mixes questions from lessons 141 to 179.
? What is the shop telling its customers? | It will be closed next Monday | It is moving next Monday | It opens early on Monday | It has a sale on Monday
? What does 決まり次第 mean? | as soon as it's decided | before it's decided | unless it's decided | even if it's decided
apply: Write a short polite email line saying you'll contact someone later. | 詳しいことが決まりましたら、またご連絡いたします。 | kuwashii koto ga kimarimashitara, mata gorenraku itashimasu. | I will contact you again once the details are decided.
`;
