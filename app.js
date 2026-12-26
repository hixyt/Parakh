// Parakh app. Everything runs in the browser.
(function () {
  'use strict';

  var DATA = window.PARAKH_DATA || { samples: [], calls: [] };
  var P = window.Parakh;

  // ---------- Text in each language ----------
  var TEXT = {
    en: {
      tagline: "Because 'urgent' is never urgent.",
      tabCheck: 'Check a message',
      tabCall: 'Live Call Guard',
      tabHelp: "I've been scammed",
      checkTitle: 'Check a message',
      checkIntro: 'Paste an SMS, WhatsApp or email message. Parakh checks it for UPI scam red flags. Nothing leaves your phone.',
      placeholder: 'Paste the message here...',
      trySample: 'Try a sample:',
      checkBtn: 'Check',
      clearBtn: 'Clear',
      emptyMsg: 'Paste a message first.',
      shotBtn: 'Check a screenshot',
      shotDrop: 'or drop a PNG or JPG screenshot here',
      shotNote: 'The screenshot is read on your device and is not stored.',
      shotReading: 'Reading the screenshot...',
      shotDone: 'The text from the screenshot is in the box above. Fix any mistakes, then press Check again.',
      shotBadType: 'Please choose a PNG or JPG image.',
      shotTooBig: 'This image is over 5 MB. Please choose a smaller screenshot.',
      shotNoText: 'No text found in this screenshot. Try a clearer one, or type the message.',
      shotFail: 'Could not read the screenshot. The first time needs internet to load the text reader. You can also type the message.',
      yourMsg: 'Your message',
      whyTitle: 'Why Parakh flagged it',
      nextTitle: 'What to do next',
      lvlScam: 'Scam',
      lvlSuspicious: 'Suspicious',
      lvlNone: 'No known red flag',
      subScam: 'Do not pay, do not share anything.',
      subSuspicious: 'Slow down and check before you act.',
      subNone: 'This is not a guarantee. Stay careful.',
      riskScore: 'Risk score',
      next_scam: [
        'Do not pay, scan any QR, or accept any collect request.',
        'Never share your UPI PIN or OTP. You never need a PIN to receive money.',
        'Do not tap the link or call the number in the message.',
        'Report the message on Sanchar Saathi (Chakshu) and block the sender.',
        'Already paid? Call 1930 now and open the "I\'ve been scammed" tab.'
      ],
      next_suspicious: [
        'Do not act in a hurry. A real bank gives you time.',
        'Check with the official app, or the number on the back of your card.',
        'Never share your UPI PIN or OTP with anyone.'
      ],
      next_none: [
        'Parakh found no known red flag, but new tricks appear every day.',
        'Never share your UPI PIN or OTP. Receiving money never needs a PIN.',
        'If anything feels off, ask someone you trust before you act.'
      ],
      callTitle: 'Live Call Guard',
      callIntro: 'Parakh listens to what the caller says and warns you the moment it sounds like a scam. Try the demo call, or put a call on speaker and use the microphone.',
      playDemo: 'Play demo call',
      useMic: 'Use microphone',
      stop: 'Stop',
      micNote: 'Chrome sends this audio to Google for speech recognition. Parakh does not save any audio.',
      statusIdle: 'Ready',
      statusDemo: 'Playing demo call...',
      statusMic: 'Listening...',
      statusDone: 'Call ended',
      micError: 'Microphone did not start. Use the demo call instead.',
      sourceDemo: 'Demo call (recorded script): ',
      sourceMic: 'Live microphone transcript',
      who_scammer: 'Caller',
      who_victim: 'You',
      who_mic: 'Heard',
      alertBig: 'STOP. This call looks like a scam.',
      alertSub: 'Hang up. Do not share any OTP or PIN, and do not install any app.',
      callRiskNone: 'No red flag heard yet.',
      callRiskSuspicious: 'Careful: something sounds off.',
      callRiskScam: 'Scam red flags heard:',
      helpTitle: "I've been scammed",
      helpIntro: 'Act fast. The sooner you report, the better the chance your money can be stopped.',
      call1930: 'Call 1930 now',
      cyberLink: 'Report on cybercrime.gov.in',
      copyBank: 'Copy message for my bank',
      copied: 'Copied. Paste it in an email or the bank app chat, and fill in the blanks.',
      copyFail: 'Could not copy. Select the text below and copy it yourself.',
      bankMsgTitle: 'Message for your bank',
      bankMsg: 'Dear Sir/Madam,\n\nI have been a victim of a UPI fraud. Please block this transaction immediately and raise a dispute for it.\n\nName:\nAccount number / UPI ID:\nTransaction ID (UTR):\nAmount:\nDate and time:\n\nI have also reported this to the cyber crime helpline 1930. Complaint number:\n\nPlease confirm once the transaction is blocked.\n\nThank you.',
      alsoTitle: 'Also do this',
      also: [
        'Call your bank on the number printed on your card and ask them to block UPI and your debit card.',
        'Change your UPI PIN and your bank app password.',
        'Keep screenshots of the messages, call log and the transaction.',
        'Do not pay anyone who calls back offering to "recover" your money. That is a second scam.'
      ],
      footer: "Parakh runs fully in your browser. Helpline: 1930. Report: cybercrime.gov.in"
    },
    hi: {
      tagline: "क्योंकि 'urgent' कभी urgent नहीं होता।",
      tabCheck: 'मैसेज जाँचें',
      tabCall: 'लाइव कॉल गार्ड',
      tabHelp: 'मेरे साथ स्कैम हुआ',
      checkTitle: 'मैसेज जाँचें',
      checkIntro: 'SMS, WhatsApp या ईमेल का मैसेज यहाँ पेस्ट करें। Parakh उसमें UPI स्कैम के खतरे के निशान ढूँढता है। मैसेज आपके फ़ोन से बाहर नहीं जाता।',
      placeholder: 'मैसेज यहाँ पेस्ट करें...',
      trySample: 'नमूना आज़माएँ:',
      checkBtn: 'जाँचें',
      clearBtn: 'साफ़ करें',
      emptyMsg: 'पहले कोई मैसेज पेस्ट करें।',
      shotBtn: 'स्क्रीनशॉट जाँचें',
      shotDrop: 'या PNG या JPG स्क्रीनशॉट यहाँ छोड़ें',
      shotNote: 'स्क्रीनशॉट आपके डिवाइस पर ही पढ़ा जाता है और कहीं रखा नहीं जाता।',
      shotReading: 'स्क्रीनशॉट पढ़ा जा रहा है...',
      shotDone: 'स्क्रीनशॉट का टेक्स्ट ऊपर के बॉक्स में है। कोई गलती हो तो ठीक करें, फिर दोबारा जाँचें दबाएँ।',
      shotBadType: 'कृपया PNG या JPG फ़ोटो चुनें।',
      shotTooBig: 'यह फ़ोटो 5 MB से बड़ी है। कृपया छोटा स्क्रीनशॉट चुनें।',
      shotNoText: 'इस स्क्रीनशॉट में कोई टेक्स्ट नहीं मिला। साफ़ स्क्रीनशॉट आज़माएँ, या मैसेज टाइप करें।',
      shotFail: 'स्क्रीनशॉट पढ़ा नहीं जा सका। पहली बार टेक्स्ट पढ़ने वाला हिस्सा लोड करने के लिए इंटरनेट चाहिए। आप मैसेज टाइप भी कर सकते हैं।',
      yourMsg: 'आपका मैसेज',
      whyTitle: 'Parakh ने क्यों पकड़ा',
      nextTitle: 'अब क्या करें',
      lvlScam: 'स्कैम',
      lvlSuspicious: 'शक वाला',
      lvlNone: 'कोई जाना-पहचाना खतरा नहीं मिला',
      subScam: 'पैसे न भेजें, कुछ भी शेयर न करें।',
      subSuspicious: 'रुकें और कुछ करने से पहले जाँच लें।',
      subNone: 'यह कोई गारंटी नहीं है। सावधान रहें।',
      riskScore: 'खतरा स्कोर',
      next_scam: [
        'पैसे न भेजें, कोई QR स्कैन न करें, कोई collect request accept न करें।',
        'अपना UPI PIN या OTP कभी न बताएँ। पैसे लेने के लिए PIN की ज़रूरत नहीं होती।',
        'मैसेज में दिया लिंक न खोलें और दिए नंबर पर कॉल न करें।',
        'संचार साथी (चक्षु) पर मैसेज रिपोर्ट करें और भेजने वाले को ब्लॉक करें।',
        'पैसे जा चुके हैं? अभी 1930 पर कॉल करें और "मेरे साथ स्कैम हुआ" टैब खोलें।'
      ],
      next_suspicious: [
        'जल्दबाज़ी में कुछ न करें। असली बैंक आपको समय देता है।',
        'ऑफ़िशियल ऐप या अपने कार्ड के पीछे लिखे नंबर से जाँच करें।',
        'अपना UPI PIN या OTP किसी को न बताएँ।'
      ],
      next_none: [
        'Parakh को कोई जाना-पहचाना खतरा नहीं मिला, पर हर दिन नए तरीके आते हैं।',
        'UPI PIN या OTP कभी न बताएँ। पैसे लेने के लिए PIN नहीं लगता।',
        'कुछ भी अजीब लगे तो पहले किसी भरोसेमंद व्यक्ति से पूछें।'
      ],
      callTitle: 'लाइव कॉल गार्ड',
      callIntro: 'Parakh सुनता है कि कॉल करने वाला क्या कह रहा है, और स्कैम जैसा लगते ही आपको चेतावनी देता है। डेमो कॉल चलाएँ, या कॉल को स्पीकर पर रखकर माइक्रोफ़ोन चालू करें।',
      playDemo: 'डेमो कॉल चलाएँ',
      useMic: 'माइक्रोफ़ोन चालू करें',
      stop: 'रोकें',
      micNote: 'Chrome यह आवाज़ स्पीच पहचानने के लिए Google को भेजता है। Parakh कोई आवाज़ सेव नहीं करता।',
      statusIdle: 'तैयार',
      statusDemo: 'डेमो कॉल चल रही है...',
      statusMic: 'सुन रहा है...',
      statusDone: 'कॉल खत्म',
      micError: 'माइक्रोफ़ोन चालू नहीं हुआ। डेमो कॉल चलाएँ।',
      sourceDemo: 'डेमो कॉल (रिकॉर्ड की गई स्क्रिप्ट): ',
      sourceMic: 'माइक्रोफ़ोन से लाइव ट्रांसक्रिप्ट',
      who_scammer: 'कॉलर',
      who_victim: 'आप',
      who_mic: 'सुना गया',
      alertBig: 'रुकिए! यह कॉल स्कैम लग रही है।',
      alertSub: 'कॉल काट दें। कोई OTP या PIN न बताएँ, और कोई ऐप इंस्टॉल न करें।',
      callRiskNone: 'अभी तक कोई खतरा नहीं सुना।',
      callRiskSuspicious: 'सावधान: कुछ ठीक नहीं लग रहा।',
      callRiskScam: 'स्कैम के निशान सुने गए:',
      helpTitle: 'मेरे साथ स्कैम हुआ',
      helpIntro: 'जल्दी करें। जितनी जल्दी रिपोर्ट करेंगे, पैसे रुकने का मौका उतना ज़्यादा है।',
      call1930: 'अभी 1930 पर कॉल करें',
      cyberLink: 'cybercrime.gov.in पर रिपोर्ट करें',
      copyBank: 'बैंक के लिए मैसेज कॉपी करें',
      copied: 'कॉपी हो गया। ईमेल या बैंक ऐप चैट में पेस्ट करें और खाली जगह भरें।',
      copyFail: 'कॉपी नहीं हुआ। नीचे का टेक्स्ट खुद चुनकर कॉपी करें।',
      bankMsgTitle: 'आपके बैंक के लिए मैसेज',
      bankMsg: 'आदरणीय महोदय/महोदया,\n\nमेरे साथ UPI फ्रॉड हुआ है। कृपया इस ट्रांजैक्शन को तुरंत ब्लॉक करें और इसके लिए डिस्प्यूट दर्ज करें।\n\nनाम:\nअकाउंट नंबर / UPI ID:\nट्रांजैक्शन ID (UTR):\nरकम:\nतारीख और समय:\n\nमैंने साइबर क्राइम हेल्पलाइन 1930 पर भी शिकायत की है। शिकायत नंबर:\n\nट्रांजैक्शन ब्लॉक होने पर कृपया पुष्टि करें।\n\nधन्यवाद।',
      alsoTitle: 'यह भी करें',
      also: [
        'कार्ड पर लिखे नंबर से बैंक को कॉल करें और UPI व डेबिट कार्ड ब्लॉक करवाएँ।',
        'अपना UPI PIN और बैंक ऐप का पासवर्ड बदलें।',
        'मैसेज, कॉल लॉग और ट्रांजैक्शन के स्क्रीनशॉट संभालकर रखें।',
        'जो कोई पैसे "वापस दिलाने" के लिए पैसे माँगे, उसे न दें। वह दूसरा स्कैम है।'
      ],
      footer: 'Parakh पूरी तरह आपके ब्राउज़र में चलता है। हेल्पलाइन: 1930। रिपोर्ट: cybercrime.gov.in'
    }
  };
  function callTitle(c) { return (lang === 'hi' && c.title_hi) || c.title; }
  // A call line in the language on screen. Microphone lines only have text.
  function lineText(ln) { return (lang === 'hi' && ln.text_hi) || ln.text; }

  var lang = 'en';
  function t(key) {
    var v = (TEXT[lang] && TEXT[lang][key]);
    return v !== undefined ? v : TEXT.en[key];
  }
  function fi() { return lang === 'hi' ? 1 : 0; } // flag text index: 0 English, 1 Hindi

  function applyText() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-ph')); });
  }

  // ---------- Helpers ----------
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Wraps the given spans of text in <mark>. Spans are {s, e} offsets.
  // A span is stretched to the end of its last word so we never mark half a word.
  var WORD = /[A-Za-z0-9ऀ-ॣ०-ॿ]/; // Devanagari letters, not the danda (।)
  function highlight(text, spans) {
    var grown = spans.map(function (sp) {
      var e = sp.e;
      while (e < text.length && WORD.test(text[e]) && WORD.test(text[e - 1])) e++;
      return { s: sp.s, e: e };
    });
    var merged = P.mergeSpans(grown), out = '', pos = 0;
    merged.forEach(function (m) {
      out += esc(text.slice(pos, m.s)) + '<mark>' + esc(text.slice(m.s, m.e)) + '</mark>';
      pos = m.e;
    });
    return out + esc(text.slice(pos));
  }
  function el(tag, cls, html) {
    var x = document.createElement(tag);
    if (cls) x.className = cls;
    if (html !== undefined) x.innerHTML = html;
    return x;
  }

  // ---------- Tabs ----------
  var tabs = document.querySelectorAll('[role="tab"]');
  function showTab(id) {
    tabs.forEach(function (tb) {
      var on = tb.id === id;
      tb.setAttribute('aria-selected', on ? 'true' : 'false');
      $(tb.getAttribute('aria-controls')).hidden = !on;
    });
    // The red screen belongs to the call tab only. Leaving the tab stops any running call.
    if (id !== 'tab-call' && typeof stopCall === 'function' && call.mode) stopCall();
    if (typeof renderCall === 'function') renderCall();
  }
  tabs.forEach(function (tb) { tb.addEventListener('click', function () { showTab(tb.id); }); });

  // ---------- 1. Check a message ----------
  // Three samples per language: two scams and one real message.
  var SAMPLE_PICKS = {
    en: [
      { id: 31, label: 'Refund + collect request' },
      { id: 13, label: 'UPI ID block + KYC link' },
      { id: 16, label: 'Real bank alert' }
    ],
    hi: [
      { id: 21, label: 'रिफंड + कलेक्ट रिक्वेस्ट' },
      { id: 3, label: 'सिम बंद + KYC लिंक' },
      { id: 36, label: 'असली बैंक मैसेज' }
    ]
  };
  function sampleFitsLang(s) {
    var l = String(s.lang || '');
    return lang === 'hi' ? l.indexOf('Hindi') === 0 : l === 'English';
  }
  var lastText = null;

  function renderSamples() {
    var box = $('samples');
    box.innerHTML = '';
    SAMPLE_PICKS[lang].forEach(function (pick) {
      var s = DATA.samples.filter(function (x) { return x.id === pick.id && sampleFitsLang(x); })[0];
      if (!s) return;
      var b = el('button', 'chip');
      b.type = 'button';
      b.textContent = pick.label;
      b.addEventListener('click', function () { $('msg').value = s.text; runCheck(); });
      box.appendChild(b);
    });
  }

  function runCheck() {
    var text = $('msg').value.trim();
    if (!text) { $('msg').focus(); $('msg').placeholder = t('emptyMsg'); return; }
    lastText = text;
    renderResult(text);
  }

  function renderResult(text) {
    var r = P.analyze(text);
    var v = $('verdict');
    v.className = 'verdict ' + r.level;
    var key = r.level === 'scam' ? 'Scam' : r.level === 'suspicious' ? 'Suspicious' : 'None';
    v.innerHTML = '<span class="badge">' + esc(t('lvl' + key)) + '</span>' +
      '<span class="sub">' + esc(t('sub' + key)) +
      (r.score ? ' &middot; ' + esc(t('riskScore')) + ': ' + r.score : '') + '</span>';

    $('highlighted').innerHTML = highlight(text, r.spans);

    var ul = $('reasons');
    ul.innerHTML = '';
    r.flags.forEach(function (f) {
      ul.appendChild(el('li', '', '<b>' + esc(f.name[fi()]) + '</b>' + esc(f.why[fi()])));
    });
    // "No known red flag" can still have weak matches (for example a calm bank alert). Do not list them as reasons.
    $('reasonsWrap').hidden = r.level === 'none' || r.flags.length === 0;

    var ol = $('next');
    ol.innerHTML = '';
    t('next_' + r.level).forEach(function (s) { ol.appendChild(el('li', '', esc(s))); });

    $('result').hidden = false;
  }

  $('check').addEventListener('click', runCheck);
  $('clear').addEventListener('click', function () {
    $('msg').value = ''; $('result').hidden = true; lastText = null; $('msg').placeholder = t('placeholder'); $('msg').focus();
    if (!shot.busy) setShotStatus(null);
  });
  $('msg').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) runCheck();
  });

  // ---------- 1b. Check a screenshot ----------
  // The text reader runs inside this browser. The image is never sent anywhere and is not kept.
  // Only the reader's code and its English and Hindi language files are downloaded, the first time.
  var OCR_SRC = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  var OCR_SRI = 'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F';
  var MAX_SHOT = 5 * 1024 * 1024;
  var shot = { busy: false, status: null, kind: '', worker: null };

  function setShotStatus(key, kind) {
    shot.status = key; shot.kind = kind || '';
    renderShotStatus();
  }
  function renderShotStatus() {
    var p = $('shotStatus');
    p.hidden = !shot.status;
    p.className = 'shot-status' + (shot.kind ? ' ' + shot.kind : '');
    p.textContent = shot.status ? t(shot.status) : '';
  }

  function loadReader() {
    if (shot.worker) return shot.worker;
    shot.worker = new Promise(function (resolve, reject) {
      if (window.Tesseract) { resolve(window.Tesseract); return; }
      var s = document.createElement('script');
      s.src = OCR_SRC;
      s.integrity = OCR_SRI;
      s.crossOrigin = 'anonymous';
      s.onload = function () { window.Tesseract ? resolve(window.Tesseract) : reject(new Error('reader missing')); };
      s.onerror = function () { reject(new Error('reader did not load')); };
      document.head.appendChild(s);
    }).then(function (T) { return T.createWorker('eng+hin'); });
    // A failed load can be tried again with the next screenshot.
    shot.worker.catch(function () { shot.worker = null; });
    return shot.worker;
  }

  // Joins the lines the reader found, without the extra spaces and blank lines it leaves.
  function cleanText(s) {
    return String(s || '').split('\n')
      .map(function (ln) { return ln.replace(/[ \t]+/g, ' ').trim(); })
      .join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function isImage(file) {
    if (file.type === 'image/png' || file.type === 'image/jpeg') return true;
    return !file.type && /\.(png|jpe?g)$/i.test(file.name || '');
  }

  function readShot(file) {
    if (!file || shot.busy) return;
    if (!isImage(file)) { setShotStatus('shotBadType', 'err'); return; }
    if (file.size > MAX_SHOT) { setShotStatus('shotTooBig', 'err'); return; }
    shot.busy = true;
    $('shotBtn').disabled = true;
    setShotStatus('shotReading', 'busy');
    loadReader()
      .then(function (worker) { return worker.recognize(file); })
      .then(function (res) {
        var text = cleanText(res && res.data && res.data.text);
        if (!/[A-Za-z0-9ऀ-ॿ]{2,}/.test(text)) { setShotStatus('shotNoText', 'err'); return; }
        $('msg').value = text;
        setShotStatus('shotDone');
        runCheck();
      }, function () { setShotStatus('shotFail', 'err'); })
      .then(function () {
        shot.busy = false;
        $('shotBtn').disabled = false;
        $('shotFile').value = '';
      });
  }

  $('shotBtn').addEventListener('click', function () { $('shotFile').click(); });
  $('shotFile').addEventListener('change', function () { readShot(this.files && this.files[0]); });
  var drop = $('drop');
  ['dragenter', 'dragover'].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); if (!shot.busy) drop.classList.add('over'); });
  });
  ['dragleave', 'drop'].forEach(function (ev) {
    drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
  });
  drop.addEventListener('drop', function (e) {
    var files = e.dataTransfer && e.dataTransfer.files;
    if (files && files.length) readShot(files[0]);
  });
  // A file dropped next to the box would make the browser open it. Stop that.
  ['dragover', 'drop'].forEach(function (ev) {
    window.addEventListener(ev, function (e) { if (!drop.contains(e.target)) e.preventDefault(); });
  });

  // ---------- 2. Live Call Guard ----------
  // Start on the "digital arrest" call if it exists. It is the scam people fear most.
  var startIdx = Math.max(0, DATA.calls.map(function (c) { return c.id; }).indexOf('call_b'));
  var call = { idx: startIdx, lines: [], interim: '', mode: null, timer: null, rec: null, listening: false };
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  function renderCallPick() {
    var box = $('callPick');
    box.innerHTML = '';
    DATA.calls.forEach(function (c, i) {
      var b = el('button', 'chip');
      b.type = 'button';
      b.textContent = callTitle(c);
      b.setAttribute('aria-pressed', i === call.idx ? 'true' : 'false');
      b.addEventListener('click', function () {
        if (call.mode) return;
        call.idx = i; renderCallPick();
      });
      box.appendChild(b);
    });
  }

  function setStatus(key, live) {
    $('callStatus').textContent = t(key);
    $('callDot').className = 'dot' + (live ? ' live' : '');
  }

  // Analyses only what the caller said. In mic mode we cannot tell speakers apart, so every line counts.
  function renderCall() {
    var lines = call.lines.slice();
    if (call.interim) lines.push({ speaker: 'mic', text: call.interim, interim: true });

    var offsets = [], joined = '';
    lines.forEach(function (ln, i) {
      offsets.push(-1);
      if (ln.speaker === 'victim') return;
      if (joined) joined += '\n';
      offsets[i] = joined.length;
      joined += lineText(ln);
    });
    var r = P.analyze(joined);

    var box = $('transcript');
    box.innerHTML = '';
    lines.forEach(function (ln, i) {
      var start = offsets[i], mine = [];
      if (start >= 0) {
        r.spans.forEach(function (sp) {
          if (sp.s >= start && sp.e <= start + lineText(ln).length) mine.push({ s: sp.s - start, e: sp.e - start });
        });
      }
      var div = el('div', 'line ' + (ln.speaker === 'victim' ? 'victim' : 'scammer') + (mine.length ? ' flagged' : '') + (ln.interim ? ' interim' : ''));
      div.innerHTML = '<span class="who">' + esc(t('who_' + ln.speaker)) + '</span>' + highlight(lineText(ln), mine);
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;

    var scam = r.level === 'scam';
    $('callRisk').textContent = scam ? t('callRiskScam') : r.level === 'suspicious' ? t('callRiskSuspicious') : t('callRiskNone');
    $('callRisk').hidden = scam;
    $('callAlert').hidden = !scam;
    var ul = $('alertFlags');
    ul.innerHTML = '';
    if (scam) r.flags.forEach(function (f) { ul.appendChild(el('li', '', '<b>' + esc(f.name[fi()]) + '</b>: ' + esc(f.why[fi()]))); });
    document.body.classList.toggle('alarm', scam && !$('panel-call').hidden);

    $('callSource').textContent = call.mode === 'mic' || (!call.mode && call.lastMode === 'mic')
      ? t('sourceMic') : t('sourceDemo') + (DATA.calls[call.idx] ? callTitle(DATA.calls[call.idx]) : '');
    $('callCard').hidden = lines.length === 0;
  }

  function resetCall() {
    call.lines = []; call.interim = '';
    renderCall();
  }

  function setRunning(mode) {
    call.mode = mode;
    if (mode) call.lastMode = mode;
    $('playDemo').disabled = !!mode;
    $('micBtn').disabled = !!mode;
    $('stopCall').hidden = !mode;
  }

  function playDemo() {
    var script = DATA.calls[call.idx];
    if (!script || call.mode) return;
    setRunning('demo');
    resetCall();
    setStatus('statusDemo', true);
    var i = 0;
    function next() {
      if (i >= script.lines.length) { stopCall(); return; }
      call.lines.push({ speaker: script.lines[i].speaker, text: script.lines[i].text, text_hi: script.lines[i].text_hi });
      i++;
      renderCall();
      call.timer = setTimeout(next, 1500);
    }
    next();
  }

  function startMic() {
    if (!SR || call.mode) return;
    var rec = new SR();
    rec.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var txt = e.results[i][0].transcript.trim();
        if (!txt) continue;
        if (e.results[i].isFinal) call.lines.push({ speaker: 'mic', text: txt });
        else interim += (interim ? ' ' : '') + txt;
      }
      call.interim = interim;
      renderCall();
    };
    rec.onerror = function (e) {
      if (e.error === 'no-speech') return;
      call.listening = false;
      stopCall();
      $('callStatus').textContent = t('micError');
    };
    // Chrome stops after a pause. Restart while the user still wants to listen.
    rec.onend = function () {
      if (call.listening) { try { rec.start(); } catch (err) { stopCall(); } }
    };
    call.rec = rec;
    call.listening = true;
    setRunning('mic');
    resetCall();
    setStatus('statusMic', true);
    try { rec.start(); } catch (err) { call.listening = false; stopCall(); $('callStatus').textContent = t('micError'); }
  }

  function stopCall() {
    clearTimeout(call.timer);
    call.listening = false;
    if (call.rec) { try { call.rec.stop(); } catch (err) { /* already stopped */ } call.rec = null; }
    call.interim = '';
    var wasRunning = !!call.mode;
    setRunning(null);
    if (wasRunning) setStatus('statusDone', false);
    renderCall();
  }

  $('playDemo').addEventListener('click', playDemo);
  $('stopCall').addEventListener('click', stopCall);
  if (SR) {
    $('micBtn').hidden = false;
    $('micNote').hidden = false;
    $('micBtn').addEventListener('click', startMic);
  }

  // ---------- 3. I've been scammed ----------
  function renderHelp() {
    $('bankMsg').textContent = t('bankMsg');
    var ol = $('alsoList');
    ol.innerHTML = '';
    t('also').forEach(function (s) { ol.appendChild(el('li', '', esc(s))); });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  $('copyBank').addEventListener('click', function () {
    copyText(t('bankMsg')).then(function (ok) {
      $('copyNote').textContent = ok ? t('copied') : t('copyFail');
      $('copyNote').style.color = ok ? '' : 'var(--red)';
    });
  });

  // ---------- 4. Language toggle ----------
  function setLang(next, save) {
    if (next !== 'en' && next !== 'hi') next = 'en';
    lang = next;
    document.querySelectorAll('[data-lang]').forEach(function (x) {
      x.setAttribute('aria-pressed', x.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (save) { try { localStorage.setItem('parakh-lang', lang); } catch (err) { /* storage blocked */ } }
    // The microphone language is set when listening starts, so restart it in the new language.
    var micWasOn = call.mode === 'mic';
    if (micWasOn) stopCall();
    refresh();
    if (micWasOn) startMic();
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });

  // ---------- Start ----------
  function refresh() {
    renderHelp();
    $('copyNote').textContent = '';
    applyText();
    renderSamples();
    renderShotStatus();
    if (lastText) renderResult(lastText);
    renderCallPick();
    if (!call.mode) setStatus('statusIdle', false);
    renderCall();
  }
  var saved = null;
  try { saved = localStorage.getItem('parakh-lang'); } catch (err) { /* storage blocked */ }
  // No saved choice yet: follow the browser language, without saving it.
  setLang(saved || (/^hi/i.test(navigator.language || '') ? 'hi' : 'en'), false);
})();
