<script setup lang="ts">
import { computed } from 'vue'
import { cv } from '../cv'
import { napisy, projektyId, sekcje, useJezyk } from '../teksty'

const props = defineProps<{ aktywna: number }>()
const { t } = useJezyk()
const lista = Object.values(sekcje)
const kolor = computed(() => lista[props.aktywna].kolor)
</script>

<template>
  <aside class="bok" :style="{ '--k': kolor }">
    <nav :aria-label="t(napisy.menu)">
      <a
        v-for="(s, i) in lista"
        :key="s.id.pl"
        :href="`#${t(s.id)}`"
        :aria-current="i === aktywna ? 'true' : undefined"
      >{{ t(s.nazwa) }}</a>
      <a v-if="cv.projekty.length" :href="`#${t(projektyId)}`">{{ t(napisy.projekty) }}</a>
    </nav>
    <div class="adres" aria-hidden="true">
      <span>mlubos.pl</span>
      <span class="okno">
        <span class="tasma" :style="{ '--i': aktywna }">
          <span v-for="(s, i) in lista" :key="s.id.pl">{{ i ? `/${t(s.id)}` : '' }}</span>
        </span>
      </span>
    </div>
    <div class="kon">
      <a :href="`mailto:${cv.mail}`">{{ cv.mail }}</a>
      <a v-for="link in cv.linki" :key="link.nazwa" :href="link.url">{{ link.nazwa }}</a>
    </div>
    <a v-if="cv.projekty.length" class="skok" :href="`#${t(projektyId)}`">{{ t(napisy.projekty) }} ↓</a>
  </aside>
</template>
