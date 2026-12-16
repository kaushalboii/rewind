<template>
  <div class="preloadRouterTransition">
    <div v-for="(item, idx) in data" :key="idx">
      <img
        v-for="frame in item.frameCount"
        :key="frame"
        :src="`${item.framePath}${String(frame).padStart(4, '0')}.avif`"
        :alt="`Image ${frame}`"
        class="image"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  data: { type: Object, required: true },
});
</script>
