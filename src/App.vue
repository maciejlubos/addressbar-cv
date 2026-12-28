<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref, useTemplateRef } from 'vue'
import Adres from './components/Adres.vue'
import Powieksz, { kluczPowieksz, type Otworz } from './components/Powieksz.vue'
import Projekty from './components/Projekty.vue'
import Wpis from './components/Wpis.vue'
import { cv } from './cv'
import { kluczJezyka, type Jezyk } from './teksty'

const { wstep } = cv
const [glowny, ...reszta] = cv.kontakty

const props = defineProps<{ jezyk: Jezyk }>()
provide(kluczJezyka, props.jezyk)
const t = (tekst: { pl: string; en: string }) => tekst[props.jezyk]

const powieksz = useTemplateRef('powieksz')
const otworz: Otworz = (zdjecia, i) => powieksz.value?.otworz(zdjecia, i)
provide(kluczPowieksz, otworz)

// sekcja, której początek minął połowę okna; po krótkiej sekcji próg jest niżej,
// żeby po kliknięciu w menu nie wygrywała od razu następna
const main = useTemplateRef('main')
const aktywna = ref(0)
function licz() {
  let n = 0
  let poprzednia = 0
  main.value?.querySelectorAll(':scope > section').forEach((s, i) => {
    const { top, height } = s.getBoundingClientRect()
    if (top < Math.min(window.innerHeight * 0.5, poprzednia - 8)) n = i
    poprzednia = height
  })
  aktywna.value = n
}

onMounted(() => {
  window.addEventListener('scroll', licz, { passive: true })
  window.addEventListener('resize', licz)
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
        <section :id="t(wstep.adres)">
          <img v-if="wstep.portret" class="portret" :src="wstep.portret" :alt="wstep.imie">
          <h1>{{ wstep.imie }}</h1>
          <p class="rola">{{ t(wstep.rola) }}{{ wstep.miasto ? `, ${t(wstep.miasto)}` : '' }}</p>
          <p class="duzy">{{ t(wstep.opis) }}</p>
          <p v-if="wstep.szukam" class="m">{{ t(wstep.szukam) }}</p>
        </section>
        <section v-for="s in cv.sekcje" :id="t(s.adres)" :key="s.adres.pl">
          <h2>{{ t(s.nazwa) }}</h2>
          <p v-if="s.tekst" class="tekst">{{ t(s.tekst) }}</p>
          <dl v-if="s.lista?.length">
            <template v-for="g in s.lista" :key="g.grupa.pl">
              <dt>{{ t(g.grupa) }}</dt>
              <dd>{{ g.pozycje.map((p) => (typeof p === 'string' ? p : t(p))).join(', ') }}</dd>
            </template>
          </dl>
          <Wpis v-for="(wpis, i) in s.wpisy" :key="i" :wpis="wpis" />
          <template v-if="s.kontakty && glowny">
            <p class="duzy"><a :href="glowny.url">{{ glowny.nazwa }}</a></p>
            <p v-if="reszta.length" class="linki">
              <template v-for="(k, i) in reszta" :key="k.nazwa">
                <template v-if="i">, </template><a :href="k.url">{{ k.nazwa }}</a>
              </template>
            </p>
          </template>
        </section>
      </main>
    </div>
    <Projekty v-if="cv.projekty.lista.length" />
    <Powieksz ref="powieksz" />
  </div>
</template>
