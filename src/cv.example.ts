// Przykład ze zmyślonymi danymi. Skopiuj go do cv.ts i tam wpisz swoje; cv.ts nie trafia do gita.
// Co można wpisać, opisuje typy.ts.

import type { Cv } from './typy'

export const cv: Cv = {
  domena: 'example.com',

  wstep: {
    adres: { pl: 'o-mnie', en: 'about' },
    nazwa: { pl: 'O mnie', en: 'About' },
    kolor: '#ffd23f',
    imie: 'Imię Nazwisko',
    rola: { pl: 'Programista backendu', en: 'Backend developer' },
    miasto: { pl: 'Miasto, Polska', en: 'City, Poland' },
    opis: {
      pl: 'Tworzę aplikacje webowe w PHP: od modelu danych, przez API, po wdrożenie. Po godzinach bawię się frontendem.',
      en: 'I build web applications in PHP, from the data model and the API to deployment. Outside work I tinker with frontend.',
    },
    szukam: {
      pl: 'Tu jedno zdanie o tym, jakiej pracy szukam: etat czy B2B, zdalnie czy na miejscu, od kiedy.',
      en: 'One sentence on the job I am looking for: permanent or B2B, remote or on site, and when I can start.',
    },
  },

  // e-mail: 'mailto:...', telefon: 'tel:+48...', strona: 'https://...'
  kontakty: [
    { nazwa: 'adres@example.com', url: 'mailto:adres@example.com' },
    { nazwa: 'GitHub', url: '#' },
    { nazwa: 'LinkedIn', url: '#' },
  ],

  // kolejność tutaj to kolejność na stronie i w menu
  sekcje: [
    {
      adres: { pl: 'doswiadczenie', en: 'experience' },
      nazwa: { pl: 'Doświadczenie', en: 'Experience' },
      kolor: '#ff8f6b',
      wpisy: [
        {
          firma: 'Firma Alfa',
          rola: { pl: 'Programista PHP', en: 'PHP developer' },
          od: '2023-03',
          do: null,
          opis: {
            pl: 'Rozwój sklepu internetowego i jego integracji z systemami zewnętrznymi.',
            en: 'Building an online shop and its integrations with third-party systems.',
          },
          punkty: [
            {
              pl: 'Przykładowe osiągnięcie: co było problemem i co się zmieniło po wdrożeniu.',
              en: 'Sample achievement: what the problem was and what changed once the fix was live.',
            },
            {
              pl: 'Drugi punkt, najlepiej z konkretną liczbą lub skutkiem dla użytkowników.',
              en: 'Second point, ideally with a specific number or the effect on users.',
            },
            {
              pl: 'Trzeci punkt o współpracy z zespołem albo przeglądach kodu.',
              en: 'Third point on teamwork or code reviews.',
            },
          ],
          tech: ['PHP', 'Symfony', 'MySQL', 'Redis'],
          zdjecia: [
            {
              src: '/img/przyklad/panel.svg',
              alt: { pl: 'Przykładowy zrzut: panel z listą zamówień', en: 'Sample screenshot: dashboard with a list of orders' },
              podpis: { pl: 'Przykładowy zrzut: panel zamówień', en: 'Sample screenshot: order dashboard' },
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
              en: 'Second point on a migration, testing or faster queries.',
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
            en: 'Company websites and small fixes to existing sites.',
          },
          punkty: [{ pl: 'Jeden punkt o tym, czego nauczył ten staż.', en: 'One point on what I learned during the internship.' }],
          tech: ['PHP', 'JavaScript', 'CSS'],
          zdjecia: [
            {
              src: '/img/przyklad/strona.svg',
              alt: { pl: 'Przykładowy zrzut: strona firmowa', en: 'Sample screenshot: company website' },
              podpis: { pl: 'Przed zmianą', en: 'Before' },
            },
            {
              src: '/img/przyklad/karty.svg',
              alt: { pl: 'Przykładowy zrzut: strona z kartami', en: 'Sample screenshot: page with cards' },
              podpis: { pl: 'Po zmianie', en: 'After' },
            },
          ],
        },
      ],
    },
    {
      adres: { pl: 'umiejetnosci', en: 'skills' },
      nazwa: { pl: 'Umiejętności', en: 'Skills' },
      kolor: '#9be08a',
      lista: [
        { grupa: { pl: 'Backend', en: 'Backend' }, pozycje: ['PHP', 'Symfony', 'Laravel', 'REST API', 'PHPUnit'] },
        { grupa: { pl: 'Bazy danych', en: 'Databases' }, pozycje: ['MySQL', 'PostgreSQL', 'Redis'] },
        { grupa: { pl: 'Narzędzia', en: 'Tools' }, pozycje: ['Git', 'Docker', 'Linux', 'Composer'] },
        { grupa: { pl: 'Frontend, po godzinach', en: 'Frontend, in my spare time' }, pozycje: ['JavaScript', 'Vue', 'CSS'] },
        {
          grupa: { pl: 'Języki obce', en: 'Languages' },
          pozycje: [
            { pl: 'polski, ojczysty', en: 'Polish (native)' },
            { pl: 'angielski, B2', en: 'English (B2)' },
          ],
        },
      ],
    },
    {
      adres: { pl: 'wyksztalcenie', en: 'education' },
      nazwa: { pl: 'Wykształcenie i kursy', en: 'Education and courses' },
      kolor: '#d5b5ff',
      wpisy: [
        {
          firma: 'Uczelnia Przykładowa',
          rola: { pl: 'Informatyka, studia inżynierskie', en: 'BEng in Computer Science' },
          od: '2016-10',
          do: '2020-02',
          opis: { pl: 'Temat pracy dyplomowej albo specjalizacja.', en: 'Thesis topic or specialisation.' },
        },
        { rola: { pl: 'Certyfikat przykładowy', en: 'Sample certificate' }, firma: 'Organizator', od: '2024-05' },
        { rola: { pl: 'Kurs przykładowy', en: 'Sample course' }, firma: 'Platforma', od: '2022-01' },
      ],
    },
    {
      adres: { pl: 'kontakt', en: 'contact' },
      nazwa: { pl: 'Kontakt', en: 'Contact' },
      kolor: '#ffb3cf',
      kontakty: true,
    },
  ],

  projekty: {
    adres: { pl: 'projekty', en: 'projects' },
    nazwa: { pl: 'Projekty', en: 'Projects' },
    lista: [
      {
        id: 'projekt',
        url: '#',
        nazwa: { pl: 'Pierwszy projekt', en: 'First project' },
        stan: { pl: 'działa', en: 'live' },
        kolor: '#8ecbff',
        tech: ['PHP', 'MySQL', 'Vue'],
        opis: {
          pl: 'Dwa zdania o tym, co robi ta aplikacja i dla kogo powstała. Drugie może mówić, co było w niej najciekawsze do zbudowania.',
          en: 'Two sentences on what the app does and who it is for. The second can mention what was most interesting to build.',
        },
        zdjecia: [
          {
            src: '/img/przyklad/karty.svg',
            alt: { pl: 'Przykładowy zrzut: ekran główny projektu', en: 'Sample screenshot: project home screen' },
            podpis: { pl: 'Ekran główny', en: 'Home screen' },
          },
          {
            src: '/img/przyklad/panel.svg',
            alt: { pl: 'Przykładowy zrzut: lista w projekcie', en: 'Sample screenshot: list view in the project' },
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
          en: 'A short preview of what I am working on now, in one or two sentences.',
        },
        zdjecia: [
          {
            src: '/img/przyklad/strona.svg',
            alt: { pl: 'Przykładowy zrzut: wersja robocza projektu', en: 'Sample screenshot: draft of the project' },
            podpis: { pl: 'Wersja robocza', en: 'Draft' },
          },
        ],
      },
    ],
  },
}
