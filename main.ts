import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
function solve(text) {
  const lines = text.split('\n');
  if (lines.length && lines[lines.length-1] === '') lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i].replace(/ /g, '').toUpperCase();
    const a = s.charCodeAt(0), b = s.charCodeAt(1);
    const cc = (a >= 65 && a <= 90 && b >= 65 && b <= 90) ? s.slice(0,2) : 'XX';
    let ok = false;
    if (a >= 65 && a <= 90 && b >= 65 && b <= 90 && s.length >= 15 && s.length <= 34) {
      const c2 = s.charCodeAt(2), c3 = s.charCodeAt(3);
      if (c2 >= 48 && c2 <= 57 && c3 >= 48 && c3 <= 57) {
        ok = true;
        let rem = 0;
        for (let k = 0; k < s.length && ok; k++) {
          const ch = s.charCodeAt((k + 4) % s.length);
          if (ch >= 48 && ch <= 57) rem = (rem * 10 + ch - 48) % 97;
          else if (ch >= 65 && ch <= 90) rem = (rem * 100 + ch - 55) % 97;
          else ok = false;
        }
        ok = ok && rem === 1;
      }
    }
    out[i] = cc + (ok ? ' VALID' : ' INVALID');
  }
  return out.join('\n') + (out.length ? '\n' : '');
}
let input = null, name = null;
try { const f = readdirSync('/input').sort(); if (f.length) { name = f[0]; input = readFileSync('/input/' + name, 'utf8'); } } catch {}
if (input !== null) { mkdirSync('/output', {recursive:true}); writeFileSync('/output/' + name.replace(/\.[^.]*$/, '') + '.out', solve(input)); }
else process.stdout.write(solve(readFileSync(0, 'utf8')));
