<script setup>
import { computed, ref } from 'vue'
import { navHrefs } from '../data/content'

const props = defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
  activeSection: { type: String, required: true },
})
const emit = defineEmits(['set-language', 'navigate'])

const menuOpen = ref(false)
const navItems = computed(() => props.copy.nav.map((label, i) => ({ label, href: navHrefs[i] })))

function setLanguage(value) { emit('set-language', value); menuOpen.value = false }
</script>

<template>
  <!-- Tanpa div pembungkus: header sticky harus anak langsung .site-shell -->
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
        <a v-for="item in navItems" :key="item.href" :href="item.href" :class="{ active: activeSection === item.href.slice(1) }" @click="emit('navigate', item.href.slice(1)); menuOpen = false">{{ item.label }}</a>
      </nav>
    </div>
  </header>
</template>
