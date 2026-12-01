<script setup>
import { contactUrl, instagramUrl, officialEmail } from '../data/contactInfo'

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
  <footer class="footer footer-tech">
    <div class="container footer-main">
      <div class="footer-brand"><a class="brand brand-footer" href="#home"><span class="brand-emblem"><img src="/logo-president-university.png" alt="Logo President University" /></span><span class="brand-copy"><strong>PRESIDENT UNIVERSITY</strong><small>PEKANBARU CAMPUS</small></span></a><p>Where tomorrow's leaders come together.</p></div>
      <div class="footer-nav"><h3>{{ lang === 'id' ? 'Jelajahi' : 'Explore' }}</h3><a href="#about">{{ copy.nav[1] }}</a><a href="#programs">{{ copy.nav[2] }}</a><a href="#facilities">{{ copy.nav[4] }}</a><a href="#admission">{{ copy.nav[5] }}</a></div>
      <div class="footer-nav"><h3>{{ lang === 'id' ? 'Informasi Resmi' : 'Official Information' }}</h3><a href="https://pekanbaru.president.ac.id/" target="_blank" rel="noopener noreferrer">Website Kampus</a><a href="https://pekanbaru.president.ac.id/id/berita-acara" target="_blank" rel="noopener noreferrer">News & Events</a><a href="https://pekanbaru.president.ac.id/academic/scholarship" target="_blank" rel="noopener noreferrer">Scholarship</a></div>
      <div class="footer-nav"><h3>{{ lang === 'id' ? 'Ikuti Kami' : 'Follow Us' }}</h3><a :href="instagramUrl" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a :href="`mailto:${officialEmail}`">Email ↗</a><a :href="contactUrl" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href="https://www.youtube.com/@presidentuniversity6255" target="_blank" rel="noopener noreferrer">YouTube ↗</a></div>
    </div>
    <div class="container footer-bottom"><span>© 2026 PSDKU President University Pekanbaru.</span><span>{{ copy.footer }}</span></div>
  </footer>
</template>
