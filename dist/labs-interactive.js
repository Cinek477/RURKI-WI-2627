/* Dwie niezależne, wielokrotnie montowalne pracownie. Bez zewnętrznych zależności. */
(() => {
  const num = n => Number(n.toFixed(3)).toLocaleString('pl-PL');
  const signed = n => n > 0 ? '+' + num(n) : num(n).replace('-', '−');
  function mrs(root) {
    let N = 4, i = 2;
    root.innerHTML = `<section class="mlab"><h3>Od węzła do wiersza macierzy</h3>
      <p>Rozwiążmy −u″ = 2 na [0, 1], przy u(0) = 0 i u(1) = 1. Wybierz węzeł i zobacz, które niewiadome wiąże jego równanie.</p>
      <label class="mlab-control">Liczba przedziałów <select aria-label="Liczba przedziałów siatki"><option>3</option><option selected>4</option><option>5</option><option>6</option></select></label>
      <div class="mlab-nodes" role="group" aria-label="Wybierz węzeł siatki"></div>
      <div class="mlab-mrs"><div class="mlab-table"></div><div class="mlab-note" aria-live="polite"></div></div></section>`;
    const group = root.querySelector('.mlab-nodes');
    function render() {
      const idx = Array.from({ length: N + 1 }, (_, k) => k);
      group.style.setProperty('--mlab-count', N + 1);
      group.innerHTML = idx.map(k => `<button type="button" data-node="${k}" aria-label="Węzeł ${k}, x = ${k}/${N}" aria-pressed="${k === i}"><span>${k}</span></button>`).join('');
      const boundary = i === 0 || i === N;
      const rhs = k => k === 0 ? '0' : k === N ? '1' : '2/' + N*N;
      const coef = (k,j) => k === 0 || k === N ? +(k === j) : k === j ? 2 : Math.abs(k-j) === 1 ? -1 : 0;
      root.querySelector('.mlab-table').innerHTML = `<table><caption>Układ liniowy · macierz i prawa strona</caption><thead><tr><th scope="col">i</th>${idx.map(j=>`<th scope="col">u<sub>${j}</sub></th>`).join('')}<th scope="col">b</th></tr></thead><tbody>${idx.map(k=>`<tr class="${k===i?'mlab-active':''}"><th scope="row">${k}</th>${idx.map(j=>`<td class="${coef(k,j)===0?'mlab-zero':''}">${String(coef(k,j)).replace('-','−')}</td>`).join('')}<td>${rhs(k)}</td></tr>`).join('')}</tbody></table>`;
      root.querySelector('.mlab-note').innerHTML = `<strong>${boundary?'Warunek brzegowy':'Węzeł wewnętrzny'} · i = ${i}</strong><p>x<sub>${i}</sub> = ${i}/${N}, h = 1/${N}.</p><p class="mlab-eq">${boundary ? `u<sub>${i}</sub> = ${rhs(i)}` : `−u<sub>${i-1}</sub> + 2u<sub>${i}</sub> − u<sub>${i+1}</sub> = ${rhs(i)}`}</p><p>${boundary?'Na brzegu znamy wartość u, więc w tym wierszu wystarczy jedna jedynka.':'Centralna różnica drugiego rzędu używa obu sąsiadów. Po pomnożeniu przez h² prawa strona wynosi 2h².'}</p>`;
    }
    group.addEventListener('click', e => { const b = e.target.closest('[data-node]'); if(!b) return; i = Number(b.dataset.node); render(); group.querySelector('[aria-pressed="true"]').focus(); });
    root.querySelector('select').addEventListener('change', e => { N = Number(e.target.value); i = Math.min(i,N); render(); });
    render();
  }
  function plot(j, derivative) {
    const X = x => 132 + 102*x, Y = y => 115 - 26*y;
    const coord = (x,y) => X(x).toFixed(2)+','+Y(y).toFixed(2);
    const curve = (a,b,f) => 'M' + Array.from({length:31},(_,k)=>{const x=a+(b-a)*k/30;return coord(x,f(x));}).join(' L');
    const grid = [-2,-1,0,1,2,3].map(y=>`<path d="M22,${Y(y)} H242" class="mlab-grid"/>`).join('');
    const axis = `<path d="M22,115 H245 M132,25 V178" class="mlab-axis"/><text x="245" y="130">x</text><text x="24" y="132">−1</text><text x="232" y="132">1</text><text x="112" y="131">0</text>`;
    const impulse = j ? `<path class="mlab-delta" d="M132,115 V${Y(j)} m-5,${j>0?7:-7} l5,${j>0?-7:7} l5,${j>0?7:-7}"/><text class="mlab-tag" x="142" y="${Y(j)-5}">J = ${signed(j)}</text>` : '';
    const drawings = derivative ? `<path class="mlab-fn" d="${curve(-1,1,x=>2*x)}"/>${impulse}` : `<path class="mlab-fn" d="${curve(-1,0,x=>x*x)} ${curve(0,1,x=>x*x+j)}"/>${j?'<circle class="mlab-open" cx="132" cy="115" r="4"/>':''}<circle class="mlab-filled" cx="132" cy="${Y(j)}" r="4"/>`;
    return `<svg viewBox="0 0 265 183" role="img" aria-label="${derivative?'Pochodna: prosta 2x i delta o masie '+num(j):'Wykres funkcji z przesunięciem prawej gałęzi o '+num(j)}">${grid}${axis}${drawings}</svg>`;
  }
  function skok(root) {
    root.innerHTML = `<section class="mlab"><h3>Co zostaje z pochodnej w miejscu skoku?</h3><p>Po lewej od zera f(x) = x², a od zera w prawo f(x) = x² + J. Przesuń prawą gałąź, nie zmieniając jej nachylenia.</p>
      <label class="mlab-control">Wielkość skoku J <input type="range" min="-2" max="2" step="0.5" value="1" aria-label="Wielkość skoku J"><output></output></label>
      <div class="mlab-plots"><figure><figcaption>Funkcja f</figcaption><div></div></figure><figure><figcaption>Pochodna dystrybucyjna Df</figcaption><div></div></figure></div>
      <p class="mlab-result" aria-live="polite"></p></section>`;
    const inp = root.querySelector('input'), figs = root.querySelectorAll('figure div');
    const paint = () => {
      const j = Number(inp.value);
      root.querySelector('output').textContent = signed(j);
      figs[0].innerHTML = plot(j,false); figs[1].innerHTML = plot(j,true);
      const mass = Math.abs(j)===1 ? '' : num(Math.abs(j))+'·';
      root.querySelector('.mlab-result').innerHTML = j ? `<b>Df = 2x ${j>0?'+':'−'} ${mass}δ₀.</b> Strzałka oznacza masę ${signed(j)} w zerze, nie wartość pochodnej w punkcie. Jej znak to znak różnicy f(0+) − f(0−).` : '<b>Df = 2x.</b> Obie gałęzie się łączą: skok znika, a wraz z nim składnik z deltą Diraca.';
    };
    inp.addEventListener('input',paint); paint();
  }
  window.mountMathLab = (container,kind) => {
    if(!container) return;
    if(kind === 'mrs') mrs(container);
    if(kind === 'skok') skok(container);
  };
})();
