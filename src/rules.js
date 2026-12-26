// Parakh rule engine. Runs fully in the browser. No network needed.
(function (root) {
  var RULES = [
    { id: 'pin', w: 4, critical: true, name: ['Asks for PIN or OTP', 'PIN या OTP माँगा जा रहा है'],
      why: ['Banks and UPI apps never ask you to share your PIN or OTP. You never need a PIN to receive money.', 'बैंक और UPI ऐप कभी आपसे PIN या OTP नहीं माँगते। पैसे लेने के लिए PIN की ज़रूरत नहीं होती।'],
      re: [/(enter|share|send|tell|give|dalo|daalo|dalein|bata\w*|bataiye|batayiye|bhej\w*)[^.\n]{0,30}\b(upi\s*)?(pin|otp|cvv|code)\b/i, /\b(upi\s*)?(pin|otp)\b[^.\n]{0,25}(enter|dalo|daalo|dalein|share|dijiye|dijiyega|do|batao|bataiye|batayiye|bata dijiye)/i, /(पिन|ओटीपी|OTP|PIN)[^।.\n]{0,25}(डालें|डालिए|बताएं|बताएँ|बताइए|बताओ|बता दीजिए|बता दो|दीजिए|दे दीजिए|दर्ज|भेजें)/i, /(डालें|दर्ज\s*करें)[^।.\n]{0,25}(पिन|PIN)/i, /(share|confirm)[^.\n]{0,25}(6-digit|code)/i],
      skip: /(never|do not|don't|not share|kabhi nahi|कभी)[^.\n]{0,25}(share|साझा|बताएं|बताएँ)|driver|ड्राइवर|pickup|पिकअप/i },
    { id: 'collect', w: 4, critical: true, name: ['Collect request or QR to receive money', 'पैसे पाने के नाम पर Collect Request या QR'],
      why: ['A collect request or a QR scan takes money out of your account. Receiving money never needs you to accept, scan or press anything.', 'Collect Request या QR स्कैन से पैसे आपके खाते से जाते हैं। पैसे लेने के लिए कुछ भी accept, स्कैन या दबाना नहीं पड़ता।'],
      re: [/collect\s*request/i, /scan[^.\n]{0,40}\bqr\b|\bqr\b[^.\n]{0,40}(scan|receive|pay)/i, /'?receive'?\s*(dab|press|tap)/i, /(क्यूआर|QR)[^।.\n]{0,40}(स्कैन|scan)/i, /Collect\s*Request/] },
    { id: 'remote', w: 4, critical: true, name: ['Asks you to install a screen-share app', 'स्क्रीन-शेयर ऐप इंस्टॉल करने को कहा'],
      why: ['Screen-share apps like AnyDesk let a stranger see your screen and PIN. Real support never asks for this.', 'AnyDesk जैसे ऐप से अजनबी आपकी स्क्रीन और PIN देख सकता है। असली सपोर्ट यह कभी नहीं माँगता।'],
      re: [/anydesk|teamviewer|quicksupport|screen\s*shar|remote\s*(access|support)/i, /स्क्रीन\s*शेयर/] },
    { id: 'safeacct', w: 4, critical: true, name: ['Asks you to move money to a "safe account"', 'पैसे "सेफ़ अकाउंट" में डालने को कहा'],
      why: ['No bank, police or RBI ever asks you to move your money to a safe account. This is a scam.', 'कोई बैंक, पुलिस या RBI पैसे "सेफ़ अकाउंट" में डालने को नहीं कहता। यह स्कैम है।'],
      re: [/safe\s*account|सेफ़?\s*अकाउंट|सुरक्षित\s*(खाते|अकाउंट)/i, /(transfer|ट्रांसफ़र|ट्रांसफर)[^.\n]{0,40}(account|अकाउंट|खाते)/i] },
    { id: 'secret', w: 2, name: ['Tells you to keep it secret', 'किसी को न बताने को कहा'],
      why: ['Scammers cut you off so nobody can warn you. A real bank never asks you to keep a call secret.', 'स्कैमर आपको अकेला करते हैं ताकि कोई आपको चेता न सके। असली बैंक कॉल को गुप्त रखने को नहीं कहता।'],
      re: [/(do not|don't|dont|never|mat)\s*(tell|batao|batana|bataiye)[^.\n]{0,20}(anyone|kisi ko)/i, /(किसी को|किसी से)[^।.\n]{0,20}(मत|न)\s*(बताइए|बताओ|बताना|बताएँ|बताएं|कहिए|कहना)/, /\bsecret\b|गोपनीय|सीक्रेट/i] },
    { id: 'urgent', w: 2, name: ['Fake urgency', 'झूठी जल्दबाज़ी'],
      why: ['Scammers rush you so you do not stop and think. A real bank gives you time.', 'स्कैमर जल्दी मचाते हैं ताकि आप सोच न सकें। असली बैंक समय देता है।'],
      re: [/within\s*\d+\s*(min|minute|minutes|hour|hours|hrs|hr)\b/i, /\b\d+\s*(ghante|ghanta)\b/i, /\b(abhi|turant|jaldi|immediately|right now|urgent|asap)\b/i, /(tonight|aaj\s*raat|aaj hi|today itself|block ho\s*jayega|ho jayega)/i, /will be (blocked|disconnected|deactivated|frozen|suspended|closed|returned)/i, /(तुरंत|अभी|आज रात|आज ही|जल्दी|24 घंटे|\d+ घंटे|बंद (हो जाएगा|कर दिया जाएगा)|काट दी जाएगी|वरना|ज़रूरी)/, /\bwarna\b|\bor else\b/i, /\b(late|jurmana|जुर्माना|penalty)\b/i] },
    { id: 'authority', w: 3, name: ['Pretends to be an officer or authority', 'अफ़सर या सरकारी अधिकारी बनकर बात की'],
      why: ['Police, CBI or customs never settle cases over a phone call or ask for money on UPI. "Digital arrest" does not exist.', 'पुलिस, CBI या कस्टम फ़ोन पर केस नहीं निपटाते और UPI पर पैसे नहीं माँगते। "डिजिटल अरेस्ट" जैसी कोई चीज़ नहीं होती।'],
      re: [/\b(cbi|police|customs|narcotics|trai|rbi|cyber\s*cell|court|warrant|arrest|digital\s*arrest|head\s*office|officer|inspector|enforcement)\b/i, /(सीबीआई|ईडी|नारकोटिक्स|क्राइम ब्रांच|साइबर क्राइम|डिजिटल अरेस्ट|पुलिस|गिरफ्तार|गिरफ़्तार|वारंट|कस्टम|कोर्ट)/] },
    { id: 'kyc', w: 2, name: ['KYC, Aadhaar or account block threat', 'KYC, आधार या खाता बंद होने की धमकी'],
      why: ['KYC is never updated through a link or a phone call. Your bank asks you to visit the branch or the official app.', 'KYC किसी लिंक या कॉल से अपडेट नहीं होता। बैंक आपको ब्रांच या अपने ऑफ़िशियल ऐप पर बुलाता है।'],
      re: [/\bkyc\b/i, /aadhaar|आधार|केवाईसी/i, /account[^.\n]{0,25}(block|frozen|freeze|suspend|close)|(block|freeze)[^.\n]{0,15}account/i, /(खाता|अकाउंट|सिम)[^।.\n]{0,25}(बंद|ब्लॉक)/, /suspicious activity/i, /upi id[^.\n]{0,25}block/i] },
    { id: 'reward', w: 2, name: ['Free money, prize or refund offer', 'मुफ़्त पैसे, इनाम या रिफंड का लालच'],
      why: ['You do not win a prize in a draw you never entered. A real refund comes back on its own, without a link or a PIN.', 'जिस ड्रॉ में आपने हिस्सा ही नहीं लिया, उसमें इनाम नहीं मिलता। असली रिफंड अपने आप आता है, बिना लिंक या PIN के।'],
      re: [/cashback|lucky\s*draw|congrat|scholarship|prize|you have won|refund|rewards?\b/i, /(बधाई|इनाम|कैशबैक|रिफंड|स्कॉलरशिप|लकी ड्रॉ)/, /\bmila hai\b|\bapprove ho gaya\b/i] },
    { id: 'fee', w: 3, name: ['Asks you to pay first to get something', 'कुछ पाने के लिए पहले पैसे माँगे'],
      why: ['A real job, parcel or refund never asks you to pay a fee first. Paying a small amount is how they start.', 'असली नौकरी, पार्सल या रिफंड पहले फ़ीस नहीं माँगते। छोटी रकम से ही ठगी शुरू होती है।'],
      re: [/(clearance|training kit|registration|processing|advance|duty|customs)\s*(fee|charge|payment|amount)?[^.\n]{0,25}(pay|₹|rs\.?\s*\d)/i, /pay\s*(a\s*)?(one-time\s*)?(rs\.?|₹)\s*[\d,]+[^.\n]{0,25}(fee|kit|duty|clearance|training)/i, /(₹|rs\.?)\s*1\s*(bhejo|send|pay)|₹1 bhejo/i, /advance\s*(dene|de)/i, /(₹|rs\.?)\s*[\d,]+\s*(of\s*)?(fee|clearance|duty|deposit)/i, /(फीस|शुल्क|जमा\s*(करें|करके|करना|कराएँ|कर))[^।.\n]{0,20}(₹|रुपये)|(₹)\s*[\d,]+[^।.\n]{0,20}(जमा\s*(करें|करके|करना|कराएँ|कर)|फीस|शुल्क)/] },
    { id: 'link', w: 3, name: ['Fake-looking link', 'नकली दिखने वाला लिंक'],
      why: ['Official apps and banks do not send you to hyphenated look-alike links. Check the spelling before you tap.', 'असली बैंक या ऐप हाइफ़न वाले मिलते-जुलते लिंक नहीं भेजते। टैप करने से पहले स्पेलिंग जाँचें।'],
      re: [/\b[a-z0-9]+(?:-[a-z0-9]+)+\.(?:link|test|xyz|top|click|site|online|co|info|in|com)\b(?:\/\S*)?/i, /\b[a-z0-9-]+\.link\b(?:\/\S*)?/i, /\b(bit\.ly|tinyurl\.com|cutt\.ly)\/\S+/i] },
    { id: 'call', w: 2, name: ['Tells you to call an unofficial number', 'अनजान नंबर पर कॉल करने को कहा'],
      why: ['Customer care numbers from messages or Google results can be fake. Use the number on your card or the official app.', 'मैसेज या Google से मिले केयर नंबर नकली हो सकते हैं। कार्ड या ऑफ़िशियल ऐप का नंबर इस्तेमाल करें।'],
      re: [/(call|कॉल)[^.\n]{0,25}(\d{10}|\d{2}X{4,}\d{2}|toll[- ]?free)/i, /(\d{10}|\d{2}X{4,}\d{2})\s*(par|पर)\s*(call|कॉल)/i, /(कॉल करें|कॉल करके|call karein|call karo|call kijiye)/i, /toll[- ]?free/i] },
    { id: 'mistake', w: 3, name: ['"Sent by mistake, please return" trick', '"गलती से आ गया, वापस भेजो" वाली चाल'],
      why: ['If money really came by mistake, you report it to your bank. You do not send it to a stranger\'s UPI ID.', 'अगर पैसे सच में गलती से आए हैं, तो बैंक को बताएँ। किसी अजनबी की UPI ID पर वापस न भेजें।'],
      re: [/by mistake|galti se|गलती से|wrong (payment|number|transaction)|return it|wapas bhej|वापस भेज|गलत ट्रांजैक्शन/i] },
    { id: 'money', w: 2, name: ['Easy money, crypto or work-from-home offer', 'आसान कमाई, क्रिप्टो या घर बैठे काम का ऑफ़र'],
      why: ['Guaranteed returns and easy daily income do not exist. These offers are how people lose savings.', 'पक्का रिटर्न या रोज़ आसान कमाई नहीं होती। ऐसे ऑफ़र से लोग अपनी बचत खो देते हैं।'],
      re: [/double|guaranteed|crypto|part-time|work from home|earn\s*(rs\.?|₹)|daily income/i, /(घर बैठे|कमाएं|कमाएँ|लाइक और सब्सक्राइब|गारंटी)/] },
    { id: 'threat', w: 3, name: ['Threatens you or your contacts', 'आपको या आपके कॉन्टैक्ट्स को धमकी'],
      why: ['Loan apps and scammers threaten to message your contacts. Do not pay under pressure. Report it.', 'लोन ऐप और स्कैमर कॉन्टैक्ट्स को मैसेज करने की धमकी देते हैं। दबाव में पैसे न दें, रिपोर्ट करें।'],
      re: [/(your|aapke|आपके)\s*contacts|contacts\s*(ko|ko bhi)|EMI[^.\n]{0,15}late|कॉन्टैक्ट/i] }
  ];

  function analyze(text) {
    var flags = [], spans = [], score = 0, critical = false;
    RULES.forEach(function (r) {
      if (r.skip && r.skip.test(text)) return;
      var hit = false;
      r.re.forEach(function (re) {
        var g = new RegExp(re.source, re.flags.replace('g', '') + 'g'), m;
        while ((m = g.exec(text))) {
          if (m[0].length === 0) { g.lastIndex++; continue; }
          hit = true; spans.push({ s: m.index, e: m.index + m[0].length, id: r.id });
        }
      });
      if (hit) { flags.push(r); score += r.w; if (r.critical) critical = true; }
    });
    // A real bank alert sends you to the official app and tells you not to share anything.
    // Such calm alerts often mention OTP, KYC or a block, so they get a small discount,
    // but never when a critical rule (PIN, collect request, screen share, safe account) fired.
    var calm = /आधिकारिक ऐप|official app/i.test(text) && /साझा न करें|do not share|never share/i.test(text);
    if (calm && !critical) score = Math.max(0, score - 3);
    var level = 'none';
    if (critical || score >= 5) level = 'scam';
    else if (score >= 2) level = 'suspicious';
    return { level: level, score: score, flags: flags, spans: spans };
  }
  function mergeSpans(spans) {
    spans.sort(function (a, b) { return a.s - b.s || b.e - a.e; });
    var out = [];
    spans.forEach(function (x) {
      var last = out[out.length - 1];
      if (last && x.s < last.e) { last.e = Math.max(last.e, x.e); } else out.push({ s: x.s, e: x.e });
    });
    return out;
  }
  var api = { RULES: RULES, analyze: analyze, mergeSpans: mergeSpans };
  if (typeof module !== 'undefined') module.exports = api; else root.Parakh = api;
})(this);
