// Parakh rule engine. Runs fully in the browser. No network needed.
(function (root) {
  var RULES = [
    { id: 'pin', w: 4, critical: true, name: ['Asks for PIN or OTP', 'PIN ya OTP maanga ja raha hai'],
      why: ['Banks and UPI apps never ask you to share your PIN or OTP. You never need a PIN to receive money.', 'Bank ya UPI app kabhi PIN ya OTP share karne ko nahi kehte. Paisa lene ke liye PIN ki zarurat nahi hoti.'],
      re: [/(enter|share|send|tell|give|dalo|daalo|dalein|bata\w*|bhej\w*)[^.\n]{0,30}\b(upi\s*)?(pin|otp|cvv|code)\b/i, /\b(upi\s*)?pin\b[^.\n]{0,25}(enter|dalo|daalo|dalein|share)/i, /(पिन|ओटीपी|OTP|PIN)[^।.\n]{0,25}(डालें|डालिए|बताएं|बताएँ|दर्ज|भेजें)/i, /(डालें|दर्ज\s*करें)[^।.\n]{0,25}(पिन|PIN)/i, /(share|confirm)[^.\n]{0,25}(6-digit|code)/i],
      skip: /(never|do not|don't|not share|kabhi nahi|कभी)[^.\n]{0,25}(share|साझा|बताएं|बताएँ)|driver|ड्राइवर|pickup|पिकअप/i },
    { id: 'collect', w: 4, critical: true, name: ['Collect request or QR to receive money', 'Collect request ya QR se paisa'],
      why: ['A collect request or a QR scan takes money out of your account. Receiving money never needs you to accept, scan or press anything.', 'Collect request ya QR scan se paisa aapke account se jaata hai. Paisa lene ke liye kuch accept ya scan nahi karna padta.'],
      re: [/collect\s*request/i, /scan[^.\n]{0,40}\bqr\b|\bqr\b[^.\n]{0,40}(scan|receive|pay)/i, /'?receive'?\s*(dab|press|tap)/i, /(क्यूआर|QR)[^।.\n]{0,40}(स्कैन|scan)/i, /Collect\s*Request/] },
    { id: 'remote', w: 4, critical: true, name: ['Asks you to install a screen-share app', 'Screen-share app install karne ko kaha'],
      why: ['Screen-share apps like AnyDesk let a stranger see your screen and PIN. Real support never asks for this.', 'AnyDesk jaise app se anjaan vyakti aapka screen aur PIN dekh sakta hai. Asli support yeh kabhi nahi maangta.'],
      re: [/anydesk|teamviewer|quicksupport|screen\s*shar|remote\s*(access|support)/i, /स्क्रीन\s*शेयर/] },
    { id: 'urgent', w: 2, name: ['Fake urgency', 'Jhoothi jaldi'],
      why: ['Scammers rush you so you do not stop and think. A real bank gives you time.', 'Scammer jaldi machate hain taaki aap soch na sakein. Asli bank time deta hai.'],
      re: [/within\s*\d+\s*(min|minute|minutes|hour|hours|hrs|hr)\b/i, /\b\d+\s*(ghante|ghanta)\b/i, /\b(abhi|turant|jaldi|immediately|right now|urgent|asap)\b/i, /(tonight|aaj\s*raat|aaj hi|today itself|block ho\s*jayega|ho jayega)/i, /will be (blocked|disconnected|deactivated|frozen|suspended|closed|returned)/i, /(तुरंत|अभी|आज रात|आज ही|जल्दी|24 घंटे|\d+ घंटे|बंद (हो जाएगा|कर दिया जाएगा)|काट दी जाएगी|वरना|ज़रूरी)/, /\bwarna\b|\bor else\b/i, /\b(late|jurmana|जुर्माना|penalty)\b/i] },
    { id: 'authority', w: 3, name: ['Pretends to be an officer or authority', 'Officer ya sarkari adhikari banta hai'],
      why: ['Police, CBI or customs never settle cases over a phone call or ask for money on UPI. "Digital arrest" does not exist.', 'Police, CBI ya customs phone par case settle nahi karte aur UPI par paisa nahi maangte. "Digital arrest" jaisa kuch nahi hota.'],
      re: [/\b(cbi|police|customs|narcotics|trai|rbi|cyber\s*cell|court|warrant|arrest|head\s*office|officer|inspector|enforcement)\b/i, /(सीबीआई|पुलिस|गिरफ्तार|वारंट|कस्टम)/] },
    { id: 'kyc', w: 2, name: ['KYC, Aadhaar or account block threat', 'KYC, Aadhaar ya account band hone ki dhamki'],
      why: ['KYC is never updated through a link or a phone call. Your bank asks you to visit the branch or the official app.', 'KYC kisi link ya call se update nahi hota. Bank aapko branch ya official app par bulata hai.'],
      re: [/\bkyc\b/i, /aadhaar|आधार/i, /account[^.\n]{0,25}(block|frozen|freeze|suspend|close)|(block|freeze)[^.\n]{0,15}account/i, /(खाता|अकाउंट|सिम)[^।.\n]{0,25}(बंद|ब्लॉक)/, /suspicious activity/i, /upi id[^.\n]{0,25}block/i] },
    { id: 'reward', w: 2, name: ['Free money, prize or refund offer', 'Muft paisa, inaam ya refund ka lalach'],
      why: ['You do not win a prize in a draw you never entered. A real refund comes back on its own, without a link or a PIN.', 'Jis draw mein aapne hissa nahi liya, usme inaam nahi milta. Asli refund apne aap aata hai, link ya PIN ke bina.'],
      re: [/cashback|lucky\s*draw|congrat|scholarship|prize|you have won|refund|rewards?\b/i, /(बधाई|इनाम|कैशबैक|रिफंड|स्कॉलरशिप|लकी ड्रॉ)/, /\bmila hai\b|\bapprove ho gaya\b/i] },
    { id: 'fee', w: 3, name: ['Asks you to pay first to get something', 'Pehle paisa dene ko kehta hai'],
      why: ['A real job, parcel or refund never asks you to pay a fee first. Paying a small amount is how they start.', 'Asli job, parcel ya refund pehle fee nahi maangte. Chhota amount bhi isi tarah shuru hota hai.'],
      re: [/(clearance|training kit|registration|processing|advance|duty|customs)\s*(fee|charge|payment|amount)?[^.\n]{0,25}(pay|₹|rs\.?\s*\d)/i, /pay\s*(a\s*)?(one-time\s*)?(rs\.?|₹)\s*[\d,]+[^.\n]{0,25}(fee|kit|duty|clearance|training)/i, /(₹|rs\.?)\s*1\s*(bhejo|send|pay)|₹1 bhejo/i, /advance\s*(dene|de)/i, /(₹|rs\.?)\s*[\d,]+\s*(of\s*)?(fee|clearance|duty|deposit)/i, /(फीस|शुल्क|जमा)[^।.\n]{0,20}(₹|रुपये)|(₹)\s*[\d,]+[^।.\n]{0,20}(जमा|फीस|शुल्क)/] },
    { id: 'link', w: 3, name: ['Fake-looking link', 'Nakli dikhne wala link'],
      why: ['Official apps and banks do not send you to hyphenated look-alike links. Check the spelling before you tap.', 'Asli bank ya app aise hyphen wale look-alike link nahi bhejte. Tap karne se pehle spelling dekho.'],
      re: [/\b[a-z0-9]+(?:-[a-z0-9]+)+\.(?:link|test|xyz|top|click|site|online|co|info|in|com)\b(?:\/\S*)?/i, /\b[a-z0-9-]+\.link\b(?:\/\S*)?/i, /\b(bit\.ly|tinyurl\.com|cutt\.ly)\/\S+/i] },
    { id: 'call', w: 2, name: ['Tells you to call an unofficial number', 'Anjaan number par call karne ko kehta hai'],
      why: ['Customer care numbers from messages or Google results can be fake. Use the number on your card or the official app.', 'Message ya Google se mile care numbers nakli ho sakte hain. Card ya official app ka number use karo.'],
      re: [/(call|कॉल)[^.\n]{0,25}(\d{10}|\d{2}X{4,}\d{2}|toll[- ]?free)/i, /(\d{10}|\d{2}X{4,}\d{2})\s*(par|पर)\s*(call|कॉल)/i, /(कॉल करें|कॉल करके|call karein|call karo|call kijiye)/i, /toll[- ]?free/i] },
    { id: 'mistake', w: 3, name: ['"Sent by mistake, please return" trick', '"Galti se aa gaya, wapas bhejo" trick'],
      why: ['If money really came by mistake, you report it to your bank. You do not send it to a stranger\'s UPI ID.', 'Galti se paisa aaye to bank ko batao, kisi anjaan UPI ID par wapas mat bhejo.'],
      re: [/by mistake|galti se|गलती से|wrong (payment|number|transaction)|return it|wapas bhej|वापस भेज|गलत ट्रांजैक्शन/i] },
    { id: 'money', w: 2, name: ['Easy money, crypto or work-from-home offer', 'Aasan kamai, crypto ya ghar baithe kaam'],
      why: ['Guaranteed returns and easy daily income do not exist. These offers are how people lose savings.', 'Pakka return ya roz aasan kamai nahi hoti. Aise offer se log bachat kho dete hain.'],
      re: [/double|guaranteed|crypto|part-time|work from home|earn\s*(rs\.?|₹)|daily income/i, /(घर बैठे|कमाएं|कमाएँ|लाइक और सब्सक्राइब|गारंटी)/] },
    { id: 'threat', w: 3, name: ['Threatens you or your contacts', 'Aapko ya aapke contacts ko dhamki'],
      why: ['Loan apps and scammers threaten to message your contacts. Do not pay under pressure. Report it.', 'Loan app aur scammer contacts ko message karne ki dhamki dete hain. Dabaav me paisa mat do, report karo.'],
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
