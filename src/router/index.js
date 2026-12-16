import { createRouter, createWebHashHistory } from 'vue-router';
import MapHomeView from '../views/MapHomeView.vue';
import TrailsView from '../views/TrailsView.vue';
import LocationsBookView from '../views/LocationsBookView.vue';
import LocationDetailView from '../views/LocationDetailView.vue';
import SimpleInfoView from '../views/SimpleInfoView.vue';
import GitReleasesView from '../views/GitReleasesView.vue';
import Live3DShowcaseView from '../views/Live3DShowcaseView.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'index', component: MapHomeView },
    {
      path: '/trails',
      name: 'trails',
      component: TrailsView,
      children: [
        {
          path: ':trail_id',
          name: 'trails-trail_id',
          component: TrailsView,
          children: [
            { path: 'location', name: 'trails-trail_id-location', component: MapHomeView },
            {
              path: 'location/:location_id',
              name: 'trails-trail_id-location-location_id',
              component: LocationDetailView,
            },
          ],
        },
      ],
    },
    {
      path: '/locations',
      name: 'locations',
      component: LocationsBookView,
      children: [
        {
          path: ':location_id',
          name: 'locations-location_id',
          component: LocationDetailView,
        },
      ],
    },
    { path: '/releases', name: 'releases', component: GitReleasesView },
    { path: '/live-3d', name: 'live-3d', component: Live3DShowcaseView },
    { path: '/about', name: 'about', component: SimpleInfoView },
    { path: '/credits', name: 'credits', component: SimpleInfoView },
    { path: '/legals', name: 'legals', component: SimpleInfoView },
  ],
});

export default router;
