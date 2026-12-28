<script lang="ts">
import type { InjectionKey } from 'vue'
import type { Zdjecie } from '../typy'

export type Otworz = (zdjecia: Zdjecie[], i: number) => void
export const kluczPowieksz: InjectionKey<Otworz> = Symbol('powieksz')
</script>

<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, useTemplateRef } from 'vue'
import { napisy, useJezyk } from '../teksty'

const { t } = useJezyk()
const okno = useTemplateRef('okno')
const galeria = shallowRef<Zdjecie[]>([])
const i = ref(0)
const zdjecie = computed(() => galeria.value[i.value])

function przesun(o: number) {
  const n = galeria.value.length
  i.value = (i.value + o + n) % n
}

async function otworz(zdjecia: Zdjecie[], ktore: number) {
  galeria.value = zdjecia
  i.value = ktore
  await nextTick()
  okno.value?.showModal()
}
defineExpose({ otworz })

// kliknięcie gdziekolwiek poza strzałkami zamyka
function klik(e: MouseEvent) {
  const o = (e.target as HTMLElement).dataset.r
  if (o) przesun(Number(o))
  else okno.value?.close()
}
</script>

<template>
  <dialog
    ref="okno"
    :aria-label="t(napisy.powiekszone)"
    @click="klik"
    @keydown.left="przesun(-1)"
    @keydown.right="przesun(1)"
  >
    <div class="pas">
      <button type="button" data-r="-1" :hidden="galeria.length < 2" :aria-label="t(napisy.poprzednieZdjecie)">←</button>
      <button type="button" data-r="1" :hidden="galeria.length < 2" :aria-label="t(napisy.nastepneZdjecie)">→</button>
      <button type="button" :autofocus="galeria.length > 0">{{ t(napisy.zamknij) }}</button>
    </div>
    <img :src="zdjecie?.src" :alt="zdjecie ? t(zdjecie.alt) : ''">
    <p>{{ zdjecie?.podpis ? t(zdjecie.podpis) : '' }}</p>
  </dialog>
</template>
