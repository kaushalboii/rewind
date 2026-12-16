<template>
  <div v-show="showNavAction" ref="root" class="navComponent">
    <RouterTransition
      v-if="showNavTransition"
      frame-path="./assets/images/transition/nav/"
      :trigger-frame="5"
      :playback-speed="1.1"
      :frame-count="10"
      @frame-trigger="toggleNavOpen"
      @animation-complete="finishNavTransition"
    />

    <SingleControl
      v-if="isOpen"
      class="navComponent__action"
      icon="close"
      rotate="-2deg"
      @click="handleToggle()"
    />
    <SingleControl
      v-else
      ref="burgerIcon"
      class="navComponent__action"
      icon="menu"
      rotate="-2deg"
      @click="handleToggle()"
      @mouseenter="hoverBurger('mouseEnter')"
      @mouseleave="hoverBurger('mouseLeave')"
    />

    <nav v-if="isOpen" class="navComponent__nav" data-lenis-prevent>
      <div class="navComponent__nav__bg">
        <video muted playsinline autoplay loop>
          <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
        </video>
      </div>

      <div class="navComponent__nav__inner">
        <ul class="navComponent__nav__list">
          <li class="navComponent__nav__list__item">
            <router-link to="/" @click="handleToggle(false)">KAUSHAL MARAN</router-link>
          </li>
          <li v-for="idx in 4" :key="idx" class="navComponent__nav__list__item">
            <router-link
              :to="$t(`nav.navLinks[${idx - 1}].link`)"
              @click="handleToggle($t(`nav.navLinks[${idx - 1}].link`) === '/locations' ? false : null)"
              @mouseenter="playLinkLottie('in', idx - 1)"
              @mouseleave="playLinkLottie('out', idx - 1)"
            >
              <p v-html="$t(`nav.navLinks[${idx - 1}].label`)" />
              <LottieDelay>
                <LottiePlayer
                  :ref="(el) => (lottieRefs[idx - 1] = el)"
                  class="navComponent__nav__list__item__lottie"
                  :animation-data="linkLotties[idx - 1].lottie"
                  :loop="false"
                  :height="linkLotties[idx - 1].size.height"
                  :width="linkLotties[idx - 1].size.width"
                  :no-margin="true"
                  :auto-play="false"
                  :style="{
                    position: 'absolute',
                    bottom: linkLotties[idx - 1].position.bottom,
                    left: linkLotties[idx - 1].position.left,
                  }"
                />
              </LottieDelay>
            </router-link>
          </li>
        </ul>

        <div class="navComponent__nav__link">
          <p class="navComponent__nav__link__simple">{{ $t('nav.question') }}</p>
          <a class="navComponent__nav__link__complex" :href="`mailto:${$t('nav.email')}`">{{ $t('nav.email') }}</a>
          <a class="navComponent__nav__link__simple" :href="$t('nav.place.address')" target="_blank" rel="noopener" v-html="$t('nav.place.label')" />
          <a class="navComponent__nav__link__simple" href="./Kaushal-Maran-M-CV.pdf" target="_blank" rel="noopener">Download Resume (CV PDF)</a>
          <router-link class="navComponent__nav__link__simple" to="/live-3d" @click="handleToggle(false)">3D Live Web Lab →</router-link>
        </div>

        <div class="navComponent__nav__foot">
          <p class="navComponent__nav__foot__left">kaushal maran © 2026 · wildarion</p>
          <ul class="navComponent__nav__foot__right">
            <li>{{ $t('nav.socials.label') }}</li>
            <li v-for="(social, sIdx) in $tm('nav.socials.links')" :key="sIdx">
              <a :href="social.link" target="_blank" rel="noopener" style="font-family: figtree, sans-serif; font-size: 1.4rem; color: #22d39b; font-weight: 700; text-transform: uppercase;">
                {{ social.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import SingleControl from './SingleControl.vue';
import RouterTransition from './RouterTransition.vue';
import LottiePlayer from './LottiePlayer.vue';
import LottieDelay from './LottieDelay.vue';
import { useUtilsStore } from '../stores';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';
import TraitRond from '../assets/lotties/TraitRond.json';
import TraitsEtoile from '../assets/lotties/TraitsEtoile.json';

const route = useRoute();
const utils = useUtilsStore();
const isOpen = ref(false);
const showNavAction = ref(true);
const showNavTransition = ref(false);
const burgerIcon = ref(null);
const lottieRefs = ref([]);

const linkLotties = [
  { lottie: TraitSoulignement, position: { bottom: '-20px', left: '0%' }, size: { width: '100%', height: '20px' } },
  { lottie: TraitRond, position: { bottom: '-100%', left: '-100%' }, size: { width: '300%', height: '300%' } },
  { lottie: TraitSoulignement, position: { bottom: '-20px', left: '0%' }, size: { width: '100%', height: '20px' } },
  { lottie: TraitsEtoile, position: { bottom: '-350%', left: '50%' }, size: { width: '230px', height: '230px' } },
];

const updateVisibility = () => {
  showNavAction.value =
    !route.fullPath.includes('/trails') ||
    !!route.params.location_id ||
    (!!route.params.trail_id && utils.getIsMobile);
};

onMounted(updateVisibility);
watch(() => route.fullPath, updateVisibility);

const playLinkLottie = (dir, idx) => {
  const player = lottieRefs.value[idx];
  if (!player) return;
  player.setDirection(dir === 'in' ? 'forward' : 'reverse');
  player.play();
};

const hoverBurger = (state) => {
  const el = burgerIcon.value?.$el;
  if (!el) return;
  const rects = el.querySelectorAll('rect');
  gsap.to(rects, {
    duration: 0.2,
    scaleX: state === 'mouseEnter' ? 1.5 : 1,
    transformOrigin: '50% 50%',
  });
};

const handleToggle = (delayClose = null) => {
  if (delayClose === false) {
    setTimeout(() => {
      isOpen.value = false;
    }, 350);
  } else {
    showNavTransition.value = true;
  }
};

const toggleNavOpen = () => {
  isOpen.value = !isOpen.value;
};

const finishNavTransition = () => {
  showNavTransition.value = false;
};
</script>
