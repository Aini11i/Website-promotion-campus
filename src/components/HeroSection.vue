<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { getSlides } from '../data/content'

const props = defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})

const slides = computed(() => getSlides(props.lang))
const activeSlide = ref(0)
let carouselTimer

function nextSlide() { activeSlide.value = (activeSlide.value + 1) % slides.value.length }

onMounted(() => { carouselTimer = window.setInterval(nextSlide, 5500) })
onUnmounted(() => window.clearInterval(carouselTimer))
</script>

<template>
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
</template>
