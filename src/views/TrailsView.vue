<template>
  <div class="TrailChildPage">
    <router-view v-if="isMobile || hasLocationId" />

    <div v-show="!isMobile" class="TrailChildPage__list__overlay">
      <LottieDelay>
        <LottiePlayer
          ref="cercleLottie"
          class="TrailChildPage__list__lottie"
          :animation-data="CercleTrail"
          :loop="true"
          :auto-play="true"
          :height="100"
          :width="185"
        />
      </LottieDelay>
      <div ref="thumbnailWrapper" class="thm">
        <img
          v-for="(trail, idx) in trails"
          :key="idx"
          :src="trail.primary.trail_thumbnail.url"
          alt=""
        />
      </div>
    </div>

    <div v-show="showList" ref="el" class="TrailChildPage__list">
      <video muted playsinline autoplay loop>
        <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
      </video>

      <SingleControl icon="close" class="TrailChildPage__list__close" @click="router.push('/')" />

      <h2 class="TrailChildPage__list__title">
        <template v-for="(part, idx) in titleParts" :key="idx">
          <br v-if="idx !== 0" />
          {{ part }}
        </template>
        <br />
        <LottieDelay>
          <LottiePlayer
            ref="titleLottie"
            class="TrailChildPage__list__title__lottie"
            :animation-data="TraitSoulignement"
            :loop="false"
            :auto-play="false"
            :height="100"
            :width="185"
          />
        </LottieDelay>
      </h2>

      <div class="TrailChildPage__list__items" data-lenis-prevent>
        <router-link
          v-for="(item, idx) in mappedTrails"
          :id="`trailCard-${item.uid}`"
          :key="item.uid"
          class="TrailChildPage__list__items__link"
          :class="{ 'TrailChildPage__list__items__link--open': hoveredUid === item.uid }"
          :to="isMobile ? `/trails/${item.uid}` : `/trails/${item.uid}/location/${item.number[0].trail_points.uid}`"
          @mouseenter="onCardHover(item)"
          @mouseleave="onCardHover(null)"
        >
          <p class="TrailChildPage__list__items__link__trailRef" :class="`TrailChildPage__list__items__link__trailRef--${(idx % 3) + 1}`">
            {{ item.name }}
          </p>
          <p class="TrailChildPage__list__items__link__trailTitle">
            {{ item.number.length }} tracks - {{ item.duration }}
          </p>
          <p class="TrailChildPage__list__items__link__trailInfo">
            {{ item.description }}
          </p>
          <CtaButton
            v-if="!isMobile"
            :url="`/trails/${item.uid}/location/${item.number[0].trail_points.uid}`"
            class="TrailChildPage__list__items__link__trailCta"
            :title="$t('cta.startTrail')"
            icon="play"
            @click="allowCardHover = false"
          />
          <div class="TrailChildPage__list__items__link__decorator">
            <img :src="getRippedUrl((idx % 5) + 1)" alt="" />
            <img :src="getRippedUrl(((idx + 2) % 5) + 1)" alt="" />
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { onBeforeRouteLeave } from 'vue-router';
import gsap from 'gsap';
import SingleControl from '../components/SingleControl.vue';
import CtaButton from '../components/CtaButton.vue';
import LottiePlayer from '../components/LottiePlayer.vue';
import LottieDelay from '../components/LottieDelay.vue';
import { useTrailsListStore, useUtilsStore } from '../stores';
import CercleTrail from '../assets/lotties/CercleTrail.json';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';

const route = useRoute();
const router = useRouter();
const trailsStore = useTrailsListStore();
const utils = useUtilsStore();

const titleLottie = ref(null);
const cercleLottie = ref(null);
const hoveredUid = ref(null);
const allowCardHover = ref(true);

const isMobile = computed(() => utils.getIsMobile);
const hasLocationId = computed(() => !!route.params.location_id);
const trails = computed(() => trailsStore.getTrailsList);
const titleParts = computed(() => trailsStore.trailsPage.data.title.split('/'));
const showList = computed(() => !hasLocationId.value && (route.params.trail_id ? !isMobile.value : true));

const mappedTrails = computed(() =>
  trails.value.map((t) => ({
    uid: t.primary.trail_url,
    name: t.primary.trail_name,
    duration: t.primary.trail_duration,
    number: t.items,
    description: t.primary.trail_description,
    thumbnail: t.primary.trail_thumbnail,
  }))
);

const getRippedUrl = (n) => {
  const ext = n === 2 || n === 4 ? 'png' : 'avif';
  return `./assets/images/trailCard/ripped-paper-${n}.${ext}`;
};

const setThumbnail = (trail) => {
  if (!trail) return;
  const idx = trails.value.findIndex((t) => t.primary.trail_url === trail.uid);
  if (idx === -1) return;
  gsap.to('.thm', { y: window.innerHeight * -(idx + 1), duration: 0.76, ease: 'back.inOut(1)' });
};

const onCardHover = (trail, force = false) => {
  if (force) {
    allowCardHover.value = true;
    hoveredUid.value = null;
    gsap.to('.TrailChildPage__list__items__link', { height: 'auto', duration: 0.2 });
    gsap.to('.TrailChildPage__list__items__link__trailCta', { opacity: 0, duration: 0.1 });
  }
  if (hoveredUid.value === trail?.uid || isMobile.value || !trail || !allowCardHover.value) return;
  if (!force) {
    router.replace(trail ? `/trails/${trail.uid}` : '/trails');
  }
  setThumbnail(trail);
  hoveredUid.value = trail ? trail.uid : null;
  const card = trail ? document.querySelector(`#trailCard-${trail.uid}`) : null;
  if (card) {
    gsap.to('.TrailChildPage__list__items__link', { height: 'auto', duration: 0.2 });
    gsap.to('.TrailChildPage__list__items__link__trailCta', { opacity: 0, duration: 0.1 });
    gsap.to(card, { height: 91, duration: 0.2 });
    gsap.to(card.querySelector('.TrailChildPage__list__items__link__trailCta'), { opacity: 1, duration: 0.1 });
  }
};

const animatePanel = (mode) => {
  const tl = gsap.timeline();
  if (mode === 'enter') {
    tl.fromTo('.TrailChildPage__list', { x: '100%' }, { duration: 0.5, x: 0, ease: 'power3.out' }, 0)
      .from('.TrailChildPage__list__title', {
        duration: 0.5,
        opacity: 0,
        ease: 'power3.out',
        onComplete: () => titleLottie.value?.play(),
      }, 0.2)
      .fromTo('.TrailChildPage__list__overlay', { opacity: 0 }, { duration: 0.3, opacity: 1, ease: 'power4.out' }, 0.3)
      .fromTo('.TrailChildPage__list__items__link', { height: 2, opacity: 0 }, { height: 'auto', opacity: 1, duration: 0.3, ease: 'power3.out', stagger: 0.13 }, 0.2);

    gsap.to('.thm', { y: 0, duration: 0.01 });
    if (!isMobile.value && trails.value.length) {
      if (!route.params.trail_id) {
        router.replace(`/trails/${trails.value[0].primary.trail_url}`);
        trailsStore.setActiveTrail(trails.value[0].primary.trail_url);
      }
      setTimeout(() => {
        const active = trailsStore.getActiveTrail || trails.value[0];
        if (active) {
          onCardHover(
            {
              uid: active.primary.trail_url,
              name: active.primary.trail_name,
              duration: active.primary.trail_duration,
              number: active.items,
              description: active.primary.trail_description,
              thumbnail: active.primary.trail_thumbnail,
            },
            true
          );
        }
      }, 450);
    }
  } else {
    tl.to('.TrailChildPage__list', { duration: 0.4, x: '100%', ease: 'power3.in' }, 0)
      .to('.TrailChildPage__list__overlay', { duration: 0.3, opacity: 0, ease: 'power4.in' }, 0.07);
  }
};

watch(showList, (val) => animatePanel(val ? 'enter' : 'leave'));
onMounted(() => {
  gsap.set('.brandComponent', { zIndex: 10 });
  if (showList.value) animatePanel('enter');
});
onBeforeRouteLeave(() => animatePanel('leave'));
</script>
