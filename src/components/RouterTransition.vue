<template>
  <div class="frame-animation">
    <img v-if="!loading && currentSrc" :src="currentSrc" alt="" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  framePath: { type: String, default: './assets/images/transition/poi/' },
  format: { type: String, default: 'avif' },
  frameCount: { type: Number, default: 14 },
  fps: { type: Number, default: 20 },
  isPaused: { type: Boolean, default: false },
  triggerFrame: { type: Number, default: null },
  playbackSpeed: { type: Number, default: 1 },
});

const emit = defineEmits(['update:isPaused', 'frameTrigger', 'animationComplete']);

const frameIndex = ref(0);
const lastTick = ref(0);
const rafId = ref(null);
const completed = ref(false);
const loading = ref(true);
const frames = ref(new Array(props.frameCount).fill(null));
const intervalMs = computed(() => 1000 / props.fps / props.playbackSpeed);
const currentSrc = computed(() => frames.value[frameIndex.value]);

const preload = async () => {
  const jobs = [];
  for (let i = 1; i <= props.frameCount; i += 1) {
    const pad = String(i).padStart(4, '0');
    const url = `${props.framePath}${pad}.${props.format}`;
    const idx = i - 1;
    jobs.push(
      fetch(url)
        .then((res) => (res.ok ? res.blob() : null))
        .then((blob) => {
          frames.value[idx] = blob ? URL.createObjectURL(blob) : url;
        })
        .catch(() => {
          frames.value[idx] = url;
        })
    );
  }
  await Promise.all(jobs);
  loading.value = false;
};

watch(frameIndex, (curr, prev) => {
  if (props.triggerFrame !== null && curr === props.triggerFrame) {
    emit('frameTrigger', { frame: curr, timestamp: performance.now() });
  }
  if (curr < prev && !completed.value) {
    completed.value = true;
    emit('animationComplete', { timestamp: performance.now(), totalFrames: props.frameCount });
  }
});

const step = (ts) => {
  if (!props.isPaused && ts - lastTick.value >= intervalMs.value) {
    frameIndex.value = (frameIndex.value + 1) % props.frameCount;
    lastTick.value = ts;
  }
  rafId.value = requestAnimationFrame(step);
};

watch(
  () => props.isPaused,
  (paused) => {
    if (paused) {
      if (rafId.value) {
        cancelAnimationFrame(rafId.value);
        rafId.value = null;
      }
    } else {
      lastTick.value = performance.now();
      if (!rafId.value) rafId.value = requestAnimationFrame(step);
    }
  }
);

onMounted(async () => {
  await preload();
  if (!props.isPaused && !loading.value) {
    lastTick.value = performance.now();
    rafId.value = requestAnimationFrame(step);
  }
});

onBeforeUnmount(() => {
  if (rafId.value) cancelAnimationFrame(rafId.value);
  frames.value.forEach((src) => {
    if (src && src.startsWith('blob:')) URL.revokeObjectURL(src);
  });
});
</script>
