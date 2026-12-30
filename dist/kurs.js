(() => {
const KEY = 'rurki-kurs-v1', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { S, TYPES, QUIZ, EXAMS, PLAN, CHEAT } = LICZ.join(window.KURS, window.KROKI);
let st = {}; try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
['done', 'star', 'plan', 'err', 'grade'].forEach(k => { st[k] = st[k] || {}; });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const kt = (s, d) => katex.renderToString(s, { displayMode: d, throwOnError: false, strict: false });
const tex = s => s.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/).map(p => p[0] !== '$' ? p : p.startsWith('$$') ? kt(p.slice(2, -2), true) : kt(p.slice(1, -1), false)).join('');
const GR = [['g1', 'Równania I rzędu', '1 2 3 4 5 6 7 7b 8 8b'], ['g2', 'Równania II rzędu', '9 10'], ['g3', 'Przestrzenie i dystrybucje', '11 12 12b 13'], ['g4', 'Metody numeryczne', '14 15 16']];
const grp = id => (GR.find(g => g[2].split(' ').includes(id)) || [''])[0];
const LIFE = {
'1': 'Sprzątanie po imprezie: Twoje rzeczy na jedną kupkę, kolegi na drugą. Dopiero potem każdy pakuje swoje.',
'2': 'Drink ma smakować tak samo w szklance i w wiadrze. Liczy się tylko proporcja, nie ilość.',
'3': 'Trzy osoby, które wszędzie chodzą razem? Traktuj je jak jedną. Cały nawias to jedna literka.',
'4': 'Najpierw przesuwasz stół na środek pokoju, dopiero potem mierzysz. Tu przesuwasz początek układu.',
'5': 'Zamawiasz pizzę bez dodatków, a potem dokładasz swoje. Najpierw wersja z zerem, potem prawa strona.',
'6': 'Równanie liniowe w przebraniu. Podstawienie zdejmuje mu wąsy i okulary.',
'7': 'Masz dwa zdjęcia tej samej góry: z przodu i z boku. Sklejasz z nich jedną górę u.',
'7b': 'Klucz prawie pasuje do zamka. Lekko go piłujesz (razy μ) i drzwi się otwierają.',
'8': 'Zamiast pytać „gdzie jestem”, pytasz „jak stromo idę” i z tego odtwarzasz całą trasę.',
'8b': 'Zadanie, które robi się samo. Wpisujesz C i idziesz po kawę, ale po kawie wracasz po rozwiązanie osobliwe.',
'9': 'Huśtawka: sama z siebie buja się po swojemu (część z zerem), a Ty ją dodatkowo popychasz (prawa strona).',
'10': 'Ta sama huśtawka, tylko w innych jednostkach. Przeliczasz na u i robisz po staremu.',
'11': 'Bramkarz w klubie z listą: brak skoków, spokojna pochodna, zera na końcach. Nie spełniasz, nie wchodzisz.',
'12': 'Jedziesz autem. Zakręt to dziubek, a delta to moment, w którym uderzasz w krawężnik.',
'12b': 'Historia konta: każda delta to jednorazowy przelew, więc saldo skacze schodkiem.',
'13': 'Urwisko na mapie. W środku i na zewnątrz jest spokojnie, a cała akcja dzieje się na krawędzi.',
'14': 'Film to tylko zdjęcia obok siebie. Zamiast całej funkcji liczysz ją w kilku punktach.',
'15': 'Nie sprawdzasz każdej śrubki osobno. Potrząsasz całością na wszystkie sposoby (v) i patrzysz, czy się trzyma.',
'16': 'Budujesz rozwiązanie z klocków. Daszki to klocki, a układ równań mówi, jak wysoki ma być każdy.' };

/* Co i dlaczego powtórzyć. 2 = na pewno, 1 = warto */
const REV = [['6.1', 2, 'Identyczne na kolosie 21/22 i 23/24.'], ['8.2', 2, 'Kolos 23/24, 20 punktów.'], ['8.1', 2, 'Kolos 2021. Bliźniak zadania z labów.'], ['4.1', 1, 'Kolos 2021. Dwie różne całki naraz.'], ['9.1', 2, 'Kolos 21/22. Podwójny rezonans.'], ['9.2', 1, 'Prawie to samo co na kolosie 2021.'], ['10.1', 1, 'Prawie to samo co na kolosie 2021.'], ['11.1', 2, 'Kolos 2021, to samo było na labach.'], ['11.5', 2, 'Kolos 23/24, 20 punktów.'], ['11.4', 2, 'Kolos 21/22. Moduł w module.'], ['11.3', 1, 'Kolos 2021. Sklejanie pochodnych.'], ['12.1', 2, 'Kolos 2021. Trzy delty.'], ['12b.1', 1, 'Ten sam typ co 21/22, zad. 5.1.'], ['13.3', 2, 'Trenuje dokładnie to, co było w 23/24 za 15 punktów.'], ['14.1', 1, 'Kolos 2021. Trudniejszy lewy brzeg.'], ['15.1', 2, 'Kolos 23/24, 25 punktów razem z Galerkinem.'], ['15.2', 2, 'Kolos 2021. Trudny warunek na brzegu.'], ['16.4', 2, 'Kolos 23/24, druga część za 25 punktów.'], ['16.2', 1, 'Najprostsza macierz, która nie jest symetryczna.']];
const ids = {};
S.forEach(c => { ids[c.id] = { id: c.id, q: c.ex.q, ans: c.ex.ans, src: c.ex.src, ch: c, ex: 1, steps: c.ex.steps }; c.tasks.forEach(t => { t.ch = c; ids[t.id] = t; }); });
const all = S.flatMap(c => c.tasks), anchor = id => (ids[id].ex ? 's' + id : 'z' + id).replace('.', '-');
const mathOf = m => tex(m.includes('$$') ? m : '$$' + m + '$$'), result = t => t.ans ? tex(t.ans) : mathOf(t.steps[t.steps.length - 1][1]);
const short = c => c.name.split(':')[0], label = id => short(S.find(c => c.id === id));
const ref = id => '<a href="#' + anchor(id) + '" data-peek="' + id + '">' + id + '</a>';
const block = (id, num, title, sub, body, open = true) => '<details class="block ' + grp(num) + '" id="' + id + '" ' + (open ? 'open' : '') + '><summary>' + (num ? '<span class="num">' + num + '</span>' : '') + '<div><h2>' + title + '</h2>' + (sub ? '<small class="sub">' + sub + '</small>' : '') + '</div>' + (num ? '<span class="secp" data-sec="' + num + '"></span>' : '') + '</summary><div class="in">' + body + '</div></details>';

/* ---- kroki: read = czytam przykład, self = robię sam i porównuję ---- */
const player = (id, mode) => '<div class="player" data-p="' + id + '" data-mode="' + mode + '" data-n="0" data-half="0"></div>';
function drawPlayer(el) {
  const t = ids[el.dataset.p], self = el.dataset.mode === 'self', L = t.steps.length, n = +el.dataset.n, half = el.dataset.half === '1', end = n >= L, bad = st.err[t.id];
  const li = (s, i, open) => '<li class="' + (bad === i + 1 ? 'bad' : '') + '"><b class="t">' + s[0] + '</b>' + (open ? '<div class="m">' + mathOf(s[1]) + '</div><p class="w">' + s[2] + '</p>' + (bad === i + 1 ? '<p class="fix"><b>Tu się rozjechało.</b> Wszystko wyżej masz dobrze, więc popraw tylko od tego miejsca.</p>' : '') : '<p class="todo">Zrób to na kartce, potem porównaj.</p>') + '</li>';
  const shown = self ? n + (half ? 1 : 0) : n; let h = '<ol class="steps">' + t.steps.slice(0, shown).map((s, i) => li(s, i, true)).join('') + (self && !half && !end ? li(t.steps[n], n, false) : '') + '</ol>';
  if (end) h += '<div class="result"><b>Wynik:</b> ' + result(t) + '</div>' + (self ? '<p class="sum">' + (bad ? 'Błąd był w kroku ' + bad + ' (' + t.steps[bad - 1][0] + '). Zadanie czeka w powtórce.' : 'Koniec. Wszystkie kroki masz za sobą.') + '</p>' : '');
  h += '<div class="btns">' + (end ? '' : self ? (half ? '<button class="yes" data-s="yes">Mam tak samo</button><button class="nope" data-s="no">Mam inaczej</button>' : '<button class="main" data-s="show">Pokaż, co ma wyjść</button>') : '<button class="main" data-s="next">Następny krok</button>') +
    (shown > (self ? 0 : 1) ? '<button data-s="back">Wstecz</button>' : '') + (end ? '' : '<button data-s="all">Całe rozwiązanie</button>') + (self ? (shown ? '<button data-s="reset">Od nowa</button>' : '') : '<button data-s="self">Zasłoń, robię sam</button>') + (self && t.ex ? '<button data-s="read">Wróć do czytania</button>' : '') + '<span class="src">krok ' + Math.min(L, self && !end ? n + 1 : n) + ' z ' + L + '</span></div>';
  el.innerHTML = h;
}
function stepAct(el, a) {
  const t = ids[el.dataset.p], L = t.steps.length; let n = +el.dataset.n, h = +el.dataset.half;
  if (a === 'next') n++; if (a === 'show') h = 1; if (a === 'yes') { if (st.err[t.id] === n + 1) delete st.err[t.id]; n++; h = 0; }
  if (a === 'no') { st.err[t.id] = n + 1; if (!t.ex) st.star[t.id] = 1; n++; h = 0; }
  if (a === 'back') { if (h) h = 0; else { n--; h = 0; } } if (a === 'all') { n = L; h = 0; } if (a === 'reset') { n = 0; h = 0; delete st.err[t.id]; }
  if (a === 'self') { el.dataset.mode = 'self'; n = 0; h = 0; } if (a === 'read') { el.dataset.mode = 'read'; n = 1; h = 0; }
  el.dataset.n = Math.max(el.dataset.mode === 'read' ? 1 : 0, n); el.dataset.half = h; save(); drawPlayer(el); if ('yes no reset'.includes(a)) paint();
}

/* ---- sprawdzanie wpisanego wyniku ---- */
const inp = (cls, ph, lab) => '<input class="' + cls + '" placeholder="' + ph + '" aria-label="' + lab + '" autocomplete="off" spellcheck="false">';
function checker(t) {
  let h = '';
  if (t.par) h = '<label>x = ' + inp('ck1', 'wzór z p i C', 'x od p') + '</label><label>y = ' + inp('ck2', 'może być z x i p', 'y od p') + '</label>';
  else if (t.sol) h = '<label class="wide">' + inp('ck1', { '9': 'np. y = C1*e^x + C2*e^(-x) + x', '10': 'np. y = C1*x + C2/x + ln(x)' }[t.ch.id] || 'np. y = x*ln(x) + C*x albo x^2 + y^2 = C', 'Twój wynik') + '</label>';
  else if (t.tn) h = t.tn.split(' ; ').map((p, i) => '<div class="tn" data-i="' + i + '"><span>' + kt(p.slice(0, p.lastIndexOf('=')), false) + '</span><button data-tn="T" aria-pressed="false">TAK</button><button data-tn="N" aria-pressed="false">NIE</button></div>').join('');
  else if (t.num) h = t.num.split(' ; ').map(p => '<label>' + p.slice(0, p.lastIndexOf('=')).trim() + ' ' + inp('nm', '?', p) + '</label>').join('');
  else if (t.mat) { const [m, b] = t.mat.split(' | '), B = b.split(','); h = '<div class="mat">' + m.split(' ; ').map((r, i) => '<div>' + r.split(',').map((_, j) => inp('nm', '?', 'wiersz ' + (i + 1) + ', kolumna ' + (j + 1))).join('') + '<i>=</i>' + inp('nm', '?', 'prawa strona, wiersz ' + (i + 1)) + '</div>').join('') + '</div>'; }
  else return '';
  return '<div class="check"><p class="lab">Sprawdź swój wynik</p><div class="flds">' + h + (t.tn ? '' : '<button class="main" data-act="check">Sprawdź</button>') + '</div>' + (t.sol || t.par ? '<div class="prev" aria-live="off"></div><p class="hintw">Pisz np. <code>x^2</code>, <code>sqrt(x)</code>, <code>e^(2x)</code>, <code>ln|x|</code>, <code>arctg(x)</code>. Mnożenie: <code>*</code> albo spacja.</p>' : t.tn ? '' : '<p class="hintw">Ułamki wpisuj normalnie, np. <code>-13/6</code>.</p>') + '<p class="verdict" aria-live="polite"></p></div>';
}
const say = (box, r) => { const v = $('.verdict', box); v.className = 'verdict ' + (r.ok === true ? 'good' : r.ok === false ? 'wrong' : 'meh'); v.textContent = r.m; };
function runCheck(card, t) {
  const box = $('.check', card);
  if (t.sol || t.par) { const a = $('.ck1', box).value, b = t.par && $('.ck2', box).value; if (!a.trim() || (t.par && !b.trim())) return say(box, { ok: null, m: 'Najpierw wpisz wynik.' }); const r = LICZ.check(t, a, b); say(box, r); return r.ok; }
  const want = t.num ? t.num.split(' ; ').map(p => p.slice(p.lastIndexOf('=') + 1)) : (() => { const [m, b] = t.mat.split(' | '), B = b.split(','); return m.split(' ; ').flatMap((r, i) => [...r.split(','), B[i]]); })();
  let good = 0, empty = 0; $$('.nm', box).forEach((f, i) => { f.className = 'nm'; if (!f.value.trim()) { empty++; return; } let v; try { v = LICZ.number(f.value); } catch (e) { f.classList.add('wrong'); return; } const w = LICZ.number(want[i]), k = Math.abs(v - w) <= .006 * Math.max(1, Math.abs(w)); f.classList.add(k ? 'good' : 'wrong'); good += k; });
  const full = good === want.length; say(box, { ok: full ? true : empty === want.length ? null : good + empty === want.length ? null : false, m: full ? 'Wszystko się zgadza.' : empty === want.length ? 'Najpierw wpisz liczby.' : good + ' z ' + want.length + ' dobrze.' + (good + empty < want.length ? ' Czerwone popraw.' : ' Uzupełnij resztę.') }); return full;
}

/* ---- karty ---- */
const task = t => '<article class="task" id="' + anchor(t.id) + '" data-id="' + t.id + '"><header><span class="tid">' + t.id + '</span>' + (t.hot ? '<span title="Było na kolosie albo jest bardzo podobne">🔥</span>' : '') + '<span class="src">' + t.src + '</span></header><div class="q">' + tex(t.q) + '</div><div class="btns"><button class="main" data-act="steps" aria-expanded="false">Rób krok po kroku</button><button data-act="check-open" aria-expanded="false" ' + (t.sol || t.par || t.num || t.mat || t.tn ? '' : 'hidden') + '>Sprawdź mój wynik</button><button data-act="hint" aria-expanded="false">Podpowiedź</button><button data-act="ans" aria-expanded="false">Pokaż wynik</button><button data-act="done" aria-pressed="false">Zrobione</button><button class="star" data-act="star" aria-pressed="false"></button></div><div class="slot hint" hidden></div><div class="slot chk" hidden></div><div class="slot ans" hidden></div><div class="slot kartka" hidden></div></article>';
const chapter = c => block('s' + c.id, c.id, c.name, c.freq, '<div class="duo"><div class="lead"><div class="see"><p class="lab">Po czym poznasz</p><p>' + tex(c.see) + '</p></div><div class="life"><p class="lab">Z życia</p><p>' + LIFE[c.id] + '</p></div></div>' + FIGS.html(c.id) + '</div><div class="recipe"><p class="lab">Schemat</p><ol>' + c.recipe.map(r => '<li>' + tex(r) + '</li>').join('') + '</ol></div>' + (c.extra ? '<div class="tabw">' + tex(c.extra) + '</div>' : '') +
  '<div class="ex kartka" data-ex="' + c.id + '"><p class="hand">Przykład, krok po kroku</p><p class="src">' + c.ex.src + '</p><div class="q">' + tex(c.ex.q) + '</div>' + player(c.id, 'read') + '</div><div class="trap"><p class="lab">Tu się wszyscy wykładają</p><p>' + tex(c.trap) + '</p></div><div class="tasks"><p class="hand">Teraz Ty. Kartka i długopis!</p>' + c.tasks.map(task).join('') + '</div>');
const planHref = k => '#' + (/^\d/.test(k) ? 's' + k : k);
$('#mapa').innerHTML = GR.map(g => '<section class="' + g[0] + '"><h3>' + g[1] + '</h3>' + g[2].split(' ').map(i => { const c = S.find(s => s.id === i); return '<a href="#s' + i + '"><span>' + i + '</span><b>' + short(c) + '</b>' + (c.hot ? '<i title="Pada najczęściej">🔥</i>' : '') + '</a>'; }).join('') + '</section>').join('');
$('#nav').innerHTML = '<a href="#plan">Plan</a><a href="#typ">Rozpoznaj</a><a href="#powtorka">⭐ Powtórka</a><a href="#sciaga">Ściąga</a><a href="#kalkulator">🧮 Sprawdzarka</a>' + S.map(c => '<a href="#s' + c.id + '" class="n ' + grp(c.id) + ' ' + (c.hot ? 'hot' : '') + '" title="' + c.name + '">' + c.id + '</a>').join('') + '<a href="#trening">Trening</a><a href="#kolosy"><b>Kolosy</b></a><span class="bar"><i></i></span><span class="pct"></span>';
$('#main').innerHTML =
block('plan', '', 'Plan: 4 bloki', 'Mało czasu? Zrób tylko pozycje z 🔥', '<p>Przeczytaj przykład, <b>zasłoń go i zrób sam</b>, a potem bierz zadania. W każdym zadaniu kliknij „Rób krok po kroku”: robisz krok na kartce, odsłaniasz, co miało wyjść, i od razu wiesz, czy idziesz dobrze.</p><ol class="plan">' + PLAN.map((p, i) => '<li><label><input type="checkbox" data-plan="' + i + '"><b>' + p[0] + '</b><span class="muted">' + p[1] + '</span><span class="p-t">' + p[2] + '</span><a href="' + planHref(p[3]) + '">idź</a></label></li>').join('') + '</ol>') +
block('typ', '', 'Rozpoznaj zadanie w 10 sekund', 'Patrzysz na zadanie, szukasz wiersza, idziesz do schematu', '<input type="search" id="szukaj" placeholder="Szukaj, np. Galerkin, ułamek, moduł" aria-label="Szukaj typu zadania"><div class="tabw"><table class="tab"><thead><tr><th>W treści widzisz</th><th>Robisz</th><th>Schemat</th></tr></thead><tbody id="typy">' + TYPES.map(t => '<tr data-s="' + (t[0] + ' ' + t[1] + ' ' + S.find(c => c.id === t[2]).name).toLowerCase().replace(/"/g, '') + '"><td>' + tex(t[0]) + '</td><td>' + t[1] + '</td><td><a href="#s' + t[2] + '">' + t[2] + '</a></td></tr>').join('') + '</tbody></table></div><p id="brak" class="muted" hidden>Nic nie pasuje. Spróbuj krótszego słowa.</p>') +
block('powtorka', '', 'Powtórka', 'Twoje błędy, Twoje gwiazdki i zadania, które warto zrobić drugi raz', '<div id="bledy"></div><div id="gwiazdki"></div><div><p class="lab">Zrób na pewno i warto zrobić</p><p class="muted">Najedź na numer, żeby zobaczyć treść.</p><ul class="rev">' + REV.map(r => '<li data-r="' + r[0] + '">' + ref(r[0]) + '<span class="lv' + r[1] + '">' + (r[1] > 1 ? '🔥 na pewno' : '⭐ warto') + '</span><span>' + r[2] + '</span></li>').join('') + '</ul></div>') +
block('sciaga', '', 'Ściąga', 'Prawa strona jest zasłonięta. Zgadnij, potem kliknij wiersz', '<div class="btns"><button id="odslon" aria-pressed="false">Odsłoń wszystko</button></div><div class="cheat">' + CHEAT.map(g => '<div><p class="lab">' + g[0] + '</p><table class="tab"><tbody>' + g[1].map(r => '<tr tabindex="0"><td>' + tex(r[0]) + '</td><td><span class="r">' + tex(r[1]) + '</span></td></tr>').join('') + '</tbody></table></div>').join('') + '</div>', false) +
block('kalkulator', '', 'Sprawdzarka', 'Do sprawdzania pojedynczej linijki, gdy masz inną postać niż w kroku', '<div class="tools"><div class="tool" data-tool="int"><p class="lab">Czy dobrze policzyłem całkę?</p><label>Pod całką ' + inp('a', 'np. x*e^x', 'Funkcja pod całką') + '</label><label>Mój wynik ' + inp('b', 'np. (x-1)*e^x', 'Wynik całki') + '</label><button class="main">Sprawdź</button><p class="verdict" aria-live="polite"></p></div><div class="tool" data-tool="same"><p class="lab">Czy to jest to samo?</p><label>Mam ' + inp('a', 'np. sin(2x)', 'Pierwszy zapis') + '</label><label>W kroku jest ' + inp('b', 'np. 2sin(x)cos(x)', 'Drugi zapis') + '</label><button class="main">Porównaj</button><p class="verdict" aria-live="polite"></p></div></div><p class="muted">Możesz używać liter x, y, u, z, t, p i C.</p>') +
'<div class="filter" role="group" aria-label="Które zadania pokazać"><b>Zadania:</b><button data-f="all" aria-pressed="true">wszystkie</button><button data-f="hot" aria-pressed="false">🔥 jak na kolosie</button><button data-f="todo" aria-pressed="false">niezrobione</button><button data-f="star" aria-pressed="false">do powtórki</button></div>' +
S.map(chapter).join('') +
block('trening', '', 'Trening: jaki to typ?', 'Nic nie licz. Tylko powiedz, którym schematem', '<div class="btns"><button id="losuj">Losuj nowe 12</button><span id="wynik" class="muted"></span></div><div id="quiz"></div>') +
block('kolosy', '', 'Prawdziwe kolosy', 'Włącz zegar, licz na kartce, dopiero potem sprawdzaj', '<p>Trzy zestawy Łosia mają prawie ten sam układ: Bernoulli, drugie równanie, przestrzenie, sformułowanie słabe z Galerkinem i pochodna w 2D. Od nich zacznij.</p><p class="muted">Czas 90 minut jest umowny, na kartkach go nie podano. Oceń się przy każdym zadaniu, a na dole zestawu zobaczysz wynik.</p><div class="btns"><span class="timer" id="zegar">90:00</span><button id="start">Start</button><button id="stop">Od nowa</button></div>' + EXAMS.map(e => '<article class="exam" data-e="' + e.id + '"><h3>' + e.name + ', ' + e.who + (e.best ? ' 🔥' : '') + '</h3><ol>' + e.items.map(([id, p, q], n) => { const t = ids[id]; return '<li data-k="' + e.id + '-' + n + '" data-id="' + id + '"><p class="src">' + (p || 'zadanie') + '</p><div class="q">' + tex(q || t.q) + '</div><div class="btns"><button data-act="eans" aria-expanded="false">Pokaż wynik</button><button data-act="esteps" aria-expanded="false">Krok po kroku</button><span class="gr" role="group" aria-label="Oceń się"><button data-g="1">Zrobione</button><button data-g="0.5">Częściowo</button><button data-g="0">Nie wyszło</button></span></div><div class="slot ans" hidden></div><div class="slot kartka" hidden></div></li>'; }).join('') + '</ol><p class="score"></p></article>').join(''));
document.body.insertAdjacentHTML('beforeend', '<div id="peek" hidden></div>');

function paint() {
  const d = all.filter(t => st.done[t.id]).length, pl = PLAN.filter((_, i) => st.plan[i]).length, pct = Math.round(100 * (d + pl) / (all.length + PLAN.length));
  $('.bar i').style.width = pct + '%'; $('.pct').textContent = pct + '%';
  $$('.task').forEach(el => { const id = el.dataset.id, a = $('[data-act=done]', el), s = $('.star', el); el.classList.toggle('done', !!st.done[id]); el.classList.toggle('haserr', !!st.err[id]); a.setAttribute('aria-pressed', !!st.done[id]); a.textContent = st.done[id] ? '✓ Zrobione' : 'Zrobione'; s.setAttribute('aria-pressed', !!st.star[id]); s.textContent = st.star[id] ? '★ W powtórce' : '☆ Do powtórki'; });
  $$('.secp').forEach(el => { const c = S.find(s => s.id === el.dataset.sec); el.textContent = c.tasks.filter(t => st.done[t.id]).length + ' z ' + c.tasks.length; });
  $$('[data-plan]').forEach(i => { i.checked = !!st.plan[i.dataset.plan]; i.closest('li').classList.toggle('done', i.checked); });
  $$('.rev li').forEach(l => l.classList.toggle('done', !!st.done[l.dataset.r]));
  const er = Object.keys(st.err).filter(i => ids[i]), stars = all.filter(t => st.star[t.id]);
  $('#bledy').innerHTML = '<p class="lab">Gdzie robisz błędy</p>' + (er.length ? '<ul class="rev">' + er.map(i => '<li>' + ref(i) + '<span class="lv2">krok ' + st.err[i] + '</span><span>' + ids[i].steps[st.err[i] - 1][0] + '</span></li>').join('') + '</ul>' : '<p class="muted">Na razie nic. Gdy klikniesz „Mam inaczej”, zapiszę tu zadanie i krok, w którym się rozjechało.</p>');
  $('#gwiazdki').innerHTML = '<p class="lab">Twoje gwiazdki</p>' + (stars.length ? '<ul class="rev">' + stars.map(t => '<li>' + ref(t.id) + '<span></span><span>' + tex(t.q) + '</span></li>').join('') + '</ul>' : '<p class="muted">Pusto. Kliknij „Do powtórki” przy zadaniu, do którego chcesz wrócić.</p>');
  EXAMS.forEach(e => { const g = e.items.map((_, n) => st.grade[e.id + '-' + n]).filter(v => v !== undefined), art = $('[data-e=' + e.id + ']'); $('.score', art).textContent = g.length ? 'Ocenione: ' + g.length + ' z ' + e.items.length + '. Twój wynik: ' + Math.round(100 * g.reduce((a, b) => a + +b, 0) / g.length) + '%.' : ''; $$('li', art).forEach(l => $$('[data-g]', l).forEach(b => b.setAttribute('aria-pressed', String(st.grade[l.dataset.k]) === b.dataset.g))); });
  $('#dock').innerHTML = '<span>✓ ' + d + ' z ' + all.length + '</span><button data-dock="done">Zwiń zrobione</button><button data-dock="close">Zwiń</button><button data-dock="open">Rozwiń</button>';
  filter();
}
let mode = 'all';
function filter() { $$('.task').forEach(el => { const t = ids[el.dataset.id]; el.hidden = !(mode === 'all' || (mode === 'hot' && t.hot) || (mode === 'todo' && !st.done[t.id]) || (mode === 'star' && (st.star[t.id] || st.err[t.id]))) && !el.contains(document.activeElement); }); $$('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === mode)); }
const slot = (b, box, make) => { if (!box.innerHTML) { box.innerHTML = make(); $$('.player', box).forEach(drawPlayer); } box.hidden = !box.hidden; b.setAttribute('aria-expanded', !box.hidden); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'), a = e.target.closest('a[href^="#"]'), row = e.target.closest('.cheat tr'); if (row) row.classList.toggle('on'); if (a) { hidePeek(); openTo(a.getAttribute('href').slice(1)); } if (!b) return;
  if (b.dataset.s) return stepAct(b.closest('.player'), b.dataset.s);
  if (b.dataset.f) { mode = b.dataset.f; b.blur(); return filter(); }
  if (b.dataset.dock) return $$('.block').forEach(x => { if (b.dataset.dock !== 'done') x.open = b.dataset.dock === 'open'; else { const s = $('.secp', x), c = s && S.find(q => q.id === s.dataset.sec); if (c && c.tasks.every(t => st.done[t.id])) x.open = false; $$('.task.done .slot', x).forEach(q => { q.hidden = true; }); $$('.task.done [aria-expanded]', x).forEach(q => q.setAttribute('aria-expanded', false)); } });
  const act = b.dataset.act, card = b.closest('.task'), t = card && ids[card.dataset.id], ei = b.closest('.exam li'), tool = b.closest('.tool');
  if (act === 'steps') slot(b, $('.slot.kartka', card), () => player(t.id, 'self')); if (act === 'hint') slot(b, $('.slot.hint', card), () => tex(t.hint)); if (act === 'ans') slot(b, $('.slot.ans', card), () => result(t));
  if (act === 'check-open') { slot(b, $('.slot.chk', card), () => checker(t)); const f = $('.slot.chk:not([hidden]) input', card); if (f) f.focus(); } if (act === 'check') runCheck(card, t);
  if (b.dataset.tn) { const box = b.closest('.check'), r = b.closest('.tn'), P = t.tn.split(' ; '); $$('button', r).forEach(x => { x.className = ''; x.setAttribute('aria-pressed', x === b); }); const w = p => p.slice(p.lastIndexOf('=') + 1).trim(), k = w(P[r.dataset.i]) === b.dataset.tn; b.className = k ? 'good' : 'wrong'; const g = $$('.tn button.good', box).length; say(box, { ok: g === P.length ? true : k ? null : false, m: g === P.length ? 'Wszystko dobrze. Umiesz podać powód przy każdym?' : k ? 'Dobrze. Powód zobaczysz w krokach.' : 'Nie. Zajrzyj w kroki, tam jest powód.' }); }
  if (act === 'done' || act === 'star') { st[act][t.id] ? delete st[act][t.id] : st[act][t.id] = 1; save(); paint(); }
  if (act === 'eans') slot(b, $('.slot.ans', ei), () => result(ids[ei.dataset.id])); if (act === 'esteps') slot(b, $('.slot.kartka', ei), () => player(ei.dataset.id, 'self')); if (b.dataset.g) { st.grade[ei.dataset.k] = +b.dataset.g; save(); paint(); }
  if (tool) { const [x, y] = [$('.a', tool).value, $('.b', tool).value]; say(tool, !x.trim() || !y.trim() ? { ok: null, m: 'Wypełnij oba pola.' } : tool.dataset.tool === 'int' ? LICZ.integral(x, y) : LICZ.same(x, y)); }
  if (b.dataset.pick) pick(b);
});
document.addEventListener('input', e => { const f = e.target; if (!f.matches('.ck1,.ck2')) return; const box = f.closest('.check'), show = (v, l) => { if (!v.trim()) return ''; try { return kt(l + LICZ.tex(LICZ.parse(v)), false); } catch (x) { return '<span class="muted">' + x.message + '</span>'; } }, two = $('.ck2', box); $('.verdict', box).textContent = ''; const a = show($('.ck1', box).value, two ? 'x=' : ''), b = two ? show(two.value, 'y=') : ''; $('.prev', box).innerHTML = a || b ? '<span class="muted">Rozumiem to tak:</span> ' + a + (b ? ' &nbsp; ' + b : '') : ''; });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.check input')) { const c = e.target.closest('.task'); runCheck(c, ids[c.dataset.id]); } if (e.key === 'Enter' && e.target.matches('.tool input')) $('button', e.target.closest('.tool')).click(); if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.cheat tr')) { e.preventDefault(); e.target.classList.toggle('on'); } if (e.key === 'Escape') hidePeek(); });
document.addEventListener('change', e => { if (e.target.dataset.plan) { st.plan[e.target.dataset.plan] = e.target.checked; save(); paint(); } });
/* podgląd zadania po najechaniu na numer */
const pk = $('#peek'), hidePeek = () => { pk.hidden = true; };
const peek = a => { const t = ids[a.dataset.peek], r = a.getBoundingClientRect(); pk.innerHTML = '<b>' + t.id + '</b> <span class="src">' + t.src + '</span><div>' + tex(t.q) + '</div>'; pk.hidden = false; pk.style.left = Math.max(8, Math.min(r.left, innerWidth - pk.offsetWidth - 12)) + 'px'; pk.style.top = (r.bottom + pk.offsetHeight + 12 > innerHeight ? r.top - pk.offsetHeight - 8 : r.bottom + 8) + 'px'; };
['mouseover', 'focusin'].forEach(n => document.addEventListener(n, e => { const a = e.target.closest && e.target.closest('[data-peek]'); if (a) peek(a); else if (!pk.hidden) hidePeek(); })); document.addEventListener('scroll', hidePeek, { passive: true });
function openTo(id) { const el = document.getElementById(id), d = el && el.closest('details'); if (d) d.open = true; if (el && el.hidden) { mode = 'all'; filter(); } }
$('#szukaj').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); let n = 0; $$('#typy tr').forEach(r => { r.hidden = !r.dataset.s.includes(q); n += !r.hidden; }); $('#brak').hidden = n > 0; });
$('#odslon').onclick = e => { const on = $('.cheat').classList.toggle('show'); e.target.setAttribute('aria-pressed', on); e.target.textContent = on ? 'Zasłoń' : 'Odsłoń wszystko'; };
let good = 0, tried = 0;
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kinds = [...new Set(QUIZ.map(q => q[1]))].sort((a, b) => parseInt(a) - parseInt(b) || a.localeCompare(b));
const score = () => $('#wynik').textContent = `${good} z ${tried} dobrze`;
function quiz() { good = tried = 0; score(); $('#quiz').innerHTML = mix(QUIZ).slice(0, 12).map(q => `<div class="qz" data-ok="${q[1]}"><div class="q">${tex(q[0])}</div><div class="opts">${kinds.map(k => `<button data-pick="${k}">${label(k)}</button>`).join('')}</div><p class="msg" aria-live="polite"></p></div>`).join(''); }
function pick(b) { const z = b.closest('.qz'), ok = z.dataset.ok; if (z.dataset.end) return; z.dataset.end = 1; tried++; const hit = b.dataset.pick === ok; good += hit; b.classList.add(hit ? 'ok' : 'no'); $(`[data-pick="${ok}"]`, z).classList.add('ok'); $('.msg', z).innerHTML = `${hit ? 'Dobrze.' : 'Nie.'} To <a href="#s${ok}">${label(ok)}</a>.`; score(); }
$('#losuj').onclick = quiz;
let left = 5400, end = 0, iv = 0;
const show = () => $('#zegar').textContent = left > 0 ? `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}` : 'Koniec czasu';
const halt = () => { clearInterval(iv); iv = 0; $('#start').textContent = 'Start'; };
$('#start').onclick = () => { if (iv) return halt(); if (left <= 0) left = 5400; end = Date.now() + left * 1000; $('#start').textContent = 'Pauza'; iv = setInterval(() => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); show(); if (!left) halt(); }, 500); };
$('#stop').onclick = () => { halt(); left = 5400; show(); };
FIGS.init(); HERO($('#pole')); $$('.player').forEach(p => { p.dataset.n = 1; drawPlayer(p); }); quiz(); paint();
if (location.hash) { const id = decodeURIComponent(location.hash.slice(1)); openTo(id); const el = document.getElementById(id); if (el) el.scrollIntoView(); }
})();
