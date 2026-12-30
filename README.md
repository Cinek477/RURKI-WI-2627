# Rurki · Pracownia równań

Polskojęzyczna platforma do samodzielnej nauki równań różniczkowych i różnicowych. Działa offline, bez konta, serwera ani instalacji bibliotek.

## Kurs przyspieszony

**[Otwórz kurs](https://cinek477.github.io/RURKI-WI-2627/kurs.html)** albo lokalnie plik `dist/kurs.html`.

19 schematów i 173 zadania, każde rozpisane krok po kroku, ze sprawdzaniem wpisanego wyniku. Do tego 6 dawnych kolokwiów z zegarem. Treść: `dist/kurs-data.js` i `dist/kurs-kroki-*.js`. Testy: `tests/kurs.test.cjs` i `tests/kroki.test.cjs`.

## Uruchomienie

Pobierz repozytorium (**Code → Download ZIP**), rozpakuj cały katalog i otwórz **dist/index.html** w aktualnej przeglądarce. Można też sklonować projekt:

    git clone https://github.com/Cinek477/RURKI-WI-2627.git

Jeśli wolisz stały adres lokalny, uruchom w katalogu projektu `python -m http.server 8000 --directory dist --bind 127.0.0.1` i otwórz http://127.0.0.1:8000. Nie jest to wymagane do nauki.

## Jak pracować z kartką obok

1. **Atlas metod:** 15 schematów. Sprawdź cechę rozpoznawczą i pierwszy ruch. Każda metoda ma przykład rozwiązany z komentarzem, zadanie prowadzone i niezależne zadanie na próbę. Wskazówki i klucz odsłaniasz osobno. Po próbie zaznacz „Rozwiązane samodzielnie” lub „Do powtórki”.
2. **Rozpoznawanie:** 6 par podobnych zapisów bez nazwy działu. Wskaż cechę i pierwszy ruch dla każdego równania, zanim zobaczysz wyjaśnienie.
3. **Arkusze:** dwa autorskie zestawy po 5 zadań otwartych. Rozwiąż je na papierze, opcjonalnie ze stoperem. Po zakończeniu porównaj swoją pracę z kluczem etapowym. Zaznaczone braki tworzą sesję powtórkową. Aplikacja nie ocenia automatycznie odręcznych obliczeń.
4. **Eksperymenty w lekcjach:** wybierz węzeł siatki MRS, żeby odnaleźć wiersz macierzy, albo zmień wysokość skoku funkcji, żeby zobaczyć, jak zmienia się współczynnik przy delcie.
5. **Materiały:** mapa 20 źródłowych PDF-ów i odsyłacze do metod. Zobacz też [analizę zakresu](docs/zakres.md). Pliki źródłowe nie są dołączone do repozytorium.

Postęp, notatki z arkuszy i samoocena zapisują się w pamięci lokalnej przeglądarki, bez synchronizacji z GitHubem. Zmiana przeglądarki, adresu lub lokalizacji plików może utworzyć oddzielny zapis. W trybie prywatnym lub przy zablokowanej pamięci zapis może nie przetrwać zamknięcia okna.

## Technicznie

Zwykły HTML, CSS i JavaScript. Źródła LaTeX, biblioteka KaTeX 0.16.22 (MIT), jej arkusz stylów i fonty są częścią repozytorium. Renderowanie HTML/MathML nie wymaga internetu. Brak instalacji i etapu budowania.

Dane lekcji: `dist/lessons.js`, `dist/worked.js`, `dist/schemes.js`. Testy: `node --test` (Node.js 20+).
