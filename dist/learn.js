(() => {
  'use strict';
  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const el = () => document.getElementById('content');
  const currentLessons = () => Array.isArray(window.lessons) ? window.lessons : [];
  const top = (trail, title, intro='') => `<div class="wk-crumb"><a href="#start">Pracownia</a><span>/</span>${esc(trail)}</div><header class="wk-head"><h1>${esc(title)}</h1>${intro ? '<p>'+esc(intro)+'</p>' : ''}</header>`;
  const shell = html => {el().innerHTML='<div class="wk">'+html+'</div>';};
  const label = i => String.fromCharCode(65+i);
  const getSaved = key => {try {return JSON.parse(localStorage.getItem(key)||'null')} catch {return null}};
  const save = (key,data) => {try {localStorage.setItem(key,JSON.stringify(data))} catch {}};
  const lessonStore = {};
  const stateFor = (idx,lesson) => {
    const key = 'rurki-practice-v1:'+idx+':'+lesson.title;
    if (!lessonStore[key]) {
      const s=getSaved(key);
      lessonStore[key]=Array.isArray(s)?s.map((a,j)=>lesson.tasks[j]?.answer===a?a:null):[];
    }
    return [key,lessonStore[key]];
  };
  function lessonQuiz(idx,l,key,answers) {
    const box=el().querySelector('.wk-questions');
    const ready=l.tasks.length>0 && l.tasks.every((t,j)=>answers[j]===t.answer);
    const completed=window.done().includes(idx);
    box.innerHTML=l.tasks.map((t,j)=>{
      const passed=answers[j]===t.answer, answered=Number.isInteger(answers[j]);
      return `<section class="wk-q" data-q="${j}"><p class="wk-over">Ćwiczenie ${j+1} z ${l.tasks.length}</p><h3>${esc(t.q)}</h3>
      <div class="wk-options">${t.options.map((o,k)=>`<button type="button" class="wk-choice ${answers[j]===k?(passed?'wk-ok':'wk-bad'):''}" data-a="${k}" ${passed?'disabled':''}><b>${label(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>
      ${answered?`<p class="wk-feedback ${passed?'wk-success':''}" role="status"><strong>${passed?'Dobrze.':'Jeszcze nie.'}</strong> ${passed?esc(t.why):'Wróć do reguły lub przykładu i spróbuj jeszcze raz.'}</p>`:''}</section>`;
    }).join('')+`<div class="wk-end"><p>${completed?'Ta lekcja jest już oznaczona jako ukończona.':ready?'Wszystkie odpowiedzi są poprawne. Zapisz ukończenie lekcji.':'Aby ukończyć lekcję, rozwiąż wszystkie ćwiczenia.'}</p>${completed?(idx+1<currentLessons().length?`<a class="wk-primary" href="#lekcja/${idx+1}">Następna lekcja</a>`:'<a class="wk-primary" href="#trening">Przejdź do treningu</a>'):`<button type="button" class="wk-primary" data-complete ${ready?'':'disabled'}>Ukończ lekcję</button>`}</div>`;
    box.onclick=e=>{
      const a=e.target.closest('[data-a]');
      if(a){
        const j=Number(a.closest('[data-q]').dataset.q); answers[j]=Number(a.dataset.a); save(key,answers);
        lessonQuiz(idx,l,key,answers);
        const fb=box.querySelector(`[data-q="${j}"] .wk-feedback`); if(fb){fb.tabIndex=-1;fb.focus({preventScroll:true})}
      }else if(e.target.closest('[data-complete]') && ready){
        window.completeLesson(idx);
        if(el().querySelector('.wk-questions')) lessonQuiz(idx,l,key,answers);
      }
    };
  }
  window.renderLesson = raw => {
    const idx=Number(raw),l=currentLessons()[idx];
    if(!l){shell(top('Lekcje','Nie znaleziono lekcji')+'<a class="wk-primary" href="#start">Wróć do pracowni</a>');return}
    const [key,answers]=stateFor(idx,l);
    shell(top('Lekcja '+(idx+1),l.title,l.intro)+`<div class="wk-tags"><span>${esc(l.category)}</span><span>${esc(l.minutes)} min</span></div>
    <div class="wk-grid"><article><section class="wk-rule"><p class="wk-over">Metoda</p><h2>Co warto zapamiętać?</h2><p>${esc(l.rule)}</p></section>
    <section class="wk-example"><p class="wk-over">Przykład rozwiązany</p><h2>${esc(l.example)}</h2><details><summary>Rozwiązanie krok po kroku</summary><ol>${l.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol></details></section>
    <h2 class="wk-sub">Sprawdź się</h2><div class="wk-questions"></div></article>
    <aside class="wk-note"><p class="wk-over">Z czego się uczysz</p><h3>Materiały do lekcji</h3><p>${esc(l.source)}</p><a href="#materialy">Zobacz katalog materiałów</a></aside></div>`);
    lessonQuiz(idx,l,key,answers);
  };
  const shuffle = a => {const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
  let exam=null;
  const bank=()=>currentLessons().map((l,i)=>l.tasks.map(t=>({...t,topic:l.title,idx:i})));
  const size=()=>Math.min(6,bank().flat().length);
  const begin=()=>{const pools=shuffle(bank().map(p=>shuffle(p)).filter(p=>p.length)),qs=[];while(qs.length<size()){for(const p of pools){if(p.length && qs.length<size())qs.push(p.pop())}}exam={qs,choices:[],pos:0,submitted:false};window.renderExam()};
  window.renderExam=()=>{
    const n=size(),saved=getSaved('rurki-last-exam-v1');
    if(!exam){
      shell(top('Trening','Próbne kolokwium','Sprawdź samodzielnie, czy rozpoznajesz metodę i potrafisz zastosować ją w obliczeniach.')+`<section class="wk-examintro"><p class="wk-over">Trening przekrojowy</p><h2>${n} pytań z kursu</h2><p>Otrzymasz losowy zestaw bez limitu czasu. Możesz zmieniać odpowiedzi; wyjaśnienia i wynik zobaczysz dopiero po zakończeniu.</p><button class="wk-primary" data-begin ${!n?'disabled':''}>Rozpocznij trening</button></section>${saved&&Number.isInteger(saved.score)?'<p class="wk-history">Ostatni ukończony trening: <b>'+esc(saved.score)+' / '+esc(saved.total)+'</b></p>':''}`);
      el().querySelector('[data-begin]').onclick=begin;return;
    }
    const {qs,pos,choices,submitted}=exam;
    if(submitted){
      const score=qs.filter((t,j)=>choices[j]===t.answer).length;
      shell(top('Trening','Twój wynik',score+' z '+qs.length+' poprawnych odpowiedzi.')+`<button class="wk-primary" data-begin>Wylosuj nowy zestaw</button><h2 class="wk-sub">Omówienie odpowiedzi</h2>${qs.map((t,j)=>`<section class="wk-q"><p class="wk-over">${j+1} / ${qs.length} · ${choices[j]===t.answer?'Poprawnie':'Do powtórki'}</p><h3>${esc(t.q)}</h3><p>Twoja odpowiedź: <b>${esc(t.options[choices[j]])}</b></p>${choices[j]!==t.answer?'<p>Poprawna odpowiedź: <b>'+esc(t.options[t.answer])+'</b></p>':''}<p>${esc(t.why)}</p><a href="#lekcja/${t.idx}">Powtórz: ${esc(t.topic)}</a></section>`).join('')}`);
      el().querySelector('[data-begin]').onclick=begin;return;
    }
    const t=qs[pos],picked=Number.isInteger(choices[pos]);
    shell(top('Trening','Próbne kolokwium')+`<div class="wk-meter"><span style="width:${100*choices.filter(Number.isInteger).length/qs.length}%"></span></div><section class="wk-q"><p class="wk-over">Pytanie ${pos+1} z ${qs.length}</p><h2>${esc(t.q)}</h2><div class="wk-options">${t.options.map((o,k)=>`<button type="button" class="wk-choice ${choices[pos]===k?'wk-selected':''}" aria-pressed="${choices[pos]===k}" data-a="${k}"><b>${label(k)}</b><span>${esc(o)}</span></button>`).join('')}</div>
    <div class="wk-actions"><button class="wk-secondary" data-prev ${pos===0?'disabled':''}>Poprzednie</button><button class="wk-primary" data-next ${!picked?'disabled':''}>${pos+1===qs.length?'Sprawdź wynik':'Następne pytanie'}</button></div></section>`);
    el().querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{choices[pos]=Number(b.dataset.a);window.renderExam();el().querySelector(`[data-a="${choices[pos]}"]`).focus({preventScroll:true})});
    el().querySelector('[data-prev]').onclick=()=>{if(pos){exam.pos--;window.renderExam()}};
    el().querySelector('[data-next]').onclick=()=>{if(!picked)return;if(pos+1<qs.length)exam.pos++;else {exam.submitted=true;save('rurki-last-exam-v1',{score:qs.filter((q,j)=>choices[j]===q.answer).length,total:qs.length})}window.renderExam()};
  };
  const labs=[
    ['Równania o zmiennych rozdzielonych i podstawienia','separ|rozdziel|podstawie|jednorodn'],
    ['Równania liniowe pierwszego rzędu','liniowe.*(pierwszego|I rzędu|1. rzędu)|czynnik całkujący'],
    ['Równania Bernoulliego i równania zupełne','bernoull|zupełn'],
    ['Równania Lagrange’a i Clairauta','lagrange|clairaut'],
    ['Równania liniowe drugiego rzędu i równania Eulera','drugiego|II rzędu|eulera|charakterystyczn']
  ];
  const docs=[];
  labs.forEach(([topic,pattern],i)=>{
    const n=i+1;
    for(const [file,kind,description] of [
      ['lab'+n+'.pdf','Teoria','Wprowadzenie i metody rozwiązywania.'],
      ['lab'+n+'_zajecia'+(n===1?' (1)':'')+'.pdf','Zajęcia','Przykłady do przepracowania na zajęciach.'],
      ['lab'+n+'_zadania.pdf','Zadania','Zestaw do samodzielnego treningu.']
    ]) docs.push({file,kind,group:'Laboratoria',topic:'Laboratorium '+n+' · '+topic,description,pattern});
  });
  docs.push(
    {file:'lab6_zajecia.pdf',kind:'Zajęcia',group:'Laboratoria',topic:'Laboratorium 6 · Przestrzenie funkcyjne',description:'Ćwiczenia pomagające rozpoznać przynależność funkcji do przestrzeni.',pattern:'przestrze|sobolew'},
    {file:'przestrzenie_funkcyjne.pdf',kind:'Teoria',group:'Teoria i program',topic:'Przestrzenie funkcyjne',description:'Materiał teoretyczny uzupełniający laboratorium 6.',pattern:'przestrze|sobolew'},
    {file:'rownania-rozniczkowe-i-roznicowe-wiinfs-ii4-02741-24.pdf',kind:'Program',group:'Teoria i program',topic:'Karta przedmiotu',description:'Zakres przedmiotu, w tym schematy i metoda różnic skończonych.',pattern:'różnicow|różnic skończonych|schemat'},
    {file:'rurki-kolosy-21.pdf',kind:'Arkusze',group:'Kolokwia',topic:'Kolokwia 2021',description:'Cztery zestawy łączące równania, przestrzenie funkcyjne i zagadnienia obliczeniowe.',pattern:'galerkin|dystrybuc|różnic skończonych'},
    {file:'rurki_los_kolos_1_23_24.pdf',kind:'Arkusz',group:'Kolokwia',topic:'Kolokwium 1 · 2023/24',description:'Pięć zadań: Bernoulli, Lagrange, przestrzenie, sformułowanie słabe i metoda Galerkina oraz pochodna dystrybucyjna w 2D.',pattern:'bernoull|lagrange|przestrze|galerkin|dystrybuc'}
  );
  window.renderLibrary=()=>{
    shell(top('Materiały','Katalog materiałów','Mapa 20 przesłanych plików. Wybierz materiał, żeby znaleźć odpowiadającą mu część kursu. Oryginalne pliki pozostają na Twoim komputerze.')+`<div class="wk-filters"><label>Szukaj materiału<input type="search" placeholder="Temat lub nazwa pliku"></label><label>Grupa<select><option>Wszystkie</option><option>Laboratoria</option><option>Teoria i program</option><option>Kolokwia</option></select></label></div><p class="wk-count" aria-live="polite"></p><div class="wk-docs"></div>`);
    const search=el().querySelector('input'),group=el().querySelector('select'),list=el().querySelector('.wk-docs'),count=el().querySelector('.wk-count');
    const normalize=s=>s.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    function update(){
      const selected=docs.filter(d=>(group.value==='Wszystkie'||group.value===d.group)&&normalize(d.file+' '+d.topic+' '+d.description+' '+d.kind).includes(normalize(search.value.trim())));
      count.textContent='Liczba materiałów: '+selected.length+' z '+docs.length;
      list.innerHTML=selected.map(d=>{
        const lab=/^lab([1-6])/.exec(d.file); const topics=currentLessons().map((l,i)=>({l,i})).filter(({l})=>String(l.source).includes(d.file)||(lab?new RegExp('lab\\s*'+lab[1]+'\\b','i').test(l.source):new RegExp(d.pattern,'i').test(l.title)));
        return `<details class="wk-doc"><summary><span class="wk-fileicon" aria-hidden="true">PDF</span><span class="wk-docname"><strong>${esc(d.file)}</strong><small>${esc(d.topic)}</small></span><span class="wk-doctype">${esc(d.kind)}</span></summary><div class="wk-docbody"><p>${esc(d.description)}</p><p><strong>Gdzie ćwiczyć?</strong></p><div class="wk-links">${topics.map(({l,i})=>`<a href="#lekcja/${i}">${esc(l.title)}</a>`).join('')}${d.group==='Kolokwia'?'<a href="#trening">Próbne kolokwium</a>':''}${!topics.length&&d.group!=='Kolokwia'?'<a href="#start">Zobacz ścieżkę kursu</a>':''}</div></div></details>`;
      }).join('')||'<p class="wk-empty">Brak wyników. Spróbuj krótszego hasła lub wybierz inną grupę.</p>';
    }
    search.oninput=update;group.onchange=update;update();
  };
})();

