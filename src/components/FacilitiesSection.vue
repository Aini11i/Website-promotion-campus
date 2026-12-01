<script setup>
import { computed } from 'vue'
import { getFacilities } from '../data/content'

const props = defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})

const facilities = computed(() => getFacilities(props.lang))
</script>

<template>
  <section class="section facilities-section" id="facilities">
    <div class="container">
      <div class="section-topline">
        <div class="section-heading"><span class="eyebrow">{{ copy.facilityEyebrow }}</span><h2>{{ copy.facilityTitle }}<br /><em>{{ copy.facilityEm }}</em></h2></div>
        <p class="section-description">{{ copy.facilityDesc }}</p>
      </div>
      <div class="facility-grid">
        <article v-for="(facility, index) in facilities" :key="facility.name" class="facility-card">
          <div class="image-button facility-image" :aria-label="facility.name">
            <img :src="facility.image" :alt="facility.name" loading="lazy" /><span class="zoom-hint">＋</span>
          </div>
          <div class="facility-caption"><div><span>0{{ index + 1 }}</span><h3>{{ facility.name }}</h3></div><p>{{ facility.detail }}</p></div>
        </article>
      </div>
    </div>
  </section>
</template>
