<template>
  <div
    ref="stageEl"
    class="live3dStage"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointerleave="onPointerUp"
  >
    <div class="live3dStage__hud">
      <div class="live3dStage__hud__left">
        <span class="liveBadge">● LIVE 3D VIEWPORT</span>
        <span class="urlChip">{{ displayHost }}</span>
      </div>
      <div class="live3dStage__hud__controls">
        <button class="ctrlBtn" :class="{ active: deviceMode === 'desktop' }" @click="deviceMode = 'desktop'">
          DESKTOP 16:9
        </button>
        <button class="ctrlBtn" :class="{ active: deviceMode === 'mobile' }" @click="deviceMode = 'mobile'">
          MOBILE 9:16
        </button>
        <button class="ctrlBtn" :class="{ active: autoOrbit }" @click="autoOrbit = !autoOrbit">
          {{ autoOrbit ? 'PAUSE 3D ORBIT' : 'AUTO 3D ORBIT' }}
        </button>
        <button class="ctrlBtn" @click="flattenView">
          FLAT 0° (INTERACT)
        </button>
        <button class="ctrlBtn" @click="resetAngle">
          ISOMETRIC 3D
        </button>
        <a :href="liveUrl" target="_blank" rel="noopener" class="ctrlBtn ctrlBtn--accent">
          OPEN FULLSITE ↗
        </a>
      </div>
    </div>

    <div class="live3dStage__scene">
      <div class="live3dStage__gridFloor" :style="floorTransform" />

      <div
        class="live3dDevice"
        :class="[`live3dDevice--${deviceMode}`]"
        :style="deviceTransform"
      >
        <div class="live3dDevice__chrome">
          <div class="chromeDots">
            <span /><span /><span />
          </div>
          <span class="chromeTitle">{{ title }} — {{ clientName }}</span>
          <a :href="liveUrl" target="_blank" rel="noopener" class="chromeExt">↗</a>
        </div>

        <div class="live3dDevice__screen">
          <div v-if="iframeBlockedHost" class="screenFallback">
            <img v-if="fallbackImage" :src="fallbackImage" :alt="title" class="screenFallback__bg" />
            <div class="screenFallback__overlay">
              <span class="fallbackKicker">{{ clientName }}</span>
              <h3>{{ title }}</h3>
              <p>{{ fallbackReason }}</p>
              <a :href="liveUrl" target="_blank" rel="noopener" class="fallbackCta">
                LAUNCH LIVE {{ title.toUpperCase() }} ↗
              </a>
            </div>
          </div>

          <iframe
            v-else
            :key="liveUrl"
            :src="liveUrl"
            :title="`Live 3D preview of ${title}`"
            class="liveIframe"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          />

          <div v-if="isDragging" class="dragShield">ORBITING 3D ({{ Math.round(rotY) }}°, {{ Math.round(rotX) }}°)</div>
        </div>

        <div class="live3dDevice__depthEdge" />
      </div>
    </div>

    <p class="live3dStage__hint">
      Drag frame header or margins to orbit in 3D · Click <strong>FLAT 0° (INTERACT)</strong> to scroll &amp; click directly inside the running site
    </p>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue';

const props = defineProps({
  url: { type: String, required: true },
  title: { type: String, default: 'Live App' },
  clientName: { type: String, default: 'M Kaushal Maran' },
  fallbackImage: { type: String, default: '' },
});

const deviceMode = ref('desktop');
const autoOrbit = ref(true);
const isDragging = ref(false);
const rotX = ref(9);
const rotY = ref(-14);
const stageEl = ref(null);
let lastX = 0;
let lastY = 0;
let rafId = null;
let orbitPhase = 0;

// Sites known to send X-Frame-Options: DENY (App Store, Google Play, GitHub, LinkedIn)
const BLOCKED_HOSTS = ['apps.apple.com', 'play.google.com', 'github.com', 'linkedin.com', 'drive.google.com'];

const liveUrl = computed(() => props.url || 'https://kaushalboii.github.io/kaushals-deck/');

const displayHost = computed(() => {
  try {
    return new URL(liveUrl.value).hostname;
  } catch {
    return liveUrl.value;
  }
});

const iframeBlockedHost = computed(() => {
  const host = displayHost.value.toLowerCase();
  return BLOCKED_HOSTS.some((b) => host === b || host.endsWith(`.${b}`));
});

const fallbackReason = computed(() => {
  const h = displayHost.value.toLowerCase();
  if (h.includes('apple.com')) return 'Published live on Apple App Store (App Store pages block inline iframes for store security).';
  if (h.includes('play.google.com')) return 'Published live on Google Play Store (Play Store pages block inline iframes).';
  return 'External host restricts inline frame embedding; launch directly in a full tab.';
});

const deviceTransform = computed(() => ({
  transform: `rotateX(${rotX.value}deg) rotateY(${rotY.value}deg)`,
}));

const floorTransform = computed(() => ({
  transform: `perspective(1200px) rotateX(76deg) rotateZ(${rotY.value * 0.3}deg) translateY(120px)`,
}));

const flattenView = () => {
  autoOrbit.value = false;
  rotX.value = 0;
  rotY.value = 0;
};

const resetAngle = () => {
  autoOrbit.value = false;
  rotX.value = 9;
  rotY.value = -14;
};

const onPointerDown = (e) => {
  if (e.target.closest('button, a, iframe')) return;
  isDragging.value = true;
  autoOrbit.value = false;
  lastX = e.clientX;
  lastY = e.clientY;
};

const onPointerMove = (e) => {
  if (!isDragging.value) return;
  const dx = e.clientX - lastX;
  const dy = e.clientY - lastY;
  lastX = e.clientX;
  lastY = e.clientY;
  rotY.value = Math.max(-42, Math.min(42, rotY.value + dx * 0.35));
  rotX.value = Math.max(-24, Math.min(28, rotX.value - dy * 0.3));
};

const onPointerUp = () => {
  isDragging.value = false;
};

const tickOrbit = () => {
  if (autoOrbit.value && !isDragging.value) {
    orbitPhase += 0.015;
    rotY.value = Math.sin(orbitPhase) * 14;
    rotX.value = 8 + Math.cos(orbitPhase * 0.7) * 4;
  }
  rafId = requestAnimationFrame(tickOrbit);
};

watch(
  () => props.url,
  () => {
    orbitPhase = 0;
  }
);

onMounted(() => {
  rafId = requestAnimationFrame(tickOrbit);
});

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<style scoped>
.live3dStage {
  position: relative;
  width: 100%;
  background: radial-gradient(circle at 50% 35%, #162e42 0%, #0d141d 70%, #090d13 100%);
  border: 2px solid #3b4b5e;
  border-top: 5px solid #dfd2bc;
  padding: 20px 22px 24px;
  color: #f4f1ea;
  overflow: hidden;
  user-select: none;
  box-shadow: 0 22px 54px rgba(0, 0, 0, 0.55);
}

.live3dStage__hud {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
  position: relative;
  z-index: 4;
}

.live3dStage__hud__left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.liveBadge {
  background: rgba(223, 210, 188, 0.14);
  border: 1px solid #dfd2bc;
  color: #dfd2bc;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 5px 11px;
}

.urlChip {
  font-family: monospace;
  font-size: 1.25rem;
  color: #8a9eb3;
  background: rgba(34, 44, 58, 0.75);
  padding: 5px 10px;
}

.live3dStage__hud__controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ctrlBtn {
  background: #2c3a4b;
  color: #f4f1ea;
  border: 1px solid #44576d;
  padding: 6px 11px;
  font-family: figtree, sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.05em;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.18s ease;
}

.ctrlBtn:hover,
.ctrlBtn.active {
  background: #dfd2bc;
  color: #1e2631;
  border-color: #dfd2bc;
}

.ctrlBtn--accent {
  background: #dfd2bc;
  color: #1e2631;
  border-color: #dfd2bc;
}

.live3dStage__scene {
  position: relative;
  perspective: 1450px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 520px;
  padding: 20px 10px 36px;
}

.live3dStage__gridFloor {
  position: absolute;
  bottom: -40px;
  width: 90%;
  height: 280px;
  background-image:
    linear-gradient(to right, rgba(223, 210, 188, 0.18) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(223, 210, 188, 0.18) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse at center, black 35%, transparent 78%);
  pointer-events: none;
}

.live3dDevice {
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.12s ease-out, width 0.3s ease;
  background: #0b1118;
  border: 3px solid #dfd2bc;
  border-radius: 12px;
  box-shadow:
    -18px 26px 55px rgba(0, 0, 0, 0.65),
    0 0 36px rgba(223, 210, 188, 0.18);
}

.live3dDevice--desktop {
  width: min(100%, 960px);
}

.live3dDevice--mobile {
  width: 375px;
  max-width: 92vw;
  border-radius: 26px;
}

.live3dDevice__chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: #2c3a4b;
  border-bottom: 1px solid #3c4d61;
  border-radius: 9px 9px 0 0;
  cursor: grab;
}

.live3dDevice--mobile .live3dDevice__chrome {
  border-radius: 22px 22px 0 0;
}

.chromeDots {
  display: flex;
  gap: 6px;
}

.chromeDots span {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #dfd2bc;
  opacity: 0.75;
}

.chromeTitle {
  font-family: special-elit, figtree, sans-serif;
  font-size: 1.3rem;
  color: #f4f1ea;
  letter-spacing: 0.04em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0 12px;
}

.chromeExt {
  color: #dfd2bc;
  font-weight: 900;
  font-size: 1.5rem;
  text-decoration: none;
}

.live3dDevice__screen {
  position: relative;
  width: 100%;
  height: 480px;
  background: #1e242c;
  overflow: hidden;
  border-radius: 0 0 9px 9px;
}

.live3dDevice--mobile .live3dDevice__screen {
  height: 580px;
  border-radius: 0 0 22px 22px;
}

.liveIframe {
  width: 100%;
  height: 100%;
  border: 0;
  background: #fff;
}

.dragShield {
  position: absolute;
  inset: 0;
  background: rgba(34, 44, 58, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: special-elit, figtree, sans-serif;
  font-size: 2rem;
  color: #dfd2bc;
  letter-spacing: 0.08em;
}

.screenFallback {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.screenFallback__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.35) blur(3px);
}

.screenFallback__overlay {
  position: relative;
  z-index: 2;
  max-width: 520px;
  padding: 28px;
  text-align: center;
  background: rgba(34, 44, 58, 0.9);
  border: 2px solid #dfd2bc;
}

.fallbackKicker {
  color: #dfd2bc;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.screenFallback__overlay h3 {
  font-family: nirvana, figtree, sans-serif;
  font-size: 3.2rem;
  color: #f4f1ea;
  margin: 8px 0;
}

.screenFallback__overlay p {
  font-size: 1.45rem;
  color: #c4cdd1;
  margin-bottom: 18px;
}

.fallbackCta {
  display: inline-block;
  background: #dfd2bc;
  color: #1e2631;
  padding: 10px 20px;
  font-weight: 900;
  font-size: 1.35rem;
  text-decoration: none;
  letter-spacing: 0.06em;
}

.live3dStage__hint {
  margin: 0;
  text-align: center;
  font-size: 1.3rem;
  color: #8bb8c9;
}

.live3dStage__hint strong {
  color: #dfd2bc;
}
</style>
