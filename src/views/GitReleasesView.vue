<template>
  <div class="gitReleasesPage">
    <div class="gitReleasesPage__background">
      <video muted playsinline autoplay loop>
        <source :src="'./assets/video/bg-glitch.mp4'" type="video/mp4" />
      </video>
    </div>

    <div class="gitReleasesPage__scroll" data-lenis-prevent>
      <div class="gitReleasesPage__head">
        <div class="gitReleasesPage__head__titleRow">
          <h1>GIT RADAR &amp; RELEASES</h1>
          <LottieDelay>
            <LottiePlayer
              :animation-data="TraitSoulignement"
              :loop="false"
              :height="20"
              :width="210"
            />
          </LottieDelay>
        </div>

        <div class="gitReleasesPage__syncBar">
          <span class="gitReleasesPage__badge" :class="githubStore.mode === 'live' ? 'is-live' : ''">
            ● {{ githubStore.mode === 'live' ? 'LIVE GITHUB API SYNCED' : 'VERIFIED SNAPSHOT' }}
          </span>
          <span v-if="githubStore.syncedAt" class="gitReleasesPage__meta">
            Synced: {{ formatDate(githubStore.syncedAt) }}
          </span>
          <span v-if="githubStore.errorNote" class="gitReleasesPage__warn">
            {{ githubStore.errorNote }}
          </span>
          <button
            class="gitReleasesPage__syncBtn"
            :disabled="githubStore.syncing"
            @click="githubStore.sync({ force: true })"
          >
            {{ githubStore.syncing ? 'SYNCING...' : '↻ SYNC LIVE GITHUB' }}
          </button>
        </div>

        <div class="gitReleasesPage__stats">
          <div class="statCard">
            <strong>{{ visibleRepos.length }}</strong>
            <span>PUBLIC REPOS</span>
          </div>
          <div class="statCard">
            <strong>{{ filteredReleases.length }}</strong>
            <span>PUBLISHED RELEASES</span>
          </div>
          <div class="statCard">
            <strong>{{ autoNewCount }}</strong>
            <span>AUTO-DISCOVERED ON MAP</span>
          </div>
          <div class="statCard">
            <strong>3 CITIES</strong>
            <span>CHENNAI · VELLORE · BENGALURU</span>
          </div>
        </div>

        <div class="gitReleasesPage__filters">
          <div class="filterGroup">
            <button
              v-for="tab in viewTabs"
              :key="tab.id"
              class="filterPill"
              :class="{ active: activeTab === tab.id }"
              @click="activeTab = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <div class="filterGroup">
            <button
              v-for="c in clientFilters"
              :key="c.id"
              class="filterPill filterPill--client"
              :class="{ active: activeClient === c.id }"
              @click="activeClient = c.id"
            >
              {{ c.label }}
            </button>
          </div>
        </div>
      </div>

      <!-- TAB 1: PUBLISHED RELEASES -->
      <section v-if="activeTab === 'releases'" class="gitReleasesPage__section">
        <h2 class="secTitle">VERSIONED RELEASES &amp; CHANGELOGS ({{ filteredReleases.length }})</h2>
        <div class="releaseGrid">
          <article
            v-for="rel in filteredReleases"
            :key="`${rel.repo}-${rel.tagName}`"
            class="releaseCard"
          >
            <div class="releaseCard__top">
              <span class="tagPill">{{ rel.tagName }}</span>
              <span class="cityPill">{{ rel.city }}</span>
              <span class="dateText">{{ formatDate(rel.publishedAt) }}</span>
            </div>
            <h3>{{ rel.name || rel.repo }}</h3>
            <p class="patronRow">
              Repo: <strong>{{ rel.repo }}</strong> · Built for:
              <a v-if="rel.patron?.url" :href="rel.patron.url" target="_blank" rel="noopener">
                {{ rel.patron.name }}
              </a>
            </p>
            <p v-if="rel.notes" class="releaseNotes">{{ cleanReleaseNotes(rel.notes) }}</p>
            <div class="cardActions">
              <a :href="rel.url" target="_blank" rel="noopener" class="actionLink">RELEASE ON GITHUB ↗</a>
              <router-link v-if="rel.poiUid" :to="`/locations/${rel.poiUid}`" class="actionLink actionLink--alt">
                OPEN MAP STOP →
              </router-link>
            </div>
          </article>
        </div>
      </section>

      <!-- TAB 2: LIVE REPOSITORIES -->
      <section v-else-if="activeTab === 'repos'" class="gitReleasesPage__section">
        <div class="repoHeaderRow">
          <h2 class="secTitle">LIVE GITHUB REPOSITORIES ({{ filteredRepos.length }})</h2>
          <label class="toggleCoursework">
            <input v-model="showCoursework" type="checkbox" />
            Include college lab repos
          </label>
        </div>

        <div class="releaseGrid">
          <article
            v-for="repo in filteredRepos"
            :key="repo.name"
            class="releaseCard"
            :class="{ 'is-new': repo.isDiscoveredLive }"
          >
            <a
              v-if="repo.coverImage"
              :href="repo.url"
              target="_blank"
              rel="noopener"
              class="repoCoverLink"
            >
              <img
                :src="repo.coverImage"
                :alt="`${repo.name} README preview`"
                class="repoCoverImg"
                loading="lazy"
                @error="(e) => (e.target.parentElement.style.display = 'none')"
              />
            </a>
            <div class="releaseCard__top">
              <span v-if="repo.isDiscoveredLive" class="tagPill tagPill--new">LIVE NEW</span>
              <span v-if="repo.readmeImages?.length" class="imgCountPill">{{ repo.readmeImages.length }} IMG</span>
              <span class="langPill">{{ repo.language || 'Code' }}</span>
              <span class="cityPill">{{ repo.city }}</span>
              <span class="dateText">{{ repo.stars }}★</span>
            </div>
            <h3>{{ repo.name }}</h3>
            <p class="releaseNotes">{{ cleanReleaseNotes(repo.readmeSummary || repo.purpose) }}</p>
            <p class="patronRow">
              For:
              <a :href="repo.patron?.url" target="_blank" rel="noopener">{{ repo.patron?.name }}</a>
              · Created {{ formatDate(repo.createdAt) }} · Updated {{ formatDate(repo.pushedAt) }}
            </p>
            <div class="cardActions">
              <a :href="repo.url" target="_blank" rel="noopener" class="actionLink">GITHUB REPO ↗</a>
              <a v-if="repo.readmeUrl" :href="repo.readmeUrl" target="_blank" rel="noopener" class="actionLink">README ↗</a>
              <a v-if="repo.homepageUrl" :href="repo.homepageUrl" target="_blank" rel="noopener" class="actionLink">LIVE APP ↗</a>
              <router-link :to="`/locations/${repoLinkUid(repo)}`" class="actionLink actionLink--alt">
                VIEW STOP →
              </router-link>
            </div>
          </article>
        </div>
      </section>

      <!-- TAB 3: REWIND COMMITS -->
      <section v-else-if="activeTab === 'commits'" class="gitReleasesPage__section">
        <h2 class="secTitle">REWIND REPOSITORY COMMITS ({{ githubStore.rewindCommits.length }})</h2>
        <div class="releaseGrid">
          <article v-for="c in githubStore.rewindCommits" :key="c.sha" class="releaseCard">
            <div class="releaseCard__top">
              <span class="tagPill">{{ c.shortSha }}</span>
              <span class="cityPill">kaushalboii/rewind</span>
              <span class="dateText">{{ formatDate(c.date) }}</span>
            </div>
            <h3>{{ c.message }}</h3>
            <p class="patronRow">Commit SHA: <code>{{ c.sha.slice(0, 16) }}…</code></p>
            <div class="cardActions">
              <a :href="c.url" target="_blank" rel="noopener" class="actionLink">VIEW COMMIT DIFF ↗</a>
            </div>
          </article>
        </div>
      </section>

      <!-- TAB 4: LIVE ACTIVITY STREAM -->
      <section v-else class="gitReleasesPage__section">
        <h2 class="secTitle">RECENT LIVE GITHUB ACTIVITY</h2>
        <div v-if="!githubStore.recentEvents.length" class="emptyState">
          Click "SYNC LIVE GITHUB" above to stream the latest CreateEvent, PushEvent, and ReleaseEvent feed directly from GitHub.
        </div>
        <div class="releaseGrid">
          <article v-for="ev in githubStore.recentEvents" :key="ev.id" class="releaseCard">
            <div class="releaseCard__top">
              <span class="tagPill">{{ ev.type.replace('Event', '') }}</span>
              <span class="cityPill">{{ ev.city }}</span>
              <span class="dateText">{{ formatDate(ev.createdAt) }}</span>
            </div>
            <h3>{{ ev.repo }}</h3>
            <p class="releaseNotes">{{ ev.summary }}</p>
            <p class="patronRow">Organisation: {{ ev.patron?.name }}</p>
          </article>
        </div>
      </section>

      <SiteFooter class="simple-page__footer" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import LottiePlayer from '../components/LottiePlayer.vue';
import LottieDelay from '../components/LottieDelay.vue';
import SiteFooter from '../components/SiteFooter.vue';
import { useGitHubStore } from '../stores';
import TraitSoulignement from '../assets/lotties/TraitSoulignement.json';

const githubStore = useGitHubStore();
const activeTab = ref('releases');
const activeClient = ref('all');
const showCoursework = ref(false);

const viewTabs = [
  { id: 'releases', label: 'Published Releases' },
  { id: 'commits', label: 'REWIND Commit History' },
  { id: 'repos', label: 'All Live GitHub Repos' },
  { id: 'events', label: 'Live Push & Create Feed' },
];

const clientFilters = [
  { id: 'all', label: 'All Organisations' },
  { id: 'vianasoft', label: 'Vianasoft Tech' },
  { id: 'simats', label: 'SIMATS' },
  { id: 'redback', label: 'Redback IT' },
  { id: 'wildarion', label: 'Wildarion' },
  { id: 'self', label: 'Personal / OSS' },
];

const visibleRepos = computed(() => githubStore.repos.filter((r) => (showCoursework.value ? true : !r.isCoursework)));

const filteredRepos = computed(() =>
  visibleRepos.value.filter((r) => (activeClient.value === 'all' ? true : r.patron?.id === activeClient.value))
);

const filteredReleases = computed(() =>
  githubStore.releases.filter((rel) => (activeClient.value === 'all' ? true : rel.patron?.id === activeClient.value))
);

const autoNewCount = computed(() => githubStore.autoPois.length);

const repoLinkUid = (repo) => {
  if (repo.poiUid) return repo.poiUid;
  return `gh-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
};

const formatDate = (iso) => {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return iso.slice(0, 10);
  }
};

const cleanReleaseNotes = (text) => {
  if (!text) return '';
  return text
    .replace(/```[a-z]*\n?/gi, '')
    .replace(/```/g, '')
    .replace(/^#{1,4}\s*/gm, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

onMounted(() => {
  if (!githubStore.repos.length) {
    githubStore.sync();
  }
});
</script>

<style scoped>
.gitReleasesPage {
  position: fixed;
  inset: 0;
  z-index: 22;
  background: #1e242c;
  color: #f4f1ea;
  overflow: hidden;
  font-family: figtree, sans-serif;
}

.gitReleasesPage__background {
  position: fixed;
  inset: 0;
  z-index: 0;
  opacity: 0.16;
  pointer-events: none;
}

.gitReleasesPage__background video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gitReleasesPage__scroll {
  position: relative;
  z-index: 2;
  height: 100%;
  overflow-y: auto;
  padding: 95px 5vw 60px;
}

.gitReleasesPage__head h1 {
  font-family: nirvana, figtree, sans-serif;
  font-size: clamp(3.4rem, 5.4vw, 6.2rem);
  color: #f4f1ea;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  margin: 0;
}

.gitReleasesPage__syncBar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 16px;
}

.gitReleasesPage__badge {
  background: #2c3a4b;
  color: #f4f1ea;
  padding: 6px 14px;
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  border: 1px solid #8a9eb3;
}

.gitReleasesPage__badge.is-live {
  background: #283948;
  border-color: #dcd0ba;
  color: #dcd0ba;
}

.gitReleasesPage__meta,
.gitReleasesPage__warn {
  font-size: 1.3rem;
  color: #c4cdd1;
}

.gitReleasesPage__warn {
  color: #e6dcc9;
}

.gitReleasesPage__syncBtn {
  background: #dfd2bc;
  color: #1e242c;
  border: none;
  padding: 8px 18px;
  font-family: figtree, sans-serif;
  font-weight: 800;
  font-size: 1.3rem;
  letter-spacing: 0.06em;
  cursor: pointer;
  transform: rotate(-1deg);
  transition: transform 0.2s ease, background 0.2s ease;
}

.gitReleasesPage__syncBtn:hover:not(:disabled) {
  transform: rotate(0deg) scale(1.04);
  background: #ece3d3;
}

.gitReleasesPage__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
  margin: 26px 0;
}

.statCard {
  background: #1f222a;
  border-left: 4px solid #dfd2bc;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.statCard strong {
  font-family: nirvana, sans-serif;
  font-size: 2.6rem;
  color: #dfd2bc;
}

.statCard span {
  font-size: 1.2rem;
  letter-spacing: 0.1em;
  color: #c4cdd1;
  font-weight: 700;
}

.gitReleasesPage__filters {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 28px;
}

.filterGroup {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.filterPill {
  background: #1f222a;
  color: #f4f1ea;
  border: 1px solid #354754;
  padding: 8px 16px;
  font-size: 1.35rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filterPill.active {
  background: #dfd2bc;
  color: #1e242c;
  border-color: #dfd2bc;
}

.filterPill--client.active {
  background: #2c3a4b;
  color: #dfd2bc;
  border-color: #dfd2bc;
}

.repoHeaderRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.toggleCoursework {
  font-size: 1.35rem;
  color: #c4cdd1;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.secTitle {
  font-family: special-elit, figtree, sans-serif;
  font-size: 2.2rem;
  color: #dfd2bc;
  letter-spacing: 0.04em;
  margin: 0 0 18px;
}

.releaseGrid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 18px;
}

.releaseCard {
  background: #f4f1ea;
  color: #1e242c;
  padding: 20px 22px;
  border-top: 6px solid #2c3a4b;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.releaseCard.is-new {
  border-top-color: #dfd2bc;
}

.repoCoverLink {
  display: block;
  margin: -20px -22px 4px;
  overflow: hidden;
  background: #1a2028;
  border-bottom: 2px solid #2c3a4b;
  aspect-ratio: 16 / 9;
}

.repoCoverImg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.28s ease;
}

.repoCoverLink:hover .repoCoverImg {
  transform: scale(1.03);
}

.imgCountPill {
  background: #1e242c;
  color: #dfd2bc;
  font-size: 1.05rem;
  font-weight: 800;
  padding: 3px 8px;
  letter-spacing: 0.04em;
}

.releaseCard__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.tagPill {
  background: #dfd2bc;
  color: #1e242c;
  font-weight: 900;
  font-size: 1.25rem;
  padding: 3px 9px;
}

.tagPill--new {
  background: #2c3a4b;
  color: #dfd2bc;
}

.langPill,
.cityPill {
  background: #2c3a4b;
  color: #f4f1ea;
  font-size: 1.15rem;
  font-weight: 700;
  padding: 3px 9px;
}

.dateText {
  margin-left: auto;
  font-size: 1.2rem;
  color: #4b5563;
  font-weight: 600;
}

.releaseCard h3 {
  font-family: nirvana, figtree, sans-serif;
  font-size: 2.3rem;
  letter-spacing: 0.03em;
  margin: 2px 0;
  color: #1e242c;
}

.patronRow {
  font-size: 1.35rem;
  color: #2b3540;
  margin: 0;
}

.patronRow a {
  color: #2c3a4b;
  font-weight: 800;
  text-decoration: underline;
}

.releaseNotes {
  font-size: 1.4rem;
  line-height: 1.45;
  color: #262930;
  margin: 0;
  white-space: pre-line;
}

.cardActions {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.actionLink {
  font-size: 1.25rem;
  font-weight: 800;
  color: #1e242c;
  background: #e2dacd;
  padding: 6px 12px;
  text-decoration: none;
  border-bottom: 2px solid #2c3a4b;
}

.actionLink--alt {
  background: #2c3a4b;
  color: #f4f1ea;
  border-bottom-color: #dfd2bc;
}

.emptyState {
  background: #1f222a;
  border: 1px dashed #8a9eb3;
  padding: 24px;
  font-size: 1.5rem;
  color: #c4cdd1;
}
</style>
