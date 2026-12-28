// Cała treść strony. Poza stanowiskiem i PHP WSZYSTKO JEST ZMYŚLONE (dane z makiety).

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

export type Projekt = {
  id: string // początek adresu: id.mlubos.pl
  url: string
  nazwa: Tekst
  opis: Tekst
  stan: Tekst
  kolor: string
  tech: string[]
  zdjecia?: Zdjecie[]
}

export type Cv = {
  imie: string
  rola: Tekst
  miasto: Tekst
  opis: Tekst
  szukam: Tekst
  portret?: string // np. '/img/ja.jpg'
  mail: string
  linki: { nazwa: string; url: string }[]
  praca: Wpis[]
  umiejetnosci: { grupa: Tekst; pozycje: (string | Tekst)[] }[]
  edukacja: Wpis[]
  kursy: Wpis[]
  projekty: Projekt[] // pusta lista chowa całą sekcję
}

export const cv: Cv = {
  imie: 'Imię Nazwisko',
  rola: { pl: 'Programista backendu', en: 'Backend developer' },
  miasto: { pl: 'Miasto, Polska', en: 'City, Poland' },
  opis: {
    pl: 'Tworzę aplikacje webowe w PHP: od modelu danych, przez API, po wdrożenie. Po godzinach bawię się frontendem.',
    en: 'I build web applications in PHP: from the data model through the API to deployment. After hours I play with frontend.',
  },
  szukam: {
    pl: 'Tu jedno zdanie o tym, jakiej pracy szukam: etat czy B2B, zdalnie czy na miejscu, od kiedy.',
    en: 'One sentence about the job I am looking for: employment or B2B, remote or on site, and from when.',
  },
  mail: 'adres@example.com',
  linki: [
    { nazwa: 'GitHub', url: '#' },
    { nazwa: 'LinkedIn', url: '#' },
  ],

  praca: [
    {
      firma: 'Firma Alfa',
      rola: { pl: 'Programista PHP', en: 'PHP developer' },
      od: '2023-03',
      do: null,
      opis: {
        pl: 'Rozwój sklepu internetowego i jego integracji z systemami zewnętrznymi.',
        en: 'Development of an online shop and its integrations with external systems.',
      },
      punkty: [
        {
          pl: 'Przykładowe osiągnięcie: co było problemem i co się zmieniło po wdrożeniu.',
          en: 'Sample achievement: what the problem was and what changed after the release.',
        },
        {
          pl: 'Drugi punkt, najlepiej z konkretną liczbą lub skutkiem dla użytkowników.',
          en: 'Second point, ideally with a concrete number or an effect on users.',
        },
        {
          pl: 'Trzeci punkt o współpracy z zespołem albo przeglądach kodu.',
          en: 'Third point about teamwork or code reviews.',
        },
      ],
      tech: ['PHP', 'Symfony', 'MySQL', 'Redis'],
      zdjecia: [
        {
          src: '/img/panel.svg',
          alt: { pl: 'Przykładowy zrzut: panel z listą zamówień', en: 'Sample screenshot: panel with a list of orders' },
          podpis: { pl: 'Przykładowy zrzut: panel zamówień', en: 'Sample screenshot: orders panel' },
        },
      ],
    },
    {
      firma: 'Firma Beta',
      rola: { pl: 'Młodszy programista PHP', en: 'Junior PHP developer' },
      od: '2020-06',
      do: '2023-02',
      opis: {
        pl: 'Panele administracyjne i API dla aplikacji klientów.',
        en: 'Admin panels and APIs for client applications.',
      },
      punkty: [
        { pl: 'Przykładowe osiągnięcie opisane jednym zdaniem.', en: 'Sample achievement described in one sentence.' },
        {
          pl: 'Drugi punkt o migracji, testach albo przyspieszeniu zapytań.',
          en: 'Second point about a migration, tests or faster queries.',
        },
      ],
      tech: ['PHP', 'Laravel', 'MySQL', 'Docker'],
    },
    {
      firma: 'Firma Gamma',
      rola: { pl: 'Stażysta, webdeveloper', en: 'Web developer intern' },
      od: '2019-07',
      do: '2020-05',
      opis: {
        pl: 'Strony firmowe i drobne poprawki w istniejących serwisach.',
        en: 'Company websites and small fixes in existing services.',
      },
      punkty: [{ pl: 'Jeden punkt o tym, czego nauczył ten staż.', en: 'One point about what the internship taught.' }],
      tech: ['PHP', 'JavaScript', 'CSS'],
      zdjecia: [
        {
          src: '/img/strona.svg',
          alt: { pl: 'Przykładowy zrzut: strona firmowa', en: 'Sample screenshot: company website' },
          podpis: { pl: 'Przed zmianą', en: 'Before' },
        },
        {
          src: '/img/karty.svg',
          alt: { pl: 'Przykładowy zrzut: strona z kartami', en: 'Sample screenshot: page with cards' },
          podpis: { pl: 'Po zmianie', en: 'After' },
        },
      ],
    },
  ],

  umiejetnosci: [
    { grupa: { pl: 'Backend', en: 'Backend' }, pozycje: ['PHP', 'Symfony', 'Laravel', 'REST API', 'PHPUnit'] },
    { grupa: { pl: 'Bazy danych', en: 'Databases' }, pozycje: ['MySQL', 'PostgreSQL', 'Redis'] },
    { grupa: { pl: 'Narzędzia', en: 'Tools' }, pozycje: ['Git', 'Docker', 'Linux', 'Composer'] },
    { grupa: { pl: 'Frontend, po godzinach', en: 'Frontend, after hours' }, pozycje: ['JavaScript', 'Vue', 'CSS'] },
    {
      grupa: { pl: 'Języki obce', en: 'Languages' },
      pozycje: [
        { pl: 'polski, ojczysty', en: 'Polish, native' },
        { pl: 'angielski, B2', en: 'English, B2' },
      ],
    },
  ],

  edukacja: [
    {
      firma: 'Uczelnia Przykładowa',
      rola: { pl: 'Informatyka, studia inżynierskie', en: 'Computer science, BEng' },
      od: '2016-10',
      do: '2020-02',
      opis: { pl: 'Temat pracy dyplomowej albo specjalizacja.', en: 'Thesis topic or specialisation.' },
    },
  ],
  kursy: [
    { rola: { pl: 'Certyfikat przykładowy', en: 'Sample certificate' }, firma: 'Organizator', od: '2024-05' },
    { rola: { pl: 'Kurs przykładowy', en: 'Sample course' }, firma: 'Platforma', od: '2022-01' },
  ],

  projekty: [
    {
      id: 'projekt',
      url: '#',
      nazwa: { pl: 'Pierwszy projekt', en: 'First project' },
      stan: { pl: 'działa', en: 'live' },
      kolor: '#8ecbff',
      tech: ['PHP', 'MySQL', 'Vue'],
      opis: {
        pl: 'Dwa zdania o tym, co robi ta aplikacja i dla kogo powstała. Drugie może mówić, co było w niej najciekawsze do zbudowania.',
        en: 'Two sentences about what the application does and who it is for. The second can say what was most interesting to build.',
      },
      zdjecia: [
        {
          src: '/img/karty.svg',
          alt: { pl: 'Przykładowy zrzut: ekran główny projektu', en: 'Sample screenshot: project home screen' },
          podpis: { pl: 'Ekran główny', en: 'Home screen' },
        },
        {
          src: '/img/panel.svg',
          alt: { pl: 'Przykładowy zrzut: lista w projekcie', en: 'Sample screenshot: list in the project' },
          podpis: { pl: 'Lista', en: 'List' },
        },
      ],
    },
    {
      id: 'drugi',
      url: '#',
      nazwa: { pl: 'Drugi projekt', en: 'Second project' },
      stan: { pl: 'w budowie', en: 'in progress' },
      kolor: '#ffd23f',
      tech: ['PHP', 'PostgreSQL'],
      opis: {
        pl: 'Zapowiedź tego, nad czym teraz pracuję, w jednym lub dwóch zdaniach.',
        en: 'A preview of what I am working on now, in one or two sentences.',
      },
      zdjecia: [
        {
          src: '/img/strona.svg',
          alt: { pl: 'Przykładowy zrzut: wersja robocza projektu', en: 'Sample screenshot: draft of the project' },
          podpis: { pl: 'Wersja robocza', en: 'Draft' },
        },
      ],
    },
  ],
}
