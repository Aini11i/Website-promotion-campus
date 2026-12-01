<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
  <section class="section programs-section" id="programs">
    <div class="container">
      <div class="section-topline">
        <div class="section-heading">
          <span class="eyebrow">{{ copy.programsEyebrow }}</span>
          <h2>{{ copy.programsTitle }}<br /><em>{{ copy.programsEm }}</em></h2>
        </div>
        <p class="section-description">{{ copy.programsDesc }}</p>
      </div>
      <div class="program-grid">
        <article v-for="(program, index) in copy.programs" :key="program[0]" class="program-card">
          <div class="image-button program-visual" :aria-label="program[0]">
            <img :src="index === 0 ? '/images/program-information-systems.jpg' : '/images/program-informatics.jpg'" :alt="program[0]" loading="lazy" />
            <span class="program-number">0{{ index + 1 }}</span><span class="zoom-hint">＋</span>
          </div>
          <div class="program-info">
            <span class="eyebrow">FACULTY OF COMPUTING</span>
            <h3>{{ program[0] }}</h3><p>{{ program[1] }}</p>
            <a :href="index === 0 ? 'https://pekanbaru.president.ac.id/study-program/sylabus/4235-information-system' : 'https://pekanbaru.president.ac.id/study-program/sylabus/1246-informatics'" target="_blank" rel="noopener noreferrer" class="text-link">{{ program[2] }} <span>↗</span></a>
          </div>
        </article>
      </div>
      <p class="section-footnote">{{ lang === 'id' ? 'Informasi kurikulum, persyaratan, dan status akreditasi perlu dikonfirmasi melalui halaman resmi masing-masing program.' : 'Please confirm curriculum, requirements, and accreditation status through each official program page.' }}</p>
    </div>
  </section>
</template>
