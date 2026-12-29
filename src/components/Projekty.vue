<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, reactive, ref, useTemplateRef } from 'vue'
import { cv } from '../cv'
import { napisy, useJezyk } from '../teksty'
import { kluczPowieksz } from './Powieksz.vue'

const { t } = useJezyk()
const otworz = inject(kluczPowieksz)!

const { domena } = cv
const projekty = computed(() => cv.projekty.lista)
// długi adres zmniejsza napis, żeby mieścił się w oknie
const skala = computed(() => Math.min(1, 20 / (domena.length + 1 + Math.max(...projekty.value.map((p) => p.id.length)))))
const linie = computed(() => Math.min(3, 2 * projekty.value.length - 1))
const saZdjecia = computed(() => projekty.value.some((p) => p.zdjecia?.length))
const saMiniatury = computed(() => projekty.value.some((p) => (p.zdjecia?.length ?? 0) > 1))

const ip = ref(0)
// przed pierwszym wjazdem adres stoi poza oknem i żaden projekt nie jest wybrany
const wjechal = ref(false)

// zrzuty przewija sama przeglądarka (palcem, gładzikiem), tu tylko sprawdzamy, które widać
const widoczne = reactive<Record<string, boolean[]>>({})
const widac = (id: string, m: number) => widoczne[id]?.[m] ?? m === 0
const tor = (id: string) => document.getElementById(`zrzuty-${id}`)

function pokaz(id: string, m: number) {
  const zrzut = tor(id)?.children[m] as HTMLElement | undefined
  if (zrzut) tor(id)?.scrollTo({ left: zrzut.offsetLeft })
}

function przesun(id: string, o: number) {
  pokaz(id, Math.max(0, widoczne[id]?.indexOf(true) ?? 0) + o)
}

const wybor = useTemplateRef('wybor')
const przyciski = useTemplateRef<HTMLButtonElement[]>('przyciski')

function ustaw(n: number) {
  ip.value = Math.max(0, Math.min(projekty.value.length - 1, n))
  wjechal.value = true
}

function klawisz(e: KeyboardEvent) {
  const o = { ArrowUp: -1, ArrowDown: 1 }[e.key]
  if (!o) return
  e.preventDefault()
  ustaw(ip.value + o)
  przyciski.value?.[ip.value]?.focus({ preventScroll: true })
}

// fokus klawiaturą nie może przesunąć taśmy
function bezPrzewijania(e: Event) {
  ;(e.target as HTMLElement).scrollTop = 0
}

const stan = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

let obserwator: IntersectionObserver | undefined
let obserwatorzy: IntersectionObserver[] = []
onMounted(() => {
  obserwator = new IntersectionObserver(
    ([wpis]) => {
      if (!wpis.isIntersecting) return
      obserwator?.disconnect()
      ustaw(ip.value)
    },
    { threshold: 0.6 },
  )
  if (wybor.value) obserwator.observe(wybor.value)

  obserwatorzy = projekty.value.flatMap(({ id }) => {
    const root = tor(id)
    if (!root) return []
    const zrzuty = [...root.children]
    widoczne[id] = zrzuty.map((_, m) => m === 0)
    const o = new IntersectionObserver(
      (wpisy) => wpisy.forEach((w) => (widoczne[id][zrzuty.indexOf(w.target)] = w.intersectionRatio >= 0.6)),
      { root, threshold: 0.6 },
    )
    zrzuty.forEach((zrzut) => o.observe(zrzut))
    return [o]
  })
})
onBeforeUnmount(() => [obserwator, ...obserwatorzy].forEach((o) => o?.disconnect()))
</script>

<template>
  <section
    :id="t(cv.projekty.adres)"
    class="proj"
    aria-labelledby="naglowek-projektow"
    :style="{
      '--n': linie,
      '--s': skala,
      '--mini': saMiniatury ? '70px' : '0px',
      '--i': wjechal ? ip : -linie,
      '--kp': projekty[ip].kolor,
    }"
  >
    <div class="gora">
      <h2 id="naglowek-projektow">{{ t(cv.projekty.nazwa) }}</h2>
      <div v-if="projekty.length > 1" class="strz">
        <button type="button" :aria-label="t(napisy.poprzedniProjekt)" :disabled="wjechal && ip === 0" @click="ustaw(ip - 1)">↑</button>
        <button type="button" :aria-label="t(napisy.nastepnyProjekt)" :disabled="wjechal && ip === projekty.length - 1" @click="ustaw(ip + 1)">↓</button>
      </div>
    </div>

    <div ref="wybor" class="wyb" @keydown="klawisz">
      <div class="okno" :class="{ duzo: linie > 1 }" @scroll="bezPrzewijania">
        <div class="tasma" role="group" :aria-label="t(napisy.wyborProjektu)">
          <button
            v-for="(p, j) in projekty"
            ref="przyciski"
            :key="p.id"
            type="button"
            :aria-label="`${p.id}.${domena}`"
            :aria-pressed="wjechal ? j === ip : undefined"
            @click="ustaw(j)"
          >{{ p.id }}</button>
        </div>
      </div>
      <span aria-hidden="true">.{{ domena }}</span>
    </div>

    <div class="dol" :style="saZdjecia ? undefined : { gridTemplateColumns: '1fr' }">
      <div class="opisy">
        <div v-for="(p, j) in projekty" :key="p.id" :class="{ akt: wjechal && j === ip }">
          <h3>{{ t(p.nazwa) }}</h3>
          <p>{{ t(p.opis) }}</p>
          <p v-if="p.tech && p.stan">{{ p.tech.join(', ') }}. {{ stan(t(p.stan)) }}.</p>
          <a v-if="p.url" class="otw" :href="p.url">{{ t(napisy.otworz) }} {{ p.id }}.{{ domena }}</a>
          <span v-else class="prace">{{ t(napisy.wTrakcie) }}</span>
          <a v-if="p.kod" class="kod" :href="p.kod">{{ t(napisy.kod) }}</a>
        </div>
      </div>
      <div v-if="saZdjecia" class="ekrany">
        <div class="t">
          <div v-for="(p, j) in projekty" :key="p.id" class="ekran" :class="{ akt: wjechal && j === ip }">
            <template v-if="p.zdjecia?.length">
              <div :id="`zrzuty-${p.id}`" class="tor">
                <button
                  v-for="(z, m) in p.zdjecia"
                  :key="z.src"
                  class="pow"
                  type="button"
                  :aria-label="`${t(napisy.powieksz)}: ${t(z.alt)}`"
                  @click="otworz(p.zdjecia, m)"
                >
                  <img :src="z.src" :alt="t(z.alt)">
                </button>
              </div>
              <div v-if="p.zdjecia.length > 1" class="mini" role="group" :aria-label="t(napisy.zrzuty)">
                <button class="strzalka" type="button" :aria-label="t(napisy.poprzednieZdjecie)" :disabled="widac(p.id, 0)" @click="przesun(p.id, -1)">←</button>
                <button
                  v-for="(z, m) in p.zdjecia"
                  :key="z.src"
                  type="button"
                  :aria-current="widac(p.id, m) ? 'true' : undefined"
                  :aria-label="`${t(napisy.pokaz)}: ${t(z.alt)}`"
                  @click="pokaz(p.id, m)"
                >
                  <img :src="z.src" alt="">
                </button>
                <button class="strzalka" type="button" :aria-label="t(napisy.nastepneZdjecie)" :disabled="widac(p.id, p.zdjecia.length - 1)" @click="przesun(p.id, 1)">→</button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
