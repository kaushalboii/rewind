<template>
  <div ref="container" :style="boxStyle" class="lottie-animation-container" />
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';
import lottie from 'lottie-web';

const props = defineProps({
  animationData: { type: Object, required: true },
  loop: { type: Boolean, default: false },
  autoPlay: { type: Boolean, default: true },
  autoplay: { type: Boolean, default: undefined },
  speed: { type: Number, default: 1 },
  height: { type: [Number, String], default: null },
  width: { type: [Number, String], default: null },
  noMargin: { type: Boolean, default: false },
});

const emit = defineEmits(['onSegmentStart', 'complete']);
const container = ref(null);
let anim = null;

const boxStyle = computed(() => {
  const style = {};
  if (props.height !== null) {
    style.height = typeof props.height === 'number' ? `${props.height}px` : props.height;
  }
  if (props.width !== null) {
    style.width = typeof props.width === 'number' ? `${props.width}px` : props.width;
  }
  if (props.noMargin) style.margin = '0';
  return style;
});

const shouldAutoPlay = computed(() =>
  props.autoplay !== undefined ? props.autoplay : props.autoPlay
);

onMounted(() => {
  if (!container.value || !props.animationData) return;
  anim = lottie.loadAnimation({
    container: container.value,
    renderer: 'svg',
    loop: props.loop,
    autoplay: shouldAutoPlay.value,
    animationData: JSON.parse(JSON.stringify(props.animationData)),
  });
  anim.setSpeed(props.speed);
  anim.addEventListener('complete', () => emit('complete'));
  anim.addEventListener('segmentStart', () => emit('onSegmentStart'));
});

watch(
  () => props.animationData,
  (next) => {
    if (!container.value || !next) return;
    anim?.destroy();
    anim = lottie.loadAnimation({
      container: container.value,
      renderer: 'svg',
      loop: props.loop,
      autoplay: shouldAutoPlay.value,
      animationData: JSON.parse(JSON.stringify(next)),
    });
    anim.setSpeed(props.speed);
  }
);

onBeforeUnmount(() => {
  anim?.destroy();
  anim = null;
});

const play = () => anim?.play();
const replay = () => anim?.goToAndPlay(0, true);
const stop = () => anim?.goToAndStop(0, true);
const pause = () => anim?.pause();
const setDirection = (dir) => anim?.setDirection(dir === 'reverse' ? -1 : 1);

defineExpose({ play, replay, stop, pause, setDirection });
</script>
