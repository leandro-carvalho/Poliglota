// ===================================================================
//  speech.js  —  reconhecimento de voz (STT) e síntese (TTS)
//  Usa a Web Speech API do navegador (funciona bem no Chrome).
// ===================================================================
const Speech = (function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  let listening = false;

  // ---- Vozes (TTS) ----
  let voices = [];
  let prefURI = null;
  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

  function setVoice(uri) { prefURI = uri; }
  function getVoices() { return voices; }
  function pickVoice(lang) {
    const want = lang || 'fr-FR';
    if (prefURI) { const v = voices.find(v => v.voiceURI === prefURI); if (v) return v; }
    let v = voices.find(v => v.lang === want);
    if (!v) v = voices.find(v => v.lang && v.lang.startsWith(want.split('-')[0]));
    return v || null;
  }

  function speak(text, lang, opts) {
    opts = opts || {};
    if (!window.speechSynthesis) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'fr-FR';
    const v = pickVoice(u.lang);
    if (v) u.voice = v;
    u.rate = opts.rate || 1.02;
    u.pitch = opts.pitch || 1;
    u.onstart = () => { if (opts.onStart) opts.onStart(); };
    u.onend = () => { if (opts.onEnd) opts.onEnd(); };
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  function cancel() { if (window.speechSynthesis) speechSynthesis.cancel(); }

  // ---- Reconhecimento (STT) ----
  function initSTT(lang, handlers) {
    if (!SR) return false;
    rec = new SR();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec._want = false;

    rec.onresult = (e) => {
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t; else interim += t;
      }
      if (interim && handlers.onInterim) handlers.onInterim(interim);
      if (final && handlers.onFinal) handlers.onFinal(final.trim());
    };
    rec.onerror = (e) => { if (handlers.onError) handlers.onError(e.error); };
    rec.onend = () => {
      listening = false;
      if (rec && rec._want) { try { rec.start(); } catch (e) {} } // reinicia se ainda quer ouvir
      if (handlers.onEnd) handlers.onEnd();
    };
    return true;
  }
  function start() { if (!rec) return; rec._want = true; try { rec.start(); } catch (e) {} listening = true; }
  function stop() { if (!rec) return; rec._want = false; try { rec.stop(); } catch (e) {} listening = false; }

  return {
    supported: !!SR,
    initSTT, start, stop, speak, cancel, setVoice, getVoices,
    isListening: () => listening
  };
})();
