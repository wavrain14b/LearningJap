// The kanji database: 1,000 kanji, one per line.
//
//   kanji | level | meaning | on readings | kun readings
//
// - Every kanji on the usual N5, N4, N3 and N2 lists, plus the 21 most common N1 kanji.
// - Within a level, the most used kanji come first.
// - Readings run from most to least useful. A dot marks where the kanji ends and
//   the hiragana begins: ta.beru is written 食べる.
// - To add a kanji, copy a line and change it. The order here is the order in the app.
//
// Readings and meanings come from KANJIDIC2, ranked with JMdict, by the Electronic
// Dictionary Research and Development Group (edrdg.org), CC BY-SA 4.0. Some meanings
// were simplified. This file is shared under the same license.
// The JLPT publishes no official kanji lists; levels follow Jonathan Waller's
// JLPT Resources (tanos.co.uk), CC BY.

window.KANJI_DB = `
日 | N5 | day, sun, Japan | nichi, jitsu | hi, ka
一 | N5 | one | ichi, itsu | hito.tsu, hito
国 | N5 | country | koku | kuni
人 | N5 | person | jin, nin | hito
年 | N5 | year | nen | toshi
大 | N5 | large, big | dai, tai | oo.kii, oo
十 | N5 | ten | juu | too
二 | N5 | two | ni | futa.tsu, futa
本 | N5 | book, origin, main | hon | moto
中 | N5 | in, inside, middle | chuu | naka
長 | N5 | long, leader | chou | naga.i
出 | N5 | exit, leave, go out | shutsu | de.ru, da.su
三 | N5 | three | san | mittsu, mi
時 | N5 | time, hour | ji | toki
行 | N5 | go, carry out | kou, gyou | i.ku, yu.ku, okona.u
見 | N5 | see, look | ken | mi.ru, mi.eru, mi.seru
月 | N5 | month, moon | gatsu, getsu | tsuki
後 | N5 | behind, back, later | go, kou | ato, ushi.ro, nochi
前 | N5 | in front, before | zen | mae
生 | N5 | life, birth, raw | sei, shou | i.kiru, u.mareru, nama
五 | N5 | five | go | itsu.tsu
間 | N5 | interval, between | kan, ken | ma, aida, ai
上 | N5 | above, up | jou | ue, a.garu, a.geru, nobo.ru, kami
東 | N5 | east | tou | higashi
四 | N5 | four | shi | yon, yo, yottsu
今 | N5 | now | kon | ima
金 | N5 | gold, money | kin | kane, kana
九 | N5 | nine | kyuu, ku | kokono.tsu
入 | N5 | enter, put in | nyuu | hai.ru, i.reru, i.ru
学 | N5 | study, learning, science | gaku | mana.bu
高 | N5 | tall, high, expensive | kou | taka.i, taka.maru, taka.meru
円 | N5 | yen, circle, round | en | maru.i, maru
子 | N5 | child | shi, su | ko, ne
外 | N5 | outside | gai | soto, hoka, hazu.su, hazu.reru
八 | N5 | eight | hachi | yattsu, ya
六 | N5 | six | roku | muttsu, mu
下 | N5 | below, down, descend | ka, ge | shita, sa.garu, sa.geru, kuda.ru, o.riru
来 | N5 | come, next | rai | ku.ru, ki
気 | N5 | spirit, mood, air | ki, ke | 
小 | N5 | small, little | shou | chii.sai, ko, o
七 | N5 | seven | shichi | nana, nana.tsu
山 | N5 | mountain | san | yama
話 | N5 | talk, story | wa | hanashi, hana.su
女 | N5 | woman, female | jo, nyo, nyou | onna, me
北 | N5 | north | hoku | kita
午 | N5 | noon | go | uma
百 | N5 | hundred | hyaku, byaku | 
書 | N5 | write | sho | ka.ku
先 | N5 | before, ahead, previous | sen | saki, ma.zu
名 | N5 | name, famous | mei, myou | na
川 | N5 | stream, river | sen | kawa
千 | N5 | thousand | sen | chi
水 | N5 | water | sui | mizu
半 | N5 | half | han | naka.ba
男 | N5 | male | dan, nan | otoko, o
西 | N5 | west | sei, sai, su | nishi
電 | N5 | electricity | den | 
校 | N5 | school | kou | 
語 | N5 | word, language | go | kata.ru, kata.rau
土 | N5 | soil, earth, ground | do, to | tsuchi
木 | N5 | tree, wood | moku, boku | ki, ko
聞 | N5 | hear, ask, listen | bun, mon | ki.ku, ki.koeru
食 | N5 | eat, food | shoku | ta.beru, ku.u
車 | N5 | car | sha | kuruma
何 | N5 | what | ka | nani, nan
南 | N5 | south | nan, na | minami
万 | N5 | ten thousand | man, ban | 
毎 | N5 | every | mai | goto
白 | N5 | white | haku | shiro, shiro.i, shira
天 | N5 | heaven, sky | ten | ama
母 | N5 | mother | bo | haha
火 | N5 | fire | ka | hi
右 | N5 | right | u, yuu | migi
読 | N5 | read | doku | yo.mu
友 | N5 | friend | yuu | tomo
左 | N5 | left | sa | hidari
休 | N5 | rest, day off | kyuu | yasu.mu, yasu.meru, yasu.maru
父 | N5 | father | fu | chichi
雨 | N5 | rain | u | ame, ama
会 | N4 | meet, meeting | kai | a.u
同 | N4 | same, agree, equal | dou | ona.ji
事 | N4 | matter, thing, fact | ji | koto
自 | N4 | oneself | ji, shi | mizuka.ra, ono.zukara
社 | N4 | company, firm, office | sha | 
発 | N4 | depart, emit | hatsu | 
者 | N4 | someone, person | sha | mono
地 | N4 | ground, earth | chi, ji | 
業 | N4 | business, work | gyou | waza
方 | N4 | direction, way, person | hou | kata
新 | N4 | new | shin | ara.ta, atara.shii
場 | N4 | location, place | jou | ba
員 | N4 | member, employee | in | 
立 | N4 | stand up, rise, set up | ritsu | ta.tsu, ta.teru, tate
開 | N4 | open, unfold, unseal | kai | hira.ku, hira.keru, a.keru, a.ku
手 | N4 | hand | shu | te
力 | N4 | power, strength, strong | ryoku, riki | chikara
問 | N4 | question, ask, problem | mon | to.u, ton
代 | N4 | replace, era, fee | dai, tai | yo, ka.waru, ka.eru, shiro
明 | N4 | bright, light | mei, myou | aki.raka, a.kuru, a.kari, aka.rui
動 | N4 | move, motion, change | dou | ugo.ku, ugo.kasu
京 | N4 | capital | kyou, kin | 
目 | N4 | eye | moku, boku | me
通 | N4 | pass through, commute | tsuu, tsu | too.ru, too.su, kayo.u
言 | N4 | say, word | gen, gon | i.u, koto
理 | N4 | reason, logic | ri | 
体 | N4 | body | tai | karada
田 | N4 | rice field, rice paddy | den | ta
主 | N4 | lord, chief, master | shu | nushi, omo
題 | N4 | topic, title | dai | 
意 | N4 | idea, mind, heart | i | 
不 | N4 | not, un- | fu | 
作 | N4 | make | saku, sa | tsuku.ru
用 | N4 | use, business | you | mochi.iru
度 | N4 | degrees, occurrence, time | do | tabi
強 | N4 | strong | kyou, gou | tsuyo.i, tsuyo.maru, tsuyo.meru, shi.iru
公 | N4 | public, prince, official | kou | ooyake
持 | N4 | hold, have | ji | mo.tsu, mo.teru
野 | N4 | plains, field, rustic | ya | no
以 | N4 | by means of, from | i | motte
思 | N4 | think | shi | omo.u
家 | N4 | house, home, family | ka, ke | ie, uchi, ya
世 | N4 | world, generation | se, sei | yo
多 | N4 | many, frequent, much | ta | oo.i
正 | N4 | correct, justice, righteous | sei, shou | tada.shii, tada.su, masa.ni, masa
安 | N4 | cheap, safe, calm | an | yasu, yasu.i, yasu.raka
院 | N4 | institution | in | 
心 | N4 | heart, mind, spirit | shin | kokoro
界 | N4 | world, boundary | kai | 
教 | N4 | teach, faith, doctrine | kyou | oshi.eru, oso.waru
文 | N4 | sentence, writing | bun, mon | fumi
元 | N4 | origin, former | gen, gan | moto
重 | N4 | heavy, important, esteem | juu, chou | omo.i, kasa.neru, kasa.naru, e
近 | N4 | near | kin | chika.i
考 | N4 | consider, think over | kou | kanga.eru
画 | N4 | picture, stroke | ga, kaku | kaku.suru
海 | N4 | sea, ocean | kai | umi
売 | N4 | sell | bai | u.ru, u.reru
知 | N4 | know | chi | shi.ru, shi.raseru
道 | N4 | road, way | dou | michi
集 | N4 | gather, meet, congregate | shuu | atsu.meru, atsu.maru, tsudo.u
別 | N4 | separate, different | betsu | waka.reru
物 | N4 | thing, object, matter | butsu, motsu | mono
使 | N4 | use | shi | tsuka.u
品 | N4 | goods, refinement, dignity | hin | shina
計 | N4 | measure, plan | kei | haka.ru
死 | N4 | death, die | shi | shi.nu
特 | N4 | special | toku | 
私 | N4 | I, private | shi | watashi
始 | N4 | commence, begin | shi | haji.meru, haji.maru
朝 | N4 | morning, dynasty, regime | chou | asa
運 | N4 | carry, luck | un | hako.bu
終 | N4 | end, finish | shuu | o.eru, o.waru
台 | N4 | stand, platform | dai, tai | 
広 | N4 | wide, broad, spacious | kou | hiro.i, hiro.geru, hiro.maru, hiro.meru
住 | N4 | dwell, reside, live | juu | su.mu, su.mau
真 | N4 | true | shin | ma
有 | N4 | have, exist | yuu, u | a.ru
口 | N4 | mouth | kou, ku | kuchi
少 | N4 | few, little | shou | suko.shi, suku.nai
町 | N4 | town, village, block | chou | machi
料 | N4 | fee, materials | ryou | 
工 | N4 | craft, construction | kou, ku | 
建 | N4 | build | ken | ta.teru, ta.tsu
空 | N4 | sky, empty | kuu | kara, sora, a.ku, a.keru
急 | N4 | hurry, emergency, sudden | kyuu | iso.gu
止 | N4 | stop, halt | shi | ya.mu, to.maru, to.meru, todo.maru
送 | N4 | send | sou | oku.ru
切 | N4 | cut | setsu, sai | ki.ru, ki.reru
転 | N4 | roll, turn | ten | koro.garu, koro.gasu, koro.bu
研 | N4 | sharpen, study | ken | to.gu
足 | N4 | foot, leg, be enough | soku | ashi, ta.riru, ta.ru, ta.su
究 | N4 | research, study | kyuu | 
楽 | N4 | fun, ease, music | raku, gaku | tano.shii, tano.shimu
起 | N4 | get up, happen | ki | o.kiru, o.koru, o.kosu
着 | N4 | wear, arrive | chaku | ki.ru, ki.seru, tsu.ku, tsu.keru
店 | N4 | store, shop | ten | mise
病 | N4 | ill, sick | byou | ya.mu, yamai
質 | N4 | quality, substance | shitsu | 
待 | N4 | wait, depend on | tai | ma.tsu
試 | N4 | test, try, attempt | shi | kokoro.miru, tame.su
族 | N4 | tribe, family | zoku | 
銀 | N4 | silver | gin | 
早 | N4 | early, fast | sou, sa | haya, haya.i, haya.maru, haya.meru
映 | N4 | reflect, reflection | ei | utsu.ru, utsu.su, ha.eru
親 | N4 | parent, intimacy, relative | shin | oya, shita.shii, shita.shimu
験 | N4 | test, effect | ken | 
英 | N4 | England, English | ei | 
医 | N4 | doctor, medicine | i | 
仕 | N4 | serve, work | shi | tsuka.eru
去 | N4 | leave, past | kyo, ko | sa.ru
味 | N4 | flavor, taste | mi | aji, aji.wau
写 | N4 | copy, photograph | sha | utsu.su, utsu.ru
字 | N4 | character, letter, word | ji | aza
答 | N4 | solution, answer | tou | kota.eru
夜 | N4 | night, evening | ya | yoru, yo
音 | N4 | sound, noise | on, in | oto, ne
注 | N4 | pour, pay attention | chuu | soso.gu, sa.su, tsu.gu
帰 | N4 | return home | ki | kae.ru, kae.su
古 | N4 | old | ko | furu.i, furu
歌 | N4 | song, sing | ka | uta, uta.u
買 | N4 | buy | bai | ka.u
悪 | N4 | bad | aku, o | waru.i, waru, a.shi
図 | N4 | map, drawing, plan | zu, to | haka.ru
週 | N4 | week | shuu | 
室 | N4 | room, apartment, chamber | shitsu | muro
歩 | N4 | walk | ho, bu | aru.ku, ayu.mu
風 | N4 | wind, air, style | fuu, fu | kaze, kaza
紙 | N4 | paper | shi | kami
黒 | N4 | black | koku | kuro, kuro.i, kuro.zumu
花 | N4 | flower | ka | hana
春 | N4 | springtime, spring | shun | haru
赤 | N4 | red | seki | aka, aka.i
青 | N4 | blue, green | sei | ao, ao.i
館 | N4 | building, mansion, palace | kan | 
屋 | N4 | shop, roof, house | oku | ya
色 | N4 | color | shoku, shiki | iro
走 | N4 | run | sou | hashi.ru
秋 | N4 | autumn | shuu | aki
夏 | N4 | summer | ka, ge | natsu
習 | N4 | learn | shuu | nara.u
駅 | N4 | station | eki | 
洋 | N4 | ocean, sea, foreign | you | 
旅 | N4 | trip, travel | ryo | tabi
服 | N4 | clothes | fuku | 
夕 | N4 | evening | seki | yuu
借 | N4 | borrow, rent | shaku | ka.riru
曜 | N4 | weekday | you | 
飲 | N4 | drink | in | no.mu
肉 | N4 | meat | niku | 
貸 | N4 | lend | tai | ka.su, kashi
堂 | N4 | public chamber, hall | dou | 
鳥 | N4 | bird, chicken | chou | tori
飯 | N4 | meal, boiled rice | han | meshi
勉 | N4 | effort, study | ben | 
冬 | N4 | winter | tou | fuyu
昼 | N4 | daytime, noon | chuu | hiru
茶 | N4 | tea | cha, sa | 
弟 | N4 | younger brother | tei, dai, de | otouto
牛 | N4 | cow | gyuu | ushi
魚 | N4 | fish | gyo | sakana, uo
兄 | N4 | older brother | kei, kyou | ani
犬 | N4 | dog | ken | inu
妹 | N4 | younger sister | mai | imouto
姉 | N4 | older sister | shi | ane
漢 | N4 | China, kanji | kan | 
政 | N3 | politics, government | sei | matsurigoto
議 | N3 | deliberation, consultation | gi | 
民 | N3 | people, nation, subjects | min | tami
連 | N3 | take along, connect | ren | tsura.naru, tsura.neru, tsu.reru
対 | N3 | against, versus | tai, tsui | 
部 | N3 | section, club, part | bu | 
合 | N3 | fit, suit, join | gou, ga | ai, a.u, a.waseru, a.wasu
市 | N3 | market, city, town | shi | ichi
内 | N3 | inside, within, between | nai | uchi
相 | N3 | mutual, together | sou, shou | ai
定 | N3 | decide, fix | tei, jou | sada.meru, sada.maru, sada.ka
回 | N3 | times, turn, rotate | kai | mawa.ru, mawa.su
選 | N3 | choose, elect | sen | era.bu
米 | N3 | rice, America | bei, mai | kome
実 | N3 | reality, fruit | jitsu | mi, mino.ru
関 | N3 | connection, barrier | kan | seki, kaka.waru
決 | N3 | decide, fix, agree upon | ketsu | ki.meru, ki.maru
全 | N3 | whole, entire, all | zen | matta.ku, sube.te
表 | N3 | surface, table, express | hyou | omote, arawa.su, ara.wasu, arawa.reru
戦 | N3 | war, battle, match | sen | tataka.u, ikusa
経 | N3 | pass, manage | kei, kyou | he.ru, ta.tsu
最 | N3 | most | sai | motto.mo
現 | N3 | present, appear | gen | arawa.reru, arawa.su
調 | N3 | investigate, tone | chou | shira.beru, totono.u
化 | N3 | change, take the form of | ka, ke | ba.keru
当 | N3 | hit, right, this | tou | a.taru, a.teru
約 | N3 | promise, about | yaku | 
首 | N3 | neck | shu | kubi
法 | N3 | method, law, rule | hou | nori
性 | N3 | sex, gender, nature | sei, shou | 
要 | N3 | need, main point, essence | you | kaname, i.ru
制 | N3 | system, law, rule | sei | 
治 | N3 | cure, govern | chi, ji | osa.meru, osa.maru, nao.ru, nao.su
務 | N3 | task, duties | mu | tsuto.meru
成 | N3 | turn into, become, get | sei | na.ru, na.su
期 | N3 | period, time, date | ki | 
取 | N3 | take | shu | tori, to.ru
都 | N3 | capital, city | to, tsu | miyako
和 | N3 | harmony, Japanese style | wa | yawa.ragu, yawa.rageru, nago.mu, nago.yaka
機 | N3 | machine, chance | ki | hata
平 | N3 | even, flat, peace | hei, byou | tai.ra, hira
加 | N3 | add, addition, increase | ka | kuwa.eru, kuwa.waru
受 | N3 | receive, accept | ju | u.keru, u.karu
続 | N3 | continue | zoku | tsuzu.ku, tsuzu.keru
進 | N3 | advance, proceed, progress | shin | susu.mu, susu.meru
数 | N3 | number, count | suu, su | kazu, kazo.eru
記 | N3 | write down, record | ki | shiru.su
初 | N3 | first time, beginning | sho | hatsu, haji.me, haji.mete, ui
指 | N3 | finger, point to, indicate | shi | yubi, sa.su
権 | N3 | right, authority | ken | 
支 | N3 | support, branch | shi | sasa.eru
産 | N3 | give birth, produce | san | u.mu, ubu
点 | N3 | spot, point, mark | ten | tsu.keru, tsu.ku, tomo.su
報 | N3 | report, news, reward | hou | muku.iru
済 | N3 | finish, settle | sai | su.mu, su.manai, su.masu
活 | N3 | active, living | katsu | 
原 | N3 | original, plain | gen | hara
共 | N3 | together, both, neither | kyou | tomo.ni, tomo
得 | N3 | gain, get, find | toku | e.ru, u.ru
解 | N3 | solve, untie, understand | kai | to.ku, to.keru, hodo.ku, hodo.keru
交 | N3 | mix, exchange | kou | maji.waru, ma.jiru, ma.zaru, ma.zeru
資 | N3 | assets, resources, capital | shi | 
予 | N3 | beforehand | yo | arakaji.me
向 | N3 | face, direction | kou | mu.kou, muka.i, mu.ku, mu.keru
際 | N3 | occasion, side, edge | sai | kiwa
勝 | N3 | victory, win, prevail | shou | masa.ru, ka.tsu
面 | N3 | face, surface, mask | men | tsura, omote, omo
告 | N3 | tell, inform | koku | tsu.geru
反 | N3 | opposite, anti- | han | so.ru, kae.ru, kae.su
判 | N3 | judge, stamp | han, ban | waka.ru
認 | N3 | recognize, admit | nin | mito.meru
参 | N3 | participate, go (humble) | san | mai.ru
利 | N3 | profit, advantage, benefit | ri | ki.ku
組 | N3 | group, assemble | so | kumi, ku.mu
信 | N3 | faith, truth, fidelity | shin | 
在 | N3 | exist, be located | zai | a.ru
件 | N3 | affair, case, matter | ken | 
側 | N3 | side | soku | gawa, soba
任 | N3 | responsibility, duty, term | nin | maka.seru, maka.su
引 | N3 | pull | in | hi.ku
求 | N3 | request, want, wish for | kyuu | moto.meru
所 | N3 | place, extent | sho | tokoro, dokoro, toko
次 | N3 | next, order, sequence | ji, shi | tsugi, tsu.gu
昨 | N3 | yesterday, previous | saku | 
論 | N3 | argument, discourse | ron | 
官 | N3 | bureaucrat, the government | kan | 
増 | N3 | increase, add, augment | zou | ma.su, fu.eru, fu.yasu
係 | N3 | person in charge, connection | kei | kakari, kaka.waru
感 | N3 | emotion, feeling, sensation | kan | 
情 | N3 | feelings, emotion, passion | jou | nasa.ke
投 | N3 | throw, discard, abandon | tou | na.geru
示 | N3 | show, indicate, point out | ji, shi | shime.su
変 | N3 | unusual, change, strange | hen | ka.waru, ka.eru
打 | N3 | strike, hit, knock | da | u.tsu, bu.tsu
直 | N3 | fix, direct, honest | choku, jiki | tada.chini, su.gu, nao.su, nao.ru
両 | N3 | both | ryou | 
式 | N3 | style, ceremony, rite | shiki | 
確 | N3 | certain, confirm | kaku | tashi.ka, tashi.kameru
果 | N3 | result, fruit | ka | ha.tasu, ha.teru
容 | N3 | contents, contain | you | 
必 | N3 | certainly, must | hitsu | kanara.zu
演 | N3 | perform | en | 
歳 | N3 | years old, age | sai, sei | 
争 | N3 | contend, dispute, argue | sou | araso.u
談 | N3 | discuss, talk | dan | 
能 | N3 | ability | nou | yo.ku
位 | N3 | rank, grade, throne | i | kurai, gurai
置 | N3 | placement, put, set | chi | o.ku
流 | N3 | flow, current | ryuu | naga.su, naga.reru
格 | N3 | status, rule | kaku | 
疑 | N3 | doubt, distrust, be suspicious | gi | utaga.u
過 | N3 | pass, exceed | ka | su.giru, su.gosu
局 | N3 | bureau, board, office | kyoku | 
放 | N3 | set free, release, fire | hou | hou.ru, hana.su, hana.tsu, hana.reru
常 | N3 | usual, ordinary, normal | jou | tsune
状 | N3 | condition, form, letter | jou | 
球 | N3 | ball, sphere | kyuu | 
職 | N3 | post, employment, work | shoku | 
与 | N3 | bestow, participate in, give | yo | ata.eru
供 | N3 | offer, accompany | kyou, ku | sona.eru, tomo
役 | N3 | role, duty | yaku, eki | 
構 | N3 | structure, care about | kou | kama.eru, kama.u
割 | N3 | divide, split, percent | katsu | wari, wa.ru, wa.reru, sa.ku
費 | N3 | expense, cost, spend | hi | tsui.yasu
付 | N3 | attach | fu | tsu.keru, tsu.ku
由 | N3 | reason | yuu, yu, yui | yoshi
説 | N3 | opinion, theory, explanation | setsu, zei | to.ku
難 | N3 | difficult, impossible, trouble | nan | muzuka.shii, kata.i
優 | N3 | excellent, gentle | yuu, u | yasa.shii, sugu.reru
夫 | N3 | husband, man | fu, fuu, bu | otto
収 | N3 | income, obtain, reap | shuu | osa.meru, osa.maru
断 | N3 | decline, cut off | dan | ta.tsu, kotowa.ru
石 | N3 | stone | seki, koku, shaku | ishi
違 | N3 | difference, differ | i | chiga.u
消 | N3 | erase, turn off, vanish | shou | ki.eru, ke.su
神 | N3 | god, spirit | shin, jin | kami, kan
番 | N3 | number, turn | ban | 
規 | N3 | standard, measure | ki | 
術 | N3 | art, technique, skill | jutsu | 
備 | N3 | equip, provision, preparation | bi | sona.eru, sona.waru
宅 | N3 | home, house, residence | taku | 
害 | N3 | harm, injury | gai | 
配 | N3 | distribute, deliver | hai | kuba.ru
警 | N3 | warn, guard | kei | 
育 | N3 | raise, grow up | iku | soda.tsu, soda.teru, haguku.mu
席 | N3 | seat, mat, occasion | seki | 
訪 | N3 | call on, visit, look up | hou | tazu.neru, otozu.reru
乗 | N3 | ride, get on | jou | no.ru, no.seru
残 | N3 | remain, leftover | zan | noko.su, noko.ru
想 | N3 | thought, idea | sou, so | 
声 | N3 | voice | sei | koe
念 | N3 | wish, sense, idea | nen | 
助 | N3 | help, rescue, assist | jo | tasu.keru, tasu.karu, suke
労 | N3 | labor, thank for, reward for | rou | itawa.ru
例 | N3 | example | rei | tato.eru
然 | N3 | so, natural | zen, nen | shika.shi
限 | N3 | limit, restrict | gen | kagi.ru
追 | N3 | chase, drive away, follow | tsui | o.u
商 | N3 | make a deal, selling, merchant | shou | 
葉 | N3 | leaf | you | ha
伝 | N3 | transmit, tell | den | tsuta.waru, tsuta.eru, tsuta.u, tsute
働 | N3 | work | dou | hatara.ku
形 | N3 | shape, form, style | kei, gyou | katachi, kata
景 | N3 | scenery, view | kei | 
落 | N3 | fall, drop, come down | raku | o.chiru, o.tosu
好 | N3 | like, fond of | kou | kono.mu
退 | N3 | retreat, withdraw, retire | tai | shirizo.ku, hi.ku, no.ku, no.keru
頭 | N3 | head | tou, to, zu | atama, kashira
負 | N3 | lose, defeat, bear | fu | ma.keru, ma.kasu, o.u
渡 | N3 | cross, hand over | to | wata.ru, wata.su
失 | N3 | lose, miss | shitsu | ushina.u
差 | N3 | distinction, difference | sa | sa.su
末 | N3 | end, close, tip | matsu | sue
守 | N3 | guard, protect, defend | shu, su | mamo.ru, mori
若 | N3 | young | nyaku, jaku, nya | waka, mo.shi, waka.i, mo.shikuha
種 | N3 | species, kind, class | shu | tane
美 | N3 | beauty, beautiful | bi | utsuku.shii
命 | N3 | fate, command, decree | mei, myou | inochi
福 | N3 | blessing, fortune, luck | fuku | 
望 | N3 | hope, wish | bou | nozo.mu, mochi
非 | N3 | not, un-, mistake | hi | 
観 | N3 | outlook, look, appearance | kan | 
察 | N3 | guess, presume, surmise | satsu | 
段 | N3 | grade, steps, stairs | dan | 
横 | N3 | sideways, side, horizontal | ou | yoko
深 | N3 | deep, heighten, intensify | shin | fuka.i, fuka.maru, fuka.meru, mi
申 | N3 | say (humble), apply | shin | mou.su, saru
様 | N3 | manner, Mr./Ms. (polite) | you | sama
財 | N3 | property, money, wealth | zai, sai | 
港 | N3 | harbor | kou | minato
識 | N3 | knowledge, know | shiki | 
呼 | N3 | call, call out to, invite | ko | yo.bu
達 | N3 | accomplished, reach, arrive | tatsu | tachi
良 | N3 | good, pleasing, skilled | ryou | yo.i
候 | N3 | weather, season | kou | sourou
程 | N3 | extent, degree, law | tei | hodo
満 | N3 | full, fullness, enough | man | mi.chiru, mi.tasu
敗 | N3 | failure, defeat, reversal | hai | yabu.reru
値 | N3 | price, cost, value | chi | ne, atai
突 | N3 | stab, protruding, thrust | totsu | tsu.ku
光 | N3 | ray, light | kou | hikari, hika.ru
路 | N3 | path, route, road | ro | 
科 | N3 | department, course, section | ka | 
積 | N3 | pile up, accumulate | seki | tsu.mu, tsu.moru
他 | N3 | other, another, the others | ta | hoka
処 | N3 | deal with, place | sho | 
太 | N3 | fat, thick | tai, ta | futo.i, futo.ru
客 | N3 | guest, visitor, customer | kyaku, kaku | 
否 | N3 | negate, no, noes | hi | iya
師 | N3 | expert, teacher, master | shi | 
登 | N3 | ascend, climb up | tou, to | nobo.ru
易 | N3 | easy, ready to, simple | eki, i | yasa.shii, yasu.i
速 | N3 | quick, fast | soku | sumi.yaka, haya.i, haya.meru, haya
存 | N3 | exist, suppose, be aware of | zon, son | 
飛 | N3 | fly, skip, scatter | hi | to.bu, to.basu
殺 | N3 | kill, murder, butcher | satsu, sai | koro.su
号 | N3 | nickname, number, item | gou | 
単 | N3 | simple, one, single | tan | 
座 | N3 | sit, seat | za | suwa.ru
破 | N3 | rend, rip, tear | ha | yabu.ru, yabu.reru
除 | N3 | exclude, division, remove | jo, ji | nozo.ku
完 | N3 | perfect, completion, end | kan | 
降 | N3 | fall, get off | kou | o.riru, o.rosu, fu.ru
責 | N3 | blame, condemn, censure | seki | se.meru
捕 | N3 | catch, capture | ho | to.raeru, to.rawareru, to.ru, tora.eru
危 | N3 | dangerous, fear, uneasy | ki | abu.nai, aya.ui, aya.bumu
給 | N3 | supply, wage | kyuu | 
苦 | N3 | suffering, trial, worry | ku | kuru.shii, kuru.shimu, kuru.shimeru, niga.i
迎 | N3 | welcome, meet, greet | gei | muka.eru
園 | N3 | park, garden, yard | en | sono
具 | N3 | tool, equipment | gu | sona.eru
辞 | N3 | quit, word | ji | ya.meru
因 | N3 | cause, factor, depend on | in | yo.ru
馬 | N3 | horse | ba | uma, ma
愛 | N3 | love, affection, favourite | ai | ito.shii, mana
富 | N3 | wealth, enrich, abundant | fu, fuu | tomi, to.mu
彼 | N3 | he, boyfriend | hi | kare, kano
未 | N3 | not yet | mi | ma.da, hitsuji
舞 | N3 | dance, flit, circle | bu | mai, ma.u
亡 | N3 | die, deceased | bou, mou | na.ki
冷 | N3 | cool, cold, chill | rei | tsume.tai, hi.eru, hi.yayaka, hi.yasu
適 | N3 | suitable | teki | 
婦 | N3 | lady, woman, wife | fu | 
寄 | N3 | draw near, stop in, bring near | ki | yo.ru, yo.seru
込 | N3 | crowded, put into |  | ko.mu, ko.meru
顔 | N3 | face, expression | gan | kao
類 | N3 | sort, kind, variety | rui | 
余 | N3 | surplus, too much | yo | ama.ru, ama.su, anma.ri
王 | N3 | king, rule, magnate | ou | 
返 | N3 | return, give back | hen | kae.su, kae.ru
妻 | N3 | wife, spouse | sai | tsuma
背 | N3 | stature, height, back | hai | se, sei, somu.ku
熱 | N3 | heat, fever | netsu | atsu.i
宿 | N3 | inn, lodging, relay station | shuku | yado, yado.ru, yado.su
薬 | N3 | medicine | yaku | kusuri
険 | N3 | steep, dangerous | ken | kewa.shii
頼 | N3 | trust, request | rai | tano.mu, tano.moshii, tayo.ru
覚 | N3 | memorize, learn, remember | kaku | obo.eru, sa.masu, sa.meru
船 | N3 | ship, boat | sen | fune, funa
途 | N3 | route, way, road | to | 
許 | N3 | permit, approve | kyo | yuru.su
抜 | N3 | slip out, extract, pull out | batsu | nu.ku, nu.keru, nu.kasu, nu.karu
便 | N3 | convenient, mail, flight | bin, ben | tayo.ri
留 | N3 | stay, stop, detain | ryuu, ru | todo.meru, to.maru
罪 | N3 | guilt, sin, crime | zai | tsumi
努 | N3 | effort | do | tsuto.meru
精 | N3 | spirit, refined | sei, shou | 
散 | N3 | scatter, disperse, spend | san | chi.ru, chi.rasu, chi.rakasu, chi.rakaru
静 | N3 | quiet | sei, jou | shizu.ka, shizu.maru, shizu.meru, shizu
婚 | N3 | marriage | kon | 
喜 | N3 | rejoice, take pleasure in | ki | yoroko.bu, yoroko.basu
浮 | N3 | floating, float | fu | u.ku, u.kareru, u.kabu, u.kaberu
絶 | N3 | discontinue, sever, cut off | zetsu | ta.eru, ta.tsu, ta.yasu
幸 | N3 | happiness | kou | saiwa.i, shiawa.se, sachi
押 | N3 | push | ou | o.su, o.saeru
倒 | N3 | overthrow, fall, collapse | tou | tao.reru, tao.su
等 | N3 | equal, etc. | tou | hito.shii, nado
老 | N3 | old man, old age, grow old | rou | o.iru, fu.keru
曲 | N3 | bend, music, melody | kyoku | ma.garu, ma.geru
払 | N3 | pay |  | hara.u
庭 | N3 | courtyard, garden, yard | tei | niwa
徒 | N3 | pupil, on foot | to | ada
勤 | N3 | diligence, become employed | kin | tsuto.meru
遅 | N3 | late, slow | chi | oku.reru, oku.rasu, oso.i
居 | N3 | reside, to be, exist | kyo | i.ru, o.ru
雑 | N3 | miscellaneous | zatsu, zou | 
招 | N3 | beckon, invite, summon | shou | mane.ku
困 | N3 | be in trouble | kon | koma.ru
欠 | N3 | lack, gap, fail | ketsu | ka.keru, ka.ku
更 | N3 | further, renew | kou | sara.ni, fu.keru, sara
刻 | N3 | engrave, cut fine, chop | koku | kiza.mu
賛 | N3 | approve, praise, assist | san | 
抱 | N3 | embrace, hug, hold in arms | hou | kaka.eru, da.ku, ida.ku
犯 | N3 | crime, sin, offense | han | oka.su
恐 | N3 | fear, dread, awe | kyou | oso.reru, oso.roshii, oso.ru
息 | N3 | breath | soku | iki
遠 | N3 | distant, far | en | too.i
戻 | N3 | re-, return, revert |  | modo.su, modo.ru
願 | N3 | petition, request, vow | gan | nega.u
絵 | N3 | picture, drawing, painting | e, kai | 
越 | N3 | surpass, cross over, move to | etsu | ko.su, ko.eru
欲 | N3 | longing, covetousness, greed | yoku | hossuru, ho.shii
痛 | N3 | pain, hurt, damage | tsuu | ita.i, ita.mu, ita.mashii, ita.meru
笑 | N3 | laugh | shou | wara.u
互 | N3 | mutually, reciprocally | go | taga.i
束 | N3 | bundle, sheaf, ream | soku | taba, taba.neru
似 | N3 | becoming, resemble, imitate | ji | ni.ru
列 | N3 | file, row, rank | retsu, re | 
探 | N3 | grope, search, look for | tan | sagu.ru, saga.su
逃 | N3 | escape, flee, shirk | tou | ni.geru, ni.gasu, noga.reru, noga.su
遊 | N3 | play | yuu, yu | aso.bu, aso.basu
迷 | N3 | astray, be perplexed, in doubt | mei | mayo.u
夢 | N3 | dream, vision, illusion | mu | yume
君 | N3 | you, Mr. (casual) | kun | kimi
閉 | N3 | closed, shut | hei | to.jiru, shi.meru, shi.maru, to.zasu
緒 | N3 | together, beginning | sho, cho | o
折 | N3 | fold, break, fracture | setsu | ori, o.ru, o.reru
草 | N3 | grass, weeds, herbs | sou | kusa
暮 | N3 | evening, twilight, livelihood | bo | ku.reru, ku.rasu
酒 | N3 | sake, alcohol | shu | sake, saka
悲 | N3 | grieve, sad, deplore | hi | kana.shii, kana.shimu
晴 | N3 | clear up | sei | ha.reru, ha.rasu
掛 | N3 | hang, suspend, depend |  | ka.keru, ka.karu
到 | N3 | arrival, proceed, reach | tou | 
寝 | N3 | lie down, sleep, rest | shin | ne.ru, ne.kasu
暗 | N3 | darkness, disappear, shade | an | kura.i
盗 | N3 | steal, rob, pilfer | tou | nusu.mu
吸 | N3 | suck, imbibe, inhale | kyuu | su.u
陽 | N3 | sunshine, yang principle, male | you | 
御 | N3 | honorable (polite prefix) | go, gyo | o, on, mi
歯 | N3 | tooth, cog | shi | ha
忘 | N3 | forget | bou | wasu.reru
雪 | N3 | snow | setsu | yuki
吹 | N3 | blow, breathe, puff | sui | fu.ku
娘 | N3 | daughter, girl |  | musume
誤 | N3 | mistake, err, do wrong | go | ayama.ru
洗 | N3 | wash, inquire into, probe | sen | ara.u
慣 | N3 | accustomed, get used to | kan | na.reru, na.rasu
礼 | N3 | salute, bow, ceremony | rei | 
窓 | N3 | window, pane | sou | mado
昔 | N3 | once upon a time, antiquity |  | mukashi
貧 | N3 | poverty, poor | hin, bin | mazu.shii
怒 | N3 | angry, be offended | do | oko.ru
泳 | N3 | swim | ei | oyo.gu
祖 | N3 | ancestor, pioneer, founder | so | 
杯 | N3 | counter for cupfuls, glass | hai | sakazuki
疲 | N3 | exhausted, tire, weary | hi | tsuka.reru
皆 | N3 | all, everything | kai | minna, mina
鳴 | N3 | chirp, cry, bark | mei | na.ku, na.ru, na.rasu
腹 | N3 | abdomen, belly, stomach | fuku | hara
煙 | N3 | smoke | en | kemuri, kemu.ru, kemu.i
眠 | N3 | sleep, die, sleepy | min | nemu.ru, nemu.i
怖 | N3 | dreadful, be frightened | fu | kowa.i, kowa.garu
耳 | N3 | ear | ji | mimi
頂 | N3 | place on the head, receive | chou | itada.ku, itadaki
箱 | N3 | box, chest, case |  | hako
晩 | N3 | nightfall, night | ban | 
寒 | N3 | cold | kan | samu.i
髪 | N3 | hair of the head | hatsu | kami
忙 | N3 | busy, occupied, restless | bou | isoga.shii
才 | N3 | talent, years old | sai | 
靴 | N3 | shoes | ka | kutsu
恥 | N3 | shame, dishonor | chi | haji, ha.jiru, ha.zukashii, ha.jirau
偶 | N3 | by chance, even number | guu | 
偉 | N3 | admirable, greatness, famous | i | era.i
猫 | N3 | cat |  | neko
幾 | N3 | how many, how much, how far | ki | iku, iku.tsu, iku.ra
党 | N2 | party, faction, clique | tou | 
協 | N2 | co-, cooperation | kyou | 
総 | N2 | general, whole, all | sou | 
区 | N2 | ward, district | ku | 
領 | N2 | jurisdiction, dominion, fief | ryou | 
県 | N2 | prefecture | ken | 
設 | N2 | establishment, provision | setsu | mou.keru
改 | N2 | reformation, change, modify | kai | arata.meru, arata.maru
府 | N2 | borough, urban prefecture | fu | 
査 | N2 | investigate | sa | 
委 | N2 | committee, entrust to, devote | i | yuda.neru
軍 | N2 | army, force, troops | gun | 
団 | N2 | group, association | dan, ton | 
各 | N2 | each, every, either | kaku | onoono
島 | N2 | island | tou | shima
革 | N2 | leather, skin, reform | kaku | kawa
村 | N2 | village, town | son | mura
勢 | N2 | forces, energy | sei, zei | ikio.i
減 | N2 | dwindle, decrease, reduce | gen | he.ru, he.rasu
再 | N2 | again, twice, second time | sai, sa | futata.bi
税 | N2 | tax, duty | zei | 
営 | N2 | occupation, camp, perform | ei | itona.mu
比 | N2 | compare, race, ratio | hi | kura.beru
防 | N2 | ward off, defend, protect | bou | fuse.gu
補 | N2 | supplement, supply, make good | ho | ogina.u
境 | N2 | boundary, border, region | kyou, kei | sakai
導 | N2 | guidance, leading, conduct | dou | michibi.ku
副 | N2 | vice-, assistant, aide | fuku | 
算 | N2 | calculate, divining, number | san | soro
輸 | N2 | transport, send, be inferior | yu | 
述 | N2 | mention, state, speak | jutsu | no.beru
線 | N2 | line, track | sen | 
農 | N2 | agriculture, farmers | nou | 
州 | N2 | state, province | shuu | su
武 | N2 | warrior, military, chivalry | bu, mu | 
象 | N2 | elephant, pattern after, image | shou, zou | 
域 | N2 | range, region, limits | iki | 
額 | N2 | forehead, tablet, plaque | gaku | hitai
欧 | N2 | Europe | ou | 
担 | N2 | shouldering, carry, raise | tan | katsu.gu, nina.u
準 | N2 | semi-, correspond to, conform | jun | nazora.eru, jun.jiru, jun.zuru
賞 | N2 | prize, reward, praise | shou | 
辺 | N2 | environs, boundary, border | hen | ata.ri
造 | N2 | create, make, structure | zou | tsuku.ru
被 | N2 | incur, cover, veil | hi | kabu.ru, kabu.seru
技 | N2 | skill, art, craft | gi | waza
低 | N2 | lower, short, humble | tei | hiku.meru, hiku.i
復 | N2 | return, again, restore | fuku | 
移 | N2 | shift, move, change | i | utsu.ru, utsu.su
個 | N2 | individual | ko | 
門 | N2 | gate, counter for cannons | mon | kado, to
課 | N2 | chapter, lesson, section | ka | 
脳 | N2 | brain, memory | nou | 
極 | N2 | poles, settlement, conclusion | kyoku, goku | kiwa.meru, kiwa.maru, kiwa.mi
含 | N2 | contain, include, bear in mind | gan | fuku.mu, fuku.meru
蔵 | N2 | storehouse | zou | kura
量 | N2 | quantity, measure, weight | ryou | haka.ru
型 | N2 | mould, type, model | kei | kata
況 | N2 | condition, situation | kyou | 
針 | N2 | needle, pin, staple | shin | hari
専 | N2 | specialty, exclusive, mainly | sen | moppa.ra
谷 | N2 | valley | koku | tani
史 | N2 | history, chronicle | shi | 
階 | N2 | storey, stair | kai | 
管 | N2 | pipe, tube, wind instrument | kan | kuda
兵 | N2 | soldier, private, troops | hei, hyou | 
接 | N2 | touch, contact, adjoin | setsu | 
細 | N2 | dainty, get thin, taper | sai | koma.kai, hoso.i, koma.ka, hoso.ru
効 | N2 | merit, efficacy, efficiency | kou | ki.ku
丸 | N2 | round, full, perfection | gan | maru, maru.meru, maru.i
湾 | N2 | gulf, bay, inlet | wan | 
録 | N2 | record | roku | 
省 | N2 | focus, government ministry | shou, sei | kaeri.miru, habu.ku
旧 | N2 | old times, old things, former | kyuu | 
橋 | N2 | bridge | kyou | hashi
岸 | N2 | beach | gan | kishi
周 | N2 | circumference, circuit, lap | shuu | mawa.ri
材 | N2 | lumber, log, timber | zai | 
戸 | N2 | door, counter for houses | ko | to
央 | N2 | center, middle | ou | 
券 | N2 | ticket | ken | 
編 | N2 | compilation, knit, plait | hen | a.mu
捜 | N2 | search, look for, locate | sou | saga.su
竹 | N2 | bamboo | chiku | take
超 | N2 | transcend, super-, ultra- | chou | ko.eru, ko.su
並 | N2 | row, and, besides | hei | nami, na.mi, nara.beru, nara.bu
療 | N2 | heal, cure | ryou | 
採 | N2 | pick, take, fetch | sai | to.ru
森 | N2 | forest, woods | shin | mori
競 | N2 | emulate, compete with, bid | kyou, kei | kiso.u, se.ru
介 | N2 | mediate, assist | kai | 
根 | N2 | root, head | kon | ne
販 | N2 | marketing, sell, trade | han | 
歴 | N2 | curriculum, continuation | reki | 
将 | N2 | commander, soon | shou | 
幅 | N2 | hanging scroll, width | fuku | haba
般 | N2 | general, all | han | 
貿 | N2 | trade, exchange | bou | 
講 | N2 | lecture, club, association | kou | 
林 | N2 | grove, forest | rin | hayashi
装 | N2 | attire, dress, pretend | sou, shou | yosoo.u
諸 | N2 | various, many, several | sho | 
劇 | N2 | drama, play | geki | 
河 | N2 | river | ka | kawa
航 | N2 | navigate, sail, cruise | kou | 
鉄 | N2 | iron | tetsu | 
児 | N2 | newborn babe, child | ji, ni | 
禁 | N2 | prohibition, ban, forbid | kin | 
印 | N2 | stamp, seal, mark | in | shirushi
逆 | N2 | inverted, reverse, opposite | gyaku | saka.sa, saka.rau, saka
換 | N2 | interchange, period, change | kan | ka.eru
久 | N2 | long time, old story | kyuu | hisa.shii
短 | N2 | short | tan | mijika.i
油 | N2 | oil, fat | yu | abura
暴 | N2 | outburst, rave, fret | bou, baku | aba.reru
輪 | N2 | wheel, ring, circle | rin | wa
占 | N2 | fortune-telling, occupy | sen | shi.meru, urana.u
植 | N2 | plant | shoku | u.eru
清 | N2 | pure, purify, cleanse | sei, shin | kiyo.i
倍 | N2 | double, twice, times | bai | 
均 | N2 | level, average | kin | 
億 | N2 | hundred million, 10^8 | oku | 
圧 | N2 | pressure, push, overwhelm | atsu | 
芸 | N2 | technique, art, craft | gei | 
署 | N2 | signature, govt office | sho | 
伸 | N2 | expand, stretch, extend | shin | no.biru, no.basu
停 | N2 | halt, stopping | tei | 
爆 | N2 | bomb, burst open, pop | baku | 
陸 | N2 | land | riku | 
玉 | N2 | jewel, ball | gyoku | tama
波 | N2 | wave | ha | nami
帯 | N2 | sash, belt, obi | tai | obi, o.biru
延 | N2 | prolong, stretching | en | no.biru, no.basu
羽 | N2 | feathers | u | wa, hane, ha
固 | N2 | harden, set, clot | ko | kata.meru, kata.maru, kata.i
則 | N2 | rule, follow, based on | soku | 
乱 | N2 | riot, war, disorder | ran | mida.reru, mida.su
普 | N2 | universal, wide, generally | fu | 
測 | N2 | fathom, plan, scheme | soku | haka.ru
豊 | N2 | bountiful, excellent, rich | hou | yuta.ka
厚 | N2 | thick, heavy, rich | kou | atsu.i
齢 | N2 | age | rei | yowai
囲 | N2 | surround, besiege, store | i | kako.mu, kako.u
卒 | N2 | graduate, soldier, private | sotsu | 
略 | N2 | abbreviation, omission | ryaku | hobo
承 | N2 | acquiesce, hear, listen to | shou | uketamawa.ru
順 | N2 | obey, order, turn | jun | 
岩 | N2 | boulder, rock, cliff | gan | iwa
練 | N2 | practice, gloss, train | ren | ne.ru
軽 | N2 | light, easy | kei | karu.i, karo.yaka, karo.njiru
了 | N2 | complete, finish | ryou | 
庁 | N2 | government office | chou | 
城 | N2 | castle | jou, sei | shiro
患 | N2 | afflicted, disease, be ill | kan | wazura.u
層 | N2 | stratum, social class, layer | sou | 
版 | N2 | printing block, printing plate | han | 
令 | N2 | orders, ancient laws, command | rei | 
角 | N2 | angle, corner, square | kaku | kado, tsuno
絡 | N2 | entwine, coil around | raku | kara.mu, kara.maru
損 | N2 | damage, loss, disadvantage | son | soko.nau, sokona.u, soko.neru
募 | N2 | recruit, campaign, gather | bo | tsuno.ru
裏 | N2 | back, reverse side | ri | ura
仏 | N2 | Buddha, France | butsu, futsu | hotoke
績 | N2 | exploits, achievements | seki | 
築 | N2 | fabricate, build, construct | chiku | kizu.ku
貨 | N2 | freight, goods, property | ka | 
混 | N2 | mix, blend, confuse | kon | ma.jiru, ma.zaru, ma.zeru, ko.mu
昇 | N2 | rise up | shou | nobo.ru
池 | N2 | pond, cistern, pool | chi | ike
血 | N2 | blood | ketsu | chi
温 | N2 | warm | on | atata.kai, atata.maru, atata.meru, atata.ka
季 | N2 | seasons | ki | 
星 | N2 | star, spot, dot | sei | hoshi
永 | N2 | eternity, long, lengthy | ei | 
著 | N2 | renowned, publish, write | cho | arawa.su, ichijiru.shii
誌 | N2 | document, records | shi | 
庫 | N2 | warehouse, storehouse | ko | 
刊 | N2 | publish, carve, engrave | kan | 
像 | N2 | statue, picture, image | zou | 
香 | N2 | incense, smell, perfume | kou | kao.ru
坂 | N2 | slope, incline, hill |  | saka
底 | N2 | bottom, sole, depth | tei | soko
布 | N2 | linen, cloth, spread | fu | nuno
寺 | N2 | Buddhist temple | ji | tera
宇 | N2 | eaves, roof, house | u | 
巨 | N2 | gigantic, big, large | kyo | 
震 | N2 | quake, shake, tremble | shin | furu.eru
希 | N2 | hope, beg, request | ki | 
触 | N2 | contact, touch, feel | shoku | fu.reru, sawa.ru
依 | N2 | reliant, depend on, therefore | i | 
籍 | N2 | enroll, domiciliary register | seki | 
汚 | N2 | dirty, pollute, disgrace | o | yogo.su, yogo.reru, kitana.i
枚 | N2 | sheet of... | mai | 
複 | N2 | duplicate, double, compound | fuku | 
郵 | N2 | mail | yuu | 
仲 | N2 | go-between, relationship | chuu | naka
栄 | N2 | flourish, prosperity, honor | ei | e, saka.eru, ha.eru
札 | N2 | tag, paper money, placard | satsu | fuda
板 | N2 | plank, board, plate | ban, han | ita
骨 | N2 | skeleton, bone, remains | kotsu | hone
傾 | N2 | lean, incline, tilt | kei | katamu.ku, katamu.keru, kashi.geru
届 | N2 | deliver, reach, arrive |  | todo.keru, todo.ku
巻 | N2 | scroll, volume, book | kan, ken | maki, ma.ku
燃 | N2 | burn, blaze, glow | nen | mo.eru, mo.yasu, mo.su
跡 | N2 | tracks, mark, print | seki | ato
包 | N2 | wrap, pack up, cover | hou | tsutsu.mu, kuru.mu
駐 | N2 | stop-over, reside in, resident | chuu | 
弱 | N2 | weak, frail | jaku | yowa.i, yowa.ru, yowa.maru, yowa.meru
紹 | N2 | introduce, inherit, help | shou | 
雇 | N2 | employ, hire | ko | yato.u
替 | N2 | exchange, spare, substitute | tai | ka.eru, ka.waru
預 | N2 | deposit, custody, leave with | yo | azu.keru, azu.karu
焼 | N2 | burn, grill, bake | shou | ya.ku, ya.keru
簡 | N2 | simplicity, brevity | kan | 
章 | N2 | badge, chapter, composition | shou | 
臓 | N2 | internal organ | zou | 
律 | N2 | rhythm, law, regulation | ritsu, richi | 
贈 | N2 | presents, send, give to | zou | oku.ru
照 | N2 | illuminate, shine, compare | shou | te.ru, te.rasu, te.reru
薄 | N2 | dilute, thin, weak | haku | usu.i, usu.meru, usu.maru, usu
群 | N2 | flock, group, crowd | gun | mu.reru, mura.garu
秒 | N2 | second | byou | 
奥 | N2 | inside, back, depths | ou | oku, oku.maru
詰 | N2 | packed, close, pressed | kitsu | tsu.meru, tsu.maru, tsu.mu
双 | N2 | pair, set, comparison | sou | futa
刺 | N2 | thorn, pierce, stab | shi | sa.su, sa.saru, toge, sashi
純 | N2 | genuine, purity, innocence | jun | 
翌 | N2 | the following, next | yoku | 
快 | N2 | cheerful, pleasant, agreeable | kai | kokoroyo.i
片 | N2 | one-sided, leaf, sheet | hen | kata
敬 | N2 | awe, respect, honor | kei | uyama.u
悩 | N2 | trouble, worry, in pain | nou | naya.mu, naya.masu, naya.mashii
泉 | N2 | spring, fountain | sen | izumi
皮 | N2 | pelt, skin, hide | hi | kawa
漁 | N2 | fishing, fishery | ryou, gyo | asa.ru
荒 | N2 | laid waste, rough, rude | kou | ara.i, a.reru, a.rasu, ara
貯 | N2 | savings, store, lay in | cho | 
硬 | N2 | stiff, hard | kou | kata.i
埋 | N2 | bury, be filled up, embedded | mai | u.meru, u.maru, uzu.meru, uzu.maru
柱 | N2 | pillar, post, cylinder | chuu | hashira
祭 | N2 | ritual, offer prayers, deify | sai | matsuri, matsu.ru
袋 | N2 | sack, bag, pouch |  | fukuro
筆 | N2 | writing brush, writing | hitsu | fude
訓 | N2 | instruction, explanation, read | kun | 
浴 | N2 | bathe, be favored with | yoku | a.biru, a.biseru
童 | N2 | juvenile, child | dou | warabe
宝 | N2 | treasure, wealth, valuables | hou | takara
封 | N2 | seal, closing | fuu, hou | 
胸 | N2 | bosom, breast, chest | kyou | mune
砂 | N2 | sand | sa, sha | suna
塩 | N2 | salt | en | shio
賢 | N2 | intelligent, wise, wisdom | ken | kashiko.i
腕 | N2 | arm, ability, talent | wan | ude
兆 | N2 | portent, 10^12, trillion | chou | 
床 | N2 | bed, counter for beds, floor | shou | toko, yuka
毛 | N2 | fur, hair, feather | mou | ke
緑 | N2 | green | ryoku, roku | midori
尊 | N2 | revered, valuable, precious | son | tatto.i, touto.i, tatto.bu, touto.bu
祝 | N2 | celebrate, congratulate | shuku, shuu | iwa.u
柔 | N2 | tender, weakness, gentleness | juu, nyuu | yawa.raka, yawa.rakai, yawa.ra
殿 | N2 | mr., hall, mansion | den, ten | tono
濃 | N2 | concentrated, thick, dark | nou | ko.i
液 | N2 | fluid, liquid, juice | eki | 
衣 | N2 | garment, clothes, dressing | i | koromo
肩 | N2 | shoulder | ken | kata
零 | N2 | zero, spill, overflow | rei | kobo.su, kobo.reru
幼 | N2 | infancy, childhood | you | osana.i
荷 | N2 | baggage, shoulder-pole load | ka | ni
泊 | N2 | stay overnight | haku | to.maru, to.meru
黄 | N2 | yellow | ou, kou | ki, ko
甘 | N2 | sweet, coax, pamper | kan | ama.i, ama.eru, ama.yakasu, uma.i
臣 | N2 | retainer, minister | jin, shin | 
浅 | N2 | shallow, superficial, wretched | sen | asa.i
掃 | N2 | sweep, brush | sou | ha.ku
雲 | N2 | cloud | un | kumo
掘 | N2 | dig, delve, excavate | kutsu | ho.ru
捨 | N2 | discard, throw away, abandon | sha | su.teru
軟 | N2 | soft | nan | yawa.raka, yawa.rakai
沈 | N2 | sink, be submerged, subside | chin | shizu.mu, shizu.meru
凍 | N2 | frozen, congeal, refrigerate | tou | koo.ru, kogo.eru
乳 | N2 | milk, breasts | nyuu | chichi, chi
恋 | N2 | romance, in love, yearn for | ren | koi, koi.shii
紅 | N2 | crimson, deep red | kou, ku | beni, kurenai, aka.i
郊 | N2 | outskirts, suburbs, rural area | kou | 
腰 | N2 | loins, hips, waist | you | koshi
炭 | N2 | charcoal, coal | tan | sumi
踊 | N2 | jump, dance, leap | you | odo.ru
冊 | N2 | tome, counter for books | satsu | 
勇 | N2 | courage, cheer up, bravery | yuu | isa.mu
械 | N2 | contraption, fetter, machine | kai | 
菜 | N2 | vegetable, side dish, greens | sai | na
珍 | N2 | rare, curious, strange | chin | mezura.shii
卵 | N2 | egg, ovum, spawn | ran | tamago
湖 | N2 | lake | ko | mizuumi
喫 | N2 | consume, eat, drink | kitsu | 
干 | N2 | dry | kan | ho.su, hi.ru
虫 | N2 | insect, bug | chuu | mushi
刷 | N2 | printing, print, brush | satsu | su.ru
湯 | N2 | hot water, bath, hot spring | tou | yu
溶 | N2 | melt, dissolve, thaw | you | to.keru, to.kasu, to.ku
鉱 | N2 | mineral, ore | kou | 
涙 | N2 | tears | rui | namida
匹 | N2 | counter for small animals |  | hiki
孫 | N2 | grandchild, descendants | son | mago
鋭 | N2 | pointed, sharpness, edge | ei | surudo.i
枝 | N2 | bough, branch, twig | shi | eda
塗 | N2 | paint, plaster, daub | to | nu.ru
軒 | N2 | eaves, counter for houses | ken | noki
毒 | N2 | poison, virus, venom | doku | 
叫 | N2 | shout, exclaim, yell | kyou | sake.bu
拝 | N2 | worship, adore, pray to | hai | oga.mu
氷 | N2 | icicle, ice, hail | hyou | koori, hi
乾 | N2 | drought, dry, dessicate | kan | kawa.ku, kawa.kasu
棒 | N2 | rod, stick, cane | bou | 
祈 | N2 | pray, wish | ki | ino.ru
拾 | N2 | pick up, gather, find | shuu | hiro.u
粉 | N2 | flour, powder, dust | fun | kona, ko
糸 | N2 | thread | shi | ito
綿 | N2 | cotton | men | wata
汗 | N2 | sweat, perspire | kan | ase
銅 | N2 | copper | dou | 
湿 | N2 | damp, wet, moist | shitsu | shime.ru
瓶 | N2 | bottle, vial, jar | bin | 
咲 | N2 | blossom, bloom |  | sa.ku
召 | N2 | call, eat/wear (honorific) | shou | me.su
缶 | N2 | tin can, container | kan | 
隻 | N2 | vessels, counter for ships | seki | 
脂 | N2 | fat, grease, tallow | shi | abura
蒸 | N2 | steam, heat, sultry | jou | mu.su
肌 | N2 | skin |  | hada
耕 | N2 | till, plow, cultivate | kou | tagaya.su
鈍 | N2 | dull, slow, foolish | don | nibu.i, nibu.ru
泥 | N2 | mud, mire, adhere to | dei, de | doro
隅 | N2 | corner, nook | guu | sumi
灯 | N2 | lamp, light | tou | hi, tomo.su
辛 | N2 | spicy, bitter, hot | shin | kara.i, tsura.i, kanoto
磨 | N2 | grind, polish, scour | ma | miga.ku
麦 | N2 | barley, wheat | baku | mugi
姓 | N2 | surname | sei, shou | 
筒 | N2 | cylinder, pipe, tube | tou | tsutsu
鼻 | N2 | nose, snout | bi | hana
粒 | N2 | grains, drop | ryuu | tsubu
詞 | N2 | word, part of speech | shi | kotoba
胃 | N2 | stomach | i | 
畳 | N2 | tatami mat, fold, shut up | jou | tatami, tata.mu
机 | N2 | desk, table | ki | tsukue
膚 | N2 | skin, body, grain | fu | 
濯 | N2 | laundry, wash, pour on | taku | 
塔 | N2 | pagoda, tower, steeple | tou | 
沸 | N2 | seethe, boil, ferment |  | wa.ku, wa.kasu
灰 | N2 | ash | kai | hai
菓 | N2 | sweets, cake | ka | 
帽 | N2 | cap, headgear | bou | 
枯 | N2 | wither, die, dry up | ko | ka.reru
涼 | N2 | refreshing, nice and cool | ryou | suzu.shii, suzu.mu
舟 | N2 | boat, ship | shuu | funa
貝 | N2 | shellfish |  | kai
符 | N2 | token, sign, mark | fu | 
憎 | N2 | hate, detest | zou | niku.mu, niku.rashii, niku.shimi, niku.i
皿 | N2 | dish, a helping, plate |  | sara
肯 | N2 | agreement, consent | kou | 
燥 | N2 | parch, dry up | sou | hasha.gu
畜 | N2 | livestock | chiku | 
挟 | N2 | pinch, between | kyou | hasa.mu, hasa.maru
曇 | N2 | cloudy |  | kumo.ru
滴 | N2 | drip, drop | teki | shizuku
伺 | N2 | pay respects, visit, ask |  | ukaga.u
氏 | N1 | family name, surname, clan | shi | uji
統 | N1 | overall, relationship, ruling | tou | 
保 | N1 | protect, guarantee, keep | ho | tamo.tsu
第 | N1 | ordinal prefix (No. 1) | dai | 
結 | N1 | tie, bind, contract | ketsu | musu.bu, yu.u
派 | N1 | faction, group, party | ha | 
案 | N1 | plan, suggestion, draft | an | 
策 | N1 | scheme, plan, policy | saku | 
基 | N1 | fundamentals, foundation | ki | 
価 | N1 | value, price | ka | 
提 | N1 | propose, take along | tei | sa.geru
挙 | N1 | raise, hold, plan | kyo | a.geru, a.garu
応 | N1 | apply, answer, yes | ou | kota.eru
企 | N1 | undertake, scheme, design | ki | kuwada.teru, takura.mu
検 | N1 | examination, investigate | ken | 
藤 | N1 | wisteria | tou | fuji
沢 | N1 | swamp, marsh, brilliance | taku | sawa
裁 | N1 | tailor, judge, decision | sai | ta.tsu, saba.ku
証 | N1 | evidence, proof, certificate | shou | akashi
援 | N1 | abet, help, save | en | 
施 | N1 | give, bestow, perform | shi, se | hodoko.su
`;
