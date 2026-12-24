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
            <div v-if="poi.client || poi.purpose" class="poiPatronBanner">
              <span v-if="poi.client" class="poiPatronBanner__client">
                BUILT FOR:
                <a :href="poi.client.url" target="_blank" rel="noopener">{{ poi.client.name }}</a>
                <em>({{ poi.client.city }})</em>
              </span>
              <span v-if="repoMeta" class="poiPatronBanner__git">
                GitHub: <strong>{{ poi.repoName }}</strong> · {{ repoMeta.stars }}★ · Updated {{ formatShortDate(repoMeta.pushedAt) }}
              </span>
              <p v-if="poi.purpose" class="poiPatronBanner__purpose">{{ poi.purpose }}</p>
            </div>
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
            v-if="poi.repoUrl && poi.repoUrl !== poi.externalUrl"
            title="source / partner"
            :url="poi.repoUrl"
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

      <div class="poi3dSwitchSection">
        <div class="poi3dSwitchTabs">
          <button class="poi3dTab" :class="{ active: threeMode === 'live3d' }" @click="threeMode = 'live3d'">
            ● 3D LIVE RUNNING WEB
          </button>
          <button
            v-if="poi.hero_360 && poi.hero_360[0]?.image?.url"
            class="poi3dTab"
            :class="{ active: threeMode === 'sphere' }"
            @click="threeMode = 'sphere'"
          >
            360° PANORAMA SPHERE
          </button>
          <router-link to="/live-3d" class="poi3dAllLink">ALL 3D LIVE APPS ↗</router-link>
        </div>

        <LiveWeb3DStage
          v-if="threeMode === 'live3d'"
          :url="embedLiveUrl"
          :title="poi.title"
          :client-name="`${poi.client?.name || 'M Kaushal Maran'} · ${poi.city || 'India'}`"
          :fallback-image="poi.large_thumbnail?.url || poi.thumbnail?.url"
        />

        <ThreePanorama
          v-else-if="poi.hero_360 && poi.hero_360[0]?.image?.url"
          class="slice__circular-image slice locationPage__three slice"
          :image="poi.hero_360[0].image.url"
          :scroll-trigger-initied="scrollTriggerReady"
        />
      </div>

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

      <section v-if="readmeGalleryImages.length" class="poiReadmeGallery">
        <div class="poiReleasesBox__inner">
          <div class="poiReleasesBox__head">
            <div>
              <span class="poiReleasesBox__kicker">AUTO-SYNCED FROM GITHUB README</span>
              <h2>{{ poi.repoName }} — Profile-Hosted Screenshots</h2>
            </div>
            <a
              v-if="repoMeta?.readmeUrl || poi.readmeUrl"
              :href="repoMeta?.readmeUrl || poi.readmeUrl"
              target="_blank"
              rel="noopener"
              class="poiReleasesBox__allBtn"
            >
              VIEW README.md ↗
            </a>
          </div>
          <div class="poiReadmeGallery__grid">
            <a
              v-for="img in readmeGalleryImages"
              :key="img.url"
              :href="img.url"
              target="_blank"
              rel="noopener"
              class="poiReadmeGallery__item"
            >
              <img
                :src="img.url"
                :alt="img.alt || poi.title"
                loading="lazy"
                @error="(e) => (e.target.parentElement.style.display = 'none')"
              />
              <span>{{ img.alt || poi.title }}</span>
            </a>
          </div>
        </div>
      </section>

      <section v-if="poi.repoName || poiReleases.length" class="poiReleasesBox">
        <div class="poiReleasesBox__inner">
          <div class="poiReleasesBox__head">
            <div>
              <span class="poiReleasesBox__kicker">LIVE GIT &amp; CHANGELOGS</span>
              <h2>{{ poi.repoName }} — Releases &amp; Shipped Updates</h2>
            </div>
            <router-link to="/releases" class="poiReleasesBox__allBtn">OPEN FULL GIT RADAR →</router-link>
          </div>

          <div v-if="poiReleases.length" class="poiReleasesBox__list">
            <a
              v-for="rel in poiReleases.slice(0, 6)"
              :key="rel.tagName"
              :href="rel.url"
              target="_blank"
              rel="noopener"
              class="poiReleaseItem"
            >
              <span class="poiReleaseItem__tag">{{ rel.tagName }}</span>
              <div class="poiReleaseItem__body">
                <strong>{{ rel.name || rel.tagName }}</strong>
                <p v-if="rel.notes">{{ cleanNotes(rel.notes) }}</p>
              </div>
              <span class="poiReleaseItem__date">{{ formatShortDate(rel.publishedAt) }} ↗</span>
            </a>
          </div>
          <p v-else class="poiReleasesBox__empty">
            Tracked live under <strong>{{ poi.client?.name }}</strong> ({{ poi.city || 'India' }}). No public tagged GitHub releases yet — pushed updates stream in the
            <router-link to="/releases">Git Radar &amp; Releases tracker</router-link>.
          </p>
        </div>
      </section>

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
import LiveWeb3DStage from '../components/LiveWeb3DStage.vue';
import TextImageSlice from '../components/TextImageSlice.vue';
import CarouselSlice from '../components/CarouselSlice.vue';
import RelatedPoi from '../components/RelatedPoi.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { usePointOfInterestStore, useTrailsListStore, useUtilsStore, useGitHubStore } from '../stores';
import TraitGribouillis from '../assets/lotties/TraitGribouillis.json';

gsap.registerPlugin(ScrollTrigger);

const route = useRoute();
const router = useRouter();
const poiStore = usePointOfInterestStore();
const trailsStore = useTrailsListStore();
const utils = useUtilsStore();
const githubStore = useGitHubStore();
const mapActions = inject('mapActions');

const repoMeta = computed(() => (poi.value?.repoName ? githubStore.getRepoByName(poi.value.repoName) : null));
const readmeGalleryImages = computed(() => {
  const fromRepo = repoMeta.value?.readmeImages;
  if (Array.isArray(fromRepo) && fromRepo.length) return fromRepo;
  return Array.isArray(poi.value?.readmeImages) ? poi.value.readmeImages : [];
});
const poiReleases = computed(() => (poi.value?.repoName ? githubStore.getReleasesForRepo(poi.value.repoName) : []));
const formatShortDate = (iso) => {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return String(iso).slice(0, 10);
  }
};
const cleanNotes = (text) =>
  String(text || '')
    .replace(/```[a-z]*\n?/gi, '')
    .replace(/```/g, '')
    .replace(/^#{1,4}\s*/gm, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();

const el = ref(null);
const locationPage = ref(null);
const scrollTriggerReady = ref(false);
const distanceKm = ref(0);
const threeMode = ref('live3d');
let headAnim = null;

const EMBED_URL_MAP = {
  'viana-buy': 'https://vbuy.saveetha.com/',
  'vstay-vstudy': 'https://vstay.saveetha.com/',
  'viana-360': 'https://www.vianasoft.com/',
  'zonr-platzzonr': 'https://zonr-admin.netlify.app/app/',
  'vellore-client-launches': 'https://sarveshmsm15.github.io/pandiyas-heritage/',
  'corecare-recovfit': 'https://simatsengineering.com/',
};

const embedLiveUrl = computed(() => {
  const uid = poi.value?.uid;
  return EMBED_URL_MAP[uid] || poi.value?.externalUrl || poi.value?.repoUrl || '';
});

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
  if (poi.value.repoName) {
    githubStore.ensureRepoReleases(poi.value.repoName);
  }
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

<style scoped>
.poi3dSwitchSection {
  position: relative;
  z-index: 6;
  max-width: 1120px;
  margin: 40px auto 110px;
  padding: 0 24px;
}

.poi3dSwitchTabs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.poi3dTab {
  background: #2c3a4b;
  color: #f4f1ea;
  border: 2px solid #dfd2bc;
  padding: 8px 16px;
  font-family: figtree, sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  cursor: pointer;
}

.poi3dTab.active {
  background: #dfd2bc;
  color: #1e2631;
}

.poi3dAllLink {
  margin-left: auto;
  color: #dfd2bc;
  font-family: figtree, sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
  text-decoration: underline;
}

.poiPatronBanner {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: rgba(22, 23, 29, 0.88);
  border-left: 4px solid #dfd2bc;
  padding: 10px 14px;
  max-width: 680px;
}

.poiPatronBanner__client {
  font-family: figtree, sans-serif;
  font-size: 1.35rem;
  font-weight: 800;
  color: #f4f1ea;
  letter-spacing: 0.04em;
}

.poiPatronBanner__client a {
  color: #dfd2bc;
  text-decoration: underline;
}

.poiPatronBanner__client em {
  font-style: normal;
  color: #c4cdd1;
  font-weight: 600;
  margin-left: 4px;
}

.poiPatronBanner__git {
  font-family: figtree, sans-serif;
  font-size: 1.25rem;
  color: #8a9eb3;
  font-weight: 700;
}

.poiPatronBanner__purpose {
  font-family: figtree, sans-serif;
  font-size: 1.35rem;
  color: #e4ded3;
  margin: 0;
  line-height: 1.4;
}

.poiReadmeGallery {
  position: relative;
  z-index: 5;
  margin: 70px auto 0;
  max-width: 1060px;
  padding: 0 24px;
}

.poiReadmeGallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 14px;
}

.poiReadmeGallery__item {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  background: #e5dfd3;
  border: 2px solid #2c3a4b;
  overflow: hidden;
  color: #1e242c;
  transition: transform 0.16s ease, box-shadow 0.16s ease;
}

.poiReadmeGallery__item:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.22);
}

.poiReadmeGallery__item img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  display: block;
  background: #1a2028;
}

.poiReadmeGallery__item span {
  padding: 8px 10px;
  font-size: 1.25rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.poiReleasesBox {
  position: relative;
  z-index: 5;
  margin: 70px auto 30px;
  max-width: 1060px;
  padding: 0 24px;
}

.poiReleasesBox__inner {
  background: #f4f1ea;
  color: #1e242c;
  border-top: 6px solid #dfd2bc;
  padding: 28px 30px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

.poiReleasesBox__head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
}

.poiReleasesBox__kicker {
  display: inline-block;
  background: #2c3a4b;
  color: #dfd2bc;
  font-size: 1.15rem;
  font-weight: 900;
  letter-spacing: 0.09em;
  padding: 4px 10px;
  margin-bottom: 6px;
}

.poiReleasesBox__head h2 {
  font-family: nirvana, figtree, sans-serif;
  font-size: clamp(2.4rem, 3.2vw, 3.2rem);
  letter-spacing: 0.03em;
  margin: 0;
  color: #1e242c;
}

.poiReleasesBox__allBtn {
  background: #dfd2bc;
  color: #1e242c;
  padding: 9px 16px;
  font-weight: 800;
  font-size: 1.3rem;
  text-decoration: none;
  letter-spacing: 0.06em;
  transform: rotate(-1deg);
}

.poiReleasesBox__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.poiReleaseItem {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 16px;
  background: #e5dfd3;
  padding: 12px 16px;
  text-decoration: none;
  color: #1e242c;
  border-left: 4px solid #2c3a4b;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.poiReleaseItem:hover {
  transform: translateX(4px);
  border-left-color: #dfd2bc;
}

.poiReleaseItem__tag {
  background: #dfd2bc;
  color: #1e242c;
  font-weight: 900;
  font-size: 1.3rem;
  padding: 4px 10px;
}

.poiReleaseItem__body strong {
  font-size: 1.5rem;
  display: block;
}

.poiReleaseItem__body p {
  font-size: 1.3rem;
  color: #353b45;
  margin: 4px 0 0;
}

.poiReleaseItem__date {
  font-size: 1.25rem;
  font-weight: 700;
  color: #2c3a4b;
}

.poiReleasesBox__empty {
  font-size: 1.45rem;
  line-height: 1.5;
  color: #272b33;
  margin: 0;
}

.poiReleasesBox__empty a {
  color: #2c3a4b;
  font-weight: 800;
  text-decoration: underline;
}

@media (max-width: 680px) {
  .poiReleaseItem {
    grid-template-columns: 1fr;
    gap: 8px;
  }
}
</style>
