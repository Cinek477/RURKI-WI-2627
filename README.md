# Rurki · Pracownia równań

Polskojęzyczna platforma do samodzielnej nauki równań różniczkowych i różnicowych. Działa offline, bez konta, serwera ani instalacji bibliotek.

## Uruchomienie

Pobierz repozytorium (**Code → Download ZIP**), rozpakuj cały katalog i otwórz **dist/index.html** w aktualnej przeglądarce. Można też sklonować projekt:

    git clone https://github.com/Cinek477/rurki-pracownia.git

Jeśli wolisz stały adres lokalny, uruchom w katalogu projektu `python -m http.server 8000 --directory dist --bind 127.0.0.1` i otwórz http://127.0.0.1:8000. Nie jest to wymagane do nauki.

## Jak pracować

1. Zacznij od pulpitu albo znajdź temat po nazwie w **Lekcjach**. Każda z 15 lekcji zawiera regułę, przykład z rozwijanym rozwiązaniem i dwa pytania z uzasadnieniami.
2. Spróbuj rozwiązać przykład na kartce przed odsłonięciem kroków. Po dwóch poprawnych odpowiedziach wybierz **Ukończ lekcję**.
3. W zakładce **Kolokwium** rozwiąż sześć pytań z różnych lekcji bez podpowiedzi. Po zakończeniu zobaczysz poprawne odpowiedzi, wyjaśnienia i odsyłacze do powtórki. Jest to trening wyboru, nie kopia historycznego arkusza.
4. Zakładka **Materiały** łączy nazwy 20 źródłowych PDF-ów z lekcjami. [Mapa zakresu](docs/zakres.md) wyjaśnia dobór tematów. Źródłowe PDF-y nie są dołączone do repozytorium.

Postęp jest zapisywany w pamięci lokalnej przeglądarki, bez synchronizacji z GitHubem. Zmiana przeglądarki, adresu lub lokalizacji plików może utworzyć osobny zapis. W trybie prywatnym lub przy zablokowanej pamięci zapis może nie przetrwać zamknięcia okna.

## Rozwój

Zwykły HTML, CSS i JavaScript. Dane kursu: `dist/lessons.js`; routing i pulpit: `dist/app.js`; ćwiczenia, trening i mapa źródeł: `dist/learn.js`. Nie ma procesu budowania, zewnętrznych fontów ani analityki.

Testy: `node --test` (Node.js 20+).
