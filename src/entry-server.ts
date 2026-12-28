import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { cv } from './cv'
import { adresy, type Jezyk } from './teksty'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export async function render(jezyk: Jezyk) {
  const glowa = [
    `<title>${esc(`${cv.wstep.imie}, ${cv.wstep.rola[jezyk]}`)}</title>`,
    `<meta name="description" content="${esc(cv.wstep.opis[jezyk])}">`,
    ...Object.entries(adresy).map(([j, a]) => `<link rel="alternate" hreflang="${j}" href="https://${cv.domena}${a}">`),
  ]
  return { glowa: glowa.join('\n  '), tresc: await renderToString(createSSRApp(App, { jezyk })) }
}
