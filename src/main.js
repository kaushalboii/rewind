import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { i18nPlugin } from './utils/i18nPlugin';

import './styles/base.css';
import './styles/entry.css';
import './styles/map-page.css';
import './styles/locations-wrapper.css';
import './styles/back-button.css';
import './styles/footer.css';
import './styles/poi.css';
import './styles/trails.css';
import './styles/locations-book.css';
import './styles/simple-page.css';
import './styles/about.css';
import './styles/credits.css';

function loadCss(href) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function bootstrap() {
  loadCss('./libs/css/leaflet.css');
  loadCss('./libs/css/MarkerCluster.css');
  loadCss('./libs/css/MarkerCluster.Default.css');

  await loadScript('./libs/leaflet.js');
  await Promise.all([
    loadScript('./libs/leaflet.markercluster.js'),
    loadScript('./libs/leaflet.smoothwheelzoom.js'),
    loadScript('./libs/leaflet.edgemarker.js'),
    loadScript('./libs/leaflet.mask.js'),
    loadScript('./libs/leaflet.tilelayer.gl.js'),
  ]);

  const app = createApp(App);
  app.use(createPinia());
  app.use(router);
  app.use(i18nPlugin);
  app.mount('#app');
}

bootstrap();
