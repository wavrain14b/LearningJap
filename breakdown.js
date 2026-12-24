// What every line in the app is made of: its words, how each kanji is read there, and what it means.
// explain.js turns this into the breakdowns you see. Notes you can edit are in background.js.
//
// This file is built from the app's own sentences with two dictionaries, JMdict and KANJIDIC2,
// property of the Electronic Dictionary Research and Development Group (edrdg.org), used under
// their licence, CC BY-SA 4.0. The word data here is shared under the same licence.

window.BREAKDOWN = {
// Particles and little words: word/kind|short meaning|what it does
particles: `
は/係助詞|topic marker|Marks what the sentence is about: “as for…”. Written は but said wa.
です/*|is, am, are (polite)|Ends a polite sentence. It has no meaning of its own beyond “is”, plus politeness.
に/格助詞|to, at, in, on|Points at a target: a time, a place where something is, a destination, or a person you do something for.
を/格助詞|object marker|Marks the thing the action is done to. Written を but said o. It has no English word.
が/格助詞|subject marker|Marks who or what does it, or the thing you like, want, or can do.
か/終助詞|question marker|Put at the end, it turns the sentence into a question, like a spoken question mark.
の/格助詞|of, 's|Joins two nouns: A の B is “A's B” or “B of A”.
と/格助詞|and, with; quotes|Joins nouns (A and B), means “together with”, or marks what someone says or thinks.
も/係助詞|too, also, even|Takes the place of は or が to say “also”. With a negative, “not even”.
で/格助詞|at, by, with|The place where an action happens, or the tool or means used for it.
だ/*|is (casual)|The casual version of です.
に/*|(makes it an adverb)|Turns a な-word into “-ly”: 静かに is “quietly”. Also used before なる, “become”.
ね/終助詞|right?, isn't it|Softens the sentence and invites the listener to agree.
から/格助詞|from|The starting point in time or place.
から/接続助詞|because, so|After a full sentence, it makes that sentence the reason.
よ/終助詞|(I'm telling you)|Adds emphasis when you tell someone something they may not know.
な/*|(links to a noun)|Joins a な-word to the noun it describes: 有名なお寺, “a famous temple”.
な/終助詞|don't; or “I wish”|After a dictionary-form verb, a blunt “don't”. After other words, thinking out loud.
なあ/終助詞|(feeling)|Thinking out loud, with feeling.
か/副助詞|or; some-|Joins choices, “A or B”. After a question word: 何か is “something”.
が/接続助詞|but; (softener)|Joins two sentences with “but”. At the end, it leaves the rest unsaid to be polite.
まで/副助詞|until, as far as|The end point in time or place.
の/準体助詞|the one; the fact that|Stands in for a noun, like “one” in “the cheap one”, or turns an action into a thing.
ん/準体助詞|(explaining)|Short for の. んです adds “the thing is…”: you're explaining or asking for the reason.
でした/*|was, were (polite)|The past form of です.
だった/*|was, were (casual)|The past form of だ.
と/接続助詞|when, if|“Whenever A, B happens”: a natural or automatic result.
で/*|and; being|The joining form of です: “is… and”. In ではない it is part of “is not”.
なら/*|if it's…|Takes what was just mentioned and builds on it: “if that's the case”.
だけ/副助詞|only, just|Limits it to this and nothing more.
へ/格助詞|toward|The direction of movement. Written へ but said e.
でしょう/*|probably; right?|A polite guess, or checking that the listener agrees.
だろう/*|probably; right?|The casual version of でしょう.
より/格助詞|than; from|The thing you compare with: A より B is “B more than A”.
じゃ/*|is not (with ない)|Short for では. じゃない is the casual “is not”.
じゃ/格助詞|with, at (casual)|Short for では.
ばかり/副助詞|nothing but; just did|After a noun, “nothing but”. After a た verb, “just now”.
ほど/副助詞|as much as; the more|Sets a degree. With a negative, “not as… as”.
こそ/係助詞|(this is the one!)|Strong emphasis on the word before it.
の/終助詞|(soft question)|A soft, casual way to ask or explain.
や/副助詞|and (among others)|Lists examples and leaves the list open.
や/係助詞|(emphasis)|Emphasizes a refusal: “won't even”.
し/接続助詞|and what's more|Piles up reasons or points.
くらい/副助詞|about, around|An approximate amount or degree.
ぐらい/副助詞|about, around|An approximate amount or degree. The same as くらい.
けど/接続助詞|but|The casual “but”. At the end, it softens.
けれど/接続助詞|but|A slightly fuller form of けど.
しか/副助詞|only (with a negative)|Always goes with a negative: “nothing except this”.
って/副助詞|called; I hear|The casual と: quotes words or passes on news.
やら/副助詞|and, or whatever|Lists things in a slightly fed-up or vague way.
すら/副助詞|even|A formal “even”, for an extreme example.
さえ/副助詞|even; if only|“Even this”. With ば, “if only this”.
など/副助詞|and so on|Ends a list of examples.
なんて/副助詞|such a thing as|Shows surprise or brushes something off.
きり/副助詞|only; ever since|“Only”, or that nothing has happened since.
しも/副助詞|(part of 必ずしも)|必ずしも with a negative is “not necessarily”.
どころ/副助詞|far from|“Far from A, it's actually B.”
とも/接続助詞|even if|A formal “even if”.
ずつ/副助詞|each, at a time|The same amount each time.
なり/*|is (old form)|An old form of “is”, still used in sayings.
なり/副助詞|or, or whatever|Offers examples to choose from.
なり/接続助詞|the moment that|One thing happens right after another.
らしい/*|it seems, I hear|A guess based on what you've heard or seen.
ながら/接続助詞|although; while|“While”, or with some words “although”.
かしら/終助詞|I wonder|Wondering out loud. Sounds a little feminine.
もん/終助詞|because!|A pouting, casual reason.
のみ/副助詞|only (formal)|The formal “only”.
ごとく/*|like, as if (literary)|A literary “like”.
ごとき/*|like, such as (literary)|A literary “like”.
ならで/*|unique to|In ならではの, “that only this can have”.
つ/副助詞|(back and forth)|Repeats two actions: “back and forth”.
ど/接続助詞|even though (literary)|In といえども, “even though”.
じゃん/終助詞|isn't it! (casual)|The very casual じゃない.
て/副助詞|called|Part of 何ていう, “called what”.
っけ/終助詞|again?|Trying to remember: “what was it again?”
にて/格助詞|at (formal)|The written, formal で.
ならず/*|not only|In のみならず, “not only”.
たり/*|even (one)|In たりとも, “not even one”.
たる/*|who is (literary)|“Someone who is…”, with expectations attached.
とて/格助詞|since, being|An old-fashioned “since it is”.
さ/終助詞|(casual filler)|A casual filler, like “you know”.
にない/*|not|Part of a negative.`,
// Endings a verb or adjective can take: ending|short meaning|what it does
endings: `
ます|polite|Makes the verb polite. Use it with strangers, staff and at work.
て|connects|The て form. It joins this verb to what comes next: “and”, or a request.
た|past|It's finished: the past.
ない|not|The casual negative.
無い|not|The casual negative.
ず|not|The negative. After ます it becomes ません, the polite “not”.
たい|want to|You want to do it.
ば|if|“If this happens…”
れる|is done; can|Passive (it's done to someone) or “can do”. Also used as a respectful form.
られる|is done; can|Passive (it's done to someone) or “can do”. Also used as a respectful form.
せる|make or let|Makes or lets someone do it.
させる|make or let|Makes or lets someone do it.
ながら|while|Two things at the same time: “while doing”.
てる|is doing|Short for ている: doing it right now, or in that state.
たり|things like|Examples of what you do: “doing things like…”
さ|-ness|Turns a describing word into a noun: 長い, long, becomes 長さ, length.
べし|should|“Should”, a strong duty.
方|way of doing|Read かた here: the way to do it.
ちゃう|completely; oops|Short for てしまう: done completely, or by accident.
まい|will not|A strong or formal “won't”.
振り|since, after a gap|How long it has been.
易い|easy to|Easy to do.
難い|hard to|Hard to do.
だ|is|Part of “is”.
む|not|A clipped negative.
とく|in advance|Short for ておく: do it ahead of time, or leave it so.
様|let's; way|“Let's”, or the way it's done.
つつ|while|A formal “while”.
振る|acting like|Pretending to be.
てらっしゃる|is doing (respectful)|The respectful ている.
がる|shows signs of|Someone else seems to feel it.
放し|left as is|Left in that state.
兼ねる|can't; might|“Can't bring oneself to”. かねない is “might well”.
甲斐|worth doing|Worth the effort.
勝ち|tends to|It tends to happen.
っこ|no way it will|With ない, “no chance of it”.
ぽい|-ish|“-ish”, seems like.
気|looking|Seems that way from the outside.
まじ|must not (old)|An old negative “should not”.
がてら|while at it|Doing one thing on the occasion of another.
き|(old form)|An old ending.
めく|becoming like|Starts to feel like.
しゃる|(respectful)|Respectful form.
う|let's; I will|The “let's” form, or deciding to do it.
命令|do it!|A command. Blunt: heard in sports, signs and emergencies.`,
// Patterns worth pointing out: what to look for|name|what it means
patterns: `
てください|〜てください|“Please do it.” The て form plus ください is the everyday polite request.
でください|〜てください|“Please do it.” The て form plus ください is the everyday polite request.
ないでください|〜ないでください|“Please don't.”
をください|Noun をください|“Please give me…” Point at something and say this to get it.
[一二三四五六七八九十]つください|Number + ください|“… of them, please.” The amount goes right before ください, and を isn't needed.
てもいいですか|〜てもいいですか|“May I…?” Literally “even if I do, is it good?”
てもいい|〜てもいい|“It's OK to.” Literally “even if you do, it's good.”
てはいけ|〜てはいけない|“You must not.”
なければな|〜なければならない|“Have to.” Literally “if you don't, it won't do.”
なくてはい|〜なくてはいけない|“Have to.” Literally “if you don't, it's no good.”
なきゃ|〜なきゃ|“Gotta.” Short for なければならない.
なくてもいい|〜なくてもいい|“You don't have to.”
ている|〜ている|Something going on right now, or a state that continues.
ています|〜ています|Something going on right now, or a state that continues.
ていました|〜ていました|Was going on in the past.
てしま|〜てしまう|Done completely, or done by accident with regret.
ておき|〜ておく|Do it ahead of time, to be ready.
てみ[たるまよ]|〜てみる|“Try doing it and see.”
てくれ|〜てくれる|Someone does it for me, a kindness.
てもら|〜てもらう|I get someone to do it for me.
ていただ|〜ていただく|The humble, very polite “I have you do it”.
てあげ|〜てあげる|I do it for someone else.
てきま|〜てくる|Do it and come back, or a change up to now.
たことが|〜たことがある|“Have you ever / I have”: past experience.
たほうがい|〜たほうがいい|Advice: “You'd better.”
つもり|〜つもり|A plan or intention.
予定で|〜予定|A plan or schedule.
ようにな|〜ようになる|A change: now it's so, before it wasn't.
ようにし|〜ようにする|Make an effort to do it regularly.
ようと思|〜ようと思う|“I'm thinking of doing.”
と思い|〜と思う|“I think that…” Everything before と is the thought.
と思っ|〜と思う|“I think that…” Everything before と is the thought.
かもしれ|〜かもしれない|“Might, maybe.”
について|〜について|“About, concerning.”
にとって|〜にとって|“For, from the point of view of.”
によって|〜によって|“By, depending on.”
によると|〜によると|“According to.”
として|〜として|“As, in the role of.”
という|〜という|“Called…”, or “that says…”
ために|〜ために|“In order to”, or “because of”.
ので|〜ので|“Because, so.” Softer than から.
のに|〜のに|“Even though”, with some frustration.
がほしい|〜がほしい|“I want (a thing).”
が欲しい|〜がほしい|“I want (a thing).”
が好き|〜が好き|“I like.” The thing you like takes が.
がわかり|〜がわかる|“I understand.” What you understand takes が.
ましょうか|〜ましょうか|“Shall I? / Shall we?”
ましょう|〜ましょう|“Let's.”
ませんか|〜ませんか|An invitation: “Won't you…?”
じゃない|〜じゃない|The casual “is not”.
じゃありません|〜じゃありません|The polite “is not”.
すぎ|〜すぎる|“Too much.”
そうです|〜そうです|After a full sentence, “I hear that”. After a stem, “looks like”.
お願いします|〜お願いします|“Please”, when you ask for a thing or a service. A little more polite than ください.
んです|〜んです|Adds “the thing is…”: explaining or asking for the reason.
もう[一二三]|もう + number|もう before a number means “more”: もう一つ, one more.
もう.*(ました|た。|た$)|もう + past|もう with a past verb means “already”.
まだ.*(ない|ません)|まだ + negative|“Not yet.”
いつから|いつから|“Since when?”
どうやって|どうやって|“How, by what means?”
何か|何か|“Something.” 何 plus か makes it unspecific.`,
// dictionary form|how it's read|meaning
words: `
おはよう||good morning
ござる||to be (very polite)
こんにちは||hello, good day, good afternoon
こんばんは||good evening
おやすむ||to rest, to sleep
なさる||to do (polite, about someone else)
お元気|おげんき|well, in good health (polite)
元気|げんき|healthy, well, fit
おかげ||thanks to, help from others
さま||polite name ending
まあまあ||so-so, not bad
お久しぶり|おひさしぶり|it's been a long time (polite)
久しぶり|ひさしぶり|the first time in a long while
最近|さいきん|recently, lately, these days
どう||how
お変わる|お|to change
ある||to exist, to have (things)
よい||good
いらっしゃる||to come, to go, to be (respectful)
行く|いく|to go, to move, to head
くる||(and come back, or up to now)
ただいま||I'm home; right now
おかえる||to come home
お邪魔|おじゃま|a bother, getting in the way
する||to do
さようなら||farewell, adieu, goodbye
じゃあ||well then
また||again, once more, once again
明日|あした|tomorrow
来週|らいしゅう|next week
後|あと|after, later
気|き|feeling, mind, attention
つける||to attach, to turn on
お大事|おだいじ|taking good care
週末|しゅうまつ|weekend
お先|おさき|ahead, before
失礼|しつれい|rude; excusing oneself
お疲れ|おつかれ|tiredness
様|さま|polite name ending
そろそろ||soon, momentarily, before long
皆さん|みなさん|all, everyone, everybody
よろしく||best regards, pleased to meet you
お伝える|お|to convey, to report (polite)
くださる||please give me, or please do
会える|あえる|to be able to meet
ありがとう||thank you, thanks
本当|ほんとう|truth, really
助かる|たすかる|to be a help, to be saved
手伝う|てつだう|to help, to assist, to aid
くれる||(someone does it for me)
来る|くる|to come, to approach, to arrive
いろいろ||various, all sorts of, variety of
お世話|おせわ|help, looking after someone
なる||to become
いたす||to do (humble)
くださる||please do
すみません||excuse me, sorry
ごめん||I'm sorry, my apologies, excuse me
申し訳|もうしわけ|an excuse; (申し訳ない) sorry
遅れる|おくれる|to be late, to be delayed
お待つ|お|to wait
ご迷惑|ごめいわく|trouble, bother, annoyance
おかける||to cause (trouble)
私|わたし|I, me
せい||fault, because of
許す|ゆるす|to forgive, to pardon, to excuse
大丈夫|だいじょうぶ|all right, OK
感謝|かんしゃ|thanks, gratitude
いる||(ongoing, or a state)
はじめる||to begin
どうぞ||please, go ahead
お願い|おねがい|a request, a favor
お名前|おなまえ|name (polite)
何|なん|what
名前|なまえ|name
マイク||mike, mic, microphone
どちら||which of two, where (polite)
アメリカ||America
アメリカ人|あめりかじん|American person
どこ||where, what place
住む|すむ|to live, to reside, to inhabit
東京|とうきょう|Tokyo
お仕事|おしごと|work, job (polite)
会社員|かいしゃいん|company employee, office worker
学生|がくせい|student
エンジニア||engineer
働く|はたらく|to work, to labor
何歳|なんさい|how old?, what age?
二十五歳|にじゅうごさい|25 years old
誕生日|たんじょうび|birthday
いつ||when, at what time, how soon
五月|ごがつ|May
ご家族|ごかぞく|family (polite)
何人|なんにん|how many people, a number of people
四人|よにん|4 people
家族|かぞく|family, members of a family
兄弟|きょうだい|siblings, brothers and sisters
いる||to be (people, animals)
姉|あね|older sister, elder sister
一人|ひとり|1 person
一人っ子|ひとりっこ|only child
結婚|けっこん|marriage
独身|どくしん|bachelorhood, single, unmarried
子供|こども|child
二人|ふたり|2 people
犬|いぬ|dog familiaris)
飼う|かう|to keep, to have, to own
趣味|しゅみ|hobby, pastime
日本|にほん|Japan
初めて|はじめて|for the first time
三か月|さんかげつ|3 months
お会う|お|to meet
できる||to be able to, to be done
嬉しい|うれしい|happy, glad, pleased
こちら||this way, this person (polite)
友達|ともだち|friend, companion
健太|けんた|Kenta (a name)
はい||yes, that is correct
いいえ||no, nay
ううん||no (casual)
そう||so, that way
なるほど||I see, that's right, indeed
うそ||no way!, unbelievable!, really?!
すごい||amazing, great, wonderful
すばらしい||wonderful, splendid, magnificent
さすが||as expected of you
残念|ざんねん|deplorable, regrettable, disappointing
びっくり||to be surprised, to be amazed
面白い|おもしろい|interesting, fascinating, intriguing
おいしい||delicious, tasty, sweet
もちろん||of course
たぶん||perhaps, probably
しれる||to be known (after かも: might)
場合|ばあい|case, situation
よる||to depend on
まだ||still, as yet, only
もう||already, now
終わる|おわる|to end, to come to an end, to close
今|いま|now, the present time, just now
行く|いく|to have an orgasm, to come, to cum
ちょっと||just a minute, for a moment, briefly
待つ|まつ|to wait
結構|けっこう|fine, enough; quite
いい||good
だめ||no good, not serving its purpose, useless
無理|むり|impossible
やる||to do (casual)
おめでたい||worth celebrating
頑張る|がんばる|to persevere, to persist, to keep at it
仕方|しかた|way of doing
ない||not, there isn't
何でも|なんでも|any, anything, whatever
冗談|じょうだん|jest, joke, funny story
これ||this, this one
あれ||that over there
誰|だれ|who
どうして||why
なぜ||why
思う|おもう|to think
どれ||which
どんな||what kind of, what sort of, what
人|ひと|person
どうやって||how, by what means
使う|つかう|to use
何|なに|what
好き|すき|liked, favorite
欲しい|ほしい|wanted, wished for, in need of
どの||which, what
かかる||to take
いくつ||how many?
何か|なにか|something, some, any
質問|しつもん|question, inquiry, enquiry
知る|しる|to be aware of, to know
見る|みる|to see, to look
こと||thing, fact (makes a verb into a noun)
準備|じゅんび|preparation, arrangements, getting ready
いう||to say, to be called
意味|いみ|meaning, significance, sense
聞く|きく|to ask, to enquire, to query
時間|じかん|time
日本語|にほんご|Japanese
少し|すこし|a little
話せる|はなせる|to be able to speak, to be able to talk
勉強|べんきょう|study
英語|えいご|English
わかる||to understand, to comprehend, to grasp
よく||well; often
もう||more
一度|いちど|1 time
言う|いう|to say
ゆっくり||slowly, unhurriedly, without haste
話す|はなす|to talk, to speak, to converse
書く|かく|to write, to compose, to pen
この||this
漢字|かんじ|kanji, Chinese characters
何と|なんと|what, how
読む|よむ|to read
発音|はつおん|pronunciation
正しい|ただしい|right, correct
間違う|まちがう|to make a mistake, to be incorrect
教える|おしえる|to tell, to inform
聞き取れる|ききとれる|to be able to catch what's said
上手|じょうず|good at
まだまだ||still, much more, yet
難しい|むずかしい|difficult, hard, troublesome
楽しい|たのしい|enjoyable, fun, pleasant
苦手|にがて|not good at
毎日|まいにち|every day
単語|たんご|word
覚える|おぼえる|to memorize, to commit to memory
辞書|じしょ|dictionary, lexicon
調べる|しらべる|to examine, to look up, to investigate
悲しい|かなしい|sad, miserable, unhappy
寂しい|さびしい|lonely, lonesome, solitary
怒る|おこる|to get angry, to get mad
疲れる|つかれる|to get tired, to tire, to get fatigued
とても||very, awfully, exceedingly
眠い|ねむい|sleepy, drowsy, somnolent
お腹|おなか|stomach
空く|すく|to become empty, to be free
のど||throat
渇く|かわく|to be thirsty, to feel thirsty
いっぱい||full
緊張|きんちょう|tension, mental strain, nervousness
心配|しんぱい|worry, concern, anxiety
安心|あんしん|relief, peace of mind
怖い|こわい|scary, afraid
恥ずかしい|はずかしい|embarrassing, embarrassed, ashamed
がっかり||to be disappointed, to be dejected
退屈|たいくつ|to feel bored, to get bored with
ストレス||stress
たまる||to collect, to gather, to save
気分|きぶん|feeling, mood
悪い|わるい|bad, poor, undesirable
忙しい|いそがしい|busy, occupied, hectic
困る|こまる|to be troubled, to have difficulty
幸せ|しあわせ|happiness, good fortune, luck
楽しみ|たのしみ|something to look forward to
うらやましい||envious, jealous
感動|かんどう|being deeply moved emotionally, excitement
泣く|なく|to cry, to weep, to sob
出す|だす|to take out, to put out
落ち着く|おちつく|to calm down, to compose oneself
会う|あう|to meet, to encounter, to see
大好き|だいすき|loveable, very likeable, like very much
恋しい|こいしい|yearned for, longed for, missed
自信|じしん|self-confidence, confidence
何時|なんじ|what time
七時半|しちじはん|half past 7
今日|きょう|today, this day
何曜日|なんようび|what day?, what day of the week?
月曜日|げつようび|Monday
何日|なんにち|what day
始まる|はじまる|to begin, to start, to commence
九時|くじ|9 o'clock
五時|ごじ|5 o'clock
あと||after; more
五分|ごふん|5 minutes
早い|はやい|early, fast
遅い|おそい|late, slow
昨日|きのう|yesterday
休み|やすみ|a day off, rest
明後日|あさって|day after tomorrow
帰る|かえる|to return, to come home, to go home
毎朝|まいあさ|every morning
六時|ろくじ|6 o'clock
起きる|おきる|to get up, to rise, to blaze up
週|しゅう|week
三回|さんかい|3 times
運動|うんどう|exercise, physical training, work-out
先週|せんしゅう|last week, the week before
京都|きょうと|Kyoto
来年|らいねん|next year
三日|みっか|the 3rd of the month, or 3 days
前|まえ|before, earlier, previously
着く|つく|to arrive at, to reach
一時間|いちじかん|1 hour
ちょうど||exactly
でも||but
時々|ときどき|sometimes, occasionally, at times
急ぐ|いそぐ|to hurry, to rush, to hasten
間に合う|まにあう|to be in time
顔|かお|face, visage
洗う|あらう|to wash, to cleanse, to rinse
歯|は|tooth
磨く|みがく|to polish, to shine, to brush
シャワー||shower
浴びる|あびる|to dash over oneself, to take, to bask in
朝ご飯|あさごはん|breakfast
食べる|たべる|to eat
パン||bread, pastries, pastry-based products
コーヒー||coffee
仕事|しごと|work, job, labor
家|いえ|house, home
晩ご飯|ばんごはん|dinner, evening meal
ご飯|ごはん|a meal, cooked rice
料理|りょうり|cooking, cookery, cuisine
皿|さら|plate, dish, platter
部屋|へや|room, chamber
掃除|そうじ|cleaning, sweeping, dusting
洗濯|せんたく|washing, laundry
ゴミ||rubbish, trash, garbage
電気|でんき|light, electricity
消す|けす|to turn off, to switch off
窓|まど|window
開ける|あける|to open, to unwrap, to unlock
ドア||door
閉める|しめる|to close, to shut
鍵|かぎ|lock
かける||to hang, to put on, to apply
鍵|かぎ|key
なくす||to lose, to mislay
靴|くつ|shoe, shoes, boots
脱ぐ|ぬぐ|to take off, to undress
お風呂|おふろ|bath
入る|はいる|to enter
テレビ||television, TV
音楽|おんがく|music
聞く|きく|to listen
寝る|ねる|to go to bed, to lie in bed
ほう||the side, the one (in comparisons)
眠れる|ねむれる|to be able to sleep
買い物|かいもの|shopping, purchased goods
荷物|にもつ|luggage, baggage, package
届く|とどく|to be delivered, to arrive
散歩|さんぽ|walk, stroll
猫|ねこ|cat
えさ||feed, fodder, pet food
あげる||to give
トイレ||toilet, restroom, bathroom
予約|よやく|reservation, appointment, booking
何名様|なんめいさま|how many people (polite)
メニュー||menu
おすすめる||to recommend
注文|ちゅうもん|order
ご注文|ごちゅうもん|order, request
お決まる|お|to be decided
決まる|きまる|to be decided, to be settled, to be fixed
同じ|おなじ|same
もの||thing
飲み物|のみもの|drink, beverage
ビール||beer
一つ|ひとつ|one thing
温かい|あたたかい|warm, mild, hot
お茶|おちゃ|tea
いただく||to eat, to drink
ごちそう||a feast, a treat
乾杯|かんぱい|cheers, bottoms-up, prosit
ちょっと||a little, a bit, slightly
辛い|からい|spicy, hot
甘い|あまい|sweet-tasting, sweet, sugary
すぎる||too much
熱い|あつい|hot
ので||because, so
卵|たまご|eggs, egg, spawn
アレルギー||allergy
おかわり||another helping, second helping, seconds
お箸|おはし|chopsticks
もらえる||to be able to get
フォーク||fork
みる||(try it and see)
お会計|おかいけい|the bill
別々|べつべつ|separate, respective
払える|はらえる|to be able to pay
一緒|いっしょ|together
払う|はらう|to pay
おごり||treat
持ち帰り|もちかえり|takeout
店内|てんない|store interior, inside of a shop
お酒|おさけ|alcohol, sake
飲める|のめる|to be able to drink
いくら||how much
全部|ぜんぶ|all, entire, whole
高い|たかい|high, tall; expensive
安い|やすい|cheap, inexpensive
お探し|おさがし|looking for
シャツ||shirt
探す|さがす|to search for, to look for, to hunt for
試着|しちゃく|trying on clothes
小さい|ちいさい|small, little, tiny
大きい|おおきい|big
サイズ||size
ほか||other, the rest
色|いろ|color, hue
やっぱり||as expected, sure enough
やめる||to stop, to cease, to discontinue
カード||card
現金|げんきん|cash, ready money, money on hand
袋|ふくろ|bag, sack, pouch
レシート||receipt, cash-register slip
返品|へんぴん|returned goods, returning purchased goods
プレゼント用|ぷれぜんとよう|for a present
包む|つつむ|to wrap up, to pack, to bundle
売り切れ|うりきれ|sold-out
買える|かえる|to be able to buy
開く|あく|to open
セール||sale
日本製|にほんせい|made in Japan
免税|めんぜい|tax exemption, duty exemption
駅|えき|railway station, train station
道|みち|road, path, street
迷う|まよう|to lose one's way, to get lost
近く|ちかく|near, neighborhood
コンビニ||convenience store
まっすぐ||straight, direct, upright
次|つぎ|next, following, subsequent
角|かど|corner, edge
右|みぎ|right, right-hand side
曲がる|まがる|to turn
信号|しんごう|traffic light, traffic signal
左|ひだり|left, left hand side
橋|はし|bridge
渡る|わたる|to cross over, to go across
銀行|ぎんこう|bank, banking institution
隣|となり|next, adjoining, adjacent
前|まえ|in front, before
郵便局|ゆうびんきょく|post office
向かい|むかい|facing, opposite, across the street
ここ||here
遠い|とおい|far, distant, far away
歩く|あるく|to walk
十分|じゅっぷん|10 minutes
すぐ||immediately, at once, right away
そこ||there
地図|ちず|map
見せる|みせる|to show, to display
電車|でんしゃ|train
新宿|しんじゅく|Shinjuku (in Tokyo)
乗り換える|のりかえる|to transfer, to change
降りる|おりる|to alight, to get off, to disembark
切符|きっぷ|ticket
二枚|にまい|2 flat things
何番線|なんばんせん|which platform
終電|しゅうでん|last train
乗る|のる|to get on, to get in, to board
バス停|ばすてい|bus stop
バス||bus
空港|くうこう|airport
止める|とめる|to stop, to turn off
タクシー||taxi
呼ぶ|よぶ|to call out, to call, to invoke
席|せき|seat
空く|あく|to become empty, to be free
座る|すわる|to sit, to squat
混む|こむ|to be crowded, to be packed
自転車|じてんしゃ|bicycle, bike
車|くるま|car, automobile, vehicle
三十分|さんじゅっぷん|30 minutes
駐車場|ちゅうしゃじょう|parking lot, car park, carpark
もう||very soon (with すぐ)
すぐ||soon, before long, shortly
一泊|いっぱく|1 night
二泊|にはく|2 nights
チェック||check, plaid, checkered
イン||in
チェックアウト||check-out
朝食|ちょうしょく|breakfast
付く|つく|to be attached, to be included
預かる|あずかる|to look after, to take care of, to keep
もらえる||(could you do it for me)
お湯|おゆ|hot water
出る|でる|to leave, to exit, to go out
エアコン||air con, air conditioner, air conditioning
壊れる|こわれる|to be broken, to break
替える|かえる|to replace
パスポート||passport
観光|かんこう|sightseeing, tourism
一週間|いっしゅうかん|1 week
滞在|たいざい|stay, sojourn
写真|しゃしん|photograph, photo, picture
撮る|とる|to take
入場料|にゅうじょうりょう|entrance fee, admission fee, admission
お土産|おみやげ|local specialty or souvenir bought as a gift while travelling
買う|かう|to buy
両替|りょうがえ|change, money exchange
有名|ゆうめい|famous
お寺|おてら|temple
温泉|おんせん|hot spring
景色|けしき|scenery, scene, landscape
きれい||pretty, lovely, beautiful
思い出|おもいで|memories, recollections, reminiscence
飛行機|ひこうき|airplane, aircraft
窓側|まどがわ|window-side
見つかる|みつかる|to be found, to be discovered
おる||(ongoing, humble)
会議|かいぎ|meeting, conference, session
中|ちゅう|in the middle of; inside
資料|しりょう|materials, data, document
送る|おくる|to send, to dispatch, to despatch
確認|かくにん|confirmation, verification, validation
少々|しょうしょう|a little (polite)
承知|しょうち|knowledge, awareness
かしこまる||to accept respectfully
締め切り|しめきり|deadline, closing, cut-off
金曜日|きんようび|Friday
お手伝い|おてつだい|help, assistance
コピー||copy, photocopy
名刺|めいし|business card
残業|ざんぎょう|overtime
取る|とる|to take, to pick up, to grab
休む|やすむ|to rest, to have a break
慣れる|なれる|to get used to, to grow accustomed to
来月|らいげつ|next month
新しい|あたらしい|new, novel, fresh
電話|でんわ|telephone, phone
担当者|たんとうしゃ|person in charge, person responsible
問題|もんだい|problem, question, issue
今週|こんしゅう|this week
部長|ぶちょう|head of a section or department
相談|そうだん|consultation, discussion, discussing
ミス||mistake, error, failure
しまう||(completely, or by mistake)
やり直す|やりなおす|to do over again, to redo, to start over
休憩|きゅうけい|rest, break, recess
件|けん|matter, affair, case
つく||to be attached, to be on
ご連絡|ごれんらく|contacting, getting in touch
宿題|しゅくだい|homework, assignment
忘れる|わすれる|to forget, to leave carelessly
テスト||examination, quiz, test
試験|しけん|examination, exam, test
合格|ごうかく|success, passing, eligibility
落ちる|おちる|to fail, to lose
図書館|としょかん|library
大学|だいがく|university, college
経済|けいざい|economy, economics
専攻|せんこう|major subject, special study
先生|せんせい|teacher, instructor, master
授業|じゅぎょう|lesson, class work, teaching
教科書|きょうかしょ|textbook, coursebook, schoolbook
十ページ|じゅっぺーじ|10 pages
開く|ひらく|to open, to undo, to unseal
静か|しずか|quiet, silent
答え|こたえ|answer, reply, response
わかる||I know!, I think so too!
それ||that
間違い|まちがい|mistake, error, blunder
ペン||pen
貸す|かす|to lend, to loan
本|ほん|book, volume, script
返す|かえす|to return, to restore, to put back
去年|きょねん|last year
卒業|そつぎょう|graduation, completion
留学|りゅうがく|studying abroad
N5||JLPT level N5
受ける|うける|to take (a test), to receive
もしもし||hello
田中|たなか|Tanaka (a name)
さん||Mr., Ms. (polite name ending)
申す|もうす|to say, to be called
直す|なおす|to fix, to correct, to repair
番号|ばんごう|number, series of digits
メッセージ||message
残せる|のこせる|to be able to leave (something)
聞こえる|きこえる|to be heard, to be audible
メール||email
アドレス||address
返事|へんじ|reply, answer, response
連絡|れんらく|contacting, contact, getting in touch
先|さき|ahead, first, the tip
交換|こうかん|exchange, interchange, switching
充電|じゅうでん|charging
切れる|きれる|to run out, to be cut
インターネット||Internet
パスワード||password
動画|どうが|video, movie, moving picture
リンク||link, directory entry
携帯|けいたい|mobile phone, cell phone
具合|ぐあい|condition, how you feel
頭|あたま|head
痛い|いたい|painful, sore
熱|ねつ|fever, temperature
風邪|かぜ|cold, influenza, flu
ひく||to catch (a cold); to pull
咳|せき|cough, coughing, tussis
止まる|とまる|to stop, to come to a stop
吐き気|はきけ|nausea, sickness in the stomach
めまい||dizziness, giddiness, vertigo
足|あし|leg, foot
けが||injury, hurt
病院|びょういん|hospital, clinic, doctor's office
医者|いしゃ|doctor, physician
診る|みる|to examine
もらう||(have someone do it for me)
薬|くすり|medicine, pharmaceuticals, drugs
飲む|のむ|to drink, to gulp, to swallow
一日三回|いちにちさんかい|three times a day
薬局|やっきょく|pharmacy, drugstore, chemist's
妊娠|にんしん|conception, pregnancy
だいぶ||quite a lot
健康|けんこう|health
ため||for the sake of, because
走る|はしる|to run
体|からだ|health, constitution
助ける|たすける|to help, to assist
危ない|あぶない|dangerous, risky, hazardous
救急車|きゅうきゅうしゃ|ambulance
警察|けいさつ|police
火事|かじ|fire, conflagration
地震|じしん|earthquake
逃げる|にげる|to escape, to run away
財布|さいふ|purse, handbag, wallet
盗む|ぬすむ|to steal
交番|こうばん|police box, koban
事故|じこ|accident, incident, trouble
息|いき|breath, breathing
大使館|たいしかん|embassy
緊急|きんきゅう|urgency, emergency
触る|さわる|to touch, to feel
天気|てんき|weather, the elements
暑い|あつい|hot, warm, sultry
外|そと|outside, exterior
寒い|さむい|cold
涼しい|すずしい|cool, refreshing
雨|あめ|rain
降る|ふる|to fall, to come down
傘|かさ|umbrella, parasol
持つ|もつ|to hold, to take, to carry
行く|いく|(and go, or from now on)
風|かぜ|wind, breeze, draught
強い|つよい|strong, potent, competent
曇る|くもる|to get cloudy, to cloud over
晴れる|はれる|to clear up, to clear away, to be sunny
台風|たいふう|typhoon, hurricane
蒸し暑い|むしあつい|humid, sultry
春|はる|spring, springtime
一番|いちばん|number 1
桜|さくら|cherry tree, cherry blossom
咲く|さく|to bloom, to flower, to blossom
夏|なつ|summer
海|うみ|sea, ocean, waters
秋|あき|autumn, fall
葉|は|leaf, blade, needle
冬|ふゆ|winter
日|ひ|day, sun
短い|みじかい|short
だんだん||gradually, by degrees, little by little
暖かい|あたたかい|warm, mild, hot
暇|ひま|spare time, free time, leisure
とき||when, time
映画|えいが|movie, film
ギター||guitar
弾ける|ひける|to be able to play (an instrument)
サッカー||soccer
スポーツ||sport, sports
得意|とくい|good at
ない||not (with じゃ or では: is not)
出かける|でかける|to go out, to leave, to depart
アニメ||animation, animated film, animated cartoon
漫画|まんが|cartoon, comic, comic strip
ゲーム||game
その||that
泳ぐ|およぐ|to swim
山|やま|mountain, hill
登る|のぼる|to ascend, to go up, to climb
カラオケ||karaoke
絵|え|picture, drawing, painting
描く|かく|to draw, to paint, to sketch
毎週|まいしゅう|every week
ジム||gym, gymnasium
チーム||team
応援|おうえん|aid, assistance, help
たち||(makes a group: more than one)
勝つ|かつ|to win, to gain victory
試合|しあい|match, game, bout
負ける|まける|to lose
昼ご飯|ひるごはん|lunch, midday meal
土曜日|どようび|Saturday
都合|つごう|whether it suits you
日曜日|にちようび|Sunday
喜ぶ|よろこぶ|to be delighted, to be glad, to be pleased
行ける|いける|to be able to go
今度|こんど|next time, this time
誘う|さそう|to invite, to ask, to call
用事|ようじ|something to do
予定|よてい|plans, arrangement, schedule
変える|かえる|to change, to alter, to transform
約束|やくそく|promise, agreement, arrangement
向かう|むかう|to head toward
パーティー||party
借りる|かりる|to borrow, to have a loan
たばこ||cigarette
吸う|すう|to smoke, to breathe in, to inhale
いける||to be able to go; good, acceptable
やり方|やりかた|way, manner, method
教える|おしえる|to teach, to instruct
取る|とる|to pass, to hand, to give
塩|しお|salt, common salt, table salt
来る|くる|(and come back, or up to now)
サイン||sign, signal, indication
考える|かんがえる|to think, to think over, to ponder
声|こえ|voice
通す|とおす|to through
賛成|さんせい|approval, agreement, support
反対|はんたい|opposition, the opposite
通り|とおり|the way that, street
考え|かんがえ|idea, notion, imagination
こっち||this way, this direction
違う|ちがう|to differ, to vary
簡単|かんたん|simple, easy, uncomplicated
大切|たいせつ|important, necessary, indispensable
正直|しょうじき|honest, frank, candid
聞く|きく|to hear
確か|たしか|sure, certain, positive
あまり||(with ない) not very; too much
はっきり||clearly, plainly, distinctly
信じる|しんじる|to believe, to believe in
決める|きめる|to decide, to choose, to determine
めっちゃ||very, extremely, excessively
マジ||really, seriously
やばい||awful; amazing (slang)
別|べつ|separate, different
ずるい||sly, cunning, sneaky
ほる||to leave alone
ふざける||to joke around
任せる|まかせる|to entrust to another, to leave to
遊ぶ|あそぶ|to meet up (with friends), to hang out
なん||what
とりあえず||for now, for the time being
親切|しんせつ|kind, gentle, considerate
背|せ|height, back
髪|かみ|hair
長い|ながい|long
眼鏡|めがね|glasses, eyeglasses, spectacles
赤い|あかい|red, crimson, scarlet
着る|きる|to wear, to put on
父|ちち|father
厳しい|きびしい|severe, strict, rigid
町|まち|town, block, neighborhood
広い|ひろい|spacious, vast, wide
狭い|せまい|narrow, confined, small
多い|おおい|many, numerous, a lot
彼|かれ|he, boyfriend
守る|まもる|to keep, to abide, to observe
歌|うた|song
似る|にる|to resemble, to look like, to be like
かばん||bag, satchel, briefcase
重い|おもい|heavy, weighty
全然|ぜんぜん|wholly, entirely, completely
本物|ほんもの|genuine article, real thing, real deal
みたい||-like, sort of, similar to
店|みせ|store, shop, establishment
人気|にんき|popularity, public favor
便利|べんり|convenient, handy, useful
柔らかい|やわらかい|soft, tender, pliant
明るい|あかるい|bright, brightly-colored
お誕生日|おたんじょうび|birthday (polite)
あける||to open, to begin (a new year)
お年|おとし|year (polite)
今年|ことし|this year
メリー||merry
クリスマス||Christmas
ご結婚|ごけっこん|marriage (polite)
ご卒業|ごそつぎょう|graduation, completion (polite)
つまる||to be packed
プレゼント||present, gift
もらう||to receive, to get
お体|おからだ|body (polite)
ご愁傷|ごしゅうしょう|grief, sorrow (polite)
お気の毒|おきのどく|I am sorry, a pity
ご遠慮|ごえんりょ|reserve, constraint (polite)
遠慮|えんりょ|reserve, constraint, restraint
お互い|おたがい|each other, one another
継続|けいぞく|continuation
力|ちから|power, authority, influence
七転び|ななころび|seven falls
八|や|8
起き|おき|getting up
猿|さる|monkey, ape, non-human primate
木|き|tree
落ちる|おちる|to fall down, to drop, to fall
一石二鳥|いっせきにちょう|killing two birds with one stone
百聞|ひゃくぶん|hearing many times
一見|いっけん|look, glimpse, glance
如く|しく|to match, to equal
サラ||Sarah (a name)
あなた||you
カナダ||Canada
半年|はんとし|half a year, six months
看護師|かんごし|nurse, registered nurse, RN
大学生|だいがくせい|university student, college student
何年生|なんねんせい|what grade
三年生|さんねんせい|third-year student
大阪|おおさか|Osaka
ところ||place; just about to, just when
弟|おとうと|younger brother, little brother
いくつ||how old?
見える|みえる|to be visible, to look like
お上手|おじょうず|skill, skillful, dexterity
いえ||no (softer)
文化|ぶんか|culture, civilization, civilisation
だから||so, that's why
由美|ゆみ|Yumi (a name)
お話|おはなし|talk, story (polite)
二回目|にかいめ|2 times
うん||yes, yeah, uh huh
おかえり||welcome home
ええ||yes, that is correct, right
ぜひ||certainly, without fail
ぐっすり||soundly, fast
夏休み|なつやすみ|summer vacation, summer holiday
みんな||everyone, everybody, all
三人|さんにん|3 people
七時|しちじ|7 o'clock
魚|さかな|fish
お飲み物|おのみもの|drink, beverage (polite)
二つ|ふたつ|2 things
のに||although, despite, even though
豆腐|とうふ|tofu, bean curd, beancurd
大豆|だいず|soya bean, soybean, soy
作る|つくる|to make, to produce, to manufacture
お味|おあじ|flavor, flavour (polite)
いかが||how, in what way, how about
お水|おみず|water
お持ち|おもち|having, holding; taking (polite)
肉|にく|meat
野菜|やさい|vegetable
ご||(polite beginning)
お召し上がる|お|to eat, to drink (respectful)
満席|まんせき|full house, all seats occupied
納豆|なっとう|natto
紅茶|こうちゃ|black tea
ミルク||milk
入れる|いれる|to put in, to let in, to take in
えび||prawn, shrimp, lobster
三千円|さんぜんえん|3,000 yen
二千円|にせんえん|2,000 yen
試着室|しちゃくしつ|dressing room, fitting room
あちら||that way, that direction, over there
青|あお|blue, azure
黒|くろ|black
ご利用|ごりよう|use, utilization (polite)
お支払い|おしはらい|payment (polite)
ポイント||point
棚|たな|shelf, ledge, rack
夜|よる|night
どっち||which one
似合う|にあう|to suit, to match, to become
質|しつ|quality, value
お弁当|おべんとう|bento, Japanese box lunch
温める|あたためる|to warm, to heat
りんご||apple
三つ|みっつ|3 things
四百五十円|よんひゃくごじゅうえん|450 yen
千円|せんえん|1,000 yen
五百五十円|ごひゃくごじゅうえん|550 yen
お返し|おかえし|change
あの||that over there
右側|みぎがわ|right side, right-hand side
二階|にかい|floor 2, or 2 floors
ホテル||hotel
美術館|びじゅつかん|art gallery, art museum
五番|ごばん|number 5
渋谷|しぶや|Shibuya (in Tokyo)
近い|ちかい|near, close, short
出口|でぐち|exit, gateway, way out
階段|かいだん|stairs, stairway, staircase
下|した|under, below
十時十五分|じゅうじじゅうごふん|10:15
二番|にばん|number 2
線|せん|line, stripe, stria
品川|しながわ|Shinagawa (in Tokyo)
一枚|いちまい|1 flat thing
片道|かたみち|one-way
往復|おうふく|making a round trip, going and returning
四十分|よんじゅっぷん|40 minutes
十二時|じゅうにじ|12 o'clock
千二百円|せんにひゃくえん|1,200 yen
黒い|くろい|black
スミス||Smith (a name)
何泊|なんぱく|how many nights
六時半|ろくじはん|half past 6
お部屋|おへや|room
何番|なんばん|what number
動く|うごく|to operate, to run, to go
係|かかり|charge, duty, person in charge
者|もの|person
参る|まいる|to go, to come (humble)
預ける|あずける|to leave, to put, to place
戻る|もどる|to return, to go back
旅行|りょこう|travel, trip, journey
目的|もくてき|purpose, goal, aim
十日間|とおかかん|10 days
北海道|ほっかいどう|Hokkaido
つもり||intention, plan
チーズ||cheese
沖縄|おきなわ|Okinawa
午後|ごご|afternoon, p.m.
三時|さんじ|3 o'clock
二時間|にじかん|2 hours
通路|つうろ|passage, pathway, roadway
側|がわ|side, part
お菓子|おかし|confections, sweets, candy
富士山|ふじさん|Mount Fuji, Mt. Fuji, Fujiyama
二時|にじ|2 o'clock
バイト||part-time job, side job
来る|くる|to come to be, to become, to get
今晩|こんばん|tonight, this evening
変わる|かわる|to change, to be transformed
急|きゅう|urgent, pressing
ラーメン||ramen, Chinese-style noodles
寿司|すし|sushi, anything made with vinegared rice
十時|じゅうじ|10 o'clock
水曜日|すいようび|Wednesday
手伝い|てつだい|help
いただける||(could you do it, very polite)
三階|さんがい|floor 3, or 3 floors
会議室|かいぎしつ|conference room, council room
ころ||around, about when
報告書|ほうこくしょ|report
大変|たいへん|difficult, hard
ご質問|ごしつもん|question, inquiry (polite)
会社|かいしゃ|company, corporation
技術|ぎじゅつ|technology, engineering
興味|きょうみ|interest, curiosity, zest
経験|けいけん|experience
三年間|さんねんかん|3 years
山田|やまだ|Yamada (a name)
外す|はずす|to leave, to go away from, to step out
伝言|でんごん|verbal message, word
お電話|おでんわ|telephone call
ゼロ三|ぜろさん|zero three (an area code)
一二三四|いちにさんよん|4
五六七八|ごろくななはち|8
今電車|こんでんしゃ|now, on the train
中|なか|inside, in the middle
あ||ah, oh
間違える|まちがえる|to make a mistake, to commit an error
よろしい||good, OK, all right
届く|とどく|to reach, to touch, to get to
言葉|ことば|word, words, phrase
やま||mountain
説明|せつめい|explanation, exposition
歴史|れきし|history
平日|へいじつ|weekday, ordinary days
八時|はちじ|8 o'clock
何時間|なんじかん|how many hours?
カフェ||café, cafe, coffeehouse
消しゴム|けしごむ|eraser, rubber
落とす|おとす|to drop, to lose, to let fall
休む|やすむ|to be absent, to take a day off
寝る|ねる|to sleep
今朝|けさ|this morning
三十八度|さんじゅうはちど|38 times
顔色|かおいろ|complexion, one's color
食後|しょくご|after a meal
花粉症|かふんしょう|hay fever, pollinosis
痛む|いたむ|to hurt, to ache, to feel a pain
押す|おす|to push, to press
公園|こうえん|park
転ぶ|ころぶ|to fall down, to fall over
保険証|ほけんしょう|insurance card
旅行者|りょこうしゃ|traveler
入院|にゅういん|hospitalization, hospitalisation
治る|なおる|to get better, to get well, to recover
茶色|ちゃいろ|light brown, tawny
革|かわ|leather
揺れる|ゆれる|to shake, to sway, to waver
机|つくえ|desk
パソコン||personal computer
変|へん|strange, odd, peculiar
音|おと|sound, noise, report
水|みず|water
ポケット||pocket
Wi-Fi||Wi-Fi
つながる||to be tied together, to be connected to
合う|あう|to match, to fit
考え|かんがえ|thinking, thought, view
話|はなし|tale, story, fable
発表|はっぴょう|announcement, publication, presenting
泳げる|およげる|to be able to swim
食べ物|たべもの|food
カレー||curry
生活|せいかつ|living, life, livelihood
ときどき||sometimes, occasionally, at times
優しい|やさしい|kind, gentle
諦める|あきらめる|to give up, to abandon, to resign oneself
続ける|つづける|to continue, to keep on
将来|しょうらい|future, prospects
夢|ゆめ|dream
自分|じぶん|myself, yourself, oneself
持つ|もつ|to possess, to have, to own
すく||to become empty
お金貸|おかねか|money, lend
面白い|おもしろい|enjoyable, fun, entertaining
だって||because; but
え||huh, what?
しょう||let's, probably
最後|さいご|end, conclusion
曲|きょく|composition, piece of music, song
お母さん|おかあさん|mother, mom, mum
手|て|hand, arm
片付ける|かたづける|to tidy up
牛乳|ぎゅうにゅう|milk
帰り|かえり|return, coming back
遊ぶ|あそぶ|to play, to enjoy oneself
行く|いく|to walk
お父さん|おとうさん|father, dad, papa
庭|にわ|garden, yard, courtyard
花|はな|flower, blossom, bloom
国|くに|country, state
雪|ゆき|snow, snowfall
お花見|おはなみ|cherry blossom viewing
お昼|おひる|noon, midday
紹介|しょうかい|introduction, presentation, referral
あそこ||there, over there, that place
五人|ごにん|5 people
昨|さく|last, yesterday
妹|いもうと|younger sister
彼女|かのじょ|she, girlfriend
クラス||class
速い|はやい|fast, quick, hasty
けれども||but, however, although
うるさい||noisy, loud
しかし||however, but
レストラン||restaurant
それじゃ||well then
観る|みる|to see, to look, to watch
ろうそく||candle
古い|ふるい|old, aged, ancient
捨てる|すてる|to throw away, to cast away, to dump
始める|はじめる|to start, to begin, to commence
みかん||mandarin), mandarin orange, tangerine
雰囲気|ふんいき|atmosphere, mood, ambience
良い|よい|good, excellent, fine
ジュース||juice
ピザ||pizza
ハンバーガー||hamburger
美味しい|おいしい|delicious, tasty, sweet
リンゴ||apple
かわいい||cute, adorable, charming
きれい||clean, clear, pure
面白い|おもしろい|amusing, funny, comical
選ぶ|えらぶ|to choose, to select
ほしい||wanted, wished for, in need of
朝|あさ|morning
9時|くじ|9 o'clock
5時|ごじ|5 o'clock
三百ページ|さんびゃくぺーじ|300 pages
20分|にじゅっぷん|20 minutes
一日中|いちにちじゅう|all day long, all the day
10時間|じゅうじかん|10 hours
100ページ||100 pages
昼ごろ|ひるごろ|around noon
学校|がっこう|school
バナナ||banana
スーパー||supermarket
夕食|ゆうしょく|evening meal, dinner
止める|とめる|to park
ケーキ||cake
果物|くだもの|fruit
朝ごはん|あさごはん|breakfast
ピアノ||piano
弾く|ひく|to play
タバコ||cigarette
教室|きょうしつ|classroom
一杯|いっぱい|1 cup
参加|さんか|participation, joining, entry
解く|とく|to solve, to work out, to answer
歌う|うたう|to sing
たくさん||a lot, lots, plenty
ドレス||dress
作家|さっか|author, writer, novelist
笑顔|えがお|smiling face, smile
いつも||always, all the time, at all times
遅刻|ちこく|lateness, tardiness, arriving late
新聞|しんぶん|newspaper
デザート||dessert
カロリー||calorie
怠け者|なまけもの|lazy person, lazy fellow, slothful person
もっと||more, even more, longer
母|はは|mother
手紙|てがみ|letter, missive, note
くれる||to give (to me)
さっき||a short while ago, a moment ago, just now
ぜんぜん||at all, in the slightest
暗い|くらい|dark, gloomy, murky
そして||and, and then, thus
そちら||that person
方|ほう|way, direction; person (polite)
どなた||who
それから||and then, after that
だいたい||generally, on the whole, mostly
100人|ひゃくにん|100 people
だいたい||general, rough
2時間|にじかん|2 hours
終える|おえる|to finish
たいてい||mostly, ordinarily, usually
8時|はちじ|8 o'clock
起きる|おきる|to wake up, to be awake, to stay awake
休日|きゅうじつ|holiday, day off
踊る|おどる|to dance
だれ||who
ノック||knock, knocking
答える|こたえる|to answer, to reply
お寿司|おすし|sushi
場所|ばしょ|place, location, spot
ノート||notebook computer, laptop
使える|つかえる|to be able to use, usable
今週末|こんしゅうまつ|this weekend
服|ふく|clothes
なに||what
冷蔵庫|れいぞうこ|refrigerator, fridge
なん歳|なんさい|how old
こんな||this sort of, this kind of, like this
汚い|きたない|dirty, filthy, foul
なんでも||anything
頼む|たのむ|to call, to order, to reserve
アドバイス||advice
鞄|かばん|bag, satchel, briefcase
バッグ||bag
たいへん||difficult, hard
ほとんど||mostly, nearly, practically
出席|しゅっせき|attendance, presence, appearance
腕前|うでまえ|ability, skill, facility
池|いけ|pond
読める|よめる|to be able to read
褒める|ほめる|to praise, to commend, to compliment
ボタン||button
習う|ならう|to take lessons in, to be taught, to learn
嘘|うそ|lie, fib, falsehood
はず||should, bound, expected
お帰り|おかえり|welcome home
社長|しゃちょう|company president, manager, director
召し上がる|めしあがる|to eat, to drink
おっしゃる||to say, to speak, to tell
ご覧|ごらん|seeing, looking, watching
ご案内|ごあんない|guidance, leading, showing around
お手紙|おてがみ|letter (polite)
拝見|はいけん|seeing, looking at
お宅|おたく|your house, your home, your family
伺う|うかがう|to visit
おる||to be (humble)
鈴木|すずき|Suzuki (a name)
元気|げんき|lively, full of spirit, energetic
時計|とけい|clock, watch, timepiece
頃|ころ|around, about when
一生|いっしょう|whole life, a lifetime, all through life
懸命|けんめい|eager, earnest, strenuous
昼休み|ひるやすみ|lunch break, noon recess, noon rest period
間|あいだ|between, while
海外|かいがい|foreign, abroad, overseas
お金|おかね|money
話|はなし|talk, speech, chat
いただく||to receive, to get, to accept
さしあげる||to give (humble)
待たす|またす|to keep waiting
生徒|せいと|pupil, student, schoolchild
今夜|こんや|this evening, tonight
あげる||(do it for someone)
ある||(has been done)
これ||now, this point
いく||(and go, or from now on)
いただく||(have someone do it, humble)
運ぶ|はこぶ|to carry, to transport, to move
投函|とうかん|mailing, posting
おく||(ahead of time)
作文|さくぶん|writing, composition
ちょっと||hey!, come on, excuse me
これ||hey, oi, come on
お客|おきゃく|customer, guest
ニュース||news
定刻|ていこく|appointed time, timetable, schedule
字|じ|character, letter, written text
よう||way, seeming, so that
メモ||memo, note, memorandum
笑う|わらう|to laugh
寝坊|ねぼう|sleeping in late, oversleeping
引っ越す|ひっこす|to move, to change residence
赤ちゃん|あかちゃん|baby, infant
急|きゅう|sudden, abrupt, unexpected
機械|きかい|machine, mechanism
三日間|みっかかん|3 days
若い|わかい|young, youthful
フレンドリー||friendly
仲良く|なかよく|getting along well
なれる||to be able to become
価格|かかく|price, value, cost
手頃|てごろ|suitable, reasonable, moderate
お勧める|お|to recommend
配る|くばる|to distribute, to hand out, to deliver
そんな||such, that sort of, that kind of
止む|やむ|to cease, to stop, to be over
お休み|おやすみ|rest, a day off (polite)
スキー||skiing
ポチ||Pochi (a dog's name)
となり||house next door, neighbouring house
トトロ||Totoro
はし||bridge
出発|しゅっぱつ|departure
10分|じゅっぷん|10 minutes
レポート||report, paper
提出|ていしゅつ|presentation, submission, production
まま||as it is, unchanged
病気|びょうき|illness, sick
ソフトウェア||software
うえ||on top of that
手ごろ|てごろ|suitable, reasonable, moderate
美人|びじん|beautiful woman
値段|ねだん|price, cost
初心者|しょしんしゃ|beginner
作れる|つくれる|to be able to make
上|うえ|above, on; on top of that
うち||while; inside; my home
相手|あいて|other party, addressee
切る|きる|to cut, to hang up, to finish
食べかけ|たべかけ|half-eaten
かわり||in place of
お金持ち|おかねもち|rich person
くせ||habit; (くせに) even though
ケチ||stinginess, miserliness, penny-pinching
20時|にじゅうじ|20 o'clock
五百メートル|ごひゃくめーとる|500 meters
世界|せかい|the world, society, the universe
解決|かいけつ|settlement, solution, resolution
方法|ほうほう|method, process, manner
すこし||small quantity, little, few
中止|ちゅうし|suspension, stoppage, discontinuance
練習|れんしゅう|practice, training, drill
結果|けっか|result, consequence, outcome
1時間|いちじかん|1 hour
焼きたて|やきたて|fresh made, freshly baked, freshly roasted
たとえ||even if, no matter, if
とたん||the moment that
逃げ出す|にげだす|to run away, to flee, to make off
たび||every time
心|こころ|mind, heart, spirit
弾む|はずむ|to spring, to bound, to bounce
忘れ物|わすれもの|lost article, something forgotten
ついで||while you're at it
虫|むし|insect, bug, cricket
つまり||that is to say, that is, in other words
叔母|おば|aunt
引く|ひく|to catch
ごらん||look, try (polite)
ですから||so, therefore
コート||coat
はじめて||for the first time; only after
分かる|わかる|to become clear, to be known
会|かい|event, meeting
開催|かいさい|holding, opening, hosting
本屋|ほんや|bookstore, bookshop
ハリー||Harry
ポッター||Potter
思い浮かぶ|おもいうかぶ|to occur to, to remind of, to come to mind
コンビニエンス||convenience
ストア||store, shop
居心地|いごこち|comfort
とおり||exactly as, the way that
作る|つくる|to prepare, to brew
ところが||however
弁護士|べんごし|lawyer, attorney
どんな||no matter what, whatever, any
解ける|とける|to be solved, to be resolved
市場|しじょう|market
なんか||something like, somehow
おく||to put; to do ahead of time
行う|おこなう|to do, to carry out
かわる||to take the place of, to substitute for
出る|でる|to attend, to participate, to take part
水泳|すいえい|swimming
ひどい||awful, cruel
学ぶ|まなぶ|to study, to learn, to take lessons in
とる||to take
予報|よほう|forecast, prediction
対する|たいする|to be directed at, toward
比べる|くらべる|to compare, to make a comparison
関する|かんする|to be about
フランス||France
語|ご|language
のに||if only, I wish
数学|すうがく|mathematics, arithmetic
ふり||pretending; swing
死ぬ|しぬ|to die
点|てん|point
まったく||completely, at all
10時|じゅうじ|10 o'clock
まるで||as if, as though, just like
天使|てんし|angel
美しい|うつくしい|beautiful, pretty, lovely
めった||(with ない) rarely
外食|がいしょく|eating out, dining out
もしかすると||perhaps, possibly
もし||if
手伝える|てつだえる|to be able to help
鳥|とり|bird
空|そら|sky, the air, the heavens
飛ぶ|とぶ|to fly, to soar
後ろ|うしろ|back, behind, rear
インフルエンザ||influenza, flu
わけ||reason, the case that
嫌い|きらい|disliked, hated, disagreeable
いく||to go, to go on
わり||considering, for
点数|てんすう|marks, points, score
書き上げる|かきあげる|to finish writing, to complete
一|いち|1
晩|ばん|evening, night
必ずしも|かならずしも|not necessarily (with a negative)
限る|かぎる|to be best, to be the best plan
昼寝|ひるね|nap, siesta
最中|さいちゅう|right in the middle of
鳴る|なる|to sound, to ring, to resound
決して|けっして|ever, by any means, in the least
違い|ちがい|difference, distinction, discrepancy
とも||together with
子供向き|こどもむき|suited to children
書き直す|かきなおす|to write out, to make a fair copy
助け合う|たすけあう|to help each other, to cooperate
あるいは||or, either ... or
おまけ||an extra, a bonus
さて||well, now, then
しかも||moreover, furthermore
したがう||to follow, to obey
立派|りっぱ|splendid, fine, handsome
成果|せいか|result, outcome, fruits
すなわち||that is, namely, i.e.
成功|せいこう|success, hit
それなら||in that case
味|あじ|flavor, flavour, taste
ただ||but, however, nevertheless
努力|どりょく|effort, exertion, endeavour
ただし||but, however, provided that
ちなみ||(ちなみに) by the way
非常|ひじょう|extreme, emergency
昨夜|さくや|last night, yesterday evening
遠く|とおく|far away, distant, at a distance
なお||furthermore, in addition, moreover
もっとも||natural, reasonable; most
雨|あめ|rainy day, rainy weather
要する|ようする|to need; (要するに) in short
足りる|たりる|to be sufficient, to be enough
工事|こうじ|construction work
通れる|とおれる|to be able to pass
駅前|えきまえ|in front of a station
広場|ひろば|public square, square, plaza
イベント||event
はじめ||beginning, start, outset
全員|ぜんいん|all members, all hands, everyone
スポット||spot, dot, mark
外国|がいこく|foreign country
環境|かんきょう|environment, circumstance
めぐる||to concern
多く|おおく|many, much, plenty
議論|ぎろん|argument, discussion, dispute
事件|じけん|event, affair, incident
続く|つづく|to continue, to keep going
実話|じつわ|true story
もと||under, based on
意見|いけん|opinion, view, comment
計画|けいかく|plan, project, schedule
変更|へんこう|change, modification, alteration
さんざん||thoroughly, completely, utterly
あげく||after, at the end of
楽しむ|たのしむ|to enjoy
かい||a time, an instance
苦労|くろう|trouble, hardship, difficulty
失敗|しっぱい|failure, mistake, blunder
言いかける|いいかける|to start to say, to attempt to say
無責任|むせきにん|irresponsibility
破る|やぶる|to tear, to rip, to break
プロジェクト||project
引き受ける|ひきうける|to take on, to undertake, to accept
ある||not (with じゃ or では: is not)
六月|ろくがつ|June
七月|しちがつ|July
大人|おとな|adult, grown-up
不思議|ふしぎ|wonderful, marvelous, strange
富士見|ふじみ|Fujimi (a place name: view of Mount Fuji)
驚く|おどろく|to be surprised, to be astonished
得る|える|to get, to earn, to acquire
辞める|やめる|to resign, to retire, to quit
元|もと|former; origin
選手|せんしゅ|player, athlete, team member
給料|きゅうりょう|salary, wages, pay
まし||better, less bad
ゴミだらけ||covered in trash
悪い|わるい|at fault, to blame, in the wrong
地球|ちきゅう|Earth, the globe
温暖化|おんだんか|warming
進行|しんこう|advance, advancement, progress
かなう||to come true, to match
遊び|あそび|playing
優秀|ゆうしゅう|superior, excellent, brilliant
徹夜|てつや|staying up all night
当然|とうぜん|natural, right, proper
過ごす|すごす|to pass, to spend
お忙しい|おいそがしい|busy, occupied (polite)
貯金|ちょきん|putting money aside, savings, deposit
借金|しゃっきん|debt, loan, liabilities
レース||race
年|とし|year, age
取る|とる|to get, to obtain, to acquire
体|からだ|body
弱い|よわい|weak, frail, delicate
物|もの|one's things, possessions, property
的|てき|-like, related to
入学|にゅうがく|entry to school or university
あたる||to correspond to, to hit
必要|ひつよう|necessary, needed, essential
書類|しょるい|document, official papers
分野|ぶんや|field, sphere, realm
かかわる||to be connected to
気温|きおん|air temperature
下がる|さがる|to come down, to go down, to fall
親|おや|parent, parents, mother and father
につけ||whether, in
思い出す|おもいだす|to recall, to remember, to recollect
つれる||to go along with
人口|じんこう|population
増える|ふえる|to increase, to multiply
ともなう||to come along with
交通|こうつう|traffic, transportation, communication
渋滞|じゅうたい|congestion, delay, stagnation
悪化|あっか|deterioration, growing worse, aggravation
ほか||nothing except, nothing but
運転手|うんてんしゅ|driver, chauffeur
不注意|ふちゅうい|carelessness, inattention, thoughtlessness
起こる|おこる|to occur, to happen
一年|いちねん|1 years
わたる||to cross over, to go across
先立つ|さきだつ|to precede, to go before
予想|よそう|expectation, anticipation, prediction
反する|はんする|to be contrary to, to be inconsistent with
研究|けんきゅう|study, research, investigation
基づく|もとづく|to be grounded on, to be based on
治療|ちりょう|treatment, care, therapy
法|ほう|method
開発|かいはつ|development, exploitation
尊敬|そんけい|respect, esteem, reverence
念|ねん|sense, idea, thought
要望|ようぼう|demand for, request
応える|こたえる|to respond, to answer, to meet
作る|つくる|to create, to compose
量|りょう|quantity, amount, volume
応ずる|おうずる|to answer, to respond, to meet
汗|あせ|sweat, perspiration
かく||like this, such, thus
川|かわ|river, stream
沿う|そう|to run along, to run beside, to stick to
噂|うわさ|rumor, report
過ぎる|すぎる|to pass, to go beyond
長年|ながねん|long time, many years
教育|きょういく|education, schooling, training
関わる|かかわる|to be involved in
商品|しょうひん|commodity, article of commerce, goods
半額|はんがく|half the amount, half price, half fare
式|しき|ceremony
際する|さいする|(に際して) on the occasion of
校長|こうちょう|principal, headmaster
スピーチ||speech
効率|こうりつ|efficiency
最適|さいてき|most suitable, optimum, optimal
下|もと|under, below
賢い|かしこい|wise, clever, smart
失う|うしなう|to lose
デザイン||design
ともかく||anyhow, anyway, somehow or other
機能|きのう|function, facility, faculty
後悔|こうかい|regret, repentance, remorse
つらい||painful, bitter, heart-breaking
もとより||from the beginning, from the first
スペイン||Spain
抜き|ぬき|leaving out, omitting, skipping
悪口|わるぐち|slander, bad-mouthing, abuse
あんな||that sort of, that kind of, like that
二度|にど|2 times
人目|ひとめ|notice, attention, public eye
かまう||to mind, to care
打つ|うつ|to hit
時|とき|when, time
帰れる|かえれる|to be able to go home
早起き|はやおき|early rising
付き合い|つきあい|association, socializing, socialising
同然|どうぜん|the same as
道具|どうぐ|tool, implement, instrument
直しよう|なおしよう|a way to fix
三時間|さんじかん|3 hours
きっかけ||chance, start, cue
真剣|しんけん|serious, earnest
東大|とうだい|the University of Tokyo
目標|もくひょう|goal, target, aim
中心|ちゅうしん|center, middle
広がる|ひろがる|to spread, to extend, to stretch
年齢|ねんれい|age, years
問う|とう|to ask, to matter
愛|あい|love, affection, care
込める|こめる|to put into
通ずる|つうずる|to get through, to run through
取る|とる|to secure, to reserve, to save
頼り|たより|reliance, dependence
収入|しゅうにゅう|income, receipts, revenue
減る|へる|to decrease, to diminish, to abate
一方|いっぽう|on the one hand; while
支出|ししゅつ|expenditure, disbursement, expenses
調査|ちょうさ|investigation, examination, inquiry
結論|けつろん|conclusion
以上|いじょう|now that; more than
以来|いらい|since, henceforth
小説|しょうせつ|novel, story
一日|いちにち|one day, all day
反面|はんめん|on the other hand, opposite side, reverse
燃費|ねんぴ|fuel consumption, gas mileage
雑誌|ざっし|journal, magazine, periodical
若者向け|わかものむけ|aimed at young people
上陸|じょうりく|landing, disembarkation, landfall
恐れ|おそれ|fear, horror, anxiety
お越す|お|to come (respectful)
折|おり|occasion, time
お寄る|お|to stop by
末|すえ|the end; after a long
ようやく||finally, at last
まとまる||to come together, to be settled
次第|しだい|depending on; as soon as
理由|りゆう|reason, pretext, motive
寝|ね|sleep
不足|ふそく|insufficiency, deficiency, shortage
気味|きみ|a touch of, tending to
限り|かぎり|as far as, as long as
際|さい|on the occasion of, circumstances
笑う|わらう|to smile
抜く|ぬく|to do to the end, to carry through
加える|くわえる|to add, to add up, to sum up
社員|しゃいん|company employee
ジョギング||jogging
かたわら||while also doing
通う|かよう|to go to, to attend, to commute
多し|おおし|many
少なし|すくなし|few
悩み|なやみ|trouble, troubles, worry
無礼|ぶれい|rudeness, impoliteness, discourtesy
直接|ちょくせつ|direct, immediate, personal
とにかく||anyhow, at any rate, anyway
賛成とも|さんせいとも|whether agreeing
影響|えいきょう|influence, effect
分かる|わかる|I know!, I think so too!
子|こ|child
お礼|おれい|thanks, gratitude
かたがた||people, persons, everyone
散歩がてら|さんぽがてら|while out for a walk
三十キロ|さんじゅうきろ|30 kilos or kilometers
ある||a certain
持ち上げる|もちあげる|to elevate, to raise, to lift up
百万円|ひゃくまんえん|1,000,000 yen
千人|せんにん|1,000 people
集まる|あつまる|to gather, to collect, to assemble
家族ぐるみ|かぞくぐるみ|the whole family together
順調|じゅんちょう|favorable, doing well
進む|すすむ|to advance, to go forward
非難|ひなん|criticism, blame, censure
純粋|じゅんすい|pure, true, genuine
ことずくめ||nothing but things
謝罪|しゃざい|apology
すむ||to finish, to be settled
一分|いっぷん|1 minute
無駄|むだ|futility, waste, uselessness
リーダー||leader
常|つね|usual state of things
行動|こうどう|action, conduct, behavior
す||to do (old form)
専門家|せんもんか|specialist, expert, professional
愛でる|あいでる|to admire
神|かみ|god, deity, divinity
未来|みらい|the future
実益|じつえき|actual profit, practical use, benefit
兼ねる|かねる|to serve two purposes, to combine
作る|つくる|to raise, to grow, to cultivate
地|ち|earth, ground, land
すべて||everything, all, the whole
素晴らしい|すばらしい|wonderful, splendid, magnificent
今回|こんかい|this time, now
合格者|ごうかくしゃ|successful applicant
半数|はんすう|half the number
レベル||level, standard, amount
初級|しょきゅう|elementary level, beginner level
泥だらけ|どろだらけ|covered in mud, mud-caked
息子|むすこ|son
くる||to come
比べもの|くらべもの|something worthy of comparison
なんて||such a, things like
街中|まちなか|downtown
きらきら||glittering, sparkling, glistening
輝く|かがやく|to shine, to glitter, to sparkle
大抵|たいてい|mostly, ordinarily, usually
相まつ|あい|to be coupled with, to be combined with
ピクニック||picnic
大成功|だいせいこう|huge success
水なし|みずなし|without water
生きる|いきる|to live, to exist
なし||without
いざ||when it comes down to it
物理|ぶつり|physics, law of nature
風景|ふうけい|scenery, scene, landscape
メールなり||or an email
一目|ひとめ|glance, look, glimpse
重ねる|かさねる|to pile up, to heap up, to stack up
とうとう||finally, at last, ultimately
戦争|せんそう|war
時|じ|when, time
人々|ひとびと|people, men and women
困難|こんなん|difficulty, hardship, trouble
直面|ちょくめん|to face, to confront, to encounter
教師|きょうし|teacher
あり||there is, having
言動|げんどう|speech and conduct, words and deeds
アプリ||app, application
とどまる||to be limited to, to be confined to
他|ほか|other, the rest
言語|げんご|language
サポート||support
兄|あに|older brother, elder brother
ひきかえる||to be in contrast, to contrast (with)
まして||even more, let alone
何事|なにごと|what, what sort of thing
先駆ける|さきがける|to be the first
公開|こうかい|opening to the public
社会|しゃかい|society, public, community
ニーズ||needs, demands, requests
即する|そくする|to conform to, to agree with
改革|かいかく|reform, reformation, reorganization
ポリシー||policy
重要|じゅうよう|important, momentous, essential
限る|かぎる|to restrict, to limit, to confine
抜く|ぬく|to omit, to leave out, to go without
力|ちから|force, strength, might
昼食|ちゅうしょく|lunch, midday meal
ぬく||to do to the end, to carry through
いかん||depending on, how it is
許可|きょか|permission, approval, authorization
決定|けってい|decision, determination
延期|えんき|postponement, deferment, adjournment
存在|そんざい|existence, being
きっと||surely, undoubtedly, almost certainly
独断|どくだん|one's own judgement
嫌い|きらい|tendency, smack, touch
手前|てまえ|just in front of; because of (others watching)
所|ところ|place, spot, scene
贅沢|ぜいたく|luxury, extravagance
極み|きわみ|height, acme, extremity
賞|しょう|prize, award
光栄|こうえい|honor, glory
至り|いたり|utmost limit, extremity, result
おろか||let alone, not to mention
ペラペラ||fluently
書ける|かける|to be able to write
さておく||to set aside
学期|がっき|school term, semester
天候|てんこう|weather
泥まみれ|どろまみれ|muddy, mud-caked
歌唱力|かしょうりょく|one's skill as a singer
さる||(さることながら) not only, but
ダンス||dance
気候|きこう|climate
地域|ちいき|area, region
農業|のうぎょう|agriculture
適する|てきする|to fit, to suit
誠実さ|せいじつさ|sincerity
もつ||to hold, to have
信頼|しんらい|reliance, trust, faith
暗闇|くらやみ|darkness, the dark
危機|きき|crisis, critical situation, emergency
よそ||not caring for, being indifferent to
高級|こうきゅう|high class, high grade
退学|たいがく|dropping out of school
余儀|よぎ|(余儀なく) no other choice
前提|ぜんてい|condition, assumption, prerequisite
ビジネス||business
プラン||plan, scheme
作成|さくせい|making (a document or plan)
好天|こうてん|fine weather
立てる|たてる|to stand up, to put up, to set up
死|し|death, decease
境|さかい|border, boundary
性格|せいかく|character, personality, disposition
一変|いっぺん|complete change, about-face
引っ越し|ひっこし|moving, changing residence
機|き|chance, opportunity
家具|かぐ|furniture
皮切り|かわきり|the start of a series
全国|ぜんこく|the whole country
コンサート||concert
公演|こうえん|public performance
ツアー||tour
驚き|おどろき|surprise, astonishment, wonder
禁ずる|きんずる|to forbid, to suppress
経る|へる|to pass through, to go through
過去|かこ|the past
踏まえる|ふまえる|to be based on, to take into account
新た|あらた|new, fresh, novel
やめる||to resign, to retire, to quit
プロ||professional
ボクサー並み|ぼくさーなみ|on the level of a boxer
英語力|えいごりょく|command of English, proficiency in English
支える|ささえる|to support, to prop, to sustain
嫌う|きらう|to hate, to dislike, to loathe
無理やり|むりやり|forcibly, against one's will
見ずじまい|みずじまい|ending up not seeing
帰国|きこく|return to one's country
壊す|こわす|to break, to destroy, to demolish
弁償|べんしょう|reimbursement, compensation, reparation
走れる|はしれる|to be able to run
そば||side; (そばから) as soon as
散らかす|ちらかす|to scatter around, to leave untidy
最後|さいご|no sooner than, once, right after
欲|よく|greed, craving, desire
経つ|たつ|to pass, to elapse
関係|かんけい|relation, relationship, connection
別れる|わかれる|to separate, to break up, to divorce
実際|じっさい|truly, really, indeed
価値|かち|value, worth, merit
理解|りかい|understanding, comprehension, appreciation
故郷|こきょう|home town, birthplace, native place
消す|けす|to erase, to delete, to cross out
削る|けずる|to cut down, to curtail, to reduce
必ず|かならず|always, without exception, necessarily
みせる||to show, to display
皆|みな|everyone, everybody, all
願う|ねがう|to desire, to wish, to hope
やむ||to cease, to stop, to be over
謝る|あやまる|to apologize, to apologise
全て|すべて|everything, all, the whole
基本|きほん|basics, fundamentals, basis
分かる|わかる|to understand, to comprehend, to grasp
頼む|たのむ|to request, to beg, to ask
笑い|わらい|laugh, laughter
人生|じんせい|life
きり||only; ever since
調べ|しらべ|checking
喜びよう|よろこびよう|the way someone is happy
動きよう|うごきよう|a way to move
証拠|しょうこ|evidence, proof
ロック||lock
ボランティア||volunteer
活動|かつどう|activity, action
行為|こうい|act, deed, conduct
芝生|しばふ|lawn, grass
日々|ひび|every day, daily, day after day
会員|かいいん|member, the membership
毎月|まいつき|every month, each month, monthly
会費|かいひ|membership fee
否|いな|no; (や否や) as soon as
家出|いえで|running away from home
始末|しまつ|end result, outcome
まさか||no way, surely not
ゆえ||reason, because of
悲しみ|かなしみ|sadness, sorrow, grief
バンド||band
青年|せいねん|youth, young man
老人|ろうじん|old person, senior citizen, the aged
至る|いたる|to arrive at, to reach, to attain
愛す|あいす|to love
起こす|おこす|to raise, to raise up, to set up
春休み|はるやすみ|spring break, spring vacation
無料|むりょう|free, gratuitous
利用|りよう|use, utilization, utilisation
天才|てんさい|genius, prodigy, natural gift
上手い|うまい|good at
ありゃ||(shortened あり は) there is
最も|もっとも|most, extremely
嘘つき|うそつき|liar, fibber
荷造り|にづくり|packing, baling, crating
みえる||to look, to seem, to appear
犯人|はんにん|offender, criminal, culprit
二人組|ふたりぐみ|pair
みる||to see; to try doing
勝てる|かてる|to be able to win
追いつける|おいつける|to be able to catch up
優勝|ゆうしょう|overall victory, championship
態度|たいど|attitude, manner, behavior
生まれる|うまれる|to be born
優れる|すぐれる|to surpass, to outstrip, to excel
音感|おんかん|sense of sound, sense of pitch
昔ながら|むかしながら|the same as it was long ago, unchanged
貧しい|まずしい|poor, needy
気持ち|きもち|feeling, sensation, mood
初心者なり|しょしんしゃなり|in a beginner's way
わざわざ||expressly, especially, taking the trouble
及ぶ|およぶ|to be up to the task, to come up to
堪える|たえる|to bear; to be worth
鑑賞|かんしょう|appreciation
厳しい|きびしい|intense, harsh, inclement
修行|しゅぎょう|training, practice, discipline
耐える|たえる|to bear, to stand, to endure
話し合い|はなしあい|discussion, talk, tête-à-tête
合意|ごうい|agreement, consent, mutual understanding
越す|こす|to surpass, to be better than, to exceed
喜び|よろこび|joy, delight, rapture
想像|そうぞう|imagination, guess
難い|かたい|difficult, hard
古びる|ふるびる|to look old, to get old
壁|かべ|wall, partition
かかる||to hang
大人びる|おとなびる|to look grown-up, to be adult-like
学者|がくしゃ|scholar
偉い|えらい|great, excellent, admirable
三年ぶり|さんねんぶり|for the first time in three years
上品|じょうひん|elegant, refined, polished
進める|すすめる|to advance, to move forward
手段|しゅだん|means, way, measure
多少|たしょう|a little, some, somewhat
差し支える|さしつかえる|to get in the way
友人|ゆうじん|friend
極まりない|きわまりない|extremely, in the extreme, knows no bounds
極まる|きわまる|extremely
足る|たる|to be worth doing, to be worthy of
人物|じんぶつ|person, character, figure
日ごと|ひごと|every day, daily
自分なり|じぶんなり|one's own way
きる||to cut; (after a stem) completely
家|か|house, home
楽|らく|easy, comfortable
恐れる|おそれる|to fear, to be afraid of
おす||to do in spite of ...
遅く|おそく|late
二|に|2
三|さん|3
四|よん|4
五|ご|5
六|ろく|6
七|なな|7
八|はち|8
九|きゅう|9
十|じゅう|10
二、三|にさん|two, three
四、五|よんご|four, five
十一|じゅういち|11
十五|じゅうご|15
二十|にじゅう|20
二十四|にじゅうよん|24
三十|さんじゅう|30
四十七|よんじゅうなな|47
六十八|ろくじゅうはち|68
九十九|きゅうじゅうきゅう|99
百|ひゃく|100
二十七|にじゅうなな|27
三百|さんびゃく|300
六百|ろっぴゃく|600
八百|はっぴゃく|800
千|せん|1,000
三千|さんぜん|3,000
八千|はっせん|8,000
一万|いちまん|10,000
十万|じゅうまん|100,000
百万|ひゃくまん|1,000,000
千万|せんまん|10,000,000
一億|いちおく|100,000,000
一万二千五百円|いちまんにせんごひゃくえん|12,500 yen
紙|かみ|paper
三本|さんぼん|3 long things
一匹|いっぴき|1 small animal
四つ|よっつ|4 things
七人|しちにん|7 people
十人|じゅうにん|10 people
三枚|さんまい|3 flat things
四枚|よんまい|4 flat things
十枚|じゅうまい|10 flat things
一本|いっぽん|1 long thing
二本|にほん|2 long things
四本|よんほん|4 long things
六本|ろっぽん|6 long things
八本|はっぽん|8 long things
十本|じゅっぽん|10 long things
一個|いっこ|1 small thing
二個|にこ|2 small things
三個|さんこ|3 small things
五個|ごこ|5 small things
六個|ろっこ|6 small things
八個|はっこ|8 small things
十個|じゅっこ|10 small things
二匹|にひき|2 small animals
三匹|さんびき|3 small animals
四匹|よんひき|4 small animals
六匹|ろっぴき|6 small animals
十匹|じゅっぴき|10 small animals
一階|いっかい|floor 1, or 1 floor
六階|ろっかい|floor 6, or 6 floors
八階|はちかい|floor 8, or 8 floors
十階|じゅっかい|floor 10, or 10 floors
何階|なんがい|what floor?
三軒|さんげん|3 buildings
一歳|いっさい|1 year old
五歳|ごさい|5 years old
八歳|はっさい|8 years old
十歳|じゅっさい|10 years old
十八歳|じゅうはっさい|18 years old
二十歳|はたち|20 years old
三十歳|さんじゅっさい|30 years old
一日|ついたち|the 1st of the month
二日|ふつか|the 2nd of the month, or 2 days
四日|よっか|the 4th of the month, or 4 days
五日|いつか|the 5th of the month, or 5 days
六日|むいか|the 6th of the month, or 6 days
七日|なのか|the 7th of the month, or 7 days
八日|ようか|the 8th of the month, or 8 days
九日|ここのか|the 9th of the month, or 9 days
十日|とおか|the 10th of the month, or 10 days
十四日|じゅうよっか|the 14th of the month, or 14 days
二十日|はつか|the 20th of the month, or 20 days
二十四日|にじゅうよっか|the 24th of the month, or 24 days
二十二日|にじゅうににち|the 22nd of the month, or 22 days
火曜日|かようび|Tuesday
木曜日|もくようび|Thursday
一月|いちがつ|January
二月|にがつ|February
三月|さんがつ|March
四月|しがつ|April
八月|はちがつ|August
九月|くがつ|September
十月|じゅうがつ|October
十一月|じゅういちがつ|November
十二月|じゅうにがつ|December
一時|いちじ|1 o'clock
四時|よじ|4 o'clock
三時半|さんじはん|half past 3
午前|ごぜん|morning, a.m.
二分|にふん|2 minutes
三分|さんぷん|3 minutes
二時間半|にじかんはん|2 hours and a half
五月三日|ごがつみっか|May 3rd
二千一年|にせんいちねん|the year 2001
十月二十日|じゅうがつはつか|October 20th
百円|ひゃくえん|100 yen
五百円|ごひゃくえん|500 yen
三千八百円|さんぜんはっぴゃくえん|3,800 yen
一万円|いちまんえん|10,000 yen
一番目|いちばんめ|number 1
二番目|にばんめ|number 2
三番目|さんばんめ|number 3
一つ目|ひとつめ|first
二つ目|ふたつめ|second
三つ目|みっつめ|third
二月十四日|にがつじゅうよっか|February 14th
象|ぞう|elephant
鼻|はな|nose
白い|しろい|white
青い|あおい|blue, azure
日本人|にほんじん|Japanese person, Japanese people
十一時|じゅういちじ|11 o'clock
箸|はし|chopsticks
何|なに|what
建物|たてもの|building
全然|ぜんぜん|at all, in the slightest
目|め|eye
低い|ひくい|low, short
軽い|かるい|light, feeling light
箱|はこ|box, case, chest
緑|みどり|green
黄色い|きいろい|yellow
茶色い|ちゃいろい|light brown, tawny
何色|なにいろ|what color
丸い|まるい|round, circular, spherical
四角い|しかくい|square, rectangular
太い|ふとい|thick, fat
細い|ほそい|thin, narrow
百メートル|ひゃくめーとる|100 meters
五キロ|ごきろ|5 kilos or kilometers
身長|しんちょう|height, stature
百七十センチ|ひゃくななじゅうせんち|170 centimeters
百六十五センチ|ひゃくろくじゅうごせんち|165 centimeters
お兄さん|おにいさん|older brother, elder brother
お姉さん|おねえさん|older sister, elder sister
警察官|けいさつかん|police officer, policeman, policewoman
店員|てんいん|employee, shop assistant, clerk
中国|ちゅうごく|China
韓国|かんこく|South Korea, Republic of Korea
イギリス||United Kingdom, Britain, Great Britain
お国|おくに|your country
韓国人|かんこくじん|South Korean person
何語|なにご|what language
小学校|しょうがっこう|primary school, elementary school
中学校|ちゅうがっこう|junior high school, middle school
高校|こうこう|senior high school, high school
椅子|いす|chair, stool
本棚|ほんだな|bookshelves, bookshelf, bookcase
ベッド||bed
五時半|ごじはん|half past 5
まず||first, firstly, to begin with
運転|うんてん|driving
下手|へた|bad at
N||JLPT level N
4||4
住所|じゅうしょ|address, residence, domicile
月|つき|moon, month
たまに||occasionally, once in a while
二回|にかい|2 times
一か月|いっかげつ|1 month
一回|いっかい|1 time
五回|ごかい|5 times
二年|にねん|2 years
行く|いく|to go
タメ口|ためぐち|casual talk, frank, unreserved speech
面白い|おもしろい|good, satisfactory, favorable
物|もの|things, something, anything
立つ|たつ|to stand, to rise, to stand up
食事|しょくじ|meal, dinner
足す|たす|to add
着物|きもの|kimono, Japanese traditional clothing
何度|なんど|how many times
通訳|つうやく|interpreter
歩ける|あるける|to be able to walk
ひらがな||hiragana
日記|にっき|diary, journal
売る|うる|to sell
転勤|てんきん|job transfer, job relocation
花瓶|かびん|vase
割る|わる|to break, to crack, to smash
コップ||glass, tumbler
冷やす|ひやす|to cool, to chill, to refrigerate
チョコ||chocolate
ためる||to save up
復習|ふくしゅう|review, revision
重そう|おもそう|looks heavy
しよう||let's do
お昼|おひる|lunch
冬休み|ふゆやすみ|winter vacation, winter holidays
恐れ入る|おそれいる|to be sorry, to beg pardon
お書く|お|to write
立入|たちいり|entering, going into
禁止|きんし|prohibition, inhibition, ban
撮影|さつえい|photography, photographing, filming
近づく|ちかづく|to approach, to draw near, to get close
凍る|こおる|to freeze, to be frozen over, to congeal
しっかり||tightly, firmly, securely
待てる|まてる|to be able to wait
かなり||considerably, fairly, quite
ずっと||much, by far, far and away
なかなか||very, considerably, easily
一日おき|いちにちおき|every other day
不安|ふあん|anxiety, uneasiness, worry
昔|むかし|long ago
映画館|えいがかん|movie theater, cinema
道|みち|route, way
案内|あんない|guidance, leading, showing around
田舎|いなか|rural area, countryside, the sticks
空気|くうき|air, atmosphere
お時間|おじかん|time
実|じつ|truth; (実は) actually
寺|てら|temple
千年|せんねん|the year 1000
建てる|たてる|to build, to construct
踏む|ふむ|to step on, to tread on, to trample on
夜中|よなか|middle of the night, dead of night
飲ます|のます|to make someone drink
書かす|かかす|to make write
歌わす|うたわす|to make sing
習わす|ならわす|to make learn
閉まる|しまる|to be shut, to close, to be closed
消える|きえる|to go out, to vanish, to disappear
置く|おく|to put, to place
お読み|およみ|reading (respectful)
お荷物|おにもつ|baggage, luggage
本日|ほんじつ|today, this day
明日|あす|tomorrow
お手洗い|おてあらい|toilet, restroom, lavatory
ご存ずる|ご|to know (respectful)
存ずる|ぞんずる|to know (humble)
伺う|うかがう|to ask, to inquire, to hear
宝くじ|たからくじ|lottery
当たる|あたる|to be selected, to win
口|くち|mouth
耳|みみ|hearing
うける||to receive; (slang) to be funny
だるい||tired and heavy
うざい||annoying, noisy
微妙|びみょう|not great, iffy
了解|りょうかい|comprehension, consent, understanding
行き先|いきさき|destination
小さな|ちいさな|small, little, tiny
おばあ||grandmother, old woman
残る|のこる|to remain, to be left
各位|かくい|everyone, each and every one
誠|まこと|(誠に) truly
勝手|かって|one's own convenience, one's way
先日|せんじつ|the other day, a few days ago
ご相談|ごそうだん|consultation, discussion (polite)
詳しい|くわしい|detailed, full, minute
ご不明|ごふめい|unclear, obscure (polite)
お気軽|おきがる|carefree, buoyant (polite)
お問い合わせる|お|to inquire
開始|かいし|start, commencement, beginning
増加|ぞうか|increase, rise, growth
使用|しよう|use, application, employment
与える|あたえる|to give, to bestow, to grant
役割|やくわり|part, assigning parts, role
果たす|はたす|to accomplish, to achieve, to carry out
政治|せいじ|politics, government
可能性|かのうせい|potentiality, likelihood, possibility
国際|こくさい|international
不可能|ふかのう|impossible
再利用|さいりよう|reuse, recycling
未完成|みかんせい|incompletion, incomplete, unfinished
守る|まもる|to protect, to guard, to defend
個人|こじん|individual, private person, personal
大勢|おおぜい|crowd of people, great number of people
歌手|かしゅ|singer
同時|どうじ|simultaneous, concurrent, same time
責任|せきにん|duty, responsibility
首相|しゅしょう|prime minister, chancellor, premier
訪米|ほうべい|visit to America
けが人|けがにん|wounded person, injured person
原因|げんいん|cause, origin, source
わかる||to become clear, to be known
値上げ|ねあげ|price hike, mark-up
注意|ちゅうい|caution, being careful, attention
呼びかける|よびかける|to call out to, to hail, to address
被害|ひがい|damage, injury, harm
逮捕|たいほ|arrest, apprehension, capture
市内|しない|(within a) city, local
開館|かいかん|opening (for that day's business
近年|きんねん|recent years
働き方|はたらきかた|work style, way of working
在宅|ざいたく|being at home
勤務|きんむ|service, duty, work
例えば|たとえば|for example, for instance, e.g.
同僚|どうりょう|coworker, co-worker, colleague
機会|きかい|chance, opportunity
組み合わせる|くみあわせる|to join together, to combine, to join up
今後|こんご|from now on, hereafter
期待|きたい|expectation, anticipation, hope
筆者|ひっしゃ|writer, author
主張|しゅちょう|claim, insistence, assertion
都会|とかい|city
少ない|すくない|few, a little, scarce
人工|じんこう|artificial, man-made, human work
知能|ちのう|intelligence, intellect, brains
人間|にんげん|human being, human, person
減少|げんしょう|decrease, reduction, decline
挙げる|あげる|to raise, to elevate
費用|ひよう|cost, expense
半分|はんぶん|half
データ||data, datum
判断|はんだん|judgment, judgement, decision
進歩|しんぽ|progress, advance, improvement
伴う|ともなう|to accompany, to go hand in hand with
仮説|かせつ|hypothesis, supposition, assumption
傾向|けいこう|tendency, trend, inclination
割合|わりあい|rate, ratio, percentage
一概|いちがい|(一概に) as a general rule
言える|いえる|to be possible to say, to be able to say
見方|みかた|way of understanding, way of appreciating
案|あん|idea, plan, proposal
第一|だいいち|first, foremost, number one
根拠|こんきょ|basis, foundation, grounds
事実|じじつ|fact, truth, reality
異なる|ことなる|to differ, to vary, to disagree
仮|かり|temporary, provisional, interim
反論|はんろん|objection, refutation, rebuttal
突然|とつぜん|abrupt, sudden, unexpected
ザーザー||heavily, plentily
心臓|しんぞう|heart
ドキドキ||to beat fast, to throb, to pound
飛び出す|とびだす|to jump out, to rush out, to fly out
結局|けっきょく|conclusion, end
振り向く|ふりむく|to turn one's face, to turn around
えっと||let me see, well, errr ...
まあ||well..., I think..., it would seem...
へえ||oh, yes?, really?
えっ||huh?, what's up?
お話す|お|to talk, to speak (polite)
こう||in this way, thus, such
話|はなし|topic, subject
戻す|もどす|to put back, to return, to give back
ただ今|ただいま|presently, right away, right now
後ほど|のちほど|later on, eventually, afterwards
お戻る|お|to return, to go back (polite)
いただける||to be able to receive (polite)
対応|たいおう|correspondence, equivalence
ご検討|ごけんとう|consideration, examination (polite)
お送る|お|to send, to dispatch (polite)
知り合う|しりあう|to get to know each other
敬語|けいご|honorific, term of respect
左右|さゆう|left and right, right and left
そのまま||just like that, as it is
泊まる|とまる|to stay at
最初|さいしょ|beginning, outset, first
つなぐ||to connect, to link together
知る|しる|to experience, to go through, to learn
言葉|ことば|language, dialect
終わり|おわり|the end
始まり|はじまり|origin, beginning
一歩|いっぽ|1 step
八時半|はちじはん|half past 8
洗う|あらう|to wash
着く|つく|to arrive
モモ||Momo (a cat's name)
昼|ひる|daytime
眠い|ねむい|sleepy
千五百円|せんごひゃくえん|1,500 yen
全部で|ぜんぶで|in total
喫茶店|きっさてん|coffee shop, tearoom, coffee lounge
喫茶店|きっさてん|coffee shop
一緒に|いっしょに|together
辛い|からい|spicy
十時五分|じゅうじごふん|10:05
お昼ご飯|おひるごはん|lunch, midday meal (polite)
七歳|ななさい|7 years old
住む|すむ|to live (in a place)
忘れる|わすれる|to forget, to leave behind
山本|やまもと|foot of a mountain, base of a mountain
五つ|いつつ|5 things
優しい|やさしい|kind
頼む|たのむ|to order, to ask for
熱い|あつい|hot (to touch)
うるさい||noisy
先月|せんげつ|last month
アパート||apartment
不便|ふべん|inconvenience, inexpediency, unhandiness
ごみ||trash
引っ越す|ひっこす|to move house
不便|ふべん|inconvenient
お礼|おれい|a thank-you
暮らす|くらす|to live, to get along
初め|はじめ|first
焼ける|やける|to burn, to be roasted, to be heated
種類|しゅるい|variety, kind, type
肉じゃが|にくじゃが|nikujaga, meat and potato stew
お店|おみせ|store, shop
暮らす|くらす|to live, to make a living
種類|しゅるい|kind, type
味|あじ|taste
一時間後|いちじかんご|1 hour
これ||this person
神戸|こうべ|Kobe
せっかく||with trouble, at great pains
変|へん|strange
反対|はんたい|opposite
せっかく||since one has the chance
お知らせ|おしらせ|notice, notification
入口|いりぐち|entrance, entry, gate
CD||CD
いつも||usual, regular, habitual
お知らせ|おしらせ|notice
本棚|ほんだな|bookshelf
返す|かえす|to return (something)
祖父|そふ|grandfather
四十年|よんじゅうねん|40 years
時計屋|とけいや|watch store, watch dealer
祖父|そふ|one's own grandfather
動く|うごく|to move, to run
直す|なおす|to fix
あさって||day after tomorrow
覚える|おぼえる|to learn, to pick up, to acquire
覚える|おぼえる|to memorize
残る|のこる|to remain
復習|ふくしゅう|review
困る|こまる|to be bothered, to be inconvenienced
困る|こまる|to be troubled
泣く|なく|to cry
謝る|あやまる|to apologize
なるべく||as as possible, as as one can
道|みち|road, course
見つける|みつける|to discover, to find, to come across
陶器|とうき|porcelain, china, chinaware
主人|しゅじん|head, proprietor, proprietress
便利さ|べんりさ|convenience, handiness, usefulness
引き換え|ひきかえ|exchange, conversion
迷う|まよう|to get lost, to hesitate
陶器|とうき|pottery
引き換えに|ひきかえに|in exchange
規則|きそく|rule, regulation
働ける|はたらける|to be able to work
通勤|つうきん|commuting to work
なくなる||to run out, to disappear
分|ぶん|part, portion, share
過ごせる|すごせる|to be able to spend (time)
区別|くべつ|distinction, differentiation
会話|かいわ|conversation
たった||only, merely, but
十五分|じゅうごふん|15 minutes
切り替える|きりかえる|to change, to exchange, to convert
役立つ|やくだつ|to be useful, to be helpful
通勤|つうきん|commuting
区別|くべつ|distinction
切り替える|きりかえる|to switch
祖母|そぼ|grandmother
村|むら|village
台|だい|stand, rack, table
並べる|ならべる|to line up, to set up
客|きゃく|customer, client, shopper
信じる|しんじる|to believe, to believe in
並べる|ならべる|to line up
それどころか||on the contrary
支える|ささえる|to support
田村|たむら|Tamura (a name)
三ページ目|さんぺーじめ|3 pages
金額|きんがく|amount of money, sum of money
数字|すうじ|numeral, figure, digit
けして||ever, by any means, in the least
付ける|つける|to attach, to join, to add
お手数|おてすう|trouble, bother
前|まえ|previous, prior, first
資料|しりょう|document, materials
金額|きんがく|amount of money
確認|かくにん|confirmation, check
四十歳|よんじゅうさい|40 years old
上達|じょうたつ|improvement, advance, progress
何週間|なんしゅうかん|how many weeks; for weeks
やっと||at last, finally
ノート||notebook, copy-book, exercise book
短い|みじかい|brief
十分間|じゅっぷんかん|10 minutes
上達|じょうたつ|improvement
失敗|しっぱい|failure, mistake
続ける|つづける|to continue
飲み会|のみかい|drinking party, get-together
仕方ない|しかたない|it can't be helped
始発|しはつ|first departure, first train, first bus
居眠り|いねむり|nodding off, dozing
動かす|うごかす|to move, to shift, to stir
顔|かお|look, expression, countenance
始発|しはつ|first train
居眠り|いねむり|dozing off
家電|かでん|household appliances, home appliances
感じる|かんじる|to feel, to sense, to experience
大幅|おおはば|big, large, drastic
余る|あまる|to remain, to be left over
つい||just
罪悪|ざいあく|crime, sin, vice
感|かん|feeling, sensation, emotion
覚える|おぼえる|to feel
ぼんやり||dimly, faintly, indistinctly
脳|のう|brain
情報|じょうほう|information, news, intelligence
整理|せいり|sorting, arrangement, organization
怠ける|なまける|to be idle, to slacken
家電|かでん|home appliance
罪悪感|ざいあくかん|feeling of guilt
怠ける|なまける|to be lazy
商店街|しょうてんがい|shopping district, shopping street
今月|こんげつ|this month
創業|そうぎょう|establishment, founding
六十年|ろくじゅうねん|60 years
三代|さんだい|3 era, generation
店主|てんしゅ|shopkeeper, storekeeper
時代|じだい|the times, those days
流れ|ながれ|flow, stream, current
語る|かたる|to talk about, to speak of, to tell
閉店|へいてん|closing up shop
住民|じゅうみん|inhabitant, resident, citizen
惜しむ|おしむ|to regret, to feel sorry
相次ぐ|あいつぐ|to follow in succession
何年|なんねん|how many years, how long
初めて|はじめて|only after ... is it ...
気づく|きづく|to notice, to recognize, to recognise
商店街|しょうてんがい|shopping street
惜しむ|おしむ|to regret losing
相次ぐ|あいつぐ|to happen one after another
求める|もとめる|to request, to demand, to require
黙る|だまる|to be silent, to say nothing
場|ば|place, spot, space
空気|くうき|mood, situation
壊す|こわす|to wreck, to ruin, to spoil
自身|じしん|self, oneself
上司|じょうし|superior, boss, the higher-ups
読み上げる|よみあげる|to read out, to read aloud, to call out
立場|たちば|position, situation
発言|はつげん|statement, remark, observation
採用|さいよう|use, adoption, acceptance
珍しい|めずらしい|unusual, rare, curious
仕組み|しくみ|structure, construction, arrangement
黙る|だまる|to fall silent
後悔|こうかい|regret
仕組み|しくみ|system, mechanism
食卓|しょくたく|dining table
並ぶ|ならぶ|to line up, to stand in a line
食材|しょくざい|ingredient
輸送|ゆそう|transport, transportation
大量|たいりょう|large quantity, massive, mass
燃料|ねんりょう|fuel
負担|ふたん|burden, load, responsibility
動き|うごき|movement, move, motion
温室|おんしつ|greenhouse, hothouse, conservatory
育てる|そだてる|to raise, to rear, to bring up
かえって||on the contrary, rather, all the more
エネルギー||energy
距離|きょり|distance, range
季節|きせつ|season, time of year
向ける|むける|to turn towards, to point
何気|なにげ|(何気なく) casually
背景|はいけい|background, scenery, backdrop
温室|おんしつ|greenhouse
発する|はっする|to let out, to utter, to produce
瞬間|しゅんかん|moment, second, instant
話し手|はなして|speaker
離れる|はなれる|to leave, to go away
いかに||however, no matter how
慎重|しんちょう|careful, cautious, prudent
受け手|うけて|receiver, receiving side, viewer
解釈|かいしゃく|explanation, interpretation
支配|しはい|control
励ます|はげます|to encourage, to cheer, to raise
一言|ひとこと|single word, a few words, brief comment
追い詰める|おいつめる|to corner, to drive to the wall
沈黙|ちんもく|silence, being silent, quiet
最善|さいぜん|the very best, utmost
毛頭|もうとう|in the least, at all, a bit
誤解|ごかい|misunderstanding
深まる|ふかまる|to deepen, to heighten, to intensify
伝わる|つたわる|to be handed down, to be introduced
言い直す|いいなおす|to correct oneself, to restate
根気|こんき|patience, perseverance, persistence
対話|たいわ|dialogue, discussion, conversation
ずれ||gap, lag, slippage
埋める|うめる|to bury
営み|いとなみ|occupation, business, work
解釈|かいしゃく|interpretation
毛頭ない|もうとうない|not in the least
営み|いとなみ|activity, undertaking
生産|せいさん|production, manufacture
時代|じだい|period, epoch, era
手仕事|てしごと|handwork, handcraft, manual labor
品|しな|goods, item
しばしば||often, again and again, frequently
割高|わりだか|comparatively high, fairly expensive
敬遠|けいえん|avoiding, shying away from
基準|きじゅん|standard, basis, criterion
勝負|しょうぶ|match, contest, game
否める|いなめる|to deny
職人|しょくにん|craftsman, artisan, tradesman
費やす|ついやす|to spend, to expend, to consume
歳月|さいげつ|time, years
むしろ||rather, better, instead
控えめ|ひかえめ|moderate, reserved, conservative
使い込む|つかいこむ|to embezzle, to misappropriate
味わい|あじわい|charm, appeal, interest
増す|ます|to increase, to grow
魅力|みりょく|charm, fascination, glamour
付き合う|つきあう|to associate with, to keep company with
久しい|ひさしい|long, old
茶碗|ちゃわん|rice bowl, tea cup, teacup
問いかける|といかける|to ask a question
豊かさ|ゆたかさ|richness, wealth
所有|しょゆう|one's possessions, ownership
数|かず|number, amount
測れる|はかれる|to be able to measure
割高|わりだか|comparatively expensive
敬遠|けいえん|keeping at a distance
歳月|さいげつ|years, time
とかく||being apt to, being prone to, tending to
欠点|けってん|fault, defect, flaw
見なされがち|みなされがち|often seen as
苦しむ|くるしむ|to suffer, to groan, to be worried
記憶|きおく|memory, recollection, remembrance
取捨|しゅしゃ|adoption or rejection, selection, choice
選択|せんたく|selection, choice, option
なす||to form, to make
繰り返す|くりかえす|to repeat, to do something over again
薄れる|うすれる|to fade, to become dim
裏|うら|opposite side, bottom, other side
残す|のこす|to leave
意識|いしき|consciousness
前夜|ぜんや|night before, eve
詰め込む|つめこむ|to cram, to stuff, to jam
知識|ちしき|knowledge, information
跡形|あとかた|trace, vestige, evidence
無理からぬ|むりからぬ|reasonable, natural
忘却|ぼうきゃく|lapse of memory, forgetting completely
嘆く|なげく|to lament, to grieve, to regret
取捨選択|しゅしゃせんたく|sorting, choosing what to keep
詰め込む|つめこむ|to cram
忘却|ぼうきゃく|forgetting, oblivion
喧騒|けんそう|tumult, great noise, clatter
耳|みみ|ear
静けさ|しずけさ|stillness, silence, hush
不気味|ふきみ|weird, ominous, eerie
響く|ひびく|to resound, to be heard far away
停電|ていでん|power outage, electricity outage, blackout
見舞う|みまう|to ask after, to visit
街|まち|town, block, neighborhood
一切|いっさい|all, everything, entirety
音|おん|sound, noise, report
唸り|うなり|hum, buzz, sough
気づかす|きづかす|to make someone notice
やがて||before long, soon, shortly
鳴く|なく|to make sound, to call, to cry
奥|おく|inner part, inside, interior
浮かび上がる|うかびあがる|to rise to the surface
普段|ふだん|usual, normal, everyday
動く|うごく|to move, to stir, to shift
しばらく||for a while, for some time
明かり|あかり|light, illumination, glow
喧騒|けんそう|bustle, noise
停電|ていでん|power cut
暗闇|くらやみ|darkness
調子|ちょうし|condition, how things are going
感じ|かんじ|feeling, sense, impression
お見事|おみごと|well done!, bravo
絶好調|ぜっこうちょう|in perfect form, going swimmingly
燃える|もえる|to burn, to get fired up
最高|さいこう|best, wonderful, finest
無敵|むてき|invincible, unrivaled, unrivalled
伝説|でんせつ|tradition, legend, folklore
新記録|しんきろく|new record
惜しい|おしい|almost, close
ドンマイ||don't worry about it, never mind
完璧|かんぺき|perfect, complete, flawless
満点|まんてん|perfect score, full marks
達成|たっせい|achievement, attainment, accomplishment
えらい||great, excellent, admirable
おにぎり||rice ball
すし||sushi
ラーメン||ramen
だんご||sweet dumplings on a stick
お弁当|おべんとう|boxed lunch
せんべい||rice cracker
えびフライ||fried shrimp
カレーライス||curry rice
食パン|しょくぱん|loaf of bread
いちご||strawberry
もも||peach
すいか||watermelon
みかん||mandarin orange
ねこ||cat
いぬ||dog
うさぎ||rabbit
かえる||frog
ペンギン||penguin
かめ||turtle
さかな||fish
ことり||little bird
ひまわり||sunflower
もみじ||maple leaf
あめ||rain
ゆきだるま||snowman
かさ||umbrella
じてんしゃ||bicycle
ほん||book
ふうせん||balloon
くつした||socks
さくら||cherry blossom
こいのぼり||carp streamers
ふうりん||wind chime
ちょうちん||paper lantern
たなばた||Star Festival
かどまつ||New Year pine decoration
はなび||fireworks
しんかんせん||bullet train
きもの||kimono
たいこ||drum
たこ||octopus
かに||crab
ふくろう||owl
くじら||whale
きのこ||mushroom
おしろ||castle
おんせん||hot spring
おつきさま||the moon
ふじさん||Mount Fuji
りゅう||dragon
きつね||fox
てんぐ||long-nosed goblin of the mountains
とりい||shrine gate
にじ||rainbow
ながれぼし||shooting star
ちょう||butterfly
ひなにんぎょう||Doll Festival dolls
はなまる||flower circle for perfect work
積ん読|つんどく|buying books and not reading them
木漏れ日|こもれび|sunlight filtering through trees
猫舌|ねこじた|dislike of very hot food or drink
坊主|ぼうず|Buddhist priest, bonze
腹|はら|abdomen, belly, stomach
戦|いくさ|war, battle, campaign
森|もり|forest
口コミ|くちこみ|word of mouth
塵|ちり|dust, dirt
積もる|つもる|to pile up, to accumulate
わんわん||bow-wow, woof, arf
低い|ひくい|low
冷たい|つめたい|cold (to touch)
早い|はやい|early
遅い|おそい|late
速い|はやい|fast
多い|おおい|many
少ない|すくない|few
近い|ちかい|near
遠い|とおい|far
強い|つよい|strong
弱い|よわい|weak
難しい|むずかしい|difficult
簡単|かんたん|easy
まずい||bad-tasting
つまらない||boring
悲しい|かなしい|sad
開ける|あける|to open
閉める|しめる|to close
始まる|はじまる|to begin
終わる|おわる|to end
貸す|かす|to lend
借りる|かりる|to borrow
教える|おしえる|to teach
習う|ならう|to learn
乗る|のる|to get on
降りる|おりる|to get off
座る|すわる|to sit
立つ|たつ|to stand
勝つ|かつ|to win
着る|きる|to put on
脱ぐ|ぬぐ|to take off
増える|ふえる|to increase
減る|へる|to decrease
押す|おす|to push
引く|ひく|to pull
もらう||to receive
答える|こたえる|to answer
外|そと|outside
右|みぎ|right
左|ひだり|left
今日|きょう|today
男|おとこ|man
女|おんな|woman
春|はる|spring
秋|あき|autumn
安全|あんぜん|safe
危険|きけん|dangerous`,
// How a word looks in a sentence|which word it is (f = particle)|its endings
// A kanji is written kanji:reading:kind, where o = Chinese-style, k = Japanese, r = softened, s = cut short, j = whole word, n = number
forms: `
おはよう|0
ございます|1|0
こんにちは|2
こんばんは|3
おやすみ|4
なさい|5
お,元:げん:o,気:き:o|6
です|f1
か|f5
元:げん:o,気:き:o|7
おかげ|8
さま|9
で|f9
まあまあ|10
お,久:ひさ:k,しぶり|11
久:ひさ:k,しぶり|12
最:さい:o,近:きん:o|13
どう|14
お,変:か:k,わり|15
ありません|16|0.5
よう|17
こそ|f38
いらっしゃいませ|18|0
行:い:k,って|19|1
きます|20|0
行:い:k,ってらっしゃい|19|29
ただいま|21
おかえり|22
お,邪:じゃ:o,魔:ま:o|23
します|24|0
しました|24|0.2
さようなら|25
じゃあ|26
ね|f12
また|27
明日:あした:j|28
来:らい:o,週:しゅう:o|29
後:あと:k|30
気:き:o|31
を|f3
つけて|32|1
お,大:だい:o,事:じ:o|33
に|f11
よい|17
週:しゅう:o,末:まつ:o|34
お,先:さき:k|35
に|f2
失:しつ:o,礼:れい:o|36
お,疲:つか:k,れ|37
様:さま:k|38
でした|f24|2
そろそろ|39
皆:みな:k,さん|40
よろしく|41
お,伝:つた:k,え|42
ください|43
会:あ:k,えて|44|1
よかった|17|2
ありがとう|45
も|f8
ございました|1|0.2
本:ほん:o,当:とう:o|46
助:たす:k,かりました|47|0.2
手:て:k,伝:つだ:k,って|48|1
くれて|49|1
来:き:k,て|50|1
いろいろ|51
お,世:せ:o,話:わ:o|52
なりました|53|0.2
いたしまして|54|0.1
しないで|24|3.1
ください|55
すみません|56
ごめん|57
申:もう:k,し,訳:わけ:k|58
ございません|1|0.5
遅:おく:k,れて|59|1
お,待:ま:k,たせ|60|10
ご,迷:めい:o,惑:わく:o|61
おかけ|62
私:わたし:k|63
の|f6
せい|64
許:ゆる:k,して|65|1
大:だい:o,丈:じょう:o,夫:ぶ:o|66
よ|f15
感:かん:o,謝:しゃ:o|67
して|24|1
います|68|0
はじめまして|69|0.1
どうぞ|70
お,願:ねが:k,い|71
お,名:な:k,前:まえ:k|72
は|f0
何:なん:k|73
名:な:k,前:まえ:k|74
マイク|75
どちら|76
から|f13
いらっしゃいました|18|0.2
アメリカ|77
来:き:k,ました|50|0.2
アメリカ,人:じん:o|78
どこ|79
住:す:k,んで|80|1
東:とう:o,京:きょう:o|81
お,仕:し:o,事:ごと:kr|82
会:かい:o,社:しゃ:o,員:いん:o|83
学:がく:o,生:せい:o|84
エンジニア|85
と|f7
働:はたら:k,いて|86|1
何:なん:k,歳:さい:o|87
二:に:o,十:じゅう:o,五:ご:o,歳:さい:o|88
誕:たん:o,生:じょう:or,日:び:kr|89
いつ|90
五:ご:o,月:がつ:o|91
ご,家:か:o,族:ぞく:o|92
何:なん:k,人:にん:o|93
四:よ:k,人:にん:o|94
家:か:o,族:ぞく:o|95
兄:きょう:o,弟:だい:o|96
います|97|0
姉:あね:k|98
が|f4
一人:ひとり:j|99
一人:ひとり:j,っ,子:こ:k|100
結:けっ:os,婚:こん:o|101
独:どく:o,身:しん:o|102
子:こ:k,供:ども:k|103
二人:ふたり:j|104
犬:いぬ:k|105
飼:か:k,って|106|1
趣:しゅ:o,味:み:o|107
日本:にほん:j|108
初:はじ:k,めて|109
三:さん:o,か,月:げつ:o|110
お,会:あ:k,い|111
できて|112|1
嬉:うれ:k,しい|113
こちら|114
友達:ともだち:j|115
健:けん:o,太:た:o|116
はい|117
いいえ|118
ううん|119
そう|120
なるほど|121
うそ|122
すごい|123
すばらしい|124
さすが|125
残:ざん:o,念:ねん:o|126
びっくり|127
した|24|2
面:おも:k,白:しろ:k|128
おいし|129
もちろん|130
たぶん|131
か|f19
しれません|132|0.5
場:ば:k,合:あい:k|133
よります|134|0
まだ|135
もう|136
終:お:k,わりました|137|0.2
今:いま:k|138
行:い:k,きます|139|0
ちょっと|140
待:ま:k,って|141|1
結:けっ:os,構:こう:o|142
いい|143
だめ|144
無:む:o,理:り:o|145
やった|146|2
おめでとう|147
頑:がん:o,張:ば:k,って|148|1
頑:がん:o,張:ば:k,ります|148|0
仕:し:o,方:かた:k|149
ない|150
何:なん:k,でも|151
冗:じょう:o,談:だん:o|152
これ|153
あれ|154
誰:だれ:k|155
どうして|156
なぜ|157
思:おも:k,います|158|0
どれ|159
どんな|160
人:ひと:k|161
どうやって|162
使:つか:k,います|163|0
何:なに:k|164
ありました|16|0.2
好:す:k,き|165
欲:ほ:k,しい|166
どの|167
くらい|f43
かかります|168|0
いくつ|169
あります|16|0
何:なに:k,か|170
質:しつ:o,問:もん:o|171
知:し:k,って|172|1
見:み:k,た|173|2
こと|174
行:い:k,った|19|2
準:じゅん:o,備:び:o|175
できました|112|0.2
いう|176
意:い:o,味:み:o|177
聞:き:k,けば|178|7
すれば|24|7
時:じ:o,間:かん:o|179
日本:にほん:j,語:ご:o|180
少:すこ:k,し|181
話:はな:k,せます|182|0
勉:べん:o,強:きょう:o|183
英:えい:o,語:ご:o|184
わかりました|185|0.2
わかりません|185|0.5
よく|186
もう|187
一:いち:o,度:ど:o|188
言:い:k,って|189|1
ゆっくり|190
話:はな:k,して|191|1
書:か:k,いて|192|1
この|193
漢:かん:o,字:じ:o|194
何:なん:k,と|195
読:よ:k,みます|196|0
言:い:k,います|189|0
発:はつ:o,音:おん:o|197
正:ただ:k,しい|198
間:ま:k,違:ちが:k,って|199|1
いたら|68|2
教:おし:k,えて|200|1
聞:き:k,き,取:と:k,れません|201|0.5
上手:じょうず:j|202
まだまだ|203
難:むずか:k,しい|204
けど|f45
楽:たの:k,しい|205
苦:にが:k,手:て:k|206
話:はな:k,しましょう|191|0.43
毎:まい:o,日:にち:o|207
単:たん:o,語:ご:o|208
覚:おぼ:k,えて|209|1
辞:じ:o,書:しょ:o|210
調:しら:k,べます|211|0
楽:たの:k,しかった|205|2
悲:かな:k,しい|212
寂:さび:k,しい|213
怒:おこ:k,って|214|1
疲:つか:k,れました|215|0.2
とても|216
眠:ねむ:k,い|217
お腹:おなか:j|218
空:す:k,きました|219|0.2
のど|220
渇:かわ:k,きました|221|0.2
いっぱい|222
緊:きん:o,張:ちょう:o|223
心:しん:o,配:ぱい:or|224
安:あん:o,心:しん:o|225
怖:こわ:k,い|226
恥:は:k,ずかしい|227
がっかり|228
退:たい:o,屈:くつ:o|229
ストレス|230
たまって|231|1
気:き:o,分:ぶん:o|232
悪:わる:k,い|233
忙:いそが:k,しい|234
困:こま:k,って|235|1
幸:しあわ:k,せ|236
楽:たの:k,しみ|237
うらやましい|238
感:かん:o,動:どう:o|239
泣:な:k,かないで|240|3.1
出:だ:k,して|241|1
落:お:k,ち,着:つ:k,いて|242|1
会:あ:k,いたい|243|6
大:だい:o,好:す:k,き|244
恋:こい:k,しい|245
自:じ:o,信:しん:o|246
何:なん:k,時:じ:o|247
七:しち:o,時:じ:o,半:はん:o|248
今日:きょう:j|249
何:なん:k,曜:よう:o,日:び:kr|250
月:げつ:o,曜:よう:o,日:び:kr|251
何:なん:k,日:にち:o|252
始:はじ:k,まります|253|0
九:く:o,時:じ:o|254
五:ご:o,時:じ:o|255
まで|f21
終:お:k,わります|137|0
あと|256
五:ご:o,分:ふん:o|257
早:はや:k,い|258
遅:おそ:k,い|259
昨日:きのう:j|260
忙:いそが:k,しかった|234|2
休:やす:k,み|261
明後日:あさって:j|262
帰:かえ:k,ります|263|0
毎:まい:o,朝:あさ:k|264
六:ろく:o,時:じ:o|265
起:お:k,きます|266|0
週:しゅう:o|267
三:さん:o,回:かい:o|268
運:うん:o,動:どう:o|269
先:せん:o,週:しゅう:o|270
京:きょう:o,都:と:o|271
行:い:k,きました|19|0.2
来:らい:o,年:ねん:o|272
行:い:k,きたい|19|6
三:みっ:k,日:か:k|273
前:まえ:k|274
着:つ:k,きました|275|0.2
一:いち:o,時:じ:o,間:かん:o|276
ぐらい|f44
ちょうど|277
でも|278
時:とき:k,々:どき:k|279
行:い:k,きます|19|0
急:いそ:k,いで|280|1
急:いそ:k,がなくて|280|3.1
間:ま:k,に,合:あ:k,いました|281|0.2
顔:かお:k|282
洗:あら:k,います|283|0
歯:は:k|284
磨:みが:k,きます|285|0
シャワー|286
浴:あ:k,びます|287|0
朝:あさ:k,ご,飯:はん:o|288
食:た:k,べました|289|0.2
パン|290
コーヒー|291
起:お:k,きる|266
だ|f10
仕:し:o,事:ごと:kr|292
家:いえ:k|293
晩:ばん:o,ご,飯:はん:o|294
ご,飯:はん:o|295
できた|112|2
料:りょう:o,理:り:o|296
皿:さら:k|297
洗:あら:k,って|283|1
部屋:へや:j|298
掃:そう:o,除:じ:o|299
洗:せん:o,濯:たく:o|300
しなければ|24|3.7
なりません|53|0.5
ゴミ|301
電:でん:o,気:き:o|302
消:け:k,して|303|1
窓:まど:k|304
開:あ:k,けて|305|1
ドア|306
閉:し:k,めて|307|1
鍵:かぎ:k|308
かけました|309|0.2
鍵:かぎ:k|310
なくしました|311|0.2
靴:くつ:k|312
脱:ぬ:k,いで|313|1
お,風:ふ:o,呂:ろ:o|314
入:はい:k,ります|315|0
テレビ|316
見:み:k,て|173|1
音:おん:o,楽:がく:o|317
聞:き:k,いて|318|1
早:はや:k,く|258
寝:ね:k,た|319|2
ほう|320
眠:ねむ:k,れました|321|0.2
買:か:k,い,物:もの:k|322
荷:に:k,物:もつ:o|323
届:とど:k,きました|324|0.2
したくない|24|6.4
散:さん:o,歩:ぽ:or|325
行:い:k,きましょう|19|0.43
猫:ねこ:k|326
えさ|327
あげました|328|0.2
トイレ|329
予:よ:o,約:やく:o|330
いません|68|0.5
何:なん:k,名:めい:o,様:さま:k|331
メニュー|332
おすすめ|333
注:ちゅう:o,文:もん:o|334
ご,注:ちゅう:o,文:もん:o|335
お,決:き:k,まり|336
決:き:k,まって|337|1
同:おな:k,じ|338
もの|339
飲:の:k,み,物:もの:k|340
ビール|341
一:ひと:k,つ|342
温:あたた:k,かい|343
お,茶:ちゃ:o|344
いただきます|345|0
ごちそう|346
乾:かん:o,杯:ぱい:or|347
おいしい|129
おいしかった|129|2
ちょっと|348
辛:から:k,い|349
甘:あま:k|350
すぎます|351|0
熱:あつ:k,い|352
ので|353
卵:たまご:k|354
アレルギー|355
入:はい:k,って|315|1
おかわり|356
お,箸:はし:k|357
もらえます|358|0
フォーク|359
食:た:k,べた|289|2
食:た:k,べて|289|1
みて|360|1
お,会:かい:o,計:けい:o|361
別:べつ:o,々:べつ:o|362
払:はら:k,えます|363|0
一:いっ:os,緒:しょ:o|364
払:はら:k,います|365|0
おごり|366
持:も:k,ち,帰:かえ:k,り|367
店:てん:o,内:ない:o|368
食:た:k,べます|289|0
お,酒:さけ:k|369
飲:の:k,めません|370|0.5
いくら|371
全:ぜん:o,部:ぶ:o|372
高:たか:k,い|373
安:やす:k,い|374
の|f22
いる|68
だけ|f29
お,探:さが:k,し|375
シャツ|376
探:さが:k,して|377|1
試:し:o,着:ちゃく:o|378
小:ちい:k,さい|379
大:おお:k,きい|380
サイズ|381
ほか|382
色:いろ:k|383
やっぱり|384
やめます|385|0
カード|386
現:げん:o,金:きん:o|387
袋:ふくろ:k|388
いります|97|0
いりません|97|0.5
レシート|389
返:へん:o,品:ぴん:or|390
できます|112|0
プレゼント,用:よう:o|391
包:つつ:k,んで|392|1
売:う:k,り,切:き:k,れ|393
買:か:k,えます|394|0
開:あ:k,いて|395|1
セール|396
日本:にほん:j,製:せい:o|397
免:めん:o,税:ぜい:o|398
なります|53|0
駅:えき:o|399
道:みち:k|400
迷:まよ:k,いました|401|0.2
近:ちか:k,く|402
コンビニ|403
まっすぐ|404
次:つぎ:k|405
角:かど:k|406
右:みぎ:k|407
曲:ま:k,がって|408|1
信:しん:o,号:ごう:o|409
左:ひだり:k|410
曲:ま:k,がります|408|0
橋:はし:k|411
渡:わた:k,って|412|1
銀:ぎん:o,行:こう:o|413
隣:となり:k|414
前:まえ:k|415
郵:ゆう:o,便:びん:o,局:きょく:o|416
向:む:k,かい|417
ここ|418
遠:とお:k,い|419
歩:ある:k,いて|420|1
十:じゅっ:os,分:ぷん:or|421
すぐ|422
そこ|423
地:ち:o,図:ず:o|424
見:み:k,せて|425|1
電:でん:o,車:しゃ:o|426
新:しん:o,宿:じゅく:or|427
乗:の:k,り,換:か:k,えます|428|0
降:お:k,ります|429|0
切符:きっぷ:j|430
二:に:o,枚:まい:o|431
何:なん:k,番:ばん:o,線:せん:o|432
終:しゅう:o,電:でん:o|433
乗:の:k,り|434
遅:おく:k,れました|59|0.2
バス,停:てい:o|435
バス|436
空:くう:o,港:こう:o|437
止:と:k,めて|438|1
タクシー|439
呼:よ:k,んで|440|1
席:せき:o|441
空:あ:k,いて|442|1
座:すわ:k,って|443|1
混:こ:k,んで|444|1
自:じ:o,転:てん:o,車:しゃ:o|445
車:くるま:k|446
三:さん:o,十:じゅっ:os,分:ぷん:or|447
駐:ちゅう:o,車:しゃ:o,場:じょう:o|448
もう|449
すぐ|450
着:つ:k,きます|275|0
したい|24|6
が|f20
一:いっ:os,泊:ぱく:or|451
二:に:o,泊:はく:o|452
チェック|453
イン|454
チェックアウト|455
朝:ちょう:o,食:しょく:o|456
付:つ:k,いて|457|1
預:あず:k,かって|458|1
もらえます|459|0
開:あ:k,きません|395|0.5
お,湯:ゆ:k|460
出:で:k,ません|461|0.5
エアコン|462
壊:こわ:k,れて|463|1
替:か:k,えて|464|1
パスポート|465
観:かん:o,光:こう:o|466
一:いっ:os,週:しゅう:o,間:かん:o|467
滞:たい:o,在:ざい:o|468
写:しゃ:o,真:しん:o|469
撮:と:k,って|470|1
入:にゅう:o,場:じょう:o,料:りょう:o|471
お,土産:みやげ:j|472
買:か:k,いたい|473|6
両:りょう:o,替:がえ:kr|474
有:ゆう:o,名:めい:o|475
な|f16
お,寺:てら:k|476
見:み:k|173
温:おん:o,泉:せん:o|477
入:はい:k,りたい|315|6
景色:けしき:j|478
きれい|479
思:おも:k,い,出:で:k|480
来:き:k,たい|50|6
飛:ひ:o,行:こう:o,機:き:o|481
出:で:k,ます|461|0
窓:まど:k,側:がわ:k|482
見:み:k,つかりません|483|0.5
なって|53|1
おります|484|0
会:かい:o,議:ぎ:o|485
中:ちゅう:o|486
資:し:o,料:りょう:o|487
送:おく:k,ります|488|0
確:かく:o,認:にん:o|489
少:しょう:o,々:しょう:o|490
お,待:ま:k,ち|60
承:しょう:o,知:ち:o|491
かしこまりました|492|0.2
締:し:k,め,切:き:k,り|493
金:きん:o,曜:よう:o,日:び:kr|494
間:ま:k,に,合:あ:k,いません|281|0.5
お,手:て:k,伝:つだ:k,い|495
しましょう|24|0.43
コピー|496
名:めい:o,刺:し:o|497
残:ざん:o,業:ぎょう:o|498
取:と:k,りたい|499|6
休:やす:k,んで|500|1
慣:な:k,れました|501|0.2
来:らい:o,月:げつ:o|502
新:あたら:k,しい|503
電:でん:o,話:わ:o|504
出:で:k,て|461|1
担:たん:o,当:とう:o,者:しゃ:o|505
問:もん:o,題:だい:o|506
できる|112
今:こん:o,週:しゅう:o|507
終:お:k,わらせます|137|10.0
部:ぶ:o,長:ちょう:o|508
相:そう:o,談:だん:o|509
ミス|510
しまいました|511|0.2
やり,直:なお:k,します|512|0
休:きゅう:o,憩:けい:o|513
件:けん:o|514
ついて|515|1
ご,連:れん:o,絡:らく:o|516
宿:しゅく:o,題:だい:o|517
忘:わす:k,れました|518|0.2
テスト|519
難:むずか:k,しかった|204|2
試:し:o,験:けん:o|520
合:ごう:o,格:かく:o|521
落:お:k,ちました|522|0.2
図:と:o,書:しょ:o,館:かん:o|523
大:だい:o,学:がく:o|524
経:けい:o,済:ざい:or|525
専:せん:o,攻:こう:o|526
先:せん:o,生:せい:o|527
聞:き:k,いて|178|1
みます|360|0
授:じゅ:o,業:ぎょう:o|528
教:きょう:o,科:か:o,書:しょ:o|529
十:じゅっ:os,ページ|530
開:ひら:k,いて|531|1
静:しず:k,か|532
答:こた:k,え|533
わかりません|534|0.5
それ|535
間:ま:k,違:ちが:k,い|536
ペン|537
貸:か:k,して|538|1
本:ほん:o|539
返:かえ:k,しました|540|0.2
しません|24|0.5
去:きょ:o,年:ねん:o|541
卒:そつ:o,業:ぎょう:o|542
留:りゅう:o,学:がく:o|543
N,5:えぬご:n|544
受:う:k,けます|545|0
ずつ|f58
もしもし|546
田:た:k,中:なか:k|547
さん|548
いらっしゃいます|18|0
申:もう:k,します|549|0
かけ|309
直:なお:k,します|550|0
番:ばん:o,号:ごう:o|551
メッセージ|552
残:のこ:k,せます|553|0
聞:き:k,こえません|554|0.5
メール|555
送:おく:k,りました|488|0.2
アドレス|556
返:へん:o,事:じ:o|557
遅:おそ:k,く|259
連:れん:o,絡:らく:o|558
先:さき:k|559
交:こう:o,換:かん:o|560
送:おく:k,って|488|1
充:じゅう:o,電:でん:o|561
切:き:k,れ|562
インターネット|563
パスワード|564
動:どう:o,画:が:o|565
見:み:k,ました|173|0.2
リンク|566
携:けい:o,帯:たい:o|567
具:ぐ:o,合:あい:k|568
頭:あたま:k|569
痛:いた:k,い|570
熱:ねつ:o|571
風邪:かぜ:j|572
ひきました|573|0.2
咳:せき:k|574
止:と:k,まりません|575|0.5
吐:は:k,き,気:け:o|576
めまい|577
足:あし:k|578
けが|579
病:びょう:o,院:いん:o|580
医:い:o,者:しゃ:o|581
診:み:k,て|582|1
もらいたい|583|6
薬:くすり:k|584
飲:の:k,みました|585|0.2
一:いち:o,日:にち:o,三:さん:o,回:かい:o|586
飲:の:k,んで|585|1
薬:やっ:os,局:きょく:o|587
妊:にん:o,娠:しん:o|588
休:やす:k,んだ|500|2
だいぶ|589
よく|17
健:けん:o,康:こう:o|590
ため|591
走:はし:k,って|592|1
体:からだ:k|593
助:たす:k,けて|594|1
危:あぶ:k,ない|595
救:きゅう:o,急:きゅう:o,車:しゃ:o|596
警:けい:o,察:さつ:o|597
火:か:o,事:じ:o|598
地:じ:o,震:しん:o|599
逃:に:k,げて|600|1
財:さい:o,布:ふ:o|601
盗:ぬす:k,まれました|602|8.0.2
交:こう:o,番:ばん:o|603
事:じ:o,故:こ:o|604
息:いき:k|605
できません|112|0.5
いなく|97|3
大:たい:o,使:し:o,館:かん:o|606
話:はな:k,せる|182
緊:きん:o,急:きゅう:o|607
触:さわ:k,らないで|608|3.1
やめて|385|1
天:てん:o,気:き:o|609
暑:あつ:k,い|610
外:そと:k|611
寒:さむ:k,い|612
涼:すず:k,しく|613
雨:あめ:k|614
降:ふ:k,って|615|1
降:ふ:k,り|615
傘:かさ:k|616
持:も:k,って|617|1
行:い:k,った|618|2
風:かぜ:k|619
強:つよ:k,い|620
曇:くも:k,って|621|1
晴:は:k,れました|622|0.2
台:たい:o,風:ふう:o|623
蒸:む:k,し,暑:あつ:k,い|624
晴:は:k,れる|622
でしょう|f31
春:はる:k|625
一:いち:o,番:ばん:o|626
桜:さくら:k|627
咲:さ:k,いて|628|1
夏:なつ:k|629
海:うみ:k|630
秋:あき:k|631
葉:は:k|632
冬:ふゆ:k|633
日:ひ:k|634
短:みじか:k,い|635
だんだん|636
暖:あたた:k,かく|637
きました|20|0.2
暇:ひま:k|638
とき|639
映:えい:o,画:が:o|640
見:み:k,る|173
聞:き:k,きます|318|0
ギター|641
弾:ひ:k,けます|642|0
サッカー|643
スポーツ|644
得:とく:o,意:い:o|645
じゃ|f34
ない|646
出:で:k,かけました|647|0.2
アニメ|648
漫:まん:o,画:が:o|649
読:よ:k,む|196
ゲーム|650
する|24
撮:と:k,る|470
面:おも:k,白:しろ:k,い|128
読:よ:k,みました|196|0.2
その|651
泳:およ:k,ぐ|652
山:やま:k|653
登:のぼ:k,った|654|2
カラオケ|655
絵:え:o|656
描:か:k,く|657
毎:まい:o,週:しゅう:o|658
ジム|659
チーム|660
応:おう:o,援:えん:o|661
たち|662
勝:か:k,ちました|663|0.2
試:し:o,合:あい:k|664
負:ま:k,けました|665|0.2
行:い:k,きません|139|0.5
昼:ひる:k,ご,飯:はん:o|666
食:た:k,べません|289|0.5
飲:の:k,みません|585|0.5
会:あ:k,いましょう|243|0.43
土:ど:o,曜:よう:o,日:び:kr|667
都:つ:o,合:ごう:o|668
日:にち:o,曜:よう:o,日:び:kr|669
なら|f28
喜:よろこ:k,んで|670|1
行:い:k,きます|618|0
行:い:k,けたら|671|2
行:い:k,けなく|671|3
今:こん:o,度:ど:o|672
誘:さそ:k,って|673|1
用:よう:o,事:じ:o|674
予:よ:o,定:てい:o|675
変:か:k,えて|676|1
約:やく:o,束:そく:o|677
忘:わす:k,れないで|518|3.1
遅:おく:k,れます|59|0
向:む:k,かって|678|1
パーティー|679
来:き:k,ます|50|0
借:か:k,りて|680|1
使:つか:k,って|163|1
たばこ|681
吸:す:k,って|682|1
いけません|683|0.5
撮:と:k,らないで|470|3.1
やり,方:かた:k|684
教:おし:k,えて|685|1
取:と:k,って|686|1
塩:しお:k|687
いて|68|1
来:き:k,て|688|1
サイン|689
考:かんが:k,えさせて|690|11.1
やらせて|146|10.1
言:い:k,わないで|189|3.1
声:こえ:k|691
小:ちい:k,さく|379
通:とお:k,して|692|1
思:おも:k,いません|158|0.5
賛:さん:o,成:せい:o|693
反:はん:o,対:たい:o|694
通:とお:k,り|695
考:かんが:k,え|696
こっち|697
違:ちが:k,う|698
簡:かん:o,単:たん:o|699
大:たい:o,切:せつ:o|700
やって|146|1
みましょう|360|0.43
みたい|360|6
やめた|385|2
しなくて|24|3.1
正:しょう:o,直:じき:o|701
言:い:k,う|189
と|f26
よって|134|1
違:ちが:k,います|698|0
知:し:k,りません|172|0.5
聞:き:k,いた|702|2
確:たし:k,か|703
入:はい:k,りました|315|0.2
あまり|704
はっきり|705
信:しん:o,じられません|706|9.0.5
信:しん:o,じて|706|1
決:き:k,められません|707|9.0.5
してる|24|13
の|f39
行:い:k,く|19
食:た:k,べる|289
行:い:k,こう|19|43
わかった|185|2
知:し:k,らない|172|3
覚:おぼ:k,えてる|209|13
忘:わす:k,れちゃった|518|18.2
帰:かえ:k,る|263
めっちゃ|708
マジ|709
で|f27
やばい|710
じゃん|f72
別:べつ:o|711
ずるい|712
ほっといて|713|25.1
ふざけないで|714|3.1
任:まか:k,せて|715|1
遊:あそ:k,ぼう|716|43
着:つ:k,く|275
疲:つか:k,れた|215|2
なあ|f18
な|f17
なん|717
なる|53
すごく|123
とりあえず|718
食:た:k,べよう|289|43
親:しん:o,切:せつ:o|719
背:せ:k|720
髪:かみ:k|721
長:なが:k,い|722
眼鏡:めがね:j|723
かけて|309|1
赤:あか:k,い|724
着:き:k,て|725|1
父:ちち:k|726
厳:きび:k,しい|727
町:まち:k|728
広:ひろ:k,い|729
買:か:k,いました|473|0.2
狭:せま:k,い|730
多:おお:k,い|731
彼:かれ:k|732
守:まも:k,る|733
歌:うた:k|734
似:に:k,て|735|1
かばん|736
重:おも:k,い|737
全:ぜん:o,然:ぜん:o|738
本:ほん:o,物:もの:k|739
みたい|740
店:みせ:k|741
人:にん:o,気:き:o|742
便:べん:o,利:り:o|743
柔:やわ:k,らかくて|744|1
明:あか:k,るい|745
お,誕:たん:o,生:じょう:or,日:び:kr|746
あけまして|747|0.1
お,年:とし:k|748
今年:ことし:j|749
メリー|750
クリスマス|751
ご,結:けっ:os,婚:こん:o|752
ご,卒:そつ:o,業:ぎょう:o|753
つまらない|754|3
プレゼント|755
もらいました|756|0.2
お,体:からだ:k|757
ご,愁:しゅう:o,傷:しょう:o|758
お,気:き:o,の,毒:どく:o|759
ご,遠:えん:o,慮:りょ:o|760
なく|150
遠:えん:o,慮:りょ:o|761
お,互:たが:k,い|762
頑:がん:o,張:ば:k,りましょう|148|0.43
継:けい:o,続:ぞく:o|763
力:ちから:k|764
なり|f59
七:なな:k,転:ころ:k,び|765
八:や:k|766
起:お:k,き|767
猿:さる:k|768
木:き:k|769
落:お:k,ちる|770
一:いっ:os,石:せき:o,二:に:o,鳥:ちょう:o|771
百:ひゃく:o,聞:ぶん:o|772
一:いっ:os,見:けん:o|773
如:し:j,かず|774|5
サラ|775
あなた|776
カナダ|777
半:はん:o,年:とし:k|778
看:かん:o,護:ご:o,師:し:o|779
大:だい:o,学:がく:o,生:せい:o|780
何:なん:k,年:ねん:o,生:せい:o|781
三:さん:o,年:ねん:o,生:せい:o|782
大:おお:k,阪:さか:k|783
ところ|784
弟:おとうと:k|785
いくつ|786
見:み:k,えます|787|0
お,上手:じょうず:j|788
いえ|789
文:ぶん:o,化:か:o|790
だから|791
由:ゆ:o,美:み:o|792
お,話:はなし:k|793
聞:き:k,いて|702|1
二:に:o,回:かい:o,目:め:k|794
だった|f25|2
うん|795
おかえり|796
ん|f23
ええ|797
ぜひ|798
ぐっすり|799
夏:なつ:k,休:やす:k,み|800
みんな|801
三:さん:o,人:にん:o|802
へ|f30
七:しち:o,時:じ:o|803
魚:さかな:k|804
お,飲:の:k,み,物:もの:k|805
二:ふた:k,つ|806
のに|807
豆:とう:o,腐:ふ:o|808
大:だい:o,豆:ず:o|809
作:つく:k,ります|810|0
お,味:あじ:k|811
いかが|812
お,水:みず:k|813
お,持:も:k,ち|814
肉:にく:o|815
野:や:o,菜:さい:o|816
ご|817
お,召:め:k,し,上:あ:k,がり|818
満:まん:o,席:せき:o|819
待:ま:k,ちます|141|0
納:なっ:o,豆:とう:o|820
紅:こう:o,茶:ちゃ:o|821
ミルク|822
入:い:k,れます|823|0
食:た:k,べられない|289|9.3
えび|824
三:さん:o,千:ぜん:or,円:えん:o|825
二:に:o,千:せん:o,円:えん:o|826
試:し:o,着:ちゃく:o,室:しつ:o|827
あちら|828
青:あお:k|829
黒:くろ:k|830
ご,利:り:o,用:よう:o|831
お,支:し:o,払:はら:k,い|832
なさいます|5|0
ポイント|833
棚:たな:k|834
買:か:k,った|473|2
返:かえ:k,したい|540|6
夜:よる:k|835
どっち|836
思:おも:k,う|158
似:に:k,合:あ:k,う|837
質:しつ:o|838
お,弁:べん:o,当:とう:o|839
温:あたた:k,めます|840|0
りんご|841
三:みっ:k,つ|842
四:よん:k,百:ひゃく:o,五:ご:o,十:じゅう:o,円:えん:o|843
千:せん:o,円:えん:o|844
五:ご:o,百:ひゃく:o,五:ご:o,十:じゅう:o,円:えん:o|845
お,返:かえ:k,し|846
あの|847
曲:ま:k,がる|408
右:みぎ:k,側:がわ:k|848
二:に:o,階:かい:o|849
迷:まよ:k,った|401|2
ホテル|850
見:み:k,られます|173|9.0
美:び:o,術:じゅつ:o,館:かん:o|851
行:い:k,けば|19|7
乗:の:k,れば|434|7
五:ご:o,番:ばん:o|852
渋谷:しぶや:j|853
近:ちか:k,い|854
から|f14
歩:ある:k,きましょう|420|0.43
出:で:k,口:ぐち:kr|855
階:かい:o,段:だん:o|856
下:した:k|857
止:と:k,まります|575|0
乗:の:k,って|434|1
十:じゅう:o,時:じ:o,十:じゅう:o,五:ご:o,分:ふん:o|858
二:に:o,番:ばん:o|859
線:せん:o|860
品:しな:k,川:がわ:kr|861
乗:の:k,り,換:か:k,えて|428|1
一:いち:o,枚:まい:o|862
片:かた:k,道:みち:k|863
往:おう:o,復:ふく:o|864
いなければ|68|3.7
四:よん:k,十:じゅっ:os,分:ぷん:or|865
止:と:k,まって|575|1
あった|16|2
十:じゅう:o,二:に:o,時:じ:o|866
千:せん:o,二:に:o,百:ひゃく:o,円:えん:o|867
黒:くろ:k,くて|868|1
スミス|869
何:なん:k,泊:ぱく:or|870
六:ろく:o,時:じ:o,半:はん:o|871
なくして|311|1
お,部屋:へや:j|872
何:なん:k,番:ばん:o|873
動:うご:k,きません|874|0.5
係:かかり:k|875
者:もの:k|876
参:まい:k,ります|877|0
預:あず:k,けて|878|1
戻:もど:k,られます|879|8.0
旅:りょ:o,行:こう:o|880
目:もく:o,的:てき:o|881
十:とお:k,日:か:k,間:かん:o|882
北:ほっ:os,海:かい:o,道:どう:o|883
つもり|884
チーズ|885
沖:おき:k,縄:なわ:k|886
見:み:k,たい|173|6
午:ご:o,後:ご:o|887
三:さん:o,時:じ:o|888
二:に:o,時:じ:o,間:かん:o|889
着:つ:k,いた|275|2
通:つう:o,路:ろ:o|890
側:がわ:k|891
お,菓:か:o,子:し:o|892
入:はい:k,った|315|2
富:ふ:o,士:じ:or,山:さん:o|893
ある|16
行:い:k,きません|19|0.5
二:に:o,時:じ:o|894
空:あ:k,いてる|442|13
バイト|895
行:い:k,けば|618|7
来:き:k,た|896|2
降:ふ:k,ったら|615|2
今:こん:o,晩:ばん:o|897
飲:の:k,み|585
行:い:k,かない|19|3
来:く:k,る|50
変:か:k,わりました|898|0.2
急:きゅう:o|899
ラーメン|900
寿:す:o,司:し:o|901
しよう|24|43
十:じゅう:o,時:じ:o|902
水:すい:o,曜:よう:o,日:び:kr|903
手:て:k,伝:つだ:k,い|904
くれる|49
いただけます|905|0
間:ま:k,に,合:あ:k,う|281
三:さん:o,階:がい:or|906
会:かい:o,議:ぎ:o,室:しつ:o|907
手:て:k,伝:つだ:k,いましょう|48|0.43
助:たす:k,かります|47|0
出:で:k,かけて|647|1
戻:もど:k,ります|879|0
ごろ|908
戻:もど:k,る|879
終:お:k,わらない|137|3
報:ほう:o,告:こく:o,書:しょ:o|909
大:たい:o,変:へん:o|910
直:なお:k,しましょう|550|0.43
飲:の:k,みましょう|585|0.43
ご,質:しつ:o,問:もん:o|911
助:たす:k,ける|594
会:かい:o,社:しゃ:o|912
技:ぎ:o,術:じゅつ:o|913
興:きょう:o,味:み:o|914
経:けい:o,験:けん:o|915
三:さん:o,年:ねん:o,間:かん:o|916
いました|68|0.2
いた|97|2
山:やま:k,田:だ:kr|917
外:はず:k,して|918|1
伝:でん:o,言:ごん:o|919
お,電:でん:o,話:わ:o|920
ゼロ,三:さん:o|921
一:いち:o,二:に:o,三:さん:o,四:よん:k|922
五:ご:o,六:ろく:o,七:なな:k,八:はち:o|923
今:こん:o,電:でん:o,車:しゃ:o|924
中:なか:k|925
かける|309
話:はな:k,します|191|0
あ|926
間:ま:k,違:ちが:k,えました|927|0.2
いる|97
よろしい|928
届:とど:k,いた|324|2
届:とど:k,いた|929|2
言:こと:k,葉:ば:kr|930
やま|931
説:せつ:o,明:めい:o|932
歴:れき:o,史:し:o|933
平:へい:o,日:じつ:o|934
八:はち:o,時:じ:o|935
来:こ:k,なかった|50|3.2
何:なん:k,時:じ:o,間:かん:o|936
しない|24|3
カフェ|937
覚:おぼ:k,えます|209|0
消:け:k,しゴム|938
落:お:k,としました|939|0.2
したら|24|2
働:はたら:k,きたい|86|6
休:やす:k,んだ|940|2
ひいて|573|1
寝:ね:k,て|941|1
いた|68|2
今朝:けさ:j|942
三:さん:o,十:じゅう:o,八:はち:o,度:ど:o|943
顔:かお:k,色:いろ:k|944
いない|68|3
飲:の:k,みます|585|0
食:しょく:o,後:ご:o|945
花:か:o,粉:ふん:o,症:しょう:o|946
痛:いた:k,みます|947|0
押:お:k,す|948
食:た:k,べ|289
すぎた|351|2
公:こう:o,園:えん:o|949
転:ころ:k,んだ|950|2
痛:いた:k|570
保:ほ:o,険:けん:o,証:しょう:o|951
旅:りょ:o,行:こう:o,者:しゃ:o|952
入:にゅう:o,院:いん:o|953
飲:の:k,めば|585|7
治:なお:k,ります|954|0
茶:ちゃ:o,色:いろ:k|955
革:かわ:k|956
揺:ゆ:k,れました|957|0.2
机:つくえ:k|958
パソコン|959
壊:こわ:k,れました|463|0.2
変:へん:o|960
音:おと:k|961
水:みず:k|962
見:み:k,つからない|483|3
ポケット|963
Wi-Fi|964
つながりません|965|0.5
合:あ:k,って|966|1
考:かんが:k,え|967
話:はなし:k|968
聞:き:k,く|318
嬉:うれ:k,し|113
怒:おこ:k,ってる|214|13
怒:おこ:k,ってない|214|13.3
疲:つか:k,れてる|215|13
発:はっ:os,表:ぴょう:or|969
泣:な:k,いちゃった|240|18.2
泳:およ:k,げる|970
食:た:k,べ,物:もの:k|971
カレー|972
生:せい:o,活:かつ:o|973
ときどき|974
優:やさ:k,しい|975
諦:あきら:k,めたい|976|6
頑:がん:o,張:ば:k,った|148|2
続:つづ:k,けましょう|977|0.43
将:しょう:o,来:らい:o|978
夢:ゆめ:k|979
自:じ:o,分:ぶん:o|980
持:も:k,つ|981
怖:こわ:k,く|226
見:み:k,てる|173|13
行:い:k,って|139|1
すいた|982|2
作:つく:k,った|810|2
寝:ね:k,る|941
起:お:k,きてる|266|13
お,金:かね:k,貸:か:k|983
くれない|49|3
返:かえ:k,す|540
面:おも:k,白:しろ:k|984
だって|985
え|986
知:し:k,らなかった|172|3.2
覚:おぼ:k,えてて|209|13.1
くれた|49|2
忘:わす:k,れてた|518|13.2
しょう|987
決:き:k,めた|707|2
迷:まよ:k,ってる|401|13
帰:かえ:k,って|263|1
最:さい:o,後:ご:o|988
すごかった|123|2
曲:きょく:o|989
て|f73
わからない|534|3
調:しら:k,べて|211|1
みる|360
お,母さん:かあさん:j|990
手:て:k|991
きて|20|1
起:お:k,きて|266|1
片:かた:k,付:づ:k,け|992
やる|146
入:はい:k,る|315
来:き:k,た|50|2
出:で:k,る|461
牛:ぎゅう:o,乳:にゅう:o|993
帰:かえ:k,り|994
買:か:k,って|473|1
くる|20
終:お:k,わった|137|2
遊:あそ:k,んで|995|1
行:い:k,って|996|1
お,父さん:とうさん:j|997
庭:にわ:k|998
花:はな:k|999
したく|24|6
来:き:k,ました|688|0.2
寒:さむ:k,く|612
咲:さ:k,きました|628|0.2
国:くに:k|1000
雪:ゆき:k|1001
降:ふ:k,ります|615|0
帰:かえ:k,りましょう|263|0.43
お,花:はな:k,見:み:k|1002
お,昼:ひる:k|1003
紹:しょう:o,介:かい:o|1004
された|24|8.2
なかった|646|2
あそこ|1005
五:ご:o,人:にん:o|1006
昨:さく:o|1007
寝:ね:k,なかった|941|3.2
なかった|150|2
妹:いもうと:k|1008
彼:かの:k,女:じょ:o|1009
クラス|1010
速:はや:k,く|1011
泳:およ:k,げます|970|0
晴:は:k,れて|622|1
けれども|1012
うるさい|1013
面:おも:k,白:しろ:k,かった|128|2
しかし|1014
長:なが:k|722
すぎました|351|0.2
レストラン|1015
それじゃ|1016
観:み:k|1017
切:き:k,れた|562|2
ろうそく|1018
使:つか:k,いましょう|163|0.43
古:ふる:k,い|1019
捨:す:k,てましょう|1020|0.43
始:はじ:k,めましょう|1021|0.43
寒:さむ:k,かった|612|2
暖:あたた:k,かい|637
遊:あそ:k,ぶ|995
みかん|1022
速:はや:k,い|1011
雰:ふん:o,囲:い:o,気:き:o|1023
良:よ:k,い|1024
ジュース|1025
より|f33
甘:あま:k,い|350
ピザ|1026
ハンバーガー|1027
美味:おい:j,しい|1028
走:はし:k,りました|592|0.2
起:お:k,きました|266|0.2
明:あか:k,るく|745
美味:おい:j,しく|1028
広:ひろ:k,く|729
リンゴ|1029
甘:あま:k,くて|350|1
優:やさ:k,しくて|975|1
かわいい|1030
話:はな:k,す|191
きれい|1031
面:おも:k,白:しろ:k,い|1032
選:えら:k,んで|1033|1
ほしい|1034
朝:あさ:k|1035
9:く:n,時:じ:o|1036
5:ご:n,時:じ:o|1037
働:はたら:k,きます|86|0
三:さん:o,百:びゃく:or,ページ|1038
20:にじゅっ:n,分:ぷん:or|1039
一:いち:o,日:にち:o,中:じゅう:or|1040
10:じゅう:n,時:じ:o,間:かん:o|1041
100:ひゃく:n,ページ|1042
昼:ひる:k,ごろ|1043
学:がっ:os,校:こう:o|1044
バナナ|1045
スーパー|1046
夕:ゆう:k,食:しょく:o|1047
止:と:k,めて|1048|1
ケーキ|1049
果物:くだもの:j|1050
や|f40
など|f52
朝:あさ:k,ごはん|1051
食:た:k,べたい|289|6
出:で:k,かけます|647|0
ピアノ|1052
弾:ひ:k,いて|1053|1
磨:みが:k,きましょう|285|0.43
タバコ|1054
吸:す:k,わないで|682|3.1
走:はし:k,らないで|592|3.1
終:お:k,わったら|137|2
教:きょう:o,室:しつ:o|1055
戻:もど:k,りましょう|879|0.43
会:あ:k,い|243
遊:あそ:k,び|995
買:か:k,い|473
見:み:k,ましょう|173|0.43
一:いっ:os,杯:ぱい:or|1056
見:み:k,ません|173|0.5
参:さん:o,加:か:o|1057
解:と:k,く|1058
歌:うた:k,う|1059
覚:おぼ:k,える|209
出:で:k,かける|647
疲:つか:k,れて|215|1
食:た:k,べない|289|3
面:おも:k,白:しろ:k,く|128
たくさん|1060
ドレス|1061
作:さっ:os,家:か:o|1062
笑顔:えがお:j|1063
いつも|1064
遅:ち:o,刻:こく:o|1065
新:しん:o,聞:ぶん:o|1066
読:よ:k,んで|196|1
作:つく:k,りました|810|0.2
デザート|1067
カロリー|1068
怠:なま:k,け,者:もの:k|1069
もっと|1070
止:と:k,まった|575|2
母:はは:k|1071
手:て:k,紙:がみ:kr|1072
くれました|1073|0.2
けれど|f46
行:い:k,きます|996|0
買:か:k,います|473|0
さっき|1074
ぜんぜん|1075
暗:くら:k,く|1076
そして|1077
そちら|1078
方:ほう:o|1079
どなた|1080
それから|1081
出:で:k,ました|461|0.2
だいたい|1082
100:ひゃく:n,人:にん:o|1083
だいたい|1084
2:に:n,時:じ:o,間:かん:o|1085
終:お:k,えます|1086|0
たいてい|1087
8:はち:n,時:じ:o|1088
起:お:k,きます|1089|0
行:い:k,きましょう|618|0.43
寝:ね:k,ました|319|0.2
休:きゅう:o,日:じつ:o|1090
見:み:k,たり|173|14
遊:あそ:k,んだり|716|14
歌:うた:k,ったり|1059|14
踊:おど:k,ったり|1091|14
弾:ひ:k,いたり|1053|14
だれ|1092
ノック|1093
盗:ぬす:k,みました|602|0.2
疲:つか:k,れる|215
いない|97|3
いません|97|0.5
答:こた:k,えません|1094|0.5
お,寿:す:o,司:し:o|1095
降:ふ:k,る|615
場:ば:k,所:しょ:o|1096
ノート|1097
使:つか:k,えます|1098|0
今:こん:o,週:しゅう:o,末:まつ:o|1099
着:き:k,たい|725|6
服:ふく:o|1100
なに|1101
あれば|16|7
食:た:k,べたくない|289|6.4
冷:れい:o,蔵:ぞう:o,庫:こ:o|1102
話:はな:k,しません|191|0.5
なん,歳:さい:o|1103
遅:おく:k,れた|59|2
こんな|1104
汚:きたな:k,い|1105
なんでも|1106
食:た:k,べられる|289|9
頼:たの:k,んで|1107|1
よければ|17|7
あげましょう|328|0.43
アドバイス|1108
鞄:かばん:k|1109
バッグ|1110
たいへん|1111
ほとんど|1112
話:はな:k,せません|182|0.5
出:しゅっ:os,席:せき:o|1113
腕:うで:k,前:まえ:k|1114
来:こ:k,ない|50|3
終:お:k,わって|137|1
池:いけ:k|1115
読:よ:k,めます|1116|0
帰:かえ:k,ろう|263|43
褒:ほ:k,められました|1117|9.0.2
走:はし:k,れ|592|44
安:やす:k,ければ|374|7
着:つ:k,いたら|275|2
ボタン|1118
開:ひら:k,きます|531|0
飲:の:k,む|585
習:なら:k,い|1119
始:はじ:k,めました|1021|0.2
ばかり|f36
怖:こわ:k,がって|226|30.1
嘘:うそ:k|1120
つく|515
はず|1121
遅:おく:k,れる|59
お,帰:かえ:k,り|1122
社:しゃ:o,長:ちょう:o|1123
召:め:k,し,上:あ:k,がって|1124|1
おっしゃいました|1125|0.2
ご,覧:らん:o|1126
ご,案:あん:o,内:ない:o|1127
いたします|54|0
お,手:て:k,紙:がみ:kr|1128
拝:はい:o,見:けん:o|1129
お,宅:たく:o|1130
伺:うかが:k,います|1131|0
おりません|1132|0.5
ほど|f37
鈴:すず:k,木:き:k|1133
高:たか:k,く|373
甘:あま:k,く|350
赤:あか:k,く|724
元:げん:o,気:き:o|1134
しか|f47
時計:とけい:j|1135
頃:ころ:k|1136
なりたかった|53|6.2
一:いっ:os,生:しょう:o|1137
懸:けん:o,命:めい:o|1138
昼:ひる:k,休:やす:k,み|1139
間:あいだ:k|1140
海:かい:o,外:がい:o|1141
お,金:かね:k|1142
話:はなし:k|1143
あげる|328
あげた|328|2
いただきました|1144|0.2
くださいました|43|0.2
くれた|1073|2
さしあげました|1145|0.2
食:た:k,べさせられました|289|11.9.0.2
待:ま:k,たされました|1146|8.0.2
生:せい:o,徒:と:o|1147
させました|24|10.0.2
撮:と:k,りました|470|0.2
会:あ:k,う|243
今:こん:o,夜:や:o|1148
作:つく:k,る|810
あげた|1149|2
わからなかった|185|3.2
あります|1150|0
入:い:k,れて|823|1
これ|1151
いきます|1152|0
いただきたい|1153|6
いただいて|1153|1
運:はこ:k,んで|1154|1
投:とう:o,函:かん:o|1155
いただけません|905|0.5
しまった|511|2
おこう|1156|43
起:お:k,きる|1089
寝:ね:k,て|319|1
おきます|1156|0
くださいません|55|0.5
作:さく:o,文:ぶん:o|1157
直:なお:k,して|550|1
くださいました|55|0.2
ちょっと|1158
くれません|49|0.5
これ|1159
くれました|49|0.2
お,客:きゃく:o|1160
忘:わす:k,れて|518|1
作:つく:k,って|810|1
ニュース|1161
もらった|583|2
もらいました|583|0.2
もらえません|459|0.5
定:てい:o,刻:こく:o|1162
飲:の:k,まない|585|3
走:はし:k,らない|592|3
見:み:k,ながら|173|12
聞:き:k,きながら|318|12
し|24
字:じ:o|1163
読:よ:k,みにくい|196|22
開:あ:k,けにくい|305|22
読:よ:k,みやすい|196|21
着:き:k,やすい|725|21
見:み:k,よう|173|43
思:おも:k,って|158|1
忘:わす:k,れない|518|3
よう|1164
メモ|1165
見:み:k,える|787
座:すわ:k,りました|443|0.2
寝:ね:k,る|319
なった|53|2
言:い:k,いました|189|0.2
片:かた:k,付:づ:k,ける|992
笑:わら:k,われました|1166|8.0.2
寝:ね:k,坊:ぼう:o|1167
弾:ひ:k,く|1053
買:か:k,う|473
引:ひ:k,っ,越:こ:k,す|1168
消:け:k,します|303|0
赤:あか:k,ちゃん|1169
急:きゅう:o|1170
泣:な:k,き|240
出:だ:k,しました|241|0.2
読:よ:k,み,方:かた:k|196|17
機:き:o,械:かい:o|1171
使:つか:k,い,方:かた:k|163|17
読:よ:k,み|196
三:みっ:k,日:か:k,間:かん:o|1172
降:お:k,り|429
続:つづ:k,けました|977|0.2
続:つづ:k,けます|977|0
かしら|f64
しれない|132|3
行:い:k,って|618|1
撮:と:k,らせて|470|10.1
若:わか:k,い|1173
し|f42
フレンドリー|1174
仲:なか:k,良:よ:k,く|1175
なれる|1176
価:か:o,格:かく:o|1177
手:て:k,頃:ごろ:k|1178
お,勧:すす:k,め|1179
暑:あつ:k|610
すぎる|351
来:き:k|50
配:くば:k,ります|1180|0
そんな|1181
信:しん:o,じられない|706|9.3
見:み:k,たくない|173|6.4
止:や:k,んだら|1182|2
お,休:やす:k,み|1183
なったら|53|2
スキー|1184
行:い:k,ったら|19|2
休:やす:k,んだら|500|2
読:よ:k,んだり|196|14
だろう|f32
ポチ|1185
って|f48
書:か:k,いた|192|2
晴:は:k,れ|622
いけない|683|3
高:たか:k,くて|373|1
となり|1186
トトロ|1187
はし|1188
出:しゅっ:os,発:ぱつ:or|1189
終:お:k,わらせなきゃ|137|10.3
起:お:k,きなくちゃ|266|3.1
出:だ:k,さなくて|241|3.1
飲:の:k,まなくて|585|3.1
やらなければ|146|3.7
ならない|53|3
読:よ:k,まなければ|196|3.7
引:ひ:k,っ,越:こ:k,しました|1168|0.2
休:やす:k,みます|940|0
飲:の:k,んだ|585|2
空:す:k,いたら|219|2
食:た:k,べれば|289|7
終:お:k,わる|137
10:じゅっ:n,分:ぷん:or|1190
起:お:k,きて|1089|1
レポート|1191
提:てい:o,出:しゅつ:o|1192
つけた|32|2
まま|1193
病:びょう:o,気:き:o|1194
ソフトウェア|1195
使:つか:k,いやすい|163|21
うえ|1196
手:て:k,ごろ|1197
美:び:o,人:じん:o|1198
つけました|32|0.2
値:ね:k,段:だん:o|1199
初:しょ:o,心:しん:o,者:しゃ:o|1200
作:つく:k,れる|1201
上:うえ:k|1202
うち|1203
おく|1156
出:で:k,よう|461|43
相:あい:k,手:て:k|1204
切:き:k,って|1205|1
食:た:k,べかけ|1206
食:た:k,べないで|289|3.1
かわり|1207
読:よ:k,んだ|196|2
出:で:k,かけた|647|2
きり|f54
きません|20|0.5
お,金:かね:k,持:も:k,ち|1208
くせ|1209
ケチ|1210
待:ま:k,ちましょう|141|0.43
笑:わら:k,う|1166
続:つづ:k,ける|977
なりたければ|53|6.7
20:にじゅう:n,時:じ:o|1211
終:お:k,える|1086
長:なが:k,さ|722|15
五:ご:o,百:ひゃく:o,メートル|1212
さえ|f51
世:せ:o,界:かい:o|1213
解:かい:o,決:けつ:o|1214
方:ほう:o,法:ほう:o|1215
すこし|1216
悲:かな:k,し|212
見:み:k,えません|787|0.5
笑:わら:k,わず|1166|5
中:ちゅう:o,止:し:o|1217
させて|24|10.1
練:れん:o,習:しゅう:o|1218
結:けっ:os,果:か:o|1219
勝:か:k,った|663|2
行:い:k,かなくて|19|3.1
1:いち:n,時:じ:o,間:かん:o|1220
できなかった|112|3.2
焼:や:k,きたて|1221
たとえ|1222
出:で:k,かけましょう|647|0.43
聞:き:k,いた|178|2
開:あ:k,けた|305|2
とたん|1223
逃:に:k,げ,出:だ:k,した|1224|2
たび|1225
心:こころ:k|1226
弾:はず:k,む|1227
忘:わす:k,れ,物:もの:k|1228
しちゃった|24|18.2
ついで|1229
出:だ:k,しましょう|241|0.43
っけ|f74
開:あ:k,けっぱなしに|305|31.23
虫:むし:k|1230
つまり|1231
叔母:おば:j|1232
引:ひ:k,いて|1233|1
くれ|49|44
言:い:k,われました|189|8.0.2
ごらん|1234
ですから|1235
コート|1236
はじめて|1237
良:よ:k,さ|1024|15
分:わ:k,かりました|1238|0.2
会:かい:o|1239
開:かい:o,催:さい:o|1240
されます|24|8.0
本:ほん:o,屋:や:k|1241
ハリー|1242
ポッター|1243
思:おも:k,い,浮:う:k,かぶ|1244
コンビニエンス|1245
ストア|1246
居心地:いごこち:j|1247
いって|176|1
言:い:k,った|189|2
とおり|1248
やりました|146|0.2
作:つく:k,っとく|1249|25
思:おも:k,った|158|2
ところが|1250
弁:べん:o,護:ご:o,士:し:o|1251
どんな|1252
わからない|185|3
解:と:k,けない|1253|3
かかり|168
空:す:k,く|219
市:し:o,場:じょう:o|1254
なんか|1255
いらない|97|3
おいて|1256|1
行:おこな:k,われます|1257|8.0
かわって|1258|1
出:で:k,ます|1259|0
水:すい:o,泳:えい:o|1260
ひどい|1261
学:まな:k,びたい|1262|6
とって|1263|1
予:よ:o,報:ほう:o|1264
よれば|134|7
対:たい:o,して|1265|1
比:くら:k,べて|1266|1
関:かん:o,して|1267|1
フランス|1268
語:ご:o|1269
来:く:k,れば|50|7
間:ま:k,に,合:あ:k,った|281|2
のに|1270
起:お:k,きれば|1089|7
数:すう:o,学:がく:o|1271
起:お:k,きれば|266|7
ふり|1272
するべき|24|16
死:し:o,ぬ|1273
点:てん:o|1274
とります|1263|0
まったく|1275
10:じゅう:n,時:じ:o|1276
寝:ね:k,ました|941|0.2
まるで|1277
天:てん:o,使:し:o|1278
美:うつく:k,しい|1279
みました|360|0.2
めった|1280
外:がい:o,食:しょく:o|1281
にない|f81|4
もしかすると|1282
もし|1283
手:て:k,伝:つだ:k,えた|1284|2
鳥:とり:k|1285
空:そら:k|1286
飛:と:k,びたい|1287|6
寝:ね:k,よう|319|43
後:うし:k,ろ|1288
聞:き:k,こえる|554
読:よ:k,める|1116
インフルエンザ|1289
らしい|f62
読:よ:k,まれた|196|8.2
わけ|1290
嫌:きら:k,い|1291
休:やす:k,む|940
いかない|1292|3
わり|1293
点:てん:o,数:すう:o|1294
もん|f65
書:か:k,き,上:あ:k,げる|1295
寝:ね:k,られません|941|9.0.5
一:いち:o|1296
晩:ばん:o|1297
切:き:k,れない|562|3
必:かなら:k,ずしも|1298
限:かぎ:k,らない|1299|3
昼:ひる:k,寝:ね:k|1300
最:さい:o,中:ちゅう:o|1301
鳴:な:k,った|1302|2
決:けっ:os,して|1303
違:ちが:k,い|1304
とも|1305
子:こ:k,供:ども:k,向:む:k,き|1306
書:か:k,き,直:なお:k,しました|1307|0.2
困:こま:k,った|235|2
助:たす:k,け,合:あ:k,いましょう|1308|0.43
出:だ:k,した|241|2
しよう|24|26
いえば|176|7
つきました|515|0.2
あるいは|1309
おまけ|1310
忘:わす:k,れた|518|2
さて|1311
しかも|1312
したがって|1313|1
立:りっ:os,派:ぱ:or|1314
成:せい:o,果:か:o|1315
出:だ:k,したい|241|6
すなわち|1316
成:せい:o,功:こう:o|1317
きた|20|2
乗:の:k,る|434
落:お:k,ちて|522|1
行:い:k,かなかった|19|3.2
行:い:k,かなければ|19|3.7
落:お:k,ちた|522|2
それなら|1318
帰:かえ:k,った|263|2
味:あじ:k|1319
ただ|1320
努:ど:o,力:りょく:o|1321
ただし|1322
使:つか:k,った|163|2
行:い:k,きたくない|19|6.4
ちなみ|1323
泣:な:k,いて|240|1
非:ひ:o,常:じょう:o|1324
昨:さく:o,夜:や:o|1325
遠:とお:k,く|1326
なお|1327
もっとも|1328
雨:あめ:k|1329
休:やす:k,む|500
要:よう:o,する|1330
足:た:k,りない|1331|3
工:こう:o,事:じ:o|1332
つき|515
通:とお:k,れません|1333|0.5
駅:えき:o,前:まえ:k|1334
広:ひろ:k,場:ば:k|1335
にて|f75
イベント|1336
はじめ|1337
全:ぜん:o,員:いん:o|1338
スポット|1339
外:がい:o,国:こく:o|1340
環:かん:o,境:きょう:o|1341
めぐって|1342|1
多:おお:k,く|1343
議:ぎ:o,論:ろん:o|1344
行:おこな:k,われて|1257|8.1
事:じ:o,件:けん:o|1345
めぐる|1342
続:つづ:k,いて|1346|1
実:じつ:o,話:わ:o|1347
もと|1348
作:つく:k,られました|810|8.0.2
意:い:o,見:けん:o|1349
計:けい:o,画:かく:o|1350
変:へん:o,更:こう:o|1351
泣:な:k,く|240
治:なお:k,らない|954|3
さんざん|1352
あげく|1353
買:か:k,わなかった|473|3.2
楽:たの:k,しんで|1354|1
教:おし:k,えがい|685|33
かい|1355
あって|16|1
苦:く:o,労:ろう:o|1356
失:しっ:os,敗:ぱい:or|1357
言:い:k,いかけて|1358|1
引:ひ:k,きがち|1233|34
着:つ:k,かない|275|3
無:む:o,責:せき:o,任:にん:o|1359
破:やぶ:k,りかねない|1360|32.3
しかねます|24|32.0
プロジェクト|1361
引:ひ:k,き,受:う:k,けよう|1362|43
引:ひ:k,き,受:う:k,けまい|1362|19
決:き:k,めて|707|1
わかる|185
話:はな:k,し,方:かた:k|191|17
降:ふ:k,った|615|2
ありません|1363|0.5
六:ろく:o,月:がつ:o|1364
七:しち:o,月:がつ:o|1365
大人:おとな:j|1366
不:ふ:o,思:し:o,議:ぎ:o|1367
待:ま:k,たされる|1146|8
富:ふ:o,士:じ:or,見:み:k|1368
呼:よ:k,ばれて|440|8.1
驚:おどろ:k,いた|1369|2
脱:ぬ:k,ぐ|313
せざる|24|5
得:え:k,ない|1370|3
聞:き:k,く|702
歌:うた:k,わず|1059|5
いられない|97|9.3
止:や:k,み|1182
止:や:k,んだ|1182|2
思:おも:k,ったら|158|2
辞:や:k,めた|1371|2
元:もと:k|1372
選:せん:o,手:しゅ:o|1373
給:きゅう:o,料:りょう:o|1374
まし|1375
始:はじ:k,めた|1021|2
ゴミだらけ|1376
間:ま:k,に,合:あ:k,いっこ|281|35
悪:わる:k,い|1377
知:し:k,りつつ|172|27
地:ち:o,球:きゅう:o|1378
温:おん:o,暖:だん:o,化:か:o|1379
進:しん:o,行:こう:o|1380
しつつ|24|27
大人:おとな:j,っぽい|1366|36
いられない|68|9.3
うるさくて|1013|1
かなわない|1381|3
遊:あそ:k,び|1382
行:い:k,けません|671|0.5
たまらない|231|3
負:ま:k,けて|665|1
優:ゆう:o,秀:しゅう:o|1383
徹:てつ:o,夜:や:o|1384
当:とう:o,然:ぜん:o|1385
間:ま:k,に,合:あ:k,わない|281|3
過:す:k,ごします|1386|0
お,忙:いそが:k,しい|1387
貯:ちょ:o,金:きん:o|1388
どころ|f56
借:しゃっ:os,金:きん:o|1389
忙:いそが:k,しくて|234|1
いきましょう|1152|0.43
レース|1390
年:とし:k|1391
取:と:k,る|1392
体:からだ:k|1393
弱:よわ:k,く|1394
物:もの:k|1395
的:てき:o|1396
泣:な:k,かない|240|3
いられなかった|97|9.3.2
ながら|f63
入:にゅう:o,学:がく:o|1397
あたり|1398
必:ひつ:o,要:よう:o|1399
書:しょ:o,類:るい:o|1400
分:ぶん:o,野:や:o|1401
かかわらず|1402|5
負:ま:k,けません|665|0.5
登:のぼ:k,る|654
気:き:o,温:おん:o|1403
下:さ:k,がる|1404
親:おや:k|1405
しろ|24|44
につけ|1406
つけ|32
思:おも:k,い,出:だ:k,す|1407
つれて|1408|1
つけなければ|32|3.7
人:じん:o,口:こう:o|1409
増:ふ:k,える|1410
ともなって|1411|1
交:こう:o,通:つう:o|1412
渋:じゅう:o,滞:たい:o|1413
悪:あっ:os,化:か:o|1414
ほか|1415
運:うん:o,転:てん:o,手:しゅ:o|1416
不:ふ:o,注:ちゅう:o,意:い:o|1417
より|134
起:お:k,こりました|1418|0.2
一:いち:o,年:ねん:o|1419
わたって|1420|1
先:さき:k,立:だ:k,ち|1421
予:よ:o,想:そう:o|1422
反:はん:o,して|1423|1
負:ま:k,けた|665|2
研:けん:o,究:きゅう:o|1424
基:もと:k,づいて|1425|1
治:ち:o,療:りょう:o|1426
法:ほう:o|1427
開:かい:o,発:はつ:o|1428
されました|24|8.0.2
尊:そん:o,敬:けい:o|1429
念:ねん:o|1430
要:よう:o,望:ぼう:o|1431
応:こた:k,えて|1432|1
作:つく:k,りました|1433|0.2
量:りょう:o|1434
応:おう:o,じて|1435|1
変:か:k,わります|898|0
汗:あせ:k|1436
かく|1437
川:かわ:k|1438
沿:そ:k,って|1439|1
いく|1152
見:み:k,えて|787|1
噂:うわさ:k|1440
過:す:k,ぎない|1441|3
長:なが:k,年:ねん:o|1442
教:きょう:o,育:いく:o|1443
関:かか:k,わって|1444|1
限:かぎ:k,り|1299
商:しょう:o,品:ひん:o|1445
半:はん:o,額:がく:o|1446
式:しき:o|1447
際:さい:o,して|1448|1
校:こう:o,長:ちょう:o|1449
スピーチ|1450
せねば|24|5.7
のみ|f66
ならず|f76|5
効:こう:o,率:りつ:o|1451
最:さい:o,適:てき:o|1452
下:もと:k|1453
賢:かしこ:k,く|1454
ついた|515|2
失:うしな:k,った|1455|2
高:たか:k,ければ|373|7
デザイン|1456
ともかく|1457
機:き:o,能:のう:o|1458
しも|f55
やらないで|146|3.1
後:こう:o,悔:かい:o|1459
つらい|1460
もとより|1461
スペイン|1462
抜:ぬ:k,き|1463
悪:わる:k,口:ぐち:kr|1464
言:い:k,うべき|189|16
あんな|1465
二:に:o,度:ど:o|1466
行:い:k,くまい|19|19
乗:の:k,ります|434|0
人:ひと:k,目:め:k|1467
かまわず|1468|5
負:ま:k,ける|665
打:う:k,たれる|1469|8
時:とき:k|1470
帰:かえ:k,れる|1471
帰:かえ:k,りたい|263|6
早:はや:k,起:お:k,き|1472
間:ま:k,に,合:あ:k,わなかった|281|3.2
できれば|112|7
付:つ:k,き,合:あ:k,い|1473
同:どう:o,然:ぜん:o|1474
やら|f49
道:どう:o,具:ぐ:o|1475
直:なお:k,しよう|1476
三:さん:o,時:じ:o,間:かん:o|1477
歩:ある:k,いた|420|2
きっかけ|1478
真:しん:o,剣:けん:o|1479
頑:がん:o,張:ば:k,り|148
東:とう:o,大:だい:o|1480
目:もく:o,標:ひょう:o|1481
中:ちゅう:o,心:しん:o|1482
広:ひろ:k,がって|1483|1
年:ねん:o,齢:れい:o|1484
問:と:k,わず|1485|5
愛:あい:o|1486
込:こ:k,めて|1487|1
通:つう:o,じて|1488|1
取:と:k,ります|1489|0
頼:たよ:k,り|1490
収:しゅう:o,入:にゅう:o|1491
減:へ:k,る|1492
一:いっ:os,方:ぽう:or|1493
支:し:o,出:しゅつ:o|1494
増:ふ:k,えて|1410|1
調:ちょう:o,査:さ:o|1495
行:おこな:k,った|1257|2
結:けつ:o,論:ろん:o|1496
守:まも:k,らなければ|733|3.7
以:い:o,上:じょう:o|1497
以:い:o,来:らい:o|1498
会:あ:k,って|243|1
小:しょう:o,説:せつ:o|1499
一:いち:o,日:にち:o|1500
切:き:k,った|1205|2
反:はん:o,面:めん:o|1501
燃:ねん:o,費:ぴ:or|1502
雑:ざっ:os,誌:し:o|1503
若:わか:k,者:もの:k,向:む:k,け|1504
上:じょう:o,陸:りく:o|1505
恐:おそ:k,れ|1506
お,越:こ:k,し|1507
折:おり:k|1508
お,寄:よ:k,り|1509
末:すえ:k|1510
ようやく|1511
まとまった|1512|2
終:お:k,わり|137
次:し:o,第:だい:o|1513
理:り:o,由:ゆう:o|1514
寝:ね:k|1515
不:ふ:o,足:そく:o|1516
気:き:o,味:み:o|1517
限:かぎ:k,り|1518
際:さい:o|1519
悲:かな:k,しげに|212|37.23
笑:わら:k,った|1520|2
起:お:k,こり|1418
得:え:k,る|1370
走:はし:k,り|592
抜:ぬ:k,いた|1521|2
加:くわ:k,えて|1522|1
強:つよ:k,く|620
社:しゃ:o,員:いん:o|1523
早:はや:k,かろう|258
遅:おそ:k,かろう|259
降:ふ:k,ろう|615|43
晴:は:k,れよう|622|43
ジョギング|1524
かたわら|1525
通:かよ:k,って|1526|1
多:おお:k,かれ|1527
少:すく:k,なかれ|1528
悩:なや:k,み|1529
忘:わす:k,れるだ|518|2
困:こま:k,る|235
あれ|16|44
無:ぶ:o,礼:れい:o|1530
直:ちょく:o,接:せつ:o|1531
とにかく|1532
賛:さん:o,成:せい:o,とも|1533
言:い:k,わなかった|189|3.2
せよ|24|44
影:えい:o,響:きょう:o|1534
分:わ:k,からない|1535|3
子:こ:k|1536
怒:おこ:k,る|214
お,礼:れい:o|1537
かたがた|1538
伺:うかが:k,った|1131|2
散:さん:o,歩:ぽ:or,がてら|1539
三:さん:o,十:じゅう:o,キロ|1540
ある|1541
持:も:k,ち,上:あ:k,げた|1542|2
百:ひゃく:o,万:まん:o,円:えん:o|1543
千:せん:o,人:にん:o|1544
集:あつ:k,まった|1545|2
言:い:k,わせれば|189|10.7
家:か:o,族:ぞく:o,ぐるみ|1546
順:じゅん:o,調:ちょう:o|1547
進:すす:k,んで|1548|1
すれ|24
非:ひ:o,難:なん:o|1549
ごとく|f67
純:じゅん:o,粋:すい:o|1550
あるまい|1363|19
やり|146
ことずくめ|1551
謝:しゃ:o,罪:ざい:o|1552
すまない|1553|3
一:いっ:os,分:ぷん:or|1554
たり|f77
とも|f57
無:む:o,駄:だ:o|1555
リーダー|1556
たる|f78
常:つね:k|1557
行:こう:o,動:どう:o|1558
すべき|1559|16
専:せん:o,門:もん:o,家:か:o|1560
すら|f50
愛:あい:o,でなくて|1561|3.1
神:かみ:k|1562
未:み:o,来:らい:o|1563
実:じつ:o,益:えき:o|1564
兼:か:k,ねて|1565|1
作:つく:k,って|1566|1
地:ち:o|1567
いい|176
すべて|1568
素晴:すば:j,らしい|1569
今:こん:o,回:かい:o|1570
合:ごう:o,格:かく:o,者:しゃ:o|1571
半:はん:o,数:すう:o|1572
レベル|1573
初:しょ:o,級:きゅう:o|1574
いった|176|2
いわず|176|5
泥:どろ:k,だらけ|1575
息子:むすこ:j|1576
きたら|1577|2
速:はや:k,さ|1011|15
比:くら:k,べもの|1578
あろう|16|43
なんて|1579
街:まち:k,中:なか:k|1580
きらきら|1581
輝:かがや:k,いて|1582|1
なれば|53|7
大:たい:o,抵:てい:o|1583
相:あい:k,まって|1584|1
ピクニック|1585
大:だい:o,成:せい:o,功:こう:o|1586
水:みず:k,なし|1587
生:い:k,きられない|1588|9.3
なし|1589
できない|112|3
いざ|1590
知:し:k,らず|172|5
物:ぶつ:o,理:り:o|1591
ならで|f69|1
風:ふう:o,景:けい:o|1592
なり|f60
メールなり|1593
一:ひと:k,目:め:k|1594
重:かさ:k,ねて|1595|1
とうとう|1596
戦:せん:o,争:そう:o|1597
時:じ:o|1598
人:ひと:k,々:びと:kr|1599
困:こん:o,難:なん:o|1600
直:ちょく:o,面:めん:o|1601
教:きょう:o,師:し:o|1602
あるまじき|1603|38
言:げん:o,動:どう:o|1604
とった|1263|2
解:と:k,けなかった|1253|3.2
アプリ|1605
とどまらず|1606|5
他:ほか:k|1607
言:げん:o,語:ご:o|1608
サポート|1609
兄:あに:k|1610
ひきかえ|1611
まして|1612
何:なに:k,事:ごと:kr|1613
よらず|134|5
先:さき:k,駆:が:kr,けて|1614|1
公:こう:o,開:かい:o|1615
社:しゃ:o,会:かい:o|1616
ニーズ|1617
即:そく:o,した|1618|2
改:かい:o,革:かく:o|1619
ポリシー|1620
即:そく:o,して|1618|1
重:じゅう:o,要:よう:o|1621
限:かぎ:k,った|1299|2
限:かぎ:k,った|1622|2
限:かぎ:k,る|1299
抜:ぬ:k,いた|1623|2
力:ちから:k|1624
出:で:k,ない|461|3
昼:ちゅう:o,食:しょく:o|1625
抜:ぬ:k,いて|1623|1
働:はたら:k,いた|86|2
ぬいた|1626|2
いかん|1627
許:きょ:o,可:か:o|1628
得:え:k,られる|1370|9
決:き:k,まります|337|0
決:けっ:os,定:てい:o|1629
しなかった|24|3.2
延:えん:o,期:き:o|1630
信:しん:o,じ|706
続:つづ:k,けて|977|1
ごとき|f68
存:そん:o,在:ざい:o|1631
きっと|1632
独:どく:o,断:だん:o|1633
嫌:きら:k,い|1634
手:て:k,前:まえ:k|1635
所:ところ:k|1636
寝:ね:k,られる|941|9
贅:ぜい:or,沢:たく:o|1637
極:きわ:k,み|1638
賞:しょう:o|1639
いただき|1144
光:こう:o,栄:えい:o|1640
至:いた:k,り|1641
走:はし:k,る|592
おろか|1642
歩:ある:k,く|420
ペラペラ|1643
書:か:k,けない|1644|3
さておき|1645
学:がっ:os,期:き:o|1646
学:まな:k,ぶ|1262
多:おお:k,かった|731|2
天:てん:o,候:こう:o|1647
泥:どろ:k,まみれ|1648
歌:か:o,唱:しょう:o,力:りょく:o|1649
さる|1650
ダンス|1651
気:き:o,候:こう:o|1652
地:ち:o,域:いき:o|1653
農:のう:o,業:ぎょう:o|1654
適:てき:o,して|1655|1
誠:せい:o,実:じつ:o,さ|1656
もって|1657|1
信:しん:o,頼:らい:o|1658
されて|24|8.1
怖:こわ:k,さ|226|15
せず|24|5
暗:くら:k,闇:やみ:k|1659
危:き:o,機:き:o|1660
よそ|1661
高:こう:o,級:きゅう:o|1662
退:たい:o,学:がく:o|1663
余:よ:o,儀:ぎ:o|1664
前:ぜん:o,提:てい:o|1665
ビジネス|1666
プラン|1667
作:さく:o,成:せい:o|1668
好:こう:o,天:てん:o|1669
立:た:k,てました|1670|0.2
死:し:o|1671
境:さかい:k|1672
性:せい:o,格:かく:o|1673
一:いっ:os,変:ぺん:or|1674
引:ひ:k,っ,越:こ:k,し|1675
機:き:o|1676
家:か:o,具:ぐ:o|1677
新:あたら:k,しく|503
皮:かわ:k,切:き:k,り|1678
全:ぜん:o,国:こく:o|1679
コンサート|1680
行:おこな:k,う|1257
公:こう:o,演:えん:o|1681
ツアー|1682
始:はじ:k,まった|253|2
驚:おどろ:k,き|1683
禁:きん:o,じ|1684
経:へ:k,て|1685|1
入:い:k,れた|823|2
過:か:o,去:こ:o|1686
踏:ふ:k,まえて|1687|1
新:あら:k,た|1688
やめる|1689
プロ|1690
ボクサー,並:な:k,み|1691
英:えい:o,語:ご:o,力:りょく:o|1692
引:ひ:k,き,受:う:k,けて|1362|1
生:い:k,きて|1588|1
支:ささ:k,えます|1693|0
行:い:k,きがてら|19|39
嫌:きら:k,った|1694|2
無:む:o,理:り:o,やり|1695
飲:の:k,ませられた|585|10.9.2
得:え:k,なかった|1370|3.2
見:み:k,ずじまい|1696|5
帰:き:o,国:こく:o|1697
食:た:k,べず|289|5
働:はたら:k,く|86
させず|24|10.5
おかない|1256|3
壊:こわ:k,した|1698|2
弁:べん:o,償:しょう:o|1699
走:はし:k,れ|1700
終:お:k,え|1086
そば|1701
散:ち:k,らかす|1702
話:はな:k,し|191
最:さい:o,後:ご:o|1703
止:と:k,まらない|575|3
行:い:k,かなかったら|19|3.2
欲:よく:o|1704
言:い:k,ったら|189|2
始:はじ:k,めたら|1021|2
経:た:k,つ|1705
しまいます|511|0
持:も:k,ち|617
つ|f70
持:も:k,たれ|617|8
関:かん:o,係:けい:o|1706
別:わか:k,れて|1707|1
過:す:k,ごす|1386
増:ふ:k,えました|1410|0.2
実:じっ:os,際:さい:o|1708
価:か:o,値:ち:o|1709
理:り:o,解:かい:o|1710
故:こ:o,郷:きょう:o|1711
消:け:k,し|1712
消:け:k,した|1712|2
削:けず:k,って|1713|1
必:かなら:k,ず|1714
勝:か:k,って|663|1
みせる|1715
皆:みな:k|1716
願:ねが:k,って|1717|1
やみません|1718|0.5
笑:わら:k,わせない|1166|10.3
謝:あやま:k,らない|1719|3
全:すべ:k,て|1720
基:き:o,本:ほん:o|1721
的:てき:o,な|1396|23
分:わ:k,かって|1722|1
安:やす:k,く|374
頼:たの:k,まれれば|1723|8.7
手:て:k,伝:つだ:k,わない|48|3
笑:わら:k,い|1724
人:じん:o,生:せい:o|1725
言:い:k,い|189
始:はじ:k,めれば|1021|7
きり|1726
調:しら:k,べ|1727
書:か:k,きました|192|0.2
や|f41
喜:よろこ:k,びよう|1728
話:はな:k,そう|191|43
話:はな:k,すまい|191|19
迷:まよ:k,って|401|1
来:こ:k,よう|50|43
来:く:k,るまい|50|19
動:うご:k,きよう|1729
走:はし:k,ろう|592|43
痛:いた:k,くて|570|1
信:しん:o,じよう|706|43
証:しょう:o,拠:こ:o|1730
解:と:k,きよう|1058|26
言:い:k,われる|189|8
払:はら:k,って|365|1
なくす|311
ロック|1731
なり|f61
寝:ね:k,た|941|2
ボランティア|1732
活:かつ:o,動:どう:o|1733
あたらない|1398|3
ひどくて|1261|1
帰:かえ:k,れない|1471|3
許:ゆる:k,すべからざる|65|16.5
行:こう:o,為:い:o|1734
芝生:しばふ:j|1735
入:はい:k,るべからず|315|16.5
するべく|24|16
日:ひ:k,々:び:kr|1736
難:むずか:k,しく|204
解:と:k,くべく|1058|16
会:かい:o,員:いん:o|1737
毎:まい:o,月:つき:k|1738
会:かい:o,費:ひ:o|1739
払:はら:k,う|365
否:いな:k|1740
やめ|1689
家:いえ:k,出:で:k|1741
始:し:o,末:まつ:o|1742
続:つづ:k,く|1346
解:と:k,ける|1253
思:おも:k,いき|158|40
まさか|1743
若:わか:k,さ|1173|15
ゆえ|1744
悲:かな:k,しみ|1745
バンド|1746
青:せい:o,年:ねん:o|1747
老:ろう:o,人:じん:o|1748
至:いた:k,る|1749
愛:あい:o,されて|1750|8.1
飛:と:k,んで|1287|1
見:み:k,えた|787|2
慣:な:k,れぬ|501|5
とて|f79
起:お:k,こさず|1751|5
すんだ|1553|2
なかろう|150
住:す:k,む|80
謝:あやま:k,る|1719
春:はる:k,休:やす:k,み|1752
無:む:o,料:りょう:o|1753
利:り:o,用:よう:o|1754
天:てん:o,才:さい:o|1755
いえ|176
ど|f71
上手:うま:j,さ|1756|15
いったら|176|2
あり|1603
ありゃ|1757
いったらない|176|2.4
安:やす:k,くて|374|1
きて|1577|1
最:もっと:k,も|1758
行:い:k,く|618
かかる|168
嘘:うそ:k,つき|1759
行:い:k,く|139
荷:に:k,造:づく:k,り|1760
みえて|1761|1
犯:はん:o,人:にん:o|1762
二人:ふたり:j,組:ぐみ:k|1763
みられる|1764|9
勝:か:k,てない|1765|3
みる|1764
諦:あきら:k,めた|976|2
頑:がん:o,張:ば:k,ろう|148|43
追:お:k,いつけない|1766|3
優:ゆう:o,勝:しょう:o|1767
言:い:k,わん|189|24
笑:わら:k,った|1166|2
帰:かえ:k,れ|263|44
態:たい:o,度:ど:o|1768
生:う:k,まれながら|1769|12
優:すぐ:k,れた|1770|2
音:おん:o,感:かん:o|1771
昔:むかし:k,ながら|1772
作:つく:k,り,方:かた:k|810|17
貧:まず:k,しいながら|1773|12
食:た:k,べられなく|289|9.3
おいしく|129
気:き:o,持:も:k,ち|1774
わからなく|185|3
初:しょ:o,心:しん:o,者:しゃ:o,なり|1775
わざわざ|1776
及:およ:k,びません|1777|0.5
堪:た:k,えない|1778|3
鑑:かん:o,賞:しょう:o|1779
堪:た:k,える|1778
厳:きび:k,しい|1780
修:しゅ:o,行:ぎょう:o|1781
耐:た:k,えた|1782|2
話:はな:k,し,合:あ:k,い|1783
合:ごう:o,意:い:o|1784
至:いた:k,った|1749|2
越:こ:k,した|1785|2
喜:よろこ:k,び|1786
想:そう:o,像:ぞう:o|1787
難:かた:k,く|1788
言:い:k,えば|189|7
手:て:k,伝:つだ:k,った|48|2
古:ふる:k,びた|1789|2
壁:かべ:k|1790
かかって|1791|1
大人:おとな:j,びて|1792|1
学:がく:o,者:しゃ:o,ぶった|1793|28.2
偉:えら:k,ぶって|1794|28.1
三:さん:o,年:ねん:o,ぶり|1795
会:あ:k,いました|243|0.2
上:じょう:o,品:ひん:o,ぶる|1796|28
進:すす:k,めよう|1797|43
勝:か:k,たん|663|5
手:しゅ:o,段:だん:o|1798
選:えら:k,ばない|1033|3
泣:な:k,かん|240|24
頼:たの:k,んだ|1723|2
多:た:o,少:しょう:o|1799
遅:おそ:k,くて|259|1
差:さ:o,し,支:つか:k,えない|1800|3
友:ゆう:o,人:じん:o|1801
会:あ:k,った|243|2
極:きわ:k,まりない|1802
極:きわ:k,まる|1803
足:た:k,る|1804
人:じん:o,物:ぶつ:o|1805
日:ひ:k,ごと|1806
春:はる:k,めいて|625|41.1
自:じ:o,分:ぶん:o,なり|1807
考:かんが:k,えて|690|1
きって|1808|1
家:か:o|1809
楽:らく:o|1810
選:えら:k,ぶ|1033
せん|1559|24
恐:おそ:k,れる|1811
おして|1812|1
遅:おそ:k,く|1813
遊:あそ:k,んだ|995|2
二:に:o|1814
三:さん:o|1815
四:よん:k|1816
五:ご:o|1817
六:ろく:o|1818
七:なな:k|1819
八:はち:o|1820
九:きゅう:o|1821
十:じゅう:o|1822
二:に:o,、,三:さん:o|1823
四:よん:k,、,五:ご:o|1824
十:じゅう:o,一:いち:o|1825
十:じゅう:o,五:ご:o|1826
二:に:o,十:じゅう:o|1827
二:に:o,十:じゅう:o,四:よん:k|1828
三:さん:o,十:じゅう:o|1829
四:よん:k,十:じゅう:o,七:なな:k|1830
六:ろく:o,十:じゅう:o,八:はち:o|1831
九:きゅう:o,十:じゅう:o,九:きゅう:o|1832
百:ひゃく:o|1833
二:に:o,十:じゅう:o,七:なな:k|1834
三:さん:o,百:びゃく:or|1835
六:ろっ:os,百:ぴゃく:or|1836
八:はっ:os,百:ぴゃく:or|1837
千:せん:o|1838
三:さん:o,千:ぜん:or|1839
八:はっ:os,千:せん:o|1840
一:いち:o,万:まん:o|1841
十:じゅう:o,万:まん:o|1842
百:ひゃく:o,万:まん:o|1843
千:せん:o,万:まん:o|1844
一:いち:o,億:おく:o|1845
一:いち:o,万:まん:o,二:に:o,千:せん:o,五:ご:o,百:ひゃく:o,円:えん:o|1846
紙:かみ:k|1847
三:さん:o,本:ぼん:or|1848
一:いっ:os,匹:ぴき:kr|1849
四:よっ:k,つ|1850
七:しち:o,人:にん:o|1851
十:じゅう:o,人:にん:o|1852
三:さん:o,枚:まい:o|1853
四:よん:k,枚:まい:o|1854
十:じゅう:o,枚:まい:o|1855
一:いっ:os,本:ぽん:or|1856
二:に:o,本:ほん:o|1857
四:よん:k,本:ほん:o|1858
六:ろっ:os,本:ぽん:or|1859
八:はっ:os,本:ぽん:or|1860
十:じゅっ:os,本:ぽん:or|1861
一:いっ:os,個:こ:o|1862
二:に:o,個:こ:o|1863
三:さん:o,個:こ:o|1864
五:ご:o,個:こ:o|1865
六:ろっ:os,個:こ:o|1866
八:はっ:os,個:こ:o|1867
十:じゅっ:os,個:こ:o|1868
二:に:o,匹:ひき:k|1869
三:さん:o,匹:びき:kr|1870
四:よん:k,匹:ひき:k|1871
六:ろっ:os,匹:ぴき:kr|1872
十:じゅっ:os,匹:ぴき:kr|1873
一:いっ:os,階:かい:o|1874
六:ろっ:os,階:かい:o|1875
八:はち:o,階:かい:o|1876
十:じゅっ:os,階:かい:o|1877
何:なん:k,階:がい:or|1878
三:さん:o,軒:げん:or|1879
一:いっ:os,歳:さい:o|1880
五:ご:o,歳:さい:o|1881
八:はっ:os,歳:さい:o|1882
十:じゅっ:os,歳:さい:o|1883
十:じゅう:o,八:はっ:os,歳:さい:o|1884
二十歳:はたち:j|1885
三:さん:o,十:じゅっ:os,歳:さい:o|1886
一日:ついたち:j|1887
二日:ふつか:j|1888
四:よっ:k,日:か:k|1889
五:いつ:k,日:か:k|1890
六:むい:k,日:か:k|1891
七日:なのか:j|1892
八日:ようか:j|1893
九:ここの:k,日:か:k|1894
十:とお:k,日:か:k|1895
十:じゅう:o,四:よっ:k,日:か:k|1896
二十日:はつか:j|1897
二:に:o,十:じゅう:o,四:よっ:k,日:か:k|1898
二:に:o,十:じゅう:o,二:に:o,日:にち:o|1899
火:か:o,曜:よう:o,日:び:kr|1900
木:もく:o,曜:よう:o,日:び:kr|1901
一:いち:o,月:がつ:o|1902
二:に:o,月:がつ:o|1903
三:さん:o,月:がつ:o|1904
四:し:o,月:がつ:o|1905
八:はち:o,月:がつ:o|1906
九:く:o,月:がつ:o|1907
十:じゅう:o,月:がつ:o|1908
十:じゅう:o,一:いち:o,月:がつ:o|1909
十:じゅう:o,二:に:o,月:がつ:o|1910
一:いち:o,時:じ:o|1911
四:よ:k,時:じ:o|1912
三:さん:o,時:じ:o,半:はん:o|1913
午:ご:o,前:ぜん:o|1914
二:に:o,分:ふん:o|1915
三:さん:o,分:ぷん:or|1916
二:に:o,時:じ:o,間:かん:o,半:はん:o|1917
五:ご:o,月:がつ:o,三:みっ:k,日:か:k|1918
二:に:o,千:せん:o,一:いち:o,年:ねん:o|1919
生:う:k,まれました|1769|0.2
十:じゅう:o,月:がつ:o,二十日:はつか:j|1920
百:ひゃく:o,円:えん:o|1921
五:ご:o,百:ひゃく:o,円:えん:o|1922
三:さん:o,千:ぜん:or,八:はっ:os,百:ぴゃく:or,円:えん:o|1923
一:いち:o,万:まん:o,円:えん:o|1924
一:いち:o,番:ばん:o,目:め:k|1925
二:に:o,番:ばん:o,目:め:k|1926
三:さん:o,番:ばん:o,目:め:k|1927
一:ひと:k,つ,目:め:k|1928
二:ふた:k,つ,目:め:k|1929
三:みっ:k,つ,目:め:k|1930
二:に:o,月:がつ:o,十:じゅう:o,四:よっ:k,日:か:k|1931
会:あ:k,います|243|0
わかります|185|0
象:ぞう:o|1932
鼻:はな:k|1933
白:しろ:k,い|1934
青:あお:k,い|1935
日本:にほん:j,人:じん:o|1936
見:み:k,ます|173|0
書:か:k,きます|192|0
歩:ある:k,きます|420|0
十:じゅう:o,一:いち:o,時:じ:o|1937
寝:ね:k,ます|319|0
箸:はし:k|1938
遊:あそ:k,びます|995|0
話:はな:k,しました|191|0.2
さんじゃない|548|23.4
何:なに:k|1939
建:たて:k,物:もの:k|1940
全:ぜん:o,然:ぜん:o|1941
高:たか:k,かった|373|2
楽:たの:k,しく|205
暑:あつ:k,かった|610|2
目:め:k|1942
低:ひく:k,い|1943
軽:かる:k,い|1944
暗:くら:k,い|1076
箱:はこ:k|1945
新:あたら:k,しくて|503|1
黒:くろ:k,い|868
緑:みどり:k|1946
黄:き:k,色:いろ:k,い|1947
茶:ちゃ:o,色:いろ:k,い|1948
何:なに:k,色:いろ:k|1949
丸:まる:k,い|1950
四:し:o,角:かく:o,い|1951
太:ふと:k,い|1952
細:ほそ:k,い|1953
百:ひゃく:o,メートル|1954
五:ご:o,キロ|1955
身:しん:o,長:ちょう:o|1956
百:ひゃく:o,七:なな:k,十:じゅう:o,センチ|1957
百:ひゃく:o,六:ろく:o,十:じゅう:o,五:ご:o,センチ|1958
お,兄さん:にいさん:j|1959
お,姉さん:ねえさん:j|1960
警:けい:o,察:さつ:o,官:かん:o|1961
店:てん:o,員:いん:o|1962
なりたい|53|6
中:ちゅう:o,国:ごく:or|1963
韓:かん:o,国:こく:o|1964
イギリス|1965
お,国:くに:k|1966
韓:かん:o,国:こく:o,人:じん:o|1967
何:なに:k,語:ご:o|1968
小:しょう:o,学:がっ:os,校:こう:o|1969
中:ちゅう:o,学:がっ:os,校:こう:o|1970
高:こう:o,校:こう:o|1971
椅:い:o,子:す:o|1972
本:ほん:o,棚:だな:k|1973
ベッド|1974
明:あか:k,るくて|745|1
書:か:k,く|192
来:き:k,ません|50|0.5
読:よ:k,みません|196|0.5
使:つか:k,う|163
待:ま:k,つ|141
帰:かえ:k,りました|263|0.2
着:き:k,ます|725|0
泳:およ:k,いで|652|1
触:さわ:k,って|608|1
走:はし:k,っちゃ|592|1
走:はし:k,ります|592|0
浴:あ:k,びて|287|1
五:ご:o,時:じ:o,半:はん:o|1975
寝:ね:k,ます|941|0
まず|1976
運:うん:o,転:てん:o|1977
飲:の:k,める|370
行:い:k,ける|671
来:こ:k,られる|50|9
読:よ:k,めません|1116|0.5
来:こ:k,られます|50|9.0
下手:へた:j|1978
飲:の:k,みたい|585|6
働:はたら:k,きたくない|86|6.4
寝:ね:k,たかった|941|6.2
ほしがって|1034|30.1
辞:や:k,める|1371
N|1979
4:よん:n|1980
受:う:k,ける|545
開:あ:k,けます|305|0
急:いそ:k,ぎましょう|280|0.43
眠:ねむ:k,れます|321|0
広:ひろ:k,くて|729|1
よくて|17|1
休:やす:k,みました|500|0.2
小:ちい:k,さくて|379|1
住:じゅう:o,所:しょ:o|1981
治:なお:k,らなかった|954|3.2
月:つき:k|1982
たまに|1983
二:に:o,回:かい:o|1984
一:いっ:os,か,月:げつ:o|1985
一:いっ:os,回:かい:o|1986
五:ご:o,回:かい:o|1987
したり|24|14
二:に:o,年:ねん:o|1988
行:い:k,った|1989|2
タメ,口:ぐち:kr|1990
書:か:k,かない|192|3
話:はな:k,さない|191|3
買:か:k,わない|473|3
食:た:k,べてる|289|13
飲:の:k,まなければ|585|3.7
起:お:k,きなければ|266|3.7
見:み:k,せなければ|425|3.7
帰:かえ:k,らなければ|263|3.7
出:だ:k,さなければ|241|3.7
守:まも:k,らなくて|733|3.1
食:た:k,べなくて|289|3.1
寝:ね:k,なくちゃ|941|3.1
終:お:k,わらせなくて|137|10.3.1
帰:かえ:k,らなくちゃ|263|3.1
来:こ:k,なくて|50|3.1
起:お:k,きなくて|266|3.1
払:はら:k,わなくて|365|3.1
働:はたら:k,かなくて|86|3.1
脱:ぬ:k,がなくて|313|3.1
使:つか:k,わせて|163|10.1
歌:うた:k,って|1059|1
使:つか:k,わない|163|3
面:おも:k,白:しろ:k,かった|1991|2
物:もの:k|1992
立:た:k,って|1993|1
撮:と:k,った|470|2
歩:ある:k,きながら|420|12
働:はたら:k,きながら|86|12
飲:の:k,みながら|585|12
しながら|24|12
笑:わら:k,いながら|1520|12
話:はな:k,した|191|2
食:しょく:o,事:じ:o|1994
咲:さ:k,きます|628|0
足:た:k,す|1995
開:あ:k,ける|305
安:やす:k,かったら|374|2
あったら|16|2
飲:の:k,めます|370|0
晴:は:k,れたら|622|2
話:はな:k,せば|191|7
行:い:k,けます|671|0
買:か:k,いません|473|0.5
つきます|515|0
着:き:k,物:もの:k|1996
着:き:k,た|725|2
何:なん:k,度:ど:o|1997
乗:の:k,った|434|2
通:つう:o,訳:やく:o|1998
長:なが:k,く|722
見:み:k,なく|173|3
歩:ある:k,ける|1999
ひらがな|2000
日:にっ:os,記:き:o|2001
売:う:k,る|2002
転:てん:o,勤:きん:o|2003
出:だ:k,す|241
みたら|360|2
食:た:k,べちゃった|289|18.2
しまいましょう|511|0.43
花:か:o,瓶:びん:o|2004
割:わ:k,って|2005|1
飲:の:k,んじゃった|585|18.2
コップ|2006
冷:ひ:k,やして|2007|1
おきました|1156|0.2
おきましょう|1156|0.43
おいて|1156|1
おいた|1156|2
買:か:k,っとく|473|25
あげます|328|0
あげました|1149|0.2
あげる|1149
やります|146|0
もらった|756|2
チョコ|2008
よさ|17
なさ|150
楽:たの:k,し|205
よる|134
ためて|2009|1
借:か:k,りた|680|2
ひかない|573|3
遅:おく:k,れない|59|3
復:ふく:o,習:しゅう:o|2010
ひいちゃった|573|18.2
あげよう|1149|43
重:おも:k,そう|2011
助:たす:k,かる|47
飲:の:k,もう|585|43
しよう|2012
寝:ね:k,よう|941|43
食:た:k,べましょう|289|0.43
開:あ:k,けましょう|305|0.43
休:やす:k,みましょう|500|0.43
休:やす:k,もう|500|43
やろう|146|43
お,昼:ひる:k|2013
探:さが:k,そう|377|43
出:で:k,かけよう|647|43
冬:ふゆ:k,休:やす:k,み|2014
恐:おそ:k,れ,入:い:k,ります|2015|0
お,書:か:k,き|2016
よろしければ|928|7
いただける|905
寝:ね:k,れば|319|7
触:さわ:k,る|608
立:たち:k,入:いり:k|2017
禁:きん:o,止:し:o|2018
撮:さつ:o,影:えい:o|2019
近:ちか:k,づかないで|2020|3.1
止:と:k,まれ|575|44
凍:こお:k,って|2021|1
治:なお:k,りません|954|0.5
しっかり|2022
急:いそ:k,ぐ|280
待:ま:k,てません|2023|0.5
かなり|2024
ずっと|2025
なかなか|2026
一:いち:o,日:にち:o,おき|2027
登:のぼ:k,りたい|654|6
行:い:k,きたかった|19|6.2
なくて|150|1
行:い:k,けなかった|671|3.2
いよう|97|43
聞:き:k,いたり|318|14
着:つ:k,いて|275|1
不:ふ:o,安:あん:o|2028
泳:およ:k,ぎました|652|0.2
嬉:うれ:k,しかった|113|2
昔:むかし:k|2029
映:えい:o,画:が:o,館:かん:o|2030
道:みち:k|2031
案:あん:o,内:ない:o|2032
田舎:いなか:j|2033
空:くう:o,気:き:o|2034
お,時:じ:o,間:かん:o|2035
実:じつ:o|2036
働:はたら:k,かなければ|86|3.7
ならなくて|53|3.1
わかって|185|1
眠:ねむ:k,れない|321|3
見:み:k,ない|173|3
読:よ:k,まれる|196|8
書:か:k,かれる|192|8
される|24|8
読:よ:k,まれて|196|8.1
寺:てら:k|2037
千:せん:o,年:ねん:o|2038
建:た:k,てられました|2039|9.0.2
寝:ね:k|319
降:ふ:k,られました|615|8.0.2
踏:ふ:k,まれました|2040|8.0.2
食:た:k,べられた|289|9.2
夜:よ:k,中:なか:k|2041
泣:な:k,かれて|240|8.1
眠:ねむ:k,れなかった|321|3.2
寝:ね:k,られて|941|9.1
困:こま:k,りました|235|0.2
食:た:k,べさせる|289|11
書:か:k,かせる|192|10
行:い:k,かせる|19|10
させる|24|10
遊:あそ:k,ばせました|995|10.0.2
払:はら:k,わせて|365|10.1
食:た:k,べさせられる|289|11.9
飲:の:k,まされる|2042|8
書:か:k,かされる|2043|8
食:た:k,べさせられた|289|11.9.2
させられて|24|10.9.1
歌:うた:k,わされました|2044|8.0.2
習:なら:k,わされました|2045|8.0.2
開:あ:k,く|395
つけます|32|0
始:はじ:k,めます|1021|0
閉:し:k,めました|307|0.2
閉:し:k,まりました|2046|0.2
消:け:k,す|303
消:き:k,える|2047
壊:こわ:k,す|1698
壊:こわ:k,れる|463
決:き:k,める|707
決:き:k,まる|337
置:お:k,いて|2048|1
いらっしゃる|18
召:め:k,し,上:あ:k,がる|1124
おっしゃる|1132|42
なさる|5
くださる|43
お,読:よ:k,み|2049
参:まい:k,る|877
いただく|1144
申:もう:k,す|549
いたす|54
伺:うかが:k,う|1131
お,荷:に:k,物:もつ:o|2050
本:ほん:o,日:じつ:o|2051
明日:あす:j|2052
お,手:て:k,洗:あら:k,い|2053
召:め:k,し,上:あ:k,がります|1124|0
知:し:k,ってる|172|13
ご,存:ぞん:o,じ|2054
存:ぞん:o,じません|2055|0.5
伺:うかが:k,って|2056|1
走:はし:k,った|592|2
思:おも:k,い,出:だ:k,します|1407|0
宝:たから:k,くじ|2057
当:あ:k,たったら|2058|2
手:て:k,伝:つだ:k,います|48|0
難:むずか:k,しくて|204|1
起:お:k,きた|266|2
待:ま:k,ちました|141|0.2
口:くち:k|2059
来:く:k,る|896
貸:か:k,す|538
耳:みみ:k|2060
借:か:k,りたい|680|6
合:あ:k,う|966
落:お:k,ちる|522
言:い:k,わない|189|3
うける|2061
だるい|2062
うざい|2063
微:び:o,妙:みょう:o|2064
了:りょう:o,解:かい:o|2065
行:い:k,き,先:さき:k|2066
小:ちい:k,さな|2067
おばあ|2068
返:かえ:k,さなくて|540|3.1
言:い:k,われて|189|8.1
残:のこ:k,った|2069|2
なく|646
優:やさ:k,しさ|975|15
各:かく:o,位:い:o|2070
誠:まこと:k|2071
勝:かっ:ks,手:て:k|2072
休:やす:k,ませて|500|10.1
いただきます|1153|0
先:せん:o,日:じつ:o|2073
ご,相:そう:o,談:だん:o|2074
始:はじ:k,める|1021
詳:くわ:k,しい|2075
決:き:k,まり|337
ご,不:ふ:o,明:めい:o|2076
ございましたら|1|0.2
お,気:き:o,軽:がる:kr|2077
お,問:と:k,い,合:あ:k,わせ|2078
決:き:k,まりましたら|337|0.2
開:かい:o,始:し:o|2079
増:ぞう:o,加:か:o|2080
使:し:o,用:よう:o|2081
調:しら:k,べる|211
与:あた:k,える|2082
役:やく:o,割:わり:k|2083
果:は:k,たす|2084
残:のこ:k,って|2069|1
政:せい:o,治:じ:o|2085
可:か:o,能:のう:o,性:せい:o|2086
国:こく:o,際:さい:o|2087
不:ふ:o,可:か:o,能:のう:o|2088
再:さい:o,利:り:o,用:よう:o|2089
未:み:o,完:かん:o,成:せい:o|2090
守:まも:k,る|2091
個:こ:o,人:じん:o|2092
大:おお:k,勢:ぜい:o|2093
歌:か:o,手:しゅ:o|2094
同:どう:o,時:じ:o|2095
責:せき:o,任:にん:o|2096
知:し:k,る|172
考:かんが:k,える|690
もらって|756|1
首:しゅ:o,相:しょう:o|2097
訪:ほう:o,米:べい:o|2098
けが,人:にん:o|2099
原:げん:o,因:いん:o|2100
わかって|2101|1
値:ね:k,上:あ:k,げ|2102
見:み:k,られて|173|9.1
注:ちゅう:o,意:い:o|2103
呼:よ:k,びかけて|2104|1
被:ひ:o,害:がい:o|2105
逮:たい:o,捕:ほ:o|2106
市:し:o,内:ない:o|2107
開:かい:o,館:かん:o|2108
近:きん:o,年:ねん:o|2109
働:はたら:k,き,方:かた:k|2110
大:おお:k,きく|380
変:か:k,わって|898|1
在:ざい:o,宅:たく:o|2111
勤:きん:o,務:む:o|2112
例:たと:k,えば|2113
同:どう:o,僚:りょう:o|2114
機:き:o,会:かい:o|2115
組:く:k,み,合:あ:k,わせる|2116
今:こん:o,後:ご:o|2117
期:き:o,待:たい:o|2118
筆:ひっ:os,者:しゃ:o|2119
主:しゅ:o,張:ちょう:o|2120
都:と:o,会:かい:o|2121
少:すく:k,ない|2122
人:じん:o,工:こう:o|2123
知:ち:o,能:のう:o|2124
人:にん:o,間:げん:or|2125
減:げん:o,少:しょう:o|2126
挙:あ:k,げられる|2127|9
費:ひ:o,用:よう:o|2128
半:はん:o,分:ぶん:o|2129
データ|2130
判:はん:o,断:だん:o|2131
進:しん:o,歩:ぽ:or|2132
伴:ともな:k,い|2133
変:か:k,わった|898|2
仮:か:o,説:せつ:o|2134
傾:けい:o,向:こう:o|2135
割:わり:k,合:あい:k|2136
限:かぎ:k,りません|1299|0.5
一:いち:o,概:がい:o|2137
言:い:k,えません|2138|0.5
見:み:k,方:かた:k|2139
言:い:k,えます|2138|0
案:あん:o|2140
第:だい:o,一:いち:o|2141
おっしゃる|1125
根:こん:o,拠:きょ:o|2142
事:じ:o,実:じつ:o|2143
異:こと:k,なります|2144|0
仮:かり:k|2145
変:か:k,わりません|898|0.5
反:はん:o,論:ろん:o|2146
覚:おぼ:k,えやすく|209|21
突:とつ:o,然:ぜん:o|2147
消:き:k,えた|2047|2
ザーザー|2148
心:しん:o,臓:ぞう:o|2149
ドキドキ|2150
飛:と:k,び,出:だ:k,して|2151|1
結:けっ:os,局:きょく:o|2152
見:み:k,つからなかった|483|3.2
振:ふ:k,り,向:む:k,く|2153
えっと|2154
まあ|2155
へえ|2156
えっ|2157
お,話:はな:k,し|2158
こう|2159
おっしゃって|1125|1
話:はなし:k|2160
戻:もど:k,します|2161|0
ただ,今:いま:k|2162
後:のち:k,ほど|2163
お,戻:もど:k,り|2164
なりましたら|53|0.2
いただけます|2165|0
いたしました|54|0.2
対:たい:o,応:おう:o|2166
ご,検:けん:o,討:とう:o|2167
お,送:おく:k,り|2168
知:し:k,り,合:あ:k,った|2169|2
よかったら|17|2
合:あ:k,います|966|0
敬:けい:o,語:ご:o|2170
なくて|646|1
出:で:k,た|461|2
左:さ:o,右:ゆう:o|2171
そのまま|2172
つかなくて|515|3.1
笑:わら:k,っちゃいます|1166|18.0
泊:と:k,まりました|2173|0.2
どおり|1248
最:さい:o,初:しょ:o|2174
つなぐ|2175
知:し:k,りたい|2176|6
言:こと:k,葉:ば:kr|2177
使:つか:k,えば|163|7
恐:おそ:k,れず|1811|5
終:お:k,わり|2178
始:はじ:k,まり|2179
一:いっ:os,歩:ぽ:or|2180
話:はな:k,したい|191|6
八:はち:o,時:じ:o,半:はん:o|2181
洗:あら:k,う|2182
着:つ:k,く|2183
モモ|2184
昼:ひる:k|2185
眠:ねむ:k,い|2186
千:せん:o,五:ご:o,百:ひゃく:o,円:えん:o|2187
全:ぜん:o,部:ぶ:o,で|2188
喫:きっ:os,茶:さ:o,店:てん:o|2189
喫:きっ:os,茶:さ:o,店:てん:o|2190
辛:から:k,かった|349|2
一:いっ:os,緒:しょ:o,に|2191
辛:から:k,い|2192
十:じゅう:o,時:じ:o,五:ご:o,分:ふん:o|2193
お,昼:ひる:k,ご,飯:はん:o|2194
七:なな:k,歳:さい:o|2195
住:す:k,む|2196
青:あお:k,くて|1935|1
聞:き:k,きました|178|0.2
忘:わす:k,れる|2197
山:やま:k,本:もと:k|2198
五:いつ:k,つ|2199
優:やさ:k,しい|2200
多:おお:k,くて|731|1
頼:たの:k,みました|1107|0.2
熱:あつ:k,くて|352|1
うるさかった|1013|2
頼:たの:k,む|2201
熱:あつ:k,い|2202
うるさい|2203
先:せん:o,月:げつ:o|2204
アパート|2205
広:ひろ:k,かった|729|2
遠:とお:k,くて|419|1
不:ふ:o,便:べん:o|2206
ごみ|2207
行:い:k,こう|618|43
引:ひ:k,っ,越:こ:k,す|2208
不:ふ:o,便:べん:o|2209
お,礼:れい:o|2210
暮:く:k,らし|2211
始:はじ:k,めて|1021|1
初:はじ:k,め|2212
焼:や:k,けません|2213|0.5
聞:き:k,きながら|178|12
入:い:k,れ|823
すぎて|351|1
種:しゅ:o,類:るい:o|2214
作:つく:k,れます|1201|0
肉:にく:o,じゃが|2215
お,店:みせ:k|2216
暮:く:k,らす|2217
種:しゅ:o,類:るい:o|2218
味:あじ:k|2219
乗:の:k,りました|434|0.2
一:いち:o,時:じ:o,間:かん:o,後:ご:o|2220
思:おも:k,いました|158|0.2
聞:き:k,く|178
これ|2221
神戸:こうべ:j|2222
せっかく|2223
変:へん:o|2224
反:はん:o,対:たい:o|2225
せっかく|2226
お,知:し:k,らせ|2227
入:いり:k,口:ぐち:kr|2228
CD|2229
入:い:k,れないで|823|3.1
いつも|2230
開:あ:k,きます|395|0
お,知:し:k,らせ|2231
本:ほん:o,棚:だな:k|2232
返:かえ:k,す|2233
祖:そ:o,父:ふ:o|2234
ころ|908
四:よん:k,十:じゅう:o,年:ねん:o|2235
使:つか:k,われた|163|8.2
動:うご:k,いて|874|1
時計:とけい:j,屋:や:k|2236
行:い:k,ったら|618|2
あげたい|328|6
祖:そ:o,父:ふ:o|2237
動:うご:k,く|2238
直:なお:k,す|2239
あさって|2240
寝:ね:k,ないで|941|3.1
覚:おぼ:k,えた|2241|2
残:のこ:k,りやすく|2069|21
覚:おぼ:k,える|2242
残:のこ:k,る|2243
復:ふく:o,習:しゅう:o|2244
困:こま:k,って|2245|1
過:す:k,ぎて|1441|1
聞:き:k,こえます|554|0
謝:あやま:k,りました|1719|0.2
困:こま:k,る|2246
泣:な:k,く|2247
謝:あやま:k,る|2248
なるべく|2249
道:みち:k|2250
迷:まよ:k,う|401
見:み:k,つけた|2251|2
陶:とう:o,器:き:o|2252
主:しゅ:o,人:じん:o|2253
出:だ:k,しながら|241|12
会:あ:k,えなかった|44|3.2
便:べん:o,利:り:o,さ|2254
引:ひ:k,き,換:か:k,え|2255
失:うしな:k,って|1455|1
迷:まよ:k,う|2256
陶:とう:o,器:き:o|2257
引:ひ:k,き,換:か:k,えに|2258
規:き:o,則:そく:o|2259
変:か:k,わり|898
働:はたら:k,ける|2260
通:つう:o,勤:きん:o|2261
なくなった|2262|2
分:ぶん:o|2263
過:す:k,ごせる|2264
区:く:o,別:べつ:o|2265
つかなく|515|3
なり|53
しまう|511
会:かい:o,話:わ:o|2266
減:へ:k,った|1492|2
たった|2267
十:じゅう:o,五:ご:o,分:ふん:o|2268
切:き:k,り,替:か:k,える|2269
役:やく:o,立:だ:k,って|2270|1
通:つう:o,勤:きん:o|2271
区:く:o,別:べつ:o|2272
切:き:k,り,替:か:k,える|2273
祖:そ:o,母:ぼ:o|2274
村:むら:k|2275
台:だい:o|2276
並:なら:k,べて|2277|1
あり|1150
客:きゃく:o|2278
払:はら:k,わない|365|3
足:た:k,りなかった|1331|3.2
信:しん:o,じる|2279
支:ささ:k,えて|1693|1
並:なら:k,べる|2280
それどころか|2281
支:ささ:k,える|2282
田:た:k,村:むら:k|2283
わかりました|2101|0.2
三:さん:o,ページ,目:め:k|2284
金:きん:o,額:がく:o|2285
数:すう:o,字:じ:o|2286
おりました|484|0.2
足:た:k,りず|1331|5
おか|1256
けして|2287
付:つ:k,けて|2288|1
お,手:て:k,数:すう:o|2289
前:まえ:k|2290
捨:す:k,てて|1020|1
送:おく:k,る|488
資:し:o,料:りょう:o|2291
金:きん:o,額:がく:o|2292
確:かく:o,認:にん:o|2293
四:よん:k,十:じゅう:o,歳:さい:o|2294
上:じょう:o,達:たつ:o|2295
何:なん:k,週:しゅう:o,間:かん:o|2296
やっと|2297
弾:ひ:k,ける|642
間:ま:k,違:ちが:k,えた|927|2
考:かんが:k,えられる|690|9
ノート|2298
短:みじか:k,くて|2299|1
十:じゅっ:os,分:ぷん:or,間:かん:o|2300
上:じょう:o,達:たつ:o|2301
失:しっ:os,敗:ぱい:or|2302
続:つづ:k,ける|2303
飲:の:k,み,会:かい:o|2304
帰:かえ:k,れば|263|7
仕:し:o,方:かた:k,なく|2305
始:し:o,発:はつ:o|2306
居:い:k,眠:ねむ:k,り|2307
動:うご:k,かして|2308|1
かけた|309|2
顔:かお:k|2309
始:し:o,発:はつ:o|2310
居:い:k,眠:ねむ:k,り|2311
家:か:o,電:でん:o|2312
増:ふ:k,えた|1410|2
感:かん:o,じる|2313
減:へ:k,って|1492|1
大:おお:k,幅:はば:k|2314
短:みじか:k,く|635
余:あま:k,った|2315|2
空:あ:k,く|442
つい|2316
罪:ざい:o,悪:あく:o|2317
感:かん:o|2318
覚:おぼ:k,える|2319
少:すく:k,なく|2122
ぼんやり|2320
脳:のう:o|2321
情:じょう:o,報:ほう:o|2322
整:せい:o,理:り:o|2323
怠:なま:k,ける|2324
進:すす:k,む|1548
家:か:o,電:でん:o|2325
罪:ざい:o,悪:あく:o,感:かん:o|2326
怠:なま:k,ける|2327
商:しょう:o,店:てん:o,街:がい:o|2328
今:こん:o,月:げつ:o|2329
閉:し:k,める|307
創:そう:o,業:ぎょう:o|2330
六:ろく:o,十:じゅう:o,年:ねん:o|2331
三:さん:o,代:だい:o|2332
つれ|1408
店:てん:o,主:しゅ:o|2333
時:じ:o,代:だい:o|2334
流:なが:k,れ|2335
語:かた:k,った|2336|2
閉:へい:o,店:てん:o|2337
知:し:k,った|2176|2
住:じゅう:o,民:みん:o|2338
惜:お:k,しむ|2339
相:あい:k,次:つ:k,いで|2340|1
何:なん:k,年:ねん:o|2341
いなかった|68|3.2
なくなる|2262
初:はじ:k,めて|2342
気:き:o,づく|2343
商:しょう:o,店:てん:o,街:がい:o|2344
惜:お:k,しむ|2345
相:あい:k,次:つ:k,ぐ|2346
求:もと:k,められて|2347|9.1
黙:だま:k,って|2348|1
場:ば:k|2349
空:くう:o,気:き:o|2350
壊:こわ:k,したくない|2351|6.4
自:じ:o,身:しん:o|2352
言:い:k,えず|2138|5
上:じょう:o,司:し:o|2353
配:くば:k,り|1180
書:か:k,かせて|192|10.1
読:よ:k,み,上:あ:k,げる|2354
立:たち:k,場:ば:k|2355
発:はつ:o,言:げん:o|2356
採:さい:o,用:よう:o|2357
珍:めずら:k,しく|2358
言:い:k,える|2138
仕:し:o,組:く:k,み|2359
黙:だま:k,る|2360
後:こう:o,悔:かい:o|2361
仕:し:o,組:く:k,み|2362
食:しょく:o,卓:たく:o|2363
並:なら:k,ぶ|2364
食:しょく:o,材:ざい:o|2365
運:はこ:k,ばれて|1154|8.1
輸:ゆ:o,送:そう:o|2366
大:たい:o,量:りょう:o|2367
燃:ねん:o,料:りょう:o|2368
使:つか:k,われ|163|8
負:ふ:o,担:たん:o|2369
作:つく:k,られた|810|8.2
動:うご:k,き|2370
広:ひろ:k,がりつつ|1483|27
近:ちか:k,ければ|854|7
温:おん:o,室:しつ:o|2371
育:そだ:k,てれば|2372|7
かえって|2373
エネルギー|2374
距:きょ:o,離:り:o|2375
季:き:o,節:せつ:o|2376
育:そだ:k,て,方:かた:k|2372|17
向:む:k,ける|2377
何:なに:k,気:げ:or|2378
背:はい:o,景:けい:o|2379
温:おん:o,室:しつ:o|2380
発:はっ:os,した|2381|2
瞬:しゅん:o,間:かん:o|2382
話:はな:k,し,手:て:k|2383
離:はな:k,れる|2384
いかに|2385
慎:しん:o,重:ちょう:o|2386
選:えら:k,んだ|1033|2
受:う:k,け,手:て:k|2387
解:かい:o,釈:しゃく:o|2388
支:し:o,配:はい:o|2389
励:はげ:k,ます|2390
一:ひと:k,言:こと:k|2391
追:お:k,い,詰:つ:k,める|2392
沈:ちん:o,黙:もく:o|2393
最:さい:o,善:ぜん:o|2394
毛:もう:o,頭:とう:o|2395
誤:ご:o,解:かい:o|2396
語:かた:k,らなければ|2336|3.7
深:ふか:k,まりよう|2397|26
求:もと:k,められる|2347|9
伝:つた:k,わらなかった|2398|3.2
言:い:k,い,直:なお:k,す|2399
根:こん:o,気:き:o|2400
対:たい:o,話:わ:o|2401
ずれ|2402
埋:う:k,め|2403
営:いとな:k,み|2404
解:かい:o,釈:しゃく:o|2405
毛:もう:o,頭:とう:o,ない|2406
営:いとな:k,み|2407
生:せい:o,産:さん:o|2408
時:じ:o,代:だい:o|2409
手:て:k,仕:し:o,事:ごと:kr|2410
品:しな:k|2411
しばしば|2412
割:わり:k,高:だか:k|2413
敬:けい:o,遠:えん:o|2414
基:き:o,準:じゅん:o|2415
勝:しょう:o,負:ぶ:or|2416
否:いな:k,めない|2417|3
職:しょく:o,人:にん:o|2418
費:つい:k,やした|2419|2
歳:さい:o,月:げつ:o|2420
思:おも:k,えば|158|7
むしろ|2421
控:ひか:k,えめ|2422
使:つか:k,い,込:こ:k,む|2423
味:あじ:k,わい|2424
増:ま:k,す|2425
魅:み:o,力:りょく:o|2426
壊:こわ:k,れたら|463|2
捨:す:k,てる|1020
直:なお:k,しながら|550|12
使:つか:k,い|163
付:つ:k,き,合:あ:k,い,方:かた:k|2427|17
久:ひさ:k,しい|2428
茶:ちゃ:o,碗:わん:o|2429
問:と:k,いかけて|2430|1
豊:ゆた:k,かさ|2431
所:しょ:o,有:ゆう:o|2432
数:かず:k|2433
測:はか:k,れる|2434
割:わり:k,高:だか:k|2435
敬:けい:o,遠:えん:o|2436
歳:さい:o,月:げつ:o|2437
忘:わす:k,れる|518
とかく|2438
欠:けっ:os,点:てん:o|2439
見:み:k,なされがち|2440|8
苦:くる:k,しむ|2441
記:き:o,憶:おく:o|2442
取:しゅ:o,捨:しゃ:o|2443
選:せん:o,択:たく:o|2444
なす|2445
繰:く:k,り,返:かえ:k,し|2446
残:のこ:k,り|2069
使:つか:k,われない|163|8.3
薄:うす:k,れて|2447|1
裏:うら:k|2448
返:かえ:k,せば|540|7
残:のこ:k,したい|2449|6
意:い:o,識:しき:o|2450
前:ぜん:o,夜:や:o|2451
詰:つ:k,め,込:こ:k,んだ|2452|2
知:ち:o,識:しき:o|2453
跡:あと:k,形:かた:k|2454
無:む:o,理:り:o,からぬ|2455
忘:ぼう:o,却:きゃく:o|2456
嘆:なげ:k,く|2457
選:えら:k,びたい|1033|6
取:しゅ:o,捨:しゃ:o,選:せん:o,択:たく:o|2458
詰:つ:k,め,込:こ:k,む|2459
忘:ぼう:o,却:きゃく:o|2460
喧:けん:o,騒:そう:o|2461
慣:な:k,れ|501
きった|1808|2
耳:みみ:k|2462
静:しず:k,けさ|2463
不:ふ:o,気:き:o,味:み:o|2464
響:ひび:k,く|2465
停:てい:o,電:でん:o|2466
見:み:k,舞:ま:k,われた|2467|8.2
街:まち:k|2468
一:いっ:os,切:さい:o|2469
音:おん:o|2470
唸:うな:k,り|2471
失:うしな:k,われて|1455|8.1
気:き:o,づかされた|2472|8.2
やがて|2473
鳴:な:k,く|2474
奥:おく:k|2475
浮:う:k,かび,上:あ:k,がって|2476|1
普:ふ:o,段:だん:o|2477
鳴:な:k,いて|2474|1
聞:き:k,こえて|554|1
動:うご:k,き|2478
しばらく|2479
明:あ:k,かり|2480
つける|32
なれず|1176|5
喧:けん:o,騒:そう:o|2481
停:てい:o,電:でん:o|2482
暗:くら:k,闇:やみ:k|2483
調:ちょう:o,子:し:o|2484
感:かん:o,じ|2485
お,見:み:k,事:ごと:kr|2486
乗:の:k,ってる|434|13
絶:ぜっ:os,好:こう:o,調:ちょう:o|2487
燃:も:k,えてる|2488|13
最:さい:o,高:こう:o|2489
無:む:o,敵:てき:o|2490
伝:でん:o,説:せつ:o|2491
頑:がん:o,張:ば:k,れ|148|44
新:しん:o,記:き:o,録:ろく:o|2492
惜:お:k,しい|2493
ドンマイ|2494
完:かん:o,璧:ぺき:or|2495
満:まん:o,点:てん:o|2496
達:たっ:os,成:せい:o|2497
続:つづ:k,いてる|1346|13
えらい|2498
おにぎり|2499
すし|2500
ラーメン|2501
だんご|2502
お,弁:べん:o,当:とう:o|2503
せんべい|2504
えびフライ|2505
カレーライス|2506
食:しょく:o,パン|2507
いちご|2508
もも|2509
すいか|2510
みかん|2511
ねこ|2512
いぬ|2513
うさぎ|2514
かえる|2515
ペンギン|2516
かめ|2517
さかな|2518
ことり|2519
ひまわり|2520
もみじ|2521
あめ|2522
ゆきだるま|2523
かさ|2524
じてんしゃ|2525
ほん|2526
ふうせん|2527
くつした|2528
さくら|2529
こいのぼり|2530
ふうりん|2531
ちょうちん|2532
たなばた|2533
かどまつ|2534
はなび|2535
しんかんせん|2536
きもの|2537
たいこ|2538
たこ|2539
かに|2540
ふくろう|2541
くじら|2542
きのこ|2543
おしろ|2544
おんせん|2545
おつきさま|2546
ふじさん|2547
りゅう|2548
きつね|2549
てんぐ|2550
とりい|2551
にじ|2552
ながれぼし|2553
ちょう|2554
ひなにんぎょう|2555
はなまる|2556
積:つ:k,ん,読:どく:o|2557
木:こ:k,漏:も:k,れ,日:び:kr|2558
猫:ねこ:k,舌:じた:kr|2559
坊:ぼう:o,主:ず:or|2560
腹:はら:k|2561
戦:いくさ:k|2562
できぬ|112|5
森:もり:k|2563
口:くち:k,コミ|2564
塵:ちり:k|2565
積:つ:k,もれば|2566|7
わんわん|2567
低:ひく:k,い|2568
冷:つめ:k,たい|2569
早:はや:k,い|2570
遅:おそ:k,い|2571
速:はや:k,い|2572
多:おお:k,い|2573
少:すく:k,ない|2574
近:ちか:k,い|2575
遠:とお:k,い|2576
強:つよ:k,い|2577
弱:よわ:k,い|2578
難:むずか:k,しい|2579
簡:かん:o,単:たん:o|2580
まずい|2581
つまらない|2582
悲:かな:k,しい|2583
開:あ:k,ける|2584
閉:し:k,める|2585
始:はじ:k,まる|2586
終:お:k,わる|2587
貸:か:k,す|2588
借:か:k,りる|2589
教:おし:k,える|2590
習:なら:k,う|2591
乗:の:k,る|2592
降:お:k,りる|2593
座:すわ:k,る|2594
立:た:k,つ|2595
勝:か:k,つ|2596
着:き:k,る|2597
脱:ぬ:k,ぐ|2598
増:ふ:k,える|2599
減:へ:k,る|2600
押:お:k,す|2601
引:ひ:k,く|2602
もらう|2603
答:こた:k,える|2604
外:そと:k|2605
右:みぎ:k|2606
左:ひだり:k|2607
今日:きょう:j|2608
男:おとこ:k|2609
女:おんな:k|2610
春:はる:k|2611
秋:あき:k|2612
安:あん:o,全:ぜん:o|2613
危:き:o,険:けん:o|2614`,
// Each sentence, as a list of forms
sentences: `
0 1
0
2
3
4 5
6 7 8
9 7
a b c 9 7
d 7
e 7
f
g h
i j 8
k l
m
n o
p
q
r 5
s t
s u
v
w x
y z
y 10
y 11 c
y x
12 13 14
15 16
17 18 13
19 1a 1b t
1c 1d 1e
1f 1b t
1g 1a 1h 1i 1j
1k 1l 7
1m 1
1m
h 1n 1m 1o
1p 1a 1q
1r 1s 1m
1t 1s 1m
1u 1v 1a 1w
h 1x
12 1a 1y 1z
20
21 5
22 23
24 20
25 u
26 13 27 u
28 29 2a 7
2b 1z
2c 7 2d
2e 2f 2g
2h
2i 1h 2j t
2k 2l 2m 7 8
28 29 2n 2l 2o 7
2p 2q 2r 8
2s 2q 2t
2u 7
2v 1a 2w 2g 8
2x 1a 2w 2g
2y 2l 2m 7 8
2z 7
30 7
31 32 2f 33 2g
34 7 8
35 7
36 2l 37 7 8
36 2l 38 7
39 2l 3a 7 8
3b 3c 7
3d 2l 3e 8
3f 3g 3h 3e
3i 7
3j 2f 2g
3k 7
3l 3g 3m 3e
3n 13 3o 2g
3p 2l 2m 7 8
3q 2l 3r 7
3q 1a 1t 3s 7
3t 3u 3v 7
3w 2l 3x 29 3y 7
3z
40
41
42 7
42 7 x
42 7 8
43
1p 7 8
1p 1a
44
45
46 7 x
47 7 x
1l 7 x
48 7 x
49 4a
4b 42 7 x
4c 42
4d 7
4e
42 4f 1n 4g
4h 1a 4i
4j 7
4k 4l
4m 4n
4o 4p 1z
4q 7
4r 7 2d
4r x
4s 7
4t 7
4u
4v 1
4w 1z
4x
4y 3g 4z 7 x
2i
19 1a 2i
50 4z 7
51 7 2d
52 2l 2m 7 8
53 2l 2m 7 8
54 7 8
37 7 8
2v 7 8
55 7 8
56 42 57 8
58 7 8
59 5a 7 8
5b 5c 8
h u 8
5d 13 2f 2g 8
5d 3g 5e 8
5d 3g 5f 7 8
5d 3g 5g 7 8
h 57 8
5h 5i 5j 8
5k 5l 8
3a 3e 8
52 2l 54 29 7 8
54 4f 3e 8
5m 5n 2l 5l 8
5n 2f 1n 4r 7 8
5o 2g 8
5p 5q 3g 5l 8
5r 5q 3g 5l 8
5s 2l 5t 8
2p 3g 4r 7 8
h 5u 5v 7 8
54 1a 5w 4r 7 8
h 5x 4r 7 8
4m 5y 3g 5l 8
5z 3g 60 61
5z 13 62 2f 2g
63 13 61 8
64
65
66 65
67 68 2j t
67 68 69 1z
6a 6b 1z
67 60 6a 2j t
6c 1z
6d 6e 2l 6f 6g 8
52 2l 5z c 6f 6h 8
6i 2l 6j 7 8
6k 6l 6m 1z
6n 1e
5v 13 6m 1z
5z 3g 6o 7 x
6p 7
5z 2l 6q 6r 6s 7
6e 3g 6t 7
5z c 6u
6v 6w 13 6x 2g
6y c 6z
3v 7
70 7
71 7
72 7
73 2g
74
75 76 7
77 3g 78
79 3g 7a
77 3g 7b 7
7c 2f 2g
7d 7
7d 1y 1z
7e u
7f 7
7g 7
49 u
7h u
7i 7
7j 3g 7k 2g
7l 3g 4r 7
7l 3g 7m 7
7n 7
7o 2g
7p 7
7q 1a 2f 2g
7r 7
7s u
7t 1z
9 13 7u 1z
7v 1z
7w 7
7x 7
3c 3g 7y 7
7z 3g j
4m 80 7 8
81 7
82 2l 83 7 8
82 2l 84 7
82 2l 85 7 8
80 1a 86 8
87 2q 88 89 7
80 1a 8a 8
8b 8c 7
4k 5y 7
5y 3g j
4j 8d 7
4k 8e 7
8f 2l 8g 7
z 2l 8h 7
8i 8j
8k 8l 1a 8m
8n 1a 8o 8p t
8q 8r 1a 8s
8t 3q 1a 8u 7
8v 8w 1a 8x
8y 8z 5j
90 4r 5y 7
37 91 4r 7
92 93
94 1z
95 1n 4r 7 2d
96
97 13 98
99 13 9a
9b 13 9c
9d 13 9e 8
9d 2l 9f 32 9g 7
4k 9h 5y 9i 2d
9j 1a 93
9k 1a 8j
9l 2l 5d 3g 4r
9m 3g 9n 2d
9o 13 t
9p 13 9q 1z
9r 13 9s t
9t 13 9u 9v
9w 13 7u 1z
9x 13 9y 1z
9x 13 14 1z
9z 13 a0 1n 4r 7 8
a1 13 a2 1z
a3 13 a4 8
a5 13 a6
a7 13 a8 1z
a9 1a aa
ab 13 ac 2g
ad 13 ae 2g
af ag ah 3g 4r 7 2d
66 ai 8
aj 1a n o
ak 3g al
9k c 6a t
82 2l 5d 1n am 7
an 1a ao
ap 1a aq 13 ar 8
as 2l 2v 7 8
at 13 2f 2g
at 2f au
av 7 8
3m 7
aw 13 1j
63 29 aw 2l 5l 8
ax 2l 2m 7 8
52 13 1j
52 32 52 13 2j t
ay 2f 1n 4r 7 8
az 2l b0 7 8
4j b1 au
28 1n b2 b3 13 2j t
b4 2l 5d 1a t 8
b5 13 b6 1j
b7 b8 13 2j t
b9
ba b 1e
bb
bc 7
75 bd 7
be bf 7
bg bh
bi bj 12 13 14 1z
bk bl 3g 5l
52 2l 5d 3g bm 2g 8
bn 13 2j t
bo 13 bp 8
bq 2l 5l 8
br 5q 3g j
bs bt 1z
4k 77 7b 7
bu 13 2j t
bv 16 bw 8
bx 1a 2j t
28 3g by
82 2l 28 29 bz 7
c0 c 2j t
c1 c c2
c3 2l c4
c5 7 8
c6 c c5 7 8
52 2l c5 7 8
c7 7 x
67 60 c8 c9 2l 5l 8
c8 7 x
ac ca cb 7
5m cc 7 8
cd 13 ce 2g
cf 2f 1n 4r 7 8
be cg 7
ch ci 2l 5l 8
cj 29 ck 2l 5l 8
52 1a t
cl cm
cn c bw 8
co cb 7
cp 2l cq 8
cp 2l cr
cs 13 1j
ct cu 8
cv 1a cw 1z
cx 7
2v c cy 8
80 89 cz 2g 8
d0 2l z 89 7
52 2l d1 7 8
67 b6 1j
d2 1a d3 8
d4 2l 2v 7 8
20 d5 1a d6
6d d7 1a d8 2l 5l 8
d9 n 1z
da 29 db 13 dc 1a dd 1z
de 13 df 1a dg
dh 13 di 1z
dj 29 dk 7
d4 29 dl 1a 5l
dm 29 dn 7
do 2q dp 7 8
dq dr 7
ds dt 7
du 13 dv 1z
2x d4 89 2j t
6d dw 2l dx 1a 93 8
2v c dy 8
da 29 d4 c dz
e0 13 e1 1j
da 29 dw 2l 80 7 8
e2 7 8
dw 3g 24 2g
e3 1a e4 e5
e6 2l 2v 7 8
6d e7 2l e8 1a 93 8
do c e9 1z
ea 13 eb 1z
6d ec 2l ed 2g 8
do 1a ee 1n 4r 7 8
2i ee 1z
d5 3g ef 2g
eg c 93
eh c ei 5j
ej 2l 5l 8
ek el em
at en c9 7 eo
9r 2l ed 2g 8
ep c5 7 8
eq en 7
er es 13 2j t
et 2l 80 7 8
eu 2l ev 2g 8
ak 13 ew ex 8
a3 3g ey
ez 3g f0
f1 3g f2 2g
9r 13 f3 ex 8
f4 13 dv 1z
f5 c 2t
f6 f7 t
f8 13 f9 1n 4r 7 8
f8 13 f9 ex 8
fa 2l c5 7 8
fb 13 fc 7
fd 2l 2v c cu 8
fe ff fg 13 fh 1a 93
2v 3g ax 7 8
fi 1a fj 7
fk 3g fl 7 x
4r fm 1a 1w
y fn 7
fo 2l 80 1a fp 8
fq 29 ec 13 2j t
ak 3g fr
1v 1a fs ft
fu 2l 80 2q 7 8
4m fu fv 7
fw 13 fx
fw 13 fy 2f 1z
fy t
fz g0 1j
g1 u
g2
g3 2l 37 7 8
g3 2l g4 7
g3 1a g5
g6 g7 8
52 13 g8 2f 1z
g9 13 2i
82 2l ga 7
8h 13 gb 7
z gc 1n 4r 7 8
6d 9j 1a gd
9j 13 ce 2g
ge 2q gf 9j 3g 86
gg 1a gh ex 8
gi 2l 54 7 8
gj 3g 5l
gj j
gk cb af 2j t
gl fv 1a gm
gn 1a go t
gp 13 2f gq
67 68 gr
gs g7
6d gt 1a gu h 57 8
gv g0 2f ft
gw 13 9u 9v
gw 13 gx
gw 2l 4l 8
gy 2l h 1e 8
gy 2l gz 7
h0 1a h1 u
h0 1a h2
h3 c 62 t
h4 c 5d 13 62 2f 2g 8
h5 13 h6 2f 2g
h7 1a h8 h9
ha 2l 87 1a 86
hb 29 hc 13 hd 1z
he 16 2f 1z
ae 1z
hf 3g hg
hh 2l hi 7
hj 13 hk 1z
hl 13 hm
bx 1a 62 hn 8
6d gj 13 6m 1z
ho h4 13 hp u
3q 1a hq en 7
hr 29 h0 13 hs
6v 60 ht 62 t
2n 13 do 1a 6c 1z
hu
hv hw 2l hx 8
hv 32 hy
11 c hz i0
gg i1 13 6m 1z
i1 3g 6k 2g
i2 13 i3 8
66 i4
gg 2f 1z
i5 13 i6
i5 i7 2l 2m 7 8
i8 3g i9 fs 21 5
ia ib 13 ic hn 8
f8 13 id 1z
ie 3g if 42 7
ie 2f 1n 4r 7 8
ig 3g 8e 7
ih 13 gx
ih 2l 2m 7 8
6d ii 13 ij 8
ik 13 fx
il 13 a6
11 c ia t
im 3g 7m 7
in 3g io 7
77 3g io 7
79 3g io 7
ip 3g 5l
iq 13 ir
is 3g it
iu 3g t
iv 3g t
iw 13 ix u
2v 3g io 7 8
do 3g io 7
37 2q 7 8
8f 2q 7
iy 1a 5r ah 3g 4r 7
iz 1a j0 j1 7
j2 13 j3 8
6d j2 2l j4 j5 1z
j6 2l 2v 7 8
bl 3g 5l
j7 2f 2g
60 j8 ah 3g 4r 7 2d
4k 2c 7
j9 ja 1w
jb 29 jc 1a jd 2g
4t 13 1y 1z
je 1a 12 13 14 1z
jf
jf 1z
jg
jh 13 eb 1z
ji 13 eb 1z
jj 7
jk 7
jl 1z
jm 13 jn
f4 13 a6
jo 2l 2v 7 8
jp 3g 5e
jq 3g jr
3l 3g js 1w
jt 1a ia en 7
63 3g ju 5a 2l 3e 8
jv 7
jw 1z
jx 1z
82 2l 4r jy 7 x
82 2l jz 7 x
k0 2l k1 7
k2 1w x
k3 3g k4 2g
k3 3g k5 42 7
k6 13 k7 2g 8
k6 13 k7 k8 ah 3g 4r 7
k9 3g ka 7
kb 2g
kc
kd 3g 1t 2g
ke 7
z 29 jy 2l h 7 8
z 2l kf kg
kh 3g ki 5f 7
kj 3g kk 2g
kl 2l km 1a 93
kn 2l ko 3g fl 7
kp 2l kq 3g kr 7
ks kt fs ku
kv ff kw 5d 13 t 8
kx 13 ky c9 3g 5f 7
59 ad 13 kz 8
l0 3g l1
l2 13 t
l3 2l l4 l5 l6 7
18 2l 5d 13 u 8
18 2l 3x 32 l7
l8 3g 5f 7
5f ff l8 2l 2m 7 8
l9 13 la c9 3g 5f 7
lb 13 lc c9 3g 5f 7
f8 13 ld c9 3g 3p 7
9o 3g 6o 7 x
g 5m le hl 13 lf 8
lg kx 2l 4k ij
lh 5q 3g cu 8
li 1a lj 5q 3g 5l
lk 1a 8u 7
ll 13 lm c9 3g 5f 7
ln lo 1a n 2g
5h lp 13 lq 2f 2g 8
28 lr 29 lp 3g ls
lt 1a lu
z kv 7 8
bx 1a lv 8
bx 1a lw 13 lx 8
9g 91 ly 8
2v c lz 8
80 1a lz 8
d4 c lz
8l 2l h 7 8
m0 2l be m1 3g 7m 7
m2 m3 2c 7
m4 m5
m6 93
m7 1w
y m8 1a g7
y m9 1z
ma 3g 5l
4k mb 3g 5l
mb 13 mc 1n 4r 7 8
md 7 2d
md 13 me 1z
60 mf
4m mg 2g
4k 8x
mh 1a 1t 1z
54 3g mi 8
kx 13 fh 1a ao
2j t
2j 3g 5l
1r 1z
1r ex 8
52 13 k7 1z
dv 1z
bm 1n 4r 7 8
2i bm 1z
mj 1n 4r 7 8
mk 1n 4r 7 8
as 13 mj 1n 4r 7 8
do c ml 13 mm 2l mn
do c f8 13 mo 1z
6m 1z
mp 13 mq 1z
mr ex 8
ms 13 mr 1z
4p mt 1z
gu mu 1z
94 ex 8
do 1a mv 2f 1z
67 60 5y 13 1j
mw 1z
28 1a mx 1z
54 1a 1n my 1z
me 1z
ak 13 ac mt ex 8
f8 13 ac 1n 4r 7 8
mz 13 n0 2f 1z
n1 1z
28 1n 42 57
28 2l 42 n2
n3 7
n4 7
lg n5 7
4r n6 7 x
2p 1n 5f 7
n7 29 ah 3g 5f 7
hh 2l n8 32 57
n9 9i 32 57
6q 32 57
na ff 5q 9i 32 57
nb nc
nb nd 7
ne ah 3g 4r 7
7d nf 1n 4r 32 57
ng 16 nh ni 5f l5 l6 7
5a 1a nj nk
hh 2l nl 1e
nm 5q 3g 5l
nm 5q 3g j
5v 3g 4z 32 57
2p 8 32 nh ni km 29 ah 3g 5f 7
nn 16 42 7 x
12 1a no
np 5f l5 l6 7
nq 6x au
nr
ns 1z
nt
5d nu nv
2v nw nv
h 4a nv
5d nx
bx 1a ny
af ny
be 4p
nz
o0
o1
o2
4k o3
o4 bc
o5 o6
o7
4r o8
o9 16 4r 2d
oa
ob
oc
4w x
od
y oe
4m 2v
ek ds of 2d
og oh
f 1a 7w oi
2c 9i 2d
oj 32 4f ok 2d
ol 4z
hh oi
om on
ch 3n 7 x
75 fl ff 5a 7
oo ff 5a 7
op 3g c7 7
oq 3g or 7
os 13 ot 2g
ou cd 13 ov 2g
ow 2l ox 7
6d oy 2l he 7
9r 3g oz 7 x
gf eh 13 p0
6d hl 2l le 7
6d d5 2l p1 7
2x 2l 5a 3g p2 7
p3 2l md 13 p4 5a 7
3f 2l p5 3g 6o 7
ow 1a p6 2g
6d p7 2l p8 7
b2 7 8
p9 nk
pa pb 7
6d pc 2l pd 3g 5l
75 pe 7
f2 2g
pf bc 7
ck 3g pg 7
ph 4v 1
pi 4v 1
17 pj 13
pk 1n 1h 2j t
pl pm
pn 4v 1
po 4v 1
52 pp b3 7 eo
pq 13 pr
a0 1n 4r 7 8
ps 13 na 16
pt 1d 7
hh 2l pu 16
a c 1q
2i pv pw
px 1y 1z
py pz
q0 2l q1 q2
q3 q4 q5
q6 1n q7 2q q8
q9 7
qa 2l qb 1a qc
2h hv 7
2h 2o 7 1h 2j t
qd 7 qe 2l
qf 2q 2t
3q 1a 1t 5h 5i 7 8
90 qg 7
qh 7 iy c 33 2g
30 7 8
3z qi 7
qj 7 8
qk 7
ql 1a 2w 2g
4r qm 7 x
3z qn 3g 3m 3e
3j 2f 2g 8
40 3k 7
qo 1a qp 8
5z 3g qq 7 x
qr qr 6p 7
55 5z 13 62 2f 2g 8
3q 29 qs 3g 5f qt 7
f8 13 ld 5q 7
4r 7 x m8 dv 1z
3w 2l 3x 29 qu 7
2h qv 2l qw 2g
3q 2l 3r 7 8
40 qx 7
3w l
4r 7 2d 52 3g 28 29 i1 7
3z 9 7 hv hw 2l
28 1n 9 7
0 1 82 2l 8d 7 x
f 9 qy
qz 9 qy 2d
g h 7 8
9j 3g 75 7n 7
p 12 13 14 x
r0 82 2l h qy
1f 8j
4k o3 r1 7 8
r2 z 8d bj
y lz
r2 r3
4r 18 13
1m qe 1n x
3z r4 ai
r5 2l h 1e 8
75 70 7 km 1a 8s
39 2l 6 7 8
a b c r6 9 7
m av 7 8
r7 7
3w r8 2i
at 2l 2f 2g 8
3z r9 1a hv c at u
20 67 60 4p 1z
82 2l ra 3g bc 7 2d
l5 hh 1a t
rb 2l 5d 1a t 8
b5 13 rc 2j t
52 2l bf 7 8
60 bf 7
l5 o9 rd t
re 7 rf 2q rg
rh 2l ri 7 8
75 bc 7
rj 13 bp 8
3z ds 1a rk t
rl 2l bm 2g 8
40 rm cb 7
bn 2l ri 7 8
4k 77 3g 7b 7 ba b 1e
rn bx 7 8
bv o6 2j t
82 2l 28 3g by
4r r1 7 8 ba b 7
20 52 2l ay 2f au
22 23 ds 1a fy t
c1 c ro 7 8
40 c0 7
ec 2l ed 2g 8
22 j 4m 2l rp 7
5h 5i rq 8
ei 8z 7
rr 13 br 5q 3g 5l 8
5l eo 6t 7
9g 32 rs 2p 3g 4r 7 8
9g 13 2j t
rt 2l ru 8
40 cr
5m rv b3 2l 5l 8
rw bl 3g 5l
m 5m cc 7 8
40 ac ca cb 7
rx 7
l5 52 13 1j
3z 3w 2l ry 7
3z rz 2l s0 7
ci 2l ri 7 8
60 ch 7 cg c9 2l 5l 8
s1 32 s2 3g 5l
s1 13 dv 1z
22 j co cb 7
cp 2l s3 7 8
3z 2j t
s4 2l h s5 8
cn c 2j t
s6 cn 2l rk 7 8
40 k7 au
pq 7 8
3z cw ex 8
9f 2l 2v 1a 5l 8
s0 29 s7 1a 5l
8f s8 cd 13 s9 c9 7 eo
cs 2l rk 7 8
3z 52 7
sa 87 89 7
sb 3g 4r 32 sc
ou ah 3g sd 2d
91 se 3g 75 4r r1 7
sf 2l sg 8
sh 13 si 1j
3z sj 7
sk c 2j t
sl 29 sm 7
20 d4 2l 2v 7 8
6d d5 13 d9 n 1z
6d d7 1a dj 2l 5l 8
3z sn db 13 so ni sp 1a 5l
40 dq 8c 7
sq 1a 5l
d5 1a sr r1 7 8
3z 6d ss 13 ce 2g
bx 1a ao
du 13 k7 2g 8
40 91 il c st
su r8 2l h sv 4r 7 8
e7 c nw c9 3g ki pe 7
5h e7 1a sw 4r 7 8
sx 29 e7 7
do 2l 2v 7 8
sy 7
dm 2l dc 7 8 df 7 8
df 7 d8 29 dk 7 2d
ea c 93 8
sz t0 t1
t2 2l 2v 7 8
s0 29 t3 29 t4 7
6d dw 2l 8r 1a t5 8
40 da 29 dw 1a t6 1z
t7 7
t8 t9 7
ta c tb 1z
8r 89 tc 1j
td 7 8 te 7 8
te c 2j t
6d ec ed 2g 8
3z 2i
e8 89 5h 5i 5j 8
d5 3g ef tf tg 7
da c dz 8
40 lg da 7
dw 3g th 2g
h 4a r1 7 8
jp 3g ti 42 7
e3 2l 80 7 8
tj dr 7 94 1z
3z tk 7
dw 1a k6 13 gx
59 k6 7 8
tl or k6 7
2k 13 2j t
tm 7
tn 7 8
eq 7
3z 1
eu 2l 80 2q 7 8
to 2q 87 89 7
9r 29 a5 13 tp gq
tq 29 i1 2l tr 7 8
f1 3g ts
ds 1a tt 29 tu 3g tv
ak 13 tw 1n 4r 7 8
3z 80 1a tx 8
ty 29 tz 2l 2m 7 8
f5 7
5h 5i f7 t 8
u0 7
8r 2l h 1e 8
fg 3g 75 fl 1e
r5 1a 2v 4f 93 8
u1 1a nw u2 7
4r 7 2d 3z u3
3q c ki 8u qm 2l 2v 7 8
u4 7 km 3g u5 7
u6 u7 7 u8 dl 1a u9 ah 3g 4r 7 2d
fq 32 ua ub 2p 3g 4r 7 8
fq 13 2j t
fb 2l p0 8
4j 7 5d 3g 4r 32 57 8
uc 3g pd 7 2d
fi 1a ud 5q 3g 5l 8
40 91 bm nd 7
ue 1a lj 5q 3g uf
qz ho lj ol og 2d
3z kv 7
kx 13 fh 1a ug 8
4r 7 x
uh 2l h 7 8
2c 7
d4 29 dl c lz
20 82 2l be
m0 2l ui
21 uj 3g uf r1 9i
l5 m2 2l
m2 m3 2c
mh 1a mi 8
8u 7 eo 9j 3g 5l
5d 13 k7 uk 4r 7 8
5d 1n cr 2d
4m 2v 7 8
64 4p 2g
24 21
2c 28 1n 4m ul qm
k3 3g um h t 8
k3 m3 10 1a g7
un uo 1a up
4r x ny
54 3g uq nv
3y 32 qu 3g uq 2d
mb 3g ur
us ff 9j 3g ud r1 7
lk 1a ug 8
p5 2l 6t 7 eo 93
lw 2l 5d 1a lc
ut 2l h
8f 1n br 2d
l5 uu 1a uv
z 29 5q o1
4d uw kg
10 29 fu 2l 83 7 8
ux 7
uy 1a 1t uz
4d 80 3g 4r
0 1 82 1n 1h 2j t
1h 2j t
6d fw 13 fy 2f v0 8
3z ds 1a fy t
10 29 g4 7
v1 32 57
fu 2l 2v o6 5l 8
v2 29 v3 7
v4 8
v5 2j t
gn 2l hx 8
4m v6 2g
37 v7 8
u7 v8 v9 32 57
82 2l ga 7 8
3z 4j 9j 3g va r1 7
4r 7 2d h u 8
iy 1a 8u r1 7
vb 2l 4l 8
8b 60 c 8a
gf 9j 2l h 7 8
vc 7 eo le 7
20 gp 13 u
2c 7 bx 1a vd
gs hn 8
42 7 x 9g 13 ve
vf 2l 5l 8
b6 h8 1n 4r 7 8
59 9j 3g en 7 8
5a 13 vg 9j 3g en 7
55 6d vh 1a fj 7 8
gf vi 1a vj 3g uf t0 7
vk 2l 5l 8
3z vl 33 vm
1c 1d 7 4j vn r1 7 8
r2 4k o3 qm 7
i5 13 ij 8
20 4j ac au
hu hv hw 7 8
3z 42 7 2p 1d 7 8
2o 7
vo hw 2l hx 8
4m ec 13 vp 2g
c 2l 11 c hz i0
vq 13 2j cu 8
vr i1 13 2j t
vs 29 vt 29 vu 7
4m gg 2f 1n 2c
21 vv 29 vw
nz 11 c vx x
mz 3g 66 i4
20 67 60 ch mz c vy
i1 3g nk 2d
vz 20 w0
hu 4m 2v 1a w1 nv
4j 9k 1a w1 2d
af 1t
at 13 en c9 7 eo
3z 37 3g w2 7 8
z 29 8l 1a 3m c 2j t
f8 w3
qz w4 2d 1m
3z 8f 29 sa 4l
gy 2l h qy
gz 6r 9n 32 sc
h7 5n 3g 5l
3z 2m 7 8
6d w5 2l h 5u 5v 7 8
w6 32 6g
64 8
20 67 68 w7 2f 1z
5d 13 62 2f 2g 8
3q 29 w8 13 62 2f 2g
h3 2l 80 89 cz 2g 8
w9 2l wa 89 7
hj 13 hk uz
4r 2d 3z
55 e5 8
e7 3g wb r1 7
63 32 5z 2p 3g 6q 7 8
5z 29 ah 3g 6q 32 57
6v wc 62 t 8
u8 8z 62 t
bx 1a 62 wd
4r 2d 2v c lc
we 2l h
6e 2l 5b wf 8
6v 6c wf
h0 2l 37 7 8
10 29 84 7
h1 4a
qz h1 4a 2d
4v
wg 13 wh 2d
vz 1m 1
hp wi 5d 13 t 8
3q c wj 7
8f 55 wk nv
iq 13 wl wm wn r1 9i
wo 2q 7
ip 2l 5l 8
3z wp 5l
wq 3g 7m 7 2d
8f np wm wr r1 7
j2 2l j3 8
3z 9d 29 11 1a j3
6d j2 2l 37 ws 8
wt 1a j5 1z
2c 7 8
r2 60 og cb 7
af gc 1z
bl 2l 5l 8
3z wu 7
2v 3g wv 8
do 13 ww ni io 7
77 3g io
wx wy r1 l5 l6
iq 2l ja 1w 8
3z 4k 2c 7
5m 8p 13 2f 2g 8
8k wz 13 jd 2g
iw 13 h 4a nv
t3 c x0 r1 9i
x1 42 15 16
x2 2l rk 7 8
20 x3 ff bj k7 au
x4 9u 9v 8
40 j2 13 x5 x6
jm 13 tp gq
jo 1a ao
7v 1z 5d 3g 5e 8
ix 2l j 8
2c 7 1m 1
p7 13 jn
59 p7 7 8
x7 29 x8 29 p7 7
4m x9 x
r2 jk 7 xa 29 t4 1a bm 1z
xb 3g xc
37 p0 8
ho p0
xd ff xe 3g hn 8
1p 9i 2m kg x
60 g0 1j eb o
xf 3g it
ds 1a fh 1a 4n
a5 3g xg
xh 29 vw 2l 5p
vz ti
xi 1a xj
ih 2l xk 2g 8
4r xl 9i 32 57
5m ti nv
41 50 4z
1p xm xn 2d
xo 42 7 x
r2 h0 1a h1 4a r1 7
xp
xq 2d xr cb
z 29 xs 7c t
qe m3 cu 2d
6d kx h qy
ol 7s 4a xt
kl 32 kp 2p 3g 5f 7 8
kl 29 ah 3g 5f 7
xu t0 7
ki 5f ff xv 2l 2m 7 8
xw 3g ki 5f 7
3q 29 xx 2l h 7 8
6s 7 eo xy 72 7
28 29 xl 2l 6k 2g 8
40 6k wr 32 57
3n 32 ap sb 3g 5f
sb 1n 5f 9i 6r ap 8 oi
p3 29 5q h sc
xz 5a 9i 32 sc 2d
4k y0 7
do 89 y1 r1 qt 67 60 y2
lg xm 1p
1p 9i 2d ns
y3 29 y4 2l 2m 7 8
y5 29 pc 13 y6 5q 7
y7 4z 7 8
60 7f 7 eo nb h9
ab y8
4m 2q y9 1n 4r
4r 2d
18 5d 4a
3x 32 aj 1a 5r 2d
4r oh
77 ya x
5m wx 1a ny 8
52 bc
kg 28 3g yb nv
44 45
4k yc
4j yd h 4a nv
hh gf a7
42 8q s8 r1 9i
ye 2f yf
c5
sk cb z yg t0
6d lb 4u 5q uf
4z 6r yh 42
nm 3y 3g 3j lc r1 yi
yj 1p yk
36 5d 3g 5g
50 3v 2d
36 4v
1m yl ym r1 9i
21 md yn
4k yo 3g 4z oh
sb 1a lc 4f yp
4j yq
z 8d t0 4k o3 x
qz 12 13 14 yr x
8f 29 lt 5p
5p ys 3g yt x
4m 29 yu 2m yv 5u yu
yw yx yy x
yz 9m 4j
ek ds gk 2d z0 13 9q z1
67 r9 9i 2d z2
8b 8c cb
9r 13 z3 5
11 c z4 2d
4m ds
9x 13 9y uz
qz nz
82 29 9m 2l 5d
xw 9i 2d
a9 ib 1a z5
qz ib 1a z5 x
54 4f z6 pb
28 3g z7 2d
z8 3g 4z 2d
z9 1a za zb x
gw 2l
4k zc 2d
l5 zd 1n 4r 2d
3n 29 an ze ym
4j 4m 2q nw 2d
zf 2l 5d 13 2f 2g 8
zg c zh 1a xf 13 nb 2g
82 2l 80 1a o3
wa v8 1a ok 32 sc
r2 1p 1a jz 7 x
4r jy 7 x
42 7 x an zi d3 x
k3 3g k5 42 7 x
k6 13 k7 zj 8
40 gx
u6 2q k3 9i 42 7
zk 1w x
ek el kp 7 x
kj 2l 4k zl 8
3z 4m 3g ki fl 7 2d
qe 29 zm 1n zn 3g zo 8
40 68 1n 5p 5q 3g j
kd 3g uq 42 7 2d
l5 af zp
zq 1a ug 8
4r 7 x sf 13 rg
4k zr 7 x
1p 9i 8d 7 x
6d pc 5a 3g p2 7 x
ab c zs zt 42 7 2d
28 2l 30 7
82 2l 8h 9i
52 2l 28 29 p7 l5 l6 7
8f 2l k3 1e
gy 2l n9 l5 zu 7
6d pc 2l bc 7 2d
z 8r r8 93
hh 2l 54 29 k6 7 8
as 2l zv 7
wz 1a 3n 3g 3e
30 3g zw 3e
6v 5z 13 62 t
c3 2l ly
8f kx 13 ij
9d 13 lx 1e
z2 97 13 98
zx 3q 13 s8
82 2l up
8f 2l zy
ty 2l 70 7
8f 2l zk zz 7
he ff 9r 3g 4r 7
28 2l ap 3g 5f 7
100 2l p5 3g 6o 7
6d vw c uu 3g ki 5f 7
101 2l 102 c ki 103 104
82 2l 105 ca 106 k1 7
101 2l 107 106 le 7
lg kx 2l 108 109 10a 10b
77 3g ya l5 10c 1a ny
82 2l 8h 7 10d kx 13 10e 1a ao
9x 3g 10f 10d 10g 13 10h
82 2l 8h 9i hh c 2l kx 13 fh 1a ny
6d 9f 2l 4k 10i 7 hh c 2l 10j
r6 2t x c 2l 10k
8f 2l 10l 91 82 2l 10m 7
p3 2l 7n 91 3x 32 10n 5y 3g uf
sh 32 10o 32 2p 3g 5f 7 8
dw 32 e7 32 2p 3g 10p 7 8
9g 32 rs 32 sb 3g 5f
101 2l oq 3g or 7
6d 10c 2l 10q 3g 10r 7
6d 10s 2l sn 10s 10t 10u 7
kl 2l kp 10t jz 7
10v 10t 10w 29 ah 3g 10x
kl 10t kp 29 ah 3g k1
p3 2l 103 10y
82 2l af 10z
9r 13 110 t
xe 13 n0 2f 1z
6d 10v 2l 111 4z 7
6d 9r 2l 112 4z 7
6d 113 2l 114 10x 7
101 2l 115 116 7
p3 2l he 16 117
9r 13 118 16 9s 4a
6d oy 2l he o6 fl 7
p3 2l oo o6 119 5a 7
9r 13 118 16 t
5z 3g 6o 16 1w
sa 2l he 16 d3
9g 4f rs 4f b6 cb 11a 1z
63 3g cu
9o 3g cu
gf eh 3g 11b 7
9g 3g 11b 7
11c 11d 2q u6 11e 89 11f
2x 2q ql 89 dw c nw
6d hl 2l 11g 5i 5l
p3 29 9k 89 dq 11h 5i 5j
11i 62 4a bj 11j 8z 62 u
6d hl 2l 11k 8z uf
11l 1a gg 2f 1z
r9 v8 8m
11c 2l 9g cb ws
b6 cb 1j
e7 c 11m 1a 93
113 32 11n 13 p0
3x 32 kx 13 fh 1a 93
101 1a pq 13 ar
3q 1a 93
8l 1a 9k 1a 8j
ge zm 1a 8j
82 29 lw 2l uu 1a t
ou a7 1a t
p3 2l iz 1a d3
ek el kh 1a d3
3x 3g 28 29 9k 1a mi
11m 1a 93
z 11o 1a 93
9d 29 8b c 99 13 9a
kx 29 8b c 10c c 11p 13 9e
d4 29 dl 1a d8 3g 5l
9k 29 dl 1a eh 13 11q 1z
28 2l 3q 29 9o 3g 5f 7
p3 2l 63 3g 6o 7
28 1n 5z 13 62 2f 2g
p3 1n 11r 3g 5f 7
11s 11t rm 11u 13 p0
8r 11t ql 11u 1a 8u 7
28 2l hl 13 6g
p3 2l 11r 13 9e
gw 13 4a 8b c ab 13 ij
11v 13 br 8b c 99 13 9a
uu 13 11w 7
3q 1a 8u 7
9g 13 j5 11x
aj 13 2f 9k 1a zp
101 2l 4m 11y 13 11z 2g
28 lr 2l 5z 13 62 2f 2g
gw 13 2f 2q ab 13 ij
bs 2q 99 13 120
a1 13 a0 1z
121 13 122 1z
do c 123 1z
8h 3g 124 9j 1a v7
125 1a 126
3x 1a 127 1a 2t
kx 13 fh 1a 2t
wz 1a 128 1a 93
9f 13 129 1a 93
bx 1a kx 13 12a
an g7
bx 1a kx 13 fh 1a ao 8
9g 13 67 12b ve 8
bx 1a kx 13 12c 8
z 29 mh 1a 12d hn 8
28 29 3p 2l hl 13 la 5q 7
5z 13 62 lc 5q 2l 6s 7
6d gj 13 12e 5q 3g cu
p3 2l 63 13 117 5q 3g cu
6d gj 13 12e 5q 3g gk
p3 2l lh 5q 3g cu
12f c9 3g 5f 7
6e 13 12g c9 2l vc 7
12h dl 1a 9r 13 9s 2f 1z
yc dl 1a 99 13 9a
p3 2l np 12i au
101 2l np af 4z 7 2d
np 12j 7
6d kx 2l np 12k 4z 7
125 1a xa 3g 5l
6d wz 1a 12l 29 zh 3g 5l
b8 2l ri 7 8
6d 12m 2l ri 7 8
sh 2l 5k 5l 8
5k 5g 7 8
37 4f 3q 1a 8u 7
p3 2l 37 4f fe ff 12n 1a ok kg
37 91 128 1a 1t 1z
101 2l 37 91 12o 7
p3 2l 12p 12q t
11c 2l 12p 9f 13 c2
4m ad 13 ae 2g
ow 2l 12r 13 12s 2g
54 3g 6d 11r 13 12t 8
12u 2l 10x eo 12v 3g c7
p3 2l in 3g 4r eo 60 12w 9i
z 2l h0 3g uf t0 un 62 9u 9v
6d 9r 2l p1 t0 12x ch 9r 13 ce 2g
55 e5 8 dw 3g 12y t0 7
66 6d pc 1a mi c8 t0 7
3x 2q pq 13 pr
12z 2q 130 13 pr
p3 3g 28 1a pq 13 131
3x 3g 28 1a hl 13 131
8f 2l 10l 6r 82 2l 10m 7
82 2l k1 132 an 1a 133
c7 132 134
3w 2l hv hw 7
3w 29 10c 2l 10x 7
135 gg 3g 5e
135 9r 13 9s u
ds 1a 93
3x 2l ds 1a 2t
136 65
6d 9r 2l 136 137 4z 7
11c z2 138 9b 13 9c
p3 2l xz 7 138 119 7
139 2l 4m 80 7 8
139 29 13a 2l 13b 7 8
9g 13 j5 13c 9k 13 13d
aj 13 2f 13c kx 13 fh 1a 8s
13e 13f 3g mh 1a 12d u
101 2l 13g 13h c lg 9j 13 13i
13j 11c 13k 1a 13l
p3 2l 13j 12q t
k3 7 qt k6 13 k7 13m
8f 2l i9 13n qt 76 7
13o 1a 2l kx 13 13p 3x 32 13q t
p3 2l 13r 13s 11y 13 13t t
13u 3g lg hl 13 p0 8
13u 13 4p 2g 8
13u 4f 3g a1 13 13v u
13u 4f 3g 28 29 k6 13 13w
13u 91 6d lb 3g cu
13u 91 13x 5q 3g 5l
13u 1n o0 7
9r 1a 2l 13u 1n 13y 7
13u 1n 13z
13u 1n 140 1e
9l 2l h t 8
6d kx 2l h 7 8
9l 1a uu 2l h 7 8
5b 141 13 rg 8
5b 5z 13 62 u 8
1m 2l 63 c h 6h 8
6d w5 13 5z c h 6h 8
3l 29 kw 8r 1a 2w vm
kv ff kw hl 13 6g
p3 2l xy 11r 13 rg
xy k3 3g 142 bj k6 13 k7 k8 ah 3g 4r 7
2v c kx 13 ij 8
2v 4f c jm 13 a6
82 2l 2v 4f 1a 8u 7
2v 91 5f ff 143 c 62 cu
6d 144 xb 2l pe ff bj 2v 91 ig 3g 145
a5 3g 2v 1a 1n 4z 7
ap 3g 2v 1a 1n 13z
146 2l 2v r8 1n up 7
82 2l 2v r8 1n ug
8f 2l 2v r8 1n ug 1e
82 2l 2v 1n cz wr 7
82 2l 2v 1n cz au
6d rc 29 113 2p 3g 10x 7 8
2p 29 12m 13 147 7 8
20 13b 3g vo hw 7 8
13b 29 k6 7 8
5h hl 3g ki le 7 8
5h 148 13 147 7 8
58 91 4r 7 8
58 91 11a 1z
59 ad 3g 5f 7 8
z 149 13 t 8
149 3g 11w 7 8
149 4f b4 13 k7 z1 1z
149 4f 5n 3g 14a px pw h8 1z
149 1n 14b 7
14c 1a 149 1n 4z 7
8f 2l 149 1n lx 1e
p3 2l 149 1n 14d
qe 2l 14e 7 8
52 2l oj 7 8
oj c 14f nv
oj c 6d 9r 2l 14g 16 14h nv
14i 14j t0 5d 13 14k 1n 2c 7
14i 14l 6d hl 13 ax t
6d zh 2l oj 32 6h 8
6d 9o 2l oj 32 6h 8
28 2l 3x 1a hl 13 ar
p3 1a pq 13 14m
3x 1a pq 13 pr
h7 1a 14n 13 pr
52 2l 28 29 14o 7
101 2l ou 14p 13 k7 2g
6e 13 12g c9 2l 14q 7
6d 9j 2l 14q 7
101 2l 14r 63 13 14s
14r 29 5a 3g mh 1a 14t u
p3 29 9o 29 14u 2l d 7
82 29 jy 2l d 7 x
lw 2l 4j bs au
vo hw 2l 4j 1t au
4j gw 13 2f wr 7
p3 2l 4j 14v 7
lw 13 4j bs au
gw 3g 4j 14w au
4k lw 13 9e
4k zp
ek el kh 3g mi
ek el 101 29 36 7
12x 6a 6b 1z
12x ch ci 2l 5l 8
p3 2l 66 62 t
101 2l 66 9o 13 rg
h3 1a 12l 29 hl 3g 5l
wz 1a 14x 3g 5l
6e 3g 60 14y
bx 1a 14z
h7 1a 150
af 151
do 1a z5 oi
152 134
d4 1a 153 gg 2f 1z
6d 154 13 ww ni a1 3g 155
uu m3 sn pc 3g 4r 7
z 2l zn 3g 142 42 9i
b8 32 4f 156
hl 13 la c9 3g 5f 7
ki na ff c9 2l jb 7
ho 11y 13 157 158
3q 1a z6 159 7
3l 3g 3n 13 15a 2g
p3 3g 15b 13 15c 15d 3g 4z
15e 4h 2l ia 2f 1z
h7 2l 4k 15f 1a 1w
ak 13 rk t
3w c g0 1j
15g 2l 80 1a hx 8
2i 15h 1z
h7 2l 6f 15i 8
az 2l 5d 1a s5 8
6d f8 13 15j 1a 1w 8
z u7 1a tv
28 3g 15k 15l
15m 13 15n u
z 15o 1a 15p
ow 2l 4m 9k 1a 15q
as 2l sq 1a 1
8h 29 kq 2l kx 32 4f aj 32 4f 1a 93
82 2l 8f 15r zk j
p3 2l 28 15r 6o 16 63 13 14s
vo hw 2l 15s hw 15r op 3g 15t 4z
6d 113 2l sn 113 15r 15u 4z
hv hw 10t 15s hw 29 ah 3g op 3g c7 7
113 10t 11n 29 ah 3g 10u 7
p3 29 97 2l 15v 1w
9r 13 118 16 lc
p3 2l 15w 16 1w
28 2l 113 15x 12j
dw c nw 15x 4z 7
28 2l 10v 1a t
pq 2l 15y 1a u
p3 2l iz 1a 1w
3l 29 15z 28 2l h7 1a 160 7
62 29 jc 1a h3 c he ff 143 13 ce 2g
p3 2l 3c 29 jc 1a 161 162 33 2g
163 29 164 1a dj 1a 93
r5 29 164 1a 165 ty 1a nw mb 7
p3 2l 166 29 167 159 lc
101 2l 62 159 2f ca
pq 13 168
3x 1a zh 13 169
h7 2q hl 13 16a
h7 3g 28 1a hl 13 16b
3x 3g 28 1a pq 13 131
p3 3g 28 1a zh 13 16c
h7 1a zh 13 16d
p3 2l 9j fv 7
h0 fv il gg 13 mk 2l mn
12z 1a rm 13 16e
d4 c 8y 16f
h7 3g 16g 1a gw 13 16h
12z 3g 28 1a 9r 13 9s 16h
3q 1a 5r 5q 3g 5l
uu 13 br 5q 3g 5l 8
3q 1a 5r kw 1a 6d f8 13 16i
4m 9k 1a u9 qm 7
90 wx zc qm 7
af ag ah 3g 4r
12x 62 4a ah 3g 4r
h0 1a h1 lc jc 1a 6v 62 2f 2g
jb 29 jc 1a 6v 8p 9u 9v
z 3x 1a 16j u2 7
16k 9l 13 16l u2 7
3x 3g 12i wn t0 ak 13 k7 16m
qn 2l gw 3g 16n bj 1r 16m
9z 3g a0 16o
14c 1a b5 3g 16p 16o
16q 2q zk fs 16r
k6 13 k7 16r
fw 13 g8 2f 16s 7
6d 9j 13 1r 16s c9 7 eo
i5 13 id 16t 1m 1
ak 13 16u 16t 1q
6d 130 13 16v 2f 16w 8
6d ak 13 k7 16w 8
4m hl 13 12s 2g
p3 2l 63 13 62 2f 2g
p3 2l gw 13 2f ca qm 7
28 lr 2l kx 13 ac ca qm 1e
kx 13 ac ca 164 1a p3 2l wm 16x
3l 3g zd ca 164 1a 28 2l 9o 13 rg
d4 c e0 13 za 16y
z af 16z jc 1a un af 170 171
a1 13 a2 172 8
67 68 w7 2f 172 8
h7 3g 173 13 174 175
zk fs ku
176 b4 13 za o
a1 13 a0 177 8
178 13 ac 177 8
3x 3g gw 13 1r 179
qn 3g 9r 13 9s 2f ym
17a 1d 13 d4 89 15k 2f 16d
11r 13 c6 bs 16x
gw 13 17b gq
3l 1a 12x 62 2f 11b
p3 1a 12x af 1t 11b
6d 9o 13 17c h9
lg 148 13 ov bt 1z
6d ak 13 16u j1 7
p3 1a lg 17d 13 6m j1
3x 1a gw 13 1r 17e
12z 1a 9r 13 9s 2f 17f
6d 130 13 ac 17g 8
ak 13 k7 17g 8
p3 2l fu 1a 14t wd 5q 3g uf
6d dw 2l 17h 1a 14v 5q 3g uf
z 29 mh 1a up 5q 1a lc
lg 11r 13 12j 5q 1a t
z 2l fu 13 wd 5q 1a 1w
6d j2 2l 17i ah 3g 4r 7
94 ca kw 2l 17j ah 3g 4r
ab 13 17k gw 13 u
ad 13 17l 9o 13 u
9r 13 9s 17m 5
62 17m 5
6d 17n 2l 17o 7
6d a1 2l 17p
6d hl 2l 17q 7
6d cd 2l 17r
z kx 13 17s 32 57
18 1a 3x 32 oe 32 17t 2g
17u 17v 16 17w t
66 17x 17v 16 dl 1a 17y
6v 8p lc 17v 16 2f 2g
af 17z 17v 16 2f 1z
5z 3g ju 17v 16 1w
g af 17z 17v 16 180
h7 2l 28 lr 1a gw 13 z4 17v 16 181
12z 2l qn 1a 9r 13 182 17v 16 181
p3 2l h7 1a 150
p3 2l 3x 1a 183
p3 2l 12q lc 5q 3g 5l
28 2l 184 lc 5q 3g 5l
28 2l 5z 13 117 5q 3g cu
p3 2l l0 13 185 5q 3g cu
10 lo 1a nw 5q 1a u
6d a7 13 186 5q 1a u
ge ql 1a 187 5q 1a 1w
17z kw 1a 9x 13 188
4m 2q nx qm 7
12h qm 1e
189 3g 18a 16 18b 18c
18a 16 k3 3g k5 18c
6e 29 18d 13 6m 1z
6d 18e 29 18f 3g hg
6d hl 13 18g 4l
wx 124 9p 13 9q 1z
k3 3g 18h 18i 18j
5z 13 62 17m 18k
82 2l k3 3g 142 18l
6d 11r 2l 10x 18l
p3 3g uq 4f h 4f nl
6d hl 3g le 4f h 4f 6m 1z
z k3 3g 142 8 oh
6d 11r 2l 10x 8 oh
z k3 3g 142 4f 1n 18m
6d 11r 2l 10x 4f 1n 18m
k3 3g 142 t0 k6 13 k7 18n 1z
6d 11r 2l 10x t0 r6 nx kg
6d 10c 2l c7 132 9o 3g bc
67 60 mw 1z
f8 13 18o 1z
p3 2l 18p 18q 15w 9i 18q 18r 9i 18q r6 32 18s 18t 32 57
6d 10c 2l 9o 3g 10x 18q 10q 3g 4r 18q 18u 1n 18v qt 18w 7
6d 9r 2l 18x 18y
p3 2l af 18z wy
sh 13 rc ht 190
6d 11r 2l 4c 42 9i
k3 3g k5 42 9i
191 xm 192
191 kx 193
191 16 95 1n 4r 7 2d
k3 3g 194 4r oi
h wi 4r 7 8
60 195 1a 196 ri 7 8
197 1a 198 h 7 8
60 199 h 7 8
18 2l kx 13 13p hl 13 19a t
z 2l kf 19b
p3 2l 7n 19b
19c 19d 5u 3n 13 3o 2g
28 2l eg c 11m 1a 93
p3 2l 5z c 130 13 19e
z 2l 19f kg
p3 2l 9 kg
wz c ml 13 mm 2l 19g
do c f8 13 f9 2l 19g
do c f8 13 f9 1n 4r 7 8
6d 113 13 bs 1n 4r 7 8
k3 3g k4 1n 11m 1a 93
19h 1n fc 7
z kf ni 4r 7 x
h0 1a h1 lc ni 4r 7 x
19i 29 19j 32 5u kx 13 ij
hv hw 32 5u 5a 2q gg 3g 5e
h 5u 9j 13 2f 2g 8
h 5u kx 3g 5f 7 8
z kf 32 57
6d kx 2l le 32 sc
p3 2l z uq 32 181
52 2l 5z c 19k 32 6h
z h0 3g uf t0 16k 62 wd ni 19g
11d 1a 19l wd ni 19g
z 89 1a gw 13 19m 19g
z 2l af 19n 19g
gw 13 nf 2l 19g
6d 130 13 z 89 1a 19o 2l 19g
9g 2l 19p 1n 4r 7
gw 13 82 nf 1n 4r 7
gw 13 19q 19r
z 89 1a 6d hl 13 19s 19r
d4 1a 8x
101 2l 2x 1a 19t
z h0 3g uf bj un 62 t
in 3g io bj 19u
d5 3g ef wn c9 7
j2 13 19v rd 4j io 7
12x 62 5x 4r
77 3g 19w 5m 19x 4r
9j 3g 19y 89 4p 2g
do 2q d4 89 dq 19z 5j
z 29 11c 13k 89 1a 1a0 1z
10 29 g4 89 1a 1a1 13 1a2 2f 1z
9x 13 1a3 1a4 wm gq
p3 2l 1a5 pb 9i
54 4f z6 pb 9i
28 1n 141 3g 5f 7
101 2l 63 1n 5z 1n 61
p3 2l 9 3g 4z 17v 9i
6d 9o 2l 10x 17v 9i
dw 3g 14f r1 7
in 3g io r1 7
6d 1a6 2l 1a7 lg 1a8 18u 1n 1a9 9i
101 2l 1aa 9i lg 1a8 in 1n 4r
82 2l jz 7 hh c f1 13 1ab
dw 3g e5 hh c 9j 1a 24 gq
p3 2l in 3g 4r hh 1a l3 1n l4 9i
6d 11r 2l bc hh 1a 1ac 1n c8
z 2l h0 9i qt 82 62 9u 19r
6d 9o 2l n9 9i qt 1ad 91 1ae
p3 2l in 3g 10r lg 1af l3 1n l4 9i
18p 1ag 1a 1u ff vk 13 2f 1ah 5q 3g na 7
gg 1a 1ai 32 4a eo 1aj 2l 1ak 16x
yz 29 a o6 28 2l 9 16 1w
xa 29 1af 1a 1al 29 9f 3g uf
z kf 8 oh
9d 13 1am 11m 1a 8s
16k 2q z 29 11c 1a ot zn 3g 142 kg
kx 13 ky 1an 1a hl 13 1ao
p3 2l 1ap 1aq yr 1ar
p3 2l 1as 29 1at 1a 1au 7
19z 5i 1av
100 5i 66 1aw 5a 2l 13y
82 l 62 9u 9v
na ff 5q 2l 6v 1ax 5q 7
5z 3g 6o 16 1ay 6v 117 5q 9i
6v 8p lc 5q 1a 2f ca
6d vh c 2l 1az 1a 2l 9j 13 1b0 5q 1a fs ca
6d kx 2l le 5q 2l le eo be 10a 18y
n9 ff h0 qt 7d lc 5q 2l 4z
6d dh 29 1b1 2l 1b2 7
166 1b3 14a 1b4 fv 13 ty gk
6d gj 13 1b5 lc 1b6 2l b6 15x 4z
p3 2l 1b7 1n 1b8 42 16 1b9
p3 2l 1ba 1a xm 13 ae vm
k3 29 2a c lt 3g 1bb 1a 1w
67 68 w7 1bc 1z
y3 3q c wj lg jc 1a 6v 62 2f ca
101 2l 6v 1bd 4a lg 1be lt 1a 1bf
aj 1a nw u2 7 hh 32 dm 1a 1n 1bg 2l
9g 13 156 hh 32 1n rs 13 156
82 2l 1bh cb 15x 62 1bi
h0 1a h1 4a 9i 6r 4j 62 9u 19r
6d 9f 2l 1bj o6 4j b7 7
1bk k3 3g k4 1n 1bl
h7 1a 1bm qm z 2l 8h 9i 42 9i
a1 13 1bn 1bo ap 3g 1bp
101 1a 16j 1bq 1a 1br 3g 1bs
1bt 13 1bu
aj 1a nw 1bv 1a dm c 130 13 1bw
fu 2l 80 2q 9i 1bx
9r 2l ak c 7b 7
9z 13 1by lc ni 1bz 3g bm zb
12z 29 100 1c0 28 29 1c1 7
8f 2l 3x 1a 16j u2 1e eo iq 13 1c2 gq
gg 13 ot 1c3 32 1c4
lg lb 13 nb 1c5
82 2l k1 1c6 1c7 13 ov 1z
165 1a n 1c8 3q 29 1c9 3g 1ca
k3 3g k4 1n 8p 1cb 2l 1cc 1cd
z kf ni 4r oh
1ce c 1cf 1cg 32 5u hl 13 p0
p3 2l 10 3j lc 32 5u 5q 9i
3q 9o 32 5u ni uu 3g 1ch
p3 3g 3j 4a 32 5u c9 2l 1p 7 8
d8 32 5u c9 2l 1ci 1cj 29 5q 7
6d 9r 2l p1 32 5u 10t 1ck 3g 4r
9o 3g gk 32 1cl 1n n9 ff b3 cb 7
h7 3g 1cm 1cn gw 13 1co
sa i9 ok t0 un 29 9m 13 1cp
n9 ff h0 9i 32 1cq 1cr 75 gz
67 60 c 15e qm qy
qm c 8f 29 gw 2l 4k 4l 8
z k3 3g 142 32 wi k6 13 k7 13m
p3 2l 1cs 32 2f 33 2g
1ct 16 7d 4a 5q 8
1ct 16 62 2f 1n 4j 1cu 5q 3g uf
6d gj 13 1cv 5q 2l 4z eo 5y 3g 1cw 42 9i
eu 13 12j ni 77 3g 1cx
6d 10c 3g 7x 9i 56 m3 9o 3g 10x t0
ra 11s 11u 13 1cy c p0
166 1cz 1d0
fu 2l 2x 1a 1d1 1d2
1a5 29 gn 1a 1d3 28 3g fu 1a 1d4
101 2l 1ad 1a 2f 2l 6o 16 1d5 3g gk
51 1a 2f 1n hh 2l 1d6
3q 29 qs 1a gu 1d7 7
28 1a 1d8 jb 2l ki na ff 5q 7
zm 1a nj qs 3g nk
jy 1d9 1a 1da z 2l kf kg
h7 1a 1db 1b ff 5q 13 69 2l 19g
kl 1a 1dc kp 2l k1 7
6d gj 1a 1dd 5n 2l 5l 8
52 2l 28 29 k6 7
p3 2l lb 159 2f ca
101 2l 63 159 4f 1de 1df 1n 61
p3 2l 4k u9 15d 9i
12x af 1dg 1dh 1di
af 1dj 16z 15r 5y 3g 12l uf
p3 2l 1dk 2l 4d 63 1n l4 7
12x af 1dl 1l
p3 2l o0 1dm 13 u
62 1dn 9i
1do 15r og
z 29 gy c 10r 1dp 13 1dq 17v 16
p3 2l 1dr 6x wr
1ds 89 11f
9r 29 9z 13 1bn 1a4 1dt
101 2l 1du 1dv 29 17v 16 1dw
gf pc 1a n 1dx
p3 2l 73 ca pb 9i
p3 2l 1dy 16 1dz wd
6d oy c 2l zn 3g 142 5q 2l 1dy 1e0
1e1 p3 2l 12q lc 4f 1n 18m
1e2 5y 3g ti m3 1e3 rd
1e2 k3 3g k4 1n lt 13 t
1e2 1n 1e4 m3 1e5 13 1e6
p3 2l 62 uv 32 wd
82 2l af 1e7 32 57
1e8 29 5a 1a 1n 1e9 17v 16 ch mz c 6b 1z
6v 8p lc 17v 16 g7
6e 3g 1ea 17v 16 180
h7 2l 28 1a 12x 62 lc 17v 16 1cm
p3 2l 1eb 1ec
6d hl 2l 12l 29 5a 1a 1ed
9z 3g cz ca
p3 3g 191 5q 13 nh 1ee 3g 4z
9z 3g cz ca k1 1ee 9i
1ef ff 1ee c 2l l6 eo np 12j
z 2l h0 qt 1eg 1ee 1a 2l 1eh
p3 2l np 62 wd 1ei 1a 2l gy 29 1ej 3g c7 7
p3 2l 2x 1a nw r1 yi
yi 76 r1 9i 1ek
1a1 13 1el 89 1em
6d hl 13 1en 1eo c 18g 1ep
c7 b3 3g 1eq 10r 32 2l 1er
1es 13 2f ca 1et 1a gg 3g 1eu
p3 2l 1ev 12q wd
p3 2l 5o ca 1a 1ew 4z
3c 32 1ex 1a 3q 1a 2t
6d hl 2l 1ey 7
173 13 1ez
1f0 kw 2l 1f1
18a 16 k3 3g k5 1f2
gg i1 13 o0 bj ia 1f3 3g 4z
jb 15r na ff b3 2l 4z
qn 2l lb 13 2f 159 w1
3q 32 1f4 kj 7 x
hi 1a 12 3g 1f5
dw 1f6 e7 c 93
p3 2l 12q 4a 1f7 1a gw 1n 1f8
82 29 9j 3g zc 1f9 16q 2q o3 8
6d 9o 2l 10x 7 1fa c8 7
82 2l k3 3g k4 2g 1fb k6 13 k7 13m
28 2l 1fc ff 1fd 13 1fe 1ff 1fg en c9 7
a1 13 1bn lc ni ap 3g gh 1fh
42 1f4 z 2l 12z 29 36 9i
dw 3g 12y dt c ea 1a 1fi 5q 1a 4a
h1 lc 32 17t wn hh 3g 1fj 16x
8f 2l k3 3g k4 wn hh c wz 1a 1fk
82 2l m2 7 hh 91 9j 1a 1fl 9v
p3 2l in 3g 4r hh ff rd h0 1a 1fm
in 3g io r1 7 1fn af 1fo ah 3g 4r 7 2d
hh 2l 42 32 82 29 jy 2l 4r 7 x
6d 10c 2l 1ac 3g c7 9i eo 1fp 2l 75 4r
p3 2l in 3g 4r 1fq 1fr 2l np wd
6d 9r 13 mk 1n 4r 7 1fs 1ft 11 c 9s 2f 1z
1fu yi k1 r1 9i 1ek
82 2l ha 3g j 1fv 1a z 1n 8h 7
101 3g 1fw ca 32 5u 5q 2l 5m 71 5q 3g ti 1a 1ew 4z
p3 2l 1fx 16 12i 2g 32 5u c9 2l 1fy eh c 1fz 89 n 1fh jc 7
z 2l 8h 7 1g0 84 1n 8h 7
6v jd ca 1g1 1g2 29 kq 2l 1g3 eo
1g4 1a 166 3g 1g5 32 5u 5q 9i
1g6 fv 1a 1g7 1g8
1g9 1ga 1gb 1gc 3g 1cc 1cd
9o 3g l4 ff p3 29 5q qt 10x 9o 13 17c uz kg
15g 13 1gd 1ge 3g 14t 4a
2x 13 1gd 32 2f 3q 1a 2l 12l 29 f5 1gf 3g 5l
p3 2l 1de 1df 13 1gd 32 lc 1gg 1df 3g ju
1gh gj 13 1gi 1gj 29 1gk 3g 1gl 2g
6d 1gm 13 1gn 1gk 3g 1go 2g
6d kx 2l 1gp 13 1gq 1a 1gr
p3 29 1gs 13 1gq 1a 2f 1gt 13 1gu u
101 2l 1gv 5q pw yr gq
j2 13 17i 5q 1a 2l 1a5 3g 1gw
1gx sr 1gy 5d 1n 1gz
7c 29 np 2n 13 17b 16x
9 ff 1ag 1a ty 13 1h0 1z
1h1 29 uf 30 9i
6v 62 4a 1h2 3g 1h3 gy 1a h1 u
or 164 1h4 4a 1h2 1n pw 1h5 2f 16x
1h6 ne
p3 2l iq 13 1h7 7
d4 1a of 4f 1h8 4f 29 1ag 1a k3 3g k5 1f2
p3 2l np 16 1n 1h9 c md 13 1ha
lg gj 2l 6q bj 28 1a 2l 1b5 1hb
kh 3g z6 4f 29 17v 9i
6d 1hc 13 1hd 4f 1he 8 4j 1hf wr
1h5 4a t0 l 1fg 29 5v 3g 1hg
6d pc 2l 2n 2q 2f 119
1hh 2q lc ni p3 2l ql 29 5a 19b
k3 3g 1hi t0 32 1cl lt 3g 1bb 1a ok 1ee c 2l 1hj
1hk 2q 1hl 1a ot k3 3g p2
z4 32 1cm t0 1a 2l ys 89 z4
3l 2q ky ni 1hm 2l 1hn 9i
28 29 vk 2q nh ni 6d 1b6 3g ki 4r
p3 2l 12p 12q 2f zb 1at 1a y5 3g 1ho c9 3g 1ef 9i
ue 3g 17x 5q 2q 6d oy 2l 1hp 32 1hq ca
1hr 5q 1a p3 2l c6 6x wn
6d 9r c 2l a7 13 1hs 5q 1a fs 2g
166 1b3 14a 7p 7
6d 9j 2l g3 3g sz bj ga 1ht 13 1hu
6d yu 13 1hv ni 1hw 1a 2l 1hx
6d k3 2l 1hy 42 1e0
k3 3g 1hz 8 32 1i0 y k5 1f2
p3 2l vh 13 1i1 1aq ia 3g 4z
1i2 1i3 cb 1h3 iw 3g 10p
1i4 2l c8 eo 9j 3g uf cb 1i5 9i
gg c 1bm qm 4k cx qy
a1 13 1bn 1bo k3 3g k5 1i6
p3 29 9r 2l 1i7 9i
14g 16 zn 3g k4 ca r1 qt 11m 1a 1i8 4z
1i9 32 1ia 15b 13 gu 16x
1ib 1ic 2l 1id 1ie uf
9z 13 1by 2f 9r 3g zk fs 16x
101 2l 1if 148 13 ov ca
5y 3g 4z t0 wm 1ig
dk 29 9r 3g 1ih 1ii
gw 13 2f 2q o6 4z ni 1ij 1a 1ik
62 2f l gy 1a h1 gk
kv o6 yo 3g 4z
3l 29 5q 3g 7d c 1il
lt 1a 1im 48 o6 19r
zd 159 2l 1hx
p3 2l 1in ff 30 c 2l l6 8
do c 121 13 mm 2l 19r
p3 2l h0 1a h1 lc jc 1a 1io 2f 89 62 u
p3 2l 6v 62 2f ca t0 h0 1a h1 2f 1ip 9i
1f0 kw 1a vg c9 3g 3x 32 5u b3 9i
h 1a 4f 1iq b3 8
h7 3g 1cm 1cn 1a gw 13 u
13o 2l kx 13 ky 32 4f aj 1a nw 32 4f 2f 1ir
1is qm 20
1it 1iu 4f 1iv 3g uf
1iw ty 1iu o6 2l l6
z k3 3g 142 32 wi k6 13 k7 1ix
k3 3g 142 32 2f 1n 1iy 2l 1bb hn
1iz 13 1j0 ni 1ex 1a 1j1 3g 1j2 ok
c7 1j3 3g 4r 1j3 9i 32 2l 1er
rv 5q 2l 4z eo 5f l5 l6
6d gj 2l 1cv 5q 1n 4z 6r 6q 7
6d kx 2l 75 7s 1j4 o6 1j5 o6 2l 1j6
48 1j7 1ik
1j8 1a 1j9 1ja ff 1jb 13 5s 2f 1z
6d 1jc 1a 1d1 p3 2l fe 9i
jy 1a 1jd 82 29 lt 2l 1d2
9o 29 14u 1a ot 2l 101 2l 54 1a 1n 1je
li 13 1jf 1a 1fb 1jg 3g 1jh
1ji 1a wi 7d ff c9 2l 1ip 9i
nw 1a 1jj up 1a 1jj af 1hf 1z
3v 1jk 71 1a 1jl 12z 13 1jm
1iz 13 1j0 1a 1jn jb 16 12 13 1jo 9v
1jp 3g 1jq 1a 1jr 1js 1jt 1n 1ju 2f 2g
p3 29 1fg 2l 1fr 1a 1jv 19r
7n 1a 1n 1jd p3 2l 6v 8p 2f 2g
6d jp 2l 1jw 29 1jx 1a 1jy 1jz
101 2l 1k0 1a 1k1 5z 13 62 u
fu 1a 1k2 fw 13 fy g7
1k3 1a 1k4 lt 1a 1k5
1k6 1be 1a 1k7 gf 1k8 1k9 3g 1ka 1kb
3q 29 qs 1a 1db 1kc 29 1kd 13 k7 2g
17a 1d 29 1ke 1a 1kf gf aw 13 1kg
9j 29 1kh 1a 1ki 1i4 3g 1kj
14g 16 jz kq 1a 8p wi 1kk 13 1kl 1a b1 ca
1km 1a 1kn dq 1ko ni dh 3g 1kp o
hh 2l 1kq 1a 1kr
p3 2l 1ks 1kt 1a 1ku 1fh
82 1a 1kv 6d 1kw 3g 1kx 7
hp 1ky 1a 1kz 1l0 h7 3g 1l1 13 t
h0 1a h1 lc jc 1a 12x 62 1l2 19r
p3 2l 63 1l3 1l4 1de 1df 1n 61
p3 3g 7c lc c9 1n 1g1 9i
1l5 29 1af c 2l 6d 1b6 3g 1l6 7
h7 29 1l7 c 62 lc c9 2l 75 6s 7
p3 2l 116 159 4f 1l8 1n uf
9j 2l 1jq 159 9i
15b 13 1l9 159 1a 3x 13 1la
1lb 4r 32 5u b3 91 4z
1lc 2l 1ld 1le 2l 6d il gg 3g ki 7
1h5 lc c9 2l 4j 1lf 1lg 1lh lc 13a 3g 1li
63 2l 1lj 1lk 1df 1n 62 2f 2g
1ac 2l 1ll 1a 2f 1fp 2l 10x
5a 29 1lm 13 1ln o6 2l l6
1lo pc 1a 2l 1lp 32 1lq
d4 89 dq dw 1a 1lr
sc 1a4 1a 6c 1z
1ls 1n 1lt 18b 1f2
1lo 5a 1a 1lu b3 8
p3 29 1l1 1a 2l 1br 13 1lv b3 3g uf
18p 1lw 2l 12l 10n b3 9i
h0 3g sz b3 qt 6v 62 2f 2g
191 5q 13 nh b3 o6 2l 1hj
1lx b3 m3 4m ds zm r8 1ly
1lz 4a b3 29 e7 1a 1m0
p3 2l 62 1n 1m1 l3 1n gk
p3 32 2l or 1m2 qt 3c 1n 1m3 9i
gw 1m4 9s 1m4 z4 5q 3g 12l uf
1m5 3g 4z bj 1m6 3g 4z
h0 3g sz bj 62 lc 10t 1jv 4z
14g 6q hl 3l 1a 1ea 1ee 3g 4z
1m7 1n 1m8 c9 8 13x 1ee 9i
c6 nz 1ee c 2l l6
h0 3g sz t0 10n 1ee 1a 2l 1eh
3j 13 1m9 1a p3 2l 1ma 16 9j 13 1mb 1i6
p3 2l 1mc h1 13 1md 32 2f 62 2f ca
d4 13 1me 1a oy 3g 1mf ca
6d 1gc 2l 1mg 13 1mh 54 91 12d cu
1mi 13 1mj 9o 13 12t
ig 13 1mk 3x 32 ia 13 1ml
101 2l du 13 1mm 1a ty 13 2f ca
1mn 3g 1mo 1mp 1mq 2l 1mr ca
1b4 29 1jp 2l 1jq 1mp 9i
1ms 13 1mt 1af c 1mu 13 1bw
p3 2l in 3g 4r 1af 1a l3 1n l4 7
md 4a 1af 2l 1mv 19r
md 4a 1mw 1mv 19r
hp 1mx 101 1a 1my wr
or 1mz 13 1n0 c 18g 1n1
6d eh 2l 10p 1n2 1n3 3g 7m 7
6d 1n4 2l 1n5 7
kd 3g 1n6 lc 1n7 3g uf
d7 1a 1n8 29 1n9 1a 2l r3 1na 1j
or 1gk 29 1nb 1nc 1gs 3g 1nd
9j 3g 1ne 1nf 8j
jy 1nf c mb 3g 1kj
6d 17v ff 1ng c gv 4a 1nf 7
g 1nh 1ni 1nj c be 12i 2g
9 ff 1nk 8p 17m 18k
19l 29 1nl 1a f4 13 me 1z
eh 13 s8 b3 29 np t6 wr
101 2l 1nm 1nn
hh 2l 54 1a 91 1no 1np 5q 9i
ys 89 1nq 1nr
k3 1a 1ns k9 1n 1nt 180
15g 13 1gd 1nu 1ge 3g 14t 4a
gg 1f6 i5 c ia 2f 1z
1ji 1a 5x 3l 2l 37 89 1n 3l 9i
11c 1nv 3g sa 1nw eo 12p e7 3g 15e
k3 3g 1nx 32 1ny ni 28 2l 6v 1nz 13 t
p3 2l 9j 13 lc 1o0 h4 1a 1o1 ca
5a 2l 1o2 1o3 1o4 13 k7 ca
p3 2l 12p 12q 9i 29 9j 13 1o5 bj 1o6
k3 o6 1o7 zn o6 1o7 lt 2l 1bb 1a 19r
p3 2l 1o8 32 5u 8 1o9 1j4 32 5u 8 1oa nq 2f ca
p3 2l 1ob n4 32 1n 1oc
jz 1a 1jj k1 1a 1jj 6v 8p 1dn 7
k3 1a 1od zn 1a 1od lt 2l 1bb wd
4r 1jk 7m 1a 1jl 1ji 29 1oe 2l ch
p3 3g 73 ca c9 1m4 71 c9 1m4 28 1a 2l 1of
1ji 3g 1ji m3 1og 1n 1og 9i
15e p3 1n p3 m3 1oh 101 1n 101 9i
3c 1h3 29 28 7
1oi 1oj h7 29 15o 1a 1ok
1ol 9f 13 za 1fh
p3 2l 1om 2q 1on ak 13 1oo
p3 2l 1op 2q lc 15y 13 2f ca
1oq 2q 29 5a 3g 1or
h7 2q 1os 6v 62 1dn 9i
1ot c ty 1a 8s
gj l 1o7 1hc 2l 1ou 16 1ov 2g
1ac l c7 eo se 2l 75 4r
2e l 1ow 1ox 11u jr
p3 2l 1dv 29 1oy 1oz 9i
3l l5 1p0 18q y5 c 1p1 5
pk 2l 4r 1p2 qy
6d gj 2l 1p3 cb c 2l 1p4
1p5 1p6 1p7 1p8 16 lc oi
1p9 1pa tu 2l 1pb 1a ib 13 ac 1pc 1pd 9i
1pe o6 1pf yw
52 3g 1pg ff r1 19b
1ph 1d c 2l 1p0 18q 1pi 29 5q 2l yw
3p 32 1pj 13 1pk rm 13 1pl ca
3q 29 xv 32 4r f5 1pm 32 1pn 1po 3g 1pp 7
hv 32 5u 5a 2q gg 3g ti
1pq 29 h0 29 1pr 2l 1ps 32 5u qm 19b
6d f6 32 5u b3 14r wm wr
p3 29 63 1pt 2l 1pu 32 1pv qm 9i
z0 32 1pw 97 32 1pw 1px 9i
1ag 29 1py 32 1pz 6v lb 159 9i
gf eh 29 1q0 2l 10i eh 32 2l 1q1 1a 19r
h7 32 1n 1q2 tu 3g 191 hi 13 lc 1q3
pm 32 1n ok ni 1q4 3g 1q5 32 1q6 qp
h0 32 1n 1q7 1q8 29 5a 3g 7c lc b3 7
jy 29 1c9 32 1q9 1qa 2l 1qb 1e
1fr pw 2f 1fg 2l 4z
1qc c 2l 1qd
166 1qe 1a 2l xx 3g 1qf
1dk m3 1qg 1qh 1qi 1q3 p9 1cu
52 2l 3q 1qj 2l 29 1qk 7 x
gg 1ql 1qm c ia 2f 1z
1qn q2 1p7 7w
101 2l 1h5 1a 1h5 13 1qo 1qp vh 13 1i1
1qq 1qr 1a 1h3 2l 1po 29 1qs 3g 1qt 16 1qu 2f vm
p3 2l 1qv 1a 1qw 1qx 13 1qy
6d gj 2l 1pe 1a 2f 1cv b3 9i
p3 1a 2f 3r gk 5q 9i
p3 1a 1pf lg gj 2l 1qz
6d 1r0 2l 5z 1a 1r1 1r2 29 1r3 1n 1r4 2f 2g
1r5 1a 1r6 qn 2l 66 62 lc
pk 29 kl 2l ho 1a 1n 1r7 jz
1r8 1a 1r9 5s 3g na 9i
6d kx 2l 3q 1a 1ra 2s c 1rb 1kb
1rc 29 1rd 1a 1re 1kt 1rf 3g 1ja 9i
vh 29 1rg 1a 1rh 1pc g7
h7 1a 1os 6v 62 lc 5q 3g 1ri 9i 32 nh
6d gj 2l 3q 1a 1rj 5q c 2l l6
6d h0 3g 6q c9 2l 1dk 1a 1rk 5q 91 4z
og kw 2l yc 1a 1rl
eu 13 1rm kq 2l 1rn 3g 1ro
p3 2l 1rp 13 1rq 1rr
p3 2l ys 89 1nq 1rs
1fg lc 4f h 4f 2l 1fr 29 1rt 9i
h0 29 1be 29 1rt c 2l h4 29 1j8 1ru 13 1rv 4f h 4f 3g 1rw
1be 29 1rt 1a 1jd p3 2l 1rx 13 1lh 1ry
jy 29 1rt 1a nj 2l 1qa 13 1rz g7
h0 29 1be 29 1rt 1a 1r9 y5 13 1s0 1s1 1z
p3 2l 1ph 29 1s2 1s3 9i
p3 29 5q qt 1s4 2c 9i 32 sc
p3 2l 1s5 29 1s6 3g uf
3l 29 1s7 1gv 1ee 1a 2l 1eh
14g 1s8 c 1s9 32 2l 1sa 29 1sb 9i
6d 17v ff 1sc 13 1sd 1se 29 1sf 7
3l 2l 1qg 1qh 1hm 3g 191 5q 13 lc 32 2l
p3 2l 1sg 2l 1sh 103 1si 5q 1pf 1qf
p3 2l 63 2l 1sh 5z 89 1sj ff r1 7
ll 13 lm 5q 2l 1sh 17n 1b3 1sk
h0 29 1be 2l 1sl 6d 1sm 2l 75 1sn 5q 3g 1so
1sp 2l h o6 1o7 lt 2l 1d2
p3 2l 1sq 1a fs yr 1fh
p3 29 1sr 1n 1ss 5q 1j7 1st 1n 1pp
an 1n 1pk wz 1a 8s
1su 1n 1q9 6d 1sv 2l 1sw 1a 1sx 2g
6d 9j 3g gk 5a 2l p3 13 1d1 1r2 1a 13y
p3 2l 1sy 13 1sz 1qs 1a 1t0 1t1 2g
101 2l 1t2 13 b3 32 1n 1t3 1a 1t4 29 vw r8 1ov k8
h5 1t5 13 1t6 1a p3 2l 1t7 ff eh 13 s8
p3 2l h5 1j4 1qt 16 1jy 1t8 13 1t9 pw zt
1fg 13 1ta 32 2f 1tb 1tc 13 1td u
1te 13 1ta 1a 2f z 29 1qa 29 1gt 13 1tf
ow 29 1tg 13 1th 1a 2f p3 29 1ti 3g 1tj 4a
1tk 13 1tl 1a 2f 1tm 13 1tn u
2x 13 1to 1a 1tp c 1tq 13 1tr
ql 1ts 13 1to 1a 2f 1tt 3g 1tu
6d 1be 1a 2l 1tv 13 1tw 1hu
p3 2l 1h4 13 1tx 1fg 13 z0 1a 1ty
1tz 29 1be 13 1u0 1u1 ff 1gt 13 1tf
82 13 1nk 1a ml 13 1u2
p3 2l 1u3 29 1u4 29 q1 13 k7 2g
w7 gk 1u5 3g uf 1ta c 6d 9j 13 1u6 1z
28 3g 1u7 ca 1nk 2l qe 13 1u8
d4 r8 1u9 130 13 1f2
p3 13 1kc 17m l 1ow 1ua 5q 2l 4z
p3 1a 1ub 1uc
kd 3g z6 bj ty 13 1bb 1ht 13 1ud
3q r8 ul rd 68 1n ue 13 1ue c 1uf 2f 16x
11v 13 1ug 1p7 1uh 5q 3g cu
6d kx 2l ky 5a 13 7s 1ui 1a 2l 1uj
5a 29 1j3 13 1uk c9 qt 1ul 1t3 1a 2l 1p4
p3 2l 191 16 af 1um 42 1e0
82 fv 1a 9j 13 1un 42 1n 4z
9s 13 lc 1uo 2q 3l lr 3g 1up
p3 2l 1uq 1f2 eo 1ur 1us
8f 29 5q 2l 1f8 5q 1a 2f 1z
198 5r o6 vc 9i 18q 1ut 1fk c 1lh 17m 42 9i
1uu 13 1uv 1aq 3g 4z
6d lb 13 1uw 1ur 5y 29 1ux c9 13 17b 1uy
3m 2l 1uz 1v0 1v1 1v0 29 1v2 9i
101 32 1v3 2q 32 5u b3 3h c 1v4 5y 3g 1v5
1v6 1a mk l lg 1v7 13 1v8 gk
6d p5 13 qw 2l 1v9 13 1jm
6c 2l 1va 6c 2l 1vb
h0 1a h1 lc jc 1a yc 5y 13 1vc 89 1n 62 t
da 2l 1vd 1ve 1vf
1vg 1d 29 7p 13 1vh 1vi
p3 29 xm 2l 5a 13 1vj o6 2l 1uj
1h5 13 wi 1vk o6 2l 1p4
1vl 13 1v8 wd 89 1n 1vm 1vn 5q 2l 1vo 11b
67 60 1vp 19r b3 19b 8
1vq 1vr b3 91 4z
1vs 29 4z 1vt 2l pp
1lm 13 1vu 1vv 1vw 3g 4z
1vx 1n 1y hf 13 1vy
c5 4p 1n 54 1n 18z 1vz wd
p3 29 1w0 2l vc ff b3 qy
p3 1a 1w1 4f 1w2 8 1p 1a 1w3 ca
p3 3g 1w4 eo 1w5 eo mh 2l 86
dw 3g ef mt 1w6 3g 4z
qe 3g 1w4 32 1w5 ni mh 2l mb n5 1a 86
67 60 103 1w7 1a 1n iw 3g 1w8 4t 9i
p3 13 1w9 1a 1n 192 1wa 3g uf
6d gj 2l 1wb 1n 4z
1wc eo 1a4 1a 166 13 1wd 16x
9r 1a z5 3g 8d 4f p3 2l ab 13 1a3
3h c nw 5i m3 9k 1a w1 ah 3g 1i5 7
1fr lc 5q 1qe 1a 1fg 2l 1qf
eh 13 1we 5q 29 4z 17v 16 ej c 1vd 1wf g7
p3 29 1lm 13 nh 32 1aq 3g 4z
ab 13 ky 32 1n pw ac wn
dk 29 5a 29 xm 13 xn 1p7 1qe 1a ae wn
9k 1a o3 1wg el 1a 1wh
p3 2l 9j 1a 1r1 1wi 1wj 1n 2f ca
3l 29 4a 5q qt 1oh 1a 2l 1wk
gg 13 vx 1a 1n i1 3g yw
k3 3g 1wl o3 1a 1wm
hh 2l 1wn 1wo 9i
1wp 1a 1wq
1fg 1wr 1ws 1fr 2f 2g
lg gj 2l 75 1wt 1wu 1n 4z
n9 ff 5q qt w7 lc 89 1n 4z
1wv 2l 1ww 1wx 13 1wy b3 32 lc
101 3g 9k 1a o3 11t 1wz 11t el 1a ab 13 1ab
1py 2l 11m 13 1x0 1x1 89 lc 1x2 9i
101 2l 12q lc 1s6 3g uf
6d h0 62 2l 37 89 1x3 c9 1m4
p3 3g 6d gj 13 1x4 32 57 8
z 2l kf 8 32 1x5 11t 1x6 29 k3 3g 1hi
1x7 3g 1x8 1a 1h5 lc 5q 1n uf
1mi 3g 1x8 29 1x9
6d 1xa 29 yu 2l 1xb 2q 1xc 1a 1xd 89 1qs 1a 1xe 2g
p3 2l 1e4 29 1oy 1xf ca 17v 16 1xg
1xh 5q 1xi 26 13 27 u
p3 2l jp 13 1xj 1a 1xk
k3 19b 32 1xl ni lt 2l 1tr
z 2l af 16z u2 7
28 2l 3q 1a 1xm u2 c 5z 13 62 2f 2g
1xn cb c 2l 1p4 gj 9i
1xo 32 1h3 wz 2l 3l lr c 7b 9i
1xp 32 14a 54 91 1xq en 32 57
p3 3g 1xr 32 1xs 1xt 1n gp 13 lc 5q 2l 5l
p3 29 63 29 1xu 32 1xv 1xw 2l wd
lg pc 29 ut 2l 10x 32 1xv 1xx wd
82 2l k1 32 1xy
6d pc 2l 1xz bc 32 1y0 ca
1is qm 13 1m 1
l2 2l 1b4 c 1y1 pd 29 uf l3 32 1t1 2g
4m 2q nw 32 4a qm c 1iq
dq 1y2 32 lc ni 8y 2l 1y3
p3 3g 1y4 9i 32 5x lg xm 2l 192
ty 1a 1y5 32 196 1y6 13 9u mn
h0 32 ok ni 1gj 29 30 3g 7c lc
p3 3g 1p9 32 1q7 1hc 2l 1fg lc kg
18 1a mh 3g uf 32 29 5q 9i
p3 2l in 3g 10r 32 2l 1xs 60 12w 9i
p3 2l 8p 3g l4 32 1y7 6v lo 1a n 2g
1y8 2l 1y9 32 1ya
1yb 32 1yc ni p3 2l ds 1a 1yd
1ct 16 1ye eo p3 29 1q0 1a 2l 1yf
101 2l 1yg 4a 32 1yh 159 1a 1yi
af 1yj 32 1yh 159 29 1yk qy
101 2l 1yl 1a 2f 1ym 1yn 13 k7 ca
1yo 29 1yp c re 13 17c ca
p3 2l 1yq 1n 7p ff xx 13 id ca
1yr 2l 4z eo 1ys 4z
qe 29 1yt 2l 1yu 1n 4z
p3 2l 4j 1ad m3 1yv 1a 4w ca
1yw uq 1a 2l 1yx
p3 29 167 2l xn 1a 1yy
52 2l 1hm 29 1yz 1a 1z0 l8 9i
p3 2l 1z1 1z2 1a 1z3
1z4 29 1be 1z5 1a 1z6
af 5s lc 1a 1z7 5q 2l 4z
p3 29 1z8 2l 1z9 1a 1za 4z
191 5q 13 nh c9 2l p3 8z 29 b3 9i
af 1zb 1zc b3 13
1zd 15y 3g 1ze 1a 1zf ca
101 2l 1mg 10t 1zg ca
28 2l sn 1zh 1hh 3g 1ef 9i
p3 2l 1zi 117
1zj 1a p3 1a 1zk
101 2l 12p 1zl
4s m3 67 68 z4 89 9i
p3 2l 3x 91 14i 4z
14v b3 32 2f 5s 13 1zm
1zn eo jc 1a 1zo 13 1zp
101 2l 1zq 159 1a 1zr
1zs 1zt 1n 1zu 7
8r r8 5r 1n9 1a 10i 1zv 1a 1zw
p3 29 1yk 2l 1b 1zx
p3 29 1qx 2l 1b 1zy
4j 62 17m 1g5
p3 2l 1t0 1a 1zz 200 9i
3x 3g 1uf 2f 72 1nk 9i
201 1a 202 1fh
4m 9i 32 159 1a 1bp
203 1a 204 1dx
p3 2l vh 205 29 1fr 206 9i
1ex lc ni 5a 2l 207 ff ah 13 208
fc eo 1rt 209 166 3g 4z
hh 2l 20a 1a 1g5
p3 2l 1a5 13 20b 14t 4a
1ji 3g 13y c9 13 4r 5q 1a sa 20c 89 20d
1en
20e
20f
20g
20h
20i
20j
20k
20l
20m
1en 20n 20o
20p
20q
20r
20s
20t
20u
20v
20w
20x
20y
20z
210
211
212
213
214
215
216
217
218
219
21a
21b 13 e1 1j
hj 3g 21c 5l
3n 3g 21d 3e
sh 13 21e 1j
b6
rc
si
9g 13 rc 1j
3h
3m
r7
3b
zw
21f
21g
3a
3c 2l 3b 7
3c 2l zw 7
tc
e1
21h
21i
21j
f8 13 21h 16i
9p 3g 21i 5l
e0 13 21h 1j
21k
21l
21c
21m
21n
21o
21p
k6 3g 21k 5l
b5 13 21l 1j
21q
21r
21s
21t
21u
21v
21w
bk 13 21u p0
wg 3g 21q 5l
bk 13 21t 1j
21d
21x
21y
21z
220
221
ap 3g 21x 3e
ra 13 21y p0
222
sq
v2
223
224
225
226
as 2l sq 7
9k 3g 227 5l
28 29 9r 2l sq 7
228
229
22a
22b
22c
22d
22e
qn 2l 22b 7
22f
22g
8v
22h
22i
22j
22k
22l
22m
22n
22o
22p
22q
82 2l 22r 7
84
22s
ux
22t
g4
m0
m2
z 2l ux 7
22u
22v
22w
22x
38
1hk
1hl
22y
22z
230
231
232
36 2l 22z 7
233
234
r9
87
tj
235
236 wa
u6 8l
81 1a 8m
1p5
237
238
8c
dr
ei
8y
239
d4 89 8c 5j
ei 5j
36
36 2l 23a 7
28 2l 23b 1a 23c
ge 2l 12z 29 36 7
82 c 22d 1a d3
36 2l 23d 7
23e
23f
sk
23g
23h
c6 c ry 7
6d hl 2l c5 7 8
23i
23j
23k
23l
23m
ki
23j 29 5a 7
23n 29 d4 c dz
3r
3q 2l qx 7
23o 2l g4 7
235 1a 3x 3g 3m mi
e0 13 e1 1j c5 7 8
ap 3g 21y 32 3n 3g 21d 3e
23a 29 8l 1a 3b c 23p
28 2l uu 13 c2
hv hw 2l hl 13 6g
12z 2l b8 13 ws
28 2l 11m 1a 93
3x 2l ad 13 kz
xf 13 ws
28 2l 9g 13 ws
52 2l xf 7
hv hw 2l h7 7
3q 2l 6s 7
ap 2l ra 3g 5f 7
28 2l 2o 7
ap 3g 3e
hv hw 3g mi
166 3g j
28 2l 3n 3g 5f 7
5z 3g 23q
28 2l ad 3g 5f 7
28 2l hv 7
28 3g hv 7
54 3g h7 7 8
23r 2l 23s 3g or 7
ap 3g 3e ap 2l 23t 7
rl 2l c2 eo ra 2l lx
1e5 3g 23u 7 x
3f 2l oq 3g or 7
28 29 hl
hv hw 29 eh
5z 29 h7
3q 29 xv
3x 29 2n
11m 29 dl
hh 2l 28 29 7
52 2l 3x 29 k6 7
28 1n 30 7
52 1n hl 7
ap 1n 5f 7
xf 1n ws
z 1n mi
ow 1n 12z 1n h7 7
5d 1n lx
28 1n 74
23v 7 8
2v 1a 93 8
9g 13 ws 8
5y 3g 5l 8
9g 4f rs 13 ws
h7 7 8
9f 13 c2
ab 13 23w
130 13 23x
5z 13 62 t
hl 13 p0
5d 13 ws 8
wz 13 23y
11c 9f 13 c2
r9 1a 8m
ap 2l 9r 1a 3e
m2 1a lz
3x 1a gg t
6v 62 t
23z 1a 240
10c c c2
e7 c 93
241 c c2
wz c 242
3h c 8s
9k c 62 t
9f 32 bk
3n 32 ap 3g 5f 7
3x 32 93
3c 32 2w 2g
54 32 9e 8
12z 32 243
sh 11t 11n 13 p0
3x 32 lw 13 c2
3q r8 93
9k r8 8j
2v r8 93 8
dc r8 dd 1z
8r r8 k l
3x r8 29 130
10 ql r8 93
8t 3q r8 93
87 2q 86
88 89 11f
84 2q g4 89
2x 2q ql 89
d4 89 23y
80 89 7 8
87 2q u7 89 62 t
30 l5 1hj
52 2l xf l5 1hj
rl 13 lx
82 2l ug
m2 l5 1hj
hv 244 7
c3 13 ly
245
54
2v
37
55
52 2l 2m 7 8 hl 7
2v 1a 93 8 11m 1a 93
54 7 8 3x 7
30 7 8 3z 42 7
23v 7 8 40 nk
2v 1a 2w 2g 8 2x 1a 2w 2g
52
hh
53
58
52 2l 28 29 hl 7
hh 2l 2m 7 8
53 2l ue 7
58 3g 5f 7 8
52 2l 28 29 il 7
6d hl
lg k6
sn 5a
5h dw
6d eh 2l c7 7
lg 15y 2l c5 7 8
sn 246 2l 2m 7 8
5h 5a 3g h7 7 8
lg p7 2l 4r 7 x
do
dt
zv
d4 2l zv 7
do 2l h3 7
dt 1a ee 1z
t2 2l 3w 7
30 1e
30 l5 1hj 1e
he 7
he 1e
8h l5 1hj 1e
28 2l he ff 3l 1e
2h 28 2l 2o 7
hv 7 2i 1h 2j t
2o hw 2l 30 7 8
40 30 l5 1hj 2z 7
2v 2q 2t 8
3q 29 xv 2l 5f 7 8
3z uu 3g 5f 7
2h qd 7 qf 2q 2t ad 3g 5f 7
ch
cg
gf
10i
he
fe
ch 9k
he ff oy
5z 2l 6q 7 8
6d 9r 2l cg 7
c7
c8
jz
k1
4r
bc
c7 li
82 2l k1 7
6d pc 2l 1xz bc 7
6d 11r 2l 114 bc 7
fl
9
pe
oo
na
pe ff pc
oo ff 5a
6d oy 2l pe 7
9r 2l 118 o6 he 7
na ff 3x 7
hv hw 2l oo ff 5a 7
15t 4z 7
zk 4z 7
ja 4z 7
he l5 l6 7
pe l5 1hj
6d hl 2l 12k 4z 7
np 1wt 4z 7
247 118 l5 l6 7
6d hj 2l 15t 4z 7
248 7
1l 7
249 zz 7
he l5 zu 7
8f 2l 24a 7
ty 2l h 1e 8
18 2l 70 7
24b 3g ch 7
18p 5a
115 119 5a 7
12z 2l op 3g 24c 7
in 3g 4r 7 x
1r5 2l op 3g 19h oq 3g kr 7
p8
24d
pg
24e
or
kr
6d 24f 2l p8 7
24e 9r
24g 24d xb
28 29 p7 2l tl 24d 7
ou
23u
23t
24h
24i
24j
24k
ou eh
24i 29 p7
24l 3g 5f 7 8
s1 3g 5f 7
28 29 a7 2l 23t 7
24m
24n
oz
p1
24o
24p
24q
24r
5h 5i ch 7 8
9r 2l oz 7
24s 2l 24t 7
24s 2l 24u 7
ow
12z
1r5
3f
qn
100
zf
yz
24v
24w
52 2l 28 29 12z 7
52 2l 28 29 100 7
3a 3c 7 8
1r5 3g 3h 3e
3d 2l 13z
ow 2l 2z 7
3f 2l 3j 2f 2g
100 2l qi 7
zw 3c 7 qn 3g 3m 3e
2z
h7
iz
qh
30
24x
24y
dj c 33 2g
iz 1a 24z 7
28 2l 30 7 31 1a 24z 7
3q
23v
2s
2u
250
251
252
253 2l 2p 7 8
254 29 3x 3g 3e
1de 2q 2t
5z
63
250 1df
1lk 1df
63 13 vy
5z 3g 60 cu
255 13 vy 8
63 3g 6o 7 x
63 13 vy 5z 1n 60 cu
11m
256
257
258
h4
125
ha
gw
h0
h4 c h5 13 62 2f 2g
258 c 5z 13 62 u
d4
iy
dj
dm
h3
wz
e8
1ce
iy 2l d4 29 dk 7
9k 29 d7 1a wz 3g 5l
xa 29 1af 1a hl 3g 5l
d4 29 dl 1a dj 3g 5l
z h0 3g 5l
5n 3g 5l
p7 29 vw 1a 5d 3g 5l 8
xa 29 1af 1a xb 3g 5l
wz 1a 3l 3g 3e
3x 3g 12l 3e
54 1n 13z
4m 2v 1a 3e 8
ow 2l 9k 1a 3e
12z 32 qn 3g 9k 1a 3e
q7 3g 5l
ra 3g 3e
e7 3g 5l
3n 3g 3e
h7 2l 125 1a 3e
k6 2l 9r 1a 5l
1r5 2l 3e eo eh 2l j
eh 3g 5l ap 1n 3e
1af
t4
dl
1e8
vw
dk
ap 2l 259 29 t4 1a 3e
9z 29 d7 1a ch xa 3g 5l
dc 1a 25a df 1a 25b 3g 5l
9r 2l 25c he 7
28 29 9r 2l cg 7 xa 29 1af 1a hl 3g 5l 9z 29 dk 1a 25b 3g 5l
nx
156
nw
ky
lc
28 2l c2
hv hw 2l c2
z c2
6v c2
z kx 13 23w
yc
9h
25d
117
186
o3
z5
nx yc 156 nw
t
wd
uq
mi
14v
62 t
gg lc
3x 3g mi
9s 13 t
18 1a 9o 13 t
z nw
5d 13 nx
6v 1sg
3q 1a nw u2 7
nx 5q 3g cu
16k kx 13 ky
c2
23w
23x
ws
vy
134
rq
8j
8k 9g 13 ws
6v hl 13 6g ad 13 kz 5z 13 vy
lx
ug
hn
z 2l 25e
ab 13 np 12c
5d 1n hn
kx 13 12c 8
9e
8s
u
8f 3x 1a 1zk
5d 13 u 8
11c r9 1a 10z
8f aj 1a 8s
lx 1e
ug 1e
8f 2l 62 hn 1e
54 1n 25e 1e
65 1e
18 2l 2v 1a 1n ug 1e
8q 8p hn 1e
6g
25f
lf
25f 1e
8f 130 13 1vy
z 2l 11m 1a ug
ho 3q 1a 2t
wo 9g 13 ly 1e
23w 12c ij 12c 1e
1uh
62 lc
xn
la
16j
25g
25h
3x 1a 23p
8f h7 1a 1zk
1ag 1a 1t 1z
37 3q 1a 2t 8
zm 1a 1ly 7
3x 32 kx 1a 93
dq 25i
8f 8l 1a 25i
9d
lw
9l
rl
ra
rm
b8
z8
lw 1a 5d 13 9e 8
j2 13 ws
8f 29 9l 1a ra 13 9e
to 1a 8m
148 13 25j
wa 1a 9k 13 fp
dw c vh 1a 93
23z v8 240
r9 1a 8m 9d 13 c2 wa 1a 9k 13 fp
bs
j5
n
2f
bs 1z
bs 2g
bs 1n 4r 7
bs j5 n 2f
ac
za
4p
yr
12s
zd
6c
25k
6b
1t
6c 12s za
ee 1z
2n 13 6c 1z
9z 13 a0 1z
67 60 6a 6b 1z
z2 9b 13 9c
9k 1a yr 1dt
11o 1a n bk 13 p0
9l 13 bs ab 13 ac 240
bs 2q 93
dq m5
ad 13 ae 62 t
z2 9d 13 bs 9k 13 13d
3z 4r 7 2d
20 be
yr 1n 4r 7 2d
9z 13 a0 1n 4r
6d hj 13 mk 1n 4r 7 8
do c 25k 2l mn
do 1a bm 2l mn
ha fv 1a wm 2l mn
ml 13 mm 2l mn
24 2l mn
25l 2l 4s 7
25m 4s
125 c bs 2l mn
28 2l 8k 8l 1a z2 ei 25n
13c 9b 13 25o 9d 13 c2
wa 1a 9k 13 gh dw c vh 1a 93
163 2l tj 2q 233 89 7
9j 2l 25p 1a 8a
9k 1a yr 2q 5z 13 62 t
8f 2l 12i mt 62 hn 1e
18 2l uw 89 25q
8k r9 1a 8m 25r 9g 13 ws 87 2q 88 89 11f 9k 1a yr 9l 13 rg 23z 1a 240
lh 5q 3g cu
6e 13 la 5q 3g cu
5z 13 117 5q 3g cu 8
do c f8 13 ld 5q 3g cu
25s lc 5q 3g jr
cn c 1wy 5q 3g cu
l0 13 185 5q 3g cu
14j
25t
ju
25u
gk
25v
6e 3g 25w
z 25x 8
4j 6e 3g np 25w
ad 3g 5f 7
ra 3g 5f l5 l6 7
ap 3g 7x 7
5f ff xv 2l 2m 7 8
la c9 3g 5f 7
bf 1j3 2l np 5f l5 l6 7
18 2l kx 13 ky c9 3g 5f 7
5f
1ef
6o
25y
l4
6t
hv hw 2l p5 3g 6o 7
28 2l 9o 3g 25y 7
1dk 3g 6t 7
100 2l ll 3g 6o 7
qu hw 2l 1st 3g 6o 7 x 28 2l 1st 3g 6t 7
xf 3g 25z 7
5d 3g 11w 7 8
82 2l 260 7
12x 261 7
18 2l 3x 1a 7w 7
9g 2l ri 7 8
5m ws 8
b8 32 9g 2p 3g 4r 7 8
5d 1a t 8
5d 3g 11w
qn 2l eh 13 262 2g
8t 3q 1a nw u2 7
82 2l af 17z u2 7
eh 13 186 u2 2l j
up u2 7
5d 13 lc u2 7 8
vh 13 263 u2 7
z 62 lc u2 qy
8t 264 265 29 h0 13 266 u2 7
z fu 29 mb 7
u7 1a of mb 7
18 29 mb 2l 5l 8
mb 3g j
ge 187 mb 7
fo 2l 88 1a z7 mb 7
g4 1a 3x 32 16j mb 7
jz 1c6 9z 13 267
5y 3g 4z t0 268
k3 qt ug
55 lx 8 77 3g 7b 1c6
bc t0 bs bt
3q 3g 5f qt 5z 13 62 2f 2g
og t0 4k yc
3q 29 kx 3g 5f 1c6 5z 13 62 2f 2g
in 3g io bj 8j
ma 3g uf bj 1b t
k3 ff bj ea c 93
he ff bj 66 269
dw 3g 14f bj 12q u
1cu bj 6m 1z
3l ff bj jr
ip 3g uf bj af yr 1n 4r 7 8
1xz bc 7
he o6 fl ff oy 7
3f 2l iz c 2x 1a 2w 2g
6d 9r 2l 26a pg 7
in 3g 26b xz 5a 7
1a5 c 26c
1iw 1ik 1e
28 29 oy 2l 26d he 7
6d pc 2l c8 7 138 bc 7
aj 13 u 13c kx 13 ij
9d 13 bs 13c 11x
bk 32 z8 32 13c 9f 1n 1j
25r 2n 13 6c 1z 13c 26e 13 6c 1z
qt ug 1e
8f 62 u 13c 3x 1a 1zk
5z 2l 6q 7 91 6s 7
c7 7 eo bc 7
8u 6r 5y 3g 4z
j2 13 19v 109 26f
20 eo d4 2l 2v 7 8
10i 132 118 7
91 2c 7
6e 2l 6q 7 91 5f 7
2x 2l ql 10t ch 7
dw 2l e7 10t 10p 7
3n 10t ap 29 ah 3g 5f 7
kl 32 kp 32 2p 3g 5f 7 8
kp 29 ah 3g 5f 7
82 2l 8f 15r zk 4z 7
uu 10t ut 29 ah 3g 5f 7
52 3g ki c8 7
3q c ki c7 li 2l ue 7
11s 29 vw c 5d 3g ki 5f 7 8
sh 3g ki 5f 7
3c 29 vw c ow 3g ki op 3g c7 7
1k0 c ki k1 26g 2l 22v 7
54 3g ki 10p 7 8
xv 29 vw c xw 3g ki 5f 7
12p
66
92
26h
np
247
6v
66 kx 13 23w
np ab 13 12c
8n 1a 26i 8p t
26j 1a 26k 23p
8n 1a 26l 5z 13 62 t
3p 2l ad 7
3p 2l f8 13 ld 5q 7
hl 13 19a an 26m t
g l0 13 158
l2 13 lc c9 3g 5f 7
3p 2l ll 13 lm 5q 7 26n 8w 1a 158
5d 3g 4r 7 8
9g 3g 4r 7
rl 10t ra 29 ah 3g 4r 7
2p 91 4r 7
50 4r 7
fq 29 ec 3g 4r 7
15u 4z c9 3g 4r 7
b8 10t 10s 29 ah 3g 4r 7
uu 13 br 5q 3g 5l
3q 1a 5r 5q 3g 5l 8
68 1n j
ue 1a lj 5q 3g j
26i 26o 5q 3g 5l
ho 8r 1a 8s
75 70 7
3q 9o 13 yb 5q 3g 5l gz 7
f 7 x 6 7 8
3z 9 7 18 2l 5d 13 u 8
3x 32 8r 1a n fg 13 ij
4r 7 x h 1e 8
5a 3g 1so 7 eo 75 fl 1e
8r 1a 5r 5q 3g 5l 8
40 j 91 8u 7
w ge bx 1a ug 8
4r 7 x r3 ao
m0 2l kv 7 8 3z kv 7 kx 13 12c 8 4r 7 x 80 1a lz 8 u7 1a d4 c lz
93
up
5r
1fk
30 9i
z 2l 8h 9i
248
8f kx 13 5p
qz 9
41 up
5d nu
52 nx
26p c 4r 2d
18 5d lc
12j
17i
26q
26r
26s
4z
82 2l 11m 1a up
82 2l 62 wd
br
19v
s8
4a
z6
8f hl 13 1ao
4k zc
3q 1a 5r 5q 3g uf
8f 3x 32 lk 1a 5r
3l 3g wm 2g
gg c 6b 2g
8f 29 wa ab 13 ac vm
4m 26t
4m 5z 13 62 2f 2g
9z 3g cz 2g
hv hw 13 5o 2g 8
40 nl
8k jd 2g
jm 3g 1fj 2g
8r 1a 2w 2g 6v dq 2g
62 9u 9v
j2 13 26u 9v
z 2l af 26v 9v
vh 1a 1fl 19r
f4 13 26w 9v
he 16 9u 9v
4k 26x
g4 89 1a gw 13 26y 9v
1bg 2l mn
md 13 26z 2l mn
12x rm 13 270 2l 19g
af 271
z 89 1a 272 2l mn
e0 13 26s ni mn
4k up 32
4k 273
274 1n 4r 7
z 2l af 275 1n 4r 7
c6 270 1n 4r 2d
166 13 276 1n 4r 7 8
7d nf 1n 4r 7
m2 2l 277 1n 4r
a7 13 278 1n 4r 7 2d
hk
hk 1z
hk 177 8
hk 16w 8
279 1z
do 1a ee 1n w2 7 8
be 1r 177 8
20 eo 6m 16w 8
20 eo f8 13 f9 16w 8
lh c9 3g 5f 7
5z 13 117 c9 2l 6s 7
3p 2l 9o 13 lc 5q 7
a5 13 1f8 rd 12 3g 1f5
3l 3g zd ca c9 13 ij
6v 1ax 5q 3g na 7
p3 3g uq 5q 13 5o 2g
6e 13 12g c9 2l 6q 7
nx 5a
8f s8 hl
p5 13 27a ca 5a
27b 1j3
3q 1a nw 3x
8f 5p kx 2l 27c 7
156 27d
zv 1a 27e ca 5a 2l 54 7 8
52 2l 8q s8 p7 7
3x 3g yb 11r
28 3g 2w ca oy
12z 3g 16c 15y
oq 29 or 5a
52 2l ow 3g 27f f8 7
5z 3g ju 5a 13 ce 2g
3r 1zw kq 29 5q 13 6x 2g 8
8f 5r 10c 2l bd
d4 c 1zw 5a 2l h7 1e
ad 13 17l 62 t
27g 6u
ab 13 17k 1am
27h h4 1a 1o1 2g
9g 13 27i hl 13 6g
25s 27j gg 2f 2l mn
27k 27l
ad 13 17l 25n
27m 29 dl 1a z0 13 9q 1z
gw 13 4a 11 c 242
3q 1a uq dl 1a 62 u
kx 29 11 c 27m 13 g7
ha 3g zc 11 5n 4a
yc dl 1a hl 13 6g
kh 1a ok ni kj 3g 27n
d9 nw ni d4 3g 5l
c3 13 156 ni 97 3g 15v d3
20e 1a 20f 13 27o ni 20h 1a d3
af wd ni mf 2d
9z 13 27p ni km 3g 1xg
6d d5 13 dc 1a so ni dj 3g 5l
k3 3g um ug
9k 1a 153 gg 2f 1z
27q 134
5y 3g 27r 1r
22d 1a 196 c3 3g 27s
d4 1a 198 3x 1a 1zw
18 27t km 1a 93
sv
19x
5x
152
j2 13 x5 x6
jy 3g 14l 11x
1bd 5x lc 15r 6o 16 d3
6v 27u 6o 16 d3 2d
3q 1a nw m3 8r 3g 4r 7 2d
uu m3 sn pc 3g bc 7
76 m3 1wh ah 3g 4r
30 m3 1vp d3
z m3 27v
28 m3 27w
eh c nw m3 j5 2l mn
ut m3 1g9 29 pc 3g ax 7
kh 1a ok ni kt d3
kh 1a 196 ty g7
186 m3 sn pc 3g 4r 7
6d 154 13 ww ni 9x 3g 27x
xb 13 186 m3 6d pc 3g 4r 7
9j 3g 124 gg t kx 13 ky m3 52 3g ax 7
68 cb 1zw 5q 3g 5l
27y 13 27z 5q 3g 5l 8
280 1n 1ao 5q 3g 5l
fo 1a 281 5q 3g 4z 5a 1n 3e
2v 4f c nm 5q 3g uf xm 9i
92 9d 13 12j 5q 3g 5l
15e 5q 3g 5l
6d kx 2l 280 1n 5p 5q 3g 5l
h7 1a 1w
4k kh 1a 1w
9r 3g 118 16 180
fe 16 24z 7
9 16 fs 1z
ge 22d 1a d3
282 1a 24z 7
zk 1w
kq 3g 283 1w
oq 3g 283 180
ks 12k fs 1fh
ja 1w 8
1ac 3g 15t 1w
g zk 1w
6e 3g 1ea 17v 16 1w
6v 1sg 17v 16 1w
5z 3g ju 17v 16 24z 7
11c af 9h 17v 16 180
g ab 13 284 1w
3l 3g 285 17v 16 180
rm 13 nx 17v 16 2f 2g
286 3g 1ea 17v 16 1w
3q 1a nw 5q 1a u
c3 13 17i 5q 1a u
z 2q 1sg 5q 1a t
6v 287 13 25d 5q 1a 2f 2g
82 2l 9k 1a w1 5q 1a 4a
eh 13 288 5q 1a u
6d 9r 1a t
6v ei 5z 13 62 lc 5q 1a u
ge ql 1a 289 lc 5q 1a 1w
fu 2l u7 2q lc 5q 1a 1w
3j lc 5q 1a 1w
do c 2l a7 13 1hs 5q 1a fs 2g
ty 2l 1bb lc 5q 1a 180
vh c 2l 63 13 25g 5q 1a fs 2g
10 89 1a 28a 5q 1a fs 2g
8t gf 11m 13 16l 5q 1a 1w
6d 148 13 ov bt 1n 4r 7 8
3q 9o 13 17c 1dx
68 n nd 7
nb h9
mk 28b pe 1e
27y 13 ov nd 7
jm 13 17b gq
hl 13 c6 12s gq
dw 1a 24 16x
11r 13 c6 28c
gw 13 nb 28d
28e 13 28f gq
28g
20 28h 13 28f gq
e0 13 za 171
b5 13 28i 28j
ty 29 dl 1a yx 28k
2n 13 6x 28l 1z
9z 13 a0 28l 1z
at 2f 28m 2d
b4 28n x
b4 13 za 171
3x 1a zh 13 ar
12z 1a pq 13 28o
hv hw 2l vo hw 1a hl 13 ar
qn 1a gw 13 6m 28p
ak 13 k7 28q
3n 1a aq 13 28r
3x 29 36 1a hl 13 ar
3x 3g hl 13 131
3f 3g 15y 13 131
12z 3g 17c 179
h7 3g mq 175
be 4p uz
54 1n 1r 177 1e
5z 13 mq 1s 1m 1
3x 1a hl 13 pr
ow 1a 15y 13 pr
vh 2q i5 13 28s
h7 1a 173 13 174 17f
1r5 1a d4 89 id 17e
h7 1a hl 13 16a
36 1a 12z 2q 15y 13 pr
28 2l qu 1a 28t 13 169
qu 2l 28 1a 28t 13 16c
28 2l qu 1a 28t 13 28s
3x 1a gw 13 1r 17f
100 1a uc 13 ar
h7 3g hl 13 hk 175
3x 3g zh 13 131 3x 1a zh 13 pr
4c 42 7
6d 11r 2l bg 42 9i
9 42 7 x
28u 42 7 x
1wt 28v 42 7
28w 42 16 6b 2g
6d sh 2l 4c 42 7
z 2l k3 3g 142 42 7
hv hw 2l 3j 4a 42 7
6d pc 2l bc 42 7
jy 1d9 1a 28x ni z 2l k1 42 7
p3 2l 30 9i 42 7
h0 2l 1wt zz 42 7
ge 3q 1a uq r1 yi
17d 1a 28x ni z 2l zn 3g 142 42 7
k3 3g 142 4f 1n 4g
p3 2l 14v 4f 1n 4g
z 2l 7n 4f 1n 18m
1a5 4f 1n 4g
4k 1fo 4f 1n 4g
1e2 4f wi hi 4f 1n 18m
42 4f 1n
z 2l i9 ok 4f 1n 4g
p3 2l 4k u9 kg
4e 2c kg
1s4 h1 lc kg
52 bc kg
k1 19b 32 57
og kg
z 2l k1 kg
3q 1a nw jc 1a 166 13 28y 2g
h0 1a h1 lc jc 1a 6v 62 t
3c 29 jc 1a 33 2g
jb 29 jc 1a dq 2g
9k 13 186 jc 1a dj 2q 166 13 28z
2m 29 jc 1a 62 2f 2g 8
kd 29 jc 1a dw 3g 12y
3q c 1uh jc 1a 5z 13 62 2f 2g
17u 17v 16 6c 171
5z 3g ju 17v 16 6v 1bd 2f 2g
iq 13 290 17v 16 12 13 14 1z
291 17v 16 af 13d
3l 1a 1n 1hg 17v 16 w7 t
af x6 17v 16
6w 13 17u 17v 16 6v 292 t
wq 3g 1i9 x h 4a nv
iq 13 293 4f 1n 18m
iy 1a n 28b
qz 9j 3g 124 nw u2
j2 13 za z1 294 8
1m 91 4k za 28m 2d
4t nf 1n 4r t0 af yr
42 lc x 7d 2f 1s 1m
ak 295 9i x k7 294 8 1m 296
on
17s
ny
297
1w1
298
1w4
1f 14z
af 299
18 kx 13 17s
ao
bx 1a 29a
9z 13 29b 8
60 29c
kx 1a ny 2d
5m on 8
lk 1a up
be 29d 8
z 1a uv 2d
bx 1a 29e
9g 91 h
29f bx 1a 12j
3q 1a ny 32 57
gf 9j 13 29g 32 17t 2g
82 2l af 1e7 32 sc
8t 3j uv 32 17t 2g
p3 2l 14v 32 57
29h 32 wi gg 3g 1eu
29i 1a ty uv 32 17t 2g
1r 17g 8
67 60 6a 6b 17g 8
178 13 ac 17g 8
d4 89 id 17g 8
he 16 2f 17g 8
6m 16w 8
5z 13 ac 17g 8
29j eo fz g0 1j
2k 13 29k 1j
fy 2f v0 8
gv 1j
2j 3g uf r1 7 eo
1e2 29l 15j 1j
id 29m ni v5
1is qm 20 eo fw 13 id v0 8
af ag ah 3g 4r 7
iy 1a 5r ah 3g 4r 7 2d
c3 13 17i ah 3g 4r 7
k6 13 k7 k8 ah 3g 4r
4t 13 wd ah 3g 4r 2d
af 29n 4r rd
kt 2f af ag ah 3g 4r 7 2d
z5 oi
29o oi
29p 29q
29r 29q
jg t0 29s
29t
17j 17v 16 2f 1z
d5 3g 29u ca t0 12 13 14 x
z h0 3g uf r1 7
55 wb r1 7 8
30 ff r1 7
3q 1a 8u r1 7 eo 37 3g 4r 7 8
20 d5 3g ef wn r1 7
j2 13 19v rd 29v
m2 ff rd 9j 3g 5l
62 4a rd h2
md 4a rd wb
18p rd 29w 2f 2g x
12x af 1zb 1l rd
c8 rd 75 bc
12l 1wh rd 4j 76 7
p3 2l 4k u9 15d 7
82 2l pc 3g cz ca 15d 7
hv hw 2l 82 uq 15d 7
n9 ff 15d 7
a5 2l do 1a uf 15d ff rd 4z
191 15d 2l j
p3 3g 5o ca 15d 3g 4z
k6 2l eh 29 vw 1a uf 15d 7
at lc 1ja 3g 5l
29x 1ja 2l j
f4 3g 1ja 7
67 68 fy lc 1ja 3g uf
5d 3g 1ja 7 8
7d lc 1ja 2l 4z 2d
1bd 1a 2l 5y 3g 1ja 7
ty 1a 2l f4 3g 1ja 7
xf cb ws
sk 15x j
3h cb 2t
8c 15x 29y
5z 15x 14s
ky cb c 4r 7
z4 15x 4z
82 2l dr 15x 5y 3g j
4k 9e
4j bs au
4j wm 2g
4k 3l l5 1hj
4j 5y 3g 5l
4k 1fl 9v
67 12b 1j
4j gw 13 2f au
75
29z
60
2a0
14r
2a1
dl 10t 2a0 4r 7
14r 6v 25n
e7 3g 2a1 25e
5z 2l 2a1 6q 7 x
2a2 1a j2 13 ws
14r 6v 9g 13 ws
wm ca 164 1a k3 3g 1hi
r5 29 164 2a0 33 vm
18p 1ag 1a ty en
wx 124 eb 1z
9k 1a u9 kw gg 3g 1eu
153 el 1a ia t
9m 13 bs 2q j2 13 ws
3q 1a w1 1ag 1a ue 1a 2a3 7
c8 18q bc 18q 66 93
12i wn bj af 13n
2a4 6r 5y 3g 2a5 2a6
k3 9i 18q 9k 1a 2a7
hl 13 19a ad 13 2a8 2f vm
d4 1a 2a9 3x 13 4p 6l k3 3g k4 1fh
3h c 1y5 c9 2l 2aa ff bj bx 1a 1t 177 8
6d oy 2l he 9i 18q xv 1n bc bj 5f 7
3l 29 kw 66 1km c 2ab
3r 3q 1a z6 kw 2l 5d 1n 65 1e
d5 1a 1w3 o0 5a 1a jf 17f
lg kw 75 2ac 7
1cq 10t gz 7
2ad do 1a 2ae 3g ti r1 7
4r vk 1a 1w
4m 91 66 6x 2g
ho 8r 1a 8s 2af 1a d6 eo oo ff 5a 3g 2ag 2f 179 75 2ac 7
28 2l 42 57
56 m3 5y 3g 1y3 t0 7
28 29 1gs c 2l dw 29 ah 3g pe 7
nn 16 42 7 eo 1ac 3g c7 7
1ng 2l rc 5l
23l 2l c8 t0 7
2ah 29 ah 3g 4r 32 57 he o6 2ai 3g 118 qt 7
4m 60 2aj w2 7 8
3z h 4a r1 7 8
2ak 2l gf 9j 13 29g 32 17t ca r1 7
42 ff r1 7 8 5m ti r1 7 8
4m 29 9j 2l 5f ff r1 7 eo 6v 20c 89 2al 2am
68 gn 1a go 2f 28b h 7 8
42 7 x 263 dl 1a 27l ah 3g 4r 4f 1n 4g
1s4 2an uz 15d 7 2d
g 66 2ao r1 7 yc dl 1a il 13 2ap ah 3g 4r 7 2d 42 7 x nb h9
2aq
2ar
1wc
2as
6d hl 2l 1gj 29 5a 1a 2at 2g
6d 2au 2l 2av dl 1a 2aw
12z 1a af 2ax 5 32 1c4
k3 1a 2ay
dw c iw 13 2az
qn 1a 11r 13 2b0
2b1 1a 3l 1a 2b2 2b3
287 13 2at 16x
fu 2l v2 c 1d2
dw c dk 29 5a 1a 2b4 2b5
2b6
2b7
2b8
2b9
12z 2l qn 1a 9r 13 9s 16h
3l 13 wz c 2ba
28 1a 2bb 1z
60 mw 1z
82 2l 28 1a 2bb 1z
2bc
1ho
2bd
2be
iz 1a 8y 16f
3l 29 kw rm 13 2bf
6v ga 2bg 2g
gn 1a p5 13 2bh
3l 29 kw 11y 13 2bi
a1 13 27p
a1 3g 2bj
9x 13 2bk
9x 3g 27x
ha 3g 86
fu 13 2bl
jm 13 wh
jm 3g h2
28 3g a1 13 2bm a1 3g 2bn
28a
z7
2bo
2bp
2bq
2br
2bs
2bt
xb 3g f2 2g
9z 3g cz 2g xa 29 1af 1a zh 3g 2bu 16o
2bv
2bw
2bx
2by
15j 1a ok
2bz
h7 6d hl 13 2c0 1a 1w 8
2c1
2c2
2c3
2c4
15n lc
2c5
2c6 13 rk t
z u7 1a 15p
2h tm 32 hy 2i 1h 2j 15l
3w 3g fw o6 1
2c7
2c8
ri kg 8
2c9 2l s0 1a 1
c2 8
2ca 8
2cb
2cc 7 8
2cd
20 2k 13 2ce 1n w2 7 8
nw 2d 93 tv
lg jc
1fb
1cr
hh 1a 1n 1jd
1c0
1mp
zn 3g 1hi lg jc dw 3g 12y
n9 9i 32 1cq 1cr gz
d4 89 2cf 1cr dw 2l 4k gh wn
a o6
2a o6
1a8 1a
1bq 1a
1an 1a
h7 29 a o6 h1 u
k3 29 2a c lt 3g 1bb 1a 180
6d p5 13 1hv 1bq 1a zm 13 2cg
6d pc 2l c8 1a8 1a bc
1g 29 a o6 5z 3g 6o 16 1w
1e2 2ch 3g 2ci 9k 13 fc
z nw 32 wi 80 3g 4r 7 8
1bk k3 91 93
5y 3g uf 1nk 2cj
1bd wd 1nk 6o 16 19r
p3 2l 1a5 1a 1ew 4z
152 c8 15r 4r 7
1bk 2ck 1n ys 89 18k
c7 106 134
k3 1a 1n 1jd 5a 3g p2
5o ca 1at 1a 6m yf
161 162 4u b3 29 1h5 4a
c8 32 1cl 1n sk 2l t
c5 eb 1n i8 3g 4z
af 2cl b3 29 dw 1a 24 gq
82 l 62 t
3l o6 1b3 23q
hv hw 15r xz 5a 2l 13z
1m7 1n 2cm
166 1b3 14a 25u 1di
kl 1a 1dc kp 2l he 7
52 l 1p 29 1fp 9i
3c 15r na ff b3 2l j
97 3g oz
2cn 3g 24d
in 1a 2co
z0 13 2cp
2cq 3g io
ap 29 z0 1n 2cr
12 3g 2cs
p3 2l 2cn 3g 24d t0 2cu ah 3g 4r
ow 2l 97 3g 26a 2v 91 3x 3g 3e
o4
2cv
2cw
2cx
2cy
52 o4 bc
2cz
1cz og
8f o4 70
be
204 171
6q 7 x
y m8
1f 2aj 7 x
b8 91 ri 7 8
z 2l h 7 8 z 2l be
20 lg kq 2l be y m9 1z
ho 29 kh 28 2l 3r 3h c ty 13 4a
2d0 2l km 29 d7 1a uf 2d1 oy qy
d4 1a u9 kw k3 3g k4 mt 60 2aa 16 180
lc ni pc 29 dl 1a vn 2d2 hw 3g k6 13 hk ym
2d3 1n 4r 2d 32 2d4 75 2ac
lg k6 2l 4m 91 na 16 mk ca
ty c ki 1br 1a 2d5 c9 2l fk c 2l 2d6 5a 29 2d7 qy
3h c ty 13 2f o0 5a 29 2d7 1a 7s 4a xm 7
17a 1d 2d8
2d9 1a 2da 1j7 10 29 84 2l 2db 2dc
26 13 27 t eo 1h 2j 15l
2dd 2l 1is qm 1m 1o
2de 4a gt 7 eo ge 2q 2df 5q 1a 1w
2dg 5q 3g 2dh 1nf gv 15l
2di ff 1dp 3g 2dj 2dk 16 2dl 1j
2dg 5q 3g 2dm y gv 15l
2df 2dn lc
2bs 1rx lc
1jq 2do lc
25g 2dp lc
2dq 1ms lc
1jp 3g 2do 2f 2g
gj 13 1b5 lc 1ja 3g uf
1oe 13 2dr
1ri ff 2ds 13 2dt
fu 13 2bl fu 13 2dn 15l
52 2l 1ri ff gj o6 uf
1be 2l da 29 1cn o6 uf
1ac 2l c8 109 se 3g 7m
1gj 29 5a 3g n4 2f ca
9i eo gj 3g 2du ca
75 1fx 16
91 109
12l 1gj 29
109 1gj 29 5a 3g z6
h5
2dv
1gh
2dw
2dx 1j4
2dy
2dz
2e0
1ib 29 1gh 13 2e1
130
143
2dx 1j4 h5 1j4 2e2 1j4
k3 1a 1n 1jd 2e3 29 5a 3g 1or
p3 2l 2e4 o6 uf 32 2e5 1a 12n 91 uf
1uf lc 11t 1wz 11t p3 2l 9j 13 1i6
30 32 1xs 1xt 1n 2e6 3g uf
nh 89 1n pw jb 3g ki 9i
48 o6 19r
nh 89 1n pw 6v 29 1bd 3g na 9i
6s
3v
2e7
1hg
sc
2e8
pq 13 2e9 3v 7
mh 2l 70
k3 29 17v 9i
k3 1ec
k3 pb
ty 2l 70 7 3x 1a 1k 2ac 7
2ea ge 2eb r8
1fy 2x c ka jk 3g 5e
2ec 2l 13y 32 5u 5q 7
ji 1a 28x ni 2ed 2l 4j 2ee au
2ef 3g xs 1kb
32 2eg 2g
1pe 2l 2eh 13 2ei 2g
2ej
2ek
8f 2el c gf h3 3g 2em u
2en 2eo 3g 2ep 2eq ca
nn 16 2er 2es 2l pe o6 uf
109 gj 3g 4z 1ee c 2l l6
2et 2eu 32 117 2ev 3g 1mo
1ri ff c9 2l rc 13 2ew 5q c 2l l6 19b 8
2ex 29 1gk 3g 2ey 2as
2ez
2f0
nn 16 2f1 2l pe 9i 109 he ff 5y 3g 2f2
2f3 2f4 32 2l 2f5 29 17v 16 2e8 vi 29 5q o6 uf
52 13 1ic 32 5u
2ed 29 b6 32 2f 1jp 29 2f6 3g 2f7
lg 1be 2f8 3g 2f9 1a 180
2fa 1a 1k7 2fb lc
vi 29 2fc 1a 2fd xx 3g 2fe
2ff
2fg
2fh
6y 32 2l w5 29 5v 13 2dq jc 29 hl 29 5q o6 uf
28 32 2f 2l n4 7
1eq 42 32 2l 2fi
n3 1qf 1ee c 2l 1hj eo 7d ff 1dp 1n 5l
67 60 2e8 1ja 3g uf bj 2l 4z kg 8
2p 8 32 1zb n3 7
2fj 1a 2l 2fk
2fl 1a nj 2l 6j 32 2fm
pe 9i 32 57 eo 1eq 4r 5q 159 o6 2l l6 bj 2l 4z kg 8
28 2l 6d 2fn 1a n3 7
1ng 2l si 5l
25r 2fo 1a 2f8 3g c8 5q 7
2fp 5q 2l 23q eo 2fq 2l 2m kg 8
hh 2l 2fr 32 2fs
2ft 1a 42 9i 32 2f 1n 1mu 2l 2fu
1mw 29 1ng 2q n3 15l
2fv
28 2l gw 1a n3 7 56 m3 292 lc 5q o6 2fw ok t0 7
2fx 9x 3g 2fy
k3 3g 2fz k4 wn
2g0 3g 2g1 4a
a1 13 1bn 1bo ap 3g 2g2 1fh
12 3g 15c ni 54 1n js fs wn
1du y4 29 17v qy
2g3 5d 1n 2g4
2ak 2l 1y8 2l p3 qy c9 9i
sa 3h c dq wn 2fx 1e8 c xe 3g 4a 2g5 ni 2d1 ap qy
2g6
sn
2g7
2g8
42 ff r1 7 8
nn 16
8f h0 1a h1 u 2g8 45 7 x
oj 32 5u 8 6q 7 x
2g9 1p 45 x 37 nw nv
2ga fv 20
be 4r 7 8
1c0 2gb 5u 5q 7 8
67 68 2gc v0 8
qm c 18 2l 5d 13 t 8
42 1f4 hv hw 2l 9 7 8
2gd 2l 1kj eo 10 2l ed 2g 8
xm 13 2ge eo 2f8 2l h t 8
2gd 2l 1kj eo ge bx 1a ty hn 8
vo 32 hy eo hv hw 2l hx 8
22 23 eo 2gf ec 13 vp ft
2gg hz i0
vr 1m 1
vr 3g dp 17v 7 eo
1b 15l
tm 32 hy 2gh 1a 2gi vr 13 2gj 8
1c 1d 7
g1 2gk
fy 15l bj fz g0 1j
22 23 ds 1a 2gl 15l
2gm 2gj kg 8
29j eo 2k 13 2j 15l
g1 2gk 2c7 fv 1a 2gn 15l
66 do 1a uq r1 7 8
5b 2go r1 7 8
28 1n hh 5f 7
m8 bx 1a ug 8
2gp ia ib 13 ic hn 8
12 3g 2gq x
2gr l5 2gs 4r 2d
y oe x
2gp m8 bx 1a 9g 91 ly 8
at 4a tm 7
bk bl 3g uf r1 7 eo 2c 7 8
cn 2l 145 8
52 29 cg ci 2l 5l 8
d5 1a 1w3 16x r1 7 eo
20 52 29 s1 2l 5l 8
6d 164 119 5q 3g ti r1 7
11c 94 9k 13 2gt r1 7 eo
d4 1a 2a9 2q a7 3g 2gu n8 5q 1a 12 3g 1f5
hh c h 4a 32 57 8
5y 3g zz bj 2gv vh 1a 5r r1 7
1cr 54 1n 12 3g 2gw
2g3 11i 2gv 1e
4m sc ni 2gx 2d x
6d 164 ty 1a 5r r1 7 1cr ss 1a 153 at 3g zz r1 7 2g3 3x 29 9k 1a 2gy 4m sc ni 4r fm 7
3q 1a 1t ki 1hr 5q 2l 2m 7 8
42 7 x dw 3g 5y 2gz 1a uq 5q 7 x
43 5z 2l 5b 62 4a r1 7 8
2h0 2l 1r0 c 13c 3x 32 117 17v 16 u
6q 32 1cq 5q 2l j 8
4d 5l 2gr 1a 2l 4m 91 1h4 2f 2g
16q 2q 5z 13 mk 5d 13 en 7 8
y3 2l rc 29 zm 13 2h1 9j 3g 1m1 32 17t 2g
3q c 27h 3q 29 qs 13 12x 2h2 32 17t 2g
do 89 1s1 1fh 5q 3g 5d 10t 1n 1pp
2h3 2l 2h4 25g 15r y5 29 b3 1a ok
hi 13 2h5 1a 6u
1sn 5q 1a 2h6 2l 4z
2h6 2l gf 2h7 91 uf
52 2q 1n 2h8 ht 1ov 1ix
16q 2q 2l 6v 5z 29 hl 13 12s 23v 29 3x 32 12x 2h9 7
28 2l 8k 8l 1a 8m
97 13 9q 9d 13 c2
9d 2l 9f 32 bk 7
81 1a 9k 13 fp
d4 89 dr 23y
dw 29 vw c 5z 13 62 t
2ha 1a vh 1a em
2hb
2hc
9k 1a gf ap 3g 3e
2n 2l 2hd 7
2hd 2l 26d 23t 7
ra 3g 5f 7 eo z8 2l 5f l5 l6 7
2he 2l 9z 29 d7 c 25q
sa 2l 75 15w 7
qt 28 2l 60 76 7
9z
2hf
m0 1a 11o r8 8s
sh 13 si 32 xf 13 21l p0
rl 2l 248 1c6 27w 1e
ra 2l 1xz 4c 42 1e
c6 c 2hg 1e
9l 1a ra 13 9e
2hh
28 29 oy 2l 2ep 4z 7
91 75 he o6 fl 7
d4 29 dl 1a 10i 2hi 3g 5l
dt 29 9g 2l oy c ki bc 7
1km 29 dk 1a wz 3g 5l
kh 1a wz c zh 13 23w
28 2l 6d oy 3g 7x 7
2hj
m2 2l k3 1e
3x 32 km 1a 2a4 7 eo ug 1e
3x 3g 28 29 9k 1a 2t
bx 1a kx 13 ac xw 13 12t
xw 2l 60 2hk 7
91 3m c c6 9e
75 6s 1n0 1e
2hl
2hm
hv hw 4m 2v 1a 3e 8
28 2l 4k d4 1a 3e
d4 29 vw 29 1ce 29 dl c 4p 2g
dw 2l t7 1a mi
4m 2hn 1c6 af 1t 1z
e0 2l 28 3g e1 p0
2ho 2l dw 29 vw c 29a
e0
28 29 3c 2l zw 7
ow 32 12z 32 1r5 32 100 32 28 7
ow 2l dj c 33 2g
12z 2l 9o 3g 75 6o 7
1r5 2l qi o6 2x 1a 2w 2g
100 2l 4j 2hp 7
ge 1r5 3g 9k 1a 8j
2hq
8f dw 1a k6 13 gx
2hr or k6 7
wo d4 29 5a 1a 2hs
d4 29 5a 2l 6d k6 7 8 32 181
91 hh 2l 24h k6 1e
lg 1e8 1a 28 29 23u k6 3g 5e
1p 1a 2ac 7
2ht
84 32 22t 1a 5z 29 ha 3g 5l
h7 2l 2hu h7 7
2hu h7 2l xz 7 eo gw 3g p2 7
6e 2l 6q 7 eo le 7
6v gf 6e 13 2hv 23x
8t 3q r8 8u 7
3q c 5z c 2h9 7
2hw
8f 29 sa gf 10c 1a 8s
5a 3g 2hx ei 2cm
28 2l ut 13 2hy
3x 2l uu 32 b8 13 2hy
ut 2l 2hz 75 bd 7
91 pc 29 vw 2l 60 2i0 7
m8 2l 2he 1a ao
2i1
2i2
2i3
2i4 vh 29 d7 29 2i5 1a 19t
dl 29 9r 2l 2i6 132 d4 2q 2i7 2i8 1e
4m 29 9r 2l p1 7 eo dq vh 1a 27v
11c ei 283 1s9 17v 16 1w
dk 1a 2w ca 2d2 hw 2l 75 oo ff 5a 7
2i9 13 28a kq 13 6m 179
m8 1oi 1a uc 13 k7 2ia 32 17t 2g
2ib
2ic
2id
3h c 2ie 2if 2q 9o 13 lc 17v 16 1w
2ig 2l bk 1n 6o 16 2ih 1e
12z 1a gg 13 2f 1yp 13 2ii 1bd u
ms 13 2ij 2ik rv 5q 1n 5e
91 4m 2l 20m 2il 8z 2im
8q 3x 1a 2in 13 17c 28p
2io 29 1fp pb 32 2d4 75 2ac 7
2ip
2iq
2ir
8r 1a nw u2 c dw 1a 2is
ad 13 17l k0 13 ac vm
2it km 3g 1kp xd 9i 32 2iu
8r 1a km 2l 4z 15d 7
dk 29 5a 1a 2iv ni 2iw 2l 2ix r8 nw dw 7 2d 32 1c4
28 2l n4 29 dw 1a t6 16x c9 7
91 2iy ff bj 2ix c bc 9f 13 bs 25i
2iz
2j0
2j1
h3 2q 29 2j2 7
10 29 84 2q g4 89 h3 2l 8h 1a d3
10i 25a 13 1tn lc jc 7
mj ca hl 2l 2j3 29 24f 1a yg 5q 3g cu
1n4 32 2j4 2l 24f 1a 2j5 1z
m0 2q 2l 2j6 10t 8y af 2j7
1cu 5q 3g 14a gg c h8 1z
2j8
2j9
2ja
2jb 2l 28 3g h4 1a ud kw 10i 15y 13 131
2jb 3g 18p 2jc 1a s8 b3 9i 42 7
2jd 1n 2je rd 4j 2jf 2g
ho 68 th gq
2jg 1a k7 2jh ds 1a 174 179
2io 29 5a 1a na 16 5x 8b 2jd 145 2d 32 1c4
37 4f 28 1n 54 4f 1a 2ji 32 57
2jj
2jk
2jl
2jm 5z 29 h0 3g 5l
8q 2q 6v u8 62 2f 2g
8f 2l sa 20c 89 z2 wn bj 82 2l in 3g io 7
3x 1a 2jn 62 lc 10t af 1wh ah 3g 4r 32 1c4
wm ca 164 1a 2jo 5q 3g in 1a 2jp ok 42 7
16k 2l 60 cb 292 2f uw 1a 17z u2 7
h0 3g 124 fi 1a 8u 7
2jq
2jr
2js
g 1af 29 9r 29 xe 3g 1ih 2jt 2g
sa 29 23z 13 2ju 1n 1si xe 3g 2jv
2h0 2l mh 13 2f ca c9 9i 32 2iu
91 1my 28b cg 3l 3g 3m w1 3c 1e
3l 3g 1a5 c sa 1a 1fw wn 42 7
yz 2l 280 1n 20 32 2jw
28 2l 12 1a 1y 1z 32 181
2jx
2jy
2jz
ty 13 lc kw 28 2l 2k0 du 13 2ap 17v 16 2f ca
4d 2k1 1a 2k2 5q 2l 66 uf
109 sr a o6 46 143 13 2k3 5q 3g 280 1n uf
ho 2l d4 13 ce ca 1ag 1a 2d1 2k4 29 pc 1a ud
pc 29 2k5 2l b8 13 2k6 oy 29 w8 13 6b ym
1e2 du 29 n5 1a dq 6l sn 5a 1a 2l 2k7 19b
2k8 32 2k9 1a 28 lr 2l 5m 13 2ka ca c9 4f 1n 18m
2kb
2kc
2kd
vh 29 2ke 3g 2kf 8n 1a 8v 2l 9k c 2kg 17v 16 180
2kh 5y 3g 2ki 2kj 11c 2l 6a 2kk
1cr 2if yy ni 1cq 15r 207 o6 2l zu
9j 32 xx 29 2kl 3g 2km 2kn sa 20c 89 xb 1a mg 2ko
2eu 32 be 4a 2kp 13 lc 2ev 1n 2kq
dt c u6 8l 1a 196 1vd an 1a z7 5q 1a 4a
2kr 2ks 9i eo 1yt 13 2kt 1di 2ku ca
2kv
2kw
2kx
2ky 29 2kz 1a 2l 24y 29 13y rm 29 pc 3g uf
rm 3g 2l0 29 1af 1a 2l1 2l2 2l3 2l 24f 1a 166 13 16p k7 o3
1ac 2l 58 1n 23e 9i
3r 5p kw 166 13 2l4 5a 3g w1 1a 1ew 4z 32 1cq
2ky 1a 2iv ni 2l5 5q 2l 14r 4z 32 5u
hh 1iu 4f 1oi 29 130 3g bm ca 5q 1b3 uf 42 9i
5a 13 2l6 5q 3g 6d 2d1 pc 13 2l7 ca
2l8
2l9
2la
2lb 1d 12p 1v 1a fs ft
8f 2gn 4a fw 1a hi 3g uf 5q 3g 2lc
2ld 29 2le 3g ho 29 2lf 29 1a4 1a fs 2lg
fy 3g 2lh 26 13 2li 2lj 22 23
6j fw 13 6d i5 1a 2lk 2gn t
2ll 7 eo 2lm 29 fw 2l 2ln v0 kg 8
2ex 2l 2lo dl 1a 3m c fy lc 17v 16 15l
2lp
2lq
2lr
2ls 13 2ju 2q 11y 13 157 1i6
3l 29 17v 16 af 2lt lc 1ee c 2l l6
b2 yu 13 2lu 1n 1bd 2f 2lv 2lw 17v 16 ok
109 h7 2l 1hm 2l 56 2lx 4f 13 2ly 32 nh
nn 16 hi 13 2lz 1a 25d 17v 16 fs 2q b2 1h5 3g 2kq
6v 283 185 10t 2m0 1n 1ax 5q 29 ah 3g na 1ec
4m c 2l yc dl 29 2m1 3g 1n0 29 7q 1a fs ca
2m2
2m3
2m4
2m5 3g 1cq 10t 283 2kn e3 1a e4 24 16x
ea c 2m6 23h 1mw 1y3
2m7 11c 89 cz ca 2hi c 2m8 13 25h 5q 1a 4a
dk 29 ec c 2l 30 3g h0 62 13 2f wn
28 3g 2m9 13 2f ca 164 1n p3 2l 2a0 z0 13 2ma wn
11c 1a fs pc 13 z7 kw p3 1a 4w 32 mz 13 2mb
p3 2l 1hr 2mc 13 2f 13c 1yi
e3
2md
2me
pe ff 2mf 3g 2mg 1a 1n 1jd 7n 32 2mh 5a 2l 2mi wr
9t 11t 9s 1a 1y3 5y 2l 2ad 1a 1dc 2mj 16 2mk 180 15d o6 uf
c 2l 2ml 5y 2l 2v r8 2fy c9 19b 8
b6 1a 2l 5y 3g 2mm ni 2mn o9 29 mb 13 16p 2ko 5q 3g 2f7
5d 1n wd 5y 1a 1db 2mo 2mp 13 2mq 5a 1n 2mr 4z
109 2ms 2f ca 164 1a 2mt 2l 2mu 13 2mv 2f ca 32 1wc
1g3 5q 2l 2mw 5q c 2l 2d6 da 1a 2mx jc 29 5s 1a cj 19r
2my
2mz
2n0
2n1 29 1ce 3g 2n2 7b o6 pc 13 2n3 5q 1a 180
2n4 2q 2n5 2n6 1a 1k1 1go 1fh pc 9i
ig c hl 13 186 5a 3g 1jq 1a 2n7 2l3 2l 1mo 1mp qy 32 5u
2n8 2l 2n9 29 2na qt 4y 3g 4z 32 he 16 2nb
2nc 13 2nd 2ne 2q 2l 2nf mz 3g 2ng ca
32 2l 1xs lg 1gj 2l 67 2nh 1n lg pc c hl 13 za 2ni
2nj 32 qw 2nk 28 lr 2l 1v7 1a 2nl c9 4f 1n 18m
2nm
2nn
2no
fu c 1gs 13 2np 1n 2nq 2ko 5a 3g w1
7z 3g 4z t0 32 5u 10t 2nr 29 2ns 13 2nt t0 19b
28 2nu n4 1gs 13 2nv 1a 1lh 4a 5q 3g 280 1n uf
1on 2nw 2l fu 29 dl 1a 1ge 1a 21b 13 2nx xl 13 2ny wn
19e b3 13 2nz cb ff bj 2o0 1a 1v2 pw 2o1 gk
lg 1be 18p 1nu 29 2fn 3g 2o2 2as 5q 1n 2o3 pw 180
1gs 3g 4z bj 2l 4z 2o4 2o5 3g zz cb ff c9 9i
2o6
2o7
2o8
28 lr 29 2o9 1a 2oa 2ob 29 1gj 2l dp zm 2q 2oc zb
2od 1a 2l 2oe 29 2of 3g 2og 1gh r8 29 2oh 2l 1ev n0 4z
lg jc d7 c 2oi b3 13 on 32 5u 2oj 3g 2ok uf
1g1 2ol 1vd 1gh 1a xz 32 2l 1er
kp 1a 2om c rm 13 2on 2oo 1gj 29 2op 13 25g 5q 1n uf
na ff c9 2l 2oq cb o6 pw 2or 11t 2os 1a 1n 24b 13 2ot 5q 9i
2ou pw 208 b6 29 rm 1a 1n 2ov 3g uf
2o9
2of
2ow
w5 2l 2ox 2oy 1a 2oz 29 z0 13 2p0
2p1 2p2 16 2p3 u2 91 2p4 3g h 2p5 lc 4f 89 2l 2p6 1qf
2p7 u2 c 2cn 1a 4a 2p8 3g 1aj 13 2p9 5q 1pf uf
qt 32 1cl 2pa 3g 2pb 9i 32 nh u2 2l 2pc 4z
2pd 13 20a np 5d 1n 2pe 1v2 2l 2pf 3g 4z
2pg c9 2l 2ph kw 1a 2pi 2pj c 2l l6 19b 8
2pk 32 2l 2pl 13 2pm 1ax 2pn 1a cj 19r
2po
2pp
2pq
2oe 2pr 29 2ps 1a 1h3 2pt 29 2pu 2l 2pv 2pw 9i 32 2px 2as
nn 16 18u 1l3 13 2py 1a 5x 2pz 1a 19r 5q 2l 2q0
109 2q1 3g 2q2 2q3 13 2q4 lg 1ac 2l 2q5 2q6 o6 1pf uf
2q7 15r 1a 2q8 3g 2q9 c9 1n 2pt 1qj 2l 29 2qa 9i
2qb 2qc bj 2l pw 2qd 2qe 1ax
42 4a 2qf 13 17b 2qg 28 lr 1a b6 29 2qh 3g 2qi zb
2qj 32 2l 2qk lc 2ql c 2qm b3 ff c9 8 32
2qn
2qo
2qp
2qq 5q 2l 2qr 2qs 32 2qt 9i
9i eo 1po 13 6x wn 32 wi 5a 2l 2oo 2fb 1a 2qu 1a 1ew 4z
2qv 2l 2qw 2qx 1t1 l 5v 13 2qy
2qz 1jm b3 cb 3g 2r0 2r1 2mu 2l 1nf 1a 2r2 1ko
2r3 13 2r4 2r5 b3 2l 2r6 2f 1jm cj 4z 32 5u 5q 9i
h0 29 2r7 1a 2r8 2r9 3g 2ra 1n pw 2bp c9 1n 2rb 5q o6 uf
2rc 13 2rd 10t 5d 13 1jm 4f 13 2re
2rf
2rg
2rh
2f1 29 2ri 16 2rj 2rk 2rl 1a 2l 2rm 3g 2oo 2rn 1a 2ro
2dd 2rp 1a 2rq sa 2rr 2q 2rs 29 18e 2rt 3g 2fy
14c 29 24c 2ru 1b3 2rv 3r lg 1s3 1a 2rw
2rx 1fz c 2ry 1bz 29 mz 3g 1t4 29 2rz 2q 2s0 1fh
hh 2l 2s1 2q 2s2 wn 1a 1n 1jd 2s3 2ni xe o6 uf
9x 3g v9 11t 1wz 11t 2rr 2l 1r8 1n zz 4f 29 17v 16 2s4 1f2
28 2l 2s5 2s6 13 2s7 12 1a 2s8 1a vn
2s9
2sa
2sb
lg 2sc
4r 2sd
4u x
47
2se
2sf x
2sc 3g 4r x
2sg
2sh x
1us x
1pp
2si
1xr
192
2sj 9i
2sk 9i
8b 60
67 be
ek ds 9i
2sl
2sm
2sn
2so
67 26k
da 3g uf 2d
2sp
2sq
1md 2sr
66 y1 x
1c 1d
2ss x
82 1n 2st
2su
2sv
2sw
2sx
2sy
2sz
2t0
2t1
2t2
2t3
2t4
2t5
2t6
2t7
2t8
2t9
2ta
2tb
2tc
2td
2te
2tf
2tg
2th
2ti
2tj
2tk
e7
2tl
2tm
2tn
2to
2tp
2tq
2tr
2ts
2tt
2tu
2tv
2tw
2tx
2ty
2tz
2u0
2u1
2u2
2u3
2u4
2u5
2u6
2u7
2u8
2u9
2ua
2ub
2uc
2ud
2ue
2uf
2ug
2uh
2ui
8v 2uj
2uk 3g 2mi 2l 2ul 3g 2um
2un
1g3
19k
2uo
2up 1n 2uq li 32 ok
xb
2ur
2us
2ut
2uu
2uv
2uw
2ux
2uy
2uz
2v0
2v1
2v2
2v3
2v4
2v5
2v6
2v7
2v8
2v9
288
2va
2vb
2vc
2vd
2ve
2vf
2vg
2vh
2vi
2vj
2vk
1lu
2vl
2vm
2vn
2vo
2vp
2vq
168
2vr
2vs
2vt
2vu
2vv
11c
sa
2vw
8f
2vx
2vy
kl
kp
2vz
2w0
2w1
2w2`,
// kanji|Chinese-style readings|Japanese readings|meanings
kanji: `
一|いち、いつ|ひと、ひと(つ)|one, one radical (no.1)
七|しち|なな、なな(つ)、なの|seven
万|まん、ばん|よろず|ten thousand, 10,000
丈|じょう|たけ、だけ|length, ten shaku, measure
三|さん、ぞう|み、み(つ)、みっ(つ)|three
上|じょう、しょう、しゃん|うえ、うわ、かみ、あ(げる)|above, up
下|か、げ|した、しも、もと、さ(げる)|below, down, descend
不|ふ、ぶ||negative, non-, bad
与|よ|あた(える)、あずか(る)、くみ(する)、ともに|bestow, participate in, give
世|せい、せ、そう|よ|generation, world, society
両|りょう|てる、ふたつ|both, old Japanese coin, counter for carriages (e.g., in a train)
並|へい、ほう|な(み)、なみ、なら(べる)、なら(ぶ)|row, and, besides
中|ちゅう|なか、うち、あた(る)|in, inside, middle
丸|がん|まる、まる(める)、まる(い)|round, full (month), perfection
主|しゅ、す、しゅう|ぬし、おも、あるじ|lord, chief, master
久|きゅう、く|ひさ(しい)|long time, old story
乗|じょう、しょう|の(る)、の(り)、の(せる)|ride, power, multiplication
九|きゅう、く|ここの、ここの(つ)|nine
乱|らん、ろん|みだ(れる)、みだ(る)、みだ(す)、みだ|riot, war, disorder
乳|にゅう|ちち、ち|milk, breasts
乾|かん、けん|かわ(く)、かわ(かす)、ほ(す)、ひ(る)|drought, dry, dessicate
了|りょう||complete, finish
予|よ、しゃ|あらかじ(め)|beforehand, previous, myself
争|そう|あらそ(う)、いか(でか)|contend, dispute, argue
事|じ、ず|こと、つか(う)、つか(える)|matter, thing, fact
二|に、じ|ふた、ふた(つ)、ふたたび|two, two radical (no. 7)
互|ご|たが(い)、かたみ(に)|mutually, reciprocally, together
五|ご|いつ、いつ(つ)|five
亡|ぼう、もう|な(い)、な(き)、ほろ(びる)、ほろ(ぶ)|deceased, the late, dying
交|こう|まじ(わる)、まじ(える)、ま(じる)、まじ(る)|mingle, mixing, association
京|きょう、けい、きん|みやこ|capital, 10**16
人|じん、にん|ひと、り、と|person
今|こん、きん|いま|now
介|かい||jammed in, shellfish, mediate
仏|ぶつ、ふつ|ほとけ|Buddha, the dead, France
仕|し、じ|つか(える)|attend, doing, official
他|た|ほか|other, another, the others
付|ふ|つ(ける)、づ(ける)、つ(け)、づ(け)|adhere, attach, refer to
代|だい、たい|か(わる)、かわ(る)、かわ(り)、か(わり)|substitute, change, convert
令|れい||orders, laws, command
以|い|もっ(て)|by means of, because, in view of
仮|か、け|かり|sham, temporary, interim
仲|ちゅう|なか|go-between, relationship
件|けん|くだん|affair, case, matter
任|にん|まか(せる)、まか(す)|responsibility, duty, term
企|き|くわだ(てる)、たくら(む)|undertake, scheme, design
休|きゅう|やす(む)、やす(まる)、やす(める)|rest, day off, retire
会|かい、え|あ(う)、あ(わせる)、あつ(まる)|meeting, meet, party
伝|でん、てん|つた(わる)、つた(える)、つた(う)、つだ(う)|transmit, go along, walk along
伴|はん、ばん|ともな(う)|consort, accompany, bring with
伸|しん|の(びる)、の(ばす)、の(べる)、の(す)|expand, stretch, extend
伺|し|うかが(う)|pay respects, visit, ask
似|じ|に(る)、ひ(る)|becoming, resemble, counterfeit
位|い|くらい、ぐらい|rank, grade, throne
低|てい|ひく(い)、ひく(める)、ひく(まる)|lower, short, humble
住|じゅう、ぢゅう、ちゅう|す(む)、す(まう)、ず(まい)|dwell, reside, live
体|たい、てい|からだ、かたち|body, substance, object
何|か|なに、なん|what
余|よ|あま(る)、あま(り)、あま(す)、あんま(り)|too much, myself, surplus
作|さく、さ|つく(る)、つく(り)、づく(り)|make, production, prepare
使|し|つか(う)、つか(い)、づか(い)|use, send on a mission, order
例|れい|たと(える)|example, custom, usage
供|きょう、く、くう|そな(える)、とも、ども|submit, offer, present
依|い、え|よ(る)|reliant, depend on, consequently
価|か、け|あたい|value, price
便|べん、びん|たよ(り)|convenience, facility, excrement
係|けい|かか(る)、かかり、がかり、かか(わる)|person in charge, connection, duty
保|ほ、ほう|たも(つ)|protect, guarantee, keep
信|しん||faith, truth, fidelity
修|しゅう、しゅ|おさ(める)、おさ(まる)|discipline, conduct oneself well, study
個|こ、か||individual, counter for articles
倍|ばい||double, twice, times
倒|とう|たお(れる)、だお(れ)、たお(す)、さかさま|overthrow, fall, collapse
候|こう|そうろう|climate, season, weather
借|しゃく|か(りる)|borrow, rent
値|ち|ね、あたい|price, cost, value
偉|い|えら(い)|admirable, greatness, remarkable
停|てい|と(める)、と(まる)|halt, stopping
健|けん|すこ(やか)|healthy, health, strength
側|そく|かわ、がわ、そば|side, lean, oppose
偶|ぐう|たま|accidentally, even number, couple
傘|さん|かさ|umbrella
備|び|そな(える)、そな(わる)、つぶさ(に)|equip, provision, preparation
催|さい|もよう(す)、もよお(す)|sponsor, hold (a meeting), give (a dinner)
傷|しょう|きず、いた(む)、いた(める)|wound, hurt, injure
傾|けい|かたむ(く)、かたむ(ける)、かたぶ(く)、かた(げる)|lean, incline, tilt
働|どう|はたら(く)|work, (kokuji)
像|ぞう||statue, picture, image
僚|りょう||colleague, official, companion
儀|ぎ||ceremony, rule, affair
億|おく||hundred million, 10**8
償|しょう|つぐな(う)|reparation, make up for, recompense
優|ゆう、う|やさ(しい)、すぐ(れる)、まさ(る)|tenderness, excel, surpass
元|げん、がん|もと|beginning, former time, origin
兄|けい、きょう|あに|elder brother, big brother
充|じゅう|あ(てる)、み(たす)|allot, fill
兆|ちょう|きざ(す)、きざ(し)|portent, 10**12, trillion
先|せん|さき、ま(ず)|before, ahead, previous
光|こう|ひか(る)、ひかり|ray, light
免|めん|まぬか(れる)、まぬが(れる)|excuse, dismissal
児|じ、に、げい|こ、っこ|newborn babe, child, young of animals
党|とう|なかま、むら|party, faction, clique
入|にゅう、じゅ|い(る)、い(り)、い(れる)、い(れ)|enter, insert
全|ぜん|まった(く)、すべ(て)|whole, entire, all
八|はち|や、や(つ)、やっ(つ)、よう|eight, eight radical (no. 12)
公|こう、く|おおやけ|public, prince, official
六|ろく、りく|む、む(つ)、むっ(つ)、むい|six
共|きょう|とも、とも(に)、ども|together, both, neither
兵|へい、ひょう|つわもの|soldier, private, troops
具|ぐ|そな(える)、つぶさ(に)|tool, utensil, means
兼|けん|か(ねる)|concurrently, and, beforehand
内|ない、だい|うち|inside, within, between
円|えん|まる(い)、まる、まど、まど(か)|circle, yen, round
冊|さつ、さく|ふみ|tome, counter for books, volume
再|さい、さ|ふたた(び)|again, twice, second time
冗|じょう||superfluous, uselessness
写|しゃ、じゃ|うつ(す)、うつ(る)、うつ、うつ(し)|copy, be photographed, describe
冬|とう|ふゆ|winter
冷|れい|つめ(たい)、ひ(える)、ひ(や)、ひ(ややか)|cool, cold (beer, person), chill
凍|とう|こお(る)、こご(える)、こご(る)、い(てる)|frozen, congeal, refrigerate
処|しょ|ところ、こ、お(る)|dispose, manage, deal with
出|しゅつ、すい|で(る)、で、だ(す)、い(でる)|exit, leave, go out
函|かん|はこ、い(れる)|box (archaic)
分|ぶん、ふん、ぶ|わ(ける)、わ(け)、わ(かれる)、わ(かる)|part, minute of time, segment
切|せつ、さい|き(る)、き(り)、ぎ(り)、き(れる)|cut, cutoff, be sharp
刊|かん||publish, carve, engrave
列|れつ、れ||file, row, rank
初|しょ|はじ(め)、はじ(めて)、はつ、うい|first time, beginning
判|はん、ばん|わか(る)|judgement, signature, stamp
別|べつ|わか(れる)、わ(ける)|separate, branch off, diverge
利|り|き(く)|profit, advantage, benefit
到|とう|いた(る)|arrival, proceed, reach
制|せい||system, law, rule
刷|さつ|す(る)、ず(り)、ずり、は(く)|printing, print, brush
券|けん||ticket
刺|し|さ(す)、さ(さる)、さ(し)、さし|thorn, pierce, stab
刻|こく|きざ(む)、きざ(み)|engrave, cut fine, chop
則|そく|のっと(る)|rule, follow, based on
削|さく|けず(る)、はつ(る)、そ(ぐ)|plane, sharpen, whittle
前|ぜん|まえ|in front, before
剣|けん|つるぎ|sabre, sword, blade
副|ふく||vice-, assistant, aide
割|かつ|わ(る)、わり、わ(り)、わ(れる)|proportion, comparatively, divide
創|そう、しょう|つく(る)、はじ(める)、きず、けず(しける)|genesis, wound, injury
劇|げき||drama, play
力|りょく、りき、りい|ちから|power, strength, strong
功|こう、く|いさお|achievement, merits, success
加|か|くわ(える)、くわ(わる)|add, addition, increase
助|じょ|たす(ける)、たす(かる)、す(ける)、すけ|help, rescue, assist
努|ど|つと(める)|toil, diligent, as much as possible
励|れい|はげ(む)、はげ(ます)|encourage, be diligent, inspire
労|ろう|ろう(する)、いたわ(る)、いた(ずき)、ねぎら|labor, thank for, reward for
効|こう|き(く)、ききめ、なら(う)|merit, efficacy, efficiency
勇|ゆう|いさ(む)|courage, cheer up, be in high spirits
勉|べん|つと(める)|exertion, endeavour, encourage
動|どう|うご(く)、うご(かす)|move, motion, change
務|む|つと(める)|task, duties
勝|しょう|か(つ)、が(ち)、まさ(る)、すぐ(れる)|victory, win, prevail
募|ぼ|つの(る)|recruit, campaign, gather (contributions)
勢|せい、ぜい|いきお(い)、はずみ|forces, energy, military strength
勤|きん、ごん|つと(める)、づと(め)、つと(まる)、いそ(しむ)|diligence, become employed, serve
勧|かん、けん|すす(める)|persuade, recommend, advise
包|ほう|つつ(む)、くる(む)|wrap, pack up, cover
化|か、け|ば(ける)、ば(かす)、ふ(ける)、け(する)|change, take the form of, influence
北|ほく|きた|north
匹|ひつ|ひき|equal, head, counter for small animals
区|く、おう、こう||ward, district
医|い|い(やす)、い(する)、くすし|doctor, medicine
十|じゅう、じっ、じゅっ|とお、と、そ|ten
千|せん|ち|thousand
午|ご|うま|noon, sign of the horse, 11AM-1PM
半|はん|なか(ば)|half, middle, odd number
卒|そつ、しゅつ|そっ(する)、お(える)、お(わる)、ついに|graduate, soldier, private
卓|たく||eminent, table, desk
協|きょう||co-, cooperation
南|なん、な|みなみ|south
単|たん|ひとえ|simple, one, single
占|せん|し(める)、うらな(う)|fortune-telling, divining, forecasting
印|いん|しるし、じるし、しる(す)|stamp, seal, mark
危|き|あぶ(ない)、あや(うい)、あや(ぶむ)|dangerous, fear, uneasy
即|そく|つ(く)、つ(ける)、すなわ(ち)|instant, namely, as is
却|きゃく|かえ(って)、しりぞ(く)、しりぞ(ける)|instead, on the contrary, rather
卵|らん|たまご|egg, ovum, spawn
厚|こう|あつ(い)、あか|thick, heavy, rich
原|げん|はら|meadow, original, primitive
厳|げん、ごん|おごそ(か)、きび(しい)、いか(めしい)、いつくし|stern, strictness, severity
去|きょ、こ|さ(る)|gone, past, quit
参|さん、しん|まい(る)、まい、まじわる、みつ|nonplussed, three (in documents), going
及|きゅう|およ(ぶ)、およ(び)、および、およ(ぼす)|reach out, exert, exercise
友|ゆう|とも|friend
双|そう|ふた、たぐい、ならぶ、ふたつ|pair, set, comparison
反|はん、ほん、たん|そ(る)、そ(らす)、かえ(す)、かえ(る)|anti-
収|しゅう|おさ(める)、おさ(まる)|income, obtain, reap
叔|しゅく||uncle, youth
取|しゅ|と(る)、と(り)、とり、ど(り)|take, fetch, take up
受|じゅ|う(ける)、う(け)、う(かる)|accept, undergo, answer (phone)
口|こう、く|くち|mouth
古|こ|ふる(い)、ふる、ふる(す)|old
叫|きょう|さけ(ぶ)|shout, exclaim, yell
召|しょう|め(す)|seduce, call, send for
可|か、こく|べ(き)、べ(し)|can, passable, mustn't
台|だい、たい|うてな、われ、つかさ|pedestal, a stand, counter for machines and vehicles
史|し||history, chronicle
右|う、ゆう|みぎ|right
号|ごう|さけ(ぶ)、よびな|nickname, number, item
司|し|つかさど(る)|director, official, govt office
各|かく|おのおの|each, every, either
合|ごう、がっ、かっ|あ(う)、あ(い)、あい、あ(わす)|fit, suit, join
同|どう|おな(じ)|same, agree, equal
名|めい、みょう|な|name, noted, distinguished
吐|と|は(く)、つ(く)|spit, vomit, belch
向|こう|む(く)、む(い)、む(き)、む(ける)|yonder, facing, beyond
君|くん|きみ、ぎみ|mister, you, ruler
否|ひ|いな、いや|negate, no, noes
含|がん|ふく(む)、ふく(める)|contain, include, hold in the mouth
吸|きゅう|す(う)|suck, imbibe, inhale
吹|すい|ふ(く)|blow, breathe, puff
呂|ろ、りょ|せぼね|spine, backbone
告|こく|つ(げる)|revelation, tell, inform
周|しゅう|まわ(り)|circumference, circuit, lap
味|み|あじ、あじ(わう)|flavor, taste
呼|こ|よ(ぶ)|call, call out to, invite
命|めい、みょう|いのち|fate, command, decree
和|わ、お、か|やわ(らぐ)、やわ(らげる)、なご(む)、なご(やか)|harmony, Japanese style, peace
咲|しょう|さ(く)、ざき|blossom, bloom
咳|かい、がい|せ(く)、しわぶ(く)、せき、しわぶき|cough, clear throat
品|ひん、ほん|しな|goods, refinement, dignity
員|いん||employee, member, number
唱|しょう|とな(える)|chant, recite, call upon
唸|てん|うな(る)、うなり|groan, roar
商|しょう|あきな(う)|make a deal, selling, dealing in
問|もん|と(う)、と(い)、とん|question, ask, problem
善|ぜん|よ(い)、い(い)、よ(く)、よし(とする)|virtuous, good, goodness
喜|き|よろこ(ぶ)、よろこ(ばす)|rejoice, take pleasure in
喧|けん|やかま(しい)、かまびす(しい)|noisy, boisterous
喫|きつ|の(む)|consume, eat, drink
営|えい|いとな(む)、いとな(み)|occupation, camp, perform
嘆|たん|なげ(く)、なげ(かわしい)|sigh, lament, moan
嘘|きょ、こ|うそ、ふ(く)|lie, falsehood
噂|そん|うわさ|rumor, gossip, hearsay
器|き|うつわ|utensil, vessel, receptacle
四|し|よ、よ(つ)、よっ(つ)、よん|four
回|かい、え|まわ(る)、まわ(り)、まわ(す)、まわ(し)|-times, round, game
因|いん|よ(る)、ちな(む)|cause, factor, be associated with
団|だん、とん|かたまり、まる(い)|group, association
困|こん|こま(る)|quandary, become distressed, annoyed
囲|い|かこ(む)、かこ(う)、かこ(い)|surround, besiege, store
図|ず、と|え、はか(る)|map, drawing, plan
固|こ|かた(める)、かた(まる)、かた(まり)、かた(い)|harden, set, clot
国|こく|くに|country
園|えん|その|park, garden, yard
土|ど、と|つち|soil, earth, ground
圧|あつ、えん、おう|お(す)、へ(す)、おさ(える)、お(さえる)|pressure, push, overwhelm
在|ざい|あ(る)|exist, outskirts, suburbs
地|ち、じ||ground, earth
坂|はん|さか|slope, incline, hill
均|きん|なら(す)|level, average
坊|ぼう、ぼっ||boy, priest's residence, priest
型|けい|かた、がた|mould, type, model
埋|まい|う(める)、う(まる)、う(もれる)、うず(める)|bury, be filled up, embedded
城|じょう、せい|しろ|castle
域|いき||range, region, limits
基|き|もと、もとい|fundamentals, radical (chem), counter for machines
堂|どう||public chamber, hall
堪|かん、たん|た(える)、たま(る)、こら(える)、こた(える)|withstand, endure, support
報|ほう|むく(いる)|report, news, reward
場|じょう、ちょう|ば|location, place
塔|とう||pagoda, tower, steeple
塗|と|ぬ(る)、ぬ(り)、まみ(れる)|paint, plaster, daub
塩|えん|しお|salt
塵|ちん、じん|ちり、ごみ|dust, trash, garbage
境|きょう、けい|さかい|boundary, border, region
増|ぞう|ま(す)、ま(し)、ふ(える)、ふ(やす)|increase, add, augment
壁|へき|かべ|wall, lining (stomach), fence
壊|かい、え|こわ(す)、こわ(れる)、やぶ(る)|demolition, break, destroy
士|し|さむらい|gentleman, scholar, samurai
声|せい、しょう|こえ、こわ|voice
売|ばい|う(る)、う(れる)|sell
変|へん|か(わる)、か(わり)、か(える)|unusual, change, strange
夏|か、が、げ|なつ|summer
夕|せき|ゆう|evening
外|がい、げ|そと、ほか、はず(す)、はず(れる)|outside
多|た|おお(い)、まさ(に)、まさ(る)|many, frequent, much
夜|や|よ、よる|night, evening
夢|む、ぼう|ゆめ、ゆめ(みる)、くら(い)|dream, vision, illusion
大|だい、たい|おお、おお(きい)、おお(いに)|large, big
天|てん|あまつ、あめ、あま|heavens, sky, imperial
太|たい、た|ふと(い)、ふと(る)|plump, thick, big around
夫|ふ、ふう、ぶ|おっと、それ|husband, man
央|おう||center, middle
失|しつ|うしな(う)、う(せる)|lose, error, fault
奥|おう|おく、おく(まる)、くま|heart, interior
女|じょ、にょ、にょう|おんな、め|woman, female
好|こう|この(む)、す(く)、よ(い)、い(い)|fond, pleasing, like something
如|じょ、にょ|ごと(し)|likeness, like, such as
妊|にん、じん|はら(む)、みごも(る)|pregnancy
妙|みょう、びょう|たえ|exquisite, strange, queer
妹|まい|いもうと|younger sister
妻|さい|つま|wife, spouse
姉|し|あね、はは|elder sister
始|し|はじ(める)、はじ(まる)|commence, begin
姓|せい、しょう||surname
委|い|ゆだ(ねる)|committee, entrust to, leave to
娘|じょう|むすめ、こ|daughter, girl
娠|しん||with child, pregnancy
婚|こん||marriage
婦|ふ|よめ|lady, woman, wife
嫌|けん、げん|きら(う)、きら(い)、いや|dislike, detest, hate
嬉|き|うれ(しい)、たの(しむ)|glad, pleased, rejoice
子|し、す、つ|こ、ね|child, sign of the rat, 11PM-1AM
字|じ|あざ、あざな、な|character, letter, word
存|そん、ぞん|ながら(える)、あ(る)、たも(つ)、と(う)|exist, suppose, be aware of
季|き||seasons
学|がく|まな(ぶ)|study, learning, science
孫|そん|まご|grandchild, descendants
宅|たく||home, house, residence
宇|う||eaves, roof, house
守|しゅ、す|まも(る)、まも(り)、もり、かみ|guard, protect, defend
安|あん|やす(い)、やす(まる)、やす、やす(らか)|relax, cheap, low
完|かん||perfect, completion, end
官|かん||bureaucrat, the government, organ
定|てい、じょう|さだ(める)、さだ(まる)、さだ(か)|determine, fix, establish
宝|ほう|たから|treasure, wealth, valuables
実|じつ、しつ|み、みの(る)、まこと、みの|reality, truth, seed
客|きゃく、かく||guest, visitor, customer
室|しつ|むろ|room, apartment, chamber
害|がい||harm, injury
家|か、け|いえ、や、うち|house, home, family
容|よう|い(れる)|contain, form, looks
宿|しゅく|やど、やど(る)、やど(す)|inn, lodging, relay station
寂|じゃく、せき|さび、さび(しい)、さび(れる)、さみ(しい)|loneliness, quietly, mellow
寄|き|よ(る)、よ(り)、よ(せる)|draw near, stop in, bring near
富|ふ、ふう|と(む)、とみ|wealth, enrich, abundant
寒|かん|さむ(い)|cold
寝|しん|ね(る)、ね(かす)、い(ぬ)、みたまや|lie down, sleep, rest
察|さつ||guess, presume, surmise
寺|じ|てら|Buddhist temple
対|たい、つい|あいて、こた(える)、そろ(い)、つれあ(い)|vis-a-vis, opposite, even
寿|じゅ、す、しゅう|ことぶき、ことぶ(く)、ことほ(ぐ)|longevity, congratulations, one's natural life
封|ふう、ほう||seal, closing
専|せん|もっぱ(ら)|specialty, exclusive, mainly
将|しょう、そう|まさ(に)、はた、まさ、ひきい(る)|leader, commander, general
尊|そん|たっと(い)、とうと(い)、たっと(ぶ)、とうと(ぶ)|revered, valuable, precious
導|どう|みちび(く)|guidance, leading, conduct
小|しょう|ちい(さい)、こ、お、さ|little, small
少|しょう|すく(ない)、すこ(し)|few, little
局|きょく|つぼね|bureau, board, office
居|きょ、こ|い(る)、い、お(る)|reside, to be, exist
屈|くつ|かが(む)、かが(める)|yield, bend, flinch
届|かい|とど(ける)、とど(け)、とど(く)|deliver, reach, arrive
屋|おく|や|roof, house, shop
層|そう||stratum, social class, layer
山|さん、せん|やま|mountain
岩|がん|いわ|boulder, rock, cliff
岸|がん|きし|beach
島|とう|しま|island
川|せん|かわ|stream, river, river or three-stroke river radical (no. 47)
州|しゅう、す|す|state, province
工|こう、く、ぐ||craft, construction, katakana e radical (no. 48)
左|さ、しゃ|ひだり|left
巨|きょ||gigantic, big, large
差|さ|さ(す)、さ(し)|distinction, difference, variation
巻|かん、けん|ま(く)、まき、ま(き)|scroll, volume, book
市|し|いち|market, city, town
布|ふ、ほ|ぬの、し(く)、きれ|linen, cloth, spread
希|き、け|まれ、こいねが(う)|hope, beg, request
師|し|いくさ|expert, teacher, master
席|せき|むしろ|seat, mat, occasion
帯|たい|お(びる)、おび|sash, belt, obi
帰|き|かえ(る)、かえ(す)、おく(る)、とつ(ぐ)|homecoming, arrive at, lead to
常|じょう|つね、とこ|usual, ordinary, normal
帽|ぼう、もう|ずきん、おお(う)|cap, headgear
幅|ふく|はば|hanging scroll, width
干|かん|ほ(す)、ほ(し)、ぼ(し)、ひ(る)|dry, parch, ebb
平|へい、びょう、ひょう|たい(ら)、たい(らげる)、ひら|even, flat, peace
年|ねん|とし|year, counter for years
幸|こう|さいわ(い)、さち、しあわ(せ)|happiness, blessing, fortune
幼|よう|おさな(い)|infancy, childhood
幾|き|いく、いく(つ)、いく(ら)|how many, how much, how far
庁|ちょう、てい|やくしょ|government office
広|こう|ひろ(い)、ひろ(まる)、ひろ(める)、ひろ(がる)|wide, broad, spacious
床|しょう|とこ、ゆか|bed, counter for beds, floor
底|てい|そこ|bottom, sole, depth
店|てん|みせ、たな|store, shop
府|ふ||borough, urban prefecture, govt office
度|ど、と、たく|たび、た(い)|degrees, occurrence, time
座|ざ|すわ(る)|squat, seat, cushion
庫|こ、く|くら|warehouse, storehouse
庭|てい|にわ|courtyard, garden, yard
康|こう||ease, peace
延|えん|の(びる)、の(べる)、の(べ)、の(ばす)|prolong, stretching
建|けん、こん|た(てる)、た(て)、だ(て)、た(つ)|build
弁|べん、へん|かんむり、わきま(える)、わ(ける)、はなびら|valve, petal, braid
式|しき||style, ceremony, rite
引|いん|ひ(く)、ひ(ける)|pull, tug, jerk
弟|てい、だい、で|おとうと|younger brother, faithful service to elders
弱|じゃく|よわ(い)、よわ(る)、よわ(まる)、よわ(める)|weak, frail
張|ちょう|は(る)、は(り)、ば(り)|lengthen, counter for bows & stringed instruments, stretch
強|きょう、ごう|つよ(い)、つよ(まる)、つよ(める)、し(いる)|strong
弾|だん、たん|ひ(く)、ひ(き)、はず(む)、たま|bullet, twang, flip
当|とう|あ(たる)、あ(たり)、あ(てる)、あ(て)|hit, right, appropriate
形|けい、ぎょう|かた、がた、かたち、なり|shape, form, style
影|えい|かげ|shadow, silhouette, phantom
役|やく、えき||duty, war, campaign
彼|ひ|かれ、かの、か(の)|he, that, the
往|おう|い(く)、いにしえ、さき(に)、ゆ(く)|journey, travel, chase away
待|たい|ま(つ)、ま(ち)|wait, depend on
律|りつ、りち、れつ||rhythm, law, regulation
後|ご、こう|のち、うし(ろ)、うしろ、あと|behind, back, later
徒|と|いたずら、あだ|on foot, junior, emptiness
得|とく|え(る)、う(る)|gain, get, find
御|ぎょ、ご|おん、お、み|honorable, manipulate, govern
復|ふく|また|restore, return to, revert
微|び|かす(か)|delicate, minuteness, insignificance
徹|てつ||penetrate, clear, pierce
心|しん|こころ、ごころ|heart, mind, spirit
必|ひつ|かなら(ず)|invariably, certain, inevitable
忘|ぼう|わす(れる)|forget
忙|ぼう、もう|いそが(しい)、せわ(しい)、おそ(れる)、うれえるさま|busy, occupied, restless
応|おう、よう、-のう|あた(る)、まさに、こた(える)|apply, answer, yes
快|かい|こころよ(い)|cheerful, pleasant, agreeable
念|ねん||wish, sense, idea
怒|ど、ぬ|いか(る)、おこ(る)|angry, be offended
怖|ふ、ほ|こわ(い)、こわ(がる)、お(じる)、おそ(れる)|dreadful, be frightened, fearful
思|し|おも(う)、おもえら(く)、おぼ(す)|think
怠|たい|おこた(る)、なま(ける)|neglect, laziness
急|きゅう|いそ(ぐ)、いそ(ぎ)、せ(く)|hurry, emergency, sudden
性|せい、しょう|さが|sex, gender, nature
恋|れん|こ(う)、こい、こい(しい)|romance, in love, yearn for
恐|きょう|おそ(れる)、おそ(る)、おそ(ろしい)、こわ(い)|fear, dread, awe
恥|ち|は(じる)、はじ、は(じらう)、は(ずかしい)|shame, dishonor
息|そく|いき|breath, respiration, son
悔|かい|く(いる)、く(やむ)、くや(しい)|repent, regret
患|かん|わずら(う)|afflicted, disease, suffer from
悩|のう|なや(む)、なや(ます)、なや(ましい)、なやみ|trouble, worry, in pain
悪|あく、お|わる(い)、わる、あ(し)、にく(い)|bad, vice, rascal
悲|ひ|かな(しい)、かな(しむ)|grieve, sad, deplore
情|じょう、せい|なさ(け)|feelings, emotion, passion
惑|わく|まど(う)|beguile, delusion, perplexity
惜|せき|お(しい)、お(しむ)|pity, be sparing of, frugal
想|そう、そ|おも(う)|concept, think, idea
愁|しゅう|うれ(える)、うれ(い)|distress, grieve, lament
意|い||idea, mind, heart
愛|あい|いと(しい)、かな(しい)、め(でる)、お(しむ)|love, affection, favourite
感|かん||emotion, feeling, sensation
態|たい|わざ(と)|attitude, condition, figure
慎|しん|つつし(む)、つつ(ましい)、つつし、つつし(み)|humility, be careful, discreet
慣|かん|な(れる)、な(らす)|accustomed, get used to, become experienced
慮|りょ|おもんぱく(る)、おもんぱか(る)|prudence, thought, concern
憎|ぞう|にく(む)、にく(い)、にく(らしい)、にく(しみ)|hate, detest
憩|けい|いこ(い)、いこ(う)|recess, rest, relax
憶|おく||recollection, think, remember
懸|けん、け|か(ける)、か(かる)|state of suspension, hang, depend
成|せい、じょう|な(る)、な(す)|turn into, become, get
戦|せん|いくさ、たたか(う)、おのの(く)、そよ(ぐ)|war, battle, match
戸|こ|と|door, counter for houses, door radical (no. 63)
戻|れい|もど(す)、もど(る)|re-, return, revert
所|しょ|ところ、どころ、とこ|place, extent
手|しゅ、ず|て、た|hand
才|さい||genius, years old, cubic shaku
打|だ、だーす|う(つ)、う(ち)、ぶ(つ)|strike, hit, knock
払|ふつ、ひつ、ほつ|はら(う)、はら(い)、ばら(い)|pay, clear out, prune
承|しょう、じょう|うけたまわ(る)、う(ける)|acquiesce, hear, listen to
技|ぎ|わざ|skill, art, craft
投|とう|な(げる)、な(げ)|throw, discard, abandon
折|せつ、しゃく|お(る)、おり、お(り)、お(れる)|fold, break, fracture
抜|ばつ、はつ、はい|ぬ(く)、ぬ(き)、ぬ(ける)、ぬ(かす)|slip out, extract, pull out
択|たく|えら(ぶ)|choose, select, elect
抱|ほう|だ(く)、いだ(く)、かか(える)|embrace, hug, hold in arms
抵|てい||resist, reach, touch
押|おう|お(す)、お(し)、お(っ)、お(さえる)|push, stop, check
担|たん|かつ(ぐ)、にな(う)|shouldering, carry, raise
招|しょう|まね(く)|beckon, invite, summon
拝|はい|おが(む)、おろが(む)|worship, adore, pray to
拠|きょ、こ|よ(る)|foothold, based on, follow
拾|しゅう、じゅう|ひろ(う)|pick up, gather, find
持|じ|も(つ)、も(ち)、も(てる)|hold, have
指|し|ゆび、さ(す)、さ(し)|finger, point to, indicate
挙|きょ|あ(げる)、あ(がる)、こぞ(る)|raise, plan, project
挟|きょう、しょう|はさ(む)、はさ(まる)、わきばさ(む)、さしはさ(む)|pinch, between
振|しん|ふ(る)、ふ(れる)、ふ(るう)|shake, wave, wag
捕|ほ|と(らえる)、と(らわれる)、と(る)、とら(える)|catch, capture
捜|そう、しゅ、しゅう|さが(す)|search, look for, locate
捨|しゃ|す(てる)|discard, throw away, abandon
掃|そう、しゅ|は(く)|sweep, brush
授|じゅ|さず(ける)、さず(かる)|impart, instruct, grant
掘|くつ|ほ(る)|dig, delve, excavate
掛|かい、けい|か(ける)、か(け)、が(け)、か(かる)|hang, suspend, depend
採|さい|と(る)|pick, take, fetch
探|たん|さぐ(る)、さが(す)|grope, search, look for
接|せつ、しょう|つ(ぐ)|touch, contact, adjoin
控|こう|ひか(える)、ひか(え)|withdraw, draw in, hold back
描|びょう|えが(く)、か(く)|sketch, compose, write
提|てい、ちょう、だい|さ(げる)|propose, take along, carry in hand
換|かん|か(える)、か(わる)|interchange, period, change
援|えん||abet, help, save
揺|よう|ゆ(れる)、ゆ(る)、ゆ(らぐ)、ゆ(るぐ)|swing, shake, sway
損|そん|そこ(なう)、そこな(う)、そこ(ねる)|damage, loss, disadvantage
携|けい|たずさ(える)、たずさ(わる)|portable, carry (in hand), armed with
撮|さつ|と(る)、つま(む)、ど(り)|snapshot, take pictures
支|し|ささ(える)、つか(える)、か(う)|branch, support, sustain
改|かい|あらた(める)、あらた(まる)|reformation, change, modify
攻|こう|せ(める)|aggression, attack, criticize
放|ほう|はな(す)、っぱな(し)、はな(つ)、はな(れる)|set free, release, fire
政|せい、しょう|まつりごと、まん|politics, government
故|こ|ゆえ、ふる(い)、もと|happenstance, especially, intentionally
救|きゅう|すく(う)|salvation, save, help
敗|はい|やぶ(れる)|failure, defeat, reversal
教|きょう|おし(える)、おそ(わる)|teach, faith, doctrine
散|さん|ち(る)、ち(らす)、ち(らかす)、ち(らかる)|scatter, disperse, spend
敬|けい、きょう|うやま(う)|awe, respect, honor
数|すう、す、さく|かず、かぞ(える)、しばしば、せ(める)|number, strength, fate
整|せい|ととの(える)、ととの(う)|organize, arranging, tune
敵|てき|かたき、あだ、かな(う)|enemy, foe, opponent
文|ぶん、もん|ふみ、あや|sentence, literature, style
料|りょう||fee, materials
断|だん|た(つ)、ことわ(る)、さだ(める)|severance, decline, refuse
新|しん|あたら(しい)、あら(た)、あら、にい|new
方|ほう|かた、がた|direction, person, alternative
施|し、せ|ほどこ(す)|give, bestow, perform
旅|りょ|たび|trip, travel
族|ぞく||tribe, family
日|にち、じつ|ひ、び、か|day, sun, Japan
旧|きゅう|ふる(い)、もと|old times, old things, old friend
早|そう、さっ|はや(い)、はや、はや(まる)、はや(める)|early, fast
昇|しょう|のぼ(る)|rise up
明|めい、みょう、みん|あ(かり)、あか(るい)、あか(るむ)、あか(らむ)|bright, light
易|えき、い|やさ(しい)、やす(い)|easy, ready to, simple
昔|せき、しゃく|むかし|once upon a time, antiquity, old times
星|せい、しょう|ほし、ぼし|star, spot, dot
映|えい|うつ(る)、うつ(す)、は(える)、ば(え)|reflect, reflection, projection
春|しゅん|はる|springtime, spring (season)
昨|さく||yesterday, previous
昼|ちゅう|ひる|daytime, noon
時|じ|とき、どき|time, hour
晩|ばん||nightfall, night
普|ふ|あまね(く)、あまねし|universal, wide(ly), generally
景|けい||scenery, view
晴|せい|は(れる)、は(れ)、ば(れ)、は(らす)|clear up
暇|か|ひま、いとま|spare time, rest, leisure
暑|しょ|あつ(い)|sultry, hot, summer heat
暖|だん、のん|あたた(か)、あたた(かい)、あたた(まる)、あたた(める)|warmth
暗|あん|くら(い)、くら(む)、くれ(る)|darkness, disappear, shade
暮|ぼ|く(れる)、く(らす)|evening, twilight, season's end
暴|ぼう、ばく|あば(く)、あば(れる)|outburst, rave, fret
曇|どん|くも(る)|cloudy weather, cloud up
曜|よう||weekday
曲|きょく|ま(がる)、ま(げる)、くま|bend, music, melody
更|こう|さら、さら(に)、ふ(ける)、ふ(かす)|grow late, night watch, sit up late
書|しょ|か(く)、が(き)、がき|write
替|たい|か(える)、か(え)、か(わる)|exchange, spare, substitute
最|さい、しゅ|もっと(も)、つま|utmost, most, extreme
月|げつ、がつ|つき|month, moon
有|ゆう、う|あ(る)|possess, have, exist
服|ふく||clothing, admit, obey
望|ぼう、もう|のぞ(む)、もち|ambition, full moon, hope
朝|ちょう|あさ|morning, dynasty, regime
期|き、ご||period, time, date
木|ぼく、もく|き、こ|tree, wood
未|み、び|いま(だ)、ま(だ)、ひつじ|un-, not yet, hitherto
末|まつ、ばつ|すえ、うら、うれ|end, close, tip
本|ほん|もと|book, present, main
札|さつ|ふだ|tag, paper money, counter for bonds
机|き|つくえ|desk, table
材|ざい||lumber, log, timber
村|そん|むら|village, town
束|そく|たば、たば(ねる)、つか、つか(ねる)|bundle, sheaf, ream
来|らい、たい|く(る)、きた(る)、きた(す)、き(たす)|come, due, next
杯|はい|さかずき|counter for cupfuls, wine glass, glass
東|とう|ひがし|east
板|はん、ばん|いた|plank, board, plate
林|りん|はやし|grove, forest
枚|まい、ばい||sheet of..., counter for flat thin objects or sheets
果|か|は(たす)、はた(す)、は(てる)、は(て)|fruit, reward, carry out
枝|し|えだ|bough, branch, twig
枯|こ|か(れる)、か(らす)|wither, die, dry up
柔|じゅう、にゅう|やわ(らか)、やわ(らかい)、やわ、やわ(ら)|tender, weakness, gentleness
柱|ちゅう|はしら|pillar, post, cylinder
査|さ||investigate
栄|えい、よう|さか(える)、は(え)、ば(え)、は(える)|flourish, prosperity, honor
校|こう、きょう||exam, school, printing
根|こん|ね|root, radical, head (pimple)
格|かく、こう、きゃく||status, rank, capacity
案|あん|つくえ|plan, suggestion, draft
桜|おう、よう|さくら|cherry
械|かい|かせ|contraption, fetter, machine
棒|ぼう||rod, stick, cane
棚|ほう|たな、だな|shelf, ledge, rack
森|しん|もり|forest, woods
椅|い||chair
植|しょく|う(える)、う(わる)|plant
検|けん|しら(べる)|examination, investigate
業|ぎょう、ごう|わざ|business, vocation, arts
極|きょく、ごく|きわ(める)、きわ(まる)、きわ(まり)、きわ(み)|poles, settlement, conclusion
楽|がく、らく、ごう|たの(しい)、たの(しむ)、この(む)|music, comfort, ease
概|がい|おおむ(ね)|outline, condition, approximation
構|こう|かま(える)、かま(う)|posture, build, pretend
様|よう、しょう|さま、さん|Esq., way, manner
標|ひょう|しるべ、しるし|signpost, seal, mark
権|けん、ごん|おもり、かり、はか(る)|authority, power, rights
横|おう|よこ|sideways, side, horizontal
橋|きょう|はし|bridge
機|き|はた|loom, mechanism, machine
欠|けつ、けん|か(ける)、か(く)|lack, gap, fail
次|じ、し|つ(ぐ)、つぎ|next, order, sequence
欧|おう|うた(う)、は(く)|Europe
欲|よく|ほっ(する)、ほ(しい)|longing, covetousness, greed
歌|か|うた、うた(う)|song, sing
止|し|と(まる)、ど(まり)、と(める)、ど(め)|stop, halt
正|せい、しょう|ただ(しい)、ただ(す)、まさ、まさ(に)|correct, justice, righteous
武|ぶ、む|たけ、たけ(し)|warrior, military, chivalry
歩|ほ、ぶ、ふ|ある(く)、あゆ(む)|walk, counter for steps
歯|し|よわい、は、よわ(い)、よわい(する)|tooth, cog
歳|さい、せい|とし、とせ、よわい|year-end, age, occasion
歴|れき、れっき||curriculum, continuation, passage of time
死|し|し(ぬ)、し(に)|death, die
残|ざん、さん|のこ(る)、のこ(す)、そこな(う)、のこ(り)|remainder, leftover, balance
段|だん、たん||grade, steps, stairs
殺|さつ、さい、せつ|ころ(す)、ごろ(し)、そ(ぐ)|kill, murder, butcher
殿|でん、てん|との、どの|Mr., hall, mansion
母|ぼ|はは、も|mother
毎|まい|ごと、ごと(に)|every
毒|どく||poison, virus, venom
比|ひ|くら(べる)|compare, race, ratio
毛|もう|け|fur, hair, feather
氏|し|うじ|family name, surname, clan
民|みん|たみ|people, nation, subjects
気|き、け|き|spirit, mind, air
水|すい|みず|water
氷|ひょう|こおり、ひ、こお(る)|icicle, ice, hail
永|えい|なが(い)|eternity, long, lengthy
求|きゅう、ぐ|もと(める)|request, want, wish for
汗|かん|あせ|sweat, perspire
汚|お|けが(す)、けが(れる)、けが(らわしい)、よご(す)|dirty, pollute, disgrace
池|ち|いけ|pond, cistern, pool
決|けつ|き(める)、ぎ(め)、き(まる)、さ(く)|decide, fix, agree upon
沈|ちん、じん|しず(む)、しず(める)|sink, be submerged, subside
沖|ちゅう|おき、おきつ、ちゅう(する)、わく|open sea, offing, rise high into sky
沢|たく|さわ、うるお(い)、うるお(す)、つや|swamp, marsh, brilliance
河|か|かわ|river
沸|ふつ|わ(く)、わ(かす)|seethe, boil, ferment
油|ゆ、ゆう|あぶら|oil, fat
治|じ、ち|おさ(める)、おさ(まる)、なお(る)、なお(す)|reign, be at peace, calm down
沿|えん|そ(う)、ぞ(い)|run alongside, follow along, run along
況|きょう|まし(て)、いわ(んや)、おもむき|condition, situation
泉|せん|いずみ|spring, fountain
泊|はく|と(まる)、と(める)|overnight stay, put up at, ride at anchor
法|ほう、はっ、ほっ|のり|method, law, rule
波|は|なみ|waves, billows, Poland
泣|きゅう|な(く)|cry, weep, moan
泥|でい、ない、で|どろ、なず(む)|mud, mire, adhere to
注|ちゅう|そそ(ぐ)、さ(す)、つ(ぐ)|pour, irrigate, shed (tears)
泳|えい|およ(ぐ)|swim
洋|よう||ocean, sea, foreign
洗|せん|あら(う)|wash, inquire into, probe
活|かつ|い(きる)、い(かす)、い(ける)|lively, resuscitation, being helped
派|は||faction, group, party
流|りゅう、る|なが(れる)、なが(れ)、なが(す)|current, a sink, flow
浅|せん|あさ(い)|shallow, superficial, frivolous
浮|ふ|う(く)、う(かれる)、う(かぶ)、う(かべる)|floating, float, rise to surface
浴|よく|あ(びる)、あ(びせる)|bathe, be favored with, bask in
海|かい|うみ|sea, ocean
消|しょう|き(える)、け(す)|extinguish, blow out, turn off
涙|るい、れい|なみだ|tears, sympathy
液|えき||fluid, liquid, juice
涼|りょう|すず(しい)、すず(む)、すず(やか)、うす(い)|refreshing, nice and cool
深|しん|ふか(い)、ぶか(い)、ふか(まる)、ふか(める)|deep, heighten, intensify
混|こん|ま(じる)、ま(じり)、ま(ざる)、ま(ぜる)|mix, blend, confuse
清|せい、しょう、しん|きよ(い)、きよ(まる)、きよ(める)|pure, purify, cleanse
渇|かつ|かわ(く)|thirst, dry up, parch
済|さい、せい|す(む)、ず(み)、ずみ、す(まない)|settle (debt, etc.), relieve (burden), finish
渋|じゅう、しゅう|しぶ、しぶ(い)、しぶ(る)|astringent, hesitate, reluctant
減|げん|へ(る)、へ(らす)|dwindle, decrease, reduce
渡|と|わた(る)、わた(す)|transit, ford, ferry
温|おん|あたた(か)、あたた(かい)、あたた(まる)、あたた(める)|warm
測|そく|はか(る)|fathom, plan, scheme
港|こう|みなと|harbor
湖|こ|みずうみ|lake
湯|とう|ゆ|hot water, bath, hot spring
湾|わん|いりえ|gulf, bay, inlet
湿|しつ、しゅう|しめ(る)、しめ(す)、うるお(う)、うるお(す)|damp, wet, moist
満|まん、ばん|み(ちる)、み(つ)、み(たす)|full, fullness, enough
準|じゅん|じゅん(じる)、じゅん(ずる)、なぞら(える)、のり|semi-, correspond to, proportionate to
溶|よう|と(ける)、と(かす)、と(く)|melt, dissolve, thaw
滞|たい、てい|とどこお(る)|stagnate, be delayed, overdue
滴|てき|しずく、したた(る)|drip, drop
漁|ぎょ、りょう|あさ(る)|fishing, fishery
漏|ろう|も(る)、も(れる)、も(らす)|leak, escape, time
演|えん||performance, act, play
漢|かん||Sino-, China
漫|まん|みだり(に)、そぞ(ろ)|cartoon, involuntarily, unrestrained
濃|のう|こ(い)|concentrated, thick, dark
濯|たく|すす(ぐ)、ゆす(ぐ)|laundry, wash, pour on
火|か|ひ、び、ほ|fire
灯|とう|ひ、ほ、ともしび、とも(す)|lamp, a light, light
灰|かい|はい|ashes, puckery juice, cremate
炭|たん|すみ|charcoal, coal
点|てん|つ(ける)、つ(く)、た(てる)、さ(す)|spot, point, mark
為|い|ため、な(る)、な(す)、す(る)|do, change, make
無|む、ぶ|な(い)|nothingness, none, ain't
然|ぜん、ねん|しか、しか(り)、しか(し)、さ|sort of thing, so, if so
焼|しょう|や(く)、や(き)、や(ける)|bake, burning
煙|えん|けむ(る)、けむり、けむ(い)|smoke
照|しょう|て(る)、て(らす)、て(れる)|illuminate, shine, compare
熱|ねつ|あつ(い)|heat, temperature, fever
燃|ねん|も(える)、も(やす)、も(す)|burn, blaze, glow
燥|そう|はしゃ(ぐ)|parch, dry up
爆|ばく|は(ぜる)|bomb, burst open, pop
父|ふ|ちち|father
片|へん|かた|one-sided, leaf, sheet
版|はん||printing block, printing plate, edition
牛|ぎゅう|うし|cow
物|ぶつ、もつ|もの|thing, object, matter
特|とく||special
犬|けん|いぬ|dog
犯|はん、ぼん|おか(す)|crime, sin, offense
状|じょう||status quo, conditions, circumstances
独|どく、とく|ひと(り)|single, alone, spontaneously
狭|きょう、こう|せま(い)、せば(める)、せば(まる)、さ|cramped, narrow, contract
猫|びょう|ねこ|cat
猿|えん|さる|monkey
率|そつ、りつ、しゅつ|ひき(いる)|ratio, rate, proportion
玉|ぎょく|たま、だま|jewel, ball
王|おう、-のう||king, rule, magnate
珍|ちん|めずら(しい)、たから|rare, curious, strange
現|げん|あらわ(れる)、あらわ(す)、うつつ、うつ(つ)|present, existing, actual
球|きゅう|たま|ball, sphere
理|り|ことわり|logic, arrangement, reason
璧|へき|たま|sphere, ball
環|かん|わ|ring, circle, link
瓶|びん|かめ、へい|bottle, vial, jar
甘|かん|あま(い)、あま(える)、あま(やかす)、うま(い)|sweet, coax, pamper
生|せい、しょう|い(きる)、い(かす)、い(ける)、う(まれる)|life, genuine, birth
産|さん|う(む)、う(まれる)、うぶ、む(す)|products, bear, give birth
用|よう|もち(いる)|utilize, business, service
田|でん|た|rice field, rice paddy
由|ゆ、ゆう、ゆい|よし、よ(る)|wherefore, a reason
申|しん|もう(す)、もう(し)、さる|have the honor to, sign of the monkey, 3-5PM
男|だん、なん|おとこ、お|male
町|ちょう|まち|town, village, block
画|が、かく、え|えが(く)、かく(する)、かぎ(る)、はかりごと|brush-stroke, picture
界|かい||world, boundary
留|りゅう、る|と(める)、と(まる)、とど(める)、とど(まる)|detain, fasten, halt
畜|ちく||livestock, domestic fowl and animals
略|りゃく|ほぼ、はぶ(く)、おか(す)、おさ(める)|abbreviation, omission, outline
番|ばん|つが(い)|turn, number in a series
異|い|こと、こと(なる)、け|uncommon, different, queerness
畳|じょう、ちょう|たた(む)、たたみ、かさ(なる)|tatami mat, counter for tatami mats, fold
疑|ぎ|うたが(う)|doubt, distrust, be suspicious
疲|ひ|つか(れる)、づか(れ)、つか(らす)|exhausted, tire, weary
病|びょう、へい|や(む)、や(み)、やまい|ill, sick
症|しょう||symptoms, illness
痛|つう|いた(い)、いた(む)、いた(ましい)、いた(める)|pain, hurt, damage
療|りょう||heal, cure
発|はつ、ほつ|た(つ)、あば(く)、おこ(る)、つか(わす)|departure, discharge, publish
登|とう、と、どう|のぼ(る)、あ(がる)|ascend, climb up
白|はく、びゃく|しろ、しら、しろ(い)|white
百|ひゃく、びゃく|もも|hundred
的|てき|まと|bull's eye, mark, target
皆|かい|みな、みんな|all, everything
皮|ひ|かわ|pelt, skin, hide
皿|べい|さら|dish, a helping, plate
益|えき、やく|ま(す)|benefit, gain, profit
盗|とう|ぬす(む)、ぬす(み)|steal, rob, pilfer
目|もく、ぼく|め、ま|eye, class, look
直|ちょく、じき、じか|ただ(ちに)、なお(す)、なお(る)、なお(き)|straightaway, honesty, frankness
相|そう、しょう|あい|inter-, mutual, together
省|せい、しょう|かえり(みる)、はぶ(く)|focus, government ministry, conserve
看|かん|み(る)|watch over, see
県|けん|か(ける)|prefecture
真|しん|ま、まこと|true, reality, Buddhist sect
眠|みん|ねむ(る)、ねむ(い)|sleep, die, sleepy
眼|がん、げん|まなこ、め|eyeball
着|ちゃく、じゃく|き(る)、き(せる)、つ(く)、つ(ける)|don, arrive, wear
瞬|しゅん|またた(く)、まじろ(ぐ)|wink, blink, twinkle
知|ち|し(る)、し(らせる)|know, wisdom
短|たん|みじか(い)|short, brevity, fault
石|せき、しゃく、こく|いし|stone
砂|さ、しゃ|すな|sand
研|けん|と(ぐ)|polish, study of, sharpen
破|は|やぶ(る)、やぶ(れる)、わ(れる)|rend, rip, tear
硬|こう|かた(い)|stiff, hard
碗|わん|こばち|porcelain bowl, tea cup
確|かく、こう|たし(か)、たし(かめる)|assurance, firm, tight
磨|ま|みが(く)、す(る)|grind, polish, scour
示|じ、し|しめ(す)|show, indicate, point out
礼|れい、らい||salute, bow, ceremony
社|しゃ|やしろ|company, firm, office
祈|き|いの(る)|pray, wish
祖|そ||ancestor, pioneer, founder
祝|しゅく、しゅう|いわ(う)|celebrate, congratulate
神|しん、じん|かみ、かん、こう|gods, mind, soul
祭|さい|まつ(る)、まつ(り)、まつり|ritual, offer prayers, celebrate
禁|きん||prohibition, ban, forbid
福|ふく||blessing, fortune, luck
秀|しゅう|ひい(でる)|excel, excellence, beauty
私|し|わたくし、わたし|private, I, me
秋|しゅう|あき、とき|autumn
科|か||department, course, section
秒|びょう||second (1/60 minute)
移|い|うつ(る)、うつ(す)|shift, move, change
程|てい|ほど|extent, degree, law
税|ぜい||tax, duty
種|しゅ|たね、ぐさ|species, kind, class
積|せき|つ(む)、づ(み)、つ(もる)、つ(もり)|volume, product (x*y), acreage
究|きゅう、く|きわ(める)|research, study
空|くう|そら、あ(く)、あ(き)、あ(ける)|empty, sky, void
突|とつ、か|つ(く)|stab, protruding, thrust
窓|そう、す|まど、てんまど、けむだし|window, pane
立|りつ、りゅう、りっとる|た(つ)、た(ち)、た(てる)、た(て)|stand up, rise, set up
章|しょう||badge, chapter, composition
童|どう|わらべ|juvenile, child
競|きょう、けい|きそ(う)、せ(る)、くら(べる)|emulate, compete with, bid
竹|ちく|たけ|bamboo
笑|しょう|わら(う)、え(む)|laugh
符|ふ||token, sign, mark
第|だい、てい||No., residence
筆|ひつ|ふで|writing brush, writing, painting brush
等|とう|ひと(しい)、など、ら|etc., and so forth, class (first)
筒|とう|つつ|cylinder, pipe, tube
答|とう|こた(える)、こた(え)|solution, answer
策|さく||scheme, plan, policy
算|さん|そろ|calculate, divining, number
管|かん|くだ|pipe, tube, wind instrument
箱|そう|はこ|box, chest, case
箸|ちょ、ちゃく|はし|chopsticks
節|せつ、せち|ふし、ぶし、のっと|node, season, period
築|ちく|きず(く)|fabricate, build, construct
簡|かん、けん|えら(ぶ)、ふだ|simplicity, brevity
籍|せき||enroll, domiciliary register, membership
米|べい、まい、めえとる|こめ、よね|rice, USA, metre
粉|ふん|デシメートル、こ、こな|flour, powder, dust
粋|すい|いき|chic, style, purity
粒|りゅう|つぶ|grains, drop, counter for tiny particles
精|せい、しょう|しら(げる)、くわ(しい)|refined, ghost, fairy
糸|し|いと|thread
約|やく|つづ(まる)、つづ(める)、つづま(やか)|promise, approximately, shrink
紅|こう、く|べに、くれない、あか(い)|crimson, deep red
納|のう、なっ、な|おさ(める)、おさ(まる)|settlement, obtain, reap
純|じゅん||genuine, purity, innocence
紙|し|かみ|paper
級|きゅう||class, rank, grade
素|そ、す|もと|elementary, principle, naked
細|さい|ほそ(い)、ほそ(る)、こま(か)、こま(かい)|dainty, get thin, taper
紹|しょう||introduce, inherit, help
終|しゅう|お(わる)、おわ(る)、お(える)、つい|end, finish
組|そ|く(む)、くみ、ぐみ|association, braid, plait
経|けい、きょう、きん|へ(る)、た(つ)、たていと、はか(る)|sutra, longitude, pass thru
結|けつ、けち|むす(ぶ)、ゆ(う)、ゆ(わえる)|tie, bind, contract
絡|らく|から(む)、から(まる)|entwine, coil around, get caught in
給|きゅう|たま(う)、たも(う)、たま(え)|salary, wage, gift
統|とう|す(べる)、ほび(る)|overall, relationship, ruling
絵|かい、え||picture, drawing, painting
絶|ぜつ|た(える)、た(やす)、た(つ)|discontinue, sever, cut off
継|けい|つ(ぐ)、まま|inherit, succeed, continue
続|ぞく、しょく、こう|つづ(く)、つづ(ける)、つぐ(ない)|continue, series, sequel
綿|めん|わた|cotton
緊|きん|し(める)、し(まる)|tense, solid, hard
総|そう|す(べて)、すべ(て)、ふさ|general, whole, all
緑|りょく、ろく|みどり|green
緒|しょ、ちょ|お、いとぐち|thong, beginning, inception
線|せん|すじ|line, track
締|てい|し(まる)、し(まり)、し(める)、し(め)|tighten, tie, shut
編|へん|あ(む)、あ(み)|compilation, knit, plait
練|れん|ね(る)、ね(り)|practice, gloss, train
縄|じょう|なわ、ただ(す)|straw rope, cord
績|せき||exploits, achievements, unreeling cocoons
繰|そう|く(る)|winding, reel, spin
缶|かん|かま|tin can, container, jar radical (no. 121)
罪|ざい|つみ|guilt, sin, crime
置|ち|お(く)、お(き)|placement, put, set
署|しょ||signature, govt office, police station
美|び、み|うつく(しい)|beauty, beautiful
群|ぐん|む(れる)、む(れ)、むら、むら(がる)|flock, group, crowd
羽|う|は、わ、はね|feathers, counter for birds, rabbits
翌|よく||the following, next
習|しゅう、じゅ|なら(う)、なら(い)|learn
老|ろう|お(いる)、ふ(ける)|old man, old age, grow old
考|こう|かんが(える)、かんが(え)|consider, think over
者|しゃ|もの|someone, person
耐|たい|た(える)|-proof, enduring
耕|こう|たがや(す)|till, plow, cultivate
耳|じ|みみ|ear
聞|ぶん、もん|き(く)、き(こえる)|hear, ask, listen
職|しょく、そく||post, employment, work
肉|にく|しし|meat
肌|き|はだ|texture, skin, body
肩|けん|かた|shoulder
肯|こう|がえんじ(る)|agreement, consent, comply with
育|いく|そだ(つ)、そだ(ち)、そだ(てる)、はぐく(む)|bring up, grow up, raise
胃|い||stomach, paunch, crop
背|はい|せ、せい、そむ(く)、そむ(ける)|stature, height, back
胸|きょう|むね、むな|bosom, breast, chest
能|のう|よ(く)、あた(う)|ability, talent, skill
脂|し|あぶら|fat, grease, tallow
脱|だつ|ぬ(ぐ)、ぬ(げる)|undress, removing, escape from
脳|のう、どう|のうずる|brain, memory
腐|ふ|くさ(る)、くさ(れる)、くさ(れ)、くさ(らす)|rot, decay, sour
腕|わん|うで|arm, ability, talent
腰|よう|こし|loins, hips, waist
腹|ふく|はら|abdomen, belly, stomach
膚|ふ|はだ|skin, body, grain
臓|ぞう|はらわた|entrails, viscera, bowels
臣|しん、じん||retainer, subject
自|じ、し|みずか(ら)、おの(ずから)、おの(ずと)|oneself
至|し|いた(る)|climax, arrive, proceed
興|こう、きょう|おこ(る)、おこ(す)|entertain, revive, retrieve
舌|ぜつ|した|tongue, reed, clapper
舎|しゃ、せき|やど(る)|cottage, inn, hut
舞|ぶ|ま(う)、まい|dance, flit, circle
舟|しゅう|ふね、ふな、ぶね|boat, ship
航|こう||navigate, sail, cruise
般|はん||carrier, carry, all
船|せん|ふね、ふな|ship, boat
良|りょう|よ(い)、い(い)|good, pleasing, skilled
色|しょく、しき|いろ|color
芝|し|しば|turf, lawn
花|か、け|はな|flower
芸|げい、うん|う(える)、のり、わざ|technique, art, craft
若|じゃく、にゃく、にゃ|わか(い)、わか、も(しくわ)、も(し)|young, if, perhaps
苦|く|くる(しい)、ぐる(しい)、くる(しむ)、くる(しめる)|suffering, trial, worry
英|えい|はなぶさ|England, English, hero
茶|ちゃ、さ||tea
草|そう|くさ、ぐさ|grass, weeds, herbs
荒|こう|あ(らす)、あ(れる)、あら(い)、すさ(ぶ)|laid waste, rough, rude
荷|か|に|baggage, shoulder-pole load, bear (a burden)
菓|か||candy, cakes, fruit
菜|さい|な|vegetable, side dish, greens
落|らく|お(ちる)、お(ち)、お(とす)|fall, drop, come down
葉|よう|は|leaf, plane, lobe
著|ちょ、ちゃく|あらわ(す)、いちじる(しい)|renowned, publish, write
蒸|じょう、せい|む(す)、む(れる)、む(らす)|steam, heat, sultry
蔵|ぞう、そう|くら、おさ(める)、かく(れる)|storehouse, hide, own
薄|はく|うす(い)、うす、うす(める)、うす(まる)|dilute, thin, weak (tea)
薬|やく|くすり|medicine, chemical, enamel
藤|とう、どう|ふじ|wisteria
虫|ちゅう、き|むし|insect, bug, temper
血|けつ|ち|blood
行|こう、ぎょう、あん|い(く)、ゆ(く)、ゆ(き)、ゆき|going, journey, carry out
術|じゅつ|すべ|art, technique, skill
街|がい、かい|まち|boulevard, street, town
衣|い、え|ころも、きぬ、ぎ|garment, clothes, dressing
表|ひょう|おもて、あらわ(す)、あらわ(れる)、あら(わす)|surface, table, chart
袋|たい、だい|ふくろ|sack, bag, pouch
被|ひ|こうむ(る)、おお(う)、かぶ(る)、かぶ(せる)|incur, cover, veil
裁|さい|た(つ)、さば(く)|tailor, judge, decision
装|そう、しょう|よそお(う)、よそお(い)|attire, dress, pretend
裏|り|うら|back, amidst, in
補|ほ|おぎな(う)|supplement, supply, make good
製|せい||made in..., manufacture
複|ふく||duplicate, double, compound
褒|ほう|ほ(める)|praise, extol
西|せい、さい、す|にし|west, Spain
要|よう|い(る)、かなめ|need, main point, essence
見|けん|み(る)、み(える)、み(せる)|see, hopes, chances
規|き||standard, measure
覚|かく|おぼ(える)、さ(ます)、さ(める)、さと(る)|memorize, learn, remember
覧|らん|み(る)|perusal, see
親|しん|おや、した(しい)、した(しむ)|parent, intimacy, relative
観|かん|み(る)、しめ(す)|outlook, look, appearance
角|かく|かど、つの|angle, corner, square
解|かい、げ|と(く)、と(かす)、と(ける)、ほど(く)|unravel, notes, key
触|しょく|ふ(れる)、さわ(る)、さわ|contact, touch, feel
言|げん、ごん|い(う)、こと|say, word
計|けい|はか(る)、はか(らう)|plot, plan, scheme
討|とう|う(つ)|chastise, attack, defeat
訓|くん、きん|おし(える)、よ(む)、くん(ずる)|instruction, Japanese character reading, explanation
記|き|しる(す)|scribe, account, narrative
訪|ほう|おとず(れる)、たず(ねる)、と(う)|call on, visit, look up
設|せつ|もう(ける)|establishment, provision, prepare
許|きょ|ゆる(す)、もと|permit, approve
訳|やく|わけ|translate, reason, circumstance
診|しん|み(る)|checkup, seeing, diagnose
証|しょう|あかし|evidence, proof, certificate
詞|し|ことば|part of speech, words, poetry
試|し|こころ(みる)、ため(す)|test, try, attempt
詰|きつ、きち|つ(める)、つ(め)、づ(め)、つ(まる)|packed, close, pressed
話|わ|はな(す)、はなし|tale, talk
詳|しょう|くわ(しい)、つまび(らか)|detailed, full, minute
誌|し||document, records
認|にん|みと(める)、したた(める)|acknowledge, witness, discern
誕|たん||nativity, be born, declension
誘|ゆう|さそ(う)、いざな(う)|entice, lead, tempt
語|ご|かた(る)、かた(らう)|word, speech, language
誠|せい|まこと|sincerity, admonish, warn
誤|ご|あやま(る)|mistake, err, do wrong
説|せつ、ぜい|と(く)|opinion, theory, explanation
読|どく、とく、とう|よ(む)、よ(み)|read
誰|すい|だれ、たれ、た|who, someone, somebody
課|か||chapter, lesson, section
調|ちょう|しら(べる)、しら(べ)、ととの(う)、ととの(える)|tune, tone, meter
談|だん||discuss, talk
論|ろん|あげつら(う)|argument, discourse
諦|てい、たい|あきら(める)、つまびらか、まこと|truth, clarity, abandon
諸|しょ|もろ|various, many, several
講|こう||lecture, club, association
謝|しゃ|あやま(る)|apologize, thank, refuse
識|しき|し(る)、しる(す)|discriminating, know, write
警|けい|いまし(める)|admonish, commandment
議|ぎ||deliberation, consultation, debate
護|ご|まも(る)|safeguard, protect
谷|こく|たに、きわ(まる)|valley
豆|とう、ず|まめ|beans, pea, midget
豊|ほう、ぶ|ゆた(か)、とよ|bountiful, excellent, rich
象|しょう、ぞう|かたど(る)|elephant, pattern after, imitate
貝|ばい|かい|shellfish
負|ふ|ま(ける)、ま(かす)、お(う)|defeat, negative, -
財|ざい、さい、ぞく|たから|property, money, wealth
貧|ひん、びん|まず(しい)|poverty, poor
貨|か|たから|freight, goods, property
販|はん||marketing, sell, trade
責|せき|せ(める)|blame, condemn, censure
貯|ちょ|た(める)、たくわ(える)|savings, store, lay in
買|ばい|か(う)|buy
貸|たい|か(す)、か(し)、かし|lend
費|ひ|つい(やす)、つい(える)|expense, cost, spend
貿|ぼう||trade, exchange
資|し||assets, resources, capital
賛|さん|たす(ける)、たた(える)|approve, praise, title or inscription on picture
賞|しょう|ほ(める)|prize, reward, praise
賢|けん|かしこ(い)|intelligent, wise, wisdom
質|しつ、しち、ち|たち、ただ(す)、もと、わりふ|substance, quality, matter
贅|せい|いぼ|luxury
贈|ぞう、そう|おく(る)|presents, send, give to
赤|せき、しゃく|あか、あか(い)、あか(らむ)、あか(らめる)|red
走|そう|はし(る)|run
起|き|お(きる)、お(こる)、お(こす)、おこ(す)|rouse, wake up, get up
超|ちょう|こ(える)、こ(す)|transcend, super-, ultra-
越|えつ、おつ|こ(す)、ご(し)、こ(える)、ご(え)|surpass, cross over, move to
趣|しゅ|おもむき、おもむ(く)|purport, gist, elegance
足|そく|あし、た(りる)、た(る)、た(す)|leg, foot, be sufficient
距|きょ|へだ(たる)、けづめ|long-distance, spur, fetlock
跡|せき|あと|tracks, mark, print
路|ろ、る|じ、みち|path, route, road
踊|よう|おど(る)|jump, dance, leap
踏|とう|ふ(む)、ふ(まえる)|step, trample, carry through
身|しん|み|somebody, person, one's station in life
車|しゃ|くるま|car
軍|ぐん|いくさ|army, force, troops
軒|けん|のき|flats, counter for houses, eaves
軟|なん|やわ(らか)、やわ(らかい)|soft
転|てん|ころ(がる)、ころ(げる)、ころ(がす)、ころ(ぶ)|revolve, turn around, change
軽|けい、きょう、きん|かる(い)、かろ(やか)、かろ(んじる)|lightly, trifling, unimportant
輝|き|かがや(く)|radiance, shine, sparkle
輪|りん|わ|wheel, ring, circle
輸|ゆ、しゅ||transport, send, be inferior
辛|しん|から(い)、つら(い)、づら(い)、かのと|spicy, bitter, hot
辞|じ|や(める)、いな(む)|resign, word, term
農|のう||agriculture, farmers
辺|へん|あた(り)、ほと(り)、べ|environs, boundary, border
込||こ(む)、こ(み)、こ(める)|crowded, mixture, in bulk
迎|げい|むか(える)|welcome, meet, greet
近|きん、こん|ちか(い)|near, early, akin
返|へん|かえ(す)、かえ(る)|return, answer, fade
述|じゅつ|の(べる)|mention, state, speak
迷|めい|まよ(う)|astray, be perplexed, in doubt
追|つい|お(う)|chase, drive away, follow
退|たい|しりぞ(く)、しりぞ(ける)、ひ(く)、の(く)|retreat, withdraw, retire
送|そう|おく(る)|escort, send
逃|とう|に(げる)、に(がす)、のが(す)、のが(れる)|escape, flee, shirk
逆|ぎゃく、げき|さか、さか(さ)、さか(らう)|inverted, reverse, opposite
途|と|みち|route, way, road
通|つう、つ|とお(る)、とお(り)、どお(り)、とお(す)|traffic, pass through, avenue
速|そく|はや(い)、はや、はや(める)、すみ(やか)|quick, fast
造|ぞう|つく(る)、つく(り)、づく(り)|create, make, structure
連|れん|つら(なる)、つら(ねる)、つ(れる)、づ(れ)|take along, lead, join
逮|たい||apprehend, chase
週|しゅう||week
進|しん|すす(む)、すす(める)|advance, proceed, progress
遅|ち|おく(れる)、おく(らす)、おそ(い)|slow, late, back
遊|ゆう、ゆ|あそ(ぶ)、あそ(ばす)|play
運|うん|はこ(ぶ)|carry, luck, destiny
過|か|す(ぎる)、す(ごす)、あやま(ち)、あやま(つ)|overdo, exceed, go beyond
道|どう、とう|みち、いう|road-way, street, district
達|たつ、だ|たち|accomplished, reach, arrive
違|い|ちが(う)、ちが(い)、ちが(える)、たが(う)|difference, differ
遠|えん、おん|とお(い)|distant, far
適|てき|かな(う)|suitable, occasional, rare
選|せん|えら(ぶ)、え(る)、よ(る)|elect, select, choose
邪|じゃ|よこし(ま)|wicked, injustice, wrong
郊|こう||outskirts, suburbs, rural area
部|ぶ|べ|section, bureau, dept
郵|ゆう||mail, stagecoach stop
郷|きょう、ごう|さと|home town, village, native place
都|と、つ|みやこ|metropolis, capital, all
配|はい|くば(る)|distribute, spouse, exile
酒|しゅ|さけ、さか|sake, alcohol
釈|しゃく、せき|とく、す(てる)、ゆる(す)|explanation
重|じゅう、ちょう|え、おも(い)、おも(り)、おも(なう)|heavy, important, esteem
野|や、しょ|の|plains, field, rustic
量|りょう|はか(る)|quantity, measure, weight
金|きん、こん、ごん|かね、かな、がね|gold
針|しん|はり|needle, pin, staple
鈍|どん|にぶ(い)、にぶ(る)、にぶ、なま(る)|dull, slow, foolish
鈴|れい、りん|すず|small bell, buzzer
鉄|てつ|くろがね|iron
鉱|こう|あらがね|mineral, ore
銀|ぎん|しろがね|silver
銅|どう|あかがね|copper
鋭|えい|するど(い)|pointed, sharpness, edge
録|ろく|しる(す)、と(る)|record
鍵|けん|かぎ|key
鏡|きょう、けい|かがみ|mirror, speculum, barrel-head
鑑|かん|かんが(みる)、かがみ|specimen, take warning from, learn from
長|ちょう|なが(い)、おさ|long, leader, superior
門|もん|かど、と|gate, counter for cannons
閉|へい|と(じる)、と(ざす)、し(める)、し(まる)|closed, shut
開|かい|ひら(く)、ひら(き)、びら(き)、ひら(ける)|open, unfold, unseal
間|かん、けん|あいだ、ま、あい|interval, space
関|かん|せき、ぜき、かか(わる)、からくり|connection, barrier, gateway
闇|あん、おん|やみ、くら(い)|get dark, gloom, disorder
阪|はん|さか|heights, slope
防|ぼう|ふせ(ぐ)|ward off, defend, protect
降|こう、ご|お(りる)、お(ろす)、ふ(る)、ふ(り)|descend, precipitate, fall
限|げん|かぎ(る)、かぎ(り)|limit, restrict, to best of ability
院|いん||Inst., institution, temple
除|じょ、じ|のぞ(く)、よ(け)|exclude, division (x/3), remove
陶|とう|すえ|pottery, porcelain
陸|りく、ろく|おか|land, six
険|けん|けわ(しい)|precipitous, inaccessible place, impregnable position
陽|よう|ひ|sunshine, yang principle, positive
隅|ぐう|すみ|corner, nook
階|かい|きざはし|storey, stair, counter for storeys of a building
際|さい|きわ、ぎわ|occasion, side, edge
隣|りん|とな(る)、となり|neighboring
隻|せき||vessels, counter for ships, fish
集|しゅう|あつ(まる)、あつ(める)、つど(う)|gather, meet, congregate
雇|こ|やと(う)|employ, hire
雑|ざつ、ぞう|まじ(える)、まじ(る)|miscellaneous
離|り|はな(れる)、はな(す)|detach, separation, disjoin
難|なん|かた(い)、がた(い)、むずか(しい)、むづか(しい)|difficult, impossible, trouble
雨|う|あめ、あま、さめ|rain
雪|せつ|ゆき|snow
雰|ふん||atmosphere, fog
雲|うん|くも、ぐも|cloud
零|れい|ぜろ、こぼ(す)、こぼ(れる)|zero, spill, overflow
電|でん||electricity
震|しん|ふる(う)、ふる(える)|quake, shake, tremble
青|せい、しょう|あお、あお(い)|blue, green
静|せい、じょう|しず、しず(か)、しず(まる)、しず(める)|quiet
非|ひ|あら(ず)|un-, mistake, negative
面|めん、べん|おも、おもて、つら|mask, face, features
革|かく|かわ|leather, skin, reform
靴|か|くつ|shoes
鞄|はく、ほう、びょう|かばん|suitcase, bag, briefcase
韓|かん|から、いげた|Korea
音|おん、いん、-のん|おと、ね|sound, noise
響|きょう|ひび(く)|echo, sound, resound
頂|ちょう|いただ(く)、いただき|place on the head, receive, top of head
頃|けい、きょう|ころ、ごろ、しばら(く)|time, about, toward
順|じゅん||obey, order, turn
預|よ|あず(ける)、あず(かる)|deposit, custody, leave with
頑|がん|かたく|stubborn, foolish, firmly
領|りょう|えり|jurisdiction, dominion, territory
頭|とう、ず、と|あたま、かしら、がしら、かぶり|head, counter for large animals
頼|らい|たの(む)、たの(もしい)、たよ(る)|trust, request
題|だい||topic, subject
額|がく|ひたい|forehead, tablet, plaque
顔|がん|かお|face, expression
願|がん|ねが(う)、ねがい|petition, request, vow
類|るい|たぐ(い)|sort, kind, variety
風|ふう、ふ|かぜ、かざ|wind, air, style
飛|ひ|と(ぶ)、と(ばす)|fly, skip (pages), scatter
食|しょく、じき|く(う)、く(らう)、た(べる)、は(む)|eat, food
飯|はん|めし|meal, boiled rice
飲|いん、おん|の(む)、の(み)|drink, smoke, take
飼|し|か(う)|domesticate, raise, keep
館|かん|やかた、たて|building, mansion, large building
首|しゅ|くび|neck, counter for songs and poems
香|こう、きょう|か、かお(り)、かお(る)|incense, smell, perfume
馬|ば|うま、ま|horse
駄|だ、た||burdensome, pack horse, horse load
駅|えき||station
駆|く|か(ける)、か(る)|drive, run, gallop
駐|ちゅう||stop-over, reside in, resident
騒|そう|さわ(ぐ)、うれい、さわ(がしい)|boisterous, make noise, clamor
験|けん、げん|あかし、しるし、ため(す)、ためし|verification, effect, testing
驚|きょう|おどろ(く)、おどろ(かす)|wonder, be surprised, frightened
骨|こつ|ほね|skeleton, bone, remains
高|こう|たか(い)、たか、だか、たか(まる)|tall, high, expensive
髪|はつ|かみ|hair of the head
魅|み||fascination, charm, bewitch
魔|ま||witch, demon, evil spirit
魚|ぎょ|うお、さかな、ざかな|fish
鳥|ちょう|とり|bird, chicken
鳴|めい|な(く)、な(る)、な(らす)|chirp, cry, bark
麦|ばく|むぎ|barley, wheat
黄|こう、おう|き、こ|yellow
黒|こく|くろ、くろ(ずむ)、くろ(い)|black
黙|もく、ぼく|だま(る)、もだ(す)|silence, become silent, stop speaking
鼻|び|はな|nose, snout
齢|れい|よわい、とし|age`,
};
