import '@fontsource-variable/archivo'
import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import './style.css'
import { adresy, tytul, type Jezyk } from './teksty'

const jezyk: Jezyk = location.pathname.startsWith(adresy.en) ? 'en' : 'pl'
document.documentElement.lang = jezyk
document.title = tytul(jezyk)

// po `npm run build` HTML jest gotowy, w `npm run dev` powstaje dopiero tutaj
const el = document.getElementById('app')!
const gotowy = el.firstElementChild !== null
;(gotowy ? createSSRApp : createApp)(App, { jezyk }).mount(el)

// bez gotowego HTML przeglądarka szukała kotwicy z adresu, zanim powstała treść
if (!gotowy && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
