<template>
  <div>
    <div style="position: fixed; opacity: 0; pointer-events: none;">
      <router-link v-for="poi in pois" :key="poi.uid" :to="`/locations/${poi.uid}`">
        {{ poi.uid }}
      </router-link>
    </div>

    <div id="map" ref="mapContainer">
      <div ref="overlayRef" class="customOverlay" />
    </div>

    <ClusterModal
      v-if="showClusterModal"
      :pois="clusterPois"
      @close="showClusterModal = false"
      @hide="showClusterModal = false"
    />
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount, inject } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import gsap from 'gsap';
import * as turf from '@turf/turf';
import ClusterModal from './ClusterModal.vue';
import {
  useMapOptionsStore,
  usePointOfInterestStore,
  useTrailsListStore,
  useUserLocationStore,
  useUtilsStore,
} from '../stores';

const props = defineProps({
  isFirstTime: { type: Boolean, default: true },
});

const route = useRoute();
const router = useRouter();
const mapOptionsStore = useMapOptionsStore();
const poiStore = usePointOfInterestStore();
const trailsStore = useTrailsListStore();
const userLocStore = useUserLocationStore();
const utils = useUtilsStore();
const registerMapActions = inject('registerMapActions');

const pois = ref(poiStore.getActivePointsOfInterest || []);
const mapContainer = ref(null);
const overlayRef = ref(null);
let mapInstance = null;
const hoveredLayers = ref([]);
const clusterPois = ref([]);
const showClusterModal = ref(false);
const prevRouteName = ref(null);

let clusterGroup = null;
let edgeLayer = null;
let trailPatternGroup = null;
let trailPolylineGroup = null;
let userLineGroup = null;
let edgeMarkerPlugin = null;
let updateMarkersFn = null;

const g = mapOptionsStore.getMapOptions;

const SMALL_ARROW_SVG = `<svg width="214" height="172" viewBox="0 0 214 172" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M126 142 C102 104, 88 68, 66 28" stroke="#dfd2bc" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 4"/>
  <path d="M54 44 L65 24 L82 37" stroke="#dfd2bc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;

const FRAGMENT_SHADER = `
const mat2 m = mat2(1.6, 1.2, -1.2, 1.6);

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}

float noise(in vec2 p) {
  const float K1 = 0.366025404;
  const float K2 = 0.211324865;
  vec2 i = floor(p + (p.x + p.y) * K1);
  vec2 a = p - i + (i.x + i.y) * K2;
  vec2 o = (a.x > a.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec2 b = a - o + K2;
  vec2 c = a - 1.0 + 2.0 * K2;
  vec3 h = max(0.5 - vec3(dot(a, a), dot(b, b), dot(c, c)), 0.0);
  vec3 n = h * h * h * h * vec3(dot(a, hash(i + 0.0)), dot(b, hash(i + o)), dot(c, hash(i + 1.0)));
  return dot(n, vec3(70.0));
}

float fbm(vec2 n) {
  float total = 0.0, amplitude = 0.1;
  for (int i = 0; i < 4; i++) {
    total += noise(n) * amplitude;
    n = m * n;
    amplitude *= 0.4;
  }
  return total;
}

void main(void) {
  vec4 base = texture2D(uTexture0, vec2(vTextureCoords.s, vTextureCoords.t));
  float lum = dot(base.rgb, vec3(0.299, 0.587, 0.114));

  // Minimal light archival bone mist over soft dusty slate-blue ink
  float grain = (noise(vTextureCoords * 96.0 + uTileCoords.xy * 13.0) * 0.036);
  vec3 ink = vec3(0.22, 0.27, 0.35);
  vec3 paper = vec3(0.955, 0.945, 0.925);
  float edgeContrast = smoothstep(0.32, 0.94, lum);
  vec3 etched = mix(ink, paper, edgeContrast) + grain;

  // Drifting procedural FBM clouds (matching Grungeology atmosphere)
  float time = uNow * speed;
  vec2 uv = uTileCoords.xy + vTextureCoords;
  float q = fbm(uv * uCloudScale * 0.5);

  float r = 0.0;
  vec2 uvR = uv * uCloudScale - (q - time);
  float weight = 0.8;
  for (int i = 0; i < 4; i++) {
    r += abs(weight * noise(uvR));
    uvR = m * uvR + time;
    weight *= 0.7;
  }

  float f = 0.0;
  vec2 uvF = uv * uCloudScale - (q - time);
  weight = 0.7;
  for (int i = 0; i < 4; i++) {
    f += weight * noise(uvF);
    uvF = m * uvF + time;
    weight *= 0.6;
  }
  f *= r + f;

  float c = 0.0;
  float tSlow = uNow * speed * 12.0;
  vec2 uvC = uv * uCloudScale * 2.0 - (q - tSlow);
  weight = 0.4;
  for (int i = 0; i < 3; i++) {
    c += weight * noise(uvC);
    uvC = m * uvC + tSlow;
    weight *= 0.6;
  }

  float cloudStrength = clamp(cloudcover + cloudalpha * f * r + c, 0.0, 1.0) * 0.22;
  vec3 cloudTint = mix(vec3(0.75, 0.75, 0.73), vec3(1.0, 0.99, 0.96), clamp(clouddark + cloudlight * c, 0.0, 1.0));
  vec3 finalRgb = mix(etched, cloudTint, cloudStrength);

  gl_FragColor = vec4(clamp(finalRgb, 0.0, 1.0), 1.0);
}
`;

const buildPolaroidHtml = (uid, title, thumbUrl, polaIndex, rotation, tx, ty, smallTitle = 'null', isFav = false) => {
  const words = title.split(/\s|\n/).filter(Boolean);
  const wordDivs = words
    .map((w) => `<div class="customIcon__inner__title__word">&nbsp;${w}&nbsp;</div>`)
    .join('');

  const showSmall = smallTitle && smallTitle !== 'null';
  const formattedSmall = showSmall ? smallTitle.replace(/\//g, '<br>').replace(/\n/g, '<br>') : '';

  return `
    <div class="customIcon customIcon--${uid} customIcon--${isFav ? 'fav' : 'basic'}">
      <div class="${showSmall ? 'customIcon__smallTitle' : 'customIcon__smallTitle--no-show'}">
        <p>${formattedSmall}</p>
        ${SMALL_ARROW_SVG}
      </div>
      <div class="customIcon__inner" style="transform: rotate(${rotation}deg) translate(${tx}px, ${ty}px);">
        <img class="customIcon__inner__thumbnail" src="${thumbUrl}" alt="${title}" />
        <img class="customIcon__inner__pola" src="./assets/images/map/pola_l_${polaIndex}.${polaIndex === 'fav' ? 'png' : 'avif'}" alt="" />
        <div class="customIcon__inner__title">${wordDivs}</div>
      </div>
    </div>
  `;
};

const invertTranslate3d = (transformStr) => {
  const match = transformStr?.match(/translate3d\(([^)]+)\)/);
  if (!match) return '';
  const vals = match[1].split(',').map((v) => parseFloat(v));
  return `translate3d(${-vals[0]}px, ${-vals[1]}px, ${-vals[2]}px)`;
};

const handleHoverIn = (layer, el) => {
  if (window.innerWidth < 830 || hoveredLayers.value.includes(layer) || !el) return;
  hoveredLayers.value.push(layer);
  el.classList.add('over');
  el.style.zIndex = '100001';
  mapContainer.value?.classList.add('map--marker-hover');
};

const handleHoverOut = (layer, el) => {
  const idx = hoveredLayers.value.indexOf(layer);
  if (idx !== -1) {
    el?.classList.remove('over');
    if (el) el.style.zIndex = '';
    hoveredLayers.value.splice(idx, 1);
  }
  if (hoveredLayers.value.length === 0) {
    mapContainer.value?.classList.remove('map--marker-hover');
  }
};

const clearHoverState = () => {
  hoveredLayers.value = [];
  mapContainer.value?.classList.remove('map--marker-hover');
};

const animateSmallTitle = (marker, action) => {
  const el = marker.getElement();
  const smallTitle = el?.querySelector('.customIcon__smallTitle');
  if (!smallTitle) return;
  if (action === 'show') {
    smallTitle.classList.add('over');
    gsap.to(smallTitle, { opacity: 1, y: -4, duration: 0.25, ease: 'power2.out' });
  } else {
    smallTitle.classList.remove('over');
    gsap.to(smallTitle, { opacity: 0, y: 0, duration: 0.2, ease: 'power2.in' });
  }
};

const mountEdgeMarkerAnimation = () => {
  const nodes = document.querySelectorAll('.leaflet-marker-icon > .edge-marker-custom');
  nodes.forEach((node) => {
    const animateEdge = (isLeave) => {
      if (!node.parentElement) return;
      node.parentElement.style.zIndex = String(isLeave ? 300 : 100000000);
      const rect = node.getBoundingClientRect();
      const x = rect.left;
      const y = rect.top;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const vSide = y < cy ? 'top' : 'bottom';
      const hSide = x < cx ? 'left' : 'right';
      node.classList.remove('edge-marker-custom--top', 'edge-marker-custom--bottom', 'edge-marker-custom--left', 'edge-marker-custom--right');
      node.classList.add(`edge-marker-custom--${hSide}`);
      const tl = gsap.timeline();
      tl.to([node.querySelector('.edge-marker-custom__backdrop'), node.querySelector('img')], {
        duration: 0.1,
        scale: isLeave ? 1 : 1.3,
        transformOrigin: `${hSide} ${vSide}`,
        ease: 'power3.inOut',
      }, 0);
      tl.to(node.querySelector('.edge-marker-custom__cartel'), {
        duration: 0.2,
        opacity: isLeave ? 0 : 1,
        x: isLeave ? 0 : hSide === 'left' ? 10 : -10,
        ease: 'power3.inOut',
      }, 0);
    };
    node.addEventListener('mouseenter', () => animateEdge(false));
    node.addEventListener('mouseleave', () => animateEdge(true));
  });
};

const fitToMarkersOrTrail = (boundsOverride = null) => {
  if (!mapInstance || !clusterGroup) return;
  const bounds = boundsOverride || clusterGroup.getBounds();
  if (!bounds || !bounds.isValid()) return;
  const padTopLeft = [0, 0];
  const padBottomRight = [0, 0];
  if (route.params.trail_id) {
    if (window.innerWidth < 830) {
      padTopLeft[0] = 70;
      padTopLeft[1] = 70;
      padBottomRight[0] = 70;
      padBottomRight[1] = 220;
    } else {
      const listRect = document.querySelector('.TrailChildPage__list')?.getBoundingClientRect();
      padTopLeft[0] = 50;
      padBottomRight[0] = (listRect?.width || 440) + 50;
    }
  }
  mapInstance.fitBounds(bounds, {
    paddingTopLeft: padTopLeft,
    paddingBottomRight: padBottomRight,
    animate: true,
    duration: 0.7,
  });
};

const drawTrailRoute = (trailItems) => {
  const L = window.L;
  if (!mapInstance || !L || !trailPatternGroup || !trailPolylineGroup) return;
  trailPatternGroup.clearLayers();
  trailPolylineGroup.clearLayers();
  if (updateMarkersFn) {
    mapInstance.off('zoomend', updateMarkersFn);
    updateMarkersFn = null;
  }

  const latlngs = trailItems
    .map((item) => poiStore.getSinglePointOfInterest(item.trail_points.uid))
    .filter(Boolean)
    .map((p) => [p.coordinates.latitude, p.coordinates.longitude]);

  if (latlngs.length < 2) return;

  L.polyline(latlngs, {
    color: '#2c3a4b',
    weight: 3.5,
    opacity: 0.82,
    dashArray: '8 8',
  }).addTo(trailPolylineGroup);

  updateMarkersFn = () => {
    trailPatternGroup.clearLayers();
    const pts = latlngs.map((ll) => mapInstance.latLngToLayerPoint(L.latLng(ll)));
    for (let i = 0; i < pts.length - 1; i += 1) {
      const a = pts[i];
      const b = pts[i + 1];
      const dist = a.distanceTo(b);
      const count = Math.max(1, Math.floor(dist / 90));
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
      for (let step = 1; step < count; step += 1) {
        const pt = L.point(a.x + ((b.x - a.x) * step) / count, a.y + ((b.y - a.y) * step) / count);
        const ll = mapInstance.layerPointToLatLng(pt);
        L.marker(ll, {
          interactive: false,
          icon: L.divIcon({
            className: 'custom-polygon-pattern-icon',
            iconSize: [20, 20],
            html: `<div style="transform: rotate(${angle}deg);"><img src="./assets/images/icon/polygonPattern.svg" alt="" /></div>`,
          }),
        }).addTo(trailPatternGroup);
      }
    }
  };
  updateMarkersFn();
  mapInstance.on('zoomend', updateMarkersFn);
};

const renderMarkers = (afterRender = null) => {
  const L = window.L;
  if (!mapInstance || !L || !clusterGroup) return;

  clusterGroup.clearLayers();
  edgeLayer.clearLayers();
  trailPatternGroup.clearLayers();
  trailPolylineGroup.clearLayers();

  const activeList = poiStore.getActivePointsOfInterest || [];
  let prevPola = null;

  activeList.forEach((poi, idx) => {
    const rot = ((idx * 7) % 13) - 6;
    const tx = ((idx * 11) % 16) - 8;
    const ty = ((idx * 5) % 14) - 7;
    let polaIndex = ((idx % 3) + 1);
    if (prevPola && prevPola === polaIndex) polaIndex = (polaIndex % 3) + 1;
    prevPola = polaIndex;
    const isFav = poi.uid === g.favorite_poi.uid;
    if (isFav) polaIndex = 'fav';

    const marker = L.marker([poi.coordinates.latitude, poi.coordinates.longitude], {
      dataPoi: {
        uid: poi.uid,
        title: poi.title,
        smallTitle: poi.sub_title || 'null',
        thumbnail: poi.thumbnail.url,
        postal: poi.postal_address,
      },
      styleValues: { rotation: rot, translateX: tx, translateY: ty, polaIndex },
      icon: new L.DivIcon({
        className: 'my-div-icon',
        iconSize: [120, 130],
        iconAnchor: [60, 65],
        html: buildPolaroidHtml(
          poi.uid,
          poi.title,
          poi.thumbnail.url,
          polaIndex,
          rot,
          tx,
          ty,
          poi.sub_title || 'null',
          isFav
        ),
      }),
    });

    marker.on('add', () => {
      const el = marker.getElement();
      const inner = el?.querySelector('.customIcon__inner');
      if (!inner) return;
      inner.addEventListener('mouseenter', () => {
        handleHoverIn(marker, el);
        animateSmallTitle(marker, 'show');
      });
      inner.addEventListener('mouseleave', () => {
        handleHoverOut(marker, el);
        animateSmallTitle(marker, 'hide');
      });
    });

    marker.on('click', () => {
      const activeTrail = trailsStore.getActiveTrail;
      clearHoverState();
      if (activeTrail) {
        router.push(`/trails/${activeTrail.primary.trail_url}/location/${poi.uid}`);
      } else {
        router.push(`/locations/${poi.uid}`);
      }
    });

    marker.addTo(clusterGroup);
  });

  if (!mapInstance.hasLayer(clusterGroup)) clusterGroup.addTo(mapInstance);
  if (!mapInstance.hasLayer(edgeLayer)) edgeLayer.addTo(mapInstance);
  if (!mapInstance.hasLayer(trailPolylineGroup)) trailPolylineGroup.addTo(mapInstance);
  if (!mapInstance.hasLayer(trailPatternGroup)) trailPatternGroup.addTo(mapInstance);

  if (L.edgeMarker && !edgeMarkerPlugin) {
    edgeMarkerPlugin = L.edgeMarker({
      layerGroup: clusterGroup,
      findEdgeIcon: (marker) => {
        const data = marker.options.dataPoi;
        return L.divIcon({
          className: 'edge-marker-wrapper',
          iconSize: [38, 38],
          html: `<div class="edge-marker-custom">
            <div class="edge-marker-custom__arrow"></div>
            <div class="edge-marker-custom__backdrop"></div>
            <img src="${data.thumbnail}" alt="${data.title}" />
            <div class="edge-marker-custom__cartel">
              <h3>${data.title}</h3>
              <h6>${data.postal || ''}</h6>
            </div>
          </div>`,
        });
      },
    }).addTo(mapInstance);
    setTimeout(mountEdgeMarkerAnimation, 200);
  }

  afterRender?.();
};

const initMap = () => {
  const L = window.L;
  if (!L || !mapContainer.value || mapInstance) return;

  const southWest = L.latLng(g.bounds[0].southwest.latitude, g.bounds[0].southwest.longitude);
  const northEast = L.latLng(g.bounds[0].northeast.latitude, g.bounds[0].northeast.longitude);
  const bounds = L.latLngBounds(southWest, northEast);

  const map = L.map(mapContainer.value, {
    center: [g.default_view.latitude, g.default_view.longitude],
    zoom: g.default_zoom,
    minZoom: g.min_zoom,
    maxZoom: g.max_zoom,
    maxBounds: bounds,
    maxBoundsViscosity: 0.85,
    zoomControl: false,
    attributionControl: false,
    scrollWheelZoom: false,
    smoothWheelZoom: true,
    smoothSensitivity: 1,
  });

  mapInstance = map;
  map.createPane('edgesMarker');
  map.getPane('edgesMarker').style.zIndex = 99999999;

  // Try WebGL paper + cloud shader tile layer with ArcGIS Light Gray / Street CORS tiles
  const baseTileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
  let glAdded = false;
  if (L.tileLayer?.gl) {
    try {
      const glLayer = L.tileLayer.gl({
        fragmentShader: FRAGMENT_SHADER,
        tileLayers: [L.tileLayer(baseTileUrl, { crossOrigin: 'anonymous', maxZoom: 18 })],
        uniforms: {
          uCloudScale: 0.06,
          uSkyColor: [1, 1, 1, 1],
          uCloudColor: [0.7, 0.7, 0.7],
          speed: 5e-8,
          clouddark: 0.5,
          cloudlight: 0.4,
          cloudcover: 0.7,
          cloudalpha: 1.2,
          skytint: 0.5,
        },
      });
      if (!glLayer.getGlError()) {
        glLayer.addTo(map);
        glAdded = true;
      }
    } catch {
      glAdded = false;
    }
  }
  if (!glAdded) {
    L.tileLayer(baseTileUrl, { maxZoom: 18, className: 'vintage-map-tile' }).addTo(map);
  }

  clusterGroup = L.markerClusterGroup({
    maxClusterRadius: 46,
    spiderfyDistanceMultiplier: 2,
    showCoverageOnHover: false,
    iconCreateFunction(cluster) {
      const children = cluster.getAllChildMarkers();
      let html = '';
      children.slice(0, 4).forEach((m) => {
        const d = m.options.dataPoi;
        const s = m.options.styleValues;
        html += buildPolaroidHtml(d.uid, d.title, d.thumbnail, s.polaIndex, s.rotation, s.translateX, s.translateY, 'null', d.uid === g.favorite_poi.uid);
      });
      return L.divIcon({
        html: `<div class="customIcon--wrapper">${html}</div>`,
        className: 'cluster-icon-wrapper',
        iconSize: [40, 40],
      });
    },
  });

  clusterGroup.on('clustermouseover', (e) => handleHoverIn(e.layer, e.layer._icon));
  clusterGroup.on('clustermouseout', (e) => handleHoverOut(e.layer, e.layer._icon));
  clusterGroup.on('clusterclick', (e) => {
    fitToMarkersOrTrail(e.layer.getBounds());
    clearHoverState();
    if (e.layer._zoom >= map.getMaxZoom() - 1) {
      clusterPois.value = e.layer.getAllChildMarkers().map((m) => m.options.dataPoi);
      showClusterModal.value = true;
    }
  });

  edgeLayer = L.layerGroup();
  trailPatternGroup = L.layerGroup();
  trailPolylineGroup = L.layerGroup();
  userLineGroup = L.layerGroup().addTo(map);

  renderMarkers(() => {
    if (props.isFirstTime) {
      const nodes = document.querySelectorAll('.customIcon');
      gsap.set(nodes, { opacity: 0 });
      gsap.to(nodes, { opacity: 1, duration: 0.4, stagger: 0.04, delay: 0.2 });
    }
  });

  map.on('moveend zoomend', mountEdgeMarkerAnimation);
};

// Sync route -> active trail filtering
watch(
  () => [route.params.trail_id, route.name],
  ([trailId, name]) => {
    if (name === 'index' && prevRouteName.value === 'locations-location_id' && clusterPois.value.length) {
      showClusterModal.value = true;
    }
    prevRouteName.value = name;

    if (trailId) {
      trailsStore.setActiveTrail(trailId);
      const trail = trailsStore.getActiveTrail;
      if (trail) {
        const uids = trail.items.map((it) => it.trail_points.uid);
        poiStore.setActivePointOfInterest(uids);
        pois.value = poiStore.getActivePointsOfInterest;
        renderMarkers(() => {
          drawTrailRoute(trail.items);
          setTimeout(() => fitToMarkersOrTrail(), 120);
        });
      }
    } else if (!route.params.location_id) {
      trailsStore.removeActiveTrail();
      poiStore.resetActivePointsOfInterest();
      pois.value = poiStore.getActivePointsOfInterest;
      renderMarkers();
    }
  },
  { immediate: true }
);

// Re-render markers whenever active POIs change (live GitHub discovery or client filter)
watch(
  () => (poiStore.getActivePointsOfInterest || []).map((p) => p.uid).join(','),
  () => {
    pois.value = poiStore.getActivePointsOfInterest || [];
    if (mapInstance && clusterGroup && !route.params.trail_id && !route.params.location_id) {
      renderMarkers();
    }
  }
);

onMounted(() => {
  initMap();

  registerMapActions?.({
    zoomIn: () => mapInstance?.zoomIn(),
    zoomOut: () => mapInstance?.zoomOut(),
    centerView: () => mapInstance?.setView([g.default_view.latitude, g.default_view.longitude], g.default_zoom),
    zoomIntoView: () => {
      if (!mapInstance) return;
      gsap.set('#map', { scale: 0.85 });
      const cards = Array.from(document.querySelectorAll('.customIcon')).sort(() => Math.random() - 0.5);
      const fav = cards.find((el) => el.classList.contains('customIcon--viana-360'));
      if (fav) {
        cards.splice(cards.indexOf(fav), 1);
        cards.unshift(fav);
      }
      gsap.to(cards, { opacity: 1, duration: 0.4, stagger: 0.04, delay: 0.35 });
      setTimeout(() => {
        gsap.to('#map', { scale: 1, duration: 0.8, ease: 'power2.out' });
      }, 20);
    },
    getUserLocation: () => {
      if (!navigator.geolocation || !mapInstance || !window.L) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const latlng = [pos.coords.latitude, pos.coords.longitude];
          const L = window.L;
          const poly = turf.polygon([[
            [g.bounds[0].southwest.longitude, g.bounds[0].southwest.latitude],
            [g.bounds[0].northeast.longitude, g.bounds[0].southwest.latitude],
            [g.bounds[0].northeast.longitude, g.bounds[0].northeast.latitude],
            [g.bounds[0].southwest.longitude, g.bounds[0].northeast.latitude],
            [g.bounds[0].southwest.longitude, g.bounds[0].southwest.latitude],
          ]]);
          const inside = turf.booleanPointInPolygon(turf.point([pos.coords.longitude, pos.coords.latitude]), poly);
          userLocStore.setIsUserInsideArea(inside, { latitude: pos.coords.latitude, longitude: pos.coords.longitude });
          if (inside) {
            L.marker(latlng, {
              icon: L.icon({ iconUrl: './assets/images/map/user-icon.png', iconSize: [34, 34], iconAnchor: [17, 17] }),
            }).addTo(mapInstance);
          }
        },
        () => {}
      );
    },
    getDistanceBetweenPoints: async (coords) => {
      const origin = userLocStore.userCoords || g.default_view;
      const from = turf.point([origin.longitude, origin.latitude]);
      const to = turf.point([coords.longitude, coords.latitude]);
      return Math.max(1, Math.round(turf.distance(from, to, { units: 'kilometers' })));
    },
    drawLineBetweenUserAndLocation: () => {},
    removeLineBetweenUserAndLocation: () => {
      userLineGroup?.clearLayers();
    },
  });
});

onBeforeUnmount(() => {
  if (updateMarkersFn && mapInstance) {
    mapInstance.off('zoomend', updateMarkersFn);
  }
  try {
    edgeMarkerPlugin?.destroy?.();
    if (mapInstance && edgeMarkerPlugin && mapInstance._layers) {
      for (const id of Object.keys(mapInstance._layers)) {
        if (mapInstance._layers[id] === edgeMarkerPlugin) {
          delete mapInstance._layers[id];
        }
      }
    }
    mapInstance?.remove();
  } catch {}
  edgeMarkerPlugin = null;
  mapInstance = null;
});
</script>

<style>
.vintage-map-tile {
  filter: sepia(0.32) contrast(1.08) brightness(0.96) saturate(0.55);
}

.customOverlay {
  display: none !important;
}

#map .leaflet-tile-pane,
#map .leaflet-marker-icon {
  transition: filter 0.2s ease-out;
}

#map.map--marker-hover .leaflet-tile-pane {
  filter: brightness(0.76);
}

#map.map--marker-hover .leaflet-marker-icon:not(.over) {
  filter: brightness(0.72) saturate(0.85);
}

#map .leaflet-marker-icon.over {
  z-index: 100001 !important;
  filter: none;
}

.customIcon__smallTitle p {
  background: rgba(44, 58, 75, 0.94);
  color: #f4f1ea;
  padding: 5px 10px;
  white-space: nowrap;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
}
</style>
