// The kana and their accepted readings. A slash separates alternatives;
// the first one is what the app shows as the answer.
{
  const HIRAGANA = [
    { title: "Basic", rows: [
      "あ a い i う u え e お o",
      "か ka き ki く ku け ke こ ko",
      "さ sa し shi/si す su せ se そ so",
      "た ta ち chi/ti つ tsu/tu て te と to",
      "な na に ni ぬ nu ね ne の no",
      "は ha ひ hi ふ fu/hu へ he ほ ho",
      "ま ma み mi む mu め me も mo",
      "や ya ゆ yu よ yo",
      "ら ra り ri る ru れ re ろ ro",
      "わ wa を wo/o ん n",
    ]},
    { title: "With marks", rows: [
      "が ga ぎ gi ぐ gu げ ge ご go",
      "ざ za じ ji/zi ず zu ぜ ze ぞ zo",
      "だ da ぢ ji/di/dji づ zu/du/dzu で de ど do",
      "ば ba び bi ぶ bu べ be ぼ bo",
      "ぱ pa ぴ pi ぷ pu ぺ pe ぽ po",
    ]},
    { title: "Combined", rows: [
      "きゃ kya きゅ kyu きょ kyo",
      "しゃ sha/sya しゅ shu/syu しょ sho/syo",
      "ちゃ cha/tya ちゅ chu/tyu ちょ cho/tyo",
      "にゃ nya にゅ nyu にょ nyo",
      "ひゃ hya ひゅ hyu ひょ hyo",
      "みゃ mya みゅ myu みょ myo",
      "りゃ rya りゅ ryu りょ ryo",
      "ぎゃ gya ぎゅ gyu ぎょ gyo",
      "じゃ ja/jya/zya じゅ ju/jyu/zyu じょ jo/jyo/zyo",
      "びゃ bya びゅ byu びょ byo",
      "ぴゃ pya ぴゅ pyu ぴょ pyo",
    ]},
  ];

  // Every katakana sits exactly 0x60 after its hiragana in Unicode.
  const toKatakana = s => [...s].map(c => String.fromCharCode(c.charCodeAt(0) + 0x60)).join("");

  const build = (script, convert) => HIRAGANA.map((section, s) => ({
    title: section.title,
    groups: section.rows.map((row, r) => {
      const parts = row.split(" "), cards = [];
      for (let i = 0; i < parts.length; i += 2) {
        const show = convert(parts[i]);
        cards.push({ id: show, show, answers: parts[i + 1].split("/"), note: "" });
      }
      return { id: `${script}-${s}-${r}`, cards };
    }),
  }));

  window.KANA = { hiragana: build("hiragana", s => s), katakana: build("katakana", toKatakana) };
}
