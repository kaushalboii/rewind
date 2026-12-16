<template>
  <div class="clusterPois">
    <div class="clusterPois__overlay" @click="$emit('close')" />
    <div class="clusterPois__content">
      <div class="clusterPois__content__bg" />
      <SingleControl icon="close" class="clusterPois__content__close" @click="$emit('close')" />
      <div class="clusterPois__content__head">
        <div class="clusterPois__content__head__number">{{ pois.length }}</div>
        <h2>
          Points <br />
          of interest
          <LottieDelay>
            <LottiePlayer
              class="clusterPois__content__head__lottie"
              :animation-data="TraitSoulignement"
              :loop="false"
              :height="20"
              :width="190"
            />
          </LottieDelay>
        </h2>
      </div>
      <div class="clusterPois__content__body">
        <router-link
          v-for="poi in sortedPois"
          :id="poi.uid"
          :key="poi.uid"
          :to="`/locations/${poi.uid}`"
          class="clusterPois__content__body__item"
          @click="$emit('hide')"
          @mouseenter="hoverItem(poi.uid, 'normal')"
          @mouseleave="hoverItem(poi.uid, 'reverse')"
        >
          <div class="clusterPois__content__body__item__pola" :style="{ transform: `rotate(${getRot(poi.uid)}deg)` }">
            <img
              :src="`./assets/images/map/pola_l_${poi.uid === favoriteUid ? 'fav.png' : `${getPolaNum(poi.uid)}.avif`}`"
              alt=""
            />
            <img :src="poi.thumbnail" alt="" style="width: 120px; height: 120px; object-fit: cover;" />
          </div>
          <div class="clusterPois__content__body__item__text">
            <img :src="'./assets/images/cluster/ripped-paper-1.png'" alt="" />
            <h4>{{ poi.title }}</h4>
            <div>
              <p>{{ poi.postal }}</p>
            </div>
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue';
import gsap from 'gsap';
import SingleControl from './SingleControl.vue';
import LottiePlayer from './LottiePlayer.vue';
import LottieDelay from './LottieDelay.vue';
import { useMapOptionsStore } from '../stores';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';

const props = defineProps({
  pois: { type: Array, default: () => [] },
});
const emit = defineEmits(['close', 'hide']);
const mapOptionsStore = useMapOptionsStore();
const favoriteUid = computed(() => mapOptionsStore.mapOptions.favorite_poi.uid);

const sortedPois = computed(() =>
  [...props.pois].sort((a, b) =>
    a.uid === favoriteUid.value ? -1 : b.uid === favoriteUid.value ? 1 : 0
  )
);

const getRot = (uid) => {
  let hash = 0;
  for (let i = 0; i < uid.length; i += 1) hash = (hash * 31 + uid.charCodeAt(i)) % 13;
  return hash - 6;
};

const getPolaNum = (uid) => {
  let hash = 0;
  for (let i = 0; i < uid.length; i += 1) hash += uid.charCodeAt(i);
  return (hash % 3) + 1;
};

const hoverItem = (uid, mode) => {
  const el = document.getElementById(uid);
  if (!el) return;
  if (mode === 'normal') {
    gsap.to(el, { x: -10, duration: 0.3, ease: 'power3.inOut' });
    gsap.to(el.querySelector('.clusterPois__content__body__item__pola'), { rotation: 0, duration: 0.1, ease: 'power3.inOut' });
  } else {
    gsap.to(el, { x: 0, duration: 0.3, ease: 'power3.inOut' });
    gsap.to(el.querySelector('.clusterPois__content__body__item__pola'), { rotation: getRot(uid), duration: 0.1, ease: 'power3.inOut' });
  }
};

const onKey = (e) => {
  if (e.key === 'Escape') emit('close');
};
onMounted(() => window.addEventListener('keydown', onKey));
onUnmounted(() => window.removeEventListener('keydown', onKey));
</script>
