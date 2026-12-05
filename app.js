// ===================================================================
//  app.js  —  lógica principal da videochamada com a Charlotte
// ===================================================================
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  const state = {
    mode: 'course', lessonIdx: 0, stepIdx: 0,
    role: 'solo', room: null,
    showPt: true, speakPt: false,
    apiKey: localStorage.getItem('charlotte_apikey') || '',
    listening: false, started: false, startTime: 0, timerId: null,
    es: null
  };

  // ---------- util ----------
  function toast(msg, ms) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(t._t); t._t = setTimeout(() => (t.hidden = true), ms || 2600);
  }
  function startTimer() {
    state.startTime = Date.now();
    state.timerId = setInterval(() => {
      const s = Math.floor((Date.now() - state.startTime) / 1000);
      const m = String(Math.floor(s / 60)).padStart(2, '0');
      $('#timer').textContent = m + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
  }
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    a = a.split(''); b = b.split('');
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const c = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    }
    return d[m][n];
  }
  function sim(a, b) { const L = Math.max(a.length, b.length) || 1; return 1 - lev(a, b) / L; }
  function matches(user, exp) {
    if (user === exp) return true;
    if (exp.startsWith(user) || user.startsWith(exp)) { if (Math.min(user.length, exp.length) >= 4) return true; }
    const ew = exp.split(' ');
    if (ew.length && ew.every((w) => user.includes(w))) return true;
    return sim(user, exp) >= 0.9;
  }

  // ---------- legendas ----------
  function setSubs(fr, pt) {
    $('#subFr').textContent = fr || '';
    $('#subPt').textContent = state.showPt ? (pt || '') : '';
  }
  function charlotteSpeak(fr, pt, opts) {
    opts = opts || {};
    setSubs(fr, pt);
    $('#video').classList.add('speaking');
    const done = () => { $('#video').classList.remove('speaking'); if (opts.onEnd) opts.onEnd(); };
    Speech.speak(fr, 'fr-FR', {
      rate: 1.02,
      onEnd: () => {
        if (state.speakPt && pt) Speech.speak(pt, 'pt-BR', { onEnd: done });
        else done();
      }
    });
  }

  // ---------- curso ----------
  function buildLessonMenu() {
    const sel = $('#lessonSel'); sel.innerHTML = '';
    COURSE.forEach((l, i) => {
      const o = document.createElement('option'); o.value = i; o.textContent = l.title;
      sel.appendChild(o);
    });
  }
  function updateProgress() {
    const l = COURSE[state.lessonIdx];
    $('#progress').textContent = 'Passo ' + (state.stepIdx + 1) + ' / ' + l.steps.length + '  ·  ' + l.title;
  }
  function enterLesson(i) {
    state.lessonIdx = i; state.stepIdx = 0;
    const l = COURSE[i];
    $('#lessonBox').hidden = false;
    $('#task').textContent = l.objective;
    updateProgress();
    charlotteSpeak(l.intro.fr, l.intro.pt, { onEnd: () => showStep(0) });
  }
  function showStep(i) {
    const l = COURSE[state.lessonIdx];
    if (i >= l.steps.length) return finishLesson();
    state.stepIdx = i; updateProgress();
    const s = l.steps[i];
    $('#task').textContent = s.task || '';
    $('#youSaid').textContent = '—';
    $('#corrBox').hidden = true;
    charlotteSpeak(s.charlotte.fr, s.charlotte.pt);
  }
  function finishLesson() {
    $('#task').textContent = 'Lição concluída 🎉 Toque em “Próximo” para revisar ou escolha outra lição.';
    charlotteSpeak("Bravo ! Vous parlez déjà très bien.", "Muito bem! Você já fala muito bem.");
  }
  function evaluate(text) {
    const l = COURSE[state.lessonIdx];
    const s = l.steps[state.stepIdx];
    const user = norm(text);
    const exp = (s.expect || []).map(norm);
    let ok = false, best = 0;
    exp.forEach((e) => { if (matches(user, e)) ok = true; best = Math.max(best, sim(user, e)); });
    $('#corrBox').hidden = false;
    $('#corrFr').textContent = s.correctionFr || (s.expect && s.expect[0]) || '';
    $('#corrPt').textContent = s.correctionPt || '';
    let react = ok ? (s.reactOk || s.reactAlmost) : (best >= 0.7 ? s.reactAlmost : s.reactWrong);
    charlotteSpeak(react.fr, react.pt, {
      onEnd: () => { if (ok) setTimeout(() => showStep(state.stepIdx + 1), 500); }
    });
  }

  // ---------- bate-papo livre (IA) ----------
  async function freeChat(text) {
    if (!state.apiKey) {
      toast('Modo bate-papo precisa de uma chave de IA. Abra ⚙️ e cole sua OPENAI/ANTHROPIC key (ou rode o servidor com a env).');
      setSubs(text, '(sem IA configurada — rode o servidor com sua chave)');
      return;
    }
    toast('Charlotte está pensando…', 1500);
    const sys = {
      role: 'system',
      content: "Você é a Charlotte, professora francesa simpática e nativa. Responda EM FRANCÊS, curto e natural, como numa videochamada. Depois retorne SOMENTE um objeto JSON: {\"fr\":\"sua fala em francês\",\"pt\":\"tradução para o português\",\"correction\":\"se o usuário errar, a frase correta em francês resumida; se estiver certo, string vazia\"}."
    };
    const messages = [sys, { role: 'user', content: text }];
    try {
      const r = await fetch('/api/chat', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages, provider: state.apiKey.startsWith('sk-ant') ? 'anthropic' : 'openai' })
      });
      const j = await r.json();
      if (j.error === 'NO_KEY') { toast('Servidor sem chave de IA. Configure OPENAI_API_KEY ou ANTHROPIC_API_KEY no servidor.'); return; }
      let parsed; try { parsed = JSON.parse(j.reply); } catch (e) { parsed = { fr: j.reply, pt: '', correction: '' }; }
      setSubs(parsed.fr, parsed.pt);
      if (parsed.correction) {
        $('#corrBox').hidden = false; $('#corrFr').textContent = parsed.correction;
        $('#corrPt').textContent = 'Corrija sua frase acima.';
      }
      charlotteSpeak(parsed.fr, parsed.pt);
    } catch (e) {
      toast('Erro ao falar com a Charlotte (precisa rodar o servidor local com a chave de IA).');
    }
  }

  // ---------- entrada do usuário ----------
  function handleUser(text) {
    text = (text || '').trim(); if (!text) return;
    $('#youSaid').textContent = text;
    if (state.mode === 'free') freeChat(text);
    else evaluate(text);
  }

  // ---------- microfone (STT) ----------
  function toggleMic() {
    if (state.role === 'display') {
      toast('A Tela usa o microfone do celular. Abra ⚙️ no celular e escolha “Microfone no celular”.');
      return;
    }
    if (state.listening) {
      Speech.stop(); state.listening = false;
      $('#btnMic').classList.remove('on'); $('#btnMic').textContent = '🎤 Falar';
    } else {
      if (!Speech.supported) { toast('Reconhecimento de voz não suportado. Use Chrome e fale ou digite.'); return; }
      Speech.start(); state.listening = true;
      $('#btnMic').classList.add('on'); $('#btnMic').textContent = '🔴 Ouvindo…';
    }
  }

  // ---------- sala em tempo real (celular = microfone) ----------
  function connectRoom(code) {
    if (state.es) state.es.close();
    state.es = new EventSource('/events?code=' + encodeURIComponent(code));
    state.es.onmessage = (e) => {
      let m; try { m = JSON.parse(e.data); } catch (err) { return; }
      if (m.type === 'text' && m.text && state.role === 'display') handleUser(m.text);
    };
  }
  function sendRoom(obj, code) {
    fetch('/send?code=' + encodeURIComponent(code), {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(obj)
    });
  }

  // ---------- fios do Speech ----------
  Speech.initSTT('fr-FR', {
    onInterim: (t) => { if (state.role !== 'display') $('#youSaid').textContent = t + ' …'; },
    onFinal: (t) => {
      state.listening = false;
      $('#btnMic').classList.remove('on'); $('#btnMic').textContent = '🎤 Falar';
      if (state.role === 'mic' && state.room) sendRoom({ type: 'text', text: t }, state.room);
      else handleUser(t);
    },
    onError: (e) => {
      state.listening = false;
      $('#btnMic').classList.remove('on'); $('#btnMic').textContent = '🎤 Falar';
      if (e === 'not-allowed') toast('Permita o microfone no navegador.');
    }
  });

  // ---------- vozes ----------
  function fillVoices() {
    const sel = $('#voiceSel'); sel.innerHTML = '';
    const vs = Speech.getVoices();
    if (!vs.length) { sel.innerHTML = '<option>Carregando vozes…</option>'; return; }
    vs.forEach((v) => {
      const o = document.createElement('option'); o.value = v.voiceURI;
      o.textContent = v.name + ' (' + v.lang + ')';
      if ((v.lang || '').startsWith('fr')) o.selected = true;
      sel.appendChild(o);
    });
  }

  // ---------- eventos de UI ----------
  $$('.tab').forEach((b) => b.addEventListener('click', () => {
    $$('.tab').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    state.mode = b.dataset.mode;
    if (state.mode === 'course') {
      $('#lessonBox').hidden = false; enterLesson(+$('#lessonSel').value);
    } else {
      $('#lessonBox').hidden = true;
      $('#task').textContent = 'Modo bate-papo livre: fale ou digite em francês.';
      charlotteSpeak("Alors, de quoi veux-tu parler aujourd'hui ?", "Então, do que você quer falar hoje?");
    }
  }));

  $('#lessonSel').addEventListener('change', (e) => { if (state.mode === 'course') enterLesson(+e.target.value); });
  $('#btnMic').addEventListener('click', toggleMic);
  $('#btnNext').addEventListener('click', () => { if (state.mode === 'course') showStep(state.stepIdx + 1); });
  $('#typeInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { const v = e.target.value.trim(); e.target.value = ''; if (v) handleUser(v); }
  });

  // Cast
  $('#btnCast').addEventListener('click', () => ($('#castOverlay').hidden = false));
  $('#btnCastClose').addEventListener('click', () => ($('#castOverlay').hidden = true));
  $('#btnFull').addEventListener('click', () => {
    const el = $('#app');
    if (!document.fullscreenElement) { if (el.requestFullscreen) el.requestFullscreen(); }
    else if (document.exitFullscreen) document.exitFullscreen();
  });

  // Configurações
  function updateRoomUI() {
    const r = $('#roleSel').value;
    if (r === 'display') {
      $('#roomRow').hidden = false; $('#roomCode').hidden = false; $('#roomInput').hidden = true;
      if (!state.room) state.room = Math.random().toString(36).slice(2, 6).toUpperCase();
      $('#roomCode').textContent = state.room;
      connectRoom(state.room); $('#roleBadge').textContent = 'Modo: Tela (TV)';
    } else if (r === 'mic') {
      $('#roomRow').hidden = false; $('#roomCode').hidden = true; $('#roomInput').hidden = false;
      $('#roleBadge').textContent = 'Modo: Microfone (celular)';
    } else {
      $('#roomRow').hidden = true; state.role = 'solo';
      $('#roleBadge').textContent = 'Modo: Sozinho';
      if (state.es) { state.es.close(); state.es = null; }
    }
  }
  $('#btnSettings').addEventListener('click', () => {
    $('#settingsOverlay').hidden = false;
    $('#roleSel').value = state.role;
    fillVoices();
    $('#chkPt').checked = state.showPt; $('#chkSpeakPt').checked = state.speakPt;
    $('#apiKey').value = state.apiKey;
    updateRoomUI();
  });
  // Instalar no celular (PWA)
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
  $('#btnInstall').addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (e) {}
      deferredPrompt = null;
    } else {
      toast('No Chrome do celular, abra o menu ⋮ → “Adicionar à tela inicial”.');
    }
  });

  $('#btnSettingsClose').addEventListener('click', () => ($('#settingsOverlay').hidden = true));
  $('#roleSel').addEventListener('change', updateRoomUI);
  $('#btnSaveSettings').addEventListener('click', () => {
    state.role = $('#roleSel').value;
    state.showPt = $('#chkPt').checked; state.speakPt = $('#chkSpeakPt').checked;
    state.apiKey = $('#apiKey').value.trim();
    localStorage.setItem('charlotte_apikey', state.apiKey);
    const v = $('#voiceSel').value; if (v) Speech.setVoice(v);
    if (state.role === 'mic') {
      const c = $('#roomInput').value.trim().toUpperCase();
      if (c) { state.room = c; connectRoom(c); toast('Conectado à sala ' + c + ' — fale agora.'); }
      else toast('Digite o código da Tela.');
    }
    if (state.role === 'display') {
      if (!state.room) state.room = Math.random().toString(36).slice(2, 6).toUpperCase();
      connectRoom(state.room); $('#roomCode').textContent = state.room;
      toast('Sala: ' + state.room + ' — abra no celular e cole este código.');
    }
    $('#settingsOverlay').hidden = true;
  });

  // ---------- boot ----------
  function boot() {
    buildLessonMenu();
    $('#miniAva').style.backgroundImage = "url('assets/charlotte.png')";
    setSubs(
      "Bonjour ! Je suis Charlotte. Choisis une leçon ou parle comigo.",
      "Olá! Eu sou a Charlotte. Escolha uma lição ou fale comigo."
    );
    if (!Speech.supported) toast('Dica: use Google Chrome no PC ou celular para reconhecimento de voz.');
    if (!state.started) { state.started = true; startTimer(); }
    if (window.speechSynthesis) speechSynthesis.onvoiceschanged = fillVoices;
  }
  window.addEventListener('load', () => { boot(); fillVoices(); });
})();
