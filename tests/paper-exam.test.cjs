'use strict';
const A=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.join(__dirname,'../dist'),katex=require(path.join(dir,'vendor/katex/katex.min.js'));
const src=fs.readFileSync(path.join(dir,'paper-exam.js'),'utf8');
for(const [,m] of src.matchAll(/\$([^$`\n]+)\$/g)) if(!m.includes('{')||!m.startsWith('{')) katex.renderToString(m,{throwOnError:true,strict:'ignore'});
const store=new Map(),nodes=new Map();let scope;
const element=s=>{if(!nodes.has(s))nodes.set(s,{value:'',checked:false,dataset:{},focus(){},scrollIntoView(){}});return nodes.get(s)};
const root=element('root');root.querySelector=element;
root.querySelectorAll=selector=>{const attr=selector.slice(1,-1),field=attr.slice(5);
return Array.from(root.innerHTML.matchAll(new RegExp('<(?:input|button|textarea)[^>]*?'+attr+'="([^"]+)"[^>]*>','g')),m=>{const value=m[0].match(/value="([^"]+)"/)?.[1]||'';const e=element(attr+':'+m[1]+':'+value);e.dataset[field]=m[1];e.value=value;return e})};
function load(){scope={document:{getElementById:()=>root},setInterval,clearInterval,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};scope.window=scope;vm.createContext(scope);vm.runInContext(fs.readFileSync(path.join(dir,'lessons.js'),'utf8'),scope);vm.runInContext(src,scope)}
const click=s=>element(s).onclick();
load();scope.renderPaperExam();click('data-sheet:0:');A.match(root.innerHTML,/Praca samodzielna/);A.doesNotMatch(root.innerHTML,/Ocena etapu/);
const input=element('data-note:a1:');input.value='moja próba';input.oninput();load();scope.renderPaperExam();A.match(root.innerHTML,/moja próba/);
click('#pe-submit');click('#pe-yes');A.match(root.innerHTML,/Klucz i samoocena/);A.equal(root.querySelectorAll('[data-grade]').length,30);
element('data-grade:a1-0:no').onchange();A.match(element('#pe-score').textContent,/Oceniono: 1 \/ 15/);click('#pe-close');click('#pe-retry');A.match(root.innerHTML,/Powtórka zapisanych błędów/);A.equal(root.querySelectorAll('[data-note]').length,1);click('#pe-submit');click('#pe-yes');element('data-grade:a1-0:yes').onchange();click('#pe-close');A.doesNotMatch(root.innerHTML,/id="pe-retry"/);
click('data-sheet:1:');A.match(root.innerHTML,/rekurencj|a_\{n\+2\}/i);click('#pe-abandon');click('#pe-yes');
scope.renderRecognition();click('#pr-check');A.match(element('#pr-warning').textContent,/Wybierz/);
for(let i=0;i<6;i++){for(const key of ['0feature','0move','1feature','1move'])element('data-r:'+key+':'+key[0]).onchange();click('#pr-check');A.match(root.innerHTML,/Obie odpowiedzi poprawne/);click('#pr-next')}
A.match(root.innerHTML,/6 z 6/);console.log('OK: exams A/B, notes restored, grading, mistakes retry, recognition session, KaTeX source.');
