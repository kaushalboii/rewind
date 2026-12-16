<template>
  <div class="locationPageWrapper">
    <router-view v-if="hasLocationId" />
    <div v-else class="locationChildPage">
      <div class="locationChildPage__book">
        <img :src="'./assets/images/textures/back-book.svg'" alt="book" />

        <div class="locationChildPage__book__right">
          <div class="locationChildPage__book__right__tabs">
            <div
              v-for="tab in tabs"
              :key="tab"
              class="locationChildPage__book__right__tabs__tab"
              :class="{ active: activeTab === tab }"
              @click="scrollToTab(tab)"
            >
              {{ tab }}
            </div>
          </div>

          <p class="locationChildPage__book__right__title">
            location <br /> list
          </p>

          <div class="locationChildPage__book__right__list" data-lenis-prevent>
            <div class="locationChildPage__book__right__list__scrollView">
              <div
                v-for="group in groupedPois"
                :key="group.letter"
                class="locationChildPage__book__right__list__scrollView__letter"
              >
                <h2 :id="`letter-${group.letter}`">{{ group.letter }}</h2>
                <router-link
                  v-for="poi in group.pois"
                  :key="poi.uid"
                  :to="`/locations/${poi.uid}`"
                  class="locationChildPage__book__right__list__scrollView__letter__poi"
                  @mouseenter="onHoverPoi(poi)"
                >
                  <h3 :class="{ active: activePoi?.uid === poi.uid }">{{ poi.page_title }}</h3>
                </router-link>
              </div>
            </div>
          </div>
        </div>

        <div class="locationChildPage__book__left">
          <div ref="atroposEl" class="atropos my-atropos">
            <div class="atropos-scale">
              <div class="atropos-rotate">
                <div class="atropos-inner">
                  <TransitionGroup tag="ul" @enter="onPhotoEnter">
                    <li v-for="card in photoStack" :key="card.data.uid">
                      <div :style="card.position">
                        <img :src="'./assets/images/map/pola_l_1.avif'" alt="" style="width: 100%; height: 100%; object-fit: contain;" />
                        <img :src="card.data.thumbnail.url" :alt="card.data.page_title" style="position: absolute; top: 8%; left: 10%; width: 80%; height: 59%; object-fit: cover;" />
                      </div>
                    </li>
                  </TransitionGroup>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import gsap from 'gsap';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import Atropos from 'atropos';
import { usePointOfInterestStore } from '../stores';

gsap.registerPlugin(ScrollToPlugin);

const route = useRoute();
const poiStore = usePointOfInterestStore();
const hasLocationId = computed(() => !!route.params.location_id);

const tabs = ['abc', 'def', 'ghi', 'jkl', 'mno', 'pqr', 'stu', 'vwx', 'yz*'];
const activeTab = ref(tabs[0]);
const activePoi = ref(null);
const photoStack = ref([]);
const atroposEl = ref(null);
let atroposInst = null;
let observer = null;
let hoverTimer = null;

const groupedPois = computed(() => {
  const list = (poiStore.getActivePointsOfInterest || []).filter((p) => p.page_title);
  return list
    .reduce((acc, poi) => {
      const first = poi.page_title.charAt(0).toUpperCase();
      const letter = /[A-Z]/.test(first) ? first : '*';
      const existing = acc.find((g) => g.letter === letter);
      if (existing) existing.pois.push(poi);
      else acc.push({ letter, pois: [poi] });
      return acc;
    }, [])
    .sort((a, b) => (a.letter === '*' ? 1 : b.letter === '*' ? -1 : a.letter.localeCompare(b.letter)));
});

const randomTransform = () => {
  const tx = Math.floor(Math.random() * 15) - 7.5;
  const ty = Math.floor(Math.random() * 30) - 15;
  const rot = Math.floor(Math.random() * 10) - 5;
  return { transform: `rotate(${rot}deg) translate(${tx}%, ${ty}%)` };
};

const onHoverPoi = (poi) => {
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => {
    activePoi.value = poi;
    if (!poi) return;
    photoStack.value = photoStack.value.filter((item) => item.data.uid !== poi.uid);
    photoStack.value.push({ data: poi, position: randomTransform() });
    if (photoStack.value.length > 10) photoStack.value.shift();
  }, 80);
};

const scrollToTab = (tabStr) => {
  const letters = tabStr.toUpperCase().split('');
  for (const ch of letters) {
    const target = document.getElementById(`letter-${ch}`);
    if (target) {
      gsap.to('.locationChildPage__book__right__list', {
        duration: 0.9,
        scrollTo: { y: target, offsetY: 20 },
        ease: 'power2.inOut',
      });
      activeTab.value = tabStr;
      return;
    }
  }
};

const onPhotoEnter = (el, done) => {
  gsap.from(el, { opacity: 0, scale: 1.07, duration: 0.2, ease: 'power2.inOut', onComplete: done });
};

onMounted(() => {
  if (hasLocationId.value) return;
  const first = groupedPois.value[0]?.pois[0];
  if (first) onHoverPoi(first);

  if (atroposEl.value) {
    atroposInst = Atropos({ el: atroposEl.value, activeOffset: 30, shadowScale: 1.05 });
  }

  const listEl = document.querySelector('.locationChildPage__book__right__list');
  if (listEl) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const letter = entry.target.id.replace('letter-', '');
            const tab = tabs.find((t) => t.toUpperCase().includes(letter));
            if (tab) activeTab.value = tab;
          }
        });
      },
      { root: listEl, threshold: 0.5 }
    );
    document
      .querySelectorAll('.locationChildPage__book__right__list__scrollView__letter h2')
      .forEach((el) => observer.observe(el));
  }
});

onBeforeUnmount(() => {
  clearTimeout(hoverTimer);
  observer?.disconnect();
  atroposInst?.destroy?.();
});
</script>
