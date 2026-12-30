const test = require('node:test'), assert = require('node:assert');
const K = require('../dist/kurs-data.js'), katex = require('../dist/vendor/katex/katex.min.js');
const { sin, cos, tan, exp, log, sqrt, atan, asin, acos, abs, PI } = Math;
const d = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h), d2 = (f, x, h = 1e-3) => (f(x + h) - 2 * f(x) + f(x - h)) / h / h;
const near = (a, b, m, e = 1e-5) => assert.ok(abs(a - b) <= e * (1 + abs(b)), `${m}: ${a} vs ${b}`);
const ctg = x => 1 / tan(x);

test('każdy wzór renderuje się bez błędu', () => {
  const walk = v => typeof v === 'string' ? v.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).forEach(p => { if (p[0] === '$') katex.renderToString(p.replace(/^\$+|\$+$/g, ''), { throwOnError: true, strict: false }); else assert.ok(!p.includes('$'), 'zgubiony dolar: ' + p.slice(0, 80)); }) : v && typeof v === 'object' && Object.values(v).forEach(walk);
  walk(K);
});
test('numery i odnośniki', () => {
  const ids = K.S.flatMap(c => [c.id, ...c.tasks.map(t => t.id)]); assert.equal(new Set(ids).size, ids.length);
  K.EXAMS.forEach(e => e.items.forEach(([i]) => assert.ok(ids.includes(i), i)));
  [...K.TYPES.map(t => t[2]), ...K.QUIZ.map(q => q[1])].forEach(i => assert.ok(K.S.some(c => c.id === i), i));
});
// y' = f(x, y)
const ode = { '1': [(x, y) => cos(x) / y, x => sqrt(2 * sin(x))], '1.1': [(x, y) => x * (1 + 2 * y * y), x => tan(x * x / sqrt(2) + .1) / sqrt(2)], '1.2': [(x, y) => exp(x + y), x => -log(2 - exp(x))], '1.3': [(x, y) => sin(y) ** 2 / x, x => atan(-1 / (log(x) + 2))],
  '2': [(x, y) => (x * x + y * y) / x / y, x => x * sqrt(2 * log(x) + 1)], '2.1': [(x, y) => (y / x) ** 2, x => x / (1 - .3 * x)], '2.2': [(x, y) => (y + sqrt(x * x - y * y)) / x, x => x * sin(log(x)), 1], '2.3': [(x, y) => tan(y / x) + y / x, x => x * asin(sqrt(3) * x / 2)],
  '3': [(x, y) => (y - x + 1) ** 2, x => x - 2 - 2 / (.05 * exp(2 * x) - 1)], '3b': [(x, y) => (y - x + 1) ** 2, x => x - 2], '3.1': [(x, y) => x + y - 1, x => 2 * exp(x) - x], '3.2': [(x, y) => x + y + 7, x => 2 * exp(x) - x - 8],
  '4.1b': [(x, y) => (x + y + 1) / (x + 2 * y), x => 1 + (x + 2) / sqrt(2)], '4.3b': [(x, y) => (x + y - 1) / (x + y), x => .5 - x],
  '5': [(x, y) => y * ctg(x) + x * x * sin(x), x => (x ** 3 / 3 + 2) * sin(x)], '5.1': [(x, y) => x * exp(x) - 2 * y, x => 2 * exp(-2 * x) + (x / 3 - 1 / 9) * exp(x)], '5.2': [(x, y) => cos(x) * (1 - y), x => 1 + 2 * exp(-sin(x))], '5.3': [(x, y) => 4 * y / x + x ** 5 - x ** 4, x => x ** 4 * (x * x / 2 - x + 2)], '5.4': [(x, y) => 2 * y * ctg(x) + sin(x), x => sin(x) ** 2 * (log(tan(x / 2)) + 2)], '5.5': [(x, y) => x - 1 - 2 * y, x => 2 * exp(-2 * x) + x / 2 - .75], '5.6': [(x, y) => y / x + 1 / log(x), x => x * (log(abs(log(x))) + 2)],
  '6': [(x, y) => 2 * y * ctg(x) + y * y / sin(x), x => sin(x) ** 2 / (cos(x) + 2)], '6.1': [(x, y) => 4 * y * ctg(x) + sqrt(y), x => (2 * sin(x) ** 2 - .5 * sin(x) * cos(x)) ** 2], '6.2': [(x, y) => -y / x + log(x) / x * y * y, x => 1 / (2 * x + log(x) + 1)], '6.3': [(x, y) => 2 * x * y / (x * x + 1) + x * sqrt(y), x => ((x * x + 1) / 2 + 2 * sqrt(x * x + 1)) ** 2],
  '6.4': [(x, y) => -(y * tan(x) + exp(x) * y ** 3) / 2, x => sqrt(cos(x) / (.5 * exp(x) * (sin(x) + cos(x)) + 2))], '6.5': [(x, y) => y / x + (x * y) ** 2 * cos(x), x => x / (20 - x ** 3 * sin(x) - 3 * x * x * cos(x) + 6 * x * sin(x) + 6 * cos(x))] };
test('równania I rzędu', () => { for (const [k, [f, y, big]] of Object.entries(ode)) for (const x of k === '1.2' ? [.2, .5] : big ? [1.2, 1.5] : [.8, .9]) near(d(y, x), f(x, y(x)), k); });
// u(x,y) = C, sprawdzamy u_x + u_y y' = 0
const F = { '1.4': [(x, y) => y * log(y) - y - exp(x * x) / 2, (x, y) => x * exp(x * x) / log(y)], '2.4': [(x, y) => log(x * x + y * y) / 2 + atan(y / x), (x, y) => (y - x) / (y + x)], '3.3': [(x, y) => (x + y) / 2 - sin(2 * x + 2 * y) / 4 - x, (x, y) => 1 / sin(x + y) ** 2 - 1],
  '4': [(x, y) => (y + 1) ** 2 - 2 * (x - 3) * (y + 1) - (x - 3) ** 2, (x, y) => -(x + y - 2) / (x - y - 4)], '4.1': [(x, y) => { const u = (y - 1) / (x + 2), s = sqrt(2); return log(abs((1 + s * u) / (1 - s * u))) / 2 / s - log(abs(1 - 2 * u * u)) / 2 - log(x + 2); }, (x, y) => (x + y + 1) / (x + 2 * y)],
  '4.2': [(x, y) => atan((y - 1) / (x + 1)) - log((x + 1) ** 2 + (y - 1) ** 2) / 2, (x, y) => (x + y) / (x - y + 2)], '4.3': [(x, y) => 2 * y - 2 * x + log(abs(2 * x + 2 * y - 1)), (x, y) => (x + y - 1) / (x + y)], '4.4': [(x, y) => y * y - 2 * (x - 4) * y - (x - 4) ** 2, (x, y) => -(x + y - 4) / (x - y - 4)],
  '7': [(x, y) => (x * x + y) ** 2, x => -2 * x], '7.1': [(x, y) => x * (sin(y) + y * y / 2), (x, y) => -(sin(y) + y * y / 2) / x / (cos(y) + y)], '7.2': [(x, y) => y * y * exp(x * x) / 2 + sin(2 * x) / 2, (x, y) => -(x * y * y * exp(x * x) + cos(2 * x)) / y / exp(x * x)], '7.3': [(x, y) => -3 * y * cos(x) + x * x + x * y * y + y * y / 2, (x, y) => (3 * y * sin(x) + 2 * x + y * y) / (3 * cos(x) - 2 * x * y - y)],
  '7.4': [(x, y) => x ** 3 * y * y + x * x / 2 + x * y * y + y ** 3 / 3, (x, y) => (-3 * x * x * y * y - x - y * y) / (2 * x ** 3 * y + 2 * x * y + y * y)], '7b': [(x, y) => (x + y) * sin(x) + cos(x), (x, y) => -(x + y) / tan(x)], '7b.1': [(x, y) => x ** 3 * y * y + x * x * y ** 3, (x, y) => -(3 * x * y * y + 2 * y ** 3) / (2 * x * x * y + 3 * x * y * y)],
  '7b.2': [(x, y) => exp(y) * (x ** 3 / 3 + x * y - x + y * y - 2 * y + 2), (x, y) => -(x * x + y - 1) / (x ** 3 / 3 + x * y + y * y)], '7b.3': [(x, y) => exp(x + y) * (x + sin(y) - 1), (x, y) => -(x + sin(y)) / (x + sin(y) + cos(y) - 1)] };
test('wyniki uwikłane', () => { for (const [k, [u, f]] of Object.entries(F)) for (const [x, y] of [[.7, 1.6], [1.2, 2.3]]) near(d(t => u(t, y), x) + d(t => u(x, t), y) * f(x, y), 0, k); });
// parametryczne: dy/dp = p dx/dp
const P = { '8': [p => (.5 / p / p - 1 / p + 2) / (1 - p) ** 2, (p, x) => x * p * p + 1 / p], '8.1': [p => 2 * p + 2 * sqrt(1 - p * p), (p, x) => x * p / 2 + acos(p)], '8.2': [p => p * (2 * log(p * p + 1) + 2), (p, x) => (p - 1 / p) * x / 2 + p * p], '8.3': [p => p ** -1.5 * (2 - (sqrt(p) + 1) * exp(-sqrt(p)) / 2), (p, x) => 3 * x * p + exp(-sqrt(p))],
  '8.4': [p => cos(p) * (log(tan(p / 2)) + 2), (p, x) => x * (p - tan(p)) + p], '8b': [p => .5 / p / p, (p, x) => x * p + .5 / p], '8b.1': [p => 3 * p * p, (p, x) => x * p - p ** 3], '8b.2': [p => -3 * p * p, (p, x) => x * p + p ** 3], '8b.3': [p => cos(p), (p, x) => x * p - sin(p)] };
test('Lagrange i Clairaut', () => { for (const [k, [X, Y]] of Object.entries(P)) for (const p of [.4, .7]) near(d(q => Y(q, X(q)), p), p * d(X, p), k); });
// a y'' + b y' + c y - f = 0
const L = { '9': [x => 1 + exp(-3 * x) + 2 * x ** 3 / 9 - 2 * x * x / 9 + 13 * x / 27 - cos(x) / 10 + .3 * sin(x), (x, y, a, b) => b + 3 * a - 2 * x * x - 1 - cos(x)], '9.1': [x => exp(x) + 2 * exp(-x) + x * exp(x) / 4 - x * exp(-x) / 4 - sin(x) / 2, (x, y, a, b) => b - y - Math.cosh(x) - sin(x)], '9.2': [x => 1 + exp(-3 * x) + x ** 3 - x * x + 5 * x / 3 + .3 * cos(x) + .1 * sin(x), (x, y, a, b) => b + 3 * a - 3 - 9 * x * x + sin(x)],
  '9.3': [x => (1 + x) * exp(2 * x) + exp(x) + x * x / 4 + x / 2 + 3 / 8, (x, y, a, b) => b - 4 * a + 4 * y - exp(x) - x * x], '9.4': [x => cos(x) + 2 * sin(x) - x * cos(x) / 2 - x * sin(x) / 2 + x, (x, y, a, b) => b + y - sin(x) + cos(x) - x], '9.5': [x => exp(-x) - exp(-x) * (x ** 3 / 6 + x * x / 12 + 7 * x / 36), (x, y, a, b) => b - 4 * a - 5 * y - exp(-x) * (3 * x * x + 1)],
  '10': [x => 1 + x * x + x ** 3 / 3 + log(x), (x, y, a, b) => x * x * b - x * a + 2 - x ** 3], '10.1': [x => 1 + x * x + x * x * log(x) / 2 + log(x) / 2, (x, y, a, b) => x * x * b - x * a + 1 - x * x], '10.2': [x => x + 1 / x + x * log(x) / 2, (x, y, a, b) => x * x * b + x * a - y - x], '10.3': [x => (cos(2 * log(x)) + 2 * sin(2 * log(x))) / x, (x, y, a, b) => x * x * b + 3 * x * a + 5 * y], '10.4': [x => x + x ** 4, (x, y, a, b) => x * x * b - 4 * x * a + 4 * y], '10.5': [x => (1 + log(x)) * x, (x, y, a, b) => x * x * b - x * a + y] };
test('II rząd i Euler', () => { for (const [k, [y, r]] of Object.entries(L)) for (const x of [.8, 1.7]) near(r(x, y(x), d(y, x), d2(y, x)), 0, k, 1e-3); });
// całki numeryczne
const quad = (f, a, b, n = 2000) => { let s = 0, h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + .5) * h); return s * h; };
test('druga pochodna dystrybucyjna: <f, phi"> = <f", phi>', () => {
  const run = (f, L, g, deltas, k) => { const phi = x => (L * L - x * x) ** 4 * (1 + x) / L ** 8; near(quad(x => f(x) * d2(phi, x), -L, L, 20000), quad(x => g(x) * phi(x), -L, L, 20000) + deltas.reduce((s, [a, c]) => s + c * phi(a), 0), k, 1e-3); };
  run(x => abs(x * x - 4), 4, x => abs(x) > 2 ? 2 : -2, [[-2, 8], [2, 8]], '12'); run(x => abs(abs(2 * x) - 3), 2, () => 0, [[-1.5, 4], [0, -4], [1.5, 4]], '12.1'); run(x => abs(abs(x) - 1), 2, () => 0, [[-1, 2], [0, -2], [1, 2]], '12.2');
});
test('znajdź F: -<F, phi\'> = <T, phi>', () => {
  const phi = x => x ** 3 * (3 - x) ** 3 * (1 + x), dp = x => d(phi, x), H = x => x > 0 ? 1 : 0;
  const G = x => x < 1 ? 0 : x < 2 ? cos(x) - cos(1) : cos(2) - cos(1), Fx = x => x * x - H(x - 1) + 2 * H(x - 2) + G(x);
  near(-quad(x => Fx(x) * dp(x), 0, 3, 30000), -phi(1) + 2 * phi(2) + quad(x => 2 * x * phi(x), 0, 3) - quad(x => sin(x) * phi(x), 1, 2), '12b', 1e-3);
  const g = x => x < 1 ? x ** 3 / 3 - x : x < 2 ? -13 / 6 + 2 * x - x * x / 2 : -1 / 6 + (x - 2) ** 2 / 2, f = x => x < 1 ? x * x - 1 : abs(x - 2);
  near(-quad(x => (g(x) + H(x - 1)) * dp(x), 0, 3, 30000) - 2 * dp(2), quad(x => f(x) * phi(x), 0, 3, 30000) + phi(1) - 2 * dp(2), '12b.1', 1e-3);
});
test('2D: gotowiec zgadza się z definicją', () => {
  const phi = (x, y) => (1 - x * x) ** 2 * (1 - y * y) ** 2 * (1 + x + .5 * y), n = 1200, h = 2 / n;
  const go = (f, g, s, k, ax) => { let l = 0, r = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = -1 + (i + .5) * h, y = -1 + (j + .5) * h; l -= f(x, y) * (ax ? d(t => phi(x, t), y) : d(t => phi(t, y), x)) * h * h; r += g(x, y) * phi(x, y) * h * h; } r += quad(t => s(cos(t), sin(t)) * (ax ? sin(t) : cos(t)) * phi(cos(t), sin(t)), 0, 2 * PI); near(l, r, k, 3e-3); };
  const m = x => Math.max(0, x), I = (x, y) => x * x + y * y < 1;
  go((x, y) => I(x, y) ? m(x) ** 2 : -(m(x) ** 2), (x, y) => I(x, y) ? 2 * m(x) : -2 * m(x), x => -2 * m(x) ** 2, '13');
  go((x, y) => I(x, y) ? x + y * y : 0, (x, y) => I(x, y) ? 1 : 0, (x, y) => -(x + y * y), '13.3x'); go((x, y) => I(x, y) ? x + y * y : 0, (x, y) => I(x, y) ? 2 * y : 0, (x, y) => -(x + y * y), '13.3y', 1);
});
test('MRS: wiersze przybliżają równanie', () => {
  const u = sin, C = { '14': [(x, h) => [2 / h / h + (x * x - 1) / 2 / h, 3 - 4 / h / h, 2 / h / h - (x * x - 1) / 2 / h], (x, y, a, b) => 2 * b - (x * x - 1) * a + 3 * y], '14.1': [(x, h) => [-1 / h / h - 1 / h, 2 / h / h - x, -1 / h / h + 1 / h], (x, y, a, b) => -b + 2 * a - x * y], '14.2': [(x, h) => [2 / h / h + (x * x + 1) / 2 / h, 3 - 4 / h / h, 2 / h / h - (x * x + 1) / 2 / h], (x, y, a, b) => 2 * b - (x * x + 1) * a + 3 * y], '14.3': [(x, h) => [2 / h / h + exp(x) / 2 / h, 1 - 4 / h / h, 2 / h / h - exp(x) / 2 / h], (x, y, a, b) => 2 * b - exp(x) * a + y], '14.4': [(x, h) => [1 / h / h + exp(x) / 2 / h, 2 - 2 / h / h, 1 / h / h - exp(x) / 2 / h], (x, y, a, b) => b - exp(x) * a + 2 * y] };
  for (const [k, [c, r]] of Object.entries(C)) { const x = .7, h = 1e-3, [a, b, e] = c(x, h); near(a * u(x - h) + b * u(x) + e * u(x + h), r(x, sin(x), cos(x), -sin(x)), k); }
});
// Galerkin: B(w,v) = ∫ P w'v' + Q w'v + R wv + brzeg
test('Galerkin: macierze i prawe strony', () => {
  const go = (k, x0, h, n, free, P, Q, R, end, f, fe, M, b) => { const X = i => x0 + i * h, e = i => x => Math.max(0, 1 - abs(x - X(i)) / h), de = i => x => abs(x - X(i)) >= h ? 0 : x < X(i) ? 1 / h : -1 / h;
    const I = g => { let s = 0; for (let j = 0; j < n; j++) s += quad(g, X(j), X(j + 1), 400); return s; };
    free.forEach((i, r) => { free.forEach((j, c) => near(I(x => P(x) * de(j)(x) * de(i)(x) + Q(x) * de(j)(x) * e(i)(x) + R * e(j)(x) * e(i)(x)) + (i === n && j === n ? end : 0), M[r][c], `${k} [${i},${j}]`, 1e-4)); near(I(x => f(x) * e(i)(x)) + (i === n ? fe : 0), b[r], `${k} P${i}`, 1e-3); }); };
  go('16', 0, 2 / 3, 3, [1, 2, 3], () => 1, x => -x, -2, -3, x => x + 4, 7, [[7 / 3, -13 / 6, 0], [-7 / 6, 7 / 3, -5 / 2], [0, -5 / 6, -17 / 6]], [28 / 9, 32 / 9, 241 / 27]);
  go('16.1', 0, 1 / 3, 3, [1, 2], () => -1, () => 0, -1, 0, () => 1, 0, [[-6 - 2 / 9, 3 - 1 / 18], [3 - 1 / 18, -6 - 2 / 9]], [1 / 3, 1 / 3]);
  go('16.2', 0, 1 / 3, 3, [1, 2], () => -1, () => 1, 0, 0, x => x, 0, [[-6, 3.5], [2.5, -6]], [1 / 9, 2 / 9]);
  go('16.3', 0, 1 / 3, 3, [1, 2, 3], () => -1, () => 0, 1, 1, () => 1, 1, [[-6 + 2 / 9, 3 + 1 / 18, 0], [3 + 1 / 18, -6 + 2 / 9, 3 + 1 / 18], [0, 3 + 1 / 18, -2 + 1 / 9]], [1 / 3, 1 / 3, 7 / 6]);
  go('16.4', 1, .5, 4, [1, 2, 3], x => x * x, x => 2 * x, -1, 0, x => 3 * x - 3, 0, [[26 / 3, -55 / 12, 0], [-97 / 12, 47 / 3, -97 / 12], [0, -151 / 12, 74 / 3]], [.75, 1.5, 2.25]);
  go('16.5', 0, 1 / 3, 3, [1, 2, 3], x => -x, x => 2 * x * x - 1, -2, -.5, x => cos(x) - 2, -2, [[-70 / 27, 59 / 54, 0], [85 / 54, -128 / 27, 2.5], [0, 113 / 54, -79 / 27]], [-.355, -.407, -2.229]);
  const chk = (k, M, w, b, t) => M.forEach((r, i) => near(r.reduce((s, v, j) => s + v * w[j], 0), b[i], k, t));
  chk('16.2w', [[-6, 3.5], [2.5, -6]], [389 / 981, 698 / 981], [1 / 9, 2 / 9 - 3.5], 1e-9); chk('16w', [[7 / 3, -13 / 6, 0], [-7 / 6, 7 / 3, -5 / 2], [0, -5 / 6, -17 / 6]], [.0402, -1.3926, -2.7407], [28 / 9, 32 / 9, 241 / 27], 1e-3);
});
// postać słaba: B(u,v) - L(v) = 0 dla u spełniającego brzegi i f := równanie(u)
test('postacie słabe', () => {
  const go = (k, a, b, u, op, B, Lb, v) => { const U = t => d(u, t), V = t => d(v, t); near(quad(x => B[0](x) * U(x) * V(x) + B[1](x) * U(x) * v(x) + B[2] * u(x) * v(x), a, b) + B[3](u, v), quad(x => op(x, u(x), U(x), d2(u, x)) * v(x), a, b) + Lb(v), k, 1e-4); };
  const zero = () => 0;
  go('15', 0, 2, x => 2 + (7 / -4) * x * x * .5 - 0 * x + 0 + 0 * x + ((1 + 3 * (2 - 3.5)) + 3.5) * (x * x * (x - 2)) / 4, (x, y, p, q) => -q - x * p - 2 * y, [() => 1, x => -x, -2, (u, v) => -3 * u(2) * v(2)], v => v(2), x => x * (1 + x));
  go('15.1', 1, 3, x => 2 * x - 3 + (x - 1) * (x - 3), (x, y, p, q) => -x * x * q - y, [x => x * x, x => 2 * x, -1, zero], () => 0, x => (x - 1) * (3 - x) * (1 + x));
  // u(0)=-1, u(1)+2u'(1)=3: u=-1+4x/3
  go('15.2', 0, 1, x => -1 + 4 * x / 3, (x, y, p, q) => x * q + 2 * x * x * p - 2 * y, [x => -x, x => 2 * x * x - 1, -2, (u, v) => -.5 * u(1) * v(1)], v => -1.5 * v(1), x => x * (2 - x));
  // u(0)=5, 2u'(2)=u(2): u=5+cx^2, 8c=5+4c
  go('15.3', 0, 2, x => 5 + 1.25 * x * x, (x, y, p, q) => 2 * q - (x * x + 1) * p + 3 * y, [() => -2, x => -(x * x + 1), 3, (u, v) => u(2) * v(2)], () => 0, x => x * (1 + x));
  // u(1)=2, u(-1)+u'(-1)=0: u=2+c(1-x), 2+2c-c=0
  go('15.4', -1, 1, x => 2 - 2 * (1 - x), (x, y, p, q) => q - exp(x) * p + 2 * y, [() => -1, x => -exp(x), 2, (u, v) => u(-1) * v(-1)], () => 0, x => (1 - x) * (2 + x));
});
