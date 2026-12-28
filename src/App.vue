<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, provide, ref, useTemplateRef } from 'vue'
import Adres from './components/Adres.vue'
import Powieksz, { kluczPowieksz, type Otworz } from './components/Powieksz.vue'
import Projekty from './components/Projekty.vue'
import Wpis from './components/Wpis.vue'
import { cv } from './cv'
import { kluczJezyka, sekcje, type Jezyk } from './teksty'

const props = defineProps<{ jezyk: Jezyk }>()
provide(kluczJezyka, props.jezyk)
const t = (tekst: { pl: string; en: string }) => tekst[props.jezyk]

const powieksz = useTemplateRef('powieksz')
const otworz: Otworz = (zdjecia, i) => powieksz.value?.otworz(zdjecia, i)
provide(kluczPowieksz, otworz)

// sekcja, której początek minął 30% wysokości okna
const main = useTemplateRef('main')
const aktywna = ref(0)
function licz() {
  let n = 0
  main.value?.querySelectorAll(':scope > section').forEach((s, i) => {
    if (s.getBoundingClientRect().top < window.innerHeight * 0.3) n = i
  })
  aktywna.value = n
}

onMounted(async () => {
  window.addEventListener('scroll', licz, { passive: true })
  window.addEventListener('resize', licz)
  // treść powstaje w przeglądarce, więc do kotwicy z adresu trzeba przewinąć samemu
  await nextTick()
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
  licz()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', licz)
  window.removeEventListener('resize', licz)
})

// przykładowe linki w cv.ts to '#' i nie mają przewijać na górę
function pustyLink(e: MouseEvent) {
  if ((e.target as Element).closest('a[href="#"]')) e.preventDefault()
}
</script>

<template>
  <div @click="pustyLink">
    <div class="cv">
      <Adres :aktywna="aktywna" />
      <main ref="main">
        <section :id="t(sekcje.oMnie.id)">
          <img v-if="cv.portret" class="portret" :src="cv.portret" :alt="cv.imie">
          <h1>{{ cv.imie }}</h1>
          <p class="rola">{{ t(cv.rola) }}, {{ t(cv.miasto) }}</p>
          <p class="duzy">{{ t(cv.opis) }}</p>
          <p class="m">{{ t(cv.szukam) }}</p>
        </section>
        <section :id="t(sekcje.doswiadczenie.id)">
          <h2>{{ t(sekcje.doswiadczenie.nazwa) }}</h2>
          <Wpis v-for="wpis in cv.praca" :key="wpis.firma + wpis.od" :wpis="wpis" />
        </section>
        <section :id="t(sekcje.umiejetnosci.id)">
          <h2>{{ t(sekcje.umiejetnosci.nazwa) }}</h2>
          <dl>
            <template v-for="g in cv.umiejetnosci" :key="g.grupa.pl">
              <dt>{{ t(g.grupa) }}</dt>
              <dd>{{ g.pozycje.map((p) => (typeof p === 'string' ? p : t(p))).join(', ') }}</dd>
            </template>
          </dl>
        </section>
        <section :id="t(sekcje.wyksztalcenie.id)">
          <h2>{{ t(sekcje.wyksztalcenie.nazwa) }}</h2>
          <Wpis v-for="wpis in [...cv.edukacja, ...cv.kursy]" :key="wpis.firma + wpis.od" :wpis="wpis" />
        </section>
        <section :id="t(sekcje.kontakt.id)">
          <h2>{{ t(sekcje.kontakt.nazwa) }}</h2>
          <p class="duzy"><a :href="`mailto:${cv.mail}`">{{ cv.mail }}</a></p>
          <p class="linki">
            <template v-for="(link, i) in cv.linki" :key="link.nazwa">
              <template v-if="i">, </template><a :href="link.url">{{ link.nazwa }}</a>
            </template>
          </p>
        </section>
      </main>
    </div>
    <Projekty v-if="cv.projekty.length" />
    <Powieksz ref="powieksz" />
  </div>
</template>
