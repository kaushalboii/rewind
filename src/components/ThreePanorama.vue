<template>
  <div ref="root" class="threeComponent">
    <div id="webgl" ref="webgl" class="threeComponent__webgl">
      <SingleControl
        v-show="!showHelper"
        class="threeComponent__webgl__close"
        icon="close"
        @click="resetHelper"
      />
    </div>
    <transition>
      <div v-if="showHelper" class="threeComponent__helper" @mousedown="enterInteractive">
        <svg id="helperIcon" width="61" height="61" viewBox="0 0 61 61" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.17942 30.3434C4.17942 34.4502 15.6401 36.9632 19.0808 37.5181C18.6433 32.7733 18.6302 27.9267 19.0417 23.1794C17.2188 23.4763 15.5104 23.8383 13.9376 24.2575L12.9974 20.7445C14.9766 20.2159 17.1459 19.7758 19.4584 19.4347C20.4115 12.5673 23.4974 0 30.4404 0C37.3677 0 40.4537 12.5153 41.4144 19.3727C48.271 20.3336 60.787 23.4195 60.787 30.3467C60.787 37.292 48.217 40.3753 41.3524 41.3287C41.0138 43.6438 40.5711 45.8157 40.0425 47.7896L36.5295 46.8495C36.9488 45.2791 37.3108 43.5682 37.6076 41.7453C32.8628 42.1542 28.011 42.1438 23.269 41.7063C23.8236 45.1464 26.3341 56.6076 30.4436 56.6076C31.303 56.6076 32.1285 55.9514 32.8342 55.1076L29.4384 53.1467L38.0037 49.7561L39.3474 58.8681L36.0141 56.9436C34.5922 58.8134 32.738 60.2509 30.4412 60.2509C23.2825 60.2509 20.3578 46.9802 19.5218 41.2642C13.8031 40.4309 0.535156 37.5064 0.535156 30.3449C0.535156 28.048 1.97002 26.1938 3.84242 24.7719L1.91796 21.4386L11.03 22.7823L7.63936 31.3477L5.67842 27.9518C4.83469 28.6549 4.17842 29.4831 4.17842 30.3424L4.17942 30.3434ZM38.0961 38.0467C38.6247 32.9738 38.6351 27.7187 38.143 22.6434C33.07 22.1486 27.8096 22.1616 22.7396 22.6903C22.2526 27.7371 22.2631 32.9583 22.7839 38.0056C27.8282 38.5264 33.0492 38.5369 38.0992 38.0499L38.0961 38.0467ZM57.1454 30.3434C57.1454 26.1559 45.3148 23.6401 41.8381 23.1067C42.2574 27.901 42.2443 32.7967 41.799 37.5887C45.2782 37.0549 57.1457 34.5419 57.1457 30.3441L57.1454 30.3434ZM37.6821 18.9474C37.1456 15.4682 34.6326 3.64007 30.4454 3.64007C26.2501 3.64007 23.7348 15.5074 23.2008 18.9867C27.9898 18.5414 32.8881 18.5284 37.6828 18.9477L37.6821 18.9474Z" fill="#22d39b" />
        </svg>
        <p>Click to Discover <br /> in 360°</p>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import gsap from 'gsap';
import SingleControl from './SingleControl.vue';
import { useMapOptionsStore } from '../stores';

const props = defineProps({
  image: { type: String, required: true },
  scrollTriggerInitied: { type: Boolean, default: false },
});

const mapOptionsStore = useMapOptionsStore();
const showHelper = ref(true);
const webgl = ref(null);
const root = ref(null);

let camera = null;
let scene = null;
let renderer = null;
let controls = null;
let rafId = null;

const onResize = () => {
  if (!camera || !renderer) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
};

const animate = () => {
  controls?.update();
  renderer?.render(scene, camera);
  rafId = requestAnimationFrame(animate);
};

const enterInteractive = () => {
  gsap.set(['.navComponent__action', '.locationPage__head__close'], { opacity: 0, pointerEvents: 'none' });
  gsap.to('.threeComponent__helper', {
    opacity: 0,
    delay: 0.35,
    onComplete: () => {
      showHelper.value = false;
    },
  });
};

const resetHelper = (e) => {
  if (e?.key && e.key !== 'Escape') return;
  gsap.set(['.navComponent__action', '.locationPage__head__close'], { opacity: 1, pointerEvents: 'auto' });
  showHelper.value = true;
  gsap.to('.threeComponent__helper', { opacity: 1, duration: 0.45 });
};

onMounted(() => {
  if (!webgl.value) return;
  try {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 1);

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.65;
    webgl.value.appendChild(renderer.domElement);

    const loader = new THREE.TextureLoader();
    const tex = loader.load(props.image);
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.x = -1;
    tex.colorSpace = THREE.SRGBColorSpace;

    const sphereGeo = new THREE.SphereGeometry(7, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: tex,
      side: THREE.BackSide,
      color: 0xffffff,
      emissive: 0x111111,
      emissiveIntensity: 0.25,
    });
    scene.add(new THREE.Mesh(sphereGeo, sphereMat));

    const tripodTex = loader.load(mapOptionsStore.mapOptions.three_tripod_mask.url);
    const tripodGeo = new THREE.CircleGeometry(1.3, 64);
    tripodGeo.scale(-1, 1, 1);
    const tripodMesh = new THREE.Mesh(
      tripodGeo,
      new THREE.MeshStandardMaterial({
        map: tripodTex,
        side: THREE.DoubleSide,
        color: 0xffffff,
        emissive: 0x111111,
        emissiveIntensity: 0.3,
        transparent: true,
      })
    );
    tripodMesh.rotation.x = Math.PI / 2;
    tripodMesh.position.y = -4;
    scene.add(tripodMesh);

    scene.add(new THREE.AmbientLight(0xffffff, 1));
    const dir = new THREE.DirectionalLight(0xffffff, 1.4);
    dir.position.set(1, 1, 1);
    scene.add(dir);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.5;
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = false;
    controls.rotateSpeed = -1;
    controls.update();

    window.addEventListener('resize', onResize, false);
    window.addEventListener('keydown', resetHelper);
    animate();
  } catch (err) {
    console.warn('360 WebGL fallback:', err);
  }
});

onBeforeUnmount(() => {
  if (rafId) cancelAnimationFrame(rafId);
  controls?.dispose();
  renderer?.dispose();
  window.removeEventListener('resize', onResize, false);
  window.removeEventListener('keydown', resetHelper);
});
</script>
