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

## Serwer

Potrzebne są Git, Docker z Compose i serwer plików, np. Caddy.

**Pierwszy raz:** sklonuj repo na serwerze i wgraj do niego swoje `src/cv.ts` oraz `public/img/`, np. z komputera:

```sh
scp src/cv.ts user@serwer:/sciezka/addressbar-cv/src/
scp -r public/img user@serwer:/sciezka/addressbar-cv/public/
```

**Wdrożenie**, także po każdej zmianie kodu, `cv.ts` lub zdjęć, w folderze repo na serwerze:

```sh
sh deploy.sh
```

Skrypt pobiera nowy kod, buduje stronę i wkłada ją do folderu `strona/`. Gdy budowanie się nie uda, zostaje poprzednia wersja.

**Caddy:** wpisz swoją domenę i ścieżkę:

```caddyfile
example.com {
	root * /sciezka/addressbar-cv/strona
	encode
	redir /en /en/

	# /doswiadczenie prowadzi do sekcji /#doswiadczenie
	@sekcja {
		not file {path} {path}/index.html
		path_regexp s ^/(en/)?([a-z0-9-]+)/?$
	}
	redir @sekcja /{re.s.1}#{re.s.2}

	file_server
}
```

## Automatyczne wdrożenie

Po każdym pushu do `main` GitHub Actions może sam uruchomić `deploy.sh` na serwerze. Bez sekretów z tabeli ten krok jest pomijany. Ustaw to, gdy ręczne `sh deploy.sh` już działa.

Po zmianie samego `cv.ts` lub zdjęć na serwerze uruchom wdrożenie przyciskiem: Actions → Wdrożenie → Run workflow.

## Licencja

[MIT](LICENSE)
