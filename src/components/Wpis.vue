<script setup lang="ts">
import { computed } from 'vue'
import type { Wpis } from '../typy'
import { napisy, useJezyk } from '../teksty'
import Zdjecia from './Zdjecia.vue'

const props = defineProps<{ wpis: Wpis }>()
const { t } = useJezyk()

const data = (d: string | null) => (d ? `${d.slice(5)}.${d.slice(0, 4)}` : t(napisy.dzis))
const okres = computed(() => {
  const { od, do: koniec } = props.wpis
  return koniec === undefined ? data(od) : `${data(od)} – ${data(koniec)}`
})
</script>

<template>
  <div class="w">
    <div class="gl">
      <h3>{{ t(wpis.rola) }}</h3>
      <span class="m">{{ okres }}</span>
    </div>
    <p>{{ wpis.firma }}{{ wpis.opis ? `. ${t(wpis.opis)}` : '' }}</p>
    <ul v-if="wpis.punkty?.length">
      <li v-for="punkt in wpis.punkty" :key="punkt.pl">{{ t(punkt) }}</li>
    </ul>
    <p v-if="wpis.tech?.length" class="m">{{ wpis.tech.join(', ') }}</p>
    <Zdjecia v-if="wpis.zdjecia?.length" :zdjecia="wpis.zdjecia" />
  </div>
</template>
