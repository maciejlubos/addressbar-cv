// Kształt danych z cv.ts. Edytor podpowiada z niego, co można wpisać.

export type Tekst = { pl: string; en: string } // brak tłumaczenia to błąd przy budowaniu
export type Zdjecie = { src: string; alt: Tekst; podpis?: Tekst }

export type Wpis = {
  rola: Tekst
  firma: string
  od: string // 'RRRR-MM'
  do?: string | null // null: do dziś, brak: pokazuje się tylko `od`
  opis?: Tekst
  punkty?: Tekst[]
  tech?: string[]
  zdjecia?: Zdjecie[] // jedno zajmuje całą szerokość, kilka układa się obok siebie
}

type Naglowek = {
  adres: Tekst // widać go po ukośniku: małe litery i myślniki, bez spacji i polskich znaków, bez powtórzeń
  nazwa: Tekst // w menu i nad sekcją
}

// Sekcja może mieć dowolne z tych pól naraz, pokazują się w tej kolejności.
export type Sekcja = Naglowek & {
  kolor: string // tło lewego panelu
  tekst?: Tekst
  lista?: { grupa: Tekst; pozycje: (string | Tekst)[] }[]
  wpisy?: Wpis[]
  kontakty?: true // pokazuje listę `kontakty`
}

export type Projekt = {
  id: string // początek adresu: id.domena
  url?: string // brak: zamiast przycisku „Otwórz” jest napis „W trakcie prac”
  kod?: string // adres repozytorium, np. na GitHubie
  nazwa: Tekst
  opis: Tekst
  stan?: Tekst
  kolor: string // tło sekcji, gdy projekt jest wybrany
  tech?: string[]
  zdjecia?: Zdjecie[]
}

export type Cv = {
  domena: string
  // zawsze pierwsza sekcja, pod samą domeną
  wstep: Naglowek & {
    kolor: string
    imie: string
    rola: Tekst
    miasto?: Tekst
    opis: Tekst
    szukam?: Tekst
    portret?: string // np. '/img/ja.jpg'
  }
  kontakty: { nazwa: string; url: string }[] // pierwszy jest w sekcji największy
  sekcje: Sekcja[]
  projekty: Naglowek & { lista: Projekt[] } // pusta lista chowa całą sekcję
}
