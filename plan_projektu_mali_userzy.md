# Plan projektu --- platforma do nauki programowania dla dzieci

> Dokument roboczy: założenia produktu, kierunek UX/UI, identyfikacja
> wizualna, stack technologiczny i plan realizacji MVP.\
> Nazwa projektu: **robocza --- do ustalenia**\
> Wersja: 1.0\
> Data: 28.12.2026

------------------------------------------------------------------------

## 1. Wizja produktu

Aplikacja ma wprowadzać młodsze dzieci w świat programowania poprzez
zabawę, eksperymentowanie i rozwiązywanie problemów. Na pierwszym etapie
nie uczymy pisania kodu tekstowego. Dziecko poznaje podstawowe zasady
myślenia programistycznego za pomocą kolorowych bloków/nodów, które
przeciąga, układa i łączy.

Najważniejsza zasada produktu:

**Dziecko nie ma uczyć się składni języka programowania --- ma
zrozumieć, jak działa program.**

Aplikacja powinna łączyć: - krótkie, zrozumiałe lekcje i wyzwania; -
wizualne układanie instrukcji z bloków; - natychmiastowy podgląd efektu
działania programu; - stopniowanie trudności; - pozytywne, nieoceniające
informacje zwrotne; - elementy grywalizacji, które wspierają naukę, a
nie odciągają od niej; - możliwość korzystania z interfejsu w kilku
językach.

## 2. Grupa docelowa

### Główna grupa

Dzieci w wieku około **6--10 lat**. To przedział roboczy --- podczas
testów z użytkownikami może zostać zawężony lub podzielony na poziomy.

### Użytkownicy dodatkowi

-   Rodzice i opiekunowie --- wybór ścieżki, kontrola postępów i
    ustawienia.
-   Nauczyciele lub edukatorzy --- potencjalnie w kolejnej fazie, np.
    grupy i zadania dla klasy.

### Założenia UX dla dzieci

-   Duże, łatwe do kliknięcia elementy i czytelna typografia.
-   Krótkie instrukcje, proste zdania i wspierające ilustracje.
-   Ograniczona liczba opcji widocznych jednocześnie.
-   Brak karania za błędy; błąd jest okazją do kolejnej próby.
-   Dźwięk i animacje jako opcjonalne wsparcie, z możliwością
    wyciszenia.
-   Brak reklam, przypadkowych zakupów i otwartych funkcji
    społecznościowych w MVP.
-   Interfejs powinien działać na laptopie, tablecie i telefonie. Edytor
    blokowy na małym ekranie wymaga osobnego, przemyślanego układu.

## 3. Cele edukacyjne

W pierwszej wersji dziecko powinno stopniowo poznawać:

1.  **Sekwencję** --- wykonuj polecenia po kolei.
2.  **Zdarzenia** --- zareaguj, gdy coś się wydarzy, np. po kliknięciu.
3.  **Warunki** --- jeśli wydarzy się X, wykonaj Y.
4.  **Pętle** --- powtarzaj czynność określoną liczbę razy lub do
    spełnienia warunku.
5.  **Debugowanie** --- znajdź, który element programu powoduje
    nieoczekiwany efekt.
6.  **Rozbijanie problemu na kroki** --- zaplanuj rozwiązanie przed
    uruchomieniem programu.

Zmienne i bardziej złożone struktury danych można wprowadzić później,
gdy testy pokażą, że grupa docelowa jest na to gotowa.

## 4. Zakres produktu

### 4.1. MVP --- pierwsza wersja

MVP powinno skupić się na jednym dobrze dopracowanym doświadczeniu:
dziecko układa bloki, uruchamia program i widzi rezultat.

Proponowane widoki:

- [x] **Ekran startowy** --- przyjazne wejście do aplikacji.
- [ ] **Wybór profilu** --- prosta obsługa profilu dziecka; bez zbędnych
    danych.
- [ ] **Panel dziecka** --- rozpoczęcie nauki, kontynuacja i widoczny
    postęp.
- [x] **Mapa nauki** --- krótkie etapy i wyzwania przedstawione jako
    ścieżka.
- [x] **Widok lekcji** --- krótka animowana instrukcja i przykład.
- [x] **Edytor blokowy** --- obszar roboczy, paleta bloków, połączenia i
    przycisk uruchomienia.
- [x] **Podgląd rezultatu** --- np. bohater porusza się po planszy zgodnie
    z ułożonym programem.
- [ ] **Podsumowanie zadania** --- informacja, co się udało, oraz
    delikatna podpowiedź.
- [ ] **Ustawienia** --- język, dźwięk, animacje i dostępność.
- [ ] **Panel rodzica** --- podstawowy podgląd postępów i ustawienia
    konta, jeśli logowanie będzie częścią MVP.

### 4.2. Przykładowe pierwsze zadanie

„Pomóż robotowi dotrzeć do gwiazdki".

Dziecko układa bloki: - Start - Idź do przodu - Skręć w prawo - Powtórz
3 razy - Koniec

Po kliknięciu „Uruchom" robot wykonuje instrukcje na planszy. Jeśli nie
dotrze do celu, aplikacja nie pokazuje surowego komunikatu o błędzie ---
wskazuje, że warto sprawdzić kolejność lub liczbę kroków.

### 4.3. Poza zakresem MVP

Na początku nie implementujemy: - edytora kodu tekstowego (JavaScript,
Python itp.); - tworzenia dowolnych, pełnoprawnych aplikacji webowych; -
rozbudowanego kreatora gier; - publicznego udostępniania projektów i
czatu; - systemu klas, szkół i nauczycieli; - rozbudowanego
marketplace'u lekcji; - zaawansowanej analityki i infrastruktury
rozproszonej.

W przyszłości można dodać tryby tworzenia prostych animacji, historyjek,
interaktywnych scen i gier 2D. To naturalny kolejny etap po opanowaniu
podstaw logiki.

------------------------------------------------------------------------

## 5. Kierunek wizualny --- paleta „Mali Userzy"

Wszystkie komponenty interfejsu powinny korzystać z jednego, spójnego
systemu wizualnego o nazwie **Mali Userzy**.

### 5.1. Charakter marki

-   Przyjazna, radosna i pełna energii.
-   Kolorowa, ale nie przeładowana.
-   Nowoczesna, bez infantylnego wyglądu.
-   Zaokrąglone kształty, miękkie cienie i czytelne kontrasty.
-   Ilustracje i postacie mają wspierać treść, nie konkurować z nią.
-   Interfejs powinien być atrakcyjny dla dziecka, ale jednocześnie
    wiarygodny dla rodzica.

### 5.2. Proponowana paleta

  -----------------------------------------------------------------------
  Rola              Kolor             HEX               Zastosowanie
  ----------------- ----------------- ----------------- -----------------
  Primary           Niebieski         `#3977F6`         Główne przyciski,
                                                        aktywne elementy

  Secondary         Fioletowy         `#805AD5`         Nauka,
                                                        wyróżnienia,
                                                        elementy
                                                        dodatkowe

  Accent            Żółty             `#FFD34E`         Gwiazdki,
                                                        nagrody, ważne
                                                        wskazówki

  Success           Zielony           `#35B779`         Sukces, poprawne
                                                        wykonanie

  Warm accent       Koralowy          `#FF806E`         Akcenty,
                                                        postacie,
                                                        elementy zabawy

  Background        Jasny błękit      `#F3F7FF`         Tło aplikacji

  Surface           Biały             `#FFFFFF`         Karty, panele,
                                                        obszary robocze

  Text              Granatowy         `#24324A`         Tekst podstawowy

  Muted text        Szaroniebieski    `#66758D`         Opisy i metadane

  Border            Jasny błękitny    `#DCE5F2`         Obramowania i
                    szary                               separatory
  -----------------------------------------------------------------------

Kolory semantyczne należy stosować konsekwentnie. Nie należy polegać
wyłącznie na kolorze przy przekazywaniu informacji --- sukces, błąd i
stan aktywny muszą mieć również ikonę, tekst lub inny czytelny sygnał.

### 5.3. Typografia

-   Krój podstawowy: **Nunito Sans** lub **Nunito** --- przyjazny,
    czytelny i dobrze pasujący do interfejsu dziecięcego.
-   Nagłówki: mocniejsze odmiany kroju, ale bez nadmiernego używania
    wersalików.
-   Tekst instrukcji: krótkie zdania, duży rozmiar i odpowiednia
    interlinia.
-   Minimalny rozmiar tekstu użytkowego powinien być komfortowy na
    tabletach i telefonach.

### 5.4. Kształty i komponenty

-   Karty: promień zaokrąglenia ok. 16--22 px.
-   Przyciski: duże, zaokrąglone, z wyraźnym stanem
    hover/focus/pressed/disabled.
-   Bloki programistyczne: różne kolory kategorii, ale stałe znaczenie
    kolorów.
-   Ikony: proste, czytelne, najlepiej z lekkim, przyjaznym charakterem.
-   Cienie: subtelne; unikać ciężkich, rozmytych efektów.
-   Animacje: krótkie i funkcjonalne; respektować ustawienie
    `prefers-reduced-motion`.

### 5.5. Kategorie bloków

Proponowany system kolorów bloków (do przetestowania pod kątem
kontrastu):

  Kategoria           Kolor przewodni   Przykładowe bloki
  ------------------- ----------------- -------------------------------
  Start / zdarzenia   Niebieski         Start, po kliknięciu
  Ruch                Zielony           Idź, skręć, skocz
  Sterowanie          Fioletowy         Jeśli, w przeciwnym razie
  Pętle               Pomarańczowy      Powtórz, powtarzaj aż
  Wygląd / dźwięk     Koralowy          Pokaż, powiedz, zagraj dźwięk

Kolor kategorii nie może być jedynym sposobem rozpoznania bloku. Każdy
blok powinien mieć tekst, ikonę i odpowiednią formę/gniazda połączeń.

## 6. Favicon i identyfikacja

### 6.1. Koncepcja favicon

Roboczy pomysł: **uśmiechnięty robot zbudowany z klocków**.

Elementy: - Główna forma: prosta, zaokrąglona głowa robota. - Oczy: dwa
duże, przyjazne punkty. - Antenka: mały żółty element przypominający
klocek. - Dodatkowy detal: subtelne połączenie/nawiązanie do nodów. -
Tło: niebieskie lub fioletowe, z jasnym symbolem na pierwszym planie. -
Styl: płaski, geometryczny, bez drobnych detali, które znikną w
rozmiarze 16×16 px.

Favicon powinien być rozpoznawalny również w bardzo małym rozmiarze. Nie
umieszczamy w nim nazwy aplikacji ani liter, dopóki nie zostanie
ustalona nazwa marki.

### 6.2. Docelowe pliki

-   `favicon.ico` --- kompatybilność z przeglądarkami.
-   `favicon.svg` --- skalowalna wersja wektorowa.
-   `icon-192.png` i `icon-512.png` --- ikony aplikacji/PWA, jeśli
    zostanie wdrożona.
-   `apple-touch-icon.png` --- ikona dla urządzeń Apple.

Ostateczne logo i favicon należy przygotować po wyborze nazwy produktu.
Powyższy opis jest briefem projektowym, a nie gotowym plikiem
graficznym.

------------------------------------------------------------------------

## 7. Stack technologiczny

Stack powinien być możliwie prosty, spójny i wygodny do rozwijania w
monorepo. Nie należy wdrażać wszystkich narzędzi infrastrukturalnych od
pierwszego dnia.

### 7.1. Monorepo i zarządzanie pakietami

  Technologia       Rola                                   Decyzja
  ----------------- -------------------------------------- ---------
  npm workspaces    Zarządzanie monorepo i zależnościami   Wybrane
  Node.js           Środowisko uruchomieniowe              Wybrane
  TypeScript        Typowanie w frontendzie i backendzie   Wybrane

Przykładowy układ:

``` text
project/
├── apps/
│   ├── frontend/
│   └── backend/
├── docker/
├── package.json
├── package-lock.json
├── .gitignore
├── .env.example
└── README.md
```

### 7.2. Frontend

  ----------------------------------------------------------------------------------
  Technologia                        Rola                    Decyzja
  ---------------------------------- ----------------------- -----------------------
  Next.js + React                    Aplikacja webowa,       Wybrane
                                     routing i renderowanie  

  TypeScript                         Typowanie               Wybrane

  React Flow (`@xyflow/react`)       Edytor wizualnych       Wybrane, ale
                                     bloków/nodów            zweryfikować UX dla
                                                             dzieci

  Tailwind CSS                       Stylowanie i            Wybrane
                                     responsywność           

  Redux Toolkit                      Globalny stan aplikacji Wybrane

  RTK Query                          Pobieranie, cache i     Wybrane
                                     synchronizacja danych   
                                     API                     

  React Hook Form                    Formularze              Dodać, gdy pojawią się
                                                             formularze

  Zod                                Walidacja danych i      Wybrane
                                     schematy                

  Framer Motion                      Animacje interfejsu     Opcjonalne, stosować
                                                             oszczędnie

  i18next + react-i18next            Wielojęzyczność         Wybrane

  i18next-browser-languagedetector   Wykrywanie              Opcjonalne; przydatne w
                                     preferowanego języka w  aplikacji webowej
                                     przeglądarce            

  Storybook                          Izolowany rozwój i      Dodać dla istotnych
                                     dokumentacja            komponentów UI
                                     komponentów             
  ----------------------------------------------------------------------------------

**Ważne:** RTK Query wystarczy do obsługi danych API --- nie dodajemy
React Query. React Flow jest biblioteką do wizualizacji i interakcji z
grafem; sama logika wykonywania programu, walidacja bloków i reguły
edukacyjne powinny być osobną warstwą domenową.

### 7.3. Backend

  -----------------------------------------------------------------------
  Technologia             Rola                    Decyzja
  ----------------------- ----------------------- -----------------------
  Node.js                 Środowisko serwerowe    Wybrane

  Express.js              REST API                Wybrane

  TypeScript              Typowanie               Wybrane

  Zod                     Walidacja danych        Wybrane
                          wejściowych             

  Prisma                  ORM i migracje          Wybrane

  SQLite                  Lokalna baza na start   Wybrane dla MVP

  PostgreSQL              Docelowa baza przy      Możliwa migracja
                          rozwoju                 

  JWT                     Uwierzytelnianie        Dopiero gdy będzie
                                                  potrzebne

  bcrypt/Argon2           Bezpieczne haszowanie   Dopiero przy własnym
                          haseł                   systemie haseł

  Helmet                  Nagłówki bezpieczeństwa Dodać przy konfiguracji
                                                  API

  CORS                    Kontrola dostępu między Skonfigurować dla
                          originami               środowisk
  -----------------------------------------------------------------------

Nie należy dodawać przykładowego, stałego sekretu JWT ani testowego
logowania na sztywno. Uwierzytelnianie powinno zostać zaprojektowane
przed wdrożeniem kont użytkowników.

### 7.4. Baza danych i pliki

-   **SQLite + Prisma** na lokalny prototyp i MVP, jeśli aplikacja nie
    wymaga jeszcze wielu równoczesnych zapisów ani skalowania.
-   Schemat bazy projektować tak, aby przejście na PostgreSQL było
    możliwie proste.
-   Nie dodawać Redis na starcie --- cache RTK Query i zwykła baza
    danych wystarczą dla pierwszej wersji.
-   Nie dodawać S3/Multer, dopóki użytkownicy nie będą faktycznie
    przesyłać plików.

### 7.5. Docker i uruchamianie lokalne

-   Docker --- powtarzalne środowisko developerskie.
-   Docker Compose --- uruchamianie frontendu i backendu jednym
    poleceniem, a w przyszłości również bazy danych.
-   Hot reload dla frontendu i backendu.
-   Jeden skrypt główny, np. `npm run dev`, uruchamiający oba procesy.

Docker nie powinien utrudniać codziennej pracy. Warto umożliwić zarówno
uruchamianie aplikacji w kontenerach, jak i lokalnie, jeśli okaże się to
wygodniejsze.

### 7.6. Testy i jakość kodu

Proponowany zestaw:

-   **Vitest** --- testy jednostkowe i integracyjne w TypeScript.
-   **React Testing Library** --- testy komponentów React.
-   **Playwright** --- testy end-to-end najważniejszych ścieżek
    użytkownika.
-   **Supertest** --- testowanie endpointów Express.
-   **Storybook** --- przegląd i testowanie komponentów w izolacji.
-   **Husky + lint-staged** --- kontrola przed commitem.
-   **ESLint** --- analiza statyczna kodu.
-   **Prettier** --- formatowanie kodu.
-   **GitHub Actions** --- CI: lint, typecheck, testy i build.

Można rozważyć Biome jako alternatywę dla części narzędzi
formatowania/lintowania. Na początek wybierz jeden spójny zestaw i
unikaj dublowania tych samych zadań przez kilka narzędzi.

### 7.7. Monitoring i analityka

Na początku: - logowanie błędów backendu; - Sentry po uruchomieniu
wersji testowej lub produkcyjnej; - podstawowe, anonimowe zdarzenia
produktowe dopiero po określeniu, jakie decyzje mają wspierać.

Google Analytics, Grafana i Prometheus nie są wymagane w pierwszym
etapie. W aplikacji dla dzieci trzeba szczególnie ostrożnie podejść do
analityki, zgód, minimalizacji danych i prywatności.

### 7.8. Hosting --- decyzja odłożona

Nie trzeba teraz wybierać finalnego dostawcy hostingu. Ważne, aby: -
frontend i backend miały jasno określone granice; - adres API był
konfigurowany przez zmienne środowiskowe; - aplikacja nie zakładała, że
frontend i backend muszą działać na tym samym serwerze; - Docker
umożliwiał późniejsze przeniesienie usług.

Możliwe kierunki w przyszłości: - frontend: Vercel lub inny hosting
obsługujący Next.js; - backend: Render, Railway, DigitalOcean lub inny
hosting kontenerów; - baza produkcyjna: zarządzany PostgreSQL.

Wybór należy podjąć, gdy będzie znany model wdrożenia, koszty, wymagania
dotyczące bazy i ruchu.

------------------------------------------------------------------------

## 8. Wielojęzyczność

Wielojęzyczność jest elementem produktu od początku, a nie dodatkiem na
sam koniec.

### Języki startowe

-   Polski (`pl`) --- język bazowy.
-   Angielski (`en`) --- pierwszy dodatkowy język.

Kolejne języki można dodać po przygotowaniu i przetestowaniu procesu
tłumaczeń.

### Zasady

-   Wszystkie teksty UI przechowywać w plikach tłumaczeń, nie wpisywać
    ich na stałe w komponentach.
-   Używać stabilnych kluczy, np. `lesson.startButton`.
-   Oddzielić język interfejsu od języka, w którym prowadzone jest
    konkretne ćwiczenie --- w przyszłości dziecko może mieć polski
    interfejs i angielskie polecenia.
-   Nie tłumaczyć nazw technicznych w sposób, który zmienia ich sens.
-   Sprawdzać długość tekstów i układ komponentów dla każdego języka.
-   Zapewnić możliwość ręcznej zmiany języka; automatyczne wykrywanie
    przeglądarki ma być tylko sugestią, a nie nieodwracalnym wyborem.

Przykładowa organizacja:

``` text
apps/frontend/
└── src/
    └── i18n/
        ├── config.ts
        └── locales/
            ├── pl/
            │   └── translation.json
            └── en/
                └── translation.json
```

------------------------------------------------------------------------

## 9. Bezpieczeństwo, prywatność i dostępność

Aplikacja jest przeznaczona dla dzieci, dlatego te zagadnienia są
wymaganiem produktowym od pierwszego dnia.

### Prywatność i bezpieczeństwo

-   Zbieramy tylko dane niezbędne do działania aplikacji.
-   Nie wymagamy od dziecka podawania pełnego imienia, nazwiska, adresu
    ani innych zbędnych danych.
-   Konto i ustawienia rodzica powinny być oddzielone od prostego
    profilu dziecka.
-   Brak publicznych profili, czatu i swobodnego kontaktu między
    użytkownikami w MVP.
-   Sekrety i dane dostępowe przechowujemy w zmiennych środowiskowych;
    do repozytorium trafia wyłącznie `.env.example`.
-   Przed udostępnieniem aplikacji należy przeanalizować wymagania
    prawne dotyczące usług dla dzieci, w tym RODO i zasady zgód
    rodzicielskich.

### WCAG i dostępność

- [ ] Projektować z myślą o WCAG 2.2 AA.
- [x] Weryfikować kontrast tekstów i elementów interaktywnych.
- [x] Obsługiwać klawiaturę i widoczny focus.
- [x] Nie przekazywać informacji wyłącznie kolorem.
- [x] Zapewnić odpowiednie rozmiary celów dotykowych.
- [ ] Respektować `prefers-reduced-motion`.
- [ ] Testować czytelność, skalowanie tekstu i układ na małych ekranach.
- [x] Edytor blokowy musi mieć alternatywne, dostępne metody obsługi tam,
    gdzie to możliwe.

------------------------------------------------------------------------

## 10. Responsywność

Aplikacja ma działać na: - komputerach i laptopach; - tabletach; -
telefonach.

Priorytetem projektowym powinien być tablet i laptop, ponieważ edytor
blokowy potrzebuje miejsca. Na telefonie należy rozważyć uproszczony
układ: paleta bloków jako wysuwany panel, większy obszar podglądu i
łatwe dodawanie bloków bez precyzyjnego przeciągania.

Nie zakładać, że desktopowy układ React Flow automatycznie będzie
wygodny na telefonie. Responsywność edytora wymaga osobnych testów i być
może innego modelu interakcji.

------------------------------------------------------------------------

## 11. Architektura funkcjonalna edytora blokowego

React Flow odpowiada za warstwę wizualną. Logika programu powinna być
niezależna od komponentów React.

Proponowany podział:

1.  **Block definitions** --- definicje typów bloków, wejść, wyjść i
    parametrów.
2.  **Workspace / graph** --- stan grafu i połączeń.
3.  **Validation** --- sprawdzanie, czy połączenia i konfiguracja bloków
    są poprawne.
4.  **Interpreter** --- wykonanie programu na podstawie grafu/bloków.
5.  **Runtime / preview** --- prezentacja efektu działania programu.
6.  **Progress** --- zapis ukończenia zadania i postępów.
7.  **Hints** --- podpowiedzi zależne od błędów i prób dziecka.

Warto od początku oddzielić definicje bloków i interpreter od React
Flow. Dzięki temu w przyszłości można zmienić sposób prezentacji
programu bez przepisywania całej logiki.

------------------------------------------------------------------------

## 12. Proponowany plan realizacji

> Status: `[x]` oznacza zadanie wdrożone i sprawdzone, `[ ]` oznacza zadanie
> do realizacji. Elementy częściowo wdrożone są opisane w kolejnych etapach.

### Etap 1 --- fundament projektu

- [x] Utworzenie monorepo npm workspaces.
- [x] Konfiguracja Next.js + TypeScript.
- [x] Konfiguracja Express + TypeScript.
- [x] Skrypty uruchamiające frontend i backend jednym poleceniem.
- [x] Docker Compose dla środowiska developerskiego.
- [x] Zmienne środowiskowe i `.env.example`.
- [x] ESLint, Biome, Husky i lint-staged.
- [x] Podstawowy przepływ CI w GitHub Actions.
- [x] Podstawowe testy jednostkowe i E2E.

**Rezultat:** stabilny szkielet projektu.

### Etap 2 --- design system „Mali Userzy"

- [x] Kolory, typografia, odstępy i promienie zaokrągleń.
- [x] Przyciski, karty i podstawowa nawigacja.
- [x] Pola formularzy i modale.
- [x] Stany hover, focus, active i disabled.
- [x] Stan loading.
- [x] Podstawowe komponenty responsywne.
- [x] Storybook dla najważniejszych komponentów.
- [x] Favicon robota Mali Userzy.
- [ ] Ostateczne logo po wyborze nazwy produktu.

**Rezultat:** spójny zestaw komponentów do budowy ekranów.

### Etap 3 --- podstawowe widoki

- [x] Ekran startowy.
- [x] Panel dziecka i wybór profilu.
- [x] Mapa nauki.
- [x] Widok lekcji.
- [x] Podsumowanie zadania.
- [x] Ustawienia języka i dostępności.

**Rezultat:** klikalny prototyp aplikacji bez rozbudowanej logiki.

### Etap 4 --- pierwszy edytor

- [x] Integracja React Flow.
- [x] Definicje kilku podstawowych bloków.
- [x] Dodawanie i łączenie bloków.
- [x] Dodawanie bloków przez przeciąganie i kliknięcie.
- [x] Walidacja prostych programów.
- [x] Interpreter sekwencji i ruchu.
- [x] Podgląd działania programu.
- [x] Cofanie i przywracanie zmian edytora.
- [ ] Pierwsze kompletne zadania edukacyjne z wynikami i podpowiedziami.

**Rezultat:** działające doświadczenie „ułóż program i zobacz, co się
stanie".

### Etap 5 --- postępy i backend

- [x] Modele danych w Prisma.
- [x] Zapis postępów i ukończonych zadań.
- [x] API dla lekcji i postępów.
- [x] Integracja Redux Toolkit i podstawowego RTK Query.
- [x] Pełna obsługa błędów i walidacja danych API.

**Rezultat:** postęp dziecka jest zapisywany i odtwarzany.

### Etap 6 --- języki i testy

- [x] Polski i angielski w i18next.
- [x] Przełączanie języka.
- [x] Testy tłumaczeń i dopasowania kluczy pl/en.
- [x] Testy jednostkowe Vitest i RTL.
- [x] Testy E2E Playwright.
- [x] Podstawowe testy dostępności WCAG przez axe-core.
- [x] Testy responsywności na telefonie i tablecie.

**Rezultat:** MVP gotowe do testów z użytkownikami.

### Etap 7 --- testy z dziećmi i rodzicami

- [ ] Obserwacja, czy dzieci rozumieją instrukcje bez pomocy dorosłego.
- [ ] Sprawdzenie, czy potrafią samodzielnie ułożyć i uruchomić program.
- [ ] Pomiar, w których miejscach się zatrzymują.
- [ ] Rozmowy z rodzicami o bezpieczeństwie, wartości edukacyjnej i
    użyteczności.
- [ ] Poprawki UX przed dodawaniem kolejnych funkcji.

**Rezultat:** decyzje produktowe oparte na rzeczywistym użyciu, a nie
wyłącznie założeniach.

------------------------------------------------------------------------

## 13. Kryteria sukcesu MVP

MVP nie powinno być oceniane liczbą funkcji. Ważniejsze jest, czy
dziecko potrafi samodzielnie wykonać podstawowe zadanie i rozumie,
dlaczego jego program działa lub nie działa.

Proponowane kryteria:

- [ ] Dziecko rozumie cel pierwszego zadania po krótkiej instrukcji.
- [x] Potrafi dodać i połączyć podstawowe bloki.
- [x] Widzi związek między ułożonymi blokami a zachowaniem postaci.
- [ ] Potrafi poprawić prosty błąd po otrzymaniu wskazówki.
- [ ] Interfejs działa wygodnie na docelowych urządzeniach.
- [ ] Rodzic rozumie, czego dziecko się uczy i jakie dane są zapisywane.
- [x] Najważniejsze ścieżki są pokryte testami automatycznymi.

------------------------------------------------------------------------

## 14. Decyzje do podjęcia później

Nie blokują rozpoczęcia prac:

-   Ostateczna nazwa produktu i domena.
-   Finalny hosting frontendu i backendu.
-   Wybór PostgreSQL i migracja z SQLite.
-   System kont rodziców i dzieci oraz szczegóły logowania.
-   Płatności i model biznesowy.
-   Panel nauczyciela.
-   Rozbudowany system treści i autorowania lekcji.
-   PWA lub osobna aplikacja mobilna.
-   Dodatkowe języki.
-   Rozbudowana analityka.

------------------------------------------------------------------------

## 15. Podsumowanie decyzji

  Obszar            Kierunek
  ----------------- ------------------------------------------------------
  Produkt           Wizualna nauka podstaw programowania dla dzieci
  Grupa docelowa    Około 6--10 lat
  Metoda nauki      Bloki/nody, wyzwania i natychmiastowy podgląd
  Kod tekstowy      Poza zakresem MVP
  Frontend          Next.js, React, TypeScript
  Edytor            React Flow (`@xyflow/react`)
  Stylowanie        Tailwind CSS, design system „Mali Userzy"
  Stan i API        Redux Toolkit + RTK Query
  Formularze        React Hook Form + Zod, gdy będą potrzebne
  Animacje          Framer Motion, oszczędnie
  Backend           Node.js, Express, TypeScript
  Baza              SQLite + Prisma na start
  Wielojęzyczność   i18next + react-i18next
  Monorepo          npm workspaces
  Środowisko        Docker + Docker Compose
  Testy             Vitest, React Testing Library, Playwright, Supertest
  Jakość            ESLint, Prettier, Husky, lint-staged
  Dokumentacja UI   Storybook
  CI                GitHub Actions
  Hosting           Do decyzji na późniejszym etapie

**Najważniejszy kierunek:** zbudować małe, dopracowane środowisko, w
którym dziecko może samodzielnie ułożyć instrukcje z bloków, uruchomić
je i zrozumieć rezultat. Dopiero gdy ten mechanizm będzie działał i
zostanie przetestowany z dziećmi, warto rozwijać kreator gier, animacji
i bardziej zaawansowanych projektów.
