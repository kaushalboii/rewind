import { defineStore } from 'pinia';
import { MAP_OPTIONS, POINTS_OF_INTEREST, TRAILS_PAGE } from '../data/rewindData';
import { syncLiveGitHub, fetchSingleRepoReleases } from '../services/githubLiveService';

export const useMapOptionsStore = defineStore('map-options', {
  state: () => ({
    mapOptions: MAP_OPTIONS,
  }),
  getters: {
    getMapOptions: (state) => state.mapOptions,
  },
  actions: {
    async fetchMapOptions() {
      this.mapOptions = MAP_OPTIONS;
      return this.mapOptions;
    },
  },
});

export const useGitHubStore = defineStore('github-live', {
  state: () => ({
    mode: 'snapshot',
    syncedAt: null,
    syncing: false,
    errorNote: '',
    repos: [],
    releases: [],
    recentEvents: [],
    autoPois: [],
    rewindCommits: [],
  }),
  getters: {
    getReleasesForRepo: (state) => (repoName) => {
      if (!repoName) return [];
      return state.releases.filter((r) => r.repo.toLowerCase() === repoName.toLowerCase());
    },
    getRepoByName: (state) => (repoName) => {
      if (!repoName) return null;
      return state.repos.find((r) => r.name.toLowerCase() === repoName.toLowerCase()) || null;
    },
    getNewReposCount: (state) => state.repos.filter((r) => r.isDiscoveredLive).length,
  },
  actions: {
    async sync({ force = false } = {}) {
      if (this.syncing) return;
      this.syncing = true;
      try {
        const res = await syncLiveGitHub({ force, basePoiCount: POINTS_OF_INTEREST.length });
        this.mode = res.mode;
        this.syncedAt = res.syncedAt;
        this.errorNote = res.errorNote || '';
        this.repos = res.repos;
        this.releases = res.releases;
        this.recentEvents = res.recentEvents;
        this.autoPois = res.autoPois;
        this.rewindCommits = res.rewindCommits || [];

        // Enrich existing POIs & merge any newly discovered GitHub POIs onto the POI store automatically
        const poiStore = usePointOfInterestStore();
        poiStore.enrichPoisFromGitHub(res.repos);
        poiStore.mergeAutoDiscoveredPois(res.autoPois);
      } finally {
        this.syncing = false;
      }
    },
    async ensureRepoReleases(repoName) {
      if (!repoName) return [];
      const existing = this.getReleasesForRepo(repoName);
      if (existing.length > 0 && this.mode === 'live') return existing;
      const fetched = await fetchSingleRepoReleases(repoName);
      if (fetched.length) {
        const existingKeys = new Set(this.releases.map((x) => `${x.repo}::${x.tagName}`));
        for (const rel of fetched) {
          const k = `${rel.repo}::${rel.tagName}`;
          if (!existingKeys.has(k)) {
            this.releases.push(rel);
          }
        }
        this.releases.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
      }
      return this.getReleasesForRepo(repoName);
    },
  },
});

export const usePointOfInterestStore = defineStore('points-of-interest', {
  state: () => ({
    pointsOfInterest: [],
    activePointsOfInterest: [],
    activeClientFilter: 'all',
    locationsSeoMeta: {
      meta_title: 'Stop Archive | REWIND — M Kaushal Maran',
      meta_description:
        'Alphabetical archive of shipped engineering stops, live GitHub builds, and client platforms across Chennai, Vellore & Bengaluru.',
    },
  }),
  actions: {
    async fetchPointsOfInterest() {
      this.pointsOfInterest = [...POINTS_OF_INTEREST];
      this.activePointsOfInterest = [...POINTS_OF_INTEREST];
      return this.pointsOfInterest;
    },
    enrichPoisFromGitHub(repos = []) {
      if (!repos.length) return;
      const byName = new Map(repos.map((r) => [r.name.toLowerCase(), r]));
      this.pointsOfInterest = this.pointsOfInterest.map((p) => {
        if (!p.repoName) return p;
        const match = byName.get(p.repoName.toLowerCase());
        if (!match) return p;
        return {
          ...p,
          readmeImages: Array.isArray(match.readmeImages) && match.readmeImages.length ? match.readmeImages : p.readmeImages || [],
          coverImage: match.coverImage || p.coverImage || '',
          readmeSummary: match.readmeSummary || p.readmeSummary || '',
          readmeUrl: match.readmeUrl || p.readmeUrl || '',
        };
      });
      if (this.activeClientFilter === 'all') {
        this.activePointsOfInterest = [...this.pointsOfInterest];
      } else {
        this.activePointsOfInterest = this.pointsOfInterest.filter((p) => p.client?.id === this.activeClientFilter);
      }
    },
    mergeAutoDiscoveredPois(autoPois = []) {
      const existingUids = new Set(this.pointsOfInterest.map((p) => p.uid));
      const newOnes = autoPois.filter((p) => !existingUids.has(p.uid));
      if (!newOnes.length) return;
      this.pointsOfInterest = [...this.pointsOfInterest, ...newOnes];
      if (this.activeClientFilter === 'all') {
        this.activePointsOfInterest = [...this.pointsOfInterest];
      }
    },
    setActivePointOfInterest(uids) {
      this.activePointsOfInterest = this.pointsOfInterest.filter((p) => uids.includes(p.uid));
    },
    filterByClient(clientId = 'all') {
      this.activeClientFilter = clientId;
      if (clientId === 'all') {
        this.activePointsOfInterest = [...this.pointsOfInterest];
      } else {
        this.activePointsOfInterest = this.pointsOfInterest.filter((p) => p.client?.id === clientId);
      }
    },
    resetActivePointsOfInterest() {
      this.filterByClient(this.activeClientFilter || 'all');
    },
  },
  getters: {
    getAllPointsOfInterest: (state) => state.pointsOfInterest,
    getSinglePointOfInterest: (state) => (uid) =>
      state.pointsOfInterest.find((p) => p.uid === uid) ||
      state.activePointsOfInterest.find((p) => p.uid === uid),
    getActivePointsOfInterest: (state) => state.activePointsOfInterest,
  },
});

export const useTrailsListStore = defineStore('trails-list', {
  state: () => ({
    trails: [],
    trailsPage: TRAILS_PAGE,
    activeTrail: null,
  }),
  actions: {
    async fetchTrailsList() {
      this.trailsPage = TRAILS_PAGE;
      this.trails = TRAILS_PAGE.data.slices.filter((s) => s.primary.is_published);
      return this.trails;
    },
    setActiveTrail(url) {
      this.activeTrail = this.trails.find((t) => t.primary.trail_url === url) || null;
    },
    removeActiveTrail() {
      this.activeTrail = null;
    },
  },
  getters: {
    getTrailsList: (state) => state.trails,
    getSingleTrailByUrl: (state) => (url) => state.trails.find((t) => t.primary.trail_url === url),
    isActiveTrail: (state) => !!state.activeTrail,
    getActiveTrail: (state) => state.activeTrail,
  },
});

export const useUserLocationStore = defineStore('user-location', {
  state: () => ({
    isUserInsideArea: false,
    userCoords: null,
  }),
  actions: {
    setIsUserInsideArea(val, coords = null) {
      this.isUserInsideArea = val;
      if (coords) this.userCoords = coords;
    },
  },
  getters: {
    getIsUserInsideArea: (state) => state.isUserInsideArea,
  },
});

export const useUtilsStore = defineStore('utils', {
  state: () => ({
    lenis: null,
    isMute: false,
    isPoiThumbnailLoaded: false,
  }),
  getters: {
    getIsMobile: () => (typeof window !== 'undefined' ? window.innerWidth < 830 : false),
  },
  actions: {
    setIsMute(val) {
      this.isMute = val;
    },
    setIsPoiThumbnailLoaded(val) {
      this.isPoiThumbnailLoaded = val;
    },
  },
});
