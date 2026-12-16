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
        <div v-if="route.name === 'about'" class="simple-page__column__row aboutPortraitWrap">
          <div class="aboutPortraitCard">
            <div class="aboutPortraitCard__tape" />
            <img :src="'./assets/images/kaushal-portrait.png'" alt="M Kaushal Maran" />
            <div class="aboutPortraitCard__caption">
              <strong>M KAUSHAL MARAN</strong>
              <span>Founder · Wildarion Technologies · B.Tech IT (SIMATS)</span>
            </div>
          </div>
          <div class="aboutQuickLinks">
            <a href="./Kaushal-Maran-M-CV.pdf" target="_blank" rel="noopener" class="aboutQuickBtn">DOWNLOAD CV PDF ↗</a>
            <router-link to="/live-3d" class="aboutQuickBtn aboutQuickBtn--alt">3D LIVE WEB →</router-link>
          </div>
        </div>
        <div v-else class="simple-page__column__row" />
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

<style scoped>
.aboutPortraitWrap {
  margin-top: 2.8rem;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1.6rem;
}

.aboutPortraitCard {
  position: relative;
  background: #f4f1ea;
  padding: 14px 14px 18px;
  width: min(320px, 78vw);
  box-shadow: 0 22px 44px rgba(0, 0, 0, 0.45);
  transform: rotate(-2.5deg);
  border-bottom: 5px solid #dfd2bc;
}

.aboutPortraitCard__tape {
  position: absolute;
  top: -12px;
  left: 50%;
  width: 96px;
  height: 24px;
  transform: translateX(-50%) rotate(2deg);
  background: rgba(223, 210, 188, 0.78);
}

.aboutPortraitCard img {
  width: 100%;
  height: 290px;
  object-fit: cover;
  object-position: top center;
  background: #2c3a4b;
  display: block;
}

.aboutPortraitCard__caption {
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  color: #1e242c;
  font-family: figtree, sans-serif;
}

.aboutPortraitCard__caption strong {
  font-family: special-elit, figtree, sans-serif;
  font-size: 1.8rem;
  letter-spacing: 0.04em;
}

.aboutPortraitCard__caption span {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2c3a4b;
}

.aboutQuickLinks {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.aboutQuickBtn {
  background: #dfd2bc;
  color: #1e2631;
  padding: 8px 14px;
  font-family: figtree, sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
  text-decoration: none;
  letter-spacing: 0.05em;
  transform: rotate(-1deg);
}

.aboutQuickBtn--alt {
  background: #2c3a4b;
  color: #dfd2bc;
  border: 1px solid #dfd2bc;
  transform: rotate(1deg);
}

:deep(.legals__section a),
:deep(.credits__section a) {
  color: #dfd2bc;
}

@media only screen and (max-width: 829px) {
  .aboutPortraitWrap {
    align-items: flex-start;
  }
}
</style>
