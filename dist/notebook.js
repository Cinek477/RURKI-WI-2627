(() => {
const html=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const eq=(s)=>'<div class="equation">$$'+html(s)+'$$</div>', stages=['Rozpoznaj schemat','Z prowadzeniem','Samodzielnie'];
window.paperState=(()=>{try{let x=JSON.parse(localStorage.getItem('rurki-paper-v2'));return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}})();
const store=(i,val)=>{paperState[i]=val;try{localStorage.setItem('rurki-paper-v2',JSON.stringify(paperState))}catch{}};
window.renderNotebook=(i,stage)=>{
const target=document.querySelector('#content'),l=window.lessons[i],s=window.schemes[i],w=window.worked[i];if(!l||!s||!w){target.innerHTML='<h1>Nie znaleziono metody</h1><a href="#kurs">Otwórz atlas</a>';return}
const tabs=['schemat','prowadzenie','proba'];let at=tabs.indexOf(stage);if(at<0)at=0;
const next=(k,text)=>'<a class="action" href="#lekcja/'+i+'/'+tabs[k]+'">'+text+'</a>';
target.innerHTML='<div class="lhead"><p class="kicker">'+html(l.category)+'</p><h1>'+html(l.title)+'</h1><p class="lead">'+html(l.intro)+'</p></div><nav class="paper-tabs" aria-label="Etapy nauki">'+stages.map((x,k)=>'<a href="#lekcja/'+i+'/'+tabs[k]+'" '+(k===at?'aria-current="step"':'')+'>'+x+'</a>').join('')+'</nav><div class="reading"><article id="chapter"></article><aside class="margin"><h2>Na marginesie</h2><p class="marginlabel">Uważaj na</p><p>'+html(s.trap)+'</p><p class="marginlabel">Kontrola wyniku</p><p>'+html(s.check)+'</p><p class="source">'+html(l.source)+'</p><a href="#materialy">Katalog materiałów</a></aside></div>';
const p=document.querySelector('#chapter');
if(!at){
p.innerHTML='<div class="specimen"><p class="kicker">Postać charakterystyczna</p>'+eq(w.form)+'</div><dl class="diagnose">'+[['Po czym poznać?',s.signal],['Z czym nie pomylić?',s.contrast],['Pierwszy ruch',s.first]].map(([name,val])=>'<div><dt>'+name+'</dt><dd>'+html(val)+'</dd></div>').join('')+'</dl><div id="visual-lab"></div><h2>Przykład z komentarzem</h2>'+eq(w.q)+'<details class="work-detail"><summary>Zobacz wyprowadzenie</summary>'+w.lines.map(line=>'<div class="work-line">'+eq(line.eq)+'<p>'+html(line.why)+'</p></div>').join('')+'</details><p>'+next(1,'Przećwicz z podpowiedziami')+'</p>';
if(i===9||i===10)window.mountMathLab(document.querySelector('#visual-lab'),i===10?'mrs':'skok');
}else{
const task=at===1?s.guided:s.solo;
p.innerHTML='<div class="sheet-task"><div class="kicker">Zadanie na kartkę</div><h2>'+ (at===1?'Poprowadź rachunek':'Sprawdź się bez pomocy')+'</h2><div class="task-text">'+html(task.q)+'</div></div><div class="hints"></div><details class="work-detail answer"><summary>Porównaj z rozwiązaniem</summary><div class="soln">'+html(task.answer)+'</div></details><div id="self"></div>';
let n=0;const box=p.querySelector('.hints');const hints=()=>{box.innerHTML=(n?'<ol>'+task.hints.slice(0,n).map(x=>'<li>'+html(x)+'</li>').join('')+'</ol>':'')+(n<task.hints.length?'<button class="textbtn" type="button">Odsłoń wskazówkę '+(n+1)+' z '+task.hints.length+'</button>':'');const b=box.querySelector('button');if(b)b.onclick=()=>{n++;hints()};typeset(box)};hints();
const self=p.querySelector('#self');if(at===1)self.innerHTML=next(2,'Przejdź do samodzielnej próby');else{
const show=()=>{self.innerHTML='<h3>Samoocena próby</h3><p>Porównaj kluczowe przekształcenia, nie tylko ostatnią linijkę.</p><div class="assess"><button data-v="master">Rozwiązane samodzielnie</button><button data-v="review">Do powtórki</button></div><p class="assess-msg" role="status"></p>';const msg=self.querySelector('.assess-msg');function refresh(){msg.textContent=paperState[i]==='master'?'Zapisano jako opanowane.':paperState[i]==='review'?'Dodano do powtórki na pulpicie.':'';self.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(paperState[i]===b.dataset.v)))}self.querySelectorAll('button').forEach(b=>b.onclick=()=>{store(i,b.dataset.v);refresh()});refresh()};
self.hidden=true;show();p.querySelector('.answer').addEventListener('toggle',e=>{self.hidden=!e.currentTarget.open});
}}
typeset(target);
};
})();
