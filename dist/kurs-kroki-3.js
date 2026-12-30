/* Kroki, schematy 14-16. mat macierz (wiersze przez ;) | prawa strona */
(function (r) { (r.KROKI = r.KROKI || []).push(String.raw`
@14.1
num n=4, i=1: przy u₀ = -6 ; przy u₁ = 7.5 ; przy u₂ = -2
- Siatka ;; h=\frac2n,\quad x_i=ih,\quad i=0,\dots,n ;; Przedział (0, 2) zaczyna się w zerze.
- Wklej różnice ;; -\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}+2\,\frac{u_{i+1}-u_{i-1}}{2h}-x_iu_i=\cos x_i ;; Minus stoi przed całym u″.
- Co przy uᵢ₋₁ ;; A=-\frac1{h^2}-\frac1h ;; 2/(2h) = 1/h, a przy uᵢ₋₁ jest minus.
- Co przy uᵢ ;; B_i=\frac2{h^2}-x_i ;; Minus z minusem daje plus.
- Co przy uᵢ₊₁ ;; D=-\frac1{h^2}+\frac1h ;; Tu plus.
- Równania w środku ;; A\,u_{i-1}+B_iu_i+D\,u_{i+1}=\cos x_i,\quad i=1,\dots,n-1 ;; n − 1 równań.
- Lewy brzeg ;; u_0+\frac{u_1-u_0}h=1\;\Rightarrow\;\left(1-\tfrac1h\right)u_0+\tfrac1hu_1=1 ;; Na lewym końcu idziesz w prawo.
- Prawy brzeg ;; u_n=3 ;; Podane wprost. Razem n + 1 równań.
@14.2
num n=4, i=1: przy u₀ = 9.25 ; przy u₁ = -13 ; przy u₂ = 6.75
- Siatka ;; h=\frac2n,\quad x_i=ih ;; Start w zerze.
- Wklej różnice ;; 2\,\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}-(x_i^2+1)\frac{u_{i+1}-u_{i-1}}{2h}+3u_i=\sin x_i+2 ;; Podmieniasz bez myślenia.
- Co przy uᵢ₋₁ ;; A_i=\frac2{h^2}+\frac{x_i^2+1}{2h} ;; Dwa minusy.
- Co przy uᵢ ;; B=3-\frac4{h^2} ;; 2 · (−2) = −4.
- Co przy uᵢ₊₁ ;; D_i=\frac2{h^2}-\frac{x_i^2+1}{2h} ;; Jeden minus.
- Równania w środku i brzegi ;; A_iu_{i-1}+B\,u_i+D_iu_{i+1}=\sin x_i+2,\qquad u_0=1,\;u_n=0 ;; Oba brzegi wprost.
@14.3
num n=4, i=1: przy u₀ = 2.5 ; przy u₁ = -3 ; przy u₂ = 1.5
- Siatka ;; h=\frac4n,\quad x_i=-1+ih ;; Długość to 3 − (−1) = 4.
- Wklej różnice ;; 2\,\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}-e^{x_i}\frac{u_{i+1}-u_{i-1}}{2h}+u_i=x_i^2-1 ;; x zamieniasz na xᵢ także w e.
- Trzy współczynniki ;; A_i=\frac2{h^2}+\frac{e^{x_i}}{2h},\quad B=1-\frac4{h^2},\quad D_i=\frac2{h^2}-\frac{e^{x_i}}{2h} ;; Plus, środek, minus.
- Równania w środku ;; A_iu_{i-1}+B\,u_i+D_iu_{i+1}=x_i^2-1,\quad i=1,\dots,n-1 ;; Prawa strona też w xᵢ.
- Brzegi ;; u_0=0,\qquad\frac{u_n-u_{n-1}}h=5 ;; Na prawym końcu idziesz w lewo.
@14.4
num n=4, i=1: przy u₀ = 4.6065 ; przy u₁ = -6 ; przy u₂ = 3.3935
- Siatka ;; h=\frac2n,\quad x_i=-1+ih ;; Długość 2, start w −1.
- Wklej różnice ;; \frac{u_{i-1}-2u_i+u_{i+1}}{h^2}-e^{x_i}\frac{u_{i+1}-u_{i-1}}{2h}+2u_i=x_i^2-1 ;; Bez zmian w metodzie.
- Trzy współczynniki ;; A_i=\frac1{h^2}+\frac{e^{x_i}}{2h},\quad B=2-\frac2{h^2},\quad D_i=\frac1{h^2}-\frac{e^{x_i}}{2h} ;; Przy u″ stoi 1.
- Równania w środku ;; A_iu_{i-1}+B\,u_i+D_iu_{i+1}=x_i^2-1 ;; i = 1, …, n − 1.
- Lewy brzeg ;; u_0+\frac{u_1-u_0}h=0\;\Rightarrow\;\left(1-\tfrac1h\right)u_0+\tfrac1hu_1=0 ;; Różnica w prawo.
- Prawy brzeg ;; u_n=2 ;; Wprost.
@14.5
src lab 8, zad. 2 i lab 10, zad. 4
q $u''-e^xu'+2u=x^2-1$ na $(-1,1)$, $\;u(-1)=5,\;\;u(1)=4$
hint Wnętrze jak w 14.4, brzegi wprost.
num n=4, i=2: przy u₁ = 5 ; przy u₂ = -6 ; przy u₃ = 3
- Siatka ;; h=\frac2n,\quad x_i=-1+ih ;; Start w −1.
- Wklej różnice ;; \frac{u_{i-1}-2u_i+u_{i+1}}{h^2}-e^{x_i}\frac{u_{i+1}-u_{i-1}}{2h}+2u_i=x_i^2-1 ;; To samo równanie co w 14.4.
- Pogrupuj ;; \left(\tfrac1{h^2}+\tfrac{e^{x_i}}{2h}\right)u_{i-1}+\left(2-\tfrac2{h^2}\right)u_i+\left(\tfrac1{h^2}-\tfrac{e^{x_i}}{2h}\right)u_{i+1}=x_i^2-1 ;; i = 1, …, n − 1.
- Brzegi ;; u_0=5,\qquad u_n=4 ;; Dwa Dirichlety, najłatwiejszy wariant.
@14.6
src lab 10, zad. 1 (część MRS)
q $2u''-(x^2+1)u'+3u=\sin x+2$ na $(0,2)$, $\;u(0)=5,\;\;2u'(2)-u(2)=0$
hint Wnętrze jak w 14.2. Zmienia się tylko brzeg. (Zadanie 2 z lab 10 to dokładnie 14.2.)
num n=4, i=2: przy u₁ = 10 ; przy u₂ = -13 ; przy u₃ = 6
- Siatka ;; h=\frac2n,\quad x_i=ih ;; Start w zerze.
- Równania w środku ;; \left(\tfrac2{h^2}+\tfrac{x_i^2+1}{2h}\right)u_{i-1}+\left(3-\tfrac4{h^2}\right)u_i+\left(\tfrac2{h^2}-\tfrac{x_i^2+1}{2h}\right)u_{i+1}=\sin x_i+2 ;; Jak w 14.2.
- Lewy brzeg ;; u_0=5 ;; Wprost.
- Prawy brzeg ;; 2\,\frac{u_n-u_{n-1}}h-u_n=0\;\Rightarrow\;-\tfrac2hu_{n-1}+\left(\tfrac2h-1\right)u_n=0 ;; Dwójka mnoży cały ułamek.
@14.7
src MRS, przykład z teorii (konwekcja-dyfuzja)
q $\tfrac12u'-u''=2x+10$ na $(0,1)$, $\;u(0)=0,\;\;u(1)=0$
hint $h=\frac1n$, $x_i=ih$.
num n=4, i=1: przy u₀ = -17 ; przy u₁ = 32 ; przy u₂ = -15
- Siatka ;; h=\frac1n,\quad x_i=ih ;; Długość 1.
- Wklej różnice ;; \tfrac12\cdot\frac{u_{i+1}-u_{i-1}}{2h}-\frac{u_{i-1}-2u_i+u_{i+1}}{h^2}=2x_i+10 ;; W PDF-ie jest tu literówka w liczniku.
- Pogrupuj ;; \left(-\tfrac1{4h}-\tfrac1{h^2}\right)u_{i-1}+\tfrac2{h^2}u_i+\left(\tfrac1{4h}-\tfrac1{h^2}\right)u_{i+1}=2x_i+10 ;; ½ · 1/(2h) = 1/(4h).
- Brzegi ;; u_0=0,\qquad u_n=0 ;; Wprost.
@15.1
- Pomnóż przez v i scałkuj ;; -\int_1^3x^2u''v-\int_1^3uv=\int_1^3xv ;; Każdy składnik razy v.
- Gdzie v = 0? ;; v(1)=0,\quad v(3)=0 ;; Dirichlet z obu stron.
- Przez części, x² idzie razem z v ;; -\int x^2u''v=-[u'x^2v]_1^3+\int u'(x^2v)'=\int u'(2xv+x^2v') ;; Nawias znika, bo v jest zerem na końcach.
- Zapisz B i L ;; B(u,v)=\int x^2u'v'+2\int xu'v-\int uv,\qquad L(v)=\int xv ;; Wszystko z u na lewo.
- Wybierz ũ ;; \tilde u=2x-3:\quad\tilde u(1)=-1,\;\tilde u(3)=3\;\checkmark ;; Prosta przez dwa punkty.
- Policz B(ũ, v) ;; B(\tilde u,v)=2\int x^2v'+4\int xv-\int(2x-3)v=-\int(2x-3)v ;; ∫x²v′ = −2∫xv (przez części), więc dwa pierwsze się skracają.
- Nowa prawa strona ;; \tilde L(v)=\int xv+\int(2x-3)v=\int_1^3(3x-3)v ;; L − B(ũ, v).
- Zdanie na koniec ;; \text{Szukamy }w\in H^1_0(1,3):\;B(w,v)=\tilde L(v)\;\forall v\in H^1_0(1,3),\quad u=w+2x-3 ;; Za to zdanie są punkty.
@15.2
- Pomnóż przez v i scałkuj ;; \int_0^1xu''v+2\int_0^1x^2u'v-2\int_0^1uv=\int_0^1\cos x\,v ;; Każdy składnik razy v.
- Gdzie v = 0? ;; v(0)=0 ;; W zerze Dirichlet, w jedynce warunek z u′.
- Przez części, x idzie razem z v ;; \int u''(xv)=[u'xv]_0^1-\int u'(xv)'=u'(1)v(1)-\int u'(v+xv') ;; (xv)′ = v + xv′.
- Wstaw brzeg ;; u'(1)=\frac{3-u(1)}2\;\Rightarrow\;u'(1)v(1)=\tfrac32v(1)-\tfrac12u(1)v(1) ;; Z warunku u(1) + 2u′(1) = 3.
- Zapisz B i L ;; B(u,v)=-\int xu'v'+\int(2x^2-1)u'v-2\int uv-\tfrac12u(1)v(1),\quad L(v)=\int\cos x\,v-\tfrac32v(1) ;; 3/2·v(1) leci na prawo z minusem.
- Wybierz ũ i policz B(ũ, v) ;; \tilde u=-1:\quad B(-1,v)=2\int v+\tfrac12v(1) ;; Pochodna stałej to 0.
- Nowa prawa strona ;; \tilde L(v)=\int_0^1(\cos x-2)v-2v(1) ;; −3/2 − 1/2 = −2.
- Zdanie na koniec ;; \text{Szukamy }w\in V=\{v\in H^1(0,1):v(0)=0\}:\;B(w,v)=\tilde L(v)\;\forall v\in V,\quad u=w-1 ;; Koniec.
@15.3
- Pomnóż przez v i scałkuj ;; 2\int_0^2u''v-\int(x^2+1)u'v+3\int uv=\int(\sin x+2)v ;; Każdy składnik.
- Gdzie v = 0? ;; v(0)=0 ;; Tylko w zerze.
- Przez części ;; 2\int u''v=2u'(2)v(2)-2\int u'v' ;; Dolny koniec znika, bo v(0) = 0.
- Wstaw brzeg ;; 2u'(2)=u(2)\;\Rightarrow\;2u'(2)v(2)=u(2)v(2) ;; Warunek pasuje jak ulał.
- Zapisz B i L ;; B(u,v)=-2\int u'v'-\int(x^2+1)u'v+3\int uv+u(2)v(2),\quad L(v)=\int(\sin x+2)v ;; Ma u i v, więc zostaje w B.
- Przesunięcie ;; \tilde u=5:\quad B(5,v)=15\int v+5v(2) ;; Pochodna to 0.
- Nowa prawa strona ;; \tilde L(v)=\int_0^2(\sin x-13)v-5v(2) ;; 2 − 15 = −13.
- Zdanie na koniec ;; \text{Szukamy }w\in V=\{v\in H^1(0,2):v(0)=0\}:\;B(w,v)=\tilde L(v)\;\forall v\in V,\quad u=w+5 ;; Koniec.
@15.4
- Pomnóż przez v i scałkuj ;; \int_{-1}^1u''v-\int e^xu'v+2\int uv=\int(x^2-1)v ;; Każdy składnik.
- Gdzie v = 0? ;; v(1)=0 ;; Tym razem Dirichlet jest po prawej!
- Przez części ;; \int u''v=-u'(-1)v(-1)-\int u'v' ;; Górny koniec znika, dolny wchodzi z minusem.
- Wstaw brzeg ;; u'(-1)=-u(-1)\;\Rightarrow\;-u'(-1)v(-1)=u(-1)v(-1) ;; Dwa minusy.
- Zapisz B i L ;; B(u,v)=-\int u'v'-\int e^xu'v+2\int uv+u(-1)v(-1),\quad L(v)=\int(x^2-1)v ;; Gotowe do przesunięcia.
- Przesunięcie ;; \tilde u=2:\quad B(2,v)=4\int v+2v(-1) ;; Stała 2 daje w jedynce 2.
- Nowa prawa strona ;; \tilde L(v)=\int_{-1}^1(x^2-5)v-2v(-1) ;; −1 − 4 = −5.
- Zdanie na koniec ;; \text{Szukamy }w\in V=\{v\in H^1(-1,1):v(1)=0\}:\;B(w,v)=\tilde L(v)\;\forall v\in V,\quad u=w+2 ;; Koniec.
@15.5
- Pomnóż przez v i scałkuj ;; 2\int_0^2u''v-\int(x^2+1)u'v+3\int uv=\int(\sin x+2)v ;; Jak w 15.3.
- Gdzie v = 0? ;; v(0)=0,\quad v(2)=0 ;; Dirichlet z obu stron.
- Przez części ;; 2\int u''v=-2\int u'v' ;; Cały nawias znika.
- Zapisz B i L ;; B(u,v)=-2\int u'v'-\int(x^2+1)u'v+3\int uv,\quad L(v)=\int(\sin x+2)v ;; Bez składników brzegowych.
- Wybierz ũ ;; \tilde u=1-\tfrac x2,\qquad\tilde u'=-\tfrac12 ;; Prosta: 1 w zerze, 0 w dwójce.
- Policz B(ũ, v) ;; B(\tilde u,v)=\int v'+\tfrac12\int(x^2+1)v+\int\left(3-\tfrac{3x}2\right)v,\qquad\int v'=0 ;; ∫v′ = v(2) − v(0) = 0.
- Nowa prawa strona ;; \tilde L(v)=\int_0^2\left(\sin x-\tfrac{x^2}2+\tfrac{3x}2-\tfrac32\right)v ;; 2 − ½ − 3 = −3/2.
- Zdanie na koniec ;; \text{Szukamy }w\in H^1_0(0,2):\;B(w,v)=\tilde L(v)\;\forall v\in H^1_0(0,2),\quad u=w+1-\tfrac x2 ;; Koniec.
@15.6
src lab 10, zad. 4
q $u''-e^xu'+2u=x^2-1$ na $(-1,1)$, $\;u(-1)=5,\;\;u(1)=4$
hint Dirichlet z obu stron. $\tilde u=\frac{9-x}2$.
- Pomnóż przez v i scałkuj ;; \int_{-1}^1u''v-\int e^xu'v+2\int uv=\int(x^2-1)v ;; Jak w 15.4.
- Gdzie v = 0? ;; v(-1)=v(1)=0 ;; Oba końce.
- Zapisz B i L ;; B(u,v)=-\int u'v'-\int e^xu'v+2\int uv,\quad L(v)=\int(x^2-1)v ;; Nawias z całkowania przez części znika.
- Wybierz ũ ;; \tilde u=\frac{9-x}2:\quad\tilde u(-1)=5,\;\tilde u(1)=4\;\checkmark ;; Spada o 1 na długości 2.
- Policz B(ũ, v) ;; B(\tilde u,v)=\tfrac12\int v'+\tfrac12\int e^xv+\int(9-x)v,\qquad\int v'=0 ;; ũ′ = −½.
- Nowa prawa strona ;; \tilde L(v)=\int_{-1}^1\left(x^2+x-10-\tfrac12e^x\right)v ;; −1 − 9 = −10.
- Zdanie na koniec ;; \text{Szukamy }w\in H^1_0(-1,1):\;B(w,v)=\tilde L(v)\;\forall v\in H^1_0(-1,1),\quad u=w+\tfrac{9-x}2 ;; Koniec.
@16.1
mat -6-2/9, 3-1/18 ; 3-1/18, -6-2/9 | 1/3, 1/3
- Postać słaba ;; B(u,v)=-\int u'v'-\int uv,\qquad L(v)=\int v,\qquad v(0)=v(1)=0 ;; Nawias z całkowania przez części znika.
- Siatka i daszki ;; h=\tfrac13,\qquad u=u_1e_1+u_2e_2 ;; e₀ i e₃ wypadają, bo na obu końcach jest Dirichlet.
- Przekątna ;; B(e_i,e_i)=-\tfrac2h-\tfrac{2h}3=-6-\tfrac29 ;; Z tabelki, kolumna „na przekątnej”.
- Obok przekątnej ;; B(e_2,e_1)=B(e_1,e_2)=\tfrac1h-\tfrac h6=3-\tfrac1{18} ;; Nie ma u′v, więc macierz jest symetryczna.
- Prawa strona ;; L(e_i)=h=\tfrac13 ;; Pole trójkąta: ½ · 2h · 1.
- Układ ;; \begin{bmatrix}-\frac{56}9&\frac{53}{18}\\\frac{53}{18}&-\frac{56}9\end{bmatrix}\begin{bmatrix}u_1\\u_2\end{bmatrix}=\begin{bmatrix}\frac13\\\frac13\end{bmatrix} ;; To jest odpowiedź.
- Rozwiąż ;; u_1=u_2:\;-\tfrac{59}{18}u_1=\tfrac13\;\Rightarrow\;u_1=u_2=-\tfrac6{59} ;; Z symetrii obie są równe.
@16.2
mat -6, 7/2 ; 5/2, -6 | 1/9, 2/9-7/2
- Postać słaba ;; B(u,v)=-\int u'v'+\int u'v,\qquad L(v)=\int xv,\qquad v(0)=v(1)=0 ;; Dirichlet z obu stron.
- Siatka, daszki, przesunięcie ;; h=\tfrac13,\quad\tilde u=e_3,\quad w=w_1e_1+w_2e_2 ;; e₃ ma 1 w jedynce i 0 w zerze. Dokładnie tego trzeba.
- Przekątna ;; B(e_i,e_i)=-6+0=-6 ;; ∫eᵢ′eᵢ = 0 w środku.
- Na prawo ;; B(e_2,e_1)=3+\tfrac12=\tfrac72 ;; Sąsiad z prawej: +½.
- Na lewo ;; B(e_1,e_2)=3-\tfrac12=\tfrac52 ;; Sąsiad z lewej: −½. Brak symetrii!
- Prawa strona ;; L(e_1)=\tfrac19,\quad L(e_2)-B(e_3,e_2)=\tfrac29-\tfrac72 ;; ∫x eᵢ = h·xᵢ. e₃ sąsiaduje tylko z e₂.
- Układ i rozwiązanie ;; \begin{bmatrix}-6&\frac72\\\frac52&-6\end{bmatrix}\begin{bmatrix}w_1\\w_2\end{bmatrix}=\begin{bmatrix}\frac19\\-\frac{59}{18}\end{bmatrix}\;\Rightarrow\;w_1=\tfrac{389}{981},\;w_2=\tfrac{698}{981} ;; W PDF-ie układ jest dobry, a te liczby złe.
@16.3
mat -6+2/9, 3+1/18, 0 ; 3+1/18, -6+2/9, 3+1/18 ; 0, 3+1/18, -2+1/9 | 1/3-2(3+1/18), 1/3, 7/6
- Postać słaba ;; B(u,v)=u(1)v(1)-\int u'v'+\int uv,\qquad L(v)=\int v+v(1),\qquad v(0)=0 ;; u′(1) = u(1) − 1.
- Siatka, daszki, przesunięcie ;; h=\tfrac13,\quad\tilde u=2e_0,\quad w=w_1e_1+w_2e_2+w_3e_3 ;; 2e₀ daje 2 w zerze.
- Przekątna w środku ;; B(e_i,e_i)=-6+\tfrac29,\quad i=1,2 ;; −2/h + 2h/3.
- Przekątna na końcu ;; B(e_3,e_3)=1-3+\tfrac19=-2+\tfrac19 ;; Połówka daszka plus składnik brzegowy 1.
- Obok przekątnej ;; 3+\tfrac1{18} ;; 1/h + h/6, z obu stron tak samo.
- Prawa strona ;; \tfrac13-2B(e_0,e_1)=\tfrac13-2\left(3+\tfrac1{18}\right),\qquad\tfrac13,\qquad\tfrac16+1 ;; e₀ sąsiaduje tylko z e₁. W ostatnim połówka pola i v(1) = 1.
- Rozwiąż ;; w\approx(0{,}435;\;-1{,}069;\;-2{,}347),\qquad u=2e_0+\sum w_ie_i ;; Dokładne wartości: 0,444; −1,051; −2,320. Blisko.
@16.4
mat 26/3, -55/12, 0 ; -97/12, 47/3, -97/12 ; 0, -151/12, 74/3 | 3/4, 3/2, 9/4
- Siatka i daszki ;; h=\tfrac12,\quad x_i=1;\;1{,}5;\;2;\;2{,}5;\;3,\qquad w=w_1e_1+w_2e_2+w_3e_3 ;; e₀ i e₄ wypadają (Dirichlet).
- Policz całki z x² na kawałkach ;; \int_1^{1{,}5}x^2=\tfrac{19}{24},\;\int_{1{,}5}^2=\tfrac{37}{24},\;\int_2^{2{,}5}=\tfrac{61}{24},\;\int_{2{,}5}^3=\tfrac{91}{24} ;; x³/3. Raz policzone, używasz wszędzie.
- Przekątna ;; 4\int_{x_{i-1}}^{x_{i+1}}x^2-\tfrac{2h}3-\tfrac{2h}3:\quad\tfrac{28}3-\tfrac23=\tfrac{26}3,\;\;\tfrac{49}3-\tfrac23=\tfrac{47}3,\;\;\tfrac{76}3-\tfrac23=\tfrac{74}3 ;; 1/h² = 4. Składnik 2∫x·e′e = 2·(−h/3).
- Na prawo ;; B(e_{i+1},e_i)=-4\int_{x_i}^{x_{i+1}}x^2+x_i+\tfrac1{12}:\quad-\tfrac{55}{12},\;-\tfrac{97}{12} ;; 2(xᵢ/2 + h/6) − h/6 = xᵢ + 1/12.
- Na lewo ;; B(e_{i-1},e_i)=-4\int_{x_{i-1}}^{x_i}x^2-x_i+\tfrac1{12}:\quad-\tfrac{97}{12},\;-\tfrac{151}{12} ;; 2(−xᵢ/2 + h/6) − h/6 = −xᵢ + 1/12.
- Prawa strona ;; \tilde L(e_i)=h(3x_i-3)=\tfrac34,\;\tfrac32,\;\tfrac94 ;; Tabelka: funkcja liniowa razy daszek.
- Układ ;; \begin{bmatrix}\frac{26}3&-\frac{55}{12}&0\\-\frac{97}{12}&\frac{47}3&-\frac{97}{12}\\0&-\frac{151}{12}&\frac{74}3\end{bmatrix}\begin{bmatrix}w_1\\w_2\\w_3\end{bmatrix}=\begin{bmatrix}\frac34\\\frac32\\\frac94\end{bmatrix} ;; Na kolosie zwykle tyle wystarcza.
- Rozwiązanie ;; w\approx(0{,}300;\;0{,}404;\;0{,}297),\qquad u=2x-3+\sum w_ie_i ;; Tylko jeśli każą.
@16.5
mat -70/27, 59/54, 0 ; 85/54, -128/27, 5/2 ; 0, 113/54, -79/27 | -0.3546, -0.4071, -2.2286
- Siatka i daszki ;; h=\tfrac13,\quad x_i=0,\tfrac13,\tfrac23,1,\qquad w=w_1e_1+w_2e_2+w_3e_3 ;; e₀ wypada, e₃ to połówka.
- Rozbij B na kawałki ;; -\int xe_j'e_i',\quad2\int x^2e_j'e_i,\quad-\int e_j'e_i,\quad-2\int e_je_i,\quad-\tfrac12e_j(1)e_i(1) ;; Każdy licz osobno, mniej pomyłek.
- Skrót na przekątną ;; \int x^2e_i'e_i=-\int x\,e_i^2=-\tfrac{2h}3x_i ;; Bo e·e′ = ½(e²)′. Działa w środkowych węzłach.
- Przekątna 1 i 2 ;; -2-\tfrac4{27}-\tfrac49=-\tfrac{70}{27},\qquad-4-\tfrac8{27}-\tfrac49=-\tfrac{128}{27} ;; −∫x(e′)² = −6xᵢ, potem x², potem uv.
- Przekątna 3 ;; -\tfrac52+\left(1-\tfrac{11}{54}\right)-\tfrac12-\tfrac29-\tfrac12=-\tfrac{79}{27} ;; Połówka daszka i składnik brzegowy −½.
- Na prawo ;; i=1:\;\tfrac32+\tfrac{11}{54}-\tfrac12-\tfrac19=\tfrac{59}{54},\qquad i=2:\;\tfrac52+\tfrac{33}{54}-\tfrac12-\tfrac19=\tfrac52 ;; Kolejność: xe′e′, x²e′e, e′e, ee.
- Na lewo ;; i=2:\;\tfrac32-\tfrac{17}{54}+\tfrac12-\tfrac19=\tfrac{85}{54},\qquad i=3:\;\tfrac52-\tfrac{43}{54}+\tfrac12-\tfrac19=\tfrac{113}{54} ;; Przy sąsiedzie z lewej znaki dwóch środkowych się odwracają.
- Prawa strona ;; \frac{2\cos x_i-\cos x_{i-1}-\cos x_{i+1}}h-2h\;(i=1,2),\qquad\sin1+\frac{\cos1-\cos\frac23}h-h-2 ;; Wychodzi −0,355; −0,407; −2,229.
- Rozwiązanie ;; w\approx(0{,}602;\;1{,}104;\;1{,}551),\qquad u=-1+\sum w_ie_i ;; Na kolosie wystarczy układ.
@16.6
src MES przykłady, 3
q $-u''=x$ na $(0,1)$, $\;u'(0)=1,\;\;u(1)=0$, $\;N=3$
hint Dirichlet jest po prawej, więc wypada $e_3$, a zostają $e_0,e_1,e_2$. $B=\int u'v'$, $L=\int xv-v(0)$.
mat 3, -3, 0 ; -3, 6, -3 ; 0, -3, 6 | 1/54-1, 1/9, 2/9
- Postać słaba ;; -[u'v]_0^1+\int u'v'=\int xv\;\Rightarrow\;\int u'v'=\int xv-v(0) ;; v(1) = 0, a u′(0)v(0) = v(0) leci na prawo.
- Siatka i daszki ;; h=\tfrac13,\qquad u=u_0e_0+u_1e_1+u_2e_2 ;; Wypada e₃. Pierwszy daszek to połówka.
- Macierz ;; \text{przekątna: }\tfrac1h=3,\;\tfrac2h=6,\;6;\qquad\text{obok: }-\tfrac1h=-3 ;; Tylko pierwszy wiersz tabelki.
- Prawa strona ;; \int xe_0-1=\tfrac{h^2}6-1=\tfrac1{54}-1,\qquad h\,x_1=\tfrac19,\qquad h\,x_2=\tfrac29 ;; −v(0) działa tylko na e₀.
- Układ ;; \begin{bmatrix}3&-3&0\\-3&6&-3\\0&-3&6\end{bmatrix}\begin{bmatrix}u_0\\u_1\\u_2\end{bmatrix}=\begin{bmatrix}-\frac{53}{54}\\\frac19\\\frac29\end{bmatrix} ;; Gotowe.
- Rozwiązanie ;; u_0=-\tfrac56,\quad u_1=-\tfrac{41}{81},\quad u_2=-\tfrac{35}{162} ;; Tu wychodzi dokładnie to, co w prawdziwym rozwiązaniu.
@16.7
src lab 8, MES (przepływ ciepła), z liczbami k = 1, h = 1, u₀ = 2, u_z = 4
q $-u''=0$ na $(0,1)$, $\;u(0)=2,\;\;u'(1)+u(1)=4$, $\;N=2$
hint $B=\int u'v'+u(1)v(1)$, $L=4v(1)$, $\tilde u=2(1-x)$. Tu krok siatki to $\frac12$.
mat 4, -2 ; -2, 3 | 0, 6
- Postać słaba ;; \int u'v'-u'(1)v(1)=0,\;\;u'(1)=4-u(1)\;\Rightarrow\;\int u'v'+u(1)v(1)=4v(1) ;; v(0) = 0.
- Przesunięcie ;; \tilde u=2(1-x),\quad\tilde u'=-2:\qquad\tilde L(v)=4v(1)+2\int v' ;; ũ(1) = 0, więc brzeg nic nie dokłada.
- Macierz ;; \tfrac2{1/2}=4,\qquad-\tfrac1{1/2}=-2,\qquad\tfrac1{1/2}+1=3 ;; W PDF-ie te daszki nazywają się e₂ i e₃.
- Prawa strona ;; 2\int e_1'=0,\qquad4+2\int e_2'=4+2=6 ;; ∫e′ to różnica wartości na końcach.
- Układ i rozwiązanie ;; \begin{bmatrix}4&-2\\-2&3\end{bmatrix}\begin{bmatrix}w_1\\w_2\end{bmatrix}=\begin{bmatrix}0\\6\end{bmatrix}\;\Rightarrow\;w_1=\tfrac32,\;w_2=3 ;; w₂ = 2w₁.
- Sprawdź ;; u(0)=2,\quad u(\tfrac12)=1+\tfrac32=\tfrac52,\quad u(1)=3 ;; Prosta u = 2 + x, czyli rozwiązanie dokładne.
`); })(typeof window !== 'undefined' ? window : globalThis);
