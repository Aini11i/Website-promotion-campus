<script setup>
import { contactUrl, instagramUrl, officialEmail } from '../data/contactInfo'

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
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
</template>
