// Reads Japanese out loud with the voice built into your browser or device.
// Buttons that need it stay hidden when there is no Japanese voice.

window.makeSpeech = ({ el, volume = () => 1 }) => {
  const synth = window.speechSynthesis;
  let voice = null, english = null, turn = 0, cheering = 0, latest = 0;
  const pick = () => {
    const all = synth?.getVoices?.() || [], japanese = all.filter(v => /^ja/i.test(v.lang)), speaksEnglish = all.filter(v => /^en/i.test(v.lang));
    voice = japanese.find(v => /natural|google|nanami|o-ren|kyoko/i.test(v.name)) || japanese[0] || null;
    english = speaksEnglish.find(v => /natural|google us|aria|samantha/i.test(v.name)) || speaksEnglish.find(v => /^en.us/i.test(v.lang)) || speaksEnglish[0] || null;
    document.documentElement.classList.toggle("can-hear", !!voice);
  };
  pick();
  synth?.addEventListener?.("voiceschanged", pick);   // browsers load their voices a moment after the page

  // `//` separates speakers; the second one gets a lower voice. Resolves when it has finished or been stopped.
  const say = async (text, { slow = false } = {}) => {
    if (!voice) return;
    const mine = ++turn;
    synth.cancel();
    for (const [i, part] of text.split("//").entries()) for (const sentence of part.match(/[^。！？?!]+[。！？?!]*/g) || []) {
      const words = sentence.replace(/[～〜＿「」]/g, " ").trim();
      if (!words) continue;
      if (mine !== turn) return;
      await new Promise(done => {
        const u = new SpeechSynthesisUtterance(words);
        Object.assign(u, { voice, lang: voice.lang, rate: slow ? .6 : .9, pitch: i % 2 ? .75 : 1.05, onend: done, onerror: done });
        synth.speak(u);
      });
    }
  };
  // A cheer keeps going when you move on to the next question. Playing something else still ends it.
  const stop = () => { if (cheering && cheering === turn) return; turn++; synth?.cancel(); };

  // Says a cheer after the answer sound: the Japanese, then its English if you give one.
  // It waits for anything already being said, and gives up if that takes too long.
  const pause = ms => new Promise(done => setTimeout(done, ms));
  const cheer = async (ja, en = "") => {
    if (!voice || !volume()) return;
    const mine = ++latest;
    await pause(450);
    for (let i = 0; i < 40 && synth.speaking && mine === latest; i++) await pause(150);
    if (mine !== latest || synth.speaking) return;   // a newer cheer is waiting, or it's too late
    const now = cheering = ++turn;
    for (const [text, v] of [...ja.map(t => [t, voice]), ...(en && english ? [[en, english]] : [])]) {
      if (now !== turn) break;
      await new Promise(done => synth.speak(Object.assign(new SpeechSynthesisUtterance(text), { voice: v, lang: v.lang, rate: v === voice ? .95 : 1, pitch: 1.1, volume: volume(), onend: done, onerror: done })));
    }
    if (cheering === now) cheering = 0;
  };

  const icon = () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"), path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    path.setAttribute("d", "M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9c1.6 1.7 1.6 4.3 0 6M18 6.5c3 3 3 8 0 11");
    svg.append(path);
    return svg;
  };
  // A small speaker button for a line of Japanese.
  const button = text => {
    const b = el("button", { className: "hear", type: "button", title: "Listen", onclick: e => { e.stopPropagation(); say(text); } }, icon());
    b.setAttribute("aria-label", "Listen");
    return b;
  };
  return { say, stop, cheer, button, can: () => !!voice };
};
