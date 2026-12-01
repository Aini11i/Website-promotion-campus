<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
  <section class="admission-section" id="admission">
    <div class="container admission-layout">
      <div class="admission-intro">
        <span class="eyebrow light">{{ copy.admissionEyebrow }}</span>
        <h2>{{ copy.admissionTitle }}<br /><em>{{ copy.admissionEm }}</em></h2>
        <p>{{ copy.admissionDesc }}</p>
        <a class="button button-light" href="https://pekanbaru.president.ac.id/id/sarjana" target="_blank" rel="noopener noreferrer">{{ copy.admissionLink }} <span>↗</span></a>
      </div>
      <div class="admission-list">
        <article v-for="(route, index) in copy.routes" :key="route" class="admission-item"><span>0{{ index + 1 }}</span><div><h3>{{ route }}</h3><p>{{ copy.routeDesc[index] }}</p></div><span class="admission-arrow">↗</span></article>
        <div class="scholarship-note"><strong>{{ copy.scholarship }}</strong><p>{{ copy.scholarshipDesc }}</p><a href="https://pekanbaru.president.ac.id/academic/scholarship" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Lihat halaman beasiswa' : 'View scholarship page' }} ↗</a></div>
      </div>
    </div>
  </section>
</template>
