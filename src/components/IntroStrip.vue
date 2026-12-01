<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
  <section class="intro-strip">
    <div class="container intro-grid">
      <div class="intro-label">{{ copy.introTitle }}</div>
      <p>{{ copy.intro }}</p>
      <a href="#about" class="text-link">{{ lang === 'id' ? 'Tentang kampus' : 'About campus' }} <span>↗</span></a>
    </div>
  </section>
</template>
