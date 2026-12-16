<template>
  <div class="live3dPage">
    <div class="live3dPage__bg">
      <video muted playsinline autoplay loop>
        <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
      </video>
    </div>

    <div class="live3dPage__scroll" data-lenis-prevent>
      <header class="live3dPage__head">
        <div>
          <span class="live3dPage__kicker">REAL-TIME INTERACTIVE 3D BROWSER LAB</span>
          <h1>3D LIVE WEB SHOWCASE</h1>
          <LottieDelay>
            <LottiePlayer :animation-data="TraitSoulignement" :loop="false" :height="18" :width="220" />
          </LottieDelay>
        </div>

        <div class="live3dPage__actions">
          <router-link v-if="activeItem" :to="`/locations/${activeItem.uid}`" class="topBtn">
            PROJECT DETAILS &amp; RELEASES →
          </router-link>
          <router-link to="/" class="topBtn topBtn--ghost">
            ← BACK TO MAP
          </router-link>
        </div>
      </header>

      <div class="live3dPage__filterRow">
        <button
          v-for="f in clientFilters"
          :key="f.id"
          class="filterChip"
          :class="{ active: clientFilter === f.id }"
          @click="selectFilter(f.id)"
        >
          {{ f.label }}
        </button>
      </div>

      <LiveWeb3DStage
        v-if="activeItem"
        :url="activeItem.liveWebUrl"
        :title="activeItem.title"
        :client-name="`${activeItem.client?.name || 'M Kaushal Maran'} · ${activeItem.city || 'India'}`"
        :fallback-image="activeItem.large_thumbnail?.url || activeItem.thumbnail?.url"
      />

      <section class="live3dDeck">
        <h2>SELECT A LIVE DEPLOYED APP TO LOAD IN 3D ({{ filteredItems.length }})</h2>
        <div class="live3dDeck__grid">
          <button
            v-for="item in filteredItems"
            :key="item.uid"
            class="deckCard"
            :class="{ active: activeItem?.uid === item.uid }"
            @click="activeUid = item.uid"
          >
            <img :src="item.thumbnail?.url" :alt="item.title" loading="lazy" />
            <div class="deckCard__info">
              <span class="deckCard__client">{{ item.client?.shortName }} · {{ item.city?.split(',')[0] }}</span>
              <strong>{{ item.title }}</strong>
              <small>{{ cleanHost(item.liveWebUrl) }}</small>
            </div>
          </button>
        </div>
      </section>

      <SiteFooter class="simple-page__footer" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import LiveWeb3DStage from '../components/LiveWeb3DStage.vue';
import LottiePlayer from '../components/LottiePlayer.vue';
import LottieDelay from '../components/LottieDelay.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { usePointOfInterestStore } from '../stores';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';

const poiStore = usePointOfInterestStore();
const clientFilter = ref('all');
const activeUid = ref('mydiary');

const clientFilters = [
  { id: 'all', label: 'All Live Sites' },
  { id: 'vianasoft', label: 'Vianasoft Tech' },
  { id: 'simats', label: 'SIMATS' },
  { id: 'redback', label: 'Redback IT' },
  { id: 'wildarion', label: 'Wildarion' },
  { id: 'self', label: 'Personal / OSS' },
];

const OVERRIDE_LIVE_WEB = {
  'viana-buy': 'https://vbuy.saveetha.com/',
  'vstay-vstudy': 'https://vstay.saveetha.com/',
  'viana-360': 'https://www.vianasoft.com/',
  'zonr-platzzonr': 'https://zonr-admin.netlify.app/app/',
  'vellore-client-launches': 'https://sarveshmsm15.github.io/pandiyas-heritage/',
  'corecare-recovfit': 'https://simatsengineering.com/',
};

const allWebItems = computed(() =>
  (poiStore.getAllPointsOfInterest || []).map((p) => ({
    ...p,
    liveWebUrl: OVERRIDE_LIVE_WEB[p.uid] || p.externalUrl || p.repoUrl,
  }))
);

const filteredItems = computed(() =>
  allWebItems.value.filter((it) => (clientFilter.value === 'all' ? true : it.client?.id === clientFilter.value))
);

const activeItem = computed(
  () => filteredItems.value.find((x) => x.uid === activeUid.value) || filteredItems.value[0] || allWebItems.value[0]
);

const selectFilter = (id) => {
  clientFilter.value = id;
  if (!filteredItems.value.some((x) => x.uid === activeUid.value) && filteredItems.value[0]) {
    activeUid.value = filteredItems.value[0].uid;
  }
};

const cleanHost = (u) => {
  try {
    return new URL(u).hostname.replace('www.', '');
  } catch {
    return u;
  }
};

onMounted(() => {
  if (!poiStore.pointsOfInterest.length) {
    poiStore.fetchPointsOfInterest();
  }
});
</script>

<style scoped>
.live3dPage {
  position: fixed;
  inset: 0;
  z-index: 22;
  background: #1e242c;
  color: #f4f1ea;
  overflow: hidden;
  font-family: figtree, sans-serif;
}

.live3dPage__bg {
  position: fixed;
  inset: 0;
  opacity: 0.14;
  pointer-events: none;
}

.live3dPage__bg video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.live3dPage__scroll {
  position: relative;
  z-index: 2;
  height: 100%;
  overflow-y: auto;
  padding: 92px 4.5vw 60px;
}

.live3dPage__head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 18px;
}

.live3dPage__kicker {
  display: inline-block;
  background: #2c3a4b;
  color: #dfd2bc;
  border: 1px solid #dfd2bc;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  margin-bottom: 8px;
}

.live3dPage__head h1 {
  font-family: nirvana, figtree, sans-serif;
  font-size: clamp(3.2rem, 5vw, 5.6rem);
  margin: 0;
  color: #f4f1ea;
  letter-spacing: 0.03em;
}

.live3dPage__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.topBtn {
  background: #dfd2bc;
  color: #1e2631;
  padding: 9px 16px;
  font-weight: 900;
  font-size: 1.25rem;
  text-decoration: none;
  letter-spacing: 0.06em;
}

.topBtn--ghost {
  background: #2c3a4b;
  color: #f4f1ea;
  border: 1px solid #8a9eb3;
}

.live3dPage__filterRow {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.filterChip {
  background: #2c3a4b;
  color: #f4f1ea;
  border: 1px solid #44576d;
  padding: 7px 14px;
  font-size: 1.3rem;
  font-weight: 700;
  cursor: pointer;
}

.filterChip.active {
  background: #dfd2bc;
  color: #1e2631;
  border-color: #dfd2bc;
}

.live3dDeck {
  margin-top: 32px;
}

.live3dDeck h2 {
  font-family: special-elit, figtree, sans-serif;
  font-size: 2rem;
  color: #dfd2bc;
  margin: 0 0 16px;
}

.live3dDeck__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}

.deckCard {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #273241;
  border: 2px solid #38485c;
  padding: 10px;
  color: #f4f1ea;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.deckCard:hover,
.deckCard.active {
  background: #2c3a4b;
  border-color: #dfd2bc;
  transform: translateY(-2px);
}

.deckCard img {
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.deckCard__info {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.deckCard__client {
  font-size: 1.1rem;
  font-weight: 800;
  color: #dfd2bc;
  text-transform: uppercase;
}

.deckCard__info strong {
  font-size: 1.45rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.deckCard__info small {
  font-family: monospace;
  font-size: 1.15rem;
  color: #8a9eb3;
}
</style>
