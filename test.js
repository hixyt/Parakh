const P = require('./src/rules.js'); const fs = require('fs');
const load = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const guess = x => P.analyze(x.text).level === 'none' ? 'safe' : 'scam';

// Set 1: the 40 samples the app shows (data/samples.json)
const s = load('./data/samples.json');
let ok = 0, miss = [];
s.forEach(x => { const r = P.analyze(x.text); const pred = r.level === 'none' ? 'safe' : 'scam';
  if (pred === x.label) ok++; else miss.push([x.id, x.label, r.level, r.score, x.text.slice(0, 80)]); });
console.log('Set 1 (data/samples.json)');
console.log('correct', ok, '/', s.length); miss.forEach(m => console.log(m.join(' | ')));
const lv = {}; s.forEach(x => { const l = P.analyze(x.text).level; lv[x.label + ':' + l] = (lv[x.label + ':' + l] || 0) + 1; }); console.log(lv);

// Set 2: a separate test set (data/samples_set2.json). Not shown in the app.
const s2 = load('./data/samples_set2.json');
const scams = s2.filter(x => x.label === 'scam'), safes = s2.filter(x => x.label === 'safe');
const wrong = s2.filter(x => guess(x) !== x.label);
console.log('\nSet 2 (data/samples_set2.json)');
console.log('scam caught', scams.filter(x => guess(x) === 'scam').length, '/', scams.length);
console.log('safe correct', safes.filter(x => guess(x) === 'safe').length, '/', safes.length);
console.log('wrong:', wrong.length);
wrong.forEach(x => console.log(x.id + ' | ' + x.label + ' | ' + x.text.slice(0, 60)));
