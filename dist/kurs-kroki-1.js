/* Kroki do zadań, schematy 1-7b.
   @numer | eq równanie (p = y', q = y'') | ic x0 ; y0 | sol wynik do sprawdzarki | - co robię ;; rachunek ;; po ludzku
   Zadania z polami src i q są nowe, pozostałe dopisują kroki do kurs-data.js. */
(function (r) { (r.KROKI = r.KROKI || []).push(String.raw`
@1.1
eq p-x*(1+2y^2)
sol y=tg(x^2/sqrt(2)+C)/sqrt(2)
- Rozdziel zmienne ;; \frac{dy}{1+2y^2}=x\,dx ;; Cały nawias z y idzie na lewo pod kreskę.
- Scałkuj lewą stronę ;; \int\frac{dy}{1+2y^2}=\frac1{\sqrt2}\operatorname{arctg}(\sqrt2\,y) ;; 2y² to (√2 y)², stąd arctg i ułamek 1/√2 z przodu.
- Scałkuj prawą i połącz ;; \frac1{\sqrt2}\operatorname{arctg}(\sqrt2\,y)=\frac{x^2}2+C_1 ;; Stała tylko raz.
- Pomnóż przez √2 ;; \operatorname{arctg}(\sqrt2\,y)=\frac{x^2}{\sqrt2}+C ;; √2·C₁ to dalej jakaś stała, więc piszesz C.
- Wylicz y ;; y=\frac1{\sqrt2}\operatorname{tg}\left(\frac{x^2}{\sqrt2}+C\right) ;; Nakładasz tangens na obie strony i dzielisz przez √2.
@1.2
eq p-e^(x+y)
ic 0 ; 0
sol y=-ln(2-e^x)
- Rozbij potęgę i rozdziel ;; e^{-y}dy=e^x\,dx ;; e do sumy to iloczyn: eˣ·eʸ. Dzielenie przez eʸ to mnożenie przez e⁻ʸ.
- Scałkuj obie strony ;; -e^{-y}=e^x+C ;; Minus bierze się z pochodnej −y. Łatwo go zgubić.
- Wstaw y(0) = 0 ;; -1=1+C\;\Rightarrow\;C=-2 ;; e⁰ = 1 po obu stronach.
- Przekształć ;; e^{-y}=2-e^x ;; Mnożysz całość przez −1.
- Wylicz y ;; y=-\ln(2-e^x) ;; Logarytm obu stron i jeszcze raz minus.
@1.3
eq x*p-(sin(y))^2
sol -ctg(y)=ln|x|+C
- Rozdziel zmienne ;; \frac{dy}{\sin^2y}=\frac{dx}x ;; Pamiętaj, że podzieliłeś przez sin²y.
- Scałkuj ;; -\operatorname{ctg}y=\ln|x|+C ;; To całka z tabelki, z minusem.
- Sprawdź, co zgubiłeś ;; \sin y=0\;\Rightarrow\;y=k\pi ;; Stałe funkcje kπ też spełniają równanie: 0 = 0.
@1.4
eq p*ln(y)-x*e^(x^2)
sol y*ln(y)-y=e^(x^2)/2+C
- Rozdziel zmienne ;; \ln y\,dy=xe^{x^2}dx ;; Mnożysz na krzyż.
- Scałkuj lewą stronę ;; \int\ln y\,dy=y\ln y-y ;; Przez części albo z tabelki.
- Scałkuj prawą stronę ;; \int xe^{x^2}dx=\tfrac12e^{x^2} ;; Podstaw t = x², wtedy x dx = ½ dt.
- Połącz ;; y\ln y-y=\tfrac12e^{x^2}+C ;; y się stąd nie wyliczy i tak ma zostać.
@1.5
src lab 1, zad. 1
q $y'=\dfrac1{1+x^2},\quad y(0)=1$
hint Nie ma $y$ po prawej, więc wystarczy zwykła całka.
eq p-1/(1+x^2)
ic 0 ; 1
sol y=1+arctg(x)
- Rozdziel ;; dy=\frac{dx}{1+x^2} ;; Po lewej samo dy.
- Scałkuj ;; y=\operatorname{arctg}x+C ;; Całka z tabelki.
- Wstaw warunek ;; 1=\operatorname{arctg}0+C\;\Rightarrow\;C=1 ;; arctg 0 = 0.
- Zapisz wynik ;; y=1+\operatorname{arctg}x ;; Gotowe.
@1.6
src lab 1, zad. 5 i zajęcia
q $y'=-\dfrac xy,\quad y(0)=1$
hint $y\,dy=-x\,dx$.
eq p*y+x
ic 0 ; 1
sol x^2+y^2=1
- Rozdziel ;; y\,dy=-x\,dx ;; Mnożysz przez y i dx.
- Scałkuj ;; \frac{y^2}2=-\frac{x^2}2+C_1 ;; Minus zostaje przy x.
- Pomnóż przez 2 i przenieś x ;; x^2+y^2=C ;; Równanie okręgu.
- Wstaw warunek ;; 0+1=C\;\Rightarrow\;x^2+y^2=1 ;; Górna połówka okręgu, bo y(0) = 1 > 0.
@1.7
src lab 1, przykład 1.1
q $y'=-2x,\quad y(0)=1$
hint Zwykła całka.
eq p+2x
ic 0 ; 1
sol y=1-x^2
- Scałkuj ;; y=-x^2+C ;; Całka z 2x to x².
- Wstaw warunek ;; 1=0+C\;\Rightarrow\;C=1 ;; Za x zero, za y jeden.
- Zapisz wynik ;; y=1-x^2 ;; Gotowe.
@1.8
src lab 1, przykład 2.1
q $y'=-\dfrac{2x}y,\quad y(1)=1$
hint $y\,dy=-2x\,dx$.
eq p*y+2x
ic 1 ; 1
sol x^2+y^2/2=3/2
- Rozdziel ;; y\,dy=-2x\,dx ;; Na krzyż.
- Scałkuj ;; \frac{y^2}2=-x^2+C ;; Całka z 2x to x².
- Wstaw warunek ;; \frac12=-1+C\;\Rightarrow\;C=\frac32 ;; x = 1, y = 1.
- Zapisz wynik ;; x^2+\frac{y^2}2=\frac32 ;; To elipsa.
@2.1
eq p-(y/x)^2
sol y=x/(1-C*x)
- Wstaw u = y/x ;; u+xu'=u^2 ;; Zamiast y′ zawsze piszesz u + xu′.
- Przenieś u ;; xu'=u^2-u ;; Tu się nic nie skraca, trudno.
- Rozdziel ;; \frac{du}{u(u-1)}=\frac{dx}x ;; u² − u = u(u − 1).
- Rozbij na ułamki proste ;; \frac1{u(u-1)}=\frac1{u-1}-\frac1u ;; Sprawdź: wspólny mianownik daje w liczniku 1.
- Scałkuj ;; \ln\left|\frac{u-1}u\right|=\ln|x|+C_1 ;; Różnica logarytmów to logarytm ilorazu.
- Pozbądź się logarytmów ;; 1-\frac1u=Cx\;\Rightarrow\;u=\frac1{1-Cx} ;; (u−1)/u to 1 − 1/u.
- Wróć do y ;; y=\frac x{1-Cx}\qquad\text{oraz}\qquad y=0 ;; y = ux. Zgubione u = 0 daje y = 0.
@2.2
eq x*p-y-sqrt(x^2-y^2)
ic 1 ; 0
sol y=x*sin(ln(x))
- Podziel przez x ;; y'=\frac yx+\sqrt{1-\left(\frac yx\right)^2} ;; Pod pierwiastkiem dzielisz przez x², bo √x² = x dla x > 0.
- Wstaw u ;; u+xu'=u+\sqrt{1-u^2}\;\Rightarrow\;xu'=\sqrt{1-u^2} ;; u się skraca.
- Rozdziel i scałkuj ;; \arcsin u=\ln x+C ;; Całka z 1/√(1−u²) to arcsin.
- Wstaw y(1) = 0 ;; \arcsin0=\ln1+C\;\Rightarrow\;C=0 ;; Wszystko jest zerem.
- Wróć do y ;; \frac yx=\sin(\ln x)\;\Rightarrow\;y=x\sin(\ln x) ;; Nakładasz sinus na obie strony.
@2.3
eq p-tg(y/x)-y/x
ic 1 ; pi/3
sol y=x*arcsin(sqrt(3)*x/2)
- Wstaw u ;; u+xu'=\operatorname{tg}u+u\;\Rightarrow\;xu'=\operatorname{tg}u ;; u się skraca.
- Rozdziel ;; \operatorname{ctg}u\,du=\frac{dx}x ;; 1/tg to ctg.
- Scałkuj ;; \ln|\sin u|=\ln|x|+C_1\;\Rightarrow\;\sin u=Cx ;; Logarytmy odpadają, stała wskakuje jako mnożnik.
- Wstaw y(1) = π/3 ;; \sin\frac\pi3=C\;\Rightarrow\;C=\frac{\sqrt3}2 ;; Dla x = 1 jest u = π/3.
- Wróć do y ;; y=x\arcsin\frac{\sqrt3\,x}2 ;; Arcsin obu stron i razy x.
@2.4
eq p-(y-x)/(y+x)
ic 1 ; 1
sol ln(x^2+y^2)/2+arctg(y/x)=ln(2)/2+pi/4
- Podziel górę i dół przez x, wstaw u ;; u+xu'=\frac{u-1}{u+1} ;; y/x to u, x/x to 1.
- Przenieś u ;; xu'=\frac{u-1-u^2-u}{u+1}=-\frac{u^2+1}{u+1} ;; Wspólny mianownik. u i −u się skracają.
- Rozdziel ;; \frac{u+1}{u^2+1}\,du=-\frac{dx}x ;; Minus wędruje na prawo.
- Scałkuj ;; \tfrac12\ln(u^2+1)+\operatorname{arctg}u=-\ln|x|+C ;; Rozbij na u/(u²+1) i 1/(u²+1).
- Wróć do y ;; \tfrac12\ln(x^2+y^2)+\operatorname{arctg}\frac yx=C ;; ½ln((x²+y²)/x²) = ½ln(x²+y²) − ln|x|, więc ln|x| się skraca.
- Wstaw y(1) = 1 ;; C=\tfrac12\ln2+\frac\pi4 ;; arctg 1 = π/4.
@2.5
src lab 1, przykład 3.1
q $y'=\dfrac{x+y}x$
hint $\frac{x+y}x=1+\frac yx$.
eq p-(x+y)/x
sol y=x*ln|x|+C*x
- Rozbij ułamek ;; y'=1+\frac yx ;; Każdy składnik osobno przez x.
- Wstaw u ;; u+xu'=1+u\;\Rightarrow\;xu'=1 ;; u się skraca.
- Rozdziel i scałkuj ;; du=\frac{dx}x\;\Rightarrow\;u=\ln|x|+C ;; Najprostsza możliwa całka.
- Wróć do y ;; y=x\ln|x|+Cx ;; Mnożysz całość przez x, stałą też!
@2.6
src lab 1, zad. 3
q $y'=-\dfrac1{1-\frac yx}+\dfrac x{y-\frac{y^2}x}$
hint W drugim ułamku podziel górę i dół przez $x$.
eq p*y-x
sol x^2-y^2=C
- Wstaw u ;; u+xu'=-\frac1{1-u}+\frac1{u(1-u)} ;; Drugi ułamek: x/(y − y²/x) = 1/(u − u²).
- Wspólny mianownik ;; \frac{-u+1}{u(1-u)}=\frac1u ;; Prawie wszystko się skraca. To było tylko straszenie.
- Przenieś u ;; xu'=\frac1u-u=\frac{1-u^2}u ;; Teraz to już zwykłe zadanie.
- Rozdziel ;; \frac{u\,du}{1-u^2}=\frac{dx}x ;; Odwracasz ułamek.
- Scałkuj ;; -\tfrac12\ln|1-u^2|=\ln|x|+C_1 ;; Pochodna mianownika to −2u, stąd −½.
- Zwiń ;; x^2(1-u^2)=C ;; Mnożysz przez −2 i łączysz logarytmy.
- Wróć do y ;; x^2-y^2=C ;; x²u² = y².
@3.1
eq p-x-y+1
ic 0 ; 2
sol y=2e^x-x
- Nazwij nawias ;; u=x+y-1,\quad u'=1+y' ;; Pochodna x to 1.
- Wstaw ;; u'=1+u ;; y′ = u, więc u′ = 1 + u.
- Rozdziel i scałkuj ;; \ln|u+1|=x+C_1\;\Rightarrow\;u+1=Ce^x ;; e do potęgi po obu stronach.
- Wróć do y ;; x+y=Ce^x\;\Rightarrow\;y=Ce^x-x ;; u + 1 to po prostu x + y.
- Wstaw y(0) = 2 ;; 2=C\;\Rightarrow\;y=2e^x-x ;; e⁰ = 1.
@3.2
eq p-x-y-7
sol y=C*e^x-x-8
- Nazwij nawias ;; u=x+y+7,\quad u'=1+y'=1+u ;; Tak samo jak w 3.1.
- Rozdziel i scałkuj ;; u+1=Ce^x ;; ln|u+1| = x + C₁ i e do potęgi.
- Wróć do y ;; x+y+8=Ce^x\;\Rightarrow\;y=Ce^x-x-8 ;; 7 + 1 = 8.
@3.3
eq (sin(x+y))^2*(p+1)-1
sol (x+y)/2-sin(2x+2y)/4=x+C
- Nazwij nawias ;; u=x+y,\quad u'=1+y' ;; W zadaniu stoi dokładnie y′ + 1. Prezent.
- Wstaw ;; \sin^2u\cdot u'=1\;\Rightarrow\;\sin^2u\,du=dx ;; Od razu się rozdziela.
- Zamień sin² ;; \sin^2u=\frac{1-\cos2u}2 ;; Bez tego wzoru całki nie zrobisz.
- Scałkuj ;; \frac u2-\frac{\sin2u}4=x+C ;; Całka z cos 2u to ½ sin 2u, razy ½ z przodu daje ¼.
- Wróć do x i y ;; \frac{x+y}2-\frac{\sin(2x+2y)}4=x+C ;; y się nie wyliczy, zostaje tak.
@4.1
eq p-(x+y+1)/(x+2y)
- Policz W ;; W=1\cdot2-1\cdot1=1\neq0 ;; Istnieje punkt przecięcia.
- Znajdź punkt ;; \begin{cases}x+y=-1\\x+2y=0\end{cases}\Rightarrow y=1,\;x=-2 ;; Odejmij równania stronami.
- Przesuń ;; \xi=x+2,\;\eta=y-1:\quad\eta'=\frac{\xi+\eta}{\xi+2\eta} ;; x = −2 daje ξ = x + 2. Znak się odwraca!
- Wstaw u = η/ξ ;; u+\xi u'=\frac{1+u}{1+2u} ;; Dzielisz górę i dół przez ξ.
- Przenieś u ;; \xi u'=\frac{1+u-u-2u^2}{1+2u}=\frac{1-2u^2}{1+2u} ;; u się skraca.
- Rozdziel i rozbij na dwie całki ;; \int\frac{du}{1-2u^2}+\int\frac{2u\,du}{1-2u^2}=\int\frac{d\xi}\xi ;; 1 + 2u rozdzielasz na 1 i 2u.
- Policz całki ;; \frac1{2\sqrt2}\ln\left|\frac{1+\sqrt2u}{1-\sqrt2u}\right|-\frac12\ln|1-2u^2|=\ln|\xi|+C ;; Druga: pochodna mianownika to −4u, stąd −½.
- Wróć i dopisz zgubione ;; u=\frac{y-1}{x+2},\;\xi=x+2;\qquad y=1\pm\frac{x+2}{\sqrt2} ;; Zgubione są tam, gdzie 1 − 2u² = 0.
@4.2
eq p-(x+y)/(x-y+2)
sol arctg((y-1)/(x+1))-ln((x+1)^2+(y-1)^2)/2=C
- Policz W ;; W=1\cdot(-1)-1\cdot1=-2\neq0 ;; Jest punkt.
- Znajdź punkt ;; x+y=0,\;x-y=-2\;\Rightarrow\;x=-1,\;y=1 ;; Dodaj stronami: 2x = −2.
- Przesuń i wstaw u ;; \xi=x+1,\;\eta=y-1:\quad u+\xi u'=\frac{1+u}{1-u} ;; Od razu dzielisz przez ξ.
- Przenieś u ;; \xi u'=\frac{1+u-u+u^2}{1-u}=\frac{1+u^2}{1-u} ;; −u(1−u) = −u + u².
- Rozdziel ;; \frac{1-u}{1+u^2}\,du=\frac{d\xi}\xi ;; Rozbij licznik na 1 i −u.
- Scałkuj ;; \operatorname{arctg}u-\tfrac12\ln(1+u^2)=\ln|\xi|+C ;; Pierwszy kawałek to arctg, drugi to logarytm.
- Wróć do x i y ;; \operatorname{arctg}\frac{y-1}{x+1}=\tfrac12\ln\left((x+1)^2+(y-1)^2\right)+C ;; ln|ξ| łączy się z drugim logarytmem.
@4.3
eq p*(x+y)-x-y+1
sol 2y-2x+ln|2x+2y-1|=C
- Zapisz jako ułamek i policz W ;; y'=\frac{x+y-1}{x+y},\quad W=1\cdot1-1\cdot1=0 ;; Zero, więc żadnego przesuwania.
- Podstaw u = x + y ;; u'=1+y'=1+\frac{u-1}u=\frac{2u-1}u ;; Jak w schemacie 3.
- Rozdziel ;; \frac u{2u-1}\,du=dx ;; Odwracasz ułamek.
- Rozbij ułamek ;; \frac u{2u-1}=\frac12+\frac{1/2}{2u-1} ;; Sprawdź: ½(2u−1) + ½ = u.
- Scałkuj ;; \frac u2+\frac14\ln|2u-1|=x+C_1 ;; ½ razy ½ z wnętrza logarytmu daje ¼.
- Pomnóż przez 4 i wróć ;; 2(x+y)+\ln|2x+2y-1|=4x+C\;\Rightarrow\;2y-2x+\ln|2x+2y-1|=C ;; 2x − 4x = −2x.
- Dopisz zgubione ;; 2u-1=0\;\Rightarrow\;y=\tfrac12-x ;; Dzieliłeś przez 2u − 1.
@4.4
eq p+(x+y-4)/(x-y-4)
sol y^2-2(x-4)y-(x-4)^2=C
- Policz W i punkt ;; W=-2,\qquad x+y=4,\;x-y=4\;\Rightarrow\;(4,0) ;; Dodaj stronami: 2x = 8.
- Przesuń ;; \xi=x-4,\;\eta=y:\quad\eta'=-\frac{\xi+\eta}{\xi-\eta} ;; y się nie przesuwa, bo k = 0.
- Wstaw u i przenieś ;; \xi u'=-\frac{1+u}{1-u}-u=\frac{u^2-2u-1}{1-u} ;; Identycznie jak w przykładzie.
- Scałkuj ;; -\tfrac12\ln|u^2-2u-1|=\ln|\xi|+C_1 ;; Licznik to −½ pochodnej mianownika.
- Zwiń ;; \xi^2(u^2-2u-1)=C\;\Rightarrow\;\eta^2-2\xi\eta-\xi^2=C ;; Mnożysz przez −2.
- Wróć do x i y ;; y^2-2(x-4)y-(x-4)^2=C ;; Koniec.
@4.5
src lab 1, zad. 11
q $y'=2-3\,\dfrac{y+1}{x+y},\quad y(1)=1+\sqrt3$
hint Najpierw wspólny mianownik: $y'=\frac{2x-y-3}{x+y}$. Punkt: $(1,-1)$.
eq p-2+3(y+1)/(x+y)
ic 1 ; 1+sqrt(3)
sol (y+1)^2+2(x-1)(y+1)-2(x-1)^2=7+4sqrt(3)
- Wspólny mianownik ;; y'=\frac{2x+2y-3y-3}{x+y}=\frac{2x-y-3}{x+y} ;; Dopiero teraz widać typ.
- Policz W i punkt ;; W=2\cdot1-1\cdot(-1)=3,\qquad 2x-y=3,\;x+y=0\;\Rightarrow\;(1,-1) ;; Dodaj stronami: 3x = 3.
- Przesuń i wstaw u ;; \xi=x-1,\;\eta=y+1:\quad u+\xi u'=\frac{2-u}{1+u} ;; Dzielisz przez ξ.
- Przenieś u ;; \xi u'=\frac{2-2u-u^2}{1+u} ;; −u(1+u) = −u − u².
- Rozdziel i scałkuj ;; -\tfrac12\ln|2-2u-u^2|=\ln|\xi|+C_1 ;; Pochodna mianownika to −2(1+u).
- Zwiń ;; \xi^2(u^2+2u-2)=C\;\Rightarrow\;\eta^2+2\xi\eta-2\xi^2=C ;; Znak zjada stała C.
- Wstaw warunek ;; x=1:\;\xi=0,\;\eta=2+\sqrt3\;\Rightarrow\;C=(2+\sqrt3)^2=7+4\sqrt3 ;; ξ = 0 kasuje dwa składniki.
- Zapisz wynik ;; (y+1)^2+2(x-1)(y+1)-2(x-1)^2=7+4\sqrt3 ;; W PDF-ie jest inny wynik, ale nie spełnia on tego równania.
@4.6
src lab 1, przykład 4.5
q $y'=-\dfrac{x+2y+1}{x+2y-1}$
hint $W=0$, weź $u=x+2y$.
eq p+(x+2y+1)/(x+2y-1)
sol x+y-2ln|x+2y+3|=C
- Policz W ;; W=1\cdot2-1\cdot2=0 ;; Podstawiasz powtarzający się kawałek.
- Podstaw u = x + 2y ;; u'=1+2y'=1-\frac{2(u+1)}{u-1}=-\frac{u+3}{u-1} ;; Uważaj na dwójkę przy y′.
- Rozdziel ;; \frac{u-1}{u+3}\,du=-dx ;; Odwracasz.
- Rozbij ułamek ;; \frac{u-1}{u+3}=1-\frac4{u+3} ;; u − 1 = (u + 3) − 4.
- Scałkuj ;; u-4\ln|u+3|=-x+C_1 ;; Dwie proste całki.
- Wróć i podziel przez 2 ;; 2x+2y-4\ln|x+2y+3|=C_1\;\Rightarrow\;x+y-2\ln|x+2y+3|=C ;; u + x = 2x + 2y.
- Dopisz zgubione ;; u=-3\;\Rightarrow\;x+2y+3=0 ;; Prosta, przez którą dzieliłeś.
@5.1
eq p+2y-x*e^x
sol y=C*e^(-2x)+(x/3-1/9)e^x
- Wersja z zerem ;; y'+2y=0\;\Rightarrow\;y=Ce^{-2x} ;; dy/y = −2 dx.
- C staje się funkcją ;; C'e^{-2x}=xe^x\;\Rightarrow\;C'=xe^{3x} ;; Reszta się skraca. Mnożysz przez e²ˣ.
- Scałkuj przez części ;; C(x)=\frac x3e^{3x}-\frac19e^{3x}+C_1 ;; x różniczkujesz, e³ˣ całkujesz.
- Wstaw do y ;; y=C_1e^{-2x}+\left(\frac x3-\frac19\right)e^x ;; e³ˣ·e⁻²ˣ = eˣ.
@5.2
eq p+y*cos(x)-cos(x)
sol y=1+C*e^(-sin(x))
- Wersja z zerem ;; \frac{dy}y=-\cos x\,dx\;\Rightarrow\;y=Ce^{-\sin x} ;; Całka z cos to sin.
- C staje się funkcją ;; C'e^{-\sin x}=\cos x\;\Rightarrow\;C'=\cos x\,e^{\sin x} ;; Mnożysz przez e do sin x.
- Scałkuj ;; C(x)=e^{\sin x}+C_1 ;; cos x to pochodna wykładnika, więc całka jest gotowa.
- Wstaw do y ;; y=1+C_1e^{-\sin x} ;; e^{sin}·e^{−sin} = 1.
@5.3
eq p-4y/x-x^5+x^4
sol y=x^4*(x^2/2-x+C)
- Wersja z zerem ;; \frac{dy}y=\frac{4\,dx}x\;\Rightarrow\;y=Cx^4 ;; 4 ln|x| = ln x⁴.
- C staje się funkcją ;; C'x^4=x^5-x^4\;\Rightarrow\;C'=x-1 ;; Dzielisz przez x⁴.
- Scałkuj ;; C(x)=\frac{x^2}2-x+C_1 ;; Zwykły wielomian.
- Wstaw do y ;; y=x^4\left(\frac{x^2}2-x+C_1\right) ;; Nawias jest ważny.
@5.4
eq p-2y*ctg(x)-sin(x)
sol y=(sin(x))^2*(ln|tg(x/2)|+C)
- Wersja z zerem ;; \frac{dy}y=2\operatorname{ctg}x\,dx\;\Rightarrow\;y=C\sin^2x ;; 2 ln|sin x| = ln sin²x.
- C staje się funkcją ;; C'\sin^2x=\sin x\;\Rightarrow\;C'=\frac1{\sin x} ;; Skracasz jeden sinus.
- Scałkuj ;; C(x)=\ln\left|\operatorname{tg}\frac x2\right|+C_1 ;; Całka z tabelki.
- Wstaw do y ;; y=\sin^2x\left(\ln\left|\operatorname{tg}\frac x2\right|+C_1\right) ;; Gotowe.
@5.5
eq x*p+2x*y-x^2+x
sol y=C*e^(-2x)+x/2-3/4
- Podziel przez x ;; y'+2y=x-1 ;; Przed y′ nie może nic stać.
- Wersja z zerem ;; y=Ce^{-2x} ;; Jak w 5.1.
- C staje się funkcją ;; C'=(x-1)e^{2x} ;; Mnożysz przez e²ˣ.
- Scałkuj przez części ;; C(x)=\frac{x-1}2e^{2x}-\frac14e^{2x}+C_1 ;; ∫e²ˣ = ½e²ˣ.
- Wstaw do y ;; y=C_1e^{-2x}+\frac x2-\frac34 ;; −½ − ¼ = −¾.
@5.6
eq p-y/x-1/ln(x)
sol y=x*(ln|ln(x)|+C)
- Wersja z zerem ;; \frac{dy}y=\frac{dx}x\;\Rightarrow\;y=Cx ;; Logarytmy odpadają.
- C staje się funkcją ;; C'x=\frac1{\ln x}\;\Rightarrow\;C'=\frac1{x\ln x} ;; Dzielisz przez x.
- Scałkuj ;; C(x)=\ln|\ln x|+C_1 ;; Podstaw t = ln x, dt = dx/x.
- Wstaw do y ;; y=x\left(\ln|\ln x|+C_1\right) ;; Gotowe.
@5.7
src lab 2, zajęcia 1
q $y'-y\ln x=0$
hint Prawa strona już jest zerem. $\int\ln x\,dx=x\ln x-x$.
eq p-y*ln(x)
sol y=C*e^(x*ln(x)-x)
- Rozdziel ;; \frac{dy}y=\ln x\,dx ;; Uzmienniać nie trzeba, prawa strona to 0.
- Scałkuj ;; \ln|y|=x\ln x-x+C_1 ;; Całka z ln z tabelki.
- Wylicz y ;; y=Ce^{x\ln x-x} ;; To samo co C·xˣ·e⁻ˣ.
@5.8
src lab 2, zajęcia 2
q $y'+yx^2=y$
hint Przenieś: $y'=y(1-x^2)$.
eq p+y*x^2-y
sol y=C*e^(x-x^3/3)
- Zbierz y ;; y'=y(1-x^2) ;; Wszystko z y na jedną stronę.
- Rozdziel ;; \frac{dy}y=(1-x^2)\,dx ;; Czysty schemat 1.
- Scałkuj ;; \ln|y|=x-\frac{x^3}3+C_1 ;; Wielomian.
- Wylicz y ;; y=Ce^{x-x^3/3} ;; Gotowe.
@5.9
src lab 2, zajęcia 8
q $y'-3y=3x^3-1$
hint Liczba przy $y$ jest stała, więc zgaduj: $y_1=ax^3+bx^2+cx+d$.
eq p-3y-3x^3+1
sol y=C*e^(3x)-x^3-x^2-2x/3+1/9
- Wersja z zerem ;; y_0=Ce^{3x} ;; dy/y = 3 dx.
- Zgadnij postać ;; y_1=ax^3+bx^2+cx+d ;; Prawa strona to wielomian stopnia 3, więc taki sam z literkami. Szybsze niż całki.
- Wstaw do równania ;; 3ax^2+2bx+c-3ax^3-3bx^2-3cx-3d=3x^3-1 ;; y₁′ minus 3y₁.
- Porównaj liczby ;; -3a=3,\quad3a-3b=0,\quad2b-3c=0,\quad c-3d=-1 ;; Osobno przy x³, x², x i bez x.
- Wylicz literki ;; a=-1,\;b=-1,\;c=-\tfrac23,\;d=\tfrac19 ;; Po kolei od góry.
- Zbierz ;; y=Ce^{3x}-x^3-x^2-\tfrac23x+\tfrac19 ;; y₀ + y₁.
@5.10
src lab 2, zajęcia 9
q $y'-2y=\sin2x-3\cos2x$
hint Zgaduj $y_1=A\cos2x+B\sin2x$.
eq p-2y-sin(2x)+3cos(2x)
sol y=C*e^(2x)+cos(2x)/2-sin(2x)
- Wersja z zerem ;; y_0=Ce^{2x} ;; dy/y = 2 dx.
- Zgadnij i zróżniczkuj ;; y_1=A\cos2x+B\sin2x,\quad y_1'=-2A\sin2x+2B\cos2x ;; Zawsze oba: cos i sin.
- Wstaw i pogrupuj ;; (2B-2A)\cos2x+(-2A-2B)\sin2x=\sin2x-3\cos2x ;; Osobno cos, osobno sin.
- Porównaj ;; 2B-2A=-3,\quad-2A-2B=1\;\Rightarrow\;A=\tfrac12,\;B=-1 ;; Dodaj stronami: −4A = −2.
- Zbierz ;; y=Ce^{2x}+\tfrac12\cos2x-\sin2x ;; Gotowe.
@5.11
src lab 2, zajęcia 10
q $y'+y=x\sin x$
hint Zgaduj $y_1=(ax+b)\cos x+(cx+d)\sin x$.
eq p+y-x*sin(x)
sol y=C*e^(-x)+(1-x)cos(x)/2+x*sin(x)/2
- Wersja z zerem ;; y_0=Ce^{-x} ;; dy/y = −dx.
- Zgadnij postać ;; y_1=(ax+b)\cos x+(cx+d)\sin x ;; Wielomian razy sin, więc przy sin i przy cos dajesz ax + b.
- Zróżniczkuj ;; y_1'=(a+cx+d)\cos x+(c-ax-b)\sin x ;; Pochodna iloczynu, od razu pogrupowana.
- Wstaw i porównaj ;; \begin{aligned}x\cos x:&\;a+c=0&\cos x:&\;a+b+d=0\\x\sin x:&\;c-a=1&\sin x:&\;c+d-b=0\end{aligned} ;; Cztery rzeczy, cztery równania.
- Wylicz ;; a=-\tfrac12,\;b=\tfrac12,\;c=\tfrac12,\;d=0 ;; Najpierw a i c, potem b i d.
- Zbierz ;; y=Ce^{-x}+\tfrac12(1-x)\cos x+\tfrac12x\sin x ;; Gotowe.
@5.12
src lab 2, zad. 1
q $y'+y\operatorname{tg}x=e^{2x}$
hint Z zerem: $y=C\cos x$. Końcowej całki nie da się policzyć zwykłymi funkcjami.
- Wersja z zerem ;; \frac{dy}y=-\operatorname{tg}x\,dx\;\Rightarrow\;y=C\cos x ;; Całka z tg to −ln|cos|, a minus z minusem daje plus.
- C staje się funkcją ;; C'\cos x=e^{2x}\;\Rightarrow\;C'=\frac{e^{2x}}{\cos x} ;; Dzielisz przez cos x.
- Zostaw całkę ;; y=\cos x\left(C+\int\frac{e^{2x}}{\cos x}\,dx\right) ;; Tej całki nie da się zapisać wzorem. W zadaniu jest pewnie literówka, ale metoda jest dobra.
@5.13
src lab 2, zad. 3
q $\left(x+\dfrac y{\ln y}\right)y'=y$
hint Odwróć: licz $\frac{dx}{dy}$ zamiast $y'$.
eq (x+y/ln(y))p-y
sol x=y*(ln|ln(y)|+C)
- Odwróć pochodną ;; \frac{dx}{dy}=\frac{x+\frac y{\ln y}}y=\frac xy+\frac1{\ln y} ;; Teraz x jest funkcją, a y zmienną.
- Zobacz, że jest liniowe na x ;; x'-\frac xy=\frac1{\ln y} ;; To 5.6 z zamienionymi literkami.
- Wersja z zerem ;; x=Cy ;; dx/x = dy/y.
- C staje się funkcją ;; C'y=\frac1{\ln y}\;\Rightarrow\;C(y)=\ln|\ln y|+C_1 ;; Podstaw t = ln y.
- Zapisz wynik ;; x=y\left(\ln|\ln y|+C_1\right) ;; Wynik w postaci x = … jest w porządku.
@5.14
src lab 2, zad. 5
q $y'+\dfrac y{2(x+1)}=x$
hint Z zerem: $y=\frac C{\sqrt{x+1}}$. W całce podstaw $t=x+1$.
eq p+y/(2(x+1))-x
sol y=2(x+1)^2/5-2(x+1)/3+C/sqrt(x+1)
- Wersja z zerem ;; \frac{dy}y=-\frac{dx}{2(x+1)}\;\Rightarrow\;y=\frac C{\sqrt{x+1}} ;; −½ ln(x+1) = ln (x+1)^(−½).
- C staje się funkcją ;; C'=x\sqrt{x+1} ;; Mnożysz przez pierwiastek.
- Podstaw t = x + 1 i scałkuj ;; \int(t-1)\sqrt t\,dt=\tfrac25t^{5/2}-\tfrac23t^{3/2} ;; x = t − 1.
- Wstaw do y ;; y=\tfrac25(x+1)^2-\tfrac23(x+1)+\frac{C_1}{\sqrt{x+1}} ;; Dzielisz każdy składnik przez √(x+1).
@5.15
src lab 2, zad. 6
q $y'+\dfrac y{x(x^2+1)}=x$ (licz dla $x>0$)
hint $\frac1{x(x^2+1)}=\frac1x-\frac x{x^2+1}$.
eq p+y/(x(x^2+1))-x
sol y=sqrt(x^2+1)/x*((x*sqrt(x^2+1)-ln(x+sqrt(x^2+1)))/2+C)
- Rozbij ułamek ;; \frac1{x(x^2+1)}=\frac1x-\frac x{x^2+1} ;; Ułamki proste.
- Wersja z zerem ;; \ln|y|=-\ln x+\tfrac12\ln(x^2+1)+C_1\;\Rightarrow\;y=C\frac{\sqrt{x^2+1}}x ;; Minus odwraca znaki.
- C staje się funkcją ;; C'=\frac{x^2}{\sqrt{x^2+1}} ;; x razy odwrotność.
- Scałkuj ;; C(x)=\tfrac12\left(x\sqrt{x^2+1}-\ln(x+\sqrt{x^2+1})\right)+C_1 ;; Przez części: x · x/√(x²+1).
- Wstaw do y ;; y=\frac{\sqrt{x^2+1}}x\left(\tfrac12x\sqrt{x^2+1}-\tfrac12\ln(x+\sqrt{x^2+1})+C_1\right) ;; Nie wymnażaj na siłę.
@5.16
src lab 2, zad. 7
q $xy'+\dfrac y{\ln x}=\dfrac1x$
hint Podziel przez $x$. Z zerem: $y=\frac C{\ln x}$.
eq x*p+y/ln(x)-1/x
sol y=(C-(ln(x)+1)/x)/ln(x)
- Podziel przez x ;; y'+\frac y{x\ln x}=\frac1{x^2} ;; Przed y′ ma nic nie stać.
- Wersja z zerem ;; \ln|y|=-\ln|\ln x|+C_1\;\Rightarrow\;y=\frac C{\ln x} ;; Podstaw t = ln x.
- C staje się funkcją ;; C'=\frac{\ln x}{x^2} ;; Mnożysz przez ln x.
- Scałkuj przez części ;; C(x)=-\frac{\ln x}x-\frac1x+C_1 ;; ln różniczkujesz, 1/x² całkujesz.
- Wstaw do y ;; y=\frac1{\ln x}\left(C_1-\frac{\ln x+1}x\right) ;; Gotowe.
@5.17
src lab 2, zad. 8
q $y'+\left(\dfrac1x-\operatorname{tg}x\right)y=\cos x-x$
hint Z zerem: $y=\frac C{x\cos x}$.
eq p+(1/x-tg(x))y-cos(x)+x
sol y=(x^2/4+x*sin(2x)/4+cos(2x)/8-x^2*sin(x)-2x*cos(x)+2sin(x)+C)/(x*cos(x))
- Wersja z zerem ;; \ln|y|=-\ln|x|-\ln|\cos x|+C_1\;\Rightarrow\;y=\frac C{x\cos x} ;; Całka z tg to −ln|cos|.
- C staje się funkcją ;; C'=x\cos^2x-x^2\cos x ;; Mnożysz prawą stronę przez x cos x.
- Pierwsza całka ;; \int x\cos^2x\,dx=\frac{x^2}4+\frac{x\sin2x}4+\frac{\cos2x}8 ;; cos² = (1 + cos 2x)/2, potem przez części.
- Druga całka ;; \int x^2\cos x\,dx=x^2\sin x+2x\cos x-2\sin x ;; Dwa razy przez części.
- Wstaw do y ;; y=\frac{\frac{x^2}4+\frac{x\sin2x}4+\frac{\cos2x}8-x^2\sin x-2x\cos x+2\sin x+C_1}{x\cos x} ;; Pierwsza minus druga, wszystko przez x cos x.
@5.18
src lab 2, zad. 9
q $y'-2y=x^2e^{2x}+2$
hint Uzmiennij stałą: $C'=x^2+2e^{-2x}$. <small>W PDF-ie wydrukowali $x^2e^2x$, to literówka.</small>
eq p-2y-x^2*e^(2x)-2
sol y=C*e^(2x)+x^3*e^(2x)/3-1
- Wersja z zerem ;; y=Ce^{2x} ;; dy/y = 2 dx.
- C staje się funkcją ;; C'=x^2+2e^{-2x} ;; Dzielisz obie części przez e²ˣ.
- Scałkuj ;; C(x)=\frac{x^3}3-e^{-2x}+C_1 ;; ∫2e⁻²ˣ = −e⁻²ˣ.
- Wstaw do y ;; y=C_1e^{2x}+\frac{x^3}3e^{2x}-1 ;; e⁻²ˣ·e²ˣ = 1.
@5.19
src lab 2, zad. 10
q $y'+y=(\cos2x+x^2)\sinh x$
hint $\sinh x=\frac12(e^x-e^{-x})$. Z zerem $y=Ce^{-x}$, więc $C'=\frac12(\cos2x+x^2)(e^{2x}-1)$.
eq p+y-(cos(2x)+x^2)*sinh(x)
sol y=C*e^(-x)+e^x*((cos(2x)+sin(2x))/4+x^2/2-x/2+1/4)/2-e^(-x)*(sin(2x)/2+x^3/3)/2
- Wersja z zerem ;; y=Ce^{-x} ;; dy/y = −dx.
- Rozpisz sinh i uzmiennij ;; C'=e^x(\cos2x+x^2)\cdot\tfrac12(e^x-e^{-x})=\tfrac12(\cos2x+x^2)(e^{2x}-1) ;; eˣ·eˣ = e²ˣ, eˣ·e⁻ˣ = 1.
- Całki z e²ˣ ;; \int e^{2x}\cos2x=\frac{e^{2x}}4(\cos2x+\sin2x),\quad\int x^2e^{2x}=e^{2x}\left(\frac{x^2}2-\frac x2+\frac14\right) ;; Pierwsza: dwa razy przez części i wraca do siebie.
- Całki z jedynką ;; \int\cos2x=\frac{\sin2x}2,\quad\int x^2=\frac{x^3}3 ;; Te idą z minusem.
- Wstaw do y ;; y=Ce^{-x}+\frac{e^x}2\left(\frac{\cos2x+\sin2x}4+\frac{x^2}2-\frac x2+\frac14\right)-\frac{e^{-x}}2\left(\frac{\sin2x}2+\frac{x^3}3\right) ;; Mnożysz C(x) przez e⁻ˣ.
@5.20
src lab 2, przykład 1.2
q $y'-y\operatorname{ctg}x=\sin^3x,\quad y\left(-\frac\pi2\right)=1$
hint Z zerem: $y=C\sin x$. Potem $C'=\sin^2x$.
eq p-y*ctg(x)-(sin(x))^3
ic -pi/2 ; 1
sol y=x*sin(x)/2-(sin(x))^2*cos(x)/2+(pi/4-1)sin(x)
- Wersja z zerem ;; y=C\sin x ;; Całka z ctg to ln|sin|.
- C staje się funkcją ;; C'=\sin^2x ;; Dzielisz przez sin x.
- Scałkuj ;; C(x)=\frac x2-\frac{\sin2x}4+C_1 ;; sin² = (1 − cos 2x)/2.
- Wstaw do y ;; y=\tfrac12x\sin x-\tfrac12\sin^2x\cos x+C_1\sin x ;; ¼ sin 2x = ½ sin x cos x.
- Wstaw warunek ;; 1=\frac\pi4-C_1\;\Rightarrow\;C_1=\frac\pi4-1 ;; sin(−π/2) = −1, cos(−π/2) = 0.
- Zapisz wynik ;; y=\tfrac12x\sin x-\tfrac12\sin^2x\cos x+\left(\frac\pi4-1\right)\sin x ;; Gotowe.
@5.21
src lab 2, przykład 1.3
q $y'=\dfrac1{x\cos y+\sin2y}$
hint Odwróć ułamek: $\frac{dx}{dy}=x\cos y+\sin2y$.
eq p*(x*cos(y)+sin(2y))-1
sol x=C*e^(sin(y))-2(1+sin(y))
- Odwróć pochodną ;; \frac{dx}{dy}=x\cos y+\sin2y ;; Teraz jest liniowe na x.
- Wersja z zerem ;; x=Ce^{\sin y} ;; dx/x = cos y dy.
- C staje się funkcją ;; C'=e^{-\sin y}\sin2y=2\sin y\cos y\,e^{-\sin y} ;; sin 2y = 2 sin y cos y.
- Podstaw t = sin y i scałkuj ;; \int2te^{-t}dt=-2(t+1)e^{-t} ;; Przez części.
- Zapisz wynik ;; x=C_1e^{\sin y}-2(1+\sin y) ;; e^{sin}·e^{−sin} = 1.
@5.22
src lab 2, przykład 1.5
q $y'+4y=x^3$
hint Zgaduj $y_1=ax^3+bx^2+cx+d$.
eq p+4y-x^3
sol y=C*e^(-4x)+x^3/4-3x^2/16+3x/32-3/128
- Wersja z zerem ;; y_0=Ce^{-4x} ;; dy/y = −4 dx.
- Zgadnij i wstaw ;; 3ax^2+2bx+c+4ax^3+4bx^2+4cx+4d=x^3 ;; y₁′ + 4y₁.
- Porównaj ;; 4a=1,\quad3a+4b=0,\quad2b+4c=0,\quad c+4d=0 ;; Po kolei od najwyższej potęgi.
- Wylicz ;; a=\tfrac14,\;b=-\tfrac3{16},\;c=\tfrac3{32},\;d=-\tfrac3{128} ;; Każde z poprzedniego.
- Zbierz ;; y=Ce^{-4x}+\tfrac14x^3-\tfrac3{16}x^2+\tfrac3{32}x-\tfrac3{128} ;; Gotowe.
@5.23
src lab 2, przykład 1.7
q $y'+3y=x^2-\cos3x,\quad y(0)=\frac{49}{54}$
hint Dwa kawałki: wielomian osobno, cosinus osobno.
eq p+3y-x^2+cos(3x)
ic 0 ; 49/54
sol y=e^(-3x)+x^2/3-2x/9+2/27-(sin(3x)+cos(3x))/6
- Wersja z zerem ;; y_0=Ce^{-3x} ;; dy/y = −3 dx.
- Kawałek z x² ;; y_1=ax^2+bx+c:\quad3a=1,\;2a+3b=0,\;b+3c=0 ;; a = 1/3, b = −2/9, c = 2/27.
- Kawałek z cos ;; y_2=A\cos3x+B\sin3x:\quad3B+3A=-1,\;-3A+3B=0 ;; A = B = −1/6.
- Zbierz ;; y=Ce^{-3x}+\tfrac13x^2-\tfrac29x+\tfrac2{27}-\tfrac16(\sin3x+\cos3x) ;; Trzy części.
- Wstaw warunek ;; C+\tfrac2{27}-\tfrac16=\tfrac{49}{54}\;\Rightarrow\;C=1 ;; Na wspólny mianownik 54: 4 − 9 = −5.
- Zapisz wynik ;; y=e^{-3x}+\tfrac13x^2-\tfrac29x+\tfrac2{27}-\tfrac16(\sin3x+\cos3x) ;; Gotowe.
@6.1
eq p-4y*ctg(x)-sqrt(y)
sol y=(C*(sin(x))^2-sin(x)*cos(x)/2)^2
- Znajdź r ;; \sqrt y=y^{1/2}\;\Rightarrow\;r=\tfrac12 ;; Pierwiastek to potęga ½.
- Podziel przez √y ;; \frac{y'}{\sqrt y}=4\sqrt y\operatorname{ctg}x+1 ;; y/√y = √y.
- Podstaw z = √y ;; z'=\frac{y'}{2\sqrt y}\;\Rightarrow\;2z'=4z\operatorname{ctg}x+1 ;; y′/√y = 2z′. Ta dwójka jest ważna.
- Podziel przez 2 ;; z'-2z\operatorname{ctg}x=\tfrac12 ;; Teraz zwykłe liniowe.
- Wersja z zerem ;; z=C\sin^2x ;; 2 ln|sin x|.
- C staje się funkcją ;; C'\sin^2x=\tfrac12\;\Rightarrow\;C(x)=-\tfrac12\operatorname{ctg}x+C_1 ;; Całka z 1/sin² to −ctg.
- Mam z ;; z=C_1\sin^2x-\tfrac12\sin x\cos x ;; ctg x · sin²x = sin x cos x.
- Wróć do y ;; y=\left(C_1\sin^2x-\tfrac12\sin x\cos x\right)^2\quad(\text{nawias}\ge0),\qquad y=0 ;; y = z². Pierwiastek nie może być ujemny, stąd warunek.
@6.2
eq p+y/x-ln(x)/x*y^2
sol y=1/(C*x+ln(x)+1)
- Znajdź r i podziel ;; r=2:\quad\frac{y'}{y^2}=-\frac1{xy}+\frac{\ln x}x ;; Dzielisz przez y².
- Podstaw z = 1/y ;; -z'=-\frac zx+\frac{\ln x}x\;\Rightarrow\;z'=\frac zx-\frac{\ln x}x ;; y′/y² = −z′.
- Wersja z zerem ;; z=Cx ;; dz/z = dx/x.
- C staje się funkcją ;; C'=-\frac{\ln x}{x^2}\;\Rightarrow\;C(x)=\frac{\ln x}x+\frac1x+C_1 ;; Przez części, dwa minusy.
- Mam z ;; z=C_1x+\ln x+1 ;; Mnożysz przez x.
- Wróć do y ;; y=\frac1{C_1x+\ln x+1}\qquad\text{oraz}\qquad y=0 ;; y = 1/z.
@6.3
eq p-2x*y/(x^2+1)-x*sqrt(y)
sol y=((x^2+1)/2+C*sqrt(x^2+1))^2
- Podziel przez √y i podstaw z = √y ;; 2z'=\frac{2x}{x^2+1}z+x ;; y′/√y = 2z′.
- Podziel przez 2 ;; z'-\frac x{x^2+1}z=\frac x2 ;; Liniowe.
- Wersja z zerem ;; z=C\sqrt{x^2+1} ;; Całka z x/(x²+1) to ½ ln(x²+1).
- C staje się funkcją ;; C'=\frac x{2\sqrt{x^2+1}}\;\Rightarrow\;C(x)=\tfrac12\sqrt{x^2+1}+C_1 ;; Podstaw t = x² + 1.
- Mam z ;; z=\frac{x^2+1}2+C_1\sqrt{x^2+1} ;; Pierwiastek razy pierwiastek.
- Wróć do y ;; y=\left(\frac{x^2+1}2+C_1\sqrt{x^2+1}\right)^2\quad(\text{nawias}\ge0),\qquad y=0 ;; y = z².
@6.4
eq y*tg(x)+e^x*y^3+2p
sol 1/y^2=(e^x*(sin(x)+cos(x))/2+C)/cos(x)
- Znajdź r i podziel przez y³ ;; \frac{\operatorname{tg}x}{y^2}+e^x+\frac{2y'}{y^3}=0 ;; r = 3.
- Podstaw z = 1/y² ;; z'=-\frac{2y'}{y^3}\;\Rightarrow\;z\operatorname{tg}x+e^x-z'=0 ;; Pasuje idealnie, bez ułamków.
- Uporządkuj ;; z'-z\operatorname{tg}x=e^x ;; Liniowe.
- Wersja z zerem ;; z=\frac C{\cos x} ;; Całka z tg to −ln|cos|.
- C staje się funkcją ;; C'=e^x\cos x\;\Rightarrow\;C(x)=\tfrac12e^x(\sin x+\cos x)+C_1 ;; Dwa razy przez części i wraca do siebie.
- Wróć do y ;; \frac1{y^2}=\frac{\frac12e^x(\sin x+\cos x)+C_1}{\cos x}\qquad\text{oraz}\qquad y=0 ;; Można zostawić 1/y².
@6.5
eq p-y/x-(x*y)^2*cos(x)
sol y=x/(C-x^3*sin(x)-3x^2*cos(x)+6x*sin(x)+6cos(x))
- Podziel przez y² i podstaw z = 1/y ;; -z'=\frac zx+x^2\cos x ;; (xy)² = x²y².
- Uporządkuj ;; z'+\frac zx=-x^2\cos x ;; Razy −1.
- Wersja z zerem ;; z=\frac Cx ;; dz/z = −dx/x.
- C staje się funkcją ;; C'=-x^3\cos x ;; Mnożysz przez x.
- Scałkuj trzy razy przez części ;; C(x)=-x^3\sin x-3x^2\cos x+6x\sin x+6\cos x+C_1 ;; Za każdym razem potęga x spada o 1.
- Wróć do y ;; y=\frac x{C_1-x^3\sin x-3x^2\cos x+6x\sin x+6\cos x}\qquad\text{oraz}\qquad y=0 ;; z = C(x)/x, a y = 1/z.
@6.6
src lab 3, zajęcia 2
q $xy'+\dfrac{2xy}{1-x^2}=x\sqrt y$ (licz dla $|x|<1$)
hint Skróć $x$. $z=\sqrt y$: $z'+\frac z{1-x^2}=\frac12$.
eq p+2y/(1-x^2)-sqrt(y)
sol y=((1-x)/(1+x))*(arcsin(x)/2-sqrt(1-x^2)/2+C)^2
- Podziel przez x ;; y'+\frac{2y}{1-x^2}=\sqrt y ;; x jest wszędzie.
- Podstaw z = √y ;; 2z'+\frac{2z}{1-x^2}=1\;\Rightarrow\;z'+\frac z{1-x^2}=\tfrac12 ;; Dzielisz przez √y, a potem przez 2.
- Wersja z zerem ;; \ln|z|=-\tfrac12\ln\frac{1+x}{1-x}+C_1\;\Rightarrow\;z=C\sqrt{\frac{1-x}{1+x}} ;; Minus odwraca ułamek.
- C staje się funkcją ;; C'=\tfrac12\sqrt{\frac{1+x}{1-x}}=\frac{1+x}{2\sqrt{1-x^2}} ;; Rozszerz ułamek pod pierwiastkiem przez 1 + x.
- Scałkuj ;; C(x)=\tfrac12\arcsin x-\tfrac12\sqrt{1-x^2}+C_1 ;; Dwa kawałki: 1/√ i x/√.
- Wróć do y ;; y=\frac{1-x}{1+x}\left(\tfrac12\arcsin x-\tfrac12\sqrt{1-x^2}+C_1\right)^2\quad(\text{nawias}\ge0),\qquad y=0 ;; Pierwiastek do kwadratu znika.
@6.7
src lab 3, zad. 1
q $y'=\dfrac yx+\dfrac{y^2}{\ln x}$
hint $z=\frac1y$: $z'=-\frac zx-\frac1{\ln x}$. Końcowa całka jest nie do policzenia.
- Podstaw z = 1/y ;; z'+\frac zx=-\frac1{\ln x} ;; Dzielisz przez y², potem razy −1.
- Wersja z zerem ;; z=\frac Cx ;; dz/z = −dx/x.
- C staje się funkcją ;; C'=-\frac x{\ln x} ;; Mnożysz przez x.
- Zostaw całkę ;; y=\frac x{C-\int\frac x{\ln x}\,dx}\qquad\text{oraz}\qquad y=0 ;; Tej całki nie da się zapisać wzorem. Na zajęciach była wersja z ln x / x i ta wychodzi (6.2).
@6.8
src lab 3, zad. 2
q $y'-2y+y^3(\cos x+x)=0$
hint $r=3$, $z=\frac1{y^2}$: $z'+4z=2\cos x+2x$. Zgaduj.
eq p-2y+y^3*(cos(x)+x)
sol 1/y^2=C*e^(-4x)+(8cos(x)+2sin(x))/17+x/2-1/8
- Podziel przez y³ ;; \frac{y'}{y^3}-\frac2{y^2}+\cos x+x=0 ;; r = 3.
- Podstaw z = 1/y² ;; -\tfrac12z'-2z+\cos x+x=0\;\Rightarrow\;z'+4z=2\cos x+2x ;; y′/y³ = −½z′. Potem razy −2.
- Wersja z zerem ;; z_0=Ce^{-4x} ;; dz/z = −4 dx.
- Kawałek z cos ;; A\cos x+B\sin x:\quad4A+B=2,\;4B-A=0\;\Rightarrow\;A=\tfrac8{17},\;B=\tfrac2{17} ;; A = 4B.
- Kawałek z x ;; ax+b:\quad4a=2,\;a+4b=0\;\Rightarrow\;a=\tfrac12,\;b=-\tfrac18 ;; Wielomian z literkami.
- Wróć do y ;; \frac1{y^2}=Ce^{-4x}+\frac{8\cos x+2\sin x}{17}+\frac x2-\frac18\qquad\text{oraz}\qquad y=0 ;; Zostaw 1/y².
@6.9
src lab 3, zad. 3
q $y'=e^xy+\dfrac{e^{e^x}e^x}y$
hint $\frac1y=y^{-1}$, więc $r=-1$ i $z=y^2$.
eq p-e^x*y-e^(e^x)*e^x/y
sol y^2=C*e^(2e^x)-2e^(e^x)
- Znajdź r i pomnóż przez y ;; r=-1:\quad yy'=e^xy^2+e^{e^x}e^x ;; Dzielenie przez y⁻¹ to mnożenie przez y.
- Podstaw z = y² ;; z'=2yy'\;\Rightarrow\;z'=2e^xz+2e^{e^x}e^x ;; Mnożysz całość przez 2.
- Wersja z zerem ;; z=Ce^{2e^x} ;; Całka z 2eˣ to 2eˣ.
- C staje się funkcją ;; C'=2e^xe^{-e^x} ;; e do eˣ minus 2eˣ daje e do −eˣ.
- Podstaw t = eˣ i scałkuj ;; C(x)=-2e^{-e^x}+C_1 ;; ∫2e⁻ᵗ dt.
- Wróć do y ;; y^2=C_1e^{2e^x}-2e^{e^x} ;; Tu y = 0 nie pasuje, bo dzielisz przez y.
@6.10
src lab 3, zad. 4
q $y'=\dfrac y{2(x+1)}+xy^2$
hint $z=\frac1y$: $z'+\frac z{2(x+1)}=-x$. To prawie 5.14.
eq p-y/(2(x+1))-x*y^2
sol 1/y=C/sqrt(x+1)-2(x+1)^2/5+2(x+1)/3
- Podstaw z = 1/y ;; z'+\frac z{2(x+1)}=-x ;; Dzielisz przez y², razy −1.
- Wersja z zerem ;; z=\frac C{\sqrt{x+1}} ;; Jak w 5.14.
- C staje się funkcją ;; C'=-x\sqrt{x+1} ;; Tylko minus więcej.
- Scałkuj ;; C(x)=-\tfrac25(x+1)^{5/2}+\tfrac23(x+1)^{3/2}+C_1 ;; Podstaw t = x + 1.
- Wróć do y ;; \frac1y=\frac{C_1}{\sqrt{x+1}}-\tfrac25(x+1)^2+\tfrac23(x+1)\qquad\text{oraz}\qquad y=0 ;; Dzielisz przez pierwiastek.
@6.11
src lab 3, zad. 5
q $y'-\dfrac12\cdot\dfrac{xy}{x^2-4}=\dfrac{x^2-4}y$ (licz dla $x>2$)
hint $r=-1$, $z=y^2$: $z'-\frac{x}{x^2-4}z=2(x^2-4)$.
eq p-x*y/(2(x^2-4))-(x^2-4)/y
sol y^2=sqrt(x^2-4)*(x*sqrt(x^2-4)-4ln(x+sqrt(x^2-4))+C)
- Pomnóż przez 2y i podstaw z = y² ;; z'-\frac x{x^2-4}z=2(x^2-4) ;; 2yy′ = z′.
- Wersja z zerem ;; z=C\sqrt{x^2-4} ;; Całka z x/(x²−4) to ½ ln.
- C staje się funkcją ;; C'=2\sqrt{x^2-4} ;; (x²−4)/√(x²−4) = √(x²−4).
- Scałkuj ;; C(x)=x\sqrt{x^2-4}-4\ln\left(x+\sqrt{x^2-4}\right)+C_1 ;; Wzór na ∫√(x²−a²), razy 2.
- Wróć do y ;; y^2=\sqrt{x^2-4}\left(x\sqrt{x^2-4}-4\ln(x+\sqrt{x^2-4})+C_1\right) ;; Zostaw y².
@6.12
src lab 3, zad. 8 (z poprawioną literówką)
q $(y'+2y\operatorname{ctgh}x)^2=y$ (licz dla $x>0$)
hint Zpierwiastkuj: $y'=-2y\operatorname{ctgh}x\pm\sqrt y$. Dalej jak 6.1.
eq (p+2y*ctgh(x))^2-y
sol y=((C+cosh(x)/2)/sinh(x))^2
- Zpierwiastkuj ;; y'=-2y\operatorname{ctgh}x\pm\sqrt y ;; W PDF-ie brakuje y przy ctgh. Bez niego to nie jest żaden znany typ.
- Podstaw z = √y ;; z'+z\operatorname{ctgh}x=\pm\tfrac12 ;; Dzielisz przez 2√y.
- Wersja z zerem ;; z=\frac C{\sinh x} ;; Całka z ctgh to ln sinh.
- C staje się funkcją ;; C'=\pm\tfrac12\sinh x\;\Rightarrow\;C(x)=\pm\tfrac12\cosh x+C_1 ;; Całka z sinh to cosh.
- Wróć do y ;; y=\left(\frac{C_1\pm\frac12\cosh x}{\sinh x}\right)^2\qquad\text{oraz}\qquad y=0 ;; y = z².
@7.1
eq sin(y)+y^2/2+x*(cos(y)+y)*p
sol x*(sin(y)+y^2/2)=C
- Sprawdź ;; P_y=\cos y+y,\qquad Q_x=\cos y+y\;\checkmark ;; Q to x razy nawias, więc Q po x to sam nawias.
- Scałkuj P po x ;; u=x\left(\sin y+\tfrac12y^2\right)+g(y) ;; W P nie ma x, więc tylko dopisujesz x.
- Porównaj z Q ;; x(\cos y+y)+g'(y)=x(\cos y+y)\;\Rightarrow\;g'=0 ;; Od razu pasuje.
- Zapisz wynik ;; x\left(\sin y+\tfrac12y^2\right)=C ;; u = C.
@7.2
eq x*y^2*e^(x^2)+cos(2x)+y*e^(x^2)*p
sol y^2*e^(x^2)/2+sin(2x)/2=C
- Sprawdź ;; P_y=2xye^{x^2},\qquad Q_x=2xye^{x^2}\;\checkmark ;; Pochodna e do x² to 2x razy to samo.
- Scałkuj P po x ;; u=\tfrac12y^2e^{x^2}+\tfrac12\sin2x+g(y) ;; ∫x e^{x²} = ½e^{x²}.
- Porównaj z Q ;; ye^{x^2}+g'(y)=ye^{x^2}\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; \tfrac12y^2e^{x^2}+\tfrac12\sin2x=C ;; Gotowe.
@7.3
eq 3y*sin(x)+2x+y^2-(3cos(x)-2x*y-y)*p
sol -3y*cos(x)+x^2+x*y^2+y^2/2=C
- Wypisz Q z minusem ;; Q=-3\cos x+2xy+y ;; Minus przed nawiasem zmienia wszystkie znaki.
- Sprawdź ;; P_y=3\sin x+2y,\qquad Q_x=3\sin x+2y\;\checkmark ;; Pochodna −cos to sin.
- Scałkuj P po x ;; u=-3y\cos x+x^2+xy^2+g(y) ;; Całka z sin to −cos.
- Porównaj z Q ;; -3\cos x+2xy+g'(y)=-3\cos x+2xy+y\;\Rightarrow\;g'=y ;; Zostało samo y, dobrze.
- Zapisz wynik ;; -3y\cos x+x^2+xy^2+\tfrac12y^2=C ;; g = ½y².
@7.4
eq (2x^3*y+2x*y+y^2)*p+3x^2*y^2+x+y^2
sol x^3*y^2+x^2/2+x*y^2+y^3/3=C
- Przemnóż na krzyż ;; (3x^2y^2+x+y^2)\,dx+(2x^3y+2xy+y^2)\,dy=0 ;; Minusy z licznika przechodzą na plus.
- Sprawdź ;; P_y=6x^2y+2y,\qquad Q_x=6x^2y+2y\;\checkmark ;; Równe.
- Scałkuj P po x ;; u=x^3y^2+\tfrac12x^2+xy^2+g(y) ;; y to liczba.
- Porównaj z Q ;; 2x^3y+2xy+g'(y)=2x^3y+2xy+y^2\;\Rightarrow\;g'=y^2 ;; Zostało y².
- Zapisz wynik ;; x^3y^2+\tfrac12x^2+xy^2+\tfrac13y^3=C ;; Gotowe.
@7.5
src lab 3, zad. 9
q $\dfrac{x\,dx}{\sqrt{x^2+y^2}}+\dfrac{y\,dy}{\sqrt{x^2+y^2}}=0$
hint $\int\frac{x\,dx}{\sqrt{x^2+y^2}}=\sqrt{x^2+y^2}$.
eq x+y*p
sol sqrt(x^2+y^2)=C
- Sprawdź ;; P_y=Q_x=-\frac{xy}{(x^2+y^2)^{3/2}}\;\checkmark ;; Wzór jest symetryczny, więc muszą być równe.
- Scałkuj P po x ;; u=\sqrt{x^2+y^2}+g(y) ;; Podstaw t = x² + y².
- Porównaj z Q ;; \frac y{\sqrt{x^2+y^2}}+g'=\frac y{\sqrt{x^2+y^2}}\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; \sqrt{x^2+y^2}=C ;; Czyli okręgi. x² + y² = C też jest dobrze.
@7.6
src lab 3, zad. 11
q $\dfrac{x\,dx}{x^2+y^2}+\dfrac{y\,dy}{x^2+y^2}=0$
hint $\int\frac{x\,dx}{x^2+y^2}=\frac12\ln(x^2+y^2)$.
eq x+y*p
sol ln(x^2+y^2)/2=C
- Sprawdź ;; P_y=Q_x=-\frac{2xy}{(x^2+y^2)^2}\;\checkmark ;; Znowu symetria.
- Scałkuj P po x ;; u=\tfrac12\ln(x^2+y^2)+g(y) ;; Pochodna mianownika to 2x.
- Porównaj z Q ;; \frac y{x^2+y^2}+g'=\frac y{x^2+y^2}\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; \tfrac12\ln(x^2+y^2)=C ;; To te same okręgi: x² + y² = C.
@7.7
src lab 3, przykład 2.2
q $(x^3+xy^2+1)\,dx+(x^2y+y^3)\,dy=0$
hint $P_y=Q_x=2xy$.
eq x^3+x*y^2+1+(x^2*y+y^3)*p
sol x^4/4+x^2*y^2/2+x+y^4/4=C
- Sprawdź ;; P_y=2xy,\qquad Q_x=2xy\;\checkmark ;; Równe.
- Scałkuj P po x ;; u=\frac{x^4}4+\frac{x^2y^2}2+x+g(y) ;; Każdy składnik osobno.
- Porównaj z Q ;; x^2y+g'(y)=x^2y+y^3\;\Rightarrow\;g'=y^3 ;; Zostało y³.
- Zapisz wynik ;; \frac{x^4}4+\frac{x^2y^2}2+x+\frac{y^4}4=C ;; Gotowe.
@7.8
src lab 3, przykład 2.3
q $(\sin xy+xy\cos xy+1)\,dx+x^2\cos xy\,dy=0$
hint Tu łatwiej zacząć od $Q$ i całkować po $y$.
eq sin(x*y)+x*y*cos(x*y)+1+x^2*cos(x*y)*p
sol x*sin(x*y)+x=C
- Sprawdź ;; P_y=Q_x=2x\cos xy-x^2y\sin xy\;\checkmark ;; Pochodna iloczynu po obu stronach.
- Scałkuj Q po y ;; u=x\sin xy+g(x) ;; ∫cos(xy)dy = sin(xy)/x. Dopisujesz g(x), nie g(y).
- Porównaj z P ;; \sin xy+xy\cos xy+g'(x)=\sin xy+xy\cos xy+1\;\Rightarrow\;g'=1 ;; Została jedynka.
- Zapisz wynik ;; x\sin xy+x=C ;; g = x.
@7b.1
eq 3x*y^2+2y^3+(2x^2*y+3x*y^2)*p
sol x^3*y^2+x^2*y^3=C
- Sprawdź ;; P_y=6xy+6y^2,\qquad Q_x=4xy+3y^2 ;; Różne, potrzebny czynnik.
- Różnica przez Q ;; \frac{2xy+3y^2}{2x^2y+3xy^2}=\frac{y(2x+3y)}{xy(2x+3y)}=\frac1x ;; Zostało samo x.
- Policz μ ;; \mu=e^{\int dx/x}=x ;; e do ln x to x.
- Domnóż i sprawdź ;; (3x^2y^2+2xy^3)\,dx+(2x^3y+3x^2y^2)\,dy=0,\quad P_y=Q_x=6x^2y+6xy^2\;\checkmark ;; Teraz jest zupełne.
- Scałkuj P po x ;; u=x^3y^2+x^2y^3+g(y),\quad g'=0 ;; u po y daje dokładnie Q.
- Zapisz wynik ;; x^3y^2+x^2y^3=C ;; Gotowe.
@7b.2
eq x^2+y-1+(x^3/3+x*y+y^2)*p
sol e^y*(x^3/3+x*y-x+y^2-2y+2)=C
- Sprawdź ;; P_y=1,\qquad Q_x=x^2+y ;; Różne.
- Różnica przez P ;; \frac{Q_x-P_y}P=\frac{x^2+y-1}{x^2+y-1}=1 ;; Przez Q by nie wyszło. Tu zostaje liczba 1, więc μ zależy od y.
- Policz μ ;; \mu=e^{\int1\,dy}=e^y ;; Całkujesz po y.
- Scałkuj μP po x ;; u=e^y\left(\tfrac13x^3+xy-x\right)+g(y) ;; eʸ to liczba przy całkowaniu po x.
- Porównaj z μQ ;; e^y\left(\tfrac13x^3+xy\right)+g'(y)=e^y\left(\tfrac13x^3+xy+y^2\right)\;\Rightarrow\;g'=y^2e^y ;; Pochodna po y: −x i +x się skracają.
- Scałkuj g′ dwa razy przez części ;; g=e^y(y^2-2y+2) ;; Potęga y spada za każdym razem.
- Zapisz wynik ;; e^y\left(\tfrac13x^3+xy-x+y^2-2y+2\right)=C ;; Gotowe.
@7b.3
eq x+sin(y)+(x+sin(y)+cos(y)-1)*p
sol e^(x+y)*(x+sin(y)-1)=C
- Domnóż przez μ ;; P=e^{x+y}(x+\sin y),\qquad Q=e^{x+y}(x+\sin y+\cos y-1) ;; μ jest podane, nie trzeba szukać.
- Sprawdź ;; P_y=e^{x+y}(x+\sin y+\cos y)=Q_x\;\checkmark ;; W obu: pochodna e to samo, plus pochodna nawiasu.
- Scałkuj P po x ;; u=e^{x+y}(x-1+\sin y)+g(y) ;; ∫x eˣ = (x−1)eˣ.
- Porównaj z Q ;; e^{x+y}(x-1+\sin y+\cos y)+g'=Q\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; e^{x+y}(x+\sin y-1)=C ;; Gotowe.
@7b.4
src lab 3, zad. 10
q $2xy^2\cos\left(x^2-\tfrac1y\right)dx+\left(y\sin\left(x^2-\tfrac1y\right)+\cos\left(x^2-\tfrac1y\right)\right)dy=0$
hint Oznacz $w=x^2-\frac1y$. $\frac{Q_x-P_y}P=-\frac1y$.
eq 2x*y^2*cos(x^2-1/y)+(y*sin(x^2-1/y)+cos(x^2-1/y))*p
sol y*sin(x^2-1/y)=C
- Oznacz w i policz pochodne ;; w=x^2-\tfrac1y:\quad w_x=2x,\;w_y=\tfrac1{y^2} ;; Bez tego się zgubisz.
- Sprawdź ;; P_y=4xy\cos w-2x\sin w,\qquad Q_x=2xy\cos w-2x\sin w ;; Różne.
- Różnica przez P ;; \frac{Q_x-P_y}P=\frac{-2xy\cos w}{2xy^2\cos w}=-\frac1y ;; Zostało samo y.
- Policz μ ;; \mu=e^{-\int dy/y}=\frac1y ;; e do −ln y.
- Domnóż i scałkuj P po x ;; u=\int2xy\cos w\,dx=y\sin w+g(y) ;; 2x to pochodna w po x.
- Porównaj z μQ ;; \sin w+\frac{\cos w}y+g'=\sin w+\frac{\cos w}y\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; y\sin\left(x^2-\tfrac1y\right)=C ;; W PDF-ie brakuje „= 0” w treści.
@7b.5
src lab 3, przykład 2.5
q $(3x+2y+y^2)\,dx+(x+4xy+5y^2)\,dy=0$, podpowiedziane $\mu=x+y^2$
hint Wymnóż wszystko, potem całkuj $P$ po $x$.
eq 3x+2y+y^2+(x+4x*y+5y^2)*p
sol x^3+x^2*y+2x^2*y^2+2x*y^3+x*y^4+y^5=C
- Domnóż P ;; P=3x^2+2xy+4xy^2+2y^3+y^4 ;; (x + y²)(3x + 2y + y²), wyrazy podobne razem.
- Domnóż Q ;; Q=x^2+4x^2y+6xy^2+4xy^3+5y^4 ;; (x + y²)(x + 4xy + 5y²).
- Sprawdź ;; P_y=Q_x=2x+8xy+6y^2+4y^3\;\checkmark ;; Teraz działa.
- Scałkuj P po x ;; u=x^3+x^2y+2x^2y^2+2xy^3+xy^4+g(y) ;; Pięć prostych całek.
- Porównaj z Q ;; g'(y)=5y^4 ;; Reszta się zgadza.
- Zapisz wynik ;; x^3+x^2y+2x^2y^2+2xy^3+xy^4+y^5=C ;; Gotowe.
@7b.6
src lab 3, przykład 2.6
q $(y^3+y^2-x^2y-2xy)\,dx+(3y^2+2y-x^2)\,dy=0$
hint $\frac{P_y-Q_x}Q=1$.
eq y^3+y^2-x^2*y-2x*y+(3y^2+2y-x^2)*p
sol e^x*(y^3+y^2-x^2*y)=C
- Sprawdź ;; P_y=3y^2+2y-x^2-2x,\qquad Q_x=-2x ;; Różne.
- Różnica przez Q ;; \frac{3y^2+2y-x^2}{3y^2+2y-x^2}=1 ;; Liczba, więc μ zależy od x.
- Policz μ ;; \mu=e^x ;; Całka z 1 to x.
- Scałkuj μQ po y ;; u=e^x(y^3+y^2-x^2y)+g(x) ;; Po y jest łatwiej.
- Porównaj z μP ;; e^x(y^3+y^2-x^2y-2xy)+g'=e^x(y^3+y^2-x^2y-2xy)\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; e^x(y^3+y^2-x^2y)=C ;; Gotowe.
@7b.7
src lab 3, przykład 2.7
q $(x^2y-y\ln y)\,dx+\left(\tfrac23x^3-2x\ln y-x\right)dy=0$
hint $\frac{Q_x-P_y}P=\frac1y$.
eq x^2*y-y*ln(y)+(2x^3/3-2x*ln(y)-x)*p
sol x^3*y^2/3-x*y^2*ln(y)=C
- Sprawdź ;; P_y=x^2-\ln y-1,\qquad Q_x=2x^2-2\ln y-1 ;; Różne.
- Różnica przez P ;; \frac{x^2-\ln y}{y(x^2-\ln y)}=\frac1y ;; Zostało samo y.
- Policz μ ;; \mu=e^{\int dy/y}=y ;; e do ln y.
- Scałkuj μP po x ;; u=\tfrac13x^3y^2-xy^2\ln y+g(y) ;; y² i ln y to liczby.
- Porównaj z μQ ;; \tfrac23x^3y-2xy\ln y-xy+g'=\tfrac23x^3y-2xy\ln y-xy\;\Rightarrow\;g'=0 ;; Pasuje.
- Zapisz wynik ;; \tfrac13x^3y^2-xy^2\ln y=C ;; Gotowe.
`); })(typeof window !== 'undefined' ? window : globalThis);
