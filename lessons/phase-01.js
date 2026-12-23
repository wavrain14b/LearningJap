// Phase 1 lessons. To change a lesson, edit the text here. To add one, copy a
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
# 1 | Beginner | Numbers, counting, and everyday basics | Numbers turn up in prices, times, dates and ages, so they pay off from day one.

## 1 | N5 | 10 | Counting 1 through 10 | Counting
learn: Japanese numbers are short and regular. Learn these ten and you can build every number up to 99.
- 一 | ichi | one
- 二 | ni | two
- 三 | san | three
- 四 | yon | four
- 五 | go | five
- 六 | roku | six
- 七 | nana | seven
- 八 | hachi | eight
- 九 | kyuu | nine
- 十 | juu | ten
understand: Three numbers have a second reading. 4 is yon or shi, 7 is nana or shichi, and 9 is kyuu or ku. When you simply count things, yon, nana and kyuu are the safe choices. Zero is zero or rei.
? Which two readings does 七 have? | nana and shichi | yon and shi | kyuu and ku | roku and juu
? Why do many people avoid "shi" for 4? | It sounds the same as the word for death | It is too hard to say | It means zero | It is only used by children
apply: Count from one to five out loud, then write it. | 一、二、三、四、五 | ichi, ni, san, yon, go | one, two, three, four, five

## 2 | N5 | 10 | Counting 10 to 100 | Counting
learn: From 11 to 99, just stack the numbers you know. 11 is "ten one" and 20 is "two ten".
- 十一 | juuichi | 11
- 十五 | juugo | 15
- 二十 | nijuu | 20
- 二十四 | nijuuyon | 24
- 三十 | sanjuu | 30
- 四十七 | yonjuunana | 47
- 六十八 | rokujuuhachi | 68
- 九十九 | kyuujuukyuu | 99
- 百 | hyaku | 100
understand: Read the tens first, then the ones: 47 is four-ten-seven, yon-juu-nana. There is no word for "and" in between, and there are no special words like "eleven" or "twenty" to memorize.
? How do you say 36? | sanjuuroku | rokujuusan | sanroku | juusanroku
? What number is 五十二? | 52 | 25 | 502 | 57
apply: Write your lucky number between 11 and 99 in kanji. | 二十七 | nijuunana | 27

## 3 | N5 | 15 | Counting hundreds to millions | Counting
learn: Big numbers use 百 (100), 千 (1,000) and 万 (10,000). After that, Japanese counts in groups of ten thousand, not a thousand.
- 三百 | sanbyaku | 300
- 六百 | roppyaku | 600
- 八百 | happyaku | 800
- 千 | sen | 1,000
- 三千 | sanzen | 3,000
- 八千 | hassen | 8,000
- 一万 | ichiman | 10,000
- 十万 | juuman | 100,000
- 百万 | hyakuman | 1,000,000
- 千万 | senman | 10,000,000
- 一億 | ichioku | 100,000,000
understand: Put the comma after four digits instead of three. 250,000 becomes 25,0000, which is 二十五万, twenty-five ten-thousands. The sound changes to remember are 300 (sanbyaku), 600 (roppyaku), 800 (happyaku), 3,000 (sanzen) and 8,000 (hassen).
? How do you say 1,000,000? | hyakuman | juuman | senman | ichioku
? How many ten-thousands (万) are in 250,000? | 25 | 250 | 2,500 | 5
apply: Write the price 12,500 yen in kanji. | 一万二千五百円 | ichiman nisen gohyaku en | 12,500 yen

## 4 | N5 | 10 | Japanese counters: what they are and why they exist | Counting
learn: In Japanese you don't put a number straight in front of a noun. You add a counter, a small word that shows what kind of thing you are counting.
- 紙を二枚ください。 | kami o nimai kudasai. | Two sheets of paper, please.
- ペンが三本あります。 | pen ga sanbon arimasu. | There are three pens.
- 犬が一匹います。 | inu ga ippiki imasu. | There is one dog.
- 学生が五人います。 | gakusei ga gonin imasu. | There are five students.
- りんごを四つください。 | ringo o yottsu kudasai. | Four apples, please.
- 一つ | hitotsu | one thing
- 二つ | futatsu | two things
- 三つ | mittsu | three things
understand: English does this too: two sheets of paper, three loaves of bread. If you don't know the right counter, use the general one: 一つ, 二つ, 三つ, 四つ, 五つ, 六つ, 七つ, 八つ, 九つ, 十. The number and counter usually go after the noun and its particle.
? What does a counter tell you? | What kind of thing is being counted | How expensive something is | Who owns something | When something happened
? You forgot the right counter for a cup. What can you use? | The general counter, such as 一つ | 人, as in 二人 | No number at all | 日, as in 二日
apply: Order two of something at a cafe with the general counter. | コーヒーを二つください。 | koohii o futatsu kudasai. | Two coffees, please.

## 5 | N5 | 12 | Counting people (人) | Counting
needs: 4
learn: Japanese uses the counter 人 for people. The first two are irregular, and the rest follow a pattern.
- 一人 | hitori | one person
- 二人 | futari | two people
- 三人 | sannin | three people
- 四人 | yonin | four people
- 五人 | gonin | five people
- 七人 | shichinin | seven people
- 十人 | juunin | ten people
- 何人 | nannin | how many people
- 家族は{四人/四つ/四枚}です。 | kazoku wa yonin desu. {yonnin/yottsu/yonmai} | There are four people in my family.
- 子供が{二人/二匹/二本}います。 | kodomo ga futari imasu. {futari/nihiki/nipon} | I have two children.
understand: Hitori and futari come from old native Japanese numbers, the same family as hitotsu and futatsu. From three people on, you use the Chinese-style number plus nin. Watch four: it is yonin, not yonnin.
? How do you read 四人? | yonin | yonnin | shinin | yottari
? Which readings are irregular? | 一人 and 二人 | 三人 and 五人 | 五人 and 六人 | All of them
apply: Say how many people are in your family. | 家族は五人です。 | kazoku wa gonin desu. | There are five people in my family.

## 6 | N5 | 10 | Counting flat objects (枚) | Counting
needs: 4
learn: Use 枚 for thin, flat things: paper, tickets, photos, plates, shirts and slices of pizza.
- 一枚 | ichimai | one flat thing
- 二枚 | nimai | two flat things
- 三枚 | sanmai | three flat things
- 四枚 | yonmai | four flat things
- 十枚 | juumai | ten flat things
- 切符を{二枚/二本/二人}ください。 | kippu o nimai kudasai. {nimai/nipon/futari} | Two tickets, please.
- 写真を三枚撮りました。 | shashin o sanmai torimashita. | I took three photos.
- 皿が{四枚/四匹/四階}あります。 | sara ga yonmai arimasu. {yonmai/yonhiki/yon kai} | There are four plates.
understand: This is the friendliest counter because nothing changes sound: it is always the number plus mai.
? Which of these uses 枚? | A shirt | A pencil | A cat | A bottle
? How do you say "ten sheets"? | juumai | juppon | juunin | jukko
apply: Ask for three tickets. | 切符を三枚ください。 | kippu o sanmai kudasai. | Three tickets, please.

## 7 | N5 | 12 | Counting long objects (本) | Counting
needs: 4
learn: Use 本 for long, thin things: pens, bottles, umbrellas, trees, roads and even train lines.
- 一本 | ippon | one long thing
- 二本 | nihon | two long things
- 三本 | sanbon | three long things
- 四本 | yonhon | four long things
- 六本 | roppon | six long things
- 八本 | happon | eight long things
- 十本 | juppon | ten long things
- 傘が{一本/一枚/一匹}あります。 | kasa ga ippon arimasu. {ichipon/ichimai/ichihiki} | There is one umbrella.
- ビールを二本ください。 | biiru o nihon kudasai. | Two bottles of beer, please.
understand: The sound of 本 shifts. It becomes pon after 1, 6, 8 and 10, and bon after 3 and "how many" (nanbon). Everything else is hon. The same pattern appears with other counters that start with h, so it is worth learning well.
? How do you read 三本? | sanbon | sanhon | sanpon | mihon
? Which set all end in "pon"? | 1, 6, 8 and 10 | 2, 4, 5 and 7 | 3, 5 and 9 | 2, 3 and 4
apply: Say that you have three pens. | ペンが三本あります。 | pen ga sanbon arimasu. | I have three pens.

## 8 | N5 | 10 | Counting small objects (個) | Counting
needs: 4
learn: Use 個 for small, compact things: eggs, apples, candies, erasers and balls.
- 一個 | ikko | one small thing
- 二個 | niko | two small things
- 三個 | sanko | three small things
- 五個 | goko | five small things
- 六個 | rokko | six small things
- 八個 | hakko | eight small things
- 十個 | jukko | ten small things
- 卵を{六個/六本/六枚}買いました。 | tamago o rokko kaimashita. {rokuko/rokupon/rokumai} | I bought six eggs.
- 消しゴムが一個あります。 | keshigomu ga ikko arimasu. | There is one eraser.
understand: Numbers 1, 6, 8 and 10 squeeze into a double k: ikko, rokko, hakko, jukko. For small objects you can swap 個 with the general counter, so 三個 and 三つ both work for three apples.
? Which phrase also works for 三個 when counting apples? | 三つ | 三人 | 三本 | 三匹
? How do you read 六個? | rokko | rokuko | roppon | mutsuko
apply: Ask for five eggs. | 卵を五個ください。 | tamago o goko kudasai. | Five eggs, please.

## 9 | N5 | 10 | Counting animals (匹) | Counting
needs: 7
learn: Use 匹 for small and medium animals, fish and insects. Large animals like horses use 頭, and birds use 羽.
- 一匹 | ippiki | one small animal
- 二匹 | nihiki | two small animals
- 三匹 | sanbiki | three small animals
- 四匹 | yonhiki | four small animals
- 六匹 | roppiki | six small animals
- 十匹 | juppiki | ten small animals
- 猫が{二匹/二人/二枚}います。 | neko ga nihiki imasu. {nihiki/futari/nimai} | There are two cats.
- 魚を三匹買いました。 | sakana o sanbiki kaimashita. | I bought three fish.
understand: It changes just like 本: piki after 1, 6, 8 and 10, and biki after 3. If you know ippon, nihon, sanbon, you already know ippiki, nihiki, sanbiki.
? How do you read 三匹? | sanbiki | sanhiki | sanpiki | mippiki
? Which counter do you use for an elephant? | 頭 | 匹 | 枚 | 本
apply: Say that you have one dog. | 犬が一匹います。 | inu ga ippiki imasu. | I have one dog.

## 10 | N5 | 10 | Counting floors and buildings (階) | Counting
needs: 4
learn: Use 階 for the floors of a building. Buildings themselves are counted with 軒 for houses and shops, or 棟 for large ones.
- 一階 | ikkai | first floor
- 二階 | nikai | second floor
- 三階 | sangai | third floor
- 六階 | rokkai | sixth floor
- 八階 | hachikai | eighth floor
- 十階 | jukkai | tenth floor
- 何階 | nangai | which floor
- トイレは{二階/二枚/二個}です。 | toire wa nikai desu. {nikai/nimai/niko} | The restroom is on the second floor.
- 家が三軒あります。 | ie ga sangen arimasu. | There are three houses.
understand: The ground floor is 一階, as in American English. Basement floors add 地下, so B1 is 地下一階. The odd ones are ikkai, sangai, rokkai and jukkai. Hakkai is also heard for the eighth floor.
? How do you read 三階? | sangai | sankai | sanbai | mikai
? What does 地下一階 mean? | The first basement floor | The top floor | The first floor | One building
apply: Say which floor your room is on. | 私の部屋は二階です。 | watashi no heya wa nikai desu. | My room is on the second floor.

## 11 | N5 | 10 | Counting age (歳) | Counting
learn: Add 歳 to a number to say how old someone is.
- 一歳 | issai | one year old
- 五歳 | gosai | five years old
- 八歳 | hassai | eight years old
- 十歳 | jussai | ten years old
- 十八歳 | juuhassai | eighteen years old
- 二十歳 | hatachi | twenty years old
- 三十歳 | sanjussai | thirty years old
- 何歳ですか。 | nansai desu ka. | How old are you?
- 弟は{十歳/十人/十階}です。 | otouto wa jussai desu. {juusai/juunin/juu kai} | My little brother is ten.
understand: Twenty is special: 二十歳 is read hatachi. To ask politely, use おいくつですか instead of 何歳ですか. You may also see 才, a simpler way to write 歳.
? How do you read 二十歳? | hatachi | nijuusai | futatsusai | nisai
? Which question is more polite? | おいくつですか | 何歳ですか | 何歳？ | いくら？
apply: Say your age. | 二十五歳です。 | nijuugosai desu. | I'm twenty-five.

## 12 | N5 | 15 | Counting days and dates | Dates and time
learn: The first ten days of the month have special names. After that, most days are the number plus nichi.
- 一日 | tsuitachi | the 1st
- 二日 | futsuka | the 2nd
- 三日 | mikka | the 3rd
- 四日 | yokka | the 4th
- 五日 | itsuka | the 5th
- 六日 | muika | the 6th
- 七日 | nanoka | the 7th
- 八日 | youka | the 8th
- 九日 | kokonoka | the 9th
- 十日 | tooka | the 10th
- 十四日 | juuyokka | the 14th
- 二十日 | hatsuka | the 20th
- 二十四日 | nijuuyokka | the 24th
understand: These words also count days, so 三日 is "the 3rd" or "three days". The one exception is a single day, which is 一日 read ichinichi. Don't mix up yokka (4th) and youka (8th).
? How do you read 八日? | youka | yokka | hachinichi | muika
? 一日 means "one day". How is it read? | ichinichi | tsuitachi | hitohi | futsuka
apply: Say today's date (just the day). | 今日は二十二日です。 | kyou wa nijuuninichi desu. | Today is the 22nd.

## 13 | N5 | 10 | Days of the week | Dates and time
learn: Every day ends in 曜日. The first part is a natural element, or the sun or moon.
- 月曜日 | getsuyoubi | Monday
- 火曜日 | kayoubi | Tuesday
- 水曜日 | suiyoubi | Wednesday
- 木曜日 | mokuyoubi | Thursday
- 金曜日 | kinyoubi | Friday
- 土曜日 | doyoubi | Saturday
- 日曜日 | nichiyoubi | Sunday
- 今日は何曜日ですか。 | kyou wa nanyoubi desu ka. | What day is it today?
understand: The kanji give you a picture for each day: moon, fire, water, tree, gold, earth, sun. Two match English exactly: Monday is moon day and Sunday is sun day. Friends often drop the ending and say getsuyou or just 月.
? Which day has the kanji for water? | Wednesday | Thursday | Tuesday | Saturday
? What does the 金 in 金曜日 mean? | Gold | Fire | Earth | Tree
apply: Say what day it is tomorrow. | 明日は水曜日です。 | ashita wa suiyoubi desu. | Tomorrow is Wednesday.

## 14 | N5 | 10 | Months of the year | Dates and time
learn: Months are just the number plus 月 (gatsu). There are no names to memorize.
- 一月 | ichigatsu | January
- 二月 | nigatsu | February
- 三月 | sangatsu | March
- 四月 | shigatsu | April
- 五月 | gogatsu | May
- 六月 | rokugatsu | June
- 七月 | shichigatsu | July
- 八月 | hachigatsu | August
- 九月 | kugatsu | September
- 十月 | juugatsu | October
- 十一月 | juuichigatsu | November
- 十二月 | juunigatsu | December
understand: This is where the second readings matter. April is always shigatsu, July is shichigatsu and September is kugatsu. To count months, use か月: 三か月 (sankagetsu) is "three months".
? How do you read 四月? | shigatsu | yongatsu | yogatsu | shichigatsu
? What is the difference between 三月 and 三か月? | March and three months | Three months and March | There is none | March and the 3rd
apply: Say which month your birthday is in. | 誕生日は九月です。 | tanjoubi wa kugatsu desu. | My birthday is in September.

## 15 | N5 | 12 | Telling the time | Dates and time
learn: Add 時 (ji) to a number for the hour. For half past, add 半 (han).
- 一時 | ichiji | one o'clock
- 四時 | yoji | four o'clock
- 七時 | shichiji | seven o'clock
- 九時 | kuji | nine o'clock
- 十二時 | juuniji | twelve o'clock
- 三時半 | sanji han | half past three
- 午前八時 | gozen hachiji | 8 a.m.
- 午後六時 | gogo rokuji | 6 p.m.
- 今、何時ですか。 | ima, nanji desu ka. | What time is it now?
understand: Three hours use the less common reading: 4 is yoji, 7 is shichiji and 9 is kuji. Put 午前 (a.m.) or 午後 (p.m.) before the time, not after it.
? How do you read 四時? | yoji | yonji | shiji | shichiji
? Where does 午後 go? | Before the time | After the time | At the end of the sentence | It replaces 時
apply: Say what time you get up. | 七時半に起きます。 | shichiji han ni okimasu. | I get up at half past seven.

## 16 | N5 | 12 | Counting minutes and hours | Dates and time
needs: 15
learn: Minutes use 分, read fun or pun. For a length of time in hours, add 間: 時間.
- 一分 | ippun | one minute
- 二分 | nifun | two minutes
- 三分 | sanpun | three minutes
- 五分 | gofun | five minutes
- 十分 | juppun | ten minutes
- 三十分 | sanjuppun | thirty minutes
- 一時間 | ichijikan | one hour
- 二時間半 | nijikan han | two and a half hours
- 駅まで{五分/五時/五日}かかります。 | eki made gofun kakarimasu. {go fun/go ji/itsuka} | It takes five minutes to the station.
understand: Minutes ending in 1, 3, 4, 6, 8 and 0 use pun, and those ending in 2, 5, 7 and 9 use fun. Keep 時 and 時間 apart: 三時 is three o'clock, but 三時間 is three hours.
? What is the difference between 二時 and 二時間? | Two o'clock and two hours | Two hours and two o'clock | 2 a.m. and 2 p.m. | There is none
? How do you read 十分 (10 minutes)? | juppun | juufun | toofun | juubun
apply: Say how long your trip to school or work takes. | 三十分かかります。 | sanjuppun kakarimasu. | It takes thirty minutes.

## 17 | N5 | 10 | Talking about your birthday | Dates and time
needs: 14
learn: A date goes month first, then day, so May 3rd is 五月三日. Birthday is 誕生日.
- 誕生日 | tanjoubi | birthday
- 誕生日はいつですか。 | tanjoubi wa itsu desu ka. | When is your birthday?
- 誕生日は五月三日です。 | tanjoubi wa gogatsu mikka desu. | My birthday is May 3rd.
- 私は二千一年に生まれました。 | watashi wa nisen'ichinen ni umaremashita. | I was born in 2001.
- お誕生日おめでとうございます。 | otanjoubi omedetou gozaimasu. | Happy birthday.
- 来月は母の誕生日です。 | raigetsu wa haha no tanjoubi desu. | Next month is my mother's birthday.
- 今日で二十歳になります。 | kyou de hatachi ni narimasu. | I turn twenty today.
understand: Japanese goes from big to small: year, month, day, weekday. A full date looks like 二〇二六年十二月二十二日. Add お to someone else's birthday to be polite, but not to your own.
? In what order is a full date given? | Year, month, day | Day, month, year | Month, day, year | Day, year, month
? Which is polite when talking about someone else's birthday? | お誕生日 | 誕生 | 私の誕生日 | 生まれ
apply: Say your birthday, month and day. | 誕生日は十月二十日です。 | tanjoubi wa juugatsu hatsuka desu. | My birthday is October 20th.

## 18 | N5 | 12 | Prices, money, and yen | Counting
needs: 3
learn: Money is counted in 円, read en. Ask the price with いくらですか.
- いくらですか。 | ikura desu ka. | How much is it?
- 百円 | hyakuen | 100 yen
- 五百円 | gohyakuen | 500 yen
- 千円 | sen'en | 1,000 yen
- 三千八百円 | sanzen happyakuen | 3,800 yen
- 一万円 | ichiman'en | 10,000 yen
- これは{いくら/いつ/だれ}ですか。 | kore wa ikura desu ka. {ikura/itsu/dare} | How much is this?
- 全部で二千円です。 | zenbu de nisen'en desu. | It's 2,000 yen in total.
- 高いですね。 | takai desu ne. | That's expensive.
understand: Coins come in 1, 5, 10, 50, 100 and 500 yen, and notes start at 1,000. Notice there is no y sound: 円 is en in Japanese, even though English says yen.
? How do you read 円? | en | yen | in | man
? How do you say 3,800 yen? | sanzen happyakuen | sansen hachihyakuen | sanbyaku happyakuen | mitsuzen yaen
apply: Ask how much a book costs. | この本はいくらですか。 | kono hon wa ikura desu ka. | How much is this book?

## 19 | N5 | 10 | Basic ordinal numbers: first, second, third | Counting
learn: To turn a number into "first" or "second", add 番目 after the number and counter.
- 一番目 | ichibanme | first
- 二番目 | nibanme | second
- 三番目 | sanbanme | third
- 一つ目 | hitotsume | the first one
- 二つ目 | futatsume | the second one
- 一番 | ichiban | number one, the most
- 二番目の人です。 | nibanme no hito desu. | It's the second person.
- 三つ目の駅で降ります。 | mittsume no eki de orimasu. | I get off at the third station.
- 初めて | hajimete | for the first time
understand: The little 目 turns any counter into an ordinal: 二人目 is the second person, 三枚目 is the third sheet. Formal documents use 第 in front instead, as in 第一.
? What does 目 add to a counter? | It makes it "first, second, third" | It makes it plural | It makes it a question | It means "eye" there
? What does 二人目 mean? | The second person | Two people | Both people | Twice
apply: Say that something is your second time. | 日本は二回目です。 | nihon wa nikaime desu. | This is my second time in Japan.

## 20 | N5 | 15 | Reviewing numbers, dates, counters, and time | Review
review: 1-19
learn: This checks everything from Phase 1. The practice and the test pull questions from lessons 1 to 19, so you get a new mix each time.
- 二月十四日は金曜日です。 | nigatsu juuyokka wa kinyoubi desu. | February 14th is a Friday.
- 三時半に友達が二人来ます。 | sanji han ni tomodachi ga futari kimasu. | Two friends are coming at half past three.
- 切符を二枚ください。いくらですか。 | kippu o nimai kudasai. ikura desu ka. | Two tickets, please. How much are they?
- 猫が三匹と犬が一匹います。 | neko ga sanbiki to inu ga ippiki imasu. | There are three cats and one dog.
understand: If you miss something, note which lesson it came from and go back to it. Dates, 本 and 匹 are the ones most people need to see twice.
? Which counter goes with bottles? | 本 | 枚 | 匹 | 人
? How do you read 二十日? | hatsuka | hatachi | nijuunichi | futsuka
apply: Describe a plan: a date, a time and how many people. | 五月三日の六時に四人で会います。 | gogatsu mikka no rokuji ni yonin de aimasu. | Four of us are meeting at six on May 3rd.
`;
