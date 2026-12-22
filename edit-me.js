// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change the app. You don't need any other file.
//
//  Three rules that prevent almost every mistake:
//    1. Keep the "quotes" around text
//    2. Keep the comma at the end of each line.
//    3. Copy a whole line and change the words inside it.
// ─────────────────────────────────────────────────────────────

window.EDIT_ME = {

  // The name at the top of the app
  title: "Learning Japanese",

  // true  = jump to the next square as soon as the answer is right
  // false = always wait for Enter
  autoAdvance: true,

  // How loud the right and wrong sounds are: 0 is silent, 1 is full volume
  soundVolume: 0.5,

  // How many kana the "Practice weak ones" button gives you
  weakCount: 10,

  // Day colors. Put any color between the quotes, or leave "" for the default.
  // Example:  cover: "#ff9ecb",
  colors: {
    cover: "",   // the notebook cover behind everything
    lines: "",   // the lines on the paper
    pen: "",     // the pen that circles right answers
  },

  // ── MY CARDS ───────────────────────────────────────────────
  // One card:  { show: "ねこ", answers: ["neko"], note: "cat" },
  //   show    = what you see in the square
  //   answers = everything you accept as right (one or more)
  //   note    = shown after you answer (you can leave it out)
  //
  // To add a deck, copy one from  {  to  },  and change it.

  decks: [
    {
      name: "People and school: type the reading",
      cards: [
        { show: "わたし", answers: ["watashi"], note: "I, me" },
        { show: "せんせい", answers: ["sensei"], note: "teacher" },
        { show: "がくせい", answers: ["gakusei"], note: "student" },
        { show: "ともだち", answers: ["tomodachi"], note: "friend" },
        { show: "なまえ", answers: ["namae"], note: "name" },
        { show: "ほん", answers: ["hon"], note: "book" },
        { show: "でんわ", answers: ["denwa"], note: "telephone" },
        { show: "にほん", answers: ["nihon", "nippon"], note: "Japan" },
      ],
    },
    {
      name: "Food and drink: type the meaning",
      cards: [
        { show: "みず", answers: ["water"], note: "mizu" },
        { show: "おちゃ", answers: ["tea", "green tea"], note: "ocha" },
        { show: "ごはん", answers: ["rice", "meal"], note: "gohan" },
        { show: "パン", answers: ["bread"], note: "pan" },
        { show: "さかな", answers: ["fish"], note: "sakana" },
        { show: "にく", answers: ["meat"], note: "niku" },
        { show: "たまご", answers: ["egg", "eggs"], note: "tamago" },
        { show: "コーヒー", answers: ["coffee"], note: "koohii" },
      ],
    },
  ],
};
