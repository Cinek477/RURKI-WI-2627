/* Treść kursu. Wzory: $...$ w linii, $$...$$ osobno. Kroki przykładu: [co robię, rachunek, po ludzku]. */
(function (root) {
const R = String.raw;

const S = [
{
  id: '1', name: 'Zmienne rozdzielone', short: 'x na jedną, y na drugą', freq: 'baza do wszystkiego',
  see: R`Da się przenieść wszystko z $y$ na jedną stronę, a wszystko z $x$ na drugą. Czyli $y'=(\text{coś z }x)\cdot(\text{coś z }y)$.`,
  recipe: [
    R`Zamień $y'$ na $\frac{dy}{dx}$.`,
    R`Przerzuć wszystko z $y$ (razem z $dy$) na lewo, wszystko z $x$ (razem z $dx$) na prawo.`,
    R`Postaw całkę po obu stronach i policz. Dopisz jedno $+C$, po prawej.`,
    R`Jest warunek typu $y(1)=2$? Wstaw liczby i wylicz $C$.`,
    R`Wylicz $y$, jeśli się da. Jak się nie da, zostaw jak jest. To też jest wynik.`],
  ex: { q: R`$y'=\dfrac{\cos x}{y},\quad y\!\left(\tfrac{\pi}{2}\right)=\sqrt2$`, src: 'lab 1, zad. 2', steps: [
    ['Zamieniam y′ na dy/dx', R`$$\frac{dy}{dx}=\frac{\cos x}{y}$$`, 'To tylko inny zapis tego samego. Dzięki niemu mogę „rozerwać” dy i dx.'],
    ['Mnożę przez y i przez dx', R`$$y\,dy=\cos x\,dx$$`, 'Po lewej ma być samo y, po prawej samo x. Jest? Jest. Idę dalej.'],
    ['Stawiam całki', R`$$\int y\,dy=\int\cos x\,dx$$`, 'Rozdzielone, więc mogę całkować każdą stronę osobno.'],
    ['Liczę całki', R`$$\frac{y^2}{2}=\sin x+C$$`, 'Całka z y to y²/2. Całka z cos to sin. Stała C tylko raz, po prawej.'],
    ['Wstawiam warunek', R`$$\frac{(\sqrt2)^2}{2}=\sin\frac{\pi}{2}+C\;\Rightarrow\;1=1+C\;\Rightarrow\;C=0$$`, 'Za x daję π/2, za y daję √2. Wychodzi liczba C.'],
    ['Wyliczam y', R`$$y^2=2\sin x\;\Rightarrow\;y=\sqrt{2\sin x}$$`, 'Biorę plus przed pierwiastkiem, bo w warunku y = √2 jest dodatnie.']],
    ans: R`$y=\sqrt{2\sin x}$` },
  trap: R`Dzielisz przez coś z $y$? Sprawdź osobno, kiedy to coś jest zerem. Możesz tak zgubić rozwiązanie stałe.`,
  tasks: [
    { id: '1.1', q: R`$y'=x(1+2y^2)$`, src: 'lab 1, zajęcia', hint: R`Podziel przez $1+2y^2$. Całka $\int\frac{dy}{1+2y^2}=\frac1{\sqrt2}\operatorname{arctg}(\sqrt2\,y)$.`, ans: R`$$y=\frac1{\sqrt2}\operatorname{tg}\!\left(\frac{x^2}{\sqrt2}+C\right)$$` },
    { id: '1.2', q: R`$y'=e^{x+y},\quad y(0)=0$`, src: 'lab 1, zad. 8', hint: R`$e^{x+y}=e^x\cdot e^y$. Potem $e^{-y}dy=e^xdx$.`, ans: R`$-e^{-y}=e^x+C$, z warunku $C=-2$, więc $$y=-\ln(2-e^x)$$` },
    { id: '1.3', q: R`$xy'=\sin^2y$`, src: 'lab 1, zajęcia', hint: R`$\int\frac{dy}{\sin^2y}=-\operatorname{ctg}y$.`, ans: R`$$-\operatorname{ctg}y=\ln|x|+C$$ i jeszcze zgubione przy dzieleniu: $y=k\pi$.` },
    { id: '1.4', q: R`$y'=\dfrac{xe^{x^2}}{\ln y}$`, src: 'lab 1, zajęcia', hint: R`$\int\ln y\,dy=y\ln y-y$, a $\int xe^{x^2}dx=\frac12e^{x^2}$.`, ans: R`$$y\ln y-y=\tfrac12e^{x^2}+C$$ (tak zostaje, $y$ się nie wyliczy)` }]
},
{
  id: '2', name: 'Jednorodne: wszędzie y/x', short: 'u = y/x', freq: 'potrzebne też do schematu 4',
  see: R`Każdy składnik ma tę samą „wagę” ($x^2$, $xy$, $y^2$ mają wagę 2). Po podzieleniu wszystko zależy tylko od $\frac yx$.`,
  recipe: [
    R`Podziel górę i dół tak, żeby wszędzie było $\frac yx$.`,
    R`Wstaw $u=\frac yx$. Wtedy $y=ux$ i $y'=u+xu'$. (To zapamiętaj na pamięć.)`,
    R`Przenieś $u$ na prawo: $xu'=\dots-u$. Uprość.`,
    R`Rozdziel zmienne i scałkuj (schemat 1).`,
    R`Na końcu wstaw z powrotem $u=\frac yx$.`],
  ex: { q: R`$y'=\dfrac{x^2+y^2}{xy},\quad y(1)=0$`, src: 'lab 1, zad. 4', steps: [
    ['Dzielę ułamek na dwa', R`$$y'=\frac{x^2}{xy}+\frac{y^2}{xy}=\frac xy+\frac yx$$`, 'Widać samo y/x i jego odwrotność. Czyli to ten schemat.'],
    ['Wstawiam u = y/x', R`$$u+xu'=\frac1u+u$$`, 'Zamiast y′ piszę u + xu′. Zamiast y/x piszę u. Zamiast x/y piszę 1/u.'],
    ['Skracam u', R`$$xu'=\frac1u$$`, 'u jest po obu stronach, więc znika. Zawsze licz na to, że coś się skróci.'],
    ['Rozdzielam', R`$$u\,du=\frac{dx}{x}$$`, 'u na lewo, x na prawo. Jak w schemacie 1.'],
    ['Całkuję', R`$$\frac{u^2}{2}=\ln|x|+C$$`, 'Całka z 1/x to ln|x|.'],
    ['Wracam do y', R`$$\frac{y^2}{2x^2}=\ln|x|+C$$`, 'Za u wstawiam y/x. Nie zapomnij o tym, bo wynik ma być w y.'],
    ['Warunek y(1)=0', R`$$0=\ln1+C\;\Rightarrow\;C=0\;\Rightarrow\;y^2=2x^2\ln|x|$$`, 'ln 1 = 0, więc C = 0.']],
    ans: R`$y=x\sqrt{2\ln|x|}$ (z minusem też pasuje)` },
  trap: R`Najczęstszy błąd: wpisujesz $y'=u'$. Nie! $y'=u+xu'$, bo $y=u\cdot x$ to iloczyn.`,
  tasks: [
    { id: '2.1', q: R`$y'=\left(\dfrac yx\right)^2$`, src: 'lab 1, zajęcia', hint: R`$xu'=u^2-u$. Rozbij: $\frac1{u(u-1)}=\frac1{u-1}-\frac1u$.`, ans: R`$$y=\frac{x}{1-Cx}$$ i zgubione $y=0$.` },
    { id: '2.2', q: R`$xy'=y+\sqrt{x^2-y^2},\quad y(1)=0$ (licz dla $x>0$)`, src: 'lab 1, zad. 10', hint: R`Podziel przez $x$: $xu'=\sqrt{1-u^2}$. Całka to $\arcsin u$.`, ans: R`$$y=x\sin(\ln x)$$` },
    { id: '2.3', q: R`$y'=\operatorname{tg}\dfrac yx+\dfrac yx,\quad y(1)=\dfrac\pi3$`, src: 'lab 1, zad. 9', hint: R`$xu'=\operatorname{tg}u$. $\int\operatorname{ctg}u\,du=\ln|\sin u|$.`, ans: R`$\sin\frac yx=\frac{\sqrt3}2x$, czyli $$y=x\arcsin\frac{\sqrt3\,x}{2}$$ <small>W PDF-ie z zadaniami jest inna odpowiedź, ale nie spełnia tego równania.</small>` },
    { id: '2.4', q: R`$y'=\dfrac{y-x}{y+x},\quad y(1)=1$`, src: 'lab 1, zad. 6', hint: R`$xu'=-\frac{u^2+1}{u+1}$. Rozbij na $\frac u{u^2+1}+\frac1{u^2+1}$.`, ans: R`$$\tfrac12\ln(x^2+y^2)+\operatorname{arctg}\frac yx=\tfrac12\ln2+\frac\pi4$$ <small>Odpowiedź w PDF-ie jest błędna.</small>` }]
},
{
  id: '3', name: 'Cały nawias ax + by + c', short: 'u = cały nawias', freq: 'kolos 2021',
  see: R`Po prawej $x$ i $y$ siedzą zawsze razem, w tym samym nawiasie, np. $(y-x+1)^2$.`,
  recipe: [
    R`Nazwij cały nawias: $u=ax+by+c$.`,
    R`Policz pochodną: $u'=a+by'$. Wylicz z tego $y'$.`,
    R`Wstaw do równania. Zniknie $x$ i $y$, zostanie samo $u$.`,
    R`Rozdziel zmienne i scałkuj.`,
    R`Wróć do $y$. Sprawdź, czy nie zgubiłeś rozwiązań przy dzieleniu.`],
  ex: { q: R`$y'=(y-x+1)^2$`, src: 'kolos 2021 i zajęcia', steps: [
    ['Nazywam nawias', R`$$u=y-x+1$$`, 'Cały nawias to teraz jedna literka.'],
    ['Liczę u′', R`$$u'=y'-1\;\Rightarrow\;y'=u'+1$$`, 'Pochodna y to y′, pochodna −x to −1, pochodna 1 to 0.'],
    ['Wstawiam', R`$$u'+1=u^2\;\Rightarrow\;u'=u^2-1$$`, 'Zostało samo u. Super.'],
    ['Rozdzielam', R`$$\frac{du}{u^2-1}=dx$$`, 'Dzielę przez u² − 1. Zapamiętuję: u = 1 i u = −1 muszę sprawdzić osobno.'],
    ['Całkuję lewą stronę', R`$$\frac{1}{u^2-1}=\frac12\left(\frac1{u-1}-\frac1{u+1}\right)\;\Rightarrow\;\frac12\ln\left|\frac{u-1}{u+1}\right|=x+C_1$$`, 'Ułamki proste. Ten jeden warto znać na pamięć.'],
    ['Pozbywam się logarytmu', R`$$\frac{u-1}{u+1}=Ce^{2x}$$`, 'Mnożę przez 2 i robię e do potęgi. Stała się zmienia, ale dalej jest jakąś stałą, więc piszę po prostu C.'],
    ['Wyliczam u', R`$$u=\frac{1+Ce^{2x}}{1-Ce^{2x}}=-1-\frac{2}{Ce^{2x}-1}$$`, 'Mnożę na krzyż i zbieram u po jednej stronie.'],
    ['Wracam do y', R`$$y=u+x-1=x-2-\frac{2}{Ce^{2x}-1}$$`, 'Z u = y − x + 1 wyliczam y.'],
    ['Sprawdzam zgubione', R`$$u=1\Rightarrow y=x,\qquad u=-1\Rightarrow y=x-2$$`, 'y = x dostaniesz z wzoru dla C = 0. y = x − 2 nie, więc dopisujesz je ręcznie.']],
    ans: R`$y=x-2-\dfrac{2}{Ce^{2x}-1}$ oraz $y=x-2$` },
  trap: R`Nie zapomnij o liczbie z $u'$. Tu było $u'=y'-1$, więc w równaniu pojawia się jedynka.`,
  tasks: [
    { id: '3.1', q: R`$y'=x+y-1,\quad y(0)=2$`, src: 'lab 1, zad. 7', hint: R`$u=x+y-1$, $u'=1+y'=1+u$.`, ans: R`$$y=2e^x-x$$` },
    { id: '3.2', q: R`$y'=x+y+7$`, src: 'lab 1, przykład', hint: R`Identycznie: $u'=1+u$, więc $\ln|u+1|=x+C$.`, ans: R`$$y=Ce^x-x-8$$` },
    { id: '3.3', q: R`$\sin^2(x+y)\,(y'+1)=1$`, src: 'lab 1, zajęcia', hint: R`$u=x+y$, a $y'+1$ to dokładnie $u'$. Użyj $\sin^2u=\frac{1-\cos2u}2$.`, ans: R`$$\frac{x+y}2-\frac{\sin(2x+2y)}4=x+C$$` }]
},
{
  id: '4', name: 'Ułamek z dwóch nawiasów', short: 'przesuń środek', freq: 'kolos 2021 (Łoś)',
  see: R`$y'=\dfrac{a_1x+b_1y+c_1}{a_2x+b_2y+c_2}$, czyli kreska ułamkowa, a na górze i na dole zwykłe wyrażenia z $x$ i $y$.`,
  recipe: [
    R`Policz $W=a_1b_2-a_2b_1$ (na krzyż).`,
    R`$W\neq0$: przyrównaj górę i dół do zera, rozwiąż układ. Dostaniesz punkt $(h,k)$.`,
    R`Podstaw $\xi=x-h$, $\eta=y-k$. Same liczby $c_1,c_2$ znikają.`,
    R`Teraz to schemat 2: $u=\frac\eta\xi$, $\;\eta'=u+\xi u'$.`,
    R`$W=0$: nie ma punktu. Wstaw $u=$ powtarzający się kawałek i lecisz schematem 3.`],
  ex: { q: R`$y'=-\dfrac{x+y-2}{x-y-4}$`, src: 'lab 1, przykład 4.4', steps: [
    ['Liczę W', R`$$W=1\cdot(-1)-1\cdot1=-2\neq0$$`, 'Nie zero, więc istnieje punkt przecięcia.'],
    ['Szukam punktu', R`$$\begin{cases}x+y-2=0\\x-y-4=0\end{cases}\Rightarrow 2x=6\Rightarrow x=3,\;y=-1$$`, 'Dodaję równania stronami i y znika.'],
    ['Przesuwam', R`$$\xi=x-3,\quad\eta=y+1\;\Rightarrow\;\eta'=-\frac{\xi+\eta}{\xi-\eta}$$`, 'Stałe −2 i −4 wyparowały. O to chodziło.'],
    ['Dzielę przez ξ i wstawiam u', R`$$u+\xi u'=-\frac{1+u}{1-u}$$`, 'u = η/ξ. Dokładnie jak w schemacie 2, tylko inne literki.'],
    ['Przenoszę u', R`$$\xi u'=\frac{-(1+u)-u(1-u)}{1-u}=\frac{u^2-2u-1}{1-u}$$`, 'Wspólny mianownik. Rób powoli, tu się gubi minusy.'],
    ['Rozdzielam', R`$$\frac{1-u}{u^2-2u-1}\,du=\frac{d\xi}{\xi}$$`, 'Odwracam ułamek z u.'],
    ['Całkuję', R`$$-\tfrac12\ln|u^2-2u-1|=\ln|\xi|+C_1$$`, 'Pochodna mianownika to 2(u−1). Na górze jest −(u−1), czyli minus połowa tego. Stąd −½ ln.'],
    ['Zwijam', R`$$\xi^2(u^2-2u-1)=C\;\Rightarrow\;\eta^2-2\xi\eta-\xi^2=C$$`, 'Mnożę przez −2, logarytmy łączę. ξ²u² to η², bo u = η/ξ.'],
    ['Wracam do x i y', R`$$(y+1)^2-2(x-3)(y+1)-(x-3)^2=C$$`, 'Koniec. Na kolosie nie trzeba tego wymnażać.']],
    ans: R`$(y+1)^2-2(x-3)(y+1)-(x-3)^2=C$` },
  trap: R`Jeśli punkt to $x=-2$, to $\xi=x+2$ (znak się odwraca!).`,
  tasks: [
    { id: '4.1', q: R`$y'=\dfrac{x+y+1}{x+2y}$`, src: 'kolos 2021 (Łoś), zad. 2', hot: 1, hint: R`Punkt: $x=-2,\;y=1$. Potem $\xi u'=\frac{1-2u^2}{1+2u}$. Rozbij na dwie całki: $\int\frac{du}{1-2u^2}$ i $\int\frac{2u\,du}{1-2u^2}$.`, ans: R`Dla $u=\dfrac{y-1}{x+2}$: $$\frac1{2\sqrt2}\ln\left|\frac{1+\sqrt2u}{1-\sqrt2u}\right|-\frac12\ln|1-2u^2|=\ln|x+2|+C$$ i zgubione: $y=1\pm\dfrac{x+2}{\sqrt2}$.` },
    { id: '4.2', q: R`$y'=\dfrac{x+y}{x-y+2}$`, src: 'lab 1, zajęcia', hint: R`Punkt: $x=-1,\;y=1$. $\xi u'=\frac{1+u^2}{1-u}$.`, ans: R`$$\operatorname{arctg}\frac{y-1}{x+1}=\tfrac12\ln\left((x+1)^2+(y-1)^2\right)+C$$` },
    { id: '4.3', q: R`$y'(x+y)=x+y-1$`, src: 'lab 1, zajęcia', hint: R`$W=0$! Weź $u=x+y$: $u'=\frac{2u-1}u$.`, ans: R`$$2y-2x+\ln|2x+2y-1|=C$$ i zgubione $y=\frac12-x$.` },
    { id: '4.4', q: R`$y'+\dfrac{x+y-4}{x-y-4}=0$`, src: 'lab 1, zajęcia', hint: R`Punkt: $(4,0)$. Dalej literka w literkę jak w przykładzie.`, ans: R`$$y^2-2(x-4)y-(x-4)^2=C$$` }]
},
{
  id: '5', name: 'Liniowe I rzędu', short: 'uzmiennianie stałej', freq: 'siedzi w środku schematów 6 i 8',
  see: R`$y'+p(x)\,y=f(x)$. Jest $y'$, jest $y$ w pierwszej potędze i coś z samym $x$. Żadnego $y^2$, $\sqrt y$, $\frac1y$.`,
  recipe: [
    R`Doprowadź do postaci $y'+p(x)y=f(x)$. Przed $y'$ ma nie być nic!`,
    R`Skreśl prawą stronę (wpisz 0) i rozwiąż rozdzielaniem. Wyjdzie $y=C\cdot(\text{coś})$.`,
    R`Zamień $C$ na $C(x)$ i policz $y'$ jako pochodną iloczynu.`,
    R`Wstaw do pełnego równania. Dwa składniki z $C(x)$ MUSZĄ się skrócić. Nie skróciły się? Masz błąd.`,
    R`Zostaje $C'(x)=\dots$. Scałkuj, dopisz stałą, wstaw do $y$.`],
  ex: { q: R`$y'-y\operatorname{ctg}x=x^2\sin x$`, src: 'lab 2, zajęcia 3', steps: [
    ['Skreślam prawą stronę', R`$$y'-y\operatorname{ctg}x=0\;\Rightarrow\;\frac{dy}y=\operatorname{ctg}x\,dx$$`, 'Najpierw łatwiejsza wersja, z zerem. To zwykłe rozdzielanie.'],
    ['Całkuję', R`$$\ln|y|=\ln|\sin x|+C_1\;\Rightarrow\;y=C\sin x$$`, 'Całka z ctg to ln|sin|. Logarytm z obu stron „odpada”.'],
    ['Robię z C funkcję', R`$$y=C(x)\sin x$$`, 'To jest ten cały trik: stała przestaje być stałą.'],
    ['Liczę y′', R`$$y'=C'(x)\sin x+C(x)\cos x$$`, 'Pochodna iloczynu: pierwsza prim razy druga plus pierwsza razy druga prim.'],
    ['Wstawiam do pełnego równania', R`$$C'\sin x+C\cos x-C\sin x\cdot\frac{\cos x}{\sin x}=x^2\sin x$$`, 'ctg x = cos x / sin x. Patrz: C cos x − C cos x = 0. Skróciło się, czyli jest dobrze.'],
    ['Zostaje C′', R`$$C'\sin x=x^2\sin x\;\Rightarrow\;C'=x^2$$`, 'Dzielę przez sin x.'],
    ['Całkuję', R`$$C(x)=\frac{x^3}3+C_1$$`, 'Zwykła całka z x².'],
    ['Wstawiam do y', R`$$y=\left(\frac{x^3}3+C_1\right)\sin x$$`, 'Wracam do y = C(x) sin x. Koniec.']],
    ans: R`$y=\left(\dfrac{x^3}{3}+C\right)\sin x$` },
  trap: R`Masz $xy'+\dots$? Najpierw podziel WSZYSTKO przez $x$, prawą stronę też.`,
  tasks: [
    { id: '5.1', q: R`$y'+2y=xe^x$`, src: 'lab 2, zajęcia 7', hint: R`Z zerem: $y=Ce^{-2x}$. Potem $C'=xe^{3x}$, całka przez części.`, ans: R`$$y=Ce^{-2x}+\left(\frac x3-\frac19\right)e^x$$` },
    { id: '5.2', q: R`$y'+y\cos x=\cos x$`, src: 'lab 2, zajęcia 5', hint: R`Z zerem: $y=Ce^{-\sin x}$. Potem $C'=\cos x\,e^{\sin x}$.`, ans: R`$$y=1+Ce^{-\sin x}$$` },
    { id: '5.3', q: R`$y'-\dfrac{4y}x=x^5-x^4$`, src: 'lab 2, zajęcia 6', hint: R`Z zerem: $y=Cx^4$. Potem $C'=x-1$.`, ans: R`$$y=x^4\left(\frac{x^2}2-x+C\right)$$` },
    { id: '5.4', q: R`$y'-2y\operatorname{ctg}x=\sin x$`, src: 'lab 2, zad. 4', hint: R`Z zerem: $y=C\sin^2x$. $\int\frac{dx}{\sin x}=\ln\left|\operatorname{tg}\frac x2\right|$.`, ans: R`$$y=\sin^2x\left(\ln\left|\operatorname{tg}\frac x2\right|+C\right)$$` },
    { id: '5.5', q: R`$xy'+2xy=x^2-x$`, src: 'lab 2, zajęcia 4', hint: R`Najpierw podziel przez $x$: $y'+2y=x-1$.`, ans: R`$$y=Ce^{-2x}+\frac x2-\frac34$$` },
    { id: '5.6', q: R`$y'-\dfrac yx=\dfrac1{\ln x}$`, src: 'lab 2, zad. 2', hint: R`Z zerem: $y=Cx$. $\int\frac{dx}{x\ln x}=\ln|\ln x|$.`, ans: R`$$y=x\left(\ln|\ln x|+C\right)$$` }]
},
{
  id: '6', name: 'Bernoulli', short: 'z = y do 1 − r', freq: '🔥 3 z 6 kolosów, u Łosia zawsze', hot: 1,
  see: R`Wygląda jak liniowe, ale na końcu przyczepione jest $y^2$, $y^3$ albo $\sqrt y$: $\;y'=p(x)y+q(x)y^r$.`,
  recipe: [
    R`Znajdź $r$, czyli potęgę przy dodatkowym $y$. ($\sqrt y$ to $r=\frac12$.)`,
    R`Podziel całe równanie przez $y^r$.`,
    R`Wstaw $z=y^{1-r}$ i policz $z'=(1-r)\,y^{-r}y'$.`,
    R`Zamień $y$ na $z$. Wychodzi równanie liniowe, rób schematem 5.`,
    R`Wróć: $y=z^{\frac1{1-r}}$. Dopisz $y=0$, jeśli $r>0$.`],
  ex: { q: R`$y'-2y\operatorname{ctg}x=\dfrac{y^2}{\sin x}$`, src: 'kolos 2021 (Łoś), zad. 1', steps: [
    ['Szukam r', R`$$y^2\;\Rightarrow\;r=2$$`, 'Po prawej jest y do kwadratu. To znaczy Bernoulli z r = 2.'],
    ['Dzielę przez y²', R`$$\frac{y'}{y^2}-\frac2y\operatorname{ctg}x=\frac1{\sin x}$$`, 'Każdy składnik dzielę przez y². Prawa strona ma już samo x.'],
    ['Podstawiam z', R`$$z=y^{1-2}=\frac1y,\qquad z'=-\frac{y'}{y^2}$$`, 'Pochodna 1/y to −y′/y². Czyli y′/y² = −z′.'],
    ['Wstawiam', R`$$-z'-2z\operatorname{ctg}x=\frac1{\sin x}\;\Rightarrow\;z'+2z\operatorname{ctg}x=-\frac1{\sin x}$$`, 'Mnożę przez −1, żeby przed z′ nic nie stało. Teraz to zwykłe liniowe.'],
    ['Wersja z zerem', R`$$\frac{dz}z=-2\operatorname{ctg}x\,dx\;\Rightarrow\;z=\frac C{\sin^2x}$$`, '−2 ln|sin x| to ln(1/sin²x).'],
    ['C staje się funkcją', R`$$z=\frac{C(x)}{\sin^2x}\;\Rightarrow\;\frac{C'}{\sin^2x}=-\frac1{\sin x}$$`, 'Reszta się skraca, jak zawsze. Od razu piszę to, co zostaje.'],
    ['Liczę C', R`$$C'=-\sin x\;\Rightarrow\;C(x)=\cos x+C_1$$`, 'Mnożę przez sin²x i całkuję.'],
    ['Mam z', R`$$z=\frac{\cos x+C_1}{\sin^2x}$$`, 'Jeszcze nie koniec! To jest z, a pytali o y.'],
    ['Odwracam', R`$$y=\frac1z=\frac{\sin^2x}{\cos x+C_1}$$`, 'z = 1/y, więc y = 1/z. Plus y = 0, które zgubiłem przy dzieleniu.']],
    ans: R`$y=\dfrac{\sin^2x}{\cos x+C}$ oraz $y=0$` },
  trap: R`Trzy rzeczy, które gubi każdy: minus w $z'$, powrót z $z$ na $y$ i rozwiązanie $y=0$.`,
  tasks: [
    { id: '6.1', q: R`$y'=4y\operatorname{ctg}x+\sqrt y$`, src: 'kolos 21/22 i 23/24 (Łoś), zad. 1', hot: 1, hint: R`$r=\frac12$, więc $z=\sqrt y$ i $z'=\frac{y'}{2\sqrt y}$. Wychodzi $z'=2z\operatorname{ctg}x+\frac12$. Z zerem: $z=C\sin^2x$.`, ans: R`$C'=\frac1{2\sin^2x}$, więc $z=C\sin^2x-\frac12\sin x\cos x$ i $$y=\left(C\sin^2x-\tfrac12\sin x\cos x\right)^2$$ tam, gdzie nawias jest $\ge0$, oraz $y=0$. <small>Na zdjęciu z 21/22 brakuje $y$ przy ctg, ale to najpewniej ten sam przykład.</small>` },
    { id: '6.2', q: R`$y'=-\dfrac yx+\dfrac{\ln x}x\,y^2$`, src: 'lab 3, zajęcia 1', hint: R`$z=\frac1y$: $z'=\frac zx-\frac{\ln x}x$. Z zerem: $z=Cx$.`, ans: R`$$y=\frac1{Cx+\ln x+1}$$ oraz $y=0$` },
    { id: '6.3', q: R`$y'=\dfrac{2xy}{x^2+1}+x\sqrt y$`, src: 'lab 3, zad. 7', hint: R`$z=\sqrt y$: $z'=\frac{x}{x^2+1}z+\frac x2$. Z zerem: $z=C\sqrt{x^2+1}$.`, ans: R`$$y=\left(\frac{x^2+1}2+C\sqrt{x^2+1}\right)^2$$ (nawias $\ge0$) oraz $y=0$` },
    { id: '6.4', q: R`$y\operatorname{tg}x+e^xy^3+2y'=0$`, src: 'lab 3, zajęcia 3', hint: R`$r=3$, $z=\frac1{y^2}$, $z'=-\frac{2y'}{y^3}$. Wychodzi $z'-z\operatorname{tg}x=e^x$. Z zerem: $z=\frac C{\cos x}$.`, ans: R`$$\frac1{y^2}=\frac{\frac12e^x(\sin x+\cos x)+C}{\cos x}$$ oraz $y=0$` },
    { id: '6.5', q: R`$y'=\dfrac yx+(xy)^2\cos x$`, src: 'lab 3, zad. 6', hint: R`$z=\frac1y$: $z'=-\frac zx-x^2\cos x$. Z zerem: $z=\frac Cx$. Potem trzy razy przez części.`, ans: R`$$y=\frac x{C-x^3\sin x-3x^2\cos x+6x\sin x+6\cos x}$$ oraz $y=0$` }]
},
{
  id: '7', name: 'Zupełne', short: 'P dx + Q dy = 0', freq: 'kolos 2021',
  see: R`Równanie ma $dx$ i $dy$: $\;P\,dx+Q\,dy=0$. $P$ stoi przy $dx$, $Q$ stoi przy $dy$.`,
  recipe: [
    R`Policz $P$ po $y$ i $Q$ po $x$. Równe? Jest zupełne.`,
    R`Scałkuj $P$ po $x$ ($y$ to wtedy zwykła liczba). Zamiast $+C$ dopisz $+g(y)$.`,
    R`Policz pochodną wyniku po $y$ i przyrównaj do $Q$. Wyjdzie $g'(y)$.`,
    R`Scałkuj $g'(y)$, wstaw do $u$.`,
    R`Odpowiedź: $u(x,y)=C$.`],
  ex: { q: R`$8x(x^2+y)\,dx+4(x^2+y)\,dy=0$`, src: 'kolos 2021 (Woźniak), zad. 1', steps: [
    ['Wypisuję P i Q', R`$$P=8x^3+8xy,\qquad Q=4x^2+4y$$`, 'P to wszystko przy dx, Q to wszystko przy dy. Od razu wymnażam.'],
    ['Sprawdzam', R`$$P_y=8x,\qquad Q_x=8x\;\checkmark$$`, 'P różniczkuję po y (x to liczba). Q różniczkuję po x (y to liczba). Równe, więc jadę.'],
    ['Całkuję P po x', R`$$u=\int(8x^3+8xy)\,dx=2x^4+4x^2y+g(y)$$`, 'y traktuję jak zwykłą liczbę. Zamiast C piszę g(y), bo mogło tam być coś z samym y.'],
    ['Pochodna po y', R`$$u_y=4x^2+g'(y)$$`, '2x⁴ znika, z 4x²y zostaje 4x².'],
    ['Przyrównuję do Q', R`$$4x^2+g'(y)=4x^2+4y\;\Rightarrow\;g'(y)=4y$$`, 'Musi zostać samo y. Został x? Masz błąd wcześniej.'],
    ['Całkuję g′', R`$$g(y)=2y^2$$`, 'Bez C, bo dam je na końcu.'],
    ['Składam', R`$$2x^4+4x^2y+2y^2=C\;\Leftrightarrow\;(x^2+y)^2=C$$`, 'To jest wynik. Tu akurat ładnie zwija się w kwadrat, więc można napisać y = C − x².']],
    ans: R`$(x^2+y)^2=C$, czyli $y=C-x^2$` },
  trap: R`Nie pisz „$u=\dots$” jako odpowiedzi. Odpowiedź to $u=C$, z równością.`,
  tasks: [
    { id: '7.1', q: R`$(\sin y+\tfrac12y^2)\,dx+x(\cos y+y)\,dy=0$`, src: 'lab 3, zajęcia', hint: R`Całka po $x$ to po prostu razy $x$. Wyjdzie $g'=0$.`, ans: R`$$x\left(\sin y+\tfrac12y^2\right)=C$$` },
    { id: '7.2', q: R`$(xy^2e^{x^2}+\cos2x)\,dx+ye^{x^2}\,dy=0$`, src: 'lab 3, zajęcia', hint: R`$\int xe^{x^2}dx=\frac12e^{x^2}$.`, ans: R`$$\tfrac12y^2e^{x^2}+\tfrac12\sin2x=C$$` },
    { id: '7.3', q: R`$(3y\sin x+2x+y^2)\,dx-(3\cos x-2xy-y)\,dy=0$`, src: 'lab 3, zajęcia', hint: R`Uwaga na minus: $Q=-3\cos x+2xy+y$.`, ans: R`$$-3y\cos x+x^2+xy^2+\tfrac12y^2=C$$` },
    { id: '7.4', q: R`$y'=\dfrac{-3x^2y^2-x-y^2}{2x^3y+2xy+y^2}$`, src: 'lab 3, zajęcia', hint: R`Przemnóż na krzyż: $(3x^2y^2+x+y^2)dx+(2x^3y+2xy+y^2)dy=0$.`, ans: R`$$x^3y^2+\tfrac12x^2+xy^2+\tfrac13y^3=C$$` }]
},
{
  id: '7b', name: 'Prawie zupełne: czynnik całkujący', short: 'domnóż przez μ', freq: 'warto umieć',
  see: R`Jest $P\,dx+Q\,dy=0$, ale $P_y\neq Q_x$.`,
  recipe: [
    R`Policz różnicę $P_y-Q_x$.`,
    R`Podziel ją przez $Q$. Zostało samo $x$ (albo liczba)? Wtedy $\mu=e^{\int(\dots)dx}$.`,
    R`Nie wyszło? Policz $\frac{Q_x-P_y}{P}$. Zostało samo $y$ (albo liczba)? Wtedy $\mu=e^{\int(\dots)dy}$.`,
    R`Pomnóż całe równanie przez $\mu$.`,
    R`Teraz jest zupełne. Leć schematem 7.`],
  ex: { q: R`$(x+y)\,dx+\operatorname{tg}x\,dy=0$`, src: 'lab 3, zajęcia 6', steps: [
    ['Sprawdzam', R`$$P_y=1,\qquad Q_x=\frac1{\cos^2x}$$`, 'Nierówne. Trzeba ratować czynnikiem.'],
    ['Różnica przez Q', R`$$\frac{1-\frac1{\cos^2x}}{\operatorname{tg}x}=\frac{-\operatorname{tg}^2x}{\operatorname{tg}x}=-\operatorname{tg}x$$`, '1 − 1/cos² = −tg². Zostało samo x, więc ta wersja działa.'],
    ['Liczę μ', R`$$\mu=e^{-\int\operatorname{tg}x\,dx}=e^{\ln|\cos x|}=\cos x$$`, 'Całka z tg to −ln|cos|, a minus z minusem daje plus.'],
    ['Domnażam', R`$$(x+y)\cos x\,dx+\sin x\,dy=0$$`, 'tg x · cos x = sin x.'],
    ['Sprawdzam jeszcze raz', R`$$P_y=\cos x,\qquad Q_x=\cos x\;\checkmark$$`, 'Teraz działa. Zawsze sprawdź, to 10 sekund.'],
    ['Całkuję Q po y (tak łatwiej)', R`$$u=y\sin x+g(x)$$`, 'Wolno zacząć od Q. Wtedy dopisujesz g(x), nie g(y).'],
    ['Przyrównuję u po x do P', R`$$y\cos x+g'(x)=x\cos x+y\cos x\;\Rightarrow\;g'(x)=x\cos x$$`, 'y cos x się skraca.'],
    ['Całkuję przez części', R`$$g(x)=x\sin x+\cos x$$`, 'x zostaje, z cos robi się sin, minus całka z sin.'],
    ['Wynik', R`$$y\sin x+x\sin x+\cos x=C$$`, 'Gotowe.']],
    ans: R`$(x+y)\sin x+\cos x=C$` },
  trap: R`Kolejność w odejmowaniu: przez $Q$ dzielisz $P_y-Q_x$, a przez $P$ dzielisz $Q_x-P_y$. Odwrotnie!`,
  tasks: [
    { id: '7b.1', q: R`$(3xy^2+2y^3)\,dx+(2x^2y+3xy^2)\,dy=0$`, src: 'lab 3, zad. 12', hint: R`$\frac{P_y-Q_x}Q=\frac1x$, więc $\mu=x$.`, ans: R`$$x^3y^2+x^2y^3=C$$` },
    { id: '7b.2', q: R`$(x^2+y-1)\,dx+(\tfrac13x^3+xy+y^2)\,dy=0$`, src: 'lab 3, zajęcia 7', hint: R`$\frac{Q_x-P_y}P=1$, więc $\mu=e^y$. Potem $g'(y)=y^2e^y$.`, ans: R`$$e^y\left(\tfrac13x^3+xy-x+y^2-2y+2\right)=C$$` },
    { id: '7b.3', q: R`$(x+\sin y)\,dx+(x+\sin y+\cos y-1)\,dy=0$, podpowiedziane $\mu=e^{x+y}$`, src: 'lab 3, zajęcia 5', hint: R`Domnóż przez $e^{x+y}$ i całkuj $P$ po $x$. $\int xe^xdx=(x-1)e^x$.`, ans: R`$$e^{x+y}(x+\sin y-1)=C$$` }]
},
{
  id: '8', name: 'Lagrange', short: 'y′ = p i różniczkuj', freq: '🔥 3 z 6 kolosów', hot: 1,
  see: R`Samo $y$ po lewej, a po prawej $x$ razy coś z $y'$ plus coś z $y'$: $\;y=x\,\varphi(y')+\psi(y')$.`,
  recipe: [
    R`Wstaw $p=y'$.`,
    R`Zróżniczkuj obie strony po $x$. Lewa: $y'=p$. Prawa: pamiętaj, że $p$ zależy od $x$, więc przy każdej pochodnej z $p$ dopisz $p'$.`,
    R`Zbierz $p'$ po prawej: $p-\varphi=(\dots)\,p'$.`,
    R`Odwróć: $p'=\frac{dp}{dx}$, więc licz $\frac{dx}{dp}$. Wychodzi LINIOWE na $x(p)$.`,
    R`Rozwiąż schematem 5 ($p$ jest teraz „iksem”, a $x$ „igrekiem”).`,
    R`Wynik to para: $x=\dots$ i $y=\dots$, oba z $p$. Tak ma zostać.`,
    R`Sprawdź osobno $p-\varphi(p)=0$. To daje dodatkowe proste.`],
  ex: { q: R`$y=x(y')^2+\dfrac1{y'}$`, src: 'kolos 2021 (Podsiadło), zad. 3', steps: [
    ['Wstawiam p', R`$$y=xp^2+\frac1p$$`, 'Zamiast y′ piszę p. Mniej bazgrania.'],
    ['Różniczkuję po x', R`$$p=p^2+2xp\,p'-\frac1{p^2}\,p'$$`, 'Lewa: y′ to p. Prawa: xp² to iloczyn, czyli 1·p² + x·2p·p′. A 1/p daje −1/p² razy p′.'],
    ['Zbieram p′', R`$$p-p^2=\left(2xp-\frac1{p^2}\right)p'$$`, 'Bez p′ na lewo, z p′ na prawo.'],
    ['Odwracam', R`$$\frac{dx}{dp}=\frac{2xp-\frac1{p^2}}{p(1-p)}=\frac{2}{1-p}\,x-\frac1{p^3(1-p)}$$`, 'p′ = dp/dx, więc dx/dp to odwrotność. Zgubiłem przy tym p = 0 i p = 1, wrócę do tego.'],
    ['Wersja z zerem', R`$$\frac{dx}x=\frac{2\,dp}{1-p}\;\Rightarrow\;x=\frac C{(1-p)^2}$$`, 'Schemat 5: skreślam wyraz bez x. Całka z 2/(1−p) to −2 ln|1−p|.'],
    ['C staje się funkcją C(p)', R`$$\frac{C'}{(1-p)^2}=-\frac1{p^3(1-p)}\;\Rightarrow\;C'=-\frac{1-p}{p^3}=-\frac1{p^3}+\frac1{p^2}$$`, 'Reszta się skróciła. Mnożę przez (1−p)² i rozbijam ułamek.'],
    ['Całkuję', R`$$C(p)=\frac1{2p^2}-\frac1p+C_1$$`, 'Potęgi: całka z p⁻³ to −½p⁻², całka z p⁻² to −p⁻¹.'],
    ['Mam x', R`$$x=\frac{\frac1{2p^2}-\frac1p+C}{(1-p)^2}$$`, 'Wstawiam C(p). Nie upraszczam na siłę.'],
    ['Mam y', R`$$y=xp^2+\frac1p$$`, 'Wystarczy przepisać równanie z początku i dodać: „gdzie x jak wyżej”.'],
    ['Zgubione', R`$$p=1\;\Rightarrow\;y=x\cdot1+1=x+1$$`, 'Wstawiam p = 1 do y = xp² + 1/p. Sprawdzenie: y′ = 1, zgadza się. p = 0 odpada, bo byłoby 1/0.']],
    ans: R`$x=\dfrac{\frac1{2p^2}-\frac1p+C}{(1-p)^2},\;\; y=xp^2+\dfrac1p$ oraz $y=x+1$` },
  trap: R`Nie próbuj wyliczać $y$ bez $p$. Odpowiedź z parametrem $p$ jest pełna i poprawna.`,
  tasks: [
    { id: '8.1', q: R`$y=\tfrac12xy'+\arccos y'$`, src: 'kolos 2021 (Woźniak?), zad. 1', hot: 1, hint: R`$\frac12p=\left(\frac x2-\frac1{\sqrt{1-p^2}}\right)p'$, więc $\frac{dx}{dp}=\frac xp-\frac2{p\sqrt{1-p^2}}$. Z zerem: $x=Cp$. $\int\frac{-2\,dp}{p^2\sqrt{1-p^2}}=\frac{2\sqrt{1-p^2}}p$.`, ans: R`$$x=Cp+2\sqrt{1-p^2},\qquad y=\tfrac12xp+\arccos p$$ i zgubione ($p=0$): $y=\frac\pi2$. <small>Na kartce wydrukowali $\frac12xy$ bez primu. To literówka, bo inaczej nie jest to żaden znany typ.</small>` },
    { id: '8.2', q: R`$y=\tfrac12\left(y'-\dfrac1{y'}\right)x+(y')^2$`, src: 'kolos 23/24 (Łoś), zad. 2, 20 pkt', hot: 1, hint: R`$p-\varphi=\frac12\left(p+\frac1p\right)$. Wychodzi $\frac{dx}{dp}=\frac xp+\frac{4p^2}{p^2+1}$. Z zerem: $x=Cp$, potem $C'=\frac{4p}{p^2+1}$.`, ans: R`$$x=p\left(2\ln(p^2+1)+C\right),\qquad y=\tfrac12\left(p-\tfrac1p\right)x+p^2$$ Zgubionych brak, bo $p+\frac1p$ nigdy nie jest zerem.` },
    { id: '8.3', q: R`$y=3xy'+e^{-\sqrt{y'}}$`, src: 'lab 4, zajęcia 1', hint: R`$\frac{dx}{dp}+\frac{3}{2p}x=\frac{e^{-\sqrt p}}{4p\sqrt p}$. Z zerem: $x=Cp^{-3/2}$. W całce podstaw $t=\sqrt p$.`, ans: R`$$x=p^{-3/2}\left(C-\tfrac12(\sqrt p+1)e^{-\sqrt p}\right),\qquad y=3xp+e^{-\sqrt p}$$ oraz ($p=0$): $y=1$` },
    { id: '8.4', q: R`$y=x(y'-\operatorname{tg}y')+y'$`, src: 'lab 4, zajęcia 5', hint: R`$\operatorname{tg}p=(1-x\operatorname{tg}^2p)\,p'$, więc $\frac{dx}{dp}=-x\operatorname{tg}p+\operatorname{ctg}p$. Z zerem: $x=C\cos p$.`, ans: R`$$x=\cos p\left(\ln\left|\operatorname{tg}\tfrac p2\right|+C\right),\qquad y=x(p-\operatorname{tg}p)+p$$ oraz ($p=0$): $y=0$` }]
},
{
  id: '8b', name: 'Clairaut', short: 'C zamiast y′ i gotowe', freq: 'najłatwiejsze punkty',
  see: R`Lagrange, w którym przy $x$ stoi gołe $y'$: $\;y=xy'+\psi(y')$.`,
  recipe: [
    R`Rozwiązanie ogólne: wszędzie zamiast $y'$ wpisz $C$. Serio, to wszystko.`,
    R`Rozwiązanie osobliwe: wstaw $p=y'$ i policz $x=-\psi'(p)$.`,
    R`Wstaw ten $x$ do $y=xp+\psi(p)$.`,
    R`Jeśli się da, pozbądź się $p$.`],
  ex: { q: R`$y=xy'+\dfrac1{2y'}$`, src: 'lab 4, zajęcia', steps: [
    ['Ogólne', R`$$y=Cx+\frac1{2C}$$`, 'Zamiast y′ wpisałem C. Połowa zadania zrobiona w 5 sekund.'],
    ['Wypisuję ψ', R`$$\psi(p)=\frac1{2p},\qquad\psi'(p)=-\frac1{2p^2}$$`, 'ψ to wszystko, co stoi oprócz xy′.'],
    ['Liczę x', R`$$x=-\psi'(p)=\frac1{2p^2}$$`, 'Minus z minusem daje plus.'],
    ['Liczę y', R`$$y=xp+\frac1{2p}=\frac1{2p}+\frac1{2p}=\frac1p$$`, 'Wstawiam x do równania.'],
    ['Wyrzucam p', R`$$p=\frac1y\;\Rightarrow\;x=\frac{y^2}2\;\Rightarrow\;y^2=2x$$`, 'Z drugiego wyliczam p i wstawiam do pierwszego.']],
    ans: R`$y=Cx+\dfrac1{2C}$ oraz osobliwe $y^2=2x$` },
  trap: R`Samo $y=Cx+\dots$ to połowa punktów. Osobliwe też musi być.`,
  tasks: [
    { id: '8b.1', q: R`$y=xy'-(y')^3$`, src: 'lab 4, zajęcia', hint: R`$\psi=-p^3$, więc $x=3p^2$.`, ans: R`$$y=Cx-C^3,\qquad\text{osobliwe: }x=3p^2,\;y=2p^3$$` },
    { id: '8b.2', q: R`$y=xy'+(y')^3$`, src: 'lab 4, zad. 11', hint: R`$\psi=p^3$, więc $x=-3p^2$.`, ans: R`$$y=Cx+C^3,\qquad\text{osobliwe: }x=-3p^2,\;y=-2p^3$$` },
    { id: '8b.3', q: R`$y=xy'-\sin y'$`, src: 'lab 4, zajęcia', hint: R`$\psi=-\sin p$, więc $x=\cos p$.`, ans: R`$$y=Cx-\sin C,\qquad\text{osobliwe: }x=\cos p,\;y=p\cos p-\sin p$$` }]
},
{
  id: '9', name: 'II rząd, stałe współczynniki', short: 'r² + pr + q = 0', freq: '🔥 3 z 6 kolosów (z Eulerem)', hot: 1,
  see: R`Jest $y''$, a przy $y''$, $y'$, $y$ stoją same liczby: $\;y''+py'+qy=f(x)$.`,
  recipe: [
    R`Skreśl prawą stronę. Zamień $y''\to r^2$, $y'\to r$, $y\to1$. Rozwiąż równanie kwadratowe.`,
    R`Dwa różne $r$: $C_1e^{r_1x}+C_2e^{r_2x}$. Jedno podwójne: $(C_1+C_2x)e^{rx}$. Zespolone $\alpha\pm\omega i$: $e^{\alpha x}(C_1\cos\omega x+C_2\sin\omega x)$.`,
    R`Prawą stronę podziel na kawałki. Do każdego zgadnij to samo, tylko z literkami: wielomian → wielomian tego stopnia, $e^{ax}\to Ae^{ax}$, $\sin$ lub $\cos$ → $A\cos+B\sin$ (zawsze oba!).`,
    R`<b>Rezonans:</b> jeśli zgadywane już siedzi w punkcie 2, domnóż przez $x$. (Podwójne $r$: przez $x^2$.)`,
    R`Policz $y'$, $y''$, wstaw, porównaj liczby przy tym samym. Wyjdą literki.`,
    R`Zsumuj: punkt 2 + wszystkie kawałki.`],
  ex: { q: R`$y''+3y'=2x^2+1+\cos x$`, src: 'kolos 2021 (Woźniak), zad. 2', steps: [
    ['Równanie na r', R`$$r^2+3r=0\;\Rightarrow\;r(r+3)=0\;\Rightarrow\;r=0,\;r=-3$$`, 'y″ to r², 3y′ to 3r, samego y nie ma, więc nic.'],
    ['Część z zerem', R`$$y_0=C_1+C_2e^{-3x}$$`, 'e⁰ˣ = 1, więc zostaje samo C₁.'],
    ['Zgaduję do 2x²+1', R`$$y_1=x(ax^2+bx+c)=ax^3+bx^2+cx$$`, 'Zwykle dałbym ax²+bx+c. Ale stała c już siedzi w y₀ (to C₁)! Rezonans, więc mnożę przez x.'],
    ['Pochodne i wstawiam', R`$$y_1'=3ax^2+2bx+c,\quad y_1''=6ax+2b$$ $$6ax+2b+9ax^2+6bx+3c=2x^2+1$$`, 'y″ plus 3 razy y′.'],
    ['Porównuję', R`$$\begin{aligned}x^2:&\;9a=2\\x:&\;6a+6b=0\\1:&\;2b+3c=1\end{aligned}\;\Rightarrow\;a=\tfrac29,\;b=-\tfrac29,\;c=\tfrac{13}{27}$$`, 'Przy x² musi być tyle samo po obu stronach, przy x tyle samo i tak dalej.'],
    ['Zgaduję do cos x', R`$$y_2=A\cos x+B\sin x$$`, 'Zawsze oba, nawet jak w zadaniu jest sam cos. Rezonansu nie ma, bo r nie jest ±i.'],
    ['Pochodne i wstawiam', R`$$y_2''+3y_2'=(-A+3B)\cos x+(-B-3A)\sin x=\cos x$$`, 'Policz spokojnie i pogrupuj: osobno cos, osobno sin.'],
    ['Porównuję', R`$$\begin{cases}-A+3B=1\\-B-3A=0\end{cases}\Rightarrow A=-\tfrac1{10},\;B=\tfrac3{10}$$`, 'Przy sin po prawej jest 0.'],
    ['Zbieram', R`$$y=C_1+C_2e^{-3x}+\tfrac29x^3-\tfrac29x^2+\tfrac{13}{27}x-\tfrac1{10}\cos x+\tfrac3{10}\sin x$$`, 'y₀ + y₁ + y₂. Koniec.']],
    ans: R`$y=C_1+C_2e^{-3x}+\frac29x^3-\frac29x^2+\frac{13}{27}x-\frac1{10}\cos x+\frac3{10}\sin x$` },
  trap: R`Rezonans. Zanim zaczniesz liczyć literki, ZAWSZE porównaj zgadywane z częścią z zerem.`,
  tasks: [
    { id: '9.1', q: R`$y''-y=\cosh x+\sin x$`, src: 'kolos 21/22 (Łoś), zad. 2', hot: 1, hint: R`$\cosh x=\frac12e^x+\frac12e^{-x}$, a $r=\pm1$. Rezonans dwa razy! Zgaduj $Axe^x+Bxe^{-x}$ i osobno sin/cos.`, ans: R`$A=\frac14,\;B=-\frac14$, z sinusa $-\frac12\sin x$: $$y=C_1e^x+C_2e^{-x}+\tfrac14xe^x-\tfrac14xe^{-x}-\tfrac12\sin x$$ (dwa środkowe to $\frac12x\sinh x$)` },
    { id: '9.2', q: R`$y''+3y'=3+9x^2-\sin x$`, src: 'lab 5, zajęcia 6', hot: 1, hint: R`Bliźniak przykładu. Znowu $x(ax^2+bx+c)$.`, ans: R`$$y=C_1+C_2e^{-3x}+x^3-x^2+\tfrac53x+\tfrac3{10}\cos x+\tfrac1{10}\sin x$$` },
    { id: '9.3', q: R`$y''-4y'+4y=e^x+x^2$`, src: 'lab 5, zad. 2', hint: R`$r=2$ podwójne. Rezonansu nie ma, bo prawa strona to $e^x$, nie $e^{2x}$.`, ans: R`$$y=(C_1+C_2x)e^{2x}+e^x+\tfrac14x^2+\tfrac12x+\tfrac38$$` },
    { id: '9.4', q: R`$y''+y=\sin x-\cos x+x$`, src: 'lab 5, zajęcia 2', hint: R`$r=\pm i$, więc sin i cos już są. Zgaduj $x(A\cos x+B\sin x)$.`, ans: R`$$y=C_1\cos x+C_2\sin x-\tfrac12x\cos x-\tfrac12x\sin x+x$$` },
    { id: '9.5', q: R`$y''-4y'-5y=e^{-x}(3x^2+1)$`, src: 'lab 5, zajęcia 4', hint: R`$r=5,\,-1$. Rezonans z $e^{-x}$: zgaduj $e^{-x}(ax^3+bx^2+cx)$.`, ans: R`$$y=C_1e^{5x}+C_2e^{-x}-e^{-x}\left(\tfrac16x^3+\tfrac1{12}x^2+\tfrac7{36}x\right)$$` }]
},
{
  id: '10', name: 'Euler', short: 'x² y″ + x y′ + y', freq: 'kolos 2021',
  see: R`Przy $y''$ stoi $x^2$, przy $y'$ stoi $x$, przy $y$ liczba: $\;x^2y''+p\,xy'+q\,y=f(x)$.`,
  recipe: [
    R`Podstaw $x=e^u$, czyli $u=\ln x$.`,
    R`Zamień z automatu: $x^2y''+p\,xy'+qy\;\to\;y''+(p-1)y'+qy$. (Od $p$ odejmij 1!)`,
    R`Po prawej za $x$ wstaw $e^u$: $x^3\to e^{3u}$, liczba zostaje liczbą.`,
    R`Rozwiąż schematem 9 ze zmienną $u$.`,
    R`Wróć: $e^{ku}\to x^k$, $\;u\to\ln x$.`],
  ex: { q: R`$x^2y''-xy'+2=x^3$`, src: 'kolos 2021 (Woźniak?), zad. 2', steps: [
    ['Porządkuję', R`$$x^2y''-xy'=x^3-2$$`, 'Uwaga, to 2 stoi bez y! Leci na prawo.'],
    ['Podstawiam x = eᵘ', R`$$p=-1\;\Rightarrow\;y''+(-1-1)y'=e^{3u}-2\;\Rightarrow\;y''-2y'=e^{3u}-2$$`, 'Od −1 odejmuję 1, wychodzi −2. x³ zamieniam na e³ᵘ. Primy są teraz po u.'],
    ['Równanie na r', R`$$r^2-2r=0\;\Rightarrow\;r=0,\;r=2\;\Rightarrow\;y_0=C_1+C_2e^{2u}$$`, 'Schemat 9.'],
    ['Zgaduję do e³ᵘ', R`$$y_1=Ae^{3u}:\quad9A-6A=1\;\Rightarrow\;A=\tfrac13$$`, 'r = 3 nie występuje, więc bez rezonansu.'],
    ['Zgaduję do −2', R`$$y_2=Bu:\quad0-2B=-2\;\Rightarrow\;B=1$$`, 'Stała już siedzi w y₀ (C₁), więc rezonans i mnożę przez u.'],
    ['Zbieram', R`$$y=C_1+C_2e^{2u}+\tfrac13e^{3u}+u$$`, 'Jeszcze w zmiennej u.'],
    ['Wracam do x', R`$$y=C_1+C_2x^2+\tfrac13x^3+\ln x$$`, 'e²ᵘ to x², e³ᵘ to x³, a u to ln x.']],
    ans: R`$y=C_1+C_2x^2+\frac13x^3+\ln x$` },
  trap: R`Zgadujesz w zmiennej $u$, nie w $x$! Rezonans dla $x$ to domnożenie przez $u=\ln x$.`,
  tasks: [
    { id: '10.1', q: R`$x^2y''-xy'+1=x^2$`, src: 'lab 5, zad. 7', hot: 1, hint: R`$y''-2y'=e^{2u}-1$. Rezonans z obu stron: $Aue^{2u}$ i $Bu$.`, ans: R`$$y=C_1+C_2x^2+\tfrac12x^2\ln x+\tfrac12\ln x$$` },
    { id: '10.2', q: R`$x^2y''+xy'-y=x$`, src: 'lab 5, zad. 5', hint: R`$y''-y=e^u$, $r=\pm1$, rezonans: $Aue^u$.`, ans: R`$$y=C_1x+\frac{C_2}x+\tfrac12x\ln x$$` },
    { id: '10.3', q: R`$x^2y''+3xy'+5y=0$`, src: 'lab 5, zajęcia', hint: R`$r^2+2r+5=0$, $r=-1\pm2i$.`, ans: R`$$y=\frac1x\left(C_1\cos(2\ln x)+C_2\sin(2\ln x)\right)$$` },
    { id: '10.4', q: R`$x^2y''-4xy'+4y=0$`, src: 'lab 5, zajęcia', hint: R`$r^2-5r+4=0$.`, ans: R`$$y=C_1x+C_2x^4$$` },
    { id: '10.5', q: R`$x^2y''-xy'+y=0$`, src: 'lab 5, zajęcia', hint: R`$r=1$ podwójne, więc $(C_1+C_2u)e^u$.`, ans: R`$$y=(C_1+C_2\ln x)\,x$$` }]
},
{
  id: '11', name: 'Do których przestrzeni należy f', short: 'tabelka tak / nie', freq: '🔥 6 z 6 kolosów, pewniak', hot: 1,
  see: R`„Do których z poniższych przestrzeni należy funkcja $f$?” i lista: $H^1$, $H^1_0$, $W^{1,\infty}$, $L^\infty$…`,
  recipe: [
    R`Rozpisz $f$ na kawałki bez modułów. Pod modułem minus? Zmień znak.`,
    R`<b>Sklejenia $f$:</b> czy wartości z lewej i z prawej się zgadzają? Skok $\Rightarrow$ odpada wszystko oprócz $L^{\dots}$.`,
    R`Policz $f'$ na kawałkach. Sprawdź, czy nie ucieka do $\infty$.`,
    R`<b>Brzegi:</b> czy $f=0$ na obu końcach? Tylko to jest potrzebne dla zera na dole ($H^1_0$).`,
    R`<b>Sklejenia $f'$:</b> skok (dziubek) $\Rightarrow$ odpada $H^2$, $W^{2,\dots}$ i $C^1$.`,
    R`Odczytaj z tabelki pod spodem.`],
  extra: R`<table class="tab"><thead><tr><th>Przestrzeń</th><th>TAK, jeśli</th></tr></thead><tbody>
<tr><td>$L^\infty$</td><td>$f$ nie ucieka do $\infty$ (skoki wolno)</td></tr>
<tr><td>$L^1,\;L^1_{loc}$</td><td>$\int|f|$ skończona (skoki wolno, $\ln x$ też wolno). „loc”: brzeg w ogóle nie przeszkadza</td></tr>
<tr><td>$W^{1,1}$</td><td>$f$ bez skoków i $\int|f'|<\infty$</td></tr>
<tr><td>$H^1$</td><td>$f$ bez skoków i $\int(f')^2<\infty$</td></tr>
<tr><td>$W^{1,\infty}$</td><td>$f$ bez skoków i $f'$ nie ucieka do $\infty$</td></tr>
<tr><td>$H^1_0,\;W^{1,1}_0$</td><td>jest w $H^1$ (w $W^{1,1}$) i $f=0$ na obu końcach</td></tr>
<tr><td>$H^2,\;W^{2,1}$</td><td>jak wyżej i $f'$ też bez skoków, a $f''$ całkowalna (z kwadratem dla $H^2$)</td></tr>
<tr><td>$C^0\;/\;C^1$</td><td>$f$ bez skoków / $f$ i $f'$ bez skoków</td></tr></tbody></table>
<p>Szybkie całki na $(0,1)$: $\;\frac1{x^a}$ jest skończona tylko dla $a<1$. Czyli $\frac1x$ NIE, $\frac1{\sqrt x}$ TAK, ale $\left(\frac1{\sqrt x}\right)^2=\frac1x$ NIE.</p>`,
  ex: { q: R`$\Omega=(-1,1)$, $\;f(x)=\begin{cases}\big||3x-3|-3\big|&x\le0\\x^3&x>0\end{cases}$. Czy $f\in H^1,\;H^1_0,\;H^2,\;W^{1,\infty}$?`, src: 'kolos 2021 (Woźniak?), zad. 3', steps: [
    ['Rozbrajam moduły', R`$$x\le0:\quad3x-3<0\Rightarrow|3x-3|=3-3x$$ $$|3-3x-3|=|-3x|=-3x$$`, 'Od środka. Dla x ujemnego 3x−3 jest ujemne, więc zmieniam znak. Potem −3x jest dodatnie, więc moduł znika.'],
    ['Czysta postać', R`$$f(x)=\begin{cases}-3x&x\le0\\x^3&x>0\end{cases}$$`, 'Teraz dopiero widać, co to jest.'],
    ['Sklejenie f w zerze', R`$$\text{lewa: }-3\cdot0=0,\qquad\text{prawa: }0^3=0\;\checkmark$$`, 'Bez skoku. Gramy dalej.'],
    ['Pochodna', R`$$f'(x)=\begin{cases}-3&x<0\\3x^2&x>0\end{cases}$$`, 'Największa wartość to 3. Nic nie ucieka do nieskończoności.'],
    ['H¹ i W¹,∞', R`$$\int(f')^2<\infty\Rightarrow H^1\;\text{TAK}\qquad f'\text{ ograniczona}\Rightarrow W^{1,\infty}\;\text{TAK}$$`, 'Ograniczona funkcja na skończonym przedziale zawsze ma skończoną całkę.'],
    ['Brzegi', R`$$f(-1)=3\neq0\;\Rightarrow\;H^1_0\;\text{NIE}$$`, 'Wystarczy jeden koniec różny od zera.'],
    ['Sklejenie f′ w zerze', R`$$\text{lewa: }-3,\qquad\text{prawa: }0\;\Rightarrow\;H^2\;\text{NIE}$$`, 'Dziubek. Pochodna skacze, więc drugiej już „normalnej” nie ma.']],
    ans: R`$H^1$ TAK, $H^1_0$ NIE, $H^2$ NIE, $W^{1,\infty}$ TAK` },
  trap: R`Na kolosie pisz powód przy każdym TAK i NIE. Jedno zdanie wystarczy: „skok w $x=1$”, „$f(-1)=3\neq0$”.`,
  tasks: [
    { id: '11.1', q: R`$\Omega=(0,3)$, $\;f=\begin{cases}2\ln x&x<1\\x^2-1&1\le x<2\\3&x>2\end{cases}$. Czy $W^{1,1},\;H^1_0,\;L^\infty,\;W^{1,\infty}$?`, src: 'kolos 2021 (Podsiadło) i lab 7', hot: 1, hint: R`Sklejenia są OK. Ale co robi $\ln x$ i $\frac2x$ przy zerze?`, ans: R`$f'=\frac2x$ i $\int_0^1\frac2x=\infty$, a $\ln x\to-\infty$. <b>Do żadnej.</b>` },
    { id: '11.2', q: R`$\Omega=(-2,2)$, $\;f=x^2\operatorname{sgn}x$. Czy $H^1,\;H^1_0,\;H^2,\;W^{1,\infty}$?`, src: 'kolos 2021 (Woźniak) i lab 7', hot: 1, hint: R`$f=-x^2$ dla $x<0$ i $x^2$ dla $x>0$. Wtedy $f'=2|x|$.`, ans: R`$f'=2|x|$ bez skoku, $f''=\pm2$ ograniczona, $f(2)=4$. <br>$H^1$ TAK, $H^1_0$ NIE, $H^2$ TAK, $W^{1,\infty}$ TAK` },
    { id: '11.3', q: R`$\Omega=(-1,1)$, $\;f=\begin{cases}x-\sin x&x<0\\-x^2+e^x-x-1&0\le x<1\end{cases}$. Czy $C^1,\;H^1,\;H^1_0,\;W^{1,\infty}$?`, src: 'kolos 2021 (Łoś), zad. 3', hot: 1, hint: R`Wstaw 0 do $f$ i do $f'$ z obu stron.`, ans: R`$f$: $0=0$. $f'$: $1-\cos0=0$ i $-0+1-1=0$. $f(-1)=-1+\sin1\neq0$. <br>$C^1$ TAK, $H^1$ TAK, $H^1_0$ NIE, $W^{1,\infty}$ TAK` },
    { id: '11.4', q: R`$\Omega=(-1,1)$, $\;f=\begin{cases}-\sin x&x\le0\\\big||x-1|-1\big|&x>0\end{cases}$. Czy $C^0,\;C^1,\;H^1,\;H^2$?`, src: 'kolos 21/22 (Łoś), zad. 3', hot: 1, hint: R`Dla $0<x<1$: $|x-1|=1-x$, więc całość to $|-x|=x$.`, ans: R`$f(0)=0$ z obu stron. $f'$: z lewej $-1$, z prawej $1$ (dziubek). <br>$C^0$ TAK, $C^1$ NIE, $H^1$ TAK, $H^2$ NIE` },
    { id: '11.5', q: R`$\Omega=(0,3)$, $\;f=\begin{cases}\ln x&x<1\\|x-2|&x\ge1\end{cases}$. Czy $L^1_{loc},\;L^\infty,\;W^{1,1},\;H^2$?`, src: 'kolos 23/24 (Łoś), zad. 3, 20 pkt', hot: 1, hint: R`Sprawdź sklejenie w 1: $\ln1$ kontra $|1-2|$.`, ans: R`W $x=1$ skok z 0 na 1. $\ln x\to-\infty$ przy zerze. <br>$L^1_{loc}$ TAK, $L^\infty$ NIE, $W^{1,1}$ NIE, $H^2$ NIE` },
    { id: '11.6', q: R`$\Omega=(-1,2)$, $\;f=\begin{cases}|x|&x<1\\\frac12x^2&x\ge1\end{cases}$. Czy $L^1,\;H^1_0,\;W^{2,1},\;W^{1,\infty}$?`, src: 'lab 7, zad. 5', hint: R`Sklejenie w 1.`, ans: R`W $x=1$: $1$ kontra $\frac12$, skok. <br>$L^1$ TAK, reszta NIE` },
    { id: '11.7', q: R`$\Omega=(-1,1)$, $\;f=\sqrt{1-x^2}$. Czy $W^{1,1},\;W^{1,1}_0,\;W^{1,\infty},\;H^1_0$?`, src: 'lab 7, zad. 6', hint: R`$f'=\frac{-x}{\sqrt{1-x^2}}$. Przy brzegu to jak $\frac1{\sqrt t}$, a kwadrat jak $\frac1t$.`, ans: R`$W^{1,1}$ TAK, $W^{1,1}_0$ TAK (zera na końcach), $W^{1,\infty}$ NIE, $H^1_0$ NIE (kwadrat pochodnej ma całkę $\infty$)` }]
},
{
  id: '12', name: 'Pochodne dystrybucyjne w 1D', short: 'skok = delta', freq: '🔥 na każdym kolosie coś z dystrybucji', hot: 1,
  see: R`„Policz dwie pierwsze pochodne dystrybucyjne. Czy są regularne?”`,
  recipe: [
    R`Rozpisz $f$ na kawałki bez modułów.`,
    R`Policz zwykłą pochodną na każdym kawałku.`,
    R`W każdym punkcie sklejenia policz skok: <b>prawa minus lewa</b>. Skok $s$ w punkcie $a$ dopisuje $+s\,\delta_a$.`,
    R`Drugą pochodną licz tak samo, ale patrz na skoki $f'$.`,
    R`Regularna = nie ma żadnej delty. Jest delta = nieregularna.`],
  ex: { q: R`$f(x)=|x^2-4|$ na $\Omega=(-4,4)$. Policz $f'$, $f''$. Czy są regularne?`, src: 'kolos 2021 (Woźniak), zad. 4', steps: [
    ['Rozpisuję na kawałki', R`$$f=\begin{cases}x^2-4&x<-2\\4-x^2&-2<x<2\\x^2-4&x>2\end{cases}$$`, 'Między −2 a 2 pod modułem jest minus, więc tam zmieniam znak.'],
    ['Skoki f', R`$$f(-2)=0\text{ z obu stron},\quad f(2)=0\text{ z obu stron}$$`, 'Nie ma skoków, więc w f′ nie będzie delt.'],
    ['Pierwsza pochodna', R`$$f'=\begin{cases}2x&x<-2\\-2x&-2<x<2\\2x&x>2\end{cases}$$`, 'Zwykłe pochodne na kawałkach. Bez delt, więc regularna.'],
    ['Skok f′ w −2', R`$$\underbrace{-2\cdot(-2)}_{\text{prawa}=4}-\underbrace{2\cdot(-2)}_{\text{lewa}=-4}=8$$`, 'Prawa minus lewa. Zawsze w tej kolejności.'],
    ['Skok f′ w 2', R`$$\underbrace{2\cdot2}_{4}-\underbrace{(-2\cdot2)}_{-4}=8$$`, 'To samo.'],
    ['Druga pochodna', R`$$f''=\begin{cases}2&|x|>2\\-2&|x|<2\end{cases}\;+\;8\delta_{-2}+8\delta_2$$`, 'Zwykła pochodna kawałków plus delty ze skokami.'],
    ['Odpowiadam', R`$$f'\text{ regularna},\qquad f''\text{ nieregularna (są delty)}$$`, 'Koniec zadania.']],
    ans: R`$f'=\pm2x$ (regularna), $\;f''=\pm2+8\delta_{-2}+8\delta_2$ (nieregularna)` },
  trap: R`Jeśli już samo $f$ ma skok, to delta jest w $f'$, a w $f''$ pojawia się $\delta'$.`,
  tasks: [
    { id: '12.1', q: R`$f(x)=\big||2x|-3\big|$ na $(-2,2)$. Policz $f'$, $f''$.`, src: 'kolos 2021 (Woźniak?), zad. 4', hot: 1, hint: R`Sklejenia w $-\frac32,\;0,\;\frac32$. Kawałki: $-2x-3,\;3+2x,\;3-2x,\;2x-3$.`, ans: R`$f'=-2,\;2,\;-2,\;2$ na kolejnych kawałkach (regularna). $$f''=4\delta_{-3/2}-4\delta_0+4\delta_{3/2}$$ (nieregularna)` },
    { id: '12.2', q: R`$f(x)=\big||x|-1\big|$ na $(-2,2)$. Policz $f'$, $f''$.`, src: 'lab 6, zad. 5', hint: R`Sklejenia w $-1,\,0,\,1$.`, ans: R`$f'=-1,\;1,\;-1,\;1$ (regularna), $\;f''=2\delta_{-1}-2\delta_0+2\delta_1$ (nieregularna)` },
    { id: '12.3', q: R`Na $(0,3)$: $\;f=\begin{cases}\ln x+1&x<1\\-x^2+3x-1&1\le x<2\\2-e^{x-2}&x\ge2\end{cases}$. Policz $f'$, $f''$.`, src: 'lab 6, zad. 6', hint: R`Sprawdź skoki $f$ i $f'$ w 1 i w 2. Może ich nie być!`, ans: R`$f'=\frac1x,\;-2x+3,\;-e^{x-2}$. Skoków $f'$ brak ($1=1$ i $-1=-1$). $f''=-\frac1{x^2},\;-2,\;-e^{x-2}$. <br>Obie regularne, zero delt.` },
    { id: '12.4', q: R`Kiedy zwykłe pochodne nie wystarczają i trzeba dystrybucyjnych?`, src: 'kolos 2021 (Podsiadło), zad. 1, 2 pkt', hint: R`Jedno zdanie, naucz się na pamięć.`, ans: R`„Gdy funkcja nie jest różniczkowalna w zwykłym sensie, np. ma skok albo dziubek (jak $|x|$ w zerze).”` }]
},
{
  id: '12b', name: 'Znajdź F takie, że F′ = T', short: 'całkowanie dystrybucji', freq: 'kolos 21/22 (Łoś)',
  see: R`$\langle T,\phi\rangle$ to suma: jakieś $\phi(1)$, $\phi'(2)$ i całki z $\phi$. Masz znaleźć $F$, że $F'=T$.`,
  recipe: [
    R`Przetłumacz $T$ na delty: $\phi(a)\to\delta_a$, $\;\phi'(a)\to-\delta_a'$ (minus!), $\;\int g\phi\to$ funkcja $g$.`,
    R`Całkuj każdy kawałek: $\delta_a\to H(x-a)$ (schodek: 0 przed $a$, 1 za $a$), $\;\delta_a'\to\delta_a$, funkcja $g\to$ zwykła całka.`,
    R`Funkcję podaną na kawałku całkuj od lewej do prawej, tak żeby wynik nie miał skoków.`,
    R`Dodaj $+C$.`],
  ex: { q: R`$\Omega=(0,3)$, $\;\langle T,\phi\rangle=-\phi(1)+2\phi(2)+\int_0^32x\,\phi\,dx-\int_1^2\sin x\,\phi\,dx$. Znajdź $F$: $F'=T$.`, src: 'kolos 21/22 (Łoś), zad. 5.1', steps: [
    ['Tłumaczę na delty', R`$$T=-\delta_1+2\delta_2+2x-g(x),\qquad g=\begin{cases}\sin x&1<x<2\\0&\text{poza tym}\end{cases}$$`, '−φ(1) to −δ₁, 2φ(2) to 2δ₂. Całka z 2xφ to po prostu funkcja 2x.'],
    ['Całkuję delty', R`$$-\delta_1\to-H(x-1),\qquad2\delta_2\to2H(x-2)$$`, 'H(x−1) to schodek: 0 przed jedynką, 1 za jedynką.'],
    ['Całkuję 2x', R`$$2x\to x^2$$`, 'Zwykła całka.'],
    ['Całkuję −sin na (1,2)', R`$$-\int_1^x\sin t\,dt=\cos x-\cos1$$`, 'Przed 1 jest 0. W środku liczę od 1 do x.'],
    ['A za dwójką?', R`$$x>2:\quad\cos2-\cos1$$`, 'Funkcja się skończyła, więc całka stoi w miejscu na ostatniej wartości.'],
    ['Zbieram', R`$$F=x^2-H(x-1)+2H(x-2)+\begin{cases}0&x<1\\\cos x-\cos1&1<x<2\\\cos2-\cos1&x>2\end{cases}+C$$`, 'Dodaję wszystko i dopisuję C.']],
    ans: R`$F=x^2-H(x-1)+2H(x-2)+G(x)+C$, gdzie $G=0,\;\cos x-\cos1,\;\cos2-\cos1$ na kolejnych kawałkach. Regularna, bo to zwykła funkcja.` },
  trap: R`$\phi'(2)$ to MINUS $\delta_2'$. Znak się odwraca, bo $\langle\delta',\phi\rangle=-\phi'$.`,
  tasks: [
    { id: '12b.1', q: R`$\Omega=(0,3)$, $\;\langle F,\phi\rangle=\int_0^3f\phi\,dx+\phi(1)-2\phi'(2)$, $\;f=\begin{cases}x^2-1&x<1\\|x-2|&x\ge1\end{cases}$. Znajdź $T$: $T'=F$. Czy $T$ regularna?`, src: 'lab 6, zad. 9', hot: 1, hint: R`$F=f+\delta_1+2\delta_2'$. Całkę z $f$ sklejaj bez skoków: zacznij od $\frac{x^3}3-x$.`, ans: R`$$T=G(x)+H(x-1)+2\delta_2+C$$ $$G=\begin{cases}\frac{x^3}3-x&x<1\\-\frac{13}6+2x-\frac{x^2}2&1<x<2\\-\frac16+\frac{(x-2)^2}2&x>2\end{cases}$$ Nieregularna, bo została delta.` }]
},
{
  id: '13', name: 'Pochodna dystrybucyjna w 2D', short: 'środek + skok po krzywej', freq: '🔥 u Łosia zawsze, 15 pkt', hot: 1,
  see: R`$f(x,y)$ na kwadracie, inny wzór w środku koła i poza nim (albo $\operatorname{sgn}$, moduł). „Policz $\frac{\partial f}{\partial x}$”.`,
  recipe: [
    R`Policz zwykłą pochodną na każdym kawałku. Nazwij ją $g$.`,
    R`Znajdź krzywą sklejenia. Policz skok: $s=f_{\text{zewn}}-f_{\text{wewn}}$ na tej krzywej.`,
    R`Normalna na zewnątrz: dla koła o promieniu 1 to po prostu $\nu=(x,y)$. Dla prostej $x=0$ (z lewej na prawą) to $(1,0)$.`,
    R`Wpisz do gotowca: $$\Big\langle\frac{\partial f}{\partial x},\phi\Big\rangle=\iint_\Omega g\,\phi\,dxdy+\int_{\text{krzywa}}s\cdot\nu_x\cdot\phi\,dl$$`,
    R`Skok $=0$? Drugiej całki nie ma i pochodna jest regularna. Dla $\frac{\partial f}{\partial y}$ bierzesz $\nu_y$.`],
  ex: { q: R`$\Omega=(-1,1)^2$, $\;f=\begin{cases}\max(0,x)^2&x^2+y^2<1\\-\max(0,x)^2&x^2+y^2\ge1\end{cases}$. Policz $\dfrac{\partial f}{\partial x}$.`, src: 'kolos 23/24 (Łoś), zad. 5, 15 pkt', steps: [
    ['Rozbrajam max', R`$$\max(0,x)^2=\begin{cases}x^2&x>0\\0&x\le0\end{cases}$$`, 'Po lewej połowie kwadratu f jest po prostu zerem. Mniej roboty.'],
    ['Pochodna w kawałkach', R`$$g=\begin{cases}2x&x>0,\;\text{w kole}\\-2x&x>0,\;\text{poza kołem}\\0&x\le0\end{cases}$$`, 'Zwykła pochodna po x.'],
    ['Czy jest skok na x = 0?', R`$$0^2=0\;\Rightarrow\;\text{brak}$$`, 'x² i 0 spotykają się w zerze bez skoku.'],
    ['Skok na okręgu', R`$$s=f_{\text{zewn}}-f_{\text{wewn}}=-x^2-x^2=-2x^2\quad(x>0)$$`, 'Na zewnątrz minus w środku. Dla x ≤ 0 skok to 0.'],
    ['Normalna', R`$$\nu=(x,y)\;\Rightarrow\;\nu_x=x$$`, 'Okrąg o promieniu 1: normalna to po prostu punkt.'],
    ['Wpisuję do gotowca', R`$$\Big\langle\frac{\partial f}{\partial x},\phi\Big\rangle=\iint_\Omega g\,\phi\,dxdy-2\int_{\Gamma}x^3\phi\,dl$$`, 's · νx = −2x² · x = −2x³. Γ to prawa połowa okręgu.'],
    ['Można rozpisać w kątach', R`$$-2\int_{-\pi/2}^{\pi/2}\cos^3\theta\;\phi(\cos\theta,\sin\theta)\,d\theta$$`, 'x = cos θ, dl = dθ. Nieobowiązkowe, ale ładnie wygląda.']],
    ans: R`$\iint_\Omega g\,\phi\,dxdy-2\int_\Gamma x^3\phi\,dl$, gdzie $\Gamma$: $x^2+y^2=1,\;x>0$. Nieregularna.` },
  trap: R`Brzeg kwadratu ignorujesz, bo $\phi$ jest tam zerem. Liczą się tylko krzywe w środku.`,
  tasks: [
    { id: '13.1', q: R`$\Omega=(-1,1)^2$, $\;f=|x-y|^2$. Policz $\frac{\partial f}{\partial x}$ i $\frac{\partial f}{\partial y}$.`, src: 'kolos 2021 (Łoś), zad. 5', hot: 1, hint: R`Kwadrat zjada moduł: $|x-y|^2=(x-y)^2$.`, ans: R`Gładka funkcja, więc zwykłe pochodne: $\frac{\partial f}{\partial x}=2(x-y)$, $\;\frac{\partial f}{\partial y}=-2(x-y)$. Regularne.` },
    { id: '13.2', q: R`$\Omega=(-1,1)^2$, $\;f=\sin|x|+|y|$. Policz $\frac{\partial f}{\partial x}$ i $\frac{\partial f}{\partial y}$.`, src: 'kolos 21/22 (Łoś), zad. 5.2', hot: 1, hint: R`Są dziubki, ale nie ma skoków. Pochodna $|x|$ to $\operatorname{sgn}x$.`, ans: R`Bez skoków, więc bez całki po krzywej: $\frac{\partial f}{\partial x}=\operatorname{sgn}x\cdot\cos x$, $\;\frac{\partial f}{\partial y}=\operatorname{sgn}y$. Regularne. <br><small>Zdjęcie jest nieczytelne. Jeśli było $\sin(|x|+|y|)$, to $\operatorname{sgn}x\cdot\cos(|x|+|y|)$ i analogicznie po $y$.</small>` },
    { id: '13.3', q: R`$\Omega=(-1,1)^2$, $\;f=\begin{cases}x+y^2&x^2+y^2<1\\0&x^2+y^2\ge1\end{cases}$. Policz obie pochodne.`, src: 'lab 6, zad. 7', hot: 1, hint: R`Skok: $0-(x+y^2)$. Normalna $(x,y)$. $K$ to koło, $\Gamma$ to cały okrąg.`, ans: R`$$\frac{\partial f}{\partial x}:\;\iint_K\phi\,dxdy-\int_\Gamma(x+y^2)\,x\,\phi\,dl$$ $$\frac{\partial f}{\partial y}:\;\iint_K2y\,\phi\,dxdy-\int_\Gamma(x+y^2)\,y\,\phi\,dl$$` },
    { id: '13.4', q: R`$\Omega=(-1,1)^2$, $\;f=\operatorname{sgn}x+\operatorname{sgn}y$. Policz $\frac{\partial f}{\partial x}$.`, src: 'lab 6, zadanie z teorii', hint: R`Na kawałkach pochodna 0. Skok na prostej $x=0$: z $-1$ na $1$.`, ans: R`$$2\int_{-1}^1\phi(0,y)\,dy$$` },
    { id: '13.5', q: R`$\Omega=(0,\pi)^2$, $\;f=\sin|x+y|$. Policz obie pochodne.`, src: 'lab 6, zad. 8', hint: R`Podchwytliwe. Jaki znak ma $x+y$ na tej dziedzinie?`, ans: R`$x+y>0$ zawsze, moduł nic nie robi. Obie pochodne to $\cos(x+y)$. Regularne.` }]
},
{
  id: '14', name: 'MRS: układ równań', short: 'pochodne → różnice', freq: '2 z 6 kolosów (Woźniak)',
  see: R`„Wyprowadź układ równań MRS”. Równanie z $u''$, $u'$, $u$ i warunki na brzegach.`,
  recipe: [
    R`Siatka: $h=\frac{b-a}n$, $\;x_i=a+ih$, $\;i=0,\dots,n$. Piszesz $u_i$ zamiast $u(x_i)$.`,
    R`Wklej: $u''\to\dfrac{u_{i-1}-2u_i+u_{i+1}}{h^2}$, $\quad u'\to\dfrac{u_{i+1}-u_{i-1}}{2h}$, $\quad u\to u_i$, $\quad x\to x_i$.`,
    R`Pogrupuj: co stoi przy $u_{i-1}$, co przy $u_i$, co przy $u_{i+1}$. To równanie jest dla $i=1,\dots,n-1$.`,
    R`Brzeg z samym $u$: wpisz wprost, np. $u_0=2$.`,
    R`Brzeg z $u'$: lewy koniec $u'\to\frac{u_1-u_0}h$, prawy koniec $u'\to\frac{u_n-u_{n-1}}h$.`,
    R`Zapisz macierz: pierwszy i ostatni wiersz to brzegi, w środku trzy liczby na ukos.`],
  ex: { q: R`$2u''-(x^2-1)u'+3u=\cos x+2$ na $(-1,1)$, $\;u(-1)=2,\;\;u(1)+u'(1)=3$`, src: 'kolos 2021 (Woźniak?), zad. 5', steps: [
    ['Siatka', R`$$h=\frac2n,\qquad x_i=-1+ih,\qquad i=0,\dots,n$$`, 'Przedział ma długość 2, dzielę go na n kawałków.'],
    ['Wklejam różnice', R`$$2\,\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}-(x_i^2-1)\frac{u_{i+1}-u_{i-1}}{2h}+3u_i=\cos x_i+2$$`, 'Zero myślenia: podmieniam u″, u′, u oraz x.'],
    ['Co stoi przy uᵢ₋₁', R`$$A_i=\frac2{h^2}+\frac{x_i^2-1}{2h}$$`, 'Minus przed nawiasem i minus przed uᵢ₋₁ dają plus.'],
    ['Co stoi przy uᵢ', R`$$B_i=-\frac4{h^2}+3$$`, '2 razy −2 to −4. I trójka z 3u.'],
    ['Co stoi przy uᵢ₊₁', R`$$D_i=\frac2{h^2}-\frac{x_i^2-1}{2h}$$`, 'Tu zostaje minus.'],
    ['Równania w środku', R`$$A_iu_{i-1}+B_iu_i+D_iu_{i+1}=\cos x_i+2,\qquad i=1,\dots,n-1$$`, 'To jest n−1 równań.'],
    ['Lewy brzeg', R`$$u_0=2$$`, 'Podane wprost.'],
    ['Prawy brzeg', R`$$u_n+\frac{u_n-u_{n-1}}h=3\;\Rightarrow\;-\frac1hu_{n-1}+\left(1+\frac1h\right)u_n=3$$`, 'Na prawym końcu nie mam sąsiada z prawej, więc biorę różnicę w lewo.'],
    ['Macierz', R`$$\begin{bmatrix}1&0&&&\\A_1&B_1&D_1&&\\&\ddots&\ddots&\ddots&\\&&A_{n-1}&B_{n-1}&D_{n-1}\\&&&-\frac1h&1+\frac1h\end{bmatrix}\begin{bmatrix}u_0\\u_1\\\vdots\\u_{n-1}\\u_n\end{bmatrix}=\begin{bmatrix}2\\\cos x_1+2\\\vdots\\\cos x_{n-1}+2\\3\end{bmatrix}$$`, 'Pierwszy wiersz to lewy brzeg, ostatni to prawy. n+1 równań i n+1 niewiadomych, zgadza się.']],
    ans: R`$A_iu_{i-1}+B_iu_i+D_iu_{i+1}=\cos x_i+2$ dla $i=1..n-1$, do tego $u_0=2$ i $-\frac1hu_{n-1}+(1+\frac1h)u_n=3$` },
  trap: R`Znak przy $u_{i-1}$ w pierwszej pochodnej. Tam zawsze siedzi dodatkowy minus.`,
  tasks: [
    { id: '14.1', q: R`$-u''+2u'-xu=\cos x$ na $(0,2)$, $\;u(0)+u'(0)=1,\;\;u(2)=3$`, src: 'kolos 2021 (Woźniak), zad. 5', hot: 1, hint: R`$h=\frac2n$, $x_i=ih$. Tu brzeg z $u'$ jest po lewej: $\frac{u_1-u_0}h$.`, ans: R`$$\left(-\tfrac1{h^2}-\tfrac1h\right)u_{i-1}+\left(\tfrac2{h^2}-x_i\right)u_i+\left(-\tfrac1{h^2}+\tfrac1h\right)u_{i+1}=\cos x_i$$ $$\left(1-\tfrac1h\right)u_0+\tfrac1hu_1=1,\qquad u_n=3$$` },
    { id: '14.2', q: R`$2u''-(x^2+1)u'+3u=\sin x+2$ na $(0,2)$, $\;u(0)=1,\;\;u(2)=0$`, src: 'lab 8, zad. 1', hint: R`Prawie jak przykład, brzegi łatwiejsze.`, ans: R`$$\left(\tfrac2{h^2}+\tfrac{x_i^2+1}{2h}\right)u_{i-1}+\left(3-\tfrac4{h^2}\right)u_i+\left(\tfrac2{h^2}-\tfrac{x_i^2+1}{2h}\right)u_{i+1}=\sin x_i+2$$ $u_0=1,\;u_n=0$, $\;h=\frac2n,\;x_i=ih$` },
    { id: '14.3', q: R`$2u''-e^xu'+u=x^2-1$ na $(-1,3)$, $\;u(-1)=0,\;\;u'(3)=5$`, src: 'lab 8, zad. 3', hint: R`$h=\frac4n$, $x_i=-1+ih$.`, ans: R`$$\left(\tfrac2{h^2}+\tfrac{e^{x_i}}{2h}\right)u_{i-1}+\left(1-\tfrac4{h^2}\right)u_i+\left(\tfrac2{h^2}-\tfrac{e^{x_i}}{2h}\right)u_{i+1}=x_i^2-1$$ $u_0=0,\quad\frac{u_n-u_{n-1}}h=5$` },
    { id: '14.4', q: R`$u''-e^xu'+2u=x^2-1$ na $(-1,1)$, $\;u(-1)+u'(-1)=0,\;\;u(1)=2$`, src: 'lab 10, zad. 3', hint: R`$h=\frac2n$, $x_i=-1+ih$.`, ans: R`$$\left(\tfrac1{h^2}+\tfrac{e^{x_i}}{2h}\right)u_{i-1}+\left(2-\tfrac2{h^2}\right)u_i+\left(\tfrac1{h^2}-\tfrac{e^{x_i}}{2h}\right)u_{i+1}=x_i^2-1$$ $\left(1-\frac1h\right)u_0+\frac1hu_1=0,\quad u_n=2$` }]
},
{
  id: '15', name: 'Sformułowanie słabe', short: 'razy v, przez części', freq: '🔥 u Łosia zawsze, 25 pkt z Galerkinem', hot: 1,
  see: R`„Wyprowadź sformułowanie słabe”. Równanie z $u''$ i warunki na brzegach.`,
  recipe: [
    R`Pomnóż wszystko przez $v$ i postaw całkę po $\Omega$.`,
    R`Tam, gdzie podane jest samo $u$ (Dirichlet), wpisz $v=0$. Gdzie jest $u'$, tam $v$ zostaje dowolne.`,
    R`Składnik z $u''$ całkuj przez części: $\int u''v=[u'v]-\int u'v'$. Stoi tam $x$ albo $x^2$? To $v$ zabiera je ze sobą: $\int xu''v=[u'\cdot xv]-\int u'(xv)'$.`,
    R`W $[\dots]$ wstaw brzegi. Jeden znika, bo $v=0$. W drugim $u'$ wylicz z warunku.`,
    R`Posprzątaj: wszystko z $u$ i $v$ na lewo, to jest $B(u,v)$. Samo $v$ na prawo, to jest $L(v)$.`,
    R`Dirichlet niezerowy? $u=w+\tilde u$, gdzie $\tilde u$ to najprostsza funkcja z dobrymi wartościami na brzegu. Wtedy $B(w,v)=L(v)-B(\tilde u,v)$.`,
    R`Napisz zdanie: „szukamy $w\in V=\{v\in H^1(\Omega):v=0\text{ tam, gdzie Dirichlet}\}$, żeby równość zachodziła dla każdego $v\in V$”.`],
  ex: { q: R`$-u''-xu'-2u=x$ na $(0,2)$, $\;u(0)=2,\;\;u'(2)-3u(2)=1$`, src: 'kolos 21/22 (Łoś), zad. 4a', steps: [
    ['Mnożę przez v i całkuję', R`$$-\int_0^2u''v-\int_0^2xu'v-2\int_0^2uv=\int_0^2xv$$`, 'Dosłownie: każdy składnik razy v i całka od 0 do 2. dx pomijam, żeby było krócej.'],
    ['Gdzie v = 0?', R`$$u(0)=2\text{ (Dirichlet)}\;\Rightarrow\;v(0)=0$$`, 'W zerze podane jest samo u, więc v tam zeruję. W dwójce jest u′, więc v(2) zostaje.'],
    ['Przez części', R`$$-\int_0^2u''v=-[u'v]_0^2+\int_0^2u'v'=-u'(2)v(2)+u'(0)v(0)+\int_0^2u'v'$$`, 'Jeden prim przeskakuje z u na v. Tylko w tym składniku, resztę zostawiam.'],
    ['Czyszczę brzeg', R`$$v(0)=0,\qquad u'(2)=1+3u(2)\;\Rightarrow\;-u'(2)v(2)=-v(2)-3u(2)v(2)$$`, 'Drugi warunek przerabiam na u′(2) i wstawiam.'],
    ['Sprzątam', R`$$\underbrace{\int_0^2u'v'-\int_0^2xu'v-2\int_0^2uv-3u(2)v(2)}_{B(u,v)}=\underbrace{\int_0^2xv+v(2)}_{L(v)}$$`, '−v(2) nie ma u, więc leci na prawo i zmienia znak.'],
    ['Przesunięcie', R`$$u=w+\tilde u,\qquad\tilde u=2$$`, 'Potrzebuję funkcji, która w zerze daje 2. Najprostsza: stała 2. Jej pochodna to 0, więc całki znikają.'],
    ['Liczę B(ũ, v)', R`$$B(2,v)=0-0-4\int_0^2v-6v(2)$$`, 'Za u wstawiam 2, za u′ wstawiam 0.'],
    ['Nowa prawa strona', R`$$\tilde L(v)=L(v)-B(2,v)=\int_0^2(x+4)v+7v(2)$$`, 'x plus 4, a przy v(2) jest 1 + 6 = 7.'],
    ['Zdanie na koniec', R`$$\text{Szukamy }w\in V=\{v\in H^1(0,2):v(0)=0\}:\quad B(w,v)=\tilde L(v)\;\;\forall v\in V$$`, 'Bez tego zdania tracisz punkty. „Czego szukamy, w jakiej przestrzeni, jaki warunek”.']],
    ans: R`$B(w,v)=\int w'v'-\int xw'v-2\int wv-3w(2)v(2)$, $\;\tilde L(v)=\int(x+4)v+7v(2)$, $\;u=w+2$, $\;V=\{v\in H^1(0,2):v(0)=0\}$` },
  trap: R`$v$ zerujesz TYLKO tam, gdzie podane jest samo $u$. Warunek z $u'$ wstawiasz do nawiasu brzegowego.`,
  tasks: [
    { id: '15.1', q: R`$-x^2u''-u=x$ na $(1,3)$, $\;u(1)=-1,\;\;u(3)=3$`, src: 'kolos 23/24 (Łoś), zad. 4a', hot: 1, hint: R`$v(1)=v(3)=0$. $-\int u''(x^2v)=\int u'(x^2v)'=\int u'(2xv+x^2v')$. $\tilde u=2x-3$.`, ans: R`$$B(w,v)=\int_1^3x^2w'v'+2\int_1^3xw'v-\int_1^3wv,\qquad\tilde L(v)=\int_1^3(3x-3)v$$ $u=w+2x-3$, $\;w\in H^1_0(1,3)$` },
    { id: '15.2', q: R`$xu''+2x^2u'-2u=\cos x$ na $(0,1)$, $\;u(0)=-1,\;\;u(1)+2u'(1)=3$`, src: 'kolos 2021 (Łoś), zad. 4a', hot: 1, hint: R`$\int u''(xv)=u'(1)v(1)-\int u'(v+xv')$. Z warunku $u'(1)=\frac{3-u(1)}2$. $\tilde u=-1$.`, ans: R`$$B(w,v)=-\int_0^1xw'v'+\int_0^1(2x^2-1)w'v-2\int_0^1wv-\tfrac12w(1)v(1)$$ $$\tilde L(v)=\int_0^1(\cos x-2)v-2v(1)$$ $u=w-1$, $\;V=\{v\in H^1(0,1):v(0)=0\}$` },
    { id: '15.3', q: R`$2u''-(x^2+1)u'+3u=\sin x+2$ na $(0,2)$, $\;u(0)=5,\;\;2u'(2)-u(2)=0$`, src: 'lab 10, zad. 1', hint: R`Brzeg: $2u'(2)v(2)=u(2)v(2)$. $\tilde u=5$.`, ans: R`$$B(w,v)=-2\int w'v'-\int(x^2+1)w'v+3\int wv+w(2)v(2)$$ $$\tilde L(v)=\int_0^2(\sin x-13)v-5v(2),\quad u=w+5,\;v(0)=0$$` },
    { id: '15.4', q: R`$u''-e^xu'+2u=x^2-1$ na $(-1,1)$, $\;u(-1)+u'(-1)=0,\;\;u(1)=2$`, src: 'lab 10, zad. 3', hint: R`Teraz $v(1)=0$. Brzeg: $-u'(-1)v(-1)=u(-1)v(-1)$. $\tilde u=2$.`, ans: R`$$B(w,v)=-\int w'v'-\int e^xw'v+2\int wv+w(-1)v(-1)$$ $$\tilde L(v)=\int_{-1}^1(x^2-5)v-2v(-1),\quad u=w+2,\;v(1)=0$$` },
    { id: '15.5', q: R`$2u''-(x^2+1)u'+3u=\sin x+2$ na $(0,2)$, $\;u(0)=1,\;\;u(2)=0$`, src: 'lab 10, zad. 2', hint: R`Dirichlet z obu stron, więc cały nawias znika. $\tilde u=1-\frac x2$, $\tilde u'=-\frac12$.`, ans: R`$$B(w,v)=-2\int w'v'-\int(x^2+1)w'v+3\int wv$$ $$\tilde L(v)=\int_0^2(\sin x+2)v-B\!\left(1-\tfrac x2,v\right),\quad w\in H^1_0(0,2)$$` }]
},
{
  id: '16', name: 'Galerkin: układ równań', short: 'daszki i tabelka całek', freq: '🔥 u Łosia zawsze, 25 pkt ze słabym', hot: 1,
  see: R`„Zdyskretyzuj metodą Galerkina, $n=3$”. Masz już $B(w,v)=\tilde L(v)$ ze schematu 15.`,
  recipe: [
    R`$h=\frac{b-a}n$, węzły $x_0,x_1,\dots,x_n$. W każdym węźle stoi daszek $e_i$: ma 1 w $x_i$, a 0 w sąsiadach.`,
    R`Wyrzuć daszki z miejsc, gdzie jest Dirichlet. Reszta to niewiadome $w_i$.`,
    R`Wiersz $i$, kolumna $j$: wpisz $B(e_j,e_i)$. Uwaga, najpierw kolumna, potem wiersz!`,
    R`Daszki dalsze niż sąsiedzi dają 0. Liczysz więc tylko przekątną i dwie obok.`,
    R`Całki bierz z tabelki pod spodem.`,
    R`Prawa strona: $\tilde L(e_i)$. Rozwiąż układ. Na końcu $u=\tilde u+\sum w_ie_i$.`],
  extra: R`<table class="tab"><thead><tr><th>Całka</th><th>na przekątnej $(j=i)$</th><th>ostatni węzeł (połówka)</th><th>sąsiad z prawej $(j=i+1)$</th><th>sąsiad z lewej $(j=i-1)$</th></tr></thead><tbody>
<tr><td>$\int e_j'e_i'$</td><td>$\frac2h$</td><td>$\frac1h$</td><td>$-\frac1h$</td><td>$-\frac1h$</td></tr>
<tr><td>$\int e_je_i$</td><td>$\frac{2h}3$</td><td>$\frac h3$</td><td>$\frac h6$</td><td>$\frac h6$</td></tr>
<tr><td>$\int e_j'e_i$</td><td>$0$</td><td>$\frac12$</td><td>$\frac12$</td><td>$-\frac12$</td></tr>
<tr><td>$\int x\,e_j'e_i$</td><td>$-\frac h3$</td><td>$\frac{x_i}2-\frac h6$</td><td>$\frac{x_i}2+\frac h6$</td><td>$-\frac{x_i}2+\frac h6$</td></tr>
<tr><td>$\int(cx+d)\,e_i$</td><td>$h(cx_i+d)$</td><td>$\frac h2(cx_i+d)-\frac{ch^2}6$</td><td colspan="2">to do prawej strony</td></tr></tbody></table>
<p>Inne funkcje (np. $x^2$, $\cos x$): na każdym kawałku wstaw wzór daszka. Rosnący: $\frac{x-x_{i-1}}h$. Malejący: $\frac{x_{i+1}-x}h$. I normalnie całkuj.</p>`,
  ex: { q: R`Ciąg dalszy z 15: $\;B(w,v)=\int_0^2w'v'-\int_0^2xw'v-2\int_0^2wv-3w(2)v(2)$, $\;\tilde L(v)=\int_0^2(x+4)v+7v(2)$, $\;n=3$`, src: 'kolos 21/22 (Łoś), zad. 4b', steps: [
    ['Siatka', R`$$h=\tfrac23,\qquad x_0=0,\;x_1=\tfrac23,\;x_2=\tfrac43,\;x_3=2$$`, 'Długość 2 na 3 kawałki.'],
    ['Które daszki zostają', R`$$v(0)=0\Rightarrow e_0\text{ wypada}.\quad w=w_1e_1+w_2e_2+w_3e_3$$`, 'Trzy niewiadome, więc macierz 3×3. e₃ to połówka, bo stoi na końcu.'],
    ['Przekątna: wiersze 1 i 2', R`$$B(e_i,e_i)=\frac2h-\left(-\frac h3\right)-2\cdot\frac{2h}3=3+\tfrac29-\tfrac89=\tfrac73$$`, 'Z tabelki, kolumna „na przekątnej”. Na końcu przedziału e₁ i e₂ są zerem, więc ostatni składnik odpada.'],
    ['Przekątna: wiersz 3', R`$$B(e_3,e_3)=\frac1h-\left(\frac22-\frac h6\right)-2\cdot\frac h3-3=\tfrac32-\tfrac89-\tfrac49-3=-\tfrac{17}6$$`, 'Kolumna „ostatni węzeł”. Tu e₃(2) = 1, więc dochodzi −3.'],
    ['Na prawo od przekątnej', R`$$B(e_{i+1},e_i)=-\frac1h-\left(\frac{x_i}2+\frac h6\right)-2\cdot\frac h6=-\tfrac{11}6-\tfrac{x_i}2$$ $$i=1:\;-\tfrac{13}6,\qquad i=2:\;-\tfrac52$$`, 'Kolumna „sąsiad z prawej”. xᵢ to węzeł WIERSZA.'],
    ['Na lewo od przekątnej', R`$$B(e_{i-1},e_i)=-\frac1h-\left(-\frac{x_i}2+\frac h6\right)-2\cdot\frac h6=-\tfrac{11}6+\tfrac{x_i}2$$ $$i=2:\;-\tfrac76,\qquad i=3:\;-\tfrac56$$`, 'Inne liczby niż po prawej! Przez składnik z samym w′ macierz nie jest symetryczna.'],
    ['Prawa strona', R`$$\tilde L(e_1)=\tfrac23\left(\tfrac23+4\right)=\tfrac{28}9,\qquad\tilde L(e_2)=\tfrac23\left(\tfrac43+4\right)=\tfrac{32}9$$ $$\tilde L(e_3)=\tfrac13\cdot6-\tfrac{(2/3)^2}6+7=2-\tfrac2{27}+7=\tfrac{241}{27}$$`, 'Całka z (x+4)eᵢ z tabelki. W ostatnim dochodzi 7·v(2) = 7.'],
    ['Układ', R`$$\begin{bmatrix}\frac73&-\frac{13}6&0\\-\frac76&\frac73&-\frac52\\0&-\frac56&-\frac{17}6\end{bmatrix}\begin{bmatrix}w_1\\w_2\\w_3\end{bmatrix}=\begin{bmatrix}\frac{28}9\\\frac{32}9\\\frac{241}{27}\end{bmatrix}$$`, 'To jest odpowiedź do „zapisz układ równań”. Często na tym koniec.'],
    ['Rozwiązanie', R`$$w_1\approx0{,}040,\quad w_2\approx-1{,}393,\quad w_3\approx-2{,}741$$ $$u=2+w_1e_1+w_2e_2+w_3e_3$$`, 'Na kolosie licz to tylko, jeśli każą.']],
    ans: R`Macierz $\begin{bmatrix}\frac73&-\frac{13}6&0\\-\frac76&\frac73&-\frac52\\0&-\frac56&-\frac{17}6\end{bmatrix}$, prawa strona $\left(\frac{28}9,\frac{32}9,\frac{241}{27}\right)$, $\;u=2+\sum w_ie_i$` },
  trap: R`Element w wierszu $i$ i kolumnie $j$ to $B(e_j,e_i)$. Pochodna z $w'$ siedzi na KOLUMNIE.`,
  tasks: [
    { id: '16.1', q: R`$u''-u=1$ na $(0,1)$, $\;u(0)=u(1)=0$, $\;N=3$ (najłatwiejsze, zacznij tu)`, src: 'MES przykłady, 1', hint: R`$B=-\int u'v'-\int uv$, $\;L=\int v$. Zostają $e_1,e_2$, $h=\frac13$.`, ans: R`$$\begin{bmatrix}-6-\frac29&3-\frac1{18}\\3-\frac1{18}&-6-\frac29\end{bmatrix}\begin{bmatrix}u_1\\u_2\end{bmatrix}=\begin{bmatrix}\frac13\\\frac13\end{bmatrix},\qquad u_1=u_2=-\tfrac6{59}$$` },
    { id: '16.2', q: R`$u''+u'=x$ na $(0,1)$, $\;u(0)=0,\;u(1)=1$, $\;N=3$`, src: 'MES przykłady, 2', hint: R`$B=-\int u'v'+\int u'v$, $\;\tilde u=e_3$. Od prawej strony odejmij $B(e_3,e_i)$.`, ans: R`$$\begin{bmatrix}-6&\frac72\\\frac52&-6\end{bmatrix}\begin{bmatrix}w_1\\w_2\end{bmatrix}=\begin{bmatrix}\frac19\\\frac29-\frac72\end{bmatrix},\qquad w_1=\tfrac{389}{981},\;w_2=\tfrac{698}{981}$$ <small>W PDF-ie końcowe liczby są błędne, układ jest dobry.</small>` },
    { id: '16.3', q: R`$u''+u=1$ na $(0,1)$, $\;u(0)=2,\;\;u(1)-u'(1)=1$, $\;N=3$`, src: 'MES przykłady, 4', hint: R`$B=u(1)v(1)-\int u'v'+\int uv$, $\;L=\int v+v(1)$, $\;\tilde u=2e_0$.`, ans: R`$$\begin{bmatrix}-6+\frac29&3+\frac1{18}&0\\3+\frac1{18}&-6+\frac29&3+\frac1{18}\\0&3+\frac1{18}&-2+\frac19\end{bmatrix}\begin{bmatrix}w_1\\w_2\\w_3\end{bmatrix}=\begin{bmatrix}\frac13-2\left(3+\frac1{18}\right)\\\frac13\\\frac76\end{bmatrix}$$ $w\approx(0{,}435;\,-1{,}069;\,-2{,}347)$` },
    { id: '16.4', q: R`$-x^2u''-u=x$ na $(1,3)$, $\;u(1)=-1,\;u(3)=3$, $\;N=4$ (postać słaba z 15.1)`, src: 'kolos 23/24 (Łoś), zad. 4b', hot: 1, hint: R`$h=\frac12$, zostają $e_1,e_2,e_3$ w $1{,}5;\;2;\;2{,}5$. $\int x^2e_i'^2=\frac1{h^2}\int_{x_{i-1}}^{x_{i+1}}x^2dx$, a dla sąsiadów $-\frac1{h^2}\int x^2$ po wspólnym kawałku.`, ans: R`$$\begin{bmatrix}\frac{26}3&-\frac{55}{12}&0\\-\frac{97}{12}&\frac{47}3&-\frac{97}{12}\\0&-\frac{151}{12}&\frac{74}3\end{bmatrix}\begin{bmatrix}w_1\\w_2\\w_3\end{bmatrix}=\begin{bmatrix}\frac34\\\frac32\\\frac94\end{bmatrix}$$ $w\approx(0{,}300;\,0{,}404;\,0{,}297)$, $\;u=2x-3+\sum w_ie_i$` },
    { id: '16.5', q: R`$xu''+2x^2u'-2u=\cos x$ na $(0,1)$, $\;u(0)=-1,\;\;u(1)+2u'(1)=3$, $\;n=3$ (postać słaba z 15.2)`, src: 'kolos 2021 (Łoś), zad. 4b', hot: 1, hint: R`$h=\frac13$, zostają $e_1,e_2,e_3$. $\int\cos x\,e_i=\frac{2\cos x_i-\cos x_{i-1}-\cos x_{i+1}}h$. Całki z $x^2$ policz ręcznie na kawałkach.`, ans: R`$$\begin{bmatrix}-\frac{70}{27}&\frac{59}{54}&0\\\frac{85}{54}&-\frac{128}{27}&\frac52\\0&\frac{113}{54}&-\frac{79}{27}\end{bmatrix}\begin{bmatrix}w_1\\w_2\\w_3\end{bmatrix}=\begin{bmatrix}-0{,}355\\-0{,}407\\-2{,}229\end{bmatrix}$$ $w\approx(0{,}602;\,1{,}104;\,1{,}551)$, $\;u=-1+\sum w_ie_i$` }]
}];

/* „Rozpoznaj w 10 sekund” */
const TYPES = [
  [R`$y'=(\text{z }x)\cdot(\text{z }y)$, da się rozdzielić`, 'rozdziel i całkuj', '1'],
  [R`wszędzie $\frac yx$ albo te same „wagi” ($x^2,xy,y^2$)`, 'u = y/x', '2'],
  [R`cały nawias $(ax+by+c)$ pod jedną funkcją`, 'u = nawias', '3'],
  [R`ułamek: nawias z $x,y$ przez nawias z $x,y$`, 'przesunięcie do punktu przecięcia', '4'],
  [R`$y'+p(x)y=f(x)$, $y$ tylko w pierwszej potędze`, 'uzmiennianie stałej', '5'],
  [R`jak liniowe, ale z $y^2$, $y^3$, $\sqrt y$, $\frac1y$`, 'Bernoulli', '6'],
  [R`$(\dots)dx+(\dots)dy=0$`, 'zupełne, a jak nie pasuje, to czynnik', '7'],
  [R`$y=x\cdot(\text{z }y')+(\text{z }y')$`, 'Lagrange, p = y′', '8'],
  [R`$y=xy'+(\text{z }y')$, przy $x$ gołe $y'$`, 'Clairaut, C zamiast y′', '8b'],
  [R`$y''$ i same liczby przy $y',y$`, 'równanie na r i zgadywanie', '9'],
  [R`$x^2y''$, $xy'$, $y$`, 'Euler, x = eᵘ', '10'],
  [R`„do których przestrzeni należy”, $H^1$, $W^{1,1}$`, 'sklejenia, brzegi, tabelka', '11'],
  [R`„pochodne dystrybucyjne”, moduły, jedna zmienna`, 'kawałki + skoki = delty', '12'],
  [R`$\langle T,\phi\rangle=\dots$, „znajdź $F$, że $F'=T$”`, 'delta → schodek', '12b'],
  [R`„$\frac{\partial f}{\partial x}$ dystrybucyjna”, $f(x,y)$, koło, kwadrat`, 'środek + skok po krzywej', '13'],
  [R`„układ równań MRS”`, 'podmień pochodne na różnice', '14'],
  [R`„sformułowanie słabe”`, 'razy v, przez części', '15'],
  [R`„metoda Galerkina, n = 3”`, 'daszki i tabelka całek', '16']];

/* Trening: jaki to typ? */
const QUIZ = [
  [R`$y'=\dfrac yx+y^2\cos x$`, '6'], [R`$y'=(2x+y-3)^2$`, '3'], [R`$y=xy'+\ln y'$`, '8b'], [R`$y=x(y')^3-y'$`, '8'],
  [R`$y'+\dfrac{2y}x=x^3$`, '5'], [R`$x^2y''+2xy'-6y=x$`, '10'], [R`$y''-5y'+6y=e^{2x}$`, '9'], [R`$(2xy+1)\,dx+(x^2+3y^2)\,dy=0$`, '7'],
  [R`$y'=\dfrac{x^2-y^2}{xy}$`, '2'], [R`$y'=\dfrac{2x-y+1}{x+y-4}$`, '4'], [R`$y'=e^{x}\sin^2y$`, '1'], [R`$y'=3y\operatorname{tg}x+\sqrt y$`, '6'],
  [R`$y=2xy'+\sin y'$`, '8'], [R`$y''+4y=\sin2x$`, '9'], [R`$y'-y\cos x=\cos x\,e^{\sin x}$`, '5'], [R`$x^2y''-3xy'+4y=\ln x$`, '10'],
  [R`$y=xy'+\sqrt{1+(y')^2}$`, '8b'], [R`$y'=\cos(x+y)$`, '3'], [R`$xy'=y\ln\dfrac yx$`, '2'], [R`$(e^y+2x)\,dx+(xe^y-1)\,dy=0$`, '7'],
  [R`$y'=\dfrac{x-y}{x+y+2}$`, '4'], [R`$y'=-2xy+xy^3$`, '6'], [R`$y'=\dfrac{1+y^2}{1+x^2}$`, '1'], [R`$y=(y')^2x+y'$`, '8']];

/* Prawdziwe kolokwia. ref: numer schematu (przykład) albo zadania. */
const EXAMS = [
  { id: 'l24', name: '23/24', who: 'Łoś', best: 1, items: [['6.1', '20 pkt'], ['8.2', '20 pkt'], ['11.5', '20 pkt'], ['15.1', '25 pkt razem z b'], ['16.4', 'b'], ['13', '15 pkt']] },
  { id: 'l22', name: '21/22', who: 'Łoś', best: 1, items: [['6.1', ''], ['9.1', ''], ['11.4', ''], ['15', 'a'], ['16', 'b', R`Zdyskretyzuj zadanie z podpunktu a metodą Galerkina, $n=3$.`], ['12b', '5.1'], ['13.2', '5.2']] },
  { id: 'l21', name: '2021', who: 'Łoś', best: 1, items: [['6', ''], ['4.1', ''], ['11.3', ''], ['15.2', 'a'], ['16.5', 'b'], ['13.1', '']] },
  { id: 'w21a', name: '2021', who: 'Woźniak?', items: [['8.1', ''], ['10', ''], ['11', ''], ['12.1', ''], ['14', '']] },
  { id: 'w21b', name: '2021', who: 'Woźniak', items: [['7', ''], ['9', ''], ['11.2', ''], ['12', ''], ['14.1', '']] },
  { id: 'p21', name: '2021', who: 'Podsiadło', items: [['12.4', '2 pkt'], ['3', '3 pkt'], ['8', '4 pkt'], ['11.1', '5 pkt']] }];

/* Plan: [blok, czas, tekst, schemat] */
const PLAN = [
  ['Blok 1', '20 min', 'Ściąga z całek i pochodnych. Czego nie pamiętasz, przepisz na kartkę.', 'sciaga'],
  ['Blok 1', '40 min', 'Zmienne rozdzielone. Bez tego nie ruszy nic dalej.', '1'],
  ['Blok 1', '60 min', 'Liniowe I rzędu. Siedzi w środku Bernoulliego i Lagrange’a.', '5'],
  ['Blok 1', '75 min', '🔥 Bernoulli. Zadanie 6.1 zrób dwa razy, padło na dwóch kolosach.', '6'],
  ['Blok 1', '75 min', '🔥 Do których przestrzeni należy f. Było na każdym kolosie.', '11'],
  ['Blok 2', '90 min', '🔥 Lagrange, a zaraz po nim Clairaut.', '8'],
  ['Blok 2', '75 min', '🔥 II rząd i rezonans.', '9'],
  ['Blok 2', '30 min', 'Euler. To ten sam schemat, tylko z u.', '10'],
  ['Blok 2', '45 min', '🔥 Pochodne dystrybucyjne w 1D.', '12'],
  ['Blok 2', '45 min', '🔥 Pochodne w 2D i szukanie F.', '13'],
  ['Blok 3', '75 min', '🔥 Sformułowanie słabe.', '15'],
  ['Blok 3', '90 min', '🔥 Galerkin. Zacznij od 16.1.', '16'],
  ['Blok 3', '45 min', 'MRS.', '14'],
  ['Blok 3', '60 min', 'Reszta I rzędu: y/x, nawias, ułamek, zupełne.', '2'],
  ['Blok 4', '15 min', 'Trening rozpoznawania, aż będzie 12/12.', 'trening'],
  ['Blok 4', '90 min', 'Prawdziwy kolos z zegarem. Kartka, zero podglądania.', 'kolosy'],
  ['Blok 4', '45 min', 'Popraw to, co nie wyszło: wróć do schematu i zrób przykład z zasłoniętym rozwiązaniem.', 'powtorka']];

/* Ściąga */
const CHEAT = [
  ['Całki, które ciągle wracają', [
    [R`$\int\frac{dx}x$`, R`$\ln|x|$`], [R`$\int\operatorname{ctg}x\,dx$`, R`$\ln|\sin x|$`], [R`$\int\operatorname{tg}x\,dx$`, R`$-\ln|\cos x|$`],
    [R`$\int\frac{dx}{\sin^2x}$`, R`$-\operatorname{ctg}x$`], [R`$\int\frac{dx}{\cos^2x}$`, R`$\operatorname{tg}x$`], [R`$\int\frac{dx}{\sin x}$`, R`$\ln\left|\operatorname{tg}\frac x2\right|$`],
    [R`$\int\frac{dx}{1+x^2}$`, R`$\operatorname{arctg}x$`], [R`$\int\frac{dx}{\sqrt{1-x^2}}$`, R`$\arcsin x$`], [R`$\int\frac{dx}{x^2-1}$`, R`$\frac12\ln\left|\frac{x-1}{x+1}\right|$`],
    [R`$\int\ln x\,dx$`, R`$x\ln x-x$`], [R`$\int xe^x\,dx$`, R`$(x-1)e^x$`], [R`$\int\frac{f'(x)}{f(x)}dx$`, R`$\ln|f(x)|$`]]],
  ['Podstawienia do zapamiętania', [
    [R`jednorodne`, R`$u=\frac yx,\;\;y'=u+xu'$`], [R`Bernoulli`, R`$z=y^{1-r},\;\;z'=(1-r)y^{-r}y'$`], [R`Lagrange`, R`$p=y'$, różniczkuj po $x$, licz $\frac{dx}{dp}$`],
    [R`Clairaut`, R`$y=Cx+\psi(C)$, osobliwe $x=-\psi'(p)$`], [R`Euler`, R`$x=e^u,\;\;y''+(p-1)y'+qy$`], [R`przez części`, R`$\int fg'=fg-\int f'g$`]]],
  ['Numeryka', [
    [R`$u''(x_i)$`, R`$\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}$`], [R`$u'(x_i)$`, R`$\frac{u_{i+1}-u_{i-1}}{2h}$`], [R`$u'$ na lewym brzegu`, R`$\frac{u_1-u_0}h$`], [R`$u'$ na prawym brzegu`, R`$\frac{u_n-u_{n-1}}h$`],
    [R`$\int u''v$`, R`$[u'v]-\int u'v'$`], [R`wiersz $i$, kolumna $j$`, R`$B(e_j,e_i)$`]]]];

root.KURS = { S, TYPES, QUIZ, EXAMS, PLAN, CHEAT };
if (typeof module !== 'undefined') module.exports = root.KURS;
})(typeof window !== 'undefined' ? window : globalThis);
