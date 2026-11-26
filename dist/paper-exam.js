(() => {
'use strict';
const M=String.raw, E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const task=(id,topic,q,stages)=>({id,topic,q,stages});
const papers=[
 {id:'a',name:'Arkusz A',sub:'Równania I rzędu i analiza słaba',tasks:[
 task('a1','Bernoulli',M`Na osi rzeczywistej rozwiąż zagadnienie $y'+2y=y^2$, $y(0)=1$. Uzasadnij wybór rozwiązania.`,[
 M`Rozpoznaj równanie Bernoulliego. Przy $y\ne0$ podstaw $v=1/y$. Osobne rozwiązanie $y=0$ nie spełnia warunku początkowego.`,
 M`Po podzieleniu przez $y^2$ otrzymujesz $v'-2v=-1$, więc $v=\tfrac12+Ce^{2x}$.`,
 M`Z $v(0)=1$ wynika $C=\tfrac12$. Zatem $y=\frac{2}{1+e^{2x}}$; mianownik jest dodatni dla każdego $x$.`]),
 task('a2','Lagrange',M`Wyznacz rozwiązania równania $y=xp/2+p^2$, gdzie $p=y'$. Wynik możesz podać parametrycznie.`,[
 M`Różniczkuj: $p/2=(x/2+2p)p'$. Gdy $p$ jest stałe, $p=0$ daje prostą $y=0$.`,
 M`Na gałęzi niestałej z $p\ne0$ przyjmij $x=x(p)$. Wówczas $dx/dp-x/p=4$ i $(x/p)'=4/p$ (pochodna względem $p$).`,
 M`Otrzymujesz $x=p(C+4\ln|p|)$, $y=xp/2+p^2$. Bierz łuki, na których $dx/dp\ne0$, oraz osobną prostą.`]),
 task('a3','Przestrzenie funkcyjne',M`Dla $u(x)=|x|$ na $(-1,1)$ rozstrzygnij przynależność do $H^1(-1,1)$ i $H^2(-1,1)$. Podaj odpowiednie pochodne słabe lub dystrybucyjne.`,[
 M`Funkcja ciągła, kawałkami liniowa, ma pochodną słabą $u'=\operatorname{sgn}(x)$. Brak skoku samej funkcji w zerze.`,
 M`Zarówno $u$, jak i $u'$ są w $L^2(-1,1)$, zatem $u\in H^1(-1,1)$.`,
 M`Pochodna znaku ma w zerze masę $2\delta_0$. Nie jest funkcją z $L^2$, więc $u\notin H^2(-1,1)$.`]),
 task('a4','Galerkin',M`Rozwiąż w przestrzeni jednowymiarowej metodą Galerkina: $-u''=2$ na $(0,1)$, $u(0)=u(1)=0$. Użyj $\phi=x(1-x)$.`,[
 M`Postać słaba: znajdź $u\in H^1_0(0,1)$ takie, że $\int_0^1u'v'\,dx=\int_0^1 2v\,dx$ dla każdego $v\in H^1_0(0,1)$.`,
 M`Wstaw $u_h=c\phi$ i $v=\phi$. Oblicz $\int_0^1(1-2x)^2\,dx=1/3$ oraz $\int_0^1 2x(1-x)\,dx=1/3$.`,
 M`Stąd $c=1$ i $u_h=x(1-x)$. W tym przykładzie przybliżenie jest dokładne: $-u_h''=2$ i oba warunki brzegowe są spełnione.`]),
 task('a5','dystrybucyjne',M`Niech $f(x,y)$ będzie funkcją charakterystyczną pasa $0<x<1$ w $\mathbb R^2$. Wyznacz $\partial_x f$ w sensie dystrybucji. Opisz działanie wyniku na funkcję testową $\psi$.`,[
 M`Z definicji $\langle\partial_x f,\psi\rangle=-\int_{\mathbb R}\int_0^1\partial_x\psi(x,y)\,dx\,dy$.`,
 M`Całka wewnętrzna ze znakiem minus wynosi $\psi(0,y)-\psi(1,y)$. Znaki odpowiadają wzrostowi na lewej i spadkowi na prawej krawędzi.`,
 M`Działanie wynosi $\int_{\mathbb R}[\psi(0,y)-\psi(1,y)]\,dy$. Są to miary liniowe na dwóch prostych, nie dwie delty punktowe w płaszczyźnie.`])
 ]},
 {id:'b',name:'Arkusz B',sub:'Warunki brzegowe, dyskretyzacja i rekurencje',tasks:[
 task('b1','Eulera',M`Dla $x>0$ rozwiąż $x^2y''-3xy'+4y=0$, $y(1)=1$, $y'(1)=3$.`,[
 M`Równanie Eulera: dla $y=x^r$ otrzymujesz $r(r-1)-3r+4=(r-2)^2=0$.`,
 M`Pierwiastek podwójny daje bazę $x^2$, $x^2\ln x$. Z $y(1)=1$ wynika $C_1=1$.`,
 M`Dla $y=x^2(C_1+C_2\ln x)$ mamy $y'(1)=2C_1+C_2=3$, więc $y=x^2(1+\ln x)$.`]),
 task('b2','różnic skończonych',M`Dla $-u''=2$ na $(0,1)$, $u(0)=0$, $u'(1)=0$ zbuduj układ MRS na siatce $0,1/2,1$. Wewnątrz użyj różnicy centralnej, na prawym brzegu wstecznej pierwszego rzędu.`,[
 M`Niech $h=1/2$. Węzeł wewnętrzny daje $-U_0+2U_1-U_2=2h^2=1/2$; na lewym brzegu $U_0=0$.`,
 M`Warunek Neumanna: $(U_2-U_1)/h=0$, czyli $U_2=U_1$. Nie podstawiaj $U_2=0$.`,
 M`Po eliminacji $U_1=1/2$ i $U_2=1/2$. Sprawdź oba równania. Są to wartości przybliżone.`]),
 task('b3','Rekurencje drugiego',M`Wyznacz wzór jawny ciągu $a_{n+2}-4a_{n+1}+4a_n=0$, $a_0=1$, $a_1=6$.`,[
 M`Podstaw $a_n=r^n$. Wielomian charakterystyczny $r^2-4r+4$ ma dwukrotny pierwiastek $2$.`,
 M`Postać ogólna: $a_n=(A+Bn)2^n$. Warunek początkowy $a_0=1$ daje $A=1$.`,
 M`Z $2(1+B)=6$ dostajesz $B=2$. Zatem $a_n=(1+2n)2^n$, co dla $n=0,1$ daje odpowiednio $1,6$.`]),
 task('b4','Przestrzenie funkcyjne',M`Niech $u(x)=x^{1/3}$ na $(0,1)$. Czy $u\in L^2(0,1)$? Czy $u\in H^1(0,1)$? Uzasadnij obie odpowiedzi przez porównanie całek.`,[
 M`Kwadrat funkcji to $x^{2/3}$, całkowalny w zerze. Stąd $u\in L^2(0,1)$.`,
 M`W przedziale otwartym pochodna słaba zgadza się z klasyczną: $u'=x^{-2/3}/3$.`,
 M`Kwadrat pochodnej to $x^{-4/3}/9$. Całka od zera jest rozbieżna (wykładnik mniejszy niż $-1$), więc $u\notin H^1(0,1)$.`]),
 task('b5','dystrybucyjne',M`Na prostej niech $g(x)=0$ dla $x<0$ i $g(x)=1+x$ dla $x>0$. Wyznacz $g'$ w sensie dystrybucji i sprawdź znak składnika skupionego z definicji.`,[
 M`Pochodna klasyczna poza zerem wynosi $0$ po lewej i $1$ po prawej; zwykła część to funkcja Heaviside’a $H$.`,
 M`Dla funkcji testowej $\psi$ oblicz $-\int_0^\infty(1+x)\psi'(x)\,dx=\psi(0)+\int_0^\infty\psi(x)\,dx$.`,
 M`Otrzymujesz $g'=H+\delta_0$. Skok ma wysokość $1$ i znak dodatni. Wartość funkcji w samym zerze nie wpływa na wynik.`])
 ]}
];
const flat=papers.flatMap(p=>p.tasks), taskById=id=>flat.find(t=>t.id===id);
const storeKey='rurki-papier-v2',errorsKey='rurki-papier-bledy-v2';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let session=read(storeKey,null),errors=new Set((a=>Array.isArray(a)?a:[])(read(errorsKey,[]))),timer;
const sync=()=>{write(storeKey,session);write(errorsKey,[...errors])};
const node=()=>document.getElementById('content');
const render=html=>{clearInterval(timer);node().innerHTML='<div class="pe">'+html+'</div>';window.typeset?.(node())};
const lessonFor=term=>(window.lessons||[]).findIndex(l=>l.title.toLowerCase().includes(term.toLowerCase()));
const lessonLink=t=>{const i=lessonFor(t.topic);return i<0?'':`<a href="#lekcja/${i}">Powtórz: ${E(window.lessons[i].title)}</a>`};
window.paperExamProgress=()=>({reviewTasks:flat.filter(t=>t.stages.some((_,i)=>errors.has(t.id+'-'+i))).length,active:Boolean(session?.ids?.length),checking:Boolean(session?.closed)});
const latest=()=>session?.ids?.map(taskById).filter(Boolean)||[];
const first='<div class="pe-bread"><a href="#start">Pracownia</a> / Trening</div>';
const dur=t=>{const s=Math.max(0,Math.floor(t/1000));return [Math.floor(s/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')};
function start(ids,title,timed){
 session={ids,title,timed,started:Date.now(),closed:false,notes:{},grades:{}};sync();window.renderPaperExam();
}
function list(){
 const failed=flat.filter(t=>t.stages.some((_,i)=>errors.has(t.id+'-'+i)));
 render(first+'<h1>Kolokwium na papierze</h1><p class="pe-lead">Odłóż podpowiedzi. Zapisz tok obliczeń na kartce, a dopiero potem porównaj go z kluczem, etap po etapie.</p><div class="pe-sheet-list">'+papers.map((p,i)=>`<section class="pe-sheet"><div><p class="pe-kicker">Arkusz ${p.id.toUpperCase()} · 5 zadań otwartych</p><h2>${E(p.sub)}</h2><p>15 punktów za metodę, obliczenia i uzasadnienie.</p></div><button class="pe-act" data-sheet="${i}">Otwórz arkusz ${p.id.toUpperCase()}</button></section>`).join('')+'</div><label class="pe-timeopt"><input type="checkbox" id="pe-timed"> Włącz stoper (bez limitu czasu)</label><aside class="pe-retry"><h2>Powtórz błędy</h2>'+(failed.length?`<p>Zapisane zadania do przećwiczenia: ${failed.length}. Nowa próba nie kasuje błędów do czasu ponownej samooceny.</p><button class="pe-act" id="pe-retry">Ćwicz zapisane zadania</button>`:'<p>Po sprawdzeniu arkusza pojawią się tu zadania z etapami oznaczonymi do powtórki.</p>')+'</aside>');
 node().querySelectorAll('[data-sheet]').forEach(b=>b.onclick=()=>{const p=papers[+b.dataset.sheet];start(p.tasks.map(t=>t.id),p.name,node().querySelector('#pe-timed').checked)});
 const retry=node().querySelector('#pe-retry');if(retry)retry.onclick=()=>start(failed.map(t=>t.id),'Powtórka zapisanych błędów',node().querySelector('#pe-timed').checked);
}
function score(){
 const a=Object.values(session.grades);
 const total=latest().reduce((s,t)=>s+t.stages.length,0);
 return 'Zaliczone etapy: '+a.filter(v=>v===true).length+' / '+total+' · Oceniono: '+a.length+' / '+total;
}
window.renderPaperExam=()=>{
 const tasks=latest(); if(!tasks.length){session=null;list();return}
 const closed=session.closed;
 render(first+`<div class="pe-bar"><span class="pe-kicker">${closed?'Klucz i samoocena':'Praca samodzielna'}</span>${session.timed?`<span id="pe-clock" aria-label="Czas pracy"></span>`:''}</div><h1>${E(session.title)}</h1>
 <p class="pe-lead">${closed?'Porównaj swoje rachunki z każdym etapem klucza. Przyznaj sobie 1 punkt za poprawny etap lub oznacz go do powtórki.':'Rozwiąż zadania na papierze. Możesz też zapisać poniżej skrót rachunków. Klucz pozostaje ukryty do zakończenia próby.'}</p>
 ${closed?`<p id="pe-score" aria-live="polite">${score()}</p>`:'<p class="pe-muted">Próba zapisuje się w tej przeglądarce. Możesz wrócić do niej później.</p>'}
 ${tasks.map((t,i)=>`<section class="pe-problem"><div class="pe-bar"><span class="pe-kicker">Zadanie ${i+1}</span><span>3 pkt</span></div><p class="pe-question">${E(t.q)}</p>
 ${closed?(session.notes[t.id]?`<details class="pe-scratch"><summary>Twoje notatki</summary><p>${E(session.notes[t.id])}</p></details>`:'')+`<ol class="pe-key">${t.stages.map((s,j)=>{const key=t.id+'-'+j,g=session.grades[key];return `<li><p>${E(s)}</p><fieldset><legend>Ocena etapu ${j+1}</legend><label><input type="radio" name="pe-${key}" data-grade="${key}" value="yes" ${g===true?'checked':''}> Zaliczone · 1 pkt</label><label><input type="radio" name="pe-${key}" data-grade="${key}" value="no" ${g===false?'checked':''}> Do powtórki · 0 pkt</label></fieldset></li>`}).join('')}</ol><p>${lessonLink(t)}</p>`:`<label class="pe-notes">Twoje rachunki lub wynik (opcjonalnie)<textarea data-note="${t.id}" rows="2" maxlength="6000" placeholder="Zapisz pierwszy krok…">${E(session.notes[t.id])}</textarea></label>`}</section>`).join('')}
 ${closed?'<p class="pe-muted">Oceny zapisują się od razu. Nieocenione etapy nie zmieniają listy błędów.</p><button class="pe-act" id="pe-close">Wróć do wyboru arkusza</button>':'<button class="pe-act" id="pe-submit">Zakończ i odsłoń klucz</button><button class="pe-plain" id="pe-abandon">Porzuć tę próbę</button><div id="pe-confirm"></div>'}`);
 const clock=node().querySelector('#pe-clock');if(clock){const tick=()=>{if(!clock.isConnected){clearInterval(timer);return}clock.textContent='Czas: '+dur((session.finished||Date.now())-session.started)};tick();if(!closed)timer=setInterval(tick,1000)}
 node().querySelectorAll('[data-note]').forEach(n=>n.oninput=()=>{session.notes[n.dataset.note]=n.value;sync()});
 node().querySelectorAll('[data-grade]').forEach(n=>n.onchange=()=>{const k=n.dataset.grade,ok=n.value==='yes';session.grades[k]=ok;if(ok)errors.delete(k);else errors.add(k);sync();node().querySelector('#pe-score').textContent=score()});
 const h=id=>node().querySelector('#pe-'+id);
 if(closed){h('close').onclick=()=>{session=null;sync();list();node().scrollIntoView()};return}
 const confirm=(submit)=>{
 h('confirm').innerHTML='<div class="pe-confirm" role="group" aria-label="Potwierdzenie"><p>'+(submit?'Zakończyć pracę i pokazać rozwiązania? Nie będzie można potem zmienić notatek.':'Porzucić bieżącą próbę i jej notatki? Poprzednio zapisane błędy pozostaną.')+'</p><button id="pe-yes" class="pe-act">'+(submit?'Pokaż klucz':'Porzuć próbę')+'</button><button id="pe-no" class="pe-plain">Kontynuuj pracę</button></div>';
 h('no').focus();h('no').onclick=()=>{h('confirm').innerHTML='';h(submit?'submit':'abandon').focus()};h('yes').onclick=()=>{if(submit){session.closed=true;session.finished=Date.now()}else session=null;sync();window.renderPaperExam();node().scrollIntoView()};
 };h('submit').onclick=()=>confirm(true);h('abandon').onclick=()=>confirm(false);
};

const rec=(eq,feature,move,lesson)=>({eq,feature,move,lesson});
const pairs=[
 [rec(M`$y'+2y=x$`,'Prawa strona nie zależy od y; niewiadoma i jej pochodna występują liniowo.',M`Pomnóż obie strony przez czynnik całkujący $e^{2x}$.`,'liniowe I rzędu'),rec(M`$y'+2y=xy^2$`,M`Po prawej jest $y^2$, po lewej wyrażenie liniowe w $y$.`,M`Sprawdź $y=0$, a dla $y\ne0$ podstaw $v=1/y$.`,'Bernoulli')],
 [rec(M`$y=xp+p^2,\quad p=y'$`,M`Współczynnik przy $x$ to dokładnie $p$, nie inna funkcja $p$.`,M`Różniczkuj i rozłóż: $(x+2p)p'=0$. Rozpatrz obie gałęzie.`,'Lagrange'),rec(M`$y=2xp+p^2,\quad p=y'$`,M`Współczynnik przy $x$ to $2p$, więc po różniczkowaniu pozostaje wyraz z $p$.`,M`Wydziel stałe $p$; dla pozostałych przejdź do równania liniowego dla $x(p)$.`,'Lagrange')],
 [rec(M`$(2xy+1)\,dx+x^2\,dy=0$`,M`Dla $M=2xy+1$ i $N=x^2$ zachodzi $M_y=N_x=2x$.`,M`Szukaj potencjału: całkuj $M$ po $x$, dodając nieznaną funkcję $g(y)$.`,'zupełne'),rec(M`$(xy+1)\,dx+x^2\,dy=0,\quad x>0$`,M`$M_y=x\ne2x=N_x$, lecz po podzieleniu przez $x^2$ otrzymasz równanie liniowe.`,M`Zapisz $y'+y/x=-1/x^2$ i wyznacz czynnik całkujący $x$.`,'liniowe I rzędu')],
 [rec(M`$x^2y''-2xy'+2y=0,\quad x>0$`,M`Współczynniki przy pochodnych mają potęgi $x$ równe ich rzędom.`,M`Wstaw $y=x^r$ i zbierz współczynniki przy $x^r$.`,'równania Eulera'),rec(M`$y''-2y'+2y=0$`,'Wszystkie współczynniki są stałe; nie zależą od zmiennej niezależnej.',M`Wstaw $y=e^{rx}$ i rozwiąż $r^2-2r+2=0$.`,'II rzędu')],
 [rec(M`$a_{n+1}-2a_n=3$`,M`Występują tylko dwa kolejne indeksy i stałe wymuszenie $3$.`,M`Znajdź stały ciąg szczególny: $s-2s=3$. Odejmij go od $a_n$.`,'Rekurencje pierwszego'),rec(M`$a_{n+2}-2a_{n+1}+a_n=0$`,'Występują trzy kolejne indeksy i nie ma wymuszenia.',M`Podstaw $a_n=r^n$; wielomian $(r-1)^2$ ma podwójny pierwiastek.`,'Rekurencje drugiego')],
 [rec(M`$u(x)=|x|,\quad x\in(-1,1)$: wyznacz $u'$`,'Funkcja jest ciągła w zerze mimo załamania wykresu.',M`Zróżniczkuj gałęzie. Pierwsza pochodna to $\operatorname{sgn}(x)$, bez delty.`,'dystrybucyjne'),rec(M`$u(x)=\operatorname{sgn}(x),\quad x\in(-1,1)$: wyznacz $u'$`,'Sama funkcja ma skok wysokości 2 w zerze.',M`Dodaj skok razy deltę do pochodnych gałęzi: $u'=2\delta_0$.`,'dystrybucyjne')]
];
const rk='rurki-rozpoznawanie-v2',loadRec=()=>read(rk,null);
let recognition=loadRec();
const fresh=()=>{recognition={pair:0,seen:[],choices:{},locked:false};write(rk,recognition)};
const saveR=()=>write(rk,recognition);
function sectionSelect(p,i,key,text){
 // The two cards receive identical choices; vary ordering without giving away A/B.
 const order=(recognition.pair+(key==='feature'?1:0))%2?[1,0]:[0,1],cur=recognition.choices[i+key];
 return `<fieldset><legend>${text}</legend>${order.map(j=>`<label><input type="radio" name="r-${i}-${key}" data-r="${i+key}" value="${j}" ${cur===j?'checked':''} ${recognition.locked?'disabled':''}><span>${E(p[j][key])}</span></label>`).join('')}</fieldset>`;
}
window.renderRecognition=()=>{
 if(!recognition||!Array.isArray(recognition.seen)||!recognition.choices||!Number.isInteger(recognition.pair)||recognition.pair<0||recognition.pair>pairs.length)fresh();
 const r=recognition,p=pairs[r.pair];
 if(!p){
 render(first+`<h1>Rozpoznawanie metod</h1><h2>Sesja zakończona</h2><p class="pe-lead">Bezbłędnie rozpoznane pary: ${r.seen.filter(Boolean).length} z ${pairs.length}.</p><button class="pe-act" id="pr-new">Zacznij od nowa</button>`);
 node().querySelector('#pr-new').onclick=()=>{fresh();window.renderRecognition()};return;
 }
 render(first+`<h1>Rozpoznawanie metod</h1><p class="pe-lead">Dwa podobne zapisy, dwa różne początki rozwiązania. Dla każdego przykładu wybierz cechę rozstrzygającą i pierwszy krok.</p><div class="pe-bar"><span class="pe-kicker">Para ${r.pair+1} z ${pairs.length}</span><span>Bez nazwy metody</span></div>
 <div class="pe-duo">${p.map((t,i)=>`<section class="pe-rec"><p class="pe-kicker">Przykład ${i?'B':'A'}</p><h2>${E(t.eq)}</h2>${sectionSelect(p,i,'feature','Co odróżnia ten przykład?')}${sectionSelect(p,i,'move','Jaki będzie pierwszy krok?')}
 ${r.locked?`<div class="pe-answer"><strong>${r.choices[i+'feature']===i&&r.choices[i+'move']===i?'Obie odpowiedzi poprawne.':'Właściwe rozpoznanie:'}</strong><p>${E(t.feature)} ${E(t.move)}</p>${lessonLink({topic:t.lesson})}</div>`:''}</section>`).join('')}</div>
 ${r.locked?`<button class="pe-act" id="pr-next">${r.pair+1===pairs.length?'Zobacz wynik sesji':'Następna para'}</button>`:'<button class="pe-act" id="pr-check">Sprawdź rozpoznanie</button><p id="pr-warning" role="status"></p>'}`);
 node().querySelectorAll('[data-r]').forEach(n=>n.onchange=()=>{r.choices[n.dataset.r]=+n.value;saveR()});
 if(r.locked){node().querySelector('#pr-next').onclick=()=>{r.pair++;r.choices={};r.locked=false;saveR();window.renderRecognition();node().scrollIntoView()};return}
 node().querySelector('#pr-check').onclick=()=>{
 const keys=['0feature','0move','1feature','1move'];if(keys.some(k=>![0,1].includes(r.choices[k]))){node().querySelector('#pr-warning').textContent='Wybierz cechę i pierwszy krok dla obu przykładów.';return}
 r.locked=true;r.seen[r.pair]=keys.every(k=>r.choices[k]===+k[0]);saveR();window.renderRecognition();node().querySelector('.pe-answer')?.scrollIntoView({block:'nearest'});
 };
};
})();
