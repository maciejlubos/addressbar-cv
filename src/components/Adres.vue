<script setup lang="ts">
import { computed } from 'vue'
import { cv } from '../cv'
import { adresy, napisy, useJezyk } from '../teksty'

const props = defineProps<{ aktywna: number }>()
const { jezyk, t } = useJezyk()
const inny = jezyk === 'pl' ? 'en' : 'pl'
const lista = [cv.wstep, ...cv.sekcje]
// długa domena albo nazwa sekcji zmniejsza duży adres, żeby mieścił się w panelu
const sciezka = Math.max(...lista.map((s, i) => (i ? t(s.adres).length + 1 : 0)))
const skala = Math.min(1, 14 / Math.max(cv.domena.length, sciezka))
// na telefonie domena i sekcja stoją w jednej linii, a gdy są za długie, w dwóch
const dwieLinie = cv.domena.length + sciezka > 23
const skalaTel = dwieLinie ? Math.min(1, 23 / Math.max(cv.domena.length, sciezka)) : 1
const kolor = computed(() => lista[props.aktywna].kolor)
</script>

<template>
  <aside class="bok" :style="{ '--k': kolor }">
    <nav :aria-label="t(napisy.menu)">
      <a
        v-for="(s, i) in lista"
        :key="s.adres.pl"
        :href="`#${t(s.adres)}`"
        :aria-current="i === aktywna ? 'true' : undefined"
      >{{ t(s.nazwa) }}</a>
      <a v-if="cv.projekty.lista.length" :href="`#${t(cv.projekty.adres)}`">{{ t(cv.projekty.nazwa) }}</a>
    </nav>
    <div class="adres" :class="{ dwie: dwieLinie }" aria-hidden="true" :style="{ '--s': skala, '--st': skalaTel }">
      <span>{{ cv.domena }}</span>
      <span class="okno">
        <span class="tasma" :style="{ '--i': aktywna }">
          <span v-for="(s, i) in lista" :key="s.adres.pl">{{ i ? `/${t(s.adres)}` : '' }}</span>
        </span>
      </span>
    </div>
    <div class="kon">
      <a v-for="k in cv.kontakty" :key="k.nazwa" :href="k.url">{{ k.nazwa }}</a>
    </div>
    <a
      class="jez"
      :href="adresy[inny]"
      :lang="inny"
      :hreflang="inny"
      :aria-label="inny === 'en' ? 'English' : 'Polski'"
    >{{ inny.toUpperCase() }}</a>
    <a v-if="cv.projekty.lista.length" class="skok" :href="`#${t(cv.projekty.adres)}`">{{ t(cv.projekty.nazwa) }} ↓</a>
  </aside>
</template>
