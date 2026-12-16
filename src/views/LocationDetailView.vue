<template>
  <div ref="el" class="p">
    <div v-if="poi" ref="locationPage" class="locationPage">
      <LocationThumbnail :scroll-trigger-initied="scrollTriggerReady" :location-data="poi" />

      <BackButton
        type="link"
        :to="backTo"
        class="locationPage__head__close"
        :label="trailId ? $t('cta.back') : $t('cta.backMap')"
      />

      <ControlsPanel variation="singleSound" />

      <div class="locationPage__head">
        <div class="locationPage__head__row">
          <p v-if="displayIndex" class="locationPage__head__row__index">{{ displayIndex }}</p>
          <div class="locationPage__head__row__heading">
            <h1>{{ poi.page_title }}</h1>
            <h4>
              <span v-if="poi.postal_address">{{ poi.postal_address }}</span>
              <hr v-if="poi.postal_address && distanceKm" />
              <span v-if="distanceKm">{{ distanceKm }} {{ $t('distance') }}</span>
            </h4>
          </div>
          <LottieDelay>
            <LottiePlayer
              ref="headLottie"
              :autoplay="true"
              :loop="false"
              :animation-data="TraitGribouillis"
              :height="317"
              :width="581"
            />
          </LottieDelay>
        </div>

        <div class="locationPage__head__row locationPage__head__row__cta">
          <CtaButton
            v-if="poi.externalUrl"
            :title="$t('cta.direction')"
            :url="poi.externalUrl"
            target="_blank"
          />
          <CtaButton
            v-if="trailId && nextTrailLocationUrl"
            :title="$t('cta.nextLocation')"
            :url="nextTrailLocationUrl"
            target="_self"
          />
        </div>
      </div>

      <AudioController
        v-if="poi.sounds && poi.sounds[0]"
        class="slice__sound-video slice"
        :small-label="poi.sounds[0].small_label"
        :freqs="poi.sounds[0].freq"
        :duration="poi.sounds[0].duration || 28"
        :audio-sound-overlay="true"
      />

      <ThreePanorama
        v-if="poi.hero_360 && poi.hero_360[0]?.image?.url"
        class="slice__circular-image slice locationPage__three slice"
        :image="poi.hero_360[0].image.url"
        :scroll-trigger-initied="scrollTriggerReady"
      />

      <TextImageSlice
        v-if="poi.text_image && poi.text_image[0]"
        :image="poi.text_image[0].image"
        :paragraph="poi.text_image[0].large_text"
        :small-label="poi.text_image[0].small_label"
        :quote="poi.text_image[0].quote"
        :scroll-trigger-initied="scrollTriggerReady"
        class="slice__text-image slice"
      />

      <template v-for="slice in poi.slices" :key="slice.id">
        <TextImageSlice
          v-if="slice.slice_type === 'text_image' || slice.slice_type === 'simple_text_image'"
          :image="slice.primary.image"
          :paragraph="slice.primary.large_text"
          :small-label="slice.primary.small_label"
          :quote="slice.primary.quote"
          :scroll-trigger-initied="scrollTriggerReady"
          class="slice__text-image slice"
        />
        <CarouselSlice
          v-else-if="slice.slice_type === 'carousel'"
          :data="slice.items"
          :small-label="slice.primary.small_label"
        />
      </template>

      <RelatedPoi :location-key="displayIndex" />
      <SiteFooter />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import LocationThumbnail from '../components/LocationThumbnail.vue';
import BackButton from '../components/BackButton.vue';
import ControlsPanel from '../components/ControlsPanel.vue';
import LottiePlayer from '../components/LottiePlayer.vue';
import LottieDelay from '../components/LottieDelay.vue';
import CtaButton from '../components/CtaButton.vue';
import AudioController from '../components/AudioController.vue';
import ThreePanorama from '../components/ThreePanorama.vue';
import TextImageSlice from '../components/TextImageSlice.vue';
import CarouselSlice from '../components/CarouselSlice.vue';
import RelatedPoi from '../components/RelatedPoi.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { usePointOfInterestStore, useTrailsListStore, useUtilsStore } from '../stores';
import TraitGribouillis from '../assets/lotties/TraitGribouillis.json';

gsap.registerPlugin(ScrollTrigger);

const route = useRoute();
const router = useRouter();
const poiStore = usePointOfInterestStore();
const trailsStore = useTrailsListStore();
const utils = useUtilsStore();
const mapActions = inject('mapActions');

const el = ref(null);
const locationPage = ref(null);
const scrollTriggerReady = ref(false);
const distanceKm = ref(0);
let headAnim = null;

const locationId = computed(() => route.params.location_id);
const trailId = computed(() => route.params.trail_id);
const poi = computed(() => poiStore.getSinglePointOfInterest(locationId.value));
const backTo = computed(() => (trailId.value ? '/trails' : '/'));

const displayIndex = computed(() => {
  const activeTrail = trailsStore.getActiveTrail;
  if (!trailId.value || !activeTrail) return poi.value?.location_key || 1;
  const list = activeTrail.items.map((it) => poiStore.getSinglePointOfInterest(it.trail_points.uid)).filter(Boolean);
  return list.findIndex((p) => p.uid === locationId.value) + 1;
});

const nextTrailLocationUrl = computed(() => {
  const activeTrail = trailsStore.getActiveTrail;
  if (!trailId.value || !activeTrail) return '';
  const list = activeTrail.items.map((it) => poiStore.getSinglePointOfInterest(it.trail_points.uid)).filter(Boolean);
  if (!list.length) return '';
  const nextIdx = (list.findIndex((p) => p.uid === locationId.value) + 1) % list.length;
  return `/trails/${trailId.value}/location/${list[nextIdx].uid}`;
});

const initHeadParallax = () => {
  headAnim?.scrollTrigger?.kill();
  headAnim?.kill();
  if (window.innerWidth <= 750) {
    scrollTriggerReady.value = true;
    return;
  }
  headAnim = gsap.timeline({
    scrollTrigger: {
      trigger: '.locationPage__head',
      start: 'top 90%',
      end: 'bottom top',
      scrub: 1,
      fastScrollEnd: true,
    },
  });
  headAnim
    .to('.locationPage__head__row__index', { rotate: -1 }, 0)
    .to('.locationPage__head', { scale: 1.03 }, 0)
    .to('.locationPage__head', { y: 70 }, 0);
  scrollTriggerReady.value = true;
};

const setupPage = () => {
  if (trailId.value && !trailsStore.isActiveTrail) {
    trailsStore.setActiveTrail(trailId.value);
  }
  if (!poi.value) {
    router.replace('/');
    return;
  }
  utils.lenis?.scrollTo?.(0, { immediate: true });
  window.scrollTo(0, 0);
  mapActions?.getDistanceBetweenPoints?.(poi.value.coordinates).then((d) => {
    distanceKm.value = d;
  });
  nextTick(() => {
    document.querySelectorAll('.locationPage .slice').forEach((sliceEl) => {
      const next = sliceEl.nextElementSibling;
      if (
        next &&
        (next.classList.contains('slice__carousel') ||
          next.classList.contains('slice__text-image') ||
          next.classList.contains('slice__text')) &&
        !next.classList.contains('custom-paper-texture') &&
        !sliceEl.classList.contains('custom-paper-texture')
      ) {
        next.classList.add('custom-paper-texture');
      }
    });
    initHeadParallax();
  });
};

onMounted(setupPage);
watch(locationId, setupPage);

onBeforeUnmount(() => {
  headAnim?.scrollTrigger?.kill();
  headAnim?.kill();
});
</script>
