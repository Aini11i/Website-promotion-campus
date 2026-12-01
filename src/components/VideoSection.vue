<script setup>
defineProps({
  lang: { type: String, required: true },
  copy: { type: Object, required: true },
})
</script>

<template>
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
</template>
