import { defineStore } from 'pinia';
import { MAP_OPTIONS, POINTS_OF_INTEREST, TRAILS_PAGE } from '../data/rewindData';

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

export const usePointOfInterestStore = defineStore('points-of-interest', {
  state: () => ({
    pointsOfInterest: [],
    activePointsOfInterest: [],
    locationsSeoMeta: {
      meta_title: 'Stop Archive | REWIND — M Kaushal Maran',
      meta_description: 'Alphabetical archive of all 18 engineering stops and shipped apps by M Kaushal Maran.',
    },
  }),
  actions: {
    async fetchPointsOfInterest() {
      this.pointsOfInterest = POINTS_OF_INTEREST;
      this.activePointsOfInterest = POINTS_OF_INTEREST;
      return this.pointsOfInterest;
    },
    setActivePointOfInterest(uids) {
      this.activePointsOfInterest = this.pointsOfInterest.filter((p) => uids.includes(p.uid));
    },
    resetActivePointsOfInterest() {
      this.activePointsOfInterest = this.pointsOfInterest;
    },
  },
  getters: {
    getAllPointsOfInterest: (state) => state.pointsOfInterest,
    getSinglePointOfInterest: (state) => (uid) =>
      (state.activePointsOfInterest.length ? state.activePointsOfInterest : state.pointsOfInterest).find(
        (p) => p.uid === uid
      ),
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
