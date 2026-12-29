# Addressbar CV

Strona CV z sekcją projektów, po polsku i angielsku. Każda sekcja ma swój kolor i adres, który zmienia się przy przewijaniu. Vue, Vite i TypeScript, bez backendu: wynikiem są zwykłe pliki HTML.

## Uruchomienie na komputerze

Potrzebny jest tylko Docker.

```sh
git clone https://github.com/maciejlubos/addressbar-cv.git
cd addressbar-cv
docker compose up
```

Strona działa pod <http://localhost:5173/>, a wersja angielska pod <http://localhost:5173/en/>. Zmiany w plikach widać od razu.

## Własna treść

Wszystko ustawia się w `src/cv.ts`: domenę, sekcje, kolory, kontakty i projekty. Przy pierwszym uruchomieniu plik powstaje z `src/cv.example.ts`. Co można wpisać, opisuje `src/typy.ts`.

- Każdy tekst ma wersję `pl` i `en`. Bez jednej z nich strona się nie zbuduje.
- Zdjęcia wrzuć do `public/img/` i podawaj jako `/img/nazwa.jpg`. Najpierw usuń z nich metadane, bo mogą zawierać miejsce zrobienia.
- `src/cv.ts` i własne zdjęcia nie trafiają do gita, więc rób ich kopię.

Napisy przycisków są w `src/teksty.ts`, a wygląd w `src/style.css`.

## Licencja

[MIT](LICENSE)
