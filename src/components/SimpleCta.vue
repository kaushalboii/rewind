<template>
  <router-link :to="url" class="simpleCta CtaComponent">
    <div>
      <p class="CtaComponent--noIcon">{{ title }}</p>
      <div class="CtaComponent--noIcon__overlay">
        <p class="CtaComponent--noIcon__overlay__p">{{ title }}</p>
      </div>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'go to map' },
  url: { type: String, default: '/' },
});
</script>
