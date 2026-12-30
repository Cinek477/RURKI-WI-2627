/* Kalkulator do sprawdzania wyników: rozumie zapis typu 2x*sin(x)+C, liczy z pochodnymi i porównuje z równaniem. */
(function (root) {
const FN = { sin: 1, cos: 1, tg: 1, tan: 1, ctg: 1, cot: 1, ln: 1, log: 1, exp: 1, sqrt: 1, arctg: 1, arctan: 1, atan: 1, arcsin: 1, asin: 1, arccos: 1, acos: 1, sinh: 1, cosh: 1, tgh: 1, tanh: 1, ctgh: 1, abs: 1 };
const names = Object.keys(FN).sort((a, b) => b.length - a.length), SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
class Err extends Error {}
function parse(src) {
  let s = src.trim().replace(/[−–]/g, '-').replace(/[·×∙]/g, '*').replace(/:/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/₁/g, '1').replace(/₂/g, '2').replace(/[⁰¹²³⁴-⁹]+/g, m => '^(' + [...m].map(c => SUP[c]).join('') + ')').replace(/(\d),(\d)/g, '$1.$2').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')').replace(/\*\*/g, '^');
  const T = []; let i = 0;
  while (i < s.length) { const r = s.slice(i); let m;
    if ((m = r.match(/^\s+/))) { i += m[0].length; continue; }
    if ((m = r.match(/^(\d+\.?\d*|\.\d+)/))) T.push(['n', +m[0]]);
    else if ((m = r.match(/^pi/i))) T.push(['v', 'pi']);
    else if ((m = [names.find(n => r.toLowerCase().startsWith(n))])[0]) T.push(['f', m[0]]);
    else if ((m = r.match(/^[Cc]_?([12])/))) T.push(['v', 'C' + m[1]]);
    else if ((m = r.match(/^[a-zA-Z]/))) T.push(['v', m[0] === 'c' ? 'C' : m[0]]);
    else if ('+-*/^()|='.includes(r[0])) { m = [r[0]]; T.push([r[0]]); }
    else throw new Err(`Nie rozumiem znaku „${r[0]}”.`);
    i += m[0].length; }
  let p = 0, bars = 0; const pk = () => (T[p] || ['$'])[0];
  const add = () => { let a = mul(); while (pk() === '+' || pk() === '-') { const o = T[p++][0]; a = [o, a, mul()]; } return a; };
  const starts = () => 'nvf('.includes(pk()) || (pk() === '|' && !bars);
  const mul = () => { let a = un(); for (;;) { if (pk() === '*' || pk() === '/') { const o = T[p++][0]; a = [o, a, un()]; } else if (starts()) a = ['*', a, pow()]; else return a; } };
  const un = () => { if (pk() === '-') { p++; return ['neg', un()]; } if (pk() === '+') { p++; return un(); } return pow(); };
  const pow = () => { const a = atom(); if (pk() === '^') { p++; return ['^', a, un()]; } return a; };
  const atom = () => { const t = T[p++]; if (!t) throw new Err('Wyrażenie się urywa.');
    if (t[0] === 'n') return ['n', t[1]]; if (t[0] === 'v') return ['v', t[1]];
    if (t[0] === '(') { const b = bars; bars = 0; const a = add(); if (pk() !== ')') throw new Err('Brakuje nawiasu zamykającego.'); p++; bars = b; return a; }
    if (t[0] === '|') { bars++; const a = add(); if (pk() !== '|') throw new Err('Brakuje drugiej kreski |.'); p++; bars--; return ['f', 'abs', a]; }
    if (t[0] === 'f') { let e = null; if (pk() === '^') { p++; e = atom(); } let a; if (pk() === '(' || pk() === '|') a = atom(); else { if (!'nv'.includes(pk())) throw new Err(`Po „${t[1]}” daj nawias, np. ${t[1]}(x).`); a = pow(); while ('nv'.includes(pk())) a = ['*', a, pow()]; } a = ['f', t[1], a]; return e ? ['^', a, e] : a; }
    throw new Err(`Niespodziewany znak „${t[0]}”.`); };
  if (!T.length) throw new Err('Wpisz wynik.');
  let a = add(), b = null; if (pk() === '=') { p++; b = add(); } if (p < T.length) throw new Err(pk() === ')' ? 'Za dużo nawiasów zamykających.' : `Niespodziewany znak „${T[p][1] || T[p][0]}”.`);
  return b ? ['=', a, b] : a;
}
const vars = (a, s = new Set()) => { if (a[0] === 'v') s.add(a[1]); a.slice(1).forEach(x => Array.isArray(x) && vars(x, s)); return s; };
/* liczba z pierwszą i drugą pochodną: [v, d, dd] */
const K = c => [c, 0, 0], M = (a, b) => [a[0] * b[0], a[1] * b[0] + a[0] * b[1], a[2] * b[0] + 2 * a[1] * b[1] + a[0] * b[2]], ch = (a, f, f1, f2) => [f, f1 * a[1], f2 * a[1] ** 2 + f1 * a[2]];
const inv = a => ch(a, 1 / a[0], -1 / a[0] ** 2, 2 / a[0] ** 3), ex = a => { const e = Math.exp(a[0]); return ch(a, e, e, e); }, lg = a => ch(a, Math.log(a[0]), 1 / a[0], -1 / a[0] ** 2);
const F = { sin: a => ch(a, Math.sin(a[0]), Math.cos(a[0]), -Math.sin(a[0])), cos: a => ch(a, Math.cos(a[0]), -Math.sin(a[0]), -Math.cos(a[0])), exp: ex, ln: lg,
  sqrt: a => { const r = Math.sqrt(a[0]); return ch(a, r, .5 / r, -.25 / r ** 3); }, abs: a => a[0] < 0 ? a.map(v => -v) : a,
  arctg: a => { const q = 1 + a[0] ** 2; return ch(a, Math.atan(a[0]), 1 / q, -2 * a[0] / q ** 2); }, arcsin: a => { const q = 1 - a[0] ** 2; return ch(a, Math.asin(a[0]), q ** -.5, a[0] * q ** -1.5); },
  sinh: a => ch(a, Math.sinh(a[0]), Math.cosh(a[0]), Math.sinh(a[0])), cosh: a => ch(a, Math.cosh(a[0]), Math.sinh(a[0]), Math.cosh(a[0])) };
F.arccos = a => { const r = F.arcsin(a); return [Math.PI / 2 - r[0], -r[1], -r[2]]; }; F.tg = a => M(F.sin(a), inv(F.cos(a))); F.ctg = a => M(F.cos(a), inv(F.sin(a))); F.tgh = a => M(F.sinh(a), inv(F.cosh(a))); F.ctgh = a => M(F.cosh(a), inv(F.sinh(a)));
Object.assign(F, { tan: F.tg, cot: F.ctg, log: F.ln, arctan: F.arctg, atan: F.arctg, asin: F.arcsin, acos: F.arccos, tanh: F.tgh });
function ev(a, E) { switch (a[0]) {
  case 'n': return K(a[1]);
  case 'v': if (a[1] in E) return E[a[1]]; if (a[1] === 'e') return K(Math.E); if (a[1] === 'pi') return K(Math.PI); throw new Err(`Nie znam litery „${a[1]}” w tym zadaniu.`);
  case '+': { const x = ev(a[1], E), y = ev(a[2], E); return x.map((v, i) => v + y[i]); } case '-': case '=': { const x = ev(a[1], E), y = ev(a[2], E); return x.map((v, i) => v - y[i]); }
  case 'neg': return ev(a[1], E).map(v => -v); case '*': return M(ev(a[1], E), ev(a[2], E)); case '/': return M(ev(a[1], E), inv(ev(a[2], E)));
  case '^': { const b = ev(a[1], E), c = ev(a[2], E); if (!c[1] && !c[2]) { const n = c[0]; if (n === 0) return K(1); if (n === 1) return b; if (n === 2) return M(b, b); return ch(b, b[0] ** n, n * b[0] ** (n - 1), n * (n - 1) * b[0] ** (n - 2)); } return ex(M(c, lg(b))); }
  case 'f': return F[a[1]](ev(a[2], E)); } }
const val = (a, E = {}) => ev(a, Object.fromEntries(Object.entries(E).map(([k, v]) => [k, Array.isArray(v) ? v : K(v)])))[0];
/* wielkość składników: do niej odnoszę dopuszczalny błąd */
const mag = (a, E) => { switch (a[0]) { case '+': case '-': case '=': return mag(a[1], E) + mag(a[2], E); case 'neg': return mag(a[1], E); case '*': return mag(a[1], E) * mag(a[2], E); case '/': return mag(a[1], E) / Math.abs(val(a[2], E)); case '^': return a[2][0] === 'n' ? mag(a[1], E) ** a[2][1] : Math.abs(val(a, E)); default: return Math.abs(val(a, E)); } };
const zero = (G, E) => Math.abs(val(G, E)) <= 1e-7 * (1e-3 + mag(G, E));
const P = { '+': 1, '-': 1, neg: 1, '*': 2, '/': 3, '^': 4 };
function tex(a) { const w = (x, l) => { const t = tex(x); return (P[x[0]] || 9) < l ? `\\left(${t}\\right)` : t; }; switch (a[0]) {
  case 'n': return String(a[1]).replace('.', '{,}'); case 'v': return a[1] === 'pi' ? '\\pi' : a[1].replace(/(\d)/, '_$1'); case '=': return tex(a[1]) + '=' + tex(a[2]);
  case '+': return tex(a[1]) + '+' + w(a[2], a[2][0] === 'neg' ? 2 : 1); case '-': return tex(a[1]) + '-' + w(a[2], 2); case 'neg': return '-' + w(a[1], 2);
  case '*': { const l = w(a[1], 2), r = w(a[2], 2); return l + (a[2][0] === 'n' || (a[2][0] === '^' && a[2][1][0] === 'n') || (a[1][0] === 'f' && !'f'.includes(a[2][0])) ? '\\cdot ' : '\\,') + r; } case '/': return `\\frac{${tex(a[1])}}{${tex(a[2])}}`;
  case '^': return a[1][0] === 'f' && !['sqrt', 'abs'].includes(a[1][1]) ? `\\left(${tex(a[1])}\\right)^{${tex(a[2])}}` : `${w(a[1], 5)}^{${tex(a[2])}}`;
  case 'f': { const x = tex(a[2]); return a[1] === 'sqrt' ? `\\sqrt{${x}}` : a[1] === 'abs' ? `\\left|${x}\\right|` : `\\operatorname{${a[1]}}\\left(${x}\\right)`; } } }
const ok = m => ({ ok: true, m }), no = m => ({ ok: false, m }), wait = m => ({ ok: null, m });
const Xs = [.23, .41, .67, .83, 1.17, 1.43, 1.9, 2.3, 2.9, 3.7, -.37, -.71, -1.3, -2.2], Cs = [.37, 1.3, 2.6, 6.3, -.45, -1.7, 14];
const small = (G, parts) => Math.abs(G) <= 1e-7 * (1 + parts.reduce((s, v) => s + Math.abs(v), 0));
/* zad: {eq, ic, par}. Zwraca {ok: true|false|null, m: komunikat} */
function check(zad, a1, a2) {
  try {
    const G = parse(zad.eq);
    if (zad.par) { const X = parse(a1), Y0 = parse(a2), X1 = X[0] === '=' ? X[2] : X, Y = Y0[0] === '=' ? Y0[2] : Y0; if (!vars(X1).has('C') && !vars(Y).has('C')) return no('Brakuje stałej C.');
      let g = 0, all = 0, own = 0; for (const p of [.15, .35, .6, .85, 1.4, 2.2, 3.1]) for (const C of Cs) { const E = { p: [p, 1, 0], C: K(C) }, x = ev(X1, E), y = ev(Y, { ...E, x }); if (![x[0], x[1], y[0], y[1]].every(isFinite)) continue; all++; const r1 = zero(G, { x: x[0], y: y[0], p }), r2 = small(y[1] - p * x[1], [y[1], p * x[1]]); own += r1; g += r1 && r2; }
      if (all < 4) return wait('Nie umiem tego policzyć. Porównaj z krokami.'); return g > all * .8 ? ok('Zgadza się: para (x, y) spełnia równanie.') : own > all * .8 ? no('y pasuje do równania, ale x jest złe. Szukaj błędu w równaniu na x(p).') : no('Ta para nie spełnia równania. Sprawdź, czy y zgadza się z treścią zadania.'); }
    let S = parse(a1); if (S[0] !== '=') S = ['=', ['v', 'y'], S]; const V = vars(S), order2 = vars(G).has('q');
    for (const v of V) if (!['x', 'y', 'C', 'C1', 'C2', 'e', 'pi'].includes(v)) return no(`Nie znam litery „${v}”. Używaj x, y, C, C1, C2.`);
    if (!V.has('y')) return no('W wyniku musi być y.');
    if (order2) { if (S[1][0] !== 'v' || S[1][1] !== 'y') return wait('Wpisz wynik w postaci y = …'); let g = 0, all = 0; for (const x of Xs) for (const [c1, c2] of [[.7, -.4], [-1.2, 2.1]]) { const y = ev(S[2], { x: [x, 1, 0], C1: K(c1), C2: K(c2), C: K(c1) }); if (!y.every(isFinite)) continue; all++; g += zero(G, { x, y: y[0], p: y[1], q: y[2] }); }
      if (all < 4) return wait('Nie umiem tego policzyć. Porównaj z krokami.'); if (g < all * .8) return no('To nie spełnia równania. Idź po krokach i znajdź, gdzie się rozjechało.');
      const d = c => { const f = x => { const E = { x, C1: 0, C2: 0, C: 0 }; return val(S[2], { ...E, [c]: 1 }) - val(S[2], E); }; return [f(.7), f(1.6)]; }, u = d('C1'), v = d('C2'); return Math.abs(u[0] * v[1] - u[1] * v[0]) > 1e-9 ? ok('Zgadza się.') : no('Funkcja spełnia równanie, ale to nie wszystko: muszą być dwie stałe, C1 i C2, przy dwóch różnych funkcjach.'); }
    if (zad.ic && V.has('C')) return no('Jest warunek początkowy, więc trzeba jeszcze wyliczyć C.');
    const icv = zad.ic && zad.ic.split(';').map(t => val(parse(t))); let g = 0, all = 0; const seen = new Set();
    search: for (const x of Xs) for (const C of zad.ic ? [0] : Cs) { if (all >= 45) break search; const f = y => { try { return val(S, { x, y, C }); } catch (e) { if (e instanceof Err) throw e; return NaN; } }, roots = [];
      if (S[1][0] === 'v' && S[1][1] === 'y' && !vars(S[2]).has('y')) { const y = val(S[2], { x, C }); if (isFinite(y)) roots.push(y); }
      else { const N = 400; let y0 = null, f0 = NaN; for (let i = 0; i <= N; i++) { const t = -1 + 2 * i / N, y = 9 * t * t * t + t + 1e-4, v = f(y); if (isFinite(v) && isFinite(f0) && v * f0 < 0) { let a = y0, b = y, fa = f0; for (let k = 0; k < 70; k++) { const m = (a + b) / 2, fm = f(m); if (fm * fa <= 0) b = m; else { a = m; fa = fm; } } const r = (a + b) / 2; if (Math.abs(f(r)) < 1e-6) roots.push(r); } y0 = y; f0 = v; } }
      for (const y of roots) { const fx = ev(S, { x: [x, 1, 0], y: K(y), C: K(C) })[1], fy = ev(S, { x: K(x), y: [y, 1, 0], C: K(C) })[1], p = -fx / fy; if (!isFinite(p) || Math.abs(p) > 1e6) continue; const r = val(G, { x, y, p }); if (!isFinite(r)) continue; all++; if (zero(G, { x, y, p })) { g++; seen.add(C); } } }
    if (all < 4) return wait('Nie umiem tego policzyć. Sprawdź zapis albo porównaj z krokami.');
    if (g < 4 || g < all * .3) return no('To nie spełnia równania. Idź po krokach i znajdź, gdzie się rozjechało.');
    if (icv) { let d = Math.abs(val(S, { x: icv[0], y: icv[1], C: 0 })); if (!isFinite(d)) d = Math.abs(val(S, { x: icv[0] + 1e-9, y: icv[1], C: 0 })); return d < 1e-6 ? ok('Zgadza się, warunek początkowy też.') : no('Równanie jest spełnione, ale warunek początkowy nie. Popraw stałą C.'); }
    if (!V.has('C')) return no('To jedno z rozwiązań, ale brakuje stałej C.'); return seen.size > 1 ? ok('Zgadza się. Inna postać niż w kluczu też jest dobra.') : no('Stała C jest chyba w złym miejscu. Porównaj z krokami.');
  } catch (e) { if (e instanceof Err) return wait(e.message); throw e; } }
const number = s => { const v = val(parse(s)); if (!isFinite(v)) throw new Err('To nie jest liczba.'); return v; };
/* czy dwa zapisy są równe; opcjonalnie z dokładnością do stałej */
function same(a, b, upTo) { try { const A = parse(a), B = parse(b); let n = 0, bad = 0, d0 = null, dif = 0; for (const x of Xs) { const E = { x: [x, 1, 0], y: K(1.37), C: K(.7), C1: K(.7), C2: K(-1.1), p: [x, 1, 0], u: [x, 1, 0], z: [x, 1, 0], t: [x, 1, 0] }, u = ev(A, E), v = ev(B, E); if (!isFinite(u[0]) || !isFinite(v[0])) continue; n++; const d = u[0] - v[0]; if (!small(d, [u[0], v[0]])) bad++; if (!small(u[1] - v[1], [u[1], v[1]])) dif++; } if (n < 3) return wait('Nie umiem tego porównać.'); if (!bad) return ok('To to samo.'); return !dif ? ok('Różnią się tylko o stałą. Przy całkach to nadal dobrze.') : no('To nie jest to samo.'); } catch (e) { if (e instanceof Err) return wait(e.message); throw e; } }
/* czy pochodna wyniku daje funkcję podcałkową */
function integral(f, Fx) { try { const A = parse(f), B = parse(Fx); let n = 0, bad = 0; for (const x of Xs) { const E = { C: K(0) }; for (const v of 'xyuztp') E[v] = [x, 1, 0]; const u = ev(A, E)[0], v = ev(B, E)[1]; if (!isFinite(u) || !isFinite(v)) continue; n++; if (!small(u - v, [u, v])) bad++; } return n < 3 ? wait('Nie umiem tego policzyć.') : bad ? no('Całka jest zła: pochodna wyniku nie daje funkcji spod całki.') : ok('Całka policzona dobrze.'); } catch (e) { if (e instanceof Err) return wait(e.message); throw e; } }
/* rozbiór kroków i dołączenie do zadań */
function join(K, blocks) { const all = {}; blocks.join('\n').split(/^@/m).slice(1).forEach(b => { const L = b.trim().split('\n'), z = { id: L[0].trim(), steps: [] }; L.slice(1).forEach(l => { if (l.startsWith('- ')) { const s = l.slice(2).split(' ;; '); if (s.length !== 3) throw Error(`krok w ${z.id}: ${l.slice(0, 60)}`); z.steps.push(s); } else { const i = l.indexOf(' '); z[l.slice(0, i)] = l.slice(i + 1); } }); if (all[z.id]) throw Error('powtórka ' + z.id); all[z.id] = z; });
  K.S.forEach(c => { c.tasks.forEach(t => { const z = all[t.id]; if (!z) throw Error('brak kroków ' + t.id); Object.assign(t, z, { hint: t.hint, q: t.q }); z.used = 1; }); Object.values(all).filter(z => !z.used && z.id.split('.')[0] === c.id).forEach(z => { z.used = 1; if (z.par === '') delete z.par; c.tasks.push(z); }); }); const left = Object.values(all).filter(z => !z.used); if (left.length) throw Error('bez schematu: ' + left.map(z => z.id)); return K; }
root.LICZ = { parse, tex, check, same, integral, number, join, val, vars, Err };
if (typeof module !== 'undefined') module.exports = root.LICZ;
})(typeof window !== 'undefined' ? window : globalThis);
