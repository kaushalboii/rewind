<template>
  <div>
    <RouterTransition
      v-if="activeTransition"
      :is-paused="transitionPaused"
      :frame-path="activeTransition.framePath"
      :frame-count="activeTransition.frameCount"
      :trigger-frame="activeTransition.triggerFrame"
      :playback-speed="activeTransition.speed"
      @frame-trigger="onFrameTrigger"
      @animation-complete="onAnimationComplete"
    />

    <PreloadRouterTransition :data="transitionConfigs" />

    <IntroSequence
      v-if="!introClosed"
      @close="onIntroClosed"
      @location-asked="locationAsked = true"
    />

    <div v-if="dataLoaded && locationAsked">
      <transition>
        <TutorialOverlay v-if="showTutorial" @close-tutorial="tutorialDone = true" />
      </transition>
      <BrandMark />
      <NavDrawer />
      <ControlsPanel :is-tuto-opened="showTutorial" />
      <router-view />
      <div v-if="route.fullPath === '/' && !showTutorial" class="indiaHudBar">
        <div class="indiaHudBar__clients">
          <button
            v-for="cf in clientFilters"
            :key="cf.id"
            class="indiaHudBar__pill"
            :class="{ active: poiStore.activeClientFilter === cf.id }"
            @click="poiStore.filterByClient(cf.id)"
          >
            {{ cf.label }}
          </button>
        </div>
        <router-link to="/live-3d" class="indiaHudBar__gitLink indiaHudBar__live3d">
          3D LIVE WEB
        </router-link>
        <router-link to="/releases" class="indiaHudBar__gitLink">
          <span class="dot" :class="{ live: githubStore.mode === 'live' }" />
          GIT ({{ githubStore.repos.length || 69 }}) · {{ githubStore.releases.length || 74 }} RELEASES
        </router-link>
      </div>
      <TrailsListCta v-if="!isLocationDetail" :is-tuto-opened="showTutorial" />
    </div>

    <InteractiveMap v-if="!isLocationDetail && dataLoaded" :is-first-time="showTutorial" />
  </div>
</template>

<script setup>
import { ref, computed, watch, provide, reactive, onMounted, onBeforeUnmount } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import RouterTransition from './components/RouterTransition.vue';
import PreloadRouterTransition from './components/PreloadRouterTransition.vue';
import IntroSequence from './components/IntroSequence.vue';
import TutorialOverlay from './components/TutorialOverlay.vue';
import BrandMark from './components/BrandMark.vue';
import NavDrawer from './components/NavDrawer.vue';
import ControlsPanel from './components/ControlsPanel.vue';
import TrailsListCta from './components/TrailsListCta.vue';
import InteractiveMap from './components/InteractiveMap.vue';
import { useMapOptionsStore, usePointOfInterestStore, useTrailsListStore, useUtilsStore, useGitHubStore } from './stores';
import { sm } from './utils/soundManager';

const route = useRoute();
const router = useRouter();
const poiStore = usePointOfInterestStore();
const mapOptionsStore = useMapOptionsStore();
const trailsStore = useTrailsListStore();
const utils = useUtilsStore();
const githubStore = useGitHubStore();

const clientFilters = [
  { id: 'all', label: 'ALL INDIA' },
  { id: 'vianasoft', label: 'VIANASOFT' },
  { id: 'simats', label: 'SIMATS' },
  { id: 'redback', label: 'REDBACK' },
  { id: 'wildarion', label: 'WILDARION' },
  { id: 'self', label: 'PERSONAL' },
];

const dataLoaded = ref(false);
const introClosed = ref(false);
const locationAsked = ref(false);
const tutorialDone = ref(false);
const activeTransition = ref(null);
const transitionPaused = ref(false);
const afterRouteReady = ref(false);

const mapActions = reactive({});
provide('mapActions', mapActions);
provide('registerMapActions', (actions) => Object.assign(mapActions, actions));

const transitionConfigs = {
  poi: { framePath: './assets/images/transition/poi/', frameCount: 14, triggerFrame: 6, speed: 0.8 },
  list: { framePath: './assets/images/transition/list/', frameCount: 13, triggerFrame: 9, speed: 1 },
  nav: { framePath: './assets/images/transition/nav/', frameCount: 10, triggerFrame: 5, speed: 1 },
};

const showTutorial = computed(
  () => route.fullPath === '/' && introClosed.value && dataLoaded.value && !tutorialDone.value
);

const isLocationDetail = computed(
  () => route.name === 'locations-location_id' || route.name === 'trails-trail_id-location-location_id'
);

let lenis = null;
let rafId = null;
let pendingFrameTrigger = null;

const updateVh = () => {
  document.documentElement.style.setProperty('--vh', `${window.innerHeight}px`);
};

const shouldPlayTransition = (toName, fromName, kind) => {
  if (kind === 'poi') {
    if (toName === 'locations-location_id' || toName === 'trails-trail_id-location-location_id') {
      utils.setIsPoiThumbnailLoaded(false);
      return true;
    }
    if ((toName === 'index' && fromName === 'locations-location_id') || (fromName === 'trails-trail_id-location-location_id' && toName === 'trails')) {
      utils.setIsPoiThumbnailLoaded(true);
      return true;
    }
    return false;
  }
  utils.setIsPoiThumbnailLoaded(true);
  return toName === 'locations' || (toName === 'index' && fromName === 'locations');
};

let unpauseTimer = null;
const triggerTransition = (kind, next) => {
  clearTimeout(unpauseTimer);
  activeTransition.value = transitionConfigs[kind];
  pendingFrameTrigger = () => {
    transitionPaused.value = true;
    next?.();
    pendingFrameTrigger = null;
    unpauseTimer = setTimeout(() => {
      utils.setIsPoiThumbnailLoaded(true);
      transitionPaused.value = false;
    }, 850);
  };
};

watch(
  () => route.fullPath,
  (path) => {
    if (path !== '/' && !introClosed.value) {
      introClosed.value = true;
      locationAsked.value = true;
      tutorialDone.value = true;
    }
  }
);

const onFrameTrigger = () => {
  pendingFrameTrigger?.();
};

const onAnimationComplete = () => {
  if (activeTransition.value) {
    activeTransition.value = null;
    afterRouteReady.value = false;
  }
};

router.beforeEach((to, from, next) => {
  if (shouldPlayTransition(to.name, from.name, 'poi')) triggerTransition('poi', next);
  else if (shouldPlayTransition(to.name, from.name, 'list')) triggerTransition('list', next);
  else next();
});

router.afterEach(() => {
  if (activeTransition.value) afterRouteReady.value = true;
});

watch(
  () => [utils.isPoiThumbnailLoaded, afterRouteReady.value],
  ([loaded, routed]) => {
    if (loaded && routed) transitionPaused.value = false;
  }
);

const onIntroClosed = () => {
  introClosed.value = true;
  sm.playSound('ambiance', true);
};

const rafLoop = (time) => {
  lenis?.raf(time);
  rafId = requestAnimationFrame(rafLoop);
};

onMounted(async () => {
  const skipIntro = route.fullPath !== '/';
  if (skipIntro) {
    introClosed.value = true;
    locationAsked.value = true;
    tutorialDone.value = true;
  }

  await Promise.all([
    poiStore.fetchPointsOfInterest(),
    mapOptionsStore.fetchMapOptions(),
    trailsStore.fetchTrailsList(),
  ]);
  dataLoaded.value = true;
  githubStore.sync();

  sm.load();
  updateVh();
  window.addEventListener('resize', updateVh);

  gsap.registerPlugin(ScrollTrigger);
  lenis = new Lenis({ smooth: true, syncTouch: false });
  utils.lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  rafId = requestAnimationFrame(rafLoop);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateVh);
  if (rafId) cancelAnimationFrame(rafId);
  lenis?.destroy();
});
</script>

<style>
.indiaHudBar {
  position: fixed;
  bottom: 22px;
  right: 96px;
  z-index: 65;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  max-width: min(62vw, 700px);
  pointer-events: none;
}

.indiaHudBar__clients {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  pointer-events: auto;
}

.indiaHudBar__pill {
  background: rgba(22, 23, 29, 0.9);
  color: #f2eee5;
  border: 1px solid #354b59;
  font-family: figtree, sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  padding: 7px 11px;
  cursor: pointer;
  transform: rotate(-1deg);
  transition: all 0.18s ease;
}

.indiaHudBar__pill:nth-child(even) {
  transform: rotate(1deg);
}

.indiaHudBar__pill:hover,
.indiaHudBar__pill.active {
  background: #22d39b;
  color: #12151b;
  border-color: #22d39b;
  transform: rotate(0deg) scale(1.04);
}

.indiaHudBar__gitLink {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: #0f2537;
  color: #f2eee5;
  border: 2px solid #22d39b;
  padding: 7px 14px;
  font-family: figtree, sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  text-decoration: none;
  transform: rotate(1deg);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
}

.indiaHudBar__gitLink:hover {
  background: #22d39b;
  color: #12151b;
  transform: rotate(0deg) scale(1.04);
}

.indiaHudBar__gitLink .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22d39b;
}

.indiaHudBar__gitLink .dot.live {
  background: #3fe094;
}

@media (max-width: 830px) {
  .indiaHudBar {
    bottom: 84px;
    left: 14px;
    right: 14px;
    max-width: none;
    justify-content: flex-start;
  }
}
</style>
