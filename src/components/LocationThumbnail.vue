<template>
  <div ref="root" class="locationPage__thumbnail">
    <div class="multipleLayer">
      <img id="mainImage" :src="heroSrc" alt="" style="height: 75vh;" @load="onMainLoad" />
      <div class="locationPage__thumbnail__grainy" />
      <img class="back" :src="heroSrc" alt="" style="height: 75vh;" />
    </div>
    <img class="large" :src="heroSrc" alt="" />
    <img class="large large--back" :src="heroSrc" alt="" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useUtilsStore } from '../stores';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
  scrollTriggerInitied: { type: Boolean, default: false },
  locationData: { type: Object, required: true },
});

const root = ref(null);
const utils = useUtilsStore();
let anims = [];

const heroSrc = computed(
  () => props.locationData?.large_thumbnail?.url || props.locationData?.thumbnail?.url || ''
);

const onMainLoad = () => {
  utils.setIsPoiThumbnailLoaded(true);
  const img = root.value?.querySelector('#mainImage');
  if (img) gsap.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1 });
};

onMounted(() => {
  const img = root.value?.querySelector('#mainImage');
  if (img && img.complete) onMainLoad();
});

const initScroll = () => {
  anims.forEach((a) => {
    a.scrollTrigger?.kill();
    a.kill();
  });
  anims = [];
  if (!root.value) return;
  const imgs = Array.from(root.value.querySelectorAll('img'));
  const grainy = Array.from(root.value.querySelectorAll('.locationPage__thumbnail__grainy'));
  if (!imgs.length || !grainy.length) return;
  const cfg = { trigger: '.locationPage__head', start: 'top 75%', end: 'bottom 30%', scrub: 0.5, fastScrollEnd: true };
  anims.push(
    gsap.fromTo(imgs[0], { scale: 1, opacity: 1 }, { scale: 1.05, opacity: 0, scrollTrigger: cfg }),
    gsap.fromTo(imgs[1], { scale: 1 }, { scale: 1.05, scrollTrigger: cfg }),
    gsap.fromTo(imgs[2], { opacity: 1 }, { opacity: 0, scrollTrigger: cfg }),
    gsap.fromTo(grainy[0], { scale: 1 }, { scale: 1.05, scrollTrigger: cfg })
  );
};

watch(
  () => props.scrollTriggerInitied,
  (val) => {
    if (val) initScroll();
  }
);

onBeforeUnmount(() => {
  anims.forEach((a) => {
    a.scrollTrigger?.kill();
    a.kill();
  });
});
</script>
