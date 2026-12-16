<template>
  <div ref="root" class="textImage">
    <div class="textImage__content" :class="{ row: isPortrait }">
      <div v-if="image && image.url" class="textImage__content__image">
        <div v-if="smallLabel" class="textImage__content__image__smallLabel">
          <p v-for="(line, idx) in labelLines" :key="idx">{{ line }}</p>
        </div>
        <div id="image" class="textImage__content__image__container">
          <img :src="image.url" :style="imgStyle" alt="" @load="onImageLoad" />
        </div>
      </div>

      <div v-if="quote" class="textImage__content__quote">
        <span>"</span> {{ quote }} <span>"</span>
      </div>

      <div v-if="paragraph && paragraph.length" class="textImage__content__paragraph">
        <p v-for="(block, idx) in paragraph" :key="idx" v-html="block.html" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
  smallLabel: { type: String, default: '' },
  image: { type: Object, default: null },
  paragraph: { type: Array, default: () => [] },
  quote: { type: String, default: '' },
  scrollTriggerInitied: { type: Boolean, default: false },
});

const root = ref(null);
const loaded = ref(false);
let tweens = [];
let observer = null;

const labelLines = computed(() =>
  props.smallLabel ? props.smallLabel.replaceAll('\n', '/').split('/') : []
);

const isPortrait = computed(() => {
  const dims = props.image?.dimensions;
  return dims && dims.height > dims.width && !props.quote;
});

const imgStyle = computed(() => {
  const dims = props.image?.dimensions;
  if (dims && dims.height > dims.width && !props.smallLabel) {
    return 'max-height: 63vh; object-fit: contain';
  }
  return '';
});

const setupHighlightTweens = () => {
  tweens.forEach((t) => {
    t.scrollTrigger?.kill();
    t.kill();
  });
  tweens = [];
  const strongs = root.value?.querySelectorAll('.textImage__content__paragraph strong');
  if (!strongs?.length) return;
  const t = gsap.fromTo(
    strongs,
    { backgroundSize: '0%' },
    {
      backgroundSize: '100%',
      stagger: 0.31,
      scrollTrigger: {
        trigger: root.value.querySelector('.textImage__content__paragraph'),
        start: 'top 80%',
        end: 'top 50%',
        scrub: true,
      },
    }
  );
  tweens.push(t);
};

const onImageLoad = () => {
  loaded.value = true;
  if (props.scrollTriggerInitied) setupHighlightTweens();
};

watch(
  () => props.scrollTriggerInitied,
  (ready) => {
    if (ready) setupHighlightTweens();
  }
);

onMounted(() => {
  if (window.innerWidth >= 768 && root.value) {
    const targets = [
      root.value.querySelector('#image'),
      root.value.querySelector('.textImage__content__image__smallLabel p'),
      root.value.querySelector('.textImage__content__paragraph'),
    ].filter(Boolean);
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.remove('not-visible');
          else e.target.classList.add('not-visible');
        });
      },
      { threshold: 0.2 }
    );
    targets.forEach((el) => observer.observe(el));
  }
  setTimeout(setupHighlightTweens, 250);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  tweens.forEach((t) => {
    t.scrollTrigger?.kill();
    t.kill();
  });
});
</script>
