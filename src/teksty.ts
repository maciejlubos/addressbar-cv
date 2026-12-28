import { inject, type InjectionKey } from 'vue'
import type { Tekst } from './cv'

export type Jezyk = keyof Tekst

export const kluczJezyka: InjectionKey<Jezyk> = Symbol('jezyk')

export function useJezyk() {
  const jezyk = inject(kluczJezyka, 'pl')
  return { jezyk, t: (tekst: Tekst) => tekst[jezyk] }
}

export const domena = 'mlubos.pl'
export const adresy: Tekst = { pl: '/', en: '/en/' }

// id to kotwica w adresie, kolor to tło lewego panelu przy tej sekcji
export const sekcje = {
  oMnie: { id: { pl: 'o-mnie', en: 'about' }, nazwa: { pl: 'O mnie', en: 'About' }, kolor: '#ffd23f' },
  doswiadczenie: { id: { pl: 'doswiadczenie', en: 'experience' }, nazwa: { pl: 'Doświadczenie', en: 'Experience' }, kolor: '#ff8f6b' },
  umiejetnosci: { id: { pl: 'umiejetnosci', en: 'skills' }, nazwa: { pl: 'Umiejętności', en: 'Skills' }, kolor: '#9be08a' },
  wyksztalcenie: { id: { pl: 'wyksztalcenie', en: 'education' }, nazwa: { pl: 'Wykształcenie i kursy', en: 'Education and courses' }, kolor: '#d5b5ff' },
  kontakt: { id: { pl: 'kontakt', en: 'contact' }, nazwa: { pl: 'Kontakt', en: 'Contact' }, kolor: '#ffb3cf' },
}

export const projektyId: Tekst = { pl: 'projekty', en: 'projects' }

export const napisy = {
  menu: { pl: 'Sekcje strony', en: 'Page sections' },
  projekty: { pl: 'Projekty', en: 'Projects' },
  projekt: { pl: 'Projekt', en: 'Project' },
  dzis: { pl: 'dziś', en: 'present' },
  poprzedniProjekt: { pl: 'Poprzedni projekt', en: 'Previous project' },
  nastepnyProjekt: { pl: 'Następny projekt', en: 'Next project' },
  wyborProjektu: { pl: 'Wybór projektu', en: 'Choose a project' },
  otworz: { pl: 'Otwórz', en: 'Open' },
  zrzuty: { pl: 'Zrzuty ekranu', en: 'Screenshots' },
  pokaz: { pl: 'Pokaż', en: 'Show' },
  powieksz: { pl: 'Powiększ', en: 'Enlarge' },
  powiekszone: { pl: 'Powiększone zdjęcie', en: 'Enlarged image' },
  poprzednieZdjecie: { pl: 'Poprzednie zdjęcie', en: 'Previous image' },
  nastepneZdjecie: { pl: 'Następne zdjęcie', en: 'Next image' },
  zamknij: { pl: 'Zamknij', en: 'Close' },
} satisfies Record<string, Tekst>
