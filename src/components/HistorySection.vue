<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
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
        <article class="org-card">
          <img class="org-logo" src="/images/puma-it.jpg" alt="Logo PUMA IT Pekanbaru" loading="lazy" />
          <div><span class="eyebrow">PUMA IT</span><h3>President University Major Association – Informatics</h3><p>{{ lang === 'id' ? 'Organisasi mahasiswa bidang Informatika yang mendukung pengembangan kemampuan teknologi, kreativitas, kolaborasi, dan kontribusi sosial mahasiswa.' : 'The Informatics student association supports technology skills, creativity, collaboration, and social contribution.' }}</p><a href="https://www.instagram.com/pumait_pku/" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Instagram PUMA IT' : 'PUMA IT Instagram' }} ↗</a></div></article>
        <article class="org-card">
          <img class="org-logo" src="/images/puma-is.jpg" alt="Logo PUMA IS Pekanbaru" loading="lazy" />
          <div><span class="eyebrow">PUMA IS</span><h3>President University Major Association – Information Systems</h3><p>{{ lang === 'id' ? 'Organisasi mahasiswa Sistem Informasi yang menjadi wadah aspirasi, pengembangan minat dan bakat, serta peningkatan soft skills dan hard skills.' : 'The Information Systems student association provides a platform for aspirations, interests, talents, and soft- and hard-skill development.' }}</p><a href="https://www.instagram.com/pumais_pku/" target="_blank" rel="noopener noreferrer">{{ lang === 'id' ? 'Instagram PUMA IS' : 'PUMA IS Instagram' }} ↗</a></div></article>
      </div>
      <p class="section-footnote">{{ lang === 'id' ? 'PUMA IT dan PUMA IS tercatat berkolaborasi menyelenggarakan PRESFEST di President University Pekanbaru.' : 'PUMA IT and PUMA IS are documented as collaborating on PRESFEST at President University Pekanbaru.' }}</p>
    </div>
  </section>
</template>
