<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

const lang = ref('id')
const menuOpen = ref(false)
const showContactMenu = ref(false)
const activeSection = ref('home')
const activeSlide = ref(0)
const lightboxImage = ref('')
let carouselTimer
let sectionObserver

const slides = computed(() => [
  // Slide 1: foto depan President University (tetap sebagai awalan)
  {
    image: '/images/hero-welcome.jpg',
    kicker: lang.value === 'id' ? 'PENDIDIKAN UNTUK MASA DEPAN' : 'EDUCATION FOR THE FUTURE',
    title: lang.value === 'id' ? 'Membangun Masa Depan' : 'Building the Future',
    emphasis: lang.value === 'id' ? 'Melalui Pendidikan' : 'Through Education',
    description: lang.value === 'id'
      ? 'Kembangkan potensi, perluas wawasan, dan persiapkan diri menghadapi dunia yang terus berkembang bersama PSDKU President University Pekanbaru.'
      : 'Develop your potential, broaden your perspective, and prepare for a changing world with PSDKU President University Pekanbaru.',
  },
  {
    image: '/images/facility-lobby&reception.jpg',
    kicker: lang.value === 'id' ? 'LOBBY & RESEPSI' : 'LOBBY & RECEPTION',
    title: lang.value === 'id' ? 'Selamat Datang di' : 'Welcome to',
    emphasis: lang.value === 'id' ? 'Kampus Kami' : 'Our Campus',
    description: lang.value === 'id'
      ? 'Area penerimaan dan informasi yang menyambut calon mahasiswa, tamu, dan keluarga di PSDKU President University Pekanbaru.'
      : 'A reception and information area welcoming prospective students, guests, and families at PSDKU President University Pekanbaru.',
  },
  {
    image: '/images/facility-classroom.jpg',
    kicker: lang.value === 'id' ? 'RUANG KELAS' : 'CLASSROOM',
    title: lang.value === 'id' ? 'Ruang Belajar yang' : 'Learning Spaces That',
    emphasis: lang.value === 'id' ? 'Nyaman & Kondusif' : 'Feel Comfortable',
    description: lang.value === 'id'
      ? 'Ruang pembelajaran yang mendukung kegiatan akademik, diskusi, dan kolaborasi antar mahasiswa.'
      : 'Learning spaces that support academic activities, discussion, and collaboration among students.',
  },
  {
    image: '/images/facility-computer-lab.jpg',
    kicker: lang.value === 'id' ? 'LABORATORIUM KOMPUTER' : 'COMPUTER LABORATORY',
    title: lang.value === 'id' ? 'Praktik Langsung di' : 'Hands-On Practice in',
    emphasis: lang.value === 'id' ? 'Laboratorium Komputer' : 'the Computer Lab',
    description: lang.value === 'id'
      ? 'Area praktik untuk mendukung pembelajaran di bidang komputasi dan teknologi digital.'
      : 'A practice area supporting learning in computing and digital technology.',
  },
  {
    image: '/images/facility-library.jpg',
    kicker: lang.value === 'id' ? 'PERPUSTAKAAN' : 'LIBRARY',
    title: lang.value === 'id' ? 'Perluas Wawasan di' : 'Broaden Your Mind in',
    emphasis: lang.value === 'id' ? 'Perpustakaan Kampus' : 'the Campus Library',
    description: lang.value === 'id'
      ? 'Area belajar dan membaca yang tenang untuk menunjang kebutuhan akademik mahasiswa.'
      : 'A quiet study and reading area to support students’ academic needs.',
  },
  {
    image: '/images/facility-lounge.jpg',
    kicker: 'STUDENT LOUNGE',
    title: lang.value === 'id' ? 'Berdiskusi dan' : 'Connect and',
    emphasis: lang.value === 'id' ? 'Bertumbuh Bersama' : 'Grow Together',
    description: lang.value === 'id'
      ? 'Ruang santai untuk berdiskusi, berkumpul, dan menjalankan aktivitas mahasiswa.'
      : 'A relaxed space for discussion, gatherings, and student activities.',
  },
])

const copy = computed(() => lang.value === 'id' ? {
  top: 'PSDKU PRESIDENT UNIVERSITY PEKANBARU',
  nav: ['Beranda', 'Tentang Kami', 'Program Studi', 'Pimpinan', 'Fasilitas', 'Penerimaan', 'Berita', 'Kontak'],
  explore: 'Jelajahi Program Studi',
  aboutBtn: 'Kenali Kampus Kami',
  introTitle: 'PENDIDIKAN TINGGI DI PEKANBARU',
  intro: 'Memperluas akses pendidikan tinggi berkualitas di Pekanbaru dan sekitarnya melalui Program Studi di Luar Kampus Utama (PSDKU) President University.',
  aboutEyebrow: 'TENTANG KAMPUS',
  aboutTitle: 'Mengenal lebih dekat',
  aboutEm: 'President University Pekanbaru',
  aboutLead: 'PSDKU President University Pekanbaru hadir untuk memperluas kesempatan memperoleh pendidikan tinggi berkualitas bagi masyarakat Pekanbaru dan wilayah sekitarnya.',
  aboutText: 'Pembentukan kampus ini berawal dari kerja sama antara Yayasan Peputra Manggala Nusantara (YPMN) dan Yayasan Pendidikan President University (YPUP). Perjanjian kerja sama ditandatangani pada 28 November 2022 di Menara Batavia, Jakarta. Kehadiran PSDKU ini menjadi bagian dari upaya memperluas akses pendidikan tinggi di wilayah Pekanbaru.',
  history: 'Baca sejarah kampus',
  vision: 'ARAH PENGEMBANGAN',
  visionTitle: 'Mendorong potensi dan',
  visionEm: 'kesiapan menghadapi masa depan',
  visionText: 'Menjadi perguruan tinggi terkemuka dan inovatif, memberikan kontribusi signifikan terhadap pengembangan ilmu pengetahuan, teknologi, dan sumber daya manusia yang beretika, berorientasi global, dan berkomitmen terhadap pembangunan berkelanjutan di Indonesia dan internasional.',
  visionLink: 'Lihat visi dan misi resmi',
  programsEyebrow: 'PROGRAM AKADEMIK',
  programsTitle: 'Pilih bidang yang',
  programsEm: 'ingin kamu kembangkan.',
  programsDesc: 'PSDKU President University Pekanbaru memiliki dua program studi pada bidang komputasi. Pelajari fokus masing-masing program melalui informasi resmi.',
  programs: [
    ['Sistem Informasi', 'Mempelajari hubungan antara teknologi informasi, proses bisnis, dan kebutuhan organisasi. Bidang ini berfokus pada perancangan serta pengelolaan solusi sistem informasi.', 'Pelajari program'],
    ['Informatika', 'Mempelajari komputasi dan pengembangan teknologi, termasuk pemrograman, algoritma, rekayasa perangkat lunak, serta penerapan teknologi digital.', 'Pelajari program'],
  ],
  leadershipEyebrow: 'PIMPINAN & AKADEMISI',
  leadershipTitle: 'Mengenal pimpinan',
  leadershipEm: 'dan akademisi kampus.',
  leadershipDesc: 'Rektor ditampilkan terlebih dahulu, kemudian pimpinan PSDKU dan dosen yang tercantum pada halaman resmi program studi.',
  facilityEyebrow: 'LINGKUNGAN KAMPUS',
  facilityTitle: 'Ruang untuk belajar,',
  facilityEm: 'berdiskusi, dan bertumbuh.',
  facilityDesc: 'Kenali area kampus yang ditampilkan dalam dokumentasi fasilitas PSDKU President University Pekanbaru.',
  admissionEyebrow: 'PENERIMAAN MAHASISWA',
  admissionTitle: 'Mulai langkah',
  admissionEm: 'menuju masa depan.',
  admissionDesc: 'Informasi jalur penerimaan, persyaratan, dan beasiswa dapat berubah. Hubungi tim kampus untuk memperoleh ketentuan terbaru.',
  routes: ['Jalur Online Test', 'Jalur Rapor', 'Jalur Prestasi', 'Jalur Tes'],
  routeDesc: ['Seleksi melalui tes masuk secara daring sesuai ketentuan penerimaan.', 'Seleksi dengan mempertimbangkan nilai rapor sesuai persyaratan.', 'Jalur bagi calon mahasiswa dengan pencapaian akademik atau nonakademik.', 'Seleksi melalui tes masuk sesuai jadwal dan ketentuan kampus.'],
  admissionLink: 'Informasi penerimaan resmi',
  scholarship: 'Informasi beasiswa',
  scholarshipDesc: 'Lihat persyaratan dan ketentuan beasiswa pada halaman resmi kampus.',
  newsEyebrow: 'KABAR & KEGIATAN',
  newsTitle: 'Cerita dan aktivitas',
  newsEm: 'dari kampus.',
  newsDesc: 'Ikuti kegiatan akademik, pengembangan mahasiswa, dan aktivitas sosial yang diberitakan oleh kampus.',
  allNews: 'Lihat semua berita',
  videoEyebrow: 'VIDEO PROFIL',
  videoTitle: 'Mengenal President University',
  videoEm: 'melalui video.',
  videoDesc: 'Video profil dari kanal YouTube resmi President University. Video ini memperkenalkan universitas secara umum, bukan dokumentasi khusus gedung PSDKU Pekanbaru.',
  contactEyebrow: 'HUBUNGI KAMI',
  contactTitle: 'Butuh informasi',
  contactEm: 'lebih lanjut?',
  contactDesc: 'Hubungi PSDKU President University Pekanbaru untuk memperoleh informasi mengenai program studi, penerimaan mahasiswa, dan kegiatan kampus.',
  address: 'Alamat',
  phone: 'Telepon / WhatsApp',
  email: 'Email',
  instagram: 'Instagram',
  help: 'Butuh bantuan?',
  helpText: 'Hubungi tim informasi kampus melalui WhatsApp.',
  whatsapp: 'Chat WhatsApp',
  footer: 'Informasi kampus merujuk pada kanal resmi President University Pekanbaru.',
  readMore: 'Baca selengkapnya',
} : {
  top: 'PRESIDENT UNIVERSITY PEKANBARU OFF-CAMPUS STUDY PROGRAM',
  nav: ['Home', 'About', 'Study Programs', 'Leadership', 'Facilities', 'Admission', 'News', 'Contact'],
  explore: 'Explore Study Programs',
  aboutBtn: 'Discover Our Campus',
  introTitle: 'HIGHER EDUCATION IN PEKANBARU',
  intro: 'Expanding access to quality higher education in Pekanbaru and surrounding areas through President University’s Off-Campus Study Program (PSDKU).',
  aboutEyebrow: 'ABOUT THE CAMPUS',
  aboutTitle: 'Discover',
  aboutEm: 'President University Pekanbaru',
  aboutLead: 'PSDKU President University Pekanbaru aims to expand access to quality higher education for people in Pekanbaru and its surrounding areas.',
  aboutText: 'The campus was established through cooperation between Yayasan Peputra Manggala Nusantara (YPMN) and Yayasan Pendidikan President University (YPUP). The cooperation agreement was signed on 28 November 2022 in Jakarta as part of the effort to expand higher education access in Pekanbaru.',
  history: 'Read campus history',
  vision: 'OUR DIRECTION',
  visionTitle: 'Developing potential and',
  visionEm: 'future readiness',
  visionText: 'To become a leading and innovative higher education institution, contributing significantly to the development of science, technology, and ethical, globally oriented human resources committed to sustainable development in Indonesia and internationally.',
  visionLink: 'View official vision and mission',
  programsEyebrow: 'ACADEMIC PROGRAMS',
  programsTitle: 'Choose the field',
  programsEm: 'you want to develop.',
  programsDesc: 'PSDKU President University Pekanbaru offers two study programs in computing. Explore each program through the official information pages.',
  programs: [
    ['Information Systems', 'Explore the relationship between information technology, business processes, and organizational needs, with a focus on designing and managing information systems solutions.', 'Explore program'],
    ['Informatics', 'Study computing and technology development, including programming, algorithms, software engineering, and digital technology applications.', 'Explore program'],
  ],
  leadershipEyebrow: 'LEADERSHIP & ACADEMICS',
  leadershipTitle: 'Meet the university',
  leadershipEm: 'leadership and academics.',
  leadershipDesc: 'The Rector is presented first, followed by PSDKU leaders and lecturers listed on the official study program pages.',
  facilityEyebrow: 'CAMPUS ENVIRONMENT',
  facilityTitle: 'Spaces to learn,',
  facilityEm: 'connect, and grow.',
  facilityDesc: 'Explore areas featured in the PSDKU President University Pekanbaru campus facilities documentation.',
  admissionEyebrow: 'STUDENT ADMISSION',
  admissionTitle: 'Take the first step',
  admissionEm: 'towards your future.',
  admissionDesc: 'Admission routes, requirements, and scholarships may change. Contact the campus team for the latest information.',
  routes: ['Online Test', 'Report Card', 'Achievement', 'Entrance Test'],
  routeDesc: ['Online admission test according to current admission requirements.', 'Selection based on report card grades and applicable requirements.', 'For applicants with academic or non-academic achievements.', 'Admission test according to the campus schedule and requirements.'],
  admissionLink: 'Official admission information',
  scholarship: 'Scholarship information',
  scholarshipDesc: 'Review scholarship requirements and terms on the official campus page.',
  newsEyebrow: 'CAMPUS NEWS',
  newsTitle: 'Stories and activities',
  newsEm: 'from our campus.',
  newsDesc: 'Follow academic events, student development, and community activities reported by the campus.',
  allNews: 'All news',
  videoEyebrow: 'PROFILE VIDEO',
  videoTitle: 'Discover President University',
  videoEm: 'through video.',
  videoDesc: 'A profile video from President University’s official YouTube channel. It introduces the university in general, not specifically the PSDKU Pekanbaru building.',
  contactEyebrow: 'CONTACT US',
  contactTitle: 'Need more',
  contactEm: 'information?',
  contactDesc: 'Contact PSDKU President University Pekanbaru for information about study programs, admissions, and campus activities.',
  address: 'Address',
  phone: 'Phone / WhatsApp',
  email: 'Email',
  instagram: 'Instagram',
  help: 'Need assistance?',
  helpText: 'Contact the campus information team via WhatsApp.',
  whatsapp: 'Chat on WhatsApp',
  footer: 'Campus information refers to official President University Pekanbaru channels.',
  readMore: 'Read more',
})

const navItems = computed(() => copy.value.nav.map((label, i) => ({
  label, href: ['#home', '#about', '#programs', '#leadership', '#facilities', '#admission', '#news', '#contact'][i],
})))

const rector = computed(() => ({
  name: 'Handa S. Abidin, S.H., LL.M., Ph.D.',
  role: lang.value === 'id' ? 'Rektor President University' : 'Rector of President University',
  image: 'https://pekanbaru.president.ac.id/upload/en/our_leader/Handa-S-Abidin.jpg',
  description: 'Rektor President University yang mendukung pengembangan PSDKU Pekanbaru sebagai bagian dari perluasan akses pendidikan tinggi. Dalam sambutannya, beliau berharap kampus ini dapat menggali kekuatan dan potensi yang ada di Pekanbaru.',
}))

const campusLeaders = computed(() => [
  { name: 'Dinarti Tarigan, BBA, MBA, Ph.D. (Cand.)', role: lang.value === 'id' ? 'Direktur PSDKU President University Pekanbaru' : 'Director of PSDKU President University Pekanbaru', image: '/images/team-director.jpg' },
  { name: 'Prof. Dr. Ir. Wiranto Herry Utomo, M.Kom.', role: lang.value === 'id' ? 'Dekan Fakultas Ilmu Komputer' : 'Dean of the Faculty of Computer Science', image: '/images/team-dean.jpg' },
  { name: 'Arif Hardi, S.T., M.Sc.', role: lang.value === 'id' ? 'Ketua Program Studi Informatika & Sistem Informasi' : 'Head of Informatics & Information Systems Study Programs', image: '/images/team-head-it.jpg' },
])

const lecturers = computed(() => [
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
  { name: 'Shella Eldwina Fitri, S.T., M.Eng.', role: lang.value === 'id' ? 'Dosen' : 'Lecturer', image: 'https://pekanbaru.president.ac.id/upload/en/our_lecturer/dosen%20shella.jpg' },
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
])

const facilities = computed(() => [
  { name: 'Lobby & Reception', detail: lang.value === 'id' ? 'Area penerimaan dan informasi kampus.' : 'Campus reception and information area.', image: '/images/facility-lobby&reception.jpg' },
  { name: lang.value === 'id' ? 'Ruang Kelas' : 'Classroom', detail: lang.value === 'id' ? 'Ruang pembelajaran untuk kegiatan akademik.' : 'Learning spaces for academic activities.', image: '/images/facility-classroom.jpg' },
  { name: lang.value === 'id' ? 'Laboratorium Komputer' : 'Computer Laboratory', detail: lang.value === 'id' ? 'Area praktik untuk mendukung pembelajaran komputasi.' : 'Practice area supporting computing education.', image: '/images/facility-computer-lab.jpg' },
  { name: lang.value === 'id' ? 'Perpustakaan' : 'Library', detail: lang.value === 'id' ? 'Area belajar dan membaca mahasiswa.' : 'Study and reading area for students.', image: '/images/facility-library.jpg' },
  { name: 'Student Lounge', detail: lang.value === 'id' ? 'Area diskusi dan aktivitas mahasiswa.' : 'Area for student discussion and activities.', image: '/images/facility-lounge.jpg' },
])

const news = computed(() => [
  { date: lang.value === 'id' ? '25 November 2026' : 'November 25, 2026', title: lang.value === 'id' ? 'President University Pekanbaru Gelar Career Seminar' : 'President University Pekanbaru Holds Career Seminar', text: lang.value === 'id' ? 'Seminar karier bertema penyelarasan potensi mahasiswa dengan kebutuhan industri.' : 'A career seminar on aligning student potential with industry needs.', image: '/images/facility-classroom.jpg', href: 'https://pekanbaru.president.ac.id/id/berita-acara' },
  { date: lang.value === 'id' ? '25 November 2026' : 'November 25, 2026', title: 'Essay Writing & LPDP Scholarship Guidance', text: lang.value === 'id' ? 'Kegiatan edukatif mengenai strategi penulisan esai dan panduan beasiswa LPDP.' : 'An educational session on essay writing strategies and LPDP scholarship guidance.', image: '/images/facility-lounge.jpg', href: 'https://pekanbaru.president.ac.id/news-events/5552-president-university-pekanbaru-hosts-essay-writing' },
  { date: lang.value === 'id' ? '02 Februari 2026' : 'February 02, 2026', title: lang.value === 'id' ? 'PUMA IT dan PUMA IS Gelar PRESFEST' : 'PUMA IT and PUMA IS Host PRESFEST', text: lang.value === 'id' ? 'Kegiatan mahasiswa dengan konsep Costume Party yang menjadi ruang untuk berkreasi, bekerja sama, dan mengembangkan kemampuan organisasi.' : 'A student event with a Costume Party concept, creating space to be creative, collaborate, and develop organizational skills.', image: 'https://pekanbaru.president.ac.id/upload/en/news_and_events/thumbnail/acde05c92f12a6e49ada8b9f9524a155.jpeg', href: 'https://pekanbaru.president.ac.id/news-events/1260-puma-it-and-puma-is-successfully-organized-presfes' },
])

const contactUrl = 'https://wa.me/6285942363468'
const instagramUrl = 'https://www.instagram.com/presunivpekanbaru/'
const officialEmail = 'presuniv_pekanbaru@president.ac.id'

function nextSlide() { activeSlide.value = (activeSlide.value + 1) % slides.value.length }
function setLanguage(value) { lang.value = value; menuOpen.value = false }
function openImage(src) { lightboxImage.value = src; document.body.style.overflow = 'hidden' }
function closeImage() { lightboxImage.value = ''; document.body.style.overflow = '' }

onMounted(() => {
  carouselTimer = window.setInterval(nextSlide, 5500)
  sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
    if (visible) activeSection.value = visible.target.id
  }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, .15, .35, .6] })
  document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section))
})
onUnmounted(() => {
  window.clearInterval(carouselTimer)
  sectionObserver?.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="site-shell">
    <div class="topbar">
      <div class="container topbar-inner">
        <span>{{ copy.top }}</span>
        <div class="topbar-right">
          <span class="topbar-note">{{ lang === 'id' ? 'Pendidikan tinggi untuk masa depan' : 'Higher education for the future' }}</span>
          <div class="language-switch" aria-label="Language selector">
            <button :class="{ active: lang === 'id' }" @click="setLanguage('id')" aria-label="Bahasa Indonesia" title="Bahasa Indonesia"><span class="flag">🇮🇩</span></button>
            <button :class="{ active: lang === 'en' }" @click="setLanguage('en')" aria-label="English" title="English"><span class="flag">🇺🇸</span></button>
          </div>
        </div>
      </div>
    </div>

    <header class="main-header">
      <div class="container header-inner">
        <a class="brand" href="#home" aria-label="President University Pekanbaru">
          <span class="brand-emblem"><img src="/logo-president-university.png" alt="Logo President University" /></span>
          <span class="brand-copy"><strong>PRESIDENT UNIVERSITY</strong><small>PEKANBARU CAMPUS</small></span>
        </a>

        <button class="menu-toggle" type="button" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen" aria-label="Toggle navigation">
          <span></span><span></span><span></span>
        </button>

        <nav class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
          <a v-for="item in navItems" :key="item.href" :href="item.href" :class="{ active: activeSection === item.href.slice(1) }" @click="activeSection = item.href.slice(1); menuOpen = false">{{ item.label }}</a>
        </nav>
      </div>
    </header>

    <main>
      <section class="hero" id="home">
        <div v-for="(slide, i) in slides" :key="slide.image" class="hero-slide" :class="{ active: activeSlide === i }">
          <img :src="slide.image" :alt="slide.kicker" />
        </div>
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <div class="hero-kicker"><span></span>{{ slides[activeSlide].kicker }}</div>
          <h1>{{ slides[activeSlide].title }}<br /><em>{{ slides[activeSlide].emphasis }}</em></h1>
          <p>{{ slides[activeSlide].description }}</p>
          <div class="hero-actions">
            <a class="button button-red" href="#programs">{{ copy.explore }} <span>→</span></a>
            <a class="button button-outline" href="#about">{{ copy.aboutBtn }}</a>
          </div>
          <div class="hero-bottom">
            <span class="hero-location"><i></i>Pekanbaru, Riau, Indonesia</span>
          </div>
        </div>
      </section>

      <section class="intro-strip">
        <div class="container intro-grid">
          <div class="intro-label">{{ copy.introTitle }}</div>
          <p>{{ copy.intro }}</p>
          <a href="#about" class="text-link">{{ lang === 'id' ? 'Tentang kampus' : 'About campus' }} <span>↗</span></a>
        </div>
      </section>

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

      <section class="section history-org-section" id="history">
        <div class="container history-section">
          <div class="section-topline">
            <div class="section-heading">
              <span class="eyebrow">{{ lang === 'id' ? 'PERJALANAN INSTITUSI' : 'INSTITUTIONAL JOURNEY' }}</span>
              <h2>{{ lang === 'id' ? 'Dari Jababeka hingga' : 'From Jababeka to' }}<br /><em>Pekanbaru.</em></h2>
            </div>
            <p class="section-description">{{ lang === 'id' ? 'Sejarah President University bermula dari gagasan membangun institusi pendidikan yang menyiapkan pemimpin masa depan. Pengembangan PSDKU Pekanbaru menjadi bagian dari perluasan akses pendidikan tinggi.' : 'President University began with an idea to build an institution preparing future leaders. The Pekanbaru off-campus study program is part of its effort to expand access to higher education.' }}</p>
          </div>
          <div class="history-photos">
            <figure class="history-photo history-photo-main">
              <img src="https://i.ytimg.com/vi/_3G-PYCVuKs/maxresdefault.jpg" alt="President University main campus in Jababeka" loading="lazy" />
              <figcaption><span>01</span><div><strong>President University</strong><small>{{ lang === 'id' ? 'Kampus utama · Jababeka, Cikarang' : 'Main campus · Jababeka, Cikarang' }}</small></div></figcaption>
            </figure>
            <figure class="history-photo history-photo-pku">
              <img src="/images/facility-lobby&reception.jpg" alt="PSDKU President University Pekanbaru lobby" loading="lazy" />
              <figcaption><span>02</span><div><strong>PSDKU Pekanbaru</strong><small>{{ lang === 'id' ? 'Kampus Pekanbaru · Riau' : 'Pekanbaru campus · Riau' }}</small></div></figcaption>
            </figure>
          </div>
          <div class="timeline">
            <article><span>1997</span><div><h3>{{ lang === 'id' ? 'Gagasan pendirian' : 'Initial concept' }}</h3><p>{{ lang === 'id' ? 'Gagasan President University dirumuskan oleh S. D. Darmono bersama Prof. Donald W. Watts.' : 'The concept of President University was formulated by S. D. Darmono and Prof. Donald W. Watts.' }}</p></div></article>
            <article><span>2001</span><div><h3>{{ lang === 'id' ? 'Mulai beroperasi' : 'Operations began' }}</h3><p>{{ lang === 'id' ? 'Institusi mulai beroperasi dengan nama Cikarang School of Engineering.' : 'The institution began operating as Cikarang School of Engineering.' }}</p></div></article>
            <article><span>2004</span><div><h3>{{ lang === 'id' ? 'Menjadi universitas' : 'Official university status' }}</h3><p>{{ lang === 'id' ? 'President University memperoleh status resmi sebagai universitas pada 16 April 2004.' : 'President University received official university status on 16 April 2004.' }}</p></div></article>
            <article><span>2022</span><div><h3>{{ lang === 'id' ? 'Kerja sama untuk Pekanbaru' : 'Partnership for Pekanbaru' }}</h3><p>{{ lang === 'id' ? 'Yayasan Peputra Manggala Nusantara (YPMN) dan Yayasan Pendidikan President University (YPUP) menandatangani perjanjian kerja sama pada 28 November 2022.' : 'Yayasan Peputra Manggala Nusantara (YPMN) and Yayasan Pendidikan President University (YPUP) signed a cooperation agreement on 28 November 2022.' }}</p></div></article>
            <article><span>2023</span><div><h3>{{ lang === 'id' ? 'Grand opening PSDKU Pekanbaru' : 'PSDKU Pekanbaru grand opening' }}</h3><p>{{ lang === 'id' ? 'PSDKU President University Pekanbaru menggelar grand opening pada November 2023.' : 'PSDKU President University Pekanbaru held its grand opening in November 2023.' }}</p></div></article>
          </div>
          <a class="text-link" href="https://president.ac.id/about-us/history" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Sejarah President University' : 'President University history' }} ↗</a>
          <a class="text-link history-link" href="https://pekanbaru.president.ac.id/id/tentang-kami/presuniv-pekanbaru" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Sejarah PSDKU Pekanbaru' : 'PSDKU Pekanbaru history' }} ↗</a>
        </div>
        <div class="container student-org" id="student-organizations">
          <div class="section-topline">
            <div class="section-heading">
              <span class="eyebrow">{{ lang === 'id' ? 'KEHIDUPAN MAHASISWA' : 'STUDENT LIFE' }}</span>
              <h2>{{ lang === 'id' ? 'Berkembang bersama' : 'Grow together through' }}<br /><em>{{ lang === 'id' ? 'organisasi mahasiswa.' : 'student organizations.' }}</em></h2>
            </div>
            <p class="section-description">{{ lang === 'id' ? 'Kegiatan organisasi menjadi ruang bagi mahasiswa untuk mengembangkan kepemimpinan, komunikasi, kerja sama, kreativitas, dan kepedulian sosial.' : 'Student organizations provide opportunities to develop leadership, communication, teamwork, creativity, and social awareness.' }}</p>
          </div>
          <div class="org-grid">
            <article class="org-card"><span class="org-mark">IT</span><div><span class="eyebrow">PUMA IT</span><h3>President University Major Association – Informatics</h3><p>{{ lang === 'id' ? 'Organisasi mahasiswa bidang Informatika yang mendukung pengembangan kemampuan teknologi, kreativitas, kolaborasi, dan kontribusi sosial mahasiswa.' : 'The Informatics student association supports technology skills, creativity, collaboration, and social contribution.' }}</p><a href="https://www.instagram.com/pumait_pku/" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Instagram PUMA IT' : 'PUMA IT Instagram' }} ↗</a></div></article>
            <article class="org-card"><span class="org-mark org-is">IS</span><div><span class="eyebrow">PUMA IS</span><h3>President University Major Association – Information Systems</h3><p>{{ lang === 'id' ? 'Organisasi mahasiswa Sistem Informasi yang menjadi wadah aspirasi, pengembangan minat dan bakat, serta peningkatan soft skills dan hard skills.' : 'The Information Systems student association provides a platform for aspirations, interests, talents, and soft- and hard-skill development.' }}</p><a href="https://www.instagram.com/pumais_pku/" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Instagram PUMA IS' : 'PUMA IS Instagram' }} ↗</a></div></article>
          </div>
          <p class="section-footnote">{{ lang === 'id' ? 'PUMA IT dan PUMA IS tercatat berkolaborasi menyelenggarakan PRESFEST di President University Pekanbaru.' : 'PUMA IT and PUMA IS are documented as collaborating on PRESFEST at President University Pekanbaru.' }}</p>
        </div>
      </section>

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

      <section class="section news-section" id="news">
        <div class="container">
          <div class="section-topline">
            <div class="section-heading"><span class="eyebrow">{{ copy.newsEyebrow }}</span><h2>{{ copy.newsTitle }}<br /><em>{{ copy.newsEm }}</em></h2></div>
            <a class="text-link all-news" href="https://pekanbaru.president.ac.id/id/berita-acara" target="_blank" rel="noopener noreferrer">{{ copy.allNews }} <span>↗</span></a>
          </div>
          <p class="section-description news-intro">{{ copy.newsDesc }}</p>
          <div class="news-grid">
            <article v-for="item in news" :key="item.title" class="news-card">
              <div class="image-button news-image" :aria-label="item.title"><img :src="item.image" :alt="item.title" loading="lazy" /><span class="zoom-hint">＋</span></div>
              <div class="news-info"><time>{{ item.date }}</time><h3>{{ item.title }}</h3><p>{{ item.text }}</p><a :href="item.href" target="_blank" rel="noopener noreferrer" class="text-link">{{ copy.readMore }} <span>↗</span></a></div>
            </article>
          </div>
        </div>
      </section>

      <section class="section video-section" id="video">
        <div class="container">
          <div class="section-topline">
            <div class="section-heading"><span class="eyebrow">{{ copy.videoEyebrow }}</span><h2>{{ copy.videoTitle }}<br /><em>{{ copy.videoEm }}</em></h2></div>
            <p class="section-description">{{ copy.videoDesc }}</p>
          </div>
          <div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/_3G-PYCVuKs?autoplay=1&mute=1&loop=1&playlist=_3G-PYCVuKs&controls=1&playsinline=1" title="President University Profile Video 2021" loading="lazy" allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
          <a class="text-link video-channel" href="https://www.youtube.com/@presidentuniversity6255" target="_blank" rel="noopener noreferrer">YouTube President University ↗</a>
        </div>
      </section>

      <section class="contact-section" id="contact">
        <div class="container contact-layout">
          <div><span class="eyebrow light">{{ copy.contactEyebrow }}</span><h2>{{ copy.contactTitle }}<br /><em>{{ copy.contactEm }}</em></h2><p>{{ copy.contactDesc }}</p></div>
          <div class="contact-card">
            <div class="contact-row"><span>{{ copy.address }}</span><strong>Plaza The Central Lt. 2,<br />Jalan Ahmad Yani No. 42A,<br />Pekanbaru, Riau, Indonesia</strong></div>
            <div class="contact-row"><span>{{ copy.phone }}</span><strong>0859 4236 3468</strong></div>
            <div class="contact-row"><span>{{ copy.email }}</span><strong><a :href="`mailto:${officialEmail}`">{{ officialEmail }}</a></strong></div>
            <div class="contact-row"><span>{{ copy.instagram }}</span><strong><a :href="instagramUrl" target="_blank" rel="noopener noreferrer">@presunivpekanbaru</a></strong></div>
            <div class="contact-actions"><a class="button button-red" :href="contactUrl" target="_blank" rel="noopener noreferrer">{{ copy.whatsapp }} ↗</a><a class="contact-map" href="https://www.google.com/maps/search/?api=1&query=Plaza+The+Central+Jalan+Ahmad+Yani+42A+Pekanbaru" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Lihat lokasi' : 'View location' }} ↗</a></div>
          </div>
        </div>
      </section>
    </main>

    <footer class="footer footer-tech">
      <div class="container footer-main">
        <div class="footer-brand"><a class="brand brand-footer" href="#home"><span class="brand-emblem"><img src="/logo-president-university.png" alt="Logo President University" /></span><span class="brand-copy"><strong>PRESIDENT UNIVERSITY</strong><small>PEKANBARU CAMPUS</small></span></a><p>Where tomorrow's leaders come together.</p></div>
        <div class="footer-nav"><h3>{{ lang === 'id' ? 'Jelajahi' : 'Explore' }}</h3><a href="#about">{{ copy.nav[1] }}</a><a href="#programs">{{ copy.nav[2] }}</a><a href="#facilities">{{ copy.nav[4] }}</a><a href="#admission">{{ copy.nav[5] }}</a></div>
        <div class="footer-nav"><h3>{{ lang === 'id' ? 'Informasi Resmi' : 'Official Information' }}</h3><a href="https://pekanbaru.president.ac.id/" target="_blank" rel="noopener noreferrer">Website Kampus</a><a href="https://pekanbaru.president.ac.id/id/berita-acara" target="_blank" rel="noopener noreferrer">News & Events</a><a href="https://pekanbaru.president.ac.id/academic/scholarship" target="_blank" rel="noopener noreferrer">Scholarship</a></div>
        <div class="footer-nav"><h3>{{ lang === 'id' ? 'Ikuti Kami' : 'Follow Us' }}</h3><a :href="instagramUrl" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a :href="`mailto:${officialEmail}`">Email ↗</a><a :href="contactUrl" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a href="https://www.youtube.com/@presidentuniversity6255" target="_blank" rel="noopener noreferrer">YouTube ↗</a></div>
      </div>
      <div class="container footer-bottom"><span>© 2026 PSDKU President University Pekanbaru.</span><span>{{ copy.footer }}</span></div>
    </footer>

    <div class="floating-help">
      <div v-if="showContactMenu" class="help-popover">
        <strong>{{ copy.help }}</strong>
        <span>{{ lang === 'id' ? 'Pilih kanal untuk menghubungi kampus.' : 'Choose a channel to contact the campus.' }}</span>
        <a :href="contactUrl" target="_blank" rel="noopener noreferrer"><b class="contact-icon wa-icon">W</b> WhatsApp ↗</a>
        <a :href="instagramUrl" target="_blank" rel="noopener noreferrer"><b class="contact-icon ig-icon">◎</b> Instagram ↗</a>
        <a :href="`mailto:${officialEmail}`"><b class="contact-icon mail-icon">✉</b> Email ↗</a>
      </div>
      <button class="float-help-button" type="button" :aria-expanded="showContactMenu" aria-label="Contact options" @click="showContactMenu = !showContactMenu"><span>{{ showContactMenu ? '×' : '?' }}</span></button>
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap');
:root{font-family:'DM Sans',sans-serif;color:#202b3b;background:#fff;font-synthesis:none;text-rendering:optimizeLegibility;--navy:#0d2038;--navy2:#142d4d;--red:#b51f32;--red2:#951829;--blue:#31577f;--muted:#667386;--line:#e4e8ee;--soft:#f4f6f8;--serif:'Playfair Display',Georgia,serif}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:95px}body{margin:0;min-width:320px}a{color:inherit}button{font:inherit}.container{width:min(1200px,calc(100% - 64px));margin:0 auto}
.topbar{background:var(--navy);color:#eaf0f7;font-size:11px;letter-spacing:.075em}.topbar-inner{min-height:39px;display:flex;align-items:center;justify-content:space-between;gap:20px}.topbar-right{display:flex;align-items:center;gap:14px;letter-spacing:0}.topbar a{color:#eaf0f7;text-decoration:none}.topbar a:hover{color:#fff;text-decoration:underline}.top-divider{opacity:.45}.language-switch{display:flex;gap:4px}.language-switch button{width:34px;height:34px;display:grid;place-items:center;border:1px solid #ffffff45;color:#d9e3ef;background:transparent;border-radius:50%;padding:0;cursor:pointer;transition:.2s}.language-switch button.active{background:#fff;color:var(--navy);border-color:#fff;box-shadow:0 2px 10px #0002}.language-switch button:hover{background:#ffffff20}.language-switch button.active:hover{background:#fff}.flag{font-size:18px;line-height:1}
.main-header{height:86px;background:#fff;position:sticky;top:0;z-index:30;box-shadow:0 4px 20px #0d20380d}.header-inner{height:100%;display:flex;align-items:center;justify-content:space-between}.brand{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--navy)}.brand-emblem{width:42px;height:48px;display:block;flex:0 0 auto}.brand-emblem img{width:100%;height:100%;object-fit:contain;display:block}.brand-copy{display:flex;flex-direction:column;gap:5px}.brand-copy strong{font:800 13px 'Manrope',sans-serif;letter-spacing:.09em}.brand-copy small{font-size:9px;letter-spacing:.2em;color:#657286}.main-nav{display:flex;align-items:center;gap:21px;height:100%}.main-nav>a{font:600 11px 'Manrope',sans-serif;text-decoration:none;color:#334156;transition:.2s}.main-nav>a:hover{color:var(--red)}.main-nav>a.active{color:var(--red);position:relative}.main-nav>a.active:after{content:"";position:absolute;left:0;right:0;bottom:-31px;height:3px;background:var(--red)}.menu-toggle{display:none}
.hero{height:min(760px,calc(100vh - 125px));min-height:620px;position:relative;overflow:hidden;background:var(--navy)}.hero-slide{position:absolute;inset:0;opacity:0;transition:opacity 1s ease}.hero-slide.active{opacity:1}.hero-slide img{width:100%;height:100%;object-fit:cover;object-position:center 48%;filter:saturate(.78)}.hero-overlay{position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,22,41,.94) 0%,rgba(9,28,50,.83) 42%,rgba(9,28,50,.34) 100%),linear-gradient(0deg,rgba(5,17,32,.45),transparent 50%)}.hero-content{position:relative;z-index:2;height:100%;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding-top:30px;padding-bottom:35px;color:#fff}.hero-kicker,.eyebrow{font:700 10px 'Manrope',sans-serif;letter-spacing:.19em;text-transform:uppercase;color:var(--red)}.hero-kicker{color:#f0c1c6;display:flex;align-items:center;gap:10px;margin-bottom:22px}.hero-kicker span{width:25px;height:2px;background:#e36b76}.hero h1{font:800 clamp(42px,5.4vw,76px)/1.07 'Manrope',sans-serif;letter-spacing:-.055em;margin:0;max-width:850px}.hero h1 em,.section-heading h2 em,.admission-intro h2 em,.contact-layout h2 em{font:italic 500 1.04em/1.2 var(--serif);letter-spacing:-.04em}.hero-content>p{font-size:16px;line-height:1.9;max-width:660px;color:#e3eaf2;margin:27px 0 30px}.hero-actions{display:flex;gap:13px;flex-wrap:wrap}.button{display:inline-flex;align-items:center;justify-content:center;gap:20px;min-height:54px;padding:0 23px;text-decoration:none;font:700 12px 'Manrope',sans-serif;border:1px solid transparent;transition:.2s}.button-red{background:var(--red);color:white}.button-red:hover{background:var(--red2);transform:translateY(-2px)}.button-outline{border-color:#ffffff91;color:#fff;background:#ffffff0b}.button-outline:hover{background:#fff;color:var(--navy)}.button-light{background:#fff;color:var(--navy)}.button-light:hover{background:#f2e9e9;transform:translateY(-2px)}.hero-bottom{position:absolute;bottom:28px;left:0;right:0;display:flex;align-items:center;justify-content:space-between}.hero-location{font-size:12px;color:#edf2f8}.hero-location i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e67d87;margin-right:12px}.hero-controls{display:flex;align-items:center;gap:8px}.hero-controls button{width:20px;height:3px;border:0;background:#ffffff70;padding:0;cursor:pointer}.hero-controls button.active{width:38px;background:#fff}.hero-controls span{font:600 12px 'Manrope',sans-serif;margin-left:12px}.hero-controls b{opacity:.5;margin:0 5px}
.intro-strip{background:#f5f6f8;border-bottom:1px solid var(--line)}.intro-grid{display:grid;grid-template-columns:220px 1fr auto;gap:38px;align-items:center;padding-top:35px;padding-bottom:35px}.intro-label{font:800 10px/1.8 'Manrope',sans-serif;letter-spacing:.15em;color:var(--red)}.intro-grid p{margin:0;max-width:680px;font-size:14px;line-height:1.8;color:#526074}.text-link{display:inline-flex;align-items:center;gap:12px;text-decoration:none;color:var(--red);font:700 11px 'Manrope',sans-serif;border-bottom:1px solid #b51f3235;padding-bottom:7px}.text-link:hover{color:var(--red2);border-color:var(--red2)}
.section{padding:105px 0}.about-section{padding-bottom:45px}.history-org-section{padding-top:45px}.about-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:90px;align-items:start}.section-heading h2{font:800 clamp(33px,3.7vw,51px)/1.17 'Manrope',sans-serif;letter-spacing:-.05em;color:var(--navy);margin:18px 0 0}.section-heading h2 em{color:var(--red)}.heading-rule{height:3px;width:56px;background:var(--red);margin-top:27px}.about-copy{padding-top:26px}.about-copy p{font-size:14px;line-height:1.95;color:#647185;margin:0 0 19px}.about-copy .lead{font-size:19px;line-height:1.65;color:#23344b;font-weight:600}.about-copy .text-link{margin-top:9px}.vision-panel{margin-top:85px;background:var(--navy);color:#fff;padding:54px 64px;display:grid;grid-template-columns:90px 1fr;gap:30px;align-items:start;position:relative;overflow:hidden}.vision-panel:after{content:"";position:absolute;width:330px;height:330px;border:1px solid #ffffff13;border-radius:50%;right:-95px;top:-130px;box-shadow:0 0 0 35px #ffffff08,0 0 0 70px #ffffff05}.vision-icon{width:64px;height:64px;border:1px solid #ffffff50;border-radius:50%;display:grid;place-items:center;font-size:28px;color:#e7a1a8}.eyebrow.light{color:#eaa0a8}.vision-panel h3{font:700 32px/1.3 'Manrope',sans-serif;letter-spacing:-.04em;margin:14px 0}.vision-panel h3 em{font:italic 500 1.05em var(--serif);color:#e7a1a8}.vision-panel p{max-width:720px;color:#d4dce6;font-size:13px;line-height:1.85}.mission-list{max-width:760px;padding-left:18px;margin:15px 0;color:#d4dce6;font-size:11px;line-height:1.8}.mission-list li{padding:3px 0}.vision-panel a{display:inline-block;margin-top:8px;color:#fff;font:700 11px 'Manrope',sans-serif;text-decoration:none;border-bottom:1px solid #ffffff70;padding-bottom:6px}
.section-topline{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;margin-bottom:45px}.section-description{max-width:440px;margin:0 0 4px;color:#657286;font-size:13px;line-height:1.9}.programs-section{background:#f6f7f9}.program-grid{display:grid;grid-template-columns:1fr 1fr;gap:26px}.program-card{background:#fff;display:grid;grid-template-columns:44% 56%;min-height:300px;box-shadow:0 10px 35px #10233c08}.image-button{border:0;padding:0;display:block;position:relative;overflow:hidden;background:#e9edf2;cursor:default;text-align:left}.image-button img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .55s ease}.image-button:hover img{transform:scale(1.025)}.program-visual{min-height:300px}.program-visual img{position:absolute;inset:0}.program-number{position:absolute;left:18px;top:18px;color:white;background:var(--red);padding:7px 10px;font:700 11px 'Manrope',sans-serif}.zoom-hint{display:none}.program-info{padding:28px 26px;display:flex;flex-direction:column;align-items:flex-start}.program-info .eyebrow{font-size:9px}.program-info h3{font:800 22px 'Manrope',sans-serif;color:var(--navy);margin:13px 0 10px}.program-info p{font-size:12px;line-height:1.85;color:#647185;margin:0 0 20px}.program-info .text-link{margin-top:auto}.section-footnote{font-size:10px;line-height:1.7;color:#8a94a3;margin:24px 0 0}
.leadership-section{background:#fff}.leader-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}.leader-card{background:#f5f6f8;min-width:0}.leader-photo{width:100%;height:360px;cursor:zoom-in}.leader-photo img{object-fit:cover;object-position:center 25%}.leader-info{padding:23px 22px 25px;min-height:108px}.leader-info h3{font:700 16px/1.4 'Manrope',sans-serif;color:var(--navy);margin:0 0 8px}.leader-info p{font-size:11px;line-height:1.6;color:#687589;margin:0}
.facilities-section{background:#f5f6f8}.facility-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:20px}.facility-card{grid-column:span 2;background:#fff}.facility-card:nth-child(1),.facility-card:nth-child(2){grid-column:span 3}.facility-image{width:100%;height:230px;cursor:zoom-in}.facility-image img{object-fit:cover}.facility-caption{padding:19px 20px 22px}.facility-caption>div{display:flex;gap:12px;align-items:center}.facility-caption>div>span{font:700 10px 'Manrope',sans-serif;color:var(--red)}.facility-caption h3{font:700 14px 'Manrope',sans-serif;color:var(--navy);margin:0}.facility-caption p{font-size:11px;color:#758195;line-height:1.6;margin:9px 0 0}
.admission-section{background:var(--navy);padding:100px 0;color:#fff}.admission-layout{display:grid;grid-template-columns:.9fr 1.1fr;gap:95px}.admission-intro h2,.contact-layout h2{font:800 clamp(34px,4vw,51px)/1.18 'Manrope',sans-serif;letter-spacing:-.05em;margin:18px 0}.admission-intro h2 em,.contact-layout h2 em{color:#e9a0a8}.admission-intro p,.contact-layout>div>p{font-size:13px;line-height:1.9;color:#d3dce7;max-width:450px;margin:0 0 28px}.admission-list{border-top:1px solid #ffffff35}.admission-item{display:grid;grid-template-columns:35px 1fr 20px;gap:18px;padding:21px 0;border-bottom:1px solid #ffffff35;align-items:start}.admission-item>span:first-child{color:#e9a0a8;font:700 11px 'Manrope',sans-serif}.admission-item h3{font:700 15px 'Manrope',sans-serif;margin:0 0 6px}.admission-item p{font-size:11px;line-height:1.6;color:#c5d0de;margin:0}.admission-arrow{color:#e9a0a8}.scholarship-note{padding:24px;background:#ffffff0e;margin-top:24px;border:1px solid #ffffff25}.scholarship-note strong{font:700 13px 'Manrope',sans-serif}.scholarship-note p{font-size:11px;color:#c5d0de;line-height:1.6}.scholarship-note a{color:#fff;font:700 10px 'Manrope',sans-serif;text-decoration:none;border-bottom:1px solid #ffffff80;padding-bottom:5px}
.news-section{background:#fff}.news-intro{margin:-25px 0 28px;max-width:500px}.all-news{margin-bottom:8px}.news-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.news-card{background:#f5f6f8}.news-image{height:205px;width:100%;cursor:zoom-in}.news-image img{object-fit:cover}.news-info{padding:22px 22px 25px}.news-info time{font:700 9px 'Manrope',sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--red)}.news-info h3{font:700 16px/1.45 'Manrope',sans-serif;color:var(--navy);margin:11px 0}.news-info p{font-size:11px;line-height:1.7;color:#6d7889;min-height:56px}.news-info .text-link{margin-top:8px}
.video-section{background:#f5f6f8}.video-frame{width:100%;aspect-ratio:16/9;max-height:650px;background:#0a1728;box-shadow:0 18px 50px #10233c16}.video-frame iframe{width:100%;height:100%;border:0}.video-channel{margin-top:22px}
.contact-section{background:linear-gradient(110deg,#0b1c32,#193756);padding:100px 0;color:#fff;position:relative;overflow:hidden;isolation:isolate}.contact-section:before{content:'';position:absolute;inset:0;z-index:-1;opacity:.22;background:repeating-linear-gradient(90deg,transparent 0 64px,#6e9cc8 65px,transparent 66px 130px),repeating-linear-gradient(0deg,transparent 0 64px,#6e9cc8 65px,transparent 66px 130px);mask-image:linear-gradient(90deg,#000,transparent 75%);animation:circuitMove 18s linear infinite}.contact-section:after{content:'';position:absolute;right:8%;top:18%;width:190px;height:190px;border:1px solid #8bb7e055;border-radius:50%;box-shadow:0 0 0 22px #8bb7e018,0 0 0 48px #8bb7e010;z-index:-1;animation:techPulse 5s ease-in-out infinite}.contact-layout{display:grid;grid-template-columns:1fr 1fr;gap:85px;align-items:center}.contact-layout>div>p{max-width:480px}.contact-card{background:#fff;color:var(--navy);padding:34px 38px;box-shadow:0 20px 50px #0002}.contact-row{display:grid;grid-template-columns:140px 1fr;gap:18px;padding:15px 0;border-bottom:1px solid var(--line)}.contact-row>span{font:700 10px 'Manrope',sans-serif;color:#8390a1;text-transform:uppercase;letter-spacing:.08em}.contact-row strong{font:600 12px/1.7 'Manrope',sans-serif;overflow-wrap:anywhere}.contact-row a{color:var(--navy);text-decoration:none}.contact-row a:hover{color:var(--red)}.contact-actions{display:flex;align-items:center;gap:20px;flex-wrap:wrap;margin-top:24px}.contact-actions .button{min-height:46px;font-size:10px}.contact-map{font:700 10px 'Manrope',sans-serif;color:var(--red);text-decoration:none}
.footer{background:#08172a;color:#dce4ed;padding:58px 0 22px;position:relative;isolation:isolate}.footer-tech:before{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 12% 20%,#315b8055,transparent 34%),radial-gradient(ellipse at 82% 75%,#1c527755,transparent 38%),linear-gradient(115deg,#071629,#102b49 58%,#0a1d33)}.footer-tech:after{content:'';position:absolute;inset:0;z-index:-1;opacity:.55;background:radial-gradient(circle at 12% 28%,#a8c9e955 0 2px,transparent 3px),radial-gradient(circle at 38% 72%,#a8c9e944 0 2px,transparent 3px),radial-gradient(circle at 68% 24%,#a8c9e955 0 2px,transparent 3px),radial-gradient(circle at 88% 68%,#a8c9e944 0 2px,transparent 3px),linear-gradient(125deg,transparent 18%,#8bb7df16 18.1%,transparent 18.4%,transparent 48%,#8bb7df18 48.1%,transparent 48.4%,transparent 78%,#8bb7df14 78.1%,transparent 78.4%);background-size:100% 100%;animation:footerGlow 12s ease-in-out infinite alternate}.footer-main{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:45px;padding-bottom:45px}.brand-footer{color:#fff}.brand-footer .brand-copy small{color:#aebccc}.footer-brand>p{font-size:11px;color:#aebccc;margin-top:20px}.footer-nav{display:flex;flex-direction:column;gap:12px}.footer-nav h3{font:700 11px 'Manrope',sans-serif;color:#fff;margin:0 0 5px}.footer-nav a{font-size:10px;color:#aebccc;text-decoration:none}.footer-nav a:hover{color:white}.footer-bottom{border-top:1px solid #ffffff24;padding-top:20px;display:flex;justify-content:space-between;gap:20px;font-size:9px;color:#9eacbd}
.floating-help{position:fixed;right:22px;bottom:22px;z-index:40;display:flex;flex-direction:column;gap:10px;align-items:flex-end}.float-help-button{width:52px;height:52px;border:0;border-radius:50%;display:grid;place-items:center;background:var(--red);color:white;box-shadow:0 8px 24px #0b1c3240;cursor:pointer}.float-help-button span{font:700 23px 'Manrope',sans-serif}.help-popover{width:220px;background:white;padding:16px 18px;border-radius:10px;box-shadow:0 10px 35px #0b1c3230;display:flex;flex-direction:column;gap:10px;margin-bottom:3px}.help-popover strong{font:700 12px 'Manrope',sans-serif;color:var(--navy)}.help-popover>span{font-size:10px;line-height:1.5;color:#6c7788}.help-popover a{display:flex;align-items:center;gap:9px;font:700 10px 'Manrope',sans-serif;color:var(--navy);text-decoration:none;padding:7px 0;border-top:1px solid var(--line)}.help-popover a:hover{color:var(--red)}.contact-icon{width:23px;height:23px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:12px}.wa-icon{background:#16865b}.ig-icon{background:#a43b78}.mail-icon{background:var(--navy2)}
.lightbox{position:fixed;inset:0;z-index:100;background:#071526ed;display:flex;align-items:center;justify-content:center;padding:50px}.lightbox img{max-width:min(1100px,94vw);max-height:88vh;object-fit:contain;box-shadow:0 20px 70px #0008}.lightbox-close{position:absolute;top:18px;right:25px;border:0;background:transparent;color:#fff;font-size:40px;cursor:pointer}
.history-section{margin-top:0;padding-top:0;border-top:1px solid var(--line)}.timeline{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;margin:35px 0 28px;position:relative}.timeline:before{content:'';position:absolute;top:16px;left:4%;right:4%;height:1px;background:#d9dfe7}.timeline article{position:relative;padding:0 18px 0 0}.timeline article:before{content:'';display:block;width:10px;height:10px;border-radius:50%;background:var(--red);border:4px solid #f4e5e7;position:relative;z-index:1;margin:11px 0 20px}.timeline article>span{font:800 19px 'Manrope',sans-serif;color:var(--red)}.timeline h3{font:700 13px 'Manrope',sans-serif;color:var(--navy);margin:9px 0}.timeline p{font-size:10px;line-height:1.7;color:#6c7788;margin:0}.history-link{margin-left:20px}.student-org{margin-top:85px;padding:55px;background:linear-gradient(110deg,#0d2038ed,#17385bed),url('/images/facility-computer-lab.jpg') center/cover no-repeat;color:white}.student-org .section-heading h2{color:white}.student-org .section-heading h2 em{color:#eaa0a8}.student-org .section-description{color:#d0dbe7}.org-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}.org-card{display:grid;grid-template-columns:65px 1fr;gap:20px;padding:25px;background:#ffffff12;border:1px solid #ffffff2b;backdrop-filter:blur(4px)}.org-mark{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:#b51f32;color:white;font:800 19px 'Manrope',sans-serif}.org-is{background:#31577f}.org-card .eyebrow{color:#f1a6ad}.org-card h3{font:700 15px/1.45 'Manrope',sans-serif;color:#fff;margin:9px 0}.org-card p{font-size:11px;line-height:1.75;color:#d7e0e9;margin:0 0 15px}.org-card a{font:700 10px 'Manrope',sans-serif;color:#fff;text-decoration:none;border-bottom:1px solid #ffffff80;padding-bottom:5px}.student-org .section-footnote{color:#d1dbe6}
@media(max-width:1100px){.main-nav{gap:13px}.main-nav>a{font-size:10px}.program-card{grid-template-columns:1fr}.program-visual{height:250px;min-height:0}.program-info{min-height:250px}.about-layout,.admission-layout,.contact-layout{gap:50px}}
@media(max-width:820px){.container{width:min(100% - 40px,680px)}.topbar-inner{padding:8px 0;align-items:flex-start}.topbar-right{gap:8px;flex-wrap:wrap;justify-content:flex-end}.topbar-inner>span{max-width:40%;line-height:1.5}.main-header{height:75px}.menu-toggle{display:flex;width:42px;height:42px;border:1px solid var(--line);background:white;flex-direction:column;justify-content:center;gap:5px;padding:10px;cursor:pointer}.menu-toggle span{height:2px;background:var(--navy);width:100%}.main-nav{display:none;position:absolute;top:75px;left:0;right:0;height:auto;padding:16px 22px 22px;background:white;box-shadow:0 12px 20px #0b1c3217;flex-direction:column;align-items:stretch;gap:0}.main-nav.is-open{display:flex}.main-nav>a{padding:13px 4px;border-bottom:1px solid var(--line);font-size:12px}.main-nav>a.active:after{bottom:5px;left:4px;right:auto;width:28px}.hero{min-height:610px;height:calc(100vh - 110px)}.hero h1{font-size:clamp(39px,8vw,62px)}.hero-content>p{font-size:14px;max-width:560px}.intro-grid{grid-template-columns:1fr;gap:13px}.intro-grid p{max-width:none}.intro-grid .text-link{justify-self:start}.section{padding:78px 0}.about-layout,.admission-layout,.contact-layout{grid-template-columns:1fr;gap:35px}.about-copy{padding-top:0}.vision-panel{margin-top:55px;padding:38px 30px;grid-template-columns:55px 1fr;gap:20px}.vision-icon{width:48px;height:48px}.section-topline{align-items:flex-start;flex-direction:column;gap:17px;margin-bottom:30px}.section-description{max-width:600px}.program-grid{gap:18px}.leader-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.leader-photo{height:300px}.facility-grid{grid-template-columns:repeat(2,1fr)}.facility-card,.facility-card:nth-child(1),.facility-card:nth-child(2){grid-column:span 1}.facility-image{height:190px}.news-grid{gap:15px}.news-image{height:160px}.news-info{padding:18px}.footer-main{grid-template-columns:1fr 1fr;gap:32px}.timeline{grid-template-columns:1fr;gap:20px}.timeline:before{top:10px;bottom:10px;left:5px;right:auto;width:1px;height:auto}.timeline article{display:grid;grid-template-columns:65px 1fr;gap:10px;padding:0}.timeline article:before{position:absolute;left:0;top:1px}.timeline article>span{padding-left:22px}.timeline article>div{padding-left:10px}.student-org{padding:35px 25px}.org-grid{grid-template-columns:1fr}}
@media(max-width:560px){.container{width:calc(100% - 32px)}.topbar{font-size:9px}.topbar-inner{gap:8px}.topbar-inner>span{max-width:33%}.topbar-right{font-size:9px;gap:6px}.top-divider{display:none}.language-switch button{padding:3px 6px}.brand-emblem{width:34px;height:40px}.brand-copy strong{font-size:10px}.brand-copy small{font-size:8px}.hero{min-height:590px}.hero-overlay{background:linear-gradient(90deg,rgba(7,22,41,.92),rgba(9,28,50,.48)),linear-gradient(0deg,rgba(5,17,32,.4),transparent 50%)}.hero h1{font-size:39px}.hero-content>p{font-size:13px;line-height:1.75;margin:22px 0}.button{min-height:49px;padding:0 15px;font-size:10px}.hero-bottom{bottom:22px}.hero-location{font-size:10px}.hero-controls span{font-size:10px}.section{padding:65px 0}.section-heading h2{font-size:34px}.about-copy .lead{font-size:16px}.about-copy p{font-size:12px}.vision-panel{grid-template-columns:1fr;padding:30px 24px;gap:16px}.vision-panel h3{font-size:26px}.program-grid{grid-template-columns:1fr}.program-card{grid-template-columns:42% 58%;min-height:290px}.program-visual{height:100%;min-height:290px}.program-info{padding:20px 16px;min-height:290px}.program-info h3{font-size:18px}.program-info p{font-size:10px}.leader-grid{grid-template-columns:1fr 1fr;gap:12px}.leader-photo{height:240px}.leader-info{padding:15px;min-height:105px}.leader-info h3{font-size:12px}.leader-info p{font-size:10px}.facility-grid{gap:12px}.facility-image{height:145px}.facility-caption{padding:13px}.facility-caption>div{gap:7px}.facility-caption h3{font-size:11px}.facility-caption p{font-size:10px}.admission-section,.contact-section{padding:70px 0}.admission-intro h2,.contact-layout h2{font-size:35px}.contact-card{padding:22px 18px}.contact-row{grid-template-columns:1fr;gap:5px}.news-grid{grid-template-columns:1fr}.news-image{height:210px}.news-info{padding:20px}.news-info p{min-height:0}.video-frame{aspect-ratio:16/9}.footer-main{grid-template-columns:1fr 1fr;gap:25px}.student-org{padding:28px 18px}.org-card{grid-template-columns:48px 1fr;padding:18px 14px;gap:13px}.org-mark{width:44px;height:44px;font-size:15px}.history-section{margin-top:60px;padding-top:55px}.history-link{margin:15px 0 0}.floating-help{right:12px;bottom:12px}.float-help-button{width:46px;height:46px}.footer-brand{grid-column:1/-1}.footer-bottom{flex-direction:column;gap:8px}.floating-help{right:12px;bottom:12px}.float-call,.float-wa{width:43px;height:43px}.help-popover{width:190px}.lightbox{padding:18px}.lightbox img{max-width:96vw;max-height:86vh}}

/* Academic profile layout */
.academic-subheading{margin:42px 0 20px}.academic-subheading h3{font:700 20px 'Manrope',sans-serif;color:var(--navy);margin:8px 0 0}.rector-feature{display:grid;grid-template-columns:1.2fr .8fr;min-height:340px;background:#f4f6f8;margin:32px 0 50px;overflow:hidden}.rector-copy{padding:42px 48px;align-self:center}.rector-copy h3{font:800 clamp(24px,3vw,36px)/1.2 'Manrope',sans-serif;color:var(--navy);margin:15px 0 8px}.rector-role{font:700 13px 'Manrope',sans-serif;color:var(--red);margin:0 0 18px}.rector-copy>p:not(.rector-role){max-width:620px;font-size:13px;line-height:1.85;color:#687589}.rector-photo{min-height:340px;background:#e8edf2;overflow:hidden}.rector-photo img{width:100%;height:100%;min-height:340px;object-fit:cover;object-position:center 20%;transition:transform .5s ease}.rector-feature:hover .rector-photo img{transform:scale(1.035)}.leader-grid-campus{grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.leader-photo{cursor:default}.leader-photo img{transition:transform .45s ease}.leader-card:hover .leader-photo img,.lecturer-card:hover .lecturer-photo img{transform:scale(1.035)}.lecturers-heading{margin-top:54px}.lecturer-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.lecturer-card{background:#f5f6f8;overflow:hidden}.lecturer-photo{height:260px;background:#e7edf3;overflow:hidden}.lecturer-photo img{width:100%;height:100%;object-fit:cover;object-position:center 22%;transition:transform .45s ease}.lecturer-photo-empty{display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#edf1f5,#dfe7ef);color:#8190a2;font:600 11px 'Manrope',sans-serif;letter-spacing:.03em}.lecturer-info{padding:17px 19px}.lecturer-info h4{font:700 14px/1.45 'Manrope',sans-serif;color:var(--navy);margin:0 0 5px}.lecturer-info p{font-size:11px;color:#718096;margin:0}.academic-links{display:flex;gap:22px;flex-wrap:wrap;margin-top:22px}.academic-links a{font:700 10px 'Manrope',sans-serif;color:var(--red);text-decoration:none;border-bottom:1px solid #bd263855;padding-bottom:5px}.academic-note{font-size:10px;color:#8792a2;margin-top:14px;line-height:1.7}
/* History photos */
.history-photos{display:grid;grid-template-columns:1.25fr .75fr;gap:18px;margin:34px 0 12px}.history-photo{position:relative;height:245px;overflow:hidden;margin:0;background:#e8edf2}.history-photo img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}.history-photo:hover img{transform:scale(1.045)}.history-photo:after{content:'';position:absolute;inset:35% 0 0;background:linear-gradient(transparent,#08172bd9)}.history-photo figcaption{position:absolute;z-index:1;left:20px;right:20px;bottom:18px;display:flex;align-items:center;gap:13px;color:white}.history-photo figcaption>span{font:800 24px 'Manrope',sans-serif;color:#f1a0aa}.history-photo figcaption strong,.history-photo figcaption small{display:block}.history-photo figcaption strong{font:700 13px 'Manrope',sans-serif}.history-photo figcaption small{font-size:10px;color:#d9e2eb;margin-top:4px}
@keyframes circuitMove{from{background-position:0 0,0 0}to{background-position:130px 0,0 130px}}@keyframes footerGlow{from{opacity:.32;transform:translateY(0)}to{opacity:.7;transform:translateY(-8px)}}@keyframes techPulse{0%,100%{transform:scale(.96);opacity:.6}50%{transform:scale(1.06);opacity:1}}
main section[id]{scroll-margin-top:105px}
@media(max-width:800px){.about-section{padding-bottom:35px}.history-org-section{padding-top:35px}.rector-feature{grid-template-columns:1fr}.rector-copy{padding:30px 25px}.rector-photo{min-height:290px;height:290px}.rector-photo img{min-height:290px}.leader-grid-campus,.lecturer-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.history-photos{grid-template-columns:1fr}.history-photo{height:210px}}
@media(max-width:520px){.leader-grid-campus,.lecturer-grid{grid-template-columns:1fr 1fr;gap:12px}.leader-photo{height:230px}.lecturer-photo{height:190px}.lecturer-info{padding:13px}.lecturer-info h4{font-size:12px}.rector-copy{padding:25px 20px}.history-photo{height:185px}}
</style>
