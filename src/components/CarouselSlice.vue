<template>
  <div class="slice__carousel slice">
    <div v-if="smallLabel" class="carouselHeadLabel">
      <p>{{ smallLabel }}</p>
    </div>
    <div class="carouselGrid">
      <figure v-for="(item, idx) in data" :key="idx" class="carouselGrid__card">
        <img :src="item.image.url" :alt="item.caption || ''" loading="lazy" />
        <figcaption v-if="item.caption">{{ item.caption }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: { type: Array, default: () => [] },
  smallLabel: { type: String, default: '' },
});
</script>

<style scoped>
.carouselHeadLabel {
  margin: 0 auto 3rem;
  max-width: 900px;
  text-align: center;
}
.carouselHeadLabel p {
  display: inline-block;
  background-color: #2c3a4b;
  color: #dfd2bc;
  font-family: special-elite, sans-serif;
  font-size: 2.2rem;
  padding: 0.8rem 2rem;
  transform: rotate(-1.5deg);
}
.carouselGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 3rem;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 3rem;
}
.carouselGrid__card {
  background: #202020;
  border: 6px solid #fff;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.24);
  overflow: hidden;
  transform: rotate(-1deg);
  transition: transform 0.25s ease;
}
.carouselGrid__card:nth-child(even) {
  transform: rotate(1.2deg);
}
.carouselGrid__card:hover {
  transform: rotate(0deg) scale(1.02);
}
.carouselGrid__card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}
.carouselGrid__card figcaption {
  padding: 1.2rem 1.6rem;
  color: #eae5da;
  font-family: figtree, sans-serif;
  font-size: 1.4rem;
}
</style>
