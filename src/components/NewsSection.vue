<script setup>
import { computed } from 'vue'
import { getNews } from '../data/content'

const props = defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})

const news = computed(() => getNews(props.lang))
</script>

<template>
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
</template>
