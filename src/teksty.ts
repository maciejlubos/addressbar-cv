import { inject, type InjectionKey } from 'vue'
import { cv } from './cv'
import type { Tekst } from './typy'

export type Jezyk = keyof Tekst

export const kluczJezyka: InjectionKey<Jezyk> = Symbol('jezyk')

export function useJezyk() {
  const jezyk = inject(kluczJezyka, 'pl')
  return { jezyk, t: (tekst: Tekst) => tekst[jezyk] }
}

export const tytul = (jezyk: Jezyk) => `${cv.wstep.imie} - ${cv.wstep.rola[jezyk]}`

// strony obu języków
export const adresy: Tekst = { pl: '/', en: '/en/' }

// napisy przycisków i opisy dla czytników; treść i ustawienia są w cv.ts
export const napisy = {
  menu: { pl: 'Sekcje strony', en: 'Page sections' },
  dzis: { pl: 'dziś', en: 'present' },
  poprzedniProjekt: { pl: 'Poprzedni projekt', en: 'Previous project' },
  nastepnyProjekt: { pl: 'Następny projekt', en: 'Next project' },
  wyborProjektu: { pl: 'Wybór projektu', en: 'Choose a project' },
  otworz: { pl: 'Otwórz', en: 'Open' },
  wTrakcie: { pl: 'W trakcie prac', en: 'Work in progress' },
  kod: { pl: 'Kod na GitHubie', en: 'Code on GitHub' },
  zrzuty: { pl: 'Zrzuty ekranu', en: 'Screenshots' },
  pokaz: { pl: 'Pokaż', en: 'Show' },
  powieksz: { pl: 'Powiększ', en: 'Enlarge' },
  powiekszone: { pl: 'Powiększone zdjęcie', en: 'Enlarged image' },
  poprzednieZdjecie: { pl: 'Poprzednie zdjęcie', en: 'Previous image' },
  nastepneZdjecie: { pl: 'Następne zdjęcie', en: 'Next image' },
  zamknij: { pl: 'Zamknij', en: 'Close' },
} satisfies Record<string, Tekst>
