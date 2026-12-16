<template>
  <div v-show="showControls" class="controlsComponent">
    <SingleControl
      v-if="variation === 'default'"
      icon="zoomIn"
      icon-color="dark-grey"
      background-color="yellow"
      rotate="2deg"
      class="controlsComponent__zoomIn"
      @click="zoomIn"
    />
    <SingleControl
      v-if="variation === 'default'"
      icon="zoomOut"
      icon-color="dark-grey"
      background-color="yellow"
      rotate="-2deg"
      class="controlsComponent__zoomOut"
      @click="zoomOut"
    />
    <SingleControl
      v-if="variation === 'default' || variation === 'singleSound'"
      class="controlsComponent__sounds controlsComponent__sounds__on"
      icon="sound-on"
      icon-color="dark-grey"
      background-color="light-green"
      rotate="1deg"
      @click="toggleMute"
      @mouseenter="hoverSound('in')"
      @mouseleave="hoverSound('out')"
    />
  </div>
</template>

<script setup>
import { ref, inject, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import SingleControl from './SingleControl.vue';
import { useUtilsStore } from '../stores';
import { sm } from '../utils/soundManager';

defineProps({
  variation: { type: String, default: 'default' },
});

const route = useRoute();
const utils = useUtilsStore();
const mapActions = inject('mapActions');
const showControls = ref(!route.params.trail_id);
const barsGroup = ref(null);
const crossGroup = ref(null);

const updateSoundIcon = () => {
  if (!crossGroup.value || !barsGroup.value) return;
  gsap.to('.controlsComponent__sounds__on', { duration: 0.09, x: -2, yoyo: true, repeat: 1, ease: 'power2.inOut' });
  gsap.to(crossGroup.value, { x: utils.isMute ? 0.7 : -11, opacity: utils.isMute ? 1 : 0, duration: 0.2, ease: 'power2.out' });
  gsap.to(barsGroup.value, { x: utils.isMute ? -11 : 0, opacity: utils.isMute ? 0 : 1, duration: 0.2, ease: 'power2.out' });
};

onMounted(() => {
  const groups = document.querySelectorAll('.controlsComponent__sounds__on svg g');
  barsGroup.value = groups[0] || null;
  crossGroup.value = groups[1] || null;
  if (barsGroup.value && crossGroup.value) {
    gsap.set([crossGroup.value, barsGroup.value], { transformOrigin: 'center' });
    updateSoundIcon();
  }
});

const toggleMute = () => {
  utils.isMute = !utils.isMute;
};

const hoverSound = (dir) => {
  gsap.to('.controlsComponent__sounds__on', { scale: dir === 'in' ? 1.1 : 1, ease: 'power2.out', duration: 0.2 });
};

const zoomIn = () => mapActions?.zoomIn?.();
const zoomOut = () => mapActions?.zoomOut?.();

watch(
  () => route.fullPath,
  () => {
    showControls.value = !route.params.trail_id;
  }
);

watch(
  () => utils.isMute,
  (val) => {
    sm.setMute(val);
    updateSoundIcon();
  }
);
</script>
