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
にない/*|not|Part of a negative.
ぞ/*|I tell you; right here|Adds force. At the end of a line it's rough and mostly said by men. ここぞ means “this is the moment”.
わ/*|(soft emphasis)|Adds a feeling to the end of a line. In Tokyo it sounds feminine, or old-fashioned in stories.
い/*|(softens a question)|かい is a gentle, casual か, often said by older people.
になかった/*|didn't look likely to|From そうにない: there's no sign that it will happen.
らしかった/*|it seemed|The past of らしい: a guess from what you saw or heard.
らしからぬ/*|unlike, not typical of|An old, written form: “not what you'd expect of”.
なる/*|called, known as|An old, written form of である. Xなるもの means “a thing called X”.
なり/断定|is; in one's own way|An old, written “is”. After a person, なり means “in their own way”.
なれば/*|because it is|An old, written “because it is”.`,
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
命令|do it!|A command. Blunt: heard in sports, signs and emergencies.
たがる|wants to|How you say someone else wants to do something.
めかす|making it sound like|Acting or speaking as if it were that.`,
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
危険|きけん|dangerous
モモ||Momo, a cat's name
私|わたくし|I, me
ボール||ball
あ||oh, ah
くつ||shoe, shoes, boots
ケン||Ken, a name
ちがう||to be wrong, to be different
友だち|ともだち|friend, companion
ユキ||Yuki, a name
おもちゃ||toy, plaything
お茶|お|tea
ふくろ||bag
では||well then
リー||Lee, a name
中国人|ちゅうごくじん|Chinese person
マリア||Maria, a name
ブラジル人|ぶらじるじん|Brazilian person
おみやげ||local specialty or souvenir bought as a gift while travelling
おかしい||funny, amusing, comical
とても||very
あまい||sweet-tasting, sweet, sugary
かるい||light, feeling light
あつい||hot, warm, sultry
つめたい||cold, chilly, icy
アイス||ice
ただ||free of charge
とけい||clock, watch, timepiece
おじいさん||grandfather, old man
くろ||Kuro, a dog's name (black)
する||Shiro, a dog's name (white)
二ひき|に|two (small animals)
クロ||Kuro, a dog's name (black)
シロ||Shiro, a dog's name (white)
スープ||soup
まつ||to wait
あたたかい||warm
しずか||quiet, silent
まど||window
五千円|ごせん|5,000 yen
千円|せん|1,000 yen
しっぽ||tail
みじかい||short
からい||spicy, hot
におい||smell
めがね||glasses, eyeglasses, spectacles
つくえ||desk
あたま||head
はこ||box
いす||chair, stool
おばあさん||grandmother, old woman
エレベーター||elevator, lift
冷蔵庫|れいぞう|refrigerator, fridge
ぎゅうにゅう||milk
たまご||eggs, egg, spawn
クリーム||cream
パン屋|ぱん|bakery, baker, pastry shop
うしろ||back, behind, rear
むし||insect, bug, cricket
かぎ||key
手|て|hand
動物園|どうぶつ|zoo, zoological gardens
動物|どうぶつ|animal
ぞう||elephant
ライオン||lion
ふね||ship, boat, watercraft
にわ||garden, yard, courtyard
くだもの||fruit
すし||sushi, anything made with vinegared rice
黄色|きいろ|yellow, amber
やさい||vegetable
にんじん||carrot
きらい||disliked, hated, disagreeable
トマト||tomato
やさしい||tender, kind, gentle
うたう||to sing
おもしろい||amusing, funny, comical
二つ|ふた|2 things
両方|りょうほう|both, both sides, both parties
は||teeth
みがく||to brush, to polish
五時|ご|5 o'clock
のる||to get on, to get in, to board
おもしろい||interesting, fascinating, intriguing
バスてい||bus stop
しゅくだい||homework
聞く|きく|to hear, to listen, to ask
おふろ||bath
十一時|じゅう|11 o'clock
ねる||to go to bed, to lie in bed
ねる||to sleep
昼ごはん|ひるごはん|lunch, midday meal
そうじ||cleaning, sweeping, dusting
すてる||to throw away, to cast away, to dump
ごはん||cooked rice
チョコレート||chocolate
しごと||work, job, labor
四さい|よん|4 years old
やる||to give (to plants, animals)
おかし||confections, sweets, candy
おべんとう||bento, Japanese box lunch
はく||to put on, to wear (on feet or legs)
ぼうし||hat, cap
かぶる||to put on, to wear (on the head)
げんかん||entrance, front door, entryway
かかる||to take (time)
三さつ|さん|three (books)
かりる||to borrow, to have a loan
五さつ|ご|five (books)
肉まん|にくまん|manjū with meat filling
私たち|わたしたち|we, us
のぼる||to ascend, to go up, to climb
二時間|に|2 hours
いたい||painful, sore
うどん||udon, thick Japanese wheat noodles
日本|にっぽん|Japan
ふる||to wave, to shake, to swing
こわい||scary, frightening, eerie
おす||to push, to press
字|じ|letter, character, writing
引く|ひく|to pull, to tug, to lead
さとう||sugar
スマホ||smartphone, smart phone
ライト||light
星|ほし|star, planet, heavenly body
ぴったり||perfectly, ideally
おそい||late, slow
四百円|よんひゃく|400 yen
さいふ||purse, handbag, wallet
三百円|さんびゃく|300 yen
一つ|ひと|one thing
二百円|にひゃく|200 yen
むずかしい||difficult, hard, troublesome
文|ぶん|sentence
おくる||to send, to dispatch, to despatch
三時|さん|3 o'clock
二時|に|2 o'clock
二時半|に|half past 2
さら||plate
クッキー||cookie, biscuit
八月|はち|August
電話番号|でんわばんごう|telephone number
ゼロ||zero, nought, nil
百五十円|ひゃくごじゅうえん|150 yen
七百円|ななひゃく|700 yen
テニス||tennis
いそがしい||busy, occupied, hectic
十四分|じゅうよんぷん|14 minutes
八時半|はち|half past 8
三びき|さん|three (small animals or fish)
一、二|いちに|one, two
ソファ||sofa, couch
三びき目|さん|the third (fish)
石|いし|stone
何さい|なんさい|how old
二十五さい|にじゅう|25 years old
五十さい|ごじゅっさい|50 years old
十さい|じゅっさい|10 years old
七さい|なな|7 years old
算数|さんすう|arithmetic
十二月|じゅう|December
三日|み|the 3rd of the month, or 3 days
とまる||to stay the night
五か月|ご|5 months
ねる||to train, to drill, to exercise
はじめ||beginning, first
まぐろ||tuna, tunny
みどり色|みどりいろ|green, emerald green
わさび||wasabi, Japanese horseradish
手ぶくろ|てぶくろ|glove, mitten, mitt
さがす||to search for, to look for, to hunt for
台所|だいどころ|kitchen
なべ||saucepan, pot
さいご||last, final, latest
とる||to take (a photo)
雪だるま|ゆきだるま|snowman
昼|ひる|noon, midday
うれしい||happy, glad, pleased
六十年|ろくじゅう|60 years
しめる||to close, to shut
はやい||fast, quick, hasty
は||feather, plume, down
タワー||tower
指|ゆび|finger, toe, digit
すわる||to sit, to squat
子ども|こども|child
おみず||water
ごちそうさまでした||thank you for the meal
宿|やど|lodging, inn, hotel
おにぎり||onigiri, rice ball
ない||there wasn't; そうになかった: didn't look like it would
ココア||cocoa, hot chocolate
三十分後|さんじゅっぷん|30 minutes later
毎晩|まいばん|every night
匂い|におい|odour, odor, scent
アルバイト||part-time job, side job
店長|てんちょう|shop manager
あいさつ||greeting, greetings, salutation
お客さん|おきゃくさん|customer, client, shopper
女の子|おんなのこ|girl, daughter, baby girl
えきちょう||station master
連れる|つれる|to take with one, to bring along
三回|さん|3 times
考える|かんがえる|to think, to think up
花見|はなみ|cherry blossom viewing, flower viewing
吹く|ふく|to blow
ひも||string, cord
夏祭り|なつまつり|summer festival
お祭り|お|festival, feast, carnival
ゆかた||yukata
たこ焼き|たこやき|takoyaki, octopus dumplings
金魚|きんぎょ|goldfish
八時|はち|8 o'clock
花火|はなび|fireworks
わあ||wow!, oh!, eek!
毛糸|けいと|knitting wool, woolen yarn, woollen yarn
マフラー||muffler, scarf, comforter
編む|あむ|to knit, to plait, to braid
履く|はく|to put on, to wear
鏡|かがみ|mirror, looking-glass
砂|すな|sand, grit
汚れる|よごれる|to get dirty, to become dirty
トントントン||chop chop chop (sound of cutting)
ジュー||sizzle (sound of frying)
焼く|やく|to roast, to broil, to grill
みそ汁|みそしる|miso soup
迷う|まよう|to hesitate, to be unsure
おまわり||policeman, cop
二つ目|ふた|second
ラーメン屋|らーめん|ramen restaurant, noodle restaurant
さ||difference, variation
walk||the English word
一人暮らし|ひとりぐらし|living by oneself, living alone
おかゆ||thin rice porridge, watery cooked rice
夜遅く|よるおそく|late at night, at a late hour
汚い|きたない|disordered, messy, untidy
十二時|じゅう|12 o'clock
料理教室|りょうりきょうしつ|cooking class, cookery school
餃子|ぎょうざ|gyoza, pot sticker
形|かたち|form, shape, figure
皮|かわ|skin, hide, pelt
十時|じゅう|10 o'clock
自動販売機|じどうはんばいき|vending machine
冷たい|つめたい|cold, chilly, icy
コーン||corn
両手|りょうて|both hands, both arms
小学校|しょう|primary school, elementary school
一年生|いち|first-year student
毎年|まいとし|every year, yearly, annually
撮る|とる|to take (a photo or video)
二十年ぶり|にじゅう|for the first time in twenty years
恋|こい|love
お風呂|お|bath
お先|お|ahead, before
お湯|お|hot water
五分後|ご|5 minutes later
流す|ながす|to drain, to pour, to spill
ずっと||continuously in some state, throughout
閉じる|とじる|to close, to shut
光|ひかり|light
床|ゆか|floor
ガラス||glass, pane
すし屋|すしや|sushi shop, sushi restaurant, sushi bar
湯飲み|ゆのみ|teacup
鮭|さけ|salmon
鯛|たい|sea bream, porgy
鮪|まぐろ|tuna, tunny
その後|そのご|after that, afterwards, thereafter
布団|ふとん|futon
花屋|はなや|florist, flower shop
ニャー||meow, miaow
小学生|しょうがく|elementary school student
向く|むく|to turn toward, to look
夕方|ゆうがた|evening, dusk
ゼリー||jello, jelly
広げる|ひろげる|to unfold, to open, to unroll
まわり||around, surroundings
タブレット||tablet (computer)
画面|がめん|screen
五歳|ご|5 years old
母さん|かあさん|mother
旅館|りょかん|ryokan, traditional inn
敷く|しく|to spread out, to lay out
畳|たたみ|tatami mat, Japanese straw floor coverings
六歳|ろく|6 years old
何回|なんかい|how many times; many times
膝|ひざ|lap, knee and thigh
図書カード|としょかーど|pre-paid card for purchasing books
一九六〇年|せんきゅうひゃくろくじゅうねん|the year 1960
五月|ご|May
六十年後|ろくじゅう|60 years later
子どもたち|こどもたち|children
ベンチ||bench
将棋|しょうぎ|shogi, Japanese chess
盤|ばん|board (for a game)
勝ち|かち|win, victory
ポスト||postbox, mailbox, mail box
国|くに|country, home country
切手|きって|stamp, merchandise certificate
二週間|に|2 weeks
お弁当|お|bento, Japanese box lunch
サンドイッチ||sandwich
ハル||Haru, a name
梅|うめ|Japanese apricot, Japanese plum, ume
すっぱい||sour, acid
男の子|おとこのこ|boy, son, baby boy
貼る|はる|to stick on, to put up
丸|まる|circle
指す|さす|to point
ラジオ体操|らじおたいそう|radio calisthenics
六時半|ろく|half past 6
ラジオ||radio
体操|たいそう|gymnastics, physical exercises
曲げる|まげる|to bend, to crook, to bow
腕|うで|arm
回す|まわす|to turn, to use
八十歳|はちじゅっさい|80 years old
判子|はんこ|seal, stamp, chop
押す|おす|to stamp, to apply a seal
描く|かく|to draw
お前|おまえ|you
麺|めん|noodles
そうめん||fine white noodles
竹|たけ|bamboo
流れる|ながれる|to stream, to flow, to run
はし||chopsticks
取れる|とれる|to be caught, to be harvested
わざと||on purpose, deliberately, intentionally
動ける|うごける|to be able to move
カタカナ||katakana
舞|まい|まい, as said in the story
句|く|く, as said in the story
踊り|おどり|dance
運転手|うんてん|driver, chauffeur
お年寄り|お|old person, elderly person
黒板|こくばん|blackboard
上げる|あげる|to raise, to elevate
大晦日|おおみそか|New Year's Eve, December 31
十二月三十一日|じゅうにがつさんじゅういちにち|December 31st
お寺|お|temple
鐘|かね|bell, chime
百八回|ひゃくはっかい|108 times
数える|かぞえる|to count, to enumerate
六十|ろくじゅう|60
年|とし|year
最後|さいご|last, final, latest
ページ||page
一ページ目|いち|the first page
一月|いち|January
きょう||today, this day
さむい||cold
プリン||pudding
ふた||cover, lid, cap
ちゃんと||diligently, seriously, earnestly
そらす||to turn away, to avert, to divert
ゴミ箱|ごみばこ|garbage can, rubbish bin, trash can
容器|ようき|container, receptacle, vessel
四個|よん|4 small things
分|ぶん|amount, worth, enough
神様|かみさま|God
孫|まご|grandchild
運動会|うんどうかい|athletic meet, sports day
大きな|おおきな|big, large, great
雲|くも|cloud
お礼|お|thanks, gratitude
携帯電話|けいたいでんわ|mobile telephone, cellular telephone
天気予報|てんきよほう|weather forecast, weather report
十分|じゅうぶん|10 minutes
さす||to point
二か月|に|2 months
たつ||to pass, to elapse
外国人|がいこくじん|foreigner
話しかける|はなしかける|to address, to accost a person, to talk
レシピ||recipe
煮物|にもの|nimono, food cooked by boiling or stewing
適当|てきとう|suitable, proper, appropriate
しょうゆ||soy sauce, shoyu
夢中|むちゅう|forgetting oneself, daze, trance
映る|うつる|to be reflected, to harmonize with
放送|ほうそう|broadcast, broadcasting
流れる|ながれる|to be heard, to be played
いらいら||to get irritated, to get annoyed
くもる||to get cloudy, to cloud over
煙|けむり|smoke, fumes
描き足す|かきたす|to draw in, to add to a drawing
太陽|たいよう|sun
線路|せんろ|railway track, railway line, railroad
猫語|ねこご|cat language
翻訳|ほんやく|translation
さっそく||at once, immediately, without delay
おなか||belly, abdomen, stomach
出る|でる|to appear, to come out, to emerge
なでる||to stroke, to caress, to brush gently
大笑い|おおわらい|great laughter, burst of laughter
ぶつかる||to strike against, to collide with
二人とも|ふたり|both
譲り合う|ゆずりあう|to give and take
二週間後|に|two weeks later
渡す|わたす|to hand over, to hand in, to pass
はさむ||to hold between, to grip
より||than
裏|うら|rear, back, behind
今でも|いまでも|even now, still
一人旅|ひとりたび|traveling alone
旅|たび|travel, trip, journey
湖|みずうみ|lake
食堂|しょくどう|restaurant, eatery, snack bar
うなぎ||eel
三日ぶり|み|for the first time in three days
昔話|むかしばなし|old tale, folk tale, legend
夕日|ゆうひ|evening sun, setting sun
金色|きんいろ|golden
細工|さいく|work, workmanship, craftsmanship
北|きた|north
また||on the other hand, while
帽子|ぼうし|hat, cap
持つ|もつ|to maintain, to keep
翌朝|よくあさ|next morning
すっかり||all, completely, totally
隠す|かくす|to hide, to conceal
囲む|かこむ|to surround, to encircle, to enclose
近づける|ちかづける|to bring near, to bring close
十年後|じゅう|10 years later
同窓会|どうそうかい|alumni association, graduates' association
思い切る|おもいきる|to give up all thoughts of, to abandon
渡せる|わたせる|to be able to hand over
二通|に|two letters
引き出し|ひきだし|drawer
先輩|せんぱい|senior, superior, elder
七十歳|ななじゅっさい|70 years old
新人|しんじん|new face, newcomer, rookie
三十年|さんじゅう|30 years
叱る|しかる|to scold, to chide, to rebuke
のに||although, even though
十五年|じゅう|15 years
運び出す|はこびだす|to carry out, to transport, to take out
柱|はしら|pillar, post
三歳|さん|3 years old
保育園|ほいく|nursery school, day nursery, preschool
出る|でる|to be given, to get, to receive
こっそり||stealthily, secretly, in secret
祭り|まつり|festival, feast
大泣き|おおなき|crying hard, crying one's eyes out
間違い電話|まちがいでんわ|wrong number
たかし||Takashi, a name
三回目|さん|the third time
声|こえ|sound
お世話|お|help, looking after someone
水道|すいどう|water supply, water service, waterworks
ガス||gas
穴|あな|hole, opening, perforation
掘る|ほる|to dig, to excavate, to hollow
文句|もんく|complaint, grumbling, objection
のぞき込む|のぞきこむ|to look into, to peer in
茶わん|ちゃわん|rice bowl, tea cup, teacup
四百年|よんひゃく|400 years
感ずる|かんずる|to feel, to sense
思い出せる|おもいだせる|to be able to remember
カメラ||camera
滝|たき|waterfall
周り|まわり|around, surroundings
当たる|あたる|to be hit, to strike
三ページ|さん|3 pages
ゆうた||Yuta, a name
とれる||to come off, to be removed
普通|ふつう|normal, ordinary, regular
帰る|かえる|to leave
枝|えだ|branch, bow, bough
結ぶ|むすぶ|to tie, to bind, to link
一週間後|いっしゅうかん|a week later
ぼく||I, me
確か|たしか|certain, sure
カレンダー||calendar
多い|おおい|large amount of, large quantity of, a lot
羊|ひつじ|sheep
効く|きく|to work, to function well
一匹目|いっぴきめ|the first (animal)
タロウ||Taro, a name
二匹目|に|the second (animal)
ハナコ||Hanako, a name
柵|さく|fence, paling, railing
跳ぶ|とぶ|to jump, to leap, to spring
三匹目|さんびきめ|the third (animal)
眠る|ねむる|to sleep
畑|はたけ|field, cultivated land, vegetable plot
ベランダ||balcony
土|つち|soil, dirt
種|たね|seed
まく||to sow, to plant, to seed
芽|め|sprout, shoot, bud
折れる|おれる|to break, to be broken, to snap
棒|ぼう|pole, rod, stick
伸びる|のびる|to stretch, to extend, to lengthen
実|み|fruit
肥料|ひりょう|manure, fertilizer, fertiliser
三千円|さんぜん|3,000 yen
味わう|あじわう|to taste, to savor, to savour
方言|ほうげん|dialect, provincialism
出身|しゅっしん|person's origin
ミカ||Mika, a name
ほんま||truth, reality
まね||imitating, copying, mimicry
帰省|きせい|going back to your hometown
干す|ほす|to air, to dry, to desiccate
飛ばす|とばす|to let fly, to make fly, to send flying
階|かい|floor
近所|きんじょ|neighborhood
興奮|こうふん|excitement, stimulation, agitation
魔法|まほう|magic, witchcraft, sorcery
筆|ふで|writing brush
芸術|げいじゅつ|art, the arts
焼き魚|やきざかな|grilled fish
会計|かいけい|bill, payment
先代|せんだい|previous generation, family predecessor
五十年|ごじゅう|50 years
長引く|ながびく|to be prolonged, to drag on
一時間半|いちじかん|1 hour and a half
銭湯|せんとう|public bath, bathhouse
煙突|えんとつ|chimney, smokestack, funnel
途中|とちゅう|on the way, en route, halfway
課|か|section, division, department
遠い|とおい|distant
届け|とどけ|report, notification
あきらめる||to give up, to abandon, to resign oneself
三日後|み|3 days later
一円|いち|1 yen
拾う|ひろう|to pick up, to find, to gather
手袋|てぶくろ|glove, mitten, mitt
路地|ろじ|alley, alleyway, lane
看板|かんばん|signboard, sign, billboard
怪しい|あやしい|suspicious, dubious, questionable
びん||bottle, jar, decanter
底|そこ|bottom, sole
集める|あつめる|to collect, to assemble, to gather
虫眼鏡|むしめがね|magnifying glass
生き物|いきもの|living thing, living creature, animal
一びん|ひとびん|one bottle
時計屋|とけい|watch store, watch dealer
商店街|しょうてん|shopping district, shopping street
外れ|はずれ|end, verge, extremity
つぶれる||to go bankrupt, to go out of business
時刻|じこく|time, hour
尋ねる|たずねる|to ask, to enquire, to inquire
持ち主|もちぬし|owner, proprietor, possessor
修理|しゅうり|repair, mending, fixing
亡くなる|なくなる|to die
それぞれ||each, respectively
合わせる|あわせる|to join together, to unite, to combine
いつ||some day (with か)
取り|とり|taking, taker, collecting
続き|つづき|continuation, rest, next instalment
直し|なおし|mending, repair
告げる|つげる|to tell, to inform, to announce
二十分|にじゅっぷん|20 minutes
銀色|ぎんいろ|silver
ねじ||screw
巻く|まく|to wind, to coil, to roll
転職|てんしょく|change of occupation, career change
佐藤|さとう|Sato, a last name
思い込む|おもいこむ|to be convinced
慌てる|あわてる|to hurry, to rush, to hasten
すでに||already, too late
余白|よはく|blank space, margin, blank canvas
見覚え|みおぼえ|remembrance, recollection, recognition
細かい|こまかい|small
書き込む|かきこむ|to fill in, to fill out
礼|れい|thanks, gratitude
たまたま||by chance, happened to
離す|はなす|to separate, to take away
見逃す|みのがす|to miss, to overlook, to fail to notice
ただ||only, merely, just
不器用|ぶきよう|clumsy, awkward, unskillfulness
翌日|よくじつ|next day
手書き|てがき|handwritten, hand-painted, hand-drawn
引き出す|ひきだす|to pull out, to take out, to draw out
記録|きろく|record, minutes, document
内容|ないよう|contents, content, substance
書き留める|かきとめる|to write down, to make a note of
断片|だんぺん|fragment, scrap, piece
場面|ばめん|scene, setting, place
どんどん||drumming, beating, pounding
鮮やか|あざやか|vivid, bright, brilliant
読み返す|よみかえす|to reread, to read again
共通点|きょうつうてん|point in common, common feature
もったいない||wasteful, a waste
実家|じっか|home
アルバム||album
二歳|に|2 years old
真っ青|まっさお|deep blue, bright blue
しまう||to finish; to do completely or by mistake
一軒|いっけん|1 building
今月末|こんげつ|end of this month
風呂|ふろ|bath, bathing, bathtub
年々|ねんねん|year by year, annually, every year
湯|ゆ|hot water
早口|はやくち|fast-talking, rapid talking
決まる|きまる|(決まって) always, without fail
前日|ぜんじつ|previous day, day before, eve
のれん||curtain hung at shop entrance
くぐる||to go under, to pass under, to go through
描く|えがく|to draw
色あせる|いろあせる|to fade, to grow dull in color
湯船|ゆぶね|bathtub
名残惜しい|なごりおしい|reluctant
浸かる|つかる|to be submerged, to be soaked
数|かず|number
だれ一人|だれひとり|anyone, a single person, no one
骨董市|こっとういち|antique market, flea market
奇妙|きみょう|strange, odd, peculiar
売り手|うりて|seller, vendor
当たり前|あたりまえ|natural, reasonable, obvious
聞き流す|ききながす|to pay no attention to
口元|くちもと|mouth, lips
癖|くせ|habit, tendency
布|ぬの|cloth
隅|すみ|corner, nook, recess
勤める|つとめる|to work, to be employed, to serve
悩む|なやむ|to be worried, to be troubled
決断|けつだん|decision, determination
姿|すがた|figure, form, shape
現す|あらわす|to show, to appear
寝ぐせ|ねぐせ|bed hair, hair disarranged during sleep
ごく||quite, very
渡り鳥|わたりどり|migratory bird, bird of passage
十月|じゅう|October
白鳥|はくちょう|swan
何千キロ|なんぜん|thousands of kilometers
シベリア||Siberia
双眼鏡|そうがん|binoculars, field glasses
片手|かたて|one hand
三羽|さんわ|3 birds
代わり|かわり|instead, in place of
動き回る|うごきまわる|to move around
正確|せいかく|accurate, correct, precise
打ち明ける|うちあける|to confide, to reveal, to disclose
わし||I, me
白状|はくじょう|confession, owning up
片方|かたほう|one of a pair, fellow, mate
靴下|くつした|socks, sock, stockings
洗濯機|せんたくき|washing machine
一向|いっこう|completely, absolutely, totally
持ち寄る|もちよる|to gather
四十三枚|よんじゅう|43 flat things
柄|がら|pattern, design
ばらばら||scattered, disperse, loose
当然|とうぜん|natural, of course
一組|ひとくみ|1 group
そろう||to be complete, to all come together
思える|おもえる|to seem
美術|びじゅつ|art, fine arts
針|はり|needle, pin
糸|いと|thread, yarn, string
取り出す|とりだす|to take out, to produce, to pick out
次々|つぎつぎ|in succession, one by one
人形|にんぎょう|doll, puppet, figure
できあがる||to be completed, to be finished
贈る|おくる|to give, to present
山小屋|やまごや|hut, shack, refuge
登山|とざん|mountain climbing
急変|きゅうへん|sudden change
電波|でんぱ|radio wave, reception, signal
居合わせる|いあわせる|to happen to be present
互い|たがい|each other, one another
六人|ろく|6 people
登山客|とざんきゃく|mountain climber
気まずい|きまずい|unpleasant, awkward, embarrassing
非常用|ひじょう|for emergency use
六つ|むっつ|6 things
ぽつりぽつり||intermittently, bit by bit
火|ひ|fire, flame, blaze
明ける|あける|to dawn, to grow light
上がる|あがる|to stop, to lift
足元|あしもと|at one's feet, underfoot, one's step
連絡先|れんらくさき|contact address
下りる|おりる|to descend, to go down, to come down
方向音痴|ほうこうおんち|no sense of direction
自他とも|じたとも|by both oneself and others
認める|みとめる|to admit, to accept, to confess
手帳|てちょう|notebook, memo pad, diary
坂|さか|slope, incline, hill
展望台|てんぼうだい|viewing platform, observation deck
三年|さん|3 years
迷子|まいご|lost child, lost person, stray child
編集者|へんしゅう|editor
たどり着く|たどりつく|to arrive at, to finally reach
町歩き|まちあるき|walking about town, stroll around town
完成|かんせい|complete, completion
意外|いがい|unexpected, surprising
地元|じもと|local
評判|ひょうばん|fame, reputation, popularity
通る|とおる|to pass, to go along
出版|しゅっぱん|publication
祝う|いわう|to celebrate, to congratulate, to observe
招く|まねく|to invite, to ask
会場|かいじょう|assembly hall, meeting place, venue
拍手|はくしゅ|clapping hands, applause
迎える|むかえる|to receive, to welcome, to greet
五分間|ご|5 minutes
友情|ゆうじょう|friendship, fellowship, camaraderie
一緒|いっしょ|same, identical
小学|しょうがく|elementary school
二年生|に|second-year student
水筒|すいとう|canteen, flask, water bottle
下げる|さげる|to hang, to suspend, to wear
給食|きゅうしょく|provision of lunch, providing a meal
抜ける|ぬける|to come out, to fall out, to be omitted
話題|わだい|topic, subject
尽きる|つきる|to be used up, to be run out
嫌|いや|disagreeable, detestable, unpleasant
三月|さん|March
見つめる|みつめる|to stare at, to gaze at, to look hard at
利く|きく|to work, to be effective
青|あお|green
揺らす|ゆらす|to rock, to shake, to swing
向こう側|むこうがわ|other side, opposite side, other party
振り返る|ふりかえる|to turn one's head
振る|ふる|to wave, to shake, to swing
赤|あか|red, crimson, scarlet
古書店|こしょ|secondhand bookshop, antiquarian bookshop
書き込み|かきこみ|writing
古本屋|ふるほん|secondhand bookshop, secondhand bookstore
鉛筆|えんぴつ|pencil
感想|かんそう|impressions, thoughts, feelings
記す|しるす|to write down, to note, to jot down
見知る|みしる|to recognise, to recognize
肩|かた|shoulder
物語|ものがたり|tale, story, legend
ぱったり||unexpectedly, suddenly, abruptly
途絶える|とだえる|to stop, to cease, to come to an end
めくる||to turn over, to turn pages of a book
一行|いちぎょう|line, row
結末|けつまつ|end, conclusion
弁当|べんとう|bento, Japanese box lunch
出張|しゅっちょう|business trip, official trip
初日|しょにち|first day, opening day
丸ごと|まる|in its entirety, whole, wholly
焦げる|こげる|to burn, to scorch, to char
卵焼き|たまごやき|rolled omelette
加わる|くわわる|to join, to be added
三日目|み|the 3rd of the month, or 3 days
いびつ||distorted, crooked, irregular
ウインナー||Vienna sausage, wiener, frankfurter
最終日|さいしゅうび|last day, final day
海苔|のり|nori, laver
弁当箱|べんとうばこ|lunch box
うなずく||to nod, to bow one's head in assent
返信|へんしん|reply, answer
高校時代|こうこうじだい|one's high school days
恩師|おんし|teacher, mentor, one's former teacher
年賀状|ねんが|New Year's card
偶然|ぐうぜん|by chance, unexpectedly, accidentally
教え子|おしえご|one's student, one's pupil, one's disciple
出会う|であう|to meet, to come across, to run across
十年|じゅう|10 years
奥さん|おくさん|wife, your wife, his wife
添える|そえる|to add, to attach
触れる|ふれる|to touch, to feel
やり取り|やりとり|exchange, back-and-forth
身振り|みぶり|gesture, gesticulation, motion
油|あぶら|oil
はねる||to jump, to leap, to prance
スプーン||spoon
運ぶ|はこぶ|to carry, to bring
大げさ|おおげさ|grandiose, exaggerated
こらえる||to bear, to stand, to endure
必死|ひっし|frantic, frenetic, desperate
涙|なみだ|tears
表情|ひょうじょう|look, appearance, expression
真っ先|まっさき|(真っ先に) first of all
話し込む|はなしこむ|to be deep in talk
公衆電話|こうしゅうでんわ|public telephone, pay phone
道端|みちばた|roadside, wayside
早朝|そうちょう|early morning
ほうき||broom
受話器|じゅわ|receiver
丁寧|ていねい|careful, polite
拭く|ふく|to wipe, to dry
見かける|みかける|to see, to notice, to catch sight of
以前|いぜん|ago, since, before
命|いのち|life
救う|すくう|to rescue from, to help out of, to save
事業|じぎょう|project, enterprise, business
十円玉|じゅうえんだま|10 yen coin
撤去|てっきょ|withdrawal, revocation, repeal
電話会社|でんわがいしゃ|telecommunications company, telco
それ以来|それいらい|since then, from that time, ever since
雨女|あめおんな|woman who brings the rain with her wherever she goes
結婚式|けっこんしき|marriage ceremony, wedding, nuptials
大事|だいじ|important, serious, crucial
決まる|きまる|to be decided, to be fixed
遠足|えんそく|excursion, outing, trip
卒業式|そつぎょうしき|graduation ceremony, commencement
デート||date (with someone), outing, date night
屋外|おくがい|outdoors, outside
平気|へいき|coolness, calmness, composure
当日|とうじつ|day in question, appointed day
予想通り|よそうどおり|as expected, predictably, not surprisingly
大粒|おおつぶ|large drop, large grain-like object
招待客|しょうたいきゃく|invitee
透明|とうめい|transparent, clear
用意|ようい|preparation, arrangements, provision
長靴|ながぐつ|rain boots
上がる|あがる|to stop (rain)
虹|にじ|rainbow
ほら||look!, look out!, hey!
本人|ほんにん|the person in question
ロボット||robot
わが家|わがや|one's house, one's home, one's family
最新型|さいしん|the latest model
掃除ロボット|そうじろぼっと|cleaning robot
優れもの|すぐれもの|exceptional item, extraordinary product
窓辺|まどべ|by the window
故障|こしょう|breakdown, being out of order
異常|いじょう|strangeness, abnormality, disorder
見当たる|みあたる|to be found
ふと||suddenly, casually, accidentally
横|よこ|beside, aside, next to
老犬|ろうけん|old dog
弱る|よわる|to weaken, to grow weak, to wane
大半|たいはん|majority, more than half, most
障害物|しょうがい|obstacle, hurdle
起き上がる|おきあがる|to rise, to erect, to get up
プログラム||program, programme
寄り添う|よりそう|to get close, to cuddle close together
相変わる|あい|(相変わらず) as always, same as ever
太鼓|たいこ|drum
人手不足|ひとでぶそく|labor shortage, shortage of workers
五年|ご|5 years
倉庫|そうこ|storehouse, warehouse, godown
ほこり||dust
かぶる||to be covered with, to pour on oneself
少年|しょうねん|boy
何気|なん|(何気なく) casually
たたく||to strike, to clap, to knock
一発|いっぱつ|shot, charge, explosion
谷|たに|valley
渡る|わたる|to carry across
畑仕事|はたけしごと|working in the fields, working on a farm
一斉|いっせい|simultaneous, all at once
ばち||drumstick
六年ぶり|ろく|for the first time in six years
わずか||only, just, merely
三十人|さんじゅう|30 people
付箋|ふせん|tag, slip, label
共働き|ともばたらき|both working, dual income
夫婦|ふうふ|married couple, husband and wife
妻|つま|wife
連絡事項|れんらくじこう|message, informative matter
木曜|もくよう|Thursday
事務|じむ|office work, clerical work, administration
満腹|まんぷく|full stomach
連載|れんさい|serialization, serialisation, serial story
用件|ようけん|business, the reason for contacting
一周|いっしゅう|one round, one circuit, one revolution
保管|ほかん|charge, custody, safekeeping
利用者|りよう|user, end-user, consumer
録音|ろくおん|recording
傾ける|かたむける|to incline, to lean, to tip
テーマ||theme, topic, subject matter
身近|みぢか|near oneself, close to one, familiar
なまり||accent
年配|ねんぱい|older, elderly
男性|だんせい|man, male
ふすま||fusuma, Japanese sliding screen
破れる|やぶれる|to get torn, to tear, to rip
ふさぐ||to stop up, to close up, to block
廊下|ろうか|corridor, hallway, passageway
帰りがけ|かえりがけ|on the way back
受付|うけつけ|reception, information desk
題|だい|title, subject, theme
独り言|ひとりごと|soliloquy, monologue, speaking to oneself
洋服店|ようふく|clothier, Western clothes' shop
やっぱり||after all, in the end, as one would expect
五キロ|ご|5 kilos or kilometers
やせる||to become thin, to lose weight
超える|こえる|to go past, to exceed
女性|じょせい|woman, female
来店|らいてん|coming to a store
真っ赤|まっか|bright red, deep red, flushed
ワンピース||dress
カーテン||curtain
向こう|むこう|opposite side, other side
明るい|あかるい|cheerful, bright, spirited
あら||oh, ah
閉店後|へいてん|after closing
試し|ためし|trial; 試しに: just to try
照れる|てれる|to be shy, to be bashful, to feel awkward
隣町|となりまち|neighboring town, neighbouring town
こちら側|こちらがわ|this side
仲|なか|relationship
そろえる||to get everything together
建設|けんせつ|construction, establishment
両岸|りょうがん|both banks
中央|ちゅうおう|center, middle
向こう岸|むこうぎし|opposite bank, farther shore
作業|さぎょう|work, operation, manufacturing
眺める|ながめる|to look at, to gaze at, to watch
日課|にっか|daily routine, daily work, daily lesson
振り返す|ふりかえす|to wave back
開通|かいつう|opening, going into operation
真ん中|まんなか|middle, center
いまだ||(いまだに) even now, still
封筒|ふうとう|envelope
中学校|ちゅう|junior high school, middle school
恐る恐る|おそるおそる|fearfully, timidly, nervously
漫画家|まんがか|cartoonist, comic book artist
タケシ||Takeshi, a name
仲直り|なかなおり|reconciliation, make peace with
コース||lane
むせる||to choke, to be choked by
屋上|おくじょう|rooftop
養蜂家|ようほうか|beekeeper, apiarist
銀座|ぎんざ|Ginza
ビル||multi-floor building
蜂|はち|bee, wasp, hornet
可能|かのう|possible, potential, practicable
疑う|うたがう|to doubt, to distrust, to be suspicious of
街路樹|がいろ|roadside trees
一年|いち|1 years
さまざま||various, varied, diverse
半径|はんけい|radius
三キロ|さん|3 kilos or kilometers
範囲|はんい|extent, scope, sphere
飛び回る|とびまわる|to fly about, to skip about
高級店|こうきゅう|high-class restaurant, high-end store
国会議事堂|こっかいぎじどう|the parliament building
彼ら|かれ|they, them
通り道|とおりみち|passage, path, route
採れる|とれる|to be collected, to be gathered
蜂蜜|はちみつ|honey
味見|あじみ|tasting, sampling
季節ごと|きせつ|each season
菩提樹|ぼだい|linden tree
一さじ|ひとさじ|one spoonful
帰り道|かえりみち|the way back, the way home, return trip
交差点|こうさてん|crossing, intersection
花壇|かだん|flower bed
お疲れ様|おつかれさま|thank you for your hard work
影|かげ|shadow
幼い|おさない|very young, little
娘|むすめ|daughter
広げる|ひろげる|to spread, to extend, to expand
昼間|ひるま|daytime, during the day
お昼寝|お|nap, siesta (polite)
表現|ひょうげん|expression, way of putting it
熱心|ねっしん|zealous, enthusiastic, ardent
言い聞かせる|いいきかせる|to tell, to advise, to warn
幼稚園|ようち|kindergarten
門|もん|gate
立ち止まる|たちどまる|to stop, to come to a stop, to halt
確かめる|たしかめる|to ascertain, to check, to make sure
見下ろす|みおろす|to overlook, to command a view of
後ろ姿|うしろすがた|retreating figure, appearance from behind
わずか||little, few, slight
訳せる|やくせる|to be able to translate
口癖|くちぐせ|pet saying, favorite phrase, stock phrase
お元気|お|well, in good health (polite)
いったい||the heck, in the world, on earth
当時|とうじ|at that time, in those days
はぐらかす||to dodge, to evade, to sidestep
作品|さくひん|work, opus, performance
訳す|やくす|to translate, to interpret
主人公|しゅじん|protagonist, main character, hero
無事|ぶじ|safely, without incident, successfully
帰宅|きたく|returning home
つぶやく||to mutter, to murmur, to grumble
直訳|ちょくやく|literal translation, direct translation
こぼれ落ちる|こぼれおちる|to spill over and fall, to scatter
一晩|ひとばん|all night, overnight
一語|いちご|one word
回る|まわる|to turn, to revolve
無人駅|むじんえき|unmanned train station
五本|ごほん|5 long things
列車|れっしゃ|train, railway train
一台|いち|1 machine
廃校|はいこう|closing of a school, closed school
設置|せっち|establishment, institution
提案|ていあん|proposal, proposition, suggestion
町役場|まちやくば|town hall
苦情|くじょう|complaint, troubles, objection
状況|じょうきょう|state of affairs, situation, circumstances
女子|じょし|woman, girl
高校生|こうこう|senior high school student
間|ま|between, while
用|よう|business, task, errand
立ち寄る|たちよる|to stop by, to drop in for a short visit
待合室|まちあい|waiting room
七人|なな|7 people
立ち上がる|たちあがる|to stand up, to get up
去る|さる|to leave, to go away
再び|ふたたび|again, once more, a second time
取り戻す|とりもどす|to take back, to regain, to get back
翌週|よくしゅう|the following week, the next week
作業着姿|さぎょうぎすがた|dressed in work clothes
鍵盤|けんばん|keyboard
値札|ねふだ|price tag, price label
雑貨店|ざっか|general store
際|さい|when, at the time of
開店|かいてん|opening a new shop
当初|とうしょ|beginning, start, outset
立ち去る|たちさる|to leave, to depart, to take one's leave
絶つ|たつ|to sever, to cut off
深い|ふかい|deep
売り上げ|うりあげ|amount sold, sales, proceeds
上向く|うわむく|to point upward, to look upward
就職|しゅうしょく|finding employment, getting a job
現れる|あらわれる|to appear, to come in sight
はるか||far, far away, distant
上回る|うわまわる|to exceed, to surpass, to be more than
適正|てきせい|reasonable, suitable
信用|しんよう|trust
考え込む|かんがえこむ|to ponder, to brood
途切れる|とぎれる|to break off, to come to an end
極端|きょくたん|extreme, extremity
取引先|とりひきさき|customer, client, client company
訪れる|おとずれる|to come, to arrive
野球|やきゅう|baseball
老舗|しにせ|long-established shop
命ずる|めいずる|to order, to command
無口|むくち|taciturn, reticent, quiet
営業|えいぎょう|sales
音|ね|(音を上げる) to give up, to cry uncle
案の定|あんのじょう|just as one thought, as usual, sure enough
一口|ひとくち|gulp, sip, draft
しゃべる||to talk, to chat, to chatter
松|まつ|pine tree
ふい||suddenly (with に)
口|くち|(口を開く) to start to speak
埋める|うめる|to fill up, to cause to be packed
分け合う|わけあう|to share
契約|けいやく|contract, compact, agreement
訪問|ほうもん|call, visit
後輩|こうはい|junior, younger people, younger student
船乗り|ふなのり|getting on board
世界中|せかいじゅう|around the world, throughout the world
自慢|じまん|pride, boast
南|みなみ|south
島|しま|island
氷|こおり|ice
せがむ||to badger, to pester, to beg
地理|ちり|geography
港|みなと|harbour, harbor, port
明らか|あきらか|clear, obvious
生涯|しょうがい|life, lifetime, career
裏切る|うらぎる|to betray, to turn traitor to
墓参り|はかまいり|visit to a grave
一冊|いっさつ|1 book
船員|せんいん|sailor
聞き取る|ききとる|to catch, to make out, to follow
びっしり||closely, tightly, densely
船|ふね|ship, boat, watercraft
一つ一つ|ひと|one-by-one, separately, in detail
語り手|かたりて|narrator, storyteller, reciter
わけ||reason, meaning
順番|じゅんばん|turn, order
訪ねる|たずねる|to visit, to call on, to pay a visit to
土産話|みやげばなし|tales of one's travels
聞き手|ききて|hearer, listener, audience
行列|ぎょうれつ|line, queue, procession
連日|れんじつ|day after day, every day
昼時|ひるどき|noon, lunch time
空席|くうせき|empty seat, unoccupied seat
目立つ|めだつ|to be conspicuous, to stand out
有様|ありさま|state, sight
畳む|たたむ|to fold up, to close down (a shop)
帳簿|ちょうぼ|account book, register, ledger
ため息|ためいき|sigh
流行|りゅうこう|fashion, trend, vogue
取り入れる|とりいれる|to harvest, to reap
勧める|すすめる|to recommend, to advise, to encourage
普段|ふだん|usually, normally, generally
定食|ていしょく|set meal, special
つらい||tough, difficult, hard
敵|てき|enemy; 敵わない: can't match
あきれる||to be amazed, to be shocked
待ちくたびれる|まちくたびれる|to get tired of waiting
済む|すむ|to finish, to end, to be completed
定食屋|ていしょく|restaurant with only set meals
広まる|ひろまる|to spread, to be propagated
商売|しょうばい|trade, business, commerce
才能|さいのう|talent, ability
かす||shavings, leftover bits
助手|じょしゅ|assistant, helper
任す|まかす|to leave to someone
消しゴムかけ|けしごむ|erasing the pencil lines
下書き|したがき|draft, rough copy
単純|たんじゅん|simple, plain, uncomplicated
上京|じょうきょう|proceeding to the capital
屈辱|くつじょく|disgrace, humiliation
不満|ふまん|dissatisfaction, discontent, displeasure
原稿|げんこう|manuscript, copy, draft
覚悟|かくご|readiness, being prepared
かざす||to hold up (to the light)
描き直す|かきなおす|to redraw
跡|あと|trace, tracks, mark
幾重|いく|many layers
眉|まゆ|eyebrow, eyebrows
二十本|にじゅっぽん|20 long things
試す|ためす|to attempt, to test, to try out
じっくり||deliberately, carefully, thoroughly
迷い|まよい|hesitation, bewilderment, perplexity
特等席|とくとうせき|special seat, box seat
独立|どくりつ|independence, self-reliance
山|やま|heap, pile
観覧車|かんらん|Ferris wheel
修理工|しゅうりこう|repair man
閉園後|へいえん|after the park closes
遊園地|ゆうえんち|amusement park
点検|てんけん|inspection, examination, checking
変わる|かわる|to be different, to be uncommon
巨大|きょだい|huge, gigantic, enormous
骨|ほね|bone
ボルト||bolt
ほぼ||almost, roughly, approximately
座席|ざせき|seat
ぬいぐるみ||stuffed toy, stuffed animal, plush toy
指輪|ゆびわ|ring
従う|したがう|to obey, to abide by, to follow
事務所|じむ|office
届ける|とどける|to deliver, to forward, to send
乗せる|のせる|to give a ride, to give a lift, to pick up
事情|じじょう|circumstances, conditions, situation
様子|ようす|look, appearance, signs
許す|ゆるす|to permit, to allow, to approve
試運転|し|trial run, test run
名目|めいもく|name, title, appellation
良好|りょうこう|good, fine, excellent
雑草|ざっそう|weed
定年退職|ていねんたいしょく|retirement, mandatory retirement
持て余す|もてあます|to be too much for one
仕事一筋|しごとひとすじ|living only for one's work
呼べる|よべる|to be able to call
せめて||at least, at most, just
草むしり|くさむしり|weeding, weeder, weeding fork
抜く|ぬく|to pull out, to draw out, to extract
図鑑|ずかん|pictorial book, picture book
座り込む|すわりこむ|to sit down, to sit-in
ひとくくり||lump together, put all together
ホトケノザ||henbit, a small purple wildflower
オオイヌノフグリ||speedwell, a small blue wildflower
ハルジオン||fleabane, a daisy-like wildflower
草|くさ|grass, weed, herb
札|ふだ|sign, card, plate
唯一|ゆいいつ|only, sole, unique
雑草園|ざっそう|weed garden
肩書き|かたがき|title, job title, position
誇らしい|ほこらしい|proud
印刷|いんさつ|printing
夜行バス|やこうばす|overnight bus, night bus
隣人|りんじん|neighbor, person next to you
面接|めんせつ|interview
東京行き|とうきょう|Tokyo-bound
乗り込む|のりこむ|to board, to embark on, to get into
十社|じゅっしゃ|ten companies
抱える|かかえる|to hold or carry under or in the arms
消灯後|しょうとう|after lights-out
小声|こごえ|low voice, whisper
スーツ||suit
察し|さっし|guess
七十二歳|ななじゅう|72 years old
念願|ねんがん|one's heart's desire, one's dearest wish
受験|じゅけん|taking an examination
中身|なかみ|contents, interior, substance
半世紀|はんせいき|half century
参考書|さんこう|reference book
沈む|しずむ|to feel down
別れる|わかれる|to part, to say goodbye
入社式|にゅうしゃしき|initiation or welcoming ceremony
真新しい|まあたらしい|brand new
背負う|せおう|to carry on one's back
姿|すがた|dressed in ..., wearing ...
逆さま|さかさま|inverted, upside down, reversed
世界地図|せかいちず|world map
掛ける|かける|to hang up
新入生|しんにゅう|new student, freshman, first-year student
指摘|してき|pointing out, identification
問い返す|といかえす|to ask back, to ask in return, to counter
宇宙|うちゅう|universe, cosmos, space
一瞬|いっしゅん|instant, moment, for an instant
静まり返る|しずまりかえる|to fall completely silent
あちこち||here and there, all around, everywhere
単なる|たんなる|mere, simple, sheer
約束事|やくそくごと|convention, rule, resolution
留学先|りゅうがくさき|study abroad destination
端|はし|end, tip, point
級友|きゅうゆう|classmate
卒業生|そつぎょう|graduate, alumnus
匿名|とくめい|anonymity, using an assumed name
投稿|とうこう|contribution, submission, post
読者数|どくしゃすう|reader numbers, number of subscribers
伸び悩む|のびなやむ|to be sluggish, to make little progress
寄せる|よせる|to send in
更新|こうしん|update, renewal
一文字|ひともじ|one character
続|つづく|continued, a sequel
以内|いない|within, inside of, less than
送り主|おくりぬし|sender, consignor, remitter
通りすがり|とおりすがり|passing by
以外|いがい|with the exception of, excepting
手がかり|てがかり|clue, lead, key
落ち込む|おちこむ|to feel down, to feel sad, to be depressed
折る|おる|to break, to fracture, to break off
出版社|しゅっぱんしゃ|publisher, publishing house
留まる|とまる|to stop at
書籍化|しょせき|novelizing, novelising
伝える|つたえる|to tell, to pass on
三年間|さん|3 years
操作|そうさ|operation, management, handling
教わる|おそわる|to be taught, to learn, to take lessons in
ばれる||to leak out, to be exposed
決まり悪い|きまりわるい|feeling awkward, being ashamed
続編|ぞくへん|continuation, sequel
献辞|けんじ|dedication
開花|かいか|flowers budding, blooming, flowering
気象|きしょう|weather, climate
開花日|かいかび|day of blooming
担当|たんとう|person in charge
変化|へんか|change, variation, alteration
単位|たんい|unit, denomination
計算|けいさん|calculation, reckoning, count
外れる|はずれる|to be wrong, to miss
殺到|さっとう|rush, flood, deluge
五日|いつ|the 5th of the month, or 5 days
気分転換|きぶんてんかん|change of pace, change of mood, break
名所|めいしょ|famous place
世話|せわ|looking after, help, aid
幹|みき|trunk, shaft, handle
当てる|あてる|to apply, to put on, to put against
断言|だんげん|firm statement
二日後|ふつかご|the 2nd of the month, or 2 days
秘訣|ひけつ|secret, key, mysteries
軽んじる|かろんじる|to look down on, to make light of
合間|あいま|interval, break, pause
開く|ひらく|to bloom, to unfold, to spread out
空き家|あきや|vacant house, unoccupied house
祖父母|そふぼ|grandparents
取り壊す|とりこわす|to demolish, to tear down, to pull down
維持費|いじ|maintenance costs
かさむ||to mount up, to pile up, to accumulate
屋根|やね|roof
一部|いちぶ|one part, one portion, one section
崩れる|くずれる|to collapse, to crumble
親戚|しんせき|relative, relation, kin
設計士|せっけい|architect
従姉|いとこ|cousin
首|くび|head, neck
縦|たて|vertical; 首を縦に振る: to nod, agree
取り合う|とりあう|to join, to take
傷む|いたむ|to be damaged, to rot
部分|ぶぶん|portion, section, part
切り離す|きりはなす|to detach, to decapitate, to cut loose
図面|ずめん|drawing, diagram, plans
生まれ変わる|うまれかわる|to be born again
縁側|えんがわ|veranda, porch, balcony
日当たり|ひあたり|exposure to the sun, sunny place
二択|に|a choice between two
叔父|おじ|uncle
当てはまる|あてはまる|to apply, to be applicable, to come under
わが||my, our, one's own
社|しゃ|company, association, society
総務部|そうむぶ|general affairs department
岡田|おかだ|Okada, a last name
物静か|ものしずか|quiet, still, calm
特に|とくに|particularly, especially, in particular
なければ||if there isn't, if it isn't
素振り|そぶり|sign, manner
秘密|ひみつ|secret, secrecy, confidentiality
探る|さぐる|to feel around for, to fumble for
観察|かんさつ|observation, survey, watching
そっと||softly, gently, quietly
満足|まんぞく|satisfaction
それ以上|それいじょう|further, above, anymore
海辺|うみべ|beach, seashore, seaside
宛名|あてな|name, name and address
差出人|さしだし|sender
二度|に|2 times
本来|ほんらい|originally, primarily
差し戻す|さしもどす|to send back, to refer back
郵便物|ゆうびん|mail, postal matter, postal item
局長|きょくちょう|bureau director, office chief
聞きつける|ききつける|to hear about
年|ねん|year
千通|せん|a thousand letters
開封|かいふう|opening, breaking the seal
潮|しお|sea water
香り|かおり|aroma, fragrance, scent
希望|きぼう|hope, wish, aspiration
他人|たにん|another person, other people, others
亡し|なし|(亡き) late, deceased
夫|おっと|husband
宛てる|あてる|to address
一通|いっつう|one copy, one letter
大根|だいこん|daikon
差し上げる|さしあげる|to give, to offer
胸|むね|chest, breast
迫る|せまる|to press, to urge, to compel
帰り際|かえりぎわ|time of departure, point of departure
波|なみ|wave
売店|ばいてん|stand, stall, booth
葉書|はがき|postcard
棋士|きし|professional shogi player
大人げ|おとな|adultness, maturity
周囲|しゅうい|surroundings, environs
再三|さいさん|again and again, repeatedly
たしなめる||to chide, to rebuke, to reprove
手加減|てかげん|adapting to the situation
よほど||very, greatly, much
譲る|ゆずる|to yield, to concede, to give ground
悔し涙|くやしなみだ|tears of regret, bitter tears, vexation
対局|たいきょく|a game of go, shogi or chess, etc.
優に|ゆうに|easily, comfortably, amply
二千|にせん|2,000
戦績|せんせき|war or military record, score
全勝|ぜんしょう|winning a tournament with no losses
中学|ちゅうがく|junior high school, middle school
ついに||finally, at last
一手|いって|one move
指す|さす|to play, to move
盤面|ばんめん|surface of a board or record
にらむ||to stare intensely at
姿勢|しせい|posture, pose, position
正す|ただす|to correct, to rectify, to reform
震える|ふるえる|to shiver, to shake, to quake
酒|さけ|alcohol, sake
棋譜|きふ|record of a game of go, shogi, chess, etc.
並べ直す|ならべなおす|to rearrange, to resequence
二千回|にせん|2,000 times
一敗|いっぱい|one defeat
挟む|はさむ|to be on either side of
向かい合う|むかいあう|to be opposite, to face each other
録音機|ろくおんき|sound recorder, tape recorder
求める|もとめる|to ask for, to seek
黒電話|くろでんわ|black rotary-dial telephone
呼び出す|よびだす|to summon, to call, to convene
改札|かいさつ|examination of tickets
はさみ||ticket punch
豆腐売り|とうふ|tofu seller
ラッパ||trumpet, horn, bugle
かつて||once, before, formerly
日常|にちじょう|everyday, daily, ordinary
あふれる||to overflow, to brim over, to flood
お宅|お|your house, your home, your family
録る|とる|to record, to make
妙|みょう|strange, weird, odd
依頼|いらい|request
舞い込む|まいこむ|to come fluttering in, to come dancing in
築|ちく|years since it was built
九十年|きゅうじゅう|90 years
一段ごと|いち|with each step
音|おと|sound
きしむ||to jar, to creak, to grate
聞き分ける|ききわける|to recognize by sound
上り下り|のぼりおり|going up and down, ascent and descent
音源|おんげん|sound source, sound generator
澄む|すむ|to become clear, to become transparent
足音|あしおと|sound of footsteps
いつ||when; いつの間にか: before I knew it
受け継ぐ|うけつぐ|to inherit, to succeed, to take over
間違いだらけ|まちがい|full of mistakes
とうもころし||“corn” said the wrong way (とうもろこし)
おくすり||medicine
おつる||change (money back)
やわらかい||soft, tender, pliant
いずれ||sooner or later, one day
置き換わる|おきかわる|to be rearranged or transposed
名づける|なづける|to name, to call, to christen
五十音順|ごじゅうおんじゅん|in あいうえお order
上がる|あがる|to start (school)
みるみる||very fast, in a twinkle, before one's eyes
思春期|ししゅんき|puberty, adolescence
必要最低限|ひつようさいていげん|bare minimum, minimum necessary
交わす|かわす|to exchange
返る|かえる|to come back
居間|いま|living room, sitting room
書き加える|かきくわえる|to add
項目|こうもく|headword, entry
流ちょう|りゅうちょう|fluent, flowing
もはや||no longer, not any more
八十九歳|はちじゅう|89 years old
言語学者|げんご|linguist
二年|に|2 years
思い出話|おもいでばなし|reminiscent talk
表す|あらわす|to represent, to signify, to stand for
向き|むき|direction, facing
十四|じゅう|14
分かれる|わかれる|to branch, to fork, to diverge
漁|りょう|fishing, gathering seafood
鶏|にわとり|chicken, domestic chicken
何十回目|なんじゅっかいめ|the umpteenth time
挑戦|ちょうせん|challenge, defiance, dare
一羽|いちわ|1 bird
疑わしい|うたがわしい|doubtful, questionable, uncertain
話者|わしゃ|speaker, narrator
深夜|しんや|late at night
工房|こうぼう|workshop, studio, atelier
世間|せけん|world, society, people
寝静まる|ねしずまる|to fall asleep
弟子入り|でしいり|becoming a pupil, becoming an apprentice
主人|しゅじん|shop owner, master
温度計|おんど|thermometer
はかり||scales, weighing machine
生地|きじ|dough, batter
機嫌|きげん|humour, humor, temper
理屈|りくつ|theory, reason
重んじる|おもんじる|to respect, to honor
納得|なっとく|consent, assent, agreement
密か|ひそか|secret, private, surreptitious
湿度|しつど|level of humidity
発酵|はっこう|fermentation, zymosis
分析|ぶんせき|analysis
勘|かん|perception, intuition, the sixth sense
判明|はんめい|establishing, proving, ascertaining
誤差|ごさ|measurement error, calculation error
小さじ|こさじ|teaspoon
満つ|みつ|to reach (an amount); 満たない: less than
読み込む|よみこむ|to fetch, to read, to load
俺|おれ|I, me
言い争い|いいあらそい|a quarrel, argument
一致|いっち|coincidence, agreement, union
我ながら|われながら|even if I say so myself
絶品|ぜっぴん|superb piece of work, masterpiece
数回|すう|several times, a few times
程度|ていど|degree, amount, grade
断る|ことわる|to refuse, to reject, to dismiss
勇気|ゆうき|courage, bravery, valour
損|そん|loss, damage, harm
幹事|かんじ|executive secretary, coordinator
休日出勤|きゅうじつしゅっきん|working on a day off
役目|やくめ|duty, role, function
講師|こうし|lecturer
開口|かいこう|opening, aperture
受講生|じゅこう|students attending lectures
反射|はんしゃ|reflex, reflection
練習問題|れんしゅうもんだい|exercises, practice problem
笑い事|わらいごと|laughing matter
拒む|こばむ|to refuse, to reject, to decline
十週間|じゅう|10 weeks
講座|こうざ|course
自然|しぜん|natural, spontaneous, automatic
上級|じょうきゅう|advanced level, high grade, senior
コース||course, route, trail
きっぱり||clearly, plainly, distinctly
お断る|お|to refuse, to turn down
修了証|しゅうりょう|evidence of course completion
差し出す|さしだす|to present, to submit, to tender
町全体|まちぜんたい|the whole town
三日間|み|3 days
切れかける|きれかける|to be about to run out
握りしめる|にぎりしめる|to grasp tightly
募る|つのる|to grow stronger
恐ろしい|おそろしい|terrible, dreadful, terrifying
二日目|ふつかめ|the 2nd of the month, or 2 days
隣家|りんか|neighbouring house, neighboring house
冷凍庫|れいとう|freezer
溶ける|とける|to melt, to thaw, to fuse
つる||to lure, to attract
懐中電灯|かいちゅうでんとう|torch, flashlight
影絵|かげえ|shadow picture, silhouette, shadowgraph
見上げる|みあげる|to look up at, to raise one's eyes
尽くす|つくす|to exhaust, to run out
町中|まちじゅう|the whole town, all over the town
歓声|かんせい|cheer, shout of joy
上がる|あがる|to enter, to come in, to go in
ほんの||mere, only, just
翌月|よくげつ|following month
町内会|ちょうないかい|neighborhood association
少女|しょうじょ|little girl, maiden, young lady
遥|はるか|Haruka, a name
羨ましい|うらやましい|enviable
怒鳴る|どなる|to shout, to yell
けろり||completely, entirely
なお||still, even so
半ば|なかば|half, one half
本気|ほんき|seriousness, earnestness, truth
返る|かえる|to come back (an answer)
半信半疑|はんしんはんぎ|half in doubt, half-convinced, dubious
二十年|にじゅう|20 years
手すり|てすり|handrail, railing, banister
ばかばかしい||absurd, ridiculous, silly
心なし|こころなし|(心なしか) somehow, it seems
食う|くう|to eat; 何食わぬ顔: an innocent face
苦|く|pain, hardship; 苦にする: to worry about
近ごろ|ちかごろ|lately, these days
一円玉|いちえんだま|one-yen coin
硬貨|こうか|coin
製造|せいぞう|manufacture, production
二円|に|2 yen
皮肉|ひにく|irony, sarcasm, cynicism
実験|じっけん|experiment
釣り銭|つりせん|change
受け取る|うけとる|to receive, to get, to accept
見向く|みむく|to look towards; 見向きもしない: ignore
昭和|しょうわ|reminiscent of the Shōwa era
傷だらけ|きず|covered in scratches
生まれ|うまれ|birth, born in
五年後|ご|5 years later
旅先|たびさき|place you're travelling in
神社|じんじゃ|Shinto shrine
賽銭箱|さいせんばこ|offertory box
裏返す|うらがえす|to turn inside out, to turn the other way
思いつく|おもいつく|to think of, to hit upon
物好き|ものずき|curiosity, fancifulness, whimsy
ほか||other; ほかならない: nothing but
設計者|せっけい|designer
庭師|にわし|gardener
長らく|ながらく|long, long time
見いだせる|みいだせる|to be able to find
据える|すえる|to place, to fix, to set
植える|うえる|to plant, to grow, to raise
枯れる|かれる|to wither, to be blasted, to die
建築|けんちく|construction, architecture
志す|こころざす|to aim to be
空間|くうかん|space, room, airspace
創造|そうぞう|creation
総なめ|そうなめ|winning every one of them
代表作|だいひょう|most important work, representative work
詰まる|つまる|to be stuck, to be lost for words
評す|ひょうす|to describe, to judge
行き詰まる|いきづまる|to come to a dead end
帰郷|ききょう|homecoming, return to one's home
枯山水|かれさんすい|dry landscape garden, rocks and sand
白砂|はくしゃ|white sand
黙々|もくもく|silent, mute, dumb
筋|すじ|line, stripe, streak
状態|じょうたい|state, condition, situation
真意|しんい|real intention, true motive, true meaning
さらに||furthermore, again, after all
委ねる|ゆだねる|to entrust to, to leave to
作り手|つくりて|maker, builder, creator
入り込む|はいりこむ|to go into, to come into, to penetrate
余地|よち|place, room, margin
死後|しご|after death
手がける|てがける|to work on, to handle
用途|ようと|use, service, purpose
定める|さだめる|to decide, to determine
一室|いっしつ|one room
設ける|もうける|to set up, to establish, to organize
予算|よさん|estimate, budget
批判|ひはん|criticism, judgement, judgment
断ずる|だんずる|to decide, to determine
数年|すう|several years, a few years
贋作師|がんさく|art forger
弁明|べんめい|explanation, excuse, clarification
法廷|ほうてい|court, courtroom
老画家|ろう|old painter
終始|しゅうし|from beginning to end, the whole time
穏やか|おだやか|calm, quiet, gentle
口調|くちょう|tone, manner of talking
自ら|みずから|oneself
罪|つみ|crime, sin, wrongdoing
余す|あます|to leave over; 余すところなく: fully
贋作|がんさく|fake, counterfeit
四十年|よんじゅう|40 years
名だたる|なだたる|famous, notorious, noted
飾る|かざる|to decorate, to ornament, to adorn
こぞる||(こぞって) all together
絶賛|ぜっさん|high praise, great admiration
筆致|ひっち|stroke of the brush, touch
凌ぐ|しのぐ|to surpass, to outdo, to excel
真相|しんそう|truth, real situation
露見|ろけん|discovery, detection, exposure
彼自身|かれじしん|himself, he himself
名乗り出る|なのりでる|to introduce oneself, to announce oneself
動機|どうき|motive, incentive
しばし||for a short while, for a brief period
のち||later, afterwards
金|かね|money
名|な|name
売れる|うれる|to sell
途端|とたん|the moment that
傍聴席|ぼうちょうせき|visitor's gallery, seats for the public
失笑|しっしょう|laughing at an inappropriate time
嘆息|たんそく|sigh, grieving, lamenting
さざ波|さざなみ|ripple, wavelets
検察官|けんさつ|public prosecutor
鑑賞者|かんしょう|viewer (of art)
欺く|あざむく|to deceive, to delude, to trick
免れる|まぬがれる|to escape, to be saved from
果たして|はたして|really, actually, ever
判決|はんけつ|judicial decision, judgement, judgment
下す|くだす|to give a judgement
買い取る|かいとる|to buy, to purchase
申し出|もうしで|proposal, request, claim
当|とう|this, our, the ... in question
漏らす|もらす|to let leak, to let out
灯台守|とうだいもり|lighthouse keeper
日誌|にっし|journal, log
無人化|むじん|full automation, becoming unmanned
閉鎖|へいさ|closing, closure, shutdown
灯台|とうだい|lighthouse
歴代|れきだい|successive generations
発見|はっけん|discovery, detection, finding
点灯|てんとう|lighting, turning on a light
淡々|たんたん|uninterested, unconcerned, indifferent
書き連ねる|かきつらねる|to make a list, to enumerate
学術|がくじゅつ|science, learning, scholarship
乏しい|とぼしい|meagre, meager, scarce
危うい|あやうい|dangerous, in danger
廃棄処分|はいきしょぶん|disposal, scrapping, replacement
大学院生|だいがく|graduate student
期間|きかん|period, term, interval
空白|くうはく|vacuum, blank, void
留める|とめる|to notice, to be aware of
十九年|じゅう|19 years
文字|もじ|letter, character
七十日間|ななじゅう|70 days
至る|いたる|to reach, to go as far as
丹念|たんねん|painstaking, careful, meticulous
几帳面|きちょうめん|methodical, precise, meticulous
漁師|りょうし|fisherman
子孫|しそん|descendant, posterity, offspring
訪ね歩く|たずねあるく|to go from place to place asking
思い|おもい|thought
証言|しょうげん|testimony, evidence
難破|なんぱ|shipwreck
敵国|てきこく|enemy nation
水兵|すいへい|sailor
かくまう||to shelter, to harbour, to harbor
発覚|はっかく|detection, discovery, coming to light
七十日目|ななじゅう|the 70th of the month, or 70 days
久方ぶり|ひさかた|long time, first in a long time
追い風|おいかぜ|tailwind, fair wind, favorable wind
雄弁|ゆうべん|oratory, eloquence
真実|しんじつ|truth, reality
物語る|ものがたる|to tell, to indicate
現在|げんざい|now, current, present
県|けん|prefecture, county, department
文化財|ぶんか|cultural assets, cultural property
展示|てんじ|exhibition, display
沈む|しずむ|to sink, to fade
地方紙|ちほう|local newspaper
記者|きしゃ|reporter, journalist
誤報|ごほう|false report, incorrect report
豆腐店|とうふ|tofu shop
窮地|きゅうち|dilemma, predicament
追いやる|おいやる|to drive away, to order off, to chase away
食中毒|しょくちゅうどく|food poisoning
断定|だんてい|conclusion, decision, judgement
記事|きじ|article, news story, report
裏付け|うらづけ|support, backing, proof
怠る|おこたる|to be negligent in doing something
拙速|せっそく|rough-and-ready, knocked-up, hasty
訂正|ていせい|correction, revision, amendment
載る|のる|to appear, to be mentioned, to be recorded
客足|きゃくあし|customer traffic, customers, custom
ぱたり||with a clink, with a flop
三代|さん|3 era, generation
下ろす|おろす|to take down, to bring down, to lower
責める|せめる|to condemn, to blame, to criticize
作業場|さぎょうば|workshop, works
招き入れる|まねきいれる|to invite in, to show someone in
凍てつく|いてつく|to freeze
浸す|ひたす|to soak, to dip, to steep
一丁|いっちょう|one block (of tofu)
切り分ける|きりわける|to cut up, to cut and discard
言い訳|いいわけ|excuse
償い|つぐない|recompense, indemnity, atonement
到底|とうてい|possibly, by any means, at all
出勤|しゅっきん|going to work, leaving for work
声高|こわだか|loud
広める|ひろめる|to spread, to propagate, to popularize
二丁|に|two blocks (of tofu)
傷つける|きずつける|to wound, to injure
夜ごと|よごと|every night, nightly
自問|じもん|asking oneself
継ぎ目|つぎめ|joint, seam, joining point
割れる|われる|to break, to be smashed
器|うつわ|bowl, vessel, container
漆|うるし|East-Asian lacquer, japan
金|きん|gold, golden
継ぐ|つぐ|to patch, to mend, to repair
金継ぎ|きんつぎ|repairing pottery with a lacquer mixed with gold, silver, etc.
傷|きず|wound, injury, cut
あえて||purposely, daringly, deliberately
際立つ|きわだつ|to be prominent, to be conspicuous
技法|ぎほう|technique
伯母|おば|aunt
訳あり|わけあり|having special circumstances, imperfect
ひっきりなし||non-stop, constantly
持ち込む|もちこむ|to take something into ..., to bring in
依頼人|いらい|client, requester
経緯|けいい|details, particulars, whole story
見受ける|みうける|to catch sight of, to see, to suppose
夫婦げんか|ふうふげんか|marital quarrel
投げつける|なげつける|to throw at
落ちる|おちる|to come to, to end in
形見|かたみ|keepsake, memento
耳|みみ|edge, crust
断面|だんめん|section, cross section, profile
指先|ゆびさき|fingertip, finger
離婚|りこん|divorce
控える|ひかえる|to be temperate in, to refrain, to abstain
夫婦茶碗|めおとぢゃわん|his and her teacups
携える|たずさえる|to take along, to take with one
元どおり|もとどおり|as before, as ever, as it was originally
構う|かまう|to mind, to care about
絞り出す|しぼりだす|to squeeze out, to wring out
乾く|かわく|to get dry
保つ|たもつ|to keep, to preserve, to hold
室|むろ|drying room for lacquer
幾月|いくつき|how many months
乾かす|かわかす|to dry, to desiccate
茶|ちゃ|tea
注ぐ|そそぐ|to pour
たちまち||in an instant, in a moment, immediately
剥がれる|はがれる|to come unstuck from, to peel off
翌年|よくねん|following year
受け取り|うけとり|receiving, receipt
傍ら|かたわら|beside; while also doing
間柄|あいだがら|relationship, relation, terms
都市|とし|town, city, municipal
地層|ちそう|stratum, geological formation, layer
再開発|さい|redevelopment
発掘調査|はっくつちょうさ|excavation, dig
現場|げんば|the site, the place where it happened
向き合う|むきあう|to confront, to face
地表|ちひょう|surface of the earth, ground surface
三メートル|さん|3 meters
暮らし|くらし|life, living, livelihood
折り重なる|おりかさなる|to lie on top of one another
焼け焦げる|やけこげる|to burn to a crisp, to scorch
帯|おび|band, belt, strip
大火|たいか|large fire
空襲|くうしゅう|air-raid
災禍|さいか|disaster, accident, calamity
層|そう|layer, stratum, seam
真上|まうえ|just above, right overhead
厚い|あつい|thick, deep, heavy
かんざし||ornate hairpin
首|くび|head
遺物|いぶつ|relic, remains, memento
出土|しゅつど|archeological excavation
欠ける|かける|to be chipped, to be missing
体温|たいおん|temperature, body temperature
幕末|ばくまつ|closing days of the Tokugawa shogunate
貝殻|かいがら|seashell, shell
ぎっしり||tightly, densely, closely
竹筒|たけづつ|container made by cutting a piece of bamboo lengthways
土地|とち|locality, region, place
大切|たいせつ|careful
しまい込む|しまいこむ|to put away, to stow away, to tuck away
不明|ふめい|unknown, unidentified
作業員|さぎょう|laborer, blue-collar worker
察する|さっする|to guess, to sense, to presume
埋め戻す|うめもどす|to rebury, to refill, to backfill
地上|ちじょう|above ground, surface, overground
四十階|よんじゅっかい|floor 40, or 40 floors
高層ビル|こうそうびる|high-rise building, tower block
そびえ立つ|そびえたつ|to tower over the surroundings
数センチ|すう|a few centimeters
化す|かす|to turn into
備える|そなえる|to prepare for
胸ポケット|むねぽけっと|breast pocket
相続|そうぞく|succession, inheritance
認知症|にんち|cognitive impairment, senility, dementia
逆転|ぎゃくてん|change, reversal, turn-around
現象|げんしょう|phenomenon
躍起|やっき|frantic, desperate (with に)
混乱|こんらん|disorder, chaos, confusion
おじい||court physician (polite)
ちゃん||(name ending, affectionate)
泣き崩れる|なきくずれる|to break down crying
介護士|かいご|carer, nurse
感情|かんじょう|emotion, feeling, feelings
助言|じょげん|advice, counsel, suggestion
玄関|げんかん|entrance, front door, entryway
なれそめ||how two people first met
頬|ほお|cheek
染める|そめる|to dye, to color
出会い|であい|meeting, rendezvous, encounter
すべ||way, means
どの||Mr., Mrs., Miss
共通|きょうつう|shared, in common
手放す|てばなす|to let go of, to release, to drop
輪郭|りんかく|contour, outline, border
葬儀|そうぎ|funeral service
供える|そなえる|to offer, to sacrifice, to dedicate
日替わり|ひがわり|changing every day
労働|ろうどう|manual labor, toil
渡し舟|わたしぶね|ferry, ferryboat
船頭|せんどう|boatman, ferryman
職業|しょくぎょう|occupation, profession, job
令和|れいわ|Reiwa era
世|よ|age, era, period
細々|ほそぼそ|(細々と) barely keeping going
上流|じょうりゅう|upstream
架かる|かかる|to span, to bridge, to cross
数人|すう|several people, a few people
費用対効果|ひようたいこうか|cost-effectiveness
観点|かんてん|point of view
とう||long ago
廃止|はいし|abolition, repeal
しかり||to be right; しかるべき: ought to be
計上|けいじょう|adding up, counting in
取材|しゅざい|interview
九割|きゅう|ninety percent
のける||(言ってのける) to say boldly
川面|かわも|river surface, surface of a river
知れる|しれる|to become known, to come to light
舟|ふね|ship, boat, watercraft
出せる|だせる|to be able to put out
整える|ととのえる|to get ready, to prepare, to arrange
至上|しじょう|supremacy
職場|しょくば|one's post, place of work, workplace
擦り切れる|すりきれる|to wear out
にわか||sudden, abrupt, unexpected
半日|はんにち|half day
人影|ひとかげ|figure of a person, figures of people
竿|さお|rod, pole
老婦人|ろう|old woman
細める|ほそめる|to make narrow
それ自体|それじたい|the thing itself
世の中|よのなか|society, the world, the times
帰社|きしゃ|return to office
延ばす|のばす|to postpone, to extend
編集長|へんしゅう|editor-in-chief
願い出る|ねがいでる|to ask for, to apply for
指揮者|しき|conductor
左手|ひだりて|left hand
名指揮者|めい|great conductor
謳う|うたう|to extol, to sing the praises of
晩年|ばんねん|one's later years, final years
病|やまい|illness, disease
自由|じゆう|freedom, liberty
右手|みぎて|right hand
拍|はく|beat
刻む|きざむ|to tick away, to beat out
司る|つかさどる|to rule, to govern, to administer
奪う|うばう|to snatch away, to dispossess, to steal
等しい|ひとしい|equal, identical, the same
宣告|せんこく|sentence, verdict, pronouncement
引退|いんたい|retirement
避ける|さける|to avoid
憶測|おくそく|guess, speculation, supposition
飛び交う|とびかう|to fly about, to flutter about
予定どおり|よていどおり|as planned
舞台|ぶたい|stage
言い張る|いいはる|to insist, to assert
稽古場|けいこ|training room, gymnasium
重苦しい|おもくるしい|heavy, gloomy, oppressive
張り詰める|はりつめる|to be tense, to be stretched tight
上着|うわぎ|coat, tunic, jacket
収める|おさめる|to dedicate, to make an offering, to pay
細やか|こまやか|fine, careful, delicate
指示|しじ|instructions
響き|ひびき|sound, noise
濁る|にごる|to become muddy, to become cloudy
演奏|えんそう|musical performance
聴く|きく|to listen
頼る|たよる|to rely on, to depend on, to count on
怠慢|たいまん|negligence, neglect, carelessness
思い知らす|おもいしらす|to make someone realize
本番|ほんばん|the actual performance
弦|げん|string, stringed instrument
弱音|じゃくおん|soft sound
隅々|すみずみ|every corner, every nook and cranny
染みる|しみる|to pierce, to penetrate, to soak in
のむ||to hold, to catch (one's breath)
導く|みちびく|to guide, to lead, to show the way
奏者同士|そうしゃ|the players among themselves
探り当てる|さぐりあてる|to find out
終演後|しゅうえん|after the performance
楽屋|がくや|dressing room, green room, backstage
余計|よけい|unnecessary, extra
苦笑|くしょう|bitter smile, wry smile, strained laugh
指揮|しき|command, direction
雪国|ゆきぐに|snow country
豪雪地帯|ごうせつちたい|area of heavy snowfall
携わる|たずさわる|to engage in, to participate in
みなす||to consider as, to regard, to deem
発想|はっそう|idea, conception, way of thinking
抜け出せる|ぬけだせる|to be able to get out
溶かす|とかす|to melt
滑り落とす|すべりおとす|to drop into, to slip into
設計|せっけい|plan, design, layout
関心|かんしん|concern, interest
一点|いち|1 point
集約|しゅうやく|bringing together; 集約される: comes down to
転機|てんき|turning point
二百年|にひゃく|the year 200
農家|のうか|farmhouse
解体|かいたい|demolition, taking down, dismantling
立ち会う|たちあう|to be present, to be witness to
一本一本|いっぽんいっぽん|each one (of long things)
山側|やまがわ|mountain-side
施工|しこう|construction, constructing, carrying out
拙い|つたない|poor-quality, shoddy, crude
合点|がてん|understanding; 早合点: jumping to conclusions
請け負う|うけおう|to contract, to undertake
年老いる|としおいる|to grow old
大工|だいく|carpenter
重み|おもみ|weight
均衡|きんこう|equilibrium, balance
いわば||so to speak, so to call it, as it were
未完成|み|incompletion, incomplete, unfinished
半年後|はんとし|half a year later
最新|さいしん|latest, newest, late-breaking
理論|りろん|theory
駆使|くし|using freely, making full use of
自負|じふ|pride, self-confidence
崩れ去る|くずれさる|to crumble away, to collapse
先人|せんじん|predecessor, pioneer, ancestor
知恵|ちえ|wisdom, wit, sagacity
手放し|てばなし|(手放しで) without reservation
賛美|さんび|praise, glorification, extolment
技術者|ぎじゅつ|engineer, technical expert, technician
傾斜|けいしゃ|inclination, slant, slope
測量|そくりょう|measurement, surveying
数値|すうち|numerical value, numerics
置き換える|おきかえる|to replace, to move
現代|げんだい|nowadays, modern era, modern times
素材|そざい|material
再現|さいげん|reappearance, reemergence, return
取りかかる|とりかかる|to start on
公民館|こうみん|community center
視察団|しさつ|inspection group
欠陥|けっかん|defect, fault, flaw
初雪|はつゆき|first snow, first snowfall
水準器|すいじゅん|spirit level, level, leveling instrument
気泡|きほう|bubble
見届ける|みとどける|to make sure of, to assure oneself of
無名|むめい|nameless, unnamed, anonymous
投書家|とうしょか|contributor, correspondent
投書欄|とうしょらん|readers' column
かねて||previously, already, for some time
常連|じょうれん|regular customer, regular patron
欠かす|かかす|to miss, to fail
糾弾|きゅうだん|censure, denunciation, attack
説く|とく|to explain, to advocate, to preach
ベビーカー||stroller
類い|たぐい|kind, sort, type
末尾|まつび|end
ご報告|ご|report, information (polite)
一文|いちぶん|sentence
論争|ろんそう|dispute, controversy
紙面|しめん|space on a page
活気|かっき|energy, liveliness
方針|ほうしん|policy, course, plan
見送る|みおくる|to let pass, to pass up
百枚|ひゃく|100 flat things
災害|さいがい|calamity, disaster, misfortune
投書|とうしょ|letter to the editor
怒り|いかり|anger, rage, fury
切実|せつじつ|earnest, sincere, acute
読み進める|よみすすめる|to read on
息苦しい|いきぐるしい|choking, suffocating, stifling
思い立つ|おもいたつ|to set one's mind on doing
まとめる||to put together
割く|さく|to set aside (space, time)
掲載|けいさい|printing, publishing
叱責|しっせき|reprimand, rebuke, reproach
反響|はんきょう|response, reaction, repercussions
ひと月|ひと|one month
筆跡|ひっせき|handwriting
知らせ|しらせ|news, word, tidings
ダム||dam
行き交う|いきかう|to come and go, to go back and forth
川床|かわどこ|riverbed
連なり|つらなり|series, range
化する|かする|to change into, to convert into
賛否|さんぴ|yes and no, for and against
二分|に|2 minutes
村人|むらびと|villager
完成後|かんせい|after it was finished
口|くち|speaking, speech, talk
きく||(口をきく) to speak to someone
恩恵|おんけい|grace, favor
言い分|いいぶん|one's side of the story
対立|たいりつ|confrontation, opposition, antagonism
仲裁|ちゅうさい|arbitration, intercession, mediation
初期|しょき|early, initial stage
川開き|かわびらき|summer river festival
一巻|いっかん|one roll
フィルム||film
上映|じょうえい|screening, showing
企画|きかく|planning, project, plan
教員|きょういん|teacher, instructor, teaching staff
両派|りょうは|both groups, both factions
長老|ちょうろう|elder, senior
開始時刻|かいしじこく|starting time
策|さく|plan, policy, means
講ずる|こうずる|to take (measures)
算段|さんだん|trying to think of a way, devising means
褌姿|ふんどしすがた|dressed in a loincloth
飛び込む|とびこむ|to jump in, to leap in, to plunge into
代わる代わる|かわるがわる|alternately, by turns
映し出す|うつしだす|to project, to show
おまえ||you (rough)
闇|やみ|darkness, the dark
母親|ははおや|mother
しがみつく||to cling
応じる|おうじる|to respond, to satisfy, to accept
ばつ||(ばつが悪い) awkward, embarrassed
咳払い|せきばらい|clearing one's throat, cough
屋台|やたい|cart, stall, stand
校正者|こうせい|proofreader
出版物|しゅっぱん|publication
誤り|あやまり|error, mistake, slip
生業|なりわい|occupation, calling
留まる|とどまる|to stop at
誤植|ごしょく|misprint, typographical error, typo
取り除く|とりのぞく|to remove, to deinstall, to take away
割|わり|rate, return; 割に合わない: not worth it
透明さ|とうめい|transparency
誇り|ほこり|pride
老作家|ろう|old writer
遺作|いさく|posthumous works
一箇所|いっかしょ|one place, the same place, one spot
矛盾|むじゅん|contradiction, inconsistency
行き当たる|いきあたる|to hit, to run into, to light on
冒頭|ぼうとう|beginning, start, outset
終章|しゅうしょう|final chapter, last chapter, last section
寝そべる|ねそべる|to sprawl, to lie sprawled
作者|さくしゃ|creator, author, writer
混濁|こんだく|turbidity, cloudiness, opacity
意図|いと|intention, aim, design
編集部|へんしゅうぶ|editorial department
記憶違い|きおくちがい|mistaken memory, trick of the memory
一節|いっせつ|a verse, stanza, paragraph
削除|さくじょ|deletion, elimination, erasure
方向|ほうこう|direction
筆圧|ひつあつ|pressure of the pen
数行|すう|several lines, many lines
見過ごせる|みすごせる|to be able to overlook
執筆|しっぴつ|writing
連れ添う|つれそう|to become a couple, to be man and wife
亡くす|なくす|to lose
願い|ねがい|desire, wish, hope
職業倫理|しょくぎょうりんり|professional ethics
照らす|てらす|to check against, to shine on
疑問点|ぎもんてん|point of uncertainty, unclarified issue
散々|さんざん|thoroughly, completely, utterly
刊行後|かんこう|after publication
読者|どくしゃ|reader
影絵師|かげえ|shadow-puppet artist
仕掛け|しかけ|device, trick
娯楽|ごらく|pleasure, amusement
芝居|しばい|play, drama
一座|いちざ|troupe, company
代|だい|generation, time (as head of the family)
運命|うんめい|fate, destiny, lot
蝋燭|ろうそく|candle
炎|ほのお|flame
紡ぐ|つむぐ|to spin, to make yarn
芸|げい|art, craft, accomplishment
時代錯誤|じだいさくご|anachronism
甚だしい|はなはだしい|extreme, excessive, terrible
見限る|みかぎる|to give up on
納屋|なや|shed, barn, outhouse
積む|つむ|to pile up
月明かり|つきあかり|moonlight
咎める|とがめる|to blame, to reproach, to censure
一ミリ|いち|an inch, a little bit, one millimeter
世|よ|world, society, public
縁|えん|fate, destiny
ゆかり||connection, relation, affinity
電力会社|でんりょくがいしゃ|power company
職|しょく|job, work, employment
絶やす|たやす|to let go out, to let die, to run out of
務め|つとめ|service, duty, business
豪雪|ごうせつ|tremendous snowfall, heavy snow
送電線|そうでん|power line
寸断|すんだん|cutting to pieces, tearing to pieces
避難所|ひなん|shelter, safe shelter, evacuation shelter
復旧|ふっきゅう|restoration, restitution, rehabilitation
見通し|みとおし|prospect, outlook
怯える|おびえる|to become frightened, to be frightened
泣き声|なきごえ|cry, crying voice
体育館|たいいく|gymnasium
渡る|わたる|to extend, to cover, to range
手近|てぢか|near, close by, within reach
段ボール|だんぼーる|cardboard
爪|つめ|nail, claw, talon
狐|きつね|fox
ちぎる||to tear
かしげる||to tilt, to lean, to incline
夜明け|よあけ|dawn, daybreak
落胆|らくたん|discouragement, despondency, dejection
完了|かんりょう|completion, conclusion
報告|ほうこく|report, information
値切る|ねぎる|to drive a bargain, to beat down the price
蚤の市|のみのいち|flea market
古道具|ふるどうぐ|old furniture, curios, secondhand goods
商う|あきなう|to trade in, to deal in, to sell
見せつける|みせつける|to make a display of, to show off
百円|ひゃく|100 yen
五十円|ごじゅう|50 yen
珈琲|こーひー|coffee
平然|へいぜん|calm, composed, cool
飲み干す|のみほす|to drink up, to drain
日曜|にちよう|Sunday
老紳士|ろう|old gentleman, elderly gentleman
値|ね|price, cost
ひそめる||(眉をひそめる) to frown
買い求める|かいもとめる|to buy
取っ手|とって|handle, grip, knob
急須|きゅうす|small teapot
燭台|しょくだい|candlestick, candlestand
売り物|うりもの|article for sale, goods for sale, offering
目利き|めきき|good eye for quality
装う|よそおう|to pretend, to act
冷やかし|ひやかし|just looking, not buying
さも||as if (really)
変わり者|かわりもの|eccentric, oddball, character
仲間内|なかまうち|among people in the trade
代金|だいきん|price, cost, charge
追う|おう|to chase, to run after, to pursue
行き着く|いきつく|to arrive at, to end up
身寄り|みより|relative, relation
施設|しせつ|care home, facility
野|の|plain, field
生ける|いける|to arrange, to plant
帽子掛け|ぼうし|hat rack, hat stand, hat peg
居る|いる|to be (people, animals)
片隅|かたすみ|corner, nook
募集|ぼしゅう|recruitment, invitation, selection
絶える|たえる|to die out, to peter out
標本室|ひょうほん|specimen room, herbarium
蝶|ちょう|butterfly
博物館|はくぶつ|museum
百年|ひゃく|100 years
採集|さいしゅう|collecting, gathering
一頭|いっとう|1 large animal
種|しゅ|seed
絶滅|ぜつめつ|extinction, extermination
現存|げんそん|existing, living, extant
標本|ひょうほん|example, specimen, sample
ラベル||label
採集者|さいしゅう|collector
日付|ひづけ|date, dating
走り書き|はしりがき|scribbling, scrawl, hasty writing
予感|よかん|presentiment, premonition, hunch
網|あみ|net, netting
学芸員|がくげい|curator
科学|かがく|science
暴挙|ぼうきょ|violence, reckless action, outrage
憤る|いきどおる|to be angry, to resent, to be enraged
遺族|いぞく|bereaved family, surviving family
寄贈|きぞう|donation
読み解く|よみとく|to read and understand
揺らぐ|ゆらぐ|to waver, to feel shaken
翌春|よくはる|next spring
鉱山|こうざん|mine
嘆願書|たんがん|petition
役人|やくにん|government official
証|あかし|proof
後の世|のちのよ|after ages, posterity, future life
手渡す|てわたす|to hand over, to surrender
振り下ろす|ふりおろす|to swing downward
記述|きじゅつ|description, account
滲む|にじむ|to blur, to blot, to be blurred
判読|はんどく|decipherment, interpretation, making out
善悪|ぜんあく|good and evil
物差し|ものさし|ruler, measure
霧|きり|fog, mist
頼りない|たよりない|unreliable, undependable, indefinite
解説|かいせつ|explanation, commentary, exposition
文|ぶん|composition, text, writings
閉館後|へいかん|after closing (a museum)
羽|はね|wing
引き継ぎ|ひきつぎ|taking over, handing over
町工場|まちこうば|small factory in town, backstreet workshop
営む|いとなむ|to run, to operate, to conduct
経理|けいり|accounting, administration
収める|おさめる|to keep, to store
手順書|てじゅん|process document, procedure manual
調整|ちょうせい|adjustment, regulation, coordination
一点張り|いってんばり|persistence, single-mindedness
倒れる|たおれる|to collapse, to fall ill
説得|せっとく|persuasion
昨年|さくねん|last year
暮れ|くれ|end of the year
記録用紙|きろく|recording sheets
暗黙|あんもく|tacit, unspoken, implicit
洗いざらい|あらいざらい|everything
言語化|げんご|verbalizing, putting into words
意気|いき|spirit, heart, disposition
込む|こむ|(意気込む) to be eager
消息|しょうそく|news, letter, contact
仕入れ先|しいれさき|supplier
肝心|かんじん|essential, important, crucial
話す|はなす|to tell, to explain, to narrate
苛立つ|いらだつ|to be irritated, to get annoyed
心外|しんがい|hurtful, unexpected and unfair
不況|ふきょう|depression, recession, slump
材料|ざいりょう|ingredients, material
引き継ぐ|ひきつぐ|to take over, to hand over
写し取れる|うつしとれる|to be able to copy down
書式|しょしき|prescribed form, format
冷める|さめる|to get cold
およそ||about, roughly, approximately
無縁|むえん|unrelated, unconnected, irrelevant
辞する|じする|to leave (humble)
束|たば|bundle, bunch, sheaf
載せる|のせる|to place on
かすか||faint, dim, weak
程遠い|ほどとおい|far away, far off
雨宿り|あまやどり|taking shelter from rain
哲学者|てつがく|philosopher
夕立|ゆうだち|evening shower
山門|さんもん|temple gate
駆け込む|かけこむ|to run into, to rush into
先客|せんきゃく|the preceding visitor
濡れる|ぬれる|to get wet
意|い|mind; 意に介さない: not to care
介す|かいす|(意に介さない) not to care
風情|ふぜい|appearance, air
雨脚|あまあし|passing shower, streaks of pouring rain
旨|むね|to the effect that
連絡|れんらく|connection (with a train, bus, etc.)
上がる|あがる|to be finished, to be done, to be over
論|ろん|theory, doctrine
講ずる|こうずる|to lecture, to read aloud
見解|けんかい|opinion, point of view
存外|ぞんがい|beyond expectation
面持ち|おももち|expression, look, countenance
申し上げる|もうしあげる|to say, to tell, to state
さっぱり||(not) at all
呆気|あっけ|being taken aback, state of shock
軒先|のきさき|edge of the eaves, house frontage
雫|しずく|drop, drip
一つ二つ|ひと|one or two, a few, small number
愉快|ゆかい|pleasant, delightful, enjoyable
見切り|みきり|giving up; 見切りをつける: give up on
不意|ふい|sudden, abrupt, unexpected
突く|つく|to catch (off guard)
言葉どおり|ことばどおり|exactly as stated, verbatim
石畳|いしだたみ|stone paving, cobble paving, sett
湯気|ゆげ|steam, vapour, vapor
立ちのぼる|たちのぼる|to rise up, to go up
述べる|のべる|to state, to express, to mention
そびれる||to miss a chance, to fail to do
石段|いしだん|stone steps, stone stairway
おぼす||(〜とおぼしき) that seems to be
凡庸|ぼんよう|mediocre, ordinary, commonplace
英雄|えいゆう|hero, heroine, great person
祖国|そこく|motherland, fatherland, native country
伝記|でんき|biography, life story
記念館|きねん|museum, memorial hall
膨大|ぼうだい|huge, vast, enormous
非凡さ|ひぼん|extraordinariness, brilliance
裏付ける|うらづける|to support, to back up, to substantiate
神童|しんどう|child prodigy, infant genius, wonder child
嵐|あらし|storm, tempest
出来る|できる|to be good at, to be permitted
逸話|いつわ|anecdote
数々|かずかず|many, numerous, various
違和感|いわかん|feeling that something is off
抱く|いだく|to hold (a feeling)
生家|せいか|house where one was born
運ぶ|はこぶ|to go (足を運ぶ: to go in person)
名乗る|なのる|to give one's name, to introduce oneself
困惑|こんわく|bewilderment, perplexity, embarrassment
代々|だいだい|for generations, hereditary
言い伝える|いいつたえる|to hand down, to pass on
決戦|けっせん|decisive battle, deciding match, play-off
逃げ帰る|にげかえる|to scurry home, to run home, to fly back
芋|いも|potato
公|おおやけ|lord, prince
不興|ふきょう|displeasure, ill humour, ill humor
頓挫|とんざ|setback, deadlock
恐怖|きょうふ|fear
前|まえ|forward, ahead
全文|ぜんぶん|whole passage, full text, whole sentence
いささか||a little, a bit, somewhat
脚色|きゃくしょく|dramatization, embellishment, exaggeration
掲げる|かかげる|to put up, to hang out, to fly
刊行|かんこう|publication, issue
倍増|ばいぞう|double
聞き及ぶ|ききおよぶ|to hear of, to learn of
冠する|かんする|to name after, to bear the name
ひっそり||quiet, still, silent
合唱団|がっしょう|chorus group, choir
団員|だんいん|group member
楽譜|がくふ|score, sheet music
視線|しせん|one's line of sight, one's gaze
手話|しゅわ|sign language
旋律|せんりつ|melody, tune
連なる|つらなる|to extend, to stretch out
立ち現れる|たちあらわれる|to manifest itself, to manifest oneself
音楽評論家|おんがくひょうろんか|music critic
評する|ひょうする|to evaluate, to appraise, to comment on
途方|とほう|(途方に暮れる) to be at a loss
暮れる|くれる|(途方に暮れる) to be at a loss
音程|おんてい|pitch, key
音色|ねいろ|tone color, tone quality
いかなる||any kind of, every, whatsoever
尺度|しゃくど|gauge, standard, measure
測る|はかる|to measure, to weigh, to survey
第一|だい|first, foremost, number one
半ば|なかば|middle, halfway, midway
差しかかる|さしかかる|to come near, to approach
異様|いよう|bizarre, strange, eccentric
感覚|かんかく|sense, sensation, feeling
襲う|おそう|to attack, to assail, to make an assault
静止|せいし|stillness, repose, standing still
刹那|せつな|moment, instant
休符|きゅうふ|rest (in music)
疑い|うたがい|doubt, question, uncertainty
恥じる|はじる|to feel ashamed
終演|しゅうえん|end of a performance
客席|きゃくせき|guest seating, passenger seat
無数|むすう|innumerable, countless, numberless
ひらひら||fluttering
見まね|みまね|copying by watching
手首|てくび|wrist
不覚|ふかく|(不覚にも) in spite of myself
こぼす||to spill, to drop, to shed
載せる|のせる|to print (in a newspaper)
批評|ひひょう|criticism, review, commentary
消し|けし|erasing
掛け合う|かけあう|to negotiate (with someone about)
見出し|みだし|heading, headline, title
送り返す|おくりかえす|to send back
権利|けんり|right, privilege
過ち|あやまち|fault, error, indiscretion
半永久|はんえいきゅう|semipermanence
検索|けんさく|looking up, retrieval, searching for
特権|とっけん|privilege, special right
弁護士|べんご|lawyer, attorney
扱う|あつかう|to deal with, to treat, to handle
きわまり||(切実きわまりない) extremely
訴え|うったえ|lawsuit, complaint
若気|わかげ|youthful impetuosity, youthful vitality
盾|たて|shield, buckler, escutcheon
改ざん|かいざん|alteration, falsification, faking
論者|ろん|advocate, disputant, debater
双方|そうほう|both parties, both sides
理|り|reason, principle, logic
安易|あんい|easy, simple
白黒|しろくろ|black and white, monochrome
不正|ふせい|injustice, unfairness, wrongdoing
告発|こくはつ|indictment, prosecution, complaint
裏切り者|うらぎりもの|betrayer, traitor, turncoat
罵る|ののしる|to abuse, to curse at, to shout abuse at
打ち込む|うちこむ|to type in
てっきり||surely, certainly, without doubt
独りぼっち|ひとりぼっち|aloneness, loneliness, solitude
法|ほう|law, act, principle
請求|せいきゅう|claim, demand, charge
想定|そうてい|hypothesis, supposition, assumption
判例|はんれい|precedent
埋もれる|うずもれる|to be buried, to be covered, to be hidden
幾|いく|many
交渉|こうしょう|negotiations, discussions
追記|ついき|PS, postscript
運び|はこび|progress, pace, carriage
ご相談|ご|consultation, discussion (polite)
方|かた|way, direction; person (polite)
下記|かき|the following
彫刻家|ちょうこくか|engraver, carver, sculptor
滅び|ほろび|ruin, passing away
歩む|あゆむ|to walk, to go on foot
祝宴|しゅくえん|celebratory banquet, feast
華|はな|flower, blossom, bloom
乾杯|かんぱい|toast, drink
音頭|おんど|lead; 乾杯の音頭: leading the toast
失いかける|うしないかける|to be about to lose
心血|しんけつ|heart and soul, all one's heart
酔狂|すいきょう|whim, vagary, capriciousness
程|ほど|limit, extent
親族|しんぞく|relative, relation
呆れる|あきれる|to be amazed, to be shocked
零下|れいか|below zero, sub-zero
鑿|のみ|chisel
研ぐ|とぐ|to sharpen, to hone, to whet
捉える|とらえる|to catch, to capture
駆け出し|かけだし|beginner, just starting out
長持ち|ながもち|long-lasting, long-wearing, wears well
腐心|ふしん|taking great pains
病床|びょうしょう|sickbed, bed
彫る|ほる|to carve, to engrave, to sculpt
枕元|まくらもと|bedside, near one's pillow
日差し|ひざし|sunlight, rays of the Sun
花びら|はなびら|petal
縁|ふち|rim, brim, edge
一滴一滴|いってきいってき|each drop
いとおしむ||to love, to be attached to, to cherish
散る|ちる|to fall
消えゆく|きえゆく|to gradually disappear, to be vanishing
悟る|さとる|to understand, to comprehend, to realize
順|じゅん|order
思い描く|おもいえがく|to imagine, to picture
宴|えん|banquet, party
果てる|はてる|to end, to be finished, to be exhausted
盆|ぼん|tray
根元|ねもと|base, root, roots
辺境|へんきょう|remote region, frontier, border
図書係|としょがかり|librarian
南極|なんきょく|the Antarctic, Antarctica
観測隊|かんそく|research expedition
同行|どうこう|accompanying, travelling together
正式|せいしき|due form, official, formality
肩書|かたがき|title, job title, position
設営|せつえい|setting up, construction, preparation
兼|けん|and also (holding two jobs)
越冬|えっとう|passing the winter, hibernation
三冊|さん|3 books
百冊|ひゃく|100 books
蔵書|ぞうしょ|collection of books, library
昇る|のぼる|to ascend, to rise
活字|かつじ|printed text, print
飢える|うえる|to starve, to be famished, to be hungry
隊員|たいいん|troops, group members, team members
奪い合う|うばいあう|to scramble for, to struggle for
頁|ぺーじ|page
繰る|くる|to turn, to flip through, to leaf through
集中|しゅうちゅう|concentration, being focused on one thing
冒険小説|ぼうけんしょうせつ|adventure story, novel of adventure
専門書|せんもん|technical book, specialized book, treatise
千切り|せんぎり|finely cut strips, shredded vegetables
青じそ|あおじそ|green beefsteak plant, green perilla
直前|ちょくぜん|just before
散らす|ちらす|to scatter, to cause a shower of
暗唱|あんしょう|recitation, reciting from memory
新鮮|しんせん|fresh
望む|のぞむ|to desire
文章|ぶんしょう|writing, composition, essay
詩|し|poem
勝る|まさる|to excel, to surpass, to exceed
帯びる|おびる|to take on, to have
極夜|きょくや|polar night
些細|ささい|trivial, slight
口論|こうろん|quarrel, argument, row
隊|たい|expedition team
険悪|けんあく|hostile, tense
時期|じき|time, season, period
権限|けんげん|power, authority, jurisdiction
交代|こうたい|taking turns
朗読|ろうどく|reading aloud, recitation
渋々|しぶしぶ|reluctantly, unwillingly
面々|めんめん|every person, each one, everybody
隊長|たいちょう|leader of the expedition
大真面目|おおまじめ|deadly serious, deadly earnest
茶碗蒸し|ちゃわん|chawanmushi
吹き出す|ふきだす|to burst into laughter
間断|かんだん|break in time, interruption, pause
食堂|しょくどう|dining room, dining hall, cafeteria
温か|あたたか|warm
署名|しょめい|signature
懐かしい|なつかしい|dear, fondly-remembered, beloved
思い起こす|おもいおこす|to recall, to remember
正誤表|せいごひょう|errata, erratum, corrigenda
半生|はんせい|half a lifetime
親類縁者|しんるいえんじゃ|one's relatives by blood and marriage
明け暮れる|あけくれる|to do nothing but
自伝|じでん|autobiography
せいぜい||at the most, at best, to the utmost
自慢話|じまんばなし|boastful speech, bragging
羅列|られつ|list, string (of things)
高|たか|(高をくくる) to take lightly
くくる||(高をくくる) to take lightly
筋立て|すじだて|plot
聞かす|きかす|to tell, to let hear
最終|さいしゅう|last, final, closing
挟み込む|はさみこむ|to insert, to put between, to tuck
釘付け|くぎづけ|glued to, unable to look away
交じる|まじる|to be mixed in
似つかわしい|につかわしい|suitable, appropriate, becoming
文言|もんごん|wording
四十二頁|よんじゅう|page 42
誤|ご|wrong
意志|いし|will, volition, intention
正|せい|correct
追い出す|おいだす|to expel, to drive out
七十八頁|ななじゅう|page 78
面|めん|face
詫びる|わびる|to apologize, to apologise
人間なり|にんげん|in a person's own way
精一杯|せいいっぱい|the best one can do, one's best effort
疎遠|そえん|estrangement, alienation
帳消し|ちょうけし|cancelling out, making even, making up
破り捨てる|やぶりすてる|to tear up and throw away
幾日|いくにち|what day
また||also, too, as well
意地|いじ|stubbornness, obstinacy, willpower
張る|はる|(意地を張る) to be stubborn
数日後|すう|a few days later
ぎこちない||awkward, clumsy, stiff
伊能|いのう|Ino, a last name
忠敬|ただたか|Tadataka, a first name
足跡|そくせき|the path someone left, their work
旧家|きゅうか|old family, old-established family
蔵|くら|warehouse, storehouse, cellar
未完|みかん|incomplete, unfinished
海岸線|かいがん|coastline, shoreline
精緻|せいち|precise, detailed
きわめる||to take to the limit
内陸|ないりく|inland
一角|いっかく|corner, section, point
不自然|ふ|unnatural, artificial, affected
形跡|けいせき|traces, evidence
傷み|いたみ|damage
当主|とうしゅ|head of a family
先祖|せんぞ|ancestor
心酔|しんすい|adoration, admiration
独力|どくりょく|one's own effort
郷里|きょうり|birth-place, home town
農夫|のうふ|farmer, peasant, farmhand
田畑|たはた|fields
耕す|たがやす|to till, to plow, to plough
縄|なわ|rope, cord
杭|くい|stake, post, pile
覚書|おぼえがき|memo, memorandum, note
まつわる||to be connected with
見いだす|みいだす|to find out, to discover, to notice
かの||that well-known ...
忍ぶ|しのぶ|(忍びない) can't bear to
子ら|こ|children
隠れ場|かくれば|hiding place
通る|とおる|to be opened, to go through
正確さ|せいかく|accuracy
捧げる|ささげる|to devote, to sacrifice, to dedicate
人間|にんげん|person, human being
衛星|えいせい|satellite, moon
あらゆる||all, every
写し出す|うつしだす|to project, to show
論文|ろんぶん|thesis, essay, treatise
所在|しょざい|whereabouts, place where one is, position
ついに||in the end, after all, never
書き記す|かきしるす|to write down
査読者|さどく|reviewer (of a paper)
画竜点睛|がりょうてんせい|finishing touch
欠く|かく|to lack
修正|しゅうせい|amendment, correction, revision`,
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
危:き:o,険:けん:o|2614
モモ|2615
私:わたし:k|2616
ボール|2617
あ|2618
くつ|2619
ケン|2620
ちがいます|2621|0
友:とも:k,だち|2622
ユキ|2623
おもちゃ|2624
お,茶:ちゃ:o|2625
ふくろ|2626
では|2627
リー|2628
中:ちゅう:o,国:ごく:or,人:じん:o|2629
マリア|2630
ブラジル,人:じん:o|2631
おみやげ|2632
おかし|2633
とても|2634
あまい|2635
かるい|2636
あつい|2637
つめたい|2638
アイス|2639
ただ|2640
とけい|2641
おじいさん|2642
くろ|2643
しろ|2644|44
二:に:o,ひき|2645
クロ|2646
シロ|2647
スープ|2648
まちます|2649|0
あたたかい|2650
しずか|2651
まど|2652
五:ご:o,千:せん:o,円:えん:o|2653
千:せん:o,円:えん:o|2654
しっぽ|2655
みじかい|2656
からい|2657
におい|2658
からく|2657
めがね|2659
つくえ|2660
あたま|2661
はこ|2662
何:なに:k|73
いす|2663
おばあさん|2664
エレベーター|2665
冷:れい:o,蔵:ぞう:o,庫:こ:o|2666
ぎゅうにゅう|2667
たまご|2668
クリーム|2669
パン,屋:や:k|2670
うしろ|2671
むし|2672
かぎ|2673
手:て:k|2674
動:どう:o,物:ぶつ:o,園:えん:o|2675
動:どう:o,物:ぶつ:o|2676
ぞう|2677
ライオン|2678
ふね|2679
にわ|2680
くだもの|2681
すし|2682
黄:き:k,色:いろ:k|2683
やさい|2684
にんじん|2685
きらい|2686
トマト|2687
やさしい|2688
ひきます|573|0
うたいます|2689|0
おもしろい|2690
二:ふた:k,つ|2691
両:りょう:o,方:ほう:o|2692
おきます|1256|0
は|2693
みがきます|2694|0
五:ご:o,時:じ:o|2695
のります|2696|0
おもしろい|2697
バスてい|2698
しゅくだい|2699
聞:き:k,きます|2700|0
おふろ|2701
十:じゅう:o,一:いち:o,時:じ:o|2702
ねます|2703|0
一:いち:o,日:にち:o|1887
ねます|2704|0
昼:ひる:k,ごはん|2705
ねません|2704|0.5
そうじ|2706
すてます|2707|0
ごはん|2708
チョコレート|2709
しごと|2710
四:よん:k,さい|2711
やります|2712|0
おかし|2713
おべんとう|2714
はきます|2715|0
ぼうし|2716
かぶります|2717|0
げんかん|2718
かかります|2719|0
三:さん:o,さつ|2720
かります|2721|0
五:ご:o,さつ|2722
肉:にく:o,まん|2723
私:わたし:k,たち|2724
のぼります|2725|0
二:に:o,時:じ:o,間:かん:o|2726
いたい|2727
うどん|2728
日本:にほん:j|2729
ふって|2730|1
こわい|2731
開:あ:k,かない|395|3
おします|2732|0
字:じ:o|2733
引:ひ:k,く|2734
引:ひ:k,きます|2734|0
開:あ:k,きました|395|0.2
さとう|2735
明日:あした:j|2052
分:わ:k,かりません|1722|0.5
つかない|515|3
つきません|515|0.5
スマホ|2736
ライト|2737
星:ほし:k|2738
入:はい:k,りません|315|0.5
ぴったり|2739
言:い:k,いません|189|0.5
おそい|2740
四:よん:k,百:ひゃく:o,円:えん:o|2741
さいふ|2742
三:さん:o,百:びゃく:or,円:えん:o|2743
足:た:k,りません|1331|0.5
一:ひと:k,つ|2744
二:に:o,百:ひゃく:o,円:えん:o|2745
泳:およ:k,げない|970|3
泳:およ:k,ぎません|652|0.5
持:も:k,ちます|617|0
動:うご:k,かします|2308|0
むずかしい|2746
文:ぶん:o|2747
分:わ:k,かりません|1535|0.5
おくります|2748|0
三:さん:o,時:じ:o|2749
二:に:o,時:じ:o|2750
二:に:o,時:じ:o,半:はん:o|2751
さら|2752
クッキー|2753
八:はち:o,月:がつ:o|2754
電:でん:o,話:わ:o,番:ばん:o,号:ごう:o|2755
ゼロ|2756
笑:わら:k,います|1166|0
百:ひゃく:o,五:ご:o,十:じゅう:o,円:えん:o|2757
七:なな:k,百:ひゃく:o,円:えん:o|2758
テニス|2759
いそがしい|2760
十:じゅう:o,四:よん:k,分:ぷん:or|2761
八:はち:o,時:じ:o,半:はん:o|2762
三:さん:o,びき|2763
一:いち:o,、,二:に:o|2764
ソファ|2765
三:さん:o,びき,目:め:k|2766
石:いし:k|2767
いました|97|0.2
何:なん:k,さい|2768
二:に:o,十:じゅう:o,五:ご:o,さい|2769
五:ご:o,十:じゅっ:os,さい|2770
十:じゅっ:os,さい|2771
七:なな:k,さい|2772
算:さん:o,数:すう:o|2773
十:じゅう:o,二:に:o,月:がつ:o|2774
三:みっ:k,日:か:k|2775
とまります|2776|0
五:ご:o,か,月:げつ:o|2777
ねました|2778|0.2
つかれて|515|8.1
はじめ|2779
まぐろ|2780
みどり,色:いろ:k|2781
わさび|2782
なくした|311|2
手:て:k,ぶくろ|2783
聞:き:k,きました|2700|0.2
さがしました|2784|0.2
おきました|1256|0.2
台:だい:o,所:どころ:k|2785
なべ|2786
さいご|2787
とりました|2788|0.2
泣:な:k,きました|240|0.2
泣:な:k,きません|240|0.5
白:しろ:k,かった|1934|2
雪:ゆき:k,だるま|2789
昼:ひる:k|2790
笑:わら:k,って|1520|1
うれしかった|2791|2
まって|2649|1
六:ろく:o,十:じゅう:o,年:ねん:o|2792
開:あ:k,けました|305|0.2
しめて|2793|1
はやい|2794
は|2795
分:わ:k,かりました|1722|0.2
とって|2788|1
タワー|2796
指:ゆび:k|2797
とります|2788|0
すわって|2798|1
おります|1132|0
笑:わら:k,いました|1166|0.2
子:こ:k,ども|2799
おみず|2800
持:も:k,ちました|617|0.2
ごちそうさまでした|2801
宿:やど:k|2802
おにぎり|2803
ふりました|2730|0.2
なかった|2804|2
ココア|2805
三:さん:o,十:じゅっ:os,分:ぷん:or,後:ご:o|2806
止:や:k,みました|1182|0.2
毎:まい:o,晩:ばん:o|2807
作:つく:k,りたい|810|6
匂:にお:k,い|2808
アルバイト|2809
店:てん:o,長:ちょう:o|2810
あいさつ|2811
恥:は:k,ずかしかった|227|2
小:ちい:k,さかった|379|2
お,客:きゃく:o,さん|2812
女:おんな:k,の,子:こ:k|2813
えきちょう|2814
笑:わら:k,います|1520|0
戻:もど:k,って|879|1
連:つ:k,れて|2815|1
言:い:k,いたい|189|6
三:さん:o,回:かい:o|2816
ありません|1150|0.5
考:かんが:k,えて|2817|1
花:はな:k,見:み:k|2818
行:い:k,きました|618|0.2
吹:ふ:k,く|2819
ひも|2820
見:み:k,つかりました|483|0.2
夏:なつ:k,祭:まつ:k,り|2821
お,祭:まつ:k,り|2822
ゆかた|2823
着:き:k,ました|725|0.2
歩:ある:k,きました|420|0.2
たこ,焼:や:k,き|2824
金:きん:o,魚:ぎょ:o|2825
八:はち:o,時:じ:o|2826
花:はな:k,火:び:k|2827
始:はじ:k,まりました|253|0.2
わあ|2828
毛:け:k,糸:いと:k|2829
マフラー|2830
編:あ:k,んで|2831|1
座:すわ:k,ります|443|0
履:は:k,きたくない|2832|6.4
履:は:k,いて|2832|1
鏡:かがみ:k|2833
砂:すな:k|2834
汚:よご:k,れて|2835|1
トントントン|2836
ジュー|2837
焼:や:k,いて|2838|1
みそ,汁:しる:k|2839
作:つく:k,り|810
聞:き:k,く|2700
迷:まよ:k,いました|2840|0.2
おまわり|2841
二:ふた:k,つ,目:め:k|2842
曲:ま:k,がりました|408|0.2
ラーメン,屋:や:k|2843
さ|2844
分:わ:k,かります|1722|0
walk|2845
くれます|49|0
一人:ひとり:j,暮:ぐ:kr,らし|2846
おかゆ|2847
夜:よる:k,遅:おそ:k,く|2848
汚:きたな:k,かった|2849|2
片:かた:k,付:づ:k,けました|992|0.2
十:じゅう:o,二:に:o,時:じ:o|2850
降:ふ:k,りました|615|0.2
貸:か:k,しました|538|0.2
料:りょう:o,理:り:o,教:きょう:o,室:しつ:o|2851
餃:ぎょう:o,子:ざ:j|2852
形:かたち:k|2853
大:おお:k,きかったり|380|14
小:ちい:k,さかったり|379|14
皮:かわ:k|2854
十:じゅう:o,時:じ:o|2855
押:お:k,して|948|1
自:じ:o,動:どう:o,販:はん:o,売:ばい:o,機:き:o|2856
寒:さむ:k,くて|612|1
冷:つめ:k,たかった|2857|2
コーン|2858
飲:の:k,まないで|585|3.1
両:りょう:o,手:て:k|2859
小:しょう:o,学:がっ:os,校:こう:o|2860
一:いち:o,年:ねん:o,生:せい:o|2861
見:み:k,えました|787|0.2
毎:まい:o,年:とし:k|2862
撮:と:k,りました|2863|0.2
二:に:o,十:じゅう:o,年:ねん:o,ぶり|2864
低:ひく:k,かった|1943|2
歌:うた:k,いたい|1059|6
聞:き:k,いて|2700|1
覚:おぼ:k,えて|2241|1
恋:こい:k|2865
歌:うた:k,います|1059|0
お,風:ふ:o,呂:ろ:o|2866
泊:と:k,まった|2173|2
お,先:さき:k|2867
お,湯:ゆ:k|2868
五:ご:o,分:ふん:o,後:ご:o|2869
流:なが:k,して|2870|1
ずっと|2871
閉:と:k,じて|2872|1
光:ひかり:k|2873
床:ゆか:k|2874
ガラス|2875
見:み:k,つけました|2251|0.2
すし,屋:や:k|2876
湯:ゆ:k,飲:の:k,み|2877
鮭:さけ:k|2878
鯛:たい:k|2879
鮪:まぐろ:k|2880
覚:おぼ:k,える|2241
その,後:ご:o|2881
起:お:k,きたら|266|2
布:ふ:o,団:とん:o|2882
花:はな:k,屋:や:k|2883
大:おお:k,きくて|380|1
ニャー|2884
笑:わら:k,って|1166|1
小:しょう:o,学:がく:o,生:せい:o|2885
向:む:k,いて|2886|1
夕:ゆう:k,方:がた:k|2887
ゼリー|2888
ありました|1150|0.2
見:み:k,れば|173|7
広:ひろ:k,げる|2889
まわり|2890
タブレット|2891
画:が:o,面:めん:o|2892
消:き:k,えて|2047|1
五:ご:o,歳:さい:o|2893
答:こた:k,えます|1094|0
母さん:かあさん:j|2894
旅:りょ:o,館:かん:o|2895
敷:し:k,いて|2896|1
畳:たたみ:k|2897
眠:ねむ:k,く|217
動:うご:k,かしました|2308|0.2
六:ろく:o,歳:さい:o|2898
持:も:k,ってる|617|13
何:なん:k,回:かい:o|2899
転:ころ:k,んで|950|1
膝:ひざ:k|2900
答:こた:k,えました|1094|0.2
図:と:o,書:しょ:o,カード|2901
借:か:k,りました|680|0.2
一九六〇:せんきゅうひゃくろくじゅう:j,年:ねん:o|2902
五:ご:o,月:がつ:o|2903
六:ろく:o,十:じゅう:o,年:ねん:o,後:ご:o|2904
子:こ:k,どもたち|2905
ベンチ|2906
将:しょう:o,棋:ぎ:or|2907
盤:ばん:o|2908
勝:か:k,ち|2909
出:で:k,る|1259
弾:ひ:k,きました|1053|0.2
ポスト|2910
国:くに:k|2911
切:きっ:k,手:て:k|2912
二:に:o,週:しゅう:o,間:かん:o|2913
お,弁:べん:o,当:とう:o|2914
サンドイッチ|2915
ハル|2916
梅:うめ:k|2917
すっぱかった|2918|2
止:と:k,まりました|575|0.2
赤:あか:k,くて|724|1
男:おとこ:k,の,子:こ:k|2919
青:あお:k,く|1935
貼:は:k,りました|2920|0.2
丸:まる:k|2921
指:さ:k,しました|2922|0.2
ラジオ,体:たい:o,操:そう:o|2923
六:ろく:o,時:じ:o,半:はん:o|2924
集:あつ:k,まります|1545|0
ラジオ|2925
体:たい:o,操:そう:o|2926
曲:ま:k,げて|2927|1
腕:うで:k|2928
回:まわ:k,します|2929|0
八:はち:o,十:じゅっ:os,歳:さい:o|2930
判:はん:o,子:こ:k|2931
押:お:k,して|2932|1
描:か:k,いた|2933|2
お,前:まえ:k|2934
見:み:k,たら|173|2
恥:は:k,ずかしがる|227|30
冷:つめ:k,たい|2857
麺:めん:o|2935
そうめん|2936
白:しろ:k,くて|1934|1
竹:たけ:k|2937
流:なが:k,した|2870|2
流:なが:k,れて|2938|1
はし|2939
取:と:k,る|499
取:と:k,れません|2940|0.5
わざと|2941
多:おお:k,く|731
怖:こわ:k,くて|226|1
動:うご:k,けません|2942|0.5
動:うご:k,きません|2478|0.5
怖:こわ:k,かった|226|2
カタカナ|2943
舞:まい:k|2944
句:く:o|2945
踊:おど:k,る|1091
踊:おど:k,り|2946
運:うん:o,転:てん:o,手:しゅ:o|2947
お,年:とし:k,寄:よ:k,り|2948
座:すわ:k,る|443
出:だ:k,しません|241|0.5
黒:こく:o,板:ばん:o|2949
上:あ:k,げました|2950|0.2
間:ま:k,違:ちが:k,える|927
大:おお:k,晦:みそ:j,日:か:k|2951
十:じゅう:o,二:に:o,月:がつ:o,三:さん:o,十:じゅう:o,一:いち:o,日:にち:o|2952
生:い:k,きる|1588
近:ちか:k,く|854
お,寺:てら:k|2953
鐘:かね:k|2954
百:ひゃく:o,八:はっ:os,回:かい:o|2955
鳴:な:k,ります|1302|0
数:かぞ:k,えて|2956|1
六:ろく:o,十:じゅう:o|2957
年:とし:k|2958
数:かぞ:k,えたい|2956|6
最:さい:o,後:ご:o|2959
ページ|2960
一:いち:o,ページ,目:め:k|2961
一:いち:o,月:がつ:o|2962
きょう|2963
さむい|2964
恥:は:k,ずかしくて|227|1
プリン|2965
なくなって|2262|1
ふた|2966
ちゃんと|2967
あった|1150|2
食:た:k,べてない|289|13.3
そらしながら|2968|12
答:こた:k,えた|1094|2
ゴミ,箱:ばこ:kr|2969
容:よう:o,器:き:o|2970
四:よん:k,個:こ:o|2971
書:か:k,かれて|192|8.1
指:さ:k,した|2922|2
並:なら:k,んで|2364|1
分:ぶん:o|2972
神:かみ:k,様:さま:k|2973
降:ふ:k,られる|615|8
聞:き:k,いた|2700|2
喜:よろこ:k,んだ|670|2
孫:まご:k|2974
運:うん:o,動:どう:o,会:かい:o|2975
大:おお:k,きな|2976
雲:くも:k|2977
お,礼:れい:o|2978
携:けい:o,帯:たい:o,電:でん:o,話:わ:o|2979
使:つか:k,わなければ|163|3.7
天:てん:o,気:き:o,予:よ:o,報:ほう:o|2980
十:じゅっ:os,分:ぷん:or|2981
かかった|2719|2
こなくて|20|3.1
さした|2982|2
二:に:o,か,月:げつ:o|2983
たつ|2984
外:がい:o,国:こく:o,人:じん:o|2985
話:はな:k,しかけられた|2986|9.2
聞:き:k,きたかった|2700|6.2
答:こた:k,えて|1094|1
レシピ|2987
煮:に:k,物:もの:k|2988
適:てき:o,当:とう:o|2989
撮:と:k,る|2863
しょうゆ|2990
入:い:k,れる|823
生:う:k,まれた|1769|2
夢:む:o,中:ちゅう:o|2991
映:うつ:k,って|2992|1
聞:き:k,きながら|2700|12
近:ちか:k,づいた|2020|2
放:ほう:o,送:そう:o|2993
流:なが:k,れた|2994|2
たって|2984|1
なかった|2804
いらいら|2995
描:か:k,き|2933
くもった|2996|2
煙:けむり:k|2997
描:か:k,き,足:た:k,した|2998|2
太:たい:o,陽:よう:o|2999
線:せん:o,路:ろ:o|3000
猫:ねこ:k,語:ご:o|3001
翻:ほん:o,訳:やく:o|3002
みたかった|360|6.2
さっそく|3003
おなか|3004
出:で:k,た|3005|2
なでて|3006|1
大:おお:k,笑:わら:k,い|3007
考:かんが:k,える|2817
分:わ:k,かる|1238
鳴:な:k,いた|2474|2
取:と:k,ろう|686|43
ぶつかった|3008|2
二人:ふたり:j,とも|3009
取:と:k,ろう|1392|43
譲:ゆず:k,り,合:あ:k,った|3010|2
二:に:o,週:しゅう:o,間:かん:o,後:ご:o|3011
渡:わた:k,す|3012
はさんで|3013|1
より|3014
裏:うら:k|3015
入:い:k,れました|823|0.2
今:いま:k,でも|3016
一人:ひとり:j,旅:たび:k|3017
旅:たび:k|3018
決:き:k,めず|707|5
みた|360|2
湖:みずうみ:k|3019
降:お:k,りた|429|2
いなかった|97|3.2
食:しょく:o,堂:どう:o|3020
うなぎ|3021
書:か:k,かれた|192|8.2
三:みっ:k,日:か:k,ぶり|3022
食:た:k,べながら|289|12
昔:むかし:k,話:ばなし:kr|3023
聞:き:k,かせて|2700|10.1
夕:ゆう:k,日:ひ:k|3024
金:きん:o,色:いろ:k|3025
立:た:k,てて|1670|1
来:こ:k,られなかった|50|9.3.2
細:さい:o,工:く:o|3026
北:きた:k|3027
また|3028
読:よ:k,ませて|196|10.1
書:か:k,きたい|192|6
帽:ぼう:o,子:し:o|3029
持:も:k,って|3030|1
いって|1152|1
翌:よく:o,朝:あさ:k|3031
すっかり|3032
隠:かく:k,した|3033|2
言:い:k,えなかった|2138|3.2
囲:かこ:k,まれて|3034|8.1
近:ちか:k,づけなかった|3035|3.2
十:じゅう:o,年:ねん:o,後:ご:o|3036
同:どう:o,窓:そう:o,会:かい:o|3037
思:おも:k,い,切:き:k,って|3038|1
渡:わた:k,せなかった|3039|3.2
二:に:o,通:つう:o|3040
引:ひ:k,き,出:だ:k,し|3041
先:せん:o,輩:ぱい:or|3042
七:なな:k,十:じゅっ:os,歳:さい:o|3043
新:しん:o,人:じん:o|3044
三:さん:o,十:じゅう:o,年:ねん:o|3045
教:おし:k,える|685
恥:は:k,ずかしがらなかった|227|30.3.2
強:つよ:k,さ|620|15
叱:しか:k,られた|3046|8.2
のに|3047
分:わ:k,かった|1722|2
十:じゅう:o,五:ご:o,年:ねん:o|3048
住:す:k,んだ|80|2
運:はこ:k,び,出:だ:k,す|3049
柱:はしら:k|3050
三:さん:o,歳:さい:o|3051
保:ほ:o,育:いく:o,園:えん:o|3052
ある|1150
迷:まよ:k,った|2840|2
比:くら:k,べ|1266
消:け:k,さないで|1712|3.1
渡:わた:k,して|3012|1
出:で:k,た|3053|2
飼:か:k,う|106
飼:か:k,い|106
替:か:k,えながら|464|12
話:はな:k,しかけて|2986|1
聞:き:k,こう|2700|43
こっそり|3054
ぞ|f82
見:み:k,せろ|425|44
祭:まつ:k,り|3055
取:と:k,った|1392|2
死:し:o,なせて|1273|10.1
しまい|511
大:おお:k,泣:な:k,き|3056
間:ま:k,違:ちが:k,い,電:でん:o,話:わ:o|3057
かかって|2719|1
たかし|3058
聞:き:k,かれる|2700|8
三:さん:o,回:かい:o,目:め:k|3059
声:こえ:k|3060
鳴:な:k,らなかった|1302|3.2
お,世:せ:o,話:わ:o|3061
間:ま:k,違:ちが:k,えて|927|1
わ|f83
水:すい:o,道:どう:o|3062
ガス|3063
行:おこな:k,われた|1257|8.2
穴:あな:k|3064
掘:ほ:k,られた|3065|8.2
文:もん:o,句:く:o|3066
言:い:k,おう|189|43
のぞき,込:こ:k,んで|3067|1
茶:ちゃ:o,わん|3068
出:で:k,て|3005|1
四:よん:k,百:ひゃく:o,年:ねん:o|3069
止:と:k,まり|575
来:き:k,た|688|2
通:とお:k,れない|1333|3
撮:と:k,らない|2863|3
撮:と:k,って|2863|1
感:かん:o,じた|3070|2
思:おも:k,い,出:だ:k,せない|3071|3
カメラ|3072
いかない|1152|3
寂:さび:k,しくて|213|1
落:お:k,ち,着:つ:k,かなかった|242|3.2
滝:たき:k|3073
周:まわ:k,り|3074
上:あ:k,げて|2950|1
覚:おぼ:k,えよう|209|43
当:あ:k,たって|3075|1
三:さん:o,ページ|3076
ゆうた|3077
会:あ:k,おう|243|43
引:ひ:k,っ,越:こ:k,して|1168|1
とれなく|3078|3
待:ま:k,った|141|2
普:ふ:o,通:つう:o|3079
帰:かえ:k,ろう|3080|43
枝:えだ:k|3081
結:むす:k,んで|3082|1
気:き:o,づいた|2343|2
一:いっ:os,週:しゅう:o,間:かん:o,後:ご:o|3083
ぼく|3084
確:たし:k,か|3085
笑:わら:k,いながら|1166|12
カレンダー|3086
多:おお:k,くて|3087|1
羊:ひつじ:k|3088
数:かぞ:k,える|2956
効:き:k,かない|3089|3
一:いっ:os,匹:ぴき:kr,目:め:k|3090
タロウ|3091
二:に:o,匹:ひき:k,目:め:k|3092
ハナコ|3093
柵:さく:o|3094
跳:と:k,ぶ|3095
跳:と:k,んだ|3095|2
三:さん:o,匹:びき:kr,目:め:k|3096
眠:ねむ:k,って|3097|1
畑:はたけ:k|3098
ベランダ|3099
土:つち:k|3100
種:たね:k|3101
まいた|3102|2
芽:め:k|3103
折:お:k,れて|3104|1
棒:ぼう:o|3105
折:お:k,れた|3104|2
伸:の:k,びて|3106|1
実:み:k|3107
肥:ひ:o,料:りょう:o|3108
三:さん:o,千:ぜん:or,円:えん:o|3109
味:あじ:k,わった|3110|2
方:ほう:o,言:げん:o|3111
出:しゅっ:os,身:しん:o|3112
ミカ|3113
ほんま|3114
面:おも:k,白:しろ:k,い|984
まね|3115
笑:わら:k,われた|1166|8.2
帰:き:o,省:せい:o|3116
言:い:k,われた|189|8.2
飛:と:k,ぶ|1287
干:ほ:k,した|3117|2
飛:と:k,ばされて|3118|8.1
階:かい:o|3119
近:きん:o,所:じょ:or|3120
集:あつ:k,まって|1545|1
興:こう:o,奮:ふん:o|3121
魔:ま:o,法:ほう:o|3122
読:よ:k,めない|1116|3
行:い:k,かれた|618|8.2
筆:ふで:k|3123
芸:げい:o,術:じゅつ:o|3124
美:うつく:k,しくて|1279|1
読:よ:k,めなかった|1116|3.2
さして|2982|1
焼:や:k,き,魚:ざかな:k|3125
会:かい:o,計:けい:o|3126
先:せん:o,代:だい:o|3127
五:ご:o,十:じゅう:o,年:ねん:o|3128
長:なが:k,引:び:kr,いて|3129|1
一:いち:o,時:じ:o,間:かん:o,半:はん:o|3130
かかる|2719
見:み:k,えない|787|3
銭:せん:o,湯:とう:o|3131
煙:えん:o,突:とつ:o|3132
育:そだ:k,てて|2372|1
途:と:o,中:ちゅう:o|3133
課:か:o|3134
遠:とお:k,ければ|3135|7
落:お:k,とした|939|2
届:とど:k,け|3136
あきらめて|3137|1
三:みっ:k,日:か:k,後:ご:o|3138
届:とど:k,いて|324|1
一:いち:o,円:えん:o|3139
拾:ひろ:k,って|3140|1
言:い:k,わず|189|5
言:い:k,えない|2138|3
手:て:k,袋:ぶくろ:kr|3141
拾:ひろ:k,った|3140|2
聞:き:k,かれた|2700|8.2
言:い:k,わなくて|189|3.1
路:ろ:o,地:じ:o|3142
売:う:k,ります|2002|0
看:かん:o,板:ばん:o|3143
怪:あや:k,しい|3144
思:おも:k,いながら|158|12
びん|3145
並:なら:k,べられて|2277|9.1
底:そこ:k|3146
集:あつ:k,めた|3147|2
虫:むし:k,眼鏡:めがね:j|3148
生:い:k,き,物:もの:k|3149
一:ひと:k,びん|3150
置:お:k,いた|2048|2
比:くら:k,べる|1266
時計:とけい:j,屋:や:k|3151
商:しょう:o,店:てん:o,街:がい:o|3152
外:はず:k,れ|3153
つぶれ|3154
時:じ:o,刻:こく:o|3155
指:さ:k,して|2922|1
尋:たず:k,ねる|3156
持:も:k,ち,主:ぬし:k|3157
取:と:k,り|1392
修:しゅう:o,理:り:o|3158
頼:たの:k,んだ|1107|2
引:ひ:k,っ,越:こ:k,したり|1168|14
亡:な:k,くなったり|3159|14
それぞれ|3160
預:あず:k,かった|458|2
合:あ:k,わせて|3161|1
いつ|3162
取:と:k,り|3163
続:つづ:k,き|3164
始:はじ:k,められる|1021|9
亡:な:k,くなった|3159|2
直:なお:k,し|3165
思:おも:k,い,出:だ:k,した|1407|2
告:つ:k,げる|3166
向:む:k,かった|678|2
二:に:o,十:じゅっ:os,分:ぷん:or|3167
指:さ:k,す|2922
銀:ぎん:o,色:いろ:k|3168
ねじ|3169
巻:ま:k,く|3170
動:うご:k,き|874
転:てん:o,職:しょく:o|3171
佐:さ:o,藤:とう:o|3172
話:はな:k,さず|191|5
嫌:きら:k,われて|1694|8.1
思:おも:k,い,込:こ:k,んで|3173|1
慌:あわ:k,てて|3174|1
向:む:k,かう|678
すでに|3175
直:なお:k,されて|550|8.1
余:よ:o,白:はく:o|3176
見:み:k,覚:おぼ:k,え|3177
細:こま:k,かい|3178
書:か:k,き,込:こ:k,まれて|3179|8.1
礼:れい:o|3180
たまたま|3181
離:はな:k,さず|3182|5
見:み:k,逃:のが:k,さなかった|3183|3.2
ただ|3184
不:ぶ:o,器:き:o,用:よう:o|3185
翌:よく:o,日:じつ:o|3186
尋:たず:k,ねて|3156|1
手:て:k,書:が:k,き|3187
引:ひ:k,き,出:だ:k,し|3188
記:き:o,録:ろく:o|3189
内:ない:o,容:よう:o|3190
書:か:k,き,留:と:k,める|3191
断:だん:o,片:ぺん:or|3192
場:ば:k,面:めん:o|3193
思:おも:k,い,出:だ:k,せなかった|3071|3.2
どんどん|3194
鮮:あざ:k,やか|3195
いった|1152|2
読:よ:k,み,返:かえ:k,す|3196
共:きょう:o,通:つう:o,点:てん:o|3197
開:あ:k,けよう|305|43
もったいない|3198
実:じっ:os,家:か:o|3199
アルバム|3200
思:おも:k,わず|158|5
上:あ:k,げた|2950|2
二:に:o,歳:さい:o|3201
真:ま:k,っ,青:さお:j|3202
しまわれて|3203|8.1
一:いっ:os,軒:けん:o|3204
今:こん:o,月:げつ:o,末:まつ:o|3205
閉:し:k,まる|2046
風:ふ:o,呂:ろ:o|3206
増:ふ:k,え|1410
年:ねん:o,々:ねん:o|3207
連:つ:k,れられて|2815|9.1
湯:ゆ:k|3208
数:かぞ:k,えれば|2956|7
早:はや:k,口:くち:k|3209
数:かぞ:k,えた|2956|2
決:き:k,まって|3210|1
前:ぜん:o,日:じつ:o|3211
のれん|3212
くぐった|3213|2
描:えが:k,かれた|3214|8.2
色:いろ:k,あせて|3215|1
湯:ゆ:k,船:ぶね:kr|3216
名:な:k,残:ごり:j,惜:お:k,し|3217
浸:つ:k,かって|3218|1
数:かず:k|3219
だれ,一人:ひとり:j|3220
骨:こっ:os,董:とう:o,市:いち:k|3221
奇:き:o,妙:みょう:o|3222
売:う:k,り,手:て:k|3223
当:あ:k,たり,前:まえ:k|3224
聞:き:k,き,流:なが:k,した|3225|2
立:た:k,つ|1993
映:うつ:k,った|2992|2
口:くち:k,元:もと:k|3226
笑:わら:k,う|1520
癖:くせ:k|3227
疲:つか:k,れ|215
見:み:k,せた|425|2
悪:わる:k,く|233
布:ぬの:k|3228
隅:すみ:k|3229
勤:つと:k,めた|3230|2
悩:なや:k,んだ|3231|2
決:けつ:o,断:だん:o|3232
姿:すがた:k|3233
現:あらわ:k,した|3234|2
寝:ね:k,ぐせ|3235
ごく|3236
渡:わた:k,り,鳥:どり:kr|3237
十:じゅう:o,月:がつ:o|3238
白:はく:o,鳥:ちょう:o|3239
来:く:k,る|688
何:なん:k,千:ぜん:or,キロ|3240
離:はな:k,れた|2384|2
シベリア|3241
休:やす:k,みながら|500|12
双:そう:o,眼:がん:o,鏡:きょう:o|3242
片:かた:k,手:て:k|3243
三:さん:o,羽:わ:k|3244
うれし|2791
代:か:k,わり|3245
頼:たの:k,まれ|1723|8
動:うご:k,き,回:まわ:k,る|3246
正:せい:o,確:かく:o|3247
打:う:k,ち,明:あ:k,ける|3248
わし|3249
白:はく:o,状:じょう:o|3250
片:かた:k,方:ほう:o|3251
靴:くつ:k,下:した:k|3252
洗:せん:o,濯:たく:o,機:き:o|3253
探:さが:k,した|377|2
一:いっ:os,向:こう:o|3254
持:も:k,ち,寄:よ:k,る|3255
四:よん:k,十:じゅう:o,三:さん:o,枚:まい:o|3256
柄:がら:k|3257
ばらばら|3258
当:とう:o,然:ぜん:o|3259
一:ひと:k,組:くみ:k|3260
そろわない|3261|3
もったいなく|3198
思:おも:k,えて|3262|1
美:び:o,術:じゅつ:o|3263
針:はり:k|3264
糸:いと:k|3265
取:と:k,り,出:だ:k,した|3266|2
次:つぎ:k,々:つぎ:k|3267
人:にん:o,形:ぎょう:o|3268
できあがった|3269|2
贈:おく:k,られた|3270|8.2
うれしく|2791
山:やま:k,小:ご:kr,屋:や:k|3271
登:と:o,山:ざん:or|3272
急:きゅう:o,変:へん:o|3273
泊:と:k,まる|2173
電:でん:o,波:ぱ:or|3274
届:とど:k,かない|929|3
居:い:k,合:あ:k,わせた|3275|2
互:たが:k,い|3276
六:ろく:o,人:にん:o|3277
登:と:o,山:ざん:or,客:きゃく:o|3278
気:き:o,まずい|3279
流:なが:k,れ|2994
響:ひび:k,いて|2465|1
非:ひ:o,常:じょう:o,用:よう:o|3280
六:むっ:k,つ|3281
配:くば:k,った|1180|2
ぽつりぽつり|3282
いれば|97|7
火:ひ:k|3283
囲:かこ:k,んで|3034|1
明:あ:k,ける|3284
上:あ:k,がり|3285
足:あし:k,元:もと:k|3286
連:れん:o,絡:らく:o,先:さき:k|3287
下:お:k,りた|3288|2
方:ほう:o,向:こう:o,音:おん:o,痴:ち:o|3289
自:じ:o,他:た:o,とも|3290
認:みと:k,める|3291
迷:まよ:k,う|2840
手:て:k,帳:ちょう:o|3292
坂:さか:k|3293
集:あつ:k,まる|1545
展:てん:o,望:ぼう:o,台:だい:o|3294
三:さん:o,年:ねん:o|3295
迷:まい:j,子:ご:kr|3296
編:へん:o,集:しゅう:o,者:しゃ:o|3297
迷:まよ:k,って|2840|1
たどり,着:つ:k,く|3298
町:まち:k,歩:ある:k,き|3299
完:かん:o,成:せい:o|3300
意:い:o,外:がい:o|3301
地:じ:o,元:もと:k|3302
評:ひょう:o,判:ばん:o|3303
通:とお:k,る|3304
出:しゅっ:os,版:ぱん:or|3305
祝:いわ:k,う|3306
招:まね:k,かれた|3307|8.2
迷:まよ:k,い|2840
会:かい:o,場:じょう:o|3308
拍:はく:o,手:しゅ:o|3309
迎:むか:k,えて|3310|1
五:ご:o,分:ふん:o,間:かん:o|3311
友:ゆう:o,情:じょう:o|3312
一:いっ:os,緒:しょ:o|3313
小:しょう:o,学:がく:o|3314
二:に:o,年:ねん:o,生:せい:o|3315
水:すい:o,筒:とう:o|3316
下:さ:k,げて|3317|1
給:きゅう:o,食:しょく:o|3318
抜:ぬ:k,けた|3319|2
話:わ:o,題:だい:o|3320
尽:つ:k,きない|3321|3
嫌:いや:k|3322
軽:かる:k,く|1944
三:さん:o,月:がつ:o|3323
見:み:k,つめながら|3324|12
利:き:k,いた|3325|2
言:い:k,いたかった|189|6.2
こなかった|20|3.2
青:あお:k|3326
変:か:k,わる|898
揺:ゆ:k,らしながら|3327|12
向:む:k,こう,側:がわ:k|3328
振:ふ:k,り,返:かえ:k,り|3329
振:ふ:k,って|3330|1
赤:あか:k|3331
古:こ:o,書:しょ:o,店:てん:o|3332
書:か:k,き,込:こ:k,み|3333
古:ふる:k,本:ほん:o,屋:や:k|3334
鉛:えん:o,筆:ぴつ:or|3335
泣:な:k,いた|240|2
感:かん:o,想:そう:o|3336
記:しる:k,されて|3337|8.1
見:み:k,知:し:k,らぬ|3338|5
肩:かた:k|3339
物:もの:k,語:がたり:kr|3340
近:ちか:k,づく|2020
ぱったり|3341
途:と:o,絶:だ:kr,えた|3342|2
めくる|3343
一:いち:o,行:ぎょう:o|3344
残:のこ:k,されて|2449|8.1
知:し:k,りたい|172|6
取:と:k,り,出:だ:k,し|3266
考:かんが:k,えた|2817|2
結:けつ:o,末:まつ:o|3345
売:う:k,り|2002
弁:べん:o,当:とう:o|3346
出:しゅっ:os,張:ちょう:o|3347
初:しょ:o,日:にち:o|3348
丸:まる:k,ごと|3349
笑:わら:k,われ|1166|8
恥:は:k,ずかしさ|227|15
閉:し:k,めた|307|2
すまん|1553|5
焦:こ:k,げた|3350|2
卵:たまご:k,焼:や:k,き|3351
加:くわ:k,わって|3352|1
三:みっ:k,日:か:k,目:め:k|3353
いびつ|3354
ウインナー|3355
最:さい:o,終:しゅう:o,日:び:kr|3356
海苔:のり:j|3357
撮:と:k,り|2863
残:のこ:k,さず|2449|5
弁:べん:o,当:とう:o,箱:ばこ:kr|3358
うなずいた|3359|2
返:へん:o,信:しん:o|3360
高:こう:o,校:こう:o,時:じ:o,代:だい:o|3361
恩:おん:o,師:し:o|3362
年:ねん:o,賀:が:o,状:じょう:o|3363
送:おく:k,り|488
忘:わす:k,れられて|518|9.1
思:おも:k,いつつ|158|27
やめられず|385|9.5
偶:ぐう:o,然:ぜん:o|3364
教:おし:k,え,子:ご:kr|3365
出:で:k,会:あ:k,った|3366|2
十:じゅう:o,年:ねん:o|3367
奥:おく:k,さん|3368
もらって|583|1
描:か:k,いて|2933|1
添:そ:k,えて|3369|1
細:こま:k,かく|3178
貼:は:k,り|2920
触:ふ:k,れる|3370
書:か:k,き|192
やり,取:と:k,り|3371
身:み:k,振:ぶ:kr,り|3372
行:おこな:k,われる|1257|8
誘:さそ:k,われた|673|8.2
切:き:k,る|1205
油:あぶら:k|3373
はねる|3374
スプーン|3375
置:お:k,く|2048
運:はこ:k,ばれて|3376|8.1
大:おお:k,げさ|3377
丸:まる:k,く|1950
みせた|1715|2
こらえる|3378
必:ひっ:os,死:し:o|3379
涙:なみだ:k|3380
出:で:k|461
表:ひょう:o,情:じょう:o|3381
真:ま:k,っ,先:さき:k|3382
話:はな:k,し,込:こ:k,んだ|3383|2
忘:わす:k,れられた|518|9.2
公:こう:o,衆:しゅう:o,電:でん:o,話:わ:o|3384
道:みち:k,端:ばた:k|3385
磨:みが:k,かれて|285|8.1
早:そう:o,朝:ちょう:o|3386
ほうき|3387
持:も:k,った|617|2
受:じゅ:o,話:わ:o,器:き:o|3388
丁:てい:o,寧:ねい:o|3389
拭:ふ:k,いて|3390|1
見:み:k,かけた|3391|2
聞:き:k,けば|2700|7
以:い:o,前:ぜん:o|3392
命:いのち:k|3393
救:すく:k,われた|3394|8.2
事:じ:o,業:ぎょう:o|3395
十:じゅう:o,円:えん:o,玉:だま:k|3396
やり,直:なお:k,す|512
撤:てっ:os,去:きょ:o|3397
電:でん:o,話:わ:o,会:がい:or,社:しゃ:o|3398
それ,以:い:o,来:らい:o|3399
雨:あめ:k,女:おんな:k|3400
結:けっ:os,婚:こん:o,式:しき:o|3401
大:だい:o,事:じ:o|3402
決:き:k,まって|3403|1
遠:えん:o,足:そく:o|3404
卒:そつ:o,業:ぎょう:o,式:しき:o|3405
デート|3406
屋:おく:o,外:がい:o|3407
平:へい:o,気:き:o|3408
いいじゃない|143|23.4
当:とう:o,日:じつ:o|3409
予:よ:o,想:そう:o,通:どお:k,り|3410
大:おお:k,粒:つぶ:k|3411
招:しょう:o,待:たい:o,客:きゃく:o|3412
透:とう:o,明:めい:o|3413
用:よう:o,意:い:o|3414
長:なが:k,靴:ぐつ:kr|3415
咲:さ:k,く|628
上:あ:k,がり|3416
虹:にじ:k|3417
ほら|3418
驚:おどろ:k,いて|1369|1
本:ほん:o,人:にん:o|3419
働:はたら:k,かない|86|3
ロボット|3420
わが,家:や:k|3421
最:さい:o,新:しん:o,型:がた:k|3422
掃:そう:o,除:じ:o,ロボット|3423
動:うご:k,く|2478
優:すぐ:k,れもの|3424
当:あ:k,たる|2058
窓:まど:k,辺:べ:k|3425
動:うご:k,かなく|2478|3
故:こ:o,障:しょう:o|3426
調:しら:k,べた|211|2
異:い:o,常:じょう:o|3427
見:み:k,当:あ:k,たらない|3428|3
ふと|3429
横:よこ:k|3430
老:ろう:o,犬:けん:o|3431
弱:よわ:k,り|3432
大:たい:o,半:はん:o|3433
障:しょう:o,害:がい:o,物:ぶつ:o|3434
らしかった|f86|2
起:お:k,き,上:あ:k,がる|3435
止:と:k,まる|575
プログラム|3436
分:わ:k,かって|1535|1
寄:よ:k,り,添:そ:k,って|3437|1
相:あい:k,変:か:k,わらず|3438|5
太:たい:o,鼓:こ:o|3439
人:ひと:k,手:で:kr,不:ぶ:o,足:そく:o|3440
五:ご:o,年:ねん:o|3441
倉:そう:o,庫:こ:o|3442
ほこり|3443
かぶった|3444|2
少:しょう:o,年:ねん:o|3445
何:なに:k,気:げ:or|3446
たたいた|3447|2
一:いっ:os,発:ぱつ:or|3448
谷:たに:k|3449
響:ひび:k,き|2465
渡:わた:k,った|3450|2
畑:はたけ:k,仕:し:o,事:ごと:kr|3451
一:いっ:os,斉:せい:o|3452
止:と:k,めた|438|2
叱:しか:k,られる|3046|8
取:と:k,り|686
ばち|3453
持:も:k,ち,方:かた:k|617|17
直:なお:k,した|550|2
六:ろく:o,年:ねん:o,ぶり|3454
わずか|3455
三:さん:o,十:じゅう:o,人:にん:o|3456
すぎない|351|3
付:ふ:o,箋:せん:o|3457
共:とも:k,働:ばたら:kr,き|3458
夫:ふう:o,婦:ふ:o|3459
合:あ:k,わせない|3161|3
妻:つま:k|3460
連:れん:o,絡:らく:o,事:じ:o,項:こう:o|3461
貼:は:k,る|2920
切:き:k,れて|562|1
木:もく:o,曜:よう:o|3462
事:じ:o,務:む:o|3463
描:えが:k,かれて|3214|8.1
満:まん:o,腹:ぷく:or|3464
おり|484
連:れん:o,載:さい:o|3465
用:よう:o,件:けん:o|3466
一:いっ:os,周:しゅう:o|3467
保:ほ:o,管:かん:o|3468
利:り:o,用:よう:o,者:しゃ:o|3469
録:ろく:o,音:おん:o|3470
傾:かたむ:k,ける|3471
テーマ|3472
身:み:k,近:ぢか:kr|3473
限:かぎ:k,られて|1622|8.1
流:なが:k,れて|2994|1
なまり|3474
年:ねん:o,配:ぱい:or|3475
男:だん:o,性:せい:o|3476
ふすま|3477
破:やぶ:k,れた|3478|2
ふさいで|3479|1
廊:ろう:o,下:か:o|3480
帰:かえ:k,りがけ|3481
受:うけ:k,付:つけ:k|3482
かけられた|309|9.2
題:だい:o|3483
思:おも:k,い,出:だ:k,して|1407|1
願:ねが:k,いながら|1717|12
独:ひと:k,り,言:ごと:kr|3484
洋:よう:o,服:ふく:o,店:てん:o|3485
やっぱり|3486
似:に:k,合:あ:k,わない|837|3
五:ご:o,キロ|3487
やせたら|3488|2
褒:ほ:k,める|1117
聞:き:k,かない|2700|3
超:こ:k,えて|3489|1
思:おも:k,われる|158|8
女:じょ:o,性:せい:o|3490
来:らい:o,店:てん:o|3491
真:ま:k,っ,赤:か:j|3492
ワンピース|3493
カーテン|3494
向:む:k,こう|3495
明:あか:k,るい|3496
あら|3497
いける|683
言:い:k,わなければ|189|3.7
閉:へい:o,店:てん:o,後:ご:o|3498
試:ため:k,し|3499
照:て:k,れた|3500|2
響:ひび:k,いた|2465|2
渡:わた:k,る|412
隣:となり:k,町:まち:k|3501
こちら,側:がわ:k|3502
仲:なか:k|3503
良:よ:k,く|1024
そろえて|3504|1
建:けん:o,設:せつ:o|3505
決:き:k,まった|3403|2
大:おお:k,きかった|380|2
両:りょう:o,岸:がん:o|3506
始:はじ:k,まり|253
中:ちゅう:o,央:おう:o|3507
近:ちか:k,づいて|2020|1
向:む:k,こう,岸:ぎし:kr|3508
作:さ:o,業:ぎょう:o|3509
眺:なが:k,める|3510
日:にっ:os,課:か:o|3511
振:ふ:k,る|3330
振:ふ:k,り,返:かえ:k,した|3512|2
開:かい:o,通:つう:o|3513
真:ま:k,ん,中:なか:k|3514
いまだ|3515
合:あ:k,わない|966|3
封:ふう:o,筒:とう:o|3516
中:ちゅう:o,学:がっ:os,校:こう:o|3517
恐:おそ:k,る,恐:おそ:k,る|3518
漫:まん:o,画:が:o,家:か:o|3519
泳:およ:k,げません|970|0.5
タケシ|3520
仲:なか:k,直:なお:k,り|3521
叱:しか:k,られて|3046|8.1
なれなかった|1176|3.2
通:かよ:k,う|1526
コース|3522
むせる|3523
聞:き:k,こえた|554|2
間:ま:k,違:ちが:k,えよう|927|43
屋:おく:o,上:じょう:o|3524
養:よう:o,蜂:ほう:o,家:か:o|3525
銀:ぎん:o,座:ざ:o|3526
ビル|3527
蜂:はち:k|3528
可:か:o,能:のう:o|3529
疑:うたが:k,った|3530|2
住:す:k,みやすい|80|21
街:がい:o,路:ろ:o,樹:じゅ:o|3531
一:いち:o,年:ねん:o|3532
さまざま|3533
半:はん:o,径:けい:o|3534
三:さん:o,キロ|3535
範:はん:o,囲:い:o|3536
飛:と:k,び,回:まわ:k,る|3537
高:こう:o,級:きゅう:o,店:てん:o|3538
国:こっ:os,会:かい:o,議:ぎ:o,事:じ:o,堂:どう:o|3539
彼:かれ:k,ら|3540
通:とお:k,り,道:みち:k|3541
採:と:k,れた|3542|2
蜂:はち:k,蜜:みつ:o|3543
味:あじ:k,見:み:k|3544
もらう|583
季:き:o,節:せつ:o,ごと|3545
驚:おどろ:k,く|1369
違:ちが:k,った|698|2
菩:ぼ:o,提:だい:o,樹:じゅ:o|3546
一:ひと:k,さじ|3547
帰:かえ:k,り,道:みち:k|3548
交:こう:o,差:さ:o,点:てん:o|3549
花:か:o,壇:だん:o|3550
降:お:k,りて|429|1
お,疲:つか:k,れ,様:さま:k|3551
影:かげ:k|3552
幼:おさな:k,い|3553
娘:むすめ:k|3554
出:で:k,たがる|461|45
伸:の:k,びた|3106|2
広:ひろ:k,げる|3555
昼:ひる:k,間:ま:k|3556
お,昼:ひる:k,寝:ね:k|3557
表:ひょう:o,現:げん:o|3558
熱:ねっ:os,心:しん:o|3559
言:い:k,い,聞:き:k,かせて|3560|1
幼:よう:o,稚:ち:o,園:えん:o|3561
門:もん:o|3562
立:た:k,ち,止:ど:k,まった|3563|2
確:たし:k,かめる|3564
見:み:k,下:お:k,ろした|3565|2
振:ふ:k,り,返:かえ:k,る|3329
後:うし:k,ろ,姿:すがた:k|3566
わずか|3567
訳:やく:o,せない|3568|3
口:くち:k,癖:ぐせ:kr|3569
いなくて|68|3.1
お,元:げん:o,気:き:o|3570
聞:き:k,かれれば|2700|8.7
答:こた:k,える|1094
いったい|3571
尋:たず:k,ねた|3156|2
洗:あら:k,う|283
止:と:k,めず|438|5
当:とう:o,時:じ:o|3572
はぐらかされた|3573|8.2
思:おも:k,えなかった|3262|3.2
作:さく:o,品:ひん:o|3574
訳:やく:o,して|3575|1
似:に:k,た|735|2
主:しゅ:o,人:じん:o,公:こう:o|3576
無:ぶ:o,事:じ:o|3577
帰:き:o,宅:たく:o|3578
つぶやく|3579
直:ちょく:o,訳:やく:o|3580
こぼれ,落:お:k,ちて|3581|1
一:ひと:k,晩:ばん:o|3582
一:いち:o,語:ご:o|3583
訳:やく:o,す|3575
回:まわ:k,った|3584|2
無:む:o,人:じん:o,駅:えき:o|3585
五:ご:o,本:ほん:o|3586
列:れっ:os,車:しゃ:o|3587
一:いち:o,台:だい:o|3588
置:お:k,かれた|2048|8.2
廃:はい:o,校:こう:o|3589
設:せっ:os,置:ち:o|3590
提:てい:o,案:あん:o|3591
町:まち:k,役:やく:o,場:ば:k|3592
苦:く:o,情:じょう:o|3593
相:あい:k,次:つ:k,いだ|2340|2
触:ふ:k,れた|3370|2
状:じょう:o,況:きょう:o|3594
女:じょ:o,子:し:o|3595
高:こう:o,校:こう:o,生:せい:o|3596
間:ま:k|3597
弾:ひ:k,き|1053
用:よう:o|3598
立:た:k,ち,寄:よ:k,る|3599
見:み:k,られる|173|9
通:とお:k,された|692|8.2
待:まち:k,合:あい:k,室:しつ:o|3600
七:なな:k,人:にん:o|3601
立:た:k,ち,上:あ:k,がって|3602|1
去:さ:k,り|3603
再:ふたた:k,び|3604
取:と:k,り,戻:もど:k,した|3605|2
翌:よく:o,週:しゅう:o|3606
作:さ:o,業:ぎょう:o,着:ぎ:kr,姿:すがた:k|3607
鍵:けん:o,盤:ばん:o|3608
弾:ひ:k,こう|1053|43
値:ね:k,札:ふだ:k|3609
雑:ざっ:os,貨:か:o,店:てん:o|3610
際:さい:o|3611
開:かい:o,店:てん:o|3612
当:とう:o,初:しょ:o|3613
払:はら:k,わず|365|5
立:た:k,ち,去:さ:k,る|3614
絶:た:k,たなかった|3615|3.2
変:か:k,えよう|676|43
買:か:k,われた|473|8.2
深:ふか:k,い|3616
売:う:k,り,上:あ:k,げ|3617
上:うわ:k,向:む:k,き|3618
就:しゅう:o,職:しょく:o|3619
現:あらわ:k,れた|3620|2
はるか|3621
上:うわ:k,回:まわ:k,る|3622
適:てき:o,正:せい:o|3623
信:しん:o,用:よう:o|3624
考:かんが:k,え,込:こ:k,んで|3625|1
開:ひら:k,く|531
払:はら:k,った|365|2
書:か:k,かないで|192|3.1
途:と:o,切:ぎ:k,れる|3626
極:きょく:o,端:たん:o|3627
恐:おそ:k,れて|1811|1
取:とり:k,引:ひき:k,先:さき:k|3628
訪:おとず:k,れる|3629
野:や:o,球:きゅう:o|3630
老舗:しにせ:j|3631
命:めい:o,じた|3632|2
無:む:o,口:くち:k|3633
知:し:k,られ|172|8
営:えい:o,業:ぎょう:o|3634
音:ね:k|3635
案:あん:o,の,定:じょう:o|3636
一:ひと:k,口:くち:k|3637
しゃべり|3638
続:つづ:k,けた|977|2
眺:なが:k,めて|3510|1
松:まつ:k|3639
積:つ:k,もって|2566|1
ふい|3640
口:くち:k|3641
開:ひら:k,いた|531|2
埋:う:k,めるべき|3642|16
分:わ:k,け,合:あ:k,う|3643
契:けい:o,約:やく:o|3644
訪:ほう:o,問:もん:o|3645
後:こう:o,輩:はい:o|3646
黙:だま:k,る|2348
教:おし:k,える|200
船:ふな:k,乗:の:k,り|3647
世:せ:o,界:かい:o,中:じゅう:or|3648
自:じ:o,慢:まん:o|3649
南:みなみ:k|3650
島:しま:k|3651
氷:こおり:k|3652
せがんだ|3653|2
地:ち:o,理:り:o|3654
習:なら:k,う|1119
港:みなと:k|3655
亡:な:k,くなり|3159
明:あき:k,らか|3656
生:しょう:o,涯:がい:o|3657
裏:うら:k,切:ぎ:k,られた|3658|8.2
墓:はか:k,参:まい:k,り|3659
一:いっ:os,冊:さつ:o|3660
渡:わた:k,された|3012|8.2
船:せん:o,員:いん:o|3661
聞:き:k,き,取:と:k,った|3662|2
びっしり|3663
聞:き:k,かせる|2700|10
船:ふね:k|3664
一:ひと:k,つ,一:ひと:k,つ|3665
語:かた:k,り,手:て:k|3666
違:ちが:k,って|698|1
わけ|3667
順:じゅん:o,番:ばん:o|3668
訪:たず:k,ねる|3669
土産:みやげ:j,話:ばなし:kr|3670
聞:き:k,き,手:て:k|3671
行:ぎょう:o,列:れつ:o|3672
連:れん:o,日:じつ:o|3673
昼:ひる:k,時:どき:k|3674
空:くう:o,席:せき:o|3675
目:め:k,立:だ:k,つ|3676
有:あり:k,様:さま:k|3677
畳:たた:k,まざる|3678|5
帳:ちょう:o,簿:ぼ:o|3679
ため,息:いき:k|3680
流:りゅう:o,行:こう:o|3681
取:と:k,り,入:い:k,れるべき|3682|16
勧:すす:k,めた|3683|2
普:ふ:o,段:だん:o|3684
変:か:k,わらない|898|3
定:てい:o,食:しょく:o|3685
立:た:k,ちっぱなし|1993|31
つらい|3686
敵:てき:o|3687
あきれて|3688|1
待:ま:k,ちくたびれた|3689|2
配:くば:k,って|1180|1
並:なら:k,ばず|2364|5
済:す:k,む|3690
定:てい:o,食:しょく:o,屋:や:k|3691
広:ひろ:k,まって|3692|1
商:しょう:o,売:ばい:o|3693
才:さい:o,能:のう:o|3694
かす|3695
助:じょ:o,手:しゅ:o|3696
働:はたら:k,き|86
任:まか:k,された|3697|8.2
消:け:k,しゴムかけ|3698
下:した:k,書:が:k,き|3699
消:け:k,す|1712
単:たん:o,純:じゅん:o|3700
思:おも:k,えた|3262|2
描:か:k,く|2933
上:じょう:o,京:きょう:o|3701
屈:くつ:o,辱:じょく:o|3702
不:ふ:o,満:まん:o|3703
原:げん:o,稿:こう:o|3704
破:やぶ:k,って|1360|1
覚:かく:o,悟:ご:o|3705
かざして|3706|1
い|f84
みれば|360|7
描:か:k,き,直:なお:k,した|3707|2
跡:あと:k|3708
幾:いく:k,重:え:k|3709
眉:まゆ:k|3710
二:に:o,十:じゅっ:os,本:ぽん:or|3711
試:ため:k,されて|3712|8.1
じっくり|3713
迷:まよ:k,い|3714
特:とく:o,等:とう:o,席:せき:o|3715
独:どく:o,立:りつ:o|3716
山:やま:k|3717
積:つ:k,もる|2566
観:かん:o,覧:らん:o,車:しゃ:o|3718
修:しゅう:o,理:り:o,工:こう:o|3719
閉:へい:o,園:えん:o,後:ご:o|3720
遊:ゆう:o,園:えん:o,地:ち:o|3721
点:てん:o,検:けん:o|3722
打:う:k,って|1469|1
変:か:k,わって|3723|1
巨:きょ:o,大:だい:o|3724
骨:ほね:k|3725
ボルト|3726
確:たし:k,かめて|3564|1
ほぼ|3727
座:ざ:o,席:せき:o|3728
ぬいぐるみ|3729
渡:わた:k,されなかった|3012|8.3.2
指:ゆび:k,輪:わ:k|3730
従:したが:k,って|3731|1
事:じ:o,務:む:o,所:しょ:o|3732
届:とど:k,ける|3733
現:あらわ:k,れない|3620|3
乗:の:k,せて|3734|1
いきません|1292|0.5
事:じ:o,情:じょう:o|3735
様:よう:o,子:す:o|3736
許:ゆる:k,されない|3737|8.3
試:し:o,運:うん:o,転:てん:o|3738
名:めい:o,目:もく:o|3739
生:う:k,まれて|1769|1
あり|16
良:りょう:o,好:こう:o|3740
雑:ざっ:os,草:そう:o|3741
定:てい:o,年:ねん:o,退:たい:o,職:しょく:o|3742
持:も:k,て,余:あま:k,して|3743|1
仕:し:o,事:ごと:kr,一:ひと:k,筋:すじ:k|3744
呼:よ:k,べる|3745
せめて|3746
草:くさ:k,むしり|3747
抜:ぬ:k,かない|3748|3
図:ず:o,鑑:かん:o|3749
抜:ぬ:k,く|3748
座:すわ:k,り,込:こ:k,んで|3750|1
ひとくくり|3751
ホトケノザ|3752
オオイヌノフグリ|3753
ハルジオン|3754
草:くさ:k|3755
札:ふだ:k|3756
及:およ:k,んで|1777|1
言:い:k,わなく|189|3
唯:ゆい:o,一:いつ:o|3757
雑:ざっ:os,草:そう:o,園:えん:o|3758
知:し:k,られて|172|8.1
肩:かた:k,書:が:k,き|3759
誇:ほこ:k,らしげに|3760|37.23
印:いん:o,刷:さつ:o|3761
夜:や:o,行:こう:o,バス|3762
隣:りん:o,人:じん:o|3763
面:めん:o,接:せつ:o|3764
東:とう:o,京:きょう:o,行:い:k,き|3765
乗:の:k,り,込:こ:k,んだ|3766|2
十:じゅっ:os,社:しゃ:o|3767
抱:かか:k,えた|3768|2
消:しょう:o,灯:とう:o,後:ご:o|3769
眠:ねむ:k,れず|321|5
小:こ:k,声:ごえ:kr|3770
スーツ|3771
察:さっ:os,し|3772
受:う:k,け|545
七:なな:k,十:じゅう:o,二:に:o,歳:さい:o|3773
念:ねん:o,願:がん:o|3774
受:じゅ:o,験:けん:o|3775
中:なか:k,身:み:k|3776
半:はん:o,世:せい:o,紀:き:o|3777
集:あつ:k,めて|3147|1
参:さん:o,考:こう:o,書:しょ:o|3778
落:お:k,ちたら|522|2
受:う:k,ければ|545|7
逃:に:k,げない|600|3
沈:しず:k,んで|3779|1
別:わか:k,れる|3780
深:ふか:k,く|3616
下:さ:k,げた|3317|2
入:にゅう:o,社:しゃ:o,式:しき:o|3781
真:ま:k,新:あたら:k,しい|3782
背:せ:k,負:お:k,った|3783|2
姿:すがた:k|3784
逆:さか:k,さま|3785
世:せ:o,界:かい:o,地:ち:o,図:ず:o|3786
掛:か:k,けられて|3787|9.1
新:しん:o,入:にゅう:o,生:せい:o|3788
指:し:o,摘:てき:o|3789
待:ま:k,ってました|141|13.0.2
問:と:k,い,返:かえ:k,す|3790
宇:う:o,宙:ちゅう:o|3791
一:いっ:os,瞬:しゅん:o|3792
静:しず:k,まり,返:かえ:k,り|3793
あちこち|3794
始:はじ:k,まる|253
置:お:k,かれる|2048|8
異:こと:k,なる|2144
単:たん:o,なる|3795
約:やく:o,束:そく:o,事:ごと:kr|3796
掛:か:k,ける|3787
留:りゅう:o,学:がく:o,先:さき:k|3797
端:はし:k|3798
級:きゅう:o,友:ゆう:o|3799
卒:そつ:o,業:ぎょう:o,生:せい:o|3800
匿:とく:o,名:めい:o|3801
投:とう:o,稿:こう:o|3802
過:す:k,ぎよう|1441|43
読:どく:o,者:しゃ:o,数:すう:o|3803
伸:の:k,び,悩:なや:k,み|3804
寄:よ:k,せられる|3805|9
続:つづ:k,けられた|977|9.2
更:こう:o,新:しん:o|3806
届:とど:k,く|324
一:ひと:k,文:も:j,字:じ:o|3807
続:つづく:k|3808
以:い:o,内:ない:o|3809
送:おく:k,り,主:ぬし:k|3810
通:とお:k,りすがり|3811
以:い:o,外:がい:o|3812
手:て:k,がかり|3813
落:お:k,ち,込:こ:k,み|3814
折:お:k,ろう|3815|43
向:む:k,かわせた|678|10.2
出:しゅっ:os,版:ぱん:or,社:しゃ:o|3816
留:と:k,まり|3817
書:しょ:o,籍:せき:o,化:か:o|3818
伝:つた:k,えよう|3819|43
送:おく:k,った|488|2
弱:よわ:k,い|1394
三:さん:o,年:ねん:o,間:かん:o|3820
操:そう:o,作:さ:o|3821
教:おそ:k,わりながら|3822|12
書:か:k,いたら|192|2
ばれる|3823
決:き:k,まり,悪:わる:k|3824
続:ぞく:o,編:へん:o|3825
献:けん:o,辞:じ:o|3826
開:かい:o,花:か:o|3827
気:き:o,象:しょう:o|3828
勤:つと:k,める|3230
開:かい:o,花:か:o,日:び:kr|3829
担:たん:o,当:とう:o|3830
変:へん:o,化:か:o|3831
単:たん:o,位:い:o|3832
計:けい:o,算:さん:o|3833
外:はず:k,れよう|3834|43
殺:さっ:os,到:とう:o|3835
五:いつ:k,日:か:k|3836
外:はず:k,れて|3834|1
気:き:o,分:ぶん:o,転:てん:o,換:かん:o|3837
名:めい:o,所:しょ:o|3838
世:せ:o,話:わ:o|3839
訪:たず:k,ねて|3669|1
幹:みき:k|3840
当:あ:k,てた|3841|2
断:だん:o,言:げん:o|3842
二日:ふつか:j,後:ご:o|3843
的:てき:o,に|1396|23
正:ただ:k,しかった|198|2
秘:ひ:o,訣:けつ:o|3844
いれば|68|7
分:わ:k,かる|1722
軽:かろ:k,んじる|3845
合:あい:k,間:ま:k|3846
開:ひら:k,いた|3847|2
空:あ:k,き,家:や:k|3848
祖:そ:o,父:ふ:o,母:ぼ:o|3849
取:と:k,り,壊:こわ:k,す|3850
維:い:o,持:じ:o,費:ひ:o|3851
かさむ|3852
屋:や:k,根:ね:k|3853
一:いち:o,部:ぶ:o|3854
崩:くず:k,れて|3855|1
親:しん:o,戚:せき:o|3856
そろって|3261|1
設:せっ:os,計:けい:o,士:し:o|3857
従姉:いとこ:j|3858
首:くび:k|3859
縦:たて:k|3860
振:ふ:k,らなかった|3330|3.2
残:のこ:k,せる|553
残:のこ:k,す|2449
取:と:k,り,合:あ:k,わなかった|3861|3.2
傷:いた:k,んだ|3862|2
部:ぶ:o,分:ぶん:o|3863
切:き:k,り,離:はな:k,す|3864
図:ず:o,面:めん:o|3865
壊:こわ:k,された|1698|8.2
残:のこ:k,された|2449|8.2
生:う:k,まれ,変:か:k,わる|3866
縁:えん:o,側:がわ:k|3867
失:うしな:k,われた|1455|8.2
日:ひ:k,当:あ:k,たり|3868
二:に:o,択:たく:o|3869
叔父:おじ:j|3870
つぶやいた|3579|2
当:あ:k,てはまる|3871
終:お:k,わらせる|137|10
わが|3872
社:しゃ:o|3873
総:そう:o,務:む:o,部:ぶ:o|3874
岡:おか:k,田:だ:kr|3875
物:もの:k,静:しず:k,か|3876
特:とく:o,に|3877
なければ|3878
素:そ:o,振:ぶ:kr,り|3879
見:み:k,せない|425|3
秘:ひ:o,密:みつ:o|3880
探:さぐ:k,るべく|3881|16
観:かん:o,察:さつ:o|3882
回:まわ:k,り|3584
そっと|3883
うなずく|3359
満:まん:o,足:ぞく:or|3884
もらえた|459|2
感:かん:o,じない|3070|3
大:おお:k,き|380
振:ふ:k,り,向:む:k,かれた|2153|8.2
それ,以:い:o,上:じょう:o|3885
しなく|24|3
海:うみ:k,辺:べ:k|3886
宛:あて:k,名:な:k|3887
差:さし:k,出:だし:k,人:にん:o|3888
二:に:o,度:ど:o|3889
会:あ:k,えない|44|3
向:む:k,けて|2377|1
本:ほん:o,来:らい:o|3890
差:さ:o,し,戻:もど:k,すべき|3891|16
郵:ゆう:o,便:びん:o,物:ぶつ:o|3892
局:きょく:o,長:ちょう:o|3893
聞:き:k,きつけた|3894|2
年:ねん:o|3895
千:せん:o,通:つう:o|3896
超:こ:k,える|3489
開:かい:o,封:ふう:o|3897
潮:しお:k|3898
香:かお:k,り|3899
希:き:o,望:ぼう:o|3900
他:た:o,人:にん:o|3901
取:と:k,った|499|2
亡:な:k,き|3902
夫:おっと:k|3903
宛:あ:k,てた|3904|2
一:いっ:os,通:つう:o|3905
大:だい:o,根:こん:o|3906
安:やす:k,かった|374|2
差:さ:o,し,上:あ:k,げました|3907|0.2
触:ふ:k,れられて|3370|9.1
おらず|484|5
胸:むね:k|3908
迫:せま:k,った|3909|2
帰:かえ:k,り,際:ぎわ:k|3910
波:なみ:k|3911
売:ばい:o,店:てん:o|3912
葉:は:k,書:がき:k|3913
書:か:k,かず|192|5
負:ま:k,けず|665|5
棋:き:o,士:し:o|3914
通:かよ:k,い|1526
大人:おとな:j,げ|3915
周:しゅう:o,囲:い:o|3916
再:さい:o,三:さん:o|3917
たしなめた|3918|2
手:て:k,加:か:o,減:げん:o|3919
よほど|3920
譲:ゆず:k,らなかった|3921|3.2
悔:くや:k,し,涙:なみだ:k|3922
流:なが:k,し|2870
対:たい:o,局:きょく:o|3923
優:ゆう:o,に|3924
二:に:o,千:せん:o|3925
超:こ:k,えた|3489|2
戦:せん:o,績:せき:o|3926
全:ぜん:o,勝:しょう:o|3927
中:ちゅう:o,学:がく:o|3928
ついに|3929
一:いっ:os,手:て:k|3930
指:さ:k,した|3931|2
盤:ばん:o,面:めん:o|3932
にらみ|3933
姿:し:o,勢:せい:o|3934
正:ただ:k,して|3935|1
喜:よろこ:k,ぶ|670
震:ふる:k,えて|3936|1
酒:さけ:k|3937
棋:き:o,譜:ふ:o|3938
並:なら:k,べ,直:なお:k,して|3939|1
二:に:o,千:せん:o,回:かい:o|3940
勝:か:k,つ|663
一:いっ:os,敗:ぱい:or|3941
うれしい|2791
挟:はさ:k,んで|3942|1
向:む:k,かい,合:あ:k,って|3943|1
集:あつ:k,める|3147
録:ろく:o,音:おん:o,機:き:o|3944
消:き:k,えつつ|2047|27
求:もと:k,めて|3945|1
黒:くろ:k,電:でん:o,話:わ:o|3946
呼:よ:k,び,出:だ:k,し|3947
改:かい:o,札:さつ:o|3948
ばさみ|3949
豆:とう:o,腐:ふ:o,売:う:k,り|3950
ラッパ|3951
かつて|3952
日:にち:o,常:じょう:o|3953
あふれて|3954|1
残:のこ:k,そう|2449|43
思:おも:k,わなかった|158|3.2
お,宅:たく:o|3955
録:と:k,らせて|3956|10.1
妙:みょう:o|3957
依:い:o,頼:らい:o|3958
舞:ま:k,い,込:こ:k,んだ|3959|2
築:ちく:o|3960
九:きゅう:o,十:じゅう:o,年:ねん:o|3961
一:いち:o,段:だん:o,ごと|3962
音:おと:k|3963
きしむ|3964
下:お:k,りて|3288|1
聞:き:k,き,分:わ:k,ける|3965
上:のぼ:k,り,下:お:k,り|3966
音:おん:o,源:げん:o|3967
澄:す:k,ませた|3968|10.2
足:あし:k,音:おと:k|3969
歩:ある:k,き,方:かた:k|420|17
いつ|3970
受:う:k,け,継:つ:k,いで|3971|1
間:ま:k,違:ちが:k,いだらけ|3972
書:か:k,き,留:と:k,めて|3191|1
とうもころし|3973
おくすり|3974
おつり|3975
やわらかい|3976
いずれ|3977
置:お:k,き,換:か:k,わって|3978|1
惜:お:k,しくて|2493|1
ならなかった|53|3.2
名:な:k,づけられ|3979|9
五:ご:o,十:じゅう:o,音:おん:o,順:じゅん:o|3980
上:あ:k,がる|3981
みるみる|3982
減:へ:k,り|1492
しまわれた|3203|8.2
思:し:o,春:しゅん:o,期:き:o|3983
迎:むか:k,えた|3310|2
必:ひつ:o,要:よう:o,最:さい:o,低:てい:o,限:げん:o|3984
交:か:k,わさなく|3985|3
返:かえ:k,って|3986|1
居:い:k,間:ま:k|3987
下:お:k,りる|3288
広:ひろ:k,げて|2889|1
気:き:o,まず|3279
閉:と:k,じる|2872
書:か:k,き,加:くわ:k,えて|3988|1
項:こう:o,目:もく:o|3989
言:い:k,い,方:かた:k|189|17
流:りゅう:o,ちょう|3990
もはや|3991
八:はち:o,十:じゅう:o,九:きゅう:o,歳:さい:o|3992
言:げん:o,語:ご:o,学:がく:o,者:しゃ:o|3993
二:に:o,年:ねん:o|3994
通:かよ:k,った|1526|2
思:おも:k,い,出:で:k,話:ばなし:kr|3995
表:あらわ:k,す|3996
向:む:k,き|3997
十:じゅう:o,四:よん:k|3998
分:わ:k,かれて|3999|1
漁:りょう:o|4000
寂:さび:k,しく|213
振:ふ:k,り|3330
鶏:にわとり:k|4001
上:あ:k,げ|2950
分:わ:k,からない|1722|3
呼:よ:k,び,方:かた:k|440|17
何:なん:k,十:じゅっ:os,回:かい:o,目:め:k|4002
挑:ちょう:o,戦:せん:o|4003
一:いち:o,羽:わ:k|4004
疑:うたが:k,わし|4005
話:わ:o,者:しゃ:o|4006
深:しん:o,夜:や:o|4007
工:こう:o,房:ぼう:o|4008
世:せ:o,間:けん:o|4009
寝:ね:k,静:しず:k,まった|4010|2
弟:で:o,子:し:o,入:い:k,り|4011
主:しゅ:o,人:じん:o|4012
温:おん:o,度:ど:o,計:けい:o|4013
はかり|4014
使:つか:k,わなかった|163|3.2
生:き:k,地:じ:o|4015
触:ふ:k,れ|3370
機:き:o,嫌:げん:o|4016
つぶやいて|3579|1
変:か:k,える|676
理:り:o,屈:くつ:o|4017
重:おも:k,んじる|4018
納:なっ:o,得:とく:o|4019
密:ひそ:k,か|4020
湿:しつ:o,度:ど:o|4021
発:はっ:os,酵:こう:o|4022
分:ぶん:o,析:せき:o|4023
勘:かん:o|4024
判:はん:o,明:めい:o|4025
誤:ご:o,差:さ:o|4026
小:こ:k,さじ|4027
満:み:k,たなかった|4028|3.2
見:み:k,せる|425
読:よ:k,み,込:こ:k,んだ|4029|2
俺:おれ:k|4030
感:かん:o,じて|3070|1
言:い:k,い,争:あらそ:k,い|4031
一:いっ:os,致:ち:o|4032
我:われ:k,ながら|4033
絶:ぜっ:os,品:ぴん:or|4034
言:い:k,いよう|189|26
数:すう:o,回:かい:o|4035
程:てい:o,度:ど:o|4036
断:ことわ:k,る|4037
勇:ゆう:o,気:き:o|4038
頼:たの:k,まれる|1723|8
損:そん:o|4039
幹:かん:o,事:じ:o|4040
休:きゅう:o,日:じつ:o,出:しゅっ:os,勤:きん:o|4041
つけば|515|7
役:やく:o,目:め:k|4042
見:み:k,かねた|173|32.2
断:ことわ:k,り,方:かた:k|4037|17
なる|f88
勧:すす:k,めて|3683|1
講:こう:o,師:し:o|4043
開:かい:o,口:こう:o|4044
受:じゅ:o,講:こう:o,生:せい:o|4045
反:はん:o,射:しゃ:o|4046
探:さが:k,し|377
練:れん:o,習:しゅう:o,問:もん:o,題:だい:o|4047
包:つつ:k,まれた|392|8.2
笑:わら:k,い,事:ごと:kr|4048
拒:こば:k,む|4049
持:も:k,つ|617
十:じゅう:o,週:しゅう:o,間:かん:o|4050
講:こう:o,座:ざ:o|4051
自:し:o,然:ぜん:o|4052
上:じょう:o,級:きゅう:o|4053
コース|4054
勧:すす:k,められた|3683|9.2
吸:す:k,い|682
きっぱり|4055
お,断:ことわ:k,り|4056
修:しゅう:o,了:りょう:o,証:しょう:o|4057
差:さ:o,し,出:だ:k,した|4058|2
町:まち:k,全:ぜん:o,体:たい:o|4059
三:みっ:k,日:か:k,間:かん:o|4060
切:き:k,れかけた|4061|2
握:にぎ:k,りしめ|4062
募:つの:k,らせて|4063|10.1
入:はい:k,らない|315|3
恐:おそ:k,ろしかった|4064|2
二日:ふつか:j,目:め:k|4065
隣:りん:o,家:か:o|4066
冷:れい:o,凍:とう:o,庫:こ:o|4067
溶:と:k,けて|4068|1
焼:や:k,き|2838
つられて|4069|8.1
いながら|68|12
懐:かい:o,中:ちゅう:o,電:でん:o,灯:とう:o|4070
影:かげ:k,絵:え:o|4071
見:み:k,上:あ:k,げれば|4072|7
埋:う:k,め|3642
尽:つ:k,くして|4073|1
町:まち:k,中:じゅう:or|4074
戻:もど:k,った|879|2
歓:かん:o,声:せい:o|4075
上:あ:k,がった|4076|2
ほんの|4077
流:なが:k,れた|2938|2
翌:よく:o,月:げつ:o|4078
町:ちょう:o,内:ない:o,会:かい:o|4079
少:しょう:o,女:じょ:o|4080
遥:はるか:k|4081
羨:うらや:k,ましい|4082
怒:ど:o,鳴:な:k,られた|4083|8.2
けろり|4084
なお|4085
忘:わす:k,れられる|518|9
半:なか:k,ば|4086
本:ほん:o,気:き:o|4087
返:かえ:k,って|4088|1
半:はん:o,信:しん:o,半:はん:o,疑:ぎ:o|4089
立:た:k,ち,止:ど:k,まって|3563|1
二:に:o,十:じゅう:o,年:ねん:o|4090
手:て:k,すり|4091
ばかばかしい|4092
歩:ある:k,き|420
心:こころ:k,なし|4093
軽:かる:k,かった|1944|2
食:く:k,わぬ|4094|5
置:お:k,き|2048
苦:く:o|4095
近:ちか:k,ごろ|4096
立:た:k,ち,止:ど:k,まる|3563
一:いち:o,円:えん:o,玉:だま:k|4097
落:お:k,ちて|770|1
拾:ひろ:k,われる|3140|8
硬:こう:o,貨:か:o|4098
製:せい:o,造:ぞう:o|4099
二:に:o,円:えん:o|4100
皮:ひ:o,肉:にく:o|4101
実:じっ:os,験:けん:o|4102
知:し:k,りながら|172|12
釣:つ:k,り,銭:せん:o|4103
受:う:k,け,取:と:k,る|4104
見:み:k,向:む:k,き|4105
昭:しょう:o,和:わ:o|4106
傷:きず:k,だらけ|4107
生:う:k,まれ|4108
輝:かがや:k,く|1582
たどり,着:つ:k,いた|3298|2
五:ご:o,年:ねん:o,後:ご:o|4109
旅:たび:k,先:さき:k|4110
神:じん:o,社:じゃ:or|4111
賽:さい:o,銭:せん:o,箱:ばこ:kr|4112
裏:うら:k,返:がえ:kr,して|4113|1
薄:うす:k,れ|2447
思:おも:k,いつく|4114
物:もの:k,好:ず:kr,き|4115
ほか|4116
合:あ:k,わせた|3161|2
設:せっ:os,計:けい:o,者:しゃ:o|4117
庭:にわ:k,師:し:o|4118
長:なが:k,らく|4119
見:み:k,いだせず|4120|5
据:す:k,え|4121
植:う:k,え|4122
枯:か:k,れる|4123
任:まか:k,せる|715
建:けん:o,築:ちく:o|4124
志:こころざ:k,して|4125|1
空:くう:o,間:かん:o|4126
尽:つ:k,くす|4073
創:そう:o,造:ぞう:o|4127
疑:うたが:k,わなかった|3530|3.2
総:そう:o,なめ|4128
代:だい:o,表:ひょう:o,作:さく:o|4129
詰:つ:k,まる|4130
評:ひょう:o,される|4131|8
行:い:k,き,詰:づ:k,まった|4132|2
帰:き:o,郷:きょう:o|4133
枯:かれ:k,山:さん:o,水:すい:o|4134
白:はく:o,砂:しゃ:o|4135
黙:もく:o,々:もく:o|4136
筋:すじ:k|4137
置:お:k,かない|2048|3
問:と:k,う|1485
止:と:k,める|438
状:じょう:o,態:たい:o|4138
真:しん:o,意:い:o|4139
さらに|4140
つかず|515|5
委:ゆだ:k,ねられた|4141|9.2
作:つく:k,り,手:て:k|4142
語:かた:k,り|2336
しまえば|511|7
入:はい:k,り,込:こ:k,む|4143
余:よ:o,地:ち:o|4144
残:のこ:k,されない|2449|8.3
死:し:o,後:ご:o|4145
手:て:k,がけた|4146|2
用:よう:o,途:と:o|4147
定:さだ:k,めない|4148|3
一:いっ:os,室:しつ:o|4149
設:もう:k,けられた|4150|9.2
予:よ:o,算:さん:o|4151
批:ひ:o,判:はん:o|4152
浴:あ:k,びながら|287|12
断:だん:o,じて|4153|1
数:すう:o,年:ねん:o|4154
打:う:k,ち,明:あ:k,け|3248
贋:がん:o,作:さく:o,師:し:o|4155
弁:べん:o,明:めい:o|4156
法:ほう:o,廷:てい:o|4157
立:た:k,った|1993|2
老:ろう:o,画:が:o,家:か:o|4158
終:しゅう:o,始:し:o|4159
穏:おだ:k,やか|4160
口:く:o,調:ちょう:o|4161
自:みずか:k,ら|4162
罪:つみ:k|4163
余:あま:k,す|4164
認:みと:k,めた|3291|2
贋:がん:o,作:さく:o|4165
四:よん:k,十:じゅう:o,年:ねん:o|4166
わたり|1420
名:な:k,だたる|4167
飾:かざ:k,って|4168|1
こぞって|4169|1
絶:ぜっ:os,賛:さん:o|4170
筆:ひっ:os,致:ち:o|4171
凌:しの:k,ぐ|4172
評:ひょう:o,されて|4131|8.1
真:しん:o,相:そう:o|4173
露:ろ:o,見:けん:o|4174
彼:かれ:k,自:じ:o,身:しん:o|4175
名:な:k,乗:の:k,り,出:で:k,た|4176|2
動:どう:o,機:き:o|4177
問:と:k,われた|1485|8.2
しばし|4178
のち|4179
金:かね:k|4180
振:ふ:k,った|3330|2
名:な:k|4181
売:う:k,れません|4182|0.5
記:しる:k,した|3337|2
途:と:o,端:たん:o|4183
傍:ぼう:o,聴:ちょう:o,席:せき:o|4184
失:しっ:os,笑:しょう:o|4185
嘆:たん:o,息:そく:o|4186
つかぬ|515|5
さざ,波:なみ:k|4187
広:ひろ:k,がった|1483|2
検:けん:o,察:さつ:o,官:かん:o|4188
鑑:かん:o,賞:しょう:o,者:しゃ:o|4189
欺:あざむ:k,いた|4190|2
免:まぬが:k,れない|4191|3
厳:きび:k,しく|727
断:だん:o,じた|4153|2
対:たい:o,し|1265
欺:あざむ:k,かれて|4190|8.1
果:は:k,たして|4192
問:と:k,い,返:かえ:k,した|3790|2
判:はん:o,決:けつ:o|4193
下:くだ:k,された|4194|8.2
買:か:k,い,取:と:k,りたい|4195|6
申:もう:k,し,出:で:k|4196
記:しる:k,される|3337|8
当:とう:o|4197
描:か:k,くべき|2933|16
漏:も:k,らして|4198|1
灯:とう:o,台:だい:o,守:もり:k|4199
日:にっ:os,誌:し:o|4200
無:む:o,人:じん:o,化:か:o|4201
閉:へい:o,鎖:さ:o|4202
灯:とう:o,台:だい:o|4203
歴:れき:o,代:だい:o|4204
発:はっ:os,見:けん:o|4205
点:てん:o,灯:とう:o|4206
淡:たん:o,々:たん:o|4207
書:か:k,き,連:つら:k,ねた|4208|2
学:がく:o,術:じゅつ:o|4209
乏:とぼ:k,しい|4210
危:あや:k,うく|4211
廃:はい:o,棄:き:o,処:しょ:o,分:ぶん:o|4212
大:だい:o,学:がく:o,院:いん:o,生:せい:o|4213
期:き:o,間:かん:o|4214
空:くう:o,白:はく:o|4215
留:と:k,める|4216
十:じゅう:o,九:きゅう:o,年:ねん:o|4217
文:も:j,字:じ:o|4218
七:なな:k,十:じゅう:o,日:にち:o,間:かん:o|4219
繰:く:k,り,返:かえ:k,されて|2446|8.1
至:いた:k,る|4220
丹:たん:o,念:ねん:o|4221
几:き:o,帳:ちょう:o,面:めん:o|4222
漁:りょう:o,師:し:o|4223
子:し:o,孫:そん:o|4224
訪:たず:k,ね,歩:ある:k,き|4225
思:おも:k,い|4226
よらない|134|3
証:しょう:o,言:げん:o|4227
難:なん:o,破:ぱ:or|4228
敵:てき:o,国:こく:o|4229
水:すい:o,兵:へい:o|4230
かくまって|4231|1
発:はっ:os,覚:かく:o|4232
危:あや:k,うかった|4211|2
七:なな:k,十:じゅう:o,日:にち:o,目:め:k|4233
久:ひさ:k,方:かた:k,ぶり|4234
去:さ:k,る|3603
追:お:k,い,風:かぜ:k|4235
なり|f89
書:か:k,かれなかった|192|8.3.2
雄:ゆう:o,弁:べん:o|4236
真:しん:o,実:じつ:o|4237
物:もの:k,語:がた:kr,る|4238
現:げん:o,在:ざい:o|4239
県:けん:o|4240
文:ぶん:o,化:か:o,財:ざい:o|4241
展:てん:o,示:じ:o|4242
沈:しず:k,まぬ|4243|5
地:ち:o,方:ほう:o,紙:し:o|4244
記:き:o,者:しゃ:o|4245
誤:ご:o,報:ほう:o|4246
豆:とう:o,腐:ふ:o,店:てん:o|4247
窮:きゅう:o,地:ち:o|4248
追:お:k,いやった|4249|2
食:しょく:o,中:ちゅう:o,毒:どく:o|4250
断:だん:o,定:てい:o|4251
記:き:o,事:じ:o|4252
裏:うら:k,付:づ:k,け|4253
怠:おこた:k,った|4254|2
拙:せっ:os,速:そく:o|4255
訂:てい:o,正:せい:o|4256
載:の:k,った|4257|2
広:ひろ:k,まった|3692|2
とどまる|1606
客:きゃく:o,足:あし:k|4258
ぱたり|4259
途:と:o,絶:だ:kr,え|3342
三:さん:o,代:だい:o|4260
続:つづ:k,いた|1346|2
下:お:k,ろす|4261
思:おも:k,われた|158|8.2
訪:おとず:k,れた|3629|2
責:せ:k,める|4262
作:さ:o,業:ぎょう:o,場:ば:k|4263
招:まね:k,き,入:い:k,れた|4264|2
凍:い:k,てつく|4265
浸:ひた:k,し|4266
一:いっ:os,丁:ちょう:o|4267
切:き:k,り,分:わ:k,けて|4268|1
言:い:k,い,訳:わけ:k|4269
償:つぐな:k,い|4270
到:とう:o,底:てい:o|4271
出:しゅっ:os,勤:きん:o|4272
手:て:k,伝:つだ:k,う|48
過:す:k,ぎた|1441|2
声:こわ:k,高:だか:k|4273
広:ひろ:k,めて|4274|1
二:に:o,丁:ちょう:o|4275
傷:きず:k,つける|4276
取:と:k,り,戻:もど:k,す|3605
ならざる|53|5
続:つづ:k,けるべき|977|16
夜:よ:k,ごと|4277
自:じ:o,問:もん:o|4278
繰:く:k,り,返:かえ:k,して|2446|1
冷:つめ:k,たさ|2857|15
思:おも:k,い,出:だ:k,し|1407
継:つ:k,ぎ,目:め:k|4279
割:わ:k,れた|4280|2
器:うつわ:k|4281
漆:うるし:k|4282
金:きん:o|4283
継:つ:k,ぐ|4284
金:きん:o,継:つ:k,ぎ|4285
傷:きず:k|4286
隠:かく:k,す|3033
あえて|4287
際:きわ:k,立:だ:k,たせる|4288|10
技:ぎ:o,法:ほう:o|4289
伯母:おば:j|4290
訳:わけ:k,あり|4291
ひっきりなし|4292
持:も:k,ち,込:こ:k,まれる|4293|8
依:い:o,頼:らい:o,人:にん:o|4294
経:けい:o,緯:い:o|4295
見:み:k,受:う:k,けられた|4296|9.2
夫:ふう:o,婦:ふ:o,げんか|4297
投:な:k,げつけられた|4298|9.2
落:お:k,ちた|4299|2
形:かた:k,見:み:k|4300
挟:はさ:k,む|3942
耳:みみ:k|4301
傾:かたむ:k,け|3471
断:だん:o,面:めん:o|4302
指:ゆび:k,先:さき:k|4303
離:り:o,婚:こん:o|4304
控:ひか:k,えた|4305|2
夫婦:めおと:j,茶:ぢゃ:or,碗:わん:o|4306
携:たずさ:k,えて|4307|1
元:もと:k,どおり|4308
見:み:k,つめて|3324|1
構:かま:k,わない|4309|3
絞:しぼ:k,り,出:だ:k,す|4310
乾:かわ:k,く|4311
保:たも:k,った|4312|2
室:むろ:k|4313
幾:いく:k,月:つき:k|4314
費:つい:k,やさねば|2419|5.7
乾:かわ:k,かした|4315|2
美:うつく:k,しく|1279
茶:ちゃ:o|4316
注:そそ:k,げば|4317|7
たちまち|4318
剥:は:k,がれて|4319|1
翌:よく:o,年:ねん:o|4320
受:う:k,け,取:と:k,り|4321
傍:かたわ:k,ら|4322
間:あいだ:k,柄:がら:k|4323
聞:き:k,かず|2700|5
尋:たず:k,ねなかった|3156|3.2
都:と:o,市:し:o|4324
地:ち:o,層:そう:o|4325
再:さい:o,開:かい:o,発:はつ:o|4326
先:さき:k,立:だ:k,つ|1421
発:はっ:os,掘:くつ:o,調:ちょう:o,査:さ:o|4327
現:げん:o,場:ば:k|4328
向:む:k,き,合:あ:k,って|4329|1
地:ち:o,表:ひょう:o|4330
三:さん:o,メートル|4331
暮:く:k,らし|4332
折:お:k,り,重:かさ:k,なって|4333|1
焼:や:k,け,焦:こ:k,げた|4334|2
帯:おび:k|4335
大:たい:o,火:か:o|4336
空:くう:o,襲:しゅう:o|4337
災:さい:o,禍:か:o|4338
層:そう:o|4339
真:ま:k,上:うえ:k|4340
厚:あつ:k,い|4341
かんざし|4342
首:くび:k|4343
足:た:k,らない|1804|3
遺:い:o,物:ぶつ:o|4344
出:しゅつ:o,土:ど:o|4345
欠:か:k,けた|4346|2
残:のこ:k,る|2069
体:たい:o,温:おん:o|4347
感:かん:o,じず|2313|5
幕:ばく:o,末:まつ:o|4348
貝:かい:k,殻:がら:k|4349
ぎっしり|4350
詰:つ:k,まった|4130|2
竹:たけ:k,筒:づつ:kr|4351
見:み:k,つかった|483|2
遠:とお:k,く|419
土:と:o,地:ち:o|4352
大:たい:o,切:せつ:o|4353
しまい,込:こ:k,んで|4354|1
不:ふ:o,明:めい:o|4355
記:しる:k,す|3337
作:さ:o,業:ぎょう:o,員:いん:o|4356
察:さっ:os,して|4357|1
埋:う:k,め,戻:もど:k,され|4358|8
地:ち:o,上:じょう:o|4359
四:よん:k,十:じゅっ:os,階:かい:o|4360
高:こう:o,層:そう:o,ビル|4361
そびえ,立:た:k,つ|4362
厚:あつ:k,さ|4341|15
数:すう:o,センチ|4363
化:か:o,す|4364
免:まぬが:k,れまい|4191|19
備:そな:k,えて|4365|1
胸:むね:k,ポケット|4366
戻:もど:k,した|2161|2
相:そう:o,続:ぞく:o|4367
認:にん:o,知:ち:o,症:しょう:o|4368
逆:ぎゃく:o,転:てん:o|4369
現:げん:o,象:しょう:o|4370
語:かた:k,って|2336|1
正:ただ:k,そう|3935|43
躍:やっ:os,起:き:o|4371
混:こん:o,乱:らん:o|4372
おじい|4373
ちゃん|4374
泣:な:k,き,崩:くず:k,れた|4375|2
介:かい:o,護:ご:o,士:し:o|4376
感:かん:o,情:じょう:o|4377
助:じょ:o,言:げん:o|4378
玄:げん:o,関:かん:o|4379
なれそめ|4380
頬:ほお:k|4381
染:そ:k,めて|4382|1
異:こと:k,なり|2144
出:で:k,会:あ:k,い|4383
あったり|16|14
すべ|4384
どの|4385
共:きょう:o,通:つう:o|4386
差:さ:o,し,出:だ:k,す|4058
欠:か:k,ける|4346
手:て:k,放:ばな:kr,すまい|4387|19
輪:りん:o,郭:かく:o|4388
葬:そう:o,儀:ぎ:o|4389
供:そな:k,えた|4390|2
日:ひ:k,替:が:kr,わり|4391
労:ろう:o,働:どう:o|4392
渡:わた:k,し,舟:ぶね:k|4393
船:せん:o,頭:どう:or|4394
職:しょく:o,業:ぎょう:o|4395
令:れい:o,和:わ:o|4396
世:よ:k|4397
細:ほそ:k,々:ぼそ:kr|4398
受:う:k,け,継:つ:k,がれて|3971|8.1
上:じょう:o,流:りゅう:o|4399
架:か:o,かって|4400|1
数:すう:o,人:にん:o|4401
費:ひ:o,用:よう:o,対:たい:o,効:こう:o,果:か:o|4402
観:かん:o,点:てん:o|4403
とう|4404
廃:はい:o,止:し:o|4405
しかるべき|4406|16
計:けい:o,上:じょう:o|4407
取:しゅ:o,材:ざい:o|4408
九:きゅう:o,割:わり:k|4409
のけた|4410|2
川:かわ:k,面:も:j|4411
眺:なが:k,め|3510
知:し:k,れぬ|4412|5
舟:ふね:k|4413
出:だ:k,せる|4414
整:ととの:k,えて|4415|1
至:し:o,上:じょう:o|4416
職:しょく:o,場:ば:k|4417
擦:す:k,り,切:き:k,れて|4418|1
にわか|4419
信:しん:o,じがたかった|706|22.2
半:はん:o,日:にち:o|4420
人:ひと:k,影:かげ:k|4421
現:あらわ:k,れる|3620
竿:さお:k|4422
老:ろう:o,婦:ふ:o,人:じん:o|4423
いて|97|1
細:ほそ:k,めた|4424|2
それ,自:じ:o,体:たい:o|4425
世:よ:k,の,中:なか:k|4426
帰:き:o,社:しゃ:o|4427
延:の:k,ばして|4428|1
編:へん:o,集:しゅう:o,長:ちょう:o|4429
願:ねが:k,い,出:で:k,た|4430|2
指:し:o,揮:き:o,者:しゃ:o|4431
左:ひだり:k,手:て:k|4432
名:めい:o,指:し:o,揮:き:o,者:しゃ:o|4433
謳:うた:k,われた|4434|8.2
晩:ばん:o,年:ねん:o|4435
病:やまい:k|4436
自:じ:o,由:ゆう:o|4437
右:みぎ:k,手:て:k|4438
拍:はく:o|4439
刻:きざ:k,む|4440
司:つかさど:k,る|4441
奪:うば:k,われる|4442|8
等:ひと:k,しい|4443
宣:せん:o,告:こく:o|4444
あったろう|16|2.43
引:いん:o,退:たい:o|4445
避:さ:k,けられまい|4446|9.19
憶:おく:o,測:そく:o|4447
飛:と:k,び,交:か:k,う|4448
予:よ:o,定:てい:o,どおり|4449
舞:ぶ:o,台:たい:o|4450
言:い:k,い,張:は:k,った|4451|2
稽:けい:o,古:こ:o,場:じょう:o|4452
重:おも:k,苦:くる:k,しい|4453
張:は:k,り,詰:つ:k,めて|4454|1
動:うご:k,かぬ|874|5
上:うわ:k,着:ぎ:kr|4455
収:おさ:k,め|4456
求:もと:k,めた|3945|2
細:こま:k,やか|4457
指:し:o,示:じ:o|4458
届:とど:k,かず|929|5
響:ひび:k,き|4459
濁:にご:k,って|4460|1
演:えん:o,奏:そう:o|4461
止:と:k,め|438
聴:き:k,き|4462
短:みじか:k,く|2299
告:つ:k,げた|3166|2
頼:たよ:k,り|4463
怠:たい:o,慢:まん:o|4464
思:おも:k,い,知:し:k,らされた|4465|8.2
本:ほん:o,番:ばん:o|4466
弦:げん:o|4467
弱:じゃく:o,音:おん:o|4468
隅:すみ:k,々:ずみ:kr|4469
染:し:k,み|4470
渡:わた:k,った|412|2
のんだ|4471|2
導:みちび:k,いた|4472|2
奏:そう:o,者:しゃ:o,同:どう:o,士:し:o|4473
探:さぐ:k,り,当:あ:k,てた|4474|2
終:しゅう:o,演:えん:o,後:ご:o|4475
楽:がく:o,屋:や:k|4476
余:よ:o,計:けい:o|4477
苦:く:o,笑:しょう:o|4478
指:し:o,揮:き:o|4479
雪:ゆき:k,国:ぐに:kr|4480
豪:ごう:o,雪:せつ:o,地:ち:o,帯:たい:o|4481
携:たずさ:k,わって|4482|1
みなす|4483
発:はっ:os,想:そう:o|4484
抜:ぬ:k,け,出:だ:k,せず|4485|5
溶:と:k,かし|4486
滑:すべ:k,り,落:お:k,とす|4487
設:せっ:os,計:けい:o|4488
関:かん:o,心:しん:o|4489
一:いち:o,点:てん:o|4490
集:しゅう:o,約:やく:o|4491
転:てん:o,機:き:o|4492
二:に:o,百:ひゃく:o,年:ねん:o|4493
農:のう:o,家:か:o|4494
解:かい:o,体:たい:o|4495
立:た:k,ち,会:あ:k,った|4496|2
建:た:k,てられた|2039|9.2
一:いっ:os,本:ぽん:or,一:いっ:os,本:ぽん:or|4497
山:やま:k,側:がわ:k|4498
傾:かたむ:k,けられて|3471|9.1
施:し:o,工:こう:o|4499
拙:つたな:k,さ|4500|15
早:はや:k|258
合:が:j,点:てん:o|4501
請:う:k,け,負:お:k,う|4502
年:とし:k,老:お:k,いた|4503|2
大:だい:o,工:く:o|4504
重:おも:k,み|4505
得:え:k,て|1370|1
均:きん:o,衡:こう:o|4506
保:たも:k,たれる|4312|8
いわば|4507
未:み:o,完:かん:o,成:せい:o|4508
半:はん:o,年:とし:k,後:ご:o|4509
待:ま:k,ち|141
最:さい:o,新:しん:o|4510
理:り:o,論:ろん:o|4511
駆:く:o,使:し:o|4512
自:じ:o,負:ふ:o|4513
崩:くず:k,れ,去:さ:k,った|4514|2
先:せん:o,人:じん:o|4515
知:ち:o,恵:え:o|4516
手:て:k,放:ばな:kr,し|4517
賛:さん:o,美:び:o|4518
技:ぎ:o,術:じゅつ:o,者:しゃ:o|4519
傾:けい:o,斜:しゃ:o|4520
測:そく:o,量:りょう:o|4521
数:すう:o,値:ち:o|4522
置:お:k,き,換:か:k,え|4523
現:げん:o,代:だい:o|4524
素:そ:o,材:ざい:o|4525
再:さい:o,現:げん:o|4526
取:と:k,りかかった|4527|2
公:こう:o,民:みん:o,館:かん:o|4528
視:し:o,察:さつ:o,団:だん:o|4529
欠:けっ:os,陥:かん:o|4530
疑:うたが:k,われた|3530|8.2
初:はつ:k,雪:ゆき:k|4531
水:すい:o,準:じゅん:o,器:き:o|4532
気:き:o,泡:ほう:o|4533
動:うご:k,いて|2478|1
見:み:k,届:とど:k,けた|4534|2
無:む:o,名:めい:o|4535
投:とう:o,書:しょ:o,家:か:o|4536
投:とう:o,書:しょ:o,欄:らん:o|4537
かねて|4538
常:じょう:o,連:れん:o|4539
欠:か:k,かさず|4540|5
糾:きゅう:o,弾:だん:o|4541
正:ただ:k,しさ|198|15
説:と:k,く|4542
ベビーカー|4543
運:はこ:k,ぶ|3376
類:たぐ:k,い|4544
末:まつ:o,尾:び:o|4545
ご,報:ほう:o,告:こく:o|4546
一:いち:o,文:ぶん:o|4547
添:そ:k,えられて|3369|9.1
論:ろん:o,争:そう:o|4548
呼:よ:k,ぶ|440
紙:し:o,面:めん:o|4549
活:かっ:os,気:き:o|4550
づける|32
方:ほう:o,針:しん:o|4551
見:み:k,送:おく:k,られて|4552|8.1
途:と:o,絶:だ:kr,える|3342
百:ひゃく:o,枚:まい:o|4553
災:さい:o,害:がい:o|4554
投:とう:o,書:しょ:o|4555
怒:いか:k,り|4556
尽:つ:k,くされた|4073|8.2
切:せつ:o,実:じつ:o|4557
読:よ:k,み,進:すす:k,める|4558
息:いき:k,苦:ぐる:k,しさ|4559|15
覚:おぼ:k,えず|2319|5
思:おも:k,い,立:た:k,ち|4560
まとめて|4561|1
割:さ:k,いて|4562|1
掲:けい:o,載:さい:o|4563
叱:しっ:os,責:せき:o|4564
反:はん:o,響:きょう:o|4565
ひと,月:がつ:o|4566
変:か:k,わらぬ|898|5
筆:ひっ:os,跡:せき:o|4567
知:し:k,らせ|4568
載:の:k,って|4257|1
ダム|4569
行:い:k,き,交:か:k,った|4570|2
川:かわ:k,床:どこ:kr|4571
乾:かわ:k,いた|4311|2
連:つら:k,なり|4572
化:か:o,して|4573|1
賛:さん:o,否:ぴ:or|4574
二:に:o,分:ぶん:o|4575
村:むら:k,人:びと:kr|4576
完:かん:o,成:せい:o,後:ご:o|4577
口:くち:k|4578
きこう|4579|43
恩:おん:o,恵:けい:o|4580
受:う:k,けた|545|2
言:い:k,い,分:ぶん:o|4581
対:たい:o,立:りつ:o|4582
仲:ちゅう:o,裁:さい:o|4583
入:はい:k,ろう|315|43
初:しょ:o,期:き:o|4584
川:かわ:k,開:びら:k,き|4585
一:いっ:os,巻:かん:o|4586
フィルム|4587
見:み:k,つかる|483
上:じょう:o,映:えい:o|4588
企:き:o,画:かく:o|4589
教:きょう:o,員:いん:o|4590
両:りょう:o,派:は:o|4591
長:ちょう:o,老:ろう:o|4592
開:かい:o,始:し:o,時:じ:o,刻:こく:o|4593
伝:つた:k,える|3819
策:さく:o|4594
講:こう:o,じた|4595|2
気:き:o,づかれまい|2343|8.19
算:さん:o,段:だん:o|4596
褌:ふんどし:k,姿:すがた:k|4597
飛:と:k,び,込:こ:k,む|4598
代:か:k,わる,代:が:k,わる|4599
映:うつ:k,し,出:だ:k,されて|4600|8.1
おまえ|4601
闇:やみ:k|4602
母:はは:k,親:おや:k|4603
しがみついて|4604|1
応:おう:o,じる|4605
ばつ|4606
悪:わる:k|233
咳:せき:k,払:ばら:k,い|4607
屋:や:k,台:たい:o|4608
並:なら:k,んだ|2364|2
校:こう:o,正:せい:o,者:しゃ:o|4609
出:しゅっ:os,版:ぱん:or,物:ぶつ:o|4610
誤:あやま:k,り|4611
正:ただ:k,す|3935
生:な:k,業:りわい:j|4612
留:とど:k,まらない|4613|3
誤:ご:o,植:しょく:o|4614
残:のこ:k,れば|2069|7
責:せ:k,められ|4262|9
残:のこ:k,らず|2069|5
取:と:k,り,除:のぞ:k,いた|4615|2
褒:ほ:k,められる|1117|9
割:わり:k|4616
合:あ:k,わぬ|966|5
透:とう:o,明:めい:o,さ|4617
誇:ほこ:k,り|4618
老:ろう:o,作:さっ:os,家:か:o|4619
遺:い:o,作:さく:o|4620
任:まか:k,され|3697|8
一:いっ:os,箇:か:o,所:しょ:o|4621
矛:む:o,盾:じゅん:o|4622
行:い:k,き,当:あ:k,たった|4623|2
冒:ぼう:o,頭:とう:o|4624
死:し:o,んだ|1273|2
終:しゅう:o,章:しょう:o|4625
寝:ね:k,そべって|4626|1
作:さく:o,者:しゃ:o|4627
混:こん:o,濁:だく:o|4628
意:い:o,図:と:o|4629
かなわなかった|1381|3.2
編:へん:o,集:しゅう:o,部:ぶ:o|4630
記:き:o,憶:おく:o,違:ちが:k,い|4631
みなし|4483
一:いっ:os,節:せつ:o|4632
削:さく:o,除:じょ:o|4633
方:ほう:o,向:こう:o|4634
筆:ひつ:o,圧:あつ:o|4635
数:すう:o,行:ぎょう:o|4636
限:かぎ:k,って|1299|1
際:きわ:k,立:だ:k,って|4288|1
見:み:k,過:す:k,ごせなかった|4637|3.2
執:しっ:os,筆:ぴつ:or|4638
連:つ:k,れ,添:そ:k,った|4639|2
亡:な:k,くして|4640|1
願:ねが:k,い|4641
職:しょく:o,業:ぎょう:o,倫:りん:o,理:り:o|4642
照:て:k,らせば|4643|7
疑:ぎ:o,問:もん:o,点:てん:o|4644
記:しる:k,し|3337
委:ゆだ:k,ねる|4141
散:さん:o,々:ざん:or|4645
気:き:o,づかなかった|2343|3.2
刊:かん:o,行:こう:o,後:ご:o|4646
読:どく:o,者:しゃ:o|4647
消:け:k,せ|303|44
届:とど:k,かなかった|324|3.2
影:かげ:k,絵:え:o,師:し:o|4648
仕:し:o,掛:か:k,け|4649
娯:ご:o,楽:らく:o|4650
押:お:k,され|948|8
芝:しば:k,居:い:k|4651
一:いち:o,座:ざ:o|4652
代:だい:o|4653
運:うん:o,命:めい:o|4654
蝋:ろう:o,燭:そく:o|4655
炎:ほのお:k|4656
紡:つむ:k,ぐ|4657
芸:げい:o|4658
時:じ:o,代:だい:o,錯:さく:o,誤:ご:o|4659
甚:はなは:k,だしい|4660
見:み:k,限:かぎ:k,って|4661|1
久:ひさ:k,しかった|2428|2
納:な:o,屋:や:k|4662
積:つ:k,まれた|4663|8.2
月:つき:k,明:あ:k,かり|4664
咎:とが:k,める|4665
一:いち:o,ミリ|4666
動:うご:k,かす|2308
つけない|32|3
世:よ:k|4667
縁:えん:o|4668
ゆかり|4669
電:でん:o,力:りょく:o,会:がい:or,社:しゃ:o|4670
職:しょく:o|4671
得:え:k,た|1370|2
絶:た:k,やさぬ|4672|5
務:つと:k,め|4673
豪:ごう:o,雪:せつ:o|4674
送:そう:o,電:でん:o,線:せん:o|4675
寸:すん:o,断:だん:o|4676
され|24|8
避:ひ:o,難:なん:o,所:しょ:o|4677
復:ふっ:os,旧:きゅう:o|4678
見:み:k,通:とお:k,し|4679
告:つ:k,げられぬ|3166|9.5
怯:おび:k,えた|4680|2
泣:な:k,き,声:ごえ:kr|4681
体:たい:o,育:いく:o,館:かん:o|4682
渡:わた:k,って|4683|1
配:くば:k,られた|1180|8.2
立:た:k,て|1670
手:て:k,近:ぢか:kr|4684
段:だん:o,ボール|4685
爪:つめ:k|4686
狐:きつね:k|4687
ちぎった|4688|2
かしげる|4689
やんで|1718|1
夜:よ:k,明:あ:k,け|4690
落:らく:o,胆:たん:o|4691
完:かん:o,了:りょう:o|4692
報:ほう:o,告:こく:o|4693
値:ね:k,切:ぎ:k,らない|4694|3
蚤:のみ:k,の,市:いち:k|4695
古:ふる:k,道:どう:o,具:ぐ:o|4696
商:あきな:k,う|4697
見:み:k,せつけられて|4698|9.1
百:ひゃく:o,円:えん:o|4699
五:ご:o,十:じゅう:o,円:えん:o|4700
迫:せま:k,る|3909
珈琲:こーひー:j|4701
平:へい:o,然:ぜん:o|4702
飲:の:k,み,干:ほ:k,して|4703|1
日:にち:o,曜:よう:o|4704
老:ろう:o,紳:しん:o,士:し:o|4705
値:ね:k,切:ぎ:k,ろう|4694|43
値:ね:k|4706
安:やす:k|374
ひそめる|4707
買:か:k,い,求:もと:k,める|4708
取:と:k,っ,手:て:k|4709
急:きゅう:o,須:す:o|4710
燭:しょく:o,台:だい:o|4711
売:う:k,り,物:もの:k|4712
ならぬ|53|5
目:め:k,利:き:k,き|4713
装:よそお:k,った|4714|2
冷:ひ:k,やかし|4715
さも|4716
なくば|150|7
変:か:k,わり,者:もの:k|4717
仲:なか:k,間:ま:k,内:うち:k|4718
代:だい:o,金:きん:o|4719
多:おお:k,く|3087
受:う:k,け,取:と:k,った|4104|2
追:お:k,った|4720|2
行:い:k,き,着:つ:k,いた|4721|2
身:み:k,寄:よ:k,り|4722
暮:く:k,らす|2211
施:し:o,設:せつ:o|4723
野:の:k|4724
生:い:k,けられ|4725|9
帽:ぼう:o,子:し:o,掛:か:k,け|4726
使:つか:k,われて|163|8.1
壊:こわ:k,れた|463|2
居:い:k|4727
伝:つた:k,わりません|2398|0.5
返:かえ:k,すべき|540|16
握:にぎ:k,りしめた|4062|2
上:あ:k,げられず|2950|9.5
片:かた:k,隅:すみ:k|4728
募:ぼ:o,集:しゅう:o|4729
値:ね:k,切:ぎ:k,る|4694
絶:た:k,えない|4730|3
尋:たず:k,ねよう|3156|43
標:ひょう:o,本:ほん:o,室:しつ:o|4731
蝶:ちょう:o|4732
博:はく:o,物:ぶつ:o,館:かん:o|4733
百:ひゃく:o,年:ねん:o|4734
採:さい:o,集:しゅう:o|4735
一:いっ:os,頭:とう:o|4736
保:たも:k,って|4312|1
種:しゅ:o|4737
絶:ぜつ:o,滅:めつ:o|4738
現:げん:o,存:そん:o|4739
標:ひょう:o,本:ほん:o|4740
添:そ:k,えられた|3369|9.2
ラベル|4741
採:さい:o,集:しゅう:o,者:しゃ:o|4742
日:ひ:k,付:づけ:k|4743
走:はし:k,り,書:が:k,き|4744
予:よ:o,感:かん:o|4745
網:あみ:k|4746
収:おさ:k,めた|4456|2
学:がく:o,芸:げい:o,員:いん:o|4747
科:か:o,学:がく:o|4748
暴:ぼう:o,挙:きょ:o|4749
憤:いきどお:k,って|4750|1
遺:い:o,族:ぞく:o|4751
寄:き:o,贈:ぞう:o|4752
読:よ:k,み,解:と:k,く|4753
揺:ゆ:k,らいで|4754|1
翌:よく:o,春:はる:k|4755
鉱:こう:o,山:ざん:or|4756
嘆:たん:o,願:がん:o,書:しょ:o|4757
役:やく:o,人:にん:o|4758
証:あかし:k|4759
後:のち:k,の,世:よ:k|4760
手:て:k,渡:わた:k,さねば|4761|5.7
振:ふ:k,り,下:お:k,ろした|4762|2
記:き:o,述:じゅつ:o|4763
滲:にじ:k,み|4764
判:はん:o,読:どく:o|4765
善:ぜん:o,悪:あく:o|4766
物:もの:k,差:さ:o,し|4767
霧:きり:k|4768
頼:たよ:k,りなく|4769
揺:ゆ:k,れる|957
解:かい:o,説:せつ:o|4770
文:ぶん:o|4771
書:か:k,き,直:なお:k,し|1307
閉:へい:o,館:かん:o,後:ご:o|4772
羽:はね:k|4773
返:かえ:k,して|540|1
引:ひ:k,き,継:つ:k,ぎ|4774
町:まち:k,工:こう:o,場:ば:k|4775
営:いとな:k,んで|4776|1
経:けい:o,理:り:o|4777
収:おさ:k,めて|4778|1
手:て:k,順:じゅん:o,書:しょ:o|4779
調:ちょう:o,整:せい:o|4780
至:いた:k,って|4220|1
一:いっ:os,点:てん:o,張:ば:k,り|4781
倒:たお:k,れて|4782|1
説:せっ:os,得:とく:o|4783
重:かさ:k,ね|1595
応:おう:o,じさせた|1435|11.2
昨:さく:o,年:ねん:o|4784
暮:く:k,れ|4785
記:き:o,録:ろく:o,用:よう:o,紙:し:o|4786
暗:あん:o,黙:もく:o|4787
洗:あら:k,いざらい|4788
言:げん:o,語:ご:o,化:か:o|4789
意:い:o,気:き:o|4790
込:こ:k,んで|4791|1
語:かた:k,る|2336
消:しょう:o,息:そく:o|4792
仕:し:o,入:い:k,れ,先:さき:k|4793
肝:かん:o,心:じん:or|4794
話:はな:k,して|4795|1
苛:いら:j,立:だ:k,つ|4796
心:しん:o,外:がい:o|4797
不:ふ:o,況:きょう:o|4798
材:ざい:o,料:りょう:o|4799
回:まわ:k,して|2929|1
引:ひ:k,き,継:つ:k,いだ|4800|2
写:うつ:k,し,取:と:k,れない|4801|3
書:しょ:o,式:しき:o|4802
閉:と:k,じ|2872
訪:たず:k,ね,歩:ある:k,く|4225
出:だ:k,された|241|8.2
冷:さ:k,める|4803
およそ|4804
無:む:o,縁:えん:o|4805
辞:じ:o,した|4806|2
束:たば:k|4807
載:の:k,せた|4808|2
かすか|4809
程:ほど:k,遠:とお:k,い|4810
澄:す:k,ませるべき|3968|10.16
雨:あま:k,宿:やど:k,り|4811
哲:てつ:o,学:がく:o,者:しゃ:o|4812
夕:ゆう:k,立:だち:kr|4813
見:み:k,舞:ま:k,われ|2467|8
山:さん:o,門:もん:o|4814
駆:か:k,け,込:こ:k,んだ|4815|2
先:せん:o,客:きゃく:o|4816
濡:ぬ:k,れる|4817
意:い:o|4818
介:かい:o,さぬ|4819|5
風:ふ:o,情:ぜい:or|4820
雨:あま:k,脚:あし:k|4821
旨:むね:k|4822
連:れん:o,絡:らく:o|4823
終:お:k,えた|1086|2
上:あ:k,がる|4824
論:ろん:o|4825
講:こう:o,じて|4826|1
見:けん:o,解:かい:o|4827
伺:うかが:k,いたい|1131|6
冗:じょう:o,談:だん:o,めかして|152|46.1
存:ぞん:o,外:がい:o|4828
面:おも:k,持:も:k,ち|4829
考:かんが:k,え|2817
申:もう:k,し,上:あ:k,げます|4830|0
さっぱり|4831
呆:あっ:ks,気:け:o|4832
とられる|1263|8
軒:のき:k,先:さき:k|4833
雫:しずく:k|4834
一:ひと:k,つ,二:ふた:k,つ|4835
数:かぞ:k,え|2956
愉:ゆ:o,快:かい:o|4836
見:み:k,切:き:k,り|4837
つけるべき|32|16
悩:なや:k,んで|3231|1
不:ふ:o,意:い:o|4838
突:つ:k,かれた|4839|8.2
言:こと:k,葉:ば:kr,どおり|4840
石:いし:k,畳:だたみ:kr|4841
湯:ゆ:k,気:げ:or|4842
立:た:k,ちのぼった|4843|2
述:の:k,べて|4844|1
出:だ:k,し|241
聞:き:k,き|2700
そびれた|4845|2
気:き:o,づいて|2343|1
濡:ぬ:k,れた|4817|2
石:いし:k,段:だん:o|4846
おぼしき|4847|40
凡:ぼん:o,庸:よう:o|4848
英:えい:o,雄:ゆう:o|4849
祖:そ:o,国:こく:o|4850
救:すく:k,った|3394|2
載:の:k,る|4257
伝:でん:o,記:き:o|4851
記:き:o,念:ねん:o,館:かん:o|4852
膨:ぼう:o,大:だい:o|4853
非:ひ:o,凡:ぼん:o,さ|4854
裏:うら:k,付:づ:k,ける|4855
幼:おさな:k,く|3553
神:しん:o,童:どう:o|4856
呼:よ:k,ばれ|440|8
嵐:あらし:k|4857
泳:およ:k,ぎ|652
切:き:k,り|1205
動:うご:k,かさなかった|2308|3.2
出:で:k,来:き:k|4858
逸:いつ:o,話:わ:o|4859
数:かず:k,々:かず:k|4860
違:い:o,和:わ:o,感:かん:o|4861
抱:いだ:k,き|4862
生:せい:o,家:か:o|4863
運:はこ:k,ぶ|4864
名:な:k,乗:の:k,る|4865
困:こん:o,惑:わく:o|4866
出:だ:k,すべき|241|16
代:だい:o,々:だい:o|4867
言:い:k,い,伝:つた:k,えられて|4868|9.1
決:けっ:os,戦:せん:o|4869
宛:あ:k,てられた|3904|9.2
らしからぬ|f87|5
震:ふる:k,える|3936
逃:に:k,げ,帰:かえ:k,って|4870|1
芋:いも:k|4871
公:おおやけ:k|4872
不:ふ:o,興:きょう:o|4873
頓:とん:o,挫:ざ:o|4874
否:いな:k,めなかった|2417|3.2
恐:きょう:o,怖:ふ:o|4875
知:し:k,らぬ|172|5
前:まえ:k|4876
進:すす:k,んだ|1548|2
できよう|112|43
全:ぜん:o,文:ぶん:o|4877
いささか|4878
脚:きゃく:o,色:しょく:o|4879
加:くわ:k,える|1522
掲:かか:k,げた|4880|2
刊:かん:o,行:こう:o|4881
倍:ばい:o,増:ぞう:o|4882
聞:き:k,き,及:およ:k,んで|4883|1
冠:かん:o,する|4884
ひっそり|4885
売:う:k,られて|2002|8.1
なき|1589
合:がっ:o,唱:しょう:o,団:だん:o|4886
団:だん:o,員:いん:o|4887
楽:がく:o,譜:ふ:o|4888
視:し:o,線:せん:o|4889
交:か:k,わす|3985
手:しゅ:o,話:わ:o|4890
紡:つむ:k,がれ|4657|8
旋:せん:o,律:りつ:o|4891
連:つら:k,なる|4892
立:た:k,ち,現:あらわ:k,れる|4893
音:おん:o,楽:がく:o,評:ひょう:o,論:ろん:o,家:か:o|4894
評:ひょう:o,し,方:かた:k|4895|17
分:わ:k,からず|1535|5
途:と:o,方:ほう:o|4896
暮:く:k,れた|4897|2
音:おん:o,程:てい:o|4898
音:ね:k,色:いろ:k|4899
いかなる|4900
尺:しゃく:o,度:ど:o|4901
測:はか:k,れば|4902|7
第:だい:o,一:いち:o|4903
半:なか:k,ば|4904
差:さ:o,しかかった|4905|2
異:い:o,様:よう:o|4906
感:かん:o,覚:かく:o|4907
襲:おそ:k,われた|4908|8.2
静:せい:o,止:し:o|4909
刹:せつ:o,那:な:o|4910
のむ|4471
休:きゅう:o,符:ふ:o|4911
疑:うたが:k,い|4912
恥:は:k,じた|4913|2
終:しゅう:o,演:えん:o|4914
客:きゃく:o,席:せき:o|4915
無:む:o,数:すう:o|4916
ひらひら|4917
揺:ゆ:k,れ|957
見:み:k,まね|4918
掲:かか:k,げ|4880
手:て:k,首:くび:k|4919
返:かえ:k,しながら|540|12
不:ふ:o,覚:かく:o|4920
こぼして|4921|1
載:の:k,せるべき|4922|16
批:ひ:o,評:ひょう:o|4923
消:け:k,し|4924
掛:か:k,け,合:あ:k,った|4925|2
見:み:k,出:だ:k,し|4926
寄:よ:k,せられた|3805|9.2
押:お:k,された|948|8.2
送:おく:k,り,返:かえ:k,されて|4927|8.1
権:けん:o,利:り:o|4928
過:あやま:k,ち|4929
半:はん:o,永:えい:o,久:きゅう:o|4930
検:けん:o,索:さく:o|4931
特:とっ:os,権:けん:o|4932
なりつつ|53|27
弁:べん:o,護:ご:o,士:し:o|4933
扱:あつか:k,う|4934
求:もと:k,める|3945
きわまり|4935
訴:うった:k,え|4936
若:わか:k,気:げ:or|4937
絶:た:k,たない|3615|3
盾:たて:k|4938
改:かい:o,ざん|4939
断:だん:o,ずる|4153
論:ろん:o,者:しゃ:o|4940
双:そう:o,方:ほう:o|4941
理:り:o|4942
安:あん:o,易:い:o|4943
白:しろ:k,黒:くろ:k|4944
不:ふ:o,正:せい:o|4945
告:こく:o,発:はつ:o|4946
追:お:k,われた|4720|8.2
裏:うら:k,切:ぎ:k,り,者:もの:k|4947
罵:ののし:k,る|4948
打:う:k,ち,込:こ:k,む|4949
てっきり|4950
書:か:k,き,加:くわ:k,える|3988
消:け:k,して|1712|1
悩:なや:k,む|3231
独:ひと:k,りぼっち|4951
法:ほう:o|4952
請:せい:o,求:きゅう:o|4953
想:そう:o,定:てい:o|4954
判:はん:o,例:れい:o|4955
埋:うず:k,もれて|4956|1
幾:いく:k|4957
過:す:k,ごした|1386|2
及:およ:k,ぶ|1777
交:こう:o,渉:しょう:o|4958
短:みじか:k,い|2299
追:つい:o,記:き:o|4959
載:の:k,せられる|4808|9
運:はこ:k,び|4960
ご,相:そう:o,談:だん:o|4961
方:かた:k|4962
下:か:o,記:き:o|4963
できず|112|5
削:けず:k,る|1713
彫:ちょう:o,刻:こく:o,家:か:o|4964
滅:ほろ:k,び|4965
歩:あゆ:k,み|4966
祝:しゅく:o,宴:えん:o|4967
華:はな:k|4968
据:す:k,えられた|4121|9.2
乾:かん:o,杯:ぱい:or|4969
音:おん:o,頭:ど:or|4970
失:うしな:k,いかけて|4971|1
残:のこ:k,らぬ|2069|5
心:しん:o,血:けつ:o|4972
注:そそ:k,ぐ|4317
酔:すい:o,狂:きょう:o|4973
程:ほど:k|4974
親:しん:o,族:ぞく:o|4975
呆:あき:k,れられて|4976|9.1
零:れい:o,下:か:o|4977
鑿:のみ:k|4978
研:と:k,ぐ|4979
溶:と:k,ける|4068
捉:とら:k,えて|4980|1
駆:か:k,け,出:だ:k,し|4981
長:なが:k,持:も:k,ち|4982
腐:ふ:o,心:しん:o|4983
病:びょう:o,床:しょう:o|4984
彫:ほ:k,って|4985|1
枕:まくら:k,元:もと:k|4986
日:ひ:k,差:ざ:or,し|4987
花:はな:k,びら|4988
縁:ふち:k|4989
落:お:k,として|939|1
一:いっ:os,滴:てき:o,一:いっ:os,滴:てき:o|4990
いとおしむ|4991
見:み:k,つめ|3324
散:ち:k,る|4992
散:ち:k,って|4992|1
消:き:k,えゆく|4993
悟:さと:k,った|4994|2
溶:と:k,け|4068
順:じゅん:o|4995
崩:くず:k,れる|3855
思:おも:k,い,描:えが:k,いて|4996|1
入:い:k,れない|823|3
宴:えん:o|4997
果:は:k,てた|4998|2
盆:ぼん:o|4999
根:ね:k,元:もと:k|5000
惜:お:k,しげ|2493|37
咲:さ:k,かせる|628|10
辺:へん:o,境:きょう:o|5001
図:と:o,書:しょ:o,係:がかり:k|5002
南:なん:o,極:きょく:o|5003
観:かん:o,測:そく:o,隊:たい:o|5004
同:どう:o,行:こう:o|5005
正:せい:o,式:しき:o|5006
肩:かた:k,書:がき:k|5007
設:せつ:o,営:えい:o|5008
兼:けん:o|5009
越:えっ:os,冬:とう:o|5010
三:さん:o,冊:さつ:o|5011
百:ひゃく:o,冊:さつ:o|5012
満:み:k,たない|4028|3
蔵:ぞう:o,書:しょ:o|5013
昇:のぼ:k,らぬ|5014|5
活:かつ:o,字:じ:o|5015
飢:う:k,えた|5016|2
隊:たい:o,員:いん:o|5017
奪:うば:k,い,合:あ:k,う|5018
頁:ぺーじ:j|5019
繰:く:k,った|5020|2
集:しゅう:o,中:ちゅう:o|5021
冒:ぼう:o,険:けん:o,小:しょう:o,説:せつ:o|5022
専:せん:o,門:もん:o,書:しょ:o|5023
千:せん:o,切:ぎ:k,り|5024
青:あお:k,じそ|5025
直:ちょく:o,前:ぜん:o|5026
散:ち:k,らす|5027
暗:あん:o,唱:しょう:o|5028
新:しん:o,鮮:せん:o|5029
望:のぞ:k,むべく|5030|16
文:ぶん:o,章:しょう:o|5031
詩:し:o|5032
勝:まさ:k,る|5033
帯:お:k,びて|5034|1
極:きょく:o,夜:や:o|5035
些:さ:o,細:さい:o|5036
口:こう:o,論:ろん:o|5037
隊:たい:o|5038
険:けん:o,悪:あく:o|5039
時:じ:o,期:き:o|5040
権:けん:o,限:げん:o|5041
交:こう:o,代:たい:o|5042
朗:ろう:o,読:どく:o|5043
渋:しぶ:k,々:しぶ:k|5044
面:めん:o,々:めん:o|5045
隊:たい:o,長:ちょう:o|5046
大:おお:k,真面目:まじめ:j|5047
茶:ちゃ:o,碗:わん:o,蒸:む:k,し|5048
吹:ふ:k,き,出:だ:k,した|5049|2
間:かん:o,断:だん:o|5050
食:しょく:o,堂:どう:o|5051
温:あたた:k,か|5052
署:しょ:o,名:めい:o|5053
刻:きざ:k,みながら|4440|12
懐:なつ:k,かしく|5054
思:おも:k,い,起:お:k,こす|5055
正:せい:o,誤:ご:o,表:ひょう:o|5056
半:はん:o,生:せい:o|5057
まとめ|4561
親:しん:o,類:るい:o,縁:えん:o,者:じゃ:or|5058
明:あ:k,け,暮:く:k,れた|5059|2
自:じ:o,伝:でん:o|5060
せいぜい|5061
自:じ:o,慢:まん:o,話:ばなし:kr|5062
羅:ら:o,列:れつ:o|5063
高:たか:k|5064
くくって|5065|1
筋:すじ:k,立:だ:k,て|5066
聞:き:k,かされた|5067|8.2
最:さい:o,終:しゅう:o|5068
挟:はさ:k,み,込:こ:k,まれた|5069|8.2
釘:くぎ:k,付:づ:k,け|5070
交:ま:k,じって|5071|1
似:に:k,つかわしく|5072
文:もん:o,言:ごん:o|5073
四:よん:k,十:じゅう:o,二:に:o,頁:ぺーじ:j|5074
誤:ご:o|5075
意:い:o,志:し:o|5076
正:せい:o|5077
追:お:k,い,出:だ:k,した|5078|2
七:なな:k,十:じゅう:o,八:はち:o,頁:ぺーじ:j|5079
面:めん:o|5080
詫:わ:k,びる|5081
人:にん:o,間:げん:or,なり|5082
精:せい:o,一:いっ:os,杯:ぱい:or|5083
疎:そ:o,遠:えん:o|5084
帳:ちょう:o,消:け:k,し|5085
破:やぶ:k,り,捨:す:k,てる|5086
幾:いく:k,日:にち:o|5087
悩:なや:k,み|3231
送:おく:k,り,返:かえ:k,した|4927|2
また|5088
意:い:o,地:じ:o|5089
張:は:k,って|5090|1
数:すう:o,日:じつ:o,後:ご:o|5091
ぎこちない|5092
伊:い:o,能:のう:o|5093
忠敬:ただたか:j|5094
足:そく:o,跡:せき:o|5095
旧:きゅう:o,家:か:o|5096
蔵:くら:k|5097
未:み:o,完:かん:o|5098
海:かい:o,岸:がん:o,線:せん:o|5099
精:せい:o,緻:ち:o|5100
きわめて|5101|1
内:ない:o,陸:りく:o|5102
一:いっ:os,角:かく:o|5103
不:ふ:o,自:し:o,然:ぜん:o|5104
白:しろ:k,く|1934
形:けい:o,跡:せき:o|5105
傷:いた:k,み|5106
見:み:k,受:う:k,けられない|4296|9.3
当:とう:o,主:しゅ:o|5107
先:せん:o,祖:ぞ:or|5108
心:しん:o,酔:すい:o|5109
独:どく:o,力:りょく:o|5110
郷:きょう:o,里:り:o|5111
測:はか:k,り|4902
農:のう:o,夫:ふ:o|5112
田:た:k,畑:はた:k|5113
耕:たがや:k,す|5114
縄:なわ:k|5115
杭:くい:k|5116
覚:おぼえ:k,書:がき:k|5117
まつわる|5118
見:み:k,いだされた|5119|8.2
かの|5120
測:はか:k,る|4902
忍:しの:k,びず|5121|5
子:こ:k,ら|5122
隠:かく:k,れ,場:ば:k|5123
なれば|f90|7
記:しる:k,せば|3337|7
訪:おとず:k,れ|3629
通:とお:k,り|5124
正:せい:o,確:かく:o,さ|5125
捧:ささ:k,げた|5126|2
人:にん:o,間:げん:or|5127
記:しる:k,さぬ|3337|5
衛:えい:o,星:せい:o|5128
あらゆる|5129
写:うつ:k,し,出:だ:k,す|5130
論:ろん:o,文:ぶん:o|5131
所:しょ:o,在:ざい:o|5132
ついに|5133
書:か:k,き,記:しる:k,す|5134
査:さ:o,読:どく:o,者:しゃ:o|5135
画:が:o,竜:りょう:o,点:てん:o,睛:せい:o|5136
欠:か:k,く|5137
修:しゅう:o,正:せい:o|5138
応:おう:o,じかねる|1435|32`,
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
2w2
2t7 29 2w3
52 2l 2t7 7
2t7 29 2n 2l 2w3 7
2w3 2l 2w4 29 2t7 7
52 2l 2w3 29 2w5 7
2w6 hh 2l 2w4 29 2w7 7
13u c9 2tj
52 2l 13u 29 2tj 7 8
2w8 hw 29 2tj 7 8
40 2w9
h7 29 2tj 7 8
3z hh 2l h7 29 2tj 7
gf 2wa
2w4 2l 2wb 7
qe 1n 30 7 8
3z 2w4 1n 30 7
p7 29 vw
52 2l 2w4 29 p7 7
52 2l hl 7
52 2l hj 7
2w6 qn 29 2wc 7
ow 29 9g
hh 2l 2wd 7
53 2l 9g 7
9g 2l ow 29 7
2wd 2l 2w4 29 7
3n 2t7
3n 7 8
3n l5 l6 7
2t7 7 8
2t7 l5 l6 7
53 2l 23t 2we 7
2w4 29 3c
52 2l 3c 29 f8 7
52 2l ow 7
52 2l 12z 7
52 2l 3f 7
2wf 52 2l 13u 7 8
2w4 7 189 29 2w4 7
102 29 2n
2w4 2l 2u 7
2wg hw 2l 2wh 7
2wi hw 2l 2wj 7
h7 2l 23v 7
do 2l 5z 29 102 7
2wk
52 2wk 7
2m 7 8
8r 29 2wl 7
2n 3g 4z hl
6d hl 2l 13u 29 hl 7 8
2n 3g 4z 7
2w8 hw 29 hl l5 l6 7
2wb hw 29 hl l5 l6 7
2w6 52 2l h3 29 hl 7
ou sh
52 2l sh 7
sh 2l ou 7
6d sh 2l cg 7
91 2wm 2wn 7
cg sh 2l bc 7
ch p7
3f 29 p7 2l ch 7
2w4 29 p7 2l cg 7
3f 29 p7 2l p8 7
2w4 29 p7 2l 2wo 7
2w4 29 p7 2l 1e5 7
2wp kq
82 2l 2wp 7
xf 2l 2wq 7
2wr 1n 2wq 7
91 2wr 2l c7 7
xf 2l 2ws 7
10i 2wt
6d 2wt 2l 10i 7
2wu 29 2wt 7
ck 2l x7 7
xe 2l ch 7
91 2w4 2l 6d 2wt 3g 5f 7
2wv 32 2ww
1ag 1a 3n 3g 2wx 3e
2wy 2l 24h 3n 7
2wz 2l 23t 3n 7
82 2l k3 7
4m 2wy 1n 2wz 1n 24k 3n 7
2x0
6d 2x0 2l 2wp 7
2wm 2wp 7
be 2x1
4m 2x0 2l 2x2 7
2x3 ff 9r
6d 9r 2l 2x3 7
9r 2l 118 7
2x4 2l ch 7
2wm 4r 9r 7
2w6 qn 3g 2t
4k 2x3 l5 l6 7
c7 c8
6d 23u cd 2l c5 7 8
2x5 7
6d 23t cd 2l 2x6 7
c8 7 x 52 13 1j
or 2x7
6d 2t7 2l 2wm cg 7
24b 2l 23u 7
2rl 2l 2x8 7
91 2x7 2l 2wm or 7
116 7 x
2x9 xw
52 2l xw 7
4r 2xa 7 x
2x9 7 8
40 2xb 4z 7
2w6 2wm 2x9 7 xf 13 1j
2xc 2l 2v
2xc 3g j
2xd 29 1af 1a j
p7 29 vw 1a j
2v 1a 5l 8
2wu 2xe 29 1af 1a 5l 2d
2xf 29 vw 29 2t7
ch 2xf 3g 5l
2xf 29 vw 1a 2xg 3g 5l 8
hl 3g 5l 8
40 2t7 3g 3e
2xf 29 1af 1a 1n 2t7 3g 3e
d4 29 dl
d4 29 dl 1a wz 3g 5l
wz 1a q7 3g 5l
q7 29 t4 1a 2xh 3g 5l
2xh 29 1af 1a 2xi 3g 3e
2xi 29 19i 1a cg 3n 3g 3e
20 as 2l 2v 7 8
zv 7
2xj 29 19i 7
2w6 do 2l as l5 l6 7
19i 29 a1 7
2xk 29 vw
2xk 29 vw 1a 2xl 3g 5l
2xm 1n 5l
11r 3g 5l 8
11r 2l j
91 qn 29 2cn 1a 2xn 3g 5l
oy 29 1ce
2w4 29 oy 1a 1ce 3g 5l
1ce 2l 2xo 29 2xp 1a 5l
2wm cg 1ce 7
hl 2l 12l 5l
9f 29 2xa 1n t
2x4 29 k0
2x4 29 k0 1a li 3g 5l
li 29 1af 1a zn 3g 5l
1e5 1a 1e4 3g 3e
2wm fl 7
2w6 2x4 1a ch 2xq 3g 3e
2xr
a1 29 dl 1a 12z 3g 3e
2xr 2l 2v 7 8
eh 29 vw 1a 1n j
12z 29 2xs 29 vw 1a 5l
cg 2xt
do 1a 2xu 3g 3e
2xv 2l 2v 7 8
2xv 2l 2xd 29 1af 1a 3e
2xw 2l 25b 29 t4 1a 3e
do 2l 100 29 9r 7
r6 2wc 7
km 29 9k
2xi 29 9k 2l km 29 d7 1a 5l
9k 29 dl 1a 10i 2xx 3g 5l
2xx 29 vw 1a xf 2l j
zh 3g 12l 5l
2xx 2l 4m 2xi 29 2xy 7
2t3 3g 5f
2w4 2l 2xz 3g 5f 7
sh 3g 5f 7
11n 1n 5f 7
91 2t3 3g ki 5f 7
100 1n 2t3 3g ki 5f 7 14q 7
3n 3g 4r 7 8
3n 32 2t7 32 2p 3g 5f 7 8
1r5 2l 2t7 3g 5f 7
ow 2l ra 3g 5f 7
ow 29 5f ff ra 2l 2y0 7
9g 32 rs
9g 3g 5f 7 8
40 np 5f l5 l6 7
rs 2l h 7 8
rs 2l 7x 7
2wf rs 13 2i
5f ff ck
2w4 29 5f ff ck 2l s1 7
2w4 29 2w7 2l 23u 7
2w4 29 2tj 1n 23u 7
2wa 29 5f ff ck 2l 2y1 7
2wa 2l 6v 11n 13 c2
m2 3g 5f
2w4 2l m2 3g 5f 7
m2 2l 2x3 7
11v 2l 6a c2
2t7 1n m2 3g 5f 7
2t7 2l 6v 3g m2 7
2y2
qn 2l 2y2 3g 5f l5 l6 7
2y3 2l 2y4 7
2y5 1n 2y4 7
91 6d 11r 2l 5f 7
2ak 2l 2y3 29 11r 7
k3 29 xe
r6 k3 3g 5f l5 l6 7
91 2w4 2l k3 3g 5f 7
k3 29 xe 2l 2y6 7
1g2 29 kq 2l hl 13 6g
2x2 2wd 1n ws
ad
3f 2l ad 3g 7x 7
6v 11y 13 2y7
np 6o l5 l6 7
91 2wm 6s 7
19i 29 3n 1n 2y8
59 5a 3g 5f
59 5a 3g 5f 7 8
2y6 5a 3g 5f 7
2y9 5a 1n 5f 7
9o 3g 6o ff 5a 2l h 7 8
2ya 29 cd
ou cd 3g 5l
23u cd 1n 5l
2p 3g 5f 7 8
2w4 2l 2yb 5f 7
91 166 2l np j
2wf ou cd 13 1j
2w4 29 11c
8k r9 1a 2yc
2yd 13 2ye
138 a1 13 267 4r jy 7
ow 29 11c
ow 2l 2yf 1a 2yc
k0 2l 4j 24e 7
ow 2l 9g 13 ws
12r 13 6g
3h 29 2x3 ff 5y 3g 5f 7
e7 c hl 13 la
6v e7 1a 2yg
e7 c hl 13 6g
2wm 2yh hl 7
2w4 29 2yi 2l 1g9 7
2w6 do 2l km 7
sa 29 ad
sa 2yj 13 t
ad 13 2yk
2yl 1a aa
287 13 23x
2ym 1a 2yn 4 5
2t7 29 2yo
2t7 2l 11v 13 c2
13c 2yp
2yq 13 c2
sa 25n
2w4 2l 2yr
m0 29 2ys
m0 1a 2ys 13 t
2x4 13 267
10i hl 13 2yt
91 6d hl 2l 2yh 7
2w4 2l 8y hl 13 6g
12z 29 gg
12z 2l 6v 2xi 1a gg 13 t
jy 29 167 13 t
2yu 29 167 1n t
9 9 2d
2x8 gg 7 91 na 7
11o o6
2w4 2l ln 11o 1a 93
2xm 32 9f 13 134
2yv 2l 27w
91 2yv 2l c8 7
2yv 13 si 134
wz 29 11c
8k wz 13 23y
b2 2wu 1a 23p
2wu 1n 0 32 6h
2n 2l nl 91 2wa 7
100 29 2yw
100 2l 2yx 7
6v 2yw 13 t
zh 1a xf 13 2yy
3n 1a 2yu 13 28r
138 2w4 29 2yz 13 c2
km 1a 93
82 2l km 1a 93
dw c 93
2wa 1n mi
d4 c 2z0 13 134
2w6 km 3g qp
11m r8
qn 2l 11m 1a 93
2w7 13 2z1
2z2 13 2z3
p7 2l 2z4 1a 5l
2xi 29 9k r8
m2 1a 2xi 29 9k 1a 93
e7 c 8y 2z5
zh 13 134
2xi 2l 11r 13 rg
2w4 2l 11v 13 lx
h3 1a 93
hl 13 2z6 2z7
1ag 1a 8j
2xd 29 1af 1a 8q 29 hl 3g 2z8 5l
82 2q 6v 6g
sa 29 d8
sa d8 1a 93
pc 29 vw 2l pg 7
2x2 2z9 13 134
6a dq 8j
li 29 1af 29 pc
2za 2l li 1a 2zb
2zc 23y
iw 3g 2zd 7
li 29 1af 1a cg pc 3g 5l
do 29 2ze 2l 2zf c ki bc 7
82 3f 3g 2zf 1a 8j
2za 2l e8 1a 93
5a 3g 12l 3e
3f 2l 2v 7 8
2w6 ch 2z2 29 5a 3g 2xs 13 2zg 2g 3f 7
eg
2w4 2l eg c 9j 1a 93
1km 29 19i 13 25n
kh 2l zh 3g fl 7
kl 2l jz 7
kp 2l e7 c 93
kx 1a ao
m0 kx 1a ug 8
4r 7 x ao
2xg 13 23w 8
2zh kx 2l h 7 8
2wf m2 1a we 1a ao
dc 7 8 df 7 8
su 1a 93
du 13 23w
dc 1a 93 df 1a 93
53 y d4 29 dl 7
20 su 2l 2v 7 8
2zi a1
a1 3g ey
2zj ey
67 68 2zj ey
a1 1a cg 2zk 3g 5l 2zl
2zm 2zn
hj 3g 4z
2n 13 23x
91 hj 3g j
19i 29 5a 1a 2yk
20 hj 3g 5l 8
3z 2i 2y6 5a 7
24h 11r
11r 13 rg
2xm 32 2zo 13 ru
tg 2x1
2w6 11r 3g 24h 7
2zp 67 68 rg
63 29 aw
6d aw 2l 5z 7
6e 3g 2zq
20 j
2wf f8 13 23w 178 13 1j
2zr 9x
9x 3g 2zs
9r 2l 24e 7
2w4 2l 2zt 29 2zu 13 5c
19i 29 9k 1n 24e 7 oy 1n 24e 7
91 2zv 3g 2wm fl 7
cg 2w7
6d 2w7 2l 116 7
91 2zw cg 7
ch c9 2l 5l 8
3z 3w 7
2zx 7 52 13 134
26r 1e4
2w4 29 1e4 2l 14d
6v 2 32 6h
1e4 2l 2xg 1n 2zy
82 2w4 2l q 32 181
1e4 3g 2zz 32 181
166 3g 1g5
9f 13 2ya 134
300 7
301 29 vw 1a 302 5l
166 3g 303
304 1j 305 7 2f9 2l 100 1a 28o
306
2w4 2l 307
xf 3g 2zh 7
2wa 2l 2w4 29 2xs 13 308
iw 13 309
2w6 2wa 29 2xs 3g j 2w4 2l 3h c 25k 2g
5z 29 i5
5z c i5 13 23x
30a 7
2 9 7 8
da 29 30b 3g 30c
2x8 i5 1n 4r i5 7 30d
30e 29 md
82 30e 1a 2wa 1a 23p
4m 30f 7
30g 1a 9k 13 fp
30e 7 2wa 3g 13z
2w6 md 2l 2zp 29 30e 7
30h 1a 30i 3g 20m 5l
2w4 2l 2ya c2
3f 2l si c2
4m 5k 5l 8
304 7 3n 3g ch 2cn 13 2f 2g
36 2l 37
22y 22n 7
2w4 1n 30j 7
85 7 8
22y 22m 7 2w4 3g 2yo 24w 7 x
30k
2wa 29 30k 13 23x
30l 20f 20h 20h
20 67 68 2j t
2wa 2l 6a 6h
13c 2wa 2l 30m 2w4 3g gg t
2x6 29 aj
2w4 2l 2x6 k7 2g
sh 2l b6 30n 7
2ya 134 302 7
zh 2l 30o 7
sh 32 zh 13 134 301 2l 1e5 7
f6
84 2l 5z 29 102 3g 5l
ux 2l 30p 13 t
g4 2l 2wa 32 2yu 13 c2
m0 2l 2xg 1n hn
m0 3g ki 30q 7 2t7 3g 3e t0
11c 29 dw
dw 2l wa 2ks 1a mi
4m wa dr 7
2w4 2l 25n
wa 30r 1a d4 1a 3e
82 2l m2 7 dw 2l 30s 7
30t 29 ra
1ag 1a ra 3g 30t 3e
1en 20n 3z 30t 7
82 29 11c xf 3g 2f2 7
30u 2wx 7
2t7 3g 30v 29 1l7 c xf 13 j5 2g 30w 29 ra 2l 30x 29 2xp 1a 30y
2xi 2l 30z
2xi 30z 7 8
2xi 2l 30m 310 2d
12z 2l 311 7
12z 1n 30m 2w4 2l 312 2d
2w4 2l 313 7 314 2l 30a 7
kp 29 1gt
315 1a u1 1a 93
fo c 2zc 7
316 317
zn 29 vw c 2u4 1a aa
82 2l 1hl 7 8b 318 7
8f 29 k3
2w4 2l 2tj 13 k7 au 1e
o0 5a 3g 2tj 13 131
82 2l 4r jy 7
2w4 2l 2tj 13 21l k7 dq 2g 13u 4f 29 jc 1a
dw c 319
8f dw c 319
2wm 31a vm
2w4 29 d4 2l 10b
91 2x4 29 k0 1a km 3g 5e
2wm fl 1e
1c8 29 2y0
8q 1c8 2y0 13 9e
31b 1a 2xm 29 2y0 13 9e
da 1a 31c 13 9e
31d 29 b3 1n 9e hh 2l 31e 1e
31f 31g
31g 13 304 a6
d4 c 31h j 1e
wz c 31i j 1e
cg q7 29 1af 1a 31g 3g 5e
q7 3g 2xs 13 2zg vm
2wa 29 pq
8f 2l 2w4 29 36 1e
2wa 3g hl 13 131
2w4 2l lg hl 13 4k k7 2g
91 2zy 1e
hl 29 vw 1a 2wa 29 130 3g 5e
ch xe
8f 29 sa ch xe 3g u
2w4 2l 31j
31k 1a 8s
31l 3g 1fj vm
2t7 2l 2w4 l5 l6 7 32 5u 97 13 2f vm
31m 29 kq
8f 2l 6d 11m 29 31m 29 kq 1e
r6 c f8 13 31n
h7 2l 60 31o
2w4 2l 31p 1e
1ag 1a yr 12l 31o
zn 29 11c
11c oy 3g 31q 7
zn 1e
11m 2l 8h 1e
2w4 32 qn 2l 31r 13 12t
31s 31r 2l n0 1w 91 4j 31t vm
ow 29 xw
8f ow 3g xw 13 12t
ow 2l 9o 13 np hn
31k 2l 14q 1e
91 xw 2l 2wm bd 7
ow 2l 31u 7 qt 82 1n xw 7
10i 130
2wu 29 hl 29 vw 1a 130 3g 5e
2xi 29 130 1e
2zp d4 c 31v 2g
2wu 2l d4 1a 8s
31w 8w 29 xm 7
2x4 13 a0 1z
6d 9r 2l jz 7
2w4 2l 2x4 13 31x
2wq k9 3g no
20 2x4 13 31y 1z
pc 29 5a 3g 5z c vy
2wm 31z 7
20 6a 6b 1z
pc 29 5a 2l 6a 181 2we 320
321 3z 2j t
f8 13 322 1z
2x 323 29 dl 1a 3m 29 5a 3g 3e
3z 4r 7 2d 1en 20n
2w4 2l f8 13 ij
2w4 29 324 29 f8 1e 67 68 325
do 1a 326 1n 4r 7 8
dw c 2w4 2l 326 2g
2xi 3g 2t
2i 326 1z
1m 91 da 29 d4 o6 327
2xi 2l 2w4 1a 2th 13 131
2x3 16 2f 1z
h3 c 2wa 32 243
2za 2l 21b 1a 6c 243
2y9 5q 13 1vy 2wa 2l ch mz c 328
xf 13 1j
10c 1a cg 329 3g 3e
32a 1j
pc 29 5a 2l xf 13 k7 ku
329 2l xf 13 zh 1a 1co
zh 3g xf 13 1j 32 181
12z 29 ak 2l 2wm p8 7
1r5 2l ch 2we 13 32b
2w4 2l cg 2we 13 32b
qn 2l 12z 29 2xs 13 32b
163 7 gf 30 3g 3h o6 3e
gf 30 29 2z0 2l ch 7
52 bc 7 2d bs 1z
2zp 1n bx 1a c2
f8 29 4z pc
6d pc 29 aw 1a 2l f8 3g j
82 2l ra 7
2wf hh 13 1j
2wm bd 7 32c
y 1t 1z
82 2l ty 29 31m 29 kq 7
32d 29 2xi 3g 32e 13 131
3z y mi
e7 29 2x4 2q 2a0 2xs 13 32f
1g2 29 kq 29 we
8f d4 29 d7 c k3 3g 32f
2w4 2l 2tj 3g 32g bj cg we 1a no
pc 29 vw 1a 2l 2wu 3g 3h 30y
2wu 2l 9z 29 d7 c 10i hl 13 12s vm
2w4 2l b7 32h 13 27i k3 29 xe 13 31h
32i k3 3g 32j
91 2w4 2l 67 12b 32h 13 2hy
19i 29 5a
2i4 19i 29 9r 1a gf 5a 3g 2t
32k l0 29 xe 3g 2jv
31b 2l 107 32 2iu
91 ks lg ad 3g 5f 16 1w
8f 29 sa 2l 2wm he 1e
2w4 2l 2a1 1em 1e
82 a1 29 dl c 1zw bj y 11z 1z 32 181
12z 29 36
2zp 2l 12z 29 36 7
2w4 2l 11r 13 32l 7 eo 1yp 3g 30c
ig c 1yp 13 lf
13c 11o c bk 32 2t3 13 p0
sa 12z 3g 170 2q he 16 12t
11r 2l 60 n0 1w eo 4r 32m 3g u
11c 12z 2l sa 29 31k 2l 2wm 4r 32m qy 2d 32 328
1c8 29 32n
82 2q 2xo c 32n 13 t
11c 2yf 1a 26v 9v
32o 2l ch mz c 32p 2f 1z 32 181
2w4 2l 32q bj mz 3g 32r 7
31b 29 32s 2l cg 32t 1e
32t 2l ch mz c 0 1 32 181
2w4 1n ch mz c 32p u
d4 29 2t7
2w4 29 d4 1a 2l 2t7 3g 3e
2n 2l 32u 7
8k 2xh 29 1af 1a ee 5a 13 ac 2g
vh 1a nw 5a 2l r6 60 32v
8q 32u 3g 13z 1e
r6 2xh 13 ac 7d u
82 32u 2l 32w ku cg 2t7 13 21y 32x
2zf 29 gg
5z c gg 13 lc c9 2l 6q 7
82 10c 1a gg 13 u
32y 5q 13 21b 1a 6c 32z 1bd u
2zp 29 r9 1a 3m c 2j t
pc 29 5a 2l 20 2zp 2l 8h 7 32 181
lg hf 2l 21b 1a 6c 330 1e
2w4 2l 60 331 2wf 2jm 32 181 5t
332
22x 29 31b 2wa 32 wz c 332 13 u
r6 c xv 11t b4 13 k7 333
kj 29 t4 1a ee 32e 13 9e
k9 3g 334 ni zh 3g zn 29 17v 16 h2
2w4 29 2wd 29 vw 1a 1n zh 3g 304 no
2wa 2l 4r 5q 3g uf 2d 32 181
2w4 2l lg 2wd 13 6a j3
1bt
8f dw 29 vw 1a p7 13 gx
p7 29 vw 1a 2l gw 32 na ff 130 3g 5e
d4 29 5a 1a 24h p7 7 32 181
d4 29 5a 2l s7 13 dv 179
dt 1a 2l 24h p7 3g 20r 1n 5e
2w4 29 p7 1a 2l ou 335 3g gu 2g
ds 1a 336 12z 3g 1a3 335 7
337
30j 1a oy c 338 3g 5e
2w4 2l 3r 339 13 33a
1si c9 3g gz bj 6a 33b
33c 13 bs 33d 1n ij
sa 33e 1a 33f 3g 33g
1e5 3g 110 fs r6 3g 33h 32 181
33f 3g zc 11 1n 4j 1e5 13 ac vm
1r5 29 9r
1r5 29 9r 1a 2l bm 2l mn
a1 1a z5 oi 32 6c 16o
1r5 2l 6v 9r c 2xg 13 2f ca c9 kg 8
1on kq a1 3g 60 cz vm
2w4 2l vw 13 ac gq
1r5 2l cg 33i o6 33j 13 33k vm
kp 2w4 29 36 1a lg 33j 13 pr
h3 29 ec
2w4 2l ln m0 1a h3 c 62 t
12p 9z 29 1uo 29 ec 1a 33l
dl 29 ec 1a 2l 12p b2 2vy 29 5a 3g 3e
2za 2l 27l 5q 3g j
82 2w4 2l wg 13 gx
7o ca ni lg 5a 3g wg 13 2f9 1a 1ak 131
10 2l 2w4 3g 2yv 13 2f9 28o
gf a7
8q c7 a7 13 p0
2wm fl ff a7 ff bj k0 c 33m 7
6v 9r 29 vw c 33n 33o 13 23w
2wa 2l a7 2l 1si jc 29 b3 9i 2d 32 181
82 lg a7 c km 89 33b
a7 2l 33p c 33q gq
91 4m 29 ah 3g 5f 7
11v 29 xe
2w4 2l 11c 31k 29 xe c 13l
33r 12z 3g rm 13 1ak 2g
33s ow 3g bk 13 33t 2g
pk 29 kh 2q 2w4 2l 2x c 3h c 2w 2g
11c 29 9r 2l 2wm he 7
qt y5 c 33u 13 33v 158
33r 4r 11c 29 xe 7
2af 13 33w
o0 oy o6 d5 1a 33x
jo c su 1a 8u 7 32 181
33y hw 2l du 13 dv 179
d9 n 33z 29 db 13 dc 1a dd 1z
2w4 2l 33z 29 db 13 dc 1a 340
dt 1a 2l su c 2l 2gs 4c 42 ff 341 3g 5e
ib 1a 2yq 13 nx 5q 1a u
3n 29 an
1ag 29 3n 2l an 3g 7x 7
342 32 nh cb o6 a1 29 dl 1a 25n
qt 3c 2l an 32 2zy
53 1a nw 32 6h
91 8q 2q 3n 2l 53 1n 343
4m 2za 2l 63 c 344 32 69 2g
ge 3n 2l 63 3g 6o 16 ok kg
cg pc 29 bk
9k 29 d7 1a 2xi 29 cg pc 3g 5l
bk 2l 11o 10t 60 c7 7
91 2xi 2l 12p 304 1gj 16p 345
346 2l vc kg 32 6h
8q 2xi 2l iq c pc 13 26c
2w4 2l bk 29 347 13 17c k7 333
2xi 2l 304 p2 x 32 328
gy 29 dl 29 kq
2zp 2l na ff gy 3g 5l
2w4 2l 348 89 62 lc u2 1e
91 xa 29 1af 3g 2wm 349 7
25r xa 13 34a
da 1a 25a 1n 34a
34b 1a fs 9r 2l 2wm 118 16 1w
gy 29 62 2l 4j 2if au
2ya 29 k6
ow 2l 12p k6 13 21l k7 2g
21k 2l y5 29 21k 2l 54 4f 29 32 6h
2w4 2l 60 xd 9i 32 17t vm
82 d4 c 18a 16 k3 3g 34c
ow 2l o0 30 1a k6 13 34d
2d3 1n 4r 2d da 29 5a 1a hk x
lg k6 2l 4m 2v 13 dq ca kg 8
34e
8q 2q 34e 1a 1o1 2g
8f 2l 34f 13 12t
h7 29 34f 2l b2 34g o6 2wm 118 1e
2w4 29 34f 2l 34h 34i u
20 25y o6 32 181
h7 2l 2w4 29 34f 13 bs 1fp 2l b2 7 2d 32 181
z9 1a 34f 29 34j 13 12l p0
sa 29 gg
sa 34k 1a 2ky 2q gg 3g 5e
ab 3g 2zr nv 32 181
2w4 2l gg c w7 u
ou 154 13 34l 1z da 1a 23u 154 7
2ky 2l 2w6 1l9 1m 32 181
13c 8y 243
2ky 29 ab 2l 1p 1a f2 wn c9 kg 8
kp 29 34m
kp 29 sa 9j 3g 14w k0 1a 13d
2wm 34n 2xs 3g 34o 7
d5 29 1uo 1a pg 34m 3g 5e
b7 34p 2x0 13 p0
ds 1a 34q 60 29 164 34r c k7 vm
34m 2l 1m 1o 32 181
lg kq ki 2y6 mz 1e
op 3g c7 q7
34s 29 zg 1a ch q7 3g 5e
2w4 3g 34t 29 kw q7 2l 2wm 15t 34u
34v q7 29 dl c f8 13 34w
8f 34x 1a 11m r8 8s
q7 2l 1cq 10t 34y 7
h7 2l q7 2l 2ep 1w 2d qe 1n 2ep 1w 32 181
2za 2l 67 68 f8 13 34w
5z 29 p5
lk c 5z 29 p5 13 34z 7
6v b2 p5 13 350 w5 13 351 2g
p5 2l 10p bj c6 2l 2zq
2wa 1a 5v 13 31h
52 2l ra 29 p5 9i 2d 32 2wa 2l 181
2w4 2l 71 352 29 p5 9i 32 17t vm
10 2wm 71 mz o6 ra 29 p5 13 353
354 29 5y
2zf c 2l 1gj 29 5a 3g 6v 354 1a aa
2wa 29 9k 1a 355 kw 356 1a 2i 32 1c4
2w4 2l 1j1 13 9q 357 1a no
2wm 2hz 49 u
91 358 1a 2l 2wm 1yt 3g 1l 7
z7 kw 357 13 c6 359 gq
da 1a z5 2wa 29 zf 2l he 16 328
c7 1s8
2w4 2l c7 1s8 3g 6t 7
91 2wa 3g 2x 323 1a 8u 32 181
2xj 29 vw c 2w4 2l 35a 24b 13 35b vm
u9 2d 24b 13 a0 32 2wa 3g 181
oy 29 35c 2l 2zv 29 17v 1e
2w4 2l 2m1 7f 5q 13 gx
13c 35d 3g 35e 29 143 13 35f
ra 29 2n
35g 29 35h 1a 6e 3g 12l 6c 16o
c6 ra 29 2n 7
2w4 2l 304 1n 25w 1e
pc 29 5a 3g 304 ht mq 179
52 2l 35i 52 2l 35j 52 2l 35k 7
2w4 2l 35h 13 ac 35k 13 1j 32 181
6e 13 35l ni bc 5q 3g 5l
8h 29 kq 29 1gt
m0 2l 11c af z2 1sg u2 1e
35m 9t 13 2f aj 1a nw u2 1e
91 35n 67 2ym 1e
k0 2l k3 o6 1sg 5q 3g jr
9t 1n jr
2w4 2l 35o 1a 32w 11i hl 13 lf
1gt 10t 2a0 4r 8h 1e
35p 29 ap
35p 1a 23t ap 3g 3e
12p zh 29 164 c wm ca bj 66 1b9
1on kq 2vx 29 5a 3g 23t zh 13 129 1a 2t
sn 35q 23t zh 13 1j
pc 29 5a 3g ky ni hh 2l ap 1e
ap 2l 24b 13 a0 35r 32 181
2vx 29 5a 2l 35s ou zh 13 p0
ki 5f ff ec
e7 29 ki 1e8 29 ec 3g 5f 7
dt 2q r6 29 in 3g qp
wm ca 5a hl 13 12s ca 5a k0 13 ac ca 5a 3g 3e
8k b2 35t 3g dl 1a 33l
82 p3 2l 1e8 13 35u 0 1 32 181
2w4 29 5q 13 5o wn c9 7
2zp 2l 2w4 3g ib 1a 32p t
iq 29 kq
11c in 3g 1w8 ip 3g 5e
vh 1a gg 13 2f 26c
j2 13 j5 xf 13 12l j5 1dt
35v a1 29 dl 1a cp 3g 5e
vw 1a 2l 2x0 32 10o 32 35w 3g bm vm
af 9 16 fs x 32 21b 1a 6c 35x 2n 2l j 1e
91 2zk 13 35y 54 4f 343
ap 32 12r
ow 2l 8k 12r 13 6g
12r 13 35z ni ds 1a ap 3g mi
138 12s ca qm 1a 33l
ow 2l 2xg 1n my ap 29 360 13 6g
8f ow 2l 361 c 12r 13 lf
ap 2l 60 331 361 29 1af 1a 17y
362 3g 363 ow 2l 328
qn 29 5n
qn 2l 364 o6 6v 12l 5n 13 t
55 1e5 2l 23u nv
55 ra 2l xu nv
12z 2l 365 eo ow 2l 366 1a 350 32 6h
82 qn 2l ow 1a 31h
55 zf 2l 12p 366 1a 350 32 nh nv
ow 2l or 164 331 366 1a 350 32 181
367 29 11c
8r 29 10i 367 1a 2gy
9r 1a 2l 25b 3g j 1e
sa pc 29 5a 3g 35o 13 368 179
369 29 32m 3g 2f el 1a 36a 1w
11c zg c 1e4 3g 2s2 vm
11v 2l ra 32 9m 32 33u 1e
9k 1a yr 2q 2w4 2l 25b 13 9z 29 1uo 1a 36b
eg 29 1bd
1py 2l 36c 1a fs eg 29 1bd 13 158
2w4 2l 1e8 13 k7 bx 1a 10y
zf 36d
36d 2d
36e 1n 36f 36g 3g 15v 1w
zf 36d 32 1py 2l 31h
2w4 2l 4k k7 au 1e 36d 2d 32 1fz 2q 36h
36i
10i h3 c hl 13 36j
hl 29 1e8 1a 10i cn 3g bm vm
cn 1a 2l 28z 5a 29 2n 3g 6c 16o
ki 1af 29 2n 2l 2jb 29 2n 1e
36k 29 36l 1a mj vm
2w4 2l ki t4 1a y5 29 2n 13 1vy
b2 hl 13 36m 1a 12s 2g
m2 29 wz
m2 29 wz 1a 2l 1u ff 5a 3g 3e
36n 2l l2 13 2f 2g
18p 3m 2l 36o c 2wr 13 bs 2g
2wu lr 2l 36p 13 2f 2g
2fx l2 2w5 3g 36p 29 2l0 29 1af 1a h2
2wu 2l 36q 13 ac 2w6 2w4 29 36r 9i 32 181
r6 ch mz c 328
10i 11y
1ag 1a 10i 11y 3g 5l
12z 3g 329 29 kw 6v 11z vm
4m 2l 1af 1a f8 11t zh 3g 2bu 16o
8f ch jk 3g 5e
f8 32 28e 13 t4 1a 2bu 2q 12z 2l 11y 13 31x
4j xe 3g 36s 18l 32 69 60 36t
324 2l 2ad 29 yu 13 6x vm
ou 36u
2w4 2l 1ww 36v 29 2wa 1a 130 13 23x
i5 29 ah 3g 10p 7 eo 130 3g 5f 7
fl ff 36w 13 11a ou 36u 1a ru
130 2l 36x 2z5
qt 82 2l k1 7 32 6c 1n of kq 2l 10m 4f 1n 4g
8f 2wa 2q i8 3g 2t
3w 1n k1 7 36x 8w 2l 32 6c 35x
36y 29 ic
2w4 29 2yq 2l 12p 36z 7
b2 102 29 370 hw 2l 12p 32e 7
4r oi 32 2w4 2l 17t vm
1on kq 370 hw 3g ic hn 8 32 181
370 hw 1n 36z 3g 4r oi 32 17t wn 42 7
371 29 32e 2l 2wm 372 7
91 ln g4 1a ic lc 5q 1a u
35v 29 ck
9j 29 z9 1a dh 29 1af c 373
1e5 3g 374 2wm fl qy t0 7
19i 1a eg 29 375 1n th vm
2za 2l 2xg 1n my 1e5 13 ij
ks 137 fs 376 1w
zc x 32 375 3g 181
2zp 1n uf 2d 32 2w4 2l 181
ch du
9r 29 1ze 1a ch 2zf 29 du 13 377
5r qm 1a ou 378 13 2bk
2x 8r ql 1a 378 3g 5l
2wa 3g 1t du 13 ij
2w4 29 oy 1a 1n 378 13 14 32 cg oy 13 379
91 4j n wr 2d
ge nw kg 32 2wa 2l 328
11c 29 37a
r5 36n 2l 11c 37b 1a wz 1a 37c
37d 29 ad 13 350 37e 13 lc jc 7
2w4 1n 68 n 1dx
1j1 13 dc 1a 37f df 1a 37f 2ep 37g 13 37h
n9 9i 32 17t vm eo 74
19i 29 37i 29 2xi 2l 247 12i au 1e
6v 7 2d 6v 32 69 cn 1a 37j 13 37k 179
a0 2l 19g 24f
2jb 29 9k 1a cg q7 29 24f 3g 5e
a0 2l 19g 2d 32 2jb 2l 12p 181
329 29 2w4 2l 166 3g bm ca 32 17t vm
1hm 1a fs 2jb 1a 4k a0 1n 4r 32 31h
2jb 2l 35s 24f 13 131
vw 1a 2l 2w4 3g 329 29 kw 1a 37l ll 3g 5e
37m 3g 37n 37o 32 17t x 32 2jb 2l 181
37p 37q
kl 2l jz bj np 14b 7
191 kq 2ky 2l 37r 13 17c 179
37s 24p 37p 37q 7
37t 13 1ak xf 32 bx 1a 37q 13 37u 5q 1n 5l
37v zb 37q 13 37w c 37x c9 7
2w4 2l 25y o6 247 37y 1e
2ky 2l 12p 2w4 29 dl 1a 37z 380 359 179
2b1 29 1bz
2b1 29 233 1a 9r c cg xe 3g u
9x 13 2s7 ni ch 1bz 3g 1ze 1a 30y
2w4 2l 381 382 1e
1bz 1n 383 1e
4e 1bz 1n 2w4 3g 384 c9 kg
2w4 2l he 16 9z 13 31x
1bz 2l 1m 32 nh 17v 16 6a gh 333
2n 29 6e
5z c 2l 385 c 23x
2wa 3g 2w4 29 2n 13 6e c 6c 179
386 32 387 29 2ya 7
388 w5 32 5u 5v 9i 2d 32 181
2w4 2l 389 1n 25y 9i 18q w5 1n 4j 2f2 7
91 lg 21b 13 xa 29 dl 1a 377
e7 29 38a
2w4 29 oy 29 e7 29 38a hw 2l 2wm oo 7
38b 3g 38c 89 e7 13 38d
jd zb 5a 3g w1 ni 60 rq
qt e7 2l 12p 238 mf
91 1oh 5a 2l 13z
r6 68 2l 4p 17e 5q 3g uf t0 7
oy 29 5a 2l 238 i9 9k 13 fp
h7 29 hi
82 h7 3g 38e 1a 6e 13 1vy
3h 29 30 3g 2xs 13 38f
h7 t9 3g 21k 1g5 32 57
125 2l he 16 1w
h7 2l 6e 13 ac 1p 9i 1m 32 181
138 2w4 1n 6v 62 2f 2g 32 328
lg kq 2q r6 38g 5q 3g y7 pw 1w
38h
38i 29 sa 3c c 1uo 13 c2
or 1uo 2l 283 38j 32 5u 5v 7
34b 3g 38k ok ni 38l 29 38m 3g 2jv
38m 2l 38n 38o
2w4 2l 38p vm eo 38q c wm gq
11c 9h ni gf 38r 1e
pk 2l c6 38s 32 57
38t 29 38u
2w4 2l 5z 29 287 13 6c 2g
38v 2l ho 29 38w 1e
38x 2l 38y 7 hh cb 1e
82 38t 29 38u 13 1vy
6e 1n 1mr 30b 1n 283 1w
38v 13 12s 60 38z 31u 7
2zp gf 2lz 13 129 1a 93
2fy 390
2xk 1a 16p 28m 390 3g 11c 35n 391 wn
392 1a 2l 393 2w4 29 2n 3g 6c 394 15d 9i
25r 100 1a 33w ni 395 2d 32 24b 13 396 397
ow 2l 390 1q3 ac wr 32 12r 29 1e8 2q 1cm
12z 2l 398 13 yx 1e5 29 399 13 2k3
399 29 1uo 1a cs 3g tc 1fj wn
dt 1a 2l 390 39a sa 2ym 32 39b wn
ow 2l 97 13 15v 2f 2xk 29 ki 2rz 13 39c
dt 1a 2l gf 390 3g 21e 39d wn
304 bs 16x t0 r6 29 39e 13 za 1fh r1 9i 32 ow 2l cg mz c 1cm
k6 29 39f
2w4 3g k6 13 k7 12h ni 1vd kf
n4 16 k6 13 1f8 kq 2l 1vd k3 1a 39g
2wa 2l 1aw eo 2w4 2l 1p 1a 7o wn
1on kq d4 c 1zw 2xi 1a lg xm 13 4a
2xi 2l hh 2l 4r 5q 13 39h 32 39i
da 29 m2 2l 39j 29 39k ff c9 9i 42 9i
lg kq k6 13 k7 v6 177 8
2w4 2l m2 39l k6 13 k7 oy 13 1m8
1e5 1a 2l 39m 304 32g
84 d4 29 36o 1a 39n 29 10o 3g 2bu 394
5z cb 29 kq
2w4 2l ln ux 13 5z cb 29 kq 1a lc 5q 1a 4a
lg kq 2l 39o 1n 5z c 39p 19r
31b 29 8n 2l 39q 13 la cb c 39r 39s
pc c ay lc kw 1n w5 3g gh 39t 324 c 39u
39v 39w ni 60 ht 1ea b3 3g 1mr 1fh
8q 29 ux d5 c 39x 1a 63 c 39y
d4 2l 2v 7 8 32 39z 1ec
2w4 2l 2mn 5z c 3a0 16x
lc ni lg 5a 1n 5z c 1m 1 32 1cm
p3 1n ux qy c9 4f 1n 18m
2ky 29 3a1
2ky 29 3a2 2l 13u 3g 17c 1n b2 1fp 1a 19r
1yp 13 350 1n 3a3 c 4r c9 2d 32 15x 6m yf
dt c 2ky 3g 16l qm 13 ii 1a 3a4 5q 1a 4a
3a5 13 5h 5i 3a6 4f 29w ky u2 qy
1cr 2ky 2l 9o 13 27j 35a 2ad 29 167 13 2f ca
2jb 32 3r 1zw kq 29 5q 11t 12z 3g 3a7 zn 29 sa 29 5q 9i
2w4 2l xm 1a 3a8 16 fs 3a5 13 ky c9 13 17b 16x
9k 1a yr ii 13 ky ni 2ky 29 2xs 2l n0 15x 3a9 2ni
91 mz 2l fl 16 2du wn
4m c 2l lg mz 13 3aa 3a2 13 17c ca
1hn ff 5q 1a dl 10t 60 2ky 29 1fp 1a 3ab
14f dw
zn 29 2a c dw 3g d4 29 164 c th 16x
2s5 g0 1j 32 5u 3ac 3g 280 1n 3ad
ei 3ae 1n dw 2l 2s4 42 1a 3af
fu 1a 1iq 32 17t 2w4 2l 3ag 2f wn
lc ni dl 1a ee wn 329 3g 9z 1a ll 13 3ah 1i6
3ai 35e 1a 324 c 2d1 dw 13 37l c9 9i
19i 29 5a 3g lg dw 1a 3aj 13 3ak
da 29 5a 2l li 13 lg da 29 5a 2l 3al 13 37l
2w4 1n 3am 29 ib 1a d4 13 37l
lg 1lw dw 3g 6a 32 2s4 1f2
3an 29 3ao 1tl
2wa 3g ap 29 w5 13 3ao lc 18e 13 s8
1ac 2l 248 eo 55 1n mk 3ap 42 9i
3aq 1ag 29 ap 1a 279 17e
ap 3g 2ry ni 362 1a 3ar 3g ya 32 3as
2yu 13 168 ni m8 2l 52 l5 l6 32 3as
3at 28q ni 12x 1af 32 3as
2za 2l 3au 4a
91 66 3av ni c6 18e 3g 2a5 1n 3aw 5q qy
38t 1a ap 2l 18e 13 ac 68 cb 3ax
362 1a 2l 107 32 39b wn
h3 c 1zw 5a
h3 c hl 13 3ay 32 wi 13u 4f 29 2xs 32 3az
3b0 b2 9o 29 hl 13 3b1 32 2f wn c9 9i
2i qr 2i 32 280 1n 3b2
2g3 2w4 3g ib 1a mj 3b3 1a 3b4 5q 1a 180
hl 13 yg kw 2w4 2l yb 9o 29 f8 13 3b5 28m
lc ni da 1a 2w4 3g 28z kw o9 29 f8 3g bm wn
lg 5a 29 yb xw 2l 2w4 29 3b6 2a0 4c 42 qy
3b7 1a 2l 60 9g 13 3b8 32 6c 394
2za 2l 3b9 hl 29 vw cb c 9o 13 ic 2f ca
3ba
vh 13 316 gc 3r 3h c 3bb 13 4a
2d0 2l 3bc 1a 2h0 1a z6 dw 1a t6 3bd
9z 2q 39l 3be 3g 1xg bj da 29 d4 c 3bf
d4 1a 2l 13u 1n 3bg
dq 1ko ni 2d1 3bh 29 dl 1a 3bi 5l 32 3bj 21b 3g ti
pc 29 2k5 2l 32s 3g uq c9 2l 3bk 9i 32 1cm
3bi 13 3bl 3be 29 3bm 13 3bn 17e
o3 2jc 1a 2l 3be 3g 3bo c 3bp 1a fs wn
mb 13 3bq 6l do 1a 2l 3br 19b
31r 29 130
1py 3g yb 31r 3g 11c 1a 2l 2f9 1a fs wn
1py 2l 9z 2q hh 13 ac 18b 42 ff 2mc 13 4a
2w4 2l 9j 1a nw dl 1a zg c 60 cb 3bs 13 4a
31r 29 dl 1a 2d1 130 13 2bu 28m c9 9i
10m bj 60 3bt r8 n o 8t 3bu lz
35v 1py 2l 130 13 280 1n 3bv 1c3 32 1cm
13c i8 13 3bw 32 1vu 1f2
3bt 2l 59 qm 7 8 3bx 2l 3by 3bz 4r 7
3c0 31r 2l 3c1 363 wn
3bx cb 3g 2du wn bj 2w4 2l 94 3c2
3c3 w5
258 13 hp lc kq 5f ff 5a 1a 130 13 3b4 u2 qy
130 2l f6 ot 19e b3 9i
91 101 2l 2wa 1a 3c4 mt 3c5
2g3 130 2l xh 1a 1ty 1a4 9k 1a 1fo
3c6 3c7 c 101 32 f 1a 1zw
3c8 130 29 xm 13 lc ni 101 2l 1hr
2ak 2l 2w4 1n 3c9 130 3g ti nv
2za 2l 2s5 2xg 1n 2nv 1a 35s wn
lg 3ca 29 130 2l 4m b2 3cb 1a bm ca
gf 3cc
2w4 29 vh 1a 3cd 29 3ce 3g bm 1fh
2n 2l 2hu hw 32 1pn 3cf 1n 11m 29 h7 13 2f wn 42 9i
xb 3g 6t ff bj 2w4 3g 3cg 5q 1a 180
2hu hw 2l b2 5q 13 280 1n 33w c9 13 3ch
1of 32 2o4 c9 2l 1hm 29 3ci 7 2d 32 35s wn
1on kq 2w4 2l 39l 1h5 13 2f gn 1a 3cj
1vo wr 3ck 3cl 1dm 13 2f wn t0 9i
163 2hu hw 3g 2nq 2wd 13 16p ym
13c 2l 2w4 1n mq 1z 32 2o4 17v 16 180
1tk 29 kq
3cm 3cn 9k 13 2p0 5q 1a 180
ak 13 c6 3co ni 9r 2l 1cq 10t 2i6
3cp 1a 2l 36n 29 24s 13 19e t9 3g 2du wn
ki t4 29 t9 1a 2l 3cq ek el 3cr 32 6c 3cs
da 1a 1xm 5a 29 jc 1a 1vb ah 3g 4r 19b 8 32 3ct
lg 1lw 1tn 1xm 3c 3g 32p 1a z6
2d1 32t 3g 3cp 13 ac y5 29 op 13 3cu 1i6
3cv 1z 32 lg 1og 29 yz 3g 1cm
2w4 2l 32t 1a hj 13 3cw 9k 13 3cx
ra 13 3cy 1ng
2jb 2l 18a 16 33d 13 3cz 1i6
2xu 2l 5f l5 l6 32 69 wn 3ck 1hn qy
8k xf 13 3d0 5m 3d1 ca
3d2 32 lc ni ds 1a xm 13 jx 2ko
8q a1 29 k0 c 3d3 350 3bd
82 2l 39j 3g uq 3d4 4r qm 13 3d5 2d
329 29 2jc 2w4 2l 3d6 c 3d7 33d 13 el 1a 3d8 3d9 3da 4a 5q 3g uf
2jb 2l hh 13 2a0 6x wn c9 9i
2w4 2l 2xg 1n o0 97 13 2f fl ff 33d 9i x 32 1cm
3db
ln g4 29 sa o0 2xi 2q gg 3g 3dc zb
hu 3dd 32 1vd 3de
2w4 2l 3dd o6 2l l6 bj 2h0 2l nk 2d 32 69 1ak wn
91 3df 1a 9 ff 3dg 7 x 32 2d4 60 27l
13c jy 11t rm 29 1ac 1a gu 117 17v 16 180
1on g4 gg 3g 3dh
7d 1a fs 2w4 29 ah 2q ot 3bd
2gt c9 2l 2vx 29 5a o6 12z 3g 12p 3di 1a fs 2g 3dd 7 32 1cm
2xi 2l 1e8 o6 3dj wr 3dk 2d 32 35s wn
va 1g6
9k 29 dl 29 d5 2l 12p 1g6 13 2f ca
kh 1a 2l 3dl 29 1g6 kl 1a 2l 3dm 29 1g6 3g 3dn
1ih 9z 13 27p 5q 1n 1bi
kn 1a fs 2lv he 16 ok 32 1i0 y 3do 3g 3dp
2w4 2l 3dq 13 3dr 32 17t k0 1a 2gt
lc ni 33 ca 5a lr 3g 3do 29 vw 13 3ds wn
2ad 29 3dt 3g 3du 1fh r1 7 2d 32 3h 3g 1cm
3dv dl 29 b3 4f 1n 18m 42 9i
1g6 2l 3dw m8 2l h4 29 h7 lr 3g nb 3dx
d5 2l 4j 3dy eo 2w4 2l 6v 9z 13 a0 ac ca
f8 13 3dz kq
ty 1a nw ni 2w4 2l 12p f8 159 3e0 ca
yr 2q ky ni 2xg 13 3e1 c9 4f 3e2 5q 3g uf
dt c 1pq 2l 3e3 13 k7 3e4 5q 1a 4a
31b 2l 2xs 3g 3e5 3e6
3e7 29 dl c 2l 3e8 29 5a 3g r6 il 13 3e9 wn
2w4 2l 24b 13 35b xf 29 xe 32 32m 13 3ea 32 4a
37p k9 3g 97 1a 3eb 60 7f 5i qy
9k 1a yr 6x ca 5q 13 2lz 1a 19e
3ec 1a 1n fs y5 91 1hr
ll 3g 25y ff bj 3e7 2l 23t t9 3g 21k cb 9i
3m 29 md
35t 29 kw 2wa 29 3ed 32 md 13 4a
22d 1a 196 6d q7 29 1l7 c 3ee
35m 3ed 2l 3ef ia 1n 3eg 180
22d 29 36 2w4 2l 1kd 29 jc sn q7 1a n 3bd
8y 3eh eo 13u 1n wb
329 29 md 1q3 2qq c9 3g 3ei 9i
3ej 32 4a kw q7 29 3ek 1a 21b 3g 3el 3cs c9 1a 3em
3en 3g 3eo 29 36 7 3b0 22d 1a fs 2q
3ep 16 md 2l 3m 3g 22d 1a 196 qy
2w4 2l 3eq 3er 1a 378 13 1a3
2ao sa 1a
3av 5q 3g 3es 2a1 2ao sa 3g uf
3et 13 3eu ni 4r 32 1wc eo 2w4 1a 2l 3ev
dt c 3et 1a 2n 13 14 yy 5q 1a 4a
3ew 2l 3ex o6 1sg c9 3g 8e
3ey 29 3ez 2l 3f0 13 3f1 c9 13 15a ca
3ex 3g ib 1a nw 2d 32 69 25y 16 3f2
3ez 2l 35s lg 8b 1a gu 3f2
3f3 3g uq dl 1a 2w4 2l 12p 3f4 2ko
qt 3f3 29 2n 2l 4j 13u 1n o0
2d1 3f5
3f6 1a 2d1 3f5 13 16l 5q 1a 4a
3f7 13 za 2y5 29 3f8 13 3f9
6v xf 13 nb 6l 3b3 1a 3fa 3g 2gt
1cr 1hl 29 kd c 3ek 3g 3fb 16x
4k 4s 19b 32 1cq eo 3fc 13 3bq 2l7 28m
lc ni 3fd qm 2q gf ko 3g 3fe 1fh
30j 29 2h6 1a 1qp ou 3ff 3g 304 9n
3f7 32 3fg 32 3fc c 3fh 1n 39s 2y5 9i
2w4 2l hh 13 21e 1a 1ak 3c 32 6a 3fi
3fj
h4 1a bm ql 3fk 29 3fl 32 2wa 1a 180
3fl 2l 5m uf ni ds 1a 3fm 1a 32 nh
1p 1a 32 5u 5v 9i 32 mq 17e
3fn bj 2w4 1n 3fo 13 lc 17v 16 180
91 6i 3g 247 n8 32 12p 3fp
r5 1a 3fq lc ni 12z 1a 1hh 3g 2fe x 32 3fr
3fm 1a 32 2w4 2l 397
1mp 3fl 2l ql c 2x 29 5a pb 32 3fr 42 9i
h 1m4 2za 2l w5 13 2f9 ht ic 4a 1ec
1e5 13 3fs 35o
jy 3g 1l bj 3f6 1a 35o 13 3ft
aj 2q o3 ni 35o 3g 391 wn
ka k9 1a 3fu 16x 17v 9i
t4 29 3fv 29 5a 1a 39h eo o0 32 3fr
3fw 13 ce ca ni wz 1a 36n 3g 3fx wn
2w4 29 35o 2l 39l q7 29 3ek 1a 118 16 3dc wn
1e5 2q z6 r1 9i 2d 32 36n 2l 3fy 2f wn
3h 29 1og 2l 3fz 29 35o 9i 32 ns wn
2w4 2l 2ak 2l 2w4 29 7 32 2a1 3c3
lg sa 35o 2l q7 32 3al 29 32m 3g 4a
3g0 aw
2wa 1a 32x 3g1 pc 29 aw 2l 3g2 c 39b wn
2zk 3g 3g3 29 17v 16 3g4 304 1n 3g5
23v 29 2wa 1n 2w4 1n 3g0 32 7o wn
4y 3g 4z bj 3a3 16 324 13 3g6 ay 4a
gh 1fh c9 2l 3g7 32 2u2 29 9m qy
2p 1n 2wm bd
3g8 29 kw pc 29 5a 1a 6f 6c 3cs c9 4f 350 3bd
pc 29 5a 2l 35s 2ak 2l 2w4 1n 3g0 r1 7 32 397
19e c9 2l 3g9 29 2k5 c 67 3ga 1n 8w 29 5q 9i 42 9i
qt 2xg 13 14k 1n lg kq 29 ra 3g gh zb c9 qy
38t 29 e7
9j 3g 3gb 38t 29 e7 1a e4 24 16x
ea 2l c7 bj dq o3 5q 1a 4a
9k 89 3gc 2l 3gd 15d 9i
he ff d5 13 dq ca ni 2s1 3ge b3 3g 1kp 1fh
10i 3gf 29 3gg 11t 13u 4f 3g na 16 3gh ca zh
3gi b2 17v 16 dq ca 5a 13 2k3
19i 29 3gj 29 14r 27l 5q 29 4z hv hw qy
2za 2l vh 29 167 1n 2zv 29 167 1n 27j 1m8
9k 1a u9 kw 67 60 3gk 4r 3ck 32 1cq
3gl jm
12 3g 15c ni jm 3g 391 wn
co cb o6 pw 3c 29 f8 1n 16p 394
jo 1a 3gm 13 1f2 eo xg 19b 32 3gn wn
3go ji 2q 3gp 2g 2d 32 gg 3g ti
166 2l 3gq 1n 2mi 2ni
3gr ym 5a 2l 2n 13 3gs 1a 1fo 42 9i
39n 3g 3gt c9 3g 2wm 48 qy
da 29 8n 2w4 2l d4 c ou 3gu 13 3gv
60 94 wn eo jo 89 k7 1ko 5q 1a 4a
2n 13 3gw bj 3gx 1n 4r 7 8 32 31t 397
2zv 13 288 pc
3gy 29 2rz 1a 2zv 3gz 32 5u 3h0 3g gh wn
3h1 32 3h2 1n 2w4 2l vw 1a bm 3bd
s7 1a 2l 2d1 35e 29 3h3 3g 3h4 wn
3h3 29 3h5 1a 2l 33p 29 17v ff b3 3g 60 cb bm ca
52 2l u4 29 km c 3h6 2zv 29 34g 29 33p 7 32 pc 29 5a 3g w7 4a
3h7 13 mj ky ni 1p 1a 2d1 2zv 3g 12l ti
2ad 2l 3h8 qy c9 9i 32 350 12x 1hr
2w4 2l 3h9 za 9z 29 1uo 1a 3ha
sa 1a ok ni 1e5 29 2zv 32 2xs 29 vw 29 2zv 13 3hb 5q 3g gk
3hc 29 2k5
3hd 29 3he 1a 4m 1a 1n 3hf 42 ff 3hc 3g uf
pc 29 vw 1a 2l 20x 1mw 29 15y 3g 39d ca eo 304 32 2f b2 3hg 13 3hh ca b3 2l 4z
1hn 16 17t 1ng 13 3hi ni 2k5 2l os 13 vp 1uq 1i6
52 2l c6 3hj 3g 3hk 1a wb 15y ff r1 7
3hl 13 3hm 1a4 3hn 3ho 4a 5a 29 15y 9i 32 5u
2k5 2l 3hp 29 15y 13 3hq 3hg 1a 3hr 3cs c9 9i 42 9i
3hs 4f 3ht 1a z6 kw 3hu 2q 3hv 17v 16 x
2w4 2l 3hw 2ky 1n 15y 13 3hx 1a 1f2 32 6b wn 5q 13 3hy
1x6 32 3h2 2n 13 3hz ni 2k5 2l 2nq 2rz 29 s7 r8 3i0
32w 1fh p3 29 2xs 1a 2l 30e 3i1 13 3i2 2d1 3i3 29 15y 3g ti
2k5 3g 3i4 13 3i5 ni 15y 2l 1r8 1n 32g 4f 29 17v 16 3i6 1f2
dk 29 ec 29 2ns
3i7 2f 3s dk 29 ec 29 3i8 hw 32 2l 14r 2kp 3g 32g
p3 2l 1ja ff 5q 15x 3i9 1rp 1n 12p 3h c wx 1a n 2ko
3ia ca 1a 1ew 4z ni 2w4 2l 3ib wn
1on kq 1a2 4a 159 29 fw 1a 39l hi 3g uf 5q 1a 3em
3ic gn 29 xa 1a 3id ni fw 2l 3ie 3if wn
3ig 1a 2l 3ih 29 uf 3ii 2zk c w7 3g 3ij ca
3i8 hw 1a 3ik 13 nh ni 3il 24b 1a ud cb 7 32 362 2q 24b 13 3im 1a 397
lg 2rl 3g 15v fs ca c9 13 2w4 2l 3in
p3 2l 37p bj 2l pw 3io 3ip ff cb qy c9 9i
3iq 2w4 2l 3c8 ax 29 1rp 29 pc 13 3ir 3bd
lc ni p3 2l 3is 29 du 13 3it t0 7u 1fh
h 1m4 3de c9 13 35a 4p wn 1ec
y4 13 3iu lc
qg dl 2q 1a0 el 1a y4 29 3iv 13 3iw 17v 16 2f ca
2ig 29 1ag 2l 3ix 1vn 3iy 15x 3iz
1cr 1s1 1ko 1a 1jn y4 2l 3j0 3j1 16 fs 3j2
3iu 13 3j3 1ag 1a 1on 3j4 3g uf 5q 1a 12 3g 1l9
5h y4 1a 1n 1vd 23u a1 3g 3du zb c9 9i
11m 29 y4 91 km 29 3h5 29 y4 91 hh 2l he 16 dt 1a uf
2w4 2l 68 1n lg a1 13 3j5 32 4a 5q 3g 32g
7f 32 5u 10t a0 2ko c9 3g 3j6 12 3g 4a t0 9i
2dd 3j7 29 10i 3j8 13 ac 3j9 mz 13 3ja
3jb 89 2w wn 9k 29 a1 3g 3jc qy bj uf
2qv 2l 2bp bj 2l pw 3jd ca cb ff c9 4f 1n 18m
38t 29 3gf
oy 1a 3je cb 2du wn 3gf 3g 3jf c 3jg 5q 1a 180
9k 1a 3jh 3g uf 5a 3g 3ji 2l3 2l 3jj 1mo 1mp qy 32 5u
2w4 2l 329 29 2jc ow 1a 3jk ln m2 1a 1o1 wn
bi 3jl 3g 6t qy 2w4 1a ow 2l 20m 89 3jm gh 1n 4r 32 1cm
2w4 2l 37z 3jn c 3jo eo ow 2l 3jp 67 26k 32 1yi
2nc 29 3jq 34x 1a 3jr 13 3js
1ze 1a 3jt ue 2l 3ju wn b3 29 2ad 29 1a4 qy
3jv 1a 2l 3fw 29 5a lr 3g 3jw 42 16 3jx wn
13u 2q 32 1n pw 3jy 13 3eu 3dg 3g 2s3 1fh
20k 20l 20m
109 3jz 32 2f 3jl 2q 1ai 32 2l 1ry
67 26k 32 2w4 2l 2d1 mz c 1cm
15b 13 2zr 33o
3k0 c 3k1 ff 33o 13 1vp 2xs 1a 1ty
3k2 1a 28x ni 6d 33o 2l 1ev 15b 13 2zr c9 9i 42 9i
33o 3g 15b 13 2zr c9 2l 3k3 9i ni 2w4 2l 35s 3k4
1cr 9k c 33o 29 dl 1a 3k5 ni 3k6 2w4 2l 31t 2ni
3k7 cb c 3k8 3k9 29 uf 2w4 1a 33o 2l 3ka 1n1 97 13 3kb bj uf
1nj 3g 3kc fs 3kd 13 ot 9r 29 3ke 1a 3ha
13c 2s5 2f 2w4 2l 1ks 3kf vh 13 263 5q 13 yp
3kg 1nb 29 3kh qy eo 1hn 32 1lh 2l 32g
ak 13 2mv 2f wn kw 3kd 3g 1fj 33o 3g 3ki 13 3kj
dt 1a 2l 3kk 29 1l9 3kl 3ei 29 2w4 3g 3a9 wn
1fs m8 2l 24b 89 31t wn
3km
34v 3kn 1a ok ni 1km 1a 3ko 3g nb 3kp
3kq 1n 3kr 3ks 2q 3kt 1xf zb 32 5u
2jb 2l 3ku 13 3kv 1a lg 3jy 13 8k 2lz 1a 3iu 2f wn
ho 10t 3kw p2 32 69 2l 3kx 42 16 3k8
lg 2jb 3g pk 29 kl 1a x4 4a
3ky 1a 38p 11b 32 3kz 2w4 2l 1lz 13 1i6
ng ff qm 1e4 2l 3l0 bj 3l1 16 3eu c9 2l 4t qy
7o 3l2 ni 2jb 2l 2ak 2l 3l3 1n 3a3 qy 32 3l4 4a
3jy 10t 1n fh 1a nw 5q 3g na ff r1 9i 2d
3c0 2w4 2l 2lz 1a 2lf c 2l 2d6 1e5 29 ck 13 19e
kh 3ko 3g 3bt r8 o3 2jc 2jb 2l 9k 1a yr 1fh
3l5 cb 29 3l6
9t 13 lc 1bq 1a 56 4f 3l6 3g 3l5 cb 2nj
3l7 29 3b7 1n 25b 29 t4 1n 3l8 eo 3l9 1a xg
1zv 1a 27l qm 13u 1n 3g b2 vk 13 2f ca 5q 3g 3cl
dt c 2za 2l 2d5 3l5 29 3l6 13 3la 5q 1a 4a
1or 3l6 2l c6 c 3lb 1a 1n 180
ck 1n 3lc 1n 3ld o6 3le 1j7 3lf 1n 3lg
2h0 2l 35s wn b3 29 ks 3lh 3li 1fh
lc ni 3lj 13 mq ca 1zv 3g 3lk 32 3ll 13 3lm
101 29 2xs 1a 3gd ni 3l6 2l 3ln 1a 2d1 3lo r8 32 2eq 3j2
3lp 3lo 2l d7 29 iy 29 36n 1a 3lq
4m c 2l 3l6 3g 2nj ni 60 3lr 1b3 sc
3ls 29 sa
3lt 29 3gi c jy 3g 3lu 17m 3ls 1a 3lv 5q 1a 180
9x 1n pw il 29 3lw 1n 3lx 143 qy
3ly c9 2l 3lz 1a 2n 1n o0 3m0 29 3m1 o6 uf
2ig 2l 3m2 2pa 3g 3m3 k3 29 xe 159 3g 3m4 wn
2rx 3h 3g 3m5 29 2yv 13 3m6 1a 28f 3m7
hh 13 1m9 1a 3m8 32 167 3g 1tu
9j 13 1la 159 29 5a 1n 3m9 10 3j lc 5a 1n vn
10g 29 3ma 13 3mb ca ni 13u 1n 3g 2s1 10t ng 16 ok 1ec
sa 3g 3mc ni k3 2l 3c1 3md 39m 3g 3me 1a 1mf wn
2za 2l 3mf 13 ic lc 5q pw 3hp 29 d5 13 3mg
hh 91 sn 2yv 29 1fp 2l 3b9 nq 6x ca
3mh 29 du
2w4 2l 3mi 1a 3mj 3mh o6 uf
du 1r0 13 mk 1n 1vd 32 69 4r 15r d5 13 38g
1on 1lw 3mk 1bq 1a 2k3 b3 13 3ml 1a 6c 1ah 5q 1a 4a
3mm 29 1af 29 2xo ap 29 3mn t3 13u 1n o0 3mo
3mp 1n 39w ni 3ml 2l 3mq 29 3iu c 7b 16 180
hh 13 5p 3mr 29 1zv 3g hl 1a wd 8 32 1vu 1f2
2gb 2f 3ms 3mt 3mu 32 5u hl 3g 3mv 4a
3mw ff 5q 1a hl 2l 3mx 29 1qs 29 164 c 3my 1a 180
6v 3mz d5 29 ds 3b7 1a o0 fk 3g ti 32 5u c9 9i
3n0 13 3n1 1cb 1a 3n2 2w4 2l 4d 2k1 1a 3n3 ei 12q 4a
3n4 c 2l 1ge 3g 3n5 c 3n6 ym
3n7 29 3n8
8k b2 de c b2 32t 32 3n9 1a ok
101 2l 3na 3nb 5i o6 12p 39l 3nc 13 3nd ca
de 3g or bj 4p ca 164 1a 60 167 13 lc 17v 16 180
82 2l 3ne 3g xw ff nv 32 4f 99 3g 3nf nv 32 4f 3ng 2l 3nh
vh c 3ni ff 5q 3g ti 3iq 1n 101 32 117 ni 1yt 3g 3nj 180
3nk 29 uf 11c 101 2l 2o3 2nq wn
2zp 187 c9 32 a7 29 ib 13 3nl nh
12 29 3nm 5q 13 3nn eo w5 3g gh 3no
de 3g 3np 1a 3nq ni 101 2l 3nc 13 3nr jd 3j2
138 d5 29 3ns c 3nt 2ep 2xs 13 3nu ym
3b9 de 3g 3nv 1a ok 1bq 1a 60 cb df 13 ac 2ko
3nw 29 3nx
3ny c s8 1mz 1a 3nz 29 3nx 3g ti
do 3o0 6d 5a 2l 15b 13 gu ca 11u 32 1ao 5a 29 3o1 3g 3o2 ca
2s1 m3 33q ca 32 2mh qm 9i eo 1hn 32 3ni o6 2l zu
1du 3o3 5a 32 3o4 13 2l1 12s ca 4f 29 17v qy
2w4 2l 1nf 1a 3o5 10t 1n 3nx 29 ah 3g 7q 1a fs 3j2
1cr 2h6 1a 3o6 ni 3nx 2l 3o7 32 3o8
la c9 13 jx 16x c9 19b 8 32 2w4 2l 48 16 1cq
38t 29 38u 13 3o9 ni dt 1a 3oa cb 3ob wn
3hu 3g 3oc 5a 2l y5 c 3av 5q
2w4 2l 3nz 13 3od lg t4 1a y5 29 3oe 3of 13 19e
138 3iq lg hl 13 b2 3ny 1a 3og 1a 5r
ow 29 3oh
12z 3g 3oi 29 164 ow 3g 3oh 13 17c uz 5q 1a 180
3oj 29 392 13 27p ni 23t 9m 29 1af 1a ra 3g 21d 3ok t6 wn
1zv lr 1a 3ol 2w4 2l 3om 29 np 392 13 3on
9k 1a yr 3dq 13 nh ni ow 2l 3oo 32 cb 1cm
3iq 29 3oh 1a 2l 60 3op 3oq 3g 3or wn
3os 1a 2l 3ot ff 34g 29 2ty 29 3ou 3g bm wn
2b1 1a 31k o6 ow 3g ii 13 17k 1bd 2f ca c9 13 ac 16x
3ov 29 3oh 2l 3ow c 97 89 3jt 1fc ff b3 qy
2w4 2l hh 13 f8 1a 3ox 3oy br
d qy 32 69 1e5 29 3oz 13 yg ni ow 2l 280 1n 3p0
12z 3g 32w 2q 1n 26g 1a 68 cb ow 29 3oh 29 kq 3g uf
3p1 29 14v 130
3p2 29 3p3 1a 34v 3p4 13 3p5 1s1 ca
109 i8 3g z6 5q 2l 68 1n 4z
3p6 ca c9 19b 32 3p7 1n 3p8 1a vn
pk 3p9 lg h7 29 3pa qy 32 5u 5a 1a 3pb
p3 29 xm o6 2l h7 2l 3pc dl 2q 24b 3g 14r 3ge 1ec
hh 91 w3 130 2l 3pd 1a 12s 3pe ca 32 29 5q qy
tc cb 34v 1vd ll 3g 3pf 3cs b3 3g 1h3 hh 13 2wm 7q 1a 2f ca 42 7 2d
2w4 2l w5 13 1la 34v 25y ff ll 13 3pg wn c9 2l 2w4 qy
3pd 2l lg ll 13 3ph w5 c w7 2f 28q c9 9i 32 5u
da 29 3p4 1a 2l 21b 13 1ak 3pi 324 c 3pj ll 13 yb
38w 29 2h6 3r i8 3g w3 39l 2zk c 1xg 32 cb 39b wn
he ff 10c
lg pc c 2l 2l3 2l 2p8 1n 6b 2l 19g 5q 1a fs ca
ay 2l 21b 1a 3pk 24y 32 29 3pl 1n 3pm c 3pn
1zv 1a 3po kw ng ff qm 7i 19b 32 1cq
ec 1a of ni 2s1 2l 12 1a 19r xe 3g 3ln 32 2cq 1a bm 1fh
rm 13 3pp xe 3pq 29 3pr xe 13u 4f 3g 3ps 13 3pt xe
9o 3g 3pu zb ni 1zv 2l 3pv 16 24b 13 3pw 2f 3px
1vs 13 3py 3ck 3pz o6 3q0 3g 3q1 42 16 180
w5 3g 4z 2kj 1aj 29 3q2 13 66 ky 17v 16 ok
101 3g 60 12i ca 5q 1a 1n lg 1lw 3r 12 3g 1l9
pc 13 gh 2w4 3g 3q3 1a 2cn 1a 4a c9 2l g 2c qy
2za 2l pc 1a vn 10t 1n or 5y 1g9 c 3q4
3q5 3q6
2kh 3gi 29 3q7 1a 10i 3q6 3g 2du ca
13u 1n 27b 3ck 12p 118 16 3q8 ca c9 3g 1hn qy
1on 3q9 3qa 13 3qb 1xc 3g 3qc 13 3qd 16 3qe ca c9 13 3qf
3qg 3qh 6d gg 1a 3qi 13 3qj c9 9i 32 5u
3cf 8w 3qk 1a 1h5 4a p3 2l 38t 1a 100 29 mz 13 3d2 32 1cq
3ql 2l 2kr tc 15x 2du 2ni
1p5 cb 117 u2 3g 100 3g 2nq 30k 13 350 hz 174 ym r1 7
3m 2l 11c 89 1uq p3 2l 67 68 3qm 5q 1a 4a
3qn 29 167 3g z7 1bq 1a p3 2l 3qo 1a 130 13 6c 1fh 42 9i
3qp 2w4 2l jm 1a 1vd 3ql 13 tc 16p ca
3qq 29 3qr
3f 2l fe ff 3qq c 3qs ff kq 1a 2l 3qt k3 3g 142
3qu 1n 3qv 1n 3r 29 3qw 1n 1po k3 qy
qt 3qr 3g 3qx 9i 32 39h kw 3c 1ge 3g n4 4a
3f 2l 3qy ff 97 o6 k3 3g um 1hi o6 3qz 32 nh
3r0 3r1 11c 2q 3r2 29 k3 3g k5 1f2
1cr 3r3 1a 2l 3h 21k ht 3r4 ff k6 3g 3r5 1t1 wn
k6 1a 2l 3f 32 29 fm 3g 304 ht n8 w5 c 39b ca
2w4 29 k6 1a 2l 1g2 29 kq 1a 3r6 13 2f9 hk ym qn 32 ti
k6 29 zh 3g 3r7 vw 13 3f 2l 3eq dq 1fh
1ky 3g 19y ni 2e5 1a 15b 29 17v 16 k3 3g 3r8 3r9 3g 3as
3ra x 32 3f 2l 1cm eo ki 3rb wn c9 2l 3rc qy
3rd 3re
3rf 1a 3rg 29 3rh 3g nb 3dx
9r 29 34g 13 351 y5 c 331 3ri 32 5u 3rj 9i
1cr f6 1n lc ni kq 29 3rk 3rl 2q 3rm 180
3rn 8 32 17t 3ro eo 2v 1a 1n 3rp 2l 3rq
3rr ky ni 3re 29 ds 3rs o6 1ag 29 3rt 3g 3f4 ca
g 2l iw 3g 3ru 1n0 29 3rv 13 wm 1v4 17v 16 180 3n 9i
h 1m4 3re 2l 3n 13 3rw 9i 32 2fb 2f 4p ca 3rx
3n 3g 3ry ni 3re 1n 6a 32 2s4 2df
138 3n 3g 3rs 1a 1q7 y lg dk c he 16 3rz c9 qy
3s0 9i 32 3s1 mt 1n 2w4 1a 2l 3s2 ca 17v 16 1xg
a c 35d 29 9s 2l 3s3 2w4 29 9j o6 uf
3d6 29 3s4
3s5 13 1ng 1a 2kz 29 3d6 2l 3s6 8w 2q 1bb 1t1 wn
3s4 2l 3s7 29 2rz o6 3s8 13 3s9 1a4 3f4 wn
1on kq 2f1 2q 3ef 1fh 3sa 3g hh 13 3p9 2k3
3sb pw 3sc 3sd 29 xe 3g he ff 3se 1a 2ep 3sf 3sg
3sh 13 2f wn 1xc lr 2l 3si 1a 2xs 13 3sj
3h y 3h 32 3s7 29 dl 1a 5a 3g 3fx 1fh
3sk 32 1cq 32 3sa 2l 11 1a fs 6b ca
109 1xc 29 3h 2l 2nq 3sa 29 2xs 13 3sl 3sm 29 3sn 13 3so
lg kq 2q 32k 3s7 1a 2l 1bd 29 xe 3g 1e9 17v 16 180
kn 3sp 29 3d6 1a 1or c9 2l 3sq 3sr 1a 3ss
hh 91 3s4 29 xe 2l dk 29 2kz 89 w3 32 5u
2xk 29 3st
3su 29 2za 3sv 2l w9 14r 97 13 3sw
2w4 3g o3 2jc 1a 2l 3sx 2l wm mt 3sx 3g z7 2jc 1a 2l 2w4 3g wm ca
dt c 3sy 13 3st 1a 6c 2xk 1a 3sz 5q 1a 4a
z8 3g 3t0 2g 9w 29 kq 2l 3t1 1a 1gu 32 1pv 3t2 1vn b3 159 9i
1cr uf kq 3sx 29 3st 29 3ke 1a 2d1 ap 29 ll 3g 3t3 wn
2w4 2l i8 29 3ke 1a lg ap 1a ra 13 z4 ll 13 37l
3c0 1a 2l ap 2l 3t4 c 3f4 3t5 dk 1a 3n 3g 1mr wn
2gb 2f 3st 29 3ig c 3t6 l9 29 17v ff b3 3g 1tu
18 1a 3m c 3j3 ni 3t7 10t 1n ll 29 ah 3g 2a0 2ep fs ca
z8 2l 129 1f8 1a4 9i eo ap 32 3n 2l ek el 1b4 3t8 1a 19l lc
mz 29 h3
lg h3 1a 2l hl c 2l 2d6 mz 3g 3t9 1t1 ca
3ta 2l 2d1 9r o6 3tb zt 3o3 5a 29 xm 1a 2rl 13 3tc
3td 2l 11v 3r 29 1i4 11u 3te ff b3 1a 3tf ca
2w4 2l 2ky 29 9k 32 5u s7 2q 21k 29 3tb 13 2p3
3tg 1fh c9 2l ka 3th 29 uf 3ti 29 3tj 29 mz qy
3tk 29 3tl qm 13 zh 29 34g 29 21b c 3tm wn 167 9i
2w4 29 2ky 29 9k 1a 1n 1dr b2 zh 3g ti
1zw 5q 1n 4z 5a ff 3ck b2 3tn 13 1m8 17v ff 1yt 1a 180
3to 1a 3tp c 3tb 1a 12d wd 8 32 mz 13 3tq
2w4 2l 60 331 2ao sa 29 xe 32 5u 3tr 13 2p3
3hs 4f 13u 4f 3g b2 xe 13 3ts uz 5q 13 3tt
rz 29 3tu
3tv c 33 ca ni rz 2q 3tu 3g 2s3 zb 5q 3g uf
3tw 3tx 8b 3ty 3tz oh
1hn ff 5q 1a y5 13 3u0 3tu 2l 1dy 16 3u1
1on kq 37i 13 3u2 ca 32 3u3 3u4 3g 3u5 4a
101 3g 2p3 c9 2l 3u6 ff 3u7 qy
rz 29 3u8 29 3u9 2q 3ua mz 3g 2s3 1fh
3ub 3qz 6p 3uc 3dk
3j9 35s 2ko ni 3u8 3g cz 101 1n 35s wn
y5 c 3ud 13u 1n 69 yf kg
lg kq 29 3ue 2w4 2l 33o 29 dl c 3uf 1a 68 cb 69 3bd
13u 1n 13y c1 1a 60 3ug mz 3g 3uh
1km 13 3ui dh
2w4 29 oy 32 3uj 29 164 1a 2l or 164 dh 3g 32g
1km 29 3uk 32 3ns c 2l 3d6 29 kq 1n 2ze 29 1fp 1n n8
2ad 2q np 3ul 3g 3um 4z ni 1hm lr 2l 2cn 13 3un 69 wn
dh 29 3uo 3g 3up kw 1n n4 29 mz 29 ah 3g 3uq 15r 9i
1g6 2l 3ur 2q 2e5 1a 3us 3mp 13 ot 3ut r8 32 3uu 3j2
329 qy 2w4 2l 3ku c 3uv 29 3uw 13 3ux c9 3g 3uy qy
1on kq 3u9 2q 1n 3ku c 3w 13 ac ca 1og 1a 12 3g 1l9
2xs 13 3uz ni 1aj 1n 2xs 13 3v0
3v1 29 kq 2w4 2l dh 29 3v2 89 jd 3j2
b2 17v 16 jd 1fh lg 1og 3g 4m 29 2w4 29 3sx o6 uf
2ze 29 1fp 1a gu 2l 3v3 1a 1gs 3g 3v4
3c6 29 y5 r8
3cb 29 2rz 2q 3c6 29 y5 r8 32 3bj 3v5 3g gh 1fh
3v6 29 ha c 19e b3 9i eo 3c1 17b wn
3v7 a0 yy ni 5n 159 3g 39d ca
3v8 1a fs 2g 8 4j 3v9 8 3va 32 2l 3vb u 8
hf 2l 40 3z 40 qy
oj 9i 4f 3pc 8w 29 y5 1a 3vc ca 17v ff 12 3g 4a
3v8 1a 2l 3vd eo lh 5q m3 4m 2q 91 gk
42 17t 18 2q 1d5 125 1a 3ve 5q 1a 4a
2h0 29 ha c dk 29 3vf 2q xf 13 j5 3vg mz 3g 3vh
2g5 ni dt 1a vn c9 2l fh 3vi 1n 4z 3va qy
h 1m4 p3 1n b2 130 13 6c wn 17v 9i
3vj 29 3vk
3vl 29 3vm 29 3vj c 3vn 13 3gh ca 5a 3g w1
3r 39h kw 2l 2f1 29 3v2 c 191 5q 3g 3vo ff c9 8 32 3vp
p3 29 w7 1a 1da 2f1 2l 3mw 16 1n 3vn 1a 1d8 3vq 143 9i 32 5u
wz 11t 3vr 1a 2l 3vs 13 n1 3vt ff zh 3g 3r7 t0 9i
3vn 2l 3vu 3vv 15r 29 3vw 13 1g3 5q pw 3vx
3vy 29 1af 1n 3vz 29 1af 1n 3w0 1a 2l 3io 29 zh r8 29 3w1 1a 3ss
3w2 3w3 13 3w4 1bc 3w5 ni 3w6 1a 3w7 15r 1fp 3g 3w8
kh 2l kj kl 2l 3w9 6d 3wa 1a 2x 29 du 3g bm ca r1 7
3wb 2w4 2l 2j6 29 3wc c 3rr iw 13 3sj
3me 29 2d1 3wd 1a 21d 29 3vn 3g 3we 1fh qm qy
3wf 32 3j9 mz 13 ot wn
3wg 29 24s
3wh 3wi 2l 35v 1a ok ni 1vd k0 r8 3wj
283 3wk y5 29 3wg 13 ky c9 3g 2xg 10t 5f ff c9 9i
ac yz 10t ch 2d 32 l4 42 16 34r 13 3wl
3wm 2l n0 fs 2ko 3wg 13 101 2l 3wn 2f ca 32 3wo 4a
1on kq 3wi 2l 3wg 1a mg 3wp 16 5m 13 3wq wn
2zp 2q 3wr qt 393 gu mu x
2aa ff c9 2l 3wg c 2l 2d6 4d 3wi 2nu qy c9 19b
3c0 3ws 29 dl c 3wt 3wi 2l 3me 13 3wu 17v 16 3wv
3wg 2l 393 dt 1a vn
3wi 2l 68 cb 2w4 13 3ww ni 3wg 32 bx 1a vw r8 jd 3j2
lg 3wx 3g 8f 10t 3wy 16 2ep 1xg c9 2l 12 29 2a c 2l l6 32 sc
3ao 1qf w5
3ao 13 9j 1a 2f 3pc 1a ok eo 3v3 1a 3wz w5 3g uf
hh 2l 3hw 2ky 3g 3x0 29 17v 16 mk wn a b c o6 uf
6y 1a 2l qe 29 a c 32 uf eo 2ky 2l 1aj 3g 2xg 1n 2f 3x1 1n 42 1cm
3x2 7 8 32 3x3 a b c 32 3x4
3wh 2w4 2l 3x5 13u 29 a ff c9 8 32 3x6 5q 3g uf
2ky 2l rm 13 3x7 2xs 13 3x8 1a 3ge b3 29 9i 2d 32 1cm
3x9 2l 3xa 32 15x 3xb
2i4 165 29 12n 29 3xc 13 3xd mt 3xe 17v ff 3iy 1a 3pb
3xf 3g 3xg 16 3xh 17m 13u 1a 32 1n pw 1m 32 3xi c9 9i
3xj 5x n9 9i eo hh c 2l 5m 3g 3xk 2ko
3xl 3kg 1gy 2w4 2l dt 1a a b c 32 5u 3xm 13 3ha
3wz 32 17t wn w5 3g 3xn ub 1a 3xo 2oy qy
3xp 29 11y
1n0 1a 3xq 15x 3xr 3g 1us 3xp 1a 3xs 29 11y 3g 3xt
3xu 1a 180 34s 2q 3pu 1fh b3 9i 32 5u
3xv 13 3xw 4a 3xx 1a 2l 185 5a 11u w1 15d 3g 4z 32 5u 3xy 3g 3xz
2fr 2h0 29 26j 11y 1a 3y0 c9 2l k9 32 ap cb qy
3y1 3g 2fe c9 2l 3h 29 3y2 3y3 3g 3xr 13 25h 3y4 1a 3y5 2if 2q o6 uf
1ev 6o 32 2l 3c3 eo 101 2l 6v b2 yu 13 60 ht 1bd 4a
2rx 3y6 1n 4z 3ck d4 r8 3y7 5a 3g 3y8 17v 16 180
yu 3g ys 89 3y5 3y9 kq 3ya 1a vn 3yb 2l 3j9 3yc 3n5 4a
hp 32 1ex 1a 101 2l oy 13 3yd d4 2l 3ye 2rm 13 3yf
1cr 3yg m8 2l 3yh 29 3tj 3g 3v7 3yi 1a 324 13 3ha
p3 3g 3yj 32 4a c9 2l 101 3g 12p 11z wn sn yu qy
33w 1p7 1qe 1a 350 ca 1ag 1a 351 16x c9 9i 42 9i
3yk 29 4z pc
lg 3yl 29 1kw 1a 2l 3yk 32 5u b3 3g 2rs gu wr
3g8 29 3ym 2l3 2l y5 c yp 2le 13 24f 1a 3a6 5q 1a fs ca
3yn 3yo 2l 3gq 15x 3yp 1a 3yq tu 3g 11 13 3yr 1ec
hh 1a 1n 1jd 2n8 2l mp 13 3ys 32 1ry
1vp 3yt bj 2l pw lg 5a 3g 7o wn 32 3av 5q 1a 2f 2g
vj 3yu 5q 1a 3yv 2l 3s 13 1th 1a 3yw 1i6 32 5u
3qh 3gq c 9p 13 s8 30 3g 3yx 2f 2q 3v5 13 k7 3yy 5q 1n ti
vw 1a 2l 9p 29 1ac 13 3yz 16 3z0 2le 3g bm wn
2ak 29 qm 2n8 2nu 1n 3z1 ff 18u 3g c5 ff c9 4f 1of c9 9i 42 9i
1ac 13 2s7 32 5u c9 2l 1aj 13 3z2 wd 32 5u 5q 4f 1n 4g x
42 2d4 2w4 2l 2xs 1a 4a 3dt 29 dl c or 5q 3z3 16x
jm 13 3z4 89 1a 52 15r 5y 3g 39s aj 2l 3r o6 uf
2g3 c5 3z5 4f 2l do 1a 2l 3z6 1ah
2pa 29 1bd
3ce 29 2jc 2w4 2l 2kp 3g 3z7 5q 13 3z8 16 3z9 wn
3za 32 29 ec c 2pa 3g 3zb 11t 1wz 11t jy 9i 29 3zc 9i 29 32 3ic 3ng 13 3l8
191 2w4 1a 3cc 2l uf 3zd 29 15g 29 1gq r8 3h c nw 17v 3ze
3zf ff 5q c 3zg 3a 1n 29 3zh gi 3g 3zi 13 3ja 1aj o6 uf
3zj 15g 2l 2wd 13 3zk 19v 1aq 2xg 1n 1oc
2w4 2l 2m1 3zl 3zm 1gy 1qp 117 5q 3g 391 16x
2m7 2nq zg 13 3zn ca ni 3zo 29 3ek 1a zn 3g 3zp 1ko c9 3g 1xg
58 15r 5y 3g 2kr 19b 8 15g 3g 3zq 16 3zr 13 3zs
1nc bx 1a zg 13 ac uz 5a 3g z6
2pa 2l 3zt 3do c 2l 2d6 3zu 5q 29 gk 143 qy c9 9i
3zv 29 xm 3g 2gt c9 2l 13c 3df 29 3zw 29 5q o6 uf
4m c 2l 3zx 1a 25r 3zy 1bd 13 17m 5 32 3zz 5q 1a 2f ca
2jb 29 15b
2jb 2l 18p 2jc 400 32 2f 401 13 3xo c9 3g 402 qy
403 29 404 c br 11s 29 xm 11t 405 29 km c 5p 35c 29 xm 13 2w4 2l 280 1n 406
407 29 ha c 408 10t ib 1a 2w4 2l 2jb 29 xm c 1b4 29 409 13 2jo
2jb 3g 40a 1jb 13 2mv 2f wn qm 3mw ff 2fr 3g 40b 16 180
2jb 2l 68 1n 165 r8 2gt 5q 3g pw 40c 409 29 3s7 c 33 wn bj uf
40d 17v ff 1yt 1a 2kn 2s5 2l 40e 1a 1n 2a6
191 1on kq 3s7 29 2eu qy 32 5u 1xc 2q 40f 29 2lz 13 40g
dt 1a 2l 40h lr 2q 40i xm 3g 3ii 2zk c 40j 32 3o2 wn
39j 1a 40k r1 9i 32 69 40l 3g of 1bq 1a jd 3j2 b3 7 2d
43 xm 29 40m 2l 1p c 40n cb 3g 40o wn 40p 9i
2w4 2l 4m 2jb 29 xm 1a gh 1fh 409 13 40q 1a 40r 3bb 13 2f ca
40s 29 40t 3g 13y 5q cb 3g 48 o6 19r
40u 29 1qf pc
1n4 c zs 1t1 1mx dn 29 341 1a 2l 40v or 40u 3g 3u ca
hh 1a 1db ow 29 3bh 2l 40w 91 40x 3g 40y 40z qy
6d 1a4 c 2l pc 13 410 13 1hu ni 12z 2l 411 13 dl 1a 412 13 1l9
2w4 2l 413 29 9o 13 414 9i 32 ow 1a 1nt 415
ow 2l 2nq 350 wn eo 3iq 1n 416 32 417 418 13 33v 3zm
3io 304 cb pc 29 dl 1a or 36o 13 3ha bj uf
39d ca 5a 3g 419 o6 2l 41a 19b
41b 1a ms 13 2lo 17v ff b3 9i ni 2w4 2l 41c 1j3 1n 3c3
1cr 36o c 41d 2l3 3g 3h 3m 32 ow 29 pc 1a bm zb 17v 16 180
1g2 29 kq 1a 2l ow 2l 36o 29 2l3 1a bi 2wd 89 41e wn
2rx 41f 1a 41g 41h 32 2f 3fw 29 1qs 29 164 c 3my 3g 41i 3j2
ow 1a 41j 29 41k 3g uf c9 4f h 4f 2w4 1a 2l 3v3 1a 2fb 3g 2zr
wg 29 41l
3v8 29 41m 32 2f 41n 1i6 kw 2h0 1a 41o c9 2l 41p qy
41q 29 t9 13 41r cb 29 13u 1a 91 gk 41s ff 3uw 1a 41t
ll 13 41u u2 c 41v 4a 2w4 1a 1d8 hh 2l 41w 1a sz b3 3g ti
41x 3g 2xs 1a 3cx c9 19b 1on kq 41y 13 tc 41z 16x
3sk c9 13 420 4a eo h7 2l 3tl 41y 13 35c 1a 421 1cm
41r dl 1a 68 91 t4 29 t9 13 5p 5q 3g uf 8 422
2d4 423 3nz 29 t9 1a 2l 280 1n 424 425 3g 426 1a 1n 2du wn
2kr 21k 29 427 29 jc 1a 428 1n 29 t9 3g 429 wn bj uf
13c 32 5u b3 2w4 2l 41r dl 1a 1vd 41y 13 42a 3ux 17v 16 180
wg 13 vx 32 5u 9j 2l h7 29 42b 13 2h0 1a 1ea 42c qy c9 9i
42d 4a 4m 2w4 29 xa 29 1af 1a 1n 32k wg 29 41l 3g 42e 29 17v 16 42f
1tn z6 41m 2l h 1m4 lg 9j 3g 41x 1ec
42g 29 42h
42i 29 42j c 42g 13 42k lc c9 3g 2w4 29 9j o6 uf
2l3 29 13y 42g 2l 3wm 32 2l 42l 42m 42n ff 42o 29 17v 16 17x
42p 13 21k ht 42q 1ko ni 3t8 lc 3ck 42r 3xl 3gd
42s 29 t4 1a 2l 3vt ff 1bt 3g 3ob ca 5q 3g 2mr 4z
3gu 42t 138 1lw 1a 2l 42u 1ec 42v 89 uf
c7 1s8 c 3dr 32 2f 2g3 3c3 c9 19b 32 1z9 2f 2ko
42v 2l 2ke 1a 42w 42x 1a 42y eo 13j 3hj 2l 42z
1on sa 3ih 29 uf 42v 13 3hk 1a z6 3tj 3g 42i 29 3ws 29 dl 1a 27e wn
67 68 cb 430 3w5 40p 1a 2l 431 8
p3 29 1e8 1a 2l 432 13 o0 433 29 3u4 3g 1hn 42 16 27e ca
2ke c 2l 434 5q 9i eo 435 32 5u 436 m3 xm 2l o9 o6 uf
lg sa 2w4 2l 437 3r 42k 29 1be 13 3rp 438 1fs 439 32 3iu 4a
43a 29 2n
43b 4a ow 2l 5y 13 43c ca 17v 16 1xg
43d c 1u7 1fh 5a cb 1a 3p 32 43e b3 3g 2xg 1n 32g c9 9i
7d 4a 12z 3g 43f zg 29 43g 91 2f 11b 32 1zr
1cr ow 2l 21k 1n 43h 1ag 1a 43i 13 za yr 1fh
2n 1n o0 b3 13 43j c9 2l 1b ff 12 3g 2f x
1mx ow 2l 3h7 13 2xs 1a zg 1a 43k 1v4 17v 16 180
43a 32 43l 1a 2f wn b3 1a 2l 3hp 1dw 2n 3g ti
43m 43n 43o
43p 13 43j 1iu 4f ow 2l 2d1 43q 13 3bq 2n 13 3pk 2df 1x2 qy
2ig 2l 3ni ff 2mc 13 2f wn 12z 1n 3fw 29 36n 3g fh 1a uq 1a 43r 2xg 1n 43s 180
4m 11t 3rf 29 zg 2l oy c 43t 29 43u 32 2f 43v ca
ow 29 g9 1a 2l gf 43w 3g 43x 43y 1t1 ca
43z 29 440
3yx 29 441 1a 3id jc 2w4 2l 442 29 43z 1a 443
52 89 444 1mw 1a 1fj 3t5 7z 2l 14r 2rv wn
dk 29 ec 1a 2l 39l ak 13 445 3ti 29 3u4 3g ee wn
446 1n 447 1a w1 ni 101 3g 448 c 441 7 8 32 3d1 1fh
449 13 3qd 16 ot ca c9 13 ac 44a 3g 1l9 c9 9i 32 5u
167 13 33w 1ag 1a 101 1n y 2x r8 h0 13 44b 1a nw 5q 3g 3cl
44c 1a 2f 44d qy h4 13 44e lc c9 9i 42 9i
ak 29 44f 2l 44g 1a 1k1 44h 1fh 44i qy
44j y 8t 44k 4r nv m8 2l 44l 32 yp t0
lg w5 1a 1dc 444 1fm 5i c 44m ca y5 3g 18a 16 n0 41t
3q9 29 dx c 44n kw 2za 2l 3lz 1a 44o in 13 44p
22x 44q r8 3id dw 29 9z 2q 44r p7 13 44s 101 29 44t 3g 1xg 12 3g 4a
44u 29 du
407 29 1qv o6 uf 101 29 125 1a 2l 403 3g 1af 1a 180 44v 3g 44w ca
44x 2l 3qt h7 du 3g 44u 7 32 44y lc
lc ni 101 2l 44z 32 159 1a 450 c9 9i
2wf 451 2q 5p 1ib 1a 1af 11t t4 3g uf kg 8
125 2l 452 453 13c 454 c 1gk 3g 455
du 29 1me 3g 2v 1a 456 4f 1n 2oi 36v 1a nj 457
2za 3g 3le 9i 32 17t ca 5q 29 1gj 2l 458 459 1a 3ss
101 3g 6d du 13 45a 17v 16 180 c9 2l 45b c 29 vk 3g 1m9 qy
du 29 45c 1a n0 3jt 2zf 13 ac 45d 3g 14g 16 dp c9 8 32 1cm bj uf
lg 1lw 101 2l 3r y5 1n 13u 4f 29 du 29 45c 1a w1 c9 9i 32 3em
3nk 1a ok ni 45e 29 3h 3g 1vd 101 1a b2 5q 13 1vu 1a uq
h7 4k sn du 3g 44u 16 1b9
45f 29 lq
1mz 13 ig 1a 45g 17m 2if 3mp 3g 45h 32 2f wn
45i 2l 45j 3o1 3g 45k 5q 1n 1dy 1a 3af
hh 91 3pk 45l c9 2l 45m 29 1bq 1a 45n 2kr 45o 29 3o1 29 a o6 uf
45p 32 cb 3bj lg 3o1 2l 1vd 45g 2q 8y 45q 1a w3
45r 29 2n 2l 45s c hh 45t 1a 2l 2m 29 45u 1n 4z
9j c 45v 3g2 13 45w 32 yp sa c 1b3 lg 45o 3g 2w4 13 xa 1a 45x
2rx 3xc 2l 45y 29 24b 1a 45z 44d 29 460 3g 3up
2w4 2l 3q3 1a 45s hw r8 2e 29 1yt 13 461 32 4a
1cr 462 15d 29 i2 2l 56 4f 3j7 29 12z 29 il c 1eu
18e 1a 463 12z 3g 464 3fw 29 h3 c 465 13 466 12s wn c9 9i
or 3o1 13 467 468 32 17t 32 12z 2l 469 42 16 1yi
46a 29 46b 2l 3ie 3qt ca
kj 29 46c 1k3
46d vh 1a 46e 2w4 2l 34v kj 29 46f 13 1k3 lc 46g 1a fs ca
1jg 29 46h 11t 1tz 29 3iu 13 1gq 1a 1n0 46i c 46j 2f 1ko 9j 9i
1k3 3g 46k b3 m3 367 11t 3hd 2q 3xy 29 gg 3g 46l lc
1on 38r 2w4 29 1k3 2l 46m 1n 46n 3d9 3c1 7z 13 31f
46o 1a kj 29 46p c 1ks q7 29 46q 13 2f ca 2q1 13 46r 3bd
p3 2l 46s 1a 2xs 13 46t cb o6 8b 22h 32 46u 4a
46j c 2l 46v 32 gh wn eo 1be 46w 46x c9 2l p3 29 ah qy
46y 13 3hi ni 6v 1my 46z wq c 470 32 1aw
2fa 13 471 40p c 2l l6 eo 2lf cb c 2l 3ge b3 3g uf 1a 1ew 4z
3qp 2w4 2l 46j 29 472 1a vh 29 dl 29 21k 29 kj 1a 3pj 5q 1a 2f ca
ng 16 1zb 2xg 3g 470 17v 16 180 32 5u 40p 91 4z
3io zh 3g 473 11c 1a 4v 32 2o4 17v 16 180 cb o6 uf
2f9 29 9k
474 32 fs wn 475 29 9k 13 476 5q 3g 3up
477 3g 478 1af 1a kd c 479 29 47a 3g 47b 16x t0 o6 uf
47c 2l 47d n3 4a eo 47e 29 47f cb 2l 47g 13 47h 1a 47i
2f9 m3 47j r1 l5 l6 8 oi
9k 13 2f9 cb 47k 11u 39h 5q 3g 4z ni 13u 1n 3g 47l
109 101 2l 47m 47n cb 13 3qd 16 47o 47p 13 3xl c 3ah 3e9 1fh
47q ub 29 3cp 2l 47r ub 29 25a 11t xa 1a 47s 32 5u
1g6 3g 2mx 1a 1jn n4 2f wn 47c 1n 3h y 3h 32 uy 1a 3yy
3mv 4a 9k 2l 3ep 16 32r eo 47t 2q 17x li 2l 2ad 29 1a4 qy
47u 2f9 2l 47v 29 10r zg r8 32 3ki 13 mc wn
c6 47k 4f c6 2qc 4f 29 47w 9i 32 3ib wn x 32 47x 3g 47y
2w4 2l hh 13 9k 45t 29 5q 1a 1n 47z w5 32 2f 350 wn
fu 13 480 2vx
481 482 1a 2l fu 13 480 1xr 3g w1
483 29 484 hw 2l 52 32 1cl 40y qm 29 4z 485 ff 200 9i
1cr p3 3g 14t 4a fu 2l 1vd mb 10t af 19y bj uf
486 2o1 lc 40p 91 487 15y 13 12 1a lc 488 1n 489
lg 48a 13 48b 2w4 2l p3 29 dk 1a ee 48c lc 5q 1a 4a
1gk 3g b2 qm 13 48d 2df ni p3 2l 3qt 35h 13 48e xa 1a 3pt
138 38t 1a 2o1 4a 5a 1a mg 6a 68 cb 48f c9 9i
lc ni 1hn ff 5q 1a lg 5a 2l 48g 4a 17v 16 2cn 13 35b 2ko
5a 2l 13j n4 1t1 ca t0 o6 2l 2d6 350 48h 32 48i t0 1uq 1ax 1ec
2w4 1n 3fo 13 2f 3bd eo 35h 13 3pt xe 3g 48j 2ik 1ge 1a 48k
484 hw 2l 3w 13 ac 6a 32 68 cb 3p0
56 9i 4f 48l 2xg 1n nh 12 3g 48m 180
48n 29 dm
48n 29 2d1 dm 1a 48o 29 4z 130 3g 45n 17v 16 fs 2qg
48p 2l 48q 32 48r 1aj 1a 48s 6c ca c9 9i 32 5u
48t m3 48u 48v 13 48w 2l 1s5 c 3t9 lc 5q 1a 4a
1kq 13 48x 1qs 2q 4m c 2l 48y 1a 48z 13 490 130 3g 45k
130 2l 491 2as 5q pw 492 29 493 29 lc s7 1a he 16 3h4 ca
494 lc tu 2l 495 29 130 o6 1h3 1n 48p 29 1ru 3g 14a la 5q 3g gk
2w4 3g 2xs 1a 496 c9 2l 497 498 1a 499 aj 29 17w 29 17v ff 49a qy
49b 3g 49c bj 21l p0 21k 2l dk 1a 49d
1x9 1a gu 2l 2p8 1n 49e 49f lg 5q 3g 2oo 49g 1a 49h
49i 48w 1a i8 3g uq 5q 2l uf c9 8 32 3ir 3bd
p3 2l km 29 ah 1a 24b 13 1p1 6v 49j 29 xe 3g lc kg 32 cb 397
2w4 2l 49k c 49l 13 tc 129 48o 13 49m 1a 16v 4a
49n 1ef 29 49o
36p 125 1a 49p 1i6 39j 1a 2jb 2l 68 1n 37z 1im 4u 5q 3g 4z
329 1aj 1a 49q 4z 32 49r 2l 49s 49t
109 2jb 2l 49u lc ah 3g 49v 1b 9i 32 69 49w
qn 2l 1lu 1bq 1a 49x 13 49y hh 91 3c0 1a 2l 36q 29 dl 1a ee wn
49z 29 3jy 2l 34s 13 hp lc 89 1a 4a0 4a1 13 4a2
4a3 2l nh 89 1n pw 2jb 29 4a4 o6 uf
4a5 3vs 29 kp 4a6 qn 3g 2pz 13 2bs 4a7 13 4a8
2jb 2l 4a9 13 or 164 4aa 2rx 4ab 13 4ac lu 32 in 13 44p
qn 2l 4ad 1iu 4f 192 32 5u 2mc o6 3io 4ae wn
lg sa 2jb 2l 2o3 4af 13 uo b2 4ag 13 280 1n 4ah wn
4ai 4aj 10t 82 29 4ak 29 ah 3g 4al b3 9i oi
3c0 3m 2l 4d y 36q 13 4am 4an wn
xe 13 4ao 5a
p3 2l 4ap 13 3kv 1a 4aq uf xe 13 4ar 1tp 13 dq ca
4as 29 4at 2rt 4au 4av 29 2rt 4aw 29 4ax
4ay 4az 1a 4b0 wn xe 15r 3iu 1a 3ob wr c9 9i 32 5u
np 16 3k3 2ik 13u 1n 4b1 32 2l 4b2 t0 o6 uf
2dd p3 2q 4b3 29 t3 29 xe 13 4b4 11b 32 5u 4b5 ff 4b6 3g 4b7
4b8 4b9 29 3rf 29 t3 2l 3ep 16 4ba 1a n8 4bb c 4bc
3c 2l lg xe cb o6 13u 3g 4bd zb c9 4f 13 4be 5q 3g 9n
3tb 29 kq 2za 2l 3h ht 40q 1a 416 2gz 1a t3 13 4bf 4a
3mv 4a 4bg 13 39h 12z 3g 3gi c 18a 16 2rl 13 4bh
4m 29 zf 29 4bi 1a p6 2ni
3mp 8w 1a 3hw ow 29 4bj 13 qn 3g 4bk 29 3y4 1a 4f 4bl wn c9 9i
xe 2l 2bp b3 9i 32 159 17t wn eo h 1m4 1eq 42 32 2l 1er
4bm 29 6y
3wi 3g 3cq 29 2jc 2w4 2l 101 29 1vu hi 13 304 ht 2lz 1a 4bn wn
4bo 4bp 4bq 4br k3
4bs 6j w5 1a 4bt 2ko c9 3g 4bu 4bv c9 9i
2lz 2l 4bm 29 6y 32 4bw 4bx 1a 2mv zt
34s 1a 4by ni hi 2l 4bz 4c0 6y 2l s7 29 2rz 1a 4c1
4c2 13 4c3 3wi 32 2l 4c4 29 2kp 15x 4c5 fs wn
3d1 1n o9 16 4f 3ei 29 4bs 4f 3g 4c6 zb cb o6 uf
1on 1eo 4c7 1a 4c8 ni 3wi 3g lg 2lz 13 36g 1a 4c9 wn
4ca 42 16 4cb 8 32 1x5 11t 101 2l 3nz c 2xg 1m4 4cc ca
3c0 3d3 hd yy ni 38t 29 38u 1a gf 4cd 3g 1mr wn
o9 16 1p 2l 2h9 5q 3g uf 132 4ce 3g 1of kw 1a 25g w5
2w4 2l lg kq 2j6 10t 283 eu 29 ec 1a ee ca 5q 1a 4a
38t 29 3h
lg 404 29 2h3 13 4cf 16 ju c9 2l 4cg 4ch 29 3u4 3io 3h o6 uf
4ci 29 2w4 2l 3iu 13 47k jc 4cj 1a 1k1 101 29 1gq r8 4ck
6w 13 304 3hi 1bq 1a hf 1a 2l 1vd or 4cl 3g gu 1fh
k9 13 4cm w5 cb 91 4cn 11t 32m 1a nj 4co 2il 1a 4cp ca 32 5u
vw 1a 2l 4cq 1a 2gt 5a 3g yr zb kq 29 k9 13 3i2 b3 1b3 ti
1uq 1aj 3g js fs 4cr 4z 8 32 2w4 2l 68 cb 350 16x
101 2l 47g 13 4cs zg 29 4ct 1a mg 5m 13 1cm
4ct lr 2l 3si 1a 2mc 13 4cu 3w r8 jd 1fh
6d 1og lr 2l 404 29 2h3 15x 4cv t0 x
3j9 35s 16x 2w4 1a 101 2l 4ct 29 4cw 13 2pj ja mq ym
4cx 4f 29 4cy c 4cz cb 3g 4d0 42 16 3uu 1fh
lg 2oy 4d1 2l 3m 1a 180 32 2w4 2l 2da 16 3iu 2f ca
4d2 29 9f 4d3
2xo 29 2yo 2l 4d4 3g 4d5 236 30f 1a 455
2w4 3g 4d6 4a pc 29 4d7 2l 4d8 11t 4d9 13 14r 4da
4db 1a 4dc 82 2l 4dd 3g 7m oi 32 4de 2l xf 29 1kh 13 4df
4dg 13 4dh 2w4 1a 2l lg mp 3g h 1a 1n 4di 1bi
dt c 4dj 16 1jg 4dk 4dl 5y 13 3ph 3iu 17m 1i6
3vs 39e 29 2fa 13 4dm 4a 1be 2k5 29 4dn 2l 3w7 15r 3l1 9i 32 4do 4a
4dp 2l xf 1a 2f 3sq 4dq 12b 16 1n 4dr bj uf
l4 16 fs 1be 13 4ds ni 2k5 2l 3mw 16 1n 1ma ff 97 c 4dt
42 4f 4du 3g 4dv wn c9 2l 4dk 32 5u b3 qy c9 8
1mx p3 29 4dn 32 2w4 29 2lf 2l 32k 4d3 c 4dw 13 1s1 ca
26h 1gs 3g 4dx 4a kq 29 9f 2l 4dy 4dz 32 15x 4e0 3g 4z
1g1 2l3 1a lg 1ew 3g 470 c9 2l 48y 1a 4e1 4e2 1ec c9 9i eo
4e3 4e4
4e5 ni 3ni 32 3gt 1ti 29 2a c 2w4 2l 1ks 4e6 13 2f 1fh
2m5 29 4e7 1n 4e8 1n 12 3g 4e9 1po 2w4 29 4ea 1a fs ca
4eb 1zv 3g 4ec 125 4ed b3 13 4ee ym
4ef 2l 4eg ki c 2l 1g 6d 125 29 9s 13 2j t 32 1cm
4eh 2l 1ge 4ei 46w 3yc 3qa 13 4ej 2if 16x
4m c9 3g 2h0 29 4ek 1e
125 2l 1vs 1a 4el eo 2w4 2l 4em c 2l l6 32 4dv wn
4e3 5q 2l 1aj 13 4en 5q c 2l 2d6 y5 29 5y 1a 2e6 13 4eo 5q 9i 32 4ef 2l nh
4ep 29 4eq 13 1b0 2jc 1a 2l 2w4 1n 4er 16 jr 32 2o4 17v 16 fs wn
3ov 4ef 2q 4es 4et r8 29 12d 13 3wp 16 4eu
2w4 2l 44o jq 13 4ev 12o o6 109 4ew 32 4ex 4a
h1 7 32 69 4ef 2l 48g 42 16 4ey 13 4ez
2rp 29 oy
kd 29 1oe c 4f0 3g 4f1 1a 1k1 2rp 1a 2rq
3oj 2l 13u 1n 3g ie 29 4f2 il 13 4f3 2aa 13 4f4 wn
2mu 3g 4f5 5q 3g 1t4 lg b3 10t 1n 3yz 16 4f6 c9 9i
4f7 29 35v 4f8 29 2k5 3g 4f9 29 rl 3g 4fa 2ko 32 69 zg c 4fb 1i6
32m 1a 4fc 3fw 29 1qs 3g 3ln 32 2ob 13 k7 3fx 1fh
3pc 2w 4fd 2n 1n yk 5a 3g 2e3 vn
36n 2l 362 29 3ky 1a 4fe c 4ff 13 17c zd ca
3rr 4fg 5p 5q 1n 4z 15r 1gj 29 2zv 3g 1e5 13 4fh 4fi wn
3os 29 sa 2fx 4fj 29 2s6 3g 3si 1a 4fk
4fl 3g 4fm b3 29 35m 1a 4fn 452 3k1 ff 2pa 3g 4fo
4fp 2q 4fq c 2l 26g 1a 68 8y cb 2s6 13 2bo 5q 1a 180
3xw 4a c9 2l 2rp 13 1y1 15a wn dn 29 9k 29 4fr 9i 32 5u
2qq 41k
1zv 29 4fs 1a 2l 3ni ff 5q 13 ds 1a 2qq 32 5u 4ft 41k 3g uf
2nw 1a 4fu kq 91 11p 29 2jc 1a 2l 4fv 32 2f ca c9 9i
1mp 29 2w4 2l 32 1f4 34s c 29 1h5 13 4m 4fw 35o 29 vw c 1jm
h 5x 4fx c9 8 32 2w4 2l 4fy 4fz o6 101 1a 3x6
17b ca r1 l5 2gs 2bu zb nv 32 5u hf 3g 4g0 1fh
101 2l vh 32 9k 29 164 1a uf dh 1a 6v 304 ht 3ni ff 5q 13 2bu zb c9 9i 32 5u
4g1 1j7 2w4 1n lg sa dh 29 3v2 c 4g2 3bd
4g3 dl 29 7g 2qv 13 4g4 29 1af 1a 48e 3pt 3fo 13 lc
4g5 32 3p7 1n 4g6 1f2 iw 2l 4g7 4f 4g8
4d 3c0 1a 1q7 2qv 2l 2xg 4g9 97 c 32w z1 wn
9i eo y 4ga 1a sv 4r c9 9i 32 sc ni 3qh 15r 4gb 1a 2l 19r
4gc sn dh 1a 2l 4gd 5a 3g 4b5 16 2mg 17v ff 12 3g lc
4ge 29 3bb
4gf mt 1n 4gg 5q 29 2f2 4gh hh 3g 4ge o6 uf
4gi 1a 2l tc 1a 1g7 4gj 1mw 3gd 32 5u t0 4gk ff xm 9i
2w4 2l 1on 4gl 29 u2 o6 tc 29 4ge 1a 2d1 23u 1dp 13 14 mk 3bd
32w zb 15d 3g 4z 32 4gm 4gn 13 4go 1bq 1a 3wu 3k9 3g 1l9
lc ni hh 89 4gp 1n 1ry 4gh 29 3q2 3g 24b 1a z5 17v 16 180
4gq 1a 2oi 4gr 29 b3 1n 14a pk 4gs 29 4gt b3 1n uf
3x5 3a 29 2xs 13 1tx 2w4 29 1gq r8 4gu c9 19b 8
4gv 4gw 29 2d1 4gx c 4gy 29 1uo 1a 1fj wn 4ge 13 3gv
4gz bt jq 3g 3dw 42 16 180 4h0 2mb 23u 1dp 3g ti c9 9i
2w4 29 1a3 b3 9i 32 5u 1wa 2l 4d 2v 1a 1n 4z
b2 5q 13 4h1 4h2 3g 4h3 1a 13y 32 1n 1er t0 o6 uf
2w4 2l lg 4ge 13 4gy 1a 2ij h 4f 10r 3bb 13 32 2xs 13 4h4
3ig 29 4h5
4h6 29 9k 1a 1yl 2w4 2l 4h7 zg 32 5u b3 1a 1v7 13 4h8 1a vn
30x 13 4h9 q7 13 4ha 8b 2l 4hb 1a 4hc cb 29 2pn 1a 2m 29 5v 3g uf c9 8
4hd 13 4he 9k 13 2gt 2w4 2l 4hf 13 4fh 4hg 5q l 3g 4hh 9i 32 ns 4hi
1sc 13 4hj 1a 4a 4hk 2l 109 1xm 5a 2q jq 3g 4hl 32 4hm 1x2 qy
4hn 1nb 1a 4ho lc ni ow 2l 4hp 29 4hq 1a 4hr 32 4hs 13 1c2 wn
do 1a 2l 2xg 1n 4ht c9 8 32 4hu 2w4 1a ow 2l 2xs 13 4hv 5q pw 397
2bu 3cs 19b 2xg 1n 4z 32 5u 4hw 13 1yw 2bu 3cs r1 9i
lg w5 29 4hx 13 1v8 lc 1a 2l 4hy 3pc 29 2q3 13 1g4 5q 32 ok
3ig 32 2l 2xs 4hz 29 143 c 2l 2d6 ky tu 1a 4i0 143 1a 4h3 19r
4i1 3g 4i2 4fi 4i3 1xm 5a 29 4i4 4i5 2l 4i6 bj uf
ow 29 4i7 2w4 3g 4i8 2d1 h3 1a 2l 4i9 13 4ia 4ib 3g 4ic
4id 29 1p8 9i 32 29 4ie 13 4if 1n lg 9r cb 2l 4ig 49w
2em 2q 4ih dt 2l 1es 13 lc 1xc 32 48a 13 4ii 2cs 36n 29 143 32 fs ca
4ij 29 4ik
4il 1a 4im 4in 2l 4io 4ip ff 4iq c 4ir 29 4is 13 4it qm pw 4iu
p3 29 2xs 1a 28x 4iv 2l 4iw 1a 4ix 4iy su 29 1ze 13 4iz 1fh 32 5u
1pe 3g 4j0 4j1 4a lg 4j2 2l pa 13 1n 4j3 32 89 4j4 wn
4j5 3g 4j6 4a c9 2l 4gk 16 1n 4j7 3g 4j8 t0 1a 4h3 19r
4j9 13 4ja p3 2l 4jb 2pa 4a 4jc 4jd 29 jc c 2l l6 ni he 16 47g 13 4je
18p 2jc 2w4 29 4jf c 37l ll 2l 2ws 29 tc 1p6 1p7 4jg 1e
1cr b2 2xs c 495 29 4jf 13 4jh 4ji 1qs 2l 3q0 13 359 7s 4a c9 7
4jj 1a 2l 4jk 32 1n 4jl 32 1n 4jm 3dg 3g 4jn 29 17v 16 4jo
4jp 2l 4jq 13 4jr 2e6 2l 4js ni 4jt 4ju
hh 1a 4jv p3 2l 4jw wn c9 2l 4jx ll 29 ah qy c9 8 32 4jy
4jz 3g 4k0 11 3qn zt 4iv 13 4k1 32 29 4k2 3g 46l 4a 32 33w
m8 159 2l 362 29 3ke 1a p3 29 1p 29 4jf 3g 4k3 5q 1a 180
1g1 4k4 29 3rc 2l 4cg 4k5 b3 3g 3rq 32 4k6 ca 42 9i
4k7 29 4k8
4k9 1a 2fd 4ka zt 4kb 2q 4kc 29 4k7 3g 4jh 4k8 3g 2oe 16 4kd zt
lg 3rv 2l 1sp 32 4ke 3hg 13 4kf 32 4kg b3 1a 3ss
4kh 1j4 1v7 1a 4ki 32 2f 4kj 4kk 32 ok qm o6 ti
1cr 3h 29 4kl 3g 1on 4km 29 3iu 1a 3k1 ff 4kn 3g uf 5q 1a 24b 13 4ko
4gq 4kp 29 kp 3rp 1qe 29 20g 4kq cb 3g 4kr 1a 4ix 4ks wn c9 9i
hh 3qh 29 4k7 2l 1e4 29 2il 1a 4kt 89 4ku 16 3iw 4kv ff 200 qy 32 5u
101 2l 3x9 29 4kw 29 4kx 13 4ky 2rx 4kz 1n 4l0 4l1 1a 4gu
4l2 4a 4l3 29 4l4 13 4k7 3g 4dj 16 4l5 wn 32 5u bj uf
4l6 5x 2nu 2l 1sh 3c 29 3qi 1pf 4l7 1a 1ew 4z
4l8 29 3iq 4k8 1a 2l 4l9 1a 1e4 29 4jf 3g 304 cb 3o2 wn
3km 4cz 3bt r8 4la k9 2l 4lb 4lc
4ld w5 29 ah 3g 1lw 32 2f 4le 16 4lf 13 4lg 5q 3g uf
4k8 2l 4lh 4li 29 4lj 32 2f 1e4 29 43i 29 dk 1a he 16 4lk 1t1 ca
4ll 3my
4lm 29 4ln qy 2jc 2w4 2l 21k 29 4lo 1a nj 1on 4lp 13 4lq 1a 4lr
4ls 29 2ed 32 4lt 4a lg 4lu 2l 4lv 13 4lw 4lx 1zx b3 qy
3iq 1a 2l 4ly 3g 4lz b3 29 68 4m0 1kq 2l 4m1 qm 13 yk
4m2 2l 4m3 32 4m4 4m5 4m6 3jr 13 4m7 c9 1n 5y 29 gj 32 4m8
1p3 1a 4m9 2w4 13 2n8 2l 4ma 91 pw 3io 4mb r8 32 4mc
236 30e 4md xf 1a 37g 13 4me p3 2l 4mf 29 re 13 2nq 4mg 3px
52 13 6v 1ax 4h3 1a 1ag 1a 2l 4mh 29 298 3g 4z b3 o6 x
4mi 1a ok 32 2l 4mj 3xb eo 2w4 2l 4mk dl 1a 8k pc 13 4ml 5q 1a 4a
qg 3g 4mm 2jc 2h0 1a 32w 1fh c9 2l 1kq 13 1y1 4mn 16 4mo wn 440 qy
101 2l 4ca 42 16 re 13 4mp 129 cl do c9 o6 4z 32 32 448 c 1cm
w5 2l 452 1a 2f 5a 13 4mq eo 1t0 13 4mr c9 2l w5 4ms b3 ff c9 9i
4ln 13 4mt 4f 1wz 4f 3x9 29 2w4 2l 4mu 4mv 13 4mw wn
4m 1n 41y 13 2lo dl 1a 2l sn xf 29 4mx 13 4my 67 68 cb gg 13 vx
4mz
4n0 4n1 13 4n2 32 4n3 c 4n4 4n5 2l 4n6 13 4n7 1iu 4f 4n8 4n9 4na o6 uf
2q1 o6 uf 4nb 29 4d3 1a 2l 1tp 2q 4nc 29 4n1 3g 4nd 1a 4ne
4nf 29 1gj 2l 3hl lg b3 10t 1n 4n0 4ng 13 350 262 ca 17v 16 4nh
4ni 29 1nb 1a 4nj 9p jk c s7 2q 4nk 4nl 29 2qh
4nb 2l 2cn 13 4nm 5q pw 4nn 13 4no 4np 29 40m 13 4nq c 42q 1ko
1on kw 4nr 13 4ns 3tj 3g 2ya 1a 4n0 4nt 13 4nu nb 3dx
4nv 1a 2f 11b 32 5u p3 1a 4nb 2l 2o3 4ew 32 47g 13 3rs 1a 4je
4nv 1a 2l 9v 4n0 5q 29 uf 4n1 1a ok cb 7
3tj 2l 2s5 4n1 13 4nw wn eo 2rx hh c 4nx ni 4ny 17v 16 1cm
4n2 3g 4nz 89 1a 2l 4dk 13 4o0 4o1 29 vw c 4o2 1n 29 5y 13 4o3 19r
94 4o4 4mz 2l 5p 24b l 4o5 1p7 bi 4o6 13 4o7 4o8 4o9 2ko
4oa 29 kh 4n1 13 4ob 1a 3yy c9 2l 3tj 32 lg 4oc 1a 3k5 3u4 o6 ti
3m 29 4od 3g 35m h 180 c9 8 4nb 2l 4oe 2w4 1n 4n8 4of
4og 29 4oh
4oi 1a 4oj 4ok 29 4ol o6 2w4 2l 2x 32 5u 2rr 29 4np 32 4om ca
4on 2q 3sq 4oo 29 164 1a 3dv 2kj 29 4op 3g 426 1a 1n 4oq ca c9 9i
4or 24h 3f7 29 4os 2l 4ot 11t 4ou 29 2qv 13 2xg 10t 1n 4le 16 4lg
vj 3yu 5q 1a 4ov 29 4ow 29 4ox 1a 2l 3qt 3w7 15r 4oy xx 29 4ow 3g 1mf ca
2qh 4oz 329 29 3lo 29 4p0 32 1pv 1j0 1a 4p1 b3 159 o6 uf
w8 1a 4jf 13 47k 200 29 4p2 3g 4p3 lc 5q 11u 25r 2ey 1qf
109 4p4 2qh 29 3h5 1a 4p5 241 29 4n6 1a l 2w4 2l 2ps 29 4p6 13 4p7 1a 2l 1hx
1on kq 4p8 29 4ow 2q 2d1 4p9 3g 4pa 4pb 4pc 3g 4pd
km 2q 4pe 3kr 6d 4pf c 13u 4f 3g 4pg 16 4ph wn b3 1ec
vb 1a 2l 4i9 4pi 32 4pj 4h3 32g eo 4pk 2l 1vg lg 5v 13 4pl wn
2rx 6d 3do 1n 4pm 4pn 4po 29 4pp 3g 4pq 5q 1a ok
4bs 2za 29 4op 1n 4pr 4ps 29 4ow 32 4pt kq 13 4pu
lg kq 1a 4pv 32 5u 40p 91 4z eo 2w4 2l 4pw 29 4p9 13 304 3f7 1a 4px
2qv 29 4py
2ky 29 4pz 3g 2mx 1a 2n7 3rf c 2l 3k1 ff 4q0 4q1 3g 1no 1i6
101 3g 17b 1ko fm 13 3c 3g 3ky 1a 4q2 40k 17v 16 180 bj uf
2ig 29 1ag 2l hi 13 4q3 32 4q4 1a 2kn 2oo 2ky 13 4q5 1bc 159 vn
4q6 4q7 2l 4k 3hw c9 2d 32 3hz 1bq 1a 101 2l 3r 29 17v 16 4q8
4eb 4q9 3g 2fr 10t 1n 4qa 1a 3s2 2l h 8 32 4qb 2f ym
13c 2l 2jb 29 z9 13 25h 2ky 32 1ex 1a 2za 1n 4qc 1a 38c 5q 1a 4a
25h 164 101 2l 2jb 32 29 4qd 13 4fr 29 17v 16 4qe 13 4qf 4i2 28a
lg 3iv 2l kq 1a nj 4qg 4qh 29 143 2l d4 o6 4qi 48n o6 4qi 4a
2fr 3g 58 o6 ti c9 8 4m 32 fs 2l 3wu 4qj 1n 4z
9i eo 4qk xm 1a 1n 4ql 2f 2jb 3g k6 13 4qm 3iy cb 2l 1ev 4qn 5q 3g 32g
2qv 32 2l 3l1 ff 3iu c 2l 2d6 ys 89 4qo 32 lc 5m 29 4qp ff c9 4f 1n 18m
4qq 29 kq 2l k3 o6 13u 3g 1vu 28a 32 1n pw 2za 2l 21k 29 k6 13 2ky 29 1uo 1a 4qr
4m c 2l 2w4 3g 3wh 3wi 1a 3m 29 4qh 13 4qs c 4q2 3bn ca
25h 32 5u 4qt
4qu 29 4qv 32 5u 4qw 3g 4qx 29 4qy 1a 1n 4fw 4qz 32 4r0 ca 1km 3g uf
4r1 1a 1fc ff dh 3g 4r2 1mx 3ta 2l 2yo 1a 4r3 13 3eu 1l3 32 180
4r4 29 4r5 2q 5x 4r6 1a 4r7 1t1 mt 4r8 3qk o6 1q2
1a 1n 1jd oy 2l 34v 3wy 1j7 4id 13 4r9 17m 1s1 ca
4ra 1a 4m9 2w4 1a 4qv 2l 9j 29 4rb 2l 25h 5q 7 32 69 4rc
4rd 13 4re k9 13 18g uq 1p7 4rf 2l3 29 jc 1a 4rg 13 37 91 4rh 17v 4ri 1ah
1l5 13 4rj 32 lc 4rk c 4rl wn 2w4 1a 2l lg w5 3g 4rm 16 2l 4rn
1cr 4ro 1n 39d ee ca ni 25h 5q 2l 2xg 1n wd 5q c 2l l6 32 1vo zb
3uv 1a 4rp 3g 4rq 11t p3 2l 3ie 4rr 13 2xs 1a 2f 3yc wn
t6 1fh c9 2l iy z9 9i 32 5u 4rs c dh 13 3ui 1a 2l iw 3g 7m c9 9i 32 5u
6d 5a 3g 4rt uz 32 sc cb o6 3uv 3g 38k ok c9 2d 32 101 2l 24b 13 4ru
1s3 lc 5q 4rv 3g 4ea o6 uf 17v ff 9j 3g 4rw 1a 2l 3ep 16 uf c9 9i
4rx 4a 2w4 2l g3 13 1n0 4ry 11b 32 437 3r 4rz 1a 4s0
4s1 29 4s2
4s3 32 4s4 3p3 2l 4s5 4s6 1a nj 4s2 29 4s7 13 1la
4s8 3g 4s9 13 4sa 3ck 4jv 4s2 2l ad 29 3q2 13 4sb 32 2d4 ca
4s1 1a 1d8 hh 2l mz 13 4sc 1a 1n 4sd 4se o6 4sf
4sg 2l 4sh 32 29 4si 3g 4sj vw p3 2l 4sk 4sl 1a 3k5 32 4sm
4sn 1a 2l 52 89 1a 4z 4so 7c 3g 4sp wn
4sq 4s2 13 4sr 29 xh 1a 4ss p3 2l 4s8 cb o6 he 16 2h0 29 xe 13 4st
3le 29 5q 1j7 4su ff 4sv 2l 4sw 4sx 2l 4o8 4sy 3j2
lc ni p3 2l 4sz 13 4t0 2w4 13 ky oi 3lz 29 xe 13 4t1 5 32 4t2 4t3
1ks p3 29 4s2 1a 4t4 205 wn y5 lr 29 4t5 13 2za 2l 4t6
4t7 29 sa 4t8 29 4t9 3g 3n4 29 4ta 1a 89 4tb 4tc kw 13u 1n 3g jq 13 4td
hh 2l 4s1 3g 4te xe c 2l 2d6 4tf 3g 4tg xe 1a 4h3 4bv
4th 29 4ti o6 p3 2l or 164 4tj ff 5q 13 17m wy 17v 9i 32 4tk 4a
4m 4tl 2l0 1a 3k5 2w4 2l do 3d4 32 5u 3iy c l 4s2 13 he 16 4m7 5q 1a 2f ca
4tm 29 47p
4tn 29 4hd 1a 4to 3cf 2w4 2l zn 13 41b 32 4tp 4tq 2q 4tr 1a vn
2p1 4ts 2p1 4tt 4f 4tu 29 4tv 2l lg 4tw 1a 4tx 1t1 wn
4ty 32 180 c9 2l 4b8 4tz 29 4u0 13 4u1 lc 4ol 1a 4u2 5q o6 uf
47p 1n 1qe 1a 4u3 lg 9k 2l 3cp 29 4u4 3g 3wy 16 4u5 r8 4u6 wn
4u7 29 4u8 1x8 32 4u9 4ua 4a 2w4 13 4u1 13 4ub 4uc 4ud 3g 49t
zn 3g 42f ni d9 16 ok r1 9i 6d 9k 2l kp 1a 3mv lc 17v 16 3u ca
4ue 13 4en bj 2l pw 4ue 13 4uf 1c8 4ug 3g 4uh 17v 46j 1t1 wn c9 9i
kl 29 164 29 9k 2l 4ui 4uj 29 1a4 4uk 29 zn 13 4ul 1s1 wn 5q 1a ok
4um 29 4un 13 4uo 2f 1fh 32 5u 4up 2l 4bb 1n pw 4uq
32 2l 1xs 4ur 29 4us 13 4ut c 4uu lc cb c 2l 4uv 29 4t5 32 5u b3 19b
2w4 2l lg 4uw 13 4ux 17m 4uy 1a 4uz 4v0 29 4v1 c 4v2 lc 3uw 1a 4v3
3mv 4a 4v4 2l kl 1a 4m9 4v5 2q 4v6 4hd c 2l l6 8 32 4v7 15r o6 uf
4v8 29 11c 3cp 1a 46t 4v9 29 4va 3g 6a 32 3ut r8 4vb 1ko c9 13 2w4 2l 4vc
4vd 29 4ve
12r 29 4vf 13 46g 2f 2qg eo 2w4 1a 2l 4vg 3b6 12 1a 3gd 4vh 3g vn
1ww 4vi 45n lg 49l 2l 1rc 13 4vj lc 91 4ir 29 4vk 13 4vl 91 4z
d4 29 t3 c 3o3 3y3 3g 4vm 13 4vn c9 13 1r wn 32 1pv 4vo 29 b3 9i
4vp 1a 2l 3qt 1mw 4vq 89 32 5u 3t2 1vn 4vr 3g 4vs ca
4vt 13 4vu 1gs l 3g 4vv 13 4vw 4vx 32 29 4vy 2q 2o2 2l 4h7 4vz 1fh
hh 91 4fw 49l 2l 4w0 5q pw 2w4 29 xa 29 3cb 1a 4w1 np 3g 3f4 wn
39l 4w2 3g 2cl 8n 45k 4w3 2l 4w4 32 1ox 29 w5 c 4fh 4w5
4bs 1n 4w6 ff b3 o6 ti eo 4w7 1ag 1a 2w4 2l 4w8 13 4w9 1a 2l 1j6
3rr 4wa 2w4 2l 3cb 29 49l 13 4wb 4vv 29 2f9 13 4wc 4wd 4a
2nw 29 4we 2l 420 29 1af qy eo 3iq 2q w3 4wf 2l 1z9 13 3yz 16 490 b3 qy
2w4 1n 14g 3iy 13 ij 32 455 130 3g 4wg c 48z 13 3jo bj uf
4k4 29 4ve 2q 2l 12p 32 4wh 4wi c kr 49l 3g tc cb w3
12r 1a 10r 4wj 3g 4wk ca c9 13 5p 1mw 4vq 89
xf 29 4z 1km
1v9 29 2kz 13 37v wn 1km 2l 4r1 29 4wl 3uo 13 1th 1a 3c1 3ki 13 mc 16x
4ay 4rg 3g 4wm 32 5u 4wn 2l 4m 11t 4wo 30x 29 4wp 32 4wq ca
4wr 13 1gi 4ws zt 4wt lr 2l 4wu 1n 4fw 3lz 1a 4wv 13 4ww 32 1ry
4wx 13 4wy tu 1n 4pf 13 1la tu 1n 3hp 1a 4wz 3g 1h3 29 5q o6 uf
4x0 3g 1x3 5q 4g3 4x1 1a 4x2 32 lc tu 1xi 4cg js fs wn
191 1n9 3xu 29 3s7 2q 4gq 4x3 29 4x4 13 29r 4a 4x5 29 4x6 3g 4x7
4x8 1cb 13 4x9 4a 18p 4xa 2l 4xb 29 4xc 1a bv 29 4xd 13 4xe 32 5u 4xf 13 4xg
1t4 29 vw c 13u 3g dk 1a ee ca c9 8 el 1a 2l 4xh 32 29 4xi o6 uf
362 1a 2l 4xj c 1km 1a 4xk 3sa lr 3g 4xl 4xm 3j2
53 2l 4xn l5 l6 8 32 4xo 29 vw c 13u 4f 3g 3j9 mz 13 3ja
42 nh 4xn 2l 1fw 4xp 1a 4xq ca 3d4 32 o9 29 mz 3g 4xr
2s6 3g 1l9 kw 34x 1a 24b 13 4h4 3m 2l 4xs 3g 4xt 42 16 4xu 13 4a
1km 1a xf 3g 4fk 40p c 2l l6 eo lg kl 4wo 4wn 1a 2l 2d1 4xv 3g 4xw 32 5u
4xx 29 2pa
4xy 29 4xz 13 4y0 5q 13 4y1 32 lc 2w4 1a 1d8 2sp ff 9j 32 2l 13u 29 24b 1a 1n 4y2 9j o6 uf
4y3 3g 304 91 4y4 4y5 304 4y6 4y7 qm c 4y8 5q 2l 4z
4y9 1a 4ya 32 2rd 2eu 13 1t6 1a 2w4 2l 2q5 lg 4yb 13 4dj 16 4yc 32 2f wn
1on kw 4yd 29 4ye 32 ok 41y 13 4yf 2w4 2l 4yg 29 40b ff 4yh 1a 4yi
4yj c 4yk 15d 29 3n 3g 4yl c 3xf 29 3me 1a 2xg 4g9 97 c 4ym ca c9 9i
4yn 2l 3ie 2r6 3g 4yo 2f 3t5 4yp 13 3wu 5q 2l 4yq
4yr 2l 41s ff 4ys 32 4yt 3n 29 4yu 13 4yv lc 4yw c 1gs 3g 4dx 17m ot wn
109 2w4 2l 41y 29 4yx 3g lg 4yy 1a 4yz 4z0 ka 5q 13 4z1
yx yy ni 12n 2nu 1n 4z2 13 1i6 38r 1a 1ks 4z3 3n 13 4z4 wn
4xz c 2l 2d6 4z5 qy bj 2l 4z 8 42 3av 1a 1zz 2fq 2l 109 4yx 29 4h3 1a 2xg 1n 4z
4z6 1a 4z7 4z8 2l 3ig 1a 4z9 2fb 13 4za c9 3g 4hs 32 5u b3 o6 uf
4zb 3ct 1gy 2w4 2l 40c c 3io 68 4zc 1dm 13 lc 5q 1a yp
4zd 4ze 2q 29 44y 2l 3xz eo 3n 13 4zf 32 5u mz 2l 4a6 49a 1n 4zg
4zh 32 2rp
9x 4zi 29 4zj 1a 4zk 4ff 4zl 29 4zm 2l 2jb 29 4zn c 4w0 4zo 1a ti
4zp 29 4zq 21k c 3o5 13 4zr 4zs 11u 4cg 4zt 1n 4zu ni ow 2l 4zv 4zw
3wh 2w4 cb 3g 4zx 1a 4zy 21b 3lo 13 3d3 4zz 1a 421 zd wn
2jb 2l 500 1iu 4f 3lo 29 324 13 501 502 cb c 4qa 3g 3nq 5q 13 mq ym
3wg 2l 15b 13 503 35c 32 29 2oq 3g 2gv 1br 29 2oq 1a ok
2rx 2jb 3g 504 13 3yd 2w4 2l 4zs 32 2l 505 1n 506 1n 4z 507 1a 508 13 509
4gk 32 1zb 4gk 9i eo 35c 13 50a 5q 3g 2w4 29 50b 32 180 40p o6 uf
3iu 1vn 50c 1a 2rq kp 50d 3g 50e 50f 50g 2l 3h5 4rf 4xo 1a 4el
50h 29 50i 1pf 50j 1a4 50k 329 29 50l 3g 50m 1a 3sf 50n wn
2w4 2l 50o 21k 29 4zp 13 35d 1a 50p 50q ff 50r 13 50s c 50t 29 34g 1a 50u
1ze 1a 3yy 50t 3g 47g 13 50v ni 50l 3g 304 y 304 32 50w 1ko
50x dl 2s6 3g 50h 4a 4ji 36n 2q 4fm c9 2l 4fl c 2l 2d6 50y 29 mz o6 ti
2w4 2l 2nw 1a 50h 50z 13 510 1ie 1br 29 2v 4f c 67 60 24 1n 1l 3ck 32 17t wn
511 2l3
512 c 513 13 514 2w4 2l 5a 29 1uu 32 5u b3 13 3ni 32 5u 15r 515 1fh
516 29 b3 13 517 1a 2ww 32 518 2l3 3g 2x6 1n lc 519 13 51a 32 51b 1ko c9 qt
42 4a vw 1a 1h3 ln 51c 1a 4rq 3h 29 51d cb 2l 1ev 51e 32 1ry
hh 1iu 4f 2w4 29 1a3 51f 13 ac 178 c 2l 51g 18y 32 427 13 51h 5q 1b3 uf
p3 3g 51i c9 2l 51j 29 4p4 51k 11t 3l5 cb 29 51l 11u 51m 1a 1n 51n 2pu 159 9i
51o 13 51p 51q 4f 51r 51s 458 51t o6 1q2 ni 51u c 2l 1kq 1t1 wn
1on kq 51v 13 51w 51x 5q 1a 3em 2w4 2l 3ic p3 29 11 13 51y
51z ib 2l 520 29 4z 36n 3g 521 522 29 47v 29 10r 4ib qy
4p4 51k 1a 2l 523 29 zh 3g 524 51l 2l 2d1 525 32 2f 526 ca o6 2l l6 8
527 b3 1a 1n 528 143 3g uf ni 2cn c nh cb c 2l 529 bj x
52a 4jd 13 52b 1a4 2w4 2l 3om 1a 2s5 97 13 52c 1a vn
1mx pc 29 52d 1a 2l 3yk 29 3ky 1a 2d0 52e 32 4jh 24f 3g 2bu 3cs
52f 2l3 2l 4m 1n 52g eo lg 24f 29 44f 1a 4yz 2l 13u 1n 1ac 13 52h 32 wd
52i 29 52j
52k 29 52i 1a 2l 52l 8w 1a 52m zt 52n 29 52j 3g 4m 4fw 3j1 ff s1 13 52o ca
52p 32 2f 2l 3ie 52q 2f 3t5 52r lc c9 2l 1b4 91 6d 52n 13 1d1 4h3 1a 4z
52s 1a 52t 52u 1a 2l 52v 29 4jf 32 52w hh 1a 38t 29 52n 4f 32 29 52x 3g 4p5
1c0 p3 2l 52q 13 52y 27j hh 13 52z 1a 530 32 5u 5q 1a ok
531 o6 uf 2w4 2l lg 1wo 13 532 29 4jf 13 28z 533 9i ni 4h7 534 wn
9i eo 535 2q 536 zt 287 13 537 1ag 2fl 2l 60 ht 538 3j2
lg 3se 2l 539 1a 2l 53a 1ka c 2ra 1n 2nj 5q 3g 3ie 1rx 2f wn bj uf
p3 2l 3mp 1a 4ix 53b 13 3pk 3zm eo 2rl 13 2cp 53c 2l 3h 32 2f 2ni
43f 6d s1 3g 3ep 16 1s3 4a 32 5u 53d cb 2l 53e 1a 53f 51n
52z 13 53g kq 29 53h 2l 4kq 3g 53i 14r 53j 1a 1yy
53k 29 53l 2l 2n9 32 5u 53m 29 vw c 2l 52 15r 89 1a 53n 53o b3 8
2w4 2l 4lk 29 53p 53q 13 53r 52j 29 4jf 29 dk 1a 47u 3se 29 4jf 13 2l1 4jh
53s 29 52i c 23u 53t 2l 16k 1n 13u 1a 4hu 91 pw 35c 13 53u ca
53v 29 kq
53w 13 53x 3ga ow 2l 53y 2q 3zh 1a 4kt 89 1po 13 4ir 29 in 29 vw 1a 53z wn
540 29 4vo 2l 2rs pw 18e 29 541 1a 542 2l xe c 470 29 543 o6 uf
544 2q o6 2l 8e 32 545 13 546 1nc 53v 1a 547 c9 2l 548 29 549 qy
2w4 2l 4ap 32 54a 13 3r5 17m 54b 29 2r9 13 54c 54d uv 32 54e 54f wn
1cr ow 29 54g 167 32 1f4 3cf 8w 1a 1i1 2q1 29 54h 11t 54i 29 3n 29 2n 159
54j ff 5q 13 54k 11b 32 54l 2w4 1a ow 2l 54m 9i 32 5u 2mc 13 2f 3px
52 3g 54j ff 5q 9i 3n 29 4jf 13 6x wn t0 sn 54n 29 38r 1a 54o 13 54p 48h
47p 11t 4uy 13 c5 54q qm c hh 13 502 5a 32 29 4od 89 2l 54r
2w4 2l 3r5 4a 54s 13 54t 3ky 1a ow 32 3m c 3za 13 3je ht 54u 5q 1a 4a
5h 9k 91 54v 4o6 3g 54w 89 9j 32 2l 54x 54y 29 167 3g 1x3 c9 qy
38t 29 3je 13 54z 3wb ow 2l 52 c c6 9i 32 a5 29 550 13 2w4 29 2xs 1a 551
lg sa 3h c 18e 13 54p yy ni 552 16 2j6 32 n8 4bb 3g lc 17v ff 12 3g 4a
3cl 32 nh 1a 2l 4j 553 eo 2mr 1p7 2rl 13 554 1aj cb 2l 1vo ca
555 29 556
2fx 29 557 1a 558 2w4 2l 3o3 2au 29 559 r8 32 55a
55b 2l 3h 55c 5q 11u 55d 1a 55e 55f c 55g 13 3zn ca 1xc 3g vn
fu 1a 15e 55h 13 55i 17m 55j 2w4 1a p3 2l 29x k3 15r af 55k b3 7 32 3d1 1fh
3qg h4 c 1ks 1a 4ix 5y 55l 13 55m 1fh 4sg 4a 556 9i 32 5u
1pe 29 55n 13 55o 32 55p xf 13 2ot ni p3 2l 55q 1ma ff 55r 1a 180
4iw 55s 1rm 1mu 13 55t ni 5y 32 2l 5m 55u 30c
55v 1a 55w 2w4 13 1t6 1a p3 2l 55x 2q q8 55y 13 55z 32 560 2df
1fq 4cv ni 470 89 29 4iw 2l 2a1 561 ff b3 1e 2d
1fd 29 1ro 1k6 1a 562 13 563 4f 564 wn 2w4 2l 565 13 566 4kz qy
2rx k3 2l p3 29 567 15b 29 17v 16 3md 568 2q 569 3g 56a
3ik 13 56b 4g6 56c 2n 13 56d 56e 5q 1a 56f 3ww ni 559 1a 2l 4k 13u 1n 13y
56g 56h 1a 2l p3 3g ee wn 32 56i 143 cb 3g 3pw 4wo 1a4 3ob wn
fu 1a 2l tg 14f eo lg tg 13 2w4 2l 3v3 1a 12q 9i 32 2l 17t wr
56j ff 56k
56l 13 56m 56k 32 2f hb 1a 56n 200 29 56o 13 2w4 2l 4b6 1t1 4z2 lc 5q 1a 180
56p 1a 3t9 zt 56q ff fw 2l 4bs 1n p3 29 56r 13 56s b3 159 o6 uf
56t 2f 56u 32 56v 56w 29 km 13 56x 56y 41b 29 dl 91 427 304 56z 32 5u
np 16 570 4mm 571 29 572 1a 2oo 2w4 2l dt 2l 8 32 4z 573 13 574 1i6
575 29 uf 2kz 1a iw 13 576 ni 4kx 13 577 3u4 3g 578 1nj 1a 49a 29 130 13 4ez
4d4 1a 579 o6 2l l6 ni 57a 57b 1fh b3 ff c9 7 eo
57c 2r7 3sx 1a 57d lg 130 1a 2l 56k 57e 57f 4kq 3g 39d wn
381 1il gk 5q m3 4m ds 57g 4xn 29 16l 57h 29 3a2 3g 11w
57i 1a 5x 56p 29 57j 13 129 4x9 lg b3 3g 57k lc 1n7 1n 57l
9i eo 57m 13 57n tu 3g 57o r8 57p qm c hh 13 4e4 32 4vu 5q 3g 57q 8
2w4 2l 130 29 57r 13 57s 29 57t 1n 57u 5q pw 56o 29 4yj 1a 57v
57w 13 1tl 1a 56p 13 3zb 329 29 3jy 2l 1mo 1iu 4f 57x 4a 32 57y ca
49k c 2l 4gc 57h 29 3a2 3g 56k 29 4jf 13 57z 5q pw 580 32 581 ca
mz 582 583
lg 583 29 584 2l 3jz 32 2f 2rl c xe 13 33w 5q 3g 1qf
585 29 3ky 1a 3w0 3g 2xs 1a lc c9 2l 4s1 32 586 13 587 jc 29 3wy ff 2rm cb 9i
p5 2l 588 1a nj 589 58a 2l 4nq 2q 3o4 r8 32 58b 49j 32 fs 58c
3r 1ts 1a 3n2 3ym 58d o6 uf 2w4 2l ng ff qm 58e 3g 58f 58g 1a 58h
58i 1n 58j 1n 1s3 wd 4sl 13 58k 58l c 58m 17 32 5u c9 8
1cr 58n yu 29 58o 1a 58p 2jc 2w4 2l 58q ff 58r 1a 58s
3sr 29 2xs 3g 3si 1a 58t 4a 58u 3ep 16 jq 13 58v 17v ff 58w 3g 3vh bj uf
ad 32 2l xe 29 4wp o6 uf ni 1ks 1a 4ix 58x 1n 1t3 6c 1fh y5 13 2w4 2l 58y
58z 32 1ex 1a 590 c 2l 591 29 2xs 3g 592 32 593 hh 3g 3w0 29 3n5 o6 uf 32 2nd
2w4 1n 17s 594 c 34r 13 595 596 13 597 598 16 1n 3q0 13 599 wn
3c0 29 12r 1a 59a 59b 2l 6c 2l 59c 13 2qz 4a6 g3 13 4mm
3mr 32 59d 1nb 4vv 1a 2l 59e 32 39l 3ig cb 3g 43y 2as 5q 32 ok
3xy 1n 59f eo 583 2q 2l 3ig 7b 16 2xs 29 34g 3g 59g 4vv 3g 59h 1fh
2rc 29 59i
1tz 29 59j 3g 59k 46w 59l 50f 1ax 2ps 1a 4fx 5q 2l 4cg 59m 1a 59n uf
59o 29 2w4 3g 59p c9 2l 42 4a 3iu 29 4yv 13 59q 1qs 29 4w6 59r 4z 59s 9i
59t 29 1sf c 45g 4a 2p8 29 jc 1a 3yx 1n 3j 1n 3fc 1a 4je 32 5u 4nf 2l 11 13 59u
1mp c 2e7 59i 13 59v 1a 58k 4yv 1n w8 29 59w 1a 4sd 32 59x 59y 1n w1
59z 29 2f0 1a 5a0 3g uf 1mw 5a1 16 5a2 13 2s7 5q 11u 57q 15d 1n 4z
2dd 4m9 c9 2l 4g3 8w 1a vh 29 5a3 13 5a4 17m 508 13 5a5 32 5u 3tj qy
5a6 32 5a7 4lu 3g 4m 4fw 2n 13 5a8 cb c 3q3 1a 4rq c9 9i 32 5u
5a9 4yv 29 4b6 32 1x5 11t p3 3g 4st c9 2l 3iu 1a 3oa 13 5aa 5q o6 ti
5ab 4i3 b2 5q 1a 5ac 13u 4f 3g 5ad 1a fs 1uy t0
5ae 2l lg 17v ff 5af 13 5ag 2f 49f 2w4 2l 5ah 29 li 1a 5ai 5aj 1eo 1n 5ak
qg 1a 5al 5am 29 1nb 10i 4lu 29 t4 1a 3kl 5an 5ao 3g 5ap 5aq 32 180
3rc 2l 1lh 2f wr 5ar 29 uf 5as 2l 5at 89
4fx 59i 13 2e1 9j 13 27j 2w4 2l lg 3oa 13 2qq 5q 3g 5au 1a w1
405 13 5av 11c
405 5aw 29 3xc 2l 3mv 4a 2oy 2q 5ax r8 29 d5 13 5ay 2df
5az 29 5b0 32 2f 5b1 3ko 1n 5b2 29 5b3 3g 55w 2jc 1a 2l 3ie 4qp 13 5b4 ca
5b5 b3 1a 5b6 13 5b7 32 2l 5b8 16 1n 5b9 3g uf ni 5ba 2q 2l 49s 1a 4ix 5bb 1fh
2fv lc 3ky 1a 2w4 2l 8k 234 5bc 29 4mb c 4hr 32 5bd 13 5be
5bf 5q 13 2qs 32 5bg wn 5bh 29 2jc 2l 2p1 5bi 2b9 4f 1a 5bj 4a b3 9i
1on kw 5bk 29 4rs 2q 2d1 371 29 3ek 13 5bl 11b 32 29 ay 3g ud
5bm 1a 3xt 3ek 2l u6 29 5bn 13 44b 5bo 29 5bp 2q he 16 55y 13 5bq 1ko
101 2l lg 5br 13 2nf 1iu 4f 5bs 17v 16 ys 89 5bt 3zm
5bu zh 2l 280 1n ij eo 52 15r 6a 5bv ym c9 2l 3r 7
2w4 3g 5bl wn c9 2l 34g c 2l 2d6 5bw 89 29 5y qy c9 9i ni lg 1lw 5bx
1mx 2v 2q 5by 5h 5bz 1a 5c0 4f 89 13 5c1 2q o6 487 5bd 13 5c2
5c3 3g 5c4 11 5c5 1a 47r 2ws 29 xf 13 2w4 2l zg 29 371 29 5c6 1a 5b7 5q 1a 2f ca
lg q7 2l 34v 3fw 29 5h 371 1a 1n 1ra 5c7 1n pw zh 13 5c8 bj uf
5c9 29 5ca
5cb 5cc 1a 5cd 4a 2w4 29 5ce ff 5cf 2l 5cg 46g 5ch 5ca 32 5u b3 qy
5ci 1a 4nu 3uc c9 2l 3h 3sq 5cj 3hr 1n 5ck 1a 5cl 5cm o6 uf
3al 29 5cn 39v 29 164 5co 1a 5cp 5cq lr 2l 5cr 17v 16 2f 5cs 13 5ct
pd 3g 5cu 4a c9 2l 3mw 16 1n 5cv 91 5cw 91 pw 40f 29 9o hl qy
5cx 1a 4a 5cy 13 nx 5cz 1a 5d0 32 5u 4yu 13 5d1 lc tu 89 3yy
5d2 ff rm 11u 5d3 1n 4z 1pm c lg 5d4 2l 5d5 1a 1n 5d6 q1 13 5d7 wn bj uf
5d8 29 58o 5d9 ff 5da 13 1m9 1a 5db 29 2ns 3g 24b 1a 1kp 5dc 16 180 5dd 3g uf
2w4 2l 5ca 29 5de 1a 1d1 32k 2m1 5df c 5dg 13 1tr 5q 13 3xw 4a
5dh 1or 5di 1n 5dj 3g 5dk 16 5dl 29 1yp 13 2nz 1a 542 4a6 5dm
k0 c 2l 1po 13 4en 4f 29 17v ff k9 3g 5dn pw 2ru 13 3e9 ca
1a 1n 1jd sn p1 5do 15r 5dp ff 143 13 2w4 2l 35m 1n o0
1uf 29 kq 13u 3g 1vu 1f2 c9 8 9o hl 29 3ig 1a 2l 1ge 29 5dq 3g 3o2 wn
4m 31k 1a 3k5 1bq 2w4 2l 5cy 13 5dr sn 24e kp 13 5ds 5dt
5du
3cd 13 1tl 1a ow 2l 4ir 29 5dv 13 40f 29 hl 1a 5dw 5dx 1a 41e 3xo
41j 1a 5dy 2vx 29 5dz 11u 5e0 5e1 29 5e2 o6 1q2 ni 2w4 2l 5e3 13 5e4 wn
3zj 1h4 29 1nb 1a 1fg 13 530 32 5u 5e5 2l 2cq 1a 2ty 3g gk 15r 5e6 xm o6 uf
1cr 5e7 5cs 1a 5e8 tc 29 5du 1a 2w4 29 24b 2l 5e9 1a 180
4y3 29 4ly 1a 5ea 54x 5du 1a 2l 5eb 4z 5ec 3g 39d wn c9 9i
5ed 5ee 1py 2l y5 29 5ef c 9k 13 2gt 5eg 2w4 3g 5eh
5ei 5ee 3sx 2l 35s 2b ym 5eg 3sx 2l 35s 2ni
5ej 32 mg 2l 5ek 5q 29 2um 5el 29 hh 3g 5em 29 1b6 qy c9 19b
4g3 1a 5al 5en 29 2q3 3g 2kr tc 29 21b c 5eo 1a ok 15d 1n 4z
32 2l 1xs hh 13 5ep 5q 1n 2um 1a4 2w4 2l 5eq 1n xa 29 1af 1a 2bu wn
5er 1rm 1nb 2w4 2l b2 54s c 3oa cb 29 5du 13 33v ow 29 1gq r8 5es
5ed 5eg 1py 1n 5et 5eu 13 5ev wn
5ew 29 sa 3qc 29 3u9 2q 34x 1a 5ex 4xu 3g 2s3 1fh
2h6 29 4z du
5ey 5ez 29 5f0 13 yx wn 2w4 2l 1on 5f1 29 5f2 o6 3k1 ff 5f3 29 du 1a 3pb
5f4 2l 5f5 13 5f6 ca 3ck 5f7 29 5f8 cb 3g 5f9 ff 89 1a 5fa 3ob ca
4ux 1a 4hn 5fb 1n 487 21b 29 5fc 1a nj 47u 433 1n 5fd
5fe 1a 1da 5ff 2l 5ez 1a 5fg 17m 5fh c 5fi 13 5fj 3zm 4jf 1n 4z 5fk qy 32 5u
5fl 13 5fm 4oc 5fn 32 5fo cb 13 1mm 1a 2ak 1a 3cf 1n 29 2q3 13 2q2 42 o6 uf
47r 5fp 1a 2l 4kn 16 5fq 53h 3g 3io 4yg cb 5fr
5fs 3se 5ft 1a 5fu 5fv 29 5fw 5fx
du 1a 5fy 13u 4f 3g 5fz d5 3g 5g0 2rx 48a 2l 48a o6 pw fs 2ko
5g1 1a 40c 13 5g2 5g3 3g 38t 1a 2p3 c9 2l 4n8 5g4 32 5u 5g1 o6 ti
5g5 3g 5g6 143 13 5g7 82 4kn 13 445 du 11u 4cg 5d3 1n 4z
qt l 2w4 2l 5g8 1a lg 3se 29 5g9 13 5ga 5gb 5q 3g 1bi
5gc 2q 2l 5gd 13 5ge 32 29 ox 44y 3g 3le 29 1oy 59f
5gf 1a 2l 5gg 55h 13 3p1 17m 2w4 2l 82 1n 13u 1n 57n 3se r8 32 1x3 d5 13 2nq 35b 1ah`,
// kanji|Chinese-style readings|Japanese readings|meanings
kanji: `
一|いち、いつ|ひと、ひと(つ)|one, one radical (no.1)
丁|ちょう、てい、ちん|ひのと|street, ward, town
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
丹|たん|に|rust-colored, red, red lead
主|しゅ、す、しゅう|ぬし、おも、あるじ|lord, chief, master
久|きゅう、く|ひさ(しい)|long time, old story
乏|ぼう|とぼ(しい)、とも(しい)|destitution, scarce, limited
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
些|さ、しゃ|ち(と)、ち(っと)、いささか|a little bit, sometimes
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
伊|い|かれ|Italy, that one
休|きゅう|やす(む)、やす(まる)、やす(める)|rest, day off, retire
会|かい、え|あ(う)、あ(わせる)、あつ(まる)|meeting, meet, party
伝|でん、てん|つた(わる)、つた(える)、つた(う)、つだ(う)|transmit, go along, walk along
伯|はく||chief, count, earl
伴|はん、ばん|ともな(う)|consort, accompany, bring with
伸|しん|の(びる)、の(ばす)、の(べる)、の(す)|expand, stretch, extend
伺|し|うかが(う)|pay respects, visit, ask
似|じ|に(る)、ひ(る)|becoming, resemble, counterfeit
位|い|くらい、ぐらい|rank, grade, throne
低|てい|ひく(い)、ひく(める)、ひく(まる)|lower, short, humble
住|じゅう、ぢゅう、ちゅう|す(む)、す(まう)、ず(まい)|dwell, reside, live
佐|さ||assistant, help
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
俺|えん|おれ、われ|I, myself
倉|そう|くら|godown, warehouse, storehouse
個|こ、か||individual, counter for articles
倍|ばい||double, twice, times
倒|とう|たお(れる)、だお(れ)、たお(す)、さかさま|overthrow, fall, collapse
候|こう|そうろう|climate, season, weather
借|しゃく|か(りる)|borrow, rent
値|ち|ね、あたい|price, cost, value
倫|りん||ethics, companion
偉|い|えら(い)|admirable, greatness, remarkable
停|てい|と(める)、と(まる)|halt, stopping
健|けん|すこ(やか)|healthy, health, strength
側|そく|かわ、がわ、そば|side, lean, oppose
偶|ぐう|たま|accidentally, even number, couple
傍|ぼう|かたわ(ら)、わき、おか、はた|bystander, side, besides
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
冒|ぼう|おか(す)|risk, face, defy
冗|じょう||superfluous, uselessness
写|しゃ、じゃ|うつ(す)、うつ(る)、うつ、うつ(し)|copy, be photographed, describe
冠|かん|かんむり|crown, best, peerless
冬|とう|ふゆ|winter
冷|れい|つめ(たい)、ひ(える)、ひ(や)、ひ(ややか)|cool, cold (beer, person), chill
凌|りょう|しの(ぐ)|endure, keep (rain)out, stave off
凍|とう|こお(る)、こご(える)、こご(る)、い(てる)|frozen, congeal, refrigerate
几|き|きにょう|table, table enclosure, table or windy radical (no. 16)
凡|ぼん、はん|およ(そ)、おうよ(そ)、すべ(て)|commonplace, ordinary, mediocre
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
刹|せち、せつ、さつ||temple
刺|し|さ(す)、さ(さる)、さ(し)、さし|thorn, pierce, stab
刻|こく|きざ(む)、きざ(み)|engrave, cut fine, chop
則|そく|のっと(る)|rule, follow, based on
削|さく|けず(る)、はつ(る)、そ(ぐ)|plane, sharpen, whittle
前|ぜん|まえ|in front, before
剣|けん|つるぎ|sabre, sword, blade
剥|はく、ほく|へ(ぐ)、へず(る)、む(く)、む(ける)|come off, peel, fade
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
勘|かん||intuition, perception, check
務|む|つと(める)|task, duties
勝|しょう|か(つ)、が(ち)、まさ(る)、すぐ(れる)|victory, win, prevail
募|ぼ|つの(る)|recruit, campaign, gather (contributions)
勢|せい、ぜい|いきお(い)、はずみ|forces, energy, military strength
勤|きん、ごん|つと(める)、づと(め)、つと(まる)、いそ(しむ)|diligence, become employed, serve
勧|かん、けん|すす(める)|persuade, recommend, advise
匂||にお(う)、にお(い)、にお(わせる)|fragrant, stink, glow
包|ほう|つつ(む)、くる(む)|wrap, pack up, cover
化|か、け|ば(ける)、ば(かす)、ふ(ける)、け(する)|change, take the form of, influence
北|ほく|きた|north
匹|ひつ|ひき|equal, head, counter for small animals
区|く、おう、こう||ward, district
医|い|い(やす)、い(する)、くすし|doctor, medicine
匿|とく|かくま(う)|hide, shelter, shield
十|じゅう、じっ、じゅっ|とお、と、そ|ten
千|せん|ち|thousand
午|ご|うま|noon, sign of the horse, 11AM-1PM
半|はん|なか(ば)|half, middle, odd number
卒|そつ、しゅつ|そっ(する)、お(える)、お(わる)、ついに|graduate, soldier, private
卓|たく||eminent, table, desk
協|きょう||co-, cooperation
南|なん、な|みなみ|south
単|たん|ひとえ|simple, one, single
博|はく、ばく||Dr., command, esteem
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
句|く||phrase, clause, sentence
叫|きょう|さけ(ぶ)|shout, exclaim, yell
召|しょう|め(す)|seduce, call, send for
可|か、こく|べ(き)、べ(し)|can, passable, mustn't
台|だい、たい|うてな、われ、つかさ|pedestal, a stand, counter for machines and vehicles
叱|しつ、しち|しか(る)|scold, reprove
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
呆|ほう|ほけ(る)、ぼ(ける)、あき(れる)、おろか|be amazed, disgusted, shocked
告|こく|つ(げる)|revelation, tell, inform
周|しゅう|まわ(り)|circumference, circuit, lap
味|み|あじ、あじ(わう)|flavor, taste
呼|こ|よ(ぶ)|call, call out to, invite
命|めい、みょう|いのち|fate, command, decree
和|わ、お、か|やわ(らぐ)、やわ(らげる)、なご(む)、なご(やか)|harmony, Japanese style, peace
咎|きゅう、こう|とが(める)、とが|blame, censure, reprimand
咲|しょう|さ(く)、ざき|blossom, bloom
咳|かい、がい|せ(く)、しわぶ(く)、せき、しわぶき|cough, clear throat
品|ひん、ほん|しな|goods, refinement, dignity
員|いん||employee, member, number
哲|てつ|さとい、あきらか|philosophy, clear
唯|ゆい、い|ただ|solely, only, merely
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
執|しつ、しゅう|と(る)|tenacious, take hold, grasp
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
墓|ぼ|はか|grave, tomb
増|ぞう|ま(す)、ま(し)、ふ(える)、ふ(やす)|increase, add, augment
壁|へき|かべ|wall, lining (stomach), fence
壇|だん、たん||podium, stage, rostrum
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
奇|き|く(しき)、あや(しい)、くし、めずら(しい)|strange, strangeness, curiosity
奏|そう|かな(でる)|play music, speak to a ruler, complete
契|けい|ちぎ(る)|pledge, promise, vow
奥|おう|おく、おく(まる)、くま|heart, interior
奪|だつ|うば(う)|rob, take by force, snatch away
奮|ふん|ふる(う)|stirred up, be invigorated, flourish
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
姿|し|すがた|figure, form, shape
娘|じょう|むすめ、こ|daughter, girl
娠|しん||with child, pregnancy
娯|ご||recreation, pleasure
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
宙|ちゅう||mid-air, air, space
定|てい、じょう|さだ(める)、さだ(まる)、さだ(か)|determine, fix, establish
宛|えん|あ(てる)、あて、づつ、あたか(も)|address, just like, fortunately
宝|ほう|たから|treasure, wealth, valuables
実|じつ、しつ|み、みの(る)、まこと、みの|reality, truth, seed
客|きゃく、かく||guest, visitor, customer
宣|せん|のたま(う)|proclaim, say, announce
室|しつ|むろ|room, apartment, chamber
害|がい||harm, injury
宴|えん|うたげ|banquet, feast, party
家|か、け|いえ、や、うち|house, home, family
容|よう|い(れる)|contain, form, looks
宿|しゅく|やど、やど(る)、やど(す)|inn, lodging, relay station
寂|じゃく、せき|さび、さび(しい)、さび(れる)、さみ(しい)|loneliness, quietly, mellow
寄|き|よ(る)、よ(り)、よ(せる)|draw near, stop in, bring near
密|みつ|ひそ(か)|secrecy, density (pop), minuteness
富|ふ、ふう|と(む)、とみ|wealth, enrich, abundant
寒|かん|さむ(い)|cold
寝|しん|ね(る)、ね(かす)、い(ぬ)、みたまや|lie down, sleep, rest
察|さつ||guess, presume, surmise
寧|ねい|むし(ろ)|rather, preferably, peaceful
寸|すん||measurement, tenth of a shaku, a little
寺|じ|てら|Buddhist temple
対|たい、つい|あいて、こた(える)、そろ(い)、つれあ(い)|vis-a-vis, opposite, even
寿|じゅ、す、しゅう|ことぶき、ことぶ(く)、ことほ(ぐ)|longevity, congratulations, one's natural life
封|ふう、ほう||seal, closing
専|せん|もっぱ(ら)|specialty, exclusive, mainly
射|しゃ|い(る)、さ(す)、う(つ)|shoot, shine into, onto
将|しょう、そう|まさ(に)、はた、まさ、ひきい(る)|leader, commander, general
尊|そん|たっと(い)、とうと(い)、たっと(ぶ)、とうと(ぶ)|revered, valuable, precious
尋|じん|たず(ねる)、ひろ|inquire, fathom, look for
導|どう|みちび(く)|guidance, leading, conduct
小|しょう|ちい(さい)、こ、お、さ|little, small
少|しょう|すく(ない)、すこ(し)|few, little
就|しゅう、じゅ|つ(く)、つ(ける)|concerning, settle, take position
尺|しゃく||shaku, Japanese foot, measure
尽|じん、さん|つ(きる)、つ(くす)、つ(かす)、づ(く)|exhaust, use up, run out of
尾|び|お|tail, end, counter for fish
局|きょく|つぼね|bureau, board, office
居|きょ、こ|い(る)、い、お(る)|reside, to be, exist
屈|くつ|かが(む)、かが(める)|yield, bend, flinch
届|かい|とど(ける)、とど(け)、とど(く)|deliver, reach, arrive
屋|おく|や|roof, house, shop
展|てん||unfold, expand
層|そう||stratum, social class, layer
履|り|は(く)|perform, complete, footgear
山|さん、せん|やま|mountain
岡|こう|おか|mount, hill, knoll
岩|がん|いわ|boulder, rock, cliff
岸|がん|きし|beach
島|とう|しま|island
崩|ほう|くず(れる)、くず(れ)、くず(す)|crumble, die, demolish
嵐|らん|あらし|storm, tempest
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
帳|ちょう|とばり|notebook, account book, album
常|じょう|つね、とこ|usual, ordinary, normal
帽|ぼう、もう|ずきん、おお(う)|cap, headgear
幅|ふく|はば|hanging scroll, width
幕|まく、ばく|とばり|curtain, bunting, act of play
干|かん|ほ(す)、ほ(し)、ぼ(し)、ひ(る)|dry, parch, ebb
平|へい、びょう、ひょう|たい(ら)、たい(らげる)、ひら|even, flat, peace
年|ねん|とし|year, counter for years
幸|こう|さいわ(い)、さち、しあわ(せ)|happiness, blessing, fortune
幹|かん|みき|tree trunk, main part, talent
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
庸|よう||commonplace, ordinary, employment
廃|はい|すた(れる)、すた(る)|abolish, obsolete, cessation
廊|ろう||corridor, hall, tower
延|えん|の(びる)、の(べる)、の(べ)、の(ばす)|prolong, stretching
廷|てい||courts, imperial court, government office
建|けん、こん|た(てる)、た(て)、だ(て)、た(つ)|build
弁|べん、へん|かんむり、わきま(える)、わ(ける)、はなびら|valve, petal, braid
式|しき||style, ceremony, rite
引|いん|ひ(く)、ひ(ける)|pull, tug, jerk
弟|てい、だい、で|おとうと|younger brother, faithful service to elders
弦|げん|つる|bowstring, chord, hypotenuse
弱|じゃく|よわ(い)、よわ(る)、よわ(まる)、よわ(める)|weak, frail
張|ちょう|は(る)、は(り)、ば(り)|lengthen, counter for bows & stringed instruments, stretch
強|きょう、ごう|つよ(い)、つよ(まる)、つよ(める)、し(いる)|strong
弾|だん、たん|ひ(く)、ひ(き)、はず(む)、たま|bullet, twang, flip
当|とう|あ(たる)、あ(たり)、あ(てる)、あ(て)|hit, right, appropriate
形|けい、ぎょう|かた、がた、かたち、なり|shape, form, style
彫|ちょう|ほ(る)、ぼ(り)|carve, engrave, chisel
影|えい|かげ|shadow, silhouette, phantom
役|やく、えき||duty, war, campaign
彼|ひ|かれ、かの、か(の)|he, that, the
往|おう|い(く)、いにしえ、さき(に)、ゆ(く)|journey, travel, chase away
径|けい|みち、こみち、さしわたし、ただちに|diameter, path, method
待|たい|ま(つ)、ま(ち)|wait, depend on
律|りつ、りち、れつ||rhythm, law, regulation
後|ご、こう|のち、うし(ろ)、うしろ、あと|behind, back, later
徒|と|いたずら、あだ|on foot, junior, emptiness
従|じゅう、しょう、じゅ|したが(う)、したが(える)、より|accompany, obey, submit to
得|とく|え(る)、う(る)|gain, get, find
御|ぎょ、ご|おん、お、み|honorable, manipulate, govern
復|ふく|また|restore, return to, revert
微|び|かす(か)|delicate, minuteness, insignificance
徹|てつ||penetrate, clear, pierce
心|しん|こころ、ごころ|heart, mind, spirit
必|ひつ|かなら(ず)|invariably, certain, inevitable
忍|にん|しの(ぶ)、しの(ばせる)|endure, bear, put up with
志|し|シリング、こころざ(す)、こころざし|intention, plan, resolve
忘|ぼう|わす(れる)|forget
忙|ぼう、もう|いそが(しい)、せわ(しい)、おそ(れる)、うれえるさま|busy, occupied, restless
応|おう、よう、-のう|あた(る)、まさに、こた(える)|apply, answer, yes
忠|ちゅう||loyalty, fidelity, faithfulness
快|かい|こころよ(い)|cheerful, pleasant, agreeable
念|ねん||wish, sense, idea
怒|ど、ぬ|いか(る)、おこ(る)|angry, be offended
怖|ふ、ほ|こわ(い)、こわ(がる)、お(じる)、おそ(れる)|dreadful, be frightened, fearful
思|し|おも(う)、おもえら(く)、おぼ(す)|think
怠|たい|おこた(る)、なま(ける)|neglect, laziness
急|きゅう|いそ(ぐ)、いそ(ぎ)、せ(く)|hurry, emergency, sudden
性|せい、しょう|さが|sex, gender, nature
怪|かい、け|あや(しい)、あや(しむ)|suspicious, mystery, apparition
怯|きょう、こう|ひる(む)、おびえ(る)、おじる、おび(える)|cowardice, wince, flinch
恋|れん|こ(う)、こい、こい(しい)|romance, in love, yearn for
恐|きょう|おそ(れる)、おそ(る)、おそ(ろしい)、こわ(い)|fear, dread, awe
恥|ち|は(じる)、はじ、は(じらう)、は(ずかしい)|shame, dishonor
恩|おん||grace, kindness, goodness
息|そく|いき|breath, respiration, son
恵|けい、え|めぐ(む)、めぐ(み)|favor, blessing, grace
悔|かい|く(いる)、く(やむ)、くや(しい)|repent, regret
悟|ご|さと(る)|enlightenment, perceive, discern
患|かん|わずら(う)|afflicted, disease, suffer from
悩|のう|なや(む)、なや(ます)、なや(ましい)、なやみ|trouble, worry, in pain
悪|あく、お|わる(い)、わる、あ(し)、にく(い)|bad, vice, rascal
悲|ひ|かな(しい)、かな(しむ)|grieve, sad, deplore
情|じょう、せい|なさ(け)|feelings, emotion, passion
惑|わく|まど(う)|beguile, delusion, perplexity
惜|せき|お(しい)、お(しむ)|pity, be sparing of, frugal
想|そう、そ|おも(う)|concept, think, idea
愁|しゅう|うれ(える)、うれ(い)|distress, grieve, lament
愉|ゆ|たの(しい)、たの(しむ)|pleasure, happy, rejoice
意|い||idea, mind, heart
愛|あい|いと(しい)、かな(しい)、め(でる)、お(しむ)|love, affection, favourite
感|かん||emotion, feeling, sensation
態|たい|わざ(と)|attitude, condition, figure
慌|こう|あわ(てる)、あわ(ただしい)|disconcerted, be confused, lose one's head
慎|しん|つつし(む)、つつ(ましい)、つつし、つつし(み)|humility, be careful, discreet
慢|まん||ridicule, laziness
慣|かん|な(れる)、な(らす)|accustomed, get used to, become experienced
慮|りょ|おもんぱく(る)、おもんぱか(る)|prudence, thought, concern
憎|ぞう|にく(む)、にく(い)、にく(らしい)、にく(しみ)|hate, detest
憤|ふん|いきどお(る)|aroused, resent, be indignant
憩|けい|いこ(い)、いこ(う)|recess, rest, relax
憶|おく||recollection, think, remember
懐|かい、え|ふところ、なつ(かしい)、なつ(かしむ)、なつ(く)|pocket, feelings, heart
懸|けん、け|か(ける)、か(かる)|state of suspension, hang, depend
成|せい、じょう|な(る)、な(す)|turn into, become, get
我|が|われ、わ、わ(が)、わが|ego, I, selfish
戚|そく、せき|いた(む)、うれ(える)、みうち|grieve, relatives
戦|せん|いくさ、たたか(う)、おのの(く)、そよ(ぐ)|war, battle, match
戸|こ|と|door, counter for houses, door radical (no. 63)
戻|れい|もど(す)、もど(る)|re-, return, revert
房|ぼう|ふさ|tassel, tuft, fringe
所|しょ|ところ、どころ、とこ|place, extent
手|しゅ、ず|て、た|hand
才|さい||genius, years old, cubic shaku
打|だ、だーす|う(つ)、う(ち)、ぶ(つ)|strike, hit, knock
払|ふつ、ひつ、ほつ|はら(う)、はら(い)、ばら(い)|pay, clear out, prune
扱|そう、きゅう|あつか(い)、あつか(う)、あつか(る)、こ(く)|handle, entertain, thresh
批|ひ||criticism, strike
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
拍|はく、ひょう||clap, beat (music)
拒|きょ、ご|こば(む)|repel, refuse, reject
拙|せつ|つたな(い)|bungling, clumsy, unskillful
招|しょう|まね(く)|beckon, invite, summon
拝|はい|おが(む)、おろが(む)|worship, adore, pray to
拠|きょ、こ|よ(る)|foothold, based on, follow
拭|しょく、しき|ぬぐ(う)、ふ(く)|wipe, mop, swab
拾|しゅう、じゅう|ひろ(う)|pick up, gather, find
持|じ|も(つ)、も(ち)、も(てる)|hold, have
指|し|ゆび、さ(す)、さ(し)|finger, point to, indicate
挑|ちょう|いど(む)|challenge, contend for, make love to
挙|きょ|あ(げる)、あ(がる)、こぞ(る)|raise, plan, project
挟|きょう、しょう|はさ(む)、はさ(まる)、わきばさ(む)、さしはさ(む)|pinch, between
挫|ざ、さ|くじ(く)、くじ(ける)|crush, break, sprain
振|しん|ふ(る)、ふ(れる)、ふ(るう)|shake, wave, wag
捉|そく、さく|とら(える)|catch, capture
捕|ほ|と(らえる)、と(らわれる)、と(る)、とら(える)|catch, capture
捜|そう、しゅ、しゅう|さが(す)|search, look for, locate
捧|ほう|ささ(げる)|lift up, give, offer
捨|しゃ|す(てる)|discard, throw away, abandon
据|きょ|す(える)、す(わる)|set, lay a foundation, install
掃|そう、しゅ|は(く)|sweep, brush
授|じゅ|さず(ける)、さず(かる)|impart, instruct, grant
掘|くつ|ほ(る)|dig, delve, excavate
掛|かい、けい|か(ける)、か(け)、が(け)、か(かる)|hang, suspend, depend
採|さい|と(る)|pick, take, fetch
探|たん|さぐ(る)、さが(す)|grope, search, look for
接|せつ、しょう|つ(ぐ)|touch, contact, adjoin
控|こう|ひか(える)、ひか(え)|withdraw, draw in, hold back
掲|けい|かか(げる)|put up (a notice), put up, hoist
描|びょう|えが(く)、か(く)|sketch, compose, write
提|てい、ちょう、だい|さ(げる)|propose, take along, carry in hand
換|かん|か(える)、か(わる)|interchange, period, change
握|あく|にぎ(る)|grip, hold, mould sushi
揮|き|ふる(う)|brandish, wave, wag
援|えん||abet, help, save
揺|よう|ゆ(れる)、ゆ(る)、ゆ(らぐ)、ゆ(るぐ)|swing, shake, sway
損|そん|そこ(なう)、そこな(う)、そこ(ねる)|damage, loss, disadvantage
携|けい|たずさ(える)、たずさ(わる)|portable, carry (in hand), armed with
摘|てき|つ(む)|pinch, pick, pluck
撤|てつ||remove, withdraw, disarm
撮|さつ|と(る)、つま(む)、ど(り)|snapshot, take pictures
操|そう、さん|みさお、あやつ(る)|maneuver, manipulate, operate
擦|さつ|す(る)、す(れる)、ず(れ)、こす(る)|grate, rub, scratch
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
敷|ふ|し(く)、し(き)|spread, pave, sit
文|ぶん、もん|ふみ、あや|sentence, literature, style
斉|せい、さい|そろ(う)、ひと(しい)、ひと(しく)、あたる|adjusted, alike, equal
料|りょう||fee, materials
斜|しゃ|なな(め)、はす|diagonal, slanting, oblique
断|だん|た(つ)、ことわ(る)、さだ(める)|severance, decline, refuse
新|しん|あたら(しい)、あら(た)、あら、にい|new
方|ほう|かた、がた|direction, person, alternative
施|し、せ|ほどこ(す)|give, bestow, perform
旅|りょ|たび|trip, travel
旋|せん|め(ぐる)、いばり|rotation, go around
族|ぞく||tribe, family
日|にち、じつ|ひ、び、か|day, sun, Japan
旧|きゅう|ふる(い)、もと|old times, old things, old friend
旨|し|むね、うま(い)|delicious, relish, show a liking for
早|そう、さっ|はや(い)、はや、はや(まる)、はや(める)|early, fast
昇|しょう|のぼ(る)|rise up
明|めい、みょう、みん|あ(かり)、あか(るい)、あか(るむ)、あか(らむ)|bright, light
易|えき、い|やさ(しい)、やす(い)|easy, ready to, simple
昔|せき、しゃく|むかし|once upon a time, antiquity, old times
星|せい、しょう|ほし、ぼし|star, spot, dot
映|えい|うつ(る)、うつ(す)、は(える)、ば(え)|reflect, reflection, projection
春|しゅん|はる|springtime, spring (season)
昨|さく||yesterday, previous
昭|しょう||shining, bright
昼|ちゅう|ひる|daytime, noon
時|じ|とき、どき|time, hour
晦|かい|つごもり、くら(い)、みそか、くら(む)|dark, disappear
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
朗|ろう|ほが(らか)、あき(らか)|melodious, clear, bright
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
杭|こう|くい|stake, post, picket
杯|はい|さかずき|counter for cupfuls, wine glass, glass
東|とう|ひがし|east
松|しょう|まつ|pine tree
板|はん、ばん|いた|plank, board, plate
析|せき||chop, divide, tear
枕|ちん、しん|まくら|pillow
林|りん|はやし|grove, forest
枚|まい、ばい||sheet of..., counter for flat thin objects or sheets
果|か|は(たす)、はた(す)、は(てる)、は(て)|fruit, reward, carry out
枝|し|えだ|bough, branch, twig
枯|こ|か(れる)、か(らす)|wither, die, dry up
架|か|か(ける)、か(かる)|erect, frame, mount
柄|へい|がら、え、つか|design, pattern, build
染|せん|そ(める)、そ(まる)、し(みる)、し(み)|dye, color, paint
柔|じゅう、にゅう|やわ(らか)、やわ(らかい)、やわ、やわ(ら)|tender, weakness, gentleness
柱|ちゅう|はしら|pillar, post, cylinder
柵|さく、さん|しがら(む)、しがらみ、とりで、やらい|stockade, fence, weir
査|さ||investigate
栄|えい、よう|さか(える)、は(え)、ば(え)、は(える)|flourish, prosperity, honor
校|こう、きょう||exam, school, printing
根|こん|ね|root, radical, head (pimple)
格|かく、こう、きゃく||status, rank, capacity
案|あん|つくえ|plan, suggestion, draft
桜|おう、よう|さくら|cherry
梅|ばい|うめ|plum
械|かい|かせ|contraption, fetter, machine
棄|き|す(てる)|abandon, throw away, discard
棋|き|ご|chess piece, Japanese chess, shogi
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
樹|じゅ|き|timber, trees, wood
橋|きょう|はし|bridge
機|き|はた|loom, mechanism, machine
欄|らん|てすり|column, handrail, blank
欠|けつ、けん|か(ける)、か(く)|lack, gap, fail
次|じ、し|つ(ぐ)、つぎ|next, order, sequence
欧|おう|うた(う)、は(く)|Europe
欲|よく|ほっ(する)、ほ(しい)|longing, covetousness, greed
欺|ぎ|あざむ(く)|deceit, cheat, delude
歌|か|うた、うた(う)|song, sing
歓|かん|よろこ(ぶ)|delight, joy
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
殻|かく、こく、ばい|から、がら|husk, nut shell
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
汁|じゅう|しる、つゆ|soup, juice, broth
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
泡|ほう|あわ|bubbles, foam, suds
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
浸|しん|ひた(す)、ひた(る)、つ(かる)|immersed, soak, dip
消|しょう|き(える)、け(す)|extinguish, blow out, turn off
涙|るい、れい|なみだ|tears, sympathy
涯|がい|はて|horizon, shore, limit
液|えき||fluid, liquid, juice
涼|りょう|すず(しい)、すず(む)、すず(やか)、うす(い)|refreshing, nice and cool
淡|たん|あわ(い)|thin, faint, pale
深|しん|ふか(い)、ぶか(い)、ふか(まる)、ふか(める)|deep, heighten, intensify
混|こん|ま(じる)、ま(じり)、ま(ざる)、ま(ぜる)|mix, blend, confuse
添|てん|そ(える)、そ(う)|annexed, accompany, marry
清|せい、しょう、しん|きよ(い)、きよ(まる)、きよ(める)|pure, purify, cleanse
渇|かつ|かわ(く)|thirst, dry up, parch
済|さい、せい|す(む)、ず(み)、ずみ、す(まない)|settle (debt, etc.), relieve (burden), finish
渉|しょう|わた(る)|ford, go cross, transit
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
源|げん|みなもと|source, origin
準|じゅん|じゅん(じる)、じゅん(ずる)、なぞら(える)、のり|semi-, correspond to, proportionate to
溶|よう|と(ける)、と(かす)、と(く)|melt, dissolve, thaw
滅|めつ|ほろ(びる)、ほろ(ぶ)、ほろ(ぼす)|destroy, ruin, overthrow
滑|かつ、こつ|すべ(る)、なめ(らか)|slippery, slide, slip
滝|ろう、そう|たき|waterfall, rapids, cascade
滞|たい、てい|とどこお(る)|stagnate, be delayed, overdue
滲|しん|し(みる)、にじ(む)|imbued with
滴|てき|しずく、したた(る)|drip, drop
漁|ぎょ、りょう|あさ(る)|fishing, fishery
漆|しつ|うるし|lacquer, varnish, seven
漏|ろう|も(る)、も(れる)、も(らす)|leak, escape, time
演|えん||performance, act, play
漢|かん||Sino-, China
漫|まん|みだり(に)、そぞ(ろ)|cartoon, involuntarily, unrestrained
潮|ちょう|しお、うしお|tide, salt water, opportunity
澄|ちょう|す(む)、す(ます)|lucidity, be clear, clear
濁|だく、じょく|にご(る)、にご(す)|voiced, uncleanness, wrong
濃|のう|こ(い)|concentrated, thick, dark
濡|じゅ、にゅ|ぬれ(る)、ぬら(す)、ぬ(れる)、ぬ(らす)|get wet, damp, make love
濯|たく|すす(ぐ)、ゆす(ぐ)|laundry, wash, pour on
火|か|ひ、び、ほ|fire
灯|とう|ひ、ほ、ともしび、とも(す)|lamp, a light, light
灰|かい|はい|ashes, puckery juice, cremate
災|さい|わざわ(い)|disaster, calamity, woe
炎|えん|ほのお|inflammation, flame, blaze
炭|たん|すみ|charcoal, coal
点|てん|つ(ける)、つ(く)、た(てる)、さ(す)|spot, point, mark
為|い|ため、な(る)、な(す)、す(る)|do, change, make
無|む、ぶ|な(い)|nothingness, none, ain't
焦|しょう|こ(げる)、こ(がす)、こ(がれる)、あせ(る)|char, hurry, impatient
然|ぜん、ねん|しか、しか(り)、しか(し)、さ|sort of thing, so, if so
焼|しょう|や(く)、や(き)、や(ける)|bake, burning
煙|えん|けむ(る)、けむり、けむ(い)|smoke
照|しょう|て(る)、て(らす)、て(れる)|illuminate, shine, compare
煮|しゃ|に(る)、に、に(える)、に(やす)|boil, cook
熱|ねつ|あつ(い)|heat, temperature, fever
燃|ねん|も(える)、も(やす)、も(す)|burn, blaze, glow
燥|そう|はしゃ(ぐ)|parch, dry up
燭|そく、しょく|ともしび|light, candlepower
爆|ばく|は(ぜる)|bomb, burst open, pop
爪|そう|つめ、つま|claw, nail, talon
父|ふ|ちち|father
片|へん|かた|one-sided, leaf, sheet
版|はん||printing block, printing plate, edition
牛|ぎゅう|うし|cow
物|ぶつ、もつ|もの|thing, object, matter
特|とく||special
犬|けん|いぬ|dog
犯|はん、ぼん|おか(す)|crime, sin, offense
状|じょう||status quo, conditions, circumstances
狂|きょう|くる(う)、くる(おしい)、くるお(しい)|lunatic, insane, crazy
狐|こ|きつね|fox
独|どく、とく|ひと(り)|single, alone, spontaneously
狭|きょう、こう|せま(い)、せば(める)、せば(まる)、さ|cramped, narrow, contract
猫|びょう|ねこ|cat
献|けん、こん|たてまつ(る)|offering, counter for drinks, present
猿|えん|さる|monkey
玄|げん|くろ、くろ(い)|mysterious, occultness, black
率|そつ、りつ、しゅつ|ひき(いる)|ratio, rate, proportion
玉|ぎょく|たま、だま|jewel, ball
王|おう、-のう||king, rule, magnate
珈|か|かみかざり|ornamental hairpin
珍|ちん|めずら(しい)、たから|rare, curious, strange
現|げん|あらわ(れる)、あらわ(す)、うつつ、うつ(つ)|present, existing, actual
球|きゅう|たま|ball, sphere
理|り|ことわり|logic, arrangement, reason
琲|はい|つらぬく|string of many pearls
璧|へき|たま|sphere, ball
環|かん|わ|ring, circle, link
瓶|びん|かめ、へい|bottle, vial, jar
甘|かん|あま(い)、あま(える)、あま(やかす)、うま(い)|sweet, coax, pamper
甚|じん|はなは(だ)、はなは(だしい)|tremendously, very, great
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
畑||はた、はたけ、ばたけ|farm, field, garden
留|りゅう、る|と(める)、と(まる)、とど(める)、とど(まる)|detain, fasten, halt
畜|ちく||livestock, domestic fowl and animals
略|りゃく|ほぼ、はぶ(く)、おか(す)、おさ(める)|abbreviation, omission, outline
番|ばん|つが(い)|turn, number in a series
異|い|こと、こと(なる)、け|uncommon, different, queerness
畳|じょう、ちょう|たた(む)、たたみ、かさ(なる)|tatami mat, counter for tatami mats, fold
疎|そ、しょ|うと(い)、うと(む)、まば(ら)|alienate, rough, neglect
疑|ぎ|うたが(う)|doubt, distrust, be suspicious
疲|ひ|つか(れる)、づか(れ)、つか(らす)|exhausted, tire, weary
病|びょう、へい|や(む)、や(み)、やまい|ill, sick
症|しょう||symptoms, illness
痛|つう|いた(い)、いた(む)、いた(ましい)、いた(める)|pain, hurt, damage
痴|ち|し(れる)、おろか|stupid, foolish
療|りょう||heal, cure
癖|へき|くせ、くせ(に)|mannerism, habit, vice
発|はつ、ほつ|た(つ)、あば(く)、おこ(る)、つか(わす)|departure, discharge, publish
登|とう、と、どう|のぼ(る)、あ(がる)|ascend, climb up
白|はく、びゃく|しろ、しら、しろ(い)|white
百|ひゃく、びゃく|もも|hundred
的|てき|まと|bull's eye, mark, target
皆|かい|みな、みんな|all, everything
皮|ひ|かわ|pelt, skin, hide
皿|べい|さら|dish, a helping, plate
盆|ぼん||basin, lantern festival, tray
益|えき、やく|ま(す)|benefit, gain, profit
盗|とう|ぬす(む)、ぬす(み)|steal, rob, pilfer
盤|ばん||tray, shallow bowl, platter
目|もく、ぼく|め、ま|eye, class, look
直|ちょく、じき、じか|ただ(ちに)、なお(す)、なお(る)、なお(き)|straightaway, honesty, frankness
相|そう、しょう|あい|inter-, mutual, together
盾|じゅん|たて|shield, escutcheon, pretext
省|せい、しょう|かえり(みる)、はぶ(く)|focus, government ministry, conserve
眉|び、み|まゆ|eyebrow
看|かん|み(る)|watch over, see
県|けん|か(ける)|prefecture
真|しん|ま、まこと|true, reality, Buddhist sect
眠|みん|ねむ(る)、ねむ(い)|sleep, die, sleepy
眺|ちょう|なが(める)|stare, watch, look at
眼|がん、げん|まなこ、め|eyeball
着|ちゃく、じゃく|き(る)、き(せる)、つ(く)、つ(ける)|don, arrive, wear
睛|せい、しょう|ひとみ|pupil of the eye
瞬|しゅん|またた(く)、まじろ(ぐ)|wink, blink, twinkle
矛|む、ぼう|ほこ|halberd, arms, festival float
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
禍|か|わざわい|calamity, misfortune, evil
福|ふく||blessing, fortune, luck
秀|しゅう|ひい(でる)|excel, excellence, beauty
私|し|わたくし、わたし|private, I, me
秋|しゅう|あき、とき|autumn
科|か||department, course, section
秒|びょう||second (1/60 minute)
秘|ひ|ひ(める)、ひそ(か)、かく(す)|secret, conceal
移|い|うつ(る)、うつ(す)|shift, move, change
程|てい|ほど|extent, degree, law
税|ぜい||tax, duty
稚|ち、じ|いとけない、おさない、おくて、おでる|immature, young
種|しゅ|たね、ぐさ|species, kind, class
稽|けい|かんが(える)、とど(める)|think, consider
稿|こう|わら、したがき|draft, copy, manuscript
積|せき|つ(む)、づ(み)、つ(もる)、つ(もり)|volume, product (x*y), acreage
穏|おん|おだ(やか)|calm, quiet, moderation
穴|けつ|あな|hole, aperture, slit
究|きゅう、く|きわ(める)|research, study
空|くう|そら、あ(く)、あ(き)、あ(ける)|empty, sky, void
突|とつ、か|つ(く)|stab, protruding, thrust
窓|そう、す|まど、てんまど、けむだし|window, pane
窮|きゅう、きょう|きわ(める)、きわ(まる)、きわ(まり)、きわ(み)|hard up, destitute, suffer
立|りつ、りゅう、りっとる|た(つ)、た(ち)、た(てる)、た(て)|stand up, rise, set up
竜|りゅう、りょう、ろう|たつ、いせ|dragon, imperial
章|しょう||badge, chapter, composition
童|どう|わらべ|juvenile, child
端|たん|はし、は、はた、ばた|edge, origin, end
競|きょう、けい|きそ(う)、せ(る)、くら(べる)|emulate, compete with, bid
竹|ちく|たけ|bamboo
竿|かん|さお|pole, rod, scale beam
笑|しょう|わら(う)、え(む)|laugh
符|ふ||token, sign, mark
第|だい、てい||No., residence
筆|ひつ|ふで|writing brush, writing, painting brush
等|とう|ひと(しい)、など、ら|etc., and so forth, class (first)
筋|きん|すじ|muscle, sinew, tendon
筒|とう|つつ|cylinder, pipe, tube
答|とう|こた(える)、こた(え)|solution, answer
策|さく||scheme, plan, policy
箇|か、こ||counter for articles
箋|せん|ふだ|paper, label, letter
算|さん|そろ|calculate, divining, number
管|かん|くだ|pipe, tube, wind instrument
箱|そう|はこ|box, chest, case
箸|ちょ、ちゃく|はし|chopsticks
節|せつ、せち|ふし、ぶし、のっと|node, season, period
範|はん||pattern, example, model
築|ちく|きず(く)|fabricate, build, construct
簡|かん、けん|えら(ぶ)、ふだ|simplicity, brevity
簿|ぼ||register, record book
籍|せき||enroll, domiciliary register, membership
米|べい、まい、めえとる|こめ、よね|rice, USA, metre
粉|ふん|デシメートル、こ、こな|flour, powder, dust
粋|すい|いき|chic, style, purity
粒|りゅう|つぶ|grains, drop, counter for tiny particles
精|せい、しょう|しら(げる)、くわ(しい)|refined, ghost, fairy
糸|し|いと|thread
糾|きゅう|ただ(す)|twist, ask, investigate
紀|き||chronicle, account, narrative
約|やく|つづ(まる)、つづ(める)、つづま(やか)|promise, approximately, shrink
紅|こう、く|べに、くれない、あか(い)|crimson, deep red
納|のう、なっ、な|おさ(める)、おさ(まる)|settlement, obtain, reap
純|じゅん||genuine, purity, innocence
紙|し|かみ|paper
級|きゅう||class, rank, grade
素|そ、す|もと|elementary, principle, naked
紡|ぼう|つむ(ぐ)|spinning
索|さく||cord, rope, searching
細|さい|ほそ(い)、ほそ(る)、こま(か)、こま(かい)|dainty, get thin, taper
紳|しん||sire, good belt, gentleman
紹|しょう||introduce, inherit, help
終|しゅう|お(わる)、おわ(る)、お(える)、つい|end, finish
組|そ|く(む)、くみ、ぐみ|association, braid, plait
経|けい、きょう、きん|へ(る)、た(つ)、たていと、はか(る)|sutra, longitude, pass thru
結|けつ、けち|むす(ぶ)、ゆ(う)、ゆ(わえる)|tie, bind, contract
絞|こう|しぼ(る)、し(める)、し(まる)|strangle, constrict, wring
絡|らく|から(む)、から(まる)|entwine, coil around, get caught in
給|きゅう|たま(う)、たも(う)、たま(え)|salary, wage, gift
統|とう|す(べる)、ほび(る)|overall, relationship, ruling
絵|かい、え||picture, drawing, painting
絶|ぜつ|た(える)、た(やす)、た(つ)|discontinue, sever, cut off
継|けい|つ(ぐ)、まま|inherit, succeed, continue
続|ぞく、しょく、こう|つづ(く)、つづ(ける)、つぐ(ない)|continue, series, sequel
維|い||fiber, tie, rope
網|もう|あみ|netting, network
綿|めん|わた|cotton
緊|きん|し(める)、し(まる)|tense, solid, hard
総|そう|す(べて)、すべ(て)、ふさ|general, whole, all
緑|りょく、ろく|みどり|green
緒|しょ、ちょ|お、いとぐち|thong, beginning, inception
線|せん|すじ|line, track
締|てい|し(まる)、し(まり)、し(める)、し(め)|tighten, tie, shut
編|へん|あ(む)、あ(み)|compilation, knit, plait
緯|い|よこいと、ぬき|horizontal, woof, left & right
練|れん|ね(る)、ね(り)|practice, gloss, train
緻|ち|こまか(い)|fine (i.e. not coarse)
縁|えん、-ねん|ふち、ふち(どる)、ゆかり、よすが|affinity, relation, connection
縄|じょう|なわ、ただ(す)|straw rope, cord
縦|じゅう|たて|vertical, length, height
績|せき||exploits, achievements, unreeling cocoons
繰|そう|く(る)|winding, reel, spin
缶|かん|かま|tin can, container, jar radical (no. 121)
罪|ざい|つみ|guilt, sin, crime
置|ち|お(く)、お(き)|placement, put, set
署|しょ||signature, govt office, police station
罵|ば|ののし(る)|abuse, insult
羅|ら|うすもの|gauze, thin silk, Rome
羊|よう|ひつじ|sheep
美|び、み|うつく(しい)|beauty, beautiful
群|ぐん|む(れる)、む(れ)、むら、むら(がる)|flock, group, crowd
羨|せん、えん|うらや(む)、あまり|envious, be jealous, covet
羽|う|は、わ、はね|feathers, counter for birds, rabbits
翌|よく||the following, next
習|しゅう、じゅ|なら(う)、なら(い)|learn
翻|ほん、はん|ひるがえ(る)、ひるがえ(す)|flip, turn over, wave
老|ろう|お(いる)、ふ(ける)|old man, old age, grow old
考|こう|かんが(える)、かんが(え)|consider, think over
者|しゃ|もの|someone, person
耐|たい|た(える)|-proof, enduring
耕|こう|たがや(す)|till, plow, cultivate
耳|じ|みみ|ear
聞|ぶん、もん|き(く)、き(こえる)|hear, ask, listen
聴|ちょう、てい|き(く)、ゆる(す)|listen, headstrong, naughty
職|しょく、そく||post, employment, work
肉|にく|しし|meat
肌|き|はだ|texture, skin, body
肝|かん|きも|liver, pluck, nerve
肥|ひ|こ(える)、こえ、こ(やす)、こ(やし)|fertilizer, get fat, fertile
肩|けん|かた|shoulder
肯|こう|がえんじ(る)|agreement, consent, comply with
育|いく|そだ(つ)、そだ(ち)、そだ(てる)、はぐく(む)|bring up, grow up, raise
胃|い||stomach, paunch, crop
胆|たん|きも|gall bladder, courage, pluck
背|はい|せ、せい、そむ(く)、そむ(ける)|stature, height, back
胸|きょう|むね、むな|bosom, breast, chest
能|のう|よ(く)、あた(う)|ability, talent, skill
脂|し|あぶら|fat, grease, tallow
脚|きゃく、きゃ、かく|あし|skids, leg, undercarriage
脱|だつ|ぬ(ぐ)、ぬ(げる)|undress, removing, escape from
脳|のう、どう|のうずる|brain, memory
腐|ふ|くさ(る)、くさ(れる)、くさ(れ)、くさ(らす)|rot, decay, sour
腕|わん|うで|arm, ability, talent
腰|よう|こし|loins, hips, waist
腹|ふく|はら|abdomen, belly, stomach
膚|ふ|はだ|skin, body, grain
膝|しつ|ひざ|knee, lap
膨|ぼう|ふく(らむ)、ふく(れる)|swell, get fat, thick
臓|ぞう|はらわた|entrails, viscera, bowels
臣|しん、じん||retainer, subject
自|じ、し|みずか(ら)、おの(ずから)、おの(ずと)|oneself
至|し|いた(る)|climax, arrive, proceed
致|ち|いた(す)|doth, do, send
興|こう、きょう|おこ(る)、おこ(す)|entertain, revive, retrieve
舌|ぜつ|した|tongue, reed, clapper
舎|しゃ、せき|やど(る)|cottage, inn, hut
舗|ほ||shop, store, pave
舞|ぶ|ま(う)、まい|dance, flit, circle
舟|しゅう|ふね、ふな、ぶね|boat, ship
航|こう||navigate, sail, cruise
般|はん||carrier, carry, all
船|せん|ふね、ふな|ship, boat
良|りょう|よ(い)、い(い)|good, pleasing, skilled
色|しょく、しき|いろ|color
芋|う|いも|potato
芝|し|しば|turf, lawn
花|か、け|はな|flower
芸|げい、うん|う(える)、のり、わざ|technique, art, craft
芽|が|め|bud, sprout, spear
苔|たい|こけ、こけら|moss, lichen
苛|か|いじ(める)、さいな(む)、いらだ(つ)、からい|torment, scold, chastise
若|じゃく、にゃく、にゃ|わか(い)、わか、も(しくわ)、も(し)|young, if, perhaps
苦|く|くる(しい)、ぐる(しい)、くる(しむ)、くる(しめる)|suffering, trial, worry
英|えい|はなぶさ|England, English, hero
茶|ちゃ、さ||tea
草|そう|くさ、ぐさ|grass, weeds, herbs
荒|こう|あ(らす)、あ(れる)、あら(い)、すさ(ぶ)|laid waste, rough, rude
荷|か|に|baggage, shoulder-pole load, bear (a burden)
菓|か||candy, cakes, fruit
菜|さい|な|vegetable, side dish, greens
菩|ぼ||kind of grass, sacred tree
華|か、け|はな|splendor, flower, petal
落|らく|お(ちる)、お(ち)、お(とす)|fall, drop, come down
葉|よう|は|leaf, plane, lobe
著|ちょ、ちゃく|あらわ(す)、いちじる(しい)|renowned, publish, write
董|とう|ただ(す)|correct
葬|そう|ほうむ(る)|interment, bury, shelve
蒸|じょう、せい|む(す)、む(れる)、む(らす)|steam, heat, sultry
蔵|ぞう、そう|くら、おさ(める)、かく(れる)|storehouse, hide, own
薄|はく|うす(い)、うす、うす(める)、うす(まる)|dilute, thin, weak (tea)
薬|やく|くすり|medicine, chemical, enamel
藤|とう、どう|ふじ|wisteria
虫|ちゅう、き|むし|insect, bug, temper
虹|こう|にじ|rainbow
蚤|そう|のみ、はやい|flea
蜂|ほう|はち|bee, wasp, hornet
蜜|みつ、びつ||honey, nectar, molasses
蝋|ろう|みつろう、ろうそく|wax
蝶|ちょう||butterfly
血|けつ|ち|blood
衆|しゅう、しゅ|おお(い)|masses, great numbers, multitude
行|こう、ぎょう、あん|い(く)、ゆ(く)、ゆ(き)、ゆき|going, journey, carry out
術|じゅつ|すべ|art, technique, skill
街|がい、かい|まち|boulevard, street, town
衛|えい、え||defense, protection
衡|こう||equilibrium, measuring rod, scale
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
褌|こん|ふんどし|loincloth
褒|ほう|ほ(める)|praise, extol
襲|しゅう|おそ(う)、かさ(ね)|attack, advance on, succeed to
西|せい、さい、す|にし|west, Spain
要|よう|い(る)、かなめ|need, main point, essence
見|けん|み(る)、み(える)、み(せる)|see, hopes, chances
規|き||standard, measure
視|し|み(る)|inspection, regard as, see
覚|かく|おぼ(える)、さ(ます)、さ(める)、さと(る)|memorize, learn, remember
覧|らん|み(る)|perusal, see
親|しん|おや、した(しい)、した(しむ)|parent, intimacy, relative
観|かん|み(る)、しめ(す)|outlook, look, appearance
角|かく|かど、つの|angle, corner, square
解|かい、げ|と(く)、と(かす)、と(ける)、ほど(く)|unravel, notes, key
触|しょく|ふ(れる)、さわ(る)、さわ|contact, touch, feel
言|げん、ごん|い(う)、こと|say, word
訂|てい|ただ(す)|revise, correct, decide
計|けい|はか(る)、はか(らう)|plot, plan, scheme
討|とう|う(つ)|chastise, attack, defeat
訓|くん、きん|おし(える)、よ(む)、くん(ずる)|instruction, Japanese character reading, explanation
記|き|しる(す)|scribe, account, narrative
訣|けつ|わかれ、わかれ(る)|separation, part, secret
訪|ほう|おとず(れる)、たず(ねる)、と(う)|call on, visit, look up
設|せつ|もう(ける)|establishment, provision, prepare
許|きょ|ゆる(す)、もと|permit, approve
訳|やく|わけ|translate, reason, circumstance
訴|そ|うった(える)|accusation, sue, complain of pain
診|しん|み(る)|checkup, seeing, diagnose
証|しょう|あかし|evidence, proof, certificate
評|ひょう||evaluate, criticism, comment
詞|し|ことば|part of speech, words, poetry
試|し|こころ(みる)、ため(す)|test, try, attempt
詩|し|うた|poem, poetry
詫|た|わび、わび(しい)、かこつ、わ(びる)|apologize
詰|きつ、きち|つ(める)、つ(め)、づ(め)、つ(まる)|packed, close, pressed
話|わ|はな(す)、はなし|tale, talk
詳|しょう|くわ(しい)、つまび(らか)|detailed, full, minute
誇|こ|ほこ(る)|boast, be proud, pride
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
請|せい、しん、しょう|こ(う)、う(ける)|solicit, invite, ask
論|ろん|あげつら(う)|argument, discourse
諦|てい、たい|あきら(める)、つまびらか、まこと|truth, clarity, abandon
諸|しょ|もろ|various, many, several
講|こう||lecture, club, association
謝|しゃ|あやま(る)|apologize, thank, refuse
謳|おう、う|うた(う)|extol, declare, express
識|しき|し(る)、しる(す)|discriminating, know, write
譜|ふ||musical score, music, note
警|けい|いまし(める)|admonish, commandment
議|ぎ||deliberation, consultation, debate
譲|じょう|ゆず(る)|defer, turnover, transfer
護|ご|まも(る)|safeguard, protect
谷|こく|たに、きわ(まる)|valley
豆|とう、ず|まめ|beans, pea, midget
豊|ほう、ぶ|ゆた(か)、とよ|bountiful, excellent, rich
象|しょう、ぞう|かたど(る)|elephant, pattern after, imitate
豪|ごう|えら(い)|overpowering, great, powerful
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
貼|てん、ちょう|は(る)、つ(く)|stick, paste, apply
貿|ぼう||trade, exchange
賀|が||congratulations, joy
資|し||assets, resources, capital
賛|さん|たす(ける)、たた(える)|approve, praise, title or inscription on picture
賞|しょう|ほ(める)|prize, reward, praise
賢|けん|かしこ(い)|intelligent, wise, wisdom
質|しつ、しち、ち|たち、ただ(す)、もと、わりふ|substance, quality, matter
賽|さい||dice, temple visit
贅|せい|いぼ|luxury
贈|ぞう、そう|おく(る)|presents, send, give to
贋|がん|にせ|counterfeit, forgery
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
跳|ちょう|は(ねる)、と(ぶ)、と(び)|hop, leap up, spring
踊|よう|おど(る)|jump, dance, leap
踏|とう|ふ(む)、ふ(まえる)|step, trample, carry through
躍|やく|おど(る)|leap, dance, skip
身|しん|み|somebody, person, one's station in life
車|しゃ|くるま|car
軍|ぐん|いくさ|army, force, troops
軒|けん|のき|flats, counter for houses, eaves
軟|なん|やわ(らか)、やわ(らかい)|soft
転|てん|ころ(がる)、ころ(げる)、ころ(がす)、ころ(ぶ)|revolve, turn around, change
軽|けい、きょう、きん|かる(い)、かろ(やか)、かろ(んじる)|lightly, trifling, unimportant
載|さい|の(せる)、の(る)|ride, board, get on
輝|き|かがや(く)|radiance, shine, sparkle
輩|はい|ばら、やから、やかい、ともがら|comrade, fellow, people
輪|りん|わ|wheel, ring, circle
輸|ゆ、しゅ||transport, send, be inferior
辛|しん|から(い)、つら(い)、づら(い)、かのと|spicy, bitter, hot
辞|じ|や(める)、いな(む)|resign, word, term
辱|じょく|はずかし(める)|embarrass, humiliate, shame
農|のう||agriculture, farmers
辺|へん|あた(り)、ほと(り)、べ|environs, boundary, border
込||こ(む)、こ(み)、こ(める)|crowded, mixture, in bulk
迎|げい|むか(える)|welcome, meet, greet
近|きん、こん|ちか(い)|near, early, akin
返|へん|かえ(す)、かえ(る)|return, answer, fade
迫|はく|せま(る)|urge, force, imminent
述|じゅつ|の(べる)|mention, state, speak
迷|めい|まよ(う)|astray, be perplexed, in doubt
追|つい|お(う)|chase, drive away, follow
退|たい|しりぞ(く)、しりぞ(ける)、ひ(く)、の(く)|retreat, withdraw, retire
送|そう|おく(る)|escort, send
逃|とう|に(げる)、に(がす)、のが(す)、のが(れる)|escape, flee, shirk
逆|ぎゃく、げき|さか、さか(さ)、さか(らう)|inverted, reverse, opposite
透|とう|す(く)、す(かす)、す(ける)、とう(る)|transparent, permeate, filter
途|と|みち|route, way, road
通|つう、つ|とお(る)、とお(り)、どお(り)、とお(す)|traffic, pass through, avenue
速|そく|はや(い)、はや、はや(める)、すみ(やか)|quick, fast
造|ぞう|つく(る)、つく(り)、づく(り)|create, make, structure
連|れん|つら(なる)、つら(ねる)、つ(れる)、づ(れ)|take along, lead, join
逮|たい||apprehend, chase
週|しゅう||week
進|しん|すす(む)、すす(める)|advance, proceed, progress
逸|いつ|そ(れる)、そ(らす)、はぐ(れる)|deviate, idleness, leisure
遅|ち|おく(れる)、おく(らす)、おそ(い)|slow, late, back
遊|ゆう、ゆ|あそ(ぶ)、あそ(ばす)|play
運|うん|はこ(ぶ)|carry, luck, destiny
過|か|す(ぎる)、す(ごす)、あやま(ち)、あやま(つ)|overdo, exceed, go beyond
道|どう、とう|みち、いう|road-way, street, district
達|たつ、だ|たち|accomplished, reach, arrive
違|い|ちが(う)、ちが(い)、ちが(える)、たが(う)|difference, differ
遠|えん、おん|とお(い)|distant, far
遥|よう|はる(か)|far off, distant, long ago
適|てき|かな(う)|suitable, occasional, rare
選|せん|えら(ぶ)、え(る)、よ(る)|elect, select, choose
遺|い、ゆい|のこ(す)|bequeath, leave behind, reserve
避|ひ|さ(ける)、よ(ける)|evade, avoid, avert
那|な、だ|なに、なんぞ、いかん|what?
邪|じゃ|よこし(ま)|wicked, injustice, wrong
郊|こう||outskirts, suburbs, rural area
部|ぶ|べ|section, bureau, dept
郭|かく|くるわ|enclosure, quarters, fortification
郵|ゆう||mail, stagecoach stop
郷|きょう、ごう|さと|home town, village, native place
都|と、つ|みやこ|metropolis, capital, all
配|はい|くば(る)|distribute, spouse, exile
酒|しゅ|さけ、さか|sake, alcohol
酔|すい|よ(う)、よ(い)、よ|drunk, feel sick, poisoned
酵|こう||fermentation
釈|しゃく、せき|とく、す(てる)、ゆる(す)|explanation
里|り|さと|ri, village, parent's home
重|じゅう、ちょう|え、おも(い)、おも(り)、おも(なう)|heavy, important, esteem
野|や、しょ|の|plains, field, rustic
量|りょう|はか(る)|quantity, measure, weight
金|きん、こん、ごん|かね、かな、がね|gold
釘|てい、ちょう|くぎ|nail, tack, peg
針|しん|はり|needle, pin, staple
釣|ちょう|つ(る)、つ(り)|angling, fish, catch
鈍|どん|にぶ(い)、にぶ(る)、にぶ、なま(る)|dull, slow, foolish
鈴|れい、りん|すず|small bell, buzzer
鉄|てつ|くろがね|iron
鉛|えん|なまり|lead
鉱|こう|あらがね|mineral, ore
銀|ぎん|しろがね|silver
銅|どう|あかがね|copper
銭|せん、ぜん|ぜに、すき|coin, .01 yen, money
鋭|えい|するど(い)|pointed, sharpness, edge
錯|さく、しゃく||confused, mix, be in disorder
録|ろく|しる(す)、と(る)|record
鍵|けん|かぎ|key
鎖|さ|くさり、とざ(す)|chain, irons, connection
鏡|きょう、けい|かがみ|mirror, speculum, barrel-head
鐘|しょう|かね|bell, gong, chimes
鑑|かん|かんが(みる)、かがみ|specimen, take warning from, learn from
鑿|さく|のみ、うが(つ)|chisel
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
陥|かん|おちい(る)、おとしい(れる)|collapse, fall into, cave in
陶|とう|すえ|pottery, porcelain
陸|りく、ろく|おか|land, six
険|けん|けわ(しい)|precipitous, inaccessible place, impregnable position
陽|よう|ひ|sunshine, yang principle, positive
隅|ぐう|すみ|corner, nook
隊|たい||regiment, party, company
階|かい|きざはし|storey, stair, counter for storeys of a building
際|さい|きわ、ぎわ|occasion, side, edge
障|しょう|さわ(る)|hinder, hurt, harm
隠|いん、おん|かく(す)、かく(し)、かく(れる)、かか(す)|conceal, hide, cover
隣|りん|とな(る)、となり|neighboring
隻|せき||vessels, counter for ships, fish
雄|ゆう|お、おす、おん|masculine, male, hero
集|しゅう|あつ(まる)、あつ(める)、つど(う)|gather, meet, congregate
雇|こ|やと(う)|employ, hire
雑|ざつ、ぞう|まじ(える)、まじ(る)|miscellaneous
離|り|はな(れる)、はな(す)|detach, separation, disjoin
難|なん|かた(い)、がた(い)、むずか(しい)、むづか(しい)|difficult, impossible, trouble
雨|う|あめ、あま、さめ|rain
雪|せつ|ゆき|snow
雫|だ|しずく|drop, trickle, dripping
雰|ふん||atmosphere, fog
雲|うん|くも、ぐも|cloud
零|れい|ぜろ、こぼ(す)、こぼ(れる)|zero, spill, overflow
電|でん||electricity
震|しん|ふる(う)、ふる(える)|quake, shake, tremble
霧|む、ぼう、ぶ|きり|fog, mist
露|ろ、ろう|つゆ|dew, tears, expose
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
頁|けつ|ぺえじ、おおがい、かしら|page, leaf
頂|ちょう|いただ(く)、いただき|place on the head, receive, top of head
頃|けい、きょう|ころ、ごろ、しばら(く)|time, about, toward
項|こう|うなじ|paragraph, nape of neck, clause
順|じゅん||obey, order, turn
須|す、しゅ|すべから(く)、すべし、ひげ、まつ|ought, by all means, necessarily
預|よ|あず(ける)、あず(かる)|deposit, custody, leave with
頑|がん|かたく|stubborn, foolish, firmly
頓|とん、とつ|にわか(に)、とん(と)、つまず(く)、とみ(に)|suddenly, immediately, in a hurry
領|りょう|えり|jurisdiction, dominion, territory
頬|きょう|ほお、ほほ|cheeks, jaw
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
飢|き|う(える)|hungry, starve
飯|はん|めし|meal, boiled rice
飲|いん、おん|の(む)、の(み)|drink, smoke, take
飼|し|か(う)|domesticate, raise, keep
飾|しょく|かざ(る)、かざ(り)|decorate, ornament, adorn
餃|ぎょう、きょう、こう||gyoza
養|よう、りょう|やしな(う)|foster, bring up, rear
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
鮪|き、ゆう、い|まぐろ、しび|tuna
鮭|かい、けい|さけ、しゃけ、ふぐ|salmon
鮮|せん|あざ(やか)|fresh, vivid, clear
鯛|ちょう|たい|sea bream, red snapper
鳥|ちょう|とり|bird, chicken
鳴|めい|な(く)、な(る)、な(らす)|chirp, cry, bark
鶏|けい|にわとり、とり|chicken
麦|ばく|むぎ|barley, wheat
麺|めん、べん|むぎこ|noodles, wheat flour
黄|こう、おう|き、こ|yellow
黒|こく|くろ、くろ(ずむ)、くろ(い)|black
黙|もく、ぼく|だま(る)、もだ(す)|silence, become silent, stop speaking
鼓|こ|つづみ|drum, beat, rouse
鼻|び|はな|nose, snout
齢|れい|よわい、とし|age`,
};
