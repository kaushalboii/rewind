<template>
  <div class="intro">
    <div class="intro--1">
      <div class="intro__bg">
        <video muted playsinline autoplay loop>
          <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
        </video>
      </div>

      <h1 class="intro__title" v-html="$t('intro.title')" />

      <div class="intro__center">
        <div class="intro__center__largeText">
          <div class="intro__center__largeText__rewind">
            <p v-html="$t('intro.texturedText')" />
          </div>
          <p v-html="$t('intro.bigText')" />
          <LottieDelay>
            <LottiePlayer
              ref="lottie1"
              class="navComponent__nav__list__item__lottie"
              :animation-data="TraitPinceau"
              :loop="false"
              :height="165"
              width="120%"
              :no-margin="true"
              :auto-play="false"
            />
          </LottieDelay>
        </div>
        <p class="intro__center__smallText">
          <span v-html="$t('intro.smallText')" />
        </p>
      </div>

      <div class="intro__bottom">
        <p v-html="$t('intro.askSound')" />
        <LottieDelay>
          <LottiePlayer
            ref="lottie2"
            :animation-data="Fleches"
            :loop="false"
            :height="100"
            :width="100"
            :no-margin="true"
            :auto-play="false"
          />
        </LottieDelay>
        <CtaButton class="cta" :title="$t('intro.button')" @click="advanceStep" />
      </div>
    </div>

    <div class="intro--2">
      <div class="intro--2__inner">
        <div class="intro--2__inner__scrollView custom-scrollbar" data-lenis-prevent>
          <section v-if="isMobile">
            <h2>{{ $t('intro.disclamers.gps.title') }}</h2>
            <p v-html="$t('intro.disclamers.gps.text')" />
          </section>
          <section>
            <h2>{{ $t('intro.disclamers.global.title') }}</h2>
            <p v-html="$t('intro.disclamers.global.text')" />
          </section>
        </div>
        <CtaButton class="intro--2__inner__cta cta" :title="$t('intro.disclamers.cta')" @click="advanceStep" />
      </div>
    </div>

    <div class="intro--3">
      <video
        v-if="videoSource"
        ref="videoRef"
        muted
        playsinline
        preload="auto"
        @ended="advanceStep"
        @timeupdate="onVideoProgress"
      >
        <source :src="videoSource.src" :type="videoSource.type" />
      </video>
      <CtaButton class="cta" :title="$t('intro.skip')" @click="advanceStep" />
      <div class="progress" :style="{ width: `${progress * 100}%` }" />
    </div>
  </div>
</template>

<script setup>
import { ref, inject, onMounted } from 'vue';
import gsap from 'gsap';
import CtaButton from './CtaButton.vue';
import LottiePlayer from './LottiePlayer.vue';
import LottieDelay from './LottieDelay.vue';
import { useMapOptionsStore, useUtilsStore } from '../stores';
import TraitPinceau from '../assets/lotties/TraitPinceau.json';
import Fleches from '../assets/lotties/Fleches.json';

const emit = defineEmits(['close', 'locationAsked']);
const mapOptionsStore = useMapOptionsStore();
const utils = useUtilsStore();
const mapActions = inject('mapActions');

const step = ref(0);
const videoRef = ref(null);
const lottie1 = ref(null);
const lottie2 = ref(null);
const progress = ref(0);
const isMobile = ref(false);
const videoSource = ref(null);
let zoomed = false;

onMounted(() => {
  isMobile.value = (document?.documentElement?.clientWidth || 1200) < 500;
  videoSource.value = { src: './assets/video/video-intro-s.mp4', type: 'video/mp4' };

  const tl = gsap.timeline({ paused: true });
  tl.fromTo('.intro__title', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' })
    .fromTo('.intro__center__largeText__rewind', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' }, '-=0.25')
    .fromTo('.intro__center__largeText > p', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }, '-=0.25')
    .add(() => lottie1.value?.play(), '-=0.2')
    .fromTo('.intro__center__smallText', { opacity: 0 }, { opacity: 1, duration: 0.3 }, '-=0.15')
    .fromTo('.intro__bottom', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }, '-=0.15')
    .add(() => lottie2.value?.play());

  tl.play();

  setTimeout(() => {
    gsap.to(
      ['.intro__title', '.intro__center__largeText__rewind', '.intro__center__largeText > p', '.intro__center__smallText', '.intro__bottom'],
      { opacity: 1, y: 0, scale: 1, duration: 0.25, overwrite: 'auto' }
    );
  }, 1500);
});

let fallbackTimer = null;

const advanceStep = () => {
  if (fallbackTimer) {
    clearTimeout(fallbackTimer);
    fallbackTimer = null;
  }
  if (step.value === 0) {
    gsap.set('.intro--2', { pointerEvents: 'unset' });
    gsap.to('.intro--2', { opacity: 1, duration: 0.4 });
    step.value += 1;
  } else if (step.value === 1) {
    gsap.set('.intro--2', { pointerEvents: 'none' });
    gsap.to('.intro--2', {
      opacity: 0,
      duration: 0.4,
      onComplete: () => {
        if (utils.getIsMobile && mapOptionsStore.mapOptions.localisation_feature) {
          mapActions?.getUserLocation?.();
        }
        emit('locationAsked');
        step.value += 1;
        gsap.set('.intro--3', { pointerEvents: 'auto' });
        gsap.to('.intro--3', { opacity: 1, duration: 0.25 });
        gsap.to('.intro--3 .cta', { opacity: 1, duration: 0.3, delay: 0.1 });
        const vid = videoRef.value;
        if (vid) {
          vid.currentTime = 0;
          vid.play().catch(() => {});
          // Failsafe auto-advance after video duration (3.5s) in case browser throttles video
          fallbackTimer = setTimeout(() => {
            if (step.value === 2) advanceStep();
          }, 3600);
        } else {
          advanceStep();
        }
      },
    });
  } else if (step.value === 2) {
    step.value = 3;
    gsap.to('.intro', {
      opacity: 0,
      duration: 0.45,
      onComplete: () => emit('close'),
    });
    mapActions?.zoomIntoView?.();
  }
};

const onVideoProgress = () => {
  const vid = videoRef.value;
  if (!vid || !vid.duration) return;
  progress.value = vid.currentTime / vid.duration;
  if (!zoomed && vid.currentTime >= vid.duration / 2) {
    zoomed = true;
    gsap.to('.intro--1', {
      opacity: 0,
      duration: 0.5,
      onComplete: () => gsap.set('.intro--1', { display: 'none' }),
    });
  }
  if (vid.currentTime >= vid.duration - 1.2) {
    gsap.to('.intro--3 .cta', { opacity: 0, duration: 0.4 });
    mapActions?.zoomIntoView?.();
  }
};
</script>
