<template>
  <div class="tutorial">
    <div class="tutorial__inner" @click="close">
      <TutorialStep
        v-for="(item, idx) in steps"
        :key="idx"
        :ref="(el) => (stepRefs[idx] = el)"
        :lottie-number="item.lottieNumber"
        :position="item.position"
        :label="item.label"
        :icon="item.icon"
        :lottie-icon="item.lottieIcon"
        :target="item.target"
        :action="item.action"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';
import TutorialStep from './TutorialStep.vue';
import ch1 from '../assets/lotties/ch1.json';
import ch2 from '../assets/lotties/ch2.json';
import ch3 from '../assets/lotties/ch3.json';
import Fleches from '../assets/lotties/Fleches.json';

const emit = defineEmits(['closeTutorial']);
const router = useRouter();
const stepRefs = ref([]);

const close = () => {
  gsap.to('.tutorial', {
    opacity: 0,
    duration: 0.5,
    onComplete: () => emit('closeTutorial'),
  });
};

const steps = [
  { label: 'Click & Drag your mouse <br> to discover the map', icon: 'grabber', lottieNumber: ch1 },
  {
    label: 'hover & Click <br> to Discover a project',
    lottieIcon: Fleches,
    lottieNumber: ch2,
    target: '.customIcon--clean-your-mac',
  },
  {
    label: 'But First Click here <br /> to try one of our tracks!',
    lottieIcon: Fleches,
    lottieNumber: ch3,
    target: '.trailsListCta',
    action: (e) => {
      e?.stopPropagation?.();
      close();
      setTimeout(() => router.push('/trails'), 500);
    },
  },
];

const buildStepTimeline = (comp, targetSelector, animateTarget = true) => {
  const tl = gsap.timeline({ paused: true });
  if (!comp?.stepEl) return tl;
  const el = comp.stepEl;
  const num = comp.rLottieNumber;
  const ico = comp.rLottieIcon;
  num?.stop?.();
  ico?.stop?.();
  const targetClone = targetSelector ? document.querySelector(targetSelector) : null;

  tl.fromTo(
    el,
    { clipPath: 'polygon(100% 0, 100% 0, 100% 300%, 100% 500%)' },
    { clipPath: 'polygon(0% 0, 100% 0, 100% 300%, 0% 500%)', duration: 0.24, ease: 'power2.in' }
  )
    .fromTo(
      el.querySelector('.tutorial__step__backLayer'),
      { clipPath: 'polygon(0% 0, 100% 0, 100% 300%, 0% 300%)' },
      { clipPath: 'polygon(0% 0, 0% 0, 0% 300%, 0% 300%)', duration: 0.2, ease: 'power2.out' }
    )
    .fromTo(el.querySelector('.tutorial__step__id'), { rotate: 0 }, { rotate: 3, duration: 0.4, ease: 'power3.inOut' }, '-=0.3')
    .fromTo(el.querySelector('.tutorial__step__label'), { opacity: 0, x: 6 }, { opacity: 1, x: 0, duration: 0.8, ease: 'power3.inOut' }, '-=0.6')
    .add(() => num?.play?.(), '-=0.6')
    .add(() => ico?.play?.(), '-=0.5');

  if (targetClone && animateTarget) {
    tl.fromTo(targetClone, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power3.inOut' }, '-=0.6')
      .fromTo(targetClone, { scale: 1 }, { scale: 1.1, duration: 0.4, ease: 'power2.inOut', repeat: 1, yoyo: true }, '-=0.6');
  }
  return tl;
};

const onKeyDown = (e) => {
  if (e.key === 'Escape') close();
};

onMounted(() => {
  window.addEventListener('keydown', onKeyDown);
  gsap.timeline().fromTo('.tutorial', { opacity: 0 }, { duration: 0.5, opacity: 1, ease: 'power2.in' });
  const t0 = buildStepTimeline(stepRefs.value[0], '.customIcon.tutorial__step__target', false);
  const t1 = buildStepTimeline(stepRefs.value[1], '.customIcon.tutorial__step__target', true);
  const t2 = buildStepTimeline(stepRefs.value[2], '.trailsListCta.tutorial__step__target', true);
  t0.play().delay(0.3);
  t1.play().delay(1.3);
  t2.play().delay(2.1);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown);
});
</script>
