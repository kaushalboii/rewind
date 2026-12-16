<template>
  <div ref="el" class="relatedPoi" :style="{ '--b4317abe': relatedMargin }">
    <GiftModal v-if="showGift" class="relatedPoi__giftModal" />

    <div
      v-if="isActiveTrail && nextStop"
      class="relatedPoi__inner"
      @mouseenter="hoverCard('normal')"
      @mouseleave="hoverCard('reverse')"
    >
      <div class="relatedPoi__inner__head">
        <p class="relatedPoi__inner__head__title">
          <span>{{ $t('relatedPoi.title[0]') }}</span>
          <span>{{ $t('relatedPoi.title[1]') }}</span>
        </p>
        <svg class="relatedPoi__inner__head__icon" width="38" height="36" viewBox="0 0 38 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 18H31M31 18L20 7M31 18L20 29" stroke="#202020" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>

      <component
        :is="nextStop.isLast ? 'div' : 'router-link'"
        :to="nextStop.isLast ? undefined : nextStopUrl"
        class="relatedPoi__inner__content"
        @click="nextStop.isLast ? (showGift = true) : null"
      >
        <img class="relatedPoi__inner__content__thumb" :src="nextStop.thumbnail.url" loading="lazy" alt="" />
        <div class="relatedPoi__inner__content__foot">
          <img class="relatedPoi__inner__content__foot__bg" :src="'./assets/images/textures/related-poi-paper.png'" alt="" loading="lazy" style="min-height: 92px; object-fit: fill;" />
          <p class="relatedPoi__inner__content__foot__index">{{ nextStop.isLast ? '★' : locationKey + 1 }}</p>
          <div class="relatedPoi__inner__content__foot__info">
            <h4>{{ nextStop.title }}</h4>
            <h5>
              <span v-if="nextStop.postal_address">{{ nextStop.postal_address }}</span>
              <span v-if="distanceKm">
                <hr v-if="nextStop.postal_address" />
                {{ distanceKm }} {{ $t('distance') }}
              </span>
            </h5>
          </div>
          <div class="relatedPoi__inner__content__foot__cta">
            <p>{{ $t('cta.nextLocation') }}</p>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.83536 7.70325C0.238474 7.70325 0.238474 5.27145 1.83536 5.27145H8.31946L5.47023 2.44765C4.34001 1.31743 6.05993 -0.401579 7.18924 0.728641L12.1011 5.64054C12.5678 6.10721 12.5678 6.86827 12.1011 7.35955L7.18924 12.2715C6.05902 13.4017 4.34001 11.6818 5.47023 10.5524L8.31946 7.70321L1.83536 7.70325Z" fill="black" />
            </svg>
          </div>
        </div>
      </component>
    </div>

    <div v-else>
      <SimpleCta title="go to map" url="/" class="simpleCta" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, inject, watch } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import GiftModal from './GiftModal.vue';
import SimpleCta from './SimpleCta.vue';
import { usePointOfInterestStore, useTrailsListStore } from '../stores';

const props = defineProps({
  locationKey: { type: Number, default: 0 },
});

const route = useRoute();
const trailsStore = useTrailsListStore();
const poiStore = usePointOfInterestStore();
const mapActions = inject('mapActions');

const el = ref(null);
const showGift = ref(false);
const distanceKm = ref(0);
const nextStop = ref(null);

const isActiveTrail = computed(() => trailsStore.isActiveTrail);
const relatedMargin = computed(() => (isActiveTrail.value ? '70vh' : '20vh'));

const nextStopUrl = computed(() => {
  if (!nextStop.value || !route.params.trail_id) return '/';
  return `/trails/${route.params.trail_id}/location/${nextStop.value.uid}`;
});

const computeNextStop = () => {
  showGift.value = false;
  if (route.params.trail_id && !trailsStore.isActiveTrail) {
    trailsStore.setActiveTrail(route.params.trail_id);
  }
  const activeTrail = trailsStore.getActiveTrail;
  if (isActiveTrail.value && activeTrail) {
    const list = activeTrail.items.map((it) => poiStore.getSinglePointOfInterest(it.trail_points.uid)).filter(Boolean);
    const idx = list.findIndex((p) => p.uid === route.params.location_id);
    if (idx !== -1 && idx + 1 < list.length) {
      nextStop.value = { ...list[idx + 1], isLast: false };
    } else if (list.length) {
      nextStop.value = { ...list[0], isLast: true };
    }
    if (nextStop.value) {
      mapActions?.getDistanceBetweenPoints?.(nextStop.value.coordinates).then((d) => {
        distanceKm.value = d;
      });
    }
  } else {
    nextStop.value = null;
  }
};

watch(() => [route.params.location_id, route.params.trail_id], computeNextStop, { immediate: true });

const hoverCard = (mode) => {
  if (mode === 'normal') {
    gsap.to('.relatedPoi__inner__content__foot__bg', { scaleX: 1.05, duration: 0.3 });
    gsap.to('.relatedPoi__inner__content__foot__cta', { rotate: 0, duration: 0.3 });
    gsap.to('.relatedPoi__inner__head__icon', { rotate: 10, duration: 0.3 });
  } else {
    gsap.to('.relatedPoi__inner__content__foot__bg', { scaleX: 1, duration: 0.3 });
    gsap.to('.relatedPoi__inner__content__foot__cta', { rotate: -3, duration: 0.3 });
    gsap.to('.relatedPoi__inner__head__icon', { rotate: 0, duration: 0.3 });
  }
};
</script>
