<script setup>
import { computed } from 'vue'
import { getCampusLeaders, getLecturers, getRector } from '../data/content'

const props = defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})

const rector = computed(() => getRector(props.lang))
const campusLeaders = computed(() => getCampusLeaders(props.lang))
const lecturers = computed(() => getLecturers(props.lang))
</script>

<template>
  <section class="section leadership-section" id="leadership">
    <div class="container">
      <div class="section-topline">
        <div class="section-heading"><span class="eyebrow">{{ copy.leadershipEyebrow }}</span><h2>{{ copy.leadershipTitle }}<br /><em>{{ copy.leadershipEm }}</em></h2></div>
        <p class="section-description">{{ copy.leadershipDesc }}</p>
      </div>
      <article class="rector-feature">
        <div class="rector-copy">
          <span class="eyebrow">{{ lang === 'id' ? 'REKTOR PRESIDENT UNIVERSITY' : 'RECTOR OF PRESIDENT UNIVERSITY' }}</span>
          <h3>{{ rector.name }}</h3>
          <p class="rector-role">{{ rector.role }}</p>
          <p>{{ lang === 'id' ? rector.description : 'The Rector supports the development of PSDKU Pekanbaru as part of President University’s effort to expand access to higher education. In his welcome message, he expressed hope that the campus would help explore the strengths and potential of Pekanbaru.' }}</p>
          <a class="text-link" href="https://pekanbaru.president.ac.id/id/tentang-kami/sambutan-rektor" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Baca sambutan rektor' : 'Read the Rector’s welcome' }} ↗</a>
        </div>
        <div class="rector-photo"><img :src="rector.image" :alt="rector.name" loading="lazy" /></div>
      </article>

      <div class="academic-subheading">
        <span class="eyebrow">{{ lang === 'id' ? 'PIMPINAN PSDKU' : 'PSDKU LEADERS' }}</span>
        <h3>{{ lang === 'id' ? 'Pengelola kampus Pekanbaru' : 'Pekanbaru campus management' }}</h3>
      </div>
      <div class="leader-grid leader-grid-campus">
        <article v-for="leader in campusLeaders" :key="leader.name" class="leader-card">
          <div class="image-button leader-photo" :aria-label="`Portrait of ${leader.name}`">
            <img :src="leader.image" :alt="leader.name" loading="lazy" />
          </div>
          <div class="leader-info"><h3>{{ leader.name }}</h3><p>{{ leader.role }}</p></div>
        </article>
      </div>

      <div class="academic-subheading lecturers-heading">
        <span class="eyebrow">{{ lang === 'id' ? 'TENAGA PENGAJAR' : 'ACADEMIC STAFF' }}</span>
        <h3>{{ lang === 'id' ? 'Dosen' : 'Lecturers' }}</h3>
      </div>
      <div class="lecturer-grid">
        <article v-for="(lecturer, index) in lecturers" :key="index" class="lecturer-card">
          <div v-if="lecturer.image" class="lecturer-photo">
            <img :src="lecturer.image" :alt="lecturer.name" loading="lazy" />
          </div>
          <div v-else class="lecturer-photo lecturer-photo-empty">
            <span>{{ lang === 'id' ? 'Foto akan ditambahkan' : 'Photo coming soon' }}</span>
          </div>
          <div v-if="lecturer.name" class="lecturer-info"><h4>{{ lecturer.name }}</h4><p>{{ lecturer.role }}</p></div>
        </article>
      </div>
      <div class="academic-links">
        <a href="https://pekanbaru.president.ac.id/study-program/our-lecturer/1246-informatics" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Daftar dosen Informatika' : 'Informatics lecturers' }} ↗</a>
        <a href="https://pekanbaru.president.ac.id/study-program/our-lecturer/4235-information-system" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Daftar dosen Sistem Informasi' : 'Information Systems lecturers' }} ↗</a>
      </div>
      <p class="academic-note">{{ lang === 'id' ? 'Daftar akademisi mengikuti nama yang ditampilkan pada halaman resmi program studi President University Pekanbaru. Profil dapat berubah mengikuti pembaruan kampus.' : 'The academic profiles follow the names displayed on the official President University Pekanbaru study program pages and may change as the campus updates its information.' }}</p>
    </div>
  </section>
</template>
