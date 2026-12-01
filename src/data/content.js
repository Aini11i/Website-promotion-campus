// Semua teks & data halaman. Dipindah apa adanya dari App.vue lama.
// Setiap fungsi menerima lang ('id' | 'en').

export const getSlides = ((lang) => [
  // Slide 1: foto depan President University (tetap sebagai awalan)
  {
    image: '/images/hero-welcome.jpg',
    kicker: lang === 'id' ? 'PENDIDIKAN UNTUK MASA DEPAN' : 'EDUCATION FOR THE FUTURE',
    title: lang === 'id' ? 'Membangun Masa Depan' : 'Building the Future',
    emphasis: lang === 'id' ? 'Melalui Pendidikan' : 'Through Education',
    description: lang === 'id'
      ? 'Kembangkan potensi, perluas wawasan, dan persiapkan diri menghadapi dunia yang terus berkembang bersama PSDKU President University Pekanbaru.'
      : 'Develop your potential, broaden your perspective, and prepare for a changing world with PSDKU President University Pekanbaru.',
  },
  {
    image: '/images/facility-lobby&reception.jpg',
    kicker: lang === 'id' ? 'LOBBY & RESEPSI' : 'LOBBY & RECEPTION',
    title: lang === 'id' ? 'Selamat Datang di' : 'Welcome to',
    emphasis: lang === 'id' ? 'Kampus Kami' : 'Our Campus',
    description: lang === 'id'
      ? 'Area penerimaan dan informasi yang menyambut calon mahasiswa, tamu, dan keluarga di PSDKU President University Pekanbaru.'
      : 'A reception and information area welcoming prospective students, guests, and families at PSDKU President University Pekanbaru.',
  },
  {
    image: '/images/facility-classroom.jpg',
    kicker: lang === 'id' ? 'RUANG KELAS' : 'CLASSROOM',
    title: lang === 'id' ? 'Ruang Belajar yang' : 'Learning Spaces That',
    emphasis: lang === 'id' ? 'Nyaman & Kondusif' : 'Feel Comfortable',
    description: lang === 'id'
      ? 'Ruang pembelajaran yang mendukung kegiatan akademik, diskusi, dan kolaborasi antar mahasiswa.'
      : 'Learning spaces that support academic activities, discussion, and collaboration among students.',
  },
  {
    image: '/images/facility-computer-lab.jpg',
    kicker: lang === 'id' ? 'LABORATORIUM KOMPUTER' : 'COMPUTER LABORATORY',
    title: lang === 'id' ? 'Praktik Langsung di' : 'Hands-On Practice in',
    emphasis: lang === 'id' ? 'Laboratorium Komputer' : 'the Computer Lab',
    description: lang === 'id'
      ? 'Area praktik untuk mendukung pembelajaran di bidang komputasi dan teknologi digital.'
      : 'A practice area supporting learning in computing and digital technology.',
  },
  {
    image: '/images/facility-library.jpg',
    kicker: lang === 'id' ? 'PERPUSTAKAAN' : 'LIBRARY',
    title: lang === 'id' ? 'Perluas Wawasan di' : 'Broaden Your Mind in',
    emphasis: lang === 'id' ? 'Perpustakaan Kampus' : 'the Campus Library',
    description: lang === 'id'
      ? 'Area belajar dan membaca yang tenang untuk menunjang kebutuhan akademik mahasiswa.'
      : 'A quiet study and reading area to support students’ academic needs.',
  },
  {
    image: '/images/facility-lounge.jpg',
    kicker: 'STUDENT LOUNGE',
    title: lang === 'id' ? 'Berdiskusi dan' : 'Connect and',
    emphasis: lang === 'id' ? 'Bertumbuh Bersama' : 'Grow Together',
    description: lang === 'id'
      ? 'Ruang santai untuk berdiskusi, berkumpul, dan menjalankan aktivitas mahasiswa.'
      : 'A relaxed space for discussion, gatherings, and student activities.',
  },
])

export const getCopy = ((lang) => lang === 'id' ? {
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

export const getRector = ((lang) => ({
  name: 'Handa S. Abidin, S.H., LL.M., Ph.D.',
  role: lang === 'id' ? 'Rektor President University' : 'Rector of President University',
  image: '/images/rector.jpg',
  description: 'Rektor President University yang mendukung pengembangan PSDKU Pekanbaru sebagai bagian dari perluasan akses pendidikan tinggi. Dalam sambutannya, beliau berharap kampus ini dapat menggali kekuatan dan potensi yang ada di Pekanbaru.',
}))

export const getCampusLeaders = ((lang) => [
  { name: 'Dinarti Tarigan, BBA, MBA, Ph.D. (Cand.)', role: lang === 'id' ? 'Direktur PSDKU President University Pekanbaru' : 'Director of PSDKU President University Pekanbaru', image: '/images/team-director.jpg' },
  { name: 'Prof. Dr. Ir. Wiranto Herry Utomo, M.Kom.', role: lang === 'id' ? 'Dekan Fakultas Ilmu Komputer' : 'Dean of the Faculty of Computer Science', image: '/images/team-dean.jpg' },
  { name: 'Arif Hardi, S.T., M.Sc.', role: lang === 'id' ? 'Ketua Program Studi Informatika & Sistem Informasi' : 'Head of Informatics & Information Systems Study Programs', image: '/images/team-head-it.jpg' },
])

export const getLecturers = ((lang) => [
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
  { name: 'Shella Eldwina Fitri, S.T., M.Eng.', role: lang === 'id' ? 'Dosen' : 'Lecturer', image: 'https://pekanbaru.president.ac.id/upload/en/our_lecturer/dosen%20shella.jpg' },
  { name: '', role: '', image: '' },
  { name: '', role: '', image: '' },
])

export const getFacilities = ((lang) => [
  { name: 'Lobby & Reception', detail: lang === 'id' ? 'Area penerimaan dan informasi kampus.' : 'Campus reception and information area.', image: '/images/facility-lobby&reception.jpg' },
  { name: lang === 'id' ? 'Ruang Kelas' : 'Classroom', detail: lang === 'id' ? 'Ruang pembelajaran untuk kegiatan akademik.' : 'Learning spaces for academic activities.', image: '/images/facility-classroom.jpg' },
  { name: lang === 'id' ? 'Laboratorium Komputer' : 'Computer Laboratory', detail: lang === 'id' ? 'Area praktik untuk mendukung pembelajaran komputasi.' : 'Practice area supporting computing education.', image: '/images/facility-computer-lab.jpg' },
  { name: lang === 'id' ? 'Perpustakaan' : 'Library', detail: lang === 'id' ? 'Area belajar dan membaca mahasiswa.' : 'Study and reading area for students.', image: '/images/facility-library.jpg' },
  { name: 'Student Lounge', detail: lang === 'id' ? 'Area diskusi dan aktivitas mahasiswa.' : 'Area for student discussion and activities.', image: '/images/facility-lounge.jpg' },
])

export const getNews = ((lang) => [
  { date: lang === 'id' ? '25 November 2026' : 'November 25, 2026', title: lang === 'id' ? 'President University Pekanbaru Gelar Career Seminar' : 'President University Pekanbaru Holds Career Seminar', text: lang === 'id' ? 'Seminar karier bertema penyelarasan potensi mahasiswa dengan kebutuhan industri.' : 'A career seminar on aligning student potential with industry needs.', image: '/images/facility-classroom.jpg', href: 'https://pekanbaru.president.ac.id/id/berita-acara' },
  { date: lang === 'id' ? '25 November 2026' : 'November 25, 2026', title: 'Essay Writing & LPDP Scholarship Guidance', text: lang === 'id' ? 'Kegiatan edukatif mengenai strategi penulisan esai dan panduan beasiswa LPDP.' : 'An educational session on essay writing strategies and LPDP scholarship guidance.', image: '/images/facility-lounge.jpg', href: 'https://pekanbaru.president.ac.id/news-events/5552-president-university-pekanbaru-hosts-essay-writing' },
  { date: lang === 'id' ? '02 Februari 2026' : 'February 02, 2026', title: lang === 'id' ? 'PUMA IT dan PUMA IS Gelar PRESFEST' : 'PUMA IT and PUMA IS Host PRESFEST', text: lang === 'id' ? 'Kegiatan mahasiswa dengan konsep Costume Party yang menjadi ruang untuk berkreasi, bekerja sama, dan mengembangkan kemampuan organisasi.' : 'A student event with a Costume Party concept, creating space to be creative, collaborate, and develop organizational skills.', image: 'https://pekanbaru.president.ac.id/upload/en/news_and_events/thumbnail/acde05c92f12a6e49ada8b9f9524a155.jpeg', href: 'https://pekanbaru.president.ac.id/news-events/1260-puma-it-and-puma-is-successfully-organized-presfes' },
])

export const navHrefs = ['#home', '#about', '#programs', '#leadership', '#facilities', '#admission', '#news', '#contact']
