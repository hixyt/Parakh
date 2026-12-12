const P = require('./src/rules.js'); const fs = require('fs');
const s = JSON.parse(fs.readFileSync('./data/samples.json'));
let ok = 0, miss = [];
s.forEach(x => { const r = P.analyze(x.text); const pred = r.level === 'none' ? 'safe' : 'scam';
  if (pred === x.label) ok++; else miss.push([x.id, x.label, r.level, r.score, x.text.slice(0, 80)]); });
console.log('correct', ok, '/', s.length); miss.forEach(m => console.log(m.join(' | ')));
const lv = {}; s.forEach(x => { const l = P.analyze(x.text).level; lv[x.label + ':' + l] = (lv[x.label + ':' + l] || 0) + 1; }); console.log(lv);
