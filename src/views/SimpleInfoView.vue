<template>
  <div :class="pageClass">
    <div :class="`${pageClass}__background`">
      <video muted playsinline autoplay loop>
        <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
      </video>
    </div>

    <div class="simple-page" data-lenis-prevent>
      <div class="simple-page__column">
        <div class="simple-page__column__row">
          <h1>{{ pageData.title }}</h1>
          <LottieDelay>
            <LottiePlayer
              class="clusterPois__content__head__lottie"
              :animation-data="TraitSoulignement"
              :loop="false"
              :height="20"
              :width="190"
            />
          </LottieDelay>
        </div>
        <div class="simple-page__column__row" />
      </div>

      <div class="simple-page__column">
        <div class="simple-page__column__row">
          <div v-for="(sec, idx) in pageData.sections" :key="idx" :class="`${pageClass}__section`">
            <h2>{{ sec.title }}</h2>
            <p v-for="(p, pIdx) in sec.paragraphs" :key="pIdx" v-html="p" />
          </div>
        </div>
      </div>

      <SiteFooter class="simple-page__footer" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import LottiePlayer from '../components/LottiePlayer.vue';
import LottieDelay from '../components/LottieDelay.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { ABOUT_DATA, CREDITS_DATA, LEGALS_DATA } from '../data/rewindData';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';

const route = useRoute();
const pageClass = computed(() => (route.name === 'credits' ? 'credits' : 'legals'));
const pageData = computed(() => {
  if (route.name === 'credits') return CREDITS_DATA;
  if (route.name === 'legals') return LEGALS_DATA;
  return ABOUT_DATA;
});
</script>
