<script setup>
import { ref } from 'vue'
import { contactUrl, instagramUrl, officialEmail } from '../data/contactInfo'

defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})

const showContactMenu = ref(false)
</script>

<template>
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
</template>
