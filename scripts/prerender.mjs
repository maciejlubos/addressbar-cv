// Wstawia gotową treść do zbudowanego index.html, osobno dla każdego języka.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { render } from '../node_modules/.ssr/entry-server.js'

const szablon = await readFile('dist/index.html', 'utf8')

for (const [jezyk, plik] of [['pl', 'dist/index.html'], ['en', 'dist/en/index.html']]) {
  const { glowa, tresc } = await render(jezyk)
  // funkcje zamiast napisów: `$` w treści nie jest wtedy specjalny
  const html = szablon
    .replace('lang="pl"', () => `lang="${jezyk}"`)
    .replace('<title>mlubos.pl</title>', () => glowa)
    .replace('<!--tresc-->', () => tresc)
  await mkdir('dist/en', { recursive: true })
  await writeFile(plik, html)
}
