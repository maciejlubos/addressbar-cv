<script setup lang="ts">
import { inject } from 'vue'
import type { Zdjecie } from '../typy'
import { napisy, useJezyk } from '../teksty'
import { kluczPowieksz } from './Powieksz.vue'

defineProps<{ zdjecia: Zdjecie[] }>()
const { t } = useJezyk()
const otworz = inject(kluczPowieksz)!
</script>

<template>
  <div class="zdj">
    <figure v-for="(z, i) in zdjecia" :key="z.src">
      <button class="pow" type="button" :aria-label="`${t(napisy.powieksz)}: ${t(z.alt)}`" @click="otworz(zdjecia, i)">
        <img :src="z.src" :alt="t(z.alt)">
      </button>
      <figcaption v-if="z.podpis" class="m">{{ t(z.podpis) }}</figcaption>
    </figure>
  </div>
</template>
