// 750 common phrases and 250 short conversations.
//
//   Japanese | romaji | English
//
// - A line starting with # begins a new topic.
// - In a conversation, // separates one speaker's line from the next.
// - To add your own, copy a line and change it. Keep both | marks.

window.PHRASES = `
# Greetings and goodbyes
おはようございます。 | ohayou gozaimasu. | Good morning.
おはよう。 | ohayou. | Morning! (casual)
こんにちは。 | konnichiwa. | Hello.
こんばんは。 | konbanwa. | Good evening.
おやすみなさい。 | oyasumi nasai. | Good night.
お元気ですか。 | ogenki desu ka. | How are you?
元気です。 | genki desu. | I'm well.
おかげさまで元気です。 | okage sama de genki desu. | I'm well, thank you for asking.
まあまあです。 | maamaa desu. | So-so.
お久しぶりです。 | ohisashiburi desu. | It's been a long time.
久しぶり！ | hisashiburi! | Long time no see! (casual)
最近どう？ | saikin dou? | How have you been lately? (casual)
お変わりありませんか。 | okawari arimasen ka. | Has everything been well with you?
ようこそ。 | you koso. | Welcome.
いらっしゃいませ。 | irasshaimase. | Welcome. (said by shop staff)
行ってきます。 | itte kimasu. | I'm off. (said when leaving home)
行ってらっしゃい。 | itterasshai. | Have a good day. (to someone leaving home)
ただいま。 | tadaima. | I'm home.
おかえりなさい。 | okaeri nasai. | Welcome home.
お邪魔します。 | ojama shimasu. | Excuse me for intruding. (entering a home)
お邪魔しました。 | ojama shimashita. | Thank you for having me. (leaving a home)
さようなら。 | sayounara. | Goodbye.
じゃあね。 | jaa ne. | See you! (casual)
また明日。 | mata ashita. | See you tomorrow.
また来週。 | mata raishuu. | See you next week.
また後で。 | mata ato de. | See you later.
またね。 | mata ne. | See you! (casual)
気をつけて。 | ki o tsukete. | Take care.
お大事に。 | odaiji ni. | Get well soon.
よい週末を。 | yoi shuumatsu o. | Have a good weekend.
お先に失礼します。 | osaki ni shitsurei shimasu. | Excuse me for leaving before you.
お疲れ様でした。 | otsukare sama deshita. | Good work today.
そろそろ失礼します。 | sorosoro shitsurei shimasu. | I should be going now.
皆さんによろしくお伝えください。 | minasan ni yoroshiku otsutae kudasai. | Please give everyone my regards.
会えてよかったです。 | aete yokatta desu. | I'm glad I could see you.

# Thanks and apologies
ありがとうございます。 | arigatou gozaimasu. | Thank you.
ありがとう。 | arigatou. | Thanks. (casual)
どうもありがとうございました。 | dou mo arigatou gozaimashita. | Thank you very much for what you did.
本当に助かりました。 | hontou ni tasukarimashita. | You really helped me out.
手伝ってくれてありがとう。 | tetsudatte kurete arigatou. | Thanks for helping me.
来てくれてありがとう。 | kite kurete arigatou. | Thanks for coming.
いろいろお世話になりました。 | iroiro osewa ni narimashita. | Thank you for everything you've done for me.
どういたしまして。 | dou itashimashite. | You're welcome.
気にしないでください。 | ki ni shinaide kudasai. | Please don't worry about it.
すみません。 | sumimasen. | Excuse me. / I'm sorry.
ごめんなさい。 | gomen nasai. | I'm sorry.
申し訳ございません。 | moushiwake gozaimasen. | I am terribly sorry. (formal)
遅れてすみません。 | okurete sumimasen. | Sorry I'm late.
お待たせしました。 | omatase shimashita. | Sorry to have kept you waiting.
ご迷惑をおかけしました。 | gomeiwaku o okake shimashita. | I'm sorry for the trouble I caused.
私のせいです。 | watashi no sei desu. | It's my fault.
許してください。 | yurushite kudasai. | Please forgive me.
大丈夫ですよ。 | daijoubu desu yo. | It's all right.
感謝しています。 | kansha shite imasu. | I'm grateful.

# Introducing yourself
はじめまして。 | hajimemashite. | Nice to meet you. (first meeting)
どうぞよろしくお願いします。 | douzo yoroshiku onegai shimasu. | I look forward to getting to know you.
お名前は何ですか。 | onamae wa nan desu ka. | What is your name?
私の名前はマイクです。 | watashi no namae wa maiku desu. | My name is Mike.
どちらからいらっしゃいましたか。 | dochira kara irasshaimashita ka. | Where are you from? (polite)
アメリカから来ました。 | amerika kara kimashita. | I'm from America.
アメリカ人です。 | amerikanin desu. | I'm American.
どこに住んでいますか。 | doko ni sunde imasu ka. | Where do you live?
東京に住んでいます。 | toukyou ni sunde imasu. | I live in Tokyo.
お仕事は何ですか。 | oshigoto wa nan desu ka. | What do you do for work?
会社員です。 | kaishain desu. | I'm an office worker.
学生です。 | gakusei desu. | I'm a student.
エンジニアとして働いています。 | enjinia to shite hataraite imasu. | I work as an engineer.
何歳ですか。 | nansai desu ka. | How old are you?
二十五歳です。 | nijuugosai desu. | I'm twenty-five years old.
誕生日はいつですか。 | tanjoubi wa itsu desu ka. | When is your birthday?
誕生日は五月です。 | tanjoubi wa go gatsu desu. | My birthday is in May.
ご家族は何人ですか。 | gokazoku wa nannin desu ka. | How many people are in your family?
四人家族です。 | yonin kazoku desu. | There are four people in my family.
兄弟はいますか。 | kyoudai wa imasu ka. | Do you have any brothers or sisters?
姉が一人います。 | ane ga hitori imasu. | I have one older sister.
一人っ子です。 | hitorikko desu. | I'm an only child.
結婚しています。 | kekkon shite imasu. | I'm married.
独身です。 | dokushin desu. | I'm single.
子供が二人います。 | kodomo ga futari imasu. | I have two children.
犬を飼っています。 | inu o katte imasu. | I have a dog.
趣味は何ですか。 | shumi wa nan desu ka. | What are your hobbies?
日本は初めてです。 | nihon wa hajimete desu. | This is my first time in Japan.
日本に来て三か月です。 | nihon ni kite sankagetsu desu. | I've been in Japan for three months.
お会いできて嬉しいです。 | oai dekite ureshii desu. | I'm happy to meet you.
こちらは友達の健太です。 | kochira wa tomodachi no kenta desu. | This is my friend Kenta.

# Reactions and short replies
はい。 | hai. | Yes.
いいえ。 | iie. | No.
ううん。 | uun. | Nope. (casual)
そうです。 | sou desu. | That's right.
そうですね。 | sou desu ne. | That's true. / Let me see.
そうですか。 | sou desu ka. | Is that so?
なるほど。 | naruhodo. | I see. That makes sense.
本当ですか。 | hontou desu ka. | Really?
本当に？ | hontou ni? | Really? (casual)
うそ！ | uso! | No way!
すごい！ | sugoi! | Amazing!
すばらしいですね。 | subarashii desu ne. | That's wonderful.
さすがですね。 | sasuga desu ne. | Just what I'd expect from you.
よかったですね。 | yokatta desu ne. | I'm glad for you.
残念ですね。 | zannen desu ne. | That's too bad.
びっくりした！ | bikkuri shita! | That surprised me!
面白そうですね。 | omoshiro sou desu ne. | That sounds interesting.
おいしそう！ | oishi sou! | That looks delicious!
もちろんです。 | mochiron desu. | Of course.
たぶん。 | tabun. | Maybe.
そうかもしれません。 | sou kamo shiremasen. | That may be so.
場合によります。 | baai ni yorimasu. | It depends.
まだです。 | mada desu. | Not yet.
もう終わりました。 | mou owarimashita. | It's already finished.
今行きます。 | ima ikimasu. | I'm coming now.
ちょっと待ってください。 | chotto matte kudasai. | Please wait a moment.
結構です。 | kekkou desu. | No, thank you.
いいですよ。 | ii desu yo. | Sure, that's fine.
いいね！ | ii ne! | Nice!
だめです。 | dame desu. | That's not allowed. / No good.
無理です。 | muri desu. | It's impossible.
やった！ | yatta! | I did it! / Yay!
おめでとうございます。 | omedetou gozaimasu. | Congratulations.
頑張ってください。 | ganbatte kudasai. | Good luck. Do your best.
頑張ります。 | ganbarimasu. | I'll do my best.
仕方がないですね。 | shikata ga nai desu ne. | It can't be helped.
どうぞ。 | douzo. | Here you go. / Go ahead.
お先にどうぞ。 | osaki ni douzo. | After you.
何でもないです。 | nandemo nai desu. | It's nothing.
冗談ですよ。 | joudan desu yo. | I'm just joking.

# Asking questions
これは何ですか。 | kore wa nan desu ka. | What is this?
あれは何ですか。 | are wa nan desu ka. | What is that over there?
誰ですか。 | dare desu ka. | Who is it?
いつですか。 | itsu desu ka. | When is it?
どこですか。 | doko desu ka. | Where is it?
どうしてですか。 | dou shite desu ka. | Why?
なぜそう思いますか。 | naze sou omoimasu ka. | Why do you think so?
どれですか。 | dore desu ka. | Which one is it?
どんな人ですか。 | donna hito desu ka. | What kind of person is he or she?
どうやって使いますか。 | dou yatte tsukaimasu ka. | How do you use it?
どうしましたか。 | dou shimashita ka. | What's wrong?
何をしていますか。 | nani o shite imasu ka. | What are you doing?
何がありましたか。 | nani ga arimashita ka. | What happened?
何が好きですか。 | nani ga suki desu ka. | What do you like?
何が欲しいですか。 | nani ga hoshii desu ka. | What do you want?
どう思いますか。 | dou omoimasu ka. | What do you think?
どのくらいかかりますか。 | dono kurai kakarimasu ka. | How long does it take? / How much does it cost?
いくつありますか。 | ikutsu arimasu ka. | How many are there?
何人いますか。 | nannin imasu ka. | How many people are there?
これは誰のですか。 | kore wa dare no desu ka. | Whose is this?
誰かいますか。 | dare ka imasu ka. | Is anyone there?
何か質問はありますか。 | nanika shitsumon wa arimasu ka. | Do you have any questions?
質問してもいいですか。 | shitsumon shite mo ii desu ka. | May I ask a question?
知っていますか。 | shitte imasu ka. | Do you know?
見たことがありますか。 | mita koto ga arimasu ka. | Have you ever seen it?
行ったことがありますか。 | itta koto ga arimasu ka. | Have you ever been there?
準備はできましたか。 | junbi wa dekimashita ka. | Are you ready?
どちらがいいですか。 | dochira ga ii desu ka. | Which one is better?
どういう意味ですか。 | dou iu imi desu ka. | What does that mean?
誰に聞けばいいですか。 | dare ni kikeba ii desu ka. | Who should I ask?
どうすればいいですか。 | dou sureba ii desu ka. | What should I do?
今、時間がありますか。 | ima, jikan ga arimasu ka. | Do you have time now?

# Getting by in Japanese
日本語が少し話せます。 | nihongo ga sukoshi hanasemasu. | I can speak a little Japanese.
日本語を勉強しています。 | nihongo o benkyou shite imasu. | I'm studying Japanese.
英語を話せますか。 | eigo o hanasemasu ka. | Can you speak English?
わかりました。 | wakarimashita. | I understand. / Understood.
わかりません。 | wakarimasen. | I don't understand.
よくわかりません。 | yoku wakarimasen. | I don't really understand.
もう一度お願いします。 | mou ichi do onegai shimasu. | Once more, please.
もう一度言ってください。 | mou ichi do itte kudasai. | Please say it again.
ゆっくり話してください。 | yukkuri hanashite kudasai. | Please speak slowly.
もう少しゆっくりお願いします。 | mou sukoshi yukkuri onegai shimasu. | A little more slowly, please.
書いてください。 | kaite kudasai. | Please write it down.
この漢字は何と読みますか。 | kono kanji wa nanto yomimasu ka. | How do you read this kanji?
これは日本語で何と言いますか。 | kore wa nihongo de nanto iimasu ka. | What is this called in Japanese?
発音は正しいですか。 | hatsuon wa tadashii desu ka. | Is my pronunciation correct?
間違っていたら教えてください。 | machigatte itara oshiete kudasai. | Please tell me if I'm wrong.
聞き取れませんでした。 | kikitoremasen deshita. | I couldn't catch that.
意味を教えてください。 | imi o oshiete kudasai. | Please tell me the meaning.
日本語が上手ですね。 | nihongo ga jouzu desu ne. | Your Japanese is good.
まだまだです。 | madamada desu. | I still have a long way to go.
日本語は難しいけど楽しいです。 | nihongo wa muzukashii kedo tanoshii desu. | Japanese is difficult but fun.
漢字が苦手です。 | kanji ga nigate desu. | I'm not good at kanji.
日本語で話しましょう。 | nihongo de hanashimashou. | Let's speak in Japanese.
毎日単語を覚えています。 | mainichi tango o oboete imasu. | I memorize words every day.
辞書で調べます。 | jisho de shirabemasu. | I'll look it up in the dictionary.

# Feelings
嬉しいです。 | ureshii desu. | I'm happy.
楽しかったです。 | tanoshikatta desu. | It was fun.
悲しいです。 | kanashii desu. | I'm sad.
寂しいです。 | sabishii desu. | I'm lonely.
怒っています。 | okotte imasu. | I'm angry.
疲れました。 | tsukaremashita. | I'm tired.
とても眠いです。 | totemo nemui desu. | I'm very sleepy.
お腹が空きました。 | onaka ga sukimashita. | I'm hungry.
のどが渇きました。 | nodo ga kawakimashita. | I'm thirsty.
お腹がいっぱいです。 | onaka ga ippai desu. | I'm full.
緊張しています。 | kinchou shite imasu. | I'm nervous.
心配です。 | shinpai desu. | I'm worried.
心配しないでください。 | shinpai shinaide kudasai. | Please don't worry.
安心しました。 | anshin shimashita. | I'm relieved.
怖いです。 | kowai desu. | I'm scared.
恥ずかしいです。 | hazukashii desu. | I'm embarrassed.
びっくりしました。 | bikkuri shimashita. | I was surprised.
がっかりしました。 | gakkari shimashita. | I was disappointed.
退屈です。 | taikutsu desu. | I'm bored.
ストレスがたまっています。 | sutoresu ga tamatte imasu. | I'm stressed.
気分がいいです。 | kibun ga ii desu. | I feel good.
気分が悪いです。 | kibun ga warui desu. | I feel sick.
忙しいです。 | isogashii desu. | I'm busy.
困っています。 | komatte imasu. | I'm in trouble.
幸せです。 | shiawase desu. | I'm happy with my life. / I feel blessed.
楽しみにしています。 | tanoshimi ni shite imasu. | I'm looking forward to it.
うらやましいです。 | urayamashii desu. | I'm jealous.
感動しました。 | kandou shimashita. | I was moved.
泣かないでください。 | nakanaide kudasai. | Please don't cry.
元気を出してください。 | genki o dashite kudasai. | Cheer up.
落ち着いてください。 | ochitsuite kudasai. | Please calm down.
会いたいです。 | aitai desu. | I miss you. / I want to see you.
大好きです。 | daisuki desu. | I love it. / I love you.
家族が恋しいです。 | kazoku ga koishii desu. | I miss my family.
自信がありません。 | jishin ga arimasen. | I'm not confident.

# Time and dates
今何時ですか。 | ima nanji desu ka. | What time is it now?
七時半です。 | shichiji han desu. | It's half past seven.
今日は何曜日ですか。 | kyou wa nanyoubi desu ka. | What day of the week is it today?
今日は月曜日です。 | kyou wa getsuyoubi desu. | Today is Monday.
今日は何日ですか。 | kyou wa nannichi desu ka. | What's the date today?
何時に始まりますか。 | nanji ni hajimarimasu ka. | What time does it start?
九時から五時までです。 | kuji kara go ji made desu. | It's from nine to five.
何時に終わりますか。 | nanji ni owarimasu ka. | What time does it end?
あと五分です。 | ato go fun desu. | Five more minutes.
もう時間です。 | mou jikan desu. | It's time.
時間がありません。 | jikan ga arimasen. | There's no time.
まだ早いです。 | mada hayai desu. | It's still early.
もう遅いです。 | mou osoi desu. | It's already late.
昨日は忙しかったです。 | kinou wa isogashikatta desu. | I was busy yesterday.
明日は休みです。 | ashita wa yasumi desu. | Tomorrow is my day off.
明後日帰ります。 | asatte kaerimasu. | I'm going home the day after tomorrow.
毎朝六時に起きます。 | maiasa roku ji ni okimasu. | I get up at six every morning.
週に三回運動します。 | shuu ni san kai undou shimasu. | I exercise three times a week.
先週京都に行きました。 | senshuu kyouto ni ikimashita. | I went to Kyoto last week.
来年日本に行きたいです。 | rainen nihon ni ikitai desu. | I want to go to Japan next year.
三日前に着きました。 | mikka mae ni tsukimashita. | I arrived three days ago.
一時間ぐらいかかります。 | ichi jikan gurai kakarimasu. | It takes about an hour.
ちょうどいい時間です。 | choudo ii jikan desu. | It's just the right time.
いつでもいいです。 | itsu demo ii desu. | Any time is fine.
時々行きます。 | tokidoki ikimasu. | I go sometimes.
急いでください。 | isoide kudasai. | Please hurry.
急がなくてもいいですよ。 | isoganakute mo ii desu yo. | You don't have to hurry.
間に合いました。 | maniaimashita. | I made it in time.

# At home and daily life
顔を洗います。 | kao o araimasu. | I wash my face.
歯を磨きます。 | ha o migakimasu. | I brush my teeth.
シャワーを浴びます。 | shawaa o abimasu. | I take a shower.
朝ご飯を食べましたか。 | asagohan o tabemashita ka. | Did you eat breakfast?
朝ご飯はパンとコーヒーです。 | asagohan wa pan to koohii desu. | Breakfast is bread and coffee.
もう起きる時間だよ。 | mou okiru jikan da yo. | It's time to get up. (casual)
仕事に行きます。 | shigoto ni ikimasu. | I go to work.
家に帰ります。 | ie ni kaerimasu. | I go home.
晩ご飯は何がいい？ | bangohan wa nani ga ii? | What do you want for dinner? (casual)
ご飯ができたよ。 | gohan ga dekita yo. | Food's ready! (casual)
料理をします。 | ryouri o shimasu. | I cook.
皿を洗ってください。 | sara o aratte kudasai. | Please wash the dishes.
部屋を掃除します。 | heya o souji shimasu. | I clean the room.
洗濯をしなければなりません。 | sentaku o shinakereba narimasen. | I have to do the laundry.
ゴミを出してください。 | gomi o dashite kudasai. | Please take out the trash.
電気を消してください。 | denki o keshite kudasai. | Please turn off the light.
電気をつけてください。 | denki o tsukete kudasai. | Please turn on the light.
窓を開けてもいいですか。 | mado o akete mo ii desu ka. | May I open the window?
ドアを閉めてください。 | doa o shimete kudasai. | Please close the door.
鍵をかけましたか。 | kagi o kakemashita ka. | Did you lock the door?
鍵をなくしました。 | kagi o nakushimashita. | I lost my key.
靴を脱いでください。 | kutsu o nuide kudasai. | Please take off your shoes.
お風呂に入ります。 | ofuro ni hairimasu. | I take a bath.
テレビを見ています。 | terebi o mite imasu. | I'm watching TV.
音楽を聞いています。 | ongaku o kiite imasu. | I'm listening to music.
早く寝たほうがいいですよ。 | hayaku neta hou ga ii desu yo. | You should go to bed early.
よく眠れましたか。 | yoku nemuremashita ka. | Did you sleep well?
買い物に行ってきます。 | kaimono ni itte kimasu. | I'm going shopping, back soon.
荷物が届きました。 | nimotsu ga todokimashita. | A package arrived.
家でゆっくりします。 | ie de yukkuri shimasu. | I'll relax at home.
今日は何もしたくないです。 | kyou wa nani mo shitakunai desu. | I don't want to do anything today.
散歩に行きましょう。 | sanpo ni ikimashou. | Let's go for a walk.
猫にえさをあげましたか。 | neko ni esa o agemashita ka. | Did you feed the cat?
トイレはどこですか。 | toire wa doko desu ka. | Where is the bathroom?

# Eating out
予約をしています。 | yoyaku o shite imasu. | I have a reservation.
予約していません。 | yoyaku shite imasen. | I don't have a reservation.
何名様ですか。 | nanmei sama desu ka. | How many people? (said by staff)
二人です。 | futari desu. | Two people.
メニューをください。 | menyuu o kudasai. | A menu, please.
英語のメニューはありますか。 | eigo no menyuu wa arimasu ka. | Do you have an English menu?
おすすめは何ですか。 | osusume wa nan desu ka. | What do you recommend?
これをください。 | kore o kudasai. | I'll have this, please.
これと、これをお願いします。 | kore to, kore o onegai shimasu. | This and this, please.
注文してもいいですか。 | chuumon shite mo ii desu ka. | May I order?
ご注文はお決まりですか。 | gochuumon wa okimari desu ka. | Have you decided on your order? (said by staff)
まだ決まっていません。 | mada kimatte imasen. | I haven't decided yet.
私も同じものをお願いします。 | watashi mo onaji mono o onegai shimasu. | I'll have the same, please.
飲み物は何にしますか。 | nomimono wa nani ni shimasu ka. | What would you like to drink?
ビールを一つください。 | biiru o hitotsu kudasai. | One beer, please.
温かいお茶をお願いします。 | atatakai ocha o onegai shimasu. | Hot tea, please.
いただきます。 | itadakimasu. | Thank you for the food. (before eating)
ごちそうさまでした。 | gochisou sama deshita. | Thank you for the meal. (after eating)
乾杯！ | kanpai! | Cheers!
おいしいです。 | oishii desu. | It's delicious.
とてもおいしかったです。 | totemo oishikatta desu. | It was very delicious.
ちょっと辛いです。 | chotto karai desu. | It's a little spicy.
甘すぎます。 | ama sugimasu. | It's too sweet.
熱いので気をつけてください。 | atsui node ki o tsukete kudasai. | It's hot, so please be careful.
卵アレルギーがあります。 | tamago arerugii ga arimasu. | I'm allergic to eggs.
これは何が入っていますか。 | kore wa nani ga haitte imasu ka. | What's in this?
おかわりをお願いします。 | okawari o onegai shimasu. | A refill, please.
お箸をもらえますか。 | ohashi o moraemasu ka. | Could I have chopsticks?
フォークはありますか。 | fooku wa arimasu ka. | Do you have a fork?
食べたことがありません。 | tabeta koto ga arimasen. | I've never eaten it.
食べてみてください。 | tabete mite kudasai. | Please try it.
もうお腹いっぱいです。 | mou onaka ippai desu. | I'm already full.
お会計をお願いします。 | okaikei o onegai shimasu. | The check, please.
別々に払えますか。 | betsubetsu ni haraemasu ka. | Can we pay separately?
一緒にお願いします。 | issho ni onegai shimasu. | Together, please.
私が払います。 | watashi ga haraimasu. | I'll pay.
今日は私のおごりです。 | kyou wa watashi no ogori desu. | It's my treat today.
持ち帰りでお願いします。 | mochikaeri de onegai shimasu. | To go, please.
店内で食べます。 | tennai de tabemasu. | I'll eat here.
お酒は飲めません。 | osake wa nomemasen. | I can't drink alcohol.

# Shopping
いくらですか。 | ikura desu ka. | How much is it?
全部でいくらですか。 | zenbu de ikura desu ka. | How much is it altogether?
これはいくらですか。 | kore wa ikura desu ka. | How much is this?
高いですね。 | takai desu ne. | That's expensive.
もう少し安いのはありますか。 | mou sukoshi yasui no wa arimasu ka. | Do you have a slightly cheaper one?
安いですね。 | yasui desu ne. | That's cheap.
見ているだけです。 | mite iru dake desu. | I'm just looking.
何かお探しですか。 | nanika osagashi desu ka. | Are you looking for something? (said by staff)
シャツを探しています。 | shatsu o sagashite imasu. | I'm looking for a shirt.
試着してもいいですか。 | shichaku shite mo ii desu ka. | May I try it on?
ちょっと小さいです。 | chotto chiisai desu. | It's a little small.
大きいサイズはありますか。 | ookii saizu wa arimasu ka. | Do you have a larger size?
ほかの色はありますか。 | hoka no iro wa arimasu ka. | Do you have other colors?
これにします。 | kore ni shimasu. | I'll take this one.
やっぱりやめます。 | yappari yamemasu. | On second thought, I'll pass.
カードで払えますか。 | kaado de haraemasu ka. | Can I pay by card?
現金だけです。 | genkin dake desu. | Cash only.
袋はいりますか。 | fukuro wa irimasu ka. | Do you need a bag?
袋はいりません。 | fukuro wa irimasen. | I don't need a bag.
レシートをください。 | reshiito o kudasai. | A receipt, please.
返品できますか。 | henpin dekimasu ka. | Can I return this?
プレゼント用に包んでください。 | purezentoyou ni tsutsunde kudasai. | Please wrap it as a gift.
売り切れです。 | urikire desu. | It's sold out.
どこで買えますか。 | doko de kaemasu ka. | Where can I buy it?
何時まで開いていますか。 | nanji made aite imasu ka. | What time are you open until?
セールは明日までです。 | seeru wa ashita made desu. | The sale is until tomorrow.
これは日本製ですか。 | kore wa nihonsei desu ka. | Is this made in Japan?
もう一つください。 | mou hitotsu kudasai. | One more, please.
免税になりますか。 | menzei ni narimasu ka. | Is it tax-free?

# Directions and getting around
駅はどこですか。 | eki wa doko desu ka. | Where is the station?
すみません、道に迷いました。 | sumimasen, michi ni mayoimashita. | Excuse me, I'm lost.
この近くにコンビニはありますか。 | kono chikaku ni konbini wa arimasu ka. | Is there a convenience store near here?
まっすぐ行ってください。 | massugu itte kudasai. | Please go straight.
次の角を右に曲がってください。 | tsugi no kado o migi ni magatte kudasai. | Please turn right at the next corner.
信号を左に曲がります。 | shingou o hidari ni magarimasu. | Turn left at the traffic light.
橋を渡ってください。 | hashi o watatte kudasai. | Please cross the bridge.
銀行の隣です。 | ginkou no tonari desu. | It's next to the bank.
駅の前にあります。 | eki no mae ni arimasu. | It's in front of the station.
郵便局の向かいです。 | yuubinkyoku no mukai desu. | It's across from the post office.
ここから遠いですか。 | koko kara tooi desu ka. | Is it far from here?
歩いて十分です。 | aruite juppun desu. | It's ten minutes on foot.
すぐそこです。 | sugu soko desu. | It's right there.
地図を見せてください。 | chizu o misete kudasai. | Please show me the map.
東京駅までお願いします。 | toukyou eki made onegai shimasu. | To Tokyo Station, please.
この電車は新宿に行きますか。 | kono densha wa shinjuku ni ikimasu ka. | Does this train go to Shinjuku?
どこで乗り換えますか。 | doko de norikaemasu ka. | Where do I change trains?
次の駅で降ります。 | tsugi no eki de orimasu. | I'm getting off at the next station.
切符を二枚ください。 | kippu o nimai kudasai. | Two tickets, please.
次の電車は何時ですか。 | tsugi no densha wa nanji desu ka. | What time is the next train?
何番線ですか。 | nanbansen desu ka. | Which platform is it?
電車が遅れています。 | densha ga okurete imasu. | The train is delayed.
終電に乗り遅れました。 | shuuden ni nori okuremashita. | I missed the last train.
バス停はどこですか。 | basutei wa doko desu ka. | Where is the bus stop?
このバスは空港に行きますか。 | kono basu wa kuukou ni ikimasu ka. | Does this bus go to the airport?
ここで止めてください。 | koko de tomete kudasai. | Please stop here.
タクシーを呼んでください。 | takushii o yonde kudasai. | Please call a taxi.
この席は空いていますか。 | kono seki wa aite imasu ka. | Is this seat free?
ここに座ってもいいですか。 | koko ni suwatte mo ii desu ka. | May I sit here?
どうぞ座ってください。 | douzo suwatte kudasai. | Please have a seat.
道が混んでいます。 | michi ga konde imasu. | The road is crowded.
自転車で行きます。 | jitensha de ikimasu. | I'm going by bicycle.
車で三十分かかります。 | kuruma de sanjuppun kakarimasu. | It takes thirty minutes by car.
駐車場はありますか。 | chuushajou wa arimasu ka. | Is there a parking lot?
もうすぐ着きます。 | mou sugu tsukimasu. | I'll be there soon.

# Travel and hotels
予約したいのですが。 | yoyaku shitai no desu ga. | I'd like to make a reservation.
部屋は空いていますか。 | heya wa aite imasu ka. | Do you have a room available?
一泊いくらですか。 | ippaku ikura desu ka. | How much is it for one night?
二泊したいです。 | nihaku shitai desu. | I'd like to stay two nights.
チェックインをお願いします。 | chekku in o onegai shimasu. | I'd like to check in, please.
チェックアウトは何時ですか。 | chekkuauto wa nanji desu ka. | What time is checkout?
朝食は付いていますか。 | choushoku wa tsuite imasu ka. | Is breakfast included?
荷物を預かってもらえますか。 | nimotsu o azukatte moraemasu ka. | Could you keep my luggage?
鍵が開きません。 | kagi ga akimasen. | The lock won't open.
お湯が出ません。 | oyu ga demasen. | There's no hot water.
エアコンが壊れています。 | eakon ga kowarete imasu. | The air conditioner is broken.
部屋を替えてもらえますか。 | heya o kaete moraemasu ka. | Could I change rooms?
パスポートを見せてください。 | pasupooto o misete kudasai. | Please show me your passport.
観光で来ました。 | kankou de kimashita. | I'm here for sightseeing.
一週間滞在します。 | isshuukan taizai shimasu. | I'm staying for a week.
写真を撮ってもいいですか。 | shashin o totte mo ii desu ka. | May I take a photo?
写真を撮ってもらえますか。 | shashin o totte moraemasu ka. | Could you take a photo for me?
入場料はいくらですか。 | nyuujouryou wa ikura desu ka. | How much is the entrance fee?
お土産を買いたいです。 | omiyage o kaitai desu. | I want to buy souvenirs.
両替はどこでできますか。 | ryougae wa doko de dekimasu ka. | Where can I exchange money?
有名なお寺を見に行きます。 | yuumei na otera o mi ni ikimasu. | I'm going to see a famous temple.
どこがおすすめですか。 | doko ga osusume desu ka. | Where do you recommend?
温泉に入りたいです。 | onsen ni hairitai desu. | I want to go in a hot spring.
景色がきれいですね。 | keshiki ga kirei desu ne. | The view is beautiful.
いい思い出になりました。 | ii omoide ni narimashita. | It became a good memory.
また来たいです。 | mata kitai desu. | I want to come again.
飛行機は何時に出ますか。 | hikouki wa nanji ni demasu ka. | What time does the plane leave?
窓側の席をお願いします。 | madogawa no seki o onegai shimasu. | A window seat, please.
荷物が見つかりません。 | nimotsu ga mitsukarimasen. | I can't find my luggage.

# Work
お世話になっております。 | osewa ni natte orimasu. | Thank you for your continued support. (business greeting)
会議は何時からですか。 | kaigi wa nanji kara desu ka. | What time does the meeting start?
今、会議中です。 | ima, kaigichuu desu. | He's in a meeting now.
資料を送ります。 | shiryou o okurimasu. | I'll send the documents.
資料を確認してください。 | shiryou o kakunin shite kudasai. | Please check the documents.
確認します。 | kakunin shimasu. | I'll check.
少々お待ちください。 | shoushou omachi kudasai. | Please wait a moment. (polite)
承知しました。 | shouchi shimashita. | Understood. (formal)
かしこまりました。 | kashikomarimashita. | Certainly. (said to customers)
締め切りはいつですか。 | shimekiri wa itsu desu ka. | When is the deadline?
締め切りは金曜日です。 | shimekiri wa kinyoubi desu. | The deadline is Friday.
締め切りに間に合いません。 | shimekiri ni maniaimasen. | I won't make the deadline.
お手伝いしましょうか。 | otetsudai shimashou ka. | Shall I help you?
これをコピーしてください。 | kore o kopii shite kudasai. | Please copy this.
名刺をどうぞ。 | meishi o douzo. | Here is my business card.
今日は残業です。 | kyou wa zangyou desu. | I'm working overtime today.
休みを取りたいです。 | yasumi o toritai desu. | I'd like to take a day off.
明日休んでもいいですか。 | ashita yasunde mo ii desu ka. | May I take tomorrow off?
この仕事に慣れました。 | kono shigoto ni naremashita. | I've gotten used to this job.
仕事を探しています。 | shigoto o sagashite imasu. | I'm looking for a job.
来月から新しい仕事が始まります。 | raigetsu kara atarashii shigoto ga hajimarimasu. | My new job starts next month.
電話に出てもらえますか。 | denwa ni dete moraemasu ka. | Could you answer the phone?
担当者は誰ですか。 | tantousha wa dare desu ka. | Who is the person in charge?
問題があります。 | mondai ga arimasu. | There's a problem.
問題ありません。 | mondai arimasen. | No problem.
できるだけ早くお願いします。 | dekiru dake hayaku onegai shimasu. | As soon as possible, please.
今週中に終わらせます。 | konshuuchuu ni owarasemasu. | I'll finish it within this week.
部長に相談します。 | buchou ni soudan shimasu. | I'll consult the department manager.
ミスをしてしまいました。 | misu o shite shimaimashita. | I made a mistake.
もう一度やり直します。 | mou ichi do yarinaoshimasu. | I'll do it over again.
休憩しましょう。 | kyuukei shimashou. | Let's take a break.
この件についてどう思いますか。 | kono ken ni tsuite dou omoimasu ka. | What do you think about this matter?
ご連絡お待ちしております。 | gorenraku omachi shite orimasu. | I look forward to hearing from you.

# School and study
宿題をしなければなりません。 | shukudai o shinakereba narimasen. | I have to do my homework.
宿題を忘れました。 | shukudai o wasuremashita. | I forgot my homework.
宿題は終わりましたか。 | shukudai wa owarimashita ka. | Have you finished your homework?
テストはどうでしたか。 | tesuto wa dou deshita ka. | How was the test?
テストは難しかったです。 | tesuto wa muzukashikatta desu. | The test was difficult.
試験に合格しました。 | shiken ni goukaku shimashita. | I passed the exam.
試験に落ちました。 | shiken ni ochimashita. | I failed the exam.
図書館で勉強します。 | toshokan de benkyou shimasu. | I study at the library.
大学で何を勉強していますか。 | daigaku de nani o benkyou shite imasu ka. | What do you study at university?
経済を専攻しています。 | keizai o senkou shite imasu. | I'm majoring in economics.
先生に聞いてみます。 | sensei ni kiite mimasu. | I'll try asking the teacher.
授業は九時に始まります。 | jugyou wa kuji ni hajimarimasu. | Class starts at nine.
教科書の十ページを開いてください。 | kyoukasho no juppeeji o hiraite kudasai. | Please open your textbook to page ten.
静かにしてください。 | shizuka ni shite kudasai. | Please be quiet.
聞いてください。 | kiite kudasai. | Please listen.
答えがわかりません。 | kotae ga wakarimasen. | I don't know the answer.
それは間違いです。 | sore wa machigai desu. | That is a mistake.
ペンを貸してください。 | pen o kashite kudasai. | Please lend me a pen.
本を返しました。 | hon o kaeshimashita. | I returned the book.
一緒に勉強しませんか。 | issho ni benkyou shimasen ka. | Would you like to study together?
この問題を教えてください。 | kono mondai o oshiete kudasai. | Please show me how to do this problem.
去年大学を卒業しました。 | kyonen daigaku o sotsugyou shimashita. | I graduated from university last year.
日本に留学したいです。 | nihon ni ryuugaku shitai desu. | I want to study abroad in Japan.
N5の試験を受けます。 | enugo no shiken o ukemasu. | I'm taking the N5 exam.
毎日少しずつ勉強します。 | mainichi sukoshi zutsu benkyou shimasu. | I study a little every day.
名前をここに書いてください。 | namae o koko ni kaite kudasai. | Please write your name here.

# Phone and internet
もしもし。 | moshimoshi. | Hello? (on the phone)
田中さんはいらっしゃいますか。 | tanaka san wa irasshaimasu ka. | Is Mr. Tanaka there?
田中と申します。 | tanaka to moushimasu. | My name is Tanaka. (humble)
後でかけ直します。 | ato de kake naoshimasu. | I'll call back later.
電話番号を教えてください。 | denwa bangou o oshiete kudasai. | Please tell me your phone number.
番号が間違っています。 | bangou ga machigatte imasu. | You have the wrong number.
メッセージを残せますか。 | messeeji o nokosemasu ka. | Can I leave a message?
よく聞こえません。 | yoku kikoemasen. | I can't hear you well.
電話してください。 | denwa shite kudasai. | Please call me.
メールを送りました。 | meeru o okurimashita. | I sent an email.
メールアドレスは何ですか。 | meeru adoresu wa nan desu ka. | What is your email address?
返事が遅くなってごめんなさい。 | henji ga osoku natte gomen nasai. | Sorry for the late reply.
連絡先を交換しませんか。 | renraku saki o koukan shimasen ka. | Shall we exchange contact details?
写真を送ってください。 | shashin o okutte kudasai. | Please send me the photo.
充電が切れそうです。 | juuden ga kire sou desu. | My battery is about to die.
充電してもいいですか。 | juuden shite mo ii desu ka. | May I charge my phone?
インターネットが遅いです。 | intaanetto ga osoi desu. | The internet is slow.
パスワードを忘れました。 | pasuwaado o wasuremashita. | I forgot my password.
パスワードは何ですか。 | pasuwaado wa nan desu ka. | What is the password?
この動画を見ましたか。 | kono douga o mimashita ka. | Did you see this video?
リンクを送ります。 | rinku o okurimasu. | I'll send you the link.
携帯をなくしました。 | keitai o nakushimashita. | I lost my cell phone.
後で連絡します。 | ato de renraku shimasu. | I'll contact you later.

# Health
具合が悪いです。 | guai ga warui desu. | I don't feel well.
頭が痛いです。 | atama ga itai desu. | I have a headache.
お腹が痛いです。 | onaka ga itai desu. | My stomach hurts.
のどが痛いです。 | nodo ga itai desu. | I have a sore throat.
熱があります。 | netsu ga arimasu. | I have a fever.
風邪をひきました。 | kaze o hikimashita. | I caught a cold.
咳が止まりません。 | seki ga tomarimasen. | I can't stop coughing.
吐き気がします。 | hakike ga shimasu. | I feel nauseous.
めまいがします。 | memai ga shimasu. | I feel dizzy.
足をけがしました。 | ashi o kega shimashita. | I hurt my leg.
どこが痛いですか。 | doko ga itai desu ka. | Where does it hurt?
ここが痛いです。 | koko ga itai desu. | It hurts here.
いつからですか。 | itsu kara desu ka. | Since when?
昨日からです。 | kinou kara desu. | Since yesterday.
病院に行ったほうがいいです。 | byouin ni itta hou ga ii desu. | You should go to the hospital.
医者に診てもらいたいです。 | isha ni mite moraitai desu. | I want to see a doctor.
薬を飲みましたか。 | kusuri o nomimashita ka. | Did you take your medicine?
この薬は一日三回飲んでください。 | kono kusuri wa ichinichi sankai nonde kudasai. | Please take this medicine three times a day.
薬局はどこですか。 | yakkyoku wa doko desu ka. | Where is the pharmacy?
アレルギーがあります。 | arerugii ga arimasu. | I have an allergy.
妊娠しています。 | ninshin shite imasu. | I'm pregnant.
少し休んだほうがいいですよ。 | sukoshi yasunda hou ga ii desu yo. | You should rest a little.
もう大丈夫です。 | mou daijoubu desu. | I'm fine now.
だいぶよくなりました。 | daibu yoku narimashita. | I'm much better.
健康のために走っています。 | kenkou no tame ni hashitte imasu. | I run for my health.
無理をしないでください。 | muri o shinaide kudasai. | Please don't overdo it.
体に気をつけてください。 | karada ni ki o tsukete kudasai. | Please take care of your health.

# Emergencies
助けて！ | tasukete! | Help!
助けてください。 | tasukete kudasai. | Please help me.
危ない！ | abunai! | Watch out!
救急車を呼んでください。 | kyuukyuusha o yonde kudasai. | Please call an ambulance.
警察を呼んでください。 | keisatsu o yonde kudasai. | Please call the police.
火事です！ | kaji desu! | There's a fire!
地震です。 | jishin desu. | It's an earthquake.
逃げてください。 | nigete kudasai. | Please get away.
財布を盗まれました。 | saifu o nusumaremashita. | My wallet was stolen.
パスポートをなくしました。 | pasupooto o nakushimashita. | I lost my passport.
交番はどこですか。 | kouban wa doko desu ka. | Where is the police box?
事故がありました。 | jiko ga arimashita. | There was an accident.
息ができません。 | iki ga dekimasen. | I can't breathe.
子供がいなくなりました。 | kodomo ga inaku narimashita. | My child is missing.
大使館に連絡したいです。 | taishikan ni renraku shitai desu. | I want to contact the embassy.
英語が話せる人はいますか。 | eigo ga hanaseru hito wa imasu ka. | Is there anyone who can speak English?
緊急です。 | kinkyuu desu. | It's an emergency.
触らないでください。 | sawaranaide kudasai. | Please don't touch it.
やめてください。 | yamete kudasai. | Please stop.

# Weather and seasons
今日はいい天気ですね。 | kyou wa ii tenki desu ne. | Nice weather today, isn't it?
今日は暑いですね。 | kyou wa atsui desu ne. | It's hot today, isn't it?
外は寒いです。 | soto wa samui desu. | It's cold outside.
涼しくなりましたね。 | suzushiku narimashita ne. | It's gotten cool, hasn't it?
雨が降っています。 | ame ga futte imasu. | It's raining.
雨が降りそうです。 | ame ga furi sou desu. | It looks like it's going to rain.
傘を持っていますか。 | kasa o motte imasu ka. | Do you have an umbrella?
傘を持って行ったほうがいいです。 | kasa o motte itta hou ga ii desu. | You should take an umbrella.
風が強いです。 | kaze ga tsuyoi desu. | The wind is strong.
曇っています。 | kumotte imasu. | It's cloudy.
晴れました。 | haremashita. | It cleared up.
台風が来ています。 | taifuu ga kite imasu. | A typhoon is coming.
蒸し暑いです。 | mushiatsui desu. | It's hot and humid.
明日の天気はどうですか。 | ashita no tenki wa dou desu ka. | What's the weather like tomorrow?
明日は晴れるでしょう。 | ashita wa hareru deshou. | It will probably be sunny tomorrow.
春が一番好きです。 | haru ga ichiban suki desu. | I like spring best.
桜が咲いています。 | sakura ga saite imasu. | The cherry blossoms are in bloom.
夏は海に行きます。 | natsu wa umi ni ikimasu. | In summer I go to the sea.
秋は葉がきれいです。 | aki wa ha ga kirei desu. | The leaves are beautiful in autumn.
冬は日が短いです。 | fuyu wa hi ga mijikai desu. | The days are short in winter.
だんだん暖かくなってきました。 | dandan atatakaku natte kimashita. | It's gradually getting warmer.

# Hobbies and free time
暇なとき、何をしますか。 | hima na toki, nani o shimasu ka. | What do you do in your free time?
映画を見るのが好きです。 | eiga o miru no ga suki desu. | I like watching movies.
どんな音楽を聞きますか。 | donna ongaku o kikimasu ka. | What kind of music do you listen to?
ギターが弾けます。 | gitaa ga hikemasu. | I can play the guitar.
サッカーをします。 | sakkaa o shimasu. | I play soccer.
スポーツは得意じゃないです。 | supootsu wa tokui ja nai desu. | I'm not good at sports.
週末は何をしましたか。 | shuumatsu wa nani o shimashita ka. | What did you do on the weekend?
週末は友達と出かけました。 | shuumatsu wa tomodachi to dekakemashita. | I went out with a friend on the weekend.
アニメが好きです。 | anime ga suki desu. | I like anime.
好きなアニメは何ですか。 | suki na anime wa nan desu ka. | What is your favorite anime?
漫画を読むのが好きです。 | manga o yomu no ga suki desu. | I like reading manga.
ゲームをするのが好きです。 | geemu o suru no ga suki desu. | I like playing games.
写真を撮るのが趣味です。 | shashin o toru no ga shumi desu. | Taking photos is my hobby.
料理が上手ですね。 | ryouri ga jouzu desu ne. | You're good at cooking.
最近、何か面白い本を読みましたか。 | saikin, nanika omoshiroi hon o yomimashita ka. | Have you read any interesting books lately?
その映画はもう見ました。 | sono eiga wa mou mimashita. | I've already seen that movie.
泳ぐことができますか。 | oyogu koto ga dekimasu ka. | Can you swim?
山に登ったことがあります。 | yama ni nobotta koto ga arimasu. | I've climbed a mountain.
カラオケに行きたいです。 | karaoke ni ikitai desu. | I want to go to karaoke.
絵を描くのが好きです。 | e o kaku no ga suki desu. | I like drawing pictures.
毎週ジムに行っています。 | maishuu jimu ni itte imasu. | I go to the gym every week.
どのチームを応援していますか。 | dono chiimu o ouen shite imasu ka. | Which team do you support?
私たちのチームが勝ちました。 | watashitachi no chiimu ga kachimashita. | Our team won.
試合に負けました。 | shiai ni makemashita. | We lost the game.

# Making plans
明日、暇ですか。 | ashita, hima desu ka. | Are you free tomorrow?
一緒に行きませんか。 | issho ni ikimasen ka. | Won't you come with me?
一緒に昼ご飯を食べませんか。 | issho ni hirugohan o tabemasen ka. | Would you like to have lunch together?
コーヒーでも飲みませんか。 | koohii demo nomimasen ka. | How about some coffee?
どこで会いましょうか。 | doko de aimashou ka. | Where shall we meet?
何時に会いましょうか。 | nanji ni aimashou ka. | What time shall we meet?
駅で会いましょう。 | eki de aimashou. | Let's meet at the station.
六時はどうですか。 | roku ji wa dou desu ka. | How about six o'clock?
土曜日はちょっと都合が悪いです。 | doyoubi wa chotto tsugou ga warui desu. | Saturday doesn't really work for me.
日曜日なら大丈夫です。 | nichiyoubi nara daijoubu desu. | Sunday is fine.
喜んで行きます。 | yorokonde ikimasu. | I'd be glad to go.
行けたら行きます。 | iketara ikimasu. | I'll go if I can.
行けなくなりました。 | ikenaku narimashita. | I can't go anymore.
また今度にしましょう。 | mata kondo ni shimashou. | Let's do it another time.
また誘ってください。 | mata sasotte kudasai. | Please invite me again.
用事があります。 | youji ga arimasu. | I have something to do.
もう予定があります。 | mou yotei ga arimasu. | I already have plans.
予定を変えてもいいですか。 | yotei o kaete mo ii desu ka. | May I change the plan?
約束ですよ。 | yakusoku desu yo. | It's a promise.
約束を忘れないでください。 | yakusoku o wasurenaide kudasai. | Please don't forget our appointment.
少し遅れます。 | sukoshi okuremasu. | I'll be a little late.
今向かっています。 | ima mukatte imasu. | I'm on my way now.
もう着きました。 | mou tsukimashita. | I've already arrived.
パーティーに来てください。 | paatii ni kite kudasai. | Please come to the party.
誰が来ますか。 | dare ga kimasu ka. | Who is coming?
映画を見に行きましょう。 | eiga o mi ni ikimashou. | Let's go see a movie.

# Requests and permission
お願いします。 | onegai shimasu. | Please. (asking for something)
お願いがあります。 | onegai ga arimasu. | I have a favor to ask.
手伝ってください。 | tetsudatte kudasai. | Please help me with this.
手伝ってもらえますか。 | tetsudatte moraemasu ka. | Could you help me?
これを持ってください。 | kore o motte kudasai. | Please hold this.
見せてください。 | misete kudasai. | Please show me.
入ってもいいですか。 | haitte mo ii desu ka. | May I come in?
どうぞ入ってください。 | douzo haitte kudasai. | Please come in.
借りてもいいですか。 | karite mo ii desu ka. | May I borrow it?
使ってもいいですか。 | tsukatte mo ii desu ka. | May I use it?
トイレを借りてもいいですか。 | toire o karite mo ii desu ka. | May I use your bathroom?
ここでたばこを吸ってはいけません。 | koko de tabako o sutte wa ikemasen. | You must not smoke here.
ここで写真を撮らないでください。 | koko de shashin o toranaide kudasai. | Please don't take photos here.
教えてください。 | oshiete kudasai. | Please tell me.
やり方を教えてください。 | yarikata o oshiete kudasai. | Please teach me how to do it.
取ってもらえますか。 | totte moraemasu ka. | Could you pass it to me?
塩を取ってください。 | shio o totte kudasai. | Please pass the salt.
待っていてください。 | matte ite kudasai. | Please be waiting for me.
ついて来てください。 | tsuite kite kudasai. | Please follow me.
急いでもらえますか。 | isoide moraemasu ka. | Could you hurry?
ここにサインしてください。 | koko ni sain shite kudasai. | Please sign here.
もう少し時間をください。 | mou sukoshi jikan o kudasai. | Please give me a little more time.
考えさせてください。 | kangaesasete kudasai. | Please let me think about it.
私にやらせてください。 | watashi ni yarasete kudasai. | Please let me do it.
誰にも言わないでください。 | dare ni mo iwanaide kudasai. | Please don't tell anyone.
忘れないでください。 | wasurenaide kudasai. | Please don't forget.
荷物を見ていてもらえますか。 | nimotsu o mite ite moraemasu ka. | Could you watch my bags?
写真を見てもいいですか。 | shashin o mite mo ii desu ka. | May I look at the photos?
声を小さくしてください。 | koe o chiisaku shite kudasai. | Please lower your voice.
通してください。 | tooshite kudasai. | Please let me through.

# Opinions and agreeing
私もそう思います。 | watashi mo sou omoimasu. | I think so too.
私はそう思いません。 | watashi wa sou omoimasen. | I don't think so.
賛成です。 | sansei desu. | I agree.
反対です。 | hantai desu. | I disagree.
その通りです。 | sono toori desu. | That's exactly right.
いい考えですね。 | ii kangae desu ne. | That's a good idea.
どちらも好きです。 | dochira mo suki desu. | I like both.
こっちのほうが好きです。 | kotchi no hou ga suki desu. | I like this one better.
それは違うと思います。 | sore wa chigau to omoimasu. | I think that's different. / I think that's wrong.
簡単だと思います。 | kantan da to omoimasu. | I think it's easy.
難しいと思います。 | muzukashii to omoimasu. | I think it's difficult.
大切なことだと思います。 | taisetsu na koto da to omoimasu. | I think it's important.
やってみましょう。 | yatte mimashou. | Let's try it.
やってみたいです。 | yatte mitai desu. | I'd like to try it.
やめたほうがいいです。 | yameta hou ga ii desu. | You'd better not do it.
心配しなくてもいいと思います。 | shinpai shinakute mo ii to omoimasu. | I don't think you need to worry.
正直に言うと、好きじゃないです。 | shoujiki ni iu to, suki ja nai desu. | To be honest, I don't like it.
人によって違います。 | hito ni yotte chigaimasu. | It depends on the person.
それは知りませんでした。 | sore wa shirimasen deshita. | I didn't know that.
聞いたことがあります。 | kiita koto ga arimasu. | I've heard of it.
聞いたことがありません。 | kiita koto ga arimasen. | I've never heard of it.
意味がないと思います。 | imi ga nai to omoimasu. | I think it's pointless.
どちらかと言うと、海のほうが好きです。 | dochira ka to iu to, umi no hou ga suki desu. | If I had to choose, I prefer the sea.
確かにそうですね。 | tashika ni sou desu ne. | You certainly have a point.
気に入りました。 | ki ni hairimashita. | I like it. (after trying or seeing it)
あまり好きじゃないです。 | amari suki ja nai desu. | I don't like it very much.
はっきり覚えていません。 | hakkiri oboete imasen. | I don't remember clearly.
信じられません。 | shinjiraremasen. | I can't believe it.
信じてください。 | shinjite kudasai. | Please believe me.
決められません。 | kimeraremasen. | I can't decide.

# Casual talk with friends
何してるの？ | nani shiteru no? | What are you doing?
どこ行くの？ | doko iku no? | Where are you going?
どうしたの？ | dou shita no? | What's wrong?
何食べる？ | nani taberu? | What do you want to eat?
一緒に行こう。 | issho ni ikou. | Let's go together.
早く行こう。 | hayaku ikou. | Come on, let's go.
ちょっと待って。 | chotto matte. | Wait a sec.
わかった。 | wakatta. | Got it.
知らない。 | shiranai. | I don't know.
覚えてる？ | oboeteru? | Do you remember?
忘れちゃった。 | wasurechatta. | I forgot.
もう帰る。 | mou kaeru. | I'm going home now.
めっちゃおいしい！ | metcha oishii! | This is so good!
マジで？ | maji de? | Seriously?
やばい！ | yabai! | Oh no! / Wow!
いいじゃん。 | ii jan. | Sounds good to me.
別にいいよ。 | betsu ni ii yo. | I don't mind.
ずるい！ | zurui! | That's not fair!
ほっといて。 | hottoite. | Leave me alone.
ふざけないで。 | fuzakenaide. | Don't mess around.
頑張ってね。 | ganbatte ne. | Good luck!
任せて。 | makasete. | Leave it to me.
また遊ぼう。 | mata asobou. | Let's hang out again.
今どこ？ | ima doko? | Where are you now?
もうすぐ着くよ。 | mou sugu tsuku yo. | I'm almost there.
疲れたなあ。 | tsukareta naa. | I'm so tired.
久しぶりに会いたいな。 | hisashiburi ni aitai na. | I'd love to see you after all this time.
大丈夫だよ。 | daijoubu da yo. | It's okay.
なんとかなるよ。 | nan to ka naru yo. | It'll work out somehow.
すごくない？ | sugoku nai? | Isn't that amazing?
それな。 | sore na. | Exactly. (slang)
とりあえず食べよう。 | toriaezu tabeyou. | Let's just eat for now.

# Describing people and things
大きい犬ですね。 | ookii inu desu ne. | That's a big dog.
とてもきれいな人です。 | totemo kirei na hito desu. | She's a very beautiful person.
親切な人です。 | shinsetsu na hito desu. | He's a kind person.
背が高いです。 | se ga takai desu. | He's tall.
髪が長いです。 | kami ga nagai desu. | She has long hair.
眼鏡をかけています。 | megane o kakete imasu. | He's wearing glasses.
赤いシャツを着ています。 | akai shatsu o kite imasu. | She's wearing a red shirt.
父は厳しいです。 | chichi wa kibishii desu. | My father is strict.
この町は静かです。 | kono machi wa shizuka desu. | This town is quiet.
部屋が広いですね。 | heya ga hiroi desu ne. | The room is spacious, isn't it?
新しい車を買いました。 | atarashii kuruma o kaimashita. | I bought a new car.
この本は面白いです。 | kono hon wa omoshiroi desu. | This book is interesting.
この道は狭いです。 | kono michi wa semai desu. | This road is narrow.
東京は人が多いです。 | toukyou wa hito ga ooi desu. | There are a lot of people in Tokyo.
彼は約束を守る人です。 | kare wa yakusoku o mamoru hito desu. | He's someone who keeps his promises.
姉は歌が上手です。 | ane wa uta ga jouzu desu. | My older sister is good at singing.
父に似ています。 | chichi ni nite imasu. | I look like my father.
このかばんは重いです。 | kono kaban wa omoi desu. | This bag is heavy.
同じですか。 | onaji desu ka. | Is it the same?
全然違います。 | zenzen chigaimasu. | It's completely different.
本物みたいです。 | honmono mitai desu. | It looks like the real thing.
この店は人気があります。 | kono mise wa ninki ga arimasu. | This shop is popular.
とても便利です。 | totemo benri desu. | It's very convenient.
壊れています。 | kowarete imasu. | It's broken.
柔らかくておいしいです。 | yawarakakute oishii desu. | It's soft and tasty.
色が明るいです。 | iro ga akarui desu. | The color is bright.

# Celebrations and set phrases
お誕生日おめでとうございます。 | otanjoubi omedetou gozaimasu. | Happy birthday.
あけましておめでとうございます。 | akemashite omedetou gozaimasu. | Happy New Year. (after January 1)
よいお年を。 | yoi otoshio. | Have a good New Year. (before January 1)
今年もよろしくお願いします。 | kotoshi mo yoroshiku onegai shimasu. | I look forward to another year with you.
メリークリスマス。 | merii kurisumasu. | Merry Christmas.
ご結婚おめでとうございます。 | gokekkon omedetou gozaimasu. | Congratulations on your marriage.
ご卒業おめでとうございます。 | gosotsugyou omedetou gozaimasu. | Congratulations on your graduation.
これ、つまらないものですが。 | kore, tsumaranai mono desu ga. | It's just a small something. (giving a gift)
プレゼントをもらいました。 | purezento o moraimashita. | I got a present.
開けてもいいですか。 | akete mo ii desu ka. | May I open it?
お体を大切に。 | okarada o taisetsu ni. | Please look after yourself.
ご愁傷様です。 | goshuushou sama desu. | My condolences.
それはお気の毒に。 | sore wa okinodoku ni. | I'm sorry to hear that.
おかげで助かりました。 | okage de tasukarimashita. | Thanks to you, I was saved.
どうぞご遠慮なく。 | douzo goenryo naku. | Please don't hesitate.
遠慮しないでください。 | enryo shinaide kudasai. | Please don't hold back.
お互い頑張りましょう。 | otagai ganbarimashou. | Let's both do our best.
継続は力なり。 | keizoku wa chikara nari. | Persistence is power. (proverb)
七転び八起き。 | nanakorobi yaoki. | Fall seven times, get up eight. (proverb)
猿も木から落ちる。 | saru mo ki kara ochiru. | Even monkeys fall from trees. (proverb)
一石二鳥です。 | issekinichou desu. | That's two birds with one stone.
百聞は一見に如かず。 | hyakubun wa ikken ni shikazu. | Seeing is believing. (proverb)
`;

window.CONVERSATIONS = `
# Meeting people
はじめまして。田中です。//はじめまして。マイクです。よろしくお願いします。 | hajimemashite. tanaka desu.//hajimemashite. maiku desu. yoroshiku onegai shimasu. | Nice to meet you. I'm Tanaka.//Nice to meet you. I'm Mike. I look forward to knowing you.
お名前は何ですか。//サラです。あなたは？ | onamae wa nan desu ka.//sara desu. anata wa? | What's your name?//I'm Sarah. And you?
どちらからいらっしゃいましたか。//カナダから来ました。 | dochira kara irasshaimashita ka.//kanada kara kimashita. | Where are you from?//I'm from Canada.
日本に来てどのくらいですか。//ちょうど半年です。 | nihon ni kite dono kurai desu ka.//choudo hantoshi desu. | How long have you been in Japan?//Exactly half a year.
お仕事は何ですか。//看護師です。病院で働いています。 | oshigoto wa nan desu ka.//kangoshi desu. byouin de hataraite imasu. | What do you do?//I'm a nurse. I work at a hospital.
学生ですか。//はい、大学生です。//何年生ですか。//三年生です。 | gakusei desu ka.//hai, daigakusei desu.//nannensei desu ka.//san nensei desu. | Are you a student?//Yes, I'm a university student.//What year are you in?//I'm a third-year.
どこに住んでいますか。//大阪に住んでいます。//いいところですね。 | doko ni sunde imasu ka.//oosaka ni sunde imasu.//ii tokoro desu ne. | Where do you live?//I live in Osaka.//That's a nice place.
兄弟はいますか。//はい、弟が二人います。 | kyoudai wa imasu ka.//hai, otouto ga futari imasu. | Do you have any siblings?//Yes, I have two younger brothers.
結婚していますか。//いいえ、独身です。 | kekkon shite imasu ka.//iie, dokushin desu. | Are you married?//No, I'm single.
何歳ですか。//いくつに見えますか。 | nansai desu ka.//ikutsu ni miemasu ka. | How old are you?//How old do I look?
日本語がお上手ですね。//いえいえ、まだまだです。 | nihongo ga ojouzu desu ne.//ie ie, madamada desu. | Your Japanese is very good.//Oh no, I still have a long way to go.
どうして日本語を勉強していますか。//日本の文化が好きだからです。 | dou shite nihongo o benkyou shite imasu ka.//nihon no bunka ga suki dakara desu. | Why are you studying Japanese?//Because I like Japanese culture.
趣味は何ですか。//写真を撮ることです。//いいですね。今度見せてください。 | shumi wa nan desu ka.//shashin o toru koto desu.//ii desu ne. kondo misete kudasai. | What's your hobby?//Taking photos.//Nice. Please show me sometime.
こちらは友達の由美です。//はじめまして。お話は聞いています。 | kochira wa tomodachi no yumi desu.//hajimemashite. ohanashi wa kiite imasu. | This is my friend Yumi.//Nice to meet you. I've heard about you.
日本は初めてですか。//いいえ、二回目です。 | nihon wa hajimete desu ka.//iie, ni kaime desu. | Is this your first time in Japan?//No, it's my second.
お会いできて嬉しいです。//こちらこそ。 | oai dekite ureshii desu.//kochira koso. | I'm glad to meet you.//The pleasure is mine.
連絡先を交換しませんか。//いいですよ。これが私の番号です。 | renraku saki o koukan shimasen ka.//ii desu yo. kore ga watashi no bangou desu. | Shall we exchange contact details?//Sure. This is my number.

# Everyday greetings
お元気ですか。//はい、元気です。田中さんは？//私も元気です。 | ogenki desu ka.//hai, genki desu. tanaka san wa?//watashi mo genki desu. | How are you?//I'm well. And you, Mr. Tanaka?//I'm well too.
おはようございます。//おはようございます。今日は早いですね。 | ohayou gozaimasu.//ohayou gozaimasu. kyou wa hayai desu ne. | Good morning.//Good morning. You're early today.
久しぶり！元気だった？//うん、元気だったよ。 | hisashiburi! genki datta?//un, genki datta yo. | Long time no see! Have you been well?//Yeah, I've been good.
最近どうですか。//仕事がとても忙しいです。 | saikin dou desu ka.//shigoto ga totemo isogashii desu. | How have you been lately?//Work is very busy.
行ってきます。//行ってらっしゃい。気をつけてね。 | itte kimasu.//itterasshai. ki o tsukete ne. | I'm off.//Have a good day. Take care.
ただいま。//おかえり。今日はどうだった？ | tadaima.//okaeri. kyou wa dou datta? | I'm home.//Welcome back. How was your day?
お先に失礼します。//お疲れ様でした。 | osaki ni shitsurei shimasu.//otsukare sama deshita. | Excuse me for leaving first.//Good work today.
そろそろ帰ります。//もう帰るんですか。//ええ、明日早いので。 | sorosoro kaerimasu.//mou kaeru n desu ka.//ee, ashita hayai node. | I'll be going soon.//You're going already?//Yes, I have an early start tomorrow.
また会いましょう。//ええ、ぜひ。 | mata aimashou.//ee, zehi. | Let's meet again.//Yes, definitely.
いい週末を。//ありがとう。あなたもね。 | ii shuumatsu o.//arigatou. anata mo ne. | Have a good weekend.//Thanks. You too.
よく眠れましたか。//はい、ぐっすり眠れました。 | yoku nemuremashita ka.//hai, gussuri nemuremashita. | Did you sleep well?//Yes, I slept soundly.
夏休みはどうでしたか。//とても楽しかったです。海に行きました。 | natsuyasumi wa dou deshita ka.//totemo tanoshikatta desu. umi ni ikimashita. | How was your summer vacation?//It was great fun. I went to the sea.
ご家族はお元気ですか。//おかげさまで、みんな元気です。 | gokazoku wa ogenki desu ka.//okage sama de, minna genki desu. | Is your family well?//Thank you for asking. Everyone is well.

# At a restaurant
いらっしゃいませ。何名様ですか。//三人です。//こちらへどうぞ。 | irasshaimase. nanmei sama desu ka.//sannin desu.//kochira e douzo. | Welcome. How many people?//Three.//This way, please.
予約はしていますか。//はい、七時に田中で予約しました。 | yoyaku wa shite imasu ka.//hai, shichiji ni tanaka de yoyaku shimashita. | Do you have a reservation?//Yes, I reserved for seven under Tanaka.
ご注文はお決まりですか。//すみません、もう少し待ってください。 | gochuumon wa okimari desu ka.//sumimasen, mou sukoshi matte kudasai. | Are you ready to order?//Sorry, please give us a little longer.
おすすめは何ですか。//今日は魚がおいしいですよ。//じゃ、それにします。 | osusume wa nan desu ka.//kyou wa sakana ga oishii desu yo.//ja, sore ni shimasu. | What do you recommend?//The fish is good today.//Then I'll have that.
お飲み物は何にしますか。//ビールを二つお願いします。 | onomimono wa nani ni shimasu ka.//biiru o futatsu onegai shimasu. | What would you like to drink?//Two beers, please.
これは辛いですか。//少し辛いです。//じゃ、別のにします。 | kore wa karai desu ka.//sukoshi karai desu.//ja, betsu no ni shimasu. | Is this spicy?//It's a little spicy.//Then I'll have something else.
これは何ですか。//豆腐です。大豆から作ります。 | kore wa nan desu ka.//toufu desu. daizu kara tsukurimasu. | What is this?//It's tofu. It's made from soybeans.
お味はいかがですか。//とてもおいしいです。 | oaji wa ikaga desu ka.//totemo oishii desu. | How is the taste?//It's very delicious.
お水をもらえますか。//はい、すぐにお持ちします。 | omizu o moraemasu ka.//hai, sugu ni omochi shimasu. | Could I have some water?//Yes, I'll bring it right away.
肉は入っていますか。//いいえ、野菜だけです。 | niku wa haitte imasu ka.//iie, yasai dake desu. | Does it have meat in it?//No, only vegetables.
おかわりはいかがですか。//もうお腹がいっぱいです。ごちそうさまでした。 | okawari wa ikaga desu ka.//mou onaka ga ippai desu. gochisou sama deshita. | Would you like seconds?//I'm full now. Thank you for the meal.
お会計をお願いします。//ご一緒ですか。//別々でお願いします。 | okaikei o onegai shimasu.//go issho desu ka.//betsubetsu de onegai shimasu. | The check, please.//Together?//Separately, please.
今日は私が払います。//いいんですか。ごちそうさまです。 | kyou wa watashi ga haraimasu.//ii n desu ka. gochisou sama desu. | I'll pay today.//Are you sure? Thank you for the treat.
すみません、これは注文していません。//申し訳ございません。すぐに確認します。 | sumimasen, kore wa chuumon shite imasen.//moushiwake gozaimasen. sugu ni kakunin shimasu. | Excuse me, I didn't order this.//I'm very sorry. I'll check right away.
店内でお召し上がりですか。//いいえ、持ち帰りです。 | tennai de omeshiagari desu ka.//iie, mochikaeri desu. | Will you be eating here?//No, it's to go.
席は空いていますか。//申し訳ありません、今は満席です。//どのくらい待ちますか。//三十分ぐらいです。 | seki wa aite imasu ka.//moushiwake arimasen, ima wa manseki desu.//dono kurai machimasu ka.//sanjuppun gurai desu. | Do you have a table?//I'm sorry, we're full right now.//How long is the wait?//About thirty minutes.
納豆を食べたことがありますか。//ありますが、苦手です。 | nattou o tabeta koto ga arimasu ka.//arimasu ga, nigate desu. | Have you ever eaten natto?//I have, but I don't care for it.
コーヒーと紅茶、どちらがいいですか。//コーヒーをお願いします。//ミルクは入れますか。//いいえ、いりません。 | koohii to koucha, dochira ga ii desu ka.//koohii o onegai shimasu.//miruku wa iremasu ka.//iie, irimasen. | Coffee or tea?//Coffee, please.//Do you take milk?//No, thank you.
何か食べられないものはありますか。//えびアレルギーがあります。 | nanika taberarenai mono wa arimasu ka.//ebi arerugii ga arimasu. | Is there anything you can't eat?//I'm allergic to shrimp.

# Shopping
いらっしゃいませ。何かお探しですか。//いいえ、見ているだけです。 | irasshaimase. nanika osagashi desu ka.//iie, mite iru dake desu. | Welcome. Are you looking for something?//No, I'm just looking.
これはいくらですか。//三千円です。//じゃ、これをください。 | kore wa ikura desu ka.//sanzen en desu.//ja, kore o kudasai. | How much is this?//It's three thousand yen.//Then I'll take it.
もう少し安いのはありますか。//はい、こちらは二千円です。 | mou sukoshi yasui no wa arimasu ka.//hai, kochira wa nisen en desu. | Do you have a slightly cheaper one?//Yes, this one is two thousand yen.
試着してもいいですか。//はい、試着室はあちらです。 | shichaku shite mo ii desu ka.//hai, shichakushitsu wa achira desu. | May I try this on?//Yes, the fitting room is over there.
サイズはいかがですか。//少し大きいです。小さいのはありますか。 | saizu wa ikaga desu ka.//sukoshi ookii desu. chiisai no wa arimasu ka. | How is the size?//It's a little big. Do you have a smaller one?
ほかの色はありますか。//青と黒があります。//青を見せてください。 | hoka no iro wa arimasu ka.//ao to kuro ga arimasu.//ao o misete kudasai. | Do you have other colors?//There's blue and black.//Please show me the blue one.
カードで払えますか。//申し訳ありません、現金だけです。 | kaado de haraemasu ka.//moushiwake arimasen, genkin dake desu. | Can I pay by card?//I'm sorry, cash only.
袋はご利用ですか。//はい、お願いします。 | fukuro wa goriyou desu ka.//hai, onegai shimasu. | Would you like a bag?//Yes, please.
お支払いはどうなさいますか。//カードでお願いします。 | oshiharai wa dou nasaimasu ka.//kaado de onegai shimasu. | How would you like to pay?//By card, please.
ポイントカードはお持ちですか。//いいえ、持っていません。 | pointo kaado wa omochi desu ka.//iie, motte imasen. | Do you have a points card?//No, I don't.
プレゼントですか。//はい、包んでもらえますか。//かしこまりました。 | purezento desu ka.//hai, tsutsunde moraemasu ka.//kashikomarimashita. | Is it a present?//Yes, could you wrap it?//Certainly.
パンはどこにありますか。//あちらの棚にあります。 | pan wa doko ni arimasu ka.//achira no tana ni arimasu. | Where is the bread?//It's on that shelf over there.
昨日買ったシャツを返したいのですが。//レシートはお持ちですか。//はい、これです。 | kinou katta shatsu o kaeshitai no desu ga.//reshiito wa omochi desu ka.//hai, kore desu. | I'd like to return a shirt I bought yesterday.//Do you have the receipt?//Yes, here it is.
何時まで開いていますか。//夜九時までです。 | nanji made aite imasu ka.//yoru kuji made desu. | Until what time are you open?//Until nine at night.
どっちがいいと思う？//赤いほうが似合うよ。 | dotchi ga ii to omou?//akai hou ga niau yo. | Which do you think is better?//The red one suits you.
高いですね。//でも、質がとてもいいんです。 | takai desu ne.//demo, shitsu ga totemo ii n desu. | It's expensive, isn't it?//But the quality is very good.
お弁当は温めますか。//はい、お願いします。 | obentou wa atatamemasu ka.//hai, onegai shimasu. | Shall I heat up your lunch box?//Yes, please.
りんごを三つください。//はい、四百五十円です。//千円でお願いします。//五百五十円のお返しです。 | ringo o mittsu kudasai.//hai, yonhyaku gojuu en desu.//sen en de onegai shimasu.//gohyaku gojuu en no okaeshi desu. | Three apples, please.//That's 450 yen.//Here's a thousand yen.//Your change is 550 yen.

# Finding your way
すみません、駅はどこですか。//この道をまっすぐ行ってください。//ありがとうございます。 | sumimasen, eki wa doko desu ka.//kono michi o massugu itte kudasai.//arigatou gozaimasu. | Excuse me, where is the station?//Go straight down this road.//Thank you.
この近くに銀行はありますか。//はい、あの角を曲がると、右側にあります。 | kono chikaku ni ginkou wa arimasu ka.//hai, ano kado o magaru to, migigawa ni arimasu. | Is there a bank near here?//Yes, turn that corner and it's on the right.
ここから遠いですか。//いいえ、歩いて五分です。 | koko kara tooi desu ka.//iie, aruite go fun desu. | Is it far from here?//No, it's a five-minute walk.
トイレはどこですか。//二階にあります。 | toire wa doko desu ka.//nikai ni arimasu. | Where is the restroom?//It's on the second floor.
道に迷ったんですか。//はい、このホテルを探しています。//一緒に行きましょう。 | michi ni mayotta n desu ka.//hai, kono hoteru o sagashite imasu.//issho ni ikimashou. | Are you lost?//Yes, I'm looking for this hotel.//Let's go together.
地図を持っていますか。//いいえ。でも、携帯で見られます。 | chizu o motte imasu ka.//iie. demo, keitai de miraremasu. | Do you have a map?//No, but I can look on my phone.
美術館へはどう行けばいいですか。//バスで行くのが一番便利です。 | bijutsukan e wa dou ikeba ii desu ka.//basu de iku no ga ichiban benri desu. | How do I get to the art museum?//The bus is the most convenient way.
どのバスに乗ればいいですか。//五番のバスです。 | dono basu ni noreba ii desu ka.//goban no basu desu. | Which bus should I take?//The number five bus.
ここはどこですか。//渋谷です。 | koko wa doko desu ka.//shibuya desu. | Where am I?//This is Shibuya.
郵便局は右ですか、左ですか。//左です。コンビニの隣ですよ。 | yuubinkyoku wa migi desu ka, hidari desu ka.//hidari desu. konbini no tonari desu yo. | Is the post office on the right or the left?//The left. It's next to the convenience store.
タクシーで行きますか。//近いから、歩きましょう。 | takushii de ikimasu ka.//chikai kara, arukimashou. | Shall we go by taxi?//It's close, so let's walk.
出口はどこですか。//あちらの階段の下です。 | deguchi wa doko desu ka.//achira no kaidan no shita desu. | Where is the exit?//It's at the bottom of those stairs.

# Trains, buses and taxis
この電車は京都に止まりますか。//いいえ、次の電車に乗ってください。 | kono densha wa kyouto ni tomarimasu ka.//iie, tsugi no densha ni notte kudasai. | Does this train stop at Kyoto?//No, please take the next one.
次の電車は何時ですか。//十時十五分です。//何番線ですか。//二番線です。 | tsugi no densha wa nanji desu ka.//juu ji juu go fun desu.//nanbansen desu ka.//ni ban sen desu. | What time is the next train?//10:15.//Which platform?//Platform two.
どこで乗り換えますか。//品川で乗り換えてください。 | doko de norikaemasu ka.//shinagawa de norikaete kudasai. | Where do I change?//Please change at Shinagawa.
京都まで一枚ください。//片道ですか、往復ですか。//往復でお願いします。 | kyouto made ichimai kudasai.//katamichi desu ka, oufuku desu ka.//oufuku de onegai shimasu. | One ticket to Kyoto, please.//One way or round trip?//Round trip, please.
この席、空いていますか。//はい、どうぞ。 | kono seki, aite imasu ka.//hai, douzo. | Is this seat free?//Yes, go ahead.
空港までどのくらいかかりますか。//道が混んでいなければ、四十分です。 | kuukou made dono kurai kakarimasu ka.//michi ga konde inakereba, yonjuppun desu. | How long does it take to the airport?//Forty minutes if the roads aren't crowded.
次で降りますか。//いいえ、その次です。 | tsugi de orimasu ka.//iie, sono tsugi desu. | Are you getting off at the next stop?//No, the one after that.
電車が止まっています。//どうしたんですか。//事故があったそうです。 | densha ga tomatte imasu.//dou shita n desu ka.//jiko ga atta sou desu. | The train is stopped.//What happened?//I hear there was an accident.
終電は何時ですか。//十二時十分です。急いでください。 | shuuden wa nanji desu ka.//juu ni ji juppun desu. isoide kudasai. | What time is the last train?//12:10. Please hurry.
ここで止めてください。//はい、千二百円です。 | koko de tomete kudasai.//hai, sen nihyaku en desu. | Please stop here.//All right, that's 1,200 yen.
電車に傘を忘れました。//どんな傘ですか。//黒くて長い傘です。 | densha ni kasa o wasuremashita.//donna kasa desu ka.//kurokute nagai kasa desu. | I left my umbrella on the train.//What kind of umbrella is it?//It's a long black umbrella.

# Hotels and travel
チェックインをお願いします。//お名前をお願いします。//スミスです。 | chekku in o onegai shimasu.//onamae o onegai shimasu.//sumisu desu. | I'd like to check in, please.//Your name, please.//It's Smith.
部屋は空いていますか。//何泊ですか。//二泊です。//はい、ございます。 | heya wa aite imasu ka.//nanpaku desu ka.//nihaku desu.//hai, gozaimasu. | Do you have a room available?//How many nights?//Two nights.//Yes, we do.
朝食は何時からですか。//六時半から九時までです。 | choushoku wa nanji kara desu ka.//roku ji han kara kuji made desu. | What time does breakfast start?//It's from 6:30 to 9:00.
部屋の鍵をなくしてしまいました。//お部屋の番号は何番ですか。 | heya no kagi o nakushite shimaimashita.//oheya no bangou wa nanban desu ka. | I've lost my room key.//What is your room number?
エアコンが動きません。//すぐに係の者が参ります。 | eakon ga ugokimasen.//sugu ni kakari no mono ga mairimasu. | The air conditioner doesn't work.//Someone will come right away.
荷物を預けてもいいですか。//はい、何時に戻られますか。 | nimotsu o azukete mo ii desu ka.//hai, nanji ni modoraremasu ka. | May I leave my luggage?//Yes. What time will you be back?
旅行の目的は何ですか。//観光です。//どのくらい滞在しますか。//十日間です。 | ryokou no mokuteki wa nan desu ka.//kankou desu.//dono kurai taizai shimasu ka.//tookakan desu. | What is the purpose of your trip?//Sightseeing.//How long will you stay?//Ten days.
京都はどうでしたか。//お寺がとてもきれいでした。 | kyouto wa dou deshita ka.//otera ga totemo kirei deshita. | How was Kyoto?//The temples were very beautiful.
夏休みにどこか行きますか。//北海道に行くつもりです。 | natsuyasumi ni doko ka ikimasu ka.//hokkaidou ni iku tsumori desu. | Are you going anywhere for summer vacation?//I plan to go to Hokkaido.
写真を撮ってもらえますか。//いいですよ。はい、チーズ。 | shashin o totte moraemasu ka.//ii desu yo. hai, chiizu. | Could you take a picture for us?//Sure. Say cheese.
日本で一番行きたいところはどこですか。//沖縄です。海が見たいです。 | nihon de ichiban ikitai tokoro wa doko desu ka.//okinawa desu. umi ga mitai desu. | Where in Japan do you want to go most?//Okinawa. I want to see the sea.
飛行機は何時に出ますか。//午後三時です。二時間前に着いたほうがいいですよ。 | hikouki wa nanji ni demasu ka.//gogo san ji desu. ni jikan mae ni tsuita hou ga ii desu yo. | What time does the flight leave?//3 p.m. You should arrive two hours before.
窓側と通路側、どちらがいいですか。//窓側をお願いします。 | madogawa to tsuuro gawa, dochira ga ii desu ka.//madogawa o onegai shimasu. | Window or aisle?//Window, please.
お土産は買いましたか。//まだです。何がいいと思いますか。//お菓子が人気ですよ。 | omiyage wa kaimashita ka.//mada desu. nani ga ii to omoimasu ka.//okashi ga ninki desu yo. | Have you bought souvenirs?//Not yet. What do you think would be good?//Sweets are popular.
温泉に入ったことがありますか。//いいえ、でも入ってみたいです。 | onsen ni haitta koto ga arimasu ka.//iie, demo haitte mitai desu. | Have you ever been in a hot spring?//No, but I'd like to try it.
富士山に登ったことがある？//うん、去年登った。すごく疲れたよ。 | fujisan ni nobotta koto ga aru?//un, kyonen nobotta. sugoku tsukareta yo. | Have you climbed Mount Fuji?//Yeah, last year. It was really tiring.

# Making plans
明日、暇ですか。//はい、暇です。//映画を見に行きませんか。//いいですね。 | ashita, hima desu ka.//hai, hima desu.//eiga o mi ni ikimasen ka.//ii desu ne. | Are you free tomorrow?//Yes, I am.//Would you like to go see a movie?//Sounds good.
何時に会いましょうか。//二時はどうですか。//大丈夫です。 | nanji ni aimashou ka.//ni ji wa dou desu ka.//daijoubu desu. | What time shall we meet?//How about two?//That works.
どこで会いましょうか。//駅の前で会いましょう。 | doko de aimashou ka.//eki no mae de aimashou. | Where shall we meet?//Let's meet in front of the station.
一緒に昼ご飯を食べませんか。//すみません、今日はちょっと。 | issho ni hirugohan o tabemasen ka.//sumimasen, kyou wa chotto. | Would you like to have lunch together?//Sorry, today is a bit difficult.
土曜日は空いてる？//ごめん、バイトがあるんだ。//じゃ、日曜日は？//日曜日なら大丈夫。 | doyoubi wa aiteru?//gomen, baito ga aru n da.//ja, nichiyoubi wa?//nichiyoubi nara daijoubu. | Are you free Saturday?//Sorry, I have work.//Then how about Sunday?//Sunday is fine.
パーティーに来ますか。//行きたいですが、仕事があります。 | paatii ni kimasu ka.//ikitai desu ga, shigoto ga arimasu. | Are you coming to the party?//I'd like to, but I have work.
何を持って行けばいいですか。//何もいりませんよ。 | nani o motte ikeba ii desu ka.//nani mo irimasen yo. | What should I bring?//You don't need to bring anything.
今どこですか。//もうすぐ着きます。//わかりました。待っています。 | ima doko desu ka.//mou sugu tsukimasu.//wakarimashita. matte imasu. | Where are you now?//I'll be there soon.//OK. I'm waiting.
遅れてごめん。//大丈夫、私も今来たところ。 | okurete gomen.//daijoubu, watashi mo ima kita tokoro. | Sorry I'm late.//It's fine, I just got here too.
雨が降ったらどうしますか。//雨なら、来週にしましょう。 | ame ga futtara dou shimasu ka.//ame nara, raishuu ni shimashou. | What shall we do if it rains?//If it rains, let's make it next week.
今晩飲みに行かない？//いいね、行こう！ | konban nomi ni ikanai?//ii ne, ikou! | Want to go for a drink tonight?//Nice, let's go!
誰が来るの？//健太と由美が来るよ。 | dare ga kuru no?//kenta to yumi ga kuru yo. | Who's coming?//Kenta and Yumi are.
予定が変わりました。//どうしたんですか。//急な仕事が入ったんです。 | yotei ga kawarimashita.//dou shita n desu ka.//kyuu na shigoto ga haitta n desu. | My plans have changed.//What happened?//Some urgent work came up.
カラオケに行きませんか。//歌は苦手ですが、行きます。 | karaoke ni ikimasen ka.//uta wa nigate desu ga, ikimasu. | Would you like to go to karaoke?//I'm bad at singing, but I'll go.
昼ご飯は何にする？//ラーメンはどう？//昨日も食べたよ。//じゃ、寿司にしよう。 | hirugohan wa nani ni suru?//raamen wa dou?//kinou mo tabeta yo.//ja, sushi ni shiyou. | What shall we have for lunch?//How about ramen?//We had it yesterday too.//Then let's have sushi.
明日のこと、覚えてる？//もちろん。十時でしょう？ | ashita no koto, oboeteru?//mochiron. juu ji deshou? | Do you remember about tomorrow?//Of course. Ten o'clock, right?
来週の会議は何曜日ですか。//水曜日です。 | raishuu no kaigi wa nanyoubi desu ka.//suiyoubi desu. | What day is next week's meeting?//It's on Wednesday.
手伝いに来てくれる？//もちろん、何時がいい？ | tetsudai ni kite kureru?//mochiron, nanji ga ii? | Will you come and help me?//Of course. What time is good?

# At work
おはようございます。今日もよろしくお願いします。//よろしくお願いします。 | ohayou gozaimasu. kyou mo yoroshiku onegai shimasu.//yoroshiku onegai shimasu. | Good morning. I look forward to working with you today.//Likewise.
この資料を確認していただけますか。//はい、すぐに確認します。 | kono shiryou o kakunin shite itadakemasu ka.//hai, sugu ni kakunin shimasu. | Could you check these documents?//Yes, I'll check them right away.
締め切りはいつですか。//来週の金曜日です。//間に合うと思います。 | shimekiri wa itsu desu ka.//raishuu no kinyoubi desu.//maniau to omoimasu. | When is the deadline?//Next Friday.//I think I'll make it.
会議はどこでありますか。//三階の会議室です。 | kaigi wa doko de arimasu ka.//sangai no kaigishitsu desu. | Where is the meeting?//In the meeting room on the third floor.
手伝いましょうか。//助かります。お願いします。 | tetsudaimashou ka.//tasukarimasu. onegai shimasu. | Shall I help you?//That would be a great help. Please.
部長はいらっしゃいますか。//今、出かけています。//いつ戻りますか。//三時ごろ戻ると思います。 | buchou wa irasshaimasu ka.//ima, dekakete imasu.//itsu modorimasu ka.//san ji goro modoru to omoimasu. | Is the manager in?//He's out right now.//When will he be back?//I think he'll be back around three.
今日は残業ですか。//はい、まだ仕事が終わらないんです。 | kyou wa zangyou desu ka.//hai, mada shigoto ga owaranai n desu. | Are you working overtime today?//Yes, my work isn't finished yet.
明日休んでもいいですか。//いいですよ。どうしましたか。//病院に行きたいんです。 | ashita yasunde mo ii desu ka.//ii desu yo. dou shimashita ka.//byouin ni ikitai n desu. | May I take tomorrow off?//Sure. What's the matter?//I want to go to the hospital.
報告書は終わりましたか。//あと少しで終わります。 | houkokusho wa owarimashita ka.//ato sukoshi de owarimasu. | Is the report finished?//It'll be done in a little while.
新しい仕事はどうですか。//大変ですが、面白いです。 | atarashii shigoto wa dou desu ka.//taihen desu ga, omoshiroi desu. | How is your new job?//It's hard, but interesting.
すみません、ミスをしました。//大丈夫です。一緒に直しましょう。 | sumimasen, misu o shimashita.//daijoubu desu. issho ni naoshimashou. | I'm sorry, I made a mistake.//It's all right. Let's fix it together.
休憩しませんか。//そうですね。コーヒーを飲みましょう。 | kyuukei shimasen ka.//sou desu ne. koohii o nomimashou. | Shall we take a break?//Yes. Let's have some coffee.
ご質問はありますか。//一つ聞いてもいいですか。//はい、どうぞ。 | goshitsumon wa arimasu ka.//hitotsu kiite mo ii desu ka.//hai, douzo. | Are there any questions?//May I ask one thing?//Yes, go ahead.
どんな仕事がしたいですか。//人を助ける仕事がしたいです。 | donna shigoto ga shitai desu ka.//hito o tasukeru shigoto ga shitai desu. | What kind of work do you want to do?//I want to do work that helps people.
どうしてこの会社に入りたいですか。//新しい技術に興味があるからです。 | dou shite kono kaisha ni hairitai desu ka.//atarashii gijutsu ni kyoumi ga aru kara desu. | Why do you want to join this company?//Because I'm interested in new technology.
経験はありますか。//はい、三年間働いていました。 | keiken wa arimasu ka.//hai, san nenkan hataraite imashita. | Do you have experience?//Yes, I worked for three years.
お疲れ様です。まだいたんですか。//ええ、もう帰るところです。 | otsukare sama desu. mada ita n desu ka.//ee, mou kaeru tokoro desu. | Hello. You're still here?//Yes, I'm just about to go home.
メールを見ましたか。//すみません、まだ見ていません。 | meeru o mimashita ka.//sumimasen, mada mite imasen. | Did you see the email?//Sorry, I haven't seen it yet.

# On the phone
もしもし、田中さんですか。//はい、そうです。どちら様ですか。//マイクです。 | moshimoshi, tanaka san desu ka.//hai, sou desu. dochira sama desu ka.//maiku desu. | Hello, is this Mr. Tanaka?//Yes, it is. Who is calling?//This is Mike.
山田さんはいらっしゃいますか。//今、席を外しています。//では、後でかけ直します。 | yamada san wa irasshaimasu ka.//ima, seki o hazushite imasu.//de wa, ato de kake naoshimasu. | Is Ms. Yamada there?//She's away from her desk now.//Then I'll call back later.
伝言をお願いできますか。//はい、どうぞ。 | dengon o onegai dekimasu ka.//hai, douzo. | Could I leave a message?//Yes, go ahead.
お電話番号をお願いします。//ゼロ三の、一二三四の、五六七八です。 | odenwa bangou o onegai shimasu.//zero san no, ichi ni san yon no, go roku nana hachi desu. | Your phone number, please.//It's 03-1234-5678.
今、電話しても大丈夫？//ごめん、今電車の中。//わかった。後でかけるね。 | ima, denwa shite mo daijoubu?//gomen, kondensha no naka.//wakatta. ato de kakeru ne. | Is it okay to call now?//Sorry, I'm on the train.//Got it. I'll call later.
声がよく聞こえません。//すみません、もう少し大きい声で話します。 | koe ga yoku kikoemasen.//sumimasen, mou sukoshi ookii koe de hanashimasu. | I can't hear you well.//Sorry, I'll speak a little louder.
番号が違いますよ。//あ、すみません。間違えました。 | bangou ga chigaimasu yo.//a, sumimasen. machigaemashita. | You have the wrong number.//Oh, I'm sorry. I made a mistake.
もしもし、今どこにいるの？//まだ家にいるよ。//早く来て！ | moshimoshi, ima doko ni iru no?//mada ie ni iru yo.//hayaku kite! | Hello, where are you now?//I'm still at home.//Come quickly!
予約をしたいのですが。//はい、いつがよろしいですか。//明日の六時に二人でお願いします。 | yoyaku o shitai no desu ga.//hai, itsu ga yoroshii desu ka.//ashita no roku ji ni futari de onegai shimasu. | I'd like to make a reservation.//Yes, when would you like it?//Tomorrow at six for two people, please.
写真、届いた？//うん、届いたよ。ありがとう。 | shashin, todoita?//un, todoita yo. arigatou. | Did the photo arrive?//Yeah, I got it. Thanks.

# At school
宿題は終わりましたか。//はい、昨日の夜終わりました。 | shukudai wa owarimashita ka.//hai, kinou no yoru owarimashita. | Have you finished your homework?//Yes, I finished last night.
テストはどうだった？//難しかったけど、できたと思う。 | tesuto wa dou datta?//muzukashikatta kedo, dekita to omou. | How was the test?//It was hard, but I think I did okay.
先生、質問があります。//はい、何ですか。//この言葉はどういう意味ですか。 | sensei, shitsumon ga arimasu.//hai, nan desu ka.//kono kotoba wa dou iu imi desu ka. | Teacher, I have a question.//Yes, what is it?//What does this word mean?
この漢字は何と読みますか。//「やま」と読みます。 | kono kanji wa nanto yomimasu ka.//"yama" to yomimasu. | How do you read this kanji?//It's read "yama."
わかりましたか。//すみません、もう一度説明してください。 | wakarimashita ka.//sumimasen, mou ichi do setsumei shite kudasai. | Did you understand?//Sorry, please explain it once more.
何を勉強していますか。//日本の歴史を勉強しています。 | nani o benkyou shite imasu ka.//nihon no rekishi o benkyou shite imasu. | What are you studying?//I'm studying Japanese history.
図書館は何時まで開いていますか。//平日は八時までです。 | toshokan wa nanji made aite imasu ka.//heijitsu wa hachi ji made desu. | Until what time is the library open?//Until eight on weekdays.
ペンを貸してくれる？//いいよ、はい。//ありがとう。 | pen o kashite kureru?//ii yo, hai.//arigatou. | Can you lend me a pen?//Sure, here.//Thanks.
どうして遅れましたか。//バスが来なかったんです。 | dou shite okuremashita ka.//basu ga konakatta n desu. | Why were you late?//The bus didn't come.
英語と日本語、どちらが難しいですか。//日本語のほうが難しいと思います。 | eigo to nihongo, dochira ga muzukashii desu ka.//nihongo no hou ga muzukashii to omoimasu. | Which is harder, English or Japanese?//I think Japanese is harder.
毎日何時間勉強しますか。//二時間ぐらい勉強します。 | mainichi nanjikan benkyou shimasu ka.//ni jikan gurai benkyou shimasu. | How many hours do you study every day?//I study for about two hours.
一緒に勉強しない？//いいよ。どこでする？//カフェはどう？ | issho ni benkyou shinai?//ii yo. doko de suru?//kafe wa dou? | Want to study together?//Sure. Where?//How about a cafe?
漢字はどうやって覚えますか。//毎日書いて覚えます。 | kanji wa dou yatte oboemasu ka.//mainichi kaite oboemasu. | How do you memorize kanji?//I memorize them by writing every day.
試験はいつですか。//来週の月曜日です。//頑張ってください。 | shiken wa itsu desu ka.//raishuu no getsuyoubi desu.//ganbatte kudasai. | When is the exam?//Next Monday.//Good luck.
合格した？//うん、合格したよ！//おめでとう！ | goukaku shita?//un, goukaku shita yo!//omedetou! | Did you pass?//Yeah, I passed!//Congratulations!
消しゴムを落としましたよ。//あ、ありがとうございます。 | keshi gomu o otoshimashita yo.//a, arigatou gozaimasu. | You dropped your eraser.//Oh, thank you.
卒業したら何をしますか。//日本で働きたいです。 | sotsugyou shitara nani o shimasu ka.//nihon de hatarakitai desu. | What will you do after you graduate?//I want to work in Japan.
昨日どうして休んだの？//風邪をひいて寝ていたんだ。 | kinou dou shite yasunda no?//kaze o hiite nete ita n da. | Why were you absent yesterday?//I had a cold and was in bed.

# Health
どうしましたか。//頭が痛いです。//いつからですか。//今朝からです。 | dou shimashita ka.//atama ga itai desu.//itsu kara desu ka.//kesa kara desu. | What's the matter?//I have a headache.//Since when?//Since this morning.
熱はありますか。//はい、三十八度あります。 | netsu wa arimasu ka.//hai, sanjuuhachido arimasu. | Do you have a fever?//Yes, it's 38 degrees.
顔色が悪いですよ。//昨日あまり寝ていないんです。 | kaoiro ga warui desu yo.//kinou amari nete inai n desu. | You look pale.//I didn't sleep much last night.
薬は飲みましたか。//はい、朝ご飯の後に飲みました。 | kusuri wa nomimashita ka.//hai, asagohan no ato ni nomimashita. | Did you take your medicine?//Yes, I took it after breakfast.
この薬はいつ飲みますか。//食後に飲んでください。 | kono kusuri wa itsu nomimasu ka.//shokugo ni nonde kudasai. | When do I take this medicine?//Please take it after meals.
大丈夫ですか。//ええ、少し疲れただけです。//早く休んでください。 | daijoubu desu ka.//ee, sukoshi tsukareta dake desu.//hayaku yasunde kudasai. | Are you all right?//Yes, I'm just a little tired.//Please rest soon.
アレルギーはありますか。//はい、花粉症です。 | arerugii wa arimasu ka.//hai, kafunshou desu. | Do you have any allergies?//Yes, I have hay fever.
どこが痛みますか。//ここを押すと痛いです。 | doko ga itamimasu ka.//koko o osu to itai desu. | Where does it hurt?//It hurts when I press here.
お腹が痛い。//食べすぎたんじゃない？ | onaka ga itai.//tabe sugita n ja nai? | My stomach hurts.//Didn't you eat too much?
風邪はよくなりましたか。//はい、もう大丈夫です。 | kaze wa yoku narimashita ka.//hai, mou daijoubu desu. | Is your cold better?//Yes, I'm fine now.
何か運動をしていますか。//毎朝、公園を走っています。 | nanika undou o shite imasu ka.//maiasa, kouen o hashitte imasu. | Do you do any exercise?//I run in the park every morning.
足をどうしたの？//階段で転んだんだ。//痛そう。お大事に。 | ashi o dou shita no?//kaidan de koronda n da.//ita sou. odaiji ni. | What happened to your leg?//I fell on the stairs.//That looks painful. Get well soon.
保険証はお持ちですか。//すみません、旅行者なので持っていません。 | hokenshou wa omochi desu ka.//sumimasen, ryokoushana node motte imasen. | Do you have your insurance card?//Sorry, I'm a traveler, so I don't have one.
入院しなければなりませんか。//いいえ、薬を飲めば治ります。 | nyuuin shinakereba narimasen ka.//iie, kusuri o nomeba naorimasu. | Do I have to be hospitalized?//No, it will heal if you take medicine.

# When something goes wrong
どうしたんですか。//財布をなくしてしまいました。//交番に行きましょう。 | dou shita n desu ka.//saifu o nakushite shimaimashita.//kouban ni ikimashou. | What's wrong?//I've lost my wallet.//Let's go to the police box.
助けてください！//落ち着いてください。何がありましたか。 | tasukete kudasai!//ochitsuite kudasai. nani ga arimashita ka. | Please help me!//Please calm down. What happened?
けがはありませんか。//大丈夫です。ありがとうございます。 | kega wa arimasen ka.//daijoubu desu. arigatou gozaimasu. | Are you hurt?//I'm all right. Thank you.
かばんを盗まれました。//どんなかばんですか。//茶色の革のかばんです。 | kaban o nusumaremashita.//donna kaban desu ka.//chairo no kawa no kaban desu. | My bag was stolen.//What kind of bag is it?//It's a brown leather bag.
今、揺れましたね。//ええ、地震です。机の下に入ってください。 | ima, yuremashita ne.//ee, jishin desu. tsukue no shita ni haitte kudasai. | It shook just now, didn't it?//Yes, it's an earthquake. Please get under the desk.
パソコンが壊れました。//いつ買いましたか。//去年買いました。 | pasokon ga kowaremashita.//itsu kaimashita ka.//kyonen kaimashita. | My computer broke.//When did you buy it?//I bought it last year.
変な音がしませんか。//本当だ。何でしょうね。 | hen na oto ga shimasen ka.//hontou da. nan deshou ne. | Don't you hear a strange noise?//You're right. I wonder what it is.
英語が話せる人はいますか。//少しお待ちください。呼んできます。 | eigo ga hanaseru hito wa imasu ka.//sukoshi omachi kudasai. yonde kimasu. | Is there anyone who speaks English?//Please wait a moment. I'll go get someone.
水が止まりません。//すぐに見に行きます。 | mizu ga tomarimasen.//sugu ni mi ni ikimasu. | The water won't stop.//I'll come take a look right away.
鍵が見つからない。//ポケットの中は見た？//あ、あった！ | kagi ga mitsukaranai.//poketto no naka wa mita?//a, atta! | I can't find my key.//Did you look in your pocket?//Oh, here it is!
Wi-Fiにつながりません。//パスワードは合っていますか。 | waifai ni tsunagarimasen.//pasuwaado wa atte imasu ka. | I can't connect to the Wi-Fi.//Is the password right?

# Feelings and opinions
どう思いますか。//いい考えだと思います。 | dou omoimasu ka.//ii kangae da to omoimasu. | What do you think?//I think it's a good idea.
何かあったの？//ううん、何でもない。//本当？話、聞くよ。 | nanika atta no?//uun, nandemo nai.//hontou? hanashi, kiku yo. | Did something happen?//No, it's nothing.//Really? I'm here to listen.
嬉しそうですね。//ええ、試験に合格したんです。 | ureshi sou desu ne.//ee, shiken ni goukaku shita n desu. | You look happy.//Yes, I passed the exam.
怒ってる？//怒ってないよ。疲れてるだけ。 | okotteru?//okottenai yo. tsukareteru dake. | Are you angry?//I'm not angry. I'm just tired.
明日の発表、緊張します。//あなたならできますよ。 | ashita no happyou, kinchou shimasu.//anata nara dekimasu yo. | I'm nervous about tomorrow's presentation.//You can do it.
この映画、どうだった？//すごく感動した。泣いちゃった。 | kono eiga, dou datta?//sugoku kandou shita. naichatta. | How was this movie?//It was really moving. I cried.
夏と冬、どちらが好きですか。//夏のほうが好きです。//どうしてですか。//泳げるからです。 | natsu to fuyu, dochira ga suki desu ka.//natsu no hou ga suki desu.//dou shite desu ka.//oyogeru kara desu. | Which do you like better, summer or winter?//I like summer better.//Why?//Because I can swim.
一番好きな食べ物は何ですか。//カレーが一番好きです。 | ichiban suki na tabemono wa nan desu ka.//karee ga ichiban suki desu. | What's your favorite food?//I like curry best.
日本の生活はどうですか。//楽しいですが、ときどき寂しいです。 | nihon no seikatsu wa dou desu ka.//tanoshii desu ga, tokidoki sabishii desu. | How is life in Japan?//It's fun, but sometimes I'm lonely.
私の考えは間違っていますか。//いいえ、間違っていないと思います。 | watashi no kangae wa machigatte imasu ka.//iie, machigatte inai to omoimasu. | Is my thinking wrong?//No, I don't think it is.
犬と猫、どっちが好き？//どっちも好きだけど、猫かな。 | inu to neko, dotchi ga suki?//dotchi mo suki da kedo, neko ka na. | Do you like dogs or cats?//I like both, but cats, I guess.
彼のこと、どう思う？//優しい人だと思うよ。 | kare no koto, dou omou?//yasashii hito da to omou yo. | What do you think of him?//I think he's a kind person.
もう諦めたいです。//ここまで頑張ったんだから、もう少し続けましょう。 | mou akirametai desu.//koko made ganbatta n dakara, mou sukoshi tsuzukemashou. | I want to give up.//You've worked this hard, so let's keep going a little longer.
その話、本当？//本当だよ。信じて。 | sono hanashi, hontou?//hontou da yo. shinjite. | Is that story true?//It's true. Believe me.
将来の夢は何ですか。//自分の店を持つことです。 | shourai no yume wa nan desu ka.//jibun no mise o motsu koto desu. | What's your dream for the future?//To have my own shop.
怖くないですか。//少し怖いですが、やってみます。 | kowaku nai desu ka.//sukoshi kowai desu ga, yatte mimasu. | Aren't you scared?//I'm a little scared, but I'll try.

# Friends talking
何してるの？//テレビ見てる。//今から行ってもいい？//いいよ。 | nani shiteru no?//terebi miteru.//ima kara itte mo ii?//ii yo. | What are you doing?//Watching TV.//Can I come over now?//Sure.
週末、何した？//友達と買い物に行ったよ。//いいなあ。 | shuumatsu, nani shita?//tomodachi to kaimono ni itta yo.//ii naa. | What did you do on the weekend?//I went shopping with a friend.//I'm jealous.
お腹すいたね。//何か食べに行こうか。 | onaka suita ne.//nanika tabe ni ikou ka. | I'm hungry, aren't you?//Shall we go eat something?
これ、おいしい！//でしょう？私が作ったの。//うそ！すごい！ | kore, oishii!//deshou? watashi ga tsukutta no.//uso! sugoi! | This is good!//Right? I made it.//No way! Amazing!
もう寝る？//まだ起きてる。どうしたの？ | mou neru?//mada okiteru. dou shita no? | Are you going to bed already?//I'm still up. What's up?
それ、新しい靴？//そう、先週買ったんだ。 | sore, atarashii kutsu?//sou, senshuu katta n da. | Are those new shoes?//Yeah, I bought them last week.
お金貸してくれない？//いくら？//千円だけ。明日返すから。 | okane kashite kurenai?//ikura?//sen en dake. ashita kaesu kara. | Could you lend me some money?//How much?//Just a thousand yen. I'll pay you back tomorrow.
このゲーム、やったことある？//ないけど、面白そう。 | kono geemu, yatta koto aru?//nai kedo, omoshiro sou. | Have you ever played this game?//No, but it looks fun.
聞いた？健太が結婚するんだって。//え、本当？知らなかった。 | kiita? kenta ga kekkon suru n da tte.//e, hontou? shiranakatta. | Did you hear? Kenta is getting married, apparently.//What, really? I didn't know.
誕生日、何が欲しい？//何でも嬉しいよ。 | tanjoubi, nani ga hoshii?//nandemo ureshii yo. | What do you want for your birthday?//I'd be happy with anything.
誕生日おめでとう！//ありがとう！覚えててくれたんだ。 | tanjoubi omedetou!//arigatou! oboetete kureta n da. | Happy birthday!//Thanks! You remembered.
ごめん、約束忘れてた。//もう、しょうがないなあ。 | gomen, yakusoku wasureteta.//mou, shou ga nai naa. | Sorry, I forgot our appointment.//Oh, you're hopeless.
どっちにするか決めた？//まだ迷ってる。 | dotchi ni suru ka kimeta?//mada mayotteru. | Have you decided which one?//I'm still undecided.
明日早いから、もう帰るね。//うん、気をつけて帰ってね。 | ashita hayai kara, mou kaeru ne.//un, ki o tsukete kaette ne. | I have an early start tomorrow, so I'm heading home.//Okay, get home safely.
昨日の試合、見た？//見た！最後がすごかったね。 | kinou no shiai, mita?//mita! saigo ga sugokatta ne. | Did you watch yesterday's game?//I did! The ending was amazing.
今の曲、何ていう曲？//わからない。調べてみるね。 | ima no kyoku, nante iu kyoku?//wakaranai. shirabete miru ne. | What's the name of the song just now?//I don't know. I'll look it up.

# Home and family
お母さん、ご飯まだ？//もうすぐできるよ。手を洗ってきて。 | okaasan, gohan mada?//mou sugu dekiru yo. te o aratte kite. | Mom, is dinner ready yet?//Almost. Go wash your hands.
もう七時だよ。起きて。//あと五分だけ。 | mou shichiji da yo. okite.//ato go fun dake. | It's seven already. Get up.//Just five more minutes.
部屋を片付けなさい。//後でやるよ。//今すぐ！ | heya o katazuke nasai.//ato de yaru yo.//ima sugu! | Clean up your room.//I'll do it later.//Right now!
電気を消してくれる？//うん、わかった。 | denki o keshite kureru?//un, wakatta. | Can you turn off the light?//Yeah, sure.
今日のご飯は何？//カレーだよ。//やった！ | kyou no gohan wa nani?//karee da yo.//yatta! | What's for dinner today?//Curry.//Yay!
お風呂、先に入る？//うん、先に入るね。 | ofuro, saki ni hairu?//un, saki ni hairu ne. | Do you want to take a bath first?//Yes, I'll go first.
誰か来たみたい。//私が出るよ。 | dare ka kita mitai.//watashi ga deru yo. | I think someone's here.//I'll get it.
牛乳がないよ。//帰りに買ってくるね。 | gyuunyuu ga nai yo.//kaeri ni katte kuru ne. | There's no milk.//I'll buy some on the way home.
宿題は？//もう終わったよ。//じゃ、遊んでもいいよ。 | shukudai wa?//mou owatta yo.//ja, asonde mo ii yo. | What about your homework?//It's already done.//Then you can play.
犬の散歩、行ってくれた？//まだ。今から行くよ。 | inu no sanpo, itte kureta?//mada. ima kara iku yo. | Did you walk the dog?//Not yet. I'm going now.
お父さんは何をしていますか。//庭で花に水をやっています。 | otousan wa nani o shite imasu ka.//niwa de hana ni mizu o yatte imasu. | What is your father doing?//He's watering the flowers in the garden.
今日は何時に帰る？//八時ごろになると思う。 | kyou wa nanji ni kaeru?//hachi ji goro ni naru to omou. | What time will you be home today?//I think it'll be around eight.

# Weather and small talk
今日は暑いですね。//ええ、本当に暑いですね。 | kyou wa atsui desu ne.//ee, hontou ni atsui desu ne. | It's hot today, isn't it?//Yes, it really is.
いい天気ですね。//そうですね。散歩したくなりますね。 | ii tenki desu ne.//sou desu ne. sanpo shitaku narimasu ne. | Nice weather, isn't it?//It is. It makes you want to take a walk.
雨が降りそうですね。//傘を持って来ましたか。//いいえ、忘れました。 | ame ga furi sou desu ne.//kasa o motte kimashita ka.//iie, wasuremashita. | It looks like rain.//Did you bring an umbrella?//No, I forgot.
明日の天気はどうですか。//午後から雨だそうです。 | ashita no tenki wa dou desu ka.//gogo kara ame da sou desu. | What's the weather like tomorrow?//They say it will rain from the afternoon.
寒くなりましたね。//もうすぐ冬ですね。 | samuku narimashita ne.//mou sugu fuyu desu ne. | It's gotten cold, hasn't it?//It'll be winter soon.
桜はもう咲きましたか。//はい、今が一番きれいですよ。 | sakura wa mou sakimashita ka.//hai, ima ga ichiban kirei desu yo. | Have the cherry blossoms bloomed?//Yes, they're at their most beautiful now.
あなたの国も雪が降りますか。//いいえ、一度も見たことがありません。 | anata no kuni mo yuki ga furimasu ka.//iie, ichi do mo mita koto ga arimasen. | Does it snow in your country too?//No, I've never seen it once.
台風が来るそうですよ。//じゃ、早く帰りましょう。 | taifuu ga kuru sou desu yo.//ja, hayaku kaerimashou. | I hear a typhoon is coming.//Then let's go home early.
お花見に行きませんか。//いいですね。お弁当を作ります。 | ohanami ni ikimasen ka.//ii desu ne. obentou o tsukurimasu. | Would you like to go cherry blossom viewing?//That sounds nice. I'll make lunch boxes.
もうお昼ですね。//本当だ。早いですね。 | mou ohiru desu ne.//hontou da. hayai desu ne. | It's already noon.//You're right. Time flies.
この店、人が多いですね。//テレビで紹介されたそうですよ。 | kono mise, hito ga ooi desu ne.//terebi de shoukai sareta sou desu yo. | This shop is crowded, isn't it?//I hear it was on TV.
`;
