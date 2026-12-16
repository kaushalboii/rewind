<template>
  <transition name="slideFade">
    <router-link
      v-show="visible"
      ref="ctaRef"
      :to="targetTo"
      class="trailsListCta"
      :style="{ opacity: isTutoOpened && route.fullPath === '/' ? 0 : 1 }"
    >
      <p v-html="isOpened ? $t('trailsListCta.opened[0]') : $t('trailsListCta.closed[0]')" />
      <p v-html="isOpened ? $t('trailsListCta.opened[1]') : $t('trailsListCta.closed[1]')" />
    </router-link>
  </transition>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';

const props = defineProps({
  isTutoOpened: { type: Boolean, default: false },
});

const route = useRoute();
const isOpened = ref(false);
const visible = ref(route.fullPath === '/');
const targetTo = computed(() => (isOpened.value ? '/' : '/trails'));
let timer = null;

watch(
  () => route.fullPath,
  () => {
    visible.value = route.fullPath === '/';
  }
);

onMounted(() => {
  visible.value = route.fullPath === '/';
  timer = window.setInterval(() => {
    const el = document.querySelector('.trailsListCta');
    if (!el) return;
    el.classList.add('trailsListCta--hover');
    setTimeout(() => el.classList.remove('trailsListCta--hover'), 400);
  }, 6000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
});
</script>
