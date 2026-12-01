<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
  <section class="section about-section" id="about">
    <div class="container about-layout">
      <div class="section-heading">
        <span class="eyebrow">{{ copy.aboutEyebrow }}</span>
        <h2>{{ copy.aboutTitle }}<br /><em>{{ copy.aboutEm }}</em></h2>
        <div class="heading-rule"></div>
      </div>
      <div class="about-copy">
        <p class="lead">{{ copy.aboutLead }}</p>
        <p>{{ copy.aboutText }}</p>
        <a class="text-link" href="https://pekanbaru.president.ac.id/id/tentang-kami/presuniv-pekanbaru" target="_blank" rel="noopener noreferrer">{{ copy.history }} <span>↗</span></a>
      </div>
    </div>
    <div class="container vision-panel">
      <div class="vision-icon">✦</div>
      <div>
        <span class="eyebrow light">{{ copy.vision }}</span>
        <h3>{{ copy.visionTitle }}<br /><em>{{ copy.visionEm }}</em></h3>
        <p>{{ copy.visionText }}</p>
        <ul class="mission-list" v-if="lang === 'id'">
          <li>Memberikan pendidikan berkualitas tinggi yang mengintegrasikan teori dan praktik.</li>
          <li>Mendorong penelitian dan pengembangan yang inovatif serta berdampak.</li>
          <li>Membangun kemitraan strategis dengan industri, pemerintah, dan lembaga pendidikan.</li>
          <li>Berkomitmen pada pengabdian masyarakat dan kepedulian lingkungan.</li>
          <li>Meningkatkan kompetensi dosen, pegawai, dan kualitas lingkungan belajar.</li>
        </ul>
        <ul class="mission-list" v-else>
          <li>Provide high-quality education integrating theory and practice.</li>
          <li>Encourage innovative research and development with meaningful impact.</li>
          <li>Build strategic partnerships with industry, government, and educational institutions.</li>
          <li>Commit to community service and environmental awareness.</li>
          <li>Improve staff competencies and the quality of the learning environment.</li>
        </ul>
        <a href="https://pekanbaru.president.ac.id/id/tentang-kami/visi-misi" target="_blank" rel="noopener noreferrer">{{ copy.visionLink }} ↗</a>
      </div>
    </div>
  </section>
</template>
