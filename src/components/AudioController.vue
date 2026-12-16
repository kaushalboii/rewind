<template>
  <div ref="root" class="locationPage__audioVideo">
    <div class="locationPage__audioVideo__inner">
      <div v-if="smallLabel" class="locationPage__audioVideo__inner__label">
        <p ref="labelEl">{{ smallLabel }}</p>
      </div>
      <div ref="controllerWrap" class="w100">
        <div class="audioController">
          <div class="audioController__cta" @click="togglePlay">
            <svg v-if="isPlaying" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="11.15" stroke="#FF5C35" stroke-width="1.7" />
              <rect x="8" y="7" width="2.66667" height="10" fill="#FF5C35" />
              <rect x="13.3335" y="7" width="2.66667" height="10" fill="#FF5C35" />
            </svg>
            <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 7L9 17.8L18 12.4L9 7Z" fill="#FF5C35" />
              <circle cx="12" cy="12" r="11.15" stroke="#FF5C35" stroke-width="1.7" />
            </svg>
          </div>
          <div id="waveform" ref="waveBox" @click="seekFromClick">
            <canvas ref="waveCanvas" style="width: 100%; height: 100px; display: block; cursor: pointer;" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { sm } from '../utils/soundManager';

const props = defineProps({
  smallLabel: { type: String, default: '' },
  freqs: { type: Array, default: () => [220, 277.18, 329.63, 440] },
  duration: { type: Number, default: 28 },
  audioSoundOverlay: { type: Boolean, default: true },
});

const waveBox = ref(null);
const waveCanvas = ref(null);
const labelEl = ref(null);
const isPlaying = ref(false);
const progress = ref(0);

const bars = Array.from({ length: 78 }, (_, i) => {
  const s = Math.sin(i * 0.45) * 0.35 + Math.cos(i * 1.17) * 0.28 + 0.52;
  return Math.max(0.18, Math.min(0.96, s));
});

let audioCtx = null;
let masterGain = null;
let oscNodes = [];
let rafId = null;
let lastTime = 0;

const drawWave = () => {
  const canvas = waveCanvas.value;
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 640;
  const h = 100;
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = w * dpr;
    canvas.height = h * dpr;
  }
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);

  const count = bars.length;
  const gap = w / count;
  const barW = Math.max(2.6, Math.min(4.2, gap * 0.56));
  const playedIdx = progress.value * count;

  for (let i = 0; i < count; i += 1) {
    const pulse = isPlaying.value ? Math.sin(performance.now() * 0.006 + i * 0.4) * 0.08 : 0;
    const norm = Math.max(0.14, Math.min(0.98, bars[i] + pulse));
    const bh = norm * (h - 14);
    const x = i * gap + (gap - barW) * 0.5;
    const y = (h - bh) * 0.5;
    ctx.fillStyle = i <= playedIdx ? '#ff5c35' : '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, 3);
    ctx.fill();
  }
  ctx.restore();
};

const stopSynth = () => {
  oscNodes.forEach((n) => {
    try {
      n.stop();
      n.disconnect();
    } catch {}
  });
  oscNodes = [];
  if (masterGain && audioCtx) {
    try {
      masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.08);
    } catch {}
  }
  sm.duckAmbiance(false);
};

const startSynth = () => {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.001;
    masterGain.connect(audioCtx.destination);
    masterGain.gain.exponentialRampToValueAtTime(0.08, audioCtx.currentTime + 0.5);

    oscNodes = props.freqs.map((f, idx) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      g.gain.value = 0.25 / (idx + 1);
      osc.connect(g);
      g.connect(masterGain);
      osc.start();
      return osc;
    });
    if (props.audioSoundOverlay) sm.duckAmbiance(true);
  } catch {}
};

const tick = (now) => {
  if (isPlaying.value) {
    if (!lastTime) lastTime = now;
    const dt = (now - lastTime) / 1000;
    lastTime = now;
    progress.value += dt / props.duration;
    if (progress.value >= 1) {
      progress.value = 0;
      isPlaying.value = false;
      stopSynth();
    }
  } else {
    lastTime = 0;
  }
  drawWave();
  rafId = requestAnimationFrame(tick);
};

const togglePlay = () => {
  isPlaying.value = !isPlaying.value;
  if (isPlaying.value) startSynth();
  else stopSynth();
};

const seekFromClick = (e) => {
  const rect = waveBox.value?.getBoundingClientRect();
  if (!rect) return;
  progress.value = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  drawWave();
};

onMounted(() => {
  drawWave();
  rafId = requestAnimationFrame(tick);
  window.addEventListener('resize', drawWave);
});

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId);
  stopSynth();
  window.removeEventListener('resize', drawWave);
  if (audioCtx) {
    audioCtx.close().catch(() => {});
    audioCtx = null;
  }
});
</script>
