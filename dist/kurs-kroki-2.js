/* Kroki, schematy 8-13. par x(p) ; y(p) to wynik parametryczny, num pola liczbowe, tn tabelka TAK/NIE. */
(function (r) { (r.KROKI = r.KROKI || []).push(String.raw`
@8.1
eq y-x*p/2-arccos(p)
par C*p+2sqrt(1-p^2) ; x*p/2+arccos(p)
- Wstaw p i zróżniczkuj po x ;; p=\tfrac12p+\tfrac12x\,p'-\frac1{\sqrt{1-p^2}}\,p' ;; ½xp to iloczyn. Pochodna arccos ma minus.
- Zbierz p′ ;; \tfrac12p=\left(\tfrac12x-\frac1{\sqrt{1-p^2}}\right)p' ;; Bez p′ na lewo.
- Odwróć na dx/dp ;; \frac{dx}{dp}=\frac xp-\frac2{p\sqrt{1-p^2}} ;; Dzielisz nawias przez ½p.
- Wersja z zerem ;; x=Cp ;; dx/x = dp/p.
- C staje się funkcją ;; C'=-\frac2{p^2\sqrt{1-p^2}} ;; Dzielisz przez p.
- Scałkuj ;; C(p)=\frac{2\sqrt{1-p^2}}p+C_1 ;; Podstaw p = sin t albo sprawdź pochodną.
- Zapisz parę ;; x=C_1p+2\sqrt{1-p^2},\qquad y=\tfrac12xp+\arccos p ;; y przepisujesz z zadania.
- Dopisz zgubione ;; p=0\;\Rightarrow\;y=\arccos0=\frac\pi2 ;; Dzieliłeś przez p.
@8.2
eq y-(p-1/p)x/2-p^2
par p*(2ln(p^2+1)+C) ; (p-1/p)x/2+p^2
- Wstaw p i zróżniczkuj po x ;; p=\tfrac12\left(p-\tfrac1p\right)+\left[\tfrac12\left(1+\tfrac1{p^2}\right)x+2p\right]p' ;; Pochodna −1/p to +1/p².
- Zbierz p′ ;; \tfrac12\left(p+\tfrac1p\right)=\left[\tfrac12\left(1+\tfrac1{p^2}\right)x+2p\right]p' ;; p − ½p + 1/(2p).
- Odwróć na dx/dp ;; \frac{dx}{dp}=\frac xp+\frac{4p^2}{p^2+1} ;; Dzielisz przez (p²+1)/(2p). Przy x wszystko się skraca do 1/p.
- Wersja z zerem ;; x=Cp ;; dx/x = dp/p.
- C staje się funkcją ;; C'=\frac{4p}{p^2+1}\;\Rightarrow\;C(p)=2\ln(p^2+1)+C_1 ;; Licznik to 2 razy pochodna mianownika.
- Zapisz parę ;; x=p\left(2\ln(p^2+1)+C_1\right),\qquad y=\tfrac12\left(p-\tfrac1p\right)x+p^2 ;; y z treści zadania.
- Sprawdź zgubione ;; p+\tfrac1p=0\;\Rightarrow\;p^2=-1\;\Rightarrow\;\text{brak} ;; Napisz to na kartce, to punkt.
@8.3
eq y-3x*p-e^(-sqrt(p))
par p^(-3/2)*(C-(sqrt(p)+1)*e^(-sqrt(p))/2) ; 3x*p+e^(-sqrt(p))
- Wstaw p i zróżniczkuj po x ;; p=3p+3x\,p'-\frac{e^{-\sqrt p}}{2\sqrt p}\,p' ;; Pochodna −√p to −1/(2√p).
- Zbierz p′ ;; -2p=\left(3x-\frac{e^{-\sqrt p}}{2\sqrt p}\right)p' ;; p − 3p = −2p.
- Odwróć na dx/dp ;; \frac{dx}{dp}+\frac3{2p}x=\frac{e^{-\sqrt p}}{4p\sqrt p} ;; Dzielisz przez −2p i przenosisz x.
- Wersja z zerem ;; x=Cp^{-3/2} ;; −(3/2) ln p.
- C staje się funkcją ;; C'=\tfrac14e^{-\sqrt p} ;; p√p to p^(3/2), skraca się.
- Podstaw t = √p i scałkuj ;; C(p)=\tfrac12\int te^{-t}dt=-\tfrac12(\sqrt p+1)e^{-\sqrt p}+C_1 ;; dp = 2t dt.
- Zapisz parę ;; x=p^{-3/2}\left(C_1-\tfrac12(\sqrt p+1)e^{-\sqrt p}\right),\qquad y=3xp+e^{-\sqrt p} ;; y z zadania.
- Dopisz zgubione ;; p=0\;\Rightarrow\;y=e^0=1 ;; Dzieliłeś przez p.
@8.4
eq y-x*(p-tg(p))-p
par cos(p)*(ln|tg(p/2)|+C) ; x*(p-tg(p))+p
- Wstaw p i zróżniczkuj po x ;; p=p-\operatorname{tg}p+\left[x\left(1-\frac1{\cos^2p}\right)+1\right]p' ;; Pochodna tg to 1/cos².
- Uprość ;; \operatorname{tg}p=\left(1-x\operatorname{tg}^2p\right)p' ;; 1 − 1/cos² = −tg².
- Odwróć na dx/dp ;; \frac{dx}{dp}=-x\operatorname{tg}p+\operatorname{ctg}p ;; Dzielisz przez tg p.
- Wersja z zerem ;; x=C\cos p ;; Całka z −tg to ln|cos|.
- C staje się funkcją ;; C'\cos p=\frac{\cos p}{\sin p}\;\Rightarrow\;C(p)=\ln\left|\operatorname{tg}\tfrac p2\right|+C_1 ;; Całka z 1/sin z tabelki.
- Zapisz parę ;; x=\cos p\left(\ln\left|\operatorname{tg}\tfrac p2\right|+C_1\right),\qquad y=x(p-\operatorname{tg}p)+p ;; y z zadania.
- Dopisz zgubione ;; \operatorname{tg}p=0:\quad p=0\;\Rightarrow\;y=0\qquad(\text{ogólnie }p=k\pi,\;y=k\pi x+k\pi) ;; Dzieliłeś przez tg p.
@8.5
src lab 4, zajęcia 2
q $y=\left(y'+\dfrac1{\cos y'}\right)x+\sin^3y'$
hint $p-\varphi=-\frac1{\cos p}$. Z zerem: $x=C\cos p\,e^{-\sin p}$.
eq y-(p+1/cos(p))x-(sin(p))^3
par cos(p)*(C*e^(-sin(p))-3((sin(p))^2-2sin(p)+2)) ; (p+1/cos(p))x+(sin(p))^3
- Wstaw p i zróżniczkuj po x ;; p=p+\frac1{\cos p}+\left[\left(1+\frac{\sin p}{\cos^2p}\right)x+3\sin^2p\cos p\right]p' ;; Pochodna 1/cos to sin/cos².
- Zbierz p′ ;; -\frac1{\cos p}=\left[\left(1+\frac{\sin p}{\cos^2p}\right)x+3\sin^2p\cos p\right]p' ;; p się skraca.
- Odwróć na dx/dp ;; \frac{dx}{dp}=-(\cos p+\operatorname{tg}p)\,x-3\sin^2p\cos^2p ;; Mnożysz nawias przez −cos p.
- Wersja z zerem ;; x=C\cos p\,e^{-\sin p} ;; Całka z −cos to −sin, z −tg to ln|cos|.
- C staje się funkcją ;; C'=-3\sin^2p\cos p\,e^{\sin p} ;; Dzielisz przez cos p i przez e do −sin p.
- Podstaw t = sin p i scałkuj ;; C(p)=-3e^{\sin p}\left(\sin^2p-2\sin p+2\right)+C_1 ;; ∫t²eᵗ = (t² − 2t + 2)eᵗ.
- Zapisz parę ;; x=\cos p\left(C_1e^{-\sin p}-3(\sin^2p-2\sin p+2)\right),\qquad y=\left(p+\tfrac1{\cos p}\right)x+\sin^3p ;; Zgubionych brak, 1/cos p nigdy nie jest zerem.
@8.6
src lab 4, zajęcia 3 (z poprawioną literówką)
q $y=\dfrac{y'\ln y'-y'+(y')^2}{\ln y'-1}\,x+(y')^{1/y'}$
hint Uprość najpierw: $\varphi(p)=p+\frac{p^2}{\ln p-1}$.
eq y-(p+p^2/(ln(p)-1))x-p^(1/p)
par p^(1/p)*(ln(p)-1)/p^2*(C-ln(p)/p) ; (p+p^2/(ln(p)-1))x+p^(1/p)
- Uprość ułamek ;; \varphi(p)=\frac{p(\ln p-1)+p^2}{\ln p-1}=p+\frac{p^2}{\ln p-1} ;; W PDF-ie jest −y zamiast −y′. Dopiero po poprawce wychodzi coś ludzkiego.
- Zróżniczkuj po x i zbierz p′ ;; -\frac{p^2}{\ln p-1}=\left(\varphi'(p)\,x+\psi'(p)\right)p' ;; p − φ, a p się skraca.
- Policz pochodne ;; \varphi'=1+\frac{2p}{\ln p-1}-\frac p{(\ln p-1)^2},\qquad\psi'=p^{1/p}\,\frac{1-\ln p}{p^2} ;; ψ = e^{(ln p)/p}, stąd pochodna.
- Odwróć na dx/dp ;; \frac{dx}{dp}=-\left(\frac{\ln p-1}{p^2}+\frac2p-\frac1{p(\ln p-1)}\right)x+\frac{(\ln p-1)^2}{p^4}\,p^{1/p} ;; Mnożysz przez −(ln p − 1)/p².
- Wersja z zerem ;; x=C\,p^{1/p}\,\frac{\ln p-1}{p^2} ;; Całki po kolei: (ln p)/p, −2 ln p, ln|ln p − 1|.
- C staje się funkcją ;; C'=\frac{\ln p-1}{p^2}\;\Rightarrow\;C(p)=-\frac{\ln p}p+C_1 ;; Prawie wszystko się skraca.
- Zapisz parę ;; x=p^{1/p}\,\frac{\ln p-1}{p^2}\left(C_1-\frac{\ln p}p\right),\qquad y=\varphi(p)\,x+p^{1/p} ;; Gotowe. To najtrudniejszy Lagrange na liście.
@8.7
src lab 4, zajęcia 6
q $y=(y')^2\left(e^{y'}-x\right)$
hint $\varphi=-p^2$, $\psi=p^2e^p$. Z zerem: $x=\frac C{(1+p)^2}$.
eq y-p^2*(e^p-x)
par ((p^2+p+1)e^p+C)/(1+p)^2 ; p^2*(e^p-x)
- Wymnóż i zróżniczkuj po x ;; p=-p^2-2xp\,p'+(2p+p^2)e^p\,p' ;; y = −p²x + p²eᵖ.
- Zbierz p′ ;; p(1+p)=\left(-2xp+(2p+p^2)e^p\right)p' ;; p + p² = p(1 + p).
- Odwróć na dx/dp ;; \frac{dx}{dp}=-\frac2{1+p}x+\frac{(2+p)e^p}{1+p} ;; p się skraca wszędzie.
- Wersja z zerem ;; x=\frac C{(1+p)^2} ;; −2 ln|1+p|.
- C staje się funkcją ;; C'=(1+p)(2+p)e^p=(p^2+3p+2)e^p ;; Mnożysz przez (1+p)².
- Scałkuj ;; C(p)=(p^2+p+1)e^p+C_1 ;; Sprawdź: pochodna to (p² + p + 1 + 2p + 1)eᵖ.
- Zapisz parę ;; x=\frac{(p^2+p+1)e^p+C_1}{(1+p)^2},\qquad y=p^2(e^p-x) ;; y z zadania.
- Dopisz zgubione ;; p=0\Rightarrow y=0,\qquad p=-1\Rightarrow y=\tfrac1e-x ;; Dzieliłeś przez p(1 + p).
@8.8
src lab 4, zajęcia 7
q $y=\dfrac{2(y')^2-1}{2y'}\,x+(y')^{-2}e^{(y')^2}$
hint $\varphi=p-\frac1{2p}$. Z zerem: $x=Cpe^{p^2}$.
eq y-(2p^2-1)/(2p)*x-e^(p^2)/p^2
par p*e^(p^2)*(4ln(p)+2/p^2+C) ; (2p^2-1)/(2p)*x+e^(p^2)/p^2
- Uprość φ ;; \varphi(p)=p-\frac1{2p} ;; Dzielisz licznik na dwa ułamki.
- Zróżniczkuj po x i zbierz p′ ;; \frac1{2p}=\left[\left(1+\frac1{2p^2}\right)x+\left(\frac2p-\frac2{p^3}\right)e^{p^2}\right]p' ;; Pochodna iloczynu p⁻²·e^{p²}.
- Odwróć na dx/dp ;; \frac{dx}{dp}=\left(2p+\frac1p\right)x+\left(4-\frac4{p^2}\right)e^{p^2} ;; Mnożysz nawias przez 2p.
- Wersja z zerem ;; x=Cp\,e^{p^2} ;; p² + ln p.
- C staje się funkcją ;; C'=\frac4p-\frac4{p^3} ;; Dzielisz przez p·e^{p²}.
- Scałkuj ;; C(p)=4\ln|p|+\frac2{p^2}+C_1 ;; ∫p⁻³ = −½p⁻².
- Zapisz parę ;; x=pe^{p^2}\left(4\ln|p|+\frac2{p^2}+C_1\right),\qquad y=\left(p-\tfrac1{2p}\right)x+\frac{e^{p^2}}{p^2} ;; Zgubionych brak.
@8.9
src lab 4, zad. 2
q $y=(y')^2\sin^2x$ (licz dla $0<x<\pi$)
hint Wylicz $y'=\pm\frac{\sqrt y}{\sin x}$. To zwykłe rozdzielone.
eq y-p^2*(sin(x))^2
sol y=(ln|tg(x/2)|/2+C)^2
- Wylicz y′ ;; y'=\pm\frac{\sqrt y}{\sin x} ;; Tu przy x nie stoi samo coś z p, więc to nie Lagrange. Pierwiastkujesz.
- Rozdziel ;; \frac{dy}{\sqrt y}=\pm\frac{dx}{\sin x} ;; Schemat 1.
- Scałkuj ;; 2\sqrt y=\pm\ln\left|\operatorname{tg}\tfrac x2\right|+C_1 ;; ∫y^(−½) = 2√y.
- Wylicz y ;; y=\left(\pm\tfrac12\ln\left|\operatorname{tg}\tfrac x2\right|+C\right)^2\qquad\text{oraz}\qquad y=0 ;; Dzielisz przez 2 i do kwadratu.
@8.10
src lab 4, zad. 3
q $x=y(y')^2$ (licz dla $x,y>0$)
hint $y'=\pm\sqrt{\frac xy}$.
eq x-y*p^2
sol y^(3/2)=x^(3/2)+C
- Wylicz y′ ;; y'=\pm\frac{\sqrt x}{\sqrt y} ;; Dzielisz przez y i pierwiastkujesz.
- Rozdziel ;; \sqrt y\,dy=\pm\sqrt x\,dx ;; Schemat 1.
- Scałkuj ;; \tfrac23y^{3/2}=\pm\tfrac23x^{3/2}+C_1 ;; Potęga ½ rośnie do 3/2.
- Pomnóż przez 3/2 ;; y^{3/2}=\pm x^{3/2}+C ;; Gotowe.
@8.11
src lab 4, zad. 4
q $x=y'(\ln y'-1)$
hint Tu masz $x$ od $p$. Użyj $dy=p\,dx$.
eq x-p*(ln(p)-1)
par p*(ln(p)-1) ; p^2*ln(p)/2-p^2/4+C
- Wstaw p i policz dx ;; x=p\ln p-p\;\Rightarrow\;dx=\ln p\,dp ;; ln p + 1 − 1.
- Użyj dy = p dx ;; dy=p\ln p\,dp ;; Bo p = dy/dx.
- Scałkuj przez części ;; y=\tfrac12p^2\ln p-\tfrac14p^2+C ;; ln różniczkujesz, p całkujesz.
- Zapisz parę ;; x=p(\ln p-1),\qquad y=\tfrac12p^2\ln p-\tfrac14p^2+C ;; Gotowe.
@8.12
src lab 4, zad. 5
q $y(y')^2+2xy'=y$
hint Wylicz $y=\frac{2p}{1-p^2}\,x$. Lagrange z $\psi=0$.
eq y*p^2+2x*p-y
sol y^2=4C*(x+C)
- Wylicz y ;; y=\frac{2p}{1-p^2}\,x ;; y(1 − p²) = 2xp.
- Zróżniczkuj po x i zbierz p′ ;; -\frac{p(1+p^2)}{1-p^2}=\frac{2(1+p^2)}{(1-p^2)^2}\,x\,p' ;; p − φ na wspólny mianownik.
- Odwróć na dx/dp ;; \frac{dx}{dp}=-\frac{2x}{p(1-p^2)} ;; 1 + p² się skraca.
- Rozdziel i scałkuj ;; \ln|x|=-2\ln|p|+\ln|1-p^2|+C_1\;\Rightarrow\;x=C\,\frac{1-p^2}{p^2} ;; Ułamki proste. Bez uzmienniania, bo prawa strona to 0.
- Policz y ;; y=\frac{2p}{1-p^2}\cdot C\,\frac{1-p^2}{p^2}=\frac{2C}p ;; Ładnie się skraca.
- Wyrzuć p ;; p=\frac{2C}y\;\Rightarrow\;x=\frac{y^2}{4C}-C\;\Rightarrow\;y^2=4C(x+C) ;; Tu się da, więc warto.
- Dopisz zgubione ;; p=0\;\Rightarrow\;y=0 ;; Sprawdź w treści: 0 = 0.
@8.13
src lab 4, zad. 6
q $y=\ln y'\,(1-xy')+xy'$
hint $\varphi=p-p\ln p$, $\psi=\ln p$.
eq y-ln(p)*(1-x*p)-x*p
par (ln|ln(p)|+C)/p ; ln(p)*(1-x*p)+x*p
- Wymnóż ;; y=x(p-p\ln p)+\ln p ;; Widać φ i ψ.
- Zróżniczkuj po x i zbierz p′ ;; p\ln p=\left(-x\ln p+\frac1p\right)p' ;; Pochodna p ln p to ln p + 1.
- Odwróć na dx/dp ;; \frac{dx}{dp}=-\frac xp+\frac1{p^2\ln p} ;; Dzielisz przez p ln p.
- Wersja z zerem ;; x=\frac Cp ;; −ln p.
- C staje się funkcją ;; C'=\frac1{p\ln p}\;\Rightarrow\;C(p)=\ln|\ln p|+C_1 ;; Podstaw t = ln p.
- Zapisz parę ;; x=\frac{\ln|\ln p|+C_1}p,\qquad y=\ln p\,(1-xp)+xp ;; y z zadania.
- Dopisz zgubione ;; \ln p=0\;\Rightarrow\;p=1\;\Rightarrow\;y=x ;; Dzieliłeś przez ln p.
@8.14
src lab 4, zad. 7
q $y=\tfrac12xy'+\arcsin y'$
hint Bliźniak zadania z kolosa (8.1), tylko inny znak.
eq y-x*p/2-arcsin(p)
par C*p-2sqrt(1-p^2) ; x*p/2+arcsin(p)
- Wstaw p i zróżniczkuj po x ;; p=\tfrac12p+\left(\tfrac12x+\frac1{\sqrt{1-p^2}}\right)p' ;; Pochodna arcsin ma plus.
- Odwróć na dx/dp ;; \frac{dx}{dp}=\frac xp+\frac2{p\sqrt{1-p^2}} ;; Dzielisz przez ½p.
- Wersja z zerem ;; x=Cp ;; dx/x = dp/p.
- C staje się funkcją ;; C'=\frac2{p^2\sqrt{1-p^2}}\;\Rightarrow\;C(p)=-\frac{2\sqrt{1-p^2}}p+C_1 ;; Ta sama całka co w 8.1, z minusem.
- Zapisz parę ;; x=C_1p-2\sqrt{1-p^2},\qquad y=\tfrac12xp+\arcsin p ;; y z zadania.
- Dopisz zgubione ;; p=0\;\Rightarrow\;y=0 ;; arcsin 0 = 0.
@8.15
src lab 4, zad. 8
q $y=x(y'-\operatorname{ctg}y')+(y')^2$
hint $p-\varphi=\operatorname{ctg}p$. Z zerem: $x=\frac{C\sin p}{\cos^2p}$.
eq y-x*(p-ctg(p))-p^2
par sin(p)/(cos(p))^2*(2p*sin(p)+2cos(p)+C) ; x*(p-ctg(p))+p^2
- Zróżniczkuj po x i zbierz p′ ;; \operatorname{ctg}p=\left[x\left(1+\frac1{\sin^2p}\right)+2p\right]p' ;; Pochodna −ctg to +1/sin².
- Odwróć na dx/dp ;; \frac{dx}{dp}=\left(\operatorname{tg}p+\frac1{\sin p\cos p}\right)x+2p\operatorname{tg}p ;; Mnożysz przez tg p.
- Wersja z zerem ;; \ln|x|=-\ln|\cos p|+\ln|\operatorname{tg}p|+C_1\;\Rightarrow\;x=\frac{C\sin p}{\cos^2p} ;; Całka z 1/(sin cos) to ln|tg|.
- C staje się funkcją ;; C'=2p\cos p ;; tg p · cos²p / sin p = cos p.
- Scałkuj przez części ;; C(p)=2p\sin p+2\cos p+C_1 ;; ∫p cos p.
- Zapisz parę ;; x=\frac{\sin p}{\cos^2p}\left(2p\sin p+2\cos p+C_1\right),\qquad y=x(p-\operatorname{ctg}p)+p^2 ;; y z zadania.
- Dopisz zgubione ;; \operatorname{ctg}p=0:\quad p=\tfrac\pi2+k\pi\;\Rightarrow\;y=px+p^2 ;; Całe pęki prostych.
@8.16
src lab 4, zad. 9
q $y+x(y'+2)=\tfrac13(y')^3$
hint $\varphi=-(p+2)$. Z zerem: $x=\frac C{\sqrt{p+1}}$.
eq y+x*(p+2)-p^3/3
par C/sqrt(p+1)+(p+1)^2/5-2(p+1)/3+1 ; p^3/3-x*(p+2)
- Wylicz y ;; y=-x(p+2)+\tfrac13p^3 ;; Teraz widać Lagrange'a.
- Zróżniczkuj po x i zbierz p′ ;; 2p+2=\left(-x+p^2\right)p' ;; p + p + 2.
- Odwróć na dx/dp ;; \frac{dx}{dp}=-\frac x{2(p+1)}+\frac{p^2}{2(p+1)} ;; Dzielisz przez 2(p+1).
- Wersja z zerem ;; x=\frac C{\sqrt{p+1}} ;; −½ ln(p+1).
- C staje się funkcją ;; C'=\frac{p^2}{2\sqrt{p+1}} ;; Mnożysz przez pierwiastek.
- Podstaw t = p + 1 i scałkuj ;; C(p)=\tfrac15t^{5/2}-\tfrac23t^{3/2}+t^{1/2}+C_1 ;; p² = t² − 2t + 1.
- Zapisz parę ;; x=\frac{C_1}{\sqrt{p+1}}+\tfrac15(p+1)^2-\tfrac23(p+1)+1,\qquad y=\tfrac13p^3-x(p+2) ;; Dzielisz przez √t.
- Dopisz zgubione ;; p=-1\;\Rightarrow\;y=-x-\tfrac13 ;; Dzieliłeś przez p + 1.
@8.17
src lab 4, zad. 1
q $y=y'x^2+x$
hint Tak jak wydrukowane, to zwykłe liniowe: $y'-\frac y{x^2}=-\frac1x$.
- Zobacz typ ;; y'-\frac1{x^2}\,y=-\frac1x ;; Przy x² stoi samo y′, więc wyliczasz y′. To schemat 5, nie 8.
- Wersja z zerem ;; y=Ce^{-1/x} ;; ∫dx/x² = −1/x.
- C staje się funkcją ;; C'=-\frac{e^{1/x}}x ;; Mnożysz przez e do 1/x.
- Zostaw całkę ;; y=e^{-1/x}\left(C-\int\frac{e^{1/x}}x\,dx\right) ;; Tej całki nie da się zapisać wzorem. W treści jest pewnie literówka.
@8.18
src lab 4, przykład 1.2
q $y=2y'x+(y')^2+\dfrac{x^2}2$
hint Zróżniczkuj i wyłącz $(x+p)$ przed nawias.
eq y-2p*x-p^2-x^2/2
sol y=-x^2/4+C*x+C^2
- Wstaw p i zróżniczkuj po x ;; p=2p+2x\,p'+2p\,p'+x ;; 2px to iloczyn.
- Przenieś i wyłącz nawias ;; (x+p)(2p'+1)=0 ;; 2p′(x+p) + (x+p).
- Pierwszy przypadek ;; 2p'+1=0\;\Rightarrow\;p=-\tfrac x2+C ;; Zwykła całka.
- Wstaw p do y ;; y=2x\left(C-\tfrac x2\right)+\left(C-\tfrac x2\right)^2+\tfrac{x^2}2=-\tfrac14x^2+Cx+C^2 ;; −1 + ¼ + ½ = −¼.
- Drugi przypadek ;; p=-x\;\Rightarrow\;y=-2x^2+x^2+\tfrac{x^2}2=-\tfrac{x^2}2 ;; To dodatkowe rozwiązanie, bez C.
@8.19
src lab 4, przykład 1.4
q $x=(y')^2-y'+10$
hint $dx=(2p-1)\,dp$, $dy=p\,dx$.
eq x-p^2+p-10
par p^2-p+10 ; 2p^3/3-p^2/2+C
- Policz dx ;; dx=(2p-1)\,dp ;; Pochodna po p.
- Użyj dy = p dx ;; dy=(2p^2-p)\,dp ;; Mnożysz przez p.
- Scałkuj ;; y=\tfrac23p^3-\tfrac12p^2+C ;; Zwykły wielomian.
- Zapisz parę ;; x=p^2-p+10,\qquad y=\tfrac23p^3-\tfrac12p^2+C ;; Gotowe.
@8b.1
eq y-x*p+p^3
sol y=C*x-C^3
- Rozwiązanie ogólne ;; y=Cx-C^3 ;; C zamiast y′.
- Wypisz ψ i pochodną ;; \psi=-p^3,\qquad\psi'=-3p^2 ;; Z minusem!
- Policz x ;; x=-\psi'=3p^2 ;; Minus z minusem.
- Policz y ;; y=xp-p^3=3p^3-p^3=2p^3 ;; Wstawiasz x.
- Zapisz osobliwe ;; x=3p^2,\quad y=2p^3\qquad(27y^2=4x^3) ;; Postać bez p jest dla chętnych.
@8b.2
eq y-x*p-p^3
sol y=C*x+C^3
- Rozwiązanie ogólne ;; y=Cx+C^3 ;; C zamiast y′.
- Wypisz ψ i pochodną ;; \psi=p^3,\qquad\psi'=3p^2 ;; Bez minusa.
- Policz x ;; x=-3p^2 ;; Minus ze wzoru.
- Policz y ;; y=xp+p^3=-3p^3+p^3=-2p^3 ;; Wstawiasz x.
- Zapisz osobliwe ;; x=-3p^2,\quad y=-2p^3\qquad(27y^2=-4x^3) ;; Gotowe.
@8b.3
eq y-x*p+sin(p)
sol y=C*x-sin(C)
- Rozwiązanie ogólne ;; y=Cx-\sin C ;; C zamiast y′, w sinusie też.
- Wypisz ψ i pochodną ;; \psi=-\sin p,\qquad\psi'=-\cos p ;; Gotowce.
- Policz x ;; x=\cos p ;; Minus z minusem.
- Policz y ;; y=p\cos p-\sin p ;; xp + ψ.
- Zapisz osobliwe ;; x=\cos p,\quad y=p\cos p-\sin p ;; p zostaje jako parametr.
@8b.4
src lab 4, zad. 10 (z poprawioną literówką)
q $y=y'x+e^{y'}$
hint $\psi=e^p$, więc $x=-e^p$.
eq y-x*p-e^p
sol y=C*x+e^C
- Rozwiązanie ogólne ;; y=Cx+e^C ;; W PDF-ie jest e do y, ale chodzi o e do y′.
- Policz x ;; x=-\psi'(p)=-e^p ;; Pochodna eᵖ to eᵖ.
- Policz y ;; y=-pe^p+e^p=(1-p)e^p ;; xp + ψ.
- Zapisz osobliwe ;; x=-e^p,\quad y=(1-p)e^p\qquad\left(y=x\ln(-x)-x\right) ;; Bez p: p = ln(−x).
@8b.5
src lab 4, zad. 12
q $y=y'x+\sqrt{1-(y')^2}+y'\arcsin y'$
hint Pochodna $\psi$ upraszcza się do samego $\arcsin p$.
eq y-x*p-sqrt(1-p^2)-p*arcsin(p)
sol y=C*x+sqrt(1-C^2)+C*arcsin(C)
- Rozwiązanie ogólne ;; y=Cx+\sqrt{1-C^2}+C\arcsin C ;; C w każde miejsce po y′.
- Policz ψ′ ;; \psi'=-\frac p{\sqrt{1-p^2}}+\arcsin p+\frac p{\sqrt{1-p^2}}=\arcsin p ;; Ułamki się skracają.
- Policz x ;; x=-\arcsin p ;; Minus ze wzoru.
- Policz y ;; y=-p\arcsin p+\sqrt{1-p^2}+p\arcsin p=\sqrt{1-p^2} ;; Też się skraca.
- Wyrzuć p ;; p=-\sin x\;\Rightarrow\;y=\cos x\quad\left(|x|\le\tfrac\pi2\right) ;; Osobliwe to zwykły cosinus. Ładne, co?
@8b.6
src lab 4, zad. 13
q $y=y'x+y'\sin y'$
hint $\psi=p\sin p$, $\psi'=\sin p+p\cos p$.
eq y-x*p-p*sin(p)
sol y=C*x+C*sin(C)
- Rozwiązanie ogólne ;; y=Cx+C\sin C ;; C zamiast y′.
- Policz ψ′ ;; \psi'=\sin p+p\cos p ;; Pochodna iloczynu.
- Policz x ;; x=-\sin p-p\cos p ;; Minus przed całością.
- Policz y ;; y=-p\sin p-p^2\cos p+p\sin p=-p^2\cos p ;; p sin p się skraca.
- Zapisz osobliwe ;; x=-\sin p-p\cos p,\quad y=-p^2\cos p ;; Gotowe.
@9.1
eq q-y-cosh(x)-sin(x)
sol y=C1*e^x+C2*e^(-x)+x*e^x/4-x*e^(-x)/4-sin(x)/2
- Równanie na r ;; r^2-1=0\;\Rightarrow\;r=\pm1,\quad y_0=C_1e^x+C_2e^{-x} ;; y′ nie ma, więc brak r.
- Rozpisz prawą stronę ;; \cosh x=\tfrac12e^x+\tfrac12e^{-x} ;; Trzy kawałki: eˣ, e⁻ˣ, sin x.
- Kawałek z eˣ (rezonans) ;; y_1=Axe^x:\quad y_1''-y_1=2Ae^x=\tfrac12e^x\;\Rightarrow\;A=\tfrac14 ;; eˣ już jest w y₀, więc razy x.
- Kawałek z e⁻ˣ (rezonans) ;; y_2=Bxe^{-x}:\quad y_2''-y_2=-2Be^{-x}=\tfrac12e^{-x}\;\Rightarrow\;B=-\tfrac14 ;; Znowu razy x. Uwaga na minus.
- Kawałek z sin ;; y_3=D\sin x:\quad-D-D=1\;\Rightarrow\;D=-\tfrac12 ;; Cosinus wyszedłby z zerem, bo nie ma y′.
- Zbierz ;; y=C_1e^x+C_2e^{-x}+\tfrac14xe^x-\tfrac14xe^{-x}-\tfrac12\sin x ;; Pięć składników.
@9.2
eq q+3p-3-9x^2+sin(x)
sol y=C1+C2*e^(-3x)+x^3-x^2+5x/3+3cos(x)/10+sin(x)/10
- Równanie na r ;; r^2+3r=0\;\Rightarrow\;r=0,\,-3,\quad y_0=C_1+C_2e^{-3x} ;; Stała już jest w y₀.
- Zgadnij wielomian ;; y_1=ax^3+bx^2+cx ;; Rezonans ze stałą, więc razy x.
- Wstaw i porównaj ;; 9a=9,\quad6a+6b=0,\quad2b+3c=3\;\Rightarrow\;a=1,\;b=-1,\;c=\tfrac53 ;; Przy x², x i bez x.
- Kawałek z −sin ;; A\cos x+B\sin x:\quad-A+3B=0,\;-B-3A=-1\;\Rightarrow\;A=\tfrac3{10},\;B=\tfrac1{10} ;; A = 3B.
- Zbierz ;; y=C_1+C_2e^{-3x}+x^3-x^2+\tfrac53x+\tfrac3{10}\cos x+\tfrac1{10}\sin x ;; Gotowe.
@9.3
eq q-4p+4y-e^x-x^2
sol y=(C1+C2*x)e^(2x)+e^x+x^2/4+x/2+3/8
- Równanie na r ;; r^2-4r+4=(r-2)^2\;\Rightarrow\;r=2\text{ podwójne},\quad y_0=(C_1+C_2x)e^{2x} ;; Podwójne, więc dochodzi x.
- Kawałek z eˣ ;; Ae^x:\quad A-4A+4A=1\;\Rightarrow\;A=1 ;; r = 1 nie jest pierwiastkiem, bez rezonansu.
- Kawałek z x² ;; ax^2+bx+c:\quad4a=1,\;-8a+4b=0,\;2a-4b+4c=0 ;; y″ − 4y′ + 4y.
- Wylicz ;; a=\tfrac14,\;b=\tfrac12,\;c=\tfrac38 ;; 4c = 4b − 2a = 2 − ½.
- Zbierz ;; y=(C_1+C_2x)e^{2x}+e^x+\tfrac14x^2+\tfrac12x+\tfrac38 ;; Gotowe.
@9.4
eq q+y-sin(x)+cos(x)-x
sol y=C1*cos(x)+C2*sin(x)-x*cos(x)/2-x*sin(x)/2+x
- Równanie na r ;; r^2+1=0\;\Rightarrow\;r=\pm i,\quad y_0=C_1\cos x+C_2\sin x ;; α = 0, ω = 1.
- Zgadnij do sin i cos (rezonans) ;; y_1=x(A\cos x+B\sin x) ;; Oba już są w y₀, więc razy x.
- Wstaw ;; y_1''+y_1=-2A\sin x+2B\cos x ;; Składniki z x się skracają. Zawsze tak jest w rezonansie.
- Porównaj ;; -2A=1,\;2B=-1\;\Rightarrow\;A=-\tfrac12,\;B=-\tfrac12 ;; Prawa strona: sin x − cos x.
- Kawałek z x ;; y_2=x ;; x″ + x = x, od razu pasuje.
- Zbierz ;; y=C_1\cos x+C_2\sin x-\tfrac12x\cos x-\tfrac12x\sin x+x ;; Gotowe.
@9.5
eq q-4p-5y-e^(-x)*(3x^2+1)
sol y=C1*e^(5x)+C2*e^(-x)-e^(-x)*(x^3/6+x^2/12+7x/36)
- Równanie na r ;; r^2-4r-5=0\;\Rightarrow\;r=5,\,-1,\quad y_0=C_1e^{5x}+C_2e^{-x} ;; Delta = 36.
- Zgadnij (rezonans) ;; y_1=e^{-x}(ax^3+bx^2+cx) ;; e⁻ˣ już jest, więc wielomian razy x.
- Wstaw ;; e^{-x}\left(g''-6g'\right)=e^{-x}(3x^2+1),\quad g=ax^3+bx^2+cx ;; Współczynnik przy g′ to 2r − 4 = −6, samo g znika.
- Porównaj ;; -18a=3,\quad6a-12b=0,\quad2b-6c=1 ;; Przy x², x i bez x.
- Wylicz ;; a=-\tfrac16,\;b=-\tfrac1{12},\;c=-\tfrac7{36} ;; Każde z poprzedniego.
- Zbierz ;; y=C_1e^{5x}+C_2e^{-x}-e^{-x}\left(\tfrac16x^3+\tfrac1{12}x^2+\tfrac7{36}x\right) ;; Minus przed nawias.
@9.6
src lab 5, zajęcia 1
q $y''-3y'-4y=4x^2-e^x$
hint $r=4,\,-1$. Rezonansu nie ma.
eq q-3p-4y-4x^2+e^x
sol y=C1*e^(4x)+C2*e^(-x)-x^2+3x/2-13/8+e^x/6
- Równanie na r ;; r^2-3r-4=0\;\Rightarrow\;r=4,\,-1,\quad y_0=C_1e^{4x}+C_2e^{-x} ;; Delta = 25.
- Kawałek z 4x² ;; ax^2+bx+c:\quad-4a=4,\;-6a-4b=0,\;2a-3b-4c=0 ;; y″ − 3y′ − 4y.
- Wylicz ;; a=-1,\;b=\tfrac32,\;c=-\tfrac{13}8 ;; 4c = 2a − 3b = −2 − 4,5.
- Kawałek z −eˣ ;; Ae^x:\quad A-3A-4A=-1\;\Rightarrow\;A=\tfrac16 ;; −6A = −1.
- Zbierz ;; y=C_1e^{4x}+C_2e^{-x}-x^2+\tfrac32x-\tfrac{13}8+\tfrac16e^x ;; Gotowe.
@9.7
src lab 5, zajęcia 3
q $y''+2y'+y=x\sinh x$
hint $x\sinh x=\frac12xe^x-\frac12xe^{-x}$, a $r=-1$ jest podwójne.
eq q+2p+y-x*sinh(x)
sol y=(C1+C2*x)e^(-x)+(x-1)e^x/8-x^3*e^(-x)/12
- Równanie na r ;; (r+1)^2=0\;\Rightarrow\;y_0=(C_1+C_2x)e^{-x} ;; Podwójny pierwiastek −1.
- Rozpisz prawą stronę ;; x\sinh x=\tfrac12xe^x-\tfrac12xe^{-x} ;; Dwa kawałki.
- Kawałek z xeˣ ;; (ax+b)e^x:\quad4a=\tfrac12,\;4a+4b=0\;\Rightarrow\;a=\tfrac18,\;b=-\tfrac18 ;; g″ + 4g′ + 4g.
- Kawałek z xe⁻ˣ (podwójny rezonans) ;; x^2(cx+d)e^{-x}:\quad g''=6cx+2d=-\tfrac12x\;\Rightarrow\;c=-\tfrac1{12},\;d=0 ;; Podwójne r, więc razy x². Zostaje samo g″.
- Zbierz ;; y=(C_1+C_2x)e^{-x}+\tfrac18(x-1)e^x-\tfrac1{12}x^3e^{-x} ;; Gotowe.
@9.8
src lab 5, zajęcia 5
q $y''+4y=e^{2x}+2x\sin x$
hint $r=\pm2i$. Zgaduj $Ae^{2x}$ i $(ax+b)\cos x+(cx+d)\sin x$.
eq q+4y-e^(2x)-2x*sin(x)
sol y=C1*cos(2x)+C2*sin(2x)+e^(2x)/8+2x*sin(x)/3-4cos(x)/9
- Równanie na r ;; r=\pm2i,\quad y_0=C_1\cos2x+C_2\sin2x ;; sin x to nie sin 2x, więc rezonansu nie będzie.
- Kawałek z e²ˣ ;; 4A+4A=1\;\Rightarrow\;A=\tfrac18 ;; y″ = 4A e²ˣ.
- Zgadnij do 2x sin x ;; y_2=(ax+b)\cos x+(cx+d)\sin x ;; Wielomian przy obu.
- Wstaw ;; y_2''+4y_2=(3ax+3b+2c)\cos x+(3cx+3d-2a)\sin x ;; Pogrupowane.
- Porównaj ;; 3a=0,\;3c=2,\;3b+2c=0,\;3d-2a=0\;\Rightarrow\;c=\tfrac23,\;b=-\tfrac49,\;a=d=0 ;; Dwie literki to zera.
- Zbierz ;; y=C_1\cos2x+C_2\sin2x+\tfrac18e^{2x}+\tfrac23x\sin x-\tfrac49\cos x ;; Gotowe.
@9.9
src lab 5, zajęcia 7
q $y''+2y'+5y=x-\cos2x$
hint $r=-1\pm2i$. To $e^{-x}\cos2x$, a nie $\cos2x$, więc bez rezonansu.
eq q+2p+5y-x+cos(2x)
sol y=e^(-x)*(C1*cos(2x)+C2*sin(2x))+x/5-2/25-cos(2x)/17-4sin(2x)/17
- Równanie na r ;; r^2+2r+5=0\;\Rightarrow\;r=-1\pm2i,\quad y_0=e^{-x}(C_1\cos2x+C_2\sin2x) ;; Delta = −16, pierwiastek 4i.
- Kawałek z x ;; ax+b:\quad5a=1,\;2a+5b=0\;\Rightarrow\;a=\tfrac15,\;b=-\tfrac2{25} ;; y″ = 0.
- Kawałek z −cos 2x ;; A\cos2x+B\sin2x:\quad A+4B=-1,\;B-4A=0 ;; −4A + 4B + 5A = A + 4B.
- Wylicz ;; A=-\tfrac1{17},\;B=-\tfrac4{17} ;; B = 4A.
- Zbierz ;; y=e^{-x}(C_1\cos2x+C_2\sin2x)+\tfrac15x-\tfrac2{25}-\tfrac1{17}\cos2x-\tfrac4{17}\sin2x ;; Gotowe.
@9.10
src lab 5, zad. 1
q $y''-y=x$
hint Zgaduj $ax+b$.
eq q-y-x
sol y=C1*e^x+C2*e^(-x)-x
- Równanie na r ;; r=\pm1,\quad y_0=C_1e^x+C_2e^{-x} ;; r² = 1.
- Zgadnij ;; y_1=ax+b:\quad-ax-b=x\;\Rightarrow\;a=-1,\;b=0 ;; y″ = 0.
- Zbierz ;; y=C_1e^x+C_2e^{-x}-x ;; Rozgrzewka zrobiona.
@9.11
src lab 5, zad. 3
q $y''-2y'-2y=\cos\sqrt3x$
hint $r=1\pm\sqrt3$ (rzeczywiste!), więc rezonansu nie ma.
eq q-2p-2y-cos(sqrt(3)x)
sol y=C1*e^((1+sqrt(3))x)+C2*e^((1-sqrt(3))x)-5cos(sqrt(3)x)/37-2sqrt(3)*sin(sqrt(3)x)/37
- Równanie na r ;; r=1\pm\sqrt3,\quad y_0=C_1e^{(1+\sqrt3)x}+C_2e^{(1-\sqrt3)x} ;; Delta = 12.
- Zgadnij ;; y_1=A\cos\sqrt3x+B\sin\sqrt3x ;; √3 w r i √3 w cosinusie to przypadek, nie rezonans.
- Wstaw i pogrupuj ;; -5A-2\sqrt3B=1,\qquad2\sqrt3A-5B=0 ;; y″ daje −3, −2y daje −2.
- Wylicz ;; B=\tfrac{2\sqrt3}5A\;\Rightarrow\;A=-\tfrac5{37},\;B=-\tfrac{2\sqrt3}{37} ;; −5A − 12A/5 = −37A/5.
- Zbierz ;; y=C_1e^{(1+\sqrt3)x}+C_2e^{(1-\sqrt3)x}-\tfrac5{37}\cos\sqrt3x-\tfrac{2\sqrt3}{37}\sin\sqrt3x ;; Gotowe.
@9.12
src lab 5, zad. 4
q $y''+5y=x+\sin\pi x$
hint Nie ma $y'$, więc wystarczy samo $B\sin\pi x$.
eq q+5y-x-sin(pi*x)
sol y=C1*cos(sqrt(5)x)+C2*sin(sqrt(5)x)+x/5+sin(pi*x)/(5-pi^2)
- Równanie na r ;; r=\pm\sqrt5\,i,\quad y_0=C_1\cos\sqrt5x+C_2\sin\sqrt5x ;; α = 0.
- Kawałek z x ;; 5a=1\;\Rightarrow\;y_1=\tfrac15x ;; y″ = 0.
- Kawałek z sin πx ;; -\pi^2B+5B=1\;\Rightarrow\;B=\frac1{5-\pi^2} ;; Brzydka liczba, ale poprawna.
- Zbierz ;; y=C_1\cos\sqrt5x+C_2\sin\sqrt5x+\tfrac15x+\frac{\sin\pi x}{5-\pi^2} ;; Gotowe.
@9.13
src lab 5, przykład 2.1
q $y''+4y=0$
hint $r^2=-4$.
eq q+4y
sol y=C1*sin(2x)+C2*cos(2x)
- Równanie na r ;; r^2+4=0\;\Rightarrow\;r=\pm2i ;; Zespolone: α = 0, ω = 2.
- Zapisz wynik ;; y=C_1\sin2x+C_2\cos2x ;; Prawa strona to 0, więc to koniec.
@9.14
src lab 5, przykład 2.2
q $y''+4y'+5y=0$
hint $r=-2\pm i$.
eq q+4p+5y
sol y=e^(-2x)*(C1*sin(x)+C2*cos(x))
- Równanie na r ;; r^2+4r+5=0,\;\Delta=-4\;\Rightarrow\;r=-2\pm i ;; α = −2, ω = 1.
- Zapisz wynik ;; y=e^{-2x}(C_1\sin x+C_2\cos x) ;; Drgania, które gasną.
@9.15
src lab 5, przykład 3.1
q $y''+y=e^{2x}+4x\cos x$
hint Rezonans: zgaduj $x(ax+b)\sin x+x(cx+d)\cos x$.
eq q+y-e^(2x)-4x*cos(x)
sol y=C1*sin(x)+C2*cos(x)+e^(2x)/5+x^2*sin(x)+x*cos(x)
- Równanie na r ;; r=\pm i,\quad y_0=C_1\sin x+C_2\cos x ;; Czyli sin i cos są zajęte.
- Kawałek z e²ˣ ;; 4A+A=1\;\Rightarrow\;A=\tfrac15 ;; Bez rezonansu.
- Zgadnij do 4x cos x (rezonans) ;; y_2=(ax^2+bx)\sin x+(cx^2+dx)\cos x ;; ax + b razy x.
- Wstaw ;; (2a-4cx-2d)\sin x+(4ax+2b+2c)\cos x=4x\cos x ;; Składniki z x² się skracają.
- Porównaj ;; 4a=4,\;c=0,\;2a-2d=0,\;2b+2c=0\;\Rightarrow\;a=1,\;d=1,\;b=c=0 ;; Dwie literki to zera.
- Zbierz ;; y=C_1\sin x+C_2\cos x+\tfrac15e^{2x}+x^2\sin x+x\cos x ;; Gotowe.
@10.1
eq x^2*q-x*p+1-x^2
sol y=C1+C2*x^2+x^2*ln(x)/2+ln(x)/2
- Przenieś jedynkę i podstaw x = eᵘ ;; y''-2y'=e^{2u}-1 ;; p = −1, więc p − 1 = −2.
- Równanie na r ;; r=0,\,2,\quad y_0=C_1+C_2e^{2u} ;; r(r − 2) = 0.
- Kawałek z e²ᵘ (rezonans) ;; Aue^{2u}:\quad(4u+4)A-2(2u+1)A=2A=1\;\Rightarrow\;A=\tfrac12 ;; e²ᵘ już jest, więc razy u.
- Kawałek z −1 (rezonans) ;; Bu:\quad-2B=-1\;\Rightarrow\;B=\tfrac12 ;; Stała już jest, więc razy u.
- Wróć do x ;; y=C_1+C_2x^2+\tfrac12x^2\ln x+\tfrac12\ln x ;; u = ln x, e²ᵘ = x².
@10.2
eq x^2*q+x*p-y-x
sol y=C1*x+C2/x+x*ln(x)/2
- Podstaw x = eᵘ ;; y''-y=e^u ;; p = 1, więc p − 1 = 0 i y′ znika.
- Równanie na r ;; r=\pm1,\quad y_0=C_1e^u+C_2e^{-u} ;; r² = 1.
- Kawałek z eᵘ (rezonans) ;; Aue^u:\quad2A=1\;\Rightarrow\;A=\tfrac12 ;; Jak w 9.1.
- Wróć do x ;; y=C_1x+\frac{C_2}x+\tfrac12x\ln x ;; e⁻ᵘ = 1/x.
@10.3
eq x^2*q+3x*p+5y
sol y=(C1*cos(2ln(x))+C2*sin(2ln(x)))/x
- Podstaw x = eᵘ ;; y''+2y'+5y=0 ;; 3 − 1 = 2.
- Równanie na r ;; r^2+2r+5=0\;\Rightarrow\;r=-1\pm2i ;; Delta = −16.
- Zapisz w u ;; y=e^{-u}(C_1\cos2u+C_2\sin2u) ;; α = −1, ω = 2.
- Wróć do x ;; y=\frac1x\left(C_1\cos(2\ln x)+C_2\sin(2\ln x)\right) ;; Gotowe.
@10.4
eq x^2*q-4x*p+4y
sol y=C1*x+C2*x^4
- Podstaw x = eᵘ ;; y''-5y'+4y=0 ;; −4 − 1 = −5.
- Równanie na r ;; r^2-5r+4=0\;\Rightarrow\;r=1,\,4 ;; Delta = 9.
- Wróć do x ;; y=C_1e^u+C_2e^{4u}=C_1x+C_2x^4 ;; Gotowe.
@10.5
eq x^2*q-x*p+y
sol y=(C1+C2*ln(x))x
- Podstaw x = eᵘ ;; y''-2y'+y=0 ;; −1 − 1 = −2.
- Równanie na r ;; (r-1)^2=0\;\Rightarrow\;r=1\text{ podwójne} ;; Dochodzi mnożnik u.
- Wróć do x ;; y=(C_1+C_2u)e^u=(C_1+C_2\ln x)\,x ;; Gotowe.
@10.6
src lab 5, zad. 6
q $x^2y''-2y=x^3\sin x$
hint Zgadywać się nie da. Uzmiennij obie stałe: $C_1'y_1+C_2'y_2=0$ i $C_1'y_1'+C_2'y_2'=f$, gdzie $f$ to prawa strona po podzieleniu przez $x^2$.
eq x^2*q-2y-x^3*sin(x)
sol y=C1*x^2+C2/x-x*sin(x)-2cos(x)+2sin(x)/x
- Część z zerem ;; r^2-r-2=0\;\Rightarrow\;r=2,\,-1,\quad y_0=C_1x^2+\frac{C_2}x ;; p = 0, więc p − 1 = −1.
- Podziel przez x² ;; y''-\frac2{x^2}y=x\sin x ;; Do uzmienniania przed y″ musi być 1.
- Układ na C₁′ i C₂′ ;; \begin{cases}C_1'x^2+\frac{C_2'}x=0\\2xC_1'-\frac{C_2'}{x^2}=x\sin x\end{cases} ;; Drugi wiersz to pochodne y₁ i y₂.
- Rozwiąż układ ;; C_2'=-x^3C_1'\;\Rightarrow\;C_1'=\tfrac13\sin x,\quad C_2'=-\tfrac13x^3\sin x ;; 2x + x = 3x.
- Scałkuj ;; C_1=-\tfrac13\cos x,\qquad C_2=\tfrac13\left(x^3\cos x-3x^2\sin x-6x\cos x+6\sin x\right) ;; Druga: trzy razy przez części.
- Wstaw i uprość ;; y=C_1x^2+\frac{C_2}x-x\sin x-2\cos x+\frac{2\sin x}x ;; Składniki z x² cos x się skracają.
@10.7
src lab 5, przykład 4.1
q $x^2y''-2xy'+6y=0$
hint $r^2-3r+6=0$.
eq x^2*q-2x*p+6y
sol y=x^(3/2)*(C1*sin(sqrt(15)/2*ln(x))+C2*cos(sqrt(15)/2*ln(x)))
- Podstaw x = eᵘ ;; y''-3y'+6y=0 ;; −2 − 1 = −3.
- Równanie na r ;; \Delta=9-24=-15\;\Rightarrow\;r=\frac{3\pm i\sqrt{15}}2 ;; α = 3/2, ω = √15/2.
- Wróć do x ;; y=x^{3/2}\left(C_1\sin\left(\tfrac{\sqrt{15}}2\ln x\right)+C_2\cos\left(\tfrac{\sqrt{15}}2\ln x\right)\right) ;; Gotowe.
@10.8
src lab 5, przykład 4.2
q $x^2y''+xy'-y=x^2$
hint $y''-y=e^{2u}$.
eq x^2*q+x*p-y-x^2
sol y=C1*x+C2/x+x^2/3
- Podstaw x = eᵘ ;; y''-y=e^{2u} ;; y′ znika.
- Część z zerem ;; y_0=C_1e^u+C_2e^{-u} ;; r = ±1.
- Zgadnij ;; 4A-A=1\;\Rightarrow\;A=\tfrac13 ;; Bez rezonansu.
- Wróć do x ;; y=C_1x+\frac{C_2}x+\tfrac13x^2 ;; Gotowe.
@11.1
tn W^{1,1}=N ; H^1_0=N ; L^\infty=N ; W^{1,\infty}=N
- Sprawdź sklejenia f ;; x=1:\;2\ln1=0=1-1\;\checkmark\qquad x=2:\;4-1=3\;\checkmark ;; Skoków brak. Problem jest gdzie indziej.
- Policz f′ ;; f'=\tfrac2x,\quad2x,\quad0 ;; Na kolejnych kawałkach.
- Zobacz, co się dzieje przy zerze ;; \ln x\to-\infty,\qquad\int_0^1\tfrac2x\,dx=\infty ;; Obie rzeczy są złe.
- Odczytaj z tabelki ;; W^{1,1}\text{ NIE},\;H^1_0\text{ NIE},\;L^\infty\text{ NIE},\;W^{1,\infty}\text{ NIE} ;; f′ niecałkowalna zabija W¹,¹, f nieograniczona zabija L^∞.
@11.2
tn H^1=T ; H^1_0=N ; H^2=T ; W^{1,\infty}=T
- Rozpisz na kawałki ;; f=\begin{cases}-x^2&x<0\\x^2&x>0\end{cases} ;; sgn x to −1 albo 1.
- Sklejenie f i pochodna ;; 0=0\;\checkmark,\qquad f'=\begin{cases}-2x\\2x\end{cases}=2|x| ;; f′ jest ograniczona przez 4.
- Sklejenie f′ i druga pochodna ;; 0=0\;\checkmark,\qquad f''=\mp2 ;; f″ skacze, ale to wolno. Ważne, że f′ nie skacze.
- Brzegi ;; f(2)=4\neq0 ;; Zero na dole odpada.
- Odczytaj z tabelki ;; H^1\text{ TAK},\;H^1_0\text{ NIE},\;H^2\text{ TAK},\;W^{1,\infty}\text{ TAK} ;; Gotowe.
@11.3
tn C^1=T ; H^1=T ; H^1_0=N ; W^{1,\infty}=T
- Sklejenie f w zerze ;; 0-\sin0=0,\qquad0+1-0-1=0\;\checkmark ;; Oba dają 0.
- Policz f′ ;; f'=\begin{cases}1-\cos x\\-2x+e^x-1\end{cases} ;; Na obu kawałkach ograniczona.
- Sklejenie f′ w zerze ;; 1-1=0,\qquad0+1-1=0\;\checkmark ;; Też pasuje, więc C¹.
- Brzegi ;; f(-1)=-1+\sin1\approx-0{,}16\neq0 ;; Jeden koniec wystarczy.
- Odczytaj z tabelki ;; C^1\text{ TAK},\;H^1\text{ TAK},\;H^1_0\text{ NIE},\;W^{1,\infty}\text{ TAK} ;; Gotowe.
@11.4
tn C^0=T ; C^1=N ; H^1=T ; H^2=N
- Rozbrój moduły ;; 0<x<1:\;|x-1|=1-x,\quad|1-x-1|=|-x|=x ;; Od środka.
- Czysta postać i sklejenie ;; f=\begin{cases}-\sin x\\x\end{cases},\qquad0=0\;\checkmark ;; Bez skoku.
- Policz f′ i sklejenie ;; f'=\begin{cases}-\cos x\\1\end{cases}:\quad-1\neq1 ;; Dziubek w zerze.
- Odczytaj z tabelki ;; C^0\text{ TAK},\;C^1\text{ NIE},\;H^1\text{ TAK},\;H^2\text{ NIE} ;; f′ ograniczona, więc H¹ jest.
@11.5
tn L^1_{loc}=T ; L^\infty=N ; W^{1,1}=N ; H^2=N
- Sklejenie f w jedynce ;; \ln1=0,\qquad|1-2|=1 ;; Skok o 1!
- Co przy zerze ;; \ln x\to-\infty,\qquad\int_0^1|\ln x|\,dx=1<\infty ;; Nieograniczona, ale całkowalna.
- Wnioski ze skoku ;; W^{1,1}\text{ NIE},\;H^2\text{ NIE} ;; Skok zabija wszystko, co ma pochodną.
- Odczytaj resztę ;; L^1_{loc}\text{ TAK},\;L^\infty\text{ NIE} ;; Skok w L nie przeszkadza.
@11.6
tn L^1=T ; H^1_0=N ; W^{2,1}=N ; W^{1,\infty}=N
- Sklejenie w zerze ;; |x|:\;0=0\;\checkmark ;; Tu tylko dziubek.
- Sklejenie w jedynce ;; |1|=1,\qquad\tfrac12\cdot1=\tfrac12 ;; Skok o −½.
- Odczytaj z tabelki ;; L^1\text{ TAK},\;H^1_0\text{ NIE},\;W^{2,1}\text{ NIE},\;W^{1,\infty}\text{ NIE} ;; Funkcja ograniczona na skończonym przedziale jest w L¹. Reszta odpada przez skok.
@11.7
tn W^{1,1}=T ; W^{1,1}_0=T ; W^{1,\infty}=N ; H^1_0=N
- Policz f′ ;; f'=\frac{-x}{\sqrt{1-x^2}} ;; Przy ±1 mianownik idzie do zera.
- W¹,∞ ;; |f'|\to\infty\;\Rightarrow\;\text{NIE} ;; Pochodna ucieka.
- W¹,¹ ;; \int_{-1}^1\frac{|x|}{\sqrt{1-x^2}}dx=2<\infty\;\Rightarrow\;\text{TAK} ;; Podstaw t = 1 − x².
- H¹ ;; \int\frac{x^2}{1-x^2}dx=\infty\;\Rightarrow\;\text{NIE} ;; Kwadrat zachowuje się jak 1/t.
- Brzegi ;; f(\pm1)=0\;\Rightarrow\;W^{1,1}_0\text{ TAK},\;H^1_0\text{ NIE} ;; Zera są, ale do H¹₀ trzeba najpierw być w H¹.
@11.8
src lab 7, zad. 7
q $\Omega=(-1,1)$, $\;f=x^2\operatorname{sgn}x$. Czy $H^1,\;H^1_0,\;H^2,\;W^{1,\infty}$?
hint Jak 11.2, tylko krótszy przedział.
tn H^1=T ; H^1_0=N ; H^2=T ; W^{1,\infty}=T
- Pochodne ;; f'=2|x|,\qquad f''=2\operatorname{sgn}x ;; f′ bez skoku.
- Brzegi ;; f(1)=1\neq0 ;; Zmienił się tylko brzeg i dalej nie jest zerem.
- Odczytaj z tabelki ;; H^1\text{ TAK},\;H^1_0\text{ NIE},\;H^2\text{ TAK},\;W^{1,\infty}\text{ TAK} ;; Tak samo jak na (−2, 2).
@11.9
src lab 7, zadanie z teorii
q $\Omega=(0,1)$, $\;f=x-x^2$. Czy $C_0^\infty,\;H^1_0,\;H^2_0$?
hint $C_0^\infty$ wymaga, żeby $f$ była zerem w całym otoczeniu brzegu. $H^2_0$ wymaga też $f'=0$ na brzegu.
tn C_0^\infty=N ; H^1_0=T ; H^2_0=N
- C₀^∞ ;; f(x)>0\text{ na całym }(0,1)\;\Rightarrow\;\text{NIE} ;; Musiałaby być zerem trochę przed końcem, a nie tylko w samym końcu.
- H¹₀ ;; f(0)=0,\;f(1)=0,\;f'\text{ ograniczona}\;\Rightarrow\;\text{TAK} ;; Wielomian, więc żadnych skoków.
- H²₀ ;; f'(x)=1-2x,\quad f'(0)=1\neq0\;\Rightarrow\;\text{NIE} ;; Pochodna na brzegu też musi być zerem.
@11.10
src lab 7, zad. 8
q $\Omega=(-1,1)^2$, $\;f=(1-|x|)(1-|y|)$. Czy $H^1,\;H^1_0,\;H^2,\;W^{1,\infty}$?
hint To daszek w 2D. Skoki sprawdzaj na prostych $x=0$ i $y=0$.
tn H^1=T ; H^1_0=T ; H^2=N ; W^{1,\infty}=T
- Pochodna po x ;; f_x=-\operatorname{sgn}x\,(1-|y|) ;; Ograniczona przez 1. Po y tak samo.
- H¹ i W¹,∞ ;; f\text{ ciągła, pochodne ograniczone}\;\Rightarrow\;\text{TAK, TAK} ;; Obszar skończony.
- Brzeg ;; |x|=1\text{ lub }|y|=1\;\Rightarrow\;f=0\;\Rightarrow\;H^1_0\text{ TAK} ;; Zero na całym brzegu kwadratu.
- H² ;; f_x\text{ skacze na prostej }x=0\;\Rightarrow\;H^2\text{ NIE} ;; Z −1 na +1 (razy 1 − |y|).
@11.11
src lab 7, zad. 9
q $\Omega=(-1,1)$, $\;f=|x|^{-s}\ln|x|$. Dla jakich $s$: (a) $f\in L^1$, (b) $f\in W^{1,1}$?
hint Logarytm nic nie zmienia: liczy się tylko potęga $x$.
- (a) Porównaj z potęgą ;; \int_0^1x^{-s}|\ln x|\,dx<\infty\iff s<1 ;; Tak samo jak dla samego x⁻ˢ.
- (b) Policz pochodną ;; f'\sim|x|^{-s-1}\left(1-s\ln|x|\right) ;; Potęga spada o 1.
- (b) Warunek na całkę ;; s+1<1\iff s<0 ;; Dla s = 0 zostaje 1/x, a to już ∞.
- (b) Sprawdź skok w zerze ;; s<0:\;f\to0\text{ z obu stron}\;\checkmark ;; Bez skoku, więc bez delty.
- Zapisz wynik ;; \text{(a) }s<1,\qquad\text{(b) }s<0 ;; Gotowe.
@11.12
src lab 6, zad. 1
q $\Omega=(0,1)$, $\;f=x^3\cos\frac1{x^2}$. Czy $C^0(\Omega),\;C^0(\overline\Omega),\;C^1(\Omega),\;C^1(\overline\Omega)$?
hint Kreska nad $\Omega$ znaczy „razem z brzegiem”. Sprawdź granice w zerze.
tn C^0(\Omega)=T ; C^0(\overline\Omega)=T ; C^1(\Omega)=T ; C^1(\overline\Omega)=N
- Wewnątrz ;; x>0:\;f\text{ gładka}\;\Rightarrow\;C^0(\Omega),C^1(\Omega)\text{ TAK} ;; W środku nie ma żadnego problemu.
- Granica f w zerze ;; |f|\le x^3\to0\;\Rightarrow\;C^0(\overline\Omega)\text{ TAK} ;; Cosinus jest ograniczony.
- Policz f′ ;; f'=3x^2\cos\tfrac1{x^2}+2\sin\tfrac1{x^2} ;; x³ · 2/x³ = 2.
- Granica f′ w zerze ;; 2\sin\tfrac1{x^2}\text{ nie ma granicy}\;\Rightarrow\;C^1(\overline\Omega)\text{ NIE} ;; Drga coraz szybciej między −2 a 2.
@11.13
src lab 6, zad. 2
q $\Omega=(-1,1)$, $\;f=x^2\sin\frac1x$, $f(0)=0$. (a) Czy ma pochodną wszędzie? (b) Czy jest ograniczona? (c) Czy $f\in C^1$?
hint W zerze licz pochodną z definicji.
tn \text{(a)}=T ; \text{(b)}=T ; \text{(c)}=N
- Pochodna w zerze z definicji ;; f'(0)=\lim_{h\to0}\frac{h^2\sin\frac1h}h=\lim h\sin\tfrac1h=0 ;; Istnieje, więc (a) TAK.
- Pochodna poza zerem ;; f'(x)=2x\sin\tfrac1x-\cos\tfrac1x ;; Pochodna iloczynu.
- Ograniczoność ;; |f'|\le2+1=3 ;; (b) TAK.
- Ciągłość f′ w zerze ;; \cos\tfrac1x\text{ nie ma granicy}\;\Rightarrow\;f\notin C^1 ;; (c) NIE, choć pochodna wszędzie istnieje.
@11.14
src lab 6, zad. 4
q $f=|x|^{-p}$. Dla jakich $p$ jest $f\in L^1_{loc}$: (a) w $\mathbb R$, (b) w kole w $\mathbb R^2$, (c) w kuli w $\mathbb R^3$, (d) w kuli w $\mathbb R^n$?
hint Przejdź na promień $r$. W 2D dochodzi $r$, w 3D dochodzi $r^2$.
num (a) p < = 1 ; (b) p < = 2 ; (c) p < = 3
- (a) Jeden wymiar ;; \int_0^1r^{-p}dr<\infty\iff p<1 ;; Szybka całka ze schematu.
- (b) Dwa wymiary ;; 2\pi\int_0^1r^{-p}\,r\,dr<\infty\iff p-1<1\iff p<2 ;; Biegunowe dokładają r.
- (c) Trzy wymiary ;; 4\pi\int_0^1r^{-p}\,r^2dr<\infty\iff p<3 ;; Sferyczne dokładają r².
- (d) Ogólnie ;; c\int_0^1r^{-p}\,r^{n-1}dr<\infty\iff p<n ;; Każdy wymiar dokłada jedno r.
@11.15
src lab 7, zad. 1
q $\Omega$ to koło $x^2+y^2<1$, $\;f=\ln(x^2+y^2)$. Czy (a) $f\in L^1$, (b)* $f\in L^p$ dla $1\le p<\infty$?
hint $\ln(x^2+y^2)=2\ln r$, a $dx\,dy=r\,dr\,d\theta$.
tn L^1=T ; L^p=T
- Przejdź na biegunowe ;; \iint|f|=2\pi\int_0^12|\ln r|\,r\,dr ;; ln r² = 2 ln r.
- Policz ;; \int_0^1r|\ln r|\,dr=\tfrac14\;\Rightarrow\;\iint|f|=\pi<\infty ;; Przez części. Więc L¹ TAK.
- (b) Porównaj z potęgą ;; |\ln r|^p\le c\,r^{-1/2}\;\Rightarrow\;\int_0^1r^{-1/2}\,r\,dr<\infty ;; Logarytm jest słabszy od każdej potęgi, więc L^p TAK.
@11.16
src lab 7, zad. 3
q $f_n=\sqrt{\frac1n+x^2}$ na $(-1,1)$. Pokaż, że $f_n\in W^{1,1}$ i że $f_n\to|x|$ w $W^{1,1}$.
hint Pokaż dwie rzeczy: $\int|f_n-|x||\to0$ i $\int|f_n'-\operatorname{sgn}x|\to0$.
- Policz pochodną ;; f_n'=\frac x{\sqrt{\frac1n+x^2}},\qquad|f_n'|\le1 ;; Ograniczona, więc fₙ jest w W¹,¹.
- Różnica funkcji ;; 0\le f_n-|x|=\frac{1/n}{\sqrt{\frac1n+x^2}+|x|}\le\frac1{\sqrt n} ;; Mnożysz przez sprzężenie.
- Całka z różnicy ;; \int_{-1}^1|f_n-|x||\,dx\le\frac2{\sqrt n}\to0 ;; Długość przedziału razy maksimum.
- Różnica pochodnych ;; \int_{-1}^1|f_n'-\operatorname{sgn}x|\,dx=2\int_0^1(1-f_n')\,dx=2-2\left(\sqrt{\tfrac1n+1}-\tfrac1{\sqrt n}\right) ;; Całka z fₙ′ to po prostu fₙ(1) − fₙ(0).
- Granica ;; 2-2(1-0)=0\;\Rightarrow\;f_n\to|x|\text{ w }W^{1,1} ;; Obie całki idą do zera. Dla W^{1,p} (gwiazdka) tak samo, bo |fₙ′ − sgn| ≤ 1.
@11.17
src lab 7, zad. 11
q $\Omega=\{0<x<1,\;|y|<x^6\}$, $\;f=\frac1x$. (a) Pokaż $f\in H^2$, choć $f\notin C(\overline\Omega)$. (b)* Czy ślad jest w $L^2(\partial\Omega)$? (c)* Uogólnij na $W^{k,p}$.
hint W środku całkujesz po $y$ od $-x^6$ do $x^6$, więc dostajesz $2x^6$.
- Pochodne ;; f_x=-\frac1{x^2},\qquad f_{xx}=\frac2{x^3} ;; Po y same zera.
- Policz najgorszą całkę ;; \iint f_{xx}^2=\int_0^1\frac4{x^6}\cdot2x^6\,dx=8<\infty ;; Szpic przy zerze jest tak wąski, że ratuje całkę.
- Pozostałe ;; \int_0^1\frac{2x^6}{x^2}dx,\;\int_0^1\frac{2x^6}{x^4}dx<\infty\;\Rightarrow\;f\in H^2 ;; Jeszcze łatwiejsze.
- Brak ciągłości ;; \frac1x\to\infty\text{ w punkcie }(0,0)\in\overline\Omega ;; Więc f nie jest w C(Ω̄).
- (b)* Ślad ;; \int_{\partial\Omega}f^2\ge2\int_0^1\frac{dx}{x^2}=\infty\;\Rightarrow\;\text{NIE} ;; Na brzegu nie ma już x⁶ do pomocy.
- (c)* Ogólnie ;; |y|<x^m,\quad f=\tfrac1x:\quad\int x^{-(k+1)p}x^m<\infty\iff m>(k+1)p-1 ;; Wystarczy odpowiednio wąski szpic.
@11.18
src lab 7, zad. 10* (poza kolosem)
q Dla jakich $p$ funkcja $f=\ln(x^2+y^2)$ na kole $x^2+y^2<1$ jest w $W^{1,p}$?
hint $|\nabla f|=\frac2r$.
num p < = 2
- Policz gradient ;; f=2\ln r\;\Rightarrow\;|\nabla f|=\frac2r ;; Zależy tylko od r.
- Całka z potęgi p ;; 2\pi\int_0^1\frac{2^p}{r^p}\,r\,dr<\infty\iff p-1<1 ;; r z biegunowych pomaga.
- Zapisz wynik ;; p<2 ;; Czyli do H¹ już nie należy.
@11.19
src lab 6, zad. 3* (poza kolosem)
q Pokaż, że $f=e^{-1/x}$ dla $x>0$ i $f=0$ dla $x\le0$ jest w $C^\infty(\mathbb R)$.
hint Każda pochodna to $e^{-1/x}$ razy wielomian od $\frac1x$.
- Granica pomocnicza ;; t=\tfrac1x:\quad\lim_{x\to0^+}\frac{e^{-1/x}}{x^n}=\lim_{t\to\infty}t^ne^{-t}=0 ;; e zawsze wygrywa z potęgą.
- Postać pochodnych ;; f^{(k)}(x)=P_k\!\left(\tfrac1x\right)e^{-1/x},\quad x>0 ;; Pierwsza to (1/x²)e^{−1/x}. Każde kolejne różniczkowanie daje znów wielomian razy e.
- Sklejenie w zerze ;; \lim_{x\to0^+}f^{(k)}(x)=0=\text{lewa strona} ;; Z granicy pomocniczej, dla każdego k.
- Pochodna w samym zerze ;; \lim_{x\to0^+}\frac{f^{(k)}(x)-0}x=0\;\Rightarrow\;f^{(k+1)}(0)=0 ;; Znowu ta sama granica. Czyli wszystkie pochodne są ciągłe.
@11.20
src lab 7, zad. 2* (poza kolosem)
q $f=\dfrac{\sin x}x$ na $(0,\infty)$. Pokaż, że $\left|\int_0^\infty f\right|<\infty$, ale $f\notin L^1$.
hint Pierwsze: przez części od 1. Drugie: na $[k\pi,(k+1)\pi]$ zamień $x$ na większe $(k+1)\pi$.
- Kawałek od 0 do 1 ;; \left|\tfrac{\sin x}x\right|\le1 ;; Skończony.
- Reszta przez części ;; \int_1^\infty\frac{\sin x}xdx=\cos1-\int_1^\infty\frac{\cos x}{x^2}dx ;; Drugą całkę ogranicza ∫1/x² = 1.
- Moduł na jednym łuku ;; \int_{k\pi}^{(k+1)\pi}\frac{|\sin x|}xdx\ge\frac1{(k+1)\pi}\int_{k\pi}^{(k+1)\pi}|\sin x|dx=\frac2{(k+1)\pi} ;; Większy mianownik, mniejszy ułamek.
- Zsumuj ;; \sum_k\frac2{(k+1)\pi}=\infty\;\Rightarrow\;f\notin L^1 ;; Szereg harmoniczny.
@12.1
num skok f′ w −3/2 = 4 ; skok f′ w 0 = -4 ; skok f′ w 3/2 = 4
- Rozpisz na kawałki ;; f=-2x-3,\quad2x+3,\quad3-2x,\quad2x-3 ;; Granice: −3/2, 0, 3/2.
- Sprawdź skoki f ;; f\left(\pm\tfrac32\right)=0,\quad f(0)=3\text{ z obu stron}\;\checkmark ;; Brak skoków, więc w f′ nie ma delt.
- Pierwsza pochodna ;; f'=-2,\quad2,\quad-2,\quad2 ;; Regularna.
- Skoki f′ (prawa minus lewa) ;; -\tfrac32:\;2-(-2)=4,\qquad0:\;-2-2=-4,\qquad\tfrac32:\;2-(-2)=4 ;; W środku jest minus!
- Druga pochodna ;; f''=4\delta_{-3/2}-4\delta_0+4\delta_{3/2} ;; Zwykła część to 0, bo kawałki f′ są stałe.
- Odpowiedz ;; f'\text{ regularna},\qquad f''\text{ nieregularna} ;; Jest delta, więc nieregularna.
@12.2
num skok f′ w −1 = 2 ; skok f′ w 0 = -2 ; skok f′ w 1 = 2
- Rozpisz na kawałki ;; f=-x-1,\quad x+1,\quad1-x,\quad x-1 ;; Granice: −1, 0, 1.
- Pierwsza pochodna ;; f'=-1,\quad1,\quad-1,\quad1 ;; f nie skacze, więc bez delt. Regularna.
- Skoki f′ ;; 2,\quad-2,\quad2 ;; Prawa minus lewa.
- Druga pochodna ;; f''=2\delta_{-1}-2\delta_0+2\delta_1 ;; Nieregularna.
@12.3
num skok f′ w 1 = 0 ; skok f′ w 2 = 0
- Sprawdź skoki f ;; x=1:\;0+1=1,\;-1+3-1=1\;\checkmark\qquad x=2:\;-4+6-1=1,\;2-1=1\;\checkmark ;; Brak.
- Pierwsza pochodna ;; f'=\tfrac1x,\quad-2x+3,\quad-e^{x-2} ;; Regularna.
- Sprawdź skoki f′ ;; x=1:\;1=1\;\checkmark\qquad x=2:\;-1=-1\;\checkmark ;; Też brak. Zadanie jest podchwytliwe.
- Druga pochodna ;; f''=-\tfrac1{x^2},\quad-2,\quad-e^{x-2} ;; Zero delt.
- Odpowiedz ;; \text{obie regularne} ;; −1/x² przy zerze nie szkodzi, bo zero leży na brzegu (L¹loc).
@12.4
- Napisz jedno zdanie ;; \text{gdy }f\text{ nie jest różniczkowalna w zwykłym sensie} ;; Dopisz przykład: skok albo dziubek, np. |x| w zerze.
@12b.1
- Przetłumacz na delty ;; F=f+\delta_1+2\delta_2' ;; −2φ′(2) to +2δ₂′, bo ⟨δ′, φ⟩ = −φ′.
- Scałkuj delty ;; \delta_1\to H(x-1),\qquad2\delta_2'\to2\delta_2 ;; Całka cofa jeden prim.
- Scałkuj f na (0, 1) ;; \int(x^2-1)\,dx=\frac{x^3}3-x,\qquad\text{w jedynce: }-\tfrac23 ;; Zapamiętaj wartość na końcu.
- Scałkuj f na (1, 2) ;; -\tfrac23+\int_1^x(2-t)\,dt=-\tfrac{13}6+2x-\tfrac{x^2}2,\qquad\text{w dwójce: }-\tfrac16 ;; |x − 2| = 2 − x. Startujesz od −2/3, żeby nie było skoku.
- Scałkuj f na (2, 3) ;; -\tfrac16+\frac{(x-2)^2}2 ;; |x − 2| = x − 2.
- Zbierz ;; T=G(x)+H(x-1)+2\delta_2+C ;; G to trzy kawałki z góry.
- Odpowiedz ;; \text{nieregularna} ;; Została delta w dwójce.
@13.1
- Pozbądź się modułu ;; |x-y|^2=(x-y)^2 ;; Kwadrat i tak jest dodatni.
- Pochodna po x ;; \frac{\partial f}{\partial x}=2(x-y) ;; Zwykła, bo funkcja jest gładka.
- Pochodna po y ;; \frac{\partial f}{\partial y}=-2(x-y) ;; Minus z wnętrza.
- Zapisz porządnie ;; \Big\langle\frac{\partial f}{\partial x},\phi\Big\rangle=\iint_\Omega2(x-y)\,\phi\,dxdy ;; Nie ma krzywej, więc nie ma drugiej całki. Regularne.
@13.2
- Sprawdź, czy są skoki ;; |x|,\,|y|\text{ są ciągłe}\;\Rightarrow\;\text{skoków brak} ;; Tylko dziubki na osiach.
- Pochodna po x ;; \frac{\partial f}{\partial x}=\operatorname{sgn}x\,\cos|x|=\operatorname{sgn}x\,\cos x ;; cos jest parzysty, moduł znika.
- Pochodna po y ;; \frac{\partial f}{\partial y}=\operatorname{sgn}y ;; Pochodna |y|.
- Odpowiedz ;; \text{obie regularne, bez całek po krzywych} ;; Dla wersji sin(|x|+|y|): sgn x · cos(|x|+|y|) i sgn y · cos(|x|+|y|).
@13.3
- Pochodne w kawałkach ;; \text{w kole: }f_x=1,\;f_y=2y;\qquad\text{poza kołem: }0 ;; Zwykłe pochodne.
- Skok na okręgu ;; s=0-(x+y^2)=-(x+y^2) ;; Zewnątrz minus wewnątrz.
- Normalna ;; \nu=(x,y) ;; Okrąg o promieniu 1.
- Wpisz do gotowca, po x ;; \iint_K\phi\,dxdy-\int_\Gamma(x+y^2)\,x\,\phi\,dl ;; Skok razy νₓ = x.
- Wpisz do gotowca, po y ;; \iint_K2y\,\phi\,dxdy-\int_\Gamma(x+y^2)\,y\,\phi\,dl ;; Skok razy ν_y = y. Obie nieregularne.
@13.4
num skok na prostej x = 0 = 2
- Pochodne w kawałkach ;; g=0 ;; Na każdej ćwiartce f jest stałe.
- Skok na prostej x = 0 ;; s=(1+\operatorname{sgn}y)-(-1+\operatorname{sgn}y)=2 ;; sgn y się skraca.
- Normalna ;; \nu=(1,0)\text{ na }x=0,\qquad\nu=(0,1)\text{ na }y=0 ;; Na y = 0 jest νₓ = 0, więc tam nic nie dochodzi.
- Wpisz do gotowca ;; \Big\langle\frac{\partial f}{\partial x},\phi\Big\rangle=2\int_{-1}^1\phi(0,y)\,dy ;; Sama całka po prostej. Nieregularna.
@13.5
- Sprawdź znak ;; 0<x<\pi,\;0<y<\pi\;\Rightarrow\;x+y>0 ;; Moduł nic nie robi.
- Uprość ;; f=\sin(x+y) ;; Gładka funkcja.
- Policz obie ;; \frac{\partial f}{\partial x}=\frac{\partial f}{\partial y}=\cos(x+y) ;; Regularne.
@13.6
src lab 6, przykład 2.3
q $\Omega=(-1,1)^2$, $\;f=\begin{cases}x^2+y^2&x>0\\0&x\le0\end{cases}$. Policz obie pochodne.
hint Skok na prostej $x=0$ to $y^2$.
- Pochodne w kawałkach ;; x>0:\;f_x=2x,\;f_y=2y;\qquad x<0:\;0 ;; Zwykłe pochodne.
- Skok na prostej x = 0 ;; s=(0+y^2)-0=y^2 ;; Prawa minus lewa.
- Pochodna po x ;; \iint_{x>0}2x\,\phi\,dxdy+\int_{-1}^1y^2\phi(0,y)\,dy ;; νₓ = 1.
- Pochodna po y ;; \iint_{x>0}2y\,\phi\,dxdy ;; ν_y = 0, więc prosta nic nie dokłada. Ta jest regularna.
@13.7
src lab 6, zad. 10** (poza kolosem)
q Pokaż, że $\Delta\ln(x^2+y^2)=c\,\delta_0$ na kole jednostkowym. Ile wynosi $c$?
hint $f=2\ln r$. Wytnij małe koło o promieniu $\varepsilon$ i całkuj dwa razy przez części.
num c/π = 4
- Poza zerem ;; \Delta(2\ln r)=2\left(-\frac1{r^2}+\frac1r\cdot\frac1r\right)=0 ;; f_rr + f_r / r. Czyli wszystko siedzi w zerze.
- Definicja z wyciętym kołem ;; \langle\Delta f,\phi\rangle=\lim_{\varepsilon\to0}\iint_{r>\varepsilon}f\,\Delta\phi ;; Dwie pochodne przechodzą na φ, znak plus.
- Dwa razy przez części ;; =\lim_{\varepsilon\to0}\int_0^{2\pi}\left(-2\ln\varepsilon\,\phi_r+\frac2\varepsilon\phi\right)\varepsilon\,d\theta ;; Zostają tylko całki po małym okręgu.
- Granica ;; \varepsilon\ln\varepsilon\to0,\qquad\int_0^{2\pi}2\phi\,d\theta\to4\pi\,\phi(0) ;; Pierwszy składnik znika.
- Zapisz wynik ;; \Delta\ln(x^2+y^2)=4\pi\,\delta_0 ;; W PDF-ie jest 2π, ale to wynik dla samego ln r.
`); })(typeof window !== 'undefined' ? window : globalThis);
