// Reads Japanese out loud with the voice built into your browser or device.
// Buttons that need it stay hidden when there is no Japanese voice.

window.makeSpeech = ({ el }) => {
  const synth = window.speechSynthesis;
  let voice = null, turn = 0;
  const pick = () => {
    const japanese = (synth?.getVoices?.() || []).filter(v => /^ja/i.test(v.lang));
    voice = japanese.find(v => /natural|google|nanami|o-ren|kyoko/i.test(v.name)) || japanese[0] || null;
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
  const stop = () => { turn++; synth?.cancel(); };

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
  return { say, stop, button, can: () => !!voice };
};
